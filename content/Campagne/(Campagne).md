---
dg-publish: true
aliases:
  - Campagne
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Icona Tales of the Academy.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Campagne
> ![[Icona Tales of the Academy.png]]
> ## Dettagli
> *Le campagne giocate su Harret*

Le campagne di D&D 5e e Daggerheart ambientate su [[(Pianeta di Harret)|Harret]]. Ogni campagna ha la sua cartella con sessioni, quest e misteri.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Campagne"
FROM "Campagne"
WHERE contains(tags, "Campagna") AND dg-publish = true
SORT file.name ASC
```
