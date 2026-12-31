// The home page as one HTML string, built on the server from the shop's data.
//
// It is a string and not JSX on purpose: src/home3d/shop.ts and the 3D scene change this
// part of the page directly, so React must not manage it. Search engines get all of it.
// Everything that comes from data goes through esc().
import { faqItems } from '@/data/faq';
import { COVER_COLOURS } from '@/data/stall-options';
import { whatsappLink } from '@/lib/utils';
import { BY, CATEGORIES, KITS, PRODUCTS, SHORT, WA_MESSAGE, esc, hasRange, picture, price } from './catalogue';

const WA_ICON =
  '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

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
  <div class="navend"><a class="pill green" id="waBtn" href="${esc(whatsappLink(WA_MESSAGE))}" target="_blank" rel="noopener noreferrer" aria-label="Chat with Crown Crumb on WhatsApp (opens WhatsApp)">${WA_ICON}<span>WhatsApp</span></a><button class="pill" id="menuBtn" type="button" aria-haspopup="dialog">Menu</button><button class="pill lime" id="cartBtn" type="button">Cart <span id="cartN">0</span></button></div>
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
