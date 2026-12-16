---
dg-publish: true
aliases:
  - Bestiario
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Concept Animali.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Bestiario
> ![[Concept Animali.png]]
> ## Dettagli
> *Creature, specie e piante del Cosmo*

Il bestiario raccoglie le creature che popolano [[(Pianeta di Harret)|Harret]] e gli altri pianeti del [[Cosmo]]: dagli animali comuni alle specie senzienti, fino ai [[(Caotici)|Caotici]] e ai [[(Celestiali)|Celestiali]].

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Bestiario"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```
