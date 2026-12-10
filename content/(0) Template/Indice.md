---
dg-publish: true
aliases:
  - 
tags:
Template: "[[Indice]]"
Immagine:
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Nome della cartella
> ![[Immagine.png]]
> ## Dettagli
> *Breve descrizione della sezione*

Introduzione alla sezione.

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Percorso/della/cartella"
WHERE Template = [[Indice]] AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Pagine"
FROM "Percorso/della/cartella"
WHERE file.folder = this.file.folder AND Template != [[Indice]] AND dg-publish = true
SORT file.name ASC
```
