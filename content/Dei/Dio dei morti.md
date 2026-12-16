---
dg-publish: true
aliases:
  - Dio della morte
  - Il senza nome
tags:
Template: "[[Dio]]"
Nome: -Senza nome-
Sesso: ???
Numero: 11
Stagione: "[[Stagioni su Harret#Stagione Ombrosa|Stagione Ombrosa]]"
Mese: "[[11° mese]]"
Costellazione: "[[Lume dei defunti]]"
Dominio:
  - Anime
  - Ombre
  - Ricordi
  - Morti
Immagine: "![[Dio dei morti.png]]"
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

Il dio dei morti, spesso chiamato erroneamente _"Il dio della morte"_ è una delle 12 divinità di Harret. E' anche chiamato *"il senza nome"* o *"il pastore di anime"*.
E' una divinità temuta e rispettata, ma raramente venerata.

## Aspetto
Viene raffigurato in tutte le culture nello stesso modo. Una figura oscura, di cui non è possibile vedere il volto, se sia uomo o sia donna. Sembra essere fatto o circondato da fiamme e nebbie viola.
Indossa lunghi vestiti neri, che variano da cultura a cultura.
E porta sempre con se una staffa da pastore, con una lanterna alla sua estremità. Si dice che la luce della sua lanterna diventi viola quando in prossimità di qualcuno che sta per morire.

## Miti e tradizioni
Ci sono molte leggende riguardanti la morte. Ma la maggior parte non vede mai il ciò stesso come personaggio, ma figure allegoriche come Lupi o scheletri parlanti.

#### Funerali
...

#### Mito: ...
...

## Costellazione
Il [[Lume dei defunti]] è la costellazione legata a [[Dio dei morti|Il senza nome]], il Dio dei morti. Appare in cielo per da circa il [[9° mese]] al [[1° mese]] del anno successivo, ma è durante il [[11° mese]] che risplende di tutta la sua luce e si vedono tutte le sue stelle.

#### Credenze
Si dice che chi sia nato sotto questa sia destinato a morire giovane... ovviamente non è vero o si avrebbero pochissimi compleanni l'[[11° mese]]. Ma tra il popolino è una diceria comune.

## Religione: Silenziosi
Il Dio della morte è raramente venerato. Tra le 12 divinità è forse quello con meno fedeli. 
L'ordine silente è un ordine monastico che si occupa di autopsie, preservare le cripte e i cimiteri, e di seppellire i morti secondo la loro usanza.
L'ordine infatti, una volta compiuta l'autopsia su un cadavere, lo porta alla chiesa più vicina del culto della persona morta, affinché possa ricevere il funerale che merita. A volte portando il cadavere anche in altre città o regni.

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