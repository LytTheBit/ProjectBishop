---
dg-publish: true
aliases:
tags:
  - "#Lore"
  - Fazione
  - Gilda
  - Famiglia
  - Religione
dg-note-icon: Info
Template: "[[Info]]"
Argomento: Fazioni su Harret
dg-content-classes: dg-cards
---
> [!warning] Attenzione
> Questa nota è ancora in fase di creazione, potrebbe essere incompleta o errata!


Esistono diverse tipi di fazioni. Famiglie nobili, bande mercenarie, gilde di vario tipo.
In questa pagina elenchiamo e spieghiamo alcuni tipi di fazione per facilitarne la ricerca.

## Famiglia nobile
Sono qui riportate la lista delle famiglie nobili esplorate nel ambientazione. Ogni regno elenca e cataloga le famiglie in modo diverso, con ranghi e titoli diversi. Per maggiori informazioni: [[(TODO) Nobiltà]]

```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Famiglie"
FROM "Fazioni"
WHERE Template = [[Famiglia]] AND dg-publish = true AND Template != [[Info]]
SORT file.name ASC
```

## Organizzazioni
Un Organizzazione è un gruppo composta da privati cittadini, riuntiti in confederazioni e unioni di diverso tipo e scopo. 
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Gilde"
FROM "Fazioni"
WHERE Template = [[Organizzazione]] AND dg-publish = true AND Template != [[Info]]
SORT file.name ASC
```

