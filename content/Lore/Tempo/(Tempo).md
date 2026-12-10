---
dg-publish: true
aliases:
  - Tempo
tags:
Template: "[[Indice]]"
Immagine: "![[Stagioni su Harret.jpeg]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Tempo
> ![[Stagioni su Harret.jpeg]]
> ## Dettagli
> *Calendario, mesi, giorni e stagioni di Harret*

Su [[Pianeta di Harret|Harret]] l'anno conta 12 [[(Mesi)|mesi]] da 30 giorni, divisi in [[Seimane|seimane]] da 6 [[(Giorni)|giorni]] e in 6 [[Stagioni su Harret|stagioni]]. Gli anni si contano dalla caduta dell'impero (D.I. dopo, P.I. prima).

Per vedere sessioni, feste e compleanni apri il [calendario](/calendario).

## Sezioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sezioni"
FROM "Lore/Tempo"
WHERE Template = [[Indice]] AND file.name != this.file.name AND dg-publish = true
SORT file.name ASC
```

## Pagine
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Tempo"
FROM "Lore/Tempo"
WHERE file.folder = this.file.folder AND Template != [[Indice]] AND dg-publish = true
SORT file.name ASC
```
