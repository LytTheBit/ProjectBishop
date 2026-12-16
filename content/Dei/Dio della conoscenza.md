---
dg-publish: true
aliases:
  - Memor
  - Dio della conoscenza
tags:
Template: "[[Dio]]"
Nome: Memor
Sesso: Maschio
Numero: 5
Stagione: "[[Stagioni su Harret#Stagione Ombrosa|Stagione Ombrosa]]"
Mese: "[[5° mese]]"
Costellazione: "[[Tomo dei sapienti]]"
Dominio:
  - Libri
  - Conoscenze
  - Mente
Immagine: "![[Dio della conoscenza.png]]"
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

Memor è il dio della conoscenza, della mente e dei libri (tutte le forme del sapere in generale). E' spesso visto come il patrono degli studiosi e dei ricercatori.

## Aspetto
Memor è spesso raffigurato con un volto da bestia e un corpo fatto di fogli e carta. La sua rappresentazione però varia a seconda l'area geografica.
- Nei paesi più a nord il suo volto è spesso quello di un gufo, e il suo corpo è fatto di pagine di carta inscritte di rune magiche.
- Al sud spesso ha un volto da sciacallo e un vestito fatto da pergamene inscritte di geroglifici.
- Nel est invece si tende a darli il volto di una volpe, con un corpo fatto di kanji incisi su lastre di bambu

La rappresentazione più comune è spesso quella del sud, visto che è in quelle zone in cui il suo culto è più diffuso

## Miti e tradizioni
#### Funerali
Per i fedeli del Dio della conoscenza viene creata una lapide, solitamente in pietra, sulla quale viene scritta la loro frase preferita, o una loro citazione.

#### Mito: Il dono della parola
Si racconta, che quando gli dei decisero di creare la vita, Memor fu colui che insegnò agli umani a parlare l'unica lingua di allora, la lingua degli dei.
Ma quando un gruppo di umani cominciò a complottare per ribaltare gli dei allora Memor si adirò e li maledi. Tolse agli umani i segreti per parlare la lingua degli dei, e la sostituì con centinaia di lingue diverse 

#### Mito: ...
...

## Costellazione
Il [[Tomo dei sapienti]] è la costellazione legata a [[Dio della conoscenza|Memor]], il Dio della Conoscenza. Appare in cielo per circa da circa il [[3° mese]] al [[7° mese]] del anno, ma è durante il [[5° mese]] che risplende di tutta la sua luce.

#### Credenze
Si dice che chi sia nato sotto questa costellazione sia calmo e riflessivo, e che sia portato per lo studio.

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

### Luoghi
```dataview
TABLE WITHOUT ID
  Immagine AS " ",
  file.link AS "Luoghi"
FROM "Mondo"
WHERE dg-publish = true
  AND contains(string(Fede), this.file.name + " > Luoghi") 
SORT file.name ASC
```