---
dg-publish: true
aliases:
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Tipo
Cognome:
Specie: "[[Moblin]]"
Anno di nascita: 1215
Anno di morte:
Affiliazioni:
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Tipo.png]]"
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

Un [[Moblin]] che vive nelle caverne che collegano [[Castel Wissen]] alla [[Città di Eisenbahn]].

Fu convertito da [[Gilgamesh Lugalin d’Aurelian|Gilgamesh]] a passare dal suo [[Dei pagani|Dio pagano]] al culto del [[Dio del sole]]

## Legami
Ha tre mogli, che però lo comandano abbastanza a bacchetta.
E' anche molto legato ai suoi compagni di squadra: [[Tipo]] e [[Coso]]. Anche se spesso ci litiga.
Rispetta e ubbidisce fedelmente al capo: [[Gregory]]

## Aspetto e carattere
E' un [[Moblin]] di piccola taglia. Con un vestito fatto di pelli di ragno e scarti.

Odia essere sollevato e che gli si ricordi che è basso.

## Capacità
Sa combattere... circa.
E' un ottimo raccoglitore di [[Funghi fosforescenti]]

## Immagini
![[I tre Moblin.png]]