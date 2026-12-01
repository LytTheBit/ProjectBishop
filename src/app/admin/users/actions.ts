"use server";

import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ASSIGNABLE_ROLES } from "@/lib/auth/roles";
import { getViewer } from "@/lib/auth/viewer";
import { createClient } from "@/lib/supabase/server";

export async function setRole(formData: FormData) {
  const viewer = await getViewer();
  if (viewer.role !== "master" || !viewer.user) notFound();

  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!id || !(ASSIGNABLE_ROLES as readonly string[]).includes(role)) return;
  if (id === viewer.user.id) return; // a master cannot demote themselves and lock the wiki

  // Row-level security enforces "masters only" again at the database.
  const supabase = await createClient();
  await supabase.from("profiles").update({ role }).eq("id", id);
  revalidatePath("/admin/users");
}
