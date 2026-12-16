---
dg-publish: true
aliases:
  - PG
  - Personaggi giocanti
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Matamata.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Personaggi giocanti
> ![[Matamata.png]]
> ## Dettagli
> *Gli eroi (e non) interpretati dai giocatori*

I personaggi interpretati dai [[(Giocatori)|giocatori]] nelle varie campagne.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "PG"
FROM "Personaggi/PG"
WHERE Template = [[PG]] AND dg-publish = true
SORT file.name ASC
```
