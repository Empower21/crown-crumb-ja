import type { VendorEvent } from '@/types';

// Upcoming pop-up vendor opportunities across Jamaica.
//
// Curated by Danielle from the places Jamaican events actually live:
// Jamaica Tourism Board, JCDC, parish council Facebook pages, Instagram
// community accounts, church bulletins. Structured event platforms
// (Eventbrite, Meetup) miss most cultural programming on the island —
// this list is hand-maintained from those primary sources.
//
// When adding new events, include a `sourceUrl` so vendors can verify
// dates + booth availability directly with the host before registering.
//
// Recurring events (weekly / monthly) are expanded into one card per
// occurrence using the helpers below — see Kingston Night Market,
// Mosaic Saturday Market, Hope Gardens Last-Sunday Pop-Up, Kingston Dub
// Club Sunday Night, and Kingston Creative Art Walk.
//
// "Places" (Coronation Market, Cross Roads Market, the Ocho Rios /
// Mobay / Negril Craft Markets, etc.) are intentionally NOT in this
// file — they're permanent vendor locations, not scheduled events.

// --- recurrence helpers ---------------------------------------------------

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function weekly(
  base: Omit<VendorEvent, 'slug' | 'startDate'>,
  weekday: number, // 0=Sun, 1=Mon, ..., 6=Sat
  fromDate: string,
  toDate: string,
  slugPrefix: string,
): VendorEvent[] {
  const out: VendorEvent[] = [];
  const cursor = new Date(`${fromDate}T00:00:00Z`);
  const end = new Date(`${toDate}T00:00:00Z`);
  while (cursor.getUTCDay() !== weekday) cursor.setUTCDate(cursor.getUTCDate() + 1);
  while (cursor <= end) {
    const date = isoDate(cursor);
    out.push({ ...base, slug: `${slugPrefix}-${date}`, startDate: date });
    cursor.setUTCDate(cursor.getUTCDate() + 7);
  }
  return out;
}

function monthlyByWeekday(
  base: Omit<VendorEvent, 'slug' | 'startDate'>,
  weekday: number,
  ordinal: 1 | 2 | 3 | 4 | -1, // -1 = last occurrence in month
  fromMonth: string, // YYYY-MM
  toMonth: string, // YYYY-MM
  slugPrefix: string,
): VendorEvent[] {
  const out: VendorEvent[] = [];
  const [fromY, fromM] = fromMonth.split('-').map(Number);
  const [endY, endM] = toMonth.split('-').map(Number);
  let year = fromY;
  let month = fromM;
  while (year < endY || (year === endY && month <= endM)) {
    let date: Date;
    if (ordinal === -1) {
      date = new Date(Date.UTC(year, month, 0)); // last day of (year, month)
      while (date.getUTCDay() !== weekday) date.setUTCDate(date.getUTCDate() - 1);
    } else {
      date = new Date(Date.UTC(year, month - 1, 1));
      while (date.getUTCDay() !== weekday) date.setUTCDate(date.getUTCDate() + 1);
      date.setUTCDate(date.getUTCDate() + (ordinal - 1) * 7);
    }
    const dateStr = isoDate(date);
    out.push({ ...base, slug: `${slugPrefix}-${dateStr}`, startDate: dateStr });
    month++;
    if (month > 12) {
      month = 1;
      year++;
    }
  }
  return out;
}

// --- recurring event templates --------------------------------------------

const kingstonNightMarketTemplate: Omit<VendorEvent, 'slug' | 'startDate'> = {
  name: 'Kingston Night Market',
  category: 'pop-up-market',
  parish: 'St. Andrew',
  venue: '8 Hillcrest Avenue (The Post Office HQ)',
  description:
    'Tuesday-night artisan market focused on 100% Jamaican-made goods. Recurring weekly slot — small-batch baked items pair well with crafts and food trucks.',
  source: 'instagram',
  sourceLabel: '@knm.jamaica',
  sourceUrl: 'https://www.instagram.com/knm.jamaica/',
  vendorContact: 'DM @knm.jamaica or comment "VENDOR" for booth fee, requirements, and weekly calendar',
  vendorFee: null,
  confirmed: true,
  tags: ['weekly', 'tuesday', 'artisan', 'jamaican-made'],
};

const mosaicSaturdayTemplate: Omit<VendorEvent, 'slug' | 'startDate'> = {
  name: 'Mosaic Saturday Market',
  category: 'pop-up-market',
  parish: 'St. Andrew',
  venue: 'Jamaica Society for the Blind, 111 1/2 Old Hope Road, Liguanea',
  description:
    'Every-Saturday artisan market on JSB grounds, 10am – 6pm. Active vendor call — DM organiser for application form, table options, and category rules.',
  source: 'instagram',
  sourceLabel: 'Mosaic Saturday Market vendor call',
  sourceUrl: 'https://www.instagram.com/p/DXKA3OjEbgI/',
  vendorContact: 'DM Mosaic on Instagram for vendor application + table/electricity options',
  vendorFee: null,
  confirmed: true,
  tags: ['weekly', 'saturday', 'liguanea', 'artisan'],
};

const hopeGardensLastSundayTemplate: Omit<VendorEvent, 'slug' | 'startDate'> = {
  name: 'Hope Gardens Last-Sunday Pop-Up',
  category: 'pop-up-market',
  parish: 'St. Andrew',
  venue: 'Hope Gardens (Royal Botanic Gardens)',
  description:
    "Monthly family pop-up at Hope Gardens — last Sunday of every month. Food, art, and kids' activities. Recurring slot worth standing in for steady Kingston/St. Andrew exposure.",
  source: 'community',
  sourceLabel: 'Royal Botanic Gardens, Hope',
  sourceUrl: 'https://hrbg.org.jm/',
  vendorContact: 'sales@hrbg.org.jm | 876-927-1257 — ask for approved market promoters',
  vendorFee: null,
  confirmed: true,
  tags: ['monthly', 'last-sunday', 'family', 'recurring'],
};

const kingstonDubClubTemplate: Omit<VendorEvent, 'slug' | 'startDate'> = {
  name: 'Kingston Dub Club Sunday Night',
  category: 'music-festival',
  parish: 'St. Andrew',
  venue: '7B Skyline Drive, Kingston',
  description:
    'Weekly Sunday-night reggae / dub session, 5pm – midnight. Strong tourist + local crowd. Vending requires direct approval — call/email/DM the venue.',
  source: 'instagram',
  sourceLabel: '@kingstondubclub',
  sourceUrl: 'https://www.instagram.com/kingstondubclub/',
  vendorContact: '876-815-1184 | sholintemple@gmail.com',
  vendorFee: null,
  confirmed: false,
  tags: ['weekly', 'sunday', 'music', 'tourist'],
};

const kingstonCreativeArtWalkTemplate: Omit<VendorEvent, 'slug' | 'startDate'> = {
  name: 'Kingston Creative Art Walk',
  category: 'craft-fair',
  parish: 'Kingston',
  venue: 'Water Lane, Downtown Kingston',
  description:
    'Monthly art walk turning downtown Kingston into an open-air gallery. Pop-up vendors line the lanes — baked goods, crafts, art, and jewellery. High foot traffic, tourist & local mix.',
  source: 'instagram',
  sourceLabel: '@kingstoncreativeja',
  sourceUrl: 'https://www.instagram.com/kingstoncreativeja/',
  vendorContact: 'DM @kingstoncreativeja or email hello@kingstoncreative.org',
  vendorFee: 3500,
  confirmed: true,
  tags: ['downtown', 'monthly', 'tourist-heavy', 'first-sunday'],
};

// --- one-off events (specific dates) --------------------------------------

const oneOffEvents: VendorEvent[] = [
  // === Pre-existing curator entries (Danielle's originals) — DO NOT MODIFY ===
  {
    slug: 'kingston-creative-art-walk-may-2026',
    name: 'Kingston Creative Art Walk',
    category: 'craft-fair',
    startDate: '2026-05-03',
    parish: 'Kingston',
    venue: 'Water Lane, Downtown Kingston',
    description:
      'Monthly art walk turning downtown Kingston into an open-air gallery. Pop-up vendors line the lanes — baked goods, crafts, art, and jewellery. High foot traffic, tourist & local mix.',
    source: 'instagram',
    sourceLabel: '@kingstoncreativeja',
    sourceUrl: 'https://www.instagram.com/kingstoncreativeja/',
    vendorContact: 'DM @kingstoncreativeja or email hello@kingstoncreative.org',
    registrationDeadline: '2026-04-25',
    vendorFee: 3500,
    confirmed: true,
    tags: ['downtown', 'monthly', 'tourist-heavy', 'first-sunday'],
  },
  {
    slug: 'devon-house-i-scream-fest-may-2026',
    name: 'Devon House I-Scream Vendor Village',
    category: 'food-expo',
    startDate: '2026-05-10',
    parish: 'St. Andrew',
    venue: 'Devon House, Hope Road',
    description:
      "Mother's Day vendor village at Devon House. Ice cream pairs well with baked goods — cupcakes, cookies, and petit fours move fast. Booth spaces limited.",
    source: 'tourism-board',
    sourceLabel: 'Jamaica Tourism Board events calendar',
    sourceUrl: 'https://www.visitjamaica.com/events/',
    vendorContact: 'events@devonhousejamaica.com | 876-929-6602',
    registrationDeadline: '2026-04-30',
    vendorFee: 8500,
    confirmed: true,
    tags: ['mothers-day', 'family', 'tourist-heavy', 'premium-spot'],
  },
  {
    slug: 'spanish-town-heritage-market-may-2026',
    name: 'Spanish Town Heritage Market',
    category: 'cultural-festival',
    startDate: '2026-05-17',
    parish: 'St. Catherine',
    venue: 'Emancipation Square, Spanish Town',
    description:
      "Heritage-themed market celebrating Spanish Town's colonial history. Vendors encouraged to showcase Jamaican heritage foods and crafts. Strong parish council support.",
    source: 'parish-council',
    sourceLabel: 'St. Catherine Municipal Corporation',
    sourceUrl: 'https://www.facebook.com/StCathMuniCorp',
    vendorContact: 'Call 876-984-2200 ext. 2245 — ask for Culture Officer',
    registrationDeadline: '2026-05-05',
    vendorFee: 2500,
    confirmed: true,
    tags: ['heritage', 'free-admission', 'family-friendly'],
  },
  {
    slug: 'mobay-summer-fest-june-2026',
    name: 'Montego Bay Summer Food Festival',
    category: 'food-expo',
    startDate: '2026-06-06',
    endDate: '2026-06-07',
    parish: 'St. James',
    venue: 'Aqueduct, Rose Hall',
    description:
      'Two-day food festival drawing cruise passengers and locals. Vendor applications through JTB Western office. Strongest audience for premium-priced pastries and plated desserts.',
    source: 'tourism-board',
    sourceLabel: 'JTB Montego Bay Office',
    sourceUrl: 'https://www.visitjamaica.com/events/',
    vendorContact: 'jtbwest@visitjamaica.com | 876-952-4425',
    registrationDeadline: '2026-05-15',
    vendorFee: 15000,
    confirmed: true,
    tags: ['tourist-heavy', 'cruise', 'two-day', 'premium'],
  },
  {
    slug: 'portland-jerk-festival-july-2026',
    name: 'Portland Jerk Festival — Vendor Village',
    category: 'cultural-festival',
    startDate: '2026-07-05',
    parish: 'Portland',
    venue: 'Folly Ruins, Port Antonio',
    description:
      'Annual jerk festival — the sweet side of the food vendor row (drinks, cakes, ice cream) does huge numbers. Apply through JCDC Portland or directly with the festival committee.',
    source: 'jcdc',
    sourceLabel: 'Jamaica Cultural Development Commission — Portland',
    sourceUrl: 'https://www.jcdc.gov.jm',
    vendorContact: 'jcdc.portland@jcdc.gov.jm | 876-993-2298',
    registrationDeadline: '2026-06-01',
    vendorFee: 12000,
    confirmed: true,
    tags: ['cultural', 'tourist-heavy', 'music', 'annual'],
  },
  {
    slug: 'emancipation-heritage-expo-july-2026',
    name: 'Emancipation Heritage Expo',
    category: 'cultural-festival',
    startDate: '2026-07-31',
    endDate: '2026-08-01',
    parish: 'Kingston',
    venue: 'Emancipation Park, New Kingston',
    description:
      'Emancipation Day weekend — heritage crafts, foods, and vendor booths. Government-sponsored, strong media coverage. Vendor fee is subsidised.',
    source: 'jcdc',
    sourceLabel: 'Jamaica Cultural Development Commission',
    sourceUrl: 'https://www.jcdc.gov.jm',
    vendorContact: 'info@jcdc.gov.jm | 876-926-5726',
    registrationDeadline: '2026-07-10',
    vendorFee: 5000,
    confirmed: true,
    tags: ['heritage', 'holiday', 'subsidised', 'government-hosted'],
  },
  {
    slug: 'independence-village-august-2026',
    name: 'Independence Village — Vendor Marketplace',
    category: 'cultural-festival',
    startDate: '2026-08-06',
    parish: 'Kingston',
    venue: 'Ranny Williams Entertainment Centre',
    description:
      'Independence Day flagship event. Huge foot traffic, mix of patriotic buyers and out-of-town visitors. Apply early — booth spaces are competitive and go first-come.',
    source: 'jcdc',
    sourceLabel: 'JCDC Independence Secretariat',
    sourceUrl: 'https://www.jcdc.gov.jm',
    vendorContact: 'independence@jcdc.gov.jm',
    registrationDeadline: '2026-07-01',
    vendorFee: 7500,
    confirmed: true,
    tags: ['independence', 'flagship', 'highly-competitive', 'heritage'],
  },
  {
    slug: 'mandeville-farmers-august-2026',
    name: 'Mandeville Farmers Market (Monthly)',
    category: 'farmers-market',
    startDate: '2026-08-15',
    parish: 'Manchester',
    venue: 'Mandeville Hotel grounds',
    description:
      'Mid-month farmers market with a growing baked goods corner. Loyal local audience, lower vendor fees than coastal events. Good testing ground for new recipes.',
    source: 'community',
    sourceLabel: 'Mandeville Farmers Market Facebook group',
    sourceUrl: 'https://www.facebook.com/groups/mandevillefarmers',
    vendorContact: 'DM admin on FB group',
    vendorFee: 1500,
    confirmed: false,
    tags: ['monthly', 'farmers', 'central-jamaica', 'low-fee'],
  },
  {
    slug: 'negril-beach-fest-september-2026',
    name: 'Negril Beach Vendor Village',
    category: 'pop-up-market',
    startDate: '2026-09-12',
    parish: 'Westmoreland',
    venue: 'Seven Mile Beach boardwalk',
    description:
      'End-of-summer beach vendor village. Tourist-heavy — pair small-batch items with grab-and-go packaging. Canopy tents required (no shade provided).',
    source: 'tourism-board',
    sourceLabel: 'JTB Western + Negril Chamber of Commerce',
    sourceUrl: 'https://www.negrilchamber.com',
    vendorContact: 'events@negrilchamber.com | 876-957-4067',
    registrationDeadline: '2026-08-20',
    vendorFee: 10000,
    confirmed: false,
    tags: ['beach', 'tourist', 'canopy-required', 'western'],
  },
  {
    slug: 'harmony-hall-craft-october-2026',
    name: 'Harmony Hall Annual Craft Fair',
    category: 'craft-fair',
    startDate: '2026-10-18',
    parish: 'St. Mary',
    venue: 'Harmony Hall, Tower Isle',
    description:
      'Premium craft fair with curated vendor list — high spend, boutique audience. Baked goods positioned as artisan gifting. Application requires samples.',
    source: 'instagram',
    sourceLabel: '@harmonyhalljamaica',
    sourceUrl: 'https://www.instagram.com/harmonyhalljamaica/',
    vendorContact: 'harmonyhalljamaica@gmail.com',
    registrationDeadline: '2026-09-15',
    vendorFee: 9500,
    confirmed: false,
    tags: ['premium', 'boutique', 'sample-required', 'gifting'],
  },
  {
    slug: 'christmas-in-may-pen-november-2026',
    name: 'Christmas in May Pen — Vendor Fair',
    category: 'holiday-market',
    startDate: '2026-11-28',
    parish: 'Clarendon',
    venue: 'May Pen Civic Centre',
    description:
      "Kick-off for Clarendon's Christmas shopping season. Strong repeat-customer base. Register through the parish council — first-come allocation.",
    source: 'parish-council',
    sourceLabel: 'Clarendon Municipal Corporation',
    sourceUrl: 'https://www.facebook.com/ClarendonMC',
    vendorContact: 'Call 876-986-2243 — Culture & Events desk',
    registrationDeadline: '2026-11-10',
    vendorFee: 3000,
    confirmed: false,
    tags: ['christmas', 'local', 'repeat-customers'],
  },
  {
    slug: 'devon-house-christmas-december-2026',
    name: 'Devon House Christmas Village',
    category: 'holiday-market',
    startDate: '2026-12-12',
    endDate: '2026-12-14',
    parish: 'St. Andrew',
    venue: 'Devon House, Hope Road',
    description:
      'Three-day Christmas vendor village at Devon House — THE Kingston December event for gifting-priced baked goods. Highest booth fee on the calendar, highest sell-through too.',
    source: 'tourism-board',
    sourceLabel: 'Devon House + JTB',
    sourceUrl: 'https://www.visitjamaica.com/events/',
    vendorContact: 'events@devonhousejamaica.com | 876-929-6602',
    registrationDeadline: '2026-11-01',
    vendorFee: 25000,
    confirmed: true,
    tags: ['christmas', 'flagship', 'three-day', 'premium', 'tourist-heavy'],
  },
  {
    slug: 'grand-market-kingston-december-2026',
    name: 'Grand Market Kingston (Christmas Eve)',
    category: 'holiday-market',
    startDate: '2026-12-24',
    parish: 'Kingston',
    venue: 'Half Way Tree + Cross Roads + Downtown',
    description:
      'The traditional Jamaican Christmas Eve market — all-night trading. Street vending permits via KSAMC. High volume, low unit price — bulk packaging matters.',
    source: 'parish-council',
    sourceLabel: 'Kingston & St. Andrew Municipal Corporation',
    sourceUrl: 'https://www.ksamc.gov.jm',
    vendorContact: 'permits@ksamc.gov.jm | 876-922-0022',
    registrationDeadline: '2026-12-05',
    vendorFee: 2000,
    confirmed: true,
    tags: ['christmas-eve', 'all-night', 'traditional', 'permit-required'],
  },

  // === Newly added one-off events from jamaica_vendor_opportunities_2026.xlsx ===
  {
    slug: 'jcdc-culinary-showcase-may-2026',
    name: 'JCDC Culinary Arts Showcase — Western/North-East',
    category: 'cultural-festival',
    startDate: '2026-05-21',
    parish: 'St. Mary',
    venue: 'Anglican Church Hall, Port Maria',
    description:
      'JCDC regional culinary competition covering Westmoreland, Hanover, St. James, Trelawny, St. Ann, St. Mary, and Portland. Strong networking value with judges, ministry contacts, and parish food entrepreneurs — confirm vending permissions before showing up with product.',
    source: 'jcdc',
    sourceLabel: 'Jamaica Cultural Development Commission',
    sourceUrl: 'https://jcdc.gov.jm/',
    vendorContact: 'business@jcdc.gov.jm | info@jcdc.gov.jm | 876-926-5726',
    vendorFee: null,
    confirmed: false,
    tags: ['culinary', 'jcdc', 'networking', 'competition'],
  },
  {
    slug: 'jaaa-junior-senior-championships-june-2026',
    name: 'JAAA Junior & Senior Championships',
    category: 'expo-trade',
    startDate: '2026-06-18',
    endDate: '2026-06-21',
    parish: 'Kingston',
    venue: 'National Stadium, Kingston',
    description:
      'Annual track & field championships at the National Stadium. Concession-only vendor access likely; venue / event operations approval required.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'JAAA official channels / Independence Park / venue concession manager',
    vendorFee: null,
    confirmed: false,
    tags: ['sports', 'concession-only', 'national-stadium'],
  },
  {
    slug: 'jamaica-inn-backgammon-june-2026',
    name: 'Jamaica Inn Backgammon Tournament',
    category: 'expo-trade',
    startDate: '2026-06-19',
    endDate: '2026-06-21',
    parish: 'St. Ann',
    venue: 'Jamaica Inn, Ocho Rios',
    description:
      'Annual private hotel tournament. Vendor opportunity is limited — best suited to sponsor gift bags, artisan tables, or curated vendor placements via the hotel events team.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Jamaica Inn official contact',
    vendorFee: null,
    confirmed: false,
    tags: ['private', 'hotel', 'sponsor-only'],
  },
  {
    slug: 'kingston-kitchen-july-2026',
    name: 'Kingston Kitchen 2026',
    category: 'food-expo',
    startDate: '2026-07-04',
    parish: 'St. Andrew',
    venue: 'Hope Gardens',
    description:
      'Annual culinary event at Hope Gardens with an open Become A Vendor application path. Strong fit for premium baked goods — paid-attendance Kingston food crowd, plated-dessert price point lands well.',
    source: 'other',
    sourceLabel: 'Kingston Kitchen official site',
    sourceUrl: 'https://kgnkitchen.com/',
    vendorContact: 'Apply via "Become A Vendor" link on kgnkitchen.com',
    vendorFee: null,
    confirmed: true,
    tags: ['annual', 'culinary', 'paid-event', 'kingston'],
  },
  {
    slug: 'reggae-sumfest-july-2026',
    name: 'Reggae Sumfest — Vendor Village',
    category: 'music-festival',
    startDate: '2026-07-12',
    endDate: '2026-07-18',
    parish: 'St. Ann',
    venue: 'Plantation Cove',
    description:
      "Jamaica's flagship reggae festival — week-long programming with food, merch, and craft vendors. Application is portal-based via the official site. Tourist-heavy peak nights, premium pricing absorbs well.",
    source: 'other',
    sourceLabel: 'Reggae Sumfest application portal',
    sourceUrl: 'https://reggaesumfest.com/',
    vendorContact: 'Create vendor application at reggaesumfest.com/account?tab=track',
    vendorFee: null,
    confirmed: true,
    tags: ['music-festival', 'flagship', 'tourist-heavy', 'multi-day'],
  },
  {
    slug: 'dream-weekend-july-2026',
    name: 'Dream Weekend',
    category: 'music-festival',
    startDate: '2026-07-30',
    endDate: '2026-08-03',
    parish: 'Westmoreland',
    venue: 'Negril (venues vary)',
    description:
      'Annual Independence-week party series. Vendor access is typically sponsor / partner-led — direct inquiry needed for vendor village, brand activation, merchandise, food/beverage allowances.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Dream Entertainment / promoters via official site & socials',
    vendorFee: null,
    confirmed: false,
    tags: ['party-series', 'sponsor-led', 'negril', 'independence-week'],
  },
  {
    slug: 'mobay-jerk-food-festival-august-2026',
    name: 'Mobay Jerk & Food Festival',
    category: 'food-expo',
    startDate: '2026-08-01',
    parish: 'St. James',
    venue: 'Catherine Hall Entertainment Complex',
    description:
      'Annual jerk and food festival in Montego Bay. Sweet vendors round out the savoury jerk row well — cakes, pastries, and cold drinks move quickly. Vendor pack not yet published; DM the official page for the 2026 application.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Contact Mobay Jerk Festival official channels for vendor pack and health permit requirements',
    vendorFee: null,
    confirmed: false,
    tags: ['food', 'jerk', 'mobay', 'tourist-heavy'],
  },
  {
    slug: 'denbigh-agricultural-show-august-2026',
    name: 'Denbigh Agricultural, Industrial & Food Show',
    category: 'expo-trade',
    startDate: '2026-08-01',
    endDate: '2026-08-03',
    parish: 'Clarendon',
    venue: 'Denbigh Showground, May Pen',
    description:
      "Jamaica's largest agricultural show — 50 acres of indoor/outdoor exhibit space across the Independence weekend. Strong fit for value-added baked goods using local produce. Booth fees tiered by exhibitor category — apply early through JAS.",
    source: 'other',
    sourceLabel: 'Jamaica Agricultural Society (JAS)',
    sourceUrl: 'https://jas.gov.jm/Exhibitors.html',
    vendorContact: 'adminjas114@gmail.com | 876-922-0610',
    registrationDeadline: '2026-07-22',
    vendorFee: null,
    confirmed: true,
    tags: ['agriculture', 'flagship', 'three-day', 'independence-weekend'],
  },
  {
    slug: 'best-weekend-ever-august-2026',
    name: 'Best Weekend Ever',
    category: 'music-festival',
    startDate: '2026-08-06',
    endDate: '2026-08-10',
    parish: 'St. Ann',
    venue: 'Ocho Rios (venues vary)',
    description:
      'Annual Independence-weekend party series in Ocho Rios. Possible merch / beauty / lifestyle vendor placements; food access may be restricted.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Best Weekend Ever promoters via official site & socials',
    vendorFee: null,
    confirmed: false,
    tags: ['party-series', 'sponsor-led', 'ocho-rios', 'independence-week'],
  },
  {
    slug: 'animecom-fest-august-2026',
    name: 'AnimeCom Fest 2026',
    category: 'expo-trade',
    startDate: '2026-08-15',
    endDate: '2026-08-16',
    parish: 'Kingston',
    venue: 'National Arena, Kingston',
    description:
      'Anime and pop-culture convention with a creative market floor. Niche but high-conversion audience for character-themed cookies, cupcakes, and gift bundles. Final booth registration phase closes June 25.',
    source: 'other',
    sourceLabel: 'AnimeCom Fest official site',
    sourceUrl: 'https://www.animecomfest.com/exhibit-1',
    vendorContact: 'registration@animecomfest.com | info@animecomfest.com | 876-233-3610',
    registrationDeadline: '2026-06-25',
    vendorFee: null,
    confirmed: true,
    tags: ['convention', 'pop-culture', 'creative-market', 'niche'],
  },
  {
    slug: 'amalgamation-global-gala-august-2026',
    name: 'Amalgamation: The Global Gala',
    category: 'cultural-festival',
    startDate: '2026-08-28',
    endDate: '2026-08-30',
    parish: 'Kingston',
    venue: 'Kingston (venue TBC)',
    description:
      'Annual cultural / music gala. Likely sponsor / partner activation rather than open vendor table — contact promoter for brand activation or marketplace availability.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Event promoters via official channels',
    vendorFee: null,
    confirmed: false,
    tags: ['gala', 'sponsor-led', 'kingston'],
  },
  {
    slug: 'jamaica-bridal-expo-september-2026',
    name: 'Jamaica Bridal Expo — Kingston Edition',
    category: 'expo-trade',
    startDate: '2026-09-13',
    parish: 'Kingston',
    venue: 'Kingston (venue TBC)',
    description:
      'Annual wedding & lifestyle expo. Wedding cakes, dessert tables, and gift packaging are headline categories — direct fit for premium baked goods and custom orders. Booth access reportedly around JA$20,000; verify via the official exhibitor form.',
    source: 'other',
    sourceLabel: 'Jamaica Bridal Expo',
    sourceUrl: 'https://www.jamaicabridalexpo.com/',
    vendorContact: 'info@jamaicabridalexpo.com | 876-376-1778 | exhibitor form: form.jotform.com/213607600371851',
    vendorFee: 20000,
    confirmed: true,
    tags: ['wedding', 'expo', 'lifestyle', 'cakes'],
  },
  {
    slug: 'port-royal-pirates-festival-october-2026',
    name: 'Kingston Pirates Week / Port Royal Pirates Festival',
    category: 'cultural-festival',
    startDate: '2026-10-01',
    endDate: '2026-10-31',
    parish: 'Kingston',
    venue: 'Port Royal',
    description:
      'Annual Port Royal heritage festival. Official vendor page invites food vendors, artisans, small merchants, and craftspersons. Confirm exact 2026 dates via the registration form.',
    source: 'other',
    sourceLabel: 'Kingston Pirates Week official site',
    sourceUrl: 'https://kingstonpiratesweek.com/vendors/',
    vendorContact: 'Apply via vendor registration page on kingstonpiratesweek.com',
    vendorFee: null,
    confirmed: false,
    tags: ['heritage', 'port-royal', 'food', 'craft'],
  },
  {
    slug: 'caribbean-week-of-agriculture-october-2026',
    name: 'Caribbean Week of Agriculture 2026 — Jamaica Host',
    category: 'expo-trade',
    startDate: '2026-10-01',
    endDate: '2026-10-31',
    parish: 'Kingston',
    venue: 'Jamaica (venue TBD)',
    description:
      'Jamaica hosts the 20th Caribbean Week of Agriculture in 2026. Potential regional agri-business exhibit / vendor opportunity — monitor CARICOM and Ministry announcements for exact dates and exhibitor packages.',
    source: 'other',
    sourceLabel: 'CARICOM',
    sourceUrl: 'https://caricom.org/jamaica-to-host-caribbean-week-of-agriculture-2026/',
    vendorContact: 'CARICOM / Ministry of Agriculture, Fisheries & Mining contacts',
    vendorFee: null,
    confirmed: false,
    tags: ['agriculture', 'regional', 'caricom', 'monitor'],
  },
  {
    slug: 'ocho-rios-seafood-festival-october-2026',
    name: 'Ocho Rios Seafood Festival',
    category: 'food-expo',
    startDate: '2026-10-01',
    endDate: '2026-10-31',
    parish: 'St. Ann',
    venue: 'Ocho Rios (venue varies)',
    description:
      'Annual seafood / food festival monitor item. 2026 occurrence not yet verified — DM official promoter pages and parish tourism contacts for vendor forms and fees.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/',
    vendorContact: 'Local promoters / parish tourism stakeholders',
    vendorFee: null,
    confirmed: false,
    tags: ['seafood', 'monitor', 'st-ann'],
  },
  {
    slug: 'heroes-weekend-parties-october-2026',
    name: 'Heroes Weekend Parties',
    category: 'music-festival',
    startDate: '2026-10-16',
    endDate: '2026-10-19',
    parish: 'Kingston',
    venue: 'Venues vary (islandwide)',
    description:
      'Holiday-weekend party series across multiple parishes. No unified vendor registration — identify specific promoters and ask about activation / vendor booths.',
    source: 'other',
    sourceLabel: 'General party-series listing',
    vendorContact: 'Promoter-by-promoter inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['party-series', 'holiday', 'islandwide'],
  },
  {
    slug: 'maroon-jerk-fest-october-2026',
    name: 'Maroon Jerk Fest 2026',
    category: 'cultural-festival',
    startDate: '2026-10-17',
    parish: 'Portland',
    venue: 'Katawud Village, Ginger House, Rio Grande Valley',
    description:
      'Community festival blending Maroon jerk fusion cuisine with crafts, nature, and a Farmers Market component. Smaller than the Portland Jerk Festival — better fit for artisan baked goods with cultural framing.',
    source: 'community',
    sourceLabel: 'Katawud Village event page',
    sourceUrl: 'https://www.katawudvillage.com/event-details/maroon-jerk-fest-2026',
    vendorContact: 'info@katawudvillage.com | 876-565-7900',
    vendorFee: null,
    confirmed: true,
    tags: ['cultural', 'maroon', 'farmers-market', 'community'],
  },
  {
    slug: 'treasure-beach-food-rum-reggae-november-2026',
    name: 'Treasure Beach Food, Rum & Reggae Festival',
    category: 'food-expo',
    startDate: '2026-11-06',
    endDate: '2026-11-08',
    parish: 'St. Elizabeth',
    venue: 'Treasure Beach',
    description:
      'Three-day south-coast festival blending food, rum, and live reggae. Boutique tourist-and-expat audience absorbs premium pricing well. Vendor pack not yet published — reach out via festival socials.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Contact festival promoters via official social channels for vendor package and deadlines',
    vendorFee: null,
    confirmed: false,
    tags: ['food', 'south-coast', 'three-day', 'tourist-heavy', 'premium'],
  },
  {
    slug: 'welcome-to-jamrock-cruise-november-2026',
    name: 'Welcome to Jamrock Reggae Cruise',
    category: 'music-festival',
    startDate: '2026-11-11',
    endDate: '2026-11-16',
    parish: 'Trelawny',
    venue: 'Cruise ship / Jamaica port',
    description:
      'Annual reggae cruise event. Vendor access likely curated / sponsor-based — contact the organiser for official merchandise, vendor, or brand activation opportunities.',
    source: 'other',
    sourceLabel: 'Welcome to Jamrock Cruise',
    vendorContact: 'Jamrock Cruise promoters via official website / social inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['cruise', 'sponsor-led', 'reggae'],
  },
  {
    slug: 'annie-revenge-golf-november-2026',
    name: "Jamaica Pro Am Annie's Revenge Golf Invitational",
    category: 'expo-trade',
    startDate: '2026-11-18',
    endDate: '2026-11-22',
    parish: 'St. James',
    venue: 'Montego Bay golf venue (TBC)',
    description:
      'Annual golf invitational. Sponsor / gift-vendor opportunity rather than open marketplace — contact the tournament or resort venue for sponsor table or welcome-bag options.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Tournament organiser / venue direct inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['sports', 'golf', 'sponsor-only', 'mobay'],
  },
  {
    slug: 'mouttet-mile-december-2026',
    name: 'Mouttet Mile',
    category: 'expo-trade',
    startDate: '2026-12-05',
    parish: 'St. Catherine',
    venue: 'Caymanas Park',
    description:
      'Annual horse-racing day at Caymanas Park. May suit food, fashion, or lifestyle pop-ups if allowed — contact event team for concession / vendor or sponsor marketplace packages.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Caymanas Park / event organiser direct inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['sports', 'horse-racing', 'lifestyle'],
  },
  {
    slug: 'reggae-marathon-december-2026',
    name: 'Reggae Marathon',
    category: 'expo-trade',
    startDate: '2026-12-06',
    parish: 'Westmoreland',
    venue: 'Negril (race expo + start/finish TBC)',
    description:
      'Annual marathon with race expo. Potential expo / vendor opportunity for wellness, fitness, or food brands — contact organiser for booth options and deadline.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Reggae Marathon organisers via official website / socials',
    vendorFee: null,
    confirmed: false,
    tags: ['sports', 'marathon', 'expo', 'wellness'],
  },
  {
    slug: 'accompong-maroon-festival-january-2027',
    name: 'Accompong Maroon Festival 2027',
    category: 'cultural-festival',
    startDate: '2027-01-05',
    endDate: '2027-01-06',
    parish: 'St. Elizabeth',
    venue: 'Accompong Village, Cockpit Country',
    description:
      'Annual Maroon heritage festival celebrated every January 6 — high cultural-tourism draw. Vending requires direct community approval (Accompong representatives + Maroon Fest committee). Coordinate access well in advance.',
    source: 'community',
    sourceLabel: 'Maroon Fest Jamaica',
    sourceUrl: 'https://maroonfestja.com/contact',
    vendorContact: 'info@stateofaccompong.org | 876-534-2998 | information@kepdltd.com',
    registrationDeadline: '2026-12-01',
    vendorFee: null,
    confirmed: true,
    tags: ['heritage', 'maroon', 'cockpit-country', 'community-approved'],
  },
  {
    slug: 'jam-in-the-sand-january-2027',
    name: 'Jam in the Sand 13',
    category: 'music-festival',
    startDate: '2027-01-12',
    endDate: '2027-01-16',
    parish: 'St. James',
    venue: 'Jewel Paradise Cove / resort venue (verify)',
    description:
      'Annual destination music festival. Vendor access likely restricted / resort-controlled — contact organiser for pop-up, merch, sponsor, or artisan options.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Jam in the Sand organiser / resort direct inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['destination', 'resort', 'sponsor-led'],
  },
  {
    slug: 'rebel-salute-january-2027',
    name: 'Rebel Salute 2027',
    category: 'music-festival',
    startDate: '2027-01-15',
    endDate: '2027-01-17',
    parish: 'St. Ann',
    venue: 'Plantation Cove / Priory (historical)',
    description:
      'Annual reggae / cultural festival with food, merch, and community vendor categories. 2026 Jamaica staging was cancelled — track the 2027 cycle via official channels.',
    source: 'other',
    sourceLabel: 'Rebel Salute Foundation',
    sourceUrl: 'https://www.rebelsalutejamaica.com/rebel-salute-foundation-2/',
    vendorContact: 'Rebel Salute organiser via official website / socials',
    vendorFee: null,
    confirmed: false,
    tags: ['reggae', 'cultural', 'food', 'community'],
  },
  {
    slug: 'island-exodus-january-2027',
    name: "Gov't Mule's Island Exodus",
    category: 'music-festival',
    startDate: '2027-01-17',
    endDate: '2027-01-21',
    parish: 'St. James',
    venue: 'Resort venue, Montego Bay (verify)',
    description:
      'Annual destination music event. Vendor access likely restricted / resort-controlled — contact event producer / resort about merchandise, artisan pop-up, sponsor booth, or guest-market opportunities.',
    source: 'tourism-board',
    sourceLabel: 'Visit Jamaica events calendar',
    sourceUrl: 'https://www.visitjamaica.com/blog/post/events-happening-in-jamaica/',
    vendorContact: 'Event producer / resort direct inquiry',
    vendorFee: null,
    confirmed: false,
    tags: ['destination', 'resort', 'sponsor-led'],
  },
];

// --- exported events array ------------------------------------------------

export const events: VendorEvent[] = [
  ...oneOffEvents,
  ...weekly(kingstonNightMarketTemplate, 2, '2026-05-05', '2026-12-29', 'kingston-night-market'),
  ...weekly(mosaicSaturdayTemplate, 6, '2026-05-09', '2026-12-26', 'mosaic-saturday'),
  ...monthlyByWeekday(hopeGardensLastSundayTemplate, 0, -1, '2026-05', '2027-01', 'hope-gardens-last-sunday'),
  ...weekly(kingstonDubClubTemplate, 0, '2026-05-10', '2027-01-25', 'kingston-dub-club'),
  // Kingston Creative Art Walk: pre-existing May 3 entry above + future first-Sundays here
  ...monthlyByWeekday(kingstonCreativeArtWalkTemplate, 0, 1, '2026-06', '2027-01', 'kingston-creative-art-walk'),
];

// --- helpers --------------------------------------------------------------

export function getUpcomingEvents(fromDate = new Date()): VendorEvent[] {
  const today = fromDate.toISOString().slice(0, 10);
  return events
    .filter((e) => (e.endDate ?? e.startDate) >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getEventBySlug(slug: string): VendorEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export function groupEventsByMonth(list: VendorEvent[]): Map<string, VendorEvent[]> {
  const groups = new Map<string, VendorEvent[]>();
  for (const event of list) {
    const monthKey = event.startDate.slice(0, 7); // YYYY-MM
    const existing = groups.get(monthKey) ?? [];
    existing.push(event);
    groups.set(monthKey, existing);
  }
  return groups;
}
