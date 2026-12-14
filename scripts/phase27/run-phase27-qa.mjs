import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PROJECT_DIR = "C:\\jwellery\\atelier-aurelia";
const OUT_DIR = "C:\\Users\\Admin\\.gemini\\antigravity\\brain\\154619f5-87dc-454f-9054-84ef62b322c5\\scratch\\phase27-browser";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3027;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const CDP_PORT = 9227;
const CAPTURE_SHOTS = process.argv.includes("--screenshots");

fs.mkdirSync(OUT_DIR, { recursive: true });
const chromeProfileDir = path.join(OUT_DIR, "chrome-profile");
fs.mkdirSync(chromeProfileDir, { recursive: true });

const axeSource = fs.readFileSync(path.join(PROJECT_DIR, "node_modules", "axe-core", "axe.min.js"), "utf8");

async function waitForHttp(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  once(method) {
    return new Promise((resolve) => {
      const list = this.listeners.get(method) || [];
      const wrapper = (params) => {
        const idx = list.indexOf(wrapper);
        if (idx >= 0) list.splice(idx, 1);
        resolve(params);
      };
      list.push(wrapper);
      this.listeners.set(method, list);
    });
  }
  close() {
    this.ws.close();
  }
}

// Build authoritative public route list directly from catalogue + collection-discovery
const catalogue = await import(pathToFileURL(path.join(PROJECT_DIR, "lib", "catalogue.ts")).href);
const discovery = await import(pathToFileURL(path.join(PROJECT_DIR, "lib", "collection-discovery.ts")).href);
const dimToSegment = (d) => (d === "currentEdit" ? "current-edit" : d);

const allRoutes = [
  { route: "/", category: "Homepage", mode: "Static", expectedStatus: 200, indexing: "Blocked (Prelaunch)" },
  { route: "/collections", category: "Jewellery collections", mode: "PPR", expectedStatus: 200, indexing: "Blocked (Prelaunch)" },
  ...catalogue.collections.map((c) => ({
    route: `/collections/${c.slug}`,
    category: c.slug === "maison" ? "Heritage and Maison" : "Collection detail pages",
    mode: "PPR",
    expectedStatus: 200,
    indexing: "Blocked (Prelaunch)",
  })),
  { route: "/collections/gifting", category: "Editorial content", mode: "Static", expectedStatus: 308, indexing: "Alias Redirect -> /collections/gifts" },
  ...discovery.allCollectionJourneys.map((j) => ({
    route: `/discover/${dimToSegment(j.dimension)}/${j.slug}`,
    category: j.dimension === "occasion" ? "Occasion pages" : "Discover",
    mode: j.dimension === "wearer" && j.slug === "women" ? "Static" : "PPR",
    expectedStatus: 200,
    indexing: "Blocked (Prelaunch)",
  })),
  { route: "/search", category: "Search", mode: "PPR", expectedStatus: 200, indexing: "noindex, follow" },
  { route: "/selection", category: "Private selection", mode: "Static", expectedStatus: 200, indexing: "noindex, nofollow" },
  { route: "/selection/compare", category: "Comparison", mode: "Static", expectedStatus: 200, indexing: "noindex, nofollow" },
  { route: "/products/__no_verified_products__", category: "Product routes", mode: "PPR", expectedStatus: 404, indexing: "X-Robots-Tag: noindex" },
  { route: "/robots.txt", category: "Robots and sitemap", mode: "Static", expectedStatus: 200, indexing: "Disallow: /" },
  { route: "/sitemap.xml", category: "Robots and sitemap", mode: "Static", expectedStatus: 200, indexing: "Empty Prelaunch Sitemap" },
  { route: "/icon.svg", category: "Other discovered routes", mode: "Static", expectedStatus: 200, indexing: "Asset" },
  { route: "/a-route-that-does-not-exist", category: "Error and not-found routes", mode: "Dynamic 404", expectedStatus: 404, indexing: "Not Indexed" },
];

const serverProc = spawn(process.execPath, [path.join(PROJECT_DIR, "node_modules", "next", "dist", "bin", "next"), "start", "--port", String(PORT), "--hostname", "127.0.0.1"], {
  cwd: PROJECT_DIR,
  stdio: ["ignore", "pipe", "pipe"],
});

let chromeProc = null;
let client = null;

try {
  await waitForHttp(`${BASE_URL}/`);

  // 1. Exhaustive HTTP + HTML metadata + link audit across EVERY route
  const routeAudit = [];
  const internalLinks = new Set();
  for (const item of allRoutes) {
    const res = await fetch(`${BASE_URL}${item.route}`, { redirect: "manual" });
    const statusOk = res.status === item.expectedStatus;
    const html = item.expectedStatus === 200 && (res.headers.get("content-type") || "").includes("text/html") ? await res.text() : "";
    let title = "";
    let hasDescription = false;
    let h1Count = 0;
    let brokenInternal = [];
    if (html) {
      const mTitle = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      title = mTitle ? mTitle[1].trim() : "";
      hasDescription = /<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html);
      h1Count = (html.match(/<h1\b/gi) || []).length;
      for (const hrefMatch of html.matchAll(/href="(\/[^"#?]*)/gi)) {
        const target = hrefMatch[1];
        if (!target.startsWith("/_next") && !target.startsWith("/media")) internalLinks.add(target);
      }
    } else {
      await res.body?.cancel();
    }
    routeAudit.push({
      ...item,
      actualStatus: res.status,
      statusOk,
      title,
      hasDescription,
      h1Count,
      brokenInternal,
      qaStatus: statusOk && (!html || (title.length > 0 && hasDescription && h1Count === 1)) ? "PASS" : "DEFECT",
    });
  }

  // Probe every discovered internal href target across the site
  const linkProbeErrors = [];
  for (const href of [...internalLinks].sort()) {
    const res = await fetch(`${BASE_URL}${href}`, { redirect: "manual" });
    await res.body?.cancel();
    if (![200, 308].includes(res.status)) linkProbeErrors.push({ href, status: res.status });
  }

  // 2. Launch Chrome CDP
  chromeProc = spawn(CHROME_PATH, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${chromeProfileDir}`,
    "about:blank",
  ], { stdio: "ignore" });

  await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/version`);
  const versionInfo = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).json();
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page") ?? targets[0];
  client = new CdpClient(pageTarget.webSocketDebuggerUrl);
  await client.connect();
  await client.send("Page.enable");
  await client.send("Runtime.enable");
  await client.send("Network.enable");

  const consoleErrors = [];
  const failedNetworkRequests = [];
  client.on("Runtime.exceptionThrown", (p) => consoleErrors.push(p.exceptionDetails?.text ?? "exception"));
  client.on("Runtime.consoleAPICalled", (p) => {
    if (p.type === "error") consoleErrors.push((p.args || []).map((a) => a.value ?? a.description ?? "").join(" "));
  });
  client.on("Network.loadingFailed", (p) => {
    if (!p.canceled) failedNetworkRequests.push(p.errorText ?? "loadingFailed");
  });

  // Helper to run page + lab metrics + optional axe
  async function inspectPage({ routePath, width, height, runAxe = false, screenshotName = null }) {
    await client.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 767,
    });
    const navDone = client.once("Page.loadEventFired");
    await client.send("Page.navigate", { url: `${BASE_URL}${routePath}` });
    await Promise.race([navDone, new Promise((r) => setTimeout(r, 8000))]);
    await new Promise((r) => setTimeout(r, 800));

    // Measure lab perf (buffered LCP, CLS, FCP, TTFB, resource breakdown)
    const perfRes = await client.send("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const nav = performance.getEntriesByType('navigation')[0];
        const paints = performance.getEntriesByType('paint');
        const fcp = paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null;
        let lcp = null;
        let lcpElement = null;
        let cls = 0;
        let longTasks = 0;
        try {
          await new Promise((resolve) => {
            new PerformanceObserver((list) => {
              const entries = list.getEntries();
              if (entries.length) {
                const last = entries[entries.length - 1];
                lcp = last.startTime;
                lcpElement = last.element ? (last.element.tagName + '.' + (last.element.className || '') + (last.url ? ' ' + last.url.slice(0, 60) : '')) : null;
              }
            }).observe({ type: 'largest-contentful-paint', buffered: true });
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) cls += entry.value;
              }
            }).observe({ type: 'layout-shift', buffered: true });
            new PerformanceObserver((list) => {
              longTasks += list.getEntries().length;
            }).observe({ type: 'longtask', buffered: true });
            setTimeout(resolve, 250);
          });
        } catch {}

        const resources = performance.getEntriesByType('resource');
        let jsBytes = 0, cssBytes = 0, imgBytes = 0, fontBytes = 0, mediaBytes = 0, otherBytes = 0, externalCount = 0;
        const largest = [];
        for (const r of resources) {
          const sz = r.transferSize || r.encodedBodySize || 0;
          if (!r.name.startsWith('${BASE_URL}')) externalCount++;
          largest.push({ name: r.name.replace('${BASE_URL}', ''), type: r.initiatorType, bytes: sz, durationMs: Math.round(r.duration) });
          if (r.initiatorType === 'script' || r.name.endsWith('.js')) jsBytes += sz;
          else if (r.initiatorType === 'css' || r.name.endsWith('.css')) cssBytes += sz;
          else if (r.initiatorType === 'img' || r.name.includes('/_next/image')) imgBytes += sz;
          else if (r.name.endsWith('.woff2')) fontBytes += sz;
          else if (r.initiatorType === 'video' || r.name.endsWith('.mp4')) mediaBytes += sz;
          else otherBytes += sz;
        }
        largest.sort((a, b) => b.bytes - a.bytes);

        // Wait briefly for visible above-the-fold images to finish decoding
        const aboveFold = Array.from(document.querySelectorAll('img')).filter((i) => {
          const rect = i.getBoundingClientRect();
          const vis = typeof i.checkVisibility === 'function' ? i.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true;
          return vis && (rect.width > 0 || rect.height > 0) && rect.top < window.innerHeight;
        });
        const imgDeadline = Date.now() + 4000;
        while (Date.now() < imgDeadline) {
          if (aboveFold.every((i) => i.complete)) break;
          await new Promise((r) => setTimeout(r, 120));
        }

        // Layout & image geometry check
        const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const brokenAboveFoldImgs = aboveFold.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));

        return {
          ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : null,
          fcpMs: fcp ? Math.round(fcp) : null,
          lcpMs: lcp ? Math.round(lcp) : null,
          lcpElement,
          cls: Number(cls.toFixed(4)),
          longTasks,
          totalRequests: resources.length,
          externalRequests: externalCount,
          bytes: {
            total: jsBytes + cssBytes + imgBytes + fontBytes + mediaBytes + otherBytes,
            js: jsBytes,
            css: cssBytes,
            img: imgBytes,
            font: fontBytes,
            media: mediaBytes,
          },
          largestAssets: largest.slice(0, 5),
          overflowX,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          brokenAboveFoldImgs,
        };
      })()`,
    });
    const metrics = perfRes.result.value;

    let axeResult = null;
    if (runAxe) {
      await client.send("Runtime.evaluate", { expression: axeSource });
      const axeEval = await client.send("Runtime.evaluate", {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
          return {
            passes: r.passes.length,
            incomplete: r.incomplete.length,
            violations: r.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              description: v.description,
              nodesCount: v.nodes.length,
              sampleTargets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
            })),
          };
        })()`,
      });
      axeResult = axeEval.result.value;
    }

    if (CAPTURE_SHOTS && screenshotName) {
      const shot = await client.send("Page.captureScreenshot", { format: "png", fromSurface: true });
      fs.writeFileSync(path.join(OUT_DIR, screenshotName), Buffer.from(shot.data, "base64"));
    }

    return { route: routePath, viewport: `${width}x${height}`, ...metrics, axeResult };
  }

  // 3. Measure performance & axe-core across primary categories (Desktop 1440x900 + Mobile 390x844)
  const perfCategories = [
    { path: "/", shotDesktop: "home-1440.png", shotMobile: "home-390.png" },
    { path: "/collections", shotDesktop: null, shotMobile: null },
    { path: "/collections/women", shotDesktop: "women-1440.png", shotMobile: "women-390.png" },
    { path: "/collections/maison", shotDesktop: "maison-1440.png", shotMobile: null },
    { path: "/discover/occasion/wedding", shotDesktop: null, shotMobile: null },
    { path: "/search?q=diamond", shotDesktop: "search-1440.png", shotMobile: null },
    { path: "/selection", shotDesktop: null, shotMobile: "selection-390.png" },
    { path: "/selection/compare", shotDesktop: null, shotMobile: null },
  ];

  const perfAndAxeResults = [];
  for (const cat of perfCategories) {
    perfAndAxeResults.push(await inspectPage({ routePath: cat.path, width: 1440, height: 900, runAxe: true, screenshotName: cat.shotDesktop }));
    perfAndAxeResults.push(await inspectPage({ routePath: cat.path, width: 390, height: 844, runAxe: true, screenshotName: cat.shotMobile }));
  }

  // 4. 12-viewport responsive matrix on representative pages
  const viewports12 = [
    [1920, 1080], [1600, 1000], [1440, 900], [1280, 800],
    [1024, 768], [919, 903], [768, 1024], [430, 932],
    [390, 844], [375, 812], [360, 800], [320, 720],
  ];
  const responsiveMatrix = [];
  for (const repRoute of ["/", "/collections/women", "/discover/occasion/wedding", "/search?q=diamond", "/selection"]) {
    for (const [w, h] of viewports12) {
      const shot = CAPTURE_SHOTS && repRoute === "/" && w === 320 ? "home-320.png"
        : CAPTURE_SHOTS && repRoute === "/collections/women" && w === 919 ? "women-919.png"
        : null;
      const r = await inspectPage({ routePath: repRoute, width: w, height: h, runAxe: false, screenshotName: shot });
      responsiveMatrix.push({ route: repRoute, viewport: `${w}x${h}`, overflowX: r.overflowX, scrollWidth: r.scrollWidth, clientWidth: r.clientWidth, brokenAboveFoldImgs: r.brokenAboveFoldImgs });
    }
  }

  // 5. Real user journeys + keyboard & interaction latency diagnostics + reduced motion check
  await client.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const navHome = client.once("Page.loadEventFired");
  await client.send("Page.navigate", { url: `${BASE_URL}/` });
  await Promise.race([navHome, new Promise((r) => setTimeout(r, 8000))]);
  await new Promise((r) => setTimeout(r, 500));

  const mobileInteraction = await client.send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const toggle = document.querySelector('button[aria-controls="mobile-menu"]');
      const dialog = document.getElementById('mobile-menu');
      toggle.focus();
      const t0 = performance.now();
      toggle.click();
      await new Promise((r) => setTimeout(r, 120));
      const tOpen = Math.round(performance.now() - t0);
      const isOpen = dialog?.open === true;
      const focusInsideDialog = dialog?.contains(document.activeElement);

      // Test Escape close
      const t1 = performance.now();
      dialog.dispatchEvent(new KeyboardEvent('cancel', { cancelable: true, bubbles: false }));
      await new Promise((r) => setTimeout(r, 120));
      const tClose = Math.round(performance.now() - t1);
      const isClosedAfterEsc = dialog?.open === false;
      const focusReturnedToToggle = document.activeElement === toggle;
      return { tOpenMs: tOpen, isOpen, focusInsideDialog, tCloseMs: tClose, isClosedAfterEsc, focusReturnedToToggle, activeAfterClose: document.activeElement?.tagName + '.' + (document.activeElement?.className || '') };
    })()`,
  });

  // Test reduced motion on Desktop
  await client.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const navReduced = client.once("Page.loadEventFired");
  await client.send("Page.navigate", { url: `${BASE_URL}/` });
  await Promise.race([navReduced, new Promise((r) => setTimeout(r, 8000))]);
  await new Promise((r) => setTimeout(r, 500));
  const reducedMotionCheck = await client.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const video = document.querySelector('.hero video');
      const btn = document.querySelector('.hero-video-toggle');
      return { videoMountedUnderReducedMotion: Boolean(video), toggleLabel: btn?.textContent?.trim() };
    })()`,
  });
  await client.send("Emulation.setEmulatedMedia", { features: [] });

  const reportObj = {
    environment: {
      browser: versionInfo.Browser,
      os: `${process.platform} ${process.arch}`,
      node: process.version,
      nextUrl: BASE_URL,
      cacheState: "warm-production-server",
    },
    totalRoutesInventoried: routeAudit.length,
    routeAudit,
    routeDefects: routeAudit.filter((r) => r.qaStatus !== "PASS"),
    internalLinksChecked: internalLinks.size,
    linkProbeErrors,
    consoleErrorsCount: consoleErrors.length,
    consoleErrors,
    failedNetworkRequests,
    perfAndAxeResults,
    responsiveOverflows: responsiveMatrix.filter((r) => r.overflowX || r.brokenAboveFoldImgs.length > 0),
    responsiveChecksRun: responsiveMatrix.length,
    mobileMenuJourney: mobileInteraction.result.value,
    reducedMotionJourney: reducedMotionCheck.result.value,
  };
  const outArg = process.argv.find((a) => a.startsWith("--out="));
  const outFile = outArg ? outArg.slice(6) : path.join(OUT_DIR, "qa-report.json");
  fs.writeFileSync(outFile, `${JSON.stringify(reportObj, null, 2)}\n`);

  if (process.argv.includes("--write-inventory")) {
    const csvHeader = "route,page_category,rendering_mode,expected_http_status,actual_http_status,indexing_policy,h1_count,title_present,description_present,qa_status,defect_count";
    const csvRows = routeAudit.map((r) => {
      const esc = (s) => `"${String(s).replaceAll('"', '""')}"`;
      return [
        esc(r.route),
        esc(r.category),
        esc(r.mode),
        r.expectedStatus,
        r.actualStatus,
        esc(r.indexing),
        r.h1Count,
        Boolean(r.title),
        r.hasDescription,
        r.qaStatus,
        r.qaStatus === "PASS" ? 0 : 1,
      ].join(",");
    });
    fs.mkdirSync(path.join(PROJECT_DIR, "docs", "phase27"), { recursive: true });
    fs.writeFileSync(path.join(PROJECT_DIR, "docs", "phase27", "route-inventory.csv"), `${[csvHeader, ...csvRows].join("\n")}\n`);
  }
  console.log(JSON.stringify({
    outFile,
    totalRoutesInventoried: reportObj.totalRoutesInventoried,
    routeDefectsCount: reportObj.routeDefects.length,
    internalLinksChecked: reportObj.internalLinksChecked,
    linkProbeErrors: reportObj.linkProbeErrors,
    consoleErrorsCount: reportObj.consoleErrorsCount,
    failedNetworkRequestsCount: reportObj.failedNetworkRequests.length,
    responsiveOverflowsCount: reportObj.responsiveOverflows.length,
    responsiveChecksRun: reportObj.responsiveChecksRun,
    mobileMenuJourney: reportObj.mobileMenuJourney,
    reducedMotionJourney: reportObj.reducedMotionJourney,
    axeViolationsSummary: perfAndAxeResults.map((p) => ({
      route: p.route,
      viewport: p.viewport,
      lcpMs: p.lcpMs,
      fcpMs: p.fcpMs,
      cls: p.cls,
      totalKb: Math.round(p.bytes.total / 1024),
      violations: p.axeResult?.violations ?? [],
    })),
  }, null, 2));
} finally {
  client?.close();
  chromeProc?.kill();
  serverProc.kill();
}
