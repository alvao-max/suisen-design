/* ─────────────────────────────────────────────
   SUISEN — shop data, pages & animations

   TO ADD A DESIGN: copy one { … } block inside PRODUCTS below, change its
   values, and put its photos in assets/img/. Everything else — the menu,
   New in, category pages, search, the product page and the bag — picks it
   up automatically. The first product in the list is shown first.
   ───────────────────────────────────────────── */

const SHOP = { currency: 'EUR', locale: 'en-IE' };

// Categories shown in the menu. Each has its own page at #<id>.
const CATEGORIES = [
  { id: 'silk-modal', name: 'Silk modal', jp: 'シルクモダール' }, // jp: the Japanese word shown above the title
  { id: 'knit', name: 'Knit', jp: 'ニット' },
  { id: 'bamboo', name: 'Bamboo', jp: 'バンブー' },
  { id: 'jewellery', name: 'Jewellery', jp: 'ジュエリー' },
];

// Collections shown under "Collections" in the menu. Each has its own page at #<id>.
// To add one, add a line here and set collection: '<id>' on its products. The first is listed first.
const COLLECTIONS = [
  { id: 'collection-2027', name: '2027 Collection', jp: 'コレクション' },
];

const PRODUCTS = [
  {
    slug: 'ume',
    name: 'Ume',
    jp: '梅',
    category: 'silk-modal',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A satin mini with a high boat neckline and short cap sleeves. From the front, covered and clean. From behind, a deep scooped open back.',
    details: [
      { title: 'Details', text: 'Boat neckline · Cap sleeves · Deep scooped open back · Mini length.' },
    ],
    colors: [
      {
        id: 'mulberry',
        name: 'Mulberry',
        hex: '#5c3a45',
        images: [
          { src: 'assets/img/tsuki-plum-front.webp', alt: 'Ume dress in Mulberry, front' },
          { src: 'assets/img/tsuki-plum-back.webp', alt: 'Ume dress in Mulberry, open back' },
          { src: 'assets/img/ume-detail-neck.webp', alt: 'Ume dress, close-up of the boat neckline and cap sleeve' },
          { src: 'assets/img/ume-detail-drape.webp', alt: 'Ume dress, close-up of the draped satin at the waist' },
          { src: 'assets/img/ume-detail-back.webp', alt: 'Ume dress, close-up of the scooped open back' },
        ],
      },
    ],
  },
  {
    slug: 'kiku',
    name: 'Kiku',
    jp: '菊',
    category: 'knit',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A sleeveless knitted column dress with a high round neck. A row of buttons runs down the front between small keyhole openings, and a high slit opens the skirt at one side. From behind, a racer back frames a teardrop opening.',
    details: [
      { title: 'Details', text: 'Open-work knit · High round neck · Buttoned keyhole front · High side slit · Racer back with teardrop opening · Midi length.' },
    ],
    colors: [
      {
        id: 'black',
        name: 'Black',
        hex: '#1b1917',
        images: [
          { src: 'assets/img/kiku-black-front-2.webp', alt: 'Kiku dress in Black, front' },
          { src: 'assets/img/kiku-black-back.webp', alt: 'Kiku dress in Black, racer back with teardrop opening' },
        ],
      },
    ],
  },
  {
    slug: 'fuji',
    name: 'Fuji',
    jp: '藤',
    category: 'knit',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A fitted rib-knit mini dress with a deep plunging neckline and elbow-length sleeves gathered into ribbed cuffs. From behind, a wide cut-out opens the back from shoulder to waist.',
    details: [
      { title: 'Details', text: 'Rib knit · Plunging V neckline · Elbow-length sleeves with ribbed cuffs · Open back cut-out · Mini length.' },
    ],
    colors: [
      {
        id: 'mauve',
        name: 'Mauve',
        hex: '#5a464a',
        images: [
          { src: 'assets/img/fuji-mauve-front-2.webp', alt: 'Fuji dress in Mauve, front' },
          { src: 'assets/img/fuji-mauve-back-2.webp', alt: 'Fuji dress in Mauve, open back' },
        ],
      },
    ],
  },
  {
    slug: 'botan',
    name: 'Botan',
    jp: '牡丹',
    category: 'knit',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A fitted knit midi with a gathered bust and wide straps. Raised diamond lines run through the skirt and open into a soft scalloped hem. From behind, a low scooped back.',
    details: [
      { title: 'Details', text: 'Gathered bust with scalloped edge · Wide knitted straps · Low scoop back · Diamond knit pattern through the skirt · Scalloped midi hem · Pull-on, no closures.' },
      { title: 'Fit', text: 'Knitted close to the body with natural stretch. Take your usual size.' },
    ],
    colors: [
      {
        id: 'chestnut',
        name: 'Chestnut',
        hex: '#7a4a35',
        images: [
          { src: 'assets/img/botan-chestnut-front.webp', alt: 'Botan knit dress in Chestnut, front' },
          { src: 'assets/img/botan-chestnut-back.webp', alt: 'Botan knit dress in Chestnut, low scoop back' },
        ],
      },
    ],
  },
  {
    slug: 'sumire',        // the product page lives at #sumire (letters, digits and hyphens only)
    name: 'Sumire',
    jp: '菫',
    category: 'bamboo',
    collection: 'collection-2027',
    price: 211,                  // in euros; put // in front of this line to hide the price
    comingSoon: true,              // buy button shows "Coming soon" and cannot be pressed; delete this line to open sales
    sizes: ['S', 'M', 'L'],
    description: 'A bias-cut mini with soft cap sleeves and a deep scoop neckline. From the front, quiet. From behind, an open back that falls into a single twist at the waist and releases into a fluted hem.',
    details: [
      { title: 'Details', text: 'Cap sleeves · Deep scoop neck · Open draped back with twist detail · Fluted mini hem · Pull-on, no closures.' },
      { title: 'Fit', text: 'Cut close through the body and skims the hip. Take your usual size; size up for a looser drape.' },
    ],
    colors: [
      {
        id: 'bordeaux',
        name: 'Bordeaux',
        hex: '#5a2333',
        images: [
          { src: 'assets/img/dress-bordeaux-front.webp', alt: 'Sumire dress in Bordeaux, front' },
        ],
      },
    ],
  },
  {
    slug: 'ayame',
    name: 'Ayame',
    jp: '菖蒲',
    category: 'bamboo',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A floor-length column with a high round neckline. From the front, clean and quiet. From behind, a single panel runs down an open back and meets the waist in a soft point.',
    details: [
      { title: 'Details', text: 'High round neck · Cut-away shoulders · Open back with centre panel · Floor length · Pull-on, no closures.' },
      { title: 'Fit', text: 'Cut close through the body and falls straight to the floor. Take your usual size.' },
    ],
    colors: [
      {
        id: 'ivory',
        name: 'Ivory',
        hex: '#f1ece2',
        images: [
          { src: 'assets/img/ayame-ivory-back.webp', alt: 'Ayame dress in Ivory, open back with centre panel' },
          { src: 'assets/img/ayame-ivory-front.webp', alt: 'Ayame dress in Ivory, front' },
        ],
      },
    ],
  },
  {
    slug: 'hasu',
    name: 'Hasu',
    jp: '蓮',
    category: 'knit',              // one of the category ids above; add alsoIn: ['silk-modal'] to list a piece under a second one
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A fine rib-knit maxi with a deep V neckline and a close, floor-length line. From behind, wide straps cross over an open keyhole back.',
    details: [
      { title: 'Details', text: 'Fine rib knit · Deep V neckline · Crossed straps over an open back · Floor length.' },
    ],
    colors: [
      {
        id: 'ivory',
        name: 'Ivory',
        hex: '#e3d3b8',
        images: [
          { src: 'assets/img/hasu-ivory-front.webp', alt: 'Hasu knit dress in Ivory, front' },
          { src: 'assets/img/hasu-ivory-back.webp', alt: 'Hasu knit dress in Ivory, crossed open back' },
        ],
      },
    ],
  },
  {
    slug: 'tsubaki',
    name: 'Tsubaki',
    jp: '椿',
    category: 'silk-modal',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A bias-cut slip dress with a soft cowl neckline on fine straps. It skims the body and falls to a midi hem that moves as you walk. From behind, the fine straps meet in a single line above a low open back.',
    details: [
      { title: 'Details', text: 'Cowl neckline · Fine shoulder straps · Low open back · Bias cut · Midi length.' },
    ],
    colors: [
      {
        id: 'mulberry',
        name: 'Mulberry',
        hex: '#5a3230',
        images: [
          { src: 'assets/img/tsubaki-mulberry-front.webp', alt: 'Tsubaki dress in Mulberry, front' },
          { src: 'assets/img/tsubaki-mulberry-back.webp', alt: 'Tsubaki dress in Mulberry, low open back' },
        ],
      },
      {
        id: 'pearl',
        name: 'Pearl',
        hex: '#ece6da',
        images: [
          { src: 'assets/img/tsubaki-pearl-back-3.webp', alt: 'Tsubaki dress, low open back with fine crossed straps' },
          { src: 'assets/img/tsubaki-pearl-front-2.webp', alt: 'Tsubaki dress in Pearl, front' },
        ],
      },
    ],
  },
  /* Suzuran: taken off the shop for now. Remove this comment pair to bring it back.
  {
    slug: 'suzuran',
    name: 'Suzuran',
    jp: '鈴蘭',
    category: 'bamboo',
    collection: 'collection-2027',
    price: 211,
    comingSoon: true,
    sizes: ['S', 'M', 'L'],
    description: 'A close-fitting halter midi with a deep V neckline, softened by a sheer panel at its point. From behind, a single strap runs down the bare back to a low scooped waist framed by sheer panels, and a slit opens the hem.',
    details: [
      { title: 'Details', text: 'Halter neck · Deep V neckline with sheer panel · Open back with centre strap · Sheer side panels at the waist · Back slit · Midi length.' },
    ],
    colors: [
      {
        id: 'sand',
        name: 'Sand',
        hex: '#9a8a86',
        images: [
          { src: 'assets/img/suzuran-sand-back-3.webp', alt: 'Suzuran dress in Sand, open back' },
          { src: 'assets/img/suzuran-sand-front-2.webp', alt: 'Suzuran dress in Sand, front' },
          { src: 'assets/img/suzuran-sand-detail-front-2.webp', alt: 'Suzuran dress in Sand, close-up of the halter V neckline with sheer panel' },
          { src: 'assets/img/suzuran-sand-detail-back-3.webp', alt: 'Suzuran dress in Sand worn outdoors, close-up of the open back with centre strap and sheer side panels' },
        ],
      },
    ],
  },
  */
  {
    slug: 'aoi',
    name: 'Aoi',
    jp: '葵',
    category: 'jewellery',
    price: 77,
    comingSoon: true,
    sizes: [],                     // no sizes: the size picker is hidden (jewellery)
    description: 'A single sculpted drop, shaped like a closed petal and tapering to a fine point. It hangs close to the ear on a slim hook, in gold-plated silver with a soft brushed finish.',
    details: [
      { title: 'Details', text: 'Gold-plated silver · Single petal-shaped drop · Brushed finish · Sold as a pair.' },
    ],
    colors: [
      {
        id: 'gold',
        name: 'Gold',
        hex: '#c9a56a',
        images: [
          { src: 'assets/img/aoi-gold-ear.webp', alt: 'Aoi earring in Gold, worn' },
        ],
      },
    ],
  },
  {
    slug: 'yuri',
    name: 'Yuri',
    jp: '百合',
    category: 'jewellery',
    price: 77,
    comingSoon: true,
    sizes: [],
    description: 'A small closed flower bud at the end of a long, fine curved wire. It threads through the ear and sways lightly below the lobe, with a soft brushed finish.',
    details: [
      { title: 'Details', text: 'Bud-shaped drop on a long threader wire · Brushed finish · Sold as a pair.' },
    ],
    colors: [
      {
        id: 'gold',
        name: 'Gold',
        hex: '#c9a56a',
        images: [
          { src: 'assets/img/yuri-gold-ear.webp', alt: 'Yuri earring in Gold, worn' },
        ],
      },
    ],
  },
  {
    slug: 'koi',
    name: 'Koi',
    jp: '鯉',
    category: 'jewellery',
    price: 77,
    comingSoon: true,
    sizes: [],
    description: 'A small koi swimming up the earlobe, with finely engraved fins and a curved, flowing tail. A quiet detail that shows when the hair is tucked back.',
    details: [
      { title: 'Details', text: 'Koi-shaped stud · Engraved fin and tail detail · Sold as a pair.' },
    ],
    colors: [
      {
        id: 'gold',
        name: 'Gold',
        hex: '#c9a56a',
        images: [
          { src: 'assets/img/koi-gold-close.webp', alt: 'Koi earring in Gold, worn' },
        ],
      },
    ],
  },
];

// The same for every product, shown under its own details.
const SHARED_DETAILS = [
  { title: 'Shipping & returns', text: 'The shop is not open for orders yet. Shipping and returns details will be published before the first pieces go on sale.' },
];

// Shown in the bag when "Checkout" is pressed, until a payment provider is connected.
// "Notify me": where sign-ups are sent. Paste the Formspree form link here, e.g. 'https://formspree.io/f/abcdwxyz'.
// While this is empty the buttons keep saying "Coming soon" and no email field is shown, so no address is ever lost.
const NOTIFY_ENDPOINT = 'https://formspree.io/f/xbgyoype';
const CHECKOUT_MESSAGE = 'Online checkout is opening soon. To order now, message us on Instagram @suisen_design.';

/* ───────── Helpers ───────── */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n) => new Intl.NumberFormat(SHOP.locale, { style: 'currency', currency: SHOP.currency, minimumFractionDigits: 0 }).format(n);
const priceText = (pr) => (pr.price != null ? money(pr.price) : ''); // empty when a product has no price yet
const esc = (t) => { const s = document.createElement('span'); s.textContent = t; return s.innerHTML; };
const pieces = (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`;

// Listing pages: "New in" shows everything, then one page per category.
// Information pages linked from the footer. Each lives at #<id>.
// blocks: { h: 'optional heading', p: 'paragraph' }. Plain text only; [text](#link) or [text](https://…) makes a link.
const INSTAGRAM = '[@suisen_design](https://www.instagram.com/suisen_design/)';
const INFO_PAGES = [
  { id: 'contact', name: 'Contact', jp: 'お問い合わせ', blocks: [
    { p: `Questions about a piece, a size or the label? Write to me on Instagram, ${INSTAGRAM}. I read every message myself.` },
    { p: 'An email address for orders and customer care will be added here when the shop opens.' },
  ] },
  { id: 'shipping', name: 'Shipping', jp: '配送', blocks: [
    { p: 'The shop is not open for orders yet. Every piece is currently marked “Coming soon”.' },
    { p: 'Shipping destinations, costs and delivery times will be published here before the first pieces go on sale.' },
  ] },
  { id: 'returns', name: 'Returns', jp: '返品', blocks: [
    { p: 'The shop is not open for orders yet, so there is nothing to return at the moment.' },
    { p: 'The full returns and exchange policy will be published here before the first pieces go on sale.' },
  ] },
  { id: 'size-guide', name: 'Size guide', jp: 'サイズガイド', blocks: [
    { p: 'Clothing is made in three sizes: S, M and L. Jewellery is one size.' },
    { p: `A measurement chart for each size will be added here. Until then, you are welcome to ask me about fit on Instagram, ${INSTAGRAM}.` },
  ] },
  { id: 'faq', name: 'FAQ', jp: 'よくある質問', blocks: [
    { h: 'When can I order?', p: `Soon. The pieces are shown as “Coming soon” until the shop opens. Follow ${INSTAGRAM} to hear when it does.` },
    { h: 'Where are the pieces made?', p: 'Suisen is made in Sweden.' },
    { h: 'Which sizes do you make?', p: 'Clothing comes in S, M and L. See the [size guide](#size-guide).' },
    { h: 'Which currency are prices in?', p: 'Prices are shown in euro (EUR).' },
    { h: 'Who is behind Suisen?', p: 'I am. You can read [my story](#our-story).' },
  ] },
  { id: 'terms', name: 'Terms of service', jp: '利用規約', blocks: [
    { p: 'The shop is not open for orders yet, so nothing can be bought on this site at the moment.' },
    { p: 'The terms of sale will be published here before the first pieces go on sale.' },
  ] },
  { id: 'privacy', name: 'Privacy', jp: 'プライバシー', blocks: [
    { p: 'This site does not take orders or create accounts yet, and it does not use analytics or advertising trackers.' },
    ...(NOTIFY_ENDPOINT ? [{ p: 'If you press “Notify me” and leave your email address, it is sent to me through the form service Formspree together with the name of the piece. I use it only to tell you when that piece is available. If you sign up for the first-order offer, your email address is sent to me the same way, and I use it only to send you the code and news about the shop opening. Write to me on Instagram if you want your address removed.' }] : []),
    { p: 'If you put a piece in your bag, that list is saved only in your own browser so it is still there when you come back. It is not sent anywhere.' },
    { p: 'A full privacy policy will be published here before the shop opens for orders.' },
  ] },
];
const infoText = (t) => esc(t).replace(/\[([^\]]+)\]\((#[\w-]+|https:\/\/[^)\s]+)\)/g, (m, label, href) =>
  `<a class="link link--underlined" href="${href}"${href[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${label}</a>`);
const renderInfo = (pg) => {
  $('#infoCrumb').textContent = pg.name;
  $('#infoJp').textContent = pg.jp;
  $('#infoTitle').textContent = pg.name;
  $('#infoBody').innerHTML = pg.blocks.map((b) => `${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<p>${infoText(b.p)}</p>`).join('');
};

// "You may also like": a sideways rail with arrows (a swipe or trackpad scroll works too).
const syncRail = () => {
  const rail = $('#recGrid');
  const max = rail.scrollWidth - rail.clientWidth;
  $('#recPrev').disabled = rail.scrollLeft < 4;
  $('#recNext').disabled = rail.scrollLeft > max - 4;
  $('.rail__arrows').hidden = max < 4;
};
[['#recPrev', -1], ['#recNext', 1]].forEach(([sel, dir]) => $(sel).addEventListener('click', () => {
  const rail = $('#recGrid');
  rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
$('#recGrid').addEventListener('scroll', syncRail, { passive: true });
addEventListener('resize', syncRail);
$('#ratingLink').addEventListener('click', () => {
  const y = $('#reviews').getBoundingClientRect().top + scrollY - (document.querySelector('header')?.offsetHeight || 64);
  scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
const syncReviews = () => {
  const list = $('#reviewsList');
  const max = list.scrollWidth - list.clientWidth;
  $('#revPrev').disabled = list.scrollLeft < 4;
  $('#revNext').disabled = list.scrollLeft > max - 4;
  $('#revArrows').hidden = max < 4;
};
[['#revPrev', -1], ['#revNext', 1]].forEach(([sel, dir]) => $(sel).addEventListener('click', () => {
  const list = $('#reviewsList');
  const cards = list.children;
  const one = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : list.clientWidth;
  const step = one * Math.max(1, Math.round(list.clientWidth / one));
  list.scrollBy({ left: dir * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
$('#reviewsList').addEventListener('scroll', syncReviews, { passive: true });
addEventListener('resize', syncReviews);

const NEW_IN = { id: 'new-in', name: 'New in', jp: '新着' };
const VIEW_ALL = { id: 'all', name: 'View all', jp: 'すべて' }; // only in the row of links on listing pages
const SHOP_NAV = [NEW_IN, ...CATEGORIES];                    // shown in the menu and on listing pages
const LISTINGS = [NEW_IN, ...COLLECTIONS, ...CATEGORIES, VIEW_ALL];    // every listing page
const productsIn = (id) => (id === NEW_IN.id || id === VIEW_ALL.id ? PRODUCTS : PRODUCTS.filter((pr) => pr.category === id || pr.collection === id || (pr.alsoIn || []).includes(id)));
const productBySlug = (slug) => PRODUCTS.find((pr) => pr.slug === slug);
const categoryOf = (pr) => CATEGORIES.find((c) => c.id === pr.category);

const cardHTML = (pr, i) => {
  const imgs = pr.colors[0].images;
  return `
    <a class="card" href="#${pr.slug}" style="--i:${i}">
      <div class="frame frame--product">
        <img src="${imgs[0].src}" alt="${esc(imgs[0].alt)}">
        ${imgs[1] ? `<img src="${imgs[1].src}" alt="">` : ''}
        <div class="card__colors" role="img" aria-label="Colours: ${esc(pr.colors.map((c) => c.name).join(', '))}">${pr.colors.map((c) => `<i style="--c:${c.hex}" title="${esc(c.name)}"></i>`).join('')}</div>
      </div>
      <div class="card__info"><span class="card__name">${esc(pr.name)}</span>${pr.price != null ? `<span class="card__price">${money(pr.price)}</span>` : ''}</div>
    </a>`;
};
const emptyHTML = (listing) => `<div class="mega__empty"><p>Coming soon</p><span>${esc(listing.name)} will arrive with the next pieces.</span></div>`;

/* ───────── Split headings into words ───────── */
$$('[data-split]').forEach((el) => {
  let i = 0;
  const wrap = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span');
          w.className = 'w';
          const wi = document.createElement('span');
          wi.className = 'wi';
          wi.style.setProperty('--i', i++);
          wi.textContent = part;
          w.append(wi);
          frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrap(child);
      }
    });
  };
  el.setAttribute('aria-label', el.textContent.trim());
  wrap(el);
});

/* ───────── Intro, then hero ───────── */
const hero = $('.hero');
const heroTargets = $$('.reveal, [data-split], .frame--hero', hero);
const startHero = () => {
  document.body.classList.remove('is-loading');
  document.documentElement.classList.remove('is-intro');
  heroTargets.forEach((el) => el.classList.add('is-in'));
  heroSlides.start();
};

/* Hero slides: the film plays through once, then the photographs hold for a
   few seconds, then round again. The dots (or a swipe) switch by hand. */
const heroSlides = (() => {
  const slides = $$('.hero__slide', hero);
  const dots = $$('#heroDots button');
  const video = $('#heroVideo');
  const PHOTO_MS = 6000;      // how long the photographs stay
  const FALLBACK_MS = 7000;   // if the browser will not play the film, hold its still frame this long
  let index = 0;
  let timer;
  let started = false;
  let onScreen = true;

  const tall = matchMedia('(max-width: 860px)');
  const setSource = () => {
    const kind = tall.matches ? 'tall' : 'wide';
    if (video.dataset.kind === kind) return;
    video.dataset.kind = kind;
    const poster = video.dataset[kind === 'tall' ? 'posterTall' : 'posterWide'];
    video.poster = poster;
    video.style.backgroundImage = `url("${poster}")`;
    video.src = video.dataset[kind];
  };
  setSource();
  tall.addEventListener('change', () => { setSource(); if (started && index === 0) run(); });

  const active = () => started && onScreen && !document.hidden && !hero.closest('.view').hidden;
  const run = () => {
    clearTimeout(timer);
    if (!active()) { video.pause(); return; }
    if (index === 0) {
      if (reduceMotion) return; // show the still frame, no autoplay
      video.play().catch(() => { timer = setTimeout(() => show(1), FALLBACK_MS); });
    } else {
      video.pause();
      if (!reduceMotion) timer = setTimeout(() => show(0), PHOTO_MS);
    }
  };
  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => { d.classList.toggle('is-active', n === index); d.setAttribute('aria-pressed', String(n === index)); });
    if (index === 0) video.currentTime = 0;
    run();
  };

  video.addEventListener('ended', () => show(1));
  dots.forEach((d, n) => d.addEventListener('click', () => show(n)));

  // Swipe left / right on touch screens
  let x0 = null;
  let y0 = 0;
  hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (slides.length > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Only run while the hero is actually being looked at
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; run(); }, { threshold: 0.15 }).observe(hero);
  document.addEventListener('visibilitychange', run);

  return { start: () => { started = true; run(); }, refresh: run };
})();
setTimeout(startHero, reduceMotion ? 0 : 1750);
// Take the intro overlay out of the page once it has played, so no invisible
// full-screen layer is left for the browser to tint its toolbars with.
const intro = $('.intro');
// The overlay is positioned in the page, not the window, so follow the scroll position:
// after a reload the browser restores the old scroll and the logo would sit too high.
const introFollow = () => { if (intro.isConnected) intro.style.top = `${window.scrollY}px`; else removeEventListener('scroll', introFollow); };
addEventListener('scroll', introFollow, { passive: true });
addEventListener('load', introFollow);
introFollow();
intro.addEventListener('animationend', (e) => { if (e.target === intro) intro.remove(); }); // only its own slide-out, not the logo's animation
setTimeout(() => intro.remove(), 4000);

/* ───────── Views ───────── */
const mainEl = $('main');
const viewHome = $('#viewHome');
const viewProduct = $('#viewProduct');
const viewCategory = $('#viewCategory');
const viewStory = $('#viewStory');
const STORY_PAGE = 'our-story';
const HOME_TITLE = document.title;

/* ───────── Scroll reveals ───────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('.reveal, [data-split], .reveal-frame').filter((el) => !hero.contains(el)).forEach((el) => io.observe(el));

/* ───────── Header + parallax ───────── */
const header = $('#header');
const parallaxEls = reduceMotion ? [] : $$('[data-parallax]');
let lastY = 0;
let ticking = false;

const onFrame = () => {
  ticking = false;
  const y = window.scrollY;
  // Home: the header stays see-through for as long as it sits over the hero film, then turns taupe
  const heroEnd = document.body.classList.contains('is-home') ? hero.offsetHeight - header.offsetHeight : 40;
  header.classList.toggle('is-scrolled', y > Math.max(40, heroEnd));
  lastY = y;

  const vh = window.innerHeight;
  parallaxEls.forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const offset = (r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.parallax);
    el.style.setProperty('--py', `${offset.toFixed(1)}px`);
  });
};
const requestFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } };
addEventListener('scroll', requestFrame, { passive: true });
addEventListener('resize', requestFrame);
onFrame();

/* ───────── Home: New in ───────── */
// Home: the newest clothing in rows; jewellery is left out here. The rest is behind "View all".
$('#homeGrid').innerHTML = PRODUCTS.filter((pr) => pr.category !== 'jewellery' && pr.slug !== 'sumire').slice(0, 6).map(cardHTML).join('');

/* ───────── Reviews ─────────
   Real customer reviews only. To add one, give the product a list like:
     reviews: [
       { name: 'Anna L.', rating: 5, date: '2027-03', size: 'M', title: 'Optional headline', text: 'What she wrote.' },
     ],
   Until a product has reviews, the section says that none have been written yet. */
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.6l6.1-.8z" fill="FILL" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const starsHTML = (rating, large = false) =>
  `<span class="stars${large ? ' stars--lg' : ''}" role="img" aria-label="${rating} out of 5">${[1, 2, 3, 4, 5].map((n) => STAR.replace('FILL', n <= Math.round(rating) ? 'currentColor' : 'none')).join('')}</span>`;
const reviewDate = (d) => { const t = new Date(`${d}-01`); return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); };
/* Sample reviews — placeholder text for looking at the layout only. They are
   NOT real customer reviews, so on the public domain they show only when the
   address has ?reviews=sample in it. Delete this block (and SAMPLE use below)
   when no longer needed. */
const SAMPLE_REVIEWS = [
  { rating: 5, title: 'Even more beautiful in person', text: 'The fabric is so soft and falls perfectly. I wore it to a wedding and felt elegant the whole evening without having to adjust anything.', name: 'Sample A.', size: 'S', date: '2026-11' },
  { rating: 5, title: 'My new favourite', text: 'Simple, well cut and very comfortable. It looks just as good with heels as with flat sandals, and the colour is exactly as in the photos.', name: 'Sample B.', size: 'M', date: '2026-10' },
  { rating: 4, title: 'Lovely quality', text: 'Beautifully made and the fit is true to size. I would have liked it a touch longer, but I am tall. Would order again.', name: 'Sample C.', size: 'M', date: '2026-10' },
  { rating: 5, title: 'Worth it', text: 'You can tell it is made with care. The seams are neat, it does not crease in a bag and I have had many compliments.', name: 'Sample D.', size: 'L', date: '2026-09' },
];
const SAMPLE_ON = (() => {
  try {
    if (new URLSearchParams(location.search).get('reviews') === 'sample') sessionStorage.setItem('suisen-sample-reviews', '1');
    return !/(^|\.)suisendesign\.com$/.test(location.hostname) || sessionStorage.getItem('suisen-sample-reviews') === '1';
  } catch (e) { return false; }
})();
const renderReviews = (pr) => {
  const real = pr.reviews || [];
  const list = real.length ? real : (SAMPLE_ON ? SAMPLE_REVIEWS.map((r) => (pr.sizes.length ? r : { ...r, size: '' })) : []);
  if (!list.length) {
    $('#reviewsSummary').innerHTML = '';
    $('#ratingLink').hidden = true;
    $('#reviewsList').innerHTML = `<div class="reviews__empty"><p>No reviews yet.</p><span>${esc(pr.name)} has not been reviewed. Once it has been worn, you will be able to read what customers think of it here.</span></div>`;
    return;
  }
  const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  $('#ratingLink').hidden = false;
  $('#ratingLink').innerHTML = `${avg.toFixed(1)} <span aria-hidden="true">·</span> <u>${list.length} ${list.length === 1 ? 'review' : 'reviews'}</u>`;
  $('#reviewsSummary').innerHTML = `<span class="reviews__avg">${avg.toFixed(1)}</span>${starsHTML(avg, true)}<span class="reviews__count">${list.length} ${list.length === 1 ? 'review' : 'reviews'}</span>`;
  $('#reviewsList').innerHTML = list.map((r) => `
    <article class="review">
      ${starsHTML(r.rating)}
      ${r.title ? `<h3 class="review__title">${esc(r.title)}</h3>` : ''}
      <p class="review__text">${esc(r.text)}</p>
      <p class="review__meta">${[r.name, r.size ? `Size ${r.size}` : '', r.date ? reviewDate(r.date) : ''].filter(Boolean).map(esc).join(' · ')}</p>
    </article>`).join('');
};

/* ───────── Product page (one template, filled from PRODUCTS) ───────── */
const state = { product: null, color: null, size: null, image: 0 };
const galleryMain = $('#galleryMain');
const thumbs = $('#galleryThumbs');
const swatches = $('#swatches');
const sizes = $('#sizes');
const addBtn = $('#addToBag');
const addLabel = $('#addLabel');
const sizeHint = $('#sizeHint');
const slides = $('#slides');
const carousel = matchMedia('(max-width: 860px)'); // small screens swipe, large screens crossfade

const setActive = (index) => {
  state.image = index;
  $$('img', slides).forEach((im, i) => im.classList.toggle('is-active', i === index));
  $$('.thumb', thumbs).forEach((t, i) => t.setAttribute('aria-pressed', String(i === index)));
};

const showImage = (index) => {
  setActive(index);
  if (carousel.matches) slides.scrollTo({ left: index * slides.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
};

slides.addEventListener('scroll', () => {
  if (!carousel.matches || !state.color) return;
  const i = Math.round(slides.scrollLeft / slides.clientWidth);
  if (i !== state.image && state.color.images[i]) setActive(i);
}, { passive: true });

const renderSlides = () => {
  slides.innerHTML = state.color.images.map((img) => `<img src="${img.src}" alt="${esc(img.alt)}" draggable="false">`).join('');
  slides.scrollLeft = 0;
};

const renderThumbs = () => {
  thumbs.innerHTML = '';
  if (state.color.images.length < 2) return;
  state.color.images.forEach((img, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'thumb';
    b.style.animationDelay = `${i * 90}ms`;
    b.setAttribute('aria-label', `View image ${i + 1}: ${img.alt}`);
    b.innerHTML = `<img src="${img.src}" alt="" loading="lazy">`;
    b.addEventListener('click', () => showImage(i));
    thumbs.append(b);
  });
};

const updateAddLabel = () => {
  const pr = state.product;
  if (!pr) return;
  const soon = Boolean(pr.comingSoon);
  const soonLabel = NOTIFY_ENDPOINT ? 'Notify me' : 'Coming soon';
  addBtn.disabled = soon && !NOTIFY_ENDPOINT;
  addLabel.textContent = soon ? soonLabel : state.size ? ['Add to bag', priceText(pr)].filter(Boolean).join(' — ') : 'Select a size';
};

let switchTimer;
const selectColor = (id, instant = false) => {
  const color = state.product.colors.find((c) => c.id === id);
  if (!color || (color === state.color && !instant)) return;
  state.color = color;
  $('#colorName').textContent = color.name;
  $$('.swatch', swatches).forEach((s) => s.setAttribute('aria-checked', String(s.dataset.id === id)));
  updateAddLabel();
  const swap = () => {
    renderSlides();
    renderThumbs();
    setActive(0);
    galleryMain.classList.remove('is-switching');
  };
  clearTimeout(switchTimer);
  if (instant || reduceMotion) { swap(); return; }
  galleryMain.classList.add('is-switching');
  switchTimer = setTimeout(swap, 450);
};

const renderProduct = (pr) => {
  const cat = categoryOf(pr);
  state.product = pr;
  state.size = null;
  sizeHint.textContent = '';

  $('#pCrumbCat').textContent = cat ? cat.name : NEW_IN.name;
  $('#pCrumbCat').href = `#${cat ? cat.id : NEW_IN.id}`;
  $('#pCrumbName').textContent = pr.name;
  $('#pName').textContent = pr.name;
  $('#pJp').textContent = pr.jp || '';
  $('#pJp').hidden = !pr.jp;
  $('#price').textContent = priceText(pr);
  $('#price').hidden = pr.price == null;
  $('#pDesc').textContent = pr.description || '';
  $('#pDetails').innerHTML = [...(pr.details || []), ...SHARED_DETAILS]
    .map((d) => `<details><summary>${esc(d.title)} <i></i></summary><div class="details__body"><p>${esc(d.text)}</p></div></details>`)
    .join('');

  swatches.innerHTML = '';
  pr.colors.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.dataset.id = c.id;
    b.style.setProperty('--c', c.hex);
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-label', c.name);
    b.addEventListener('click', () => selectColor(c.id));
    swatches.append(b);
  });

  resetNotify();
  sizes.innerHTML = '';
  sizes.closest('.option').hidden = pr.sizes.length === 0;
  pr.sizes.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'size';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.innerHTML = `<span>${esc(s)}</span>`;
    b.addEventListener('click', () => {
      state.size = s;
      sizeHint.textContent = '';
      $$('.size', sizes).forEach((el) => el.setAttribute('aria-checked', String(el === b)));
      updateAddLabel();
    });
    sizes.append(b);
  });

  // Recommendations: other designs, same category first.
  const others = PRODUCTS.filter((o) => o !== pr);
  const recs = [...others.filter((o) => o.category === pr.category), ...others.filter((o) => o.category !== pr.category)].slice(0, 10);
  $('#recs').hidden = recs.length === 0;
  $('#recGrid').innerHTML = recs.map(cardHTML).join('');
  $('#recGrid').scrollLeft = 0;
  syncRail();
  syncReviews();
  renderReviews(pr);

  selectColor(pr.colors[0].id, true);
};

/* ───────── Menu ───────── */
const mega = $('#mega');
const megaToggle = $('#megaToggle');
const megaScrim = $('#megaScrim');
const megaCats = $('#megaCats');
const canHover = matchMedia('(hover: hover) and (min-width: 861px)');
let megaCloseTimer;

megaCats.innerHTML = `
  <button class="mega__cat mega__toggle" type="button" id="megaCollToggle" aria-expanded="false" aria-controls="megaColl" style="--i:0">Collections<i aria-hidden="true"></i></button>
  <div class="mega__sub" id="megaColl" hidden>${COLLECTIONS.map((c) => `<a class="mega__sublink" href="#${c.id}">${esc(c.name)}</a>`).join('')}</div>
` + SHOP_NAV.map((l, i) => {
  const count = l.id === NEW_IN.id ? 0 : productsIn(l.id).length;
  return `<a class="mega__cat" href="#${l.id}" style="--i:${i + 1}">${esc(l.name)}${count ? `<small aria-label="${pieces(count)}">${count}</small>` : ''}</a>`;
}).join('');

// The same menu, written straight into the header on wide screens
$('#headerNav').innerHTML = `
  <div class="hnav__item">
    <button class="link" type="button" aria-haspopup="true" aria-expanded="false">Collections</button>
    <div class="hnav__drop">${COLLECTIONS.map((c) => `<a href="#${c.id}">${esc(c.name)}</a>`).join('')}</div>
  </div>
  <div class="hnav__item hnav__shop">
    <button class="link" type="button" aria-haspopup="true" aria-expanded="false">Shop</button>
    <div class="hnav__drop">${SHOP_NAV.map((l) => `<a href="#${l.id}">${esc(l.name)}</a>`).join('')}</div>
  </div>` + SHOP_NAV.map((l) => `<a class="link hnav__flat" href="#${l.id}">${esc(l.name)}</a>`).join('');
$$('.hnav__item').forEach((item) => {
  const btn = $('button', item);
  const set = (open) => { item.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => { item.classList.remove('is-closed'); set(!item.classList.contains('is-open')); });
  item.addEventListener('mouseleave', () => { item.classList.remove('is-closed'); set(false); });
  item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) set(false); });
  $('.hnav__drop', item).addEventListener('click', (e) => { if (e.target.closest('a')) { set(false); item.classList.add('is-closed'); document.activeElement.blur(); } });
});
const megaCollToggle = $('#megaCollToggle');
const megaColl = $('#megaColl');
const setCollections = (open) => { megaColl.hidden = !open; megaCollToggle.setAttribute('aria-expanded', String(open)); };
megaCollToggle.addEventListener('click', () => setCollections(megaColl.hidden));

/* ───────── Listing pages: New in + one per category ───────── */
$('#catNav').innerHTML = [...SHOP_NAV, VIEW_ALL].map((l) => `<a class="link" href="#${l.id}" data-cat="${l.id}">${esc(l.name)}</a>`).join('');
const renderListing = (listing) => {
  const items = productsIn(listing.id);
  $('#catCrumb').textContent = listing.name;
  $('#catTitle').textContent = listing.name;
  $('#catJp').textContent = listing.jp || '';
  $('#catCount').textContent = items.length ? pieces(items.length) : '';
  $$('#catNav a').forEach((a) => (a.dataset.cat === listing.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  $('#catGrid').innerHTML = items.length ? items.map(cardHTML).join('') : emptyHTML(listing);
};

const megaIsOpen = () => mega.classList.contains('is-open');
const openMega = () => {
  clearTimeout(megaCloseTimer);
  if (megaIsOpen()) return;
  closeSearch();
  mega.inert = false;
  megaScrim.hidden = false;
  requestAnimationFrame(() => { mega.classList.add('is-open'); megaScrim.classList.add('is-open'); });
  header.classList.add('is-mega');
  header.classList.remove('is-hidden');
  megaToggle.setAttribute('aria-expanded', 'true');
  if (!canHover.matches) document.body.classList.add('is-locked');
};
const closeMega = () => {
  clearTimeout(megaCloseTimer);
  if (!megaIsOpen()) return;
  mega.classList.remove('is-open');
  megaScrim.classList.remove('is-open');
  mega.inert = true;
  header.classList.remove('is-mega');
  megaToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('is-locked');
  setTimeout(() => { if (!megaIsOpen()) setCollections(false); }, 700);
  setTimeout(() => { if (!megaIsOpen() && !searchIsOpen()) megaScrim.hidden = true; }, 800);
};
const closeMegaSoon = () => { clearTimeout(megaCloseTimer); megaCloseTimer = setTimeout(closeMega, 280); };

megaToggle.addEventListener('click', () => (megaIsOpen() ? closeMega() : openMega()));
megaToggle.addEventListener('mouseenter', () => { if (canHover.matches) openMega(); });
[header, mega].forEach((el) => {
  el.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
  el.addEventListener('mouseleave', () => { if (canHover.matches) closeMegaSoon(); });
});
megaScrim.addEventListener('click', closeMega);
mega.addEventListener('click', (e) => { if (e.target.closest('a')) closeMega(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && megaIsOpen()) { closeMega(); megaToggle.focus(); } });

/* ───────── Bag ─────────
   Each line is { product: slug, color: id, size, qty }, kept in this browser. */
const STORAGE_KEY = 'suisen-bag';
const cartEl = $('#cart');
const scrim = $('#scrim');
const cartBody = $('#cartBody');
const cartFoot = $('#cartFoot');
const cartCount = $('#cartCount');
const cartNote = $('#cartNote');
const DEFAULT_NOTE = cartNote.textContent;

let bag = [];
try { bag = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { bag = []; }
bag = bag
  .map((it) => ({ ...it, product: it.product || PRODUCTS[0].slug })) // lines saved before products had slugs
  .filter((it) => {
    const pr = productBySlug(it.product);
    return pr && pr.price != null && !pr.comingSoon && pr.colors.some((c) => c.id === it.color) && pr.sizes.includes(it.size) && it.qty > 0;
  });

const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bag)); } catch { /* private mode */ } };

const renderBag = () => {
  const count = bag.reduce((n, it) => n + it.qty, 0);
  cartCount.textContent = count;
  cartCount.parentElement.classList.toggle('is-empty', count === 0);
  cartFoot.hidden = count === 0;
  cartNote.textContent = DEFAULT_NOTE;

  if (!count) {
    cartBody.innerHTML = `<div class="cart__empty"><p>Your bag is empty.</p><a class="link link--underlined" href="#${NEW_IN.id}" data-close>Shop new in</a></div>`;
    return;
  }

  let total = 0;
  cartBody.innerHTML = bag.map((it, i) => {
    const pr = productBySlug(it.product);
    const color = pr.colors.find((c) => c.id === it.color);
    total += it.qty * pr.price;
    return `
      <div class="item" style="--i:${i}">
        <img class="item__img" src="${color.images[0].src}" alt="${esc(color.images[0].alt)}">
        <div class="item__info">
          <a class="item__name" href="#${pr.slug}" data-close>${esc(pr.name)}</a>
          <p class="item__meta">${esc(color.name)} · ${esc(it.size)}</p>
          <button class="link item__remove" type="button" data-remove="${i}" style="align-self:flex-start">Remove</button>
          <div class="item__row">
            <div class="qty">
              <button type="button" data-qty="${i}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span aria-label="Quantity">${it.qty}</span>
              <button type="button" data-qty="${i}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <span class="item__price">${money(it.qty * pr.price)}</span>
          </div>
        </div>
      </div>`;
  }).join('');
  $('#cartTotal').textContent = money(total);
};

let lastFocus = null;
const openCart = () => {
  closeMega();
  closeSearch();
  lastFocus = document.activeElement;
  scrim.hidden = false;
  cartEl.inert = false;
  requestAnimationFrame(() => {
    scrim.classList.add('is-open');
    cartEl.classList.add('is-open');
  });
  document.body.classList.add('is-locked');
  header.classList.remove('is-hidden');
  setTimeout(() => $('#cartClose').focus({ preventScroll: true }), 100);
};
const closeCart = () => {
  scrim.classList.remove('is-open');
  cartEl.classList.remove('is-open');
  cartEl.inert = true;
  document.body.classList.remove('is-locked');
  setTimeout(() => { if (!document.querySelector('.cart.is-open')) scrim.hidden = true; }, 800);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
};

$('#cartOpen').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
scrim.addEventListener('click', closeCart);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && cartEl.classList.contains('is-open')) closeCart(); });

cartBody.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (t.dataset.close !== undefined) { closeCart(); return; }
  if (t.dataset.remove !== undefined) bag.splice(+t.dataset.remove, 1);
  else if (t.dataset.qty !== undefined) {
    const it = bag[+t.dataset.qty];
    it.qty += +t.dataset.delta;
    if (it.qty < 1) bag.splice(+t.dataset.qty, 1);
  } else return;
  save();
  renderBag();
});

/* ───────── Notify me (pieces that are not on sale yet) ───────── */
const notify = $('#notify');
const notifyNote = $('#notifyNote');
const resetNotify = () => { notify.hidden = true; notify.classList.remove('is-done'); notify.reset(); notifyNote.textContent = ''; $('#notifySend').disabled = false; };
const openNotify = () => {
  const pr = state.product;
  $('#notifyIntro').textContent = `Leave your email and I will write to you when ${pr.name} is available.`;
  notify.hidden = false;
  notify.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  $('#notifyEmail').focus({ preventScroll: true });
};
notify.addEventListener('submit', async (e) => {
  e.preventDefault();
  const pr = state.product;
  const email = $('#notifyEmail').value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { notifyNote.textContent = 'Please enter a valid email address.'; return; }
  $('#notifySend').disabled = true;
  notifyNote.textContent = 'Sending…';
  try {
    const res = await fetch(NOTIFY_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, piece: pr.name, colour: state.color.name, size: state.size || '', _subject: `Notify me: ${pr.name}` }),
    });
    if (!res.ok) throw new Error(String(res.status));
    notify.classList.add('is-done');
    notifyNote.textContent = `Thank you. I will email you when ${pr.name} is available.`;
  } catch {
    $('#notifySend').disabled = false;
    notifyNote.textContent = 'That did not go through. Please try again in a moment.';
  }
});

/* ───────── First-order offer pop-up ─────────
   Shown once per visitor (remembered in their browser), a few seconds after the intro.
   Sign-ups go to the same form as "Notify me", marked "First order 10%". */
(() => {
  const promo = $('#promo');
  const KEY = 'suisen-offer';
  let seen = false;
  try { seen = Boolean(localStorage.getItem(KEY)); } catch { /* private mode */ }
  if (!NOTIFY_ENDPOINT || seen) return;
  const remember = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };
  const note = $('#promoNote');
  let lastFocus = null;
  const close = () => {
    promo.classList.remove('is-open');
    document.documentElement.classList.remove('is-promo');
    setTimeout(() => { promo.hidden = true; }, 600);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  const open = () => {
    // not on top of the menu, bag, search, member area or a zoomed photo
    if (document.querySelector('.cart.is-open, .search.is-open, .mega.is-open') || !$('#zoom').hidden) { setTimeout(open, 8000); return; }
    lastFocus = document.activeElement;
    promo.hidden = false;
    document.documentElement.classList.add('is-promo');
    requestAnimationFrame(() => requestAnimationFrame(() => promo.classList.add('is-open')));
    remember('seen');
  };
  setTimeout(open, reduceMotion ? 6000 : 9000);
  $('#promoClose').addEventListener('click', close);
  $('#promoNo').addEventListener('click', close);
  promo.addEventListener('click', (e) => { if (e.target === promo) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !promo.hidden) close(); });
  $('#promoForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#promoEmail').value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { note.textContent = 'Please enter a valid email address.'; return; }
    $('#promoSend').disabled = true;
    note.textContent = 'Sending…';
    try {
      const res = await fetch(NOTIFY_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, list: 'First order 10%', _subject: 'First order 10%: new sign-up' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      remember('joined');
      $('#promoFields').hidden = true;
      $('#promoTitle').textContent = 'Thank you';
      $('#promoText').textContent = 'You are on the list. Your 10% code will arrive by email when the shop opens.';
      note.textContent = '';
    } catch {
      $('#promoSend').disabled = false;
      note.textContent = 'That did not go through. Please try again in a moment.';
    }
  });
})();

const addToBag = () => {
  const pr = state.product;
  if (!pr) return;
  if (pr.comingSoon) { if (NOTIFY_ENDPOINT) openNotify(); return; }
  if (!state.size) {
    sizeHint.textContent = 'Please choose a size';
    if (carousel.matches) sizes.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    addBtn.classList.remove('is-shake');
    void addBtn.offsetWidth;
    addBtn.classList.add('is-shake');
    return;
  }
  const existing = bag.find((it) => it.product === pr.slug && it.color === state.color.id && it.size === state.size);
  if (existing) existing.qty += 1;
  else bag.push({ product: pr.slug, color: state.color.id, size: state.size, qty: 1 });
  save();
  renderBag();

  addLabel.textContent = 'Added';
  const count = $('.header__count');
  count.classList.remove('is-bump');
  void count.offsetWidth;
  count.classList.add('is-bump');
  setTimeout(updateAddLabel, 1800);
  setTimeout(openCart, 350);
};
addBtn.addEventListener('click', addToBag);


$('#checkout').addEventListener('click', () => { cartNote.textContent = CHECKOUT_MESSAGE; });

/* ───────── Search ───────── */
const searchEl = $('#search');
const searchInput = $('#searchInput');
const searchResults = $('#searchResults');
const searchIsOpen = () => searchEl.classList.contains('is-open');

const renderSearch = () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = `<p class="eyebrow">Categories</p>${SHOP_NAV.map((l) => `<a class="mega__cat" href="#${l.id}">${esc(l.name)}</a>`).join('')}`;
    return;
  }
  const hits = PRODUCTS.filter((pr) => {
    const cat = categoryOf(pr);
    return [pr.name, cat ? cat.name : '', pr.description || '', ...pr.colors.map((c) => c.name)].join(' ').toLowerCase().includes(q);
  });
  searchResults.innerHTML = hits.length
    ? `<div class="search__grid">${hits.map(cardHTML).join('')}</div>`
    : `<p class="search__none">No results for “${esc(searchInput.value.trim())}”.</p>`;
};

const openSearch = () => {
  if (searchIsOpen()) return;
  closeMega();
  renderSearch();
  searchEl.inert = false;
  megaScrim.hidden = false;
  requestAnimationFrame(() => { searchEl.classList.add('is-open'); megaScrim.classList.add('is-open'); });
  header.classList.add('is-mega-lock');
  header.classList.remove('is-hidden');
  document.body.classList.add('is-locked');
  setTimeout(() => searchInput.focus({ preventScroll: true }), 150);
};
const closeSearch = () => {
  if (!searchIsOpen()) return;
  searchEl.classList.remove('is-open');
  megaScrim.classList.remove('is-open');
  searchEl.inert = true;
  header.classList.remove('is-mega-lock');
  document.body.classList.remove('is-locked');
  setTimeout(() => { if (!megaIsOpen() && !searchIsOpen()) megaScrim.hidden = true; }, 800);
};
$('#searchOpen').addEventListener('click', () => (searchIsOpen() ? closeSearch() : openSearch()));
$('#searchClose').addEventListener('click', closeSearch);
megaScrim.addEventListener('click', closeSearch);
searchInput.addEventListener('input', renderSearch);
$('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); renderSearch(); searchInput.blur(); });
searchEl.addEventListener('click', (e) => { if (e.target.closest('a')) closeSearch(); });

/* ───────── Member area ─────────
   The form is a visual placeholder: nothing typed here is stored or sent. */
const accountEl = $('#account');
const accountNote = $('#accountNote');
const ACCOUNT_MESSAGE = 'Member accounts are opening soon.';
const accountIsOpen = () => accountEl.classList.contains('is-open');
const openAccount = () => {
  closeMega();
  closeSearch();
  accountNote.textContent = '';
  scrim.hidden = false;
  accountEl.inert = false;
  requestAnimationFrame(() => { scrim.classList.add('is-open'); accountEl.classList.add('is-open'); });
  document.body.classList.add('is-locked');
  setTimeout(() => $('#accountClose').focus({ preventScroll: true }), 100);
};
const closeAccount = () => {
  if (!accountIsOpen()) return;
  scrim.classList.remove('is-open');
  accountEl.classList.remove('is-open');
  accountEl.inert = true;
  document.body.classList.remove('is-locked');
  setTimeout(() => { if (!accountIsOpen() && !cartEl.classList.contains('is-open')) scrim.hidden = true; }, 800);
  $('#accountOpen').focus({ preventScroll: true });
};
$('#accountOpen').addEventListener('click', openAccount);
$('#accountClose').addEventListener('click', closeAccount);
scrim.addEventListener('click', closeAccount);
$('#accountForm').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); accountNote.textContent = ACCOUNT_MESSAGE; });
$('#accountCreate').addEventListener('click', () => { accountNote.textContent = ACCOUNT_MESSAGE; });
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (searchIsOpen()) { closeSearch(); $('#searchOpen').focus(); }
  closeAccount();
});

/* ───────── Router ─────────
   #<product slug> shows that product's page; #new-in and #<category id> show
   a listing page; #our-story shows the full story page; #contact, #shipping etc. show an information page; anything else shows the home page (and scrolls to that
   section if the hash names one). */
const resetReveals = (view) => {
  $$('.reveal, [data-split], .reveal-frame, .frame--hero', view).forEach((el) => {
    el.classList.remove('is-in');
    if (!hero.contains(el)) io.observe(el);
  });
};

const views = { home: viewHome, listing: viewCategory, product: viewProduct, story: viewStory, info: $('#viewInfo') };
let currentPage = 'home';
let routeTimer;
const route = (initial = false) => {
  const hash = location.hash.slice(1);
  const product = productBySlug(hash);
  const listing = LISTINGS.find((l) => l.id === hash);
  const info = INFO_PAGES.find((pg) => pg.id === hash);
  const kind = product ? 'product' : listing ? 'listing' : info ? 'info' : hash === STORY_PAGE ? 'story' : 'home';
  const page = kind === 'home' ? 'home' : `${kind}:${hash}`;
  const switching = page !== currentPage;
  currentPage = page;

  const settle = () => {
    if (switching) {
      Object.entries(views).forEach(([name, view]) => {
        if (name !== kind && !view.hidden) { resetReveals(view); view.hidden = true; }
      });
      if (product) renderProduct(product);
      if (listing) renderListing(listing);
      if (info) renderInfo(info);
      views[kind].hidden = false;
      syncRail();
  syncReviews();
      document.title = product ? `${product.name} — SUISEN` : listing ? `${listing.name} — SUISEN` : info ? `${info.name} — SUISEN` : kind === 'story' ? 'My story — SUISEN' : HOME_TITLE;
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (kind === 'home' && !document.body.classList.contains('is-loading')) heroTargets.forEach((el) => el.classList.add('is-in'));
    }
    const target = kind === 'home' && hash && hash !== 'top' ? document.getElementById(hash) : null;
    if (target && switching) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.body.classList.toggle('is-home', kind === 'home'); // the header is see-through over the hero
    heroSlides.refresh();
    mainEl.classList.remove('is-leaving');
    requestFrame();
  };

  clearTimeout(routeTimer);
  if (!switching || initial || reduceMotion) { settle(); return; }
  mainEl.classList.add('is-leaving');
  routeTimer = setTimeout(settle, 450);
};
addEventListener('hashchange', () => route());
route(true);

renderBag();
$('#year').textContent = new Date().getFullYear();

/* ───────── Product photo zoom ─────────
   Press a product photo to open it full screen; press again to zoom in
   (move the mouse, or drag on a phone, to look around); press once more to zoom out. */
(() => {
  const zoom = $('#zoom');
  const img = $('#zoomImg');
  const FACTOR = 2.2;
  let images = [];
  let at = 0;
  let zoomed = false;

  const fit = () => {
    zoomed = false;
    zoom.classList.remove('is-zoomed');
    img.style.width = '';
    img.style.height = '';
    zoom.scrollTo(0, 0);
  };
  const showImage = (i) => {
    at = (i + images.length) % images.length;
    fit();
    img.src = images[at].src;
    img.alt = images[at].alt;
  };
  const zoomIn = (e) => {
    if (!img.naturalWidth) return;
    const W = zoom.clientWidth;
    const H = zoom.clientHeight;
    const scale = Math.min(W / img.naturalWidth, H / img.naturalHeight);
    const fw = img.naturalWidth * scale;
    const fh = img.naturalHeight * scale;
    // where on the photo the press landed, 0–1
    const px = Math.min(1, Math.max(0, (e.clientX - (W - fw) / 2) / fw));
    const py = Math.min(1, Math.max(0, (e.clientY - (H - fh) / 2) / fh));
    zoomed = true;
    zoom.classList.add('is-zoomed');
    img.style.width = `${fw * FACTOR}px`;
    img.style.height = `${fh * FACTOR}px`;
    zoom.scrollTo(px * fw * FACTOR - e.clientX, py * fh * FACTOR - e.clientY);
  };
  const open = () => {
    if (!state.color) return;
    images = state.color.images;
    zoom.classList.toggle('is-single', images.length < 2);
    zoom.hidden = false;
    document.body.classList.add('is-locked');
    showImage(state.image);
    $('#zoomClose').focus({ preventScroll: true });
  };
  const close = () => {
    if (zoom.hidden) return;
    zoom.hidden = true;
    document.body.classList.remove('is-locked');
    setActive(at); // leave the gallery on the photo that was being viewed
  };

  slides.addEventListener('click', open);
  img.addEventListener('click', (e) => (zoomed ? fit() : zoomIn(e)));
  zoom.addEventListener('click', (e) => { if (e.target === zoom) close(); });
  // With a mouse, the zoomed photo follows the pointer
  zoom.addEventListener('mousemove', (e) => {
    if (!zoomed || !matchMedia('(hover: hover)').matches) return;
    zoom.scrollTo((e.clientX / zoom.clientWidth) * (zoom.scrollWidth - zoom.clientWidth), (e.clientY / zoom.clientHeight) * (zoom.scrollHeight - zoom.clientHeight));
  });
  $('#zoomClose').addEventListener('click', close);
  $('#zoomPrev').addEventListener('click', () => showImage(at - 1));
  $('#zoomNext').addEventListener('click', () => showImage(at + 1));
  addEventListener('keydown', (e) => {
    if (zoom.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft' && images.length > 1) showImage(at - 1);
    if (e.key === 'ArrowRight' && images.length > 1) showImage(at + 1);
  });
  addEventListener('hashchange', close);
  addEventListener('resize', () => { if (!zoom.hidden && zoomed) fit(); });
})();
