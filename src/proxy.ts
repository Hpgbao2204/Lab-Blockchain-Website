import { NextResponse, type NextRequest } from "next/server";

/**
 * Crawlers get 403 on the venue lookup. Its tens of thousands of pages kept waking the database
 * and used up Neon's free-plan quota; robots.txt asks them to stay away, this enforces it for the
 * ones that announce themselves (most do). Only /venues and its API run through here.
 */
const BOT = /bot|crawl|spider|slurp|scrap|fetch|archiver|facebookexternalhit|bingpreview|headless|python-requests|python-urllib|curl|wget|go-http-client|httpclient|okhttp|axios|node-fetch|java\//i;

export function proxy(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return new NextResponse("Not available to automated clients.", { status: 403, headers: { "X-Robots-Tag": "noindex" } });
  return NextResponse.next();
}

export const config = { matcher: ["/venues", "/venues/:path*", "/api/v1/venues", "/api/v1/venues/:path*"] };
