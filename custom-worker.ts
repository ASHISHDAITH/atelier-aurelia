import { default as handler } from "./.open-next/worker.js";
import { securityHeaders } from "./lib/security-config";

const customWorker = {
  async fetch(
    request: Request,
    env: unknown,
    ctx: unknown
  ): Promise<Response> {
    // Pass the request to the OpenNext Worker.
    const response = await handler.fetch(request, env, ctx);

    const pathname = new URL(request.url).pathname;
    const isPublicMedia = pathname.startsWith("/media/");

    // Apply security headers to optimized images and public media.
    const requiresSecurityHeaders =
      pathname === "/_next/image" ||
      isPublicMedia;

    if (!requiresSecurityHeaders) {
      return response;
    }

    const headers = new Headers(response.headers);

    for (const { key, value } of securityHeaders) {
      headers.set(key, value);
    }

    // Public media uses stable filenames rather than content hashes. A short
    // browser cache reduces repeat requests without keeping replacements stale
    // for a full year. Do not cache range responses or non-success responses.
    if (
      isPublicMedia &&
      request.method === "GET" &&
      !request.headers.has("range") &&
      response.status === 200 &&
      !headers.has("Set-Cookie")
    ) {
      headers.set(
        "Cache-Control",
        "public, max-age=3600, stale-while-revalidate=86400",
      );
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

export default customWorker;
