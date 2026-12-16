---
dg-publish: true
aliases:
  - Lettere
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Lettera.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Lettere
> ![[Lettera.png]]
> ## Dettagli
> *Corrispondenza ricevuta, scritta o intercettata dai personaggi*

Le lettere scambiate tra i personaggi delle campagne. Alcune sono vere, altre... meno.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Lettere"
FROM "Archivio/Lettere"
WHERE Template = [[Lettere]] AND dg-publish = true
SORT file.name ASC
```
