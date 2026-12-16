---
dg-home: true
dg-publish: true
dg-content-classes:
  - dg-cards
cssclasses:
dg-page-title: ""
---
![[Cosmonido logo.png]]

*Sei cieli, sei pianeti erranti, dodici dèi e un mondo che porta ancora i segni di un impero caduto.*

**Harret** è il [[(Pianeta di Harret)|pianeta]] al centro del [[Cosmo]], teatro delle campagne di D&D 5e e Daggerheart raccontate in questo wiki. Qui trovi i luoghi, i popoli, le divinità e i personaggi che compongono l'ambientazione, e il diario di ciò che è accaduto al tavolo.

> [!warning] Cantiere aperto
> Il wiki cresce a ogni sessione: alcune pagine sono ancora incomplete o possono cambiare.

## Da dove iniziare
- Chi arriva per la prima volta può partire dal [[(Pianeta di Harret)|pianeta]] e dalle sue [[(Nazioni)|nazioni]].
- Per capire cosa credono i suoi abitanti: [[Religione e divinità]] e i [[(Dei)|dodici dèi]].
- Per orientarsi nel tempo: il [calendario di Harret](/calendario), i [[(Mesi)|mesi]] e le [[Seimane|seimane]].
- Per vedere come tutto si collega: il [[Mappamondo]], il [[Cosmo]] interattivo e il [grafo delle pagine](/grafo).

## Esplora il mondo
- [[(Mondo)|Il Mondo]]: pianeti, nazioni, luoghi e geografia.
- [[(Lore)|La Lore]]: storia, tempo, cibi e curiosità dell'ambientazione.
- [[(Bestiario)|Il Bestiario]]: creature, specie senzienti e piante.
- [[(Dei)|Gli Dei]]: le dodici divinità e i loro culti.
- [[(Fazioni)|Le Fazioni]]: famiglie nobili, gilde e organizzazioni.
- [[(Oggetti)|Gli Oggetti]]: armi, armature e artefatti.
- [[(Eventi)|Gli Eventi]]: feste e fatti della storia di Harret.
- [[(Archivio)|L'Archivio]]: lettere, sogni e documenti trovati dai personaggi.

---

## Le campagne
Le storie raccontate finora.
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Campagna"
FROM "Campagne"
WHERE contains(tags, "Campagna") AND dg-publish = true
SORT file.name ASC
```

## Personaggi
Chi ha esplorato Harret. Gli altri abitanti si trovano nell'[[(NPC)|elenco dei personaggi non giocanti]].
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Personaggio"
FROM "Personaggi"
WHERE Template = [[PG]] AND dg-publish = true
SORT file.name ASC
```

## Giocatori
Chi si è seduto al tavolo.
```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Giocatore"
FROM "Giocatori"
WHERE contains(tags, "Player") AND dg-publish = true
SORT file.name ASC
```

---

> [!tip] Muoversi nel wiki
> Cerca una pagina con **Ctrl + K**, oppure sfoglia le cartelle dal menu a sinistra. Su telefono, nelle pagine lunghe, tocca un titolo per aprire o chiudere la sezione. Il pulsante in alto a sinistra cambia tra tema chiaro e scuro.
