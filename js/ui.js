/* ==========================================================================
   Maison Crème — Shared UI Components, Drawers, Navigation & Animations
   ========================================================================== */

window.BakeryUI = (function () {
  const { brand } = window.BakeryData;

  function currentPageKey() {
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith('shop.html')) return 'shop';
    if (path.endsWith('product.html')) return 'shop';
    if (path.endsWith('custom-cake.html')) return 'custom';
    if (path.endsWith('cart.html')) return 'cart';
    if (path.endsWith('contact.html')) return 'contact';
    return 'home';
  }

  function buildWhatsAppUrl(customMessage) {
    const cart = window.BakeryStore.getCart();
    let msg = customMessage;
    if (!msg) {
      if (cart.length > 0) {
        const lines = cart.map(
          (i) => `• ${i.qty}x ${i.name}${i.size ? ' (' + i.size + ')' : ''} — ${window.BakeryStore.formatMoney(i.price * i.qty)}`
        );
        const totals = window.BakeryStore.getTotals('delivery');
        msg = `Bonjour ${brand.name}! I'd like to place an order:\n\n${lines.join('\n')}\n\nEstimated Total: ${window.BakeryStore.formatMoney(totals.total)}`;
      } else {
        msg = `Bonjour ${brand.name}! I'd love to inquire about fresh pastries and custom cake orders.`;
      }
    }
    return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function renderHeader() {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;

    const active = currentPageKey();
    const isHome = active === 'home';
    const aboutHref = isHome ? '#about' : 'index.html#about';
    const galleryHref = isHome ? '#gallery' : 'index.html#gallery';

    mount.innerHTML = `
      <div class="top-ribbon">
        Baked fresh at 5:30 AM daily · Free local delivery on orders over <span>$50</span> · Use code <span>SWEET10</span> for 10% off
      </div>
      <header class="site-header" id="site-header">
        <div class="container nav-inner">
          <a href="index.html" class="brand-logo" aria-label="${brand.name} Home">
            <span class="brand-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                <path d="M12 3c2.5 0 4.5 1.8 4.8 4.2 1.9.5 3.2 2.2 3.2 4.3 0 2.4-2 4.5-4.5 4.5H8.5C6 16 4 13.9 4 11.5c0-2.1 1.3-3.8 3.2-4.3C7.5 4.8 9.5 3 12 3Z"/>
                <path d="M6 16l1 4.5a1.5 1.5 0 0 0 1.5 1.2h7a1.5 1.5 0 0 0 1.5-1.2L18 16"/>
              </svg>
            </span>
            <span class="brand-text">
              <span class="brand-name">${brand.name}</span>
              <span class="brand-tagline">Artisan Patisserie</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Main navigation">
            <a href="index.html" class="nav-link ${active === 'home' ? 'is-active' : ''}">Home</a>
            <a href="${aboutHref}" class="nav-link">About Us</a>
            <a href="shop.html" class="nav-link ${active === 'shop' ? 'is-active' : ''}">Our Menu</a>
            <a href="shop.html" class="nav-link">Shop</a>
            <a href="custom-cake.html" class="nav-link ${active === 'custom' ? 'is-active' : ''}">Custom Cakes</a>
            <a href="${galleryHref}" class="nav-link">Gallery</a>
            <a href="contact.html" class="nav-link ${active === 'contact' ? 'is-active' : ''}">Contact</a>
          </nav>

          <div class="nav-actions">
            <button type="button" class="cart-btn" id="open-cart-btn" aria-label="Open shopping cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span>Cart</span>
              <span class="cart-badge" id="nav-cart-count">0</span>
            </button>
            <button type="button" class="mobile-menu-toggle" id="open-mobile-nav" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">
        <div class="mobile-nav-backdrop" data-close-mobile></div>
        <div class="mobile-nav-panel">
          <div class="mobile-nav-header">
            <span class="brand-name">${brand.name}</span>
            <button type="button" class="mobile-menu-toggle" style="display:inline-flex" data-close-mobile aria-label="Close navigation menu">✕</button>
          </div>
          <div class="mobile-nav-list">
            <a href="index.html" class="${active === 'home' ? 'is-active' : ''}">Home <span>→</span></a>
            <a href="${aboutHref}" data-close-mobile>About Us <span>→</span></a>
            <a href="shop.html" class="${active === 'shop' ? 'is-active' : ''}">Our Menu & Shop <span>→</span></a>
            <a href="custom-cake.html" class="${active === 'custom' ? 'is-active' : ''}">Custom Cake Studio <span>→</span></a>
            <a href="${galleryHref}" data-close-mobile>Gallery <span>→</span></a>
            <a href="contact.html" class="${active === 'contact' ? 'is-active' : ''}">Contact Us <span>→</span></a>
            <a href="cart.html" class="${active === 'cart' ? 'is-active' : ''}">Cart & Checkout <span>→</span></a>
          </div>
          <div style="margin-top:auto; display:grid; gap:0.75rem;">
            <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener" class="btn btn-whatsapp btn--full">Order on WhatsApp</a>
          </div>
        </div>
      </div>
    `;

    const header = document.getElementById('site-header');
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      },
      { passive: true }
    );

    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const openBtn = document.getElementById('open-mobile-nav');
    openBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
    });
    mobileDrawer.querySelectorAll('[data-close-mobile]').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  }

  function renderCartDrawerShell() {
    if (document.getElementById('cart-drawer')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <aside class="cart-drawer" id="cart-drawer" aria-hidden="true" aria-label="Shopping Cart">
        <div class="cart-drawer-backdrop" id="cart-drawer-backdrop"></div>
        <div class="cart-drawer-panel">
          <div class="cart-drawer-header">
            <div>
              <h3 class="font-serif" style="font-size:1.55rem; color:var(--choco-deep)">Your Pastry Bag</h3>
              <p style="font-size:0.8rem; color:var(--choco-muted)" id="drawer-free-ship-msg"></p>
            </div>
            <button type="button" class="btn btn--secondary btn--sm" id="close-cart-drawer" aria-label="Close cart drawer">✕</button>
          </div>
          <div class="cart-drawer-body" id="cart-drawer-body"></div>
          <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
        </div>
      </aside>
      <div class="toast-container" id="toast-container" aria-live="polite"></div>
      <div class="lightbox" id="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Gallery preview">
        <div class="lightbox-content">
          <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Close preview">✕</button>
          <img id="lightbox-img" src="" alt="" />
          <div class="lightbox-caption">
            <div>
              <strong id="lightbox-title" style="color:var(--choco-deep)"></strong>
              <div id="lightbox-meta" style="font-size:0.82rem; color:var(--choco-muted)"></div>
            </div>
            <a href="shop.html" class="btn btn--primary btn--sm">Shop Menu</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('cart-drawer-backdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('close-cart-drawer').addEventListener('click', closeCartDrawer);
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('gallery-lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'gallery-lightbox') closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeLightbox();
      }
    });
  }

  function openCartDrawer() {
    renderCartDrawerContents();
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function renderCartDrawerContents() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const msg = document.getElementById('drawer-free-ship-msg');
    if (!body || !footer) return;

    const cart = window.BakeryStore.getCart();
    const totals = window.BakeryStore.getTotals('delivery');

    if (msg) {
      msg.textContent =
        totals.freeRemaining > 0
          ? `Add ${window.BakeryStore.formatMoney(totals.freeRemaining)} more for free delivery`
          : 'You unlocked complimentary local delivery!';
    }

    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center; padding:3rem 1rem; color:var(--choco-muted)">
          <div style="font-size:2.4rem; margin-bottom:0.75rem">🥐</div>
          <p style="font-weight:600; color:var(--choco-deep); margin-bottom:0.35rem">Your pastry bag is empty</p>
          <p style="font-size:0.88rem; margin-bottom:1.25rem">Explore warm croissants, celebration cakes, and handmade cookies.</p>
          <a href="shop.html" class="btn btn--primary btn--sm">Browse Bakery Menu</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = cart
      .map(
        (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" />
        <div>
          <div style="display:flex; justify-content:space-between; gap:0.5rem">
            <strong style="font-size:0.92rem; color:var(--choco-deep)">${escapeHtml(item.name)}</strong>
            <button type="button" data-drawer-remove="${escapeAttr(item.variantKey)}" style="color:var(--choco-muted); font-size:0.8rem" aria-label="Remove item">✕</button>
          </div>
          ${item.size || item.finish ? `<div style="font-size:0.76rem; color:var(--choco-muted); margin-top:2px">${escapeHtml([item.size, item.finish].filter(Boolean).join(' · '))}</div>` : ''}
          ${item.note ? `<div style="font-size:0.75rem; color:var(--rose-deep); font-style:italic; margin-top:2px">“${escapeHtml(item.note)}”</div>` : ''}
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.55rem">
            <div class="qty-stepper" style="transform:scale(0.88); transform-origin:left">
              <button type="button" data-drawer-qty="-1" data-key="${escapeAttr(item.variantKey)}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-drawer-qty="1" data-key="${escapeAttr(item.variantKey)}" aria-label="Increase quantity">+</button>
            </div>
            <strong style="color:var(--choco-deep)">${window.BakeryStore.formatMoney(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    footer.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem; font-size:0.9rem">
        <span>Subtotal</span>
        <strong>${window.BakeryStore.formatMoney(totals.subtotal)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:1rem; font-size:0.85rem; color:var(--choco-muted)">
        <span>Estimated Delivery</span>
        <span>${totals.shipping === 0 ? 'FREE' : window.BakeryStore.formatMoney(totals.shipping)}</span>
      </div>
      <div style="display:grid; gap:0.6rem">
        <a href="cart.html" class="btn btn--primary btn--full">Proceed to Checkout · ${window.BakeryStore.formatMoney(totals.total)}</a>
        <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener" class="btn btn-whatsapp btn--sm btn--full">Order Quickly via WhatsApp</a>
      </div>
    `;

    body.querySelectorAll('[data-drawer-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BakeryStore.updateQty(btn.dataset.key, Number(btn.dataset.drawerQty));
      });
    });
    body.querySelectorAll('[data-drawer-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BakeryStore.removeItem(btn.dataset.drawerRemove);
      });
    });
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-name" style="color:#fff; font-size:1.85rem; margin-bottom:0.65rem">${brand.name}</div>
              <p style="font-size:0.9rem; max-width:300px; color:rgba(250,245,238,0.78)">
                Small-batch French pastries, celebration cakes, and naturally leavened breads crafted every dawn with cultured Normandy butter and organic flour.
              </p>
              <div class="social-row" aria-label="Social Media Links">
                <a href="#gallery" class="social-icon" aria-label="Instagram">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
                </a>
                <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener" class="social-icon" aria-label="WhatsApp">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </a>
                <a href="contact.html" class="social-icon" aria-label="Visit Bakery">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 class="footer-title">Quick Links</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="shop.html">Shop Full Menu</a></li>
                <li><a href="custom-cake.html">Custom Cake Studio</a></li>
                <li><a href="index.html#about">Our Bakery Story</a></li>
                <li><a href="cart.html">Shopping Cart & Checkout</a></li>
                <li><a href="contact.html">Contact & Location</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-title">Opening Hours</h4>
              <ul class="footer-links">
                ${brand.hours.map((h) => `<li><strong>${h.days}:</strong> ${h.time}</li>`).join('')}
              </ul>
              <div style="margin-top:1rem; font-size:0.84rem; color:var(--pink-pastel)">
                Same-day local delivery until 6:00 PM
              </div>
            </div>

            <div>
              <h4 class="footer-title">Visit & Contact</h4>
              <ul class="footer-links">
                <li>${brand.address}</li>
                <li><a href="tel:+12125550194">${brand.phone}</a></li>
                <li><a href="mailto:${brand.email}">${brand.email}</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${brand.name} Patisserie. Freshly Baked Happiness, Every Single Day.</span>
            <span>Handmade with Butter, Flour & Love</span>
          </div>
        </div>
      </footer>

      <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener" class="floating-whatsapp" id="floating-whatsapp" aria-label="Order via WhatsApp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
        <span>WhatsApp Order</span>
      </a>
    `;
  }

  function renderProductCard(product) {
    return `
      <article class="product-card" data-reveal>
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeAttr(product.name)}">
            <img src="${product.image}" alt="${escapeAttr(product.name)}" loading="lazy" />
          </a>
          ${product.badge ? `<span class="product-badge ${product.bestSeller ? 'product-badge--rose' : ''}">${escapeHtml(product.badge)}</span>` : ''}
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-quick-view" title="View details & customize" aria-label="Customize ${escapeAttr(product.name)}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </a>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
              <span class="star">★</span> ${product.rating.toFixed(1)} <span style="color:var(--choco-muted); font-weight:400">(${product.reviewCount})</span>
            </span>
          </div>
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a>
          </h3>
          <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
          <div class="product-footer">
            <div class="product-price">${window.BakeryStore.formatMoney(product.price)}</div>
            <button type="button" class="btn btn--primary btn--sm" data-add-product="${escapeAttr(product.id)}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCardButtons(container = document) {
    container.querySelectorAll('[data-add-product]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const product = window.BakeryData.products.find((p) => p.id === btn.dataset.addProduct);
        if (!product) return;
        window.BakeryStore.addItem({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          size: product.sizes?.[0]?.label || '',
          finish: product.finishes?.[0] || '',
          qty: 1
        });
        showToast(`${product.name} added to your pastry bag`);
        openCartDrawer();
      });
    });
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:var(--pink-pastel)">✓</span> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function openLightbox(item) {
    const lb = document.getElementById('gallery-lightbox');
    if (!lb) return;
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.caption;
    document.getElementById('lightbox-title').textContent = item.caption;
    document.getElementById('lightbox-meta').textContent = item.meta;
    lb.classList.add('is-open');
  }

  function closeLightbox() {
    const lb = document.getElementById('gallery-lightbox');
    if (lb) lb.classList.remove('is-open');
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function updateCartBadges() {
    const { itemCount } = window.BakeryStore.getTotals();
    const badge = document.getElementById('nav-cart-count');
    if (badge) badge.textContent = itemCount;
    const floatingWa = document.getElementById('floating-whatsapp');
    if (floatingWa) floatingWa.href = buildWhatsAppUrl();
    renderCartDrawerContents();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  function initShared() {
    renderHeader();
    renderCartDrawerShell();
    renderFooter();
    updateCartBadges();
    window.BakeryStore.subscribe(updateCartBadges);
    initScrollReveal();
  }

  return {
    initShared,
    renderProductCard,
    bindProductCardButtons,
    initScrollReveal,
    showToast,
    openCartDrawer,
    openLightbox,
    buildWhatsAppUrl,
    escapeHtml,
    escapeAttr
  };
})();
