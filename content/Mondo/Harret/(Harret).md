---
dg-publish: true
aliases:
  - Cartella Harret
tags:
Template: "[[Indice]]"
Immagine: "![[Harret.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Harret
> ![[Harret.png]]
> ## Dettagli
> *Nazioni, luoghi e geografia del pianeta*

Tutto ciò che si trova sul [[Pianeta di Harret|pianeta di Harret]]: regni e città, luoghi notevoli, montagne, foreste e mari. Per orientarti apri il [[Mappamondo]].

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Mondo/Harret"
WHERE Template = [[Indice]] AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```

## Pagine
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Harret"
FROM "Mondo/Harret"
WHERE file.folder = this.file.folder AND Template != [[Indice]] AND dg-publish = true
SORT file.name ASC
```
