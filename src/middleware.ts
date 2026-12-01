import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // Skip static assets; everything else refreshes the session cookie.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.png|img/).*)"],
};
