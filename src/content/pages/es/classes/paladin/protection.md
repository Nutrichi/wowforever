---
title: "Guía del Protection Paladin para WoW Forever"
metaTitle: "WoW Forever Protection Paladin: builds, rotación y stats"
description: "El Protection Paladin en WoW Forever: el nuevo Seal of Fury y Templar's Bulwark, seis builds para nivel 60, la rotación, los cooldowns, los sellos, los stats y las razas."
short: "Protection Paladin"
updated: 2026-12-06
lang: es
manual: true
faq:
  - q: "¿Es bueno el Protection Paladin en WoW Forever?"
    a: "Sí. Seal of Fury por fin le da al Paladin una provocación, Shieldsworn e Iron Creed reducen el daño, y ningún tanque aguanta mejor el daño mágico. Sus puntos débiles son la amenaza al inicio de un pull y el maná en combates largos."
  - q: "¿Cuál es la mejor build de talentos para un Protection Paladin?"
    a: "La build estándar, 0/35/16: a fondo en Protection por Holy Shield, Reckoning, Iron Creed y Shieldsworn, y Retribution por Pursuit of Justice. Para mazmorras, 0/32/19 cambia Anticipation por Guardian's Favor y Vindication."
  - q: "¿Tiene ahora el Protection Paladin una provocación?"
    a: "Sí. Judgement con Seal of Fury activo hace daño Sagrado y provoca al objetivo durante 4 segundos. Swift Judgement te da un segundo Judgement que no comparte su tiempo de reutilización."
  - q: "¿Qué stats necesita un Protection Paladin?"
    a: "Primero Aguante, luego poder con hechizos para la amenaza, golpe cuerpo a cuerpo hasta el 8 %, Defensa hasta 440 y Armadura. El poder con hechizos es tu principal stat de amenaza, porque Righteous Fury solo refuerza el daño Sagrado."
  - q: "¿Qué raza es la mejor para un Protection Paladin?"
    a: "Dwarf en la Alianza, por el 1 % de golpe y Stoneform; Human es casi igual de bueno. Los Paladins de la Horda siempre son Undead, con Touch of the Grave y Will of the Forsaken."
sources:
  - name: "Wowhead, Protection Paladin guides"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/overview-pve-tank"
  - name: "Wowhead, talent builds"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/talent-builds-pve-tank"
---
> **Actualización del 6 de diciembre:** el 7 de diciembre Righteous Fury añade un 80% de amenaza, Seal of Fury, Judgement of Fury y Holy Shield hacen un 18% menos de daño, Seal of Fury convierte el 100% de su daño en absorción e Improved Righteous Fury reduce el daño recibido un 4/8/12%. Las tablas de abajo se actualizarán cuando el hotfix esté activo, más en [nuestro artículo](/es/news/hunters-lose-damage-and-rogues-hit-harder/).

El Protection Paladin de WoW Forever es el tanque con escudo, barra de maná y daño Sagrado. Durante años a la especialización le faltó una cosa para ser bienvenida en las bandas: una provocación. Forever lo arregla con <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>, y los árboles de talentos añaden reducción de daño y ayuda con el maná. Esta guía trata los cambios, seis builds para nivel 60, la rotación, los cooldowns, los sellos, los stats y las razas.

| | |
|---|---|
| Rol | Tanque, el más fuerte contra el daño mágico |
| Build estándar | 0/35/16 |
| Talentos clave | Holy Shield, Reckoning, Iron Creed, Shieldsworn, Templar's Bulwark, Pursuit of Justice |
| Puntos fuertes | Daño mágico, hasta cuatro objetivos, beneficios para el grupo |
| Puntos débiles | Amenaza al inicio, maná en combates largos, golpes aplastantes |
| Equipo | [Lista BiS pre-raid](/es/bis/forever/preraid/paladin-protection/) |
| Subir de nivel | [Guía para subir un Paladin](/es/classes/paladin/leveling/), [build de nivel del Paladin](/es/leveling/paladin/) |

## Qué cambia para el tanque

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>** es nuevo. Tus ataques cuerpo a cuerpo hacen daño Sagrado extra, y con escudo cada golpe te da un escudo de absorción de la mitad de ese daño. Judgement con este sello activo hace daño Sagrado y **provoca** al objetivo durante 4 segundos.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>** es tu único cooldown defensivo: un escudo de absorción igual al 100 % de tu vida máxima durante 8 segundos. Aplica Forbearance, así que nada de Divine Shield justo después.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310994"><img class="wf-wh__icon" src="/wh/ability_paladin_judgementred.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swift Judgement</a>** es un segundo Judgement con 1 minuto de tiempo de reutilización que no comparte con Judgement. Úsalo para más amenaza en la apertura, para mantener la amenaza dentro de una burbuja o como provocación de reserva.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17143"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>** es un golpe instantáneo que ahora entra en cada rotación. Con <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328544"><img class="wf-wh__icon" src="/wh/spell_holy_greaterblessingofsanctuary.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shieldsworn</a> su tiempo de reutilización es 4 segundos más corto, golpea con tu escudo, activa Holy Shield y Shield Specialization sin gastar sus cargas y te deja bloquear hechizos durante 6 segundos. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311034"><img class="wf-wh__icon" src="/wh/spell_holy_improvedresistanceauras.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Iron Creed</a> añade un 30 % de amenaza y un 6 % menos de daño recibido durante 6 segundos mientras Righteous Fury está activo, así que puedes mantenerlo siempre.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20923"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>** es más débil contra grupos grandes: poco daño a todos y daño extra a los 4 primeros enemigos que entran. Tu daño en área funciona ahora como el de un guerrero o un druida.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20468"><img class="wf-wh__icon" src="/wh/spell_holy_sealoffury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Improved Righteous Fury</a>** reduce ahora todo el daño recibido un 9 % mientras Righteous Fury está activo, en lugar de aumentar la amenaza. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20096"><img class="wf-wh__icon" src="/wh/spell_magic_lesserinvisibilty.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Anticipation</a> da 20 de Defensa en lugar de 10, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20148"><img class="wf-wh__icon" src="/wh/inv_shield_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shield Specialization</a> devuelve maná al bloquear, y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20177"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofstrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Reckoning</a> también puede activarse al bloquear.

## Puntos fuertes y débiles

| Puntos fuertes | Puntos débiles |
|---|---|
| El mejor tanque contra el daño mágico | Poca amenaza al inicio, salvo que vayas al árbol Holy |
| Tanquea hasta cuatro objetivos con Consecration y Retribution Aura | El maná puede acabarse, también cuando no te golpean |
| Bendiciones, Cleanse y Blessing of Protection para el grupo | Pocas herramientas para sacar críticos y golpes aplastantes de la tabla |
| Divine Shield más una provocación: tanquear a un jefe siendo inmune | Ningún cooldown que reduzca el daño en un porcentaje |

## Builds para nivel 60

Seis builds, cada una con los 51 puntos de talento del nivel 60. Amenaza y supervivencia son una escala: la mayoría de las builds están en el medio y unas pocas se inclinan hacia un lado. Cada build se abre en nuestra calculadora de talentos.

### Build estándar, 0/35/16

Tu build fija para bandas. Toma todos los talentos defensivos fuertes de Protection, Holy Shield, Reckoning, Iron Creed y Shieldsworn, más <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311087"><img class="wf-wh__icon" src="/wh/inv_sword_08.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sacred Arbiter</a> y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26022"><img class="wf-wh__icon" src="/wh/spell_holy_persuitofjustice.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Pursuit of Justice</a> en Retribution. Pursuit of Justice deja libres tus botas para cualquier encantamiento y aun así da más velocidad que Minor Speed. [Abre la build estándar en la calculadora de talentos](/es/talents/paladin/?t=-05302102313501531-50233000201).

Se salta dos puntos de <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20143"><img class="wf-wh__icon" src="/wh/spell_holy_devotion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Toughness</a>: antes del tope de Defensa, Toughness y Anticipation reducen el daño más o menos lo mismo, y Anticipation lo hace más estable. Sacred Arbiter mantiene tus perjuicios de Judgement; solo lo necesitas si tu banda tiene un Holy Paladin y ningún Retribution Paladin.

### Build de mazmorra, 0/32/19

Casi igual, pero sin Anticipation: la Defensa cuenta menos contra monstruos de mazmorra. Los puntos van a <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20174"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Guardian's Favor</a> y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>. La ganancia frente a la build estándar es pequeña, así que no pagues un cambio de talentos si ya la tienes. [Abre la build de mazmorra](/es/talents/paladin/?t=-05322102313001531-50233300201).

### Build Shockprot, 23/28/0

Más amenaza sobre un objetivo. Vas a Holy por <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311606"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310905"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecrated Ground</a> (un 10 % más de daño Sagrado), <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310904"><img class="wf-wh__icon" src="/wh/spell_holy_mindsooth.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Precision</a> y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1237268"><img class="wf-wh__icon" src="/wh/spell_holy_devineaegis.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Conduit</a>, el talento que mejor ahorra maná del juego. Pierdes algo de defensa, así que guárdala para combates que piden amenaza. [Abre la build Shockprot](/es/talents/paladin/?t=05025211220021-0530210221310152).

### Build Retprot, 0/21/30

Algo más defensiva que Shockprot, con 5 puntos en <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20060"><img class="wf-wh__icon" src="/wh/ability_parry.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Deflection</a> y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>, y fuerte contra varios objetivos gracias a <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311084"><img class="wf-wh__icon" src="/wh/ability_paladin_enlightenedjudgements.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Champion of the Light</a> y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20049"><img class="wf-wh__icon" src="/wh/ability_racial_avatar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vengeance</a>. Escala bien con Intelecto. [Abre la build Retprot](/es/talents/paladin/?t=-05302102213101-5223330120100035).

### Build ofensiva de tanque secundario, 23/0/28

Ningún talento de Protection: Holy por Holy Shock, Retribution por Vengeance y Champion of the Light. Solo Deflection es defensivo. Úsala como segundo tanque que sobre todo hace daño, o en combates donde el daño no se puede bloquear de todos modos. Incluso puedes cambiar a un arma a dos manos cuando el combate ya no necesita un segundo tanque. [Abre la build de tanque secundario](/es/talents/paladin/?t=05025211220021--5523300120100033).

### Build de PvP, 23/28/0

Un Shockadin que también sana. Aturde con Hammer of Justice y luego Consecration, Divine Favor, Holy Shock más Judgement, y Holy Strike más Swift Judgement más Judgement. Con Templar's Bulwark, Sacred Duty y Guardian's Favor puedes usar un hechizo con Forbearance sobre ti mismo cada minuto. [Abre la build de PvP](/es/talents/paladin/?t=50325210020021-503221300130215).

## Rotación

Protection es un tanque lento y tranquilo. Alrededor del 30 % de tu daño sobre un objetivo viene del cuerpo a cuerpo con Seal of Fury; el resto viene de Consecration, Holy Shield y Holy Strike, cada uno en cuanto está listo si tu maná lo permite. Antes del pull, activa Righteous Fury y Retribution Aura. Abre con el perjuicio de sello que te toca, como Judgement of Wisdom, salvo que el objetivo muera en 20 a 30 segundos.

**Un objetivo**
1. Mantén <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20163"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> mientras tanqueas.
2. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20271"><img class="wf-wh__icon" src="/wh/spell_holy_righteousfury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Judgement</a> en cuanto esté listo: va fuera del tiempo de reutilización global.
3. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26573"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>, si tu maná lo permite.
4. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20930"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, si lo tienes.
5. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20928"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shield</a>.
6. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10333"><img class="wf-wh__icon" src="/wh/classicon_paladin.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>. Intenta meter dos Holy Strikes en una ventana de Holy Shield.
7. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=879"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Exorcism</a> contra no-muertos o demonios.
8. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=24239"><img class="wf-wh__icon" src="/wh/ability_thunderclap.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hammer of Wrath</a> cuando tanqueas un objetivo o ninguno.

**Varios objetivos.** Lo mismo, pero contra no-muertos o demonios <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10318"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Wrath</a> va justo después de Consecration, y Holy Shield va antes que Holy Shock.

**Apertura.** Tu sello y Holy Shield antes del pull, Judgement, Seal of Fury, Judgement más Swift Judgement, Holy Strike, Exorcism contra no-muertos o demonios y luego Consecration. Con la build Shockprot, añade Divine Favor antes del pull y Consecration más Holy Shock antes de Holy Strike.

## Sellos y Judgements

Gestionas los sellos y sus Judgements para todo el grupo. Cambia de sello según el combate y acuerda con los demás Paladins quién mantiene cada perjuicio.

| Sello | En cada golpe | Judgement |
|---|---|---|
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> | Daño Sagrado y un escudo de absorción | Daño y una provocación de 4 segundos |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20357"><img class="wf-wh__icon" src="/wh/spell_holy_righteousnessaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Wisdom</a> | Maná | Quien golpee al objetivo recibe maná |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20349"><img class="wf-wh__icon" src="/wh/spell_holy_healingaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Light</a> | Vida | Quien golpee al objetivo recibe vida |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20308"><img class="wf-wh__icon" src="/wh/spell_holy_holysmite.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of the Crusader</a> | Ataques más rápidos, más poder de ataque, golpes más pequeños | El objetivo recibe más daño Sagrado |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20164"><img class="wf-wh__icon" src="/wh/spell_holy_sealofwrath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Justice</a> | Probabilidad de aturdir | El objetivo no puede huir |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20293"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Righteousness</a> | Daño Sagrado | Daño |

## Cooldowns y utilidades

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>**: tu respuesta a Shield Wall. Un escudo de absorción de toda tu vida durante 8 segundos, 5 minutos de reutilización, 4 minutos con Sacred Duty.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10310"><img class="wf-wh__icon" src="/wh/spell_holy_layonhands.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lay on Hands</a>**: te sana a ti o a un aliado por toda tu vida y gasta todo tu maná. En Forever el tiempo de reutilización es de 20 minutos en lugar de 1 hora.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1020"><img class="wf-wh__icon" src="/wh/spell_holy_divineintervention.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Shield</a>**: 12 segundos inmune, con un 50 % menos de daño infligido. Los monstruos te ignoran, pero conservas tu amenaza. Judgement con Seal of Fury provoca 4 segundos, más Swift Judgement para otros 4, así que puedes tanquear a un jefe siendo inmune. La burbuja también quita perjuicios; ten lista una macro /cancelaura.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10278"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Protection</a>**: 10 segundos de inmunidad al daño físico sobre un aliado, que mientras tanto no puede atacar cuerpo a cuerpo. Perfecto para un mago o un brujo que se llevó el aggro con daño en área.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=4987"><img class="wf-wh__icon" src="/wh/spell_holy_renew.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cleanse</a>**: una disipación fuerte. Con una macro de mouseover la usas fácilmente mientras tanqueas.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1044"><img class="wf-wh__icon" src="/wh/spell_holy_sealofvalor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Freedom</a>** y Blessing of Protection son para momentos concretos; después vuelve a poner tu bendición normal. Las bendiciones duran ahora una hora.

## Stats y equipo

Amenaza y supervivencia son una escala, así que empieza equilibrado. El orden equilibrado:

1. Aguante
2. Poder con hechizos, tu principal stat de amenaza: Righteous Fury solo refuerza el daño Sagrado
3. Golpe cuerpo a cuerpo hasta el 8 %
4. Defensa hasta 440, el punto en que un jefe ya no te puede hacer críticos
5. Armadura
6. Pericia hasta el 6,5 %, el tope blando
7. Agilidad y probabilidad de bloqueo
8. Defensa por encima de 440, parada y esquiva
9. Crítico, golpe con hechizos hasta el 17 %, pericia hasta el 14 %
10. Celeridad, Fuerza e Intelecto

Para un tanque más defensivo, pon Defensa y Armadura antes que poder con hechizos y golpe. Para más amenaza, pon poder con hechizos, golpe, pericia y crítico antes que Aguante. A grandes rasgos, un 1 % de golpe antes del tope cuerpo a cuerpo vale unos 21 de poder con hechizos, un 1 % de pericia antes del tope blando unos 15 y un 1 % de crítico unos 12.

**Precision** da un 3 % de golpe cuerpo a cuerpo y con hechizos. En la build Shockprot, coge solo 2 de 3 puntos en Divine Precision, o te pasas.

**La probabilidad de bloqueo** cuenta más de lo que parece: Holy Shield y Shield Specialization se activan al bloquear, y un golpe bloqueado no puede ser crítico ni aplastante. Elige el equipo por el objeto entero, no por cómo se supone que debe ser un objeto de tanque: la [lista BiS pre-raid](/es/bis/forever/preraid/paladin-protection/) tiene las piezas.

**Encantamientos y consumibles.** Aguante en pecho, escudo y botas, poder con hechizos con los kits de armadura (Mystic Rugged Armor Kit a nivel 50) y Enchant Necklace - Spell Power. Wizard Oil, Arcane Elixirs y la comida con poder con hechizos dan amenaza; la comida también da un 5 % más de experiencia por muerte mientras subes de nivel. Los pinchos de escudo de herrería hacen daño en cada bloqueo.

## Razas y profesiones

| Facción | Raza | Por qué |
|---|---|---|
| Alianza | Dwarf | 1 % de golpe, Stoneform quita sangrados y venenos, más daño contra bestias |
| Alianza | Human | 1 % de crítico y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259718"><img class="wf-wh__icon" src="/wh/spell_shadow_charm.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will to Survive</a> |
| Horda | Undead | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1260189"><img class="wf-wh__icon" src="/wh/spell_shadow_fingerofdeath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Touch of the Grave</a> drena hasta un 5 % de vida, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=7744"><img class="wf-wh__icon" src="/wh/spell_shadow_raisedead.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will of the Forsaken</a>, y <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20577"><img class="wf-wh__icon" src="/wh/ability_racial_cannibalize.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cannibalize</a> ahora también da maná |

Undead es el único Paladin de la Horda. En la Alianza la diferencia es pequeña.

**Profesiones.** Blacksmithing fabrica placas y mallas con poder con hechizos mientras subes, y pinchos de escudo. Engineering es lo que más aporta a nivel 60. Mining mantiene baratos Blacksmithing y Engineering, y en Forever puedes fundir del 1 al 300. Enchanting tiene el <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=249442"><img class="wf-wh__icon" src="/wh/inv_relics_libramofhope.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Libram of Invocation</a>.
