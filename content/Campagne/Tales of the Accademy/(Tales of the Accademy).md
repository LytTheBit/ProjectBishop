---
dg-publish: true
aliases:
tags:
  - Campagna
  - Daggerheart
  - Indice
Template: "[[Campagna]]"
Generi:
  - Fantasy
  - Slice of life
  - Mistero
Data di inizio: 13/06/2026
Data di fine:
Players:
  - "[[Lorenzo Grassi]]"
  - "[[Nodar Varazashvili]]"
  - "[[Lorenzo Camuso]]"
PG:
  - "[[D1-X0N]]"
  - "[[Gilgamesh Lugalin d’Aurelian|Gilgamesh]]"
  - "[[Mata Mata|Mata]]"
Sistema: "[[(Daggerheart)|Daggerheart]]"
Immagine: "![[Accademia di Wissen.png]]"
dg-content-classes: dg-cards
---
> [!infobox|right]
> # Tales of the Academy
> ![[Accademia di Wissen.png]]
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Generi | Fantasy, Slice of life, Mistero |
> | Data di inizio | 13/06/2026 |
> | Data di fine | ??? |
> | Ambientazione | [[Accademia di Wissen]] |
> ## Players
> | Giocatore | PG |
> |------|---------|
> | [[Lorenzo Grassi]] | [[D1-X0N]] |
> | [[Lorenzo Camuso]] | [[Mata Mata]] |
> | [[Nodar Varazashvili]] | [[Gilgamesh Lugalin d’Aurelian]] |


*Tales of the Academy* è una campagna ambientata su Harret iniziata nel Maggio del 2026. Ha come giocatori [[Lorenzo Grassi]], [[Lorenzo Camuso]] e [[Nodar Varazashvili]]. 
E' ambientata nel [[Accademia di Wissen]] situata nel [[Castel Wissen|omonimo castello]], e ha come protagonisti un gruppo di studenti del primo anno:
- [[Gilgamesh Lugalin d’Aurelian]] giovane umano di nobili origini intento a tenere alto il nome della sua casata.
- [[Mata Mata]] muscoloso tortle proveniente da [[(Pianeta di Gelior)|Gelior]] per uno scambio studentesco.
- E [[D1-X0N]] un Risvegliato di nuova generazione, spedito al accademia per scoprire i limiti e potenzialità di questa nuova specie.

## Premessa
C'è un detto sull'Accademia di Wissen. Tutti coloro che ne escono diventano grandi eroi... se ne escono vivi.

Gli studenti vengono messi alla prova ogni due mesi con una sfida assegnata dalla scuola. Alcune si svolgono tra le mura dell'Accademia. Altre portano fuori, nel mondo.

## Personaggi
### Personaggi Giocanti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Personaggi" 
WHERE Template = [[PG]] AND contains(Campagna, [[(Tales of the Accademy)]]) AND dg-publish = true
SORT file.name ASC
```

### Personaggi Non Giocanti
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Personaggi" 
WHERE Template = [[NPC]] AND contains(Campagne, [[(Tales of the Accademy)]]) AND dg-publish = true
SORT file.name ASC
```

## Sessioni
### Riassunti 

```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Campagne/Tales of the Accademy/Sessioni" 
WHERE dg-publish = true AND contains(Template, [[Sessione - riassunto]])
SORT file.name ASC
```

### Trascrizioni
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Trascrizioni"
FROM "Campagne/Tales of the Accademy"
WHERE Template = [[Sessione - trascrizione]] AND dg-publish = true
SORT length(file.name) ASC, file.name ASC
```

## Quest e misteri
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Quest"
FROM "Campagne/Tales of the Accademy/Quest e misteri" 
WHERE dg-publish = true
SORT file.name ASC
```


## Campaign Frame
### Tono e Atmosfera
Stravagante, Spensierato, Misterioso, Eroico, Magico, Comico, Avventuroso

### Temi
- Imparare dagli errori
- La cooperazione è necessaria
- Scoprire l'eroe che è in noi
- Crescere

### Riferimenti
Harry Potter, Persona, Percy Jackson, Fire Emblem: Three Houses, The Owl House, Pokémon Academy
<iframe src="https://1drv.ms/b/c/27bbecfab8705da6/IQREsiREef2rSIkSDKIEqJpJAUSHXXQ7GDWaHODPmvhv83g" width="100%" height="900vh" frameborder="0" scrolling="no">
</iframe>


