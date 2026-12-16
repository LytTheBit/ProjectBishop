---
dg-publish: true
aliases:
  - NPC
  - Personaggi non giocanti
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[I tre Moblin.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Personaggi non giocanti
> ![[I tre Moblin.png]]
> ## Dettagli
> *Alleati, rivali e comparse delle campagne*

Tutti i personaggi non giocanti incontrati nelle campagne.

## Tutti gli NPC
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "NPC"
FROM "Personaggi/NPC"
WHERE (Template = [[NPC]] OR Template = [[NPC-Araldo]]) AND dg-publish = true
SORT file.name ASC
```
