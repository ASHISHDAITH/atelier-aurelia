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

    // Apply security headers to optimized images and public media.
    const requiresSecurityHeaders =
      pathname === "/_next/image" ||
      pathname.startsWith("/media/");

    if (!requiresSecurityHeaders) {
      return response;
    }

    const headers = new Headers(response.headers);

    for (const { key, value } of securityHeaders) {
      headers.set(key, value);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

export default customWorker;