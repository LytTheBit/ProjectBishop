---
dg-publish: true
aliases:
  - Sogni
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Archivio.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Sogni
> ![[Archivio.png]]
> ## Dettagli
> *Visioni e sogni vissuti dai personaggi*

I sogni dei personaggi: frammenti di ricordi, presagi o messaggi da qualcosa di più grande.

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Sogni"
FROM "Archivio/Sogni"
WHERE Template = [[Sogno]] AND dg-publish = true
SORT file.name ASC
```
