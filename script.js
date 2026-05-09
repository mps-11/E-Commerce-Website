/* ════════════════════════════════════════════════════
   LUMIO E-COMMERCE — SCRIPT.JS
   Complete functionality: products, cart, auth, UI
   ════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────
   1. PRODUCT DATA — 12 complete sample products
────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Minimalist Leather Watch',
    category: 'Accessories',
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.8,
    reviewCount: 128,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
    ],
    desc: 'A timeless minimalist watch crafted from premium Italian leather. Features precision quartz movement, scratch-resistant sapphire crystal, and water-resistant design. Perfect for formal occasions and everyday wear.',
  },
  {
    id: 2,
    name: 'Pro Runner Sneakers',
    category: 'Footwear',
    price: 129,
    originalPrice: 179,
    discount: 28,
    rating: 4.6,
    reviewCount: 234,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80',
    ],
    desc: 'High-performance running sneakers for maximum comfort and speed. Responsive foam cushioning, breathable mesh upper, and durable rubber outsole for superior grip on all terrain.',
  },
  {
    id: 3,
    name: 'Signature Perfume Set',
    category: 'Beauty',
    price: 89,
    originalPrice: 120,
    discount: 26,
    rating: 4.9,
    reviewCount: 89,
    badge: 'Best Seller',
    img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&q=80',
      'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=600&q=80',
      'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=600&q=80',
    ],
    desc: 'A luxurious signature scent collection featuring three complementary fragrances. Crafted with rare botanical extracts and long-lasting formula. Gift-ready packaging with handcrafted bottle design.',
  },
  {
    id: 4,
    name: 'Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 249,
    originalPrice: 349,
    discount: 29,
    rating: 4.7,
    reviewCount: 312,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80',
    ],
    desc: 'Studio-quality wireless headphones with active noise cancellation. 40-hour battery life, premium 40mm drivers for crystal-clear audio, and foldable design for portability.',
  },
  {
    id: 5,
    name: 'Structured Tote Bag',
    category: 'Accessories',
    price: 145,
    originalPrice: 199,
    discount: 27,
    rating: 4.5,
    reviewCount: 76,
    badge: null,
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1561022588-b47a31ed2b3b?w=600&q=80',
    ],
    desc: 'Meticulously crafted structured tote in genuine full-grain leather. Multiple interior compartments, magnetic snap closure, and detachable crossbody strap for versatile carrying.',
  },
  {
    id: 6,
    name: 'Smart Fitness Tracker',
    category: 'Electronics',
    price: 79,
    originalPrice: 99,
    discount: 20,
    rating: 4.4,
    reviewCount: 198,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600&q=80',
    ],
    desc: 'Track your goals with this advanced smart band. Heart rate monitoring, sleep tracking, 10+ sport modes, and 7-day battery life. Compatible with iOS and Android.',
  },
  {
    id: 7,
    name: 'Merino Wool Crewneck',
    category: 'Clothing',
    price: 95,
    originalPrice: 130,
    discount: 27,
    rating: 4.8,
    reviewCount: 156,
    badge: null,
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
    ],
    desc: 'Ultra-soft 100% Merino wool crewneck sweater. Temperature-regulating, naturally odour-resistant, and machine washable. Available in 12 colours to complement any wardrobe.',
  },
  {
    id: 8,
    name: 'Matte Lip Collection',
    category: 'Beauty',
    price: 45,
    originalPrice: 65,
    discount: 31,
    rating: 4.6,
    reviewCount: 203,
    badge: 'Sale',
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
      'https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=600&q=80',
      'https://images.unsplash.com/photo-1586495777744-4e6232bf4b1a?w=600&q=80',
    ],
    desc: 'Curated set of 6 richly-pigmented matte lip colours in velvet finish. Long-wearing formula holds for 12+ hours, enriched with vitamin E for comfortable all-day wear.',
  },
  {
    id: 9,
    name: '4K Mirrorless Camera',
    category: 'Electronics',
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    rating: 4.9,
    reviewCount: 87,
    badge: 'Hot',
    img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
    ],
    desc: 'Professional-grade mirrorless camera with 24MP full-frame sensor, in-body image stabilisation, and 4K 60fps video. Dual card slots and weather-sealing for any conditions.',
  },
  {
    id: 10,
    name: 'Oxford Derby Shoes',
    category: 'Footwear',
    price: 189,
    originalPrice: 249,
    discount: 24,
    rating: 4.7,
    reviewCount: 64,
    badge: null,
    img: 'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=600&q=80',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80',
    ],
    desc: 'Handcrafted Oxford derby shoes in full-grain calf leather. Goodyear-welted construction for durability. Leather lining and cushioned insole for all-day comfort.',
  },
  {
    id: 11,
    name: 'Slim Fit Chinos',
    category: 'Clothing',
    price: 65,
    originalPrice: 90,
    discount: 28,
    rating: 4.5,
    reviewCount: 321,
    badge: null,
    img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    ],
    desc: 'Tailored slim-fit chinos in stretch-cotton twill. A versatile wardrobe staple that transitions from work to weekend. Available in 8 neutral colourways.',
  },
  {
    id: 12,
    name: 'Hammered Brass Pendant',
    category: 'Accessories',
    price: 55,
    originalPrice: 75,
    discount: 27,
    rating: 4.3,
    reviewCount: 45,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
    imgs: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
    ],
    desc: 'Hand-hammered statement pendant in recycled brass. Each piece is unique, featuring organic textures that catch the light. Comes on a 45cm box chain with lobster clasp.',
  },
];

/* ──────────────────────────────────────────────────────
   2. CATEGORY DATA
────────────────────────────────────────────────────── */
const CATEGORIES = [
  { name: 'Electronics', icon: 'fas fa-laptop',       count: 3 },
  { name: 'Clothing',    icon: 'fas fa-tshirt',        count: 2 },
  { name: 'Footwear',    icon: 'fas fa-shoe-prints',   count: 2 },
  { name: 'Beauty',      icon: 'fas fa-spa',           count: 2 },
  { name: 'Accessories', icon: 'fas fa-gem',           count: 3 },
  { name: 'All',         icon: 'fas fa-th-large',      count: 12 },
];

/* ──────────────────────────────────────────────────────
   3. APPLICATION STATE
────────────────────────────────────────────────────── */
let cart        = JSON.parse(localStorage.getItem('lumio-cart')) || [];
let currentPage = 'home';
let prevPage    = 'home';
let activeFilter = 'All';
let currentProductId = null;
let paymentMethod = 'card';

// Countdown timer values
let timerH = 8, timerM = 34, timerS = 17;

/* ──────────────────────────────────────────────────────
   4. INITIALISATION
────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Hide loader after animation
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('gone');
  }, 2000);

  initTheme();
  initNavbar();
  initCart();
  initCountdown();

  // Render static home page sections
  renderCategories();
  renderHomeProducts();
  buildFilterTabs('home-tabs', filterHome);

  // Render dynamic pages
  buildAllProductTabs();
  renderAllProducts();

  // Cart page badge
  updateCartBadge();
});

/* ──────────────────────────────────────────────────────
   5. PAGE NAVIGATION
────────────────────────────────────────────────────── */
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.classList.remove('active'));

  const target = document.getElementById(`page-${pageId}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  prevPage    = currentPage;
  currentPage = pageId;

  // Refresh page-specific content
  if (pageId === 'cart')     renderCartPage();
  if (pageId === 'checkout') renderCheckoutSummary();

  closeMobileMenu();
}

function goBack() {
  showPage(prevPage || 'products');
}

function scrollTo(id) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function filterAndShow(category) {
  activeFilter = category;
  showPage('products');
  setTimeout(() => {
    setActiveTab('all-tabs', category);
    applyFilters();
  }, 150);
}

/* ──────────────────────────────────────────────────────
   6. NAVBAR
────────────────────────────────────────────────────── */
function initNavbar() {
  // Sticky behaviour
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // Search toggle
  document.getElementById('search-toggle').addEventListener('click', () => {
    const dd = document.getElementById('search-dropdown');
    dd.classList.toggle('open');
    if (dd.classList.contains('open')) {
      setTimeout(() => document.getElementById('global-search').focus(), 300);
    }
  });

  document.getElementById('search-close').addEventListener('click', () => {
    document.getElementById('search-dropdown').classList.remove('open');
    document.getElementById('global-search').value = '';
  });

  // Global search
  document.getElementById('global-search').addEventListener('input', e => {
    const q = e.target.value.trim();
    if (q.length > 1) {
      showPage('products');
      const ps = document.getElementById('product-search');
      if (ps) ps.value = q;
      applyFilters();
    }
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', function () {
    const links = document.getElementById('nav-links');
    const open  = links.classList.toggle('open');
    this.classList.toggle('open', open);
    this.setAttribute('aria-expanded', open);
  });

  // Cart buttons
  document.getElementById('cart-open-btn').addEventListener('click', openCart);
  document.getElementById('cart-close-btn').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
}

function closeMobileMenu() {
  document.getElementById('nav-links').classList.remove('open');
  const ham = document.getElementById('hamburger');
  ham.classList.remove('open');
  ham.setAttribute('aria-expanded', 'false');
  document.getElementById('search-dropdown').classList.remove('open');
}

/* ──────────────────────────────────────────────────────
   7. THEME TOGGLE
────────────────────────────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('lumio-theme') || 'light';
  applyTheme(saved);
  document.getElementById('theme-btn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('lumio-theme', theme);
  const icon = document.querySelector('#theme-btn i');
  if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ──────────────────────────────────────────────────────
   8. TOAST NOTIFICATIONS
────────────────────────────────────────────────────── */
function showToast(message, type = 'success') {
  const iconMap = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const container = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fas ${iconMap[type]}" aria-hidden="true"></i><span>${message}</span>`;
  container.appendChild(t);

  setTimeout(() => {
    t.classList.add('removing');
    setTimeout(() => t.remove(), 300);
  }, 3200);
}

/* ──────────────────────────────────────────────────────
   9. HELPER FUNCTIONS
────────────────────────────────────────────────────── */
function fmtPrice(n) {
  return '$' + Number(n).toFixed(0);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  let stars  = '';
  for (let i = 0; i < 5; i++) {
    stars += i < full ? '★' : '☆';
  }
  return stars;
}

function badgeClass(badge) {
  if (!badge) return '';
  if (badge === 'New')  return 'new';
  if (badge === 'Sale') return 'sale';
  return '';
}

/* ──────────────────────────────────────────────────────
   10. PRODUCT CARD HTML
────────────────────────────────────────────────────── */
function productCardHTML(p) {
  const badge = p.badge
    ? `<span class="pc-badge ${badgeClass(p.badge)}">${p.badge}</span>` : '';
  return `
    <article class="product-card" role="listitem" onclick="openDetail(${p.id})" tabindex="0"
      onkeydown="if(event.key==='Enter')openDetail(${p.id})">
      <div class="pc-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${badge}
        <button class="pc-wish" onclick="event.stopPropagation(); toggleWish(this)" aria-label="Add to wishlist">
          <i class="far fa-heart" aria-hidden="true"></i>
        </button>
      </div>
      <div class="pc-body">
        <div class="pc-cat">${p.category}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-stars" aria-label="${p.rating} out of 5 stars">
          ${renderStars(p.rating)} <span>(${p.reviewCount})</span>
        </div>
        <div class="pc-bottom">
          <div class="pc-price">
            ${fmtPrice(p.price)} <del>${fmtPrice(p.originalPrice)}</del>
          </div>
          <button class="pc-add" onclick="event.stopPropagation(); addToCart(${p.id})" aria-label="Add ${p.name} to cart">
            <i class="fas fa-plus" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </article>`;
}

/* ──────────────────────────────────────────────────────
   11. HOME PAGE SECTIONS
────────────────────────────────────────────────────── */
function renderCategories() {
  const grid = document.getElementById('cat-grid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" role="listitem" onclick="filterAndShow('${c.name}')"
      tabindex="0" onkeydown="if(event.key==='Enter')filterAndShow('${c.name}')">
      <div class="cat-icon" aria-hidden="true"><i class="${c.icon}"></i></div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} items</div>
    </div>`).join('');
}

function renderHomeProducts(category = 'All') {
  const grid = document.getElementById('home-products');
  if (!grid) return;
  const list = category === 'All'
    ? PRODUCTS.slice(0, 8)
    : PRODUCTS.filter(p => p.category === category).slice(0, 8);
  grid.innerHTML = list.map(productCardHTML).join('');
}

function filterHome(category) {
  renderHomeProducts(category);
}

/* ──────────────────────────────────────────────────────
   12. FILTER TABS (reusable)
────────────────────────────────────────────────────── */
function buildFilterTabs(containerId, onClickFn) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  container.innerHTML = cats.map((cat, i) => `
    <button class="filter-tab ${i === 0 ? 'active' : ''}"
      onclick="setActiveTab('${containerId}', '${cat}'); ${onClickFn.name}('${cat}')"
      role="tab" aria-selected="${i === 0}" aria-label="Filter by ${cat}">
      ${cat}
    </button>`).join('');
}

function setActiveTab(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.filter-tab').forEach(btn => {
    const active = btn.textContent.trim() === category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active);
  });
}

/* ──────────────────────────────────────────────────────
   13. PRODUCTS PAGE
────────────────────────────────────────────────────── */
function buildAllProductTabs() {
  const container = document.getElementById('all-tabs');
  if (!container) return;
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  container.innerHTML = cats.map((cat, i) => `
    <button class="filter-tab ${cat === activeFilter ? 'active' : ''}"
      onclick="setCategory('${cat}')"
      role="tab" aria-selected="${cat === activeFilter}">
      ${cat}
    </button>`).join('');
}

function setCategory(cat) {
  activeFilter = cat;
  setActiveTab('all-tabs', cat);
  applyFilters();
}

function applyFilters() {
  const query  = (document.getElementById('product-search')?.value || '').toLowerCase().trim();
  const sortBy = document.getElementById('sort-select')?.value || 'default';

  let list = PRODUCTS.filter(p => {
    const matchCat = activeFilter === 'All' || p.category === activeFilter;
    const matchQ   = !query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchCat && matchQ;
  });

  if (sortBy === 'price-low')   list.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high')  list.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating')      list.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'discount')    list.sort((a, b) => b.discount - a.discount);

  const grid     = document.getElementById('all-products');
  const noResult = document.getElementById('no-results');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResult?.classList.remove('hidden');
  } else {
    noResult?.classList.add('hidden');
    grid.innerHTML = list.map(productCardHTML).join('');
  }
}

function renderAllProducts() {
  applyFilters();
}

/* ──────────────────────────────────────────────────────
   14. PRODUCT DETAIL PAGE
────────────────────────────────────────────────────── */
function openDetail(id) {
  currentProductId = id;
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  const reviews = [
    { initials: 'SR', name: 'Sarah R.',   date: 'Dec 2024', stars: 5, text: 'Absolutely love this product! The quality exceeded my expectations. Fast shipping and great packaging.' },
    { initials: 'MK', name: 'Marcus K.',  date: 'Nov 2024', stars: 5, text: 'Really happy with this purchase. Exactly as described and delivered promptly. Would definitely recommend!' },
    { initials: 'JP', name: 'Jamie P.',   date: 'Oct 2024', stars: 4, text: 'Outstanding craftsmanship. This is exactly what I was looking for. Will definitely buy again.' },
  ];

  const thumbsHTML = p.imgs.map((img, i) => `
    <img src="${img}" alt="View ${i + 1}" class="detail-thumb ${i === 0 ? 'active' : ''}"
      onclick="switchMainImage(this, '${img}')" loading="lazy" />`).join('');

  const reviewsHTML = reviews.map(r => `
    <div class="review-item">
      <div class="review-header">
        <div class="review-avatar" aria-hidden="true">${r.initials}</div>
        <div><span class="review-name">${r.name}</span><span class="review-date">${r.date}</span></div>
      </div>
      <div class="review-stars" aria-label="${r.stars} stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-text">${r.text}</p>
    </div>`).join('');

  document.getElementById('detail-content').innerHTML = `
    <div class="detail-layout">
      <div class="detail-gallery">
        <img id="main-img" src="${p.imgs[0]}" alt="${p.name}" class="detail-main-img" />
        <div class="detail-thumbs">${thumbsHTML}</div>
      </div>
      <div class="detail-info">
        <div class="detail-cat">${p.category}</div>
        <h1 class="detail-name">${p.name}</h1>
        <div class="detail-rating">
          <span class="detail-stars" aria-label="${p.rating} out of 5">${renderStars(p.rating)}</span>
          <strong>${p.rating}</strong>
          <span style="color:var(--ink-4);font-size:0.875rem">(${p.reviewCount} reviews)</span>
        </div>
        <div class="detail-price-row">
          <span class="detail-price">${fmtPrice(p.price)}</span>
          <span class="detail-original">${fmtPrice(p.originalPrice)}</span>
          <span class="detail-off">${p.discount}% OFF</span>
        </div>
        <p class="detail-desc">${p.desc}</p>
        <div class="detail-divider"></div>
        <div class="qty-label">Quantity</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(-1)" aria-label="Decrease quantity">−</button>
          <input type="number" id="detail-qty" class="qty-input" value="1" min="1" max="99" readonly aria-label="Quantity" />
          <button class="qty-btn" onclick="changeQty(1)" aria-label="Increase quantity">+</button>
        </div>
        <div class="detail-cta-row">
          <button class="btn-primary" onclick="addToCartFromDetail()">
            <i class="fas fa-shopping-bag" aria-hidden="true"></i> Add to Cart
          </button>
          <button class="btn-buynow" onclick="buyNow()">
            <i class="fas fa-bolt" aria-hidden="true"></i> Buy Now
          </button>
        </div>
        <div class="detail-features">
          <span class="detail-feature"><i class="fas fa-truck" aria-hidden="true"></i> Free Shipping</span>
          <span class="detail-feature"><i class="fas fa-undo" aria-hidden="true"></i> 30-Day Returns</span>
          <span class="detail-feature"><i class="fas fa-shield-alt" aria-hidden="true"></i> 2-Year Warranty</span>
        </div>
      </div>
    </div>
    <div class="detail-reviews">
      <h3>Customer Reviews <span style="font-size:0.9rem;color:var(--ink-4);font-weight:400">(${p.reviewCount})</span></h3>
      <div class="review-list" role="list">${reviewsHTML}</div>
    </div>`;

  showPage('detail');
}

function switchMainImage(thumbEl, src) {
  document.getElementById('main-img').src = src;
  document.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function changeQty(delta) {
  const input = document.getElementById('detail-qty');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  val = Math.max(1, Math.min(99, val));
  input.value = val;
}

function addToCartFromDetail() {
  if (!currentProductId) return;
  const qty = parseInt(document.getElementById('detail-qty')?.value) || 1;
  addToCartById(currentProductId, qty);
  openCart();
}

function buyNow() {
  if (!currentProductId) return;
  addToCartFromDetail();
  setTimeout(() => { closeCart(); showPage('checkout'); }, 400);
}

/* ──────────────────────────────────────────────────────
   15. CART MANAGEMENT
────────────────────────────────────────────────────── */
function initCart() {
  renderMiniCart();
}

function addToCart(productId) {
  addToCartById(productId, 1);
}

function addToCartById(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  saveCart();
  updateCartBadge();
  renderMiniCart();
  showToast(`${product.name} added to cart!`, 'success');
}

function removeCartItem(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartBadge();
  renderMiniCart();
  if (currentPage === 'cart') renderCartPage();
  showToast('Item removed from cart', 'info');
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) {
    removeCartItem(productId);
    return;
  }
  saveCart();
  updateCartBadge();
  renderMiniCart();
  if (currentPage === 'cart') renderCartPage();
}

function saveCart() {
  localStorage.setItem('lumio-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function updateCartBadge() {
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = totalItems;
    badge.classList.add('pop');
    setTimeout(() => badge.classList.remove('pop'), 350);
  }
  const countEl = document.getElementById('cart-page-count');
  if (countEl) countEl.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''} in your cart`;
}

/* ──────────────────────────────────────────────────────
   16. MINI CART SIDEBAR
────────────────────────────────────────────────────── */
function openCart() {
  document.getElementById('mini-cart').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
  document.getElementById('cart-overlay').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  renderMiniCart();
}

function closeCart() {
  document.getElementById('mini-cart').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
  document.getElementById('cart-overlay').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderMiniCart() {
  const body   = document.getElementById('mc-body');
  const footer = document.getElementById('mc-footer');
  const emptyEl = document.getElementById('mc-empty');
  if (!body) return;

  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = 'block';
    if (footer)  footer.style.display = 'none';
    // Clear any cart items
    body.querySelectorAll('.mc-item').forEach(el => el.remove());
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footer)  footer.style.display = 'block';

  // Remove old items, re-render
  body.querySelectorAll('.mc-item').forEach(el => el.remove());
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'mc-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="mc-item-img" />
      <div class="mc-item-info">
        <div class="mc-item-cat">${item.category}</div>
        <div class="mc-item-name">${item.name}</div>
        <div class="mc-item-price">${fmtPrice(item.price)}</div>
        <div class="mc-item-qty">
          <button class="mc-qty-btn" onclick="updateCartQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
          <span class="mc-qty-val">${item.qty}</span>
          <button class="mc-qty-btn" onclick="updateCartQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <i class="fas fa-times mc-remove" onclick="removeCartItem(${item.id})" role="button" tabindex="0" aria-label="Remove ${item.name}" onkeydown="if(event.key==='Enter')removeCartItem(${item.id})"></i>`;
    body.appendChild(div);
  });

  // Update totals
  const subtotal  = getCartTotal();
  const shipping  = subtotal >= 50 ? 0 : 9.99;
  const total     = subtotal + shipping;

  const subEl  = document.getElementById('mc-subtotal');
  const shipEl = document.getElementById('mc-shipping');
  const totEl  = document.getElementById('mc-total');
  if (subEl)  subEl.textContent  = fmtPrice(subtotal);
  if (shipEl) shipEl.textContent = shipping === 0 ? 'Free' : fmtPrice(shipping);
  if (totEl)  totEl.textContent  = fmtPrice(total);
}

/* ──────────────────────────────────────────────────────
   17. FULL CART PAGE
────────────────────────────────────────────────────── */
function renderCartPage() {
  updateCartBadge();
  const itemsEl   = document.getElementById('cart-page-items');
  const summaryEl = document.getElementById('cart-page-summary');
  if (!itemsEl || !summaryEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty-state">
        <i class="fas fa-shopping-bag" aria-hidden="true"></i>
        <h3>Your cart is empty</h3>
        <p>Add some items to get started!</p>
        <button class="btn-primary" onclick="showPage('products')">
          <i class="fas fa-arrow-right" aria-hidden="true"></i> Start Shopping
        </button>
      </div>`;
    summaryEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" role="listitem">
      <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
      <div>
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${fmtPrice(item.price)} each</div>
        <div class="cart-item-row">
          <div class="cart-qty-ctrl">
            <button class="cart-qty-btn" onclick="updateCartQty(${item.id}, -1)" aria-label="Decrease">−</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button class="cart-qty-btn" onclick="updateCartQty(${item.id}, 1)" aria-label="Increase">+</button>
          </div>
          <span class="cart-item-total">${fmtPrice(item.price * item.qty)}</span>
          <i class="fas fa-trash cart-item-del" onclick="removeCartItem(${item.id})"
            role="button" tabindex="0" aria-label="Remove ${item.name}"></i>
        </div>
      </div>
    </div>`).join('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax      = subtotal * 0.08;
  const total    = subtotal + shipping + tax;

  summaryEl.innerHTML = `
    <div class="cart-summary-card">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${fmtPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : fmtPrice(shipping)}</span></div>
      <div class="summary-row"><span>Tax (8%)</span><span>${fmtPrice(tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>
      <button class="btn-primary btn-full" onclick="showPage('checkout')">
        <i class="fas fa-lock" aria-hidden="true"></i> Proceed to Checkout
      </button>
      <button class="btn-ghost btn-full" onclick="showPage('products')">Continue Shopping</button>
    </div>`;
}

/* ──────────────────────────────────────────────────────
   18. CHECKOUT PAGE
────────────────────────────────────────────────────── */
function selectPayment(method) {
  paymentMethod = method;
  document.querySelectorAll('.payment-opt').forEach(opt => opt.classList.remove('selected'));
  document.getElementById(`pm-${method}`)?.classList.add('selected');

  const cardFields = document.getElementById('card-fields');
  if (cardFields) cardFields.style.display = method === 'card' ? 'block' : 'none';
}

function fmtCard(input) {
  let val = input.value.replace(/\D/g, '').slice(0, 16);
  val = val.replace(/(.{4})/g, '$1 ').trim();
  input.value = val;
}

function renderCheckoutSummary() {
  const itemsEl  = document.getElementById('co-items');
  const totalsEl = document.getElementById('co-totals');
  if (!itemsEl || !totalsEl) return;

  itemsEl.innerHTML = cart.length === 0
    ? '<p style="color:var(--ink-4);font-size:0.875rem">Cart is empty.</p>'
    : cart.map(item => `
        <div class="co-item">
          <img src="${item.img}" alt="${item.name}" />
          <div class="co-item-info">
            <span>${item.name}</span>
            <small>Qty: ${item.qty}</small>
          </div>
          <span class="co-item-price">${fmtPrice(item.price * item.qty)}</span>
        </div>`).join('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax      = subtotal * 0.08;
  const total    = subtotal + shipping + tax;

  totalsEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${fmtPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : fmtPrice(shipping)}</span></div>
    <div class="summary-row"><span>Tax</span><span>${fmtPrice(tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>`;
}

function placeOrder() {
  // Basic validation
  const first   = document.getElementById('b-first')?.value.trim();
  const email   = document.getElementById('b-email')?.value.trim();
  const address = document.getElementById('s-address')?.value.trim();

  if (!first || !email || !address) {
    showToast('Please fill in all required fields', 'error');
    return;
  }
  if (!email.includes('@')) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  // Generate order ID and show success modal
  const orderId = '#LM-' + Math.floor(10000 + Math.random() * 90000);
  const orderEl = document.getElementById('modal-order-id');
  if (orderEl) orderEl.textContent = orderId;

  document.getElementById('success-modal')?.classList.remove('hidden');

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();
  renderMiniCart();
}

function closeModal() {
  document.getElementById('success-modal')?.classList.add('hidden');
  showPage('home');
}

/* ──────────────────────────────────────────────────────
   19. AUTH FORMS
────────────────────────────────────────────────────── */
function doLogin(e) {
  e.preventDefault();
  const email   = document.getElementById('l-email');
  const pass    = document.getElementById('l-pass');
  const emailErr = document.getElementById('l-email-err');
  const passErr  = document.getElementById('l-pass-err');
  let valid = true;

  emailErr.textContent = '';
  passErr.textContent  = '';
  email.classList.remove('err');
  pass.classList.remove('err');

  if (!email.value || !email.value.includes('@')) {
    emailErr.textContent = 'Please enter a valid email address';
    email.classList.add('err');
    valid = false;
  }
  if (pass.value.length < 6) {
    passErr.textContent = 'Password must be at least 6 characters';
    pass.classList.add('err');
    valid = false;
  }

  if (valid) {
    showToast('Welcome back to Lumio! 🎉', 'success');
    setTimeout(() => showPage('home'), 800);
  }
}

function doRegister(e) {
  e.preventDefault();
  const first   = document.getElementById('r-first');
  const email   = document.getElementById('r-email');
  const pass    = document.getElementById('r-pass');
  const confirm = document.getElementById('r-confirm');
  const terms   = document.getElementById('r-terms');
  let valid = true;

  ['r-first-err', 'r-email-err', 'r-pass-err', 'r-confirm-err'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  [first, email, pass, confirm].forEach(el => el?.classList.remove('err'));

  if (!first?.value.trim() || first.value.trim().length < 2) {
    document.getElementById('r-first-err').textContent = 'First name is required (min 2 characters)';
    first?.classList.add('err');
    valid = false;
  }
  if (!email?.value || !email.value.includes('@')) {
    document.getElementById('r-email-err').textContent = 'Please enter a valid email address';
    email?.classList.add('err');
    valid = false;
  }
  if (!pass?.value || pass.value.length < 8) {
    document.getElementById('r-pass-err').textContent = 'Password must be at least 8 characters';
    pass?.classList.add('err');
    valid = false;
  }
  if (pass?.value !== confirm?.value) {
    document.getElementById('r-confirm-err').textContent = 'Passwords do not match';
    confirm?.classList.add('err');
    valid = false;
  }
  if (!terms?.checked) {
    showToast('Please accept the terms and conditions', 'error');
    valid = false;
  }

  if (valid) {
    showToast('Account created successfully! Welcome to Lumio 🎉', 'success');
    setTimeout(() => showPage('home'), 800);
  }
}

function toggleEye(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon  = btn?.querySelector('i');
  if (!input || !icon) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

function checkStrength(val) {
  const bar   = document.getElementById('strength-bar');
  const label = document.getElementById('strength-label');
  if (!bar || !label) return;

  bar.className = 'strength-bar';
  if (!val) { label.textContent = ''; return; }

  const hasUpper  = /[A-Z]/.test(val);
  const hasNumber = /[0-9]/.test(val);
  const hasSymbol = /[^a-zA-Z0-9]/.test(val);

  if (val.length < 6) {
    bar.classList.add('weak');
    label.textContent = 'Weak';
    label.style.color = 'var(--red)';
  } else if (val.length < 10 || !hasUpper || !hasNumber) {
    bar.classList.add('medium');
    label.textContent = 'Medium';
    label.style.color = 'var(--gold)';
  } else if (hasUpper && hasNumber && hasSymbol && val.length >= 10) {
    bar.classList.add('strong');
    label.textContent = 'Strong';
    label.style.color = 'var(--green)';
  } else {
    bar.classList.add('medium');
    label.textContent = 'Medium';
  }
}

/* ──────────────────────────────────────────────────────
   20. NEWSLETTER
────────────────────────────────────────────────────── */
function subscribe(e) {
  e.preventDefault();
  const input = document.getElementById('nl-email');
  if (!input?.value || !input.value.includes('@')) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  showToast('Subscribed! Welcome to the Lumio family 🌟', 'success');
  input.value = '';
}

/* ──────────────────────────────────────────────────────
   21. WISHLIST TOGGLE
────────────────────────────────────────────────────── */
function toggleWish(btn) {
  const icon = btn?.querySelector('i');
  if (!icon) return;
  const isActive = icon.classList.contains('fas');
  if (isActive) {
    icon.className = 'far fa-heart';
    btn.style.color = '';
    btn.style.borderColor = '';
    showToast('Removed from wishlist', 'info');
  } else {
    icon.className = 'fas fa-heart';
    btn.style.color = 'var(--red)';
    btn.style.borderColor = 'var(--red)';
    showToast('Added to wishlist!', 'success');
  }
}

/* ──────────────────────────────────────────────────────
   22. COUNTDOWN TIMER
────────────────────────────────────────────────────── */
function initCountdown() {
  setInterval(() => {
    timerS--;
    if (timerS < 0) { timerS = 59; timerM--; }
    if (timerM < 0) { timerM = 59; timerH--; }
    if (timerH < 0) { timerH = 23; }

    const hEl = document.getElementById('dt-h');
    const mEl = document.getElementById('dt-m');
    const sEl = document.getElementById('dt-s');

    if (hEl) hEl.textContent = String(timerH).padStart(2, '0');
    if (mEl) mEl.textContent = String(timerM).padStart(2, '0');
    if (sEl) sEl.textContent = String(timerS).padStart(2, '0');
  }, 1000);
}

/* ──────────────────────────────────────────────────────
   23. MISC — click outside, prevent hash navigation
────────────────────────────────────────────────────── */
document.addEventListener('click', e => {
  const search  = document.getElementById('search-dropdown');
  const toggle  = document.getElementById('search-toggle');
  if (search?.classList.contains('open')
    && !search.contains(e.target)
    && !toggle?.contains(e.target)) {
    search.classList.remove('open');
  }
});

// Prevent empty hash navigation
document.addEventListener('click', e => {
  if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
    e.preventDefault();
  }
});