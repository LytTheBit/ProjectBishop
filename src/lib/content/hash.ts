import { createHash } from "node:crypto";

/** Fingerprint of a note body, used to detect that the file changed after an edit was made. */
export function sha1(text: string): string {
  return createHash("sha1").update(text).digest("hex");
}
