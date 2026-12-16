---
dg-publish: true
aliases:
  - Leon Rammer
  - Ser Leon
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Leon
Cognome: "[[Rammer]]"
Specie: "[[Umani]]"
Anno di nascita: 1167
Anno di morte:
Affiliazioni:
  - "[[Accademia di Wissen#Professori]]"
  - "[[(TODO) Regno di Rumiria]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Leon Rammer.png]]"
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

Professore di Scienze Politiche e Reali al [[Accademia di Wissen]] e fratello minore di [[(TODO) Re Roland Rammer|Re Rammer]] del [[(TODO) Regno di Rumiria]].
In passato è stato un generale e un ambasciatore per il regno di suo fratello, ma ormai si è ritirato dalla vita politica per dedicarsi al insegnamento.

## Legami
Non ha figli ma è molto legato alla famiglia di suo fratello.

## Aspetto e carattere
E' un uomo sui sessant'anni. Asciutto ma con un fisico ben allenato.
Indossa abiti principeschi, anche se alle volte un pò troppo formali e al antica.
Ha un carattere duro e severo, ma mai cattivo.

## Capacità
E' un abile politico e generale.