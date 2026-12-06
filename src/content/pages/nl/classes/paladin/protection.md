---
title: "Gids voor de Protection Paladin in WoW Forever"
metaTitle: "WoW Forever Protection Paladin: builds, rotatie en stats"
description: "De Protection Paladin in WoW Forever: de nieuwe Seal of Fury en Templar's Bulwark, zes builds voor level 60, de rotatie, cooldowns, seals, stats en races."
short: "Protection Paladin"
updated: 2026-12-06
lang: nl
manual: true
faq:
  - q: "Is de Protection Paladin goed in WoW Forever?"
    a: "Ja. Seal of Fury geeft de Paladin eindelijk een taunt, Shieldsworn en Iron Creed verlagen de schade, en geen tank kan beter tegen magische schade. De zwakke punten zijn threat bij het begin van een pull en mana in lange gevechten."
  - q: "Wat is de beste talentbuild voor een Protection Paladin?"
    a: "De standaardbuild, 0/35/16: diep in Protection voor Holy Shield, Reckoning, Iron Creed en Shieldsworn, en Retribution voor Pursuit of Justice. Voor dungeons ruilt 0/32/19 Anticipation in voor Guardian's Favor en Vindication."
  - q: "Heeft de Protection Paladin nu een taunt?"
    a: "Ja. Judgement met Seal of Fury actief doet Holy-schade en taunt het doelwit 4 seconden. Swift Judgement geeft je een tweede Judgement die zijn cooldown niet deelt."
  - q: "Welke stats heeft een Protection Paladin nodig?"
    a: "Eerst Stamina, dan spell power voor threat, melee hit tot 8%, Defense tot 440 en Armor. Spell power is je belangrijkste threatstat, want Righteous Fury versterkt alleen Holy-schade."
  - q: "Welk ras is het beste voor een Protection Paladin?"
    a: "Dwarf bij de Alliance, voor 1% hit en Stoneform; Human is ongeveer even goed. Paladins van de Horde zijn altijd Undead, met Touch of the Grave en Will of the Forsaken."
sources:
  - name: "Wowhead, Protection Paladin guides"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/overview-pve-tank"
  - name: "Wowhead, talent builds"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/talent-builds-pve-tank"
---
> **Update 6 december:** op 7 december geeft Righteous Fury 80% extra threat, doen Seal of Fury, Judgement of Fury en Holy Shield ongeveer 18% minder schade, zet Seal of Fury 100% van zijn schade om in een absorb en verlaagt Improved Righteous Fury de schade die je krijgt met 4/8/12%. De tabellen hieronder volgen zodra de hotfix live is, meer in [onze post](/nl/news/hunters-lose-damage-and-rogues-hit-harder/).

De Protection Paladin in WoW Forever is de tank met een schild, een manabalk en Holy-schade. Jarenlang miste de spec één ding om welkom te zijn in raids: een taunt. Forever lost dat op met <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>, en de talentbomen voegen schadeverlaging en hulp met mana toe. Deze gids behandelt de veranderingen, zes builds voor level 60, de rotatie, cooldowns, seals, stats en races.

| | |
|---|---|
| Rol | Tank, het sterkst tegen magische schade |
| Standaardbuild | 0/35/16 |
| Belangrijke talenten | Holy Shield, Reckoning, Iron Creed, Shieldsworn, Templar's Bulwark, Pursuit of Justice |
| Sterk in | Magische schade, tot vier doelwitten, buffs voor de groep |
| Zwak in | Threat bij het begin, mana in lange gevechten, crushing blows |
| Gear | [Pre-raid BiS-lijst](/nl/bis/forever/preraid/paladin-protection/) |
| Levelen | [Levelgids voor de Paladin](/nl/classes/paladin/leveling/), [levelbuild voor de Paladin](/nl/leveling/paladin/) |

## Wat er verandert voor de tank

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>** is nieuw. Je melee-aanvallen doen extra Holy-schade, en met een schild geeft elke slag je een absorbschild ter waarde van de helft van die schade. Judgement met deze seal actief doet Holy-schade en **taunt** het doelwit 4 seconden.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>** is je enige defensieve cooldown: een absorbschild gelijk aan 100% van je maximale leven, 8 seconden lang. Het geeft Forbearance, dus geen Divine Shield vlak erna.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310994"><img class="wf-wh__icon" src="/wh/ability_paladin_judgementred.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swift Judgement</a>** is een tweede Judgement met een cooldown van 1 minuut die zijn cooldown niet deelt met Judgement. Gebruik hem voor extra threat bij de opener, om threat te houden in een bubble, of als reservetaunt.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17143"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>** is een instant slag die nu in elke rotatie zit. Met <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328544"><img class="wf-wh__icon" src="/wh/spell_holy_greaterblessingofsanctuary.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shieldsworn</a> is de cooldown 4 seconden korter, slaat hij met je schild, zet hij Holy Shield en Shield Specialization in gang zonder hun ladingen te gebruiken en laat hij je 6 seconden spells blokkeren. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311034"><img class="wf-wh__icon" src="/wh/spell_holy_improvedresistanceauras.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Iron Creed</a> geeft 30% meer threat en 6% minder schade gedurende 6 seconden zolang Righteous Fury actief is, dus je kunt het de hele tijd aanhouden.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20923"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>** is zwakker op grote groepen: weinig schade aan alles, extra schade aan de eerste 4 vijanden die erin komen. Je AoE werkt nu zoals die van een Warrior of Druid.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20468"><img class="wf-wh__icon" src="/wh/spell_holy_sealoffury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Improved Righteous Fury</a>** verlaagt nu alle schade die je krijgt met 9% zolang Righteous Fury actief is, in plaats van threat te verhogen. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20096"><img class="wf-wh__icon" src="/wh/spell_magic_lesserinvisibilty.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Anticipation</a> geeft 20 Defense in plaats van 10, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20148"><img class="wf-wh__icon" src="/wh/inv_shield_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shield Specialization</a> geeft mana terug bij een block, en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20177"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofstrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Reckoning</a> kan ook bij een block in gang gaan.

## Sterktes en zwaktes

| Sterktes | Zwaktes |
|---|---|
| De beste tank tegen magische schade | Zwakke threat bij het begin, tenzij je in de Holy-boom gaat |
| Tankt tot vier doelwitten met Consecration en Retribution Aura | Mana kan opraken, ook als je niet geraakt wordt |
| Blessings, Cleanse en Blessing of Protection voor de groep | Weinig middelen om crits en crushing blows van de tabel te duwen |
| Divine Shield plus een taunt: tank een baas terwijl je immuun bent | Geen cooldown die schade met een percentage verlaagt |

## Builds voor level 60

Zes builds, elk met de 51 talentpunten van level 60. Threat en overleven zijn een schaal: de meeste builds zitten in het midden, een paar hellen over naar een kant. Elke build opent in onze talentcalculator.

### Standaardbuild, 0/35/16

Je vaste build voor raids. Hij neemt elk sterk defensief talent in Protection, Holy Shield, Reckoning, Iron Creed en Shieldsworn, plus <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311087"><img class="wf-wh__icon" src="/wh/inv_sword_08.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sacred Arbiter</a> en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26022"><img class="wf-wh__icon" src="/wh/spell_holy_persuitofjustice.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Pursuit of Justice</a> in Retribution. Pursuit of Justice maakt je laarzen vrij voor elke enchant en geeft toch meer snelheid dan Minor Speed. [Open de standaardbuild in de talentcalculator](/nl/talents/paladin/?t=-05302102313501531-50233000201).

Hij slaat twee punten <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20143"><img class="wf-wh__icon" src="/wh/spell_holy_devotion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Toughness</a> over: voor de Defense-cap verlagen Toughness en Anticipation de schade ongeveer evenveel, en Anticipation maakt ze gelijkmatiger. Sacred Arbiter houdt je Judgement-debuffs op; die heb je alleen nodig als je raid een Holy Paladin heeft en geen Retribution Paladin.

### Dungeonbuild, 0/32/19

Bijna hetzelfde, maar zonder Anticipation: Defense telt minder tegen dungeonmonsters. De punten gaan naar <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20174"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Guardian's Favor</a> en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>. De winst op de standaardbuild is klein, dus betaal geen respec als je die al hebt. [Open de dungeonbuild](/nl/talents/paladin/?t=-05322102313001531-50233300201).

### Shockprot-build, 23/28/0

Meer threat op één doelwit. Je gaat in Holy voor <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311606"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310905"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecrated Ground</a> (10% meer Holy-schade), <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310904"><img class="wf-wh__icon" src="/wh/spell_holy_mindsooth.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Precision</a> en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1237268"><img class="wf-wh__icon" src="/wh/spell_holy_devineaegis.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Conduit</a>, het zuinigste talent met mana in het spel. Je levert wat verdediging in, dus hou hem voor gevechten die de threat nodig hebben. [Open de Shockprot-build](/nl/talents/paladin/?t=05025211220021-0530210221310152).

### Retprot-build, 0/21/30

Iets defensiever dan Shockprot, met 5 punten in <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20060"><img class="wf-wh__icon" src="/wh/ability_parry.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Deflection</a> en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>, en sterk op meerdere doelwitten dankzij <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311084"><img class="wf-wh__icon" src="/wh/ability_paladin_enlightenedjudgements.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Champion of the Light</a> en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20049"><img class="wf-wh__icon" src="/wh/ability_racial_avatar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vengeance</a>. Hij schaalt goed met Intellect. [Open de Retprot-build](/nl/talents/paladin/?t=-05302102213101-5223330120100035).

### Offensieve off-tankbuild, 23/0/28

Helemaal geen Protection-talenten: Holy voor Holy Shock, Retribution voor Vengeance en Champion of the Light. Alleen Deflection is defensief. Gebruik hem als tweede tank die vooral schade doet, of in gevechten waar de schade toch niet te blokkeren is. Je kunt zelfs naar een tweehandig wapen wisselen als het gevecht geen tweede tank meer nodig heeft. [Open de off-tankbuild](/nl/talents/paladin/?t=05025211220021--5523300120100033).

### PvP-build, 23/28/0

Een Shockadin die ook heelt. Stun met Hammer of Justice, dan Consecration, Divine Favor, Holy Shock plus Judgement, en Holy Strike plus Swift Judgement plus Judgement. Met Templar's Bulwark, Sacred Duty en Guardian's Favor kun je elke minuut een Forbearance-spell op jezelf zetten. [Open de PvP-build](/nl/talents/paladin/?t=50325210020021-503221300130215).

## Rotatie

Protection is een trage, rustige tank. Ongeveer 30% van je schade op één doelwit komt van melee met Seal of Fury; de rest komt van Consecration, Holy Shield en Holy Strike, elk op cooldown als je mana het toelaat. Zet voor de pull Righteous Fury en Retribution Aura op. Open met de seal-debuff die je moet ophouden, zoals Judgement of Wisdom, tenzij het doelwit binnen 20 tot 30 seconden sterft.

**Eén doelwit**
1. Hou <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20163"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> op terwijl je tankt.
2. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20271"><img class="wf-wh__icon" src="/wh/spell_holy_righteousfury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Judgement</a> op cooldown: hij valt buiten de global cooldown.
3. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26573"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>, als je mana het toelaat.
4. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20930"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, als je hem hebt.
5. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20928"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shield</a>.
6. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10333"><img class="wf-wh__icon" src="/wh/classicon_paladin.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>. Probeer twee Holy Strikes in één venster van Holy Shield te krijgen.
7. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=879"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Exorcism</a> op Undead of Demons.
8. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=24239"><img class="wf-wh__icon" src="/wh/ability_thunderclap.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hammer of Wrath</a> als je één doelwit of geen tankt.

**Meerdere doelwitten.** Hetzelfde, maar op Undead of Demons komt <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10318"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Wrath</a> meteen na Consecration, en Holy Shield gaat voor Holy Shock.

**Opener.** Je seal en Holy Shield voor de pull, Judgement, Seal of Fury, Judgement plus Swift Judgement, Holy Strike, Exorcism op Undead of Demons, dan Consecration. Met de Shockprot-build zet je Divine Favor voor de pull en Consecration plus Holy Shock voor Holy Strike.

## Seals en Judgements

Je beheert seals en hun Judgements voor de hele groep. Wissel van seal volgens het gevecht, en spreek met de andere Paladins af wie welke debuff ophoudt.

| Seal | Bij elke slag | Judgement |
|---|---|---|
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> | Holy-schade en een absorbschild | Schade en een taunt van 4 seconden |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20357"><img class="wf-wh__icon" src="/wh/spell_holy_righteousnessaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Wisdom</a> | Mana | Iedereen die het doelwit raakt krijgt mana |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20349"><img class="wf-wh__icon" src="/wh/spell_holy_healingaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Light</a> | Leven | Iedereen die het doelwit raakt krijgt leven |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20308"><img class="wf-wh__icon" src="/wh/spell_holy_holysmite.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of the Crusader</a> | Snellere aanvallen, meer attack power, kleinere slagen | Het doelwit krijgt meer Holy-schade |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20164"><img class="wf-wh__icon" src="/wh/spell_holy_sealofwrath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Justice</a> | Kans op een stun | Het doelwit kan niet vluchten |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20293"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Righteousness</a> | Holy-schade | Schade |

## Cooldowns en utility

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>**: je antwoord op Shield Wall. Een absorbschild voor je volle leven, 8 seconden lang, cooldown 5 minuten, 4 minuten met Sacred Duty.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10310"><img class="wf-wh__icon" src="/wh/spell_holy_layonhands.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lay on Hands</a>**: heelt jou of een vriend voor je volle leven en gebruikt al je mana. In Forever is de cooldown 20 minuten in plaats van 1 uur.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1020"><img class="wf-wh__icon" src="/wh/spell_holy_divineintervention.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Shield</a>**: 12 seconden immuun, met 50% minder schade. Monsters negeren je, maar je houdt je threat. Judgement met Seal of Fury taunt 4 seconden, plus Swift Judgement voor nog eens 4, dus je kunt een baas tanken terwijl je immuun bent. Hij haalt ook debuffs weg; hou een /cancelaura-macro klaar.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10278"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Protection</a>**: 10 seconden immuun voor fysieke schade op een vriend, die intussen niet in melee kan aanvallen. Perfect voor een Mage of Warlock die met AoE de aggro trok.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=4987"><img class="wf-wh__icon" src="/wh/spell_holy_renew.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cleanse</a>**: een sterke dispel. Met een mouseover-macro gebruik je hem makkelijk terwijl je tankt.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1044"><img class="wf-wh__icon" src="/wh/spell_holy_sealofvalor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Freedom</a>** en Blessing of Protection zijn voor bepaalde momenten; zet daarna je gewone blessing terug. Blessings duren nu een uur.

## Stats en gear

Threat en overleven zijn een schaal, dus begin in het midden. De gebalanceerde volgorde:

1. Stamina
2. Spell power, je belangrijkste threatstat: Righteous Fury versterkt alleen Holy-schade
3. Melee hit tot 8%
4. Defense tot 440, het punt waarop een baas je niet meer kan critten
5. Armor
6. Expertise tot 6,5%, de soft cap
7. Agility en block chance
8. Defense boven 440, parry en dodge
9. Critical strike chance, spell hit tot 17%, expertise tot 14%
10. Haste, Strength en Intellect

Voor een defensievere tank zet je Defense en Armor voor spell power en hit. Voor meer threat zet je spell power, hit, expertise en crit voor Stamina. Ruwweg is 1% hit voor de melee-cap ongeveer 21 spell power waard, 1% expertise voor de soft cap ongeveer 15 en 1% crit ongeveer 12.

**Precision** geeft 3% hit voor melee en spells. Neem in de Shockprot-build maar 2 van de 3 punten in Divine Precision, anders zit je erover.

**Block chance** telt meer dan het lijkt: Holy Shield en Shield Specialization gaan in gang bij een block, en een geblokte slag kan niet critten of crushen. Kies gear op het hele item, niet op hoe een tankitem eruit hoort te zien: de [pre-raid BiS-lijst](/nl/bis/forever/preraid/paladin-protection/) heeft de stukken.

**Enchants en consumables.** Stamina op borst, schild en laarzen, spell power uit armor kits (Mystic Rugged Armor Kit op level 50) en Enchant Necklace - Spell Power. Wizard Oil, Arcane Elixirs en spell power-eten geven threat; het eten geeft tijdens het levelen ook 5% meer ervaring van kills. Schildpinnen van Blacksmithing doen schade bij elke block.

## Races en beroepen

| Factie | Ras | Waarom |
|---|---|---|
| Alliance | Dwarf | 1% hit, Stoneform haalt bloedingen en gif weg, meer schade tegen beesten |
| Alliance | Human | 1% critical strike chance en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259718"><img class="wf-wh__icon" src="/wh/spell_shadow_charm.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will to Survive</a> |
| Horde | Undead | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1260189"><img class="wf-wh__icon" src="/wh/spell_shadow_fingerofdeath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Touch of the Grave</a> zuigt tot 5% leven weg, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=7744"><img class="wf-wh__icon" src="/wh/spell_shadow_raisedead.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will of the Forsaken</a>, en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20577"><img class="wf-wh__icon" src="/wh/ability_racial_cannibalize.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cannibalize</a> geeft nu ook mana |

Undead is de enige Paladin van de Horde. Aan de kant van de Alliance is het verschil klein.

**Beroepen.** Blacksmithing maakt tijdens het levelen plaat en mail met spell power, en schildpinnen. Engineering geeft het meest op level 60. Mining houdt Blacksmithing en Engineering goedkoop, en in Forever kun je smelten van 1 tot 300. Enchanting heeft de <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=249442"><img class="wf-wh__icon" src="/wh/inv_relics_libramofhope.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Libram of Invocation</a>.
