---
dg-publish: true
aliases:
  - 
tags:
  - Specie
  - Mostro
  - V2
dg-note-icon: Mostro
Template: "[[Voce bestiario]]"
Nome: Roc
Tipo di creatura: "[[(Caotici)]]"
Taglia: Gigante
Pericolosità: Alta
Allineamento: Caotico-Malvagio
Habitat:
  - Foreste
  - Coste
Immagine: "![[Roc.png]]"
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

I Roc sono volatili (come gufi e falchi) corrotti dal caos. Sono un tipo di [[(Caotici)|Caotici]] mediamente comune, ma molto famoso. In quanto si spostano con una grande velocita e sono difficili da abbattere. Un singolo esemplare può causare danni per anni prima che venga abbattuto.


## Descrizione
I `= this.Nome` sono volatili giganti, con piume nere che coprono il loro colore naturale. 
Le piume rimanenti dal loro vecchio piumaggio vengono caricate di energia, tramite le quali il Roc può scatenare fulmini e tempeste.

## Habitat e distribuzione
Si trovano principalmente nelle foreste, da cui escono per attaccare i villaggi vicini, o vicino alle coste, dove attaccano mercanti di passaggio.

A differenza dei normali volatili, non migrano. Formano un nido in cui riposano, e appena possono attaccano gli umani più vicini per mangiarli. 

## Capacità e tratti distintivi
Hanno una forza e una resistenza invidiabile. Le loro piume sono cariche di energia, e quando cadono esplodono generando fulmini e tuoni.
Se li viene data la possibilità di volare troppo in alto diventano estremamente pericolosi.

```statblock
layout: Daggerheart Adversary
name: Roc
forceColumns: 2
tier: Tier 3
type: Solo
description: A giant falcon that nests in the mountains and unleashes storms.
motives_and_tactics: Breathe lightning and speak thunder, protect eggs, rake with talons, spy from afar
difficulty: 18
thresholds: 20 / 35
hp: 12
stress: 6
atk: "+3"
attack: Beak & Talons
range: Very Close
damage: 3d12+8 phy
experience: Craggy Peaks +3
feats:
  - name: Relentless (3) - Passive
    desc: The Roc can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight it.
  - name: Bird of Prey - Passive
    desc: Once per GM turn, the Roc can move up to Very Far range before or after it takes an action.
  - name: Here Comes the Boom - Action
    desc: Spend a Fear to have the Roc unleash a storm of lightning and thunder. Make an attack roll against 1d4+1 targets within Far range. Targets the Roc succeeds against take 3d12 magic damage. Then each target within Far range of the Roc must make an Agility Reaction Roll (20). Targets who fail take 3d8 physical damage and are pushed back to Close range. Targets who succeed must mark a Stress.
  - name: Crushing Grasp - Reaction
    desc: When the Roc makes a successful standard attack, you can mark a Stress to have the Roc crush the target with its talons, forcing them to mark 1d4 Stress and Restraining them until they succeed on a Strength Roll (20).
  - name: Nest Warden - Evolution
    desc: >-
      When the Roc's eggs are threatened, it gains the following features:
      ***Wrathful (Passive).*** The Roc gains a +2 bonus to its Difficulty and a bonus to damage rolls equal to the number of Stress it has marked.
      ***Electrifying Aura (Passive).*** The Roc has resistance to magic damage. PCs who fail a roll within Very Close range must spend a Hope or mark 1d4 Stress.
```

