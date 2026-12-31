// The home page as one HTML string, built on the server from the shop's data.
//
// It is a string and not JSX on purpose: src/home3d/shop.ts and the 3D scene change this
// part of the page directly, so React must not manage it. Search engines get all of it.
// Everything that comes from data goes through esc().
import { faqItems } from '@/data/faq';
import { COVER_COLOURS } from '@/data/stall-options';
import { BY, CATEGORIES, KITS, PRODUCTS, SHORT, esc, hasRange, picture, price } from './catalogue';

const MENU = [
  ['/products', 'All products'],
  ['/vendor-kits', 'Vendor kits'],
  ['/christmas', 'Christmas tins'],
  ['/checklist', 'Free checklist'],
  ['/about', 'Our story'],
  ['/events', 'Events'],
  ['/contact', 'Contact'],
];

const chips = (slugs: string) =>
  slugs
    .split(' ')
    .map((s) => `<button type="button" class="chip" data-open="${s}" data-part="${s}">${SHORT[s]}<small>${hasRange(BY[s]) ? 'from ' : ''}${price(BY[s].price)}</small></button>`)
    .join('');

const kitTabs = () =>
  KITS.map((k) => `<button type="button" data-kit="${k.slug}">${esc(k.name)}<small>${price(k.price)}</small></button>`).join('');

const bits = () =>
  Object.entries(SHORT).map(([s, name]) => `<button type="button" data-bit="${s}">${name}</button>`).join('');

const cloths = () =>
  COVER_COLOURS.map((c, i) => `<button type="button" style="--c:${c.hex}" data-i="${i}" aria-label="${c.name} table cover" title="${c.name}"></button>`).join('');

const filters = () =>
  Object.entries(CATEGORIES).map(([k, v]) => `<button type="button" data-cat="${k}" aria-pressed="${k === 'all'}">${v}</button>`).join('');

const grid = () =>
  PRODUCTS.map((p) => {
    const more = hasRange(p);
    return `<article class="item" data-category="${p.category}"><button type="button" class="pic" data-open="${p.slug}" aria-label="View ${esc(p.name)}"><img src="${picture(p)}" alt="" loading="lazy"></button><div class="in"><h3><a href="/products/${p.slug}">${esc(p.name)}</a></h3><div class="p">${more ? '<small>From </small>' : ''}${price(p.price)}</div><div class="act"><button type="button" class="pill lime" data-open="${p.slug}">${more ? 'Options' : 'View'}</button>${SHORT[p.slug] ? `<button type="button" class="see" data-see="${p.slug}">On the stall</button>` : ''}</div></div></article>`;
  }).join('');

const KIT_SHADOWS = ['var(--lav)', 'var(--lime)', 'var(--pink)'];
const kits = () =>
  KITS.map((k, i) => `<article class="kit" style="--k:${KIT_SHADOWS[i % 3]}"><h3>${esc(k.name)}</h3><em>${esc(k.tagline)}</em><div class="p">${price(k.price)}${k.comparePrice ? `<s>${price(k.comparePrice)}</s>` : ''}</div><ul>${k.includedProductSlugs.map((s) => `<li>${esc(SHORT[s] ?? BY[s]?.name ?? s)}</li>`).join('')}</ul><button type="button" class="pill lime" data-kit="${k.slug}">See it on the stall</button></article>`).join('');

const faq = () =>
  faqItems.slice(0, 7).map((f) => `<details><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('');

export const homeMarkup = () => `<a class="skip" href="#shop">Skip to products</a>
<header class="nav">
  <a class="brand" href="#top" aria-label="Crown Crumb, back to top"><b>Crown</b><b>Crumb</b></a>
  <nav aria-label="Main"><a href="#build" data-go="build">Build a stall</a><a href="#shop">Products</a><a href="#kits">Kits</a><a href="#story-dl">Our story</a></nav>
  <div class="navend"><button class="pill" id="menuBtn" type="button" aria-haspopup="dialog">Menu</button><button class="pill lime" id="cartBtn" type="button">Cart <span id="cartN">0</span></button></div>
</header>

<main id="top">
<section class="story" aria-label="A market stall that builds itself as you scroll">
  <div class="stage">
    <div class="sky" aria-hidden="true"><i class="sun"></i>
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none"><path class="h1" d="M0 420V210C120 120 210 150 320 90s190-70 300 20 170 60 280 0 190-90 300-20 160 60 240 20v300z"/><path class="h2" d="M0 420V300c160-70 260-40 400-90s260 30 400 50 260-70 380-40 180 40 260 10v190z"/></svg></div>
    <picture class="poster" aria-hidden="true"><source media="(max-aspect-ratio:95/100)" srcset="/home3d/poster-tall.webp"><img src="/home3d/poster.webp" alt="" fetchpriority="high"></picture>
    <canvas id="c" role="img" aria-label="A 3D market stall with a blue tent, a dressed table, risers full of cupcakes, chalkboard signs and the Crown Crumb bear. Drag to turn it."></canvas>
    <div id="tag" class="tag" aria-hidden="true"></div>

    <div class="cap hero" data-in="-1" data-out=".055">
      <h1><span>Build</span> <span>yuh</span> <span class="lime">stall.</span></h1>
      <p>Premium packaging, display fixtures and curated vendor kits, built for Jamaica's bakers and pop-up dreamers.</p>
      <div class="row"><a class="pill lime" href="#build" data-go="build">Build yours</a><a class="pill" href="#shop">Shop products</a></div>
    </div>
    <div class="cap" data-in=".135" data-out=".195"><h2>Start wid an empty spot.</h2><p>Bare ground, early morning, a few hours before the first customer.</p></div>
    <div class="cap card" data-in=".245" data-out=".345"><h2>Put up some shade.</h2><p>The tent sets up in minutes and comes with a carry bag and sandbags. The cover turns any 6 ft table into a shop front.</p><div class="chips">${chips('popup-canopy-tent table-cloth')}</div></div>
    <div class="cap card" data-in=".405" data-out=".535"><h2>Stack it high.</h2><p>Risers lift the back row so nothing hides. Lids and window bags let people see the bake without touching it.</p><div class="chips">${chips('wooden-display-risers dome-containers cupcake-baking-cups mini-loaf-tins-with-lids bakery-bags-with-window handmade-sealed-bags')}</div></div>
    <div class="cap card" data-in=".59" data-out=".685"><h2>Say weh yuh selling.</h2><p>Chalk the flavours. Stand a sign where people walk. Let the screen show today's bake.</p><div class="chips">${chips('mini-chalkboard-stands chalk-markers adjustable-pedestal-stand digital-signage-display')}</div></div>
    <div class="cap card" data-in=".715" data-out=".785"><h2>Keep it cold.</h2><p>Ice sheets and an insulated bag carry you through a hot day and the delivery run after.</p><div class="chips">${chips('insulated-food-delivery-bag ice-pack-sheets')}</div></div>
    <div class="cap card" data-in=".825" data-out=".895"><h2>Still open.</h2><p>One bulb lights the table and keeps an eye on it. The pocket camera films the line.</p><div class="chips">${chips('lightbulb-camera pocket-camera')}</div></div>

    <div class="cap builder" id="builder" data-in=".945" data-out="2">
      <h2>Build yuh stall</h2>
      <div class="tabs" id="kitTabs" role="group" aria-label="Start from a kit">${kitTabs()}</div>
      <p class="hint" id="kitHint"></p>
      <div class="bits" id="bits" role="group" aria-label="Items on your stall">${bits()}</div>
      <div class="opts">
        <div role="group" aria-label="Table cover colour" class="sw" id="cloth">${cloths()}</div>
        <div class="seg" id="riser" role="group" aria-label="Riser finish"><button type="button" data-v="clear">Clear risers</button><button type="button" data-v="wood">Burnt wood</button></div>
        <div class="seg" id="time" role="group" aria-label="Time of day"><button type="button" data-v="day">Day</button><button type="button" data-v="night">Night</button></div>
      </div>
      <div class="total"><div><b id="sum"></b><small id="save"></small></div><button class="pill lime" id="addStall" type="button">Add stall to cart</button></div>
      <p class="fine">Table, string lights, treats and bear are for show.</p>
    </div>
    <div class="bar" aria-hidden="true"><i></i></div>
  </div>
  <span id="build" class="anchor"></span>
</section>

<section class="shop" id="shop">
  <div class="wrap"><h2>Everything for your pop-up</h2>
    <div class="filters" id="filters" role="group" aria-label="Filter products">${filters()}</div>
    <div class="grid" id="grid">${grid()}</div></div>
</section>

<section class="kits" id="kits">
  <div class="wrap"><h2>Pick yuh kit</h2><p class="lead">Three bundles, from your first market day to a full setup.</p><div class="kitrow" id="kitrow">${kits()}</div></div>
</section>

<section class="about" id="story-dl">
  <div class="wrap two">
    <figure><img src="/home3d/story-stall.webp" alt="Illustration of a pop-up market table: cupcakes and muffins in gold cups under clear domes, on dark wooden risers with chalkboard signs" loading="lazy" width="1400" height="1738"><figcaption>3D illustration</figcaption></figure>
    <div><h2>Cloud engineer by day. Artisan baker by passion.</h2>
      <p>Crown Crumb JA was born from Danielle Lawrence's love for baking and her frustration with the lack of quality pop-up supplies in Jamaica. As a cloud engineer she knew how to build systems; as a baker she knew what vendors actually needed.</p>
      <a class="pill pink" href="/about">Read Danielle's story</a></div>
  </div>
</section>

<section class="faq"><div class="wrap narrow"><h2>Questions</h2><div id="faq">${faq()}</div></div></section>
</main>

<dialog id="card" aria-labelledby="cardName"><button class="x" type="button" data-close aria-label="Close">&times;</button><div class="cardin" id="cardIn"></div></dialog>
<dialog id="menu" aria-labelledby="menuT"><button class="x" type="button" data-close aria-label="Close menu">&times;</button><h2 id="menuT">Menu</h2>
  <nav aria-label="All pages">${MENU.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav>
  <div class="money"><span>Show prices in</span><div id="currency"></div></div></dialog>
<div id="toast" role="status" aria-live="polite"></div>`;
