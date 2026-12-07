---
dg-publish: true
aliases:
  - Riese Konstrukt
  - Riese
  - Konstrukt III
tags:
  - NPC
  - V2
dg-note-icon: NPC
Template: "[[NPC]]"
Sesso: Maschio
Stato: Vivo
Nome: Riese
Cognome: "[[Konstruckt]]"
Specie: "[[Giganti|Gigante]]"
Anno di nascita:
Affiliazioni:
  - "[[Gilda di Konstrukt]]"
Campagne:
  - "[[Tales of the Accademy]]"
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
> | Età | `= choice(this["Anno di nascita"], string(number([[Dati]]["Anno corrente"]) - number(default(this["Anno di nascita"], 0))) + choice(this.Stato = "Morto", " (morto)", ""), "???")` |
> | Affiliato | `= this.Affiliazioni`|

.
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