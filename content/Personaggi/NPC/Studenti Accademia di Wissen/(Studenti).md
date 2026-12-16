---
dg-publish: true
aliases:
  - Studenti
  - Studenti Accademia di Wissen
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Uniformi studenti Wissen.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Studenti dell'Accademia
> ![[Uniformi studenti Wissen.png]]
> ## Dettagli
> *Compagni di corso, rivali e amici dei protagonisti*

Gli studenti dell'[[Accademia di Wissen]] incontrati in [[(Tales of the Accademy)]].

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Studenti"
FROM "Personaggi/NPC/Studenti Accademia di Wissen"
WHERE file.folder = this.file.folder AND !contains(tags, "Indice") AND dg-publish = true
SORT file.name ASC
```
