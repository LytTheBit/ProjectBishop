---
dg-publish: true
dg-content-classes: dg-cards
aliases:
  - Wissen
  - l'Accademia
tags:
  - V2
Template: "[[Organizzazione]]"
Capo: "[[Adam Wissen|Preside]]"
Sede Principale: "[[Castel Wissen]]"
Data di fondazione: 625
Motto: '*"Eroi si diventa."*'
Tipo di Organizzazione: Istituto accademico
Immagine: "![[Bandiera Accademia di Wissen.png]]"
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


L'Accademia di Wissen è una prestigiosa università per eroi. Ha sede nel omonimo [[Castel Wissen]], in zona neutrale sulla catena montuosa delle [[Vette Grigie]]. Fu fondata seicento anni fa da tre valorosi eroi dopo aver sconfitto un antico drago, e oggi conta sei percorsi di studi.

E' l'ambientazione principale della campagna [[(Tales of the Accademy)]]

## Storia
L'accademia fu fondata seicento anni fa da tre valorosi eroi che, dopo aver salvato il mondo da un antico drago che minacciava il continente, decisero di erigere una scuola sul monte stesso in cui sconfissero la bestia, affinché le generazioni future potessero imparare dalle
loro gesta. I fondatori furono:
- [[Re Rodrick Rammer]]. Sovrano del regno di [[(TODO) Regno di Rumiria]], che fondò l'*Accademia di Scienze Politiche e Reali.*
- [[Ser Steven Strong]]. Cavaliere delle Terre del Sud, che fondò l'*Accademia di Cavalleria e Coraggio.*
- [[Maestra Morgan Maitre]]. Maga del [[Ordine dei maghi di torre storta]], che fondò l'*Accademia della Magia e dei Misteri.*

Nel corso degli anni, altri eroi ed eroine si unirono ed espansero l'accademia, che oggi conta sei percorsi di studi.

Nessuno sa da dove derivi il nome Wissen. I fondatori della scuola non lo hanno mai rivelato.

### Fondatori
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Professori"
FROM "Personaggi"
WHERE contains(string(Affiliazioni), this.file.name + " > Fondatori") AND dg-publish = true
SORT file.name ASC
```

## Le Facoltà
Ogni studente può scegliere una facoltà in cui specializzarsi. 

### Scienze Politiche e Reali
Corso di: economia, arte militare, burocrazia, e etichetta
Una delle tre facoltà originali, donfata da [[Re Rodrick Rammer]].
Tenuto da [[Ser Leon Rammer]]

### Cavalleria e Coraggio
Corso di: combattimento, disciplina militare, armi e combattimento.
Una delle tre facoltà originali, fondata da [[Ser Steven Strong]].
Tenuto da [[Ziegel Granit]]

### Magia e dei Misteri
Corso di: leggi arcane, evocazione, divinazione, e invocazione
Tenuto da [[Pearl Violet]]

###  Arte e Musica
Corso di: canto, pittura, recitazione, e scultura
Tenuto da [[Miss Teodora Cost]]

### Stelle e Religione
Corso di: astrologia, divinità, piani dell'esistenza, e testi sacri
Tenuto da [[Padre Lucas Mimer]]

### Bestie e Natura
Corso di: sopravvivenza, comunicazione con gli animali, addomesticazione, e piante
Tenuto da [[Ryukyu Geoemyda]]

Nel corso degli anni scolastici le lezioni di specializzazione diventano sempre più importanti, e agli studenti viene chiesto di scegliere una seconda specializzazione. 

![[armoria_2026-05-06-15-51-44.png|220]] ![[armoria_2026-05-06-15-52-23.png|220]] ![[armoria_2026-05-06-15-53-09.png|220]] ![[armoria_2026-05-06-15-53-40.png|220]] ![[armoria_2026-05-06-15-54-24.png|220]] ![[armoria_2026-05-06-15-57-19.png|220]] 

## I Club
Lo Studentato ospita numerosi club, alcuni ufficiali e altri tollerati a malapena dall'amministrazione:
#### Consiglio Studentesco
Consiglio composto dagli studenti che si assicura il corretto svolgimento delle lezioni a scuola e del corretto comportamento dei nuovi studenti.

#### Club di Teatro
.
.
.
#### Club dei Misteri
.
.
.

#### Club sportivo: BowBall
Variante del dodgeball con palle da bowling magicamente alleggerite che rimbalzano in modo imprevedibile sulle pareti dello Stadio.

## Corpo studentesco
![[Uniformi studenti Wissen.png|right|300]] Originariamente l'accademia era pensata per ospitare solo uomini di origine nobile. Ben presto si è espansa per poter ospitare anche le nobildonne e infine ha aperto le porte a chiunque potesse permettersi di pagare la lettera e di ricevere una raccomandazione. Cominciando inoltre ad offrire borse di studio per gli studenti più in difficoltà economica.
Al momento l'accademia conta più di mille studenti. Anche se è curioso notare come la maggior parte siano studenti dei primi anni, visto che molti tendono ad abbandonare visti i rigidi requisiti del accademia. O a fermarsi dopo il *ciclo triennale* di studi.

### Professori
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Professori"
FROM "Personaggi"
WHERE contains(string(Affiliazioni), this.file.name + " > Professori") AND dg-publish = true
SORT file.name ASC
```

### Studenti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Studenti"
FROM "Personaggi"
WHERE contains(string(Affiliazioni), this.file.name + " > Studenti") AND dg-publish = true
SORT file.name ASC
```