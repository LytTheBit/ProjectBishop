---
dg-publish: true
aliases:
  - Kaitani
tags:
  - V2
dg-note-icon: Divinità
Template: "[[Dio]]"
Nome: Kaitani
Sesso: Femmina
Numero: 2
Stagione: "[[Stagioni su Harret#Stagione Piovosa]]"
Mese: "[[2° mese]]"
Costellazione: "[[Mulinello]]"
Dominio:
  - Acqua
  - Onde
  - Correnti oceaniche
  - Protettrice dei marinai 
Immagine: "![[Dea del acqua.png]]"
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

.
.
.
.
.

## Aspetto
.
.
.
.
.



## Miti e tradizioni
.
.
.

#### Funerali
.
.
.

#### Mito: La nascita dei Tortle
Esistono un sacco di leggende sulla nascita dei [[Galapa|Tortle]]. Molte delle quali prevedono proprio la Dea del acqua.
In una delle versioni più comuni del mito, la dea, ispirata dalla possenza dei draghi, decise di provare ad emularli. Nacquero cosi i Tortle, non dotati di fiamme per attaccare, ma di un carapace per proteggersi e proteggere gli altri.
Secondo un altra versione del mito la dea rubò il sangue di un drago marino per creare i tortle. 

## Costellazione
La costellazione legata ad [[Dea del acqua|Kaitani]] è il [[Mulinello]]. Visibile soprattutto durante il [[2° mese]].


## Religione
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