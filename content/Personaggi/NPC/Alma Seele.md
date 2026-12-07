---
dg-publish: true
aliases:
  - Alma
tags:
  - NPC
  - V2
dg-note-icon: NPC
Template: "[[NPC]]"
Sesso: Femmina
Stato: Vivo
Nome: Alma
Cognome: "[[Seele]]"
Specie: "[[Umani|Umana]]"
Anno di nascita: 1191
Affiliazioni:
  - "[[Gilda di Konstrukt]]"
Campagne:
  - "[[Tales of the Accademy]]"
Immagine: "![[Alma Seele.png]]"
Fede: "[[Dio della conoscenza#Fedeli]]"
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
> | Età | `= choice(this["Anno di nascita"], string(number([[Dati]]["Anno corrente"]) - number(default(this["Anno di nascita"], 0))) + choice(this.Stato = "Morto", " (morto)", ""), "???")` |
> | Affiliato | `= this.Affiliazioni`|

.
.
## Legami
Affiliato ad  `= this.Affiliazioni` 
.
.
## Aspetto e carattere
è un `= this.Sesso`
.
.
## Capacità
.
.
.