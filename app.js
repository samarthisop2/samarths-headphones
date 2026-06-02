/* ============================================================
   SAMARTH'S HEADPHONE STORE — APP LOGIC
   Search · Filter · Cart · Theme · Checkout · Order flow
   ============================================================ */

(() => {
  'use strict';

  /* ===========================================================
     1. THEME
     =========================================================== */
  const THEME_KEY = 'samarth-theme';
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0c' : '#f4f3ef');
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

  themeBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ===========================================================
     2. MOBILE MENU
     =========================================================== */
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.querySelector('.nav');
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  /* ===========================================================
     3. UTILITIES
     =========================================================== */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmt = (n) => '$' + (Math.round(n * 100) / 100).toFixed(2);
  const esc = (s) => s.replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

  // Build SVG fallback data URL (deterministic from id, brand, color)
  function svgFallback(p) {
    const c1 = '#1a1a1f', c2 = '#2a2a30';
    const initials = (p.brand.match(/\b\w/g) || [p.brand[0]]).slice(0, 2).join('').toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c1}"/>
          <stop offset="1" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#g)"/>
      <g transform="translate(300,300)" fill="none" stroke="#b08945" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
        <path d="M -130 -30 a 130 130 0 0 1 260 0 v 100 a 22 22 0 0 1 -22 22 h -28 a 16 16 0 0 1 -16 -16 v -88 a 16 16 0 0 1 16 -16 h 6 v 0 a 116 116 0 0 0 -192 0 v 0 h 6 a 16 16 0 0 1 16 16 v 88 a 16 16 0 0 1 -16 16 h -28 a 22 22 0 0 1 -22 -22 z"/>
      </g>
      <text x="300" y="500" text-anchor="middle" font-family="Inter, sans-serif" font-size="36" font-weight="600" fill="#d4a85a" letter-spacing="4">${esc(initials)}</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  /* ===========================================================
     4. TOAST
     =========================================================== */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ===========================================================
     5. POPULATE BRAND FILTER
     =========================================================== */
  const brandFilter = $('#brandFilter');
  const brandList = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  brandList.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b; opt.textContent = b;
    brandFilter.appendChild(opt);
  });

  // Catalog total in shop section
  const catalogTotal = $('#catalogTotal');
  catalogTotal.textContent = `Browse all ${PRODUCTS.length} →`;

  /* ===========================================================
     6. PRODUCT STATE & RENDER
     =========================================================== */
  const PAGE_SIZE = 24;
  const state = {
    filters: { q: '', brand: '', type: '', price: '', sort: 'featured' },
    visible: PAGE_SIZE,
  };

  const grid = $('#productGrid');
  const resultsCount = $('#resultsCount');
  const loadMoreBtn = $('#loadMoreBtn');
  const searchInput = $('#searchInput');
  const searchClear = $('#searchClear');
  const typeFilter  = $('#typeFilter');
  const priceFilter = $('#priceFilter');
  const sortBy      = $('#sortBy');

  function applyFilters() {
    const { q, brand, type, price, sort } = state.filters;
    let list = PRODUCTS.filter(p => p.inStock);

    if (q) {
      const t = q.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(t) ||
        p.brand.toLowerCase().includes(t) ||
        p.baseFamily.toLowerCase().includes(t) ||
        p.type.toLowerCase().includes(t) ||
        p.features.join(' ').toLowerCase().includes(t) ||
        p.color.toLowerCase().includes(t)
      );
    }
    if (brand) list = list.filter(p => p.brand === brand);
    if (type)  list = list.filter(p => p.type === type);
    if (price) {
      const [lo, hi] = price.split('-').map(Number);
      list = list.filter(p => p.price >= lo && p.price <= hi);
    }
    if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating);
    if (sort === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function productCardHTML(p) {
    const tag = p.anc ? 'ANC' : (p.type === 'Studio' ? 'Studio' : 'Wireless');
    const ancChip = p.anc ? `<span>ANC</span>` : '';
    const battChip = p.battery ? `<span>${p.battery}h</span>` : '';
    return `
      <article class="product" data-id="${p.id}">
        <div class="product__photo">
          <span class="product__tag">${esc(tag)}</span>
          <span class="product__brand">${esc(p.brand)}</span>
          <img src="${p.image}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${svgFallback(p)}'" />
        </div>
        <div class="product__body">
          <span class="product__type">${esc(p.type)}</span>
          <h3 class="product__name">${esc(p.name)}</h3>
          <div class="product__feat">
            ${ancChip}${battChip}<span>${esc(p.color)}</span>
          </div>
          <div class="product__foot">
            <div>
              <div class="product__price">${fmt(p.price)}</div>
              <div class="product__rating">★ <b>${p.rating.toFixed(1)}</b> · ${p.reviews.toLocaleString()} reviews</div>
            </div>
            <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart" title="Add to cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const list = applyFilters();
    const slice = list.slice(0, state.visible);
    if (slice.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          <h3>No headphones match your search</h3>
          <p>Try a different brand, type, or price range — or clear all filters to browse the full 2,000-strong catalog.</p>
        </div>`;
    } else {
      grid.innerHTML = slice.map(productCardHTML).join('');
    }
    resultsCount.textContent = `Showing ${Math.min(slice.length, list.length)} of ${list.length} matches · ${PRODUCTS.length} total`;
    loadMoreBtn.hidden = slice.length >= list.length;

    // wire add buttons
    $$('.add-btn', grid).forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = +btn.dataset.add;
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        cart.add(p);
        toast(`${p.brand} ${p.baseFamily} added to cart`);
      });
    });
  }

  /* ===========================================================
     7. SEARCH & FILTERS
     =========================================================== */
  let debounce;
  searchInput.addEventListener('input', (e) => {
    const v = e.target.value;
    state.filters.q = v;
    searchClear.classList.toggle('show', v.length > 0);
    clearTimeout(debounce);
    debounce = setTimeout(() => { state.visible = PAGE_SIZE; render(); }, 100);
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.filters.q = '';
    searchClear.classList.remove('show');
    state.visible = PAGE_SIZE;
    render();
    searchInput.focus();
  });

  brandFilter.addEventListener('change', e => { state.filters.brand = e.target.value; state.visible = PAGE_SIZE; render(); });
  typeFilter.addEventListener('change',  e => { state.filters.type  = e.target.value; state.visible = PAGE_SIZE; render(); });
  priceFilter.addEventListener('change', e => { state.filters.price = e.target.value; state.visible = PAGE_SIZE; render(); });
  sortBy.addEventListener('change',      e => { state.filters.sort  = e.target.value; render(); });

  loadMoreBtn.addEventListener('click', () => {
    state.visible += PAGE_SIZE;
    render();
    // scroll to newly revealed items
    setTimeout(() => {
      const cards = $$('.product');
      cards[state.visible - PAGE_SIZE]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  });

  // Quick-add from compare section
  $$('[data-quick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.quick.toLowerCase();
      const found = PRODUCTS.find(p => p.name.toLowerCase().includes(q));
      if (found) {
        cart.add(found);
        toast(`${found.brand} ${found.baseFamily} added to cart`);
      } else {
        toast('Item not available in catalog');
      }
    });
  });

  /* ===========================================================
     8. CART
     =========================================================== */
  const CART_KEY = 'samarth-cart-v1';
  const cart = {
    items: JSON.parse(localStorage.getItem(CART_KEY) || '[]'),
    save() {
      localStorage.setItem(CART_KEY, JSON.stringify(this.items));
      this.render();
    },
    add(p) {
      const existing = this.items.find(i => i.id === p.id);
      if (existing) existing.qty += 1;
      else this.items.push({
        id: p.id, brand: p.brand, name: p.name, baseFamily: p.baseFamily,
        price: p.price, image: p.image, color: p.color, type: p.type, qty: 1
      });
      this.save();
    },
    setQty(id, qty) {
      const item = this.items.find(i => i.id === id);
      if (!item) return;
      item.qty = Math.max(1, qty);
      this.save();
    },
    remove(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.save();
    },
    count() { return this.items.reduce((s, i) => s + i.qty, 0); },
    subtotal() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
    render() {
      const badge = $('#cartBadge');
      const c = this.count();
      badge.textContent = c;
      badge.classList.toggle('show', c > 0);

      const wrap = $('#cartItems');
      if (this.items.length === 0) {
        wrap.innerHTML = '';
      } else {
        wrap.innerHTML = this.items.map(i => `
          <div class="cart-item" data-id="${i.id}">
            <div class="cart-item__img">
              <img src="${i.image}" alt="${esc(i.brand)} ${esc(i.name)}" loading="lazy" onerror="this.onerror=null;this.src='${svgFallback(i)}'" />
            </div>
            <div class="cart-item__info">
              <div class="cart-item__name" title="${esc(i.name)}">${esc(i.name)}</div>
              <div class="cart-item__brand">${esc(i.brand)} · ${esc(i.type)}</div>
              <div class="cart-item__price">${fmt(i.price)}</div>
              <div class="cart-item__qty">
                <button data-dec="${i.id}" aria-label="Decrease quantity">−</button>
                <span>${i.qty}</span>
                <button data-inc="${i.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button class="cart-item__remove" data-rm="${i.id}" aria-label="Remove">×</button>
          </div>`).join('');
        $$('[data-inc]').forEach(b => b.addEventListener('click', () => cart.setQty(+b.dataset.inc, cart.items.find(i => i.id === +b.dataset.inc).qty + 1)));
        $$('[data-dec]').forEach(b => b.addEventListener('click', () => {
          const id = +b.dataset.dec;
          const item = cart.items.find(i => i.id === id);
          if (item.qty > 1) cart.setQty(id, item.qty - 1);
        }));
        $$('[data-rm]').forEach(b => b.addEventListener('click', () => cart.remove(+b.dataset.rm)));
      }
      $('#cartSubtotal').textContent = fmt(this.subtotal());
      $('#cartTotal').textContent    = fmt(this.subtotal());
      $('#checkoutTotal').textContent = fmt(this.subtotal());
    }
  };
  cart.render();

  /* ===========================================================
     9. DRAWER + MODAL CONTROLLER
     =========================================================== */
  const cartDrawer = $('#cartDrawer');
  const cartBtn = $('#cartBtn');
  const checkoutModal = $('#checkoutModal');
  const successModal = $('#successModal');

  function openDrawer(el) { el.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); }
  function closeDrawer(el) { el.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }
  function openModal(el)  { el.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); }
  function closeModal(el) { el.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }

  cartBtn.addEventListener('click', () => openDrawer(cartDrawer));
  $$('[data-close]', cartDrawer).forEach(b => b.addEventListener('click', () => closeDrawer(cartDrawer)));
  $$('[data-close]', checkoutModal).forEach(b => b.addEventListener('click', () => closeModal(checkoutModal)));
  $$('[data-close]', successModal).forEach(b => b.addEventListener('click', () => closeModal(successModal)));

  // Close drawer/modal on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (cartDrawer.getAttribute('aria-hidden') === 'false')     closeDrawer(cartDrawer);
      if (checkoutModal.getAttribute('aria-hidden') === 'false') closeModal(checkoutModal);
      if (successModal.getAttribute('aria-hidden') === 'false')   closeModal(successModal);
    }
  });

  // Checkout
  $('#checkoutBtn').addEventListener('click', () => {
    if (cart.items.length === 0) { toast('Your cart is empty'); return; }
    closeDrawer(cartDrawer);
    setTimeout(() => openModal(checkoutModal), 250);
  });

  // Place order
  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const orderId = 'SHS-' + Date.now().toString(36).toUpperCase();
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      items: cart.items,
      total: cart.subtotal(),
      customer: {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        zip: formData.get('zip'),
        country: formData.get('country'),
      }
    };
    // Persist to localStorage (demo only)
    const orders = JSON.parse(localStorage.getItem('samarth-orders') || '[]');
    orders.push(order);
    localStorage.setItem('samarth-orders', JSON.stringify(orders));
    // Show success
    $('#orderId').textContent = orderId;
    closeModal(checkoutModal);
    setTimeout(() => openModal(successModal), 200);
    // Reset cart
    cart.items = [];
    cart.save();
    e.target.reset();
  });

  /* ===========================================================
     10. REVEAL ANIMATIONS
     =========================================================== */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'none';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.benefit, .cmp, .review, .section-head, .product').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = `opacity .6s ease ${(i % 8) * 30}ms, transform .6s cubic-bezier(.2,.7,.2,1) ${(i % 8) * 30}ms`;
    io.observe(el);
  });

  /* ===========================================================
     11. INIT
     =========================================================== */
  render();

  // Expose for debug
  window.__samarth = { PRODUCTS, cart, state };
})();
