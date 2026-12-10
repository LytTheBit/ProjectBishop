---
dg-publish: true
aliases:
  - Sessioni di Tales of the Accademy
tags:
Template: "[[Indice]]"
Immagine: "![[Accademia di Wissen.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Sessioni
> ![[Accademia di Wissen.png]]
> ## Dettagli
> *Riassunti e trascrizioni delle sessioni*

I resoconti delle sessioni di [[(Tales of the Accademy)]], in ordine. Le date in game delle sessioni compaiono anche nel [calendario](/calendario).

## Riassunti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Riassunti"
FROM "Campagne/Tales of the Accademy/Sessioni"
WHERE Template = [[Sessione - riassunto]] AND dg-publish = true
SORT length(file.name) ASC, file.name ASC
```

## Trascrizioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Trascrizioni"
FROM "Campagne/Tales of the Accademy/Sessioni"
WHERE Template = [[Sessione - trascrizione]] AND dg-publish = true
SORT length(file.name) ASC, file.name ASC
```
