---
title: "Restoration Druid: der Heilguide für WoW Forever"
metaTitle: "Restoration Druid in WoW Forever: Build, Talente, Makros und FAQ"
description: "Der Restoration Druid in WoW Forever: was sich für den Heiler ändert, Stärken und Schwächen, der Standardbuild 13/0/38, Dual Specialization, nützliche Makros, Unit Frames und die häufigsten Fragen."
short: "Restoration Druid"
updated: 2026-12-25
lang: de
manual: true
faq:
  - q: "Was ist der beste Talentbuild für einen Restoration Druid in WoW Forever?"
    a: "Die meisten Restoration Druids spielen 13 Punkte in Balance, 0 in Feral Combat und 38 in Restoration, mit Improved Regrowth, Wild Growth und Starlight Wrath. Die Punkte in Balance dienen vor allem Nature's Splendor."
  - q: "Verbraucht Swiftmend noch den HoT?"
    a: "Nein. In WoW Forever verbraucht Swiftmend das Rejuvenation oder Regrowth nicht mehr. Es braucht aber ein Rejuvenation oder Regrowth auf dem Ziel, und es muss dein eigener HoT sein: der eines anderen Druiden zählt nicht. Wild Growth zählt nicht."
  - q: "Lohnt sich Healing Touch noch?"
    a: "Ja, aber weniger als in Classic. Die Strafe auf niedrigere Ränge und ein stärkeres Regrowth machen es weniger zentral, und Tranquil Spirit ist kein starkes Talent mehr."
  - q: "Welches Volk ist das beste für einen Restoration Druid?"
    a: "High Order Skyborne bei der Allianz, für 2 % Tempo und Read Leyline für Mana, oder Night Elf für Elune's Light vor hohem Schaden. Bei der Horde Windshaper Skyborne, für 2 % Tempo und Skysight."
  - q: "Welche Berufe passen zu einem Restoration Druid?"
    a: "Beim Leveln Skinning mit Leatherworking oder zwei Sammelberufe. Auf Level 60 wirkt Engineering stark für den Raid, und Enchanting hat Zugang zu Relikten, die beim Aufheben gebunden werden."
  - q: "Kann ein Restoration Druid Magie oder Krankheiten bannen?"
    a: "Nein. Der Druide hat keinen Bann für Magie oder Krankheiten, eine der Schwächen der Spezialisierung."
  - q: "Was sind die Wertepriorität und die BiS-Liste?"
    a: "Willenskraft zuerst: jedes auslaufende Rejuvenation oder Regrowth heilt über Bloom für 100 % deiner Willenskraft, und lange Raidkämpfe zehren am Mana. Dann Heilkraft, kritische Trefferchance und Tempo, erst danach Mana alle 5 Sekunden, Intelligenz und Ausdauer. Die BiS-Listen stehen auf unserer BiS-Seite."
  - q: "Bekommt ein Restoration Druid einen Raidplatz?"
    a: "Jeder Raid will Heiler, und der Restoration Druid hat ein starkes, breites Kit. Die Spezialisierung bringt einem Raid weniger als die anderen beiden Druiden-Spezialisierungen, ist aber gegen viele Schadensarten eine starke Wahl."
  - q: "Soll ein Restoration Druid Schaden machen?"
    a: "In ruhigen Momenten ja. Das stärkere Wrath, das kostenlose Omen of Clarity und Judgement of Wisdom machen es lohnend, günstige Schadenszauber einzustreuen."
sources:
  - name: "Wowhead, enchants and consumables"
    url: "https://www.wowhead.com/forever/guide/classes/druid/restoration/enchants-consumables-pve-healer"
  - name: "Wowhead, talent builds"
    url: "https://www.wowhead.com/forever/guide/classes/druid/restoration/talent-builds-pve-healer"
  - name: "Wowhead, stat priority"
    url: "https://www.wowhead.com/forever/guide/classes/druid/restoration/stat-priority-pve-healer"
  - name: "Wowhead, rotation and cooldowns"
    url: "https://www.wowhead.com/forever/guide/classes/druid/restoration/rotation-cooldowns-pve-healer"
  - name: "Mobalytics"
    url: "https://mobalytics.gg/wow-forever/classes/restoration-druid-guide-progress"
video: "fki2RRDQKVE"
videoTitle: "The Complete Druid Guide for WoW Forever"
---
Der Restoration Druid in WoW Forever bleibt ein Heiler, der dem Schaden zuvorkommt, mit HoTs auf vielen Spielern gleichzeitig. Neue Werkzeuge lassen die Spezialisierung auch reagieren: Wild Growth, ein Swiftmend, das den HoT stehen lässt, und ein kostenloses Omen of Clarity. Dieser Guide behandelt die Änderungen, den Standardbuild, Makros und die häufigsten Fragen.

| | |
|---|---|
| Rolle | Heiler, am stärksten in der Raidheilung |
| Standardbuild | 13 Balance, 0 Feral Combat, 38 Restoration |
| Kerntalente | Improved Regrowth, Wild Growth |
| Stärken | Raidheilung, Mobilität, Utility |
| Schwächen | Kein Bann für Magie oder Krankheiten, keine Schilde |
| Werte und BiS | [Pre-Raid-BiS-Liste](/de/bis/forever/preraid/druid-restoration/) |

## Was sich für den Heiler ändert

- **Omen of Clarity ist Grundausstattung** und kann jetzt bei Zaubern auslösen, etwa zweimal pro Minute. Der Proc macht den nächsten Zauber kostenlos, er lohnt sich also am meisten bei einer teuren Heilung.
- **Wild Growth** ist das neue Abschlusstalent des Baums: eine starke Heilung auf die ganze Gruppe des Ziels. Seit dem 11. November geht er nicht mehr in der Bewegung, zieht aber doppelt so viel aus deiner Zaubermacht, [mehr in unserem Beitrag](/de/news/wild-growth-can-no-longer-be-cast-while-moving/).
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=18562"><img class="wf-wh__icon" src="/wh/inv_relics_idolofrejuvenation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swiftmend</a> verbraucht** den HoT, den es nutzt, nicht mehr. Es braucht aber ein Rejuvenation oder Regrowth auf dem Ziel, und es muss dein eigener HoT sein: der eines anderen Druiden zählt nicht. Wild Growth zählt nicht.
- **HoTs können kritisch treffen.** Die zusätzliche kritische Chance von Improved Regrowth gilt wahrscheinlich auch für den HoT-Teil von <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=8936"><img class="wf-wh__icon" src="/wh/spell_nature_resistnature.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Regrowth</a>. Das stammt aus den Spieldaten und ließ sich auf der Beta nicht testen.
- **HoTs mehrerer Druiden stapeln** auf einem Ziel. Ein Bug verhindert das in manchen Fällen noch.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=770"><img class="wf-wh__icon" src="/wh/spell_nature_faeriefire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Faerie Fire</a>** stapelt seine Rüstungssenkung nicht mehr mit <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=704"><img class="wf-wh__icon" src="/wh/spell_shadow_unholystrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Curse of Recklessness</a> der Warlocks.
- **Die Manakosten** wurden angepasst, und Regrowth heilt deutlich mehr als früher.
- **Feral Swiftness und <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=339"><img class="wf-wh__icon" src="/wh/spell_nature_stranglevines.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Entangling Roots</a>** wirken jetzt auch in Innenräumen.
- **Gestaltwandel** stört weniger. Mehrere Gegenstände, Fähigkeiten und Aktionen funktionieren jetzt in Gestalt, und viele Aktionen, die früher scheiterten, holen euch jetzt automatisch aus der Gestalt.

## Stärken und Schwächen

| Stärken | Schwächen |
|---|---|
| Sehr starke Raidheilung | Konkurriert mit den anderen Druiden-Spezialisierungen um Raidplätze |
| Starke Burstheilung auf ein Ziel | Keine externe Schadensreduktion und keine Schilde |
| Eine breite Auswahl an Utility | Mana braucht aktives Management |
| Viel Gesamtheilung | Raidheilung braucht Zeit, um anzulaufen |
| Die beste Mobilität aller Heiler | Kein Bann für Magie oder Krankheiten |
| Raid-Debuffs | |

## Builds für Level 60

Drei Builds, jeder mit den 51 Talentpunkten von Level 60: einer für Raids und Dungeons, einer zum Leveln und einer für PvP. Jeder Build öffnet sich in unserem Talentrechner.

### Raid- und Dungeon-Build, 13/0/38

13 Punkte in Balance und 38 in Restoration. Weil Wild Growth doppelt so viel von deiner Spell Power bekommt, ist dieser tiefe Restoration-Build die beste Wahl für Raids. [Öffne den Build im Talentrechner](/de/talents/druid/?t=55002001--5553005103113051).

| Talent | Punkte |
|---|---|
| **Starlight Wrath** | 5/5 |
| **Genesis** | 5/5 |
| **Nature's Majesty** | 2/2 |
| **Nature's Splendor** | 1/1 |
| **Nature's Focus** | 5/5 |
| **Heart of the Wild** | 5/5 |
| **Naturalist** | 5/5 |
| **Reflection** | 3/3 |
| **Gift of Nature** | 5/5 |
| **Bloom** | 1/1 |
| **Improved Rejuvenation** | 3/3 |
| **Swiftmend** | 1/1 |
| **Nature's Swiftness** | 1/1 |
| **Living Spirit** | 3/3 |
| **Improved Regrowth** | 5/5 |
| **Wild Growth** | 1/1 |

Mit 21 Punkten in Balance für Starlight Wrath, Moonglow und Insect Swarm macht dieser Raid-Build in ruhigen Momenten mehr Schaden (21/0/30). [Im Talentrechner öffnen](/de/talents/druid/?t=5530203110001--055300510311105).

Für Dungeons lässt dich ein Build mit Feral Combat zu Katze oder Bär wechseln, wenn das Heilen ruhig ist oder der Tank fällt (0/32/19). [Im Talentrechner öffnen](/de/talents/druid/?t=-55000032023012125001-05530011031).

Die 13 Punkte in Balance reichen bis Nature's Splendor, mit Starlight Wrath für einen günstigen Füllzauber, Genesis für deine HoTs und Nature's Majesty für kritische Trefferchance. Wrath kostet dann wenig und kann zwischen deinen Heilungen Omen of Clarity oder Judgement of Wisdom auslösen. In Restoration gehen die Punkte in Heilung und Mana statt in Cat Form. Brauchst du keinen Füllzauber? Dann setz die 5 Punkte aus Starlight Wrath in Moonglow 3/3 und Tranquil Spirit 2/5 (11/0/40, [im Talentrechner](/de/talents/druid/?t=05302001--5553005123113051)). Lass Tranquility im Raid vorerst liegen: Es heilt nur deine Gruppe, braucht acht Sekunden Kanalisieren und heilt weniger als deine anderen Zauber. Verschieb Punkte, statt sie dazuzunehmen, und behalte Wild Growth und Living Spirit, das Talent davor.

### Leveling-Build, 9/32/10

Der Leveling-Build nimmt zuerst die Talente, die beim Töten allein helfen. [Im Talentrechner öffnen](/de/talents/druid/?t=050022-55200002123012125001-055). Der [Level-Build für den Druid](/de/leveling/druid/) gibt das Talent für jedes Level. Heilst du beim Leveln vor allem Dungeons? Dann passt eine Heiler-Route: 0/0/21 auf Level 30, mit Heart of the Wild, Naturalist, Bloom auf 20, Gift of Nature, Swiftmend auf 25, Reflection und Nature's Swiftness auf 30. Allein questen geht als Feral schneller.

### PvP-Build, 16/11/24

Der PvP-Build tauscht Schaden gegen Kontrolle und Überleben. [PvP-Build im Talentrechner öffnen](/de/talents/druid/?t=500222311-052021001-555330010011).

## Heilen auf Level 60

**Zauberränge.** Forever hat eine Strafe auf niedrige Ränge: Ein zu niedriger Rang verliert einen Teil deiner Heilkraft, also sind die niedrigsten Ränge pro geheiltem Punkt nicht billiger. Der beste Punkt liegt kurz bevor diese Strafe beginnt. Rejuvenation Rang 7 heilt am meisten pro Mana; Rang 1 ist in ruhigen Momenten gut für billige Bloom- und Omen of Clarity-Procs. Regrowth Rang 6 ist am effizientesten, auch wenn manche Druiden Rang 7 in Kämpfen mit knappem Mana bevorzugen. Wild Growth Rang 1 heilt am meisten pro Mana, aber wirk den höchsten Rang bei einem Omen of Clarity-Proc. Wirk Healing Touch möglichst nicht: nur wenn Regrowth schon auf dem Ziel ist und Swiftmend Abklingzeit hat, und dann Rang 8. Rang 1 <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=5176"><img class="wf-wh__icon" src="/wh/spell_nature_abolishmagic.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wrath</a> kostet in ruhigen Momenten wenig und kann Omen of Clarity auslösen. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9863"><img class="wf-wh__icon" src="/wh/spell_nature_tranquility.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Tranquility</a> ist in Forever schwach und umständlich: Lass ihn weg, bis er verstärkt wird.

**Wild Growth** hat 3 Sekunden Zauberzeit, 2,5 Sekunden mit Naturalist 5/5, und heilt die Gruppe deines Ziels über 7 Sekunden, mit den stärksten Ticks am Anfang. Beginne den Zauber so, dass er landet, wenn der Schaden kommt, und wähle die Gruppe, die es braucht: Er sucht nicht selbst die am stärksten verletzten Spieler im Raid. Mit Nature's Swiftness ist er sofort.

**Werte.** Willenskraft kommt zuerst. Raidkämpfe dauern lange, Reflection lässt die Hälfte deiner Manaregeneration beim Zaubern weiterlaufen, und Bloom heilt für 100 % deiner Willenskraft, jedes Mal wenn dein Rejuvenation oder Regrowth ausläuft (50 %, wenn er gebannt wird). Living Spirit, Blessing of Kings und <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> machen jeden Punkt noch mehr wert. Danach Heilkraft, kritische Trefferchance (HoTs können in Forever kritisch treffen) und Tempo, erst dann Mana alle 5 Sekunden, Intelligenz und Ausdauer. Die [Pre-Raid-BiS-Liste](/de/bis/forever/preraid/druid-restoration/) und die [Phase-1-BiS-Liste](/de/bis/forever/p1/druid-restoration/) zeigen, auf welche Items du hinarbeitest.

**Götzen.** Mystic Mushroom, ein beim Aufheben gebundenes Enchanting-Rezept auf Fertigkeit 130, gibt 5 % Willenskraft, gut für Mana und Bloom. Idol of Synthesis von Pix Xizzix verkürzt die Abklingzeit von Swiftmend für jeden deiner HoTs auf dem Ziel, praktisch auf einem Tank, den du abdeckst. Sobald die Raids öffnen, nimmt Idol of Swiftness 3 Sekunden von der Abklingzeit von Swiftmend; dafür brauchst du Malleable Essence of Nature aus den Raids.

Der ganze Kampf mit 39 Spielern, aus der Sicht eines Heilers:

<figure class="wf-embed" data-wf-video="IZuGLEq_FNc">
  <button type="button" class="wf-embed__play">
    <span class="wf-embed__icon" aria-hidden="true"></span>
    <span class="wf-embed__text">
      <span class="wf-embed__title">Onyxia Pre-Nerf 39 Players: Resto Druid Healing (WoW Forever)</span>
      <span class="wf-embed__meta">Video abspielen. Nutri auf YouTube, 14 Minuten.</span>
    </span>
  </button>
</figure>

## Verzauberungen und Verbrauchsgüter

Die beste Verzauberung pro Platz. Verzaubere Ausrüstung, die du eine Weile behältst; beim Leveln reichen die günstigeren Versionen derselben Verzauberung.

| Platz | Beste Wahl |
|---|---|
| **Zweihandwaffe** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **Einhandwaffe** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **Schildhand** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219578"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Excellent Spirit</a> |
| **Kopf** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Hals** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1249058"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Necklace - Healing Power</a> |
| **Umhang** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20014"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Cloak - Greater Resistance</a> |
| **Brust** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20025"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Chest - Greater Stats</a> |
| **Handgelenke** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=23802"><img class="wf-wh__icon" src="/wh/inv_misc_note_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Healing Power</a> |
| **Hände** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1254770"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a> |
| **Beine** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Füße** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328948"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Boots - Speed</a> |

<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> ist die stärkste Verzauberung für Restoration. Der Effekt löst oft aus und gibt im Schnitt rund 20% mehr Spirit, was mehr heilt als sogar <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248636"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant 2H Weapon - Mighty Healing Power</a> auf einer Zweihandwaffe. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219579"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Wisdom</a> ist die günstigere Wahl für die Schildhand, und <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248498"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Lesser Healing Power</a> spart Gold an den Armschienen.

| Typ | Beste Wahl |
|---|---|
| **Fläschchen** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13511"><img class="wf-wh__icon" src="/wh/inv_potion_97.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Distilled Wisdom</a>, günstiger: <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274274"><img class="wf-wh__icon" src="/wh/inv_potionc_1.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Aggression</a> oder <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274276"><img class="wf-wh__icon" src="/wh/inv_potionc_4.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Swiftness</a> |
| **Trank** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13444"><img class="wf-wh__icon" src="/wh/inv_potion_76.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Mana Potion</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=20520"><img class="wf-wh__icon" src="/wh/spell_shadow_sealofkings.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dark Rune</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=12662"><img class="wf-wh__icon" src="/wh/inv_misc_rune_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Demonic Rune</a> oder, günstiger, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11952"><img class="wf-wh__icon" src="/wh/inv_misc_food_45.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Night Dragon's Breath</a> |
| **Elixier** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250341"><img class="wf-wh__icon" src="/wh/inv_potion_168.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Mageblood Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250333"><img class="wf-wh__icon" src="/wh/inv_potion_150.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Cleric's Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250348"><img class="wf-wh__icon" src="/wh/inv_potion_163.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Whale</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250338"><img class="wf-wh__icon" src="/wh/inv_potion_165.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Sages</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250329"><img class="wf-wh__icon" src="/wh/trade_alchemy_dpotion_a25.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Phalanx</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20004"><img class="wf-wh__icon" src="/wh/inv_potion_82.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Troll's Blood Elixir</a> |
| **Waffenbuff** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20747"><img class="wf-wh__icon" src="/wh/inv_potion_99.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Mana Oil</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20750"><img class="wf-wh__icon" src="/wh/inv_potion_104.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wizard Oil</a> |
| **Essen** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249870"><img class="wf-wh__icon" src="/wh/inv_drink_15.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sage's Tea</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249876"><img class="wf-wh__icon" src="/wh/inv_drink_15_color04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wicked Smoothie</a> |
| **Alkohol** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18284"><img class="wf-wh__icon" src="/wh/inv_drink_05.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Kreeg's Stout Beatdown</a>, oder <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21151"><img class="wf-wh__icon" src="/wh/inv_drink_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rumsey Rum Black Label</a>, wenn du Ausdauer brauchst (günstiger: <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18269"><img class="wf-wh__icon" src="/wh/inv_drink_03.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gordok Green Grog</a>) |
| **Blasted Lands** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8424"><img class="wf-wh__icon" src="/wh/inv_misc_food_30.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gizzard Gum</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8423"><img class="wf-wh__icon" src="/wh/inv_potion_32.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cerebral Cortex Compound</a> |

Die Verbrauchsgüter für einen Raid auf Level 60, das Wichtigste zuerst. Beim Leveln reichen die niedrigeren Ränge desselben Tranks und Öls. Ohne Priest im Raid gibt <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11563"><img class="wf-wh__icon" src="/wh/inv_misc_gem_crystal_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Crystal Force</a> zusätzliche Willenskraft. Während Winter Veil gibt <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21519"><img class="wf-wh__icon" src="/wh/inv_misc_herb_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mistletoe</a> 20 Willenskraft zusätzlich zu jedem anderen Willenskraft-Buff, du kannst es aber nur bei einem anderen Spieler einsetzen.

## Dual Specialization und andere Builds

Mit Dual Specialization und Wild Growth als starkem Abschlusstalent werden die alten Hybridbuilds für Restoration kaum noch gespielt werden. Eine Ausnahme ist wahrscheinlich: ein Build, der ein paar starke Punkte in Feral Combat aufgibt, um Insect Swarm in Balance zu erreichen, bei 16 Punkten. Insect Swarm dürfte ein starker Debuff auf Bossen bleiben.

Die Änderung an <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16880"><img class="wf-wh__icon" src="/wh/spell_nature_naturesblessing.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Grace</a> verändert den Wert dieses Talents stark, für Restoration wie für Balance. Die meisten Punkte in Restoration stehen fest: Wer sie weglässt, verliert mehr, als die Punkte anderswo bringen. Andere Builds können trotzdem in allen Inhalten funktionieren, und ein Build für einen bestimmten Zweck ist eine gültige Wahl.

## Makros

Manche Makrobedingungen funktionierten auf der Beta nicht wie erwartet. Der moderne Client kann auch viel ohne Makros oder Addons: Mouseover-Zauber, Klick-Zauber und das Verschieben von Interface-Elementen stehen in den Spieleinstellungen.

**Mouseover.** Wirkt den Zauber auf die verbündete, lebende Einheit unter der Maus, sonst auf das verbündete Ziel, sonst auf euch selbst. Entfernt `nodead`, wenn ihr es für <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20484"><img class="wf-wh__icon" src="/wh/spell_nature_reincarnation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rebirth</a> oder Revive nutzt.

```
#showtooltip
/use [@mouseover,help,nodead][@target,help,nodead][@player] SpellName
```

**Notheilung.** Bricht ab, was ihr gerade tut, und wirkt ein sofortiges Healing Touch mit <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17116"><img class="wf-wh__icon" src="/wh/spell_nature_ravenform.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Swiftness</a>. Wegen eines Bugs auf der Beta brauchte es manchmal mehr als einen Druck. Seit dem 10. November macht Nature's Swiftness auch Wild Growth sofort, [mehr in unserem Beitrag](/de/news/racial-vendor-mounts-become-bind-on-pickup/).

```
#showtooltip
/stopcasting
/stopattack
/cancelform [noform:0]
/use Nature's Swiftness
/use Healing Touch
```

**Ein Knopf für Utility.** Rebirth auf einen toten Verbündeten im Kampf, Revive auf einen toten Verbündeten außerhalb des Kampfes und <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=29166"><img class="wf-wh__icon" src="/wh/spell_nature_lightning.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Innervate</a> auf einen lebenden Verbündeten.

```
#showtooltip
/cancelform [noform:0]
/use [@mouseover,help,dead,combat][help,dead,combat] Rebirth; [@mouseover,help,dead][help,dead] Revive; [@mouseover,help][] Innervate
```

**Zauber auf den Boden.** <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16914"><img class="wf-wh__icon" src="/wh/spell_nature_cyclone.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hurricane</a> am Mauszeiger oder ein Gegenstand wie der Advanced Target Dummy zu euren Füßen.

```
#showtooltip
/use [@cursor] Hurricane
```

```
#showtooltip
/use [@player] Advanced Target Dummy
```

**Gestalten.** Ein Makro kann etwas nur in einer bestimmten Gestalt tun, mit `[form:N]`:

| Bedingung | Gestalt |
|---|---|
| **form:0** | Normale Gestalt |
| **form:1** | Bear Form |
| **form:2** | Aquatic Form |
| **form:3** | Cat Form |
| **form:4** | Travel Form |
| **form:5** | Moonkin Form |

## Unit Frames und der Cooldown Manager

Die Standard-Unit-Frames lassen sich weniger anpassen, als Spieler älterer Versionen des Spiels gewohnt sind. Manche Addons ergänzen Filter für Buffs und Debuffs, was einer Klasse, die mit HoTs heilt, sehr hilft. EllesmereUI ist das zugänglichste und anpassbarste Addon für Unit Frames. Für Gruppen- und Raidframes eignet sich Grid2: Zeig zuerst Leben, Reichweite und die Debuffs, die du entfernen kannst, dann deine eigenen HoTs.

Der eingebaute Cooldown Manager ersetzt eine zentrale Gruppe von WeakAuras, und Addons können sein Aussehen ändern. Auf der Beta wurde er schrittweise eingeführt. Mehr im [Beitrag über den Cooldown Manager](/de/news/cooldown-manager-arrives-in-forever-from-midnight/).
