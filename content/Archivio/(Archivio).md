---
dg-publish: true
aliases:
  - Archivio
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Archivio.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Archivio
> ![[Archivio.png]]
> ## Dettagli
> *Lettere e documenti apparsi nelle campagne*

Sono qui conservati lettere, documenti e altri scritti trovati o scambiati nel corso delle campagne.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Archivio"
WHERE contains(tags, "Indice") AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```

## Documenti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Documenti"
FROM "Archivio"
WHERE Template = [[Documento]] AND dg-publish = true
SORT file.name ASC
```
