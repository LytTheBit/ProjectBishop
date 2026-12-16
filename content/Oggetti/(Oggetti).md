---
dg-publish: true
aliases:
  - Oggetti
  - Oggetti magici
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Concept Oggetti.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Oggetti
> ![[Concept Oggetti.png]]
> ## Dettagli
> *Artefatti e capolavori dell'artigianato. Oggetti impregnati di magia o di arte della fabbricazione*

Armi, armature e oggetti magici o unici incontrati nelle campagne.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Oggetti"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```
