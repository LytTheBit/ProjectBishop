---
dg-publish: true
aliases:
  - Araldo
tags:
  - Specie
  - V2
  - Celestiale
dg-note-icon: Mostro
Template: "[[Voce bestiario]]"
Nome: Araldi
Tipo di creatura: "[[(Celestiali)]]"
Taglia: ???
Pericolosità: Alta
Allineamento: Legale-???
Habitat:
  - Qualsiasi
Immagine: "![[Araldi.png]]"
---

> [!infobox|right]
> # `= this.file.name`
> `= this.Immagine`
> ## Dettagli
> | Voce | Valore |
> |------|---------|
> | Tipo | `= this["Tipo di creatura"]` |
> | Taglia | `= this.Taglia` |
> | Pericolosità | `= choice(this.Pericolosità, this.Pericolosità, "???")` |
> | Habitat | `= this.Habitat` |
> | Allineamento | `= this.Allineamento` |

## Descrizione
Gli Araldi sono servitori degli dei, infusi del loro potere. Sono semi immortali e dotati di un potere incredibile. Ogni divinità ha il suo modo per creare e mantenere i suoi Araldi.

#### Storia
I primi Araldi vennero creati dagli [[Religione e divinità|Dei]] durante [[La prima guerra|la prima guerra]] per combattere contro gli [[Arcidraghi]]. Per questo molti Araldi sono della stirpe degli [[Eletto|Eletti]] ancora oggi.

## Habitat e distribuzione
Sconosciuta

## Capacità e tratti distintivi
Ogni divinità ha titoli diversi per i suoi araldi. Sono qui riportati alcuni Araldi e o titoli conosciuti.

Gli araldi sono estremamente longevi, ma è sconosciuto se siano immortali, e se si in che forma.

Ogni araldo è solitamente dedito ad una porzione del dominio del suo signore. Ad esempio, il dio dei morti, e signore delle anime, ha tre araldi, uno per ognuna delle tre parti del anima: Ombra, Memoria e Identità-


```dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Araldi"
FROM "Personaggi"
WHERE Specie = [[Araldi]] AND dg-publish = true
SORT file.name ASC
```