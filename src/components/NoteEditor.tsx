"use client";

import Link from "next/link";
import { useActionState, useRef, useState, useTransition, type ReactNode } from "react";
import { UploadError, uploadMedia } from "@/lib/uploadClient";

type State = { error?: string };

interface Props {
  action: (prev: State, formData: FormData) => Promise<State>;
  preview: (body: string, path: string) => Promise<string>;
  /** Path of the note being edited ("" for a new page). */
  path: string;
  initialBody: string;
  mode: "direct" | "propose";
  /** Signed-in user: uploaded files go to a folder named after this id. */
  userId: string;
  /** Where "Annulla" goes. */
  cancelHref: string;
  /** Extra fields rendered before the text area (title/folder of a new page). */
  children?: ReactNode;
}

// Tabler Icons (MIT): photo, file-type-pdf.
const ICON_PHOTO =
  '<path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/>';
const ICON_LINK =
  '<path d="M9 15l6 -6"/><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"/><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"/>';
const ICON_PDF =
  '<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4"/><path d="M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6"/><path d="M17 18h2"/><path d="M20 15h-3v6"/><path d="M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1"/>';

function Icon({ svg }: { svg: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export default function NoteEditor({ action, preview, path, initialBody, mode, userId, cancelHref, children }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const [body, setBody] = useState(initialBody);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [html, setHtml] = useState("");
  const [loading, startLoading] = useTransition();

  const textarea = useRef<HTMLTextAreaElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const pdfInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState("");

  function showPreview() {
    setTab("preview");
    startLoading(async () => setHtml(await preview(body, path)));
  }

  /** Puts text at the cursor (or replaces the selection) on its own line. */
  function insertAtCursor(text: string) {
    const el = textarea.current;
    const start = el?.selectionStart ?? body.length;
    const end = el?.selectionEnd ?? body.length;
    setBody((current) => {
      const before = current.slice(0, start);
      const after = current.slice(end);
      const lead = before && !before.endsWith("\n") ? "\n\n" : "";
      const tail = after && !after.startsWith("\n") ? "\n\n" : "";
      return before + lead + text + tail + after;
    });
    // Put the cursor after the inserted text once React has re-rendered.
    requestAnimationFrame(() => el?.focus());
  }

  const EMBED_TEMPLATE = "```incorpora\nhttps://\naltezza: 800\n```";

  async function uploadAll(files: File[]) {
    if (files.length === 0) return;
    setUploadError("");
    setUploading((n) => n + files.length);
    for (const file of files) {
      try {
        insertAtCursor(await uploadMedia(file, userId));
      } catch (err) {
        setUploadError(err instanceof UploadError ? err.message : "Caricamento non riuscito. Riprova.");
      } finally {
        setUploading((n) => n - 1);
      }
    }
  }

  function onPicked(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    void uploadAll(files);
  }

  const mediaFilesOf = (list: DataTransfer | null) =>
    Array.from(list?.files ?? []).filter((f) => f.type.startsWith("image/") || f.type === "application/pdf");

  return (
    <form action={formAction} className="editor">
      <input type="hidden" name="path" value={path} />
      {children}

      <div className="editor-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "write"} onClick={() => setTab("write")}>
          Scrivi
        </button>
        <button type="button" role="tab" aria-selected={tab === "preview"} onClick={showPreview}>
          Anteprima
        </button>
      </div>

      {tab === "write" && (
        <div className="editor-toolbar">
          <button type="button" className="button button-small button-secondary" onClick={() => imageInput.current?.click()} disabled={uploading > 0}>
            <Icon svg={ICON_PHOTO} /> Immagine
          </button>
          <button type="button" className="button button-small button-secondary" onClick={() => pdfInput.current?.click()} disabled={uploading > 0}>
            <Icon svg={ICON_PDF} /> PDF
          </button>
          <button type="button" className="button button-small button-secondary" onClick={() => insertAtCursor(EMBED_TEMPLATE)} title="Incorpora un file da OneDrive, Google Drive o YouTube (per file troppo grandi da caricare)">
            <Icon svg={ICON_LINK} /> Incorpora
          </button>
          <span className="hint">
            {uploading > 0 ? "Carico il file…" : "Oppure trascina o incolla un file nel testo."}
          </span>
          <input ref={imageInput} type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden onChange={onPicked} />
          <input ref={pdfInput} type="file" accept="application/pdf" hidden onChange={onPicked} />
        </div>
      )}
      {uploadError && (
        <p className="notice notice-error" role="alert">
          {uploadError}
        </p>
      )}

      {/* Kept mounted (just hidden) so the text is always submitted. */}
      <textarea
        ref={textarea}
        name="body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        onPaste={(e) => {
          const files = mediaFilesOf(e.clipboardData);
          if (files.length) {
            e.preventDefault();
            void uploadAll(files);
          }
        }}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("Files")) e.preventDefault();
        }}
        onDrop={(e) => {
          const files = mediaFilesOf(e.dataTransfer);
          if (files.length) {
            e.preventDefault();
            void uploadAll(files);
          }
        }}
        className="editor-text"
        hidden={tab !== "write"}
        spellCheck
        required
      />
      {tab === "preview" && (
        <div className="editor-preview prose">
          {loading ? <p>Carico l&apos;anteprima…</p> : <div dangerouslySetInnerHTML={{ __html: html }} />}
        </div>
      )}

      {mode === "propose" && (
        <label className="editor-message">
          Nota per il Master <span className="hint">(facoltativa: cosa hai cambiato e perché)</span>
          <input type="text" name="message" maxLength={500} />
        </label>
      )}

      {state.error && (
        <p className="notice notice-error" role="alert">
          {state.error}
        </p>
      )}

      <div className="editor-actions">
        <button type="submit" className="button" disabled={pending || uploading > 0}>
          {pending ? "Invio…" : mode === "direct" ? "Salva" : "Invia proposta"}
        </button>
        <Link href={cancelHref} className="button button-secondary">
          Annulla
        </Link>
      </div>
    </form>
  );
}
