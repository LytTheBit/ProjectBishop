---
dg-publish: true
aliases:
  - Mata
tags:
  - PG
Template: "[[PG]]"
Sesso: Maschio
Nome: Mata
Cognome: "[[Mata]]"
Specie: "[[Galapa]]"
Anno di nascita: 1206
Anno di morte:
Compleanno: 10/10
Capelli: -Non ne ha-
Carnagione: Verde
Cibo preferito:
Giocatore: "[[Lorenzo Camuso]]"
Affiliazioni:
  - "[[Accademia di Wissen#Studenti]]"
  - "[[Arcipelago Tangata]]"
Campagna:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Matamata.png]]"
Fede: "[[Dea del acqua#Fedeli]]"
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
> | Compleanno | `= this.Compleanno` |
> | Età | `= choice(this["Anno di nascita"], choice(this["Anno di morte"], "Morto (a " + string(number(default(this["Anno di morte"], 0)) - number(default(this["Anno di nascita"], 0))) + " anni)", string(number([[Dati]]["Anno corrente"]) - number(default(this["Anno di nascita"], 0)))), "???")` |
> | Giocatore | `= this.Giocatore` |
> | Affiliato | `= this.Affiliazioni` |

Studente Galapa dell'[[Accademia di Wissen]], raccomandato dal suo vecchio insegnante [[Pinta Galapodi]] presso la [[Scuola militare testuggine]] dell'[[Arcipelago Tangata]]. Condivide la stanza con [[Poul]] e [[D1-X0N]].

## Legami
Il suo maestro e mentore è [[Pinta Galapodi]], che ha caldeggiato la sua ammissione all'Accademia.

## Aspetto e carattere
E' una tartaruga, non ha i capelli... credo...
Il suo cibo preferito è `= this["Cibo preferito"]`.

## Capacità

### Scheda Daggerhart
> [!infobox|right]
> ## Daggerheart (Tales of the Accademy)
> | Voce | Valore |
> |------|---------|
> | Ancestry | Galapa |
> | Comunità | Marittima |
> | Classe | Guardiano |
> | Sottoclasse | Vendicatore |
> | Livello | 1 |
> ## Stat
> |Agi |Str|Fin|Ins|Pre|Kno|
> |------|------|------|------|------|------|
> | +1 | +2 | -1 | 0 | +1 | 0 |