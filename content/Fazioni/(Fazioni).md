---
dg-publish: true
aliases:
  - Fazioni
  - Gilde
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Emblema gilda.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Fazioni
> ![[Emblema gilda.png]]
> ## Dettagli
> *Famiglie nobili, gilde, ordini e organizzazioni*

Esistono diversi tipi di fazioni: famiglie nobili, bande mercenarie, gilde di vario tipo.
In questa pagina elenchiamo e spieghiamo alcuni tipi di fazione per facilitarne la ricerca.

## Famiglie nobili
Sono qui riportate le famiglie nobili esplorate nell'ambientazione. Ogni regno elenca e cataloga le famiglie in modo diverso, con ranghi e titoli diversi. Per maggiori informazioni: [[(TODO) Nobiltà]]

```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Famiglie"
FROM "Fazioni"
WHERE Template = [[Famiglia]] AND dg-publish = true
SORT file.name ASC
```

## Organizzazioni
Un'organizzazione è un gruppo composto da privati cittadini, riuniti in confederazioni e unioni di diverso tipo e scopo.

```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Organizzazioni"
FROM "Fazioni"
WHERE Template = [[Organizzazione]] AND dg-publish = true
SORT file.name ASC
```
