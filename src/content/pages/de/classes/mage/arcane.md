---
title: "Arcane-Mage-Guide für WoW Forever"
metaTitle: "WoW Forever Arcane Mage: Build, Rotation, Mana und Werte"
description: "Der Arcane Mage in WoW Forever: Arcane Blast, Missile Barrage und Arcane Wrath, Builds für Level 60 für Raids, Leveln und PvP, die Rotation, Mana und Burn-Phasen, Überleben, Werte, Ausrüstung, Völker und Berufe."
short: "Arcane Mage"
updated: 2026-12-25
lang: de
manual: true
faq:
  - q: "Ist der Arcane Mage gut in WoW Forever?"
    a: "Ja, für Schaden auf ein Ziel. Arcane Blast, Missile Barrage und Arcane Wrath machen aus dem alten Unterstützungsbaum eine Burst-Spezialisierung mit eigenen Zaubern. Der Preis ist Mana: Arcane ist die schwierigste Mage-Spezialisierung, und sie hängt von Procs und Ausrüstung ab."
  - q: "Wie funktioniert Arcane Blast?"
    a: "Jeder Zauber gibt dir 12 % deines Intellect als Zauberschaden, bis zu 4 Stapel, also 48 % bei vollen Stapeln. Jeder Stapel macht den nächsten Arcane Blast außerdem 100 % teurer. Arcane Blast ist ein Talent auf Level 20 mit 1,5 Sekunden Zauberzeit."
  - q: "Wann wirke ich Arcane Wrath?"
    a: "Bei 3 oder 4 Stapeln von Arcane Blast, damit du zwei pro Fenster schaffst. Die Zauberzeit beträgt 3,5 Sekunden, die Abklingzeit 6 Sekunden, und der Zauber erhält Zauberschaden in Höhe von 5 % deines maximalen Manas."
  - q: "Welcher Build ist besser, Einzelziel oder Dungeon?"
    a: "Einzelziel zum Questen: Improved Channeling 5/5 hält deine Zauber am Laufen, wenn du Schaden nimmst. Dungeon, wenn jemand anderes tankt: Arcane Subtlety senkt deine Bedrohung für Arcane Explosion und Arcane Impact gibt 6 % kritische Trefferchance."
  - q: "Wie halte ich als Arcane mein Mana oben?"
    a: "Stapel Arcane Blast nicht über 2, wenn du wenig Mana hast, nutze jeden Clearcasting-Proc für Arcane Blast und wirke Arcane Missiles, sobald Missile Barrage auslöst. Arcane Meditation behält 50 % deiner Regeneration beim Zaubern. Evocation und ein Mana Agate decken lange Kämpfe ab."
  - q: "Welches Volk ist am besten für einen Arcane Mage?"
    a: "Orc bei der Horde, für 10 % Zaubermacht von Blood Fury alle 2 Minuten, Troll auf Platz zwei. Bei der Allianz der High Order Skyborne für Haste und zusätzliche Regeneration, danach Human. Nimm das Volk, das dir gefällt, wenn du nicht jedem Prozent nachjagst."
  - q: "Gibt es einen Build für Level 60?"
    a: "Ja. Dieser Guide hat drei Builds für Level 60: einen für Raids und Dungeons, einen zum Leveln und einen für PvP. Jeder öffnet sich in unserem Talentrechner."
sources:
  - name: "Wowhead, enchants and consumables"
    url: "https://www.wowhead.com/forever/guide/classes/mage/arcane/enchants-consumables-pve-dps"
  - name: "Wowhead, Talent-Builds"
    url: "https://www.wowhead.com/forever/guide/classes/mage/arcane/talent-builds-pve-dps"
  - name: "Warcraft Tavern"
    url: "https://www.warcrafttavern.com/forever/guides/arcane-mage/"
---
Der Arcane Mage hat in WoW Forever endlich eigene Schadenszauber. Arcane Blast stapelt Zauberschaden, Missile Barrage macht Arcane Missiles kostenlos und schnell, und Arcane Wrath ist ein schwerer Nuke, der mit deinem Mana wächst. Die Spezialisierung schlägt hart auf ein Ziel, verbraucht aber schnell Mana und hängt von Procs ab. Dieser Guide behandelt Builds, Rotation, Mana, Überleben und Ausrüstung.

| | |
|---|---|
| Rolle | Fernkampf-Burst auf ein Ziel |
| Build auf Level 60 | 32/16/3 |
| Wichtige Talente | Arcane Blast, Missile Barrage, Arcane Wrath, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11213"><img class="wf-wh__icon" src="/wh/spell_shadow_manaburn.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Concentration</a>, Arcane Meditation |
| Stärke | Hoher Schaden, wächst mit der Ausrüstung, Nutzen für die Gruppe |
| Schwäche | Sehr schwieriges Manamanagement, abhängig von Procs und Ausrüstung |
| Leveln | [Leveling-Guide für den Mage](/de/classes/mage/leveling/) |
| Talentreihenfolge pro Level | [Leveling-Build für den Mage](/de/leveling/mage/) |
| Andere Spezialisierungen | [Frost Mage](/de/classes/mage/frost/), [Fire Mage](/de/classes/mage/fire/) |

## Was sich für Arcane ändert

- **Arcane Blast ist neu.** Ein Talent auf Level 20 mit 1,5 Sekunden Zauberzeit. Jeder Zauber gibt 12 % deines Intellect als Zauberschaden, bis zu 4 Stapel, und macht den nächsten Arcane Blast 100 % teurer.
- **Missile Barrage ist neu.** Auf 2/2 hat Arcane Blast eine Chance von 40 %, und Arcane Wrath, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=133"><img class="wf-wh__icon" src="/wh/spell_fire_flamebolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Fireball</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=116"><img class="wf-wh__icon" src="/wh/spell_frost_frostbolt02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Frostbolt</a> und Frostfire Bolt von 20 %, deine nächsten Arcane Missiles kostenlos und doppelt so schnell zu machen. Treffer von Arcane Missiles haben ebenfalls 10 %.
- **Arcane Wrath ist neu.** Ein Talent auf Level 25: 3,5 Sekunden Zauberzeit, 6 Sekunden Abklingzeit, mit zusätzlichem Zauberschaden in Höhe von 5 % deines maximalen Manas.
- **Arcane Meditation ist stärker.** Auf 3/3 laufen 50 % deiner Manaregeneration beim Zaubern weiter. Mit <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=6117"><img class="wf-wh__icon" src="/wh/spell_magearmor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mage Armor</a> auf Level 34 werden es 100 %.
- **Die alten Unterstützungstalente bleiben.** <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11213"><img class="wf-wh__icon" src="/wh/spell_shadow_manaburn.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Concentration</a>, Arcane Mind, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15058"><img class="wf-wh__icon" src="/wh/spell_shadow_teleport.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Instability</a> und Arcane Power tun noch, was sie taten, jetzt für eine Spezialisierung mit echtem Schaden.

## Stärken und Schwächen

| Stärken | Schwächen |
|---|---|
| Hoher Schaden auf ein Ziel mit Arcane Blast und Arcane Wrath | Arcane Blast wird ab dem dritten Stapel sehr teuer |
| Wächst stark mit Intellect, Zauberschaden und Level | Ohne gute Ausrüstung und großen Manapool sitzt du auf dem Trockenen |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1459"><img class="wf-wh__icon" src="/wh/spell_holy_magicalsentry.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Intellect</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=604"><img class="wf-wh__icon" src="/wh/spell_nature_abolishmagic.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dampen Magic</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1008"><img class="wf-wh__icon" src="/wh/spell_holy_flashheal.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Amplify Magic</a>, Essen, Wasser und Portale | Ohne Clearcasting- oder Missile-Barrage-Procs bricht die Rotation zusammen |
| Missile Barrage macht Arcane Missiles zu einem echten Schadenszauber | Weniger Überleben als Frost und kein <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11958"><img class="wf-wh__icon" src="/wh/spell_frost_frost.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Ice Block</a> |

## Builds für Level 60

Drei Builds, jeder mit den 51 Talentpunkten von Level 60: einer für Raids und Dungeons, einer zum Leveln und einer für PvP. Jeder Build öffnet sich in unserem Talentrechner.

### Raid-Build, 32/16/3

32 Punkte in Arcane, 16 in Fire und 3 in Frost. [Raid-Build im Talentrechner öffnen](/de/talents/mage/?t=050205203100311531-525000012001-003).

| Talent | Punkte |
|---|---|
| **Improved Channeling** | 5/5 |
| **Arcane Subtlety** | 2/2 |
| **Arcane Concentration** | 5/5 |
| **Missile Barrage** | 2/2 |
| **Arcane Impact** | 3/3 |
| **Arcane Blast** | 1/1 |
| **Arcane Meditation** | 3/3 |
| **Arcane Wrath** | 1/1 |
| **Presence of Mind** | 1/1 |
| **Arcane Mind** | 5/5 |
| **Arcane Instability** | 3/3 |
| **Arcane Power** | 1/1 |
| **Incineration** | 5/5 |
| **Accelerant** | 2/5 |
| **Ignite** | 5/5 |
| **Pyroblast** | 1/1 |
| **Improved Fire Blast** | 2/2 |
| **Heating Up** | 1/1 |
| **Precision** | 3/3 |

Pure Arcane setzt 35 Punkte in Arcane und nur die Fire-Talente, die Arcane helfen (35/13/3). [Im Talentrechner öffnen](/de/talents/mage/?t=050205223101311531-5500003-003).

### Leveling-Build, 18/0/33

Der Leveling-Build nimmt zuerst die Talente, die beim Töten allein helfen. [Im Talentrechner öffnen](/de/talents/mage/?t=0502052001003--053530000101331251). Der [Level-Build für den Mage](/de/leveling/mage/) gibt das Talent für jedes Level.

### PvP-Build, 32/19/0

Der PvP-Build tauscht Schaden gegen Kontrolle und Überleben. [PvP-Build im Talentrechner öffnen](/de/talents/mage/?t=050205220102211531-505230012001).

### Was die wichtigen Talente tun

| Talent | Was es in Forever tut |
|---|---|
| **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11237"><img class="wf-wh__icon" src="/wh/spell_nature_starfall.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Improved Channeling</a>** | Auf 5/5 verliert Arcane Missiles nie Zauberzeit, wenn du Schaden nimmst, Arcane Blast und Arcane Wrath in 70 % der Fälle |
| **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11222"><img class="wf-wh__icon" src="/wh/spell_holy_devotion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Focus</a>** | 1 % mehr Trefferchance mit Arcane-Zaubern pro Punkt. Nötig gegen Bosse und Monster über deinem Level |
| **Missile Barrage** | Kostenlose Arcane Missiles, die doppelt so schnell kanalisieren, siehe oben |
| **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11213"><img class="wf-wh__icon" src="/wh/spell_shadow_manaburn.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Concentration</a>** | 10 % Chance nach einem Schadenszauber, den nächsten kostenlos zu machen |
| **Arcane Blast** | Stapelnder Zauberschaden, das Herz der Spezialisierung |
| **Arcane Meditation** | 50 % deiner Manaregeneration laufen beim Zaubern weiter |
| **Arcane Wrath** | Ein schwerer Nuke, der mit deinem maximalen Mana wächst |
| **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=11242"><img class="wf-wh__icon" src="/wh/spell_nature_wispsplode.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Impact</a>** | 6 % mehr kritische Trefferchance mit Arcane-Zaubern auf 3/3 |
| **Arcane Mind** | 10 % mehr Intellect und 100 % mehr kritischer Schaden für Arcane-Zauber auf 5/5 |
| **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15058"><img class="wf-wh__icon" src="/wh/spell_shadow_teleport.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Instability</a>** | 1 % mehr Schaden und kritische Trefferchance pro Punkt |

## Rotation

**Ein Gegner**
1. Wirke Arcane Blast, um Stapel aufzubauen und Schaden zu machen.
2. Nutze jeden Clearcasting-Proc für Arcane Blast.
3. Wirke Arcane Missiles, sobald Missile Barrage auslöst.
4. Wirke Arcane Wrath bei 3 oder 4 Stapeln von Arcane Blast.
5. Kein Mana mehr für Arcane Blast und Arcane Wrath klingt ab? Wirke Fireball oder Frostbolt, um auf Missile Barrage zu angeln, oder Arcane Missiles ohne Proc.
6. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=2136"><img class="wf-wh__icon" src="/wh/spell_fire_fireball.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Fire Blast</a> in der Bewegung.
7. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1326053"><img class="wf-wh__icon" src="/wh/spell_frost_frostbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Frost Blast</a>, um ein Ziel aus der Ferne zu verlangsamen, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=122"><img class="wf-wh__icon" src="/wh/spell_frost_frostnova.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Frost Nova</a> Rang 1, um ein gefährliches Monster festzusetzen, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=120"><img class="wf-wh__icon" src="/wh/spell_frost_glacier.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cone of Cold</a>, wenn es bei dir ist.
8. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=2139"><img class="wf-wh__icon" src="/wh/spell_frost_iceshock.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Counterspell</a> auf einen gefährlichen Zauber, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=118"><img class="wf-wh__icon" src="/wh/spell_nature_polymorph.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Polymorph</a> auf einen gefährlichen zusätzlichen Gegner.

**Eine Gruppe Gegner**
- Spamme <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1449"><img class="wf-wh__icon" src="/wh/spell_nature_wispsplode.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Explosion</a>. Nimm den Dungeon-Build, wenn du das oft tust.

### Im Raid auf Level 60

Wirke die erste Zeile, die bereit ist, und beginne dann wieder oben:

1. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=18809"><img class="wf-wh__icon" src="/wh/spell_fire_fireball02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Pyroblast</a> bei 3 Stapeln Heating Up.
2. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10199"><img class="wf-wh__icon" src="/wh/spell_fire_fireball.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Fire Blast</a>, sobald er bereit ist.
3. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10212"><img class="wf-wh__icon" src="/wh/spell_nature_starfall.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Missiles</a>, wenn Missile Barrage auslöst.
4. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1239700"><img class="wf-wh__icon" src="/wh/spell_arcane_blast.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Blast</a>, bis zu 4 Stapel.
5. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1326079"><img class="wf-wh__icon" src="/wh/ability_mage_netherwindpresence.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Wrath</a>, sobald er bereit ist.
6. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=133"><img class="wf-wh__icon" src="/wh/spell_fire_flamebolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Fireball</a> Rang 1, wenn sonst nichts bereit ist. Das spart Mana in Kämpfen von mehr als etwa 3 Minuten.

Nutze <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=12042"><img class="wf-wh__icon" src="/wh/spell_nature_lightning.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcane Power</a>, sobald du ein paar Stapel Arcane Blast hast. Nutze <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=12043"><img class="wf-wh__icon" src="/wh/spell_nature_enchantarmor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Presence of Mind</a> für Pyroblast, oder für Arcane Wrath, wenn der Brand von Pyroblast noch auf dem Boss ist. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=12051"><img class="wf-wh__icon" src="/wh/spell_nature_purge.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Evocation</a> ist dein letztes Manawerkzeug, nach Trank und Manastein.

### Grundschaden auf Level 60

Der höchste Rang der Zauber, die Blizzard am 22. Dezember verstärkt hat, vor Zauberschaden und Talenten.

| Zauber | Schaden |
|---|---|
| **Arcane Wrath** | 537 |
| **Arcane Blast** | 269 |
| **Arcane Missiles** | 236 (pro Welle) |

## Stapel von Arcane Blast und Procs

Die Spezialisierung spielt sich in Burn-Phasen. Der erste Arcane Blast startet einen Buff von 18 Sekunden, der bis 4 stapelt. Vier Arcane Blasts hintereinander und dann alles andere wäre ideal, aber die Manakosten erlauben das selten, vor allem auf niedrigen Leveln. Also verteilst du deine Arcane Blasts und stützt dich auf zwei Procs.

1. **Zuerst Clearcasting.** Nutze es für Arcane Blast, für einen kostenlosen Stapel, vor allem wenn du schon bei 4 bist.
2. **Dann Missile Barrage.** Arcane Missiles kann selbst ein neues Missile Barrage oder Clearcasting auslösen.
3. **Arcane Wrath zweimal pro Fenster.** Einmal bei 3 Stapeln und einmal bei 4, bevor der Buff ausläuft. Mehr Haste macht die lange Zauberzeit leichter.

Gar keine Procs? Spar Mana für das nächste Fenster. Wirke Arcane Wrath bei jeder Gelegenheit, bis der Buff ausläuft, und wechsle dann zu Fireball oder Frostbolt, um auf Missile Barrage zu angeln. Ab Level 40 eignet sich auch <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=401502"><img class="wf-wh__icon" src="/wh/ability_mage_frostfirebolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Frostfire Bolt</a> dafür.

## Mana

Bei Arcane dreht sich alles um Mana. Außerhalb des Kampfes gibt dir <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=5504"><img class="wf-wh__icon" src="/wh/inv_drink_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Conjure Water</a> endlos Wasser. Im Kampf steuerst du dein Mana auf drei Arten: Arcane Blast zurückhalten, wenn du wenig hast, Procs mit deinen teuersten Zaubern zusammenlegen und direktes Mana nutzen.

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=12051"><img class="wf-wh__icon" src="/wh/spell_nature_purge.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Evocation</a>** ab Level 20 erhöht deine Manaregeneration 8 Sekunden lang um 1500 %, mit 8 Minuten Abklingzeit. Heb es für lange Bosskämpfe auf. Ein High Order Skyborne kann es mit <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259705"><img class="wf-wh__icon" src="/wh/ability_mage_incantersabsorbtion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Read Leyline</a> kombinieren.
- **Manasteine** wie <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=759"><img class="wf-wh__icon" src="/wh/inv_misc_gem_emerald_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Conjure Mana Agate</a> ab Level 28 geben 375 bis 425 Mana zurück, eine Ladung pro Stein. Mach vor jedem langen Kampf einen neuen.
- **Manatränke** geben viel zurück, je nach ihrem Level.

Ab dem dritten Stapel von Arcane Blast ist gedankenloses Zaubern der schnellste Weg zu leerem Mana. Arcane Meditation und später Mage Armor tragen dich, aber nur, wenn du deine Momente wählst.

## Überleben

Arcane überlebt schlechter als Frost und hat kein Ice Block. Töte ein Ziel, bevor es dich tötet, und wähle deine Kämpfe. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1953"><img class="wf-wh__icon" src="/wh/spell_arcane_blink.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blink</a> und Frost Nova holen dich aus den meisten Schwierigkeiten. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1463"><img class="wf-wh__icon" src="/wh/spell_shadow_detectlesserinvisibility.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mana Shield</a> kostet zu viel Mana für den Dauereinsatz, aber Mana Shield mit Evocation kann dich als letzte Rettung retten.

Nutze Frostbolt Rang 1, um ein Ziel aus der Ferne zu verlangsamen, Cone of Cold als sofortige Verlangsamung und Polymorph, um ein Ziel aus dem Kampf zu nehmen. Zäune, Hügel, Gebäude und Bäume unterbrechen die Sichtlinie: Ein Gegner muss um sie herumlaufen, und das gibt dir Zauber. Gegen einen Zauberwirker unterbrichst du die Sichtlinie, wenn Counterspell abklingt.

## Abklingzeiten und Nützliches

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=122"><img class="wf-wh__icon" src="/wh/spell_frost_frostnova.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Frost Nova</a>** dient Angriff und Verteidigung. Nutze es, so oft du kannst.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=12043"><img class="wf-wh__icon" src="/wh/spell_nature_enchantarmor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Presence of Mind</a>** macht deinen nächsten Zauber sofort: Arcane Blast oder Arcane Wrath für Burst, oder Polymorph im Notfall.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=475"><img class="wf-wh__icon" src="/wh/spell_nature_removecurse.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Remove Lesser Curse</a>** entfernt Curses und Banes. Nutze es schnell bei gefährlichen.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1008"><img class="wf-wh__icon" src="/wh/spell_holy_flashheal.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Amplify Magic</a>** lässt ein Gruppenmitglied mehr Schaden durch Zauber nehmen, aber auch mehr Heilung erhalten. Gut gegen körperlichen Schaden.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=604"><img class="wf-wh__icon" src="/wh/spell_nature_abolishmagic.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dampen Magic</a>** senkt den erlittenen Zauberschaden, aber auch die erhaltene Heilung. Gegen Zauberwirker, nicht gegen Gegner, die dich schnell umhauen.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=118"><img class="wf-wh__icon" src="/wh/spell_nature_polymorph.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Polymorph</a>** ein gefährliches Ziel bei jedem Pull in der Gruppe.

## Verzauberungen und Verbrauchsgüter

Die beste Verzauberung pro Platz. Verzaubere Ausrüstung, die du eine Weile behältst; beim Leveln reichen die günstigeren Versionen derselben Verzauberung.

| Platz | Beste Wahl |
|---|---|
| **Waffe** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219580"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant 2H Weapon - Spellblasting</a> (Zweihand), <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248805"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Revelation</a> (Einhand) |
| **Nebenhand** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219579"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Wisdom</a> |
| **Kopf** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18330"><img class="wf-wh__icon" src="/wh/inv_misc_gem_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcanum of Focus</a> |
| **Hals** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1249057"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Necklace - Spell Power</a> |
| **Brust** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=252487"><img class="wf-wh__icon" src="/wh/inv_misc_armorkit_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20028"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Chest - Major Intellect</a> |
| **Handgelenke** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1220624"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Greater Spellpower</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248661"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Superior Intellect</a> |
| **Hände** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=252487"><img class="wf-wh__icon" src="/wh/inv_misc_armorkit_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1213626"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Gloves - Arcane Power</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=13948"><img class="wf-wh__icon" src="/wh/spell_holy_greaterheal.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Gloves - Minor Haste</a> |
| **Beine** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18330"><img class="wf-wh__icon" src="/wh/inv_misc_gem_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Arcanum of Focus</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=252487"><img class="wf-wh__icon" src="/wh/inv_misc_armorkit_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a> |
| **Füße** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=252487"><img class="wf-wh__icon" src="/wh/inv_misc_armorkit_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328948"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Boots - Speed</a> |

| Typ | Beste Wahl |
|---|---|
| **Fläschchen** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13512"><img class="wf-wh__icon" src="/wh/inv_potion_41.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Supreme Power</a> |
| **Tränke** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13444"><img class="wf-wh__icon" src="/wh/inv_potion_76.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Mana Potion</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250937"><img class="wf-wh__icon" src="/wh/inv_potione_4.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Spellblasting Potion</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=3387"><img class="wf-wh__icon" src="/wh/inv_potion_62.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Limited Invulnerability Potion</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=5634"><img class="wf-wh__icon" src="/wh/inv_potion_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Free Action Potion</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=9421"><img class="wf-wh__icon" src="/wh/inv_stone_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Healthstone</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250954"><img class="wf-wh__icon" src="/wh/inv_alchemy_80_potion02blue.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Potion of Elemental Purging</a> |
| **Elixiere** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250338"><img class="wf-wh__icon" src="/wh/inv_potion_165.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Sages</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250348"><img class="wf-wh__icon" src="/wh/inv_potion_163.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Whale</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13454"><img class="wf-wh__icon" src="/wh/inv_potion_109.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Arcane Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250341"><img class="wf-wh__icon" src="/wh/inv_potion_168.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Mageblood Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=6373"><img class="wf-wh__icon" src="/wh/inv_potion_55.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Fire Power</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250351"><img class="wf-wh__icon" src="/wh/inv_potion_160.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Grizzly</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250337"><img class="wf-wh__icon" src="/wh/inv_potion_164.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Owl</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250335"><img class="wf-wh__icon" src="/wh/inv_potion_45.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Greater Fortitude</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13452"><img class="wf-wh__icon" src="/wh/inv_potion_32.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Mongoose</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8423"><img class="wf-wh__icon" src="/wh/inv_potion_32.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cerebral Cortex Compound</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250329"><img class="wf-wh__icon" src="/wh/trade_alchemy_dpotion_a25.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Phalanx</a> |
| **Waffenbuff** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20750"><img class="wf-wh__icon" src="/wh/inv_potion_104.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wizard Oil</a> |
| **Essen** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13935"><img class="wf-wh__icon" src="/wh/inv_misc_fish_20.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Baked Salmon</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13933"><img class="wf-wh__icon" src="/wh/inv_drink_17.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lobster Stew</a> |
| **Magierrolle** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=277502"><img class="wf-wh__icon" src="/wh/inv_10_inscription2_repcontracts_scroll_02_uprez_color4.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Scroll of Imbue Precision</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=277493"><img class="wf-wh__icon" src="/wh/inv_10_inscription2_repcontracts_scroll_02_uprez_color1.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Scroll of Cat Familiar</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=10305"><img class="wf-wh__icon" src="/wh/inv_scroll_07.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Scroll of Protection IV</a> |
| **Mana** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8008"><img class="wf-wh__icon" src="/wh/inv_misc_gem_ruby_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mana Ruby</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=20520"><img class="wf-wh__icon" src="/wh/spell_shadow_sealofkings.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dark Rune</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=12662"><img class="wf-wh__icon" src="/wh/inv_misc_rune_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Demonic Rune</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8007"><img class="wf-wh__icon" src="/wh/inv_misc_gem_opal_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mana Citrine</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=5513"><img class="wf-wh__icon" src="/wh/inv_misc_gem_emerald_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mana Jade</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=5514"><img class="wf-wh__icon" src="/wh/inv_misc_gem_emerald_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mana Agate</a> |
| **Sprengstoffe** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=10646"><img class="wf-wh__icon" src="/wh/spell_fire_selfdestruct.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Goblin Sapper Charge</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=18641"><img class="wf-wh__icon" src="/wh/inv_misc_bomb_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dense Dynamite</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=260814"><img class="wf-wh__icon" src="/wh/inv_misc_bomb_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">SAF-T Clever Dynamite</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=277499"><img class="wf-wh__icon" src="/wh/inv_10_inscription2_repcontracts_scroll_02_uprez.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Scroll of Greater Cryoblast</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13180"><img class="wf-wh__icon" src="/wh/inv_potion_75.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Stratholme Holy Water</a> |

## Ausrüstung, Völker und Berufe

### Werte und Ausrüstung

Auf Level 60 ist die Reihenfolge: Zaubertrefferchance bis 17 %, Zauberschaden, kritische Trefferchance, Zauberdurchschlagskraft, Tempo, Intelligenz, Willenskraft, Ausdauer. Was jeder Wert bringt:

- **Zauberschaden und Arcane-Zauberschaden** zuerst. Arcane-Zauberschaden hilft nur Arcane-Zaubern.
- **Intellect** zählt für Arcane mehr als für die anderen Mage-Spezialisierungen: ein größerer Manapool, 10 % mehr durch Arcane Mind, und Arcane Blast wandelt pro Stapel 18 % davon in Zauberschaden um.
- **Kritische Trefferchance.** Arcane Impact und Arcane Mind machen Crits stärker. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=18459"><img class="wf-wh__icon" src="/wh/spell_fire_flameshock.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Incineration</a> im Fire-Baum gibt Arcane Blast 6 % mehr kritische Trefferchance.
- **Haste** bedeutet schnellere Zauber und mehr Procs. Auf niedrigen Leveln haben sie nur Troll (<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20554"><img class="wf-wh__icon" src="/wh/racial_troll_berserk.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Berserking</a>) und High Order Skyborne (<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259710"><img class="wf-wh__icon" src="/wh/inv_misc_volatileair.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wind Blessed</a>).
- **Spirit und Mana pro 5 Sekunden** sind für Arcane mehr wert als für andere Mages, dank Arcane Meditation und später Mage Armor.
- **Stamina** steht auf fast jeder Ausrüstung. Du musst nicht extra danach suchen.

**Rüstung.** Stoff mit Zauberschaden, Intellect und Stamina. <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=273044"><img class="wf-wh__icon" src="/wh/inv_chest_cloth_17.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Violet Sorcerer's Robes</a> auf Level 27 ist eine neue Robe mit 15 Intellect und Zauberschaden.

**Waffen.** Waffen haben in Forever viel mehr Zauberschaden bekommen. Such nach Intellect, Stamina und Zauberschaden, wie <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=274158"><img class="wf-wh__icon" src="/wh/inv_staff_17.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Death Prophet Spine</a>, aber eine Waffe nur mit Zauberschaden, wie <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=2169"><img class="wf-wh__icon" src="/wh/inv_weapon_shortblade_05.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Buzzer Blade</a>, kann die bessere Wahl sein.

**Zauberstäbe.** Die neuen Zauberstäbe aus Enchanting tragen dich: <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=11287"><img class="wf-wh__icon" src="/wh/inv_staff_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Magic Wand</a> und <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=11288"><img class="wf-wh__icon" src="/wh/inv_staff_07.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Magic Wand</a> früh, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=249232"><img class="wf-wh__icon" src="/wh/inv_wand_05.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Eternal Wand</a> und <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=249237"><img class="wf-wh__icon" src="/wh/inv_wand_14.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Eternal Wand</a> später. <a class="wf-wh wf-q4" href="https://www.wowhead.com/forever/item=279246"><img class="wf-wh__icon" src="/wh/inv_torch_lit.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Torch of Light</a> wartet auf Level 60. Achte auf Zauberschaden und Schaden pro Sekunde des Stabs.

![Ein Mage zaubert in einem violetten Schimmer neben einem gefallenen Quilboar, im Hintergrund Charlga Razorflank](../../../../../assets/posts/2026-10-19-wow-forever-mage-casting-in-razorfen-kraul.jpg)

### Völker und Berufe

| Fraktion | Volk | Warum |
|---|---|---|
| Horde | Orc | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20572"><img class="wf-wh__icon" src="/wh/racial_orc_berserkerstrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blood Fury</a>: 10 % mehr Zaubermacht für 15 Sekunden, alle 2 Minuten. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1299026"><img class="wf-wh__icon" src="/wh/spell_nature_removecurse.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shatter Curse</a>: 5 % weniger magischer Schaden |
| Horde | Troll | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20554"><img class="wf-wh__icon" src="/wh/racial_troll_berserk.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Berserking</a>: 10 % schnellere Zauber. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1260270"><img class="wf-wh__icon" src="/wh/ability_racial_regeneratin.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rapid Regeneration</a> ist ein Überlebenswerkzeug, das Arcane braucht |
| Horde | Undead | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1260201"><img class="wf-wh__icon" src="/wh/spell_shadow_fingerofdeath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Touch of the Grave</a> ist der einzige Volksbonus, der in PvE hilft. Stärker in PvP |
| Allianz | High Order Skyborne | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259710"><img class="wf-wh__icon" src="/wh/inv_misc_volatileair.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wind Blessed</a>: 2 % Haste. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259705"><img class="wf-wh__icon" src="/wh/ability_mage_incantersabsorbtion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Read Leyline</a>: zusätzliche Regeneration, auch mit Evocation. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259707"><img class="wf-wh__icon" src="/wh/achievement_raidprimalist_windelemental.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elemental Insight</a>: 5 % mehr Schaden gegen Elementals |
| Allianz | Human | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20597"><img class="wf-wh__icon" src="/wh/ability_rogue_eviscerate.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Ruthless</a>: 1 % mehr kritische Trefferchance. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20598"><img class="wf-wh__icon" src="/wh/inv_enchant_shardbrilliantsmall.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">The Human Spirit</a>: 10 % mehr Spirit, mehr wert mit Mage Armor |
| Allianz | Gnome | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259817"><img class="wf-wh__icon" src="/wh/inv_gnometoy.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Eureka!</a> ist kurzer Burst mit Arcane Power. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20591"><img class="wf-wh__icon" src="/wh/inv_enchant_essenceeternallarge.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Expansive Mind</a>: 5 % mehr Mana, das später weniger zählt |

Orc ist in PvE die stärkste Wahl, Troll die zweite. Bei der Allianz kommt der High Order Skyborne zuerst und Human als zweites. Gnome wurde auf der Beta geschwächt und bleibt vor allem mit Engineering interessant. Nichts davon ist stark genug, um ein Volk zu überspringen, das dir besser gefällt.

**Berufe.** Tailoring stellt Stoffsets mit Zauberschaden und Intellect her und passt zu Enchanting für eigene Zauberstäbe und Verzauberungen. Engineering ist der beste Partner für Tailoring, wenn du den meisten Schaden willst. Herbalism versorgt Alchemy, das Elixiere, Tränke und Fläschchen herstellt.
