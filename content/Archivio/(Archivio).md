---
dg-publish: true
aliases:
  - Caotici
tags:
dg-note-icon: Lore
Template: "[[Lore]]"
Immagine: "![[Archivio.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Archivio
> ![[Archivio.png]]
> ## Dettagli
> *Lettere e documenti apparsi nella campagna*


Sono qui conservate lettere e altri documenti apparsi nel corso delle campagne.
.
.
.
.
.
.
.
.
.
.
.


## Lettere

```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Caotici"
FROM "Archivio"
WHERE dg-publish = true AND Template = [[Lettere]]
SORT file.name ASC
```

## Documenti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Lettere"
FROM "Archivio"
WHERE dg-publish = true AND Template = [[Documento]]
SORT file.name ASC
```