import NoteShell from "@/components/NoteShell";
import { getVault } from "@/lib/content/vault";

export default async function NotFound() {
  const vault = await getVault();
  return (
    <NoteShell tree={vault.tree}>
      <h1 className="page-title">Pagina non trovata</h1>
      <p>Questa pagina non esiste, oppure non è ancora stata pubblicata. Prova la ricerca (Ctrl K) o l&apos;indice a lato.</p>
    </NoteShell>
  );
}
