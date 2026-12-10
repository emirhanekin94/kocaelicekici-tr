// TEK KAYNAK PARTIALS: head(), headerNav(regionCtx), footer(), stickyActions(), scripts()
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');

const ICONS = {
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
};

function head({ title, description, canonical, ogImage, preloadDesktop, preloadMobile, jsonLd, basePath = '', noindex = false, geoPlace = 'Kocaeli', geoLat = biz.contact.lat, geoLng = biz.contact.lng }) {
  const fullCanonical = canonical ? (canonical.startsWith('http') ? canonical : `${biz.domain}${canonical}`) : '';
  const fullOgImg = ogImage.startsWith('http') ? ogImage : `${biz.domain}/${ogImage.replace(/^\//, '')}`;
  const fontsUrl = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  <meta name="geo.region" content="TR-41">
  <meta name="geo.placename" content="${geoPlace}, Kocaeli">
  <meta name="geo.position" content="${geoLat};${geoLng}">
  <meta name="ICBM" content="${geoLat}, ${geoLng}">
  <meta name="theme-color" content="#121316">
  ${fullCanonical ? `<link rel="canonical" href="${fullCanonical}">` : ''}
  ${fullCanonical ? `<link rel="alternate" hreflang="tr-TR" href="${fullCanonical}">` : ''}
  ${fullCanonical ? `<link rel="alternate" hreflang="x-default" href="${fullCanonical}">` : ''}
  <link rel="icon" type="image/png" href="${basePath}favicon.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${basePath}apple-touch-icon.png">
  <link rel="manifest" href="${basePath}site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:site_name" content="${biz.brandName}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  ${fullCanonical ? `<meta property="og:url" content="${fullCanonical}">` : ''}
  <meta property="og:image" content="${fullOgImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${fullOgImg}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${fontsUrl}" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="${fontsUrl}"></noscript>
  ${preloadMobile ? `<link rel="preload" as="image" href="${basePath}${preloadMobile}" media="(max-width: 768px)" fetchpriority="high">` : ''}
  ${preloadDesktop ? `<link rel="preload" as="image" href="${basePath}${preloadDesktop}" media="(min-width: 769px)" fetchpriority="high">` : ''}
  <link rel="stylesheet" href="${basePath}css/style.css">
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>`;
}

function headerNav(regionCtx = null, basePath = '', activePath = '/') {
  const title = regionCtx ? regionCtx.navbarTitle : biz.brandName;
  const sub = regionCtx ? regionCtx.navbarSub : biz.tagline;
  const homeHref = basePath ? `${basePath}index.html` : '/';
  const navItems = [
    { href: homeHref, label: 'Ana Sayfa', key: '/' },
    { href: `${basePath}hizmetler/`, label: 'Hizmetler', key: '/hizmetler/' },
    { href: `${basePath}bolgeler/`, label: 'Bölgeler', key: '/bolgeler/' },
    { href: `${basePath}galeri.html`, label: 'Galeri', key: '/galeri.html' },
    { href: `${basePath}blog/`, label: 'Rehber', key: '/blog/' },
    { href: `${basePath}hakkimizda.html`, label: 'Hakkımızda', key: '/hakkimizda.html' },
    { href: `${basePath}iletisim.html`, label: 'İletişim', key: '/iletisim.html' }
  ];

  return `
<header class="site-header">
  <div class="container header-inner">
    <a href="${homeHref}" class="brand-link" aria-label="${title} Ana Sayfa">
      <img src="${basePath}images/logo.png" alt="${biz.brandName} logosu" width="42" height="42" class="brand-mark">
      <div class="brand-text">
        <span class="brand-title">${title}</span>
        <span class="brand-sub">${sub}</span>
      </div>
    </a>

    <nav class="desktop-nav" aria-label="Ana menü">
      ${navItems.map(item => `<a href="${item.href}"${activePath === item.key ? ' aria-current="page"' : ''}>${item.label}</a>`).join('\n      ')}
    </nav>

    <a href="tel:${biz.contact.phoneHref}" class="header-call-btn" data-call-placement="header_desktop">
      ${ICONS.phone}
      <span>${biz.contact.phoneDisplay}</span>
    </a>

    <button type="button" id="menu-toggle" class="menu-toggle" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobile-drawer">
      ${ICONS.menu}
    </button>
  </div>
</header>

<nav id="mobile-drawer" class="mobile-drawer" aria-label="Mobil menü" aria-hidden="true">
  <ul class="mobile-nav-list">
    ${navItems.map(item => `<li><a href="${item.href}"><span>${item.label}</span>${ICONS.arrowRight}</a></li>`).join('\n    ')}
  </ul>
</nav>`;
}

function footer(basePath = '') {
  const popularRegions = regions.slice(0, 6);
  const topServices = services.slice(0, 6);
  const homeHref = basePath ? `${basePath}index.html` : '/';

  return `
<footer class="site-footer">
  <div class="container footer-main">
    <div class="f-brand">
      <a href="${homeHref}" class="brand-link">
        <img src="${basePath}images/logo.png" alt="${biz.brandName}" width="42" height="42" class="brand-mark">
        <div class="brand-text">
          <span class="brand-title">${biz.brandName}</span>
          <span class="brand-sub">${biz.tagline}</span>
        </div>
      </a>
      <p class="f-brand-desc">Kocaeli’nin tüm ilçeleri, TEM, D-100 ve Kuzey Marmara Otoyolu hattında 7/24 nöbetçi kayar kasa çekici ve kaskolu oto kurtarma.</p>
      <div class="f-badges">
        <span class="f-badge">7/24 Nöbetçi</span>
        <span class="f-badge">Kaskolu Taşıma</span>
      </div>
      <div class="f-nap">
        <div class="f-nap-row">${ICONS.pin}<span>${biz.contact.fullAddress}</span></div>
        <div class="f-nap-row">${ICONS.phone}<a href="tel:${biz.contact.phoneHref}" data-call-placement="footer_nap">${biz.contact.phoneDisplay}</a></div>
        <div class="f-nap-row">${ICONS.mail}<a href="mailto:${biz.contact.email}">${biz.contact.email}</a></div>
      </div>
    </div>

    <div class="footer-col">
      <h3>Hizmetlerimiz</h3>
      <ul>
        ${topServices.map(s => `<li><a href="${basePath}hizmetler/${s.slug}.html">${s.title}</a></li>`).join('\n        ')}
      </ul>
    </div>

    <div class="footer-col">
      <h3>Popüler Bölgeler</h3>
      <ul>
        ${popularRegions.map(r => `<li><a href="${basePath}bolgeler/${r.slug}-oto-cekici.html">${r.name} Çekici</a></li>`).join('\n        ')}
      </ul>
    </div>

    <div class="footer-col f-corp">
      <h3>Kurumsal</h3>
      <ul>
        <li><a href="${basePath}hakkimizda.html">Hakkımızda</a></li>
        <li><a href="${basePath}bolgeler/">Tüm Bölgelerimiz</a></li>
        <li><a href="${basePath}hizmetler/">Tüm Hizmetler</a></li>
        <li><a href="${basePath}galeri.html">Saha Galerisi</a></li>
        <li><a href="${basePath}blog/">Sürücü Rehberi</a></li>
        <li><a href="${basePath}iletisim.html">İletişim</a></li>
        <li><a href="${basePath}gizlilik-politikasi.html">Gizlilik &amp; KVKK Politikası</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <div class="footer-legal">
        &copy; 2026 ${biz.brandName}. Tüm hakları saklıdır. &middot;
        <a href="${basePath}gizlilik-politikasi.html">Gizlilik &amp; KVKK Politikası</a>
      </div>
      <a href="https://getpindijital.com/" target="_blank" rel="noopener noreferrer" class="getpin-badge">
        Crafted with precision by <strong>getpin</strong>
      </a>
    </div>
  </div>
</footer>`;
}

function stickyActions(regionName = 'Kocaeli') {
  return `
<div class="sticky-actions mobile-sticky-dock" role="region" aria-label="Acil iletişim butonları">
  <a href="tel:${biz.contact.phoneHref}" class="sticky-btn sticky-call" data-call-placement="sticky_bar">
    ${ICONS.phone}
    <span>HEMEN ARA</span>
  </a>
  <a href="#" class="sticky-btn sticky-wp btn-send-location" data-region="${regionName}" data-placement="sticky_bar">
    ${ICONS.whatsapp}
    <span>KONUM AT</span>
  </a>
</div>`;
}

function scripts(basePath = '') {
  const adsConfig = {
    brandName: biz.brandName,
    whatsappNumber: biz.contact.whatsappNumber,
    ga4Id: biz.analytics.ga4Id,
    adsId: biz.analytics.adsId,
    adsCallConversion: biz.analytics.adsCallConversion,
    adsWhatsappConversion: biz.analytics.adsWhatsappConversion
  };

  return `
<script>window.__SITE_ADS__ = ${JSON.stringify(adsConfig)};</script>
<script src="${basePath}js/main.js" defer></script>
<script src="https://getpin-ads-guard.getpindijital.workers.dev/guard.js?site=${biz.siteGuardId}" defer></script>
</body>
</html>`;
}

function lightboxModal() {
  return `
<div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Fotoğraf önizleme">
  <div class="lightbox-inner">
    <button type="button" id="lightbox-close" class="lightbox-close" aria-label="Kapat">${ICONS.close}</button>
    <img id="lightbox-img" src="" alt="" width="800" height="600">
    <p id="lightbox-cap" class="lightbox-cap"></p>
  </div>
</div>`;
}

module.exports = { ICONS, head, headerNav, footer, stickyActions, scripts, lightboxModal };
