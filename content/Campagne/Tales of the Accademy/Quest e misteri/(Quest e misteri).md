---
dg-publish: true
aliases:
  - Quest
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Icona Quest.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Quest e misteri
> ![[Icona Quest.png]]
> ## Dettagli
> *Incarichi, prove e misteri della campagna*

Le quest e i misteri incontrati dal gruppo durante [[(Tales of the Accademy)]].

## In corso
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Campagne/Tales of the Accademy/Quest e misteri"
WHERE Template = [[Quest]] AND dg-publish = true AND Completata != true
SORT file.name ASC
```

## Completate
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Campagne/Tales of the Accademy/Quest e misteri"
WHERE Template = [[Quest]] AND dg-publish = true AND Completata = true
SORT file.name ASC
```
