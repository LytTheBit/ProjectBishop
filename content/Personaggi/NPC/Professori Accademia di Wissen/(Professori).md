---
dg-publish: true
aliases:
  - Professori
  - Professori Accademia di Wissen
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Preside Adam Wissen.jpg]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Professori dell'Accademia
> ![[Preside Adam Wissen.jpg]]
> ## Dettagli
> *Il corpo docente dell'Accademia di Wissen*

Professori e personale dell'[[Accademia di Wissen]].

## Elenco
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Professori"
FROM "Personaggi/NPC/Professori Accademia di Wissen"
WHERE file.folder = this.file.folder AND !contains(tags, "Indice") AND dg-publish = true
SORT file.name ASC
```
