---
dg-publish: true
aliases:
  - Marcus
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Marcus
Cognome: "[[Ion]]"
Specie: "[[Umani]]"
Anno di nascita: 1206
Anno di morte:
Affiliazioni:
  - "[[Ordine della lancia bianca]]"
  - "[[Accademia di Wissen#Studenti]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Marcus Ion.png]]"
Fede: "[[Dio del sole#Fedeli]]"
---
> [!warning] Attenzione
> Questa nota è ancora in fase di creazione, potrebbe essere incompleta o errata!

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
I suoi genitori sono membri del [[Ordine della lancia bianca]]

Oltre ad essere ovviamente uno studentesse del [[Accademia di Wissen]]

## Aspetto e carattere
è un `= this.Sesso`
## Capacità
Sembra essere molto esperto con la lancia e nella caccia ai rettili.