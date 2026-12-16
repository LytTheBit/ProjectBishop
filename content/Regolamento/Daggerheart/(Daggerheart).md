---
dg-publish: true
aliases:
  - Manuali Daggerheart
tags:
  - Indice
Template: "[[Indice]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Daggerheart
> ## Dettagli
> *Manuali di Daggerheart in italiano e in inglese*

I manuali di Daggerheart, il sistema usato in [[(Tales of the Accademy)]].

## Manuali
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Manuali"
FROM "Regolamento/Daggerheart"
WHERE Template = [[Manuale]] AND dg-publish = true
SORT file.name ASC
```
