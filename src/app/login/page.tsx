import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth/viewer";
import { safeNext } from "@/lib/auth/safeNext";
import { signIn, signUp } from "./actions";

export const metadata: Metadata = { title: "Accedi" };
export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  missing: "Inserisci email e password.",
  credentials: "Email o password non corretti.",
  weak: "La password deve avere almeno 8 caratteri.",
  signup: "Non è stato possibile creare l'account. Riprova.",
  callback: "Il link di conferma non è valido o è scaduto.",
};
const MESSAGES: Record<string, string> = {
  confirm: "Controlla la tua email: ti abbiamo inviato un link per confermare l'account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const viewer = await getViewer();
  if (viewer.user || viewer.devMode) redirect("/");

  const next = safeNext(params.next);
  const error = params.error ? ERRORS[params.error] : undefined;
  const message = params.message ? MESSAGES[params.message] : undefined;

  return (
    <main className="login">
      <form className="login-card">
        <h1>Accedi alla wiki</h1>
        <p className="login-lead">
          Entra con il tuo account. Se è la prima volta, crealo: il Master dovrà approvarlo prima che tu possa leggere
          le pagine riservate.
        </p>

        {error && <p className="notice notice-error" role="alert">{error}</p>}
        {message && <p className="notice" role="status">{message}</p>}

        <input type="hidden" name="next" value={next} />
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" minLength={8} required />
        </label>
        <label>
          Nome visibile <span className="hint">(solo per creare l&apos;account)</span>
          <input type="text" name="display_name" autoComplete="nickname" maxLength={60} />
        </label>

        <div className="login-actions">
          <button type="submit" formAction={signIn} className="button">
            Entra
          </button>
          <button type="submit" formAction={signUp} className="button button-secondary" formNoValidate>
            Crea account
          </button>
        </div>
      </form>
    </main>
  );
}
