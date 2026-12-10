/* ─────────────────────────────────────────────
   SUISEN — shop logic & animations
   Edit the PRODUCT block to change name, price,
   colours, images or sizes.
   ───────────────────────────────────────────── */

// Categories shown as tabs in the collection and as links in the header.
const CATEGORIES = [
  { id: 'dresses', name: 'Dresses' },
  { id: 'tops', name: 'Tops' },
  { id: 'bottoms', name: 'Bottoms' },
  { id: 'knit', name: 'Knit' },
];

const PRODUCT = {
  name: 'The Suisen Dress',
  category: 'dresses',
  price: 160,
  currency: 'EUR',
  locale: 'en-IE',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: [
    {
      id: 'bordeaux',
      name: 'Bordeaux',
      hex: '#5a2333',
      images: [
        { src: 'assets/img/dress-bordeaux-front.webp', alt: 'Suisen Dress in Bordeaux, front' },
        { src: 'assets/img/dress-bordeaux-back.webp', alt: 'Suisen Dress in Bordeaux, open back' },
      ],
    },
  ],
};

// Shown in the bag when "Checkout" is pressed, until a payment provider is connected.
const CHECKOUT_MESSAGE = 'Online checkout is opening soon. To order now, message us on Instagram @suisen_design.';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n) => new Intl.NumberFormat(PRODUCT.locale, { style: 'currency', currency: PRODUCT.currency, minimumFractionDigits: 0 }).format(n);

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
  heroTargets.forEach((el) => el.classList.add('is-in'));
};
setTimeout(startHero, reduceMotion ? 0 : 1750);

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
  header.classList.toggle('is-scrolled', y > 40);
  header.classList.toggle('is-hidden', y > lastY && y > 400);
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

/* ───────── Product ───────── */
const state = { color: PRODUCT.colors[0], size: null, image: 0 };
const galleryMain = $('#galleryMain');
const thumbs = $('#galleryThumbs');
const swatches = $('#swatches');
const sizes = $('#sizes');
const addBtn = $('#addToBag');
const addLabel = $('#addLabel');
const sizeHint = $('#sizeHint');

$('#price').textContent = money(PRODUCT.price);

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
  if (!carousel.matches) return;
  const i = Math.round(slides.scrollLeft / slides.clientWidth);
  if (i !== state.image && state.color.images[i]) setActive(i);
}, { passive: true });

const renderSlides = () => {
  slides.innerHTML = state.color.images
    .map((img) => `<img src="${img.src}" alt="${img.alt}" width="941" height="1672" draggable="false">`)
    .join('');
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

let switchTimer;
const selectColor = (id, instant = false) => {
  const color = PRODUCT.colors.find((c) => c.id === id);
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

const updateAddLabel = () => {
  addLabel.textContent = state.size ? `Add to bag — ${money(PRODUCT.price)}` : 'Select a size';
  $('#buybarLabel').textContent = state.size ? 'Add to bag' : 'Select size';
  $('#buybarMeta').textContent = [state.color.name, state.size, money(PRODUCT.price)].filter(Boolean).join(' · ');
};

PRODUCT.colors.forEach((c) => {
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

PRODUCT.sizes.forEach((s) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'size';
  b.setAttribute('role', 'radio');
  b.setAttribute('aria-checked', 'false');
  b.innerHTML = `<span>${s}</span>`;
  b.addEventListener('click', () => {
    state.size = s;
    sizeHint.textContent = '';
    $$('.size', sizes).forEach((el) => el.setAttribute('aria-checked', String(el === b)));
    updateAddLabel();
  });
  sizes.append(b);
});

selectColor(state.color.id, true);

// "Shop Bordeaux" / shade tiles pre-select a colour
$$('[data-pick]').forEach((el) => el.addEventListener('click', () => selectColor(el.dataset.pick)));

/* ───────── Collection: category tabs + grid ───────── */
const PRODUCTS = [PRODUCT]; // every product listed in the collection grid
const tabsEl = $('#tabs');
const gridEl = $('#grid');
let activeCat = null;
let gridTimer;

const renderGrid = () => {
  const cat = CATEGORIES.find((c) => c.id === activeCat);
  const items = PRODUCTS.filter((pr) => pr.category === activeCat);
  gridEl.innerHTML = items.length
    ? items.map((pr, i) => {
        const imgs = pr.colors[0].images;
        return `
        <a class="card" href="#shop" style="--i:${i}">
          <div class="frame frame--product">
            <img src="${imgs[0].src}" alt="${imgs[0].alt}" width="941" height="1672" loading="lazy">
            ${imgs[1] ? `<img src="${imgs[1].src}" alt="" width="941" height="1672" loading="lazy">` : ''}
          </div>
          <div class="card__info"><span class="card__name">${pr.name}</span><span class="card__price">${money(pr.price)}</span></div>
        </a>`;
      }).join('')
    : `<div class="grid__empty"><p>Coming soon</p><span>${cat.name} will arrive with the next pieces.</span></div>`;
};

const selectCategory = (id, instant = false) => {
  if (!CATEGORIES.some((c) => c.id === id) || id === activeCat) return;
  activeCat = id;
  $$('.tab', tabsEl).forEach((t) => {
    const on = t.dataset.cat === id;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && tabsEl.scrollWidth > tabsEl.clientWidth) tabsEl.scrollTo({ left: t.offsetLeft - tabsEl.clientWidth / 2 + t.offsetWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  clearTimeout(gridTimer);
  if (instant || reduceMotion) { renderGrid(); return; }
  gridEl.classList.add('is-switching');
  gridTimer = setTimeout(() => { renderGrid(); gridEl.classList.remove('is-switching'); }, 400);
};

CATEGORIES.forEach((c) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tab';
  b.dataset.cat = c.id;
  b.setAttribute('role', 'tab');
  b.textContent = c.name;
  b.addEventListener('click', () => selectCategory(c.id));
  tabsEl.append(b);
});
tabsEl.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const i = CATEGORIES.findIndex((c) => c.id === activeCat);
  const next = CATEGORIES[(i + (e.key === 'ArrowRight' ? 1 : -1) + CATEGORIES.length) % CATEGORIES.length];
  selectCategory(next.id);
  $(`.tab[data-cat="${next.id}"]`, tabsEl).focus();
});
selectCategory(CATEGORIES[0].id, true);

// Header category links jump to the collection with that tab open
$$('[data-cat]:not(.tab)').forEach((el) => el.addEventListener('click', () => selectCategory(el.dataset.cat)));

/* ───────── Bag ───────── */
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
bag = bag.filter((it) => PRODUCT.colors.some((c) => c.id === it.color) && PRODUCT.sizes.includes(it.size) && it.qty > 0);

const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bag)); } catch { /* private mode */ } };

const renderBag = () => {
  const count = bag.reduce((n, it) => n + it.qty, 0);
  cartCount.textContent = count;
  cartFoot.hidden = count === 0;
  cartNote.textContent = DEFAULT_NOTE;

  if (!count) {
    cartBody.innerHTML = '<div class="cart__empty"><p>Your bag is empty.</p><a class="link link--underlined" href="#shop" data-close>Discover the dress</a></div>';
    return;
  }

  cartBody.innerHTML = bag.map((it, i) => {
    const color = PRODUCT.colors.find((c) => c.id === it.color);
    return `
      <div class="item" style="--i:${i}">
        <img class="item__img" src="${color.images[0].src}" alt="${color.images[0].alt}">
        <div class="item__info">
          <p class="item__name">${PRODUCT.name}</p>
          <p class="item__meta">${color.name} · ${it.size}</p>
          <button class="link item__remove" type="button" data-remove="${i}" style="align-self:flex-start">Remove</button>
          <div class="item__row">
            <div class="qty">
              <button type="button" data-qty="${i}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span aria-label="Quantity">${it.qty}</span>
              <button type="button" data-qty="${i}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <span class="item__price">${money(it.qty * PRODUCT.price)}</span>
          </div>
        </div>
      </div>`;
  }).join('');
  $('#cartTotal').textContent = money(count * PRODUCT.price);
};

let lastFocus = null;
const openCart = () => {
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
  setTimeout(() => { scrim.hidden = true; }, 800);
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

const addToBag = () => {
  if (!state.size) {
    sizeHint.textContent = 'Please choose a size';
    if (carousel.matches) sizes.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    addBtn.classList.remove('is-shake');
    void addBtn.offsetWidth;
    addBtn.classList.add('is-shake');
    return;
  }
  const existing = bag.find((it) => it.color === state.color.id && it.size === state.size);
  if (existing) existing.qty += 1;
  else bag.push({ color: state.color.id, size: state.size, qty: 1 });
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

/* ───────── Sticky buy bar (small screens) ───────── */
const buybar = $('#buybar');
const inView = new Set();
const barIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
  const show = inView.size === 0;
  buybar.classList.toggle('is-visible', show);
  buybar.inert = !show;
}, { rootMargin: '-80px 0px 0px 0px' }); // ignore the strip hidden under the header
[hero, addBtn, $('.footer')].forEach((el) => barIO.observe(el));
$('#buybarBtn').addEventListener('click', addToBag);

$('#checkout').addEventListener('click', () => { cartNote.textContent = CHECKOUT_MESSAGE; });

renderBag();
$('#year').textContent = new Date().getFullYear();
