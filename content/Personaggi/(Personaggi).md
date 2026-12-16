---
dg-publish: true
aliases:
  - Personaggi
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Persona Placeholder.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Personaggi
> ![[Persona Placeholder.png]]
> ## Dettagli
> *Personaggi giocanti e non giocanti*

Gli abitanti di Harret: i [[(PG)|personaggi giocanti]] e tutti i [[(NPC)|personaggi non giocanti]] incontrati nelle campagne.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Personaggi"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```
