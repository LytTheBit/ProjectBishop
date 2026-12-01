import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Role, Viewer } from "./roles";

const KNOWN_ROLES: Role[] = ["master", "player", "spectator", "pending"];

/** Who is looking at the page. Cached per request. */
export const getViewer = cache(async (): Promise<Viewer> => {
  if (process.env.AUTH_DISABLED === "true") {
    if (process.env.VERCEL) {
      throw new Error("AUTH_DISABLED=true is for local development only and is refused on Vercel.");
    }
    // DEV_ROLE previews what each role sees, without Supabase. Default: master.
    const dev = process.env.DEV_ROLE as Role | undefined;
    const role = dev && KNOWN_ROLES.includes(dev) ? dev : "master";
    return { role, user: null, devMode: true };
  }
  if (!isSupabaseConfigured) {
    throw new Error(
      "Auth is not configured. Copy .env.example to .env.local and set the Supabase keys, " +
        "or set AUTH_DISABLED=true for local-only use.",
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { role: "anonymous", user: null, devMode: false };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, display_name, avatar_path")
    .eq("id", data.user.id)
    .maybeSingle();

  const role = KNOWN_ROLES.includes(profile?.role as Role) ? (profile!.role as Role) : "pending";
  return {
    role,
    user: {
      id: data.user.id,
      email: data.user.email ?? null,
      displayName: profile?.display_name ?? data.user.email?.split("@")[0] ?? "Viaggiatore",
      avatarPath: profile?.avatar_path ?? null,
    },
    devMode: false,
  };
});
