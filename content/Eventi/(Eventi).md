---
dg-publish: true
aliases:
  - Eventi
tags:
  - Indice
Template: "[[Indice]]"
Immagine: "![[Notte senza stelle.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Eventi
> ![[Notte senza stelle.png]]
> ## Dettagli
> *Feste ricorrenti e fatti della storia di Harret*

Qui stanno le feste e gli eventi che compaiono nel [calendario](/calendario).

Per aggiungerne uno crea una pagina in questa cartella con il template **Evento** e compila:

- **Data di inizio** (in game, es. `11/11/1227`) e, se dura più giorni, **Data di fine**.
- **Ricorrente**: spunta la casella se si ripete ogni anno (una festa). In quel caso l'anno si può omettere (`11/11`).

Le sessioni compaiono da sole se hanno `Data di inizio` e `Data di fine`; i compleanni dei PG dal loro campo `Compleanno`.

## Feste ricorrenti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Feste"
FROM "Eventi"
WHERE Template = [[Evento]] AND dg-publish = true AND Ricorrente = true
SORT file.name ASC
```

## Eventi storici
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Eventi"
FROM "Eventi"
WHERE Template = [[Evento]] AND dg-publish = true AND Ricorrente != true
SORT file.name ASC
```
