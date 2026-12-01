import type { Visibility } from "@/lib/content/types";

/**
 * master    – sees and edits everything
 * player    – reads the campaign, proposes edits, edits own characters (phase 3)
 * spectator – read-only
 * pending   – signed up, waiting for the master's approval: sees public notes only
 * anonymous – not signed in: public notes only
 */
export type Role = "master" | "player" | "spectator" | "pending" | "anonymous";

export const ASSIGNABLE_ROLES = ["pending", "spectator", "player", "master"] as const;

export const ROLE_LABELS: Record<Role, string> = {
  master: "Master",
  player: "Giocatore",
  spectator: "Spettatore",
  pending: "In attesa",
  anonymous: "Ospite",
};

export function canSee(role: Role, visibility: Visibility): boolean {
  if (role === "master") return true;
  if (visibility === "public") return true;
  if (visibility === "players") return role === "player" || role === "spectator";
  return false; // "dm"
}

export interface Viewer {
  role: Role;
  user: { id: string; email: string | null; displayName: string } | null;
  /** True when AUTH_DISABLED=true (local development only). */
  devMode: boolean;
}
