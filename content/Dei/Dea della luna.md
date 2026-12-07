---
dg-publish: true
aliases:
  - Regina degli dei
  - Dea dei misteri
  - Omeria
tags:
  - V2
dg-note-icon: Divinità
Template: "[[Dio]]"
Nome: Omeria
Sesso: Femmina
Numero: 12
Stagione: "[[Stagione Ombrosa]]"
Mese: "[[12° mese]]"
Costellazione: "[[Luna della sera]]"
Dominio:
  - Misteri
  - Luna
  - Maree
  - Notte
Immagine: "![[Dea della luna.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # `= this.file.name`
> `= this.Immagine`
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Nome | `= this.Nome` |
> | Sesso | `= this.Sesso` |
> | Stagione | `= this.Stagione` |
> | Mese | `= this.Mese` |
> | Costellazione | `= this.Costellazione` |
> | Dominio | `= this.Dominio` |
> | Culti | `= this.Culti` |

Dea della luna e dei misteri, è una delle 12 divinità di Harret. E' anche chiamato *"la regina degli dei"* da alcuni.
E' una divinità molto venerata, spesso seconda solo al [[Dio del sole]].

## Aspetto
Viene raffigurata spesso con un vestito elegante, un incrocio tra un abito principesco e un abito monacale.
Non ' mai visibile in volto, in nessuna raffigurazione.
In alcune culture si dice che la maschera rappresenti le fasi della luna.

## Miti e tradizioni
.
.
.

#### Funerali
.
.
.

#### Mito: ...
.
.
.

## Costellazione
La [[Luna della sera]] è la costellazione legata a [[Dea della luna|Omeria]], Dea della luna. Appare in cielo per da circa il [[10° mese]] al [[2° mese]] del anno successivo, ma è durante il [[12° mese]] che risplende di tutta la sua luce e si vedono tutte le sue stelle.

#### Credenze
.
.
.


## Religione: Lunariana
La dea della luna è una delle divinità più venerate.
.
.
.

### Clero
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Clero"
FROM "Personaggi"
WHERE contains(string(Fede), this.file.name + " > Clero") AND dg-publish = true
SORT file.name ASC
```

### Fedeli
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Fedeli"
FROM "Personaggi"
WHERE contains(string(Fede), this.file.name + " > Fedeli") AND dg-publish = true
SORT file.name ASC
```