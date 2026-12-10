/* ==========================================================================
   Maison Crème — Page Controllers (Home, Shop, Product, Custom Cake, Cart, Contact)
   ========================================================================== */

window.BakeryPages = (function () {
  const { escapeHtml, escapeAttr, renderProductCard, bindProductCardButtons, initScrollReveal, showToast, buildWhatsAppUrl } =
    window.BakeryUI;

  /* ---------- 1. HOMEPAGE ---------- */
  function initHome() {
    const catMount = document.getElementById('home-categories-grid');
    if (catMount) {
      const cats = window.BakeryData.categories.filter((c) => c.id !== 'All');
      catMount.innerHTML = cats
        .map((c) => {
          const count = window.BakeryData.products.filter((p) => p.category === c.id).length;
          return `
            <a href="shop.html?category=${encodeURIComponent(c.id)}" class="category-tile" data-reveal>
              <div class="category-icon" aria-hidden="true">${c.icon}</div>
              <div class="category-name">${escapeHtml(c.label)}</div>
              <div class="category-count">${count} ${count === 1 ? 'item' : 'items'}</div>
            </a>
          `;
        })
        .join('');
    }

    const featuredMount = document.getElementById('featured-products-grid');
    if (featuredMount) {
      const items = window.BakeryData.products.filter((p) => p.featured).slice(0, 4);
      featuredMount.innerHTML = items.map(renderProductCard).join('');
      bindProductCardButtons(featuredMount);
    }

    const bestMount = document.getElementById('bestsellers-grid');
    if (bestMount) {
      const items = window.BakeryData.products.filter((p) => p.bestSeller).slice(0, 4);
      bestMount.innerHTML = items.map(renderProductCard).join('');
      bindProductCardButtons(bestMount);
    }

    const reviewsMount = document.getElementById('reviews-grid');
    if (reviewsMount) {
      reviewsMount.innerHTML = window.BakeryData.reviews
        .map(
          (r) => `
        <article class="review-card" data-reveal>
          <div>
            <div class="review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</div>
            <p class="review-quote" style="margin-top:0.85rem">“${escapeHtml(r.quote)}”</p>
          </div>
          <div class="review-author">
            <div class="review-avatar" aria-hidden="true">${escapeHtml(r.name.charAt(0))}</div>
            <div>
              <div class="review-name">${escapeHtml(r.name)}</div>
              <div class="review-tag">${escapeHtml(r.tag)}</div>
            </div>
          </div>
        </article>
      `
        )
        .join('');
    }

    const galleryMount = document.getElementById('gallery-grid');
    if (galleryMount) {
      galleryMount.innerHTML = window.BakeryData.gallery
        .map(
          (g, idx) => `
        <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View ${escapeAttr(g.caption)}">
          <img src="${g.image}" alt="${escapeAttr(g.caption)}" loading="lazy" />
          <div class="gallery-overlay">
            <div class="gallery-caption">${escapeHtml(g.caption)}</div>
            <div class="gallery-meta">${escapeHtml(g.meta)}</div>
          </div>
        </button>
      `
        )
        .join('');

      galleryMount.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = window.BakeryData.gallery[Number(btn.dataset.galleryIdx)];
          if (item) window.BakeryUI.openLightbox(item);
        });
      });
    }

    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      const input = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.className = 'form-feedback is-error';
          input.focus();
          return;
        }
        window.BakeryStore.saveNewsletter(email);
        feedback.textContent = 'Merci! Welcome to the Pastry Club — check your inbox for SWEET10 (10% off).';
        feedback.className = 'form-feedback is-success';
        newsletterForm.reset();
      });
    }

    initScrollReveal();
  }

  /* ---------- 2. SHOP PAGE ---------- */
  function initShop() {
    const pillsMount = document.getElementById('shop-category-pills');
    const gridMount = document.getElementById('shop-products-grid');
    const searchInput = document.getElementById('shop-search');
    const sortSelect = document.getElementById('shop-sort');
    const countEl = document.getElementById('shop-results-count');
    if (!pillsMount || !gridMount) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'All';
    if (!window.BakeryData.categories.some((c) => c.id === activeCategory)) {
      activeCategory = 'All';
    }
    let searchTerm = '';
    let sortBy = 'popularity';

    function renderPills() {
      pillsMount.innerHTML = window.BakeryData.categories
        .map(
          (cat) => `
        <button type="button" class="pill-btn ${cat.id === activeCategory ? 'is-active' : ''}" data-cat="${escapeAttr(cat.id)}">
          ${cat.icon} ${escapeHtml(cat.label)}
        </button>
      `
        )
        .join('');

      pillsMount.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderPills();
          renderProducts();
        });
      });
    }

    function renderProducts() {
      let list = [...window.BakeryData.products];

      if (activeCategory !== 'All') {
        list = list.filter((p) => p.category === activeCategory);
      }

      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.ingredients.some((ing) => ing.toLowerCase().includes(q))
        );
      }

      if (sortBy === 'popularity') {
        list.sort((a, b) => b.popularity - a.popularity);
      } else if (sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
      }

      if (countEl) {
        countEl.textContent = `Showing ${list.length} freshly baked ${list.length === 1 ? 'creation' : 'creations'}${activeCategory !== 'All' ? ' in ' + activeCategory : ''}`;
      }

      if (list.length === 0) {
        gridMount.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1">
            <div style="font-size:2.2rem; margin-bottom:0.5rem">🍰</div>
            <h3 class="font-serif" style="font-size:1.75rem; color:var(--choco-deep)">No treats matched your search</h3>
            <p style="color:var(--choco-muted); margin-block:0.4rem 1.25rem">Try clearing your filters or searching for croissants, chocolate, or strawberry.</p>
            <button type="button" class="btn btn--primary btn--sm" id="reset-shop-filters">Reset Filters</button>
          </div>
        `;
        document.getElementById('reset-shop-filters').addEventListener('click', () => {
          activeCategory = 'All';
          searchTerm = '';
          searchInput.value = '';
          sortSelect.value = 'popularity';
          sortBy = 'popularity';
          renderPills();
          renderProducts();
        });
        return;
      }

      gridMount.innerHTML = list.map(renderProductCard).join('');
      bindProductCardButtons(gridMount);
      initScrollReveal();
    }

    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderProducts();
    });

    renderPills();
    renderProducts();
  }

  /* ---------- 3. PRODUCT DETAIL PAGE ---------- */
  function initProductDetail() {
    const mount = document.getElementById('product-detail-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product =
      window.BakeryData.products.find((p) => p.id === id) || window.BakeryData.products[0];

    document.title = `${product.name} | Maison Crème Bakery`;
    const breadcrumbName = document.getElementById('breadcrumb-product-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    let selectedSizeIdx = 0;
    let selectedFinishIdx = 0;
    let qty = 1;

    function currentPrice() {
      const sizeDelta = product.sizes?.[selectedSizeIdx]?.delta || 0;
      const finishStr = product.finishes?.[selectedFinishIdx] || '';
      const extraMatch = finishStr.match(/\+\$(\d+)/);
      const finishDelta = extraMatch ? Number(extraMatch[1]) : 0;
      return product.price + sizeDelta + finishDelta;
    }

    function renderDetail() {
      const unitPrice = currentPrice();
      const waMsg = `Bonjour Maison Crème! I'd like to order ${qty}x ${product.name} (${product.sizes[selectedSizeIdx]?.label || 'Standard'}, ${product.finishes[selectedFinishIdx] || 'Classic'}) — Total ${window.BakeryStore.formatMoney(unitPrice * qty)}.`;

      mount.innerHTML = `
        <div class="detail-gallery">
          <div class="detail-main-img">
            <img src="${product.image}" alt="${escapeAttr(product.name)}" />
          </div>
          <div class="detail-tags">
            ${(product.dietary || []).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
            <span class="tag-chip">★ ${product.rating.toFixed(1)} (${product.reviewCount} reviews)</span>
          </div>
        </div>

        <div>
          <span class="eyebrow">${escapeHtml(product.category)}</span>
          <h1 class="section-title" style="font-size:clamp(2.2rem, 4vw, 3.1rem)">${escapeHtml(product.name)}</h1>
          <div class="detail-price" id="detail-live-price">${window.BakeryStore.formatMoney(unitPrice * qty)}</div>
          <p style="color:var(--choco-muted); font-size:1rem; margin-bottom:1.5rem">${escapeHtml(product.description)}</p>

          ${
            product.sizes?.length
              ? `
            <div class="option-group">
              <span class="option-label">1. Select Size / Box</span>
              <div class="option-chips">
                ${product.sizes
                  .map(
                    (s, idx) => `
                  <button type="button" class="option-chip ${idx === selectedSizeIdx ? 'is-selected' : ''}" data-size-idx="${idx}">
                    ${escapeHtml(s.label)} ${s.delta > 0 ? '(+$' + s.delta + ')' : ''}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          ${
            product.finishes?.length
              ? `
            <div class="option-group">
              <span class="option-label">2. Customization / Style</span>
              <div class="option-chips">
                ${product.finishes
                  .map(
                    (f, idx) => `
                  <button type="button" class="option-chip ${idx === selectedFinishIdx ? 'is-selected' : ''}" data-finish-idx="${idx}">
                    ${escapeHtml(f)}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div class="option-group">
            <label for="detail-custom-note" class="option-label">3. Gift Note or Cake Inscription (Optional)</label>
            <input id="detail-custom-note" type="text" class="form-control" maxlength="80" placeholder="e.g., Happy Birthday Clara! or ribbon gift tag..." />
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:1rem; margin-top:1.5rem">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" id="detail-qty-minus" aria-label="Decrease quantity">−</button>
              <span id="detail-qty-val">${qty}</span>
              <button type="button" id="detail-qty-plus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary btn--lg" id="detail-add-cart" style="flex:1 1 210px">
              Add to Pastry Bag · ${window.BakeryStore.formatMoney(unitPrice * qty)}
            </button>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn--lg">
              WhatsApp Order
            </a>
          </div>

          <div class="detail-info-tabs">
            <div class="info-box">
              <h4>Fresh Ingredients</h4>
              <p>${escapeHtml(product.ingredients.join(' · '))}</p>
            </div>
            <div class="info-box">
              <h4>Allergens & Freshness Care</h4>
              <p><strong>Contains:</strong> ${escapeHtml(product.allergens)}. Baked fresh daily with zero preservatives; best enjoyed within 48 hours.</p>
            </div>
          </div>
        </div>
      `;

      mount.querySelectorAll('[data-size-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSizeIdx = Number(btn.dataset.sizeIdx);
          renderDetail();
        });
      });

      mount.querySelectorAll('[data-finish-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedFinishIdx = Number(btn.dataset.finishIdx);
          renderDetail();
        });
      });

      document.getElementById('detail-qty-minus').addEventListener('click', () => {
        if (qty > 1) {
          qty -= 1;
          renderDetail();
        }
      });

      document.getElementById('detail-qty-plus').addEventListener('click', () => {
        qty += 1;
        renderDetail();
      });

      document.getElementById('detail-add-cart').addEventListener('click', () => {
        const note = document.getElementById('detail-custom-note').value.trim();
        window.BakeryStore.addItem({
          id: product.id,
          name: product.name,
          price: currentPrice(),
          image: product.image,
          category: product.category,
          size: product.sizes?.[selectedSizeIdx]?.label || '',
          finish: product.finishes?.[selectedFinishIdx] || '',
          note,
          qty
        });
        showToast(`${qty}× ${product.name} added to your bag`);
        window.BakeryUI.openCartDrawer();
      });
    }

    renderDetail();

    const relatedMount = document.getElementById('related-products-grid');
    if (relatedMount) {
      const related = window.BakeryData.products
        .filter((p) => p.id !== product.id)
        .sort((a, b) => (a.category === product.category ? -1 : 1))
        .slice(0, 4);
      relatedMount.innerHTML = related.map(renderProductCard).join('');
      bindProductCardButtons(relatedMount);
      initScrollReveal();
    }
  }

  /* ---------- 4. CUSTOM CAKE BUILDER ---------- */
  function initCustomCake() {
    const form = document.getElementById('custom-cake-form');
    if (!form) return;

    const opts = window.BakeryData.customCakeOptions;
    const sizeSelect = document.getElementById('cake-size');
    const flavorSelect = document.getElementById('cake-flavor');
    const designSelect = document.getElementById('cake-design');
    const dietarySelect = document.getElementById('cake-dietary');
    const msgInput = document.getElementById('cake-message');
    const dateInput = document.getElementById('cake-date');
    const notesInput = document.getElementById('cake-notes');

    sizeSelect.innerHTML = opts.sizes.map((s) => `<option value="${s.id}">${escapeHtml(s.label)} — $${s.price}</option>`).join('');
    flavorSelect.innerHTML = opts.flavors
      .map((f) => `<option value="${f.id}">${escapeHtml(f.label)}${f.delta ? ' (+$' + f.delta + ')' : ''}</option>`)
      .join('');
    designSelect.innerHTML = opts.designs
      .map((d) => `<option value="${d.id}">${escapeHtml(d.label)}${d.delta ? ' (+$' + d.delta + ')' : ''}</option>`)
      .join('');
    dietarySelect.innerHTML = opts.dietary
      .map((d) => `<option value="${d.id}">${escapeHtml(d.label)}${d.delta ? ' (+$' + d.delta + ')' : ''}</option>`)
      .join('');

    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    dateInput.min = tomorrow;
    dateInput.value = tomorrow;

    function getSelection() {
      const size = opts.sizes.find((s) => s.id === sizeSelect.value) || opts.sizes[0];
      const flavor = opts.flavors.find((f) => f.id === flavorSelect.value) || opts.flavors[0];
      const design = opts.designs.find((d) => d.id === designSelect.value) || opts.designs[0];
      const dietary = opts.dietary.find((d) => d.id === dietarySelect.value) || opts.dietary[0];
      const total = size.price + flavor.delta + design.delta + dietary.delta;
      return {
        size,
        flavor,
        design,
        dietary,
        total,
        message: msgInput.value.trim(),
        date: dateInput.value,
        notes: notesInput.value.trim()
      };
    }

    function updatePreview() {
      const sel = getSelection();
      document.getElementById('preview-cake-img').src = sel.design.image;
      document.getElementById('preview-cake-message').textContent = sel.message || '“Your Custom Inscription”';
      document.getElementById('sum-size').textContent = sel.size.label;
      document.getElementById('sum-flavor').textContent = sel.flavor.label;
      document.getElementById('sum-design').textContent = sel.design.label;
      document.getElementById('sum-dietary').textContent = sel.dietary.label;
      document.getElementById('sum-date').textContent = sel.date || 'Select date';
      document.getElementById('sum-total').textContent = window.BakeryStore.formatMoney(sel.total);

      const waBtn = document.getElementById('custom-cake-whatsapp');
      const waMsg = `Bonjour Maison Crème! I'd like to commission a Custom Cake:\n• Size: ${sel.size.label}\n• Flavor: ${sel.flavor.label}\n• Design: ${sel.design.label}\n• Dietary: ${sel.dietary.label}\n• Inscription: "${sel.message || 'None'}"\n• Needed By: ${sel.date}\n• Notes: ${sel.notes || 'None'}\nEstimated Price: ${window.BakeryStore.formatMoney(sel.total)}`;
      waBtn.href = buildWhatsAppUrl(waMsg);
    }

    [sizeSelect, flavorSelect, designSelect, dietarySelect, msgInput, dateInput, notesInput].forEach((el) => {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateErr = document.getElementById('cake-date-error');
      dateErr.textContent = '';
      dateInput.classList.remove('has-error');

      if (!dateInput.value) {
        dateErr.textContent = 'Please select your celebration delivery or pickup date.';
        dateInput.classList.add('has-error');
        dateInput.focus();
        return;
      }

      const sel = getSelection();
      window.BakeryStore.addItem({
        id: 'custom-bespoke-cake',
        name: `Custom Cake (${sel.design.label})`,
        price: sel.total,
        image: sel.design.image,
        category: 'Custom Cake',
        size: sel.size.label,
        finish: `${sel.flavor.label} · ${sel.dietary.label}`,
        note: [sel.message ? `Inscription: ${sel.message}` : '', `For ${sel.date}`, sel.notes].filter(Boolean).join(' | '),
        qty: 1
      });

      showToast('Your bespoke cake design was added to the pastry bag!');
      window.BakeryUI.openCartDrawer();
    });

    updatePreview();
  }

  /* ---------- 5. CART & CHECKOUT PAGE ---------- */
  function initCartPage() {
    const itemsMount = document.getElementById('cart-items-list');
    const summaryMount = document.getElementById('cart-summary-box');
    const checkoutForm = document.getElementById('checkout-form');
    const confirmationMount = document.getElementById('order-confirmation-section');
    const activeWorkspace = document.getElementById('cart-active-workspace');
    if (!itemsMount || !checkoutForm) return;

    let fulfillment = 'delivery';
    let paymentMethod = 'cod';

    const fulfillmentRadios = document.querySelectorAll('input[name="fulfillment"]');
    const addressFieldWrap = document.getElementById('delivery-address-wrap');
    const onlineCardWrap = document.getElementById('online-payment-fields');
    const paymentCards = document.querySelectorAll('[data-pay-option]');

    fulfillmentRadios.forEach((radio) => {
      radio.addEventListener('change', () => {
        fulfillment = radio.value;
        addressFieldWrap.style.display = fulfillment === 'delivery' ? 'flex' : 'none';
        renderCartPage();
      });
    });

    paymentCards.forEach((card) => {
      card.addEventListener('click', () => {
        paymentMethod = card.dataset.payOption;
        paymentCards.forEach((c) => c.classList.toggle('is-selected', c.dataset.payOption === paymentMethod));
        onlineCardWrap.style.display = paymentMethod === 'online' ? 'grid' : 'none';
      });
    });

    const promoForm = document.getElementById('promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const codeInput = document.getElementById('promo-code-input');
        const msgEl = document.getElementById('promo-feedback');
        const res = window.BakeryStore.setPromo(codeInput.value);
        if (!res.valid) {
          msgEl.textContent = res.message;
          msgEl.className = 'form-feedback is-error';
        } else {
          msgEl.textContent = `Applied ${res.promo.code} — ${res.promo.label}!`;
          msgEl.className = 'form-feedback is-success';
          renderCartPage();
        }
      });
    }

    function renderCartPage() {
      const cart = window.BakeryStore.getCart();
      const totals = window.BakeryStore.getTotals(fulfillment);

      if (cart.length === 0) {
        itemsMount.innerHTML = `
          <div class="empty-state">
            <div style="font-size:2.5rem; margin-bottom:0.5rem">🧺</div>
            <h3 class="font-serif" style="font-size:1.85rem; color:var(--choco-deep)">Your Pastry Bag is Empty</h3>
            <p style="color:var(--choco-muted); margin-block:0.5rem 1.4rem">Add freshly baked cakes, warm croissants, or gourmet cookies to begin your order.</p>
            <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap">
              <a href="shop.html" class="btn btn--primary">Explore Full Menu</a>
              <a href="custom-cake.html" class="btn btn--secondary">Design a Custom Cake</a>
            </div>
          </div>
        `;
      } else {
        itemsMount.innerHTML = cart
          .map(
            (item) => `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${escapeAttr(item.name)}" class="cart-item-thumb" />
            <div>
              <span class="product-category">${escapeHtml(item.category)}</span>
              <h4 class="font-serif" style="font-size:1.35rem; color:var(--choco-deep)">${escapeHtml(item.name)}</h4>
              ${item.size || item.finish ? `<p style="font-size:0.84rem; color:var(--choco-muted)">${escapeHtml([item.size, item.finish].filter(Boolean).join(' · '))}</p>` : ''}
              ${item.note ? `<p style="font-size:0.82rem; color:var(--rose-deep); font-style:italic">Note: “${escapeHtml(item.note)}”</p>` : ''}
            </div>
            <div class="cart-item-actions" style="display:grid; gap:0.5rem; justify-items:end">
              <strong style="font-size:1.1rem; color:var(--choco-deep)">${window.BakeryStore.formatMoney(item.price * item.qty)}</strong>
              <div style="display:flex; align-items:center; gap:0.5rem">
                <div class="qty-stepper" style="transform:scale(0.9)">
                  <button type="button" data-cart-qty="-1" data-key="${escapeAttr(item.variantKey)}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-qty="1" data-key="${escapeAttr(item.variantKey)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="btn btn--secondary btn--sm" data-cart-remove="${escapeAttr(item.variantKey)}" aria-label="Remove ${escapeAttr(item.name)}">Remove</button>
              </div>
            </div>
          </div>
        `
          )
          .join('');

        itemsMount.querySelectorAll('[data-cart-qty]').forEach((btn) => {
          btn.addEventListener('click', () => {
            window.BakeryStore.updateQty(btn.dataset.key, Number(btn.dataset.cartQty));
          });
        });
        itemsMount.querySelectorAll('[data-cart-remove]').forEach((btn) => {
          btn.addEventListener('click', () => {
            window.BakeryStore.removeItem(btn.dataset.cartRemove);
          });
        });
      }

      if (summaryMount) {
        summaryMount.innerHTML = `
          <div class="summary-row"><span>Items (${totals.itemCount})</span><strong>${window.BakeryStore.formatMoney(totals.subtotal)}</strong></div>
          ${
            totals.discount > 0
              ? `<div class="summary-row" style="color:var(--success)"><span>Promo (${escapeHtml(totals.promo.code)})</span><strong>−${window.BakeryStore.formatMoney(totals.discount)}</strong></div>`
              : ''
          }
          <div class="summary-row">
            <span>${fulfillment === 'delivery' ? 'Local Delivery Charge' : 'SoHo Boutique Pickup'}</span>
            <strong>${totals.shipping === 0 ? 'FREE' : window.BakeryStore.formatMoney(totals.shipping)}</strong>
          </div>
          <div class="summary-row" style="border-bottom:none; padding-top:0.85rem; font-size:1.18rem">
            <strong>Order Total</strong>
            <strong class="font-serif" style="font-size:1.65rem; color:var(--rose-deep)">${window.BakeryStore.formatMoney(totals.total)}</strong>
          </div>
        `;
      }
    }

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cart = window.BakeryStore.getCart();
      if (cart.length === 0) {
        showToast('Please add at least one item before placing an order.');
        return;
      }

      const fields = {
        name: document.getElementById('chk-name'),
        phone: document.getElementById('chk-phone'),
        address: document.getElementById('chk-address'),
        slot: document.getElementById('chk-slot'),
        notes: document.getElementById('chk-notes'),
        cardNum: document.getElementById('chk-card-number'),
        cardExp: document.getElementById('chk-card-expiry'),
        cardCvc: document.getElementById('chk-card-cvc')
      };

      // Clear previous errors
      checkoutForm.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
      checkoutForm.querySelectorAll('.form-control').forEach((el) => el.classList.remove('has-error'));

      let valid = true;
      function setErr(input, errId, msg) {
        input.classList.add('has-error');
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = msg;
        if (valid) input.focus();
        valid = false;
      }

      if (fields.name.value.trim().length < 2) {
        setErr(fields.name, 'err-chk-name', 'Please enter your full name.');
      }
      if (fields.phone.value.replace(/\D/g, '').length < 7) {
        setErr(fields.phone, 'err-chk-phone', 'Please enter a valid phone number (at least 7 digits).');
      }
      if (fulfillment === 'delivery' && fields.address.value.trim().length < 6) {
        setErr(fields.address, 'err-chk-address', 'Please provide your full street delivery address.');
      }
      if (paymentMethod === 'online') {
        if (fields.cardNum.value.replace(/\s+/g, '').length < 12) {
          setErr(fields.cardNum, 'err-chk-card', 'Enter a valid demo card number (12–16 digits).');
        } else if (!/^\d{2}\/\d{2}$/.test(fields.cardExp.value.trim())) {
          setErr(fields.cardExp, 'err-chk-card', 'Enter expiry as MM/YY.');
        } else if (!/^\d{3,4}$/.test(fields.cardCvc.value.trim())) {
          setErr(fields.cardCvc, 'err-chk-card', 'Enter 3 or 4 digit security code.');
        }
      }

      if (!valid) return;

      const totals = window.BakeryStore.getTotals(fulfillment);
      const orderRecord = window.BakeryStore.saveOrder({
        customerName: fields.name.value.trim(),
        phone: fields.phone.value.trim(),
        fulfillment,
        address: fulfillment === 'delivery' ? fields.address.value.trim() : 'Boutique Pickup — 248 Mercer Rose Lane, SoHo',
        slot: fields.slot.value,
        notes: fields.notes.value.trim(),
        paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment (Pre-Authorized Demo)',
        items: cart,
        totals
      });

      activeWorkspace.style.display = 'none';
      confirmationMount.style.display = 'block';
      const waReceipt = `Bonjour Maison Crème! Order Confirmation ${orderRecord.orderId}\nName: ${orderRecord.customerName}\nPhone: ${orderRecord.phone}\nTotal: ${window.BakeryStore.formatMoney(orderRecord.totals.total)}\nPayment: ${orderRecord.paymentMethod}`;

      confirmationMount.innerHTML = `
        <div class="order-confirmation-card">
          <div class="success-check" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="eyebrow">Order Confirmed</span>
          <h1 class="section-title">Merci, ${escapeHtml(orderRecord.customerName)}!</h1>
          <p style="color:var(--choco-muted); margin-block:0.75rem 1.5rem">
            Your order <strong>#${escapeHtml(orderRecord.orderId)}</strong> has been received by our patisserie kitchen.
          </p>

          <div class="info-box" style="text-align:left; margin-bottom:1.5rem">
            <div class="summary-row"><span>Order Reference</span><strong>#${escapeHtml(orderRecord.orderId)}</strong></div>
            <div class="summary-row"><span>Fulfillment</span><strong>${escapeHtml(orderRecord.address)}</strong></div>
            <div class="summary-row"><span>Time Window</span><strong>${escapeHtml(orderRecord.slot)}</strong></div>
            <div class="summary-row"><span>Payment Option</span><strong>${escapeHtml(orderRecord.paymentMethod)}</strong></div>
            ${orderRecord.notes ? `<div class="summary-row"><span>Order Notes</span><strong>${escapeHtml(orderRecord.notes)}</strong></div>` : ''}
            <div style="margin-top:0.85rem">
              <strong style="font-size:0.88rem; color:var(--choco-deep)">Items Ordered:</strong>
              <ul style="margin-top:0.4rem; display:grid; gap:0.35rem; font-size:0.88rem">
                ${orderRecord.items
                  .map(
                    (i) =>
                      `<li style="display:flex; justify-content:space-between"><span>${i.qty}× ${escapeHtml(i.name)}</span><strong>${window.BakeryStore.formatMoney(i.price * i.qty)}</strong></li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="summary-row" style="border-bottom:none; padding-top:0.85rem; font-size:1.1rem">
              <strong>Total Paid / Due</strong>
              <strong style="color:var(--rose-deep)">${window.BakeryStore.formatMoney(orderRecord.totals.total)}</strong>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.85rem; justify-content:center">
            <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
            <a href="${buildWhatsAppUrl(waReceipt)}" target="_blank" rel="noopener" class="btn btn-whatsapp">Send Receipt on WhatsApp</a>
          </div>
        </div>
      `;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.BakeryStore.subscribe(renderCartPage);
    renderCartPage();
  }

  /* ---------- 6. CONTACT PAGE ---------- */
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('contact-feedback');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cnt-name');
      const email = document.getElementById('cnt-email');
      const message = document.getElementById('cnt-message');

      form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
      form.querySelectorAll('.form-control').forEach((el) => el.classList.remove('has-error'));

      let valid = true;
      if (name.value.trim().length < 2) {
        name.classList.add('has-error');
        document.getElementById('err-cnt-name').textContent = 'Please enter your name.';
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.classList.add('has-error');
        document.getElementById('err-cnt-email').textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (message.value.trim().length < 10) {
        message.classList.add('has-error');
        document.getElementById('err-cnt-message').textContent = 'Please write at least 10 characters.';
        valid = false;
      }
      if (!valid) return;

      feedback.textContent = `Merci, ${name.value.trim()}! Our pastry concierge has received your message and will reply within 2 business hours.`;
      feedback.className = 'form-feedback is-success';
      form.reset();
      showToast('Message sent to Maison Crème');
    });
  }

  return {
    initHome,
    initShop,
    initProductDetail,
    initCustomCake,
    initCartPage,
    initContactPage
  };
})();
