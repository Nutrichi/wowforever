---
title: "Guida al Protection Paladin per WoW Forever"
metaTitle: "WoW Forever Protection Paladin: build, rotazione e stats"
description: "Il Protection Paladin in WoW Forever: il nuovo Seal of Fury e Templar's Bulwark, sei build per il livello 60, la rotazione, i cooldown, i sigilli, le statistiche e le razze."
short: "Protection Paladin"
updated: 2026-12-06
lang: it
manual: true
faq:
  - q: "Il Protection Paladin è buono in WoW Forever?"
    a: "Sì. Seal of Fury dà finalmente al Paladin una provocazione, Shieldsworn e Iron Creed riducono i danni, e nessun tank regge meglio i danni magici. I punti deboli sono la minaccia all'inizio di un pull e il mana negli scontri lunghi."
  - q: "Qual è la migliore build di talenti per un Protection Paladin?"
    a: "La build standard, 0/35/16: a fondo in Protection per Holy Shield, Reckoning, Iron Creed e Shieldsworn, e Retribution per Pursuit of Justice. Per i dungeon, 0/32/19 scambia Anticipation con Guardian's Favor e Vindication."
  - q: "Il Protection Paladin ha ora una provocazione?"
    a: "Sì. Judgement con Seal of Fury attivo infligge danni Sacri e provoca il bersaglio per 4 secondi. Swift Judgement ti dà un secondo Judgement che non condivide il cooldown."
  - q: "Di quali statistiche ha bisogno un Protection Paladin?"
    a: "Prima Tempra, poi potere magico per la minaccia, colpo in mischia fino all'8%, Difesa fino a 440 e Armatura. Il potere magico è la tua principale statistica di minaccia, perché Righteous Fury rafforza solo i danni Sacri."
  - q: "Qual è la razza migliore per un Protection Paladin?"
    a: "Dwarf per l'Alleanza, per l'1% di colpo e Stoneform; Human vale più o meno lo stesso. I Paladin dell'Orda sono sempre Undead, con Touch of the Grave e Will of the Forsaken."
sources:
  - name: "Wowhead, Protection Paladin guides"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/overview-pve-tank"
  - name: "Wowhead, talent builds"
    url: "https://www.wowhead.com/forever/guide/classes/paladin/protection/talent-builds-pve-tank"
---
> **Aggiornamento del 6 dicembre:** il 7 dicembre Righteous Fury aggiunge l'80% di minaccia, Seal of Fury, Judgement of Fury e Holy Shield fanno circa il 18% di danni in meno, Seal of Fury trasforma il 100% dei suoi danni in assorbimento e Improved Righteous Fury riduce i danni subiti del 4/8/12%. Le tabelle qui sotto seguiranno quando la correzione sarà attiva, di più nel [nostro articolo](/it/news/hunters-lose-damage-and-rogues-hit-harder/).

Il Protection Paladin di WoW Forever è il tank con scudo, barra del mana e danni Sacri. Per anni alla specializzazione è mancata una cosa per essere benvenuta nei raid: una provocazione. Forever la risolve con <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>, e gli alberi dei talenti aggiungono riduzione dei danni e aiuto con il mana. Questa guida tratta i cambiamenti, sei build per il livello 60, la rotazione, i cooldown, i sigilli, le statistiche e le razze.

| | |
|---|---|
| Ruolo | Tank, il più forte contro i danni magici |
| Build standard | 0/35/16 |
| Talenti chiave | Holy Shield, Reckoning, Iron Creed, Shieldsworn, Templar's Bulwark, Pursuit of Justice |
| Punti di forza | Danni magici, fino a quattro bersagli, potenziamenti per il gruppo |
| Punti deboli | Minaccia all'inizio, mana negli scontri lunghi, colpi devastanti |
| Equipaggiamento | [Lista BiS pre-raid](/it/bis/forever/preraid/paladin-protection/) |
| Leveling | [Guida al leveling del Paladin](/it/classes/paladin/leveling/), [build di leveling del Paladin](/it/leveling/paladin/) |

## Cosa cambia per il tank

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a>** è nuovo. I tuoi attacchi in mischia infliggono danni Sacri in più, e con uno scudo ogni colpo ti dà uno scudo di assorbimento pari alla metà di quei danni. Judgement con questo sigillo attivo infligge danni Sacri e **provoca** il bersaglio per 4 secondi.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>** è il tuo unico cooldown difensivo: uno scudo di assorbimento pari al 100% della tua vita massima per 8 secondi. Applica Forbearance, quindi niente Divine Shield subito dopo.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310994"><img class="wf-wh__icon" src="/wh/ability_paladin_judgementred.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Swift Judgement</a>** è un secondo Judgement con 1 minuto di cooldown, che non condivide con Judgement. Usalo per più minaccia in apertura, per tenere la minaccia dentro una bolla o come provocazione di riserva.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=17143"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>** è un colpo istantaneo che ora fa parte di ogni rotazione. Con <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1328544"><img class="wf-wh__icon" src="/wh/spell_holy_greaterblessingofsanctuary.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shieldsworn</a> il cooldown è più corto di 4 secondi, colpisce con lo scudo, attiva Holy Shield e Shield Specialization senza consumarne le cariche e ti fa bloccare gli incantesimi per 6 secondi. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311034"><img class="wf-wh__icon" src="/wh/spell_holy_improvedresistanceauras.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Iron Creed</a> aggiunge il 30% di minaccia e il 6% di danni subiti in meno per 6 secondi finché Righteous Fury è attivo, quindi puoi tenerlo sempre su.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20923"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>** è più debole contro i gruppi grandi: pochi danni a tutti e danni extra ai primi 4 nemici che entrano. I tuoi danni ad area funzionano ora come quelli di un guerriero o di un druido.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20468"><img class="wf-wh__icon" src="/wh/spell_holy_sealoffury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Improved Righteous Fury</a>** riduce ora tutti i danni subiti del 9% finché Righteous Fury è attivo, invece di aumentare la minaccia. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20096"><img class="wf-wh__icon" src="/wh/spell_magic_lesserinvisibilty.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Anticipation</a> dà 20 di Difesa invece di 10, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20148"><img class="wf-wh__icon" src="/wh/inv_shield_06.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Shield Specialization</a> restituisce mana sui blocchi, e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20177"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofstrength.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Reckoning</a> può attivarsi anche quando blocchi.

## Punti di forza e debolezze

| Punti di forza | Debolezze |
|---|---|
| Il miglior tank contro i danni magici | Poca minaccia all'inizio, a meno di andare nell'albero Holy |
| Tanka fino a quattro bersagli con Consecration e Retribution Aura | Il mana può finire, anche quando non vieni colpito |
| Benedizioni, Cleanse e Blessing of Protection per il gruppo | Pochi strumenti per togliere critici e colpi devastanti dalla tabella |
| Divine Shield più una provocazione: tankare un boss da immune | Nessun cooldown che riduca i danni di una percentuale |

## Build per il livello 60

Sei build, ognuna con i 51 punti talento del livello 60. Minaccia e sopravvivenza sono una scala: quasi tutte le build stanno nel mezzo, alcune pendono da un lato. Ogni build si apre nel nostro calcolatore di talenti.

### Build standard, 0/35/16

La tua build fissa per i raid. Prende ogni talento difensivo forte di Protection, Holy Shield, Reckoning, Iron Creed e Shieldsworn, più <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311087"><img class="wf-wh__icon" src="/wh/inv_sword_08.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Sacred Arbiter</a> e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26022"><img class="wf-wh__icon" src="/wh/spell_holy_persuitofjustice.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Pursuit of Justice</a> in Retribution. Pursuit of Justice libera gli stivali per qualsiasi incantamento e dà comunque più velocità di Minor Speed. [Apri la build standard nel calcolatore di talenti](/it/talents/paladin/?t=-05302102313501531-50233000201).

Salta due punti di <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20143"><img class="wf-wh__icon" src="/wh/spell_holy_devotion.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Toughness</a>: prima del cap di Difesa, Toughness e Anticipation riducono i danni più o meno allo stesso modo, e Anticipation li rende più regolari. Sacred Arbiter tiene attivi i malus di Judgement; ti serve solo se il tuo raid ha un Holy Paladin e nessun Retribution Paladin.

### Build da dungeon, 0/32/19

Quasi uguale, ma senza Anticipation: la Difesa conta meno contro i mostri dei dungeon. I punti vanno in <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20174"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Guardian's Favor</a> e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>. Il guadagno rispetto alla build standard è piccolo, quindi non pagare un reset se ce l'hai già. [Apri la build da dungeon](/it/talents/paladin/?t=-05322102313001531-50233300201).

### Build Shockprot, 23/28/0

Più minaccia su un bersaglio. Vai in Holy per <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311606"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310905"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecrated Ground</a> (il 10% di danni Sacri in più), <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1310904"><img class="wf-wh__icon" src="/wh/spell_holy_mindsooth.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Precision</a> e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1237268"><img class="wf-wh__icon" src="/wh/spell_holy_devineaegis.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Conduit</a>, il talento che risparmia più mana nel gioco. Perdi un po' di difesa, quindi tienila per gli scontri che richiedono minaccia. [Apri la build Shockprot](/it/talents/paladin/?t=05025211220021-0530210221310152).

### Build Retprot, 0/21/30

Un po' più difensiva di Shockprot, con 5 punti in <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20060"><img class="wf-wh__icon" src="/wh/ability_parry.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Deflection</a> e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=9452"><img class="wf-wh__icon" src="/wh/spell_holy_vindication.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vindication</a>, e forte su più bersagli grazie a <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311084"><img class="wf-wh__icon" src="/wh/ability_paladin_enlightenedjudgements.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Champion of the Light</a> e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20049"><img class="wf-wh__icon" src="/wh/ability_racial_avatar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Vengeance</a>. Scala bene con l'Intelletto. [Apri la build Retprot](/it/talents/paladin/?t=-05302102213101-5223330120100035).

### Build offensiva da off-tank, 23/0/28

Nessun talento di Protection: Holy per Holy Shock, Retribution per Vengeance e Champion of the Light. Solo Deflection è difensivo. Usala come secondo tank che fa soprattutto danni, o negli scontri dove i danni comunque non si possono bloccare. Puoi perfino passare a un'arma a due mani quando lo scontro non ha più bisogno di un secondo tank. [Apri la build da off-tank](/it/talents/paladin/?t=05025211220021--5523300120100033).

### Build PvP, 23/28/0

Uno Shockadin che cura anche. Stordisci con Hammer of Justice, poi Consecration, Divine Favor, Holy Shock più Judgement, e Holy Strike più Swift Judgement più Judgement. Con Templar's Bulwark, Sacred Duty e Guardian's Favor puoi usare un incantesimo con Forbearance su di te ogni minuto. [Apri la build PvP](/it/talents/paladin/?t=50325210020021-503221300130215).

## Rotazione

Protection è un tank lento e tranquillo. Circa il 30% dei tuoi danni su un bersaglio viene dalla mischia con Seal of Fury; il resto viene da Consecration, Holy Shield e Holy Strike, ognuno appena pronto se il mana lo permette. Prima del pull attiva Righteous Fury e Retribution Aura. Apri con il malus di sigillo che ti spetta, come Judgement of Wisdom, a meno che il bersaglio muoia in 20 o 30 secondi.

**Un bersaglio**
1. Tieni <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20163"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> attivo mentre tanki.
2. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20271"><img class="wf-wh__icon" src="/wh/spell_holy_righteousfury.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Judgement</a> appena pronto: è fuori dal cooldown globale.
3. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=26573"><img class="wf-wh__icon" src="/wh/spell_holy_innerfire.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Consecration</a>, se il mana lo permette.
4. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20930"><img class="wf-wh__icon" src="/wh/spell_holy_searinglight.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shock</a>, se ce l'hai.
5. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20928"><img class="wf-wh__icon" src="/wh/spell_holy_blessingofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Shield</a>.
6. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10333"><img class="wf-wh__icon" src="/wh/classicon_paladin.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Strike</a>. Cerca di far entrare due Holy Strike in una finestra di Holy Shield.
7. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=879"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism_02.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Exorcism</a> contro non morti o demoni.
8. <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=24239"><img class="wf-wh__icon" src="/wh/ability_thunderclap.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Hammer of Wrath</a> quando tanki un bersaglio o nessuno.

**Più bersagli.** Lo stesso, ma contro non morti o demoni <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10318"><img class="wf-wh__icon" src="/wh/spell_holy_excorcism.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Holy Wrath</a> viene subito dopo Consecration, e Holy Shield va prima di Holy Shock.

**Apertura.** Il tuo sigillo e Holy Shield prima del pull, Judgement, Seal of Fury, Judgement più Swift Judgement, Holy Strike, Exorcism contro non morti o demoni, poi Consecration. Con la build Shockprot, aggiungi Divine Favor prima del pull e Consecration più Holy Shock prima di Holy Strike.

## Sigilli e Judgement

Gestisci i sigilli e i loro Judgement per tutto il gruppo. Cambia sigillo in base allo scontro e accordati con gli altri Paladin su chi tiene quale malus.

| Sigillo | A ogni colpo | Judgement |
|---|---|---|
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20423"><img class="wf-wh__icon" src="/wh/spell_holy_retributionaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Fury</a> | Danni Sacri e uno scudo di assorbimento | Danni e una provocazione di 4 secondi |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20357"><img class="wf-wh__icon" src="/wh/spell_holy_righteousnessaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Wisdom</a> | Mana | Chi colpisce il bersaglio riceve mana |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20349"><img class="wf-wh__icon" src="/wh/spell_holy_healingaura.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Light</a> | Vita | Chi colpisce il bersaglio riceve vita |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20308"><img class="wf-wh__icon" src="/wh/spell_holy_holysmite.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of the Crusader</a> | Attacchi più veloci, più potere d'attacco, colpi più piccoli | Il bersaglio subisce più danni Sacri |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20164"><img class="wf-wh__icon" src="/wh/spell_holy_sealofwrath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Justice</a> | Probabilità di stordire | Il bersaglio non può fuggire |
| <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20293"><img class="wf-wh__icon" src="/wh/ability_thunderbolt.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Seal of Righteousness</a> | Danni Sacri | Danni |

## Cooldown e utilità

- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1311015"><img class="wf-wh__icon" src="/wh/ability_paladin_shieldofthetemplar.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Templar's Bulwark</a>**: la tua risposta a Shield Wall. Uno scudo di assorbimento pari a tutta la tua vita per 8 secondi, 5 minuti di cooldown, 4 minuti con Sacred Duty.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10310"><img class="wf-wh__icon" src="/wh/spell_holy_layonhands.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Lay on Hands</a>**: cura te o un alleato per tutta la tua vita e consuma tutto il mana. In Forever il cooldown è di 20 minuti invece di 1 ora.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1020"><img class="wf-wh__icon" src="/wh/spell_holy_divineintervention.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Divine Shield</a>**: 12 secondi di immunità, con il 50% di danni inflitti in meno. I mostri ti ignorano, ma mantieni la minaccia. Judgement con Seal of Fury provoca per 4 secondi, più Swift Judgement per altri 4, quindi puoi tankare un boss da immune. La bolla toglie anche i malus; tieni pronta una macro /cancelaura.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=10278"><img class="wf-wh__icon" src="/wh/spell_holy_sealofprotection.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Protection</a>**: 10 secondi di immunità ai danni fisici su un alleato, che nel frattempo non può attaccare in mischia. Perfetto per un mago o uno stregone che si è preso l'aggro con i danni ad area.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=4987"><img class="wf-wh__icon" src="/wh/spell_holy_renew.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cleanse</a>**: una dissoluzione potente. Con una macro mouseover la usi facilmente mentre tanki.
- **<a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1044"><img class="wf-wh__icon" src="/wh/spell_holy_sealofvalor.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Blessing of Freedom</a>** e Blessing of Protection servono in momenti precisi; poi rimetti la tua benedizione normale. Le benedizioni ora durano un'ora.

## Statistiche ed equipaggiamento

Minaccia e sopravvivenza sono una scala, quindi parti equilibrato. L'ordine equilibrato:

1. Tempra
2. Potere magico, la tua principale statistica di minaccia: Righteous Fury rafforza solo i danni Sacri
3. Colpo in mischia fino all'8%
4. Difesa fino a 440, il punto in cui un boss non può più farti critici
5. Armatura
6. Maestria fino al 6,5%, il cap morbido
7. Agilità e probabilità di blocco
8. Difesa oltre 440, parata e schivata
9. Critico, colpo magico fino al 17%, maestria fino al 14%
10. Celerità, Forza e Intelletto

Per un tank più difensivo metti Difesa e Armatura prima di potere magico e colpo. Per più minaccia metti potere magico, colpo, maestria e critico prima della Tempra. A grandi linee, l'1% di colpo prima del cap in mischia vale circa 21 di potere magico, l'1% di maestria prima del cap morbido circa 15 e l'1% di critico circa 12.

**Precision** dà il 3% di colpo in mischia e magico. Nella build Shockprot prendi solo 2 punti su 3 in Divine Precision, o vai oltre.

**La probabilità di blocco** conta più di quanto sembri: Holy Shield e Shield Specialization si attivano sui blocchi, e un colpo bloccato non può essere critico né devastante. Scegli l'equipaggiamento sull'oggetto intero, non su come dovrebbe essere un oggetto da tank: la [lista BiS pre-raid](/it/bis/forever/preraid/paladin-protection/) ha i pezzi.

**Incantamenti e consumabili.** Tempra su torso, scudo e stivali, potere magico dai kit d'armatura (Mystic Rugged Armor Kit al livello 50) ed Enchant Necklace - Spell Power. Wizard Oil, Arcane Elixirs e il cibo con potere magico danno minaccia; il cibo dà anche il 5% di esperienza in più per uccisione mentre livelli. Le punte per scudo della forgiatura infliggono danni a ogni blocco.

## Razze e professioni

| Fazione | Razza | Perché |
|---|---|---|
| Alleanza | Dwarf | 1% di colpo, Stoneform toglie sanguinamenti e veleni, più danni contro le bestie |
| Alleanza | Human | 1% di critico e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1259718"><img class="wf-wh__icon" src="/wh/spell_shadow_charm.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will to Survive</a> |
| Orda | Undead | <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=1260189"><img class="wf-wh__icon" src="/wh/spell_shadow_fingerofdeath.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Touch of the Grave</a> drena fino al 5% di vita, <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=7744"><img class="wf-wh__icon" src="/wh/spell_shadow_raisedead.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Will of the Forsaken</a>, e <a class="wf-wh wf-spell" href="https://www.wowhead.com/forever/spell=20577"><img class="wf-wh__icon" src="/wh/ability_racial_cannibalize.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Cannibalize</a> ora dà anche mana |

Undead è l'unico Paladin dell'Orda. Nell'Alleanza la differenza è piccola.

**Professioni.** Blacksmithing crea piastre e maglie con potere magico mentre livelli, e punte per scudo. Engineering è quella che dà di più al livello 60. Mining mantiene economici Blacksmithing ed Engineering, e in Forever puoi fondere da 1 a 300. Enchanting ha il <a class="wf-wh wf-q3" href="https://www.wowhead.com/forever/item=249442"><img class="wf-wh__icon" src="/wh/inv_relics_libramofhope.jpg" alt="" width="18" height="18" loading="lazy" decoding="async">Libram of Invocation</a>.
