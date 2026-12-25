---
title: "Restoration Druid : le guide de soin pour WoW Forever"
metaTitle: "Restoration Druid dans WoW Forever : build, talents, macros et FAQ"
description: "Le Restoration Druid dans WoW Forever : ce qui change pour le soigneur, forces et faiblesses, le build standard 13/0/38, la Dual Specialization, des macros utiles, les cadres d'unité et les questions les plus fréquentes."
short: "Restoration Druid"
updated: 2026-12-25
lang: fr
manual: true
faq:
  - q: "Quel est le meilleur build de talents pour un Restoration Druid dans WoW Forever ?"
    a: "La plupart des Restoration Druids jouent 13 points en Balance, 0 en Feral Combat et 38 en Restoration, avec Improved Regrowth, Wild Growth et Starlight Wrath. Les points en Balance servent surtout à Nature's Splendor."
  - q: "Swiftmend consomme-t-il encore le HoT ?"
    a: "Non. Dans WoW Forever, Swiftmend ne consomme plus le Rejuvenation ou le Regrowth qu'il utilise. Il lui faut par contre un Rejuvenation ou un Regrowth sur la cible, et ce doit être votre propre HoT : celui d'un autre Druid ne compte pas. Wild Growth ne compte pas."
  - q: "Healing Touch vaut-il encore la peine ?"
    a: "Oui, mais moins que dans Classic. La pénalité sur les rangs inférieurs et un Regrowth plus fort le rendent moins central, et Tranquil Spirit n'est plus un talent fort."
  - q: "Quelle race est la meilleure pour un Restoration Druid ?"
    a: "High Order Skyborne côté Alliance, pour 2 % de hâte et Read Leyline pour le mana, ou Night Elf pour Elune's Light avant les gros dégâts. Côté Horde, Windshaper Skyborne, pour 2 % de hâte et Skysight."
  - q: "Quels métiers conviennent à un Restoration Druid ?"
    a: "Pendant la montée en niveau, Skinning avec Leatherworking, ou deux métiers de récolte. Au niveau 60, Engineering semble fort pour le raid, et Enchanting donne accès à des reliques liées quand ramassées."
  - q: "Un Restoration Druid peut-il dissiper la Magie ou les Maladies ?"
    a: "Non. Le Druid n'a pas de dissipation de Magie ni de Maladie, une des faiblesses de la spécialisation."
  - q: "Quelle priorité de stats et quelle liste BiS ?"
    a: "L'Esprit d'abord : chaque Rejuvenation ou Regrowth qui expire soigne via Bloom pour 100 % de votre Esprit, et les longs combats de raid vident votre mana. Puis la puissance des soins, le score de critique et la hâte, et seulement ensuite le mana toutes les 5 secondes, l'Intelligence et l'Endurance. Les listes BiS sont sur notre page BiS."
  - q: "Un Restoration Druid a-t-il sa place en raid ?"
    a: "Tous les raids veulent des soigneurs, et le Restoration Druid a un kit fort et varié. La spécialisation apporte moins à un raid que les deux autres spécialisations de Druid, mais reste un choix fort contre de nombreux types de dégâts."
  - q: "Un Restoration Druid doit-il faire des dégâts ?"
    a: "Dans les moments calmes, oui. Le Wrath plus fort, l'Omen of Clarity gratuit et Judgement of Wisdom rendent les sorts de dégâts bon marché intéressants à glisser entre les soins."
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
Le Restoration Druid de WoW Forever reste un soigneur qui anticipe les dégâts, avec des HoTs sur de nombreux joueurs à la fois. De nouveaux outils lui permettent aussi de réagir : Wild Growth, un Swiftmend qui laisse le HoT en place et un Omen of Clarity gratuit. Ce guide couvre les changements, le build standard, les macros et les questions les plus fréquentes.

| | |
|---|---|
| Rôle | Soigneur, surtout fort en soin de raid |
| Build standard | 13 Balance, 0 Feral Combat, 38 Restoration |
| Talents clés | Improved Regrowth, Wild Growth |
| Points forts | Soin de raid, mobilité, utilitaires |
| Points faibles | Pas de dissipation de Magie ni de Maladie, pas de boucliers |
| Stats et BiS | [Liste BiS pré-raid](/fr/bis/forever/preraid/druid-restoration/) |

## Ce qui change pour le soigneur

- **Omen of Clarity est de base** et peut désormais se déclencher sur les sorts, environ deux fois par minute. Le proc rend le sort suivant gratuit : il rapporte le plus sur un soin coûteux.
- **Wild Growth** est le nouveau talent final de l'arbre : un soin puissant sur tout le groupe de la cible. Depuis le 11 novembre, il ne se lance plus en mouvement, mais il profite deux fois plus de votre puissance des sorts, [plus dans notre article](/fr/news/wild-growth-can-no-longer-be-cast-while-moving/).
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=18562"><img class="wf-wh__icon" src="/wh/inv_relics_idolofrejuvenation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swiftmend</a> ne consomme plus** le HoT qu'il utilise. Il lui faut un Rejuvenation ou un Regrowth sur la cible, et ce doit être votre propre HoT : celui d'un autre Druid ne compte pas. Wild Growth ne compte pas.
- **Les HoTs peuvent faire des critiques.** Le bonus de critique d'Improved Regrowth s'applique probablement aussi à la partie HoT de <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=8936"><img class="wf-wh__icon" src="/wh/spell_nature_resistnature.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Regrowth</a>. Cela vient des données du jeu et ne pouvait pas être testé sur la bêta.
- **Les HoTs de plusieurs Druids se cumulent** sur une même cible. Un bug l'empêche encore dans certains cas.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=770"><img class="wf-wh__icon" src="/wh/spell_nature_faeriefire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Faerie Fire</a>** ne cumule plus sa réduction d'armure avec <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=704"><img class="wf-wh__icon" src="/wh/spell_shadow_unholystrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Curse of Recklessness</a> des Warlocks.
- **Les coûts en mana** ont changé, et Regrowth soigne bien plus qu'avant.
- **Feral Swiftness et <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=339"><img class="wf-wh__icon" src="/wh/spell_nature_stranglevines.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Entangling Roots</a>** fonctionnent désormais en intérieur.
- **Les changements de forme** gênent moins. Plusieurs objets, techniques et actions fonctionnent maintenant en forme, et beaucoup d'actions qui échouaient en forme vous en font sortir automatiquement.

## Forces et faiblesses

| Forces | Faiblesses |
|---|---|
| Soin de raid très fort | En concurrence avec les autres spécialisations de Druid pour une place en raid |
| Soin explosif fort sur une cible | Pas de réduction de dégâts externe ni de boucliers |
| Un large éventail d'utilitaires | Le mana demande une gestion active |
| Beaucoup de soin total | Le soin de raid met du temps à monter en puissance |
| La meilleure mobilité de tous les soigneurs | Pas de dissipation de Magie ni de Maladie |
| Des affaiblissements de raid | |

## Les builds pour le niveau 60

Trois builds, chacun avec les 51 points de talent du niveau 60 : un pour les raids et les donjons, un pour monter de niveau et un pour le PvP. Chaque build s’ouvre dans notre calculateur de talents.

### Build de raid et de donjon, 13/0/38

13 points en Balance et 38 en Restoration. Comme Wild Growth tire deux fois plus de votre spell power, ce build Restoration profond est le meilleur choix en raid. [Ouvrir le build dans le calculateur de talents](/fr/talents/druid/?t=55002001--5553005103113051).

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

Avec 21 points en Balance pour Starlight Wrath, Moonglow et Insect Swarm, ce build de raid fait plus de dégâts dans les moments calmes (21/0/30). [L’ouvrir dans le calculateur de talents](/fr/talents/druid/?t=5530203110001--055300510311105).

En donjon, un build avec Feral Combat vous permet de passer en félin ou en ours quand les soins sont calmes, ou si le tank tombe (0/32/19). [L’ouvrir dans le calculateur de talents](/fr/talents/druid/?t=-55000032023012125001-05530011031).

Les 13 points en Balance atteignent Nature's Splendor, avec Starlight Wrath pour un sort de remplissage bon marché, Genesis pour vos HoTs et Nature's Majesty pour les chances de coup critique. Wrath coûte alors peu et peut déclencher Omen of Clarity ou Judgement of Wisdom entre vos soins. En Restoration, les points vont aux soins et au mana plutôt qu'à Cat Form. Pas besoin de ce remplissage ? Mettez alors les 5 points d'Starlight Wrath dans Moonglow 3/3 et Tranquil Spirit 2/5 (11/0/40, [dans le calculateur de talents](/fr/talents/druid/?t=05302001--5553005123113051)). En raid, laissez Tranquility de côté pour l'instant : il ne soigne que votre groupe, demande huit secondes de canalisation et soigne moins que vos autres sorts. Déplacez des points au lieu d'en ajouter, et gardez Wild Growth et Living Spirit, le talent qui le précède.

### Build de leveling, 9/32/10

Le build de leveling prend d’abord les talents qui aident à tuer seul. [L’ouvrir dans le calculateur de talents](/fr/talents/druid/?t=050022-55200002123012125001-055). Le [build de leveling du Druid](/fr/leveling/druid/) donne le talent de chaque niveau. Vous soignez surtout des donjons en montant de niveau ? Une route de soigneur marche alors : 0/0/21 au niveau 30, avec Heart of the Wild, Naturalist, Bloom au 20, Gift of Nature, Swiftmend au 25, Reflection et Nature's Swiftness au 30. Les quêtes en solo vont plus vite en Feral.

### Build PvP, 16/11/24

Le build PvP échange des dégâts contre du contrôle et de la survie. [Ouvrir le build PvP dans le calculateur de talents](/fr/talents/druid/?t=500222311-052021001-555330010011).

## Soigner au niveau 60

**Rangs des sorts.** Forever pénalise les rangs trop bas : un rang trop bas perd une partie de votre puissance des soins, donc les rangs les plus bas ne coûtent pas moins par point soigné. Le meilleur choix se situe juste avant le début de cette pénalité. Rejuvenation rang 7 soigne le plus par mana ; le rang 1 convient dans les moments calmes pour des procs de Bloom et d'Omen of Clarity bon marché. Regrowth rang 6 est le plus efficace, même si certains druides préfèrent le rang 7 dans les combats où le mana est serré. Wild Growth rang 1 soigne le plus par mana, mais lancez le rang le plus haut sur un proc d'Omen of Clarity. Évitez de lancer Healing Touch : seulement quand Regrowth est déjà sur la cible et que Swiftmend est en recharge, et alors au rang 8. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=5176"><img class="wf-wh__icon" src="/wh/spell_nature_abolishmagic.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wrath</a> rang 1 coûte peu dans les moments calmes et peut déclencher Omen of Clarity. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9863"><img class="wf-wh__icon" src="/wh/spell_nature_tranquility.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Tranquility</a> est faible et peu pratique dans Forever : ignorez-le jusqu'à ce qu'il soit renforcé.

**Wild Growth** se lance en 3 secondes, 2,5 secondes avec Naturalist 5/5, et soigne le groupe de votre cible pendant 7 secondes, avec les tics les plus forts au début. Commencez le sort pour qu'il arrive avec les dégâts, et choisissez le groupe qui en a besoin : il ne cherche pas tout seul les joueurs les plus blessés du raid. Avec Nature's Swiftness, il est instantané.

**Stats.** L'Esprit passe en premier. Les combats de raid sont longs, Reflection garde la moitié de votre régénération de mana pendant que vous lancez des sorts, et Bloom soigne pour 100 % de votre Esprit chaque fois que votre Rejuvenation ou Regrowth expire (50 % s'il est dissipé). Living Spirit, Blessing of Kings et <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> donnent encore plus de valeur à chaque point. Ensuite la puissance des soins, le critique (les HoTs peuvent faire des critiques dans Forever) et la hâte, et seulement après le mana toutes les 5 secondes, l'Intelligence et l'Endurance. La [liste BiS pré-raid](/fr/bis/forever/preraid/druid-restoration/) et la [liste BiS Phase 1](/fr/bis/forever/p1/druid-restoration/) montrent les objets à viser.

**Idoles.** Mystic Mushroom, une création d'Enchanting liée quand ramassée à la compétence 130, donne 5 % d'Esprit, bien pour le mana et Bloom. Idol of Synthesis de Pix Xizzix réduit le temps de recharge de Swiftmend pour chacun de vos HoTs sur la cible, pratique sur un tank que vous couvrez. Quand les raids ouvriront, Idol of Swiftness retirera 3 secondes au temps de recharge de Swiftmend ; il faut pour cela de la Malleable Essence of Nature des raids.

Tout le combat à 39 joueurs, vu par un soigneur :

<figure class="wf-embed" data-wf-video="IZuGLEq_FNc">
  <button type="button" class="wf-embed__play">
    <span class="wf-embed__icon" aria-hidden="true"></span>
    <span class="wf-embed__text">
      <span class="wf-embed__title">Onyxia Pre-Nerf 39 Players: Resto Druid Healing (WoW Forever)</span>
      <span class="wf-embed__meta">Lancer la vidéo. Nutri sur YouTube, 14 minutes.</span>
    </span>
  </button>
</figure>

## Enchantements et consommables

Le meilleur enchantement par emplacement. Mettez-les sur l’équipement que vous gardez un moment ; pendant le leveling, les versions moins chères du même enchantement suffisent.

| Emplacement | Meilleur choix |
|---|---|
| **Arme à deux mains** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **Arme à une main** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> |
| **Main gauche** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219578"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Excellent Spirit</a> |
| **Tête** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Cou** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1249058"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Necklace - Healing Power</a> |
| **Cape** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20014"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Cloak - Greater Resistance</a> |
| **Torse** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20025"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Chest - Greater Stats</a> |
| **Poignets** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=23802"><img class="wf-wh__icon" src="/wh/inv_misc_note_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Healing Power</a> |
| **Mains** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1254770"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mystic Rugged Armor Kit</a> |
| **Jambes** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=15406"><img class="wf-wh__icon" src="/wh/temp.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Arcane Amalgamation</a> |
| **Pieds** | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328948"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Boots - Speed</a> |

<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248757"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Weapon - Insight</a> est l'enchantement le plus fort pour Restoration. Son effet se déclenche souvent et ajoute en moyenne environ 20 % à votre Spirit, ce qui soigne plus que même <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248636"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant 2H Weapon - Mighty Healing Power</a> sur une arme à deux mains. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1219579"><img class="wf-wh__icon" src="/wh/inv_enchant_formulasuperior_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Off-Hand - Wisdom</a> est le choix moins cher pour la main gauche, et <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1248498"><img class="wf-wh__icon" src="/wh/inv_enchant_formulagood_01.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Enchant Bracer - Lesser Healing Power</a> économise de l'or sur les brassards.

| Type | Meilleur choix |
|---|---|
| **Flacon** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13511"><img class="wf-wh__icon" src="/wh/inv_potion_97.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Distilled Wisdom</a>, moins cher : <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274274"><img class="wf-wh__icon" src="/wh/inv_potionc_1.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Aggression</a> ou <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=274276"><img class="wf-wh__icon" src="/wh/inv_potionc_4.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Flask of Natural Swiftness</a> |
| **Potion** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=13444"><img class="wf-wh__icon" src="/wh/inv_potion_76.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Mana Potion</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=20520"><img class="wf-wh__icon" src="/wh/spell_shadow_sealofkings.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Dark Rune</a>, <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=12662"><img class="wf-wh__icon" src="/wh/inv_misc_rune_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Demonic Rune</a> ou, moins cher, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11952"><img class="wf-wh__icon" src="/wh/inv_misc_food_45.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Night Dragon's Breath</a> |
| **Élixir** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250341"><img class="wf-wh__icon" src="/wh/inv_potion_168.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Mageblood Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250333"><img class="wf-wh__icon" src="/wh/inv_potion_150.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Greater Cleric's Elixir</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250348"><img class="wf-wh__icon" src="/wh/inv_potion_163.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Whale</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250338"><img class="wf-wh__icon" src="/wh/inv_potion_165.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of Sages</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=250329"><img class="wf-wh__icon" src="/wh/trade_alchemy_dpotion_a25.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Elixir of the Phalanx</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20004"><img class="wf-wh__icon" src="/wh/inv_potion_82.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Major Troll's Blood Elixir</a> |
| **Buff d’arme** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20747"><img class="wf-wh__icon" src="/wh/inv_potion_99.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lesser Mana Oil</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=20750"><img class="wf-wh__icon" src="/wh/inv_potion_104.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wizard Oil</a> |
| **Nourriture** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249870"><img class="wf-wh__icon" src="/wh/inv_drink_15.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sage's Tea</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=249876"><img class="wf-wh__icon" src="/wh/inv_drink_15_color04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Wicked Smoothie</a> |
| **Alcool** | <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18284"><img class="wf-wh__icon" src="/wh/inv_drink_05.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Kreeg's Stout Beatdown</a>, ou <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21151"><img class="wf-wh__icon" src="/wh/inv_drink_04.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rumsey Rum Black Label</a> s'il vous faut de l'Endurance (moins cher : <a class="wf-wh wf-q2" href="https://www.wowhead.com/forever/item=18269"><img class="wf-wh__icon" src="/wh/inv_drink_03.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gordok Green Grog</a>) |
| **Blasted Lands** | <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8424"><img class="wf-wh__icon" src="/wh/inv_misc_food_30.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Gizzard Gum</a>, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=8423"><img class="wf-wh__icon" src="/wh/inv_potion_32.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cerebral Cortex Compound</a> |

Les consommables pour un raid au niveau 60, les plus importants d’abord. En montant de niveau, les rangs inférieurs de la même potion et de la même huile suffisent. Sans Priest dans le raid, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=11563"><img class="wf-wh__icon" src="/wh/inv_misc_gem_crystal_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Crystal Force</a> ajoute de l'Esprit. Pendant Winter Veil, <a class="wf-wh wf-q1" href="https://www.wowhead.com/forever/item=21519"><img class="wf-wh__icon" src="/wh/inv_misc_herb_09.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Mistletoe</a> donne 20 d'Esprit en plus de tous les autres buffs d'Esprit, mais il ne s'utilise que sur un autre joueur.

## Dual Specialization et autres builds

Avec la Dual Specialization et Wild Growth comme talent final puissant, les anciens builds hybrides de Restoration seront peu joués. Une exception est probable : un build qui sacrifie quelques bons points en Feral Combat pour atteindre Insect Swarm en Balance, à 16 points. Insect Swarm devrait rester un affaiblissement fort sur les boss.

Le changement de <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16880"><img class="wf-wh__icon" src="/wh/spell_nature_naturesblessing.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Grace</a> modifie fortement la valeur de ce talent, pour Restoration comme pour Balance. La plupart des points en Restoration sont incontournables : les retirer coûte plus que ce que ces points rapportent ailleurs. D'autres builds peuvent tout de même fonctionner dans tout le contenu, et un build adapté à un besoin précis reste un choix valable.

## Macros

Certaines conditions de macro ne fonctionnaient pas comme prévu sur la bêta. Le client moderne fait aussi beaucoup sans macros ni addons : le lancement au survol, le lancement au clic et le déplacement des éléments d'interface se trouvent dans les options du jeu.

**Survol.** Lance le sort sur l'unité alliée vivante sous la souris, sinon sur la cible alliée, sinon sur vous. Retirez `nodead` pour l'utiliser avec <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20484"><img class="wf-wh__icon" src="/wh/spell_nature_reincarnation.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Rebirth</a> ou Revive.

```
#showtooltip
/use [@mouseover,help,nodead][@target,help,nodead][@player] SpellName
```

**Soin d'urgence.** Interrompt ce que vous faites et lance un Healing Touch instantané avec <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17116"><img class="wf-wh__icon" src="/wh/spell_nature_ravenform.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Nature's Swiftness</a>. À cause d'un bug sur la bêta, il fallait parfois appuyer plusieurs fois. Depuis le 10 novembre, Nature's Swiftness rend aussi Wild Growth instantané, [plus de détails dans notre article](/fr/news/racial-vendor-mounts-become-bind-on-pickup/).

```
#showtooltip
/stopcasting
/stopattack
/cancelform [noform:0]
/use Nature's Swiftness
/use Healing Touch
```

**Un bouton pour les utilitaires.** Rebirth sur un allié mort en combat, Revive sur un allié mort hors combat, et <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=29166"><img class="wf-wh__icon" src="/wh/spell_nature_lightning.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Innervate</a> sur un allié vivant.

```
#showtooltip
/cancelform [noform:0]
/use [@mouseover,help,dead,combat][help,dead,combat] Rebirth; [@mouseover,help,dead][help,dead] Revive; [@mouseover,help][] Innervate
```

**Sorts au sol.** <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=16914"><img class="wf-wh__icon" src="/wh/spell_nature_cyclone.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hurricane</a> sur le curseur, ou un objet comme l'Advanced Target Dummy à vos pieds.

```
#showtooltip
/use [@cursor] Hurricane
```

```
#showtooltip
/use [@player] Advanced Target Dummy
```

**Formes.** Une macro peut n'agir que dans une forme donnée, avec `[form:N]` :

| Condition | Forme |
|---|---|
| **form:0** | Forme humanoïde |
| **form:1** | Bear Form |
| **form:2** | Aquatic Form |
| **form:3** | Cat Form |
| **form:4** | Travel Form |
| **form:5** | Moonkin Form |

## Cadres d'unité et Cooldown Manager

Les cadres d'unité de base se personnalisent moins que ce dont les joueurs des anciennes versions du jeu ont l'habitude. Certains addons ajoutent des filtres pour les buffs et débuffs, très utiles pour une classe qui soigne avec des HoTs. EllesmereUI est l'addon de cadres d'unité le plus accessible et le plus personnalisable. Pour les cadres de groupe et de raid, Grid2 marche bien : affichez d'abord la vie, la portée et les affaiblissements que vous pouvez retirer, puis vos propres HoTs.

Le Cooldown Manager intégré remplace un groupe central de WeakAuras, et des addons peuvent en changer l'apparence. Sur la bêta, il a été déployé petit à petit. Plus de détails dans l'[article sur le Cooldown Manager](/fr/news/cooldown-manager-arrives-in-forever-from-midnight/).
