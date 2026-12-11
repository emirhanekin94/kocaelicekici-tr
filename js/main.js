/* Kocaeli Çekici — Vanilla JS (Mobil Menü, Bölge Toggle, SSS, Lightbox, Map Facade, iOS WhatsApp & GA4/Ads Dönüşüm) */
(function () {
  'use strict';

  var cfg = window.__SITE_ADS__ || {};
  var PHONE_WA = cfg.whatsappNumber || '905451965441';
  var BRAND = cfg.brandName || 'Kocaeli Çekici';

  // 1. Deferred GA4 & Google Ads Loader (First Interaction or 4000ms)
  var gtagLoaded = false;
  function loadGtag() {
    if (gtagLoaded) return;
    var primaryId = cfg.ga4Id || cfg.adsId;
    if (!primaryId) return;
    gtagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (cfg.ga4Id) window.gtag('config', cfg.ga4Id);
    if (cfg.adsId) window.gtag('config', cfg.adsId);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(primaryId);
    document.head.appendChild(s);
  }

  ['pointerdown', 'click', 'touchstart', 'scroll', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, loadGtag, { once: true, passive: true });
  });
  setTimeout(loadGtag, 4000);

  // Ready-to-activate single-line Google Ads conversion helper
  window.gtag_report_conversion = function (sendTo, callback) {
    if (!sendTo || typeof window.gtag !== 'function') {
      if (typeof callback === 'function') callback();
      return false;
    }
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      if (typeof callback === 'function') callback();
    };
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      transport_type: 'beacon',
      event_callback: finish
    });
    setTimeout(finish, 180);
    return false;
  };

  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, Object.assign({ transport_type: 'beacon' }, params || {}));
    }
  }

  // 2. Mobile Drawer Toggle
  var menuBtn = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  // 3. Regions "Show All / Show Less" Toggle (6 Default -> All)
  var toggleRegionsBtn = document.getElementById('toggle-regions-btn');
  if (toggleRegionsBtn) {
    var expanded = false;
    var extraCards = document.querySelectorAll('.region-card[data-extra="true"]');
    var totalCount = document.querySelectorAll('.region-card').length;
    toggleRegionsBtn.addEventListener('click', function () {
      expanded = !expanded;
      extraCards.forEach(function (card) {
        card.hidden = !expanded;
      });
      toggleRegionsBtn.setAttribute('aria-expanded', String(expanded));
      toggleRegionsBtn.textContent = expanded
        ? 'Daha Az Göster'
        : 'Tüm Bölgeleri Göster (' + totalCount + ' Bölge)';
    });
  }

  // 4. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
      var sym = btn.querySelector('.faq-plus');
      if (sym) sym.textContent = isOpen ? '+' : '−';
    });
  });

  // 5. Lightbox for Field Operations Gallery
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-cap');
  var lbClose = document.getElementById('lightbox-close');
  if (lightbox && lbImg && lbCap) {
    document.querySelectorAll('.gallery-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var img = item.querySelector('img');
        if (!img) return;
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || '';
        lbCap.textContent = item.getAttribute('data-caption') || img.getAttribute('alt') || '';
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
    var closeLb = function () {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    };
    if (lbClose) lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLb();
    });
  }

  // 6. Click-to-Load Interactive Map Facade (Zero CLS / Zero Initial Render Block)
  var loadMapBtn = document.getElementById('load-map-btn');
  var mapFacade = document.getElementById('map-facade');
  if (loadMapBtn && mapFacade) {
    loadMapBtn.addEventListener('click', function () {
      var embed = mapFacade.getAttribute('data-embed');
      var lat = mapFacade.getAttribute('data-lat') || '40.7673526';
      var lng = mapFacade.getAttribute('data-lng') || '29.8197179';
      var iframe = document.createElement('iframe');
      iframe.title = 'Kocaeli Çekici Merkez Konumu — İzmit';
      iframe.loading = 'lazy';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = embed || ('https://maps.google.com/maps?q=' + lat + ',' + lng + '&z=15&output=embed');
      mapFacade.innerHTML = '';
      mapFacade.appendChild(iframe);
    });
  }

  // 7. iOS Safari-Safe WhatsApp Location Redirect & Phone Call Tracking
  document.querySelectorAll('.btn-send-location').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var region = btn.getAttribute('data-region') || 'Kocaeli';
      var text = 'Merhaba ' + BRAND + ', acil çekiciye ihtiyacım var. Bulunduğum Bölge: ' + region + ' (Konumumu hemen ardından paylaşıyorum.)';
      var url = 'https://api.whatsapp.com/send?phone=' + PHONE_WA + '&text=' + encodeURIComponent(text);
      trackEvent('click_whatsapp', { placement: btn.getAttribute('data-placement') || 'whatsapp', region: region });
      trackEvent('konum_at_tiklama', { region: region });
      var go = function () { window.open(url, '_blank', 'noopener,noreferrer'); };
      if (cfg.adsWhatsappConversion) {
        window.gtag_report_conversion(cfg.adsWhatsappConversion, go);
      } else {
        setTimeout(go, 120);
      }
    });
  });

  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackEvent('click_call', { placement: link.getAttribute('data-call-placement') || 'tel_link' });
      if (cfg.adsCallConversion) {
        window.gtag_report_conversion(cfg.adsCallConversion);
      }
    });
  });
})();
