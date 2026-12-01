"use client";

import { useActionState, useState, useTransition, type ReactNode } from "react";

type State = { error?: string };

interface Props {
  action: (prev: State, formData: FormData) => Promise<State>;
  preview: (body: string, path: string) => Promise<string>;
  /** Path of the note being edited ("" for a new page). */
  path: string;
  initialBody: string;
  mode: "direct" | "propose";
  /** Extra fields rendered before the text area (title/folder of a new page). */
  children?: ReactNode;
}

export default function NoteEditor({ action, preview, path, initialBody, mode, children }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const [body, setBody] = useState(initialBody);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [html, setHtml] = useState("");
  const [loading, startLoading] = useTransition();

  function showPreview() {
    setTab("preview");
    startLoading(async () => setHtml(await preview(body, path)));
  }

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

      {/* Kept mounted (just hidden) so the text is always submitted. */}
      <textarea
        name="body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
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
        <button type="submit" className="button" disabled={pending}>
          {pending ? "Invio…" : mode === "direct" ? "Salva" : "Invia proposta"}
        </button>
      </div>
    </form>
  );
}
