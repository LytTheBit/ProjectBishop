---
dg-publish: true
aliases:
  - Alfred
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Alfred
Cognome:
Specie: "[[Umani|Umano]]"
Anno di nascita:
Anno di morte:
Affiliazioni:
  - "[[Aurelian]]"
  - "[[(TODO) Regno di Uruck]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Persona Placeholder.png]]"
Fede: "[[Dio del sole#Fedeli]]"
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
