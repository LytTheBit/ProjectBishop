---
dg-publish: true
aliases:
  - Luoghi
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Accademia di Wissen.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Luoghi
> ![[Accademia di Wissen.png]]
> ## Dettagli
> *Castelli, città, templi e altri luoghi notevoli*

I luoghi di Harret visitati o citati nelle campagne.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Luoghi"
FROM "Mondo/Harret/Luoghi"
WHERE Template = [[Posto]] AND dg-publish = true
SORT file.name ASC
```
