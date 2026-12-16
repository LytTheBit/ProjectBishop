---
dg-publish: true
aliases:
  - Organizzazioni
  - Gilde e ordini
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Emblema gilda.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Organizzazioni
> ![[Emblema gilda.png]]
> ## Dettagli
> *Gilde, ordini, accademie e confraternite*

Gruppi di privati cittadini riuniti per uno scopo comune: commercio, studio, guerra o fede.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Organizzazioni"
FROM "Fazioni/Organizzazioni"
WHERE Template = [[Organizzazione]] AND dg-publish = true
SORT file.name ASC
```
