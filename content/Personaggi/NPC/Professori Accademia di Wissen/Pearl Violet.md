---
dg-publish: true
aliases:
  - Professoressa Violet
  - Pearl
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Femmina
Nome: Pearl
Cognome: "[[Violet]]"
Specie: "[[Umani]]"
Anno di nascita: 1191
Anno di morte:
Affiliazioni:
  - "[[Accademia di Wissen#Professori]]"
  - "[[Ordine dei maghi di torre storta]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Pearl Violet.png]]"
Fede: "[[Dea della luna#Fedeli]]"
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

Professoressa del [[Accademia di Wissen]] e membro del [[Ordine dei maghi di torre storta]]. 
Insegna Magia e dei Misteri, ha un particolare focus sulle magie di divinazione e di controllo delle marionette

## Legami
...

## Aspetto e carattere
Restando sempre chiusa a [[Torre Storta]] usa una marionetta che per testa ha una sfera di cristallo come corpo.

## Capacità
E' specializzata in magie di divinazione e di manipolazione delle marionette, che usa come *droni* per estendere il suo raggio di azione.