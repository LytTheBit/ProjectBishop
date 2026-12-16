---
dg-publish: true
aliases:
  - Enkidu
tags:
  - NPC
Template: "[[NPC]]"
Sesso: Maschio
Nome: Enkidu
Cognome: "[[Qamar]]"
Specie: "[[Umani]]"
Anno di nascita:
Anno di morte:
Affiliazioni:
  - "[[Accademia di Wissen#Studenti]]"
  - "[[(TODO) Regno di Uruck]]"
Campagne:
  - "[[(Tales of the Accademy)]]"
Immagine: "![[Enkidu Qamar 1.png]]"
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

Studente del [[Accademia di Wissen]] ed è il figlio primogenito della famiglia [[Qamar]] i duchi del omonimo [[Ducato di Qamar]] del [[(TODO) Regno di Uruck]]. E' un fervente credente del credo della [[Dea della luna]]. 

## Legami
La sua famiglia, i [[Qamar]]: Duchi del omonimo [[Ducato di Qamar]].
Sua cugina è [[Uta Napish]] per via di matrimoni dinastici.

Oltre ad essere ovviamente uno studentesse del [[Accademia di Wissen]]

## Aspetto e carattere
è un `= this.Sesso`

E' un giovane ragazzo di bel aspetto. Alto, spalle larghe e capelli neri. Vestito sempre molto elegante.
E' estremamente popolare a scuola ed è sempre gentile con tutti, ma sembra avere un qualche astio nei confronti di [[Gilgamesh Lugalin d’Aurelian|Gilgamesh]].

## Capacità
Sembra essere uno spadaccino molto capace, oltre ad avere le benedizioni della [[Dea della luna]]