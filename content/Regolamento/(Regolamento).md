---
dg-publish: true
aliases:
  - Regolamento
  - Manuali
tags:
  - Indice
Template: "[[Indice]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Regolamento
> ## Dettagli
> *Manuali e regole dei sistemi di gioco*

I manuali dei sistemi usati nelle campagne. Questa sezione è visibile solo a giocatori e Master.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Regolamento"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```
