/* ==========================================================================
   Maison Crème — Persistent Cart, Promo, Newsletter & Order State
   ========================================================================== */

window.BakeryStore = (function () {
  const CART_KEY = 'maison_creme_cart_v1';
  const ORDERS_KEY = 'maison_creme_orders_v1';
  const PROMO_KEY = 'maison_creme_promo_v1';
  const NEWSLETTER_KEY = 'maison_creme_newsletter_v1';

  const listeners = new Set();

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSave(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function getCart() {
    return safeParse(CART_KEY, []);
  }

  function saveCart(cart) {
    safeSave(CART_KEY, cart);
    notify();
  }

  function getPromo() {
    return safeParse(PROMO_KEY, null);
  }

  function setPromo(code) {
    if (!code) {
      localStorage.removeItem(PROMO_KEY);
      notify();
      return { valid: true, promo: null };
    }
    const clean = String(code).trim().toUpperCase();
    const match = window.BakeryData.promoCodes[clean];
    if (!match) {
      return { valid: false, message: 'Invalid promo code. Try SWEET10 for 10% off.' };
    }
    const promo = { code: clean, ...match };
    safeSave(PROMO_KEY, promo);
    notify();
    return { valid: true, promo };
  }

  function addItem(item) {
    const cart = getCart();
    const variantKey = [item.id, item.size || '', item.finish || '', item.note || ''].join('::');
    const existing = cart.find((entry) => entry.variantKey === variantKey);

    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      cart.push({
        variantKey,
        id: item.id,
        name: item.name,
        price: Number(item.price),
        image: item.image,
        category: item.category || 'Bakery',
        size: item.size || '',
        finish: item.finish || '',
        note: item.note || '',
        qty: item.qty || 1
      });
    }
    saveCart(cart);
  }

  function updateQty(variantKey, delta) {
    const cart = getCart()
      .map((item) =>
        item.variantKey === variantKey ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);
    saveCart(cart);
  }

  function removeItem(variantKey) {
    const cart = getCart().filter((item) => item.variantKey !== variantKey);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    localStorage.removeItem(PROMO_KEY);
    notify();
  }

  function getTotals(fulfillmentMode = 'delivery') {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const promo = getPromo();
    const discount = promo ? subtotal * promo.rate : 0;
    const afterDiscount = Math.max(0, subtotal - discount);

    const { freeDeliveryThreshold, deliveryFee } = window.BakeryData.brand;
    let shipping = 0;
    if (cart.length > 0 && fulfillmentMode === 'delivery') {
      shipping = afterDiscount >= freeDeliveryThreshold ? 0 : deliveryFee;
    }
    const total = afterDiscount + shipping;
    const freeRemaining = Math.max(0, freeDeliveryThreshold - afterDiscount);

    return {
      itemCount,
      subtotal,
      discount,
      promo,
      shipping,
      total,
      freeRemaining
    };
  }

  function saveOrder(orderDetails) {
    const orders = safeParse(ORDERS_KEY, []);
    const orderId = 'MC-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const record = {
      orderId,
      createdAt: new Date().toISOString(),
      ...orderDetails
    };
    orders.unshift(record);
    safeSave(ORDERS_KEY, orders.slice(0, 15));
    clearCart();
    return record;
  }

  function getOrders() {
    return safeParse(ORDERS_KEY, []);
  }

  function saveNewsletter(email) {
    const list = safeParse(NEWSLETTER_KEY, []);
    const normalized = email.trim().toLowerCase();
    if (!list.includes(normalized)) {
      list.push(normalized);
      safeSave(NEWSLETTER_KEY, list);
    }
  }

  function formatMoney(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function notify() {
    listeners.forEach((fn) => fn(getCart()));
  }

  return {
    getCart,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    getPromo,
    setPromo,
    getTotals,
    saveOrder,
    getOrders,
    saveNewsletter,
    formatMoney,
    subscribe
  };
})();
