---
dg-publish: true
aliases:
  - Famiglie
  - Famiglie nobili
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Emblema familiare.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Famiglie nobili
> ![[Emblema familiare.png]]
> ## Dettagli
> *Casate e clan nobili dell'ambientazione*

Le famiglie nobili di Harret. Ogni regno ha i suoi titoli e ranghi: per orientarti vedi [[(TODO) Nobiltà]].

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Famiglie"
FROM "Fazioni/Famiglie"
WHERE Template = [[Famiglia]] AND dg-publish = true
SORT file.name ASC
```
