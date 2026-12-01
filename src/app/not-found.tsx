import NoteShell from "@/components/NoteShell";
import { getViewer } from "@/lib/auth/viewer";
import { getVault } from "@/lib/content/vault";

export default async function NotFound() {
  const viewer = await getViewer();
  const vault = await getVault(viewer.role);
  return (
    <NoteShell viewer={viewer} tree={vault.tree}>
      {viewer.role === "pending" ? (
        <>
          <h1 className="page-title">Account in attesa</h1>
          <p>
            Il tuo account è stato creato, ma il Master deve ancora approvarlo. Fino ad allora puoi vedere solo le
            pagine pubbliche.
          </p>
        </>
      ) : (
        <>
          <h1 className="page-title">Pagina non trovata</h1>
          <p>
            Questa pagina non esiste, oppure non è ancora stata pubblicata. Prova la ricerca (Ctrl K) o l&apos;indice a
            lato.
          </p>
        </>
      )}
    </NoteShell>
  );
}
