---
title: "Restoration Druid: the healing guide for WoW Forever"
metaTitle: "Restoration Druid in WoW Forever: build, talents, macros and FAQ"
description: "The Restoration Druid in WoW Forever: what changes for the healer, strengths and weaknesses, the standard 13/0/38 build, Dual Specialization, useful macros, unit frames and the most asked questions."
short: "Restoration Druid"
updated: 2026-12-25
lang: en
faq:
  - q: "What is the best talent build for a Restoration Druid in WoW Forever?"
    a: "Most Restoration Druids run 13 points in Balance, 0 in Feral Combat and 38 in Restoration, with Improved Regrowth, Wild Growth and Starlight Wrath. The points in Balance mainly serve Nature's Splendor."
  - q: "Does Swiftmend still consume the HoT?"
    a: "No. In WoW Forever Swiftmend no longer consumes the Rejuvenation or Regrowth it uses. It does need a Rejuvenation or Regrowth on the target, and it must be your own HoT: one from another Druid does not count. Wild Growth does not count."
  - q: "Is Healing Touch still worth casting?"
    a: "Yes, but less than in Classic. Downranking penalties and a stronger Regrowth make it less central, and Tranquil Spirit is no longer a strong talent."
  - q: "Which race is best for a Restoration Druid?"
    a: "High Order Skyborne for the Alliance, for 2% haste and Read Leyline for mana, or Night Elf for Elune's Light before heavy damage. On the Horde side, Windshaper Skyborne for 2% haste and Skysight."
  - q: "Which professions suit a Restoration Druid?"
    a: "While levelling, Skinning with Leatherworking or two gathering professions. At level 60 Engineering looks strong for raid utility, and Enchanting has access to relics that bind on pickup."
  - q: "Can a Restoration Druid dispel Magic or Disease?"
    a: "No. The Druid has no Magic or Disease dispel, which is one of the weaknesses of the spec."
  - q: "What are the stat priority and the BiS list?"
    a: "Spirit first: every Rejuvenation or Regrowth that runs out heals for 100% of your Spirit through Bloom, and long raid fights drain your mana. Then healing power, critical strike chance and haste, and only then mana per 5 seconds, Intellect and Stamina. The BiS lists are on our BiS page."
  - q: "Does a Restoration Druid get a raid spot?"
    a: "Every raid wants healers, and the Restoration Druid has a strong and broad kit. The spec brings less to a raid than the other two Druid specs, but is a strong choice against many kinds of damage."
  - q: "Should a Restoration Druid deal damage?"
    a: "In quiet moments, yes. The stronger Wrath, the free Omen of Clarity and Judgement of Wisdom make cheap damage spells worth weaving in."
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
The Restoration Druid in WoW Forever is still a healer who works ahead of the damage, with HoTs on many players at once. New tools let the spec react as well: Wild Growth, a Swiftmend that keeps the HoT and a free Omen of Clarity. This guide covers the changes, the standard build, macros and the most asked questions.

| | |
|---|---|
| Role | Healer, strongest in raid healing |
| Standard build | 13 Balance, 0 Feral Combat, 38 Restoration |
| Key talents | Improved Regrowth, Wild Growth |
| Strength | Raid healing, mobility, utility |
| Weakness | No Magic or Disease dispel, no shields |
| Stats and BiS | [Pre-raid BiS list](/bis/forever/preraid/druid-restoration/) |

## What changes for the healer

- **Omen of Clarity is baseline** and can now proc on spell casts, about twice per minute. The proc makes the next spell free, so it pays off most on an expensive heal.
- **Wild Growth** is the new capstone of the tree: a strong area heal on the party of the target. Since 11 November you can no longer cast it while moving, but it gets twice as much from your spell power, [more in our post](/news/wild-growth-can-no-longer-be-cast-while-moving/).
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=18562"><img class="wf-wh__icon" src="/wh/inv_relics_idolofrejuvenation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swiftmend</a> no longer consumes** the HoT it uses. It needs a Rejuvenation or Regrowth on the target, and it must be your own HoT: one from another Druid does not count. Wild Growth does not count.
- **HoTs can crit.** The extra crit chance of Improved Regrowth probably also counts for the HoT part of <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=8936"><img class="wf-wh__icon" src="/wh/spell_nature_resistnature.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Regrowth</a>. That comes from the game data and could not be tested on the beta.
- **HoTs of several Druids stack** on one target. A bug still prevents that in some cases.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=770"><img class="wf-wh__icon" src="/wh/spell_nature_faeriefire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Faerie Fire</a>** no longer stacks its armor reduction with <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=704"><img class="wf-wh__icon" src="/wh/spell_shadow_unholystrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Curse of Recklessness</a> from Warlocks.
- **Mana costs** have changed, and Regrowth heals a lot more than before.
- **Feral Swiftness and <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=339"><img class="wf-wh__icon" src="/wh/spell_nature_stranglevines.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Entangling Roots</a>** now work indoors.
- **Shapeshifting** gets in the way less. Several items, abilities and actions now work in form, and many that used to fail in form now cancel it automatically.

## Strengths and weaknesses

| Strengths | Weaknesses |
|---|---|
| Very strong raid healing | Competes for raid spots with the other Druid specs |
| Strong burst healing on one target | No external damage reduction or shields |
| A wide range of utility | Mana needs active management |
| A lot of total healing | Raid healing takes time to ramp up |
| The best mobility of any healer | No Magic or Disease dispel |
| Raid debuffs | |

## Builds for level 60

Three builds, each with the 51 talent points of level 60: one for raids and dungeons, one for leveling and one for PvP. Every build opens in our talent calculator.

### Raid and dungeon build, 13/0/38

13 points in Balance and 38 in Restoration. Since Wild Growth gets twice as much from your spell power, this deep Restoration build is the best choice for raids. [Open the build in the talent calculator](/talents/druid/?t=55002001--5553005103113051).

| Talent | Points |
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

With 21 points in Balance for Starlight Wrath, Moonglow and Insect Swarm, this raid build lets you deal more damage in quiet moments (21/0/30). [Open it in the talent calculator](/talents/druid/?t=5530203110001--055300510311105).

For dungeons, a build with Feral Combat lets you switch to cat or bear when the healing is calm, or when the tank goes down (0/32/19). [Open it in the talent calculator](/talents/druid/?t=-55000032023012125001-05530011031).

The 13 points in Balance reach Nature's Splendor, with Starlight Wrath for a cheap filler, Genesis for your HoTs and Nature's Majesty for critical strike chance. Wrath then costs little and can trigger Omen of Clarity or Judgement of Wisdom between heals. In Restoration the points go to healing and mana instead of Cat Form. Don't need the filler? Put the 5 points of Starlight Wrath into Moonglow 3/3 and Tranquil Spirit 2/5 instead (11/0/40, [in the talent calculator](/talents/druid/?t=05302001--5553005123113051)). In raids, skip Tranquility for now: it only heals your party, needs eight seconds of channeling and heals less than your other spells. Move points around instead of adding them, and keep Wild Growth and Living Spirit, the talent before it.

### Leveling build, 9/32/10

The leveling build takes the talents that help you kill alone first. [Open it in the talent calculator](/talents/druid/?t=050022-55200002123012125001-055). The [Druid level build](/leveling/druid/) gives the talent for every level. Do you mostly heal dungeons while you level? Then a healer route works: 0/0/21 at level 30, with Heart of the Wild, Naturalist, Bloom at 20, Gift of Nature, Swiftmend at 25, Reflection and Nature's Swiftness at 30. Questing alone goes faster as Feral.

### PvP build, 16/11/24

The PvP build trades damage for control and survival. [Open the PvP build in the talent calculator](/talents/druid/?t=500222311-052021001-555330010011).

## Healing at level 60

**Spell ranks.** Forever has a downranking penalty: a rank that is too low loses part of your healing power, so the lowest ranks are not cheaper per point healed. The sweet spot sits just before that penalty starts. Rejuvenation rank 7 heals the most per mana; rank 1 is fine in quiet moments for cheap Bloom and Omen of Clarity procs. Regrowth rank 6 is the most efficient, though some druids prefer rank 7 in fights where mana is tight. Wild Growth rank 1 heals the most per mana, but cast the highest rank on an Omen of Clarity proc. Avoid hard-casting Healing Touch: only when Regrowth is already on the target and Swiftmend is on cooldown, and then rank 8. Rank 1 <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=5176"><img class="wf-wh__icon" src="/wh/spell_nature_abolishmagic.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wrath</a> in quiet moments costs little and can proc Omen of Clarity. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9863"><img class="wf-wh__icon" src="/wh/spell_nature_tranquility.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Tranquility</a> is weak and clumsy in Forever: skip it until it gets a buff.

**Wild Growth** takes 3 seconds to cast, 2.5 seconds with Naturalist 5/5, and heals the party of your target over 7 seconds, with the strongest ticks at the start. Start the cast so it lands as the damage comes in, and pick the party that needs it: it does not look for the most injured players in the raid. With Nature's Swiftness it is instant.

**Stats.** Spirit comes first. Raid fights are long, Reflection keeps half of your mana regeneration going while you cast, and Bloom heals for 100% of your Spirit each time your Rejuvenation or Regrowth runs out (50% when it is dispelled). Living Spirit, Blessing of Kings and <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> make every point worth even more. Then healing power, critical strike chance (HoTs can crit in Forever) and haste, and only after that mana per 5 seconds, Intellect and Stamina. The [pre-raid BiS list](/bis/forever/preraid/druid-restoration/) and the [Phase 1 BiS list](/bis/forever/p1/druid-restoration/) show which items to aim for.

**Idols.** Mystic Mushroom, a bind on pickup Enchanting craft at skill 130, gives 5% Spirit, good for mana and Bloom. Idol of Synthesis from Pix Xizzix shortens the cooldown of Swiftmend for each of your HoTs on the target, handy on a tank you keep covered. Once the raids open, Idol of Swiftness takes 3 seconds off the cooldown of Swiftmend; it needs Malleable Essence of Nature from the raids.

The whole fight with 39 players, seen from a healer:

<figure class="wf-embed" data-wf-video="IZuGLEq_FNc">
  <button type="button" class="wf-embed__play">
    <span class="wf-embed__icon" aria-hidden="true"></span>
    <span class="wf-embed__text">
      <span class="wf-embed__title">Onyxia Pre-Nerf 39 Players: Resto Druid Healing (WoW Forever)</span>
      <span class="wf-embed__meta">Play the video. Nutri on YouTube, 14 minutes.</span>
    </span>
  </button>
</figure>

## Enchants and consumables

The best enchant per slot. Put them on gear you will keep for a while; while you level, the cheaper versions of the same enchant do fine.

| Slot | Best |
|---|---|
| **2H Weapon** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **1H Weapon** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **Off-Hand** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219578"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Excellent Spirit</a> |
| **Head** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Neck** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1249058"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Necklace - Healing Power</a> |
| **Cloak** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20014"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Cloak - Greater Resistance</a> |
| **Chest** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20025"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Chest - Greater Stats</a> |
| **Bracers** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=23802"><img class="wf-wh__icon" src="/wh/inv_misc_note_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Healing Power</a> |
| **Hands** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1254770"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a> |
| **Legs** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Boots** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328948"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Boots - Speed</a> |

<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> is the strongest enchant for Restoration. Its proc comes often and adds about 20% to your Spirit on average, which heals more than even <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248636"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant 2H Weapon - Mighty Healing Power</a> on a two-handed weapon. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219579"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Wisdom</a> is the cheaper choice for the off-hand, and <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248498"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Lesser Healing Power</a> saves gold on the bracers.

| Type | Best |
|---|---|
| **Flask** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13511"><img class="wf-wh__icon" src="/wh/inv_potion_97.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Distilled Wisdom</a>, cheaper: <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274274"><img class="wf-wh__icon" src="/wh/inv_potionc_1.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Aggression</a> or <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274276"><img class="wf-wh__icon" src="/wh/inv_potionc_4.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Swiftness</a> |
| **Potion** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13444"><img class="wf-wh__icon" src="/wh/inv_potion_76.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Mana Potion</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=20520"><img class="wf-wh__icon" src="/wh/spell_shadow_sealofkings.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dark Rune</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=12662"><img class="wf-wh__icon" src="/wh/inv_misc_rune_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Demonic Rune</a> or the cheaper <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11952"><img class="wf-wh__icon" src="/wh/inv_misc_food_45.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Night Dragon's Breath</a> |
| **Elixir** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250341"><img class="wf-wh__icon" src="/wh/inv_potion_168.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Mageblood Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250333"><img class="wf-wh__icon" src="/wh/inv_potion_150.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Cleric's Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250348"><img class="wf-wh__icon" src="/wh/inv_potion_163.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Whale</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250338"><img class="wf-wh__icon" src="/wh/inv_potion_165.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Sages</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250329"><img class="wf-wh__icon" src="/wh/trade_alchemy_dpotion_a25.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Phalanx</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20004"><img class="wf-wh__icon" src="/wh/inv_potion_82.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Troll's Blood Elixir</a> |
| **Weapon buff** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20747"><img class="wf-wh__icon" src="/wh/inv_potion_99.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Mana Oil</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20750"><img class="wf-wh__icon" src="/wh/inv_potion_104.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wizard Oil</a> |
| **Food** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249870"><img class="wf-wh__icon" src="/wh/inv_drink_15.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sage's Tea</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249876"><img class="wf-wh__icon" src="/wh/inv_drink_15_color04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wicked Smoothie</a> |
| **Alcohol** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18284"><img class="wf-wh__icon" src="/wh/inv_drink_05.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Kreeg's Stout Beatdown</a>, or <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21151"><img class="wf-wh__icon" src="/wh/inv_drink_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rumsey Rum Black Label</a> if you need Stamina (cheaper: <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18269"><img class="wf-wh__icon" src="/wh/inv_drink_03.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gordok Green Grog</a>) |
| **Blasted Lands** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8424"><img class="wf-wh__icon" src="/wh/inv_misc_food_30.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gizzard Gum</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8423"><img class="wf-wh__icon" src="/wh/inv_potion_32.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cerebral Cortex Compound</a> |

The consumables for a raid at level 60, the most important first. While you level, the lower ranks of the same potion and oil do fine. Without a Priest in the raid, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11563"><img class="wf-wh__icon" src="/wh/inv_misc_gem_crystal_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Crystal Force</a> adds Spirit. During Winter Veil, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21519"><img class="wf-wh__icon" src="/wh/inv_misc_herb_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mistletoe</a> gives 20 Spirit on top of every other Spirit buff, but you can only use it on another player.

## Dual Specialization and other builds

With Dual Specialization and Wild Growth as a strong capstone, the old hybrid builds for Restoration will hardly be played. One exception is likely: a build that drops a few strong points in Feral Combat to reach Insect Swarm in Balance, at 16 points. Insect Swarm is expected to stay a strong debuff on bosses.

The change to <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16880"><img class="wf-wh__icon" src="/wh/spell_nature_naturesblessing.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Grace</a> makes a big difference to the value of that talent, for Restoration and for Balance alike. Most of the points in Restoration are fixed: leaving them out costs more than the points gain elsewhere. Other builds can still work in all content, so a build that suits a specific need is a valid choice.

## Macros

Some macro conditions did not work as expected on the beta. The modern client also does a lot without macros or addons: mouseover casting, click casting and moving interface elements are in the game settings.

**Mouseover.** Casts the spell on the friendly, living unit under the mouse, otherwise on the friendly target, otherwise on yourself. Remove `nodead` when you use it for <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20484"><img class="wf-wh__icon" src="/wh/spell_nature_reincarnation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rebirth</a> or Revive.

```
#showtooltip
/use [@mouseover,help,nodead][@target,help,nodead][@player] SpellName
```

**Emergency heal.** Stops what you are doing and casts an instant Healing Touch with <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17116"><img class="wf-wh__icon" src="/wh/spell_nature_ravenform.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Swiftness</a>. Because of a bug on the beta, it could need more than one press. Since 10 November, Nature's Swiftness also makes Wild Growth instant, [more in our post](/news/racial-vendor-mounts-become-bind-on-pickup/).

```
#showtooltip
/stopcasting
/stopattack
/cancelform [noform:0]
/use Nature's Swiftness
/use Healing Touch
```

**One button for utility.** Rebirth on a dead ally in combat, Revive on a dead ally out of combat, and <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=29166"><img class="wf-wh__icon" src="/wh/spell_nature_lightning.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Innervate</a> on a living ally.

```
#showtooltip
/cancelform [noform:0]
/use [@mouseover,help,dead,combat][help,dead,combat] Rebirth; [@mouseover,help,dead][help,dead] Revive; [@mouseover,help][] Innervate
```

**Spells on the ground.** <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16914"><img class="wf-wh__icon" src="/wh/spell_nature_cyclone.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hurricane</a> at the cursor, or an item such as the Advanced Target Dummy at your own feet.

```
#showtooltip
/use [@cursor] Hurricane
```

```
#showtooltip
/use [@player] Advanced Target Dummy
```

**Forms.** A macro can do something only in a certain form, with `[form:N]`:

| Condition | Form |
|---|---|
| **form:0** | Caster form |
| **form:1** | Bear Form |
| **form:2** | Aquatic Form |
| **form:3** | Cat Form |
| **form:4** | Travel Form |
| **form:5** | Moonkin Form |

## Unit frames and the Cooldown Manager

The default unit frames can be adjusted less than players of older versions of the game are used to. Some addons add filters for buffs and debuffs, which helps a lot for a class that heals with HoTs. EllesmereUI is the most approachable and flexible addon for unit frames. For party and raid frames, Grid2 works well: show health, range and the debuffs you can remove first, then your own HoTs.

The built-in Cooldown Manager replaces a central group of WeakAuras, and addons can restyle it. On the beta it was rolled out step by step. More in the [post about the Cooldown Manager](/news/cooldown-manager-arrives-in-forever-from-midnight/).
