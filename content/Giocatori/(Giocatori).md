---
dg-publish: true
aliases:
  - Giocatori
  - Players
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Persona Placeholder.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Giocatori
> ![[Persona Placeholder.png]]
> ## Dettagli
> *Le persone sedute al tavolo*

Le schede delle persone reali che giocano su Harret. Questa sezione è visibile solo a giocatori e Master.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Giocatori"
FROM "Giocatori"
WHERE Template = [[Persona Reale]] AND dg-publish = true
SORT file.name ASC
```
