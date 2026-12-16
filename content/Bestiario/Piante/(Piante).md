---
dg-publish: true
aliases:
  - Piante
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Pini spezzati bozza.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Piante
> ![[Pini spezzati bozza.png]]
> ## Dettagli
> *Flora magica e non di Harret*

> [!question] In sviluppo
> L'ambientazione è ancora in corso di sviluppo!
> Se hai idee per piante da aggiungere all'ambientazione non farti scrupoli a suggerirle!

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Piante"
FROM "Bestiario/Piante"
WHERE file.folder = this.file.folder AND !contains(tags, "Indice") AND dg-publish = true
SORT file.name ASC
```
