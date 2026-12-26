/*
 * De Taldramir-tool (/taldramir/): stand uit localStorage, prijzen uit de pijplijn van de Auction House-app.
 *
 * De prijs van een materiaal is wat de goedkoopste aanbiedingen samen kosten voor het aantal dat nog ontbreekt,
 * niet de laagste prijs maal het aantal. Regio en factie delen hun sleutel met de rest van de site
 * (wf-region, wf-faction).
 */

type Ladder = [price: number, units: number][];
interface House { published: string | null; items: Record<string, Ladder> }
interface State { steps: Record<string, 1>; have: Record<string, number> }

const KEY = 'wf-taldramir';
const REFRESH = 15 * 60 * 1000;

const root = document.querySelector<HTMLElement>('[data-tal]');
if (root) start(root, JSON.parse(document.getElementById('wf-tal-data')!.textContent!));

function read(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* privévenster: niet bewaard */ }
}

/** Wat de goedkoopste `count` stuks kosten, en hoeveel er te weinig zijn. */
function buy(ladder: Ladder, count: number): { cost: number; short: number } {
  let left = count;
  let cost = 0;
  for (const [price, units] of ladder) {
    if (left <= 0) break;
    const take = Math.min(left, units);
    cost += take * price;
    left -= take;
  }
  return { cost, short: Math.max(0, left) };
}

function start(el: HTMLElement, data: {
  url: string; locale: string; houses: Record<string, Record<string, number>>; text: Record<string, string>;
}) {
  const one = <T extends HTMLElement>(sel: string, from: HTMLElement = el) => from.querySelector<T>(sel)!;
  const all = <T extends HTMLElement>(sel: string, from: HTMLElement = el) => [...from.querySelectorAll<T>(sel)];
  const tx = (key: string, vars: Record<string, string | number> = {}) =>
    Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), data.text[key]);

  const state = load();
  let region = read('wf-region') === 'us' ? 'us' : 'eu';
  let faction = read('wf-faction') === 'horde' ? 'horde' : 'alliance';
  let ruleset = read('wf-ruleset') ?? '';
  if (!Object.hasOwn(data.houses, ruleset)) ruleset = 'normal';
  let houses: Record<string, House> | null = null;
  let failed = false;
  let loadedAt = 0;

  function load(): State {
    const clean: State = { steps: {}, have: {} };
    try {
      const raw = JSON.parse(read(KEY) ?? '{}');
      for (const k of Object.keys(raw.steps ?? {})) clean.steps[k] = 1;
      for (const [k, v] of Object.entries(raw.have ?? {})) if (Number.isInteger(v) && (v as number) > 0) clean.have[k] = v as number;
    } catch { /* onleesbaar: opnieuw beginnen */ }
    return clean;
  }
  const save = () => write(KEY, JSON.stringify(state));

  const inputs = all<HTMLInputElement>('[data-have]');
  const needOf = new Map(inputs.map((i) => [i.dataset.have!, Number(i.dataset.need)]));
  const haveOf = (id: string) => Math.min(state.have[id] ?? 0, needOf.get(id) ?? 0);

  const num = new Intl.NumberFormat(data.locale);
  /** Vanaf 100 goud alleen goud; daaronder goud en zilver; onder een goud zilver en koper. */
  function money(copper: number): string {
    const c = Math.round(copper);
    if (c === 0) return '0g';
    if (c >= 1_000_000) return `${num.format(Math.round(c / 10_000))}g`;
    const [g, s, k] = [Math.floor(c / 10_000), Math.floor((c % 10_000) / 100), c % 100];
    const bits = g ? [`${g}g`, s && `${s}s`] : [s && `${s}s`, k && `${k}c`];
    return bits.filter(Boolean).join(' ');
  }

  function render() {
    for (const b of all('[data-region]')) b.setAttribute('aria-pressed', String(b.dataset.region === region));
    for (const b of all('[data-faction-pick]')) b.setAttribute('aria-pressed', String(b.dataset.factionPick === faction));
    for (const b of all('[data-ruleset]')) b.setAttribute('aria-pressed', String(b.dataset.ruleset === ruleset));
    for (const x of all('[data-for]')) x.hidden = x.dataset.for !== faction;

    for (const box of all<HTMLInputElement>('[data-step]')) box.checked = Boolean(state.steps[box.dataset.step!]);
    for (const input of inputs) if (document.activeElement !== input) input.value = String(haveOf(input.dataset.have!));
    for (const box of all<HTMLInputElement>('[data-all]')) box.checked = haveOf(box.dataset.all!) === needOf.get(box.dataset.all!);

    const house = houses?.[`${region}-${data.houses[ruleset][faction]}`];
    const priced = Boolean(house && Object.keys(house.items).length);
    let left = 0;
    let total = 0;
    let missing = 0;
    for (const vessel of all('[data-vessel]')) {
      const done = Boolean(state.steps[vessel.dataset.vessel!]);
      vessel.classList.toggle('is-done', done);
      let sum = 0;
      for (const row of all('[data-item]', vessel)) {
        const id = row.dataset.item!;
        const cell = one('[data-cost]', row);
        const units = needOf.get(id)!;
        const todo = done ? 0 : units - haveOf(id);
        row.classList.toggle('is-done', todo === 0);
        cell.removeAttribute('title');
        cell.classList.remove('is-short');
        if (!priced) { cell.textContent = '...'; continue; }
        const ladder = house!.items[id] ?? [];
        total += buy(ladder, units).cost;
        const { cost, short } = buy(ladder, todo);
        sum += cost;
        cell.textContent = money(cost);
        if (short > 0) {
          missing += 1;
          cell.classList.add('is-short');
          const note = short === todo ? tx('notListed') : tx('onlyListed', { n: todo - short });
          if (short === todo) cell.textContent = note;
          else cell.title = note;
        }
      }
      left += sum;
      one('[data-sum]', vessel).textContent = priced ? money(sum) : '...';
    }

    // Het vat en de brief kant-en-klaar: alleen ter vergelijking, ze tellen niet mee in het totaal.
    for (const cell of all('[data-price]')) {
      const offer = house?.items[cell.dataset.price!]?.[0];
      cell.textContent = !priced ? '...' : offer ? money(offer[0]) : tx('notListed');
    }

    one('[data-left]').textContent = priced ? money(left) : '...';
    one('[data-collected]').textContent = priced ? money(total - left) : '...';
    const missingLine = one('[data-missing]');
    missingLine.hidden = missing === 0;
    missingLine.textContent = missing ? tx('missing', { n: missing }) : '';

    // Voortgang: de vinkjes links, met de bladeren erbij; elk vat staat er een keer in.
    let done = 0;
    let count = 0;
    for (const part of all('[data-part]')) {
      const boxes = all<HTMLInputElement>('input[type="checkbox"]', part);
      const ticked = boxes.filter((b) => b.checked).length;
      one('[data-part-count]', part).textContent = `${ticked}/${boxes.length}`;
      part.classList.toggle('is-done', ticked === boxes.length);
      done += ticked;
      count += boxes.length;
    }
    one('[data-steps]').textContent = `${done}/${count}`;
    one('[data-bar]').style.width = `${(done / count) * 100}%`;

    const status = one('[data-status]');
    one('[data-retry]').hidden = !failed;
    if (failed) status.textContent = tx('failed');
    else if (!houses) status.textContent = tx('loading');
    else if (!priced) status.textContent = tx('noHouse');
    else {
      const at = new Date(house!.published ?? '');
      status.textContent = Number.isNaN(at.getTime()) ? '' : tx('updated', {
        t: at.toLocaleString(data.locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      });
    }
  }

  async function fetchPrices() {
    loadedAt = Date.now();
    failed = false;
    try {
      const res = await fetch(data.url, { signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(String(res.status));
      houses = (await res.json()).houses;
    } catch {
      failed = !houses; // oude prijzen blijven staan, met hun eigen tijdstip
    }
    render();
  }

  /** De twee lijsten met inklapbare delen: de stappen en de vaten. */
  const lists = [all<HTMLDetailsElement>('[data-part]'), all<HTMLDetailsElement>('[data-vessel]')];
  const isDone = (part: HTMLElement) => part.classList.contains('is-done');

  /** In elke lijst staat alleen het eerste deel open dat nog niet af is. */
  function openFirst() {
    for (const list of lists) {
      const next = list.find((p) => !isDone(p));
      for (const p of list) p.open = p === next;
    }
  }

  /**
   * Bewaren en tekenen. Is een deel of een vat net af, dan gaat het dicht en het volgende open; is het niet meer
   * af, dan gaat het weer open (Nutri, 23 december 2026). `from` is het veld of de knop waarop geklikt is: Safari
   * geeft een aangeklikt vakje geen focus, dus document.activeElement zegt daar niets.
   */
  function update(from: HTMLElement) {
    const before = lists.map((list) => list.map(isDone));
    save();
    render();
    lists.forEach((list, l) => list.forEach((part, n) => {
      if (isDone(part) === before[l][n]) return;
      if (isDone(part)) window.setTimeout(() => finish(list, n, from), 350); // het laatste vinkje is nog even te zien
      else part.open = true;
    }));
  }

  function finish(list: HTMLDetailsElement[], n: number, from: HTMLElement) {
    const part = list[n];
    if (!isDone(part)) return; // intussen weer uitgevinkt
    part.open = false;
    const next = [...list.slice(n + 1), ...list.slice(0, n)].find((p) => !isDone(p));
    if (!next) return;
    next.open = true;
    // Alleen als het aangeklikte vakje mee dichtging, verhuist de focus; anders blijft de pagina staan.
    if (!part.contains(from) || from.closest('summary')) return;
    next.querySelector('summary')!.focus({ preventScroll: true });
    if (next.getBoundingClientRect().top < 130) next.scrollIntoView({ block: 'start' });
  }

  function setHave(id: string, value: number, from: HTMLElement) {
    const n = Math.max(0, Math.min(needOf.get(id)!, Math.floor(value) || 0));
    if (n) state.have[id] = n; else delete state.have[id];
    update(from);
  }

  el.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (!button) return;
    const d = button.dataset;
    if (d.region) { region = d.region; write('wf-region', region); render(); }
    else if (d.ruleset) { ruleset = d.ruleset; write('wf-ruleset', ruleset); render(); }
    else if (d.factionPick) { faction = d.factionPick; write('wf-faction', faction); render(); }
    else if (d.add) {
      const id = one<HTMLInputElement>('[data-have]', button.parentElement!).dataset.have!;
      setHave(id, haveOf(id) + Number(d.add), button);
    } else if (d.viewPick) {
      el.dataset.view = d.viewPick;
      for (const b of all('[data-view-pick]')) b.setAttribute('aria-pressed', String(b === button));
    } else if ('retry' in d) { failed = false; render(); void fetchPrices(); }
  });

  el.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    const d = target.dataset;
    if (d.step) {
      if (target.checked) state.steps[d.step] = 1; else delete state.steps[d.step];
      update(target);
    } else if (d.all) setHave(d.all, target.checked ? needOf.get(d.all)! : 0, target);
  });

  for (const input of inputs) {
    input.addEventListener('input', () => setHave(input.dataset.have!, Number(input.value), input));
    input.addEventListener('focus', () => input.select());
    input.addEventListener('blur', render); // zet een te hoog of leeg getal recht
  }

  // Wissen vraagt een tweede klik, geen venster van de browser.
  const reset = one<HTMLButtonElement>('[data-reset]');
  let armed = 0;
  const disarm = () => { clearTimeout(armed); armed = 0; reset.textContent = tx('reset'); };
  reset.addEventListener('click', () => {
    if (!armed) {
      reset.textContent = tx('resetSure');
      armed = window.setTimeout(disarm, 4000);
      return;
    }
    disarm();
    state.steps = {};
    state.have = {};
    save();
    render();
    openFirst();
  });

  // Een tweede tabblad: neem de stand over, anders overschrijft het ene het andere.
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) { Object.assign(state, load()); render(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - loadedAt > REFRESH) void fetchPrices();
  });

  render();
  openFirst();
  void fetchPrices();
}

export {};
