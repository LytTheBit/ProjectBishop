---
dg-publish: true
aliases:
  - Riese Konstrukt
  - Riese
  - Konstrukt III
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Riese
Cognome: "[[Konstrukt|Konstrukt]]"
Specie: "[[Giganti|Gigante]]"
Anno di nascita:
Anno di morte:
Affiliazioni:
  - "[[Gilda di Konstrukt]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Persona Placeholder.png]]"
---
> [!infobox|right]
> # `= this.file.name`
> `= this.Immagine`
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Nome | `= this.Nome` |
> | Cognome | `= this.Cognome` |
> | Sesso | `= this.Sesso` |
> | Specie | `= this.Specie` |
> | Età | `= choice(this["Anno di nascita"], choice(this["Anno di morte"], "Morto (a " + string(number(default(this["Anno di morte"], 0)) - number(default(this["Anno di nascita"], 0))) + " anni)", string(number([[Dati]]["Anno corrente"]) - number(default(this["Anno di nascita"], 0)))), "???")` |
> | Affiliato | `= this.Affiliazioni`|

## Legami
Affiliato ad  `= this.Affiliazioni` 
## Aspetto e carattere
è un `= this.Sesso`
## Capacità
