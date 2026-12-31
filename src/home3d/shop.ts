// Product cards, filters and the stall builder. Works without the 3D scene.
// It owns the markup from markup.ts. The cart itself is the site's own cart,
// reached through the Bridge that HomeExperience passes in.
import type { Product } from '@/types';
import { COVER_COLOURS } from '@/data/stall-options';
import { kitLine, tierLine, withCoverColour } from '@/lib/cart-line';
import { isMobileBrowser, whatsappMobileLink } from '@/lib/utils';
import { BY, COVER, KITS, RISERS, SHORT, WA_MESSAGE, esc, picture, price, sellable } from './catalogue';

export interface Bridge {
  add(lines: Product[]): void;
  openCart(): void;
}

const $ = <T extends HTMLElement = HTMLElement>(q: string, el: ParentNode = document) => el.querySelector<T>(q)!;
const $$ = <T extends HTMLElement = HTMLElement>(q: string, el: ParentNode = document) => [...el.querySelectorAll<T>(q)];
const buttonOf = (e: Event) => (e.target as Element).closest('button');

export function startShop(bridge: Bridge) {
  /** What stands on the stall. The 3D scene reads this and fills in `on`. */
  const STALL = {
    sel: new Set(KITS[1].includedProductSlugs),
    riser: 'clear',
    cloth: 0,
    night: false,
    on: {} as { hop?(slug: string): void; hover?(slug?: string): void; kit?(): void; change?(): void },
  };

  let format = (jmd: number) => `J$${Math.round(jmd).toLocaleString('en-JM')}`;
  const money = (jmd: number) => format(jmd);

  let sayTimer = 0;
  const say = (text: string) => {
    const toast = $('#toast');
    toast.textContent = text;
    toast.classList.add('on');
    clearTimeout(sayTimer);
    sayTimer = window.setTimeout(() => toast.classList.remove('on'), 2200);
  };

  // ---------- builder ----------
  const woodTier = () => sellable(BY[RISERS])[1];
  const burnt = (slug: string) => slug === RISERS && STALL.riser === 'wood';
  const priceOf = (slug: string) => (burnt(slug) ? woodTier().priceJMD : (BY[slug].price ?? 0));
  const sameKit = () =>
    KITS.find((k) => k.includedProductSlugs.length === STALL.sel.size && k.includedProductSlugs.every((s) => STALL.sel.has(s)));
  // Kits are sold with clear risers, so burnt wood is priced item by item.
  const kitDeal = () => {
    const kit = STALL.riser === 'clear' ? sameKit() : undefined;
    if (!kit || kit.price === null) return undefined;
    return { kit, price: kit.price, saves: (kit.comparePrice ?? kit.price) - kit.price };
  };

  function press(q: string, on: (b: HTMLElement, i: number) => boolean) {
    $$(q).forEach((b, i) => b.setAttribute('aria-pressed', String(on(b, i))));
  }

  function drawBuilder() {
    const kit = sameKit(), deal = kitDeal(), size = STALL.sel.size;
    press('#kitTabs button', (b) => b.dataset.kit === kit?.slug);
    press('#bits button', (b) => STALL.sel.has(b.dataset.bit!));
    press('#cloth button', (_, i) => i === STALL.cloth);
    press('#riser button', (b) => b.dataset.v === STALL.riser);
    press('#time button', (b) => (b.dataset.v === 'night') === STALL.night);
    $('#kitHint').textContent = kit ? kit.tagline : 'Yuh own mix. Tap an item, or tap the drawing on the stall.';
    $('#sum').textContent = money(deal ? deal.price : [...STALL.sel].reduce((a, s) => a + priceOf(s), 0));
    $('#save').textContent = deal?.saves ? `Kit saves ${money(deal.saves)}` : `${size} item${size === 1 ? '' : 's'}`;
    $<HTMLButtonElement>('#addStall').disabled = !size;
    STALL.on.change?.();
  }

  function put(slug: string, on: boolean) {
    if (on) STALL.sel.add(slug);
    else STALL.sel.delete(slug);
    drawBuilder();
  }

  function pickKit(slug: string) {
    STALL.sel = new Set(KITS.find((k) => k.slug === slug)!.includedProductSlugs);
    STALL.riser = 'clear';
    drawBuilder();
    STALL.on.kit?.();
  }

  function stallLines(): Product[] {
    const colour = COVER_COLOURS[STALL.cloth].name;
    const deal = kitDeal();
    if (deal) return [STALL.sel.has(COVER) ? withCoverColour(kitLine(deal.kit), colour) : kitLine(deal.kit)];
    return [...STALL.sel].map((s) => {
      const line = burnt(s) ? tierLine(BY[s], woodTier().unitLabel) : BY[s];
      return s === COVER ? withCoverColour(line, colour) : line;
    });
  }

  function goBuild() {
    if (document.documentElement.classList.contains('no-3d')) {
      $('#builder').scrollIntoView();
      return;
    }
    const story = $('.story');
    scrollTo({ top: story.offsetTop + (story.offsetHeight - innerHeight) * 0.985, behavior: 'instant' });
  }

  // ---------- product card ----------
  function openCard(slug: string) {
    const p = BY[slug], tiers = sellable(p), colours = p.colours ?? [], card = $('#cardIn');
    const option = (name: string, value: string, i: number, extra = '') =>
      `<label class="opt"><input type="radio" name="${name}" value="${esc(value)}" ${i ? '' : 'checked'}><span>${esc(value)}</span>${extra}</label>`;
    card.innerHTML = `<img src="${picture(p)}" alt="${esc(p.name)}"><form class="t"><h2 id="cardName">${esc(p.name)}</h2><p>${esc(p.description)}</p>
      ${tiers.length
        ? `<fieldset><legend>Pick an option</legend>${tiers.map((t, i) => option('tier', t.unitLabel, i, price(t.priceJMD, money(t.priceJMD)))).join('')}</fieldset>`
        : `<b class="only">${p.price === null ? price(null) : price(p.price, money(p.price))}</b>`}
      ${colours.length > 1 ? `<fieldset><legend>Colour</legend>${colours.map((c, i) => option('colour', c, i)).join('')}</fieldset>` : ''}
      <button class="pill lime">Add to cart</button>
      ${SHORT[slug] ? `<button class="pill" type="button" data-see="${slug}">See it on the stall</button>` : ''}
      <a href="/products/${slug}">All photos and details</a>
      ${p.priceTiers?.some((t) => t.quoteOnly) ? '<a href="/wa" target="_blank" rel="noopener">Need a wholesale price? Ask on WhatsApp</a>' : ''}</form>`;
    $('form', card).onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(e.target as HTMLFormElement);
      bridge.add([tierLine(p, f.get('tier') as string | null, (f.get('colour') as string | null) ?? colours[0])]);
      $<HTMLDialogElement>('#card').close();
      say(`${SHORT[slug] ?? p.name} added`);
      STALL.on.hop?.(slug);
    };
    $<HTMLDialogElement>('#card').showModal();
  }

  // ---------- clicks ----------
  $('.cc3d').addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const hit = (name: string) => t.closest<HTMLElement>(`[data-${name}]`);
    if (hit('close') || t.tagName === 'DIALOG') t.closest('dialog')?.close();
    if (t.closest('#cartBtn')) bridge.openCart();
    // Phones go straight to the app, so WhatsApp's in-between page never shows the number.
    if (t.closest('#waBtn') && isMobileBrowser()) {
      e.preventDefault();
      window.location.href = whatsappMobileLink(WA_MESSAGE);
    }
    if (t.closest('#menuBtn')) $<HTMLDialogElement>('#menu').showModal();
    const open = hit('open');
    if (open) openCard(open.dataset.open!);
    const see = hit('see');
    if (see) {
      $<HTMLDialogElement>('#card').close();
      put(see.dataset.see!, true);
      goBuild();
      STALL.on.hop?.(see.dataset.see!);
    }
    if (hit('go')) {
      e.preventDefault();
      goBuild();
    }
    const kit = hit('kit');
    if (kit) {
      pickKit(kit.dataset.kit!);
      if (kit.closest('.kits')) goBuild();
    }
  });

  $('#bits').addEventListener('click', (e) => {
    const slug = buttonOf(e)?.dataset.bit;
    if (!slug) return;
    const on = !STALL.sel.has(slug);
    put(slug, on);
    if (on) STALL.on.hop?.(slug);
  });
  $('#cloth').addEventListener('click', (e) => {
    const b = buttonOf(e);
    if (!b) return;
    STALL.cloth = Number(b.dataset.i);
    put(COVER, true);
    STALL.on.hop?.(COVER);
  });
  $('#riser').addEventListener('click', (e) => {
    const b = buttonOf(e);
    if (!b) return;
    STALL.riser = b.dataset.v!;
    put(RISERS, true);
    STALL.on.hop?.(RISERS);
  });
  $('#time').addEventListener('click', (e) => {
    const b = buttonOf(e);
    if (!b) return;
    STALL.night = b.dataset.v === 'night';
    drawBuilder();
  });
  $('#addStall').addEventListener('click', () => {
    bridge.add(stallLines());
    say('Yuh stall is in the cart');
    STALL.on.kit?.();
  });
  $('#filters').addEventListener('click', (e) => {
    const cat = buttonOf(e)?.dataset.cat;
    if (!cat) return;
    press('#filters button', (b) => b.dataset.cat === cat);
    $$('#grid .item').forEach((el) => { el.hidden = cat !== 'all' && el.dataset.category !== cat; });
  });
  // Pointing at a name lights up the item on the stall.
  $$('.chips, #bits').forEach((box) => {
    box.addEventListener('pointerover', (e) => {
      const b = buttonOf(e);
      STALL.on.hover?.(b?.dataset.part ?? b?.dataset.bit);
    });
    box.addEventListener('pointerleave', () => STALL.on.hover?.());
  });

  drawBuilder();

  return {
    // for the 3D scene
    $, $$, STALL, SHORT, money, priceOf, put, openCard,
    CLOTHS: COVER_COLOURS.map((c) => [c.name, c.hex]),
    // for HomeExperience
    setCount(n: number) {
      const badge = $('#cartN'), button = $('#cartBtn');
      const more = n > Number(badge.textContent);
      badge.textContent = String(n);
      if (!more) return;
      button.classList.remove('bump');
      void button.offsetWidth; // restarts the animation
      button.classList.add('bump');
    },
    setFormat(next: (jmd: number) => string) {
      format = next;
      $$('.cc3d [data-jmd]').forEach((el) => { el.textContent = money(Number(el.dataset.jmd)); });
      drawBuilder();
    },
  };
}
