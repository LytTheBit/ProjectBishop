---
dg-publish: true
aliases:
  - Dio della luce
  - Aurelius
  - Re degli dei
tags:
Template: "[[Dio]]"
Nome: Aurelius
Sesso: Maschio
Numero: 6
Stagione: "[[Stagioni su Harret#Stagione Radiosa|Stagione Radiosa]]"
Mese: "[[(Mesi)#6° Mese|6° Mese]]"
Costellazione: "[[Sole del mattino]]"
Dominio:
  - Sole
  - Luce
  - Gloria
  - Onore
Culti:
  - "[[Religione Solariana]]"
Immagine: "![[Dio del sole.png]]"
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

Aurelius è il dio del sole, della luce e della gloria.
E' anche detto *"L'autoproclamato Re degli dei"*. I suoi fedeli sono fermamente convinti che sia il dio a capo degli dei. Mentre gli altri credi tendono a smentire o sminuire queste affermazioni.
Su questo argomento in passato sono stata combattute guerre intere.

## Aspetto
Aurelius è rappresentato come un uomo alto e muscoloso, con barba e capelli di fuoco. Ha spesso indosso indumenti da nobile o generale, che variano da paese a paese.

## Miti e tradizioni
#### Funerali
...

#### Mito: la prima luce
Nei miti, si racconta di come [[Dio del sole|Aurelius]] durante il caos primordiale e la [[La prima guerra|guerra]] con gli [[Arcidraghi]] abbia creato *la prima luce*, per poter illuminare il buio assoluto che inghiottiva il mondo a quel tempo. Con questa luce [[Dio del sole|Aurelius]] guidò i suoi compagni alla vittoria.

#### Mito: la creazione del sole
Si racconta di come, una volta finita la guerra. Quando gli altri dei si dedicavano alla creazione dei pianeti e delle prime specie. [[Dio del sole|Aurelius]] prese una ciocca della sua chioma, e da quella forgiò il sole. Lo fece poi ruotare attorno ad [[(Pianeta di Harret)]] con i suoi poteri per scandire l'alternarsi del giorno e della notte.

## Costellazione
Il [[Sole del mattino]] è la costellazione legata a [[Dio del sole|Aurelius]], il Dio del Sole. Appare in cielo per circa cinque mesi da circa il [[(Mesi)#4° Mese|4° Mese]] al [[(Mesi)#8° Mese|8° Mese]] del anno, ma è durante il [[(Mesi)#6° Mese|6° Mese]] che risplende di tutta la sua luce.

#### Credenze
Si dice che chi sia nato sotto questa costellazione destinato ad essere un leader. A guidare la folla e le genti.
Sia coraggioso e onorevole.

## Religione: 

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