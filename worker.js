import { onRequestPost } from "./functions/api/booking.js";
import { onRequestGet as onRequestYouTubeFeed } from "./functions/api/youtube-feed.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/booking") {
      if (request.method !== "POST") {
        return Response.json(
          { ok: false, message: "Method not allowed." },
          { status: 405, headers: { Allow: "POST" } },
        );
      }

      return onRequestPost({ request, env });
    }

    if (pathname === "/api/youtube-feed") {
      if (request.method !== "GET") {
        return Response.json(
          { error: "Method not allowed." },
          { status: 405, headers: { Allow: "GET" } },
        );
      }

      return onRequestYouTubeFeed({ request, env });
    }

    if (pathname.startsWith("/api/")) {
      return Response.json(
        { ok: false, message: "Not found." },
        { status: 404 },
      );
    }

    return env.ASSETS.fetch(request);
  },
};
