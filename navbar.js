/* ============================================================
   navbar.js — iFix Solution Shared Mobile Navbar
   Add ONE line to every page's <body> tag:
   <script src="navbar.js"></script>
   ============================================================ */

(function () {

  /* ── 1. Detect current page for active link ── */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  var pages = [
    { href: 'index.html',         label: 'Home',         emoji: '🏠' },
    { href: 'iphone.html',        label: 'iPhone',       emoji: '📱' },
    { href: 'macbook.html',       label: 'MacBook',      emoji: '💻' },
    { href: 'ipad.html',          label: 'iPad',         emoji: '🖥️' },
    { href: 'iwatch.html',        label: 'Apple Watch',  emoji: '⌚' },
    { href: 'airpods.html',       label: 'AirPods',      emoji: '🎧' },
    { href: 'accessories.html',   label: 'Accessories',  emoji: '🛍️' },
    { href: 'android.html',       label: 'Android',       emoji:'📱' },
    { href: 'repair.html',        label: 'Repair',       emoji: '🔧' },
    { href: 'contact.html',       label: 'Contact',      emoji: '📞' },
  ];

  function isActive(href) {
    return currentPage === href || window.location.href.includes(href);
  }

  /* ── 2. Inject CSS ── */
  var style = document.createElement('style');
  style.textContent = `
/* ══ MOBILE NAVBAR SHARED STYLES ══ */
.mob-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 36px; height: 36px;
  background: var(--bg-3, #e4eaf6);
  border: 1px solid var(--border, rgba(0,0,0,0.08));
  border-radius: 9px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background .2s;
  padding: 0;
  order: -1;
}
.mob-menu-btn span {
  display: block;
  width: 18px; height: 2px;
  background: var(--text, #0f172a);
  border-radius: 2px;
  transition: transform .3s, opacity .3s;
}
.mob-menu-btn.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.mob-menu-btn.open span:nth-child(2) { opacity: 0; }
.mob-menu-btn.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Drawer */
.mob-drawer {
  display: none;
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: 9998;
}
.mob-drawer.open { display: block; }
.mob-overlay {
  position: absolute; inset: 0;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}
.mob-panel {
  position: absolute;
  top: 0; left: 0; bottom: 0;
  width: 78%; max-width: 300px;
  background: var(--bg-card, #fff);
  border-right: 1px solid var(--border, rgba(0,0,0,0.08));
  display: flex; flex-direction: column;
  transform: translateX(-100%);
  transition: transform .3s cubic-bezier(.4,0,.2,1);
  box-shadow: 4px 0 40px rgba(0,0,0,0.2);
  overflow: hidden;
}
.mob-drawer.open .mob-panel { transform: translateX(0); }
.mob-panel-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 16px 14px;
  border-bottom: 1px solid var(--border, rgba(0,0,0,0.08));
  flex-shrink: 0;
}
.mob-panel-logo { display: flex; align-items: center; gap: 9px; }
.mob-logo-box {
  width: 33px; height: 33px;
  background: var(--accent, #1d4ed8);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-weight: 700; font-size: 12px;
  flex-shrink: 0;
  font-family: inherit;
}
.mob-logo-name { font-size: 13px; font-weight: 700; color: var(--text, #0f172a); line-height: 1.2; }
.mob-logo-sub  { font-size: 10px; color: var(--text-3, #94a3b8); }
.mob-close {
  width: 32px; height: 32px;
  background: var(--bg-3, #e4eaf6);
  border: 1px solid var(--border, rgba(0,0,0,0.08));
  border-radius: 8px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; color: var(--text-2, #475569);
  flex-shrink: 0;
}
.mob-nav-links {
  list-style: none;
  padding: 10px 8px;
  flex: 1;
  overflow-y: auto;
  margin: 0;
}
.mob-nav-links li a {
  display: flex; align-items: center; gap: 10px;
  padding: 11px 12px;
  border-radius: 9px;
  font-size: 14px; font-weight: 500;
  color: var(--text, #0f172a);
  text-decoration: none;
  transition: background .18s, color .18s;
}
.mob-nav-links li a:hover { background: var(--accent-s, rgba(29,78,216,0.09)); color: var(--accent, #1d4ed8); }
.mob-nav-links li a.active { background: var(--accent-s, rgba(29,78,216,0.09)); color: var(--accent, #1d4ed8); font-weight: 600; }
.mob-nav-emoji { font-size: 16px; width: 24px; text-align: center; flex-shrink: 0; }
.mob-panel-foot {
  padding: 14px 16px 22px;
  border-top: 1px solid var(--border, rgba(0,0,0,0.08));
  display: flex; align-items: center; gap: 12px;
  flex-shrink: 0;
}
.mob-theme-label { font-size: 13px; color: var(--text-2, #475569); flex: 1; font-family: inherit; }
.mob-toggle {
  width: 44px; height: 24px;
  background: var(--toggle-bg, #e4eaf6);
  border: 1px solid var(--border, rgba(0,0,0,0.08));
  border-radius: 12px;
  position: relative; cursor: pointer;
  transition: background .3s;
  flex-shrink: 0;
}
.mob-toggle-knob {
  position: absolute;
  top: 2px; left: 2px;
  width: 18px; height: 18px;
  border-radius: 50%;
  background: var(--accent, #1d4ed8);
  display: flex; align-items: center; justify-content: center;
  font-size: 10px;
  transition: transform .3s;
}
body.dark .mob-toggle-knob { transform: translateX(20px); }

/* ══ MOBILE BREAKPOINT ══ */
@media (max-width: 768px) {
  html, body { overflow-x: hidden !important; max-width: 100vw !important; }

  /* Show hamburger */
  .mob-menu-btn { display: flex !important; }

  /* Navbar adjustments */
  .navbar {
    height: 56px !important;
    padding: 0 14px !important;
    gap: 10px !important;
  }

  /* Hide desktop nav links */
  .nav-links { display: none !important; }

  /* Shrink search input */
  .search-box input { width: 110px !important; font-size: 12px !important; }
  .search-box input:focus { width: 130px !important; }

  /* Hide "Cart" text, keep icon + badge */
  .nav-cart-text { display: none !important; }
  .nav-cart { padding: 7px 10px !important; gap: 4px !important; }

  /* Cat strip below 56px navbar */
  .cat-strip {
    top: 56px !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    flex-wrap: nowrap !important;
    scrollbar-width: none !important;
  }
  .cat-strip::-webkit-scrollbar { display: none !important; }
  .cat-chip { flex-shrink: 0 !important; }

  /* Hero padding */
  .hero { padding-top: 96px !important; }

  /* Sections & overflow */
  .sec, .sec-alt, section, main { max-width: 100vw !important; overflow-x: hidden !important; }
}

@media (max-width: 480px) {
  /* Hide search on very small screens */
  .search-box { display: none !important; }
}
  `;
  document.head.appendChild(style);

  /* ── 3. Build drawer HTML ── */
  var drawerHTML = '<div class="mob-drawer" id="mobDrawer">'
    + '<div class="mob-overlay" id="mobOverlay"></div>'
    + '<div class="mob-panel">'
    +   '<div class="mob-panel-head">'
    +     '<div class="mob-panel-logo">'
    +       '<div class="mob-logo-box">IF</div>'
    +       '<div><div class="mob-logo-name">IFIX SOLUTION</div><div class="mob-logo-sub">Apple Specialist · Sri Lanka</div></div>'
    +     '</div>'
    +     '<div class="mob-close" id="mobClose">✕</div>'
    +   '</div>'
    +   '<ul class="mob-nav-links">';

  pages.forEach(function(p) {
    var active = isActive(p.href) ? ' class="active"' : '';
    drawerHTML += '<li><a href="' + p.href + '"' + active + '>'
      + '<span class="mob-nav-emoji">' + p.emoji + '</span>' + p.label
      + '</a></li>';
  });

  drawerHTML += '</ul>'
    + '<div class="mob-panel-foot">'
    +   '<span class="mob-theme-label">Dark Mode</span>'
    +   '<div class="mob-toggle" id="mobThemeBtn">'
    +     '<div class="mob-toggle-knob"><span id="mobThemeEmoji">☀️</span></div>'
    +   '</div>'
    + '</div>'
    + '</div></div>';

  /* ── 4. Inject hamburger button into existing navbar ── */
  var hamburgerHTML = '<button class="mob-menu-btn" id="mobMenuBtn" aria-label="Open menu">'
    + '<span></span><span></span><span></span>'
    + '</button>';

  /* ── 5. Inject cart text span wrapper if not present ── */
  function wrapCartText() {
    var cart = document.querySelector('.nav-cart');
    if (cart && !cart.querySelector('.nav-cart-text')) {
      cart.innerHTML = cart.innerHTML.replace('Cart', '<span class="nav-cart-text">Cart</span>');
    }
  }

  /* ── 6. Init everything after DOM ready ── */
  function init() {
    // Inject drawer before body content
    var drawerEl = document.createElement('div');
    drawerEl.innerHTML = drawerHTML;
    document.body.insertBefore(drawerEl.firstChild, document.body.firstChild);

    // Inject hamburger into navbar
    var navbar = document.querySelector('.navbar');
    if (navbar) {
      var btn = document.createElement('button');
      btn.className = 'mob-menu-btn';
      btn.id = 'mobMenuBtn';
      btn.setAttribute('aria-label', 'Open menu');
      btn.innerHTML = '<span></span><span></span><span></span>';
      navbar.insertBefore(btn, navbar.firstChild);
    }

    wrapCartText();

    // Sync theme emoji in drawer
    var isDark = document.body.classList.contains('dark');
    var mobEmoji = document.getElementById('mobThemeEmoji');
    if (mobEmoji) mobEmoji.textContent = isDark ? '🌙' : '☀️';

    // Drawer open/close
    var drawer   = document.getElementById('mobDrawer');
    var menuBtn  = document.getElementById('mobMenuBtn');
    var closeBtn = document.getElementById('mobClose');
    var overlay  = document.getElementById('mobOverlay');
    var mobTheme = document.getElementById('mobThemeBtn');

    function openDrawer() {
      drawer.classList.add('open');
      if (menuBtn) menuBtn.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
      drawer.classList.remove('open');
      if (menuBtn) menuBtn.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay)  overlay.addEventListener('click', closeDrawer);

    // Mobile theme toggle
    if (mobTheme) {
      mobTheme.addEventListener('click', function() {
        var dark = document.body.classList.toggle('dark');
        localStorage.setItem('theme', dark ? 'dark' : 'light');
        // Sync all emoji elements
        ['themeEmoji', 'mobThemeEmoji'].forEach(function(id) {
          var el = document.getElementById(id);
          if (el) el.textContent = dark ? '🌙' : '☀️';
        });
      });
    }

    // Close drawer on nav link click
    drawer.querySelectorAll('.mob-nav-links a').forEach(function(a) {
      a.addEventListener('click', closeDrawer);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
