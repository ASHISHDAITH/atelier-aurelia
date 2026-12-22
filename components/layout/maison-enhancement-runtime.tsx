"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SPOTLIGHT_SELECTOR =
  ".generation-card, .collection-path-link, .discovery-feature-card, .collection-index-card, .collection-editorial-reference, .hero-video-toggle";
const REVEAL_SELECTOR =
  ".house-introduction, .generation-edit, .expressions, .collection-paths, .maison-section, .salon-section, .discovery-index-section, .current-edit-feature, .existing-collections, .maison-editorial-note, .collection-editorial-references";

export function MaisonEnhancementRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    let scrollFrame = 0;
    const updateScrollHorizon = () => {
      scrollFrame = 0;
      const horizon = document.querySelector<HTMLElement>(".scroll-horizon");
      if (!horizon) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      horizon.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollHorizon);
    };
    updateScrollHorizon();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let pointerFrame = 0;
    let activeSpot: HTMLElement | null = null;
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse") return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(SPOTLIGHT_SELECTOR) ?? null;
      if (activeSpot && activeSpot !== target) {
        activeSpot.removeAttribute("data-spot-active");
      }
      activeSpot = target;
      if (!target) return;
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const x = `${Math.round(event.clientX - rect.left)}px`;
        const y = `${Math.round(event.clientY - rect.top)}px`;
        target.style.setProperty("--mx", x);
        target.style.setProperty("--my", y);
        target.setAttribute("data-spot-active", "true");
      });
    };

    const clearSpot = () => {
      if (activeSpot) {
        activeSpot.removeAttribute("data-spot-active");
        activeSpot = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", clearSpot);

    const nodes = [...document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)];
    let observer: IntersectionObserver | null = null;

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      const viewportThreshold = window.innerHeight * 0.94;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).setAttribute("data-reveal", "visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
      );

      for (const el of nodes) {
        if (el.getBoundingClientRect().top > viewportThreshold) {
          el.setAttribute("data-reveal", "ready");
          observer.observe(el);
        } else {
          el.setAttribute("data-reveal", "visible");
        }
      }
    } else {
      for (const el of nodes) el.setAttribute("data-reveal", "visible");
    }

    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(pointerFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", clearSpot);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
