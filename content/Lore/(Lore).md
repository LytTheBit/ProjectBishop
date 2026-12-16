---
dg-publish: true
aliases:
  - Lore
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Cosmite.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Lore
> ![[Cosmite.png]]
> ## Dettagli
> *Storia, usanze, materiali e misteri di Harret*

Qui si raccoglie tutto ciò che descrive come funziona il mondo: religione, tempo e calendario, cibi, materiali e curiosità dell'ambientazione.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Lore"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```

## Pagine
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Lore"
FROM "Lore"
WHERE file.folder = this.file.folder AND !contains(tags, "Indice") AND dg-publish = true
SORT file.name ASC
```
