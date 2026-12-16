---
dg-publish: true
aliases:
  - Armi
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Concept Oggetti.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Armi
> ![[Concept Oggetti.png]]
> ## Dettagli
> *Armi comuni, magiche e leggendarie*

Le armi notevoli dell'ambientazione.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Armi"
FROM "Oggetti/Armi"
WHERE Template = [[Oggetti]] AND dg-publish = true
SORT file.name ASC
```
