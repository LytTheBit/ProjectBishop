---
dg-publish: true
dg-content-classes: dg-cards
tags:
  - V2
Template: "[[Organizzazione]]"
Capo: "[[Riese Konstrukt III]]"
Sede Principale:
Data di fondazione: 1026
Motto:
Tipo di Organizzazione: Gilda di costruttori
Immagine: "![[Gilda di Konstrukt.png]]"
---
> [!infobox|right]
> # `= this.file.name`
> `= this.Immagine`
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Capo | `= this.Capo` |
> | Sede | `= this["Sede Principale"]` |
> | Data di fondazione | `= this["Data di fondazione"]` |
> | Motto | `= this.Motto` |
> | Tipo | `= this["Tipo di Organizzazione"]` |

La Gilda di Konstrukt è la più importante gilda di geomanti del continente, specializzata nella creazione di golem e nello sviluppo della geomanzia, l'arte arcana che permette di costruirli e animarli. Oltre a produrre e fornire golem ai vari regni, la gilda è soprattutto famosa per aver creato i [[Risvegliati]]: una nuova generazione di costrutti senzienti dotati di vera coscienza e capaci di restare attivi e usare magia senza dover essere ricaricati da un incantatore.

## Storia
Dieci anni fa, Konstrukt sviluppò la prima generazione di [[Risvegliati]], composta da circa 100 esemplari. La scoperta di esseri artificiali capaci di apprendere, evolversi e non stancarsi causò grande paura politica, tanto che i regni imposero leggi severe sulla loro produzione: solo 100 nuovi [[Risvegliati]] possono essere creati ogni 5 anni. Da allora la gilda continua a studiare e migliorare i propri modelli, arrivando alla seconda generazione, molto più avanzata e differenziata nel corpo e nelle forme.

## Al giorno d'oggi
Konstrukt mantiene inoltre enormi archivi segreti sui processi di creazione dei loro golem. Parte di queste conoscenze è codificata tramite misteriose rune arcane che persino molti membri della gilda non comprendono completamente. Il più grande mistero rimane infatti irrisolto: come e quando nasca realmente "l'[[(TODO) Anima]]" di un [[Risvegliati|risvegliato]].

La gilda gode di grande influenza politica e accademica, avendo rapporti diretti con l'[[Accademia di Wissen]]. 

## Statuto
.
.
.

## Membri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Membri"
FROM "Personaggi"
WHERE contains(string(Affiliazioni), this.file.name) AND dg-publish = true
SORT file.name ASC
```