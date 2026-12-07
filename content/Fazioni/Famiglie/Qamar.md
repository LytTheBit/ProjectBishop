---
dg-publish: true
dg-content-classes: dg-cards
tags:
  - V2
Template: "[[Famiglia]]"
Capo: "[[Duca Qamar]]"
Sede Principale: "[[Ducato di Qamar]]"
Data di fondazione:
Motto: '*"La luna splende divina."*'
Regno: "[[(TODO) Regno di Uruck]]"
Rango nobiliare: Duchi
Immagine: "![[Qamar.png]]"
---
> [!infobox|right]
> # `= this.file.name`
> `= this.Immagine`
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Capo | `= this.Capo` |
> | Sede | `= this["Sede Principale"]` |
> | Data di fondazione | `= this["Data di fondazione"]` |
> | Motto | `= this.Motto` |
> | Regno | `= this.Regno` |
> | Rango nobiliare | `= this["Rango nobiliare"]` |

La famiglia Qamar è la seconda più importante famiglia ducale del [[(TODO) Regno di Uruck]]. Uno dei più potenti regni del continente. Governano sul ducato dal omonimo nome: [[Ducato di Qamar]].

## Storia
.
.
.
.
.
.

## Al giorno d'oggi
Al giorno d'oggi gli Qamar sono una delle famiglie più ricche ed influenti del regno di [[(TODO) Regno di Uruck|Xxx]].
Governano sul ricco [[Ducato di Qamar]], produttori di argento e acciaio.
A differenza della maggior parte delle famiglie del regno, che venerano il [[Dio del sole]], loro venerano la [[Dea della luna]].
Hanno una storica rivalità con la famiglia [[Aurelian]].

## Membri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Membri"
FROM "Personaggi"
WHERE Cognome = this.file.link AND dg-publish = true
SORT file.name ASC
```