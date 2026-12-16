---
dg-publish: true
dg-content-classes: dg-cards
aliases:
tags:
Template: "[[Famiglia]]"
Capo:
Sede Principale:
Data di fondazione:
Motto:
Regno:
Rango nobiliare:
Immagine:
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

> [!warning] Attenzione
> Questa nota è ancora in fase di creazione, potrebbe essere incompleta o errata!

## Storia

## Al giorno d'oggi

## Membri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Membri"
FROM "Personaggi"
WHERE Cognome = this.file.link AND dg-publish = true
SORT file.name ASC
```
