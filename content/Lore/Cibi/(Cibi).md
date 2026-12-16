---
dg-publish: true
aliases:
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Stagioni su Harret.jpeg]]"
dg-content-classes: dg-cards
---
> [!question] In sviluppo
> L'ambientazione è ancora in corso di sviluppo! 
> Se hai idee per cibi da aggiungere al ambientazione non farti scrupoli a suggerirle!!!

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Cibi"
FROM "Lore/Cibi"
WHERE Template = [[Cibo]] AND dg-publish = true
SORT file.name ASC
```
