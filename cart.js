// ══════════════════════════════════════════════════════════
//  IFIX SOLUTION — Cart Manager (cart.js)
//  Include this script in ALL product pages (iphone.html, etc.)
//  It handles: add to cart, badge updates, localStorage sync
// ══════════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── Storage helpers ───────────────────────────────────────
  function getCart() {
    try { return JSON.parse(localStorage.getItem('ifixCart')) || []; }
    catch (_) { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem('ifixCart', JSON.stringify(cart));
  }

  function getTotalQty(cart) {
    return cart.reduce(function (s, i) { return s + i.qty; }, 0);
  }

  // ── Badge updater ─────────────────────────────────────────
  function updateBadges() {
    var cart  = getCart();
    var total = getTotalQty(cart);
    var badges = [
      document.getElementById('cartNum'),
      document.getElementById('flBadge')
    ];
    badges.forEach(function (el) {
      if (el) el.textContent = total;
    });
  }

  // ── Add item to cart ──────────────────────────────────────
  function addToCart(product) {
    // product = { name, brand, price, was, storage, color, colorHex, img, source }
    var cart = getCart();
    // Build a unique key: name + storage + color
    var key = (product.name + '|' + product.storage + '|' + product.color).toLowerCase();

    var existing = cart.find(function (i) { return i.key === key; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key:      key,
        name:     product.name,
        brand:    product.brand    || 'Apple',
        price:    product.price,
        was:      product.was      || '',
        storage:  product.storage  || '',
        color:    product.color    || '',
        colorHex: product.colorHex || '#999',
        img:      product.img      || '',
        source:   product.source   || '',
        qty:      1
      });
    }

    saveCart(cart);
    updateBadges();
  }

  // ── Wire up add buttons on product pages ──────────────────
function wireAddButtons() {

  // ── MAIN PAGES (iphone.html, macbook.html etc.) ──
  document.querySelectorAll('.p-card').forEach(function (card) {
    var btn = card.querySelector('.add-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var name     = (card.querySelector('.p-name')  || {}).textContent || 'Product';
      var brand    = (card.querySelector('.p-brand') || {}).textContent || 'Apple';
      var nowEl    = card.querySelector('.p-now');
      var price    = nowEl ? nowEl.textContent.replace(/[^\d,]/g, '') : '0';
      var chipOn   = card.querySelector('.p-chip.on');
      var storage  = chipOn ? chipOn.getAttribute('data-storage') || chipOn.textContent.trim() : '';
      var dotOn    = card.querySelector('.color-dot.active');
      var color    = dotOn ? dotOn.getAttribute('data-name') || '' : '';
      var colorHex = dotOn ? dotOn.style.background || '#999' : '#999';
      var imgEl    = card.querySelector('img');
      var imgSrc   = imgEl ? imgEl.getAttribute('src') || '' : '';
      var source   = window.location.pathname.split('/').pop() || '';
      addToCart({ name, brand, price, storage, color, colorHex, img: imgSrc, source });
      btn.classList.add('done'); btn.textContent = '✓';
      setTimeout(function () { btn.classList.remove('done'); btn.textContent = '+'; }, 1300);
    });
  });

  // ── SUB PAGES (iphone16.html, macbook.html detail pages etc.) ──
  document.querySelectorAll('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var section = btn.closest('[id^="section-"]') || btn.closest('.page-wrap');
      if (!section) return;

      var name     = (section.querySelector('.pd-name') || {}).textContent || 'Product';
      var chipOn   = section.querySelector('.pd-chip.on');
      var storage  = chipOn ? chipOn.getAttribute('data-storage') || chipOn.textContent.trim() : '';
      var dotOn    = section.querySelector('.pd-color-dot.active');
      var color    = dotOn ? dotOn.getAttribute('data-name') || '' : '';
      var colorHex = dotOn ? dotOn.style.background || '#999' : '#999';
      var imgAttr  = dotOn ? dotOn.getAttribute('data-img') || '' : '';
      var sectionId = '';
      var wrap = section.querySelector('[id^="visual-"]');
      if (wrap) sectionId = wrap.id.replace('visual-', '');
      var mainImg = sectionId ? document.getElementById('main-img-' + sectionId) : null;
      var imgSrc  = (mainImg ? mainImg.getAttribute('src') : '') || imgAttr || '';
      var nowEl   = sectionId ? document.getElementById('now-' + sectionId) : null;
      var price   = nowEl ? nowEl.textContent.replace(/[^\d,]/g, '') : '';
      var source  = window.location.pathname.split('/').pop() || '';

      addToCart({ name, brand: 'Apple', price, storage, color, colorHex, img: imgSrc, source });

    btn.classList.add('done'); btn.textContent = '✓ Added';
  setTimeout(function () {
    btn.classList.remove('done'); btn.textContent = '🛒 Add to Cart';
  }, 800);
    });
  });
}
  // ── Nav cart button → go to cart page ────────────────────
  function wireCartButton() {
    var navCart = document.querySelector('.nav-cart');
    if (navCart) {
      navCart.addEventListener('click', function () {
        window.location.href = 'shoppingcart.html';
      });
    }
    var flCart = document.querySelector('.fl-cart');
    if (flCart) {
      flCart.style.cursor = 'pointer';
      flCart.addEventListener('click', function () {
        window.location.href = 'shoppingcart.html';
      });
    }
  }

  // ── Init ──────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    updateBadges();
    wireAddButtons();
    wireCartButton();
  });

  // Expose helpers for shoppingcart.html
  window.IfixCart = {
    getCart:      getCart,
    saveCart:     saveCart,
    getTotalQty:  getTotalQty,
    updateBadges: updateBadges
  };

})();
