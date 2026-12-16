---
dg-publish: true
aliases:
  - Sessioni di Tales of the Accademy
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Accademia di Wissen.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Sessioni
> ![[Accademia di Wissen.png]]
> ## Dettagli
> *Riassunti e trascrizioni delle sessioni*

Le trascrizioni delle sessioni di [[(Tales of the Accademy)]], in ordine. Le date in game delle sessioni compaiono anche nel [calendario](/calendario).



## Trascrizioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Trascrizioni"
FROM "Campagne/Tales of the Accademy/Trascrizioni"
WHERE Template = [[Sessione - trascrizione]] AND dg-publish = true
SORT length(file.name) ASC, file.name ASC
```
