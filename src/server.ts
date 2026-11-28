import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

const CANONICAL_HOST = "www.avalancherevamp.com";
const APEX_HOST = "avalancherevamp.com";

function canonicalRedirect(request: Request) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const isProductionHost = host === CANONICAL_HOST || host === APEX_HOST;

  let pathname = url.pathname;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.replace(/\/+$/, "");
  }
  if (pathname === "/website-growth") {
    pathname = "/blog/website-growth";
  }

  const destinationHost = host === APEX_HOST ? CANONICAL_HOST : host;
  const needsRedirect =
    (isProductionHost && (host !== CANONICAL_HOST || url.protocol !== "https:")) ||
    pathname !== url.pathname ||
    destinationHost !== host;

  if (!needsRedirect) return null;

  const destination = new URL(request.url);
  destination.hostname = destinationHost;
  destination.pathname = pathname || "/";
  if (isProductionHost) {
    destination.protocol = "https:";
    destination.port = "";
  }
  return new Response(null, {
    status: 301,
    headers: { location: destination.toString() },
  });
}

const PREVIEW_HOST_SUFFIXES = [".vercel.app", ".pages.dev", ".workers.dev"];

function isPreviewHost(request: Request) {
  const host = new URL(request.url).hostname.toLowerCase();
  return PREVIEW_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

function applyPreviewNoindex(response: Response, request: Request) {
  if (!isPreviewHost(request)) return response;

  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = canonicalRedirect(request);
    if (redirect) return redirect;

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return applyPreviewNoindex(normalized, request);
    } catch (error) {
      console.error(error);
      return applyPreviewNoindex(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        request,
      );
    }
  },
};
