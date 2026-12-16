---
dg-publish: true
aliases:
tags:
  - NPC
Template: "[[NPC]]"
Nome: R9-T0-M
Cognome:
Sesso:
Specie:
Anno di nascita:
Anno di morte:
Fede:
Affiliazioni:
  - 
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine:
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
> | Affiliato | `= this.Affiliazioni` |

> [!warning] Attenzione
> Questa nota è ancora in fase di creazione, potrebbe essere incompleta o errata!

Fratello di [[D1-X0N]]. Compare nelle [[Lettere di D1-X0N ai suoi fratelli]].
Ha scritto la [[Lettera da R9-T0-M a D1-X0N]].

## Legami

## Aspetto e carattere

## Capacità
