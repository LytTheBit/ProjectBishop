---
dg-home: true
dg-publish: true
dg-content-classes:
  - dg-cards
cssclasses:
dg-page-title: ""
---
![[Cosmonido logo.png]]
Harret è un [[Pianeta di Harret|pianeta]] sospeso tra epoche e culture diverse, teatro delle campagne raccontate in questo wiki. Qui trovi mappe, personaggi, famiglie, organizzazioni e divinità che compongono l'ambientazione — oltre alle campagne di D&D 5e e Daggerheart che vi sono ambientate.

> [!warning] Cantiere aperto
> Questo wiki è in continua espansione: alcune sezioni potrebbero essere incomplete o soggette a modifiche.

## Esplora il mondo
- [[Pianeta di Harret]] — panoramica del pianeta e delle sue regioni

---

## Campagne
Le campagne ambientate a Harret.
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Campagna"
FROM "Campagne"
WHERE contains(tags, "Campagna") AND dg-publish = true
SORT file.name ASC
```

## Personaggi
I personaggi giocanti che hanno esplorato Harret.
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Personaggio"
FROM "Personaggi"
WHERE Template = [[PG]] AND dg-publish = true
SORT file.name ASC
```

## Giocatori
Chi si è seduto al tavolo.
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Giocatore"
FROM "Giocatori"
WHERE contains(tags, "Player") AND dg-publish = true
SORT file.name ASC
```

---

> [!tip] Navigazione
> Usa la barra laterale per esplorare le cartelle, o la ricerca in alto per trovare rapidamente una nota specifica.