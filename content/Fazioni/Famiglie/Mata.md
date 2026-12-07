---
dg-publish: true
dg-content-classes: dg-cards
tags:
  - V2
Template: "[[Famiglia]]"
Capo: "[[Moto Mata]]"
Sede Principale: "[[Isola di Matamoto]]"
Data di fondazione:
Motto: '*"..."*'
Regno: "[[Arcipelago Tangata]]"
Rango nobiliare: Rangatita
Immagine: "![[Clan Mata.png]]"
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

Piccola famiglia nobile del [[Arcipelago Tangata]], governano sul [[Isola di Matamoto]] col titolo di *"rangatita"* (signori del isola)

## Storia
.
.
.
.

## Al giorno d'oggi
.
.
.
.

## Membri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Membri"
FROM "Personaggi"
WHERE Cognome = this.file.link AND dg-publish = true
SORT file.name ASC
```