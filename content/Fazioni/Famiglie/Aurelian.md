---
dg-publish: true
dg-content-classes: dg-cards
tags:
  - V2
Template: "[[Famiglia]]"
Capo: "[[Duca Aurelian]]"
Sede Principale: "[[Ducato di Aurelian]]"
Data di fondazione:
Motto: '*"Il sole non tramonta mai sulla Casata Aurelion."*'
Regno: "[[(TODO) Regno di Uruck]]"
Rango nobiliare: Duchi
Immagine: "![[Aurelian.png]]"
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

La famiglia Aurelian è la più importante famiglia ducale del [[(TODO) Regno di Uruck]]. Uno dei più potenti regni del continente. Governano sul ducato dal omonimo nome: [[Ducato di Aurelian]]

## Storia
.
.
.

## Al giorno d'oggi
Al giorno d'oggi gli Aurelian sono una delle famiglie più ricche ed influenti del regno di [[(TODO) Regno di Uruck|Xxx]], se non addirittura del mondo intero.
Governano sul ricco [[Ducato di Aurelian]], e venerano il [[Dio del sole]].
Hanno una storica rivalità con la famiglia [[Qamar]]

## Membri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Membri"
FROM "Personaggi"
WHERE Cognome = this.file.link AND dg-publish = true
SORT file.name ASC
```