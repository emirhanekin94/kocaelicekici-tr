// TEK KAYNAK PARTIALS: head(), headerNav(regionCtx), footer(), stickyActions(), scripts()
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');

const ICONS = {
  // Modern, güncel ve anında tanınan marka/UI SVG ikonları (Resmî WhatsApp + Crisp Call + Tabler/Lucide çizgisi)
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.5 15.26a1.5 1.5 0 0 1 1.5 1.5v3.24a1.5 1.5 0 0 1-1.64 1.49A18.52 18.52 0 0 1 2.51 4.64 1.5 1.5 0 0 1 4 3h3.24a1.5 1.5 0 0 1 1.5 1.29c.12.96.36 1.9.71 2.79a1.5 1.5 0 0 1-.34 1.6l-1.56 1.56a14.4 14.4 0 0 0 6.21 6.21l1.56-1.56a1.5 1.5 0 0 1 1.6-.34c.89.35 1.83.59 2.79.71z"/></svg>',
  whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.78 13.99c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.34.07.12.07.72-.17 1.4z"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.68-7-11a7 7 0 1 1 14 0c0 5.32-7 11-7 11z"/><circle cx="12" cy="10" r="2.75"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3v6c0 4.65-3.2 8.75-7.5 10-4.3-1.25-7.5-5.35-7.5-10V6L12 3z"/><path d="M9.2 12.2l1.9 1.9 3.8-4"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.5 2"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16V6a1 1 0 0 1 1-1h11v11"/><path d="M14 9h4.6a1 1 0 0 1 .85.47L22 13.5V16h-2"/><circle cx="7" cy="17.5" r="2.2"/><circle cx="17.5" cy="17.5" r="2.2"/><path d="M9.2 17.5h6.1"/><path d="M2 16h2.8"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.2 8.5-6.2"/></svg>',
  receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21V3z"/><path d="M8.5 8h7"/><path d="M8.5 12h7"/><path d="M8.5 16h4"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.06 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>'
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
