import Link from "next/link";
import { ROLE_LABELS, type Viewer } from "@/lib/auth/roles";
import { signOut } from "@/app/login/actions";

export default function AccountBadge({ viewer }: { viewer: Viewer }) {
  if (viewer.devMode) {
    return (
      <div className="account">
        <p className="account-name">Modalità locale</p>
        <p className="account-role">Stai vedendo il sito come: {ROLE_LABELS[viewer.role]}</p>
      </div>
    );
  }

  if (!viewer.user) {
    return (
      <div className="account">
        <Link href="/login" className="button">
          Accedi
        </Link>
      </div>
    );
  }

  const canWrite = viewer.role === "player" || viewer.role === "master";
  return (
    <div className="account">
      <p className="account-name">{viewer.user.displayName}</p>
      <p className="account-role">{ROLE_LABELS[viewer.role]}</p>
      <ul className="account-links">
        {canWrite && (
          <>
            <li>
              <Link href="/nuova-pagina">Nuova pagina</Link>
            </li>
            <li>
              <Link href="/proposte">Proposte</Link>
            </li>
          </>
        )}
        {viewer.role === "master" && (
          <>
            <li>
              <Link href="/admin/users">Utenti</Link>
            </li>
            <li>
              <Link href="/admin/schede">Schede PG</Link>
            </li>
          </>
        )}
      </ul>
      <form action={signOut}>
        <button type="submit" className="link-button">
          Esci
        </button>
      </form>
    </div>
  );
}
