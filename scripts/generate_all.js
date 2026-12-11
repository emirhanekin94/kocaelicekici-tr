// Tek Kaynak Tam Site HTML Üreticisi — Kocaeli Çekici (46 Sayfa)
const fs = require('fs');
const path = require('path');
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');
const blog = require('../data/blog');
const { ICONS, head, headerNav, footer, stickyActions, scripts, lightboxModal } = require('./partials');

const ROOT = path.resolve(__dirname, '..');
['bolgeler', 'hizmetler', 'blog'].forEach(d => fs.mkdirSync(path.join(ROOT, d), { recursive: true }));

const galleryItems = [
  { img: 'images/kocaeli-hero.webp', cap: 'TEM ve D-100 Otoyol Hattı — Kayar Kasa Gece Müdahalesi' },
  { img: 'images/kazali-arac-cekici.webp', cap: 'Kuzey Marmara Bağlantısı — Kazalı Araç Vinçli Kurtarma' },
  { img: 'images/ahtapot-cekici.webp', cap: 'İzmit Sanayi — Şanzıman Kilitli Araç Ahtapot Kaldırma' },
  { img: 'images/ticari-cekici.webp', cap: 'GOSB ve Dilovası — Hafif Ticari ve Panelvan Nakli' },
  { img: 'images/kapali-otopark-cekici.webp', cap: 'Yahya Kaptan — Alçak Tavan Kapalı Otopark Tahliyesi' },
  { img: 'images/motorsiklet-cekici.webp', cap: 'Körfez ve Derince — Ön Teker Kilitli Motosiklet Taşıma' }
];

const reviews = [
  {
    text: 'Gece 02:30’da TEM Hereke çıkışı yakınında şanzıman arızası verdi. Telefonda net fiyat söylediler, 14 dakikada kayar kasa geldi. Tampon yere çok yakındı, sıfır sürtme ile İzmit yetkili servise indirdiler.',
    author: 'Murat K.',
    zone: 'TEM / Hereke'
  },
  {
    text: 'GOSB’dan çıkarken şirket minibüsünün aksı kırıldı. Ahtapot aparatlı araç gönderdiler, sürüklemeden kasaya aldılar. Mobil POS ile şirket faturasını anında kestiler, çok düzenli ekip.',
    author: 'Serkan Y.',
    zone: 'Gebze / GOSB'
  },
  {
    text: 'Kartepe dönüşünde Yuvacık ayrımında akü tamamen bitti. WhatsApp’tan konum attım, dijital akım korumalı cihazla gelip yerinde çalıştırdılar ve şarj dinamosunu da ölçtüler.',
    author: 'Elif D.',
    zone: 'Kartepe / İzmit'
  }
];

const homeFaqs = [
  {
    q: 'Kocaeli çekici ekibi ortalama kaç dakikada konuma ulaşır?',
    a: 'İzmit merkez, D-100, TEM gişeleri, Körfez, Derince ve Gebze hattında nöbetçi araçlarımız hazır bekler. Trafik durumuna göre şehir içinde 10–15 dakika, otoyol ve çevre ilçelerde 15–25 dakika içinde yanınızdayız.'
  },
  {
    q: 'Çekici fiyatı sonradan değişir mi? Ödeme nasıl yapılır?',
    a: 'Hayır. Aracın bulunduğu konum, gidilecek mesafe ve kilitli tekerlek gibi teknik durumlar telefonda netleştirilir; size verilen sabit fiyat onaylandıktan sonra yükleme yapılır. Nakit, havale/EFT, mobil POS ve kurumsal KDV’li fatura seçenekleri mevcuttur.'
  },
  {
    q: 'Otomatik vitesli veya elektrikli araçlar zarar görmeden nasıl çekilir?',
    a: 'Otomatik vitesli, 4x4 ve elektrikli (EV) araçlar kesinlikle çeki demiriyle sürüklenmez. Sıfır eğimli hidrolik kayar kasa platform veya tekerlek askılı ahtapot kurtarıcı ile 4 tekerleği yerden kesilerek taşınır.'
  },
  {
    q: 'TEM ve Kuzey Marmara Otoyolunda gece çekici hizmeti veriyor musunuz?',
    a: 'Evet. 7 gün 24 saat kesintisiz nöbetçi ekibimiz TEM (O-4), Kuzey Marmara Otoyolu (O-7), D-100 (E-5), D-130 ve Osmangazi Köprüsü bağlantı yollarında reflektörlü güvenlik protokolüyle müdahale eder.'
  },
  {
    q: 'Taşıma sırasında aracım kasko güvencesi altında mı?',
    a: 'Tüm taşıma operasyonlarımız emtia/taşıma kaskosu kapsamındadır. Araç kasaya alınırken dört tekerlekten özel spanzet kayışlarla sabitlenir, şasi ve tampon temas riski sıfırlanır.'
  }
];

function writeHtml(relPath, html) {
  fs.writeFileSync(path.join(ROOT, relPath), html, 'utf8');
}

function renderFaqSection(faqList, idPrefix = 'faq') {
  return `
      <div class="faq-layout">
        <aside class="faq-aside-box">
          <h3>Acil Durumda Hızlı Yanıt</h3>
          <p>Aracınız şu an yolda kaldıysa okumakla vakit kaybetmeyin; operatörümüz 30 saniyede en yakın çekiciyi ve net ücreti paylaşsın.</p>
          <a href="tel:${biz.contact.phoneHref}" class="faq-aside-phone" data-call-placement="faq_aside">
            ${ICONS.phone}
            <span>${biz.contact.phoneDisplay}</span>
          </a>
        </aside>

        <div class="faq-list">
          ${faqList.map((f, i) => `
          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="${idPrefix}-panel-${i}">
              <span>${f.q}</span>
              <span class="faq-plus" aria-hidden="true">${i === 0 ? '−' : '+'}</span>
            </button>
            <div id="${idPrefix}-panel-${i}" class="faq-panel"${i === 0 ? '' : ' hidden'}>
              ${f.a}
            </div>
          </div>`).join('\n')}
        </div>
      </div>`;
}

function renderStepsBlock(title = '4 Adımda Hızlı ve Güvenli Araç Kurtarma') {
  return `
  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Süreç</span>
        <h2>${title}</h2>
        <p>Gereksiz form veya bekleten çağrı merkezi yok. Doğrudan Kocaeli saha sorumlusuyla görüşüp ekibi anında yola çıkarırsınız.</p>
      </div>
      <div class="steps-grid">
        <div class="step-card">
          <span class="step-num">01</span>
          <h3>İhbar ve Konum Paylaşımı</h3>
          <p>Bizi arayın ya da WhatsApp’tan konum atın. Mesafe ve araç durumuna göre net sabit fiyatı telefonda onaylayalım.</p>
        </div>
        <div class="step-card">
          <span class="step-num">02</span>
          <h3>10–15 Dakikada İntikal</h3>
          <p>İzmit, Gebze, Körfez ve TEM gişelerinde bekleyen en yakın uygun kurtarıcı aracımız hemen yola çıkar.</p>
        </div>
        <div class="step-card">
          <span class="step-num">03</span>
          <h3>Hasarsız Yükleme</h3>
          <p>Reflektörlü güvenlik önlemi alınır; aracınız sıfır eğimli kayar kasaya dört tekerlekten sabitlenerek yüklenir.</p>
        </div>
        <div class="step-card">
          <span class="step-num">04</span>
          <h3>Teslimat ve Mobil POS</h3>
          <p>Aracınız yetkili servise veya belirttiğiniz adrese kaskolu teslim edilir. Nakit, kart veya kurumsal fatura ile ödersiniz.</p>
        </div>
      </div>
    </div>
  </section>`;
}

function renderWhyBlock(basePath = '') {
  return `
  <section id="neden-biz" class="section section-dark">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Neden Kocaeli Çekici?</span>
        <h2>Aracı Değil, Doğrudan Kocaeli Saha Filosu</h2>
        <p>Yolda kalma stresini büyüten belirsiz fiyatlar yerine kendi araçlarıyla çalışan yerel ve şeffaf kurtarma ekibi.</p>
      </div>
      <div class="why-split">
        <div class="why-photo">
          <img src="${basePath}images/oto-kurtarici.webp" alt="Kocaeli Çekici nöbetçi kayar kasa kurtarıcı filosu" width="640" height="480" loading="lazy" decoding="async">
        </div>
        <div class="why-list">
          <div class="why-item">
            <div class="why-item-head">${ICONS.clock}<h3>10–15 Dakika Bölgesel İntikal</h3></div>
            <p>İzmit Cedit merkezimiz ile D-100, TEM ve Gebze hattındaki nöbetçi araçlarımız sayesinde en yakın ekip anında yola çıkar.</p>
          </div>
          <div class="why-item">
            <div class="why-item-head">${ICONS.shield}<h3>%100 Taşıma ve Emtia Kaskosu</h3></div>
            <p>Yükleme anından teslimata kadar aracınız sigorta güvencesindedir; alçak tampon ve elektrikli araçlarda sıfır sürtme sağlanır.</p>
          </div>
          <div class="why-item">
            <div class="why-item-head">${ICONS.receipt}<h3>Telefonda Net Sabit Fiyat</h3></div>
            <p>Araç yüklendikten sonra sürpriz ek ücret çıkmaz. Konum ve mesafeye göre konuşulan tutar teslimatta aynen geçerlidir.</p>
          </div>
          <div class="why-item">
            <div class="why-item-head">${ICONS.truck}<h3>Her Araca Uygun Özel Donanım</h3></div>
            <p>Hidrolik kayar kasa, tekerlek askılı ahtapot vinç, 2.10m altı kapalı otopark kurtarıcısı ve 12V/24V dijital booster.</p>
          </div>
          <div class="why-item">
            <div class="why-item-head">${ICONS.pin}<h3>Gerçek 7/24 Nöbetçi Kadro</h3></div>
            <p>Gece yarısı, resmi tatil veya kötü hava şartlarında direksiyon başında hazır bekleyen gerçek vardiyalı operatörler.</p>
          </div>
          <div class="why-item">
            <div class="why-item-head">${ICONS.check}<h3>Mobil POS ve Kurumsal Fatura</h3></div>
            <p>Bireysel sürücüler için kredi kartı / nakit kolaylığı, OSB ve şirket filoları için anında KDV’li e-fatura düzenlenir.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderGalleryPreview(basePath = '') {
  return `
  <section id="galeri" class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Saha Galerisi</span>
        <h2>Gerçek Saha Operasyonlarımız</h2>
        <p>Kocaeli otoyol, şehir içi ve organize sanayi bölgelerinden kayar kasa, ahtapot ve yol yardım operasyon kareleri.</p>
      </div>
      <div class="gallery-grid">
        ${galleryItems.map(g => `
        <button type="button" class="gallery-item" data-caption="${g.cap}" aria-label="Fotoğrafı büyüt: ${g.cap}">
          <span class="gallery-photo-wrap">
            <img src="${basePath}${g.img}" alt="${g.cap}" width="600" height="450" loading="lazy" decoding="async">
          </span>
          <span class="gallery-caption">${g.cap}</span>
        </button>`).join('\n')}
      </div>
    </div>
  </section>`;
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${biz.domain}${it.url}`
    }))
  };
}

// ============================================================================
// 1. ANA SAYFA (index.html)
// ============================================================================
function generateHomePage() {
  const businessNode = {
    '@type': 'AutomotiveBusiness',
    '@id': `${biz.domain}/#business`,
    name: biz.legalName,
    alternateName: 'Kocaeli Çekici 7/24',
    slogan: 'Kocaeli Genelinde 7/24 Kaskolu Oto Çekici ve Sabit Fiyatlı Yol Yardım',
    url: `${biz.domain}/`,
    telephone: biz.contact.phoneHref,
    email: biz.contact.email,
    image: `${biz.domain}/${biz.hero.desktopImage}`,
    logo: `${biz.domain}/images/logo.png`,
    priceRange: '₺₺',
    knowsAbout: [
      'Kayar Kasa Oto Çekici',
      'Otoyol Oto Kurtarma (TEM, Kuzey Marmara, D-100)',
      'Yerinde 12V/24V Dijital Akü Takviye',
      'Ahtapot ve Vinçli Araç Kaldırma',
      'Kapalı Otopark Alçak Tavan Çekici',
      'Elektrikli (EV) ve Otomatik Vites Araç Taşıma',
      'Ticari Araç, Panelvan ve Motosiklet Çekici'
    ],
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: biz.contact.phoneHref,
      contactType: 'emergency',
      areaServed: 'TR',
      availableLanguage: ['Turkish']
    }],
    address: {
      '@type': 'PostalAddress',
      streetAddress: biz.contact.streetAddress,
      addressLocality: biz.contact.district,
      addressRegion: biz.contact.city,
      postalCode: biz.contact.postalCode,
      addressCountry: 'TR'
    },
    geo: { '@type': 'GeoCoordinates', latitude: biz.contact.lat, longitude: biz.contact.lng },
    ...(biz.contact.hasMap ? { hasMap: biz.contact.hasMap } : {}),
    ...(biz.contact.sameAs && biz.contact.sameAs.length ? { sameAs: biz.contact.sameAs } : {}),
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    }],
    areaServed: regions.map(r => ({ '@type': 'AdministrativeArea', name: `${r.name}, Kocaeli` })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Kocaeli Oto Çekici ve Yol Yardım Hizmetleri',
      itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: `${biz.domain}/hizmetler/${s.slug}.html` } }))
    }
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${biz.domain}/#website`,
        url: `${biz.domain}/`,
        name: biz.brandName,
        inLanguage: 'tr-TR',
        publisher: { '@id': `${biz.domain}/#business` }
      },
      businessNode,
      {
        '@type': 'FAQPage',
        mainEntity: homeFaqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const html = head({
    title: 'Kocaeli Çekici & Oto Kurtarma 7/24 | İzmit, Gebze, TEM, D-100',
    description: 'Kocaeli genelinde 7/24 nöbetçi kayar kasa oto çekici, TEM ve Kuzey Marmara otoyol kurtarma, yerinde akü takviye. Telefonda sabit fiyat, 10–15 dk intikal.',
    canonical: '/',
    ogImage: biz.hero.desktopImage,
    preloadDesktop: biz.hero.desktopImage,
    preloadMobile: biz.hero.mobileImage,
    jsonLd
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '/')}
<main id="main-content">
  <section class="hero-adac hero-section" aria-label="Kocaeli Acil Çekici Giriş">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1>Kocaeli Çekici ve <em>7/24 Oto Kurtarma</em></h1>
        <p class="hero-lead">${biz.hero.lead}</p>
        <div class="hero-key-pillars">
          ${biz.hero.pillars.map(p => `<span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>${p}</span></span>`).join('\n          ')}
        </div>
        <div class="hero-desktop-actions">
          <a href="tel:${biz.contact.phoneHref}" class="btn-primary-dark" data-call-placement="hero_desktop">
            ${ICONS.phone}
            <span>Hemen Ara: ${biz.contact.phoneDisplay}</span>
          </a>
          <a href="#" class="btn-secondary-wp btn-send-location" data-region="Kocaeli" data-placement="hero_desktop">
            ${ICONS.whatsapp}
            <span>WhatsApp Konum Gönder</span>
          </a>
        </div>
      </div>

      <div class="showcase-card">
        <picture>
          <source media="(max-width: 768px)" srcset="${biz.hero.mobileImage}" type="image/webp">
          <img src="${biz.hero.desktopImage}" alt="${biz.hero.alt}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
        </picture>
      </div>
    </div>

    <div class="container">
      <div class="hero-bento-strip" aria-label="Aktif operasyon bilgileri">
        <div class="bento-tile">
          <span class="bento-tile-label"><span class="live-dot"></span><span>Aktif Otoyol ve OSB Koridorları</span></span>
          <span class="bento-tile-value">TEM (O-4) &middot; Kuzey Marmara (O-7) &middot; D-100 &middot; D-130 &middot; GOSB</span>
        </div>
        <div class="bento-tile">
          <span class="bento-tile-label">Ortalama İntikal Süresi</span>
          <span class="bento-tile-value">10–15 Dakika (İzmit &amp; Gebze Hattı)</span>
        </div>
        <div class="bento-tile">
          <span class="bento-tile-label">Taşıma Standardı</span>
          <span class="bento-tile-value">Sabit Fiyat &middot; %100 Emtia Kaskolu</span>
        </div>
      </div>
    </div>
  </section>

  <section id="hizmetler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Hizmetlerimiz</span>
        <h2>Kocaeli Oto Çekici ve Yol Yardım Çözümleri</h2>
        <p>Her araç tipi ve arıza senaryosu için doğru ekipmanla müdahale ediyoruz. Kilitli şanzımandan otoyol kazasına kadar tüm filo tek hatta.</p>
      </div>
      <div class="services-grid">
        ${services.map(s => `
        <article class="service-card">
          <div class="service-thumb">
            <img src="${s.image}" alt="${s.alt}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <h3>${s.title}</h3>
            <p>${s.shortDesc}</p>
            <ul class="service-specs">
              ${s.features.map(f => `<li>${ICONS.check}<span>${f}</span></li>`).join('')}
            </ul>
            <div class="service-foot">
              <a href="hizmetler/${s.slug}.html" class="service-link">
                <span>Detaylı İncele</span>${ICONS.arrowRight}
              </a>
            </div>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  ${renderStepsBlock()}

  <section id="bolgeler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Kocaeli Hizmet Ağı</span>
        <h2>Tüm İlçeler, Otoyollar ve Organize Sanayi Hatları</h2>
        <p>İzmit’ten Gebze’ye, Kandıra sahilinden Osmangazi Köprüsü bağlantısına kadar Kocaeli’nin 12 ilçesi ve kritik geçiş noktalarında 7/24 aktif nöbet.</p>
      </div>
      <div class="regions-grid">
        ${regions.map((r, idx) => `
        <article class="region-card"${idx >= 6 ? ' data-extra="true" hidden' : ''}>
          <div class="region-card-top">
            <span class="region-pin">${ICONS.pin}</span>
            <span class="region-status"><span class="region-status-dot"></span><span>7/24 Aktif</span></span>
          </div>
          <h3>${r.name} Çekici</h3>
          <div class="region-corridor">${r.corridor}</div>
          <p>${r.summary}</p>
          <a href="bolgeler/${r.slug}-oto-cekici.html" class="region-card-foot">
            <span>Bölgeyi İncele</span>
            ${ICONS.arrowRight}
          </a>
        </article>`).join('\n')}
      </div>
      <div class="regions-actions">
        <button type="button" id="toggle-regions-btn" class="btn-toggle-regions" aria-expanded="false">
          Tüm Bölgeleri Göster (${regions.length} Bölge)
        </button>
        <a href="bolgeler/" class="btn-outline-dark">
          <span>Bölgeler Sayfası</span>
          ${ICONS.arrowRight}
        </a>
      </div>
    </div>
  </section>

  ${renderWhyBlock('')}
  ${renderGalleryPreview('')}

  <section id="yorumlar" class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Sürücü Deneyimleri</span>
        <h2>Kocaeli Sürücüleri Ne Diyor?</h2>
        <p>TEM, GOSB, Kartepe ve İzmit hattında hizmet verdiğimiz sürücülerin gerçek saha geri bildirimleri.</p>
      </div>
      <div class="reviews-grid">
        ${reviews.map(rv => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 üzerinden 5 yıldız">
            ${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}
          </div>
          <blockquote>“${rv.text}”</blockquote>
          <div class="review-meta">
            <span class="review-author">${rv.author}</span>
            <span class="review-zone">${rv.zone}</span>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section id="rehber" class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Sürücü Rehberi</span>
        <h2>Yolda Kalmadan Bilmeniz Gerekenler</h2>
        <p>Otoyol emniyet kuralları, otomatik/elektrikli araç çekim standartları ve şeffaf fiyat hesaplama kılavuzları.</p>
      </div>
      <div class="blog-grid">
        ${blog.slice(0, 3).map(post => `
        <article class="blog-card">
          <a href="blog/${post.slug}.html" class="blog-thumb">
            <img src="${post.image}" alt="${post.alt}" width="640" height="400" loading="lazy" decoding="async">
          </a>
          <div class="blog-body">
            <div class="blog-meta">
              <span class="blog-cat">${post.category}</span>
              <span>${post.readTime}</span>
            </div>
            <h3><a href="blog/${post.slug}.html">${post.title}</a></h3>
            <p>${post.excerpt}</p>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  <section id="sss" class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Sıkça Sorulan Sorular</span>
        <h2>Merak Edilenler</h2>
      </div>
      ${renderFaqSection(homeFaqs, 'home-faq')}
    </div>
  </section>

  <section id="iletisim" class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">İletişim</span>
        <h2>7/24 Sevk Merkezi ve Konum</h2>
        <p>İzmit Cedit merkezli sevk noktamızdan tüm Kocaeli ilçelerine ve otoyol koridorlarına kesintisiz kurtarıcı çıkışı yapıyoruz.</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info-list">
          <div class="contact-row">
            <span class="contact-icon">${ICONS.phone}</span>
            <div><strong>7/24 Acil Çekici Hattı</strong><a href="tel:${biz.contact.phoneHref}" data-call-placement="contact_card">${biz.contact.phoneDisplay}</a></div>
          </div>
          <div class="contact-row">
            <span class="contact-icon">${ICONS.pin}</span>
            <div><strong>Merkez Adres</strong><span>${biz.contact.fullAddress}</span></div>
          </div>
          <div class="contact-row">
            <span class="contact-icon">${ICONS.mail}</span>
            <div><strong>Kurumsal E-posta</strong><a href="mailto:${biz.contact.email}">${biz.contact.email}</a></div>
          </div>
          <div class="contact-row">
            <span class="contact-icon">${ICONS.clock}</span>
            <div><strong>Çalışma Saatleri</strong><span>7 Gün 24 Saat Kesintisiz Nöbetçi Filo</span></div>
          </div>
        </div>
        <div id="map-facade" class="map-facade" data-lat="${biz.contact.lat}" data-lng="${biz.contact.lng}" data-embed="${biz.contact.mapEmbedSrc || ''}">
          <span class="map-pin-circle">${ICONS.pin}</span>
          <h3>Kocaeli Çekici Merkez Konumu</h3>
          <p>${biz.contact.fullAddress}</p>
          <button type="button" id="load-map-btn" class="btn-load-map">${ICONS.pin}<span>İnteraktif Haritayı Yükle</span></button>
          ${biz.contact.mapsUrl ? `<a href="${biz.contact.mapsUrl}" target="_blank" rel="noopener noreferrer" style="margin-top:10px;font-size:.9rem;font-weight:600;text-decoration:underline;">Google Haritalar’da Yol Tarifi Al</a>` : ''}
        </div>
      </div>
    </div>
  </section>
</main>
${lightboxModal()}
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;

  writeHtml('index.html', html);
}

// ============================================================================
// 2. BÖLGELER DİZİNİ (/bolgeler/index.html) & 24 BÖLGE DETAY SAYFASI
// ============================================================================
function generateRegionsPages() {
  // Dizin sayfası
  const dirJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Ana Sayfa', url: '/' },
        { name: 'Hizmet Bölgeleri', url: '/bolgeler/' }
      ]),
      {
        '@type': 'FAQPage',
        mainEntity: homeFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      }
    ]
  };

  const dirHtml = head({
    title: 'Kocaeli Çekici Hizmet Bölgeleri — Tüm İlçeler ve Otoyollar | Kocaeli Çekici',
    description: 'İzmit, Gebze, Körfez, Derince, Darıca, Çayırova, Dilovası, Kartepe, Başiskele, Gölcük, Karamürsel, Kandıra, TEM ve Kuzey Marmara 7/24 çekici bölgeleri.',
    canonical: '/bolgeler/',
    ogImage: biz.hero.desktopImage,
    jsonLd: dirJsonLd,
    basePath: '../'
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '../', '/bolgeler/')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Hizmet Bölgeleri</span>
      </nav>
      <h1>Kocaeli Hizmet Bölgelerimiz</h1>
      <p>Kocaeli’nin 12 ilçesi, TEM (O-4), Kuzey Marmara (O-7), D-100 (E-5), D-130 ve tüm Organize Sanayi Bölgelerinde 7/24 aktif nöbetçi çekici ağı.</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="regions-grid">
        ${regions.map(r => `
        <article class="region-card">
          <div class="region-card-top">
            <span class="region-pin">${ICONS.pin}</span>
            <span class="region-status"><span class="region-status-dot"></span><span>7/24 Aktif</span></span>
          </div>
          <h3>${r.name} Çekici</h3>
          <div class="region-corridor">${r.corridor}</div>
          <p>${r.summary}</p>
          <a href="${r.slug}-oto-cekici.html" class="region-card-foot">
            <span>Bölgeyi İncele</span>${ICONS.arrowRight}
          </a>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  ${renderStepsBlock('Bölgesel İntikal ve Kurtarma Sürecimiz')}
  ${renderWhyBlock('../')}
  ${renderGalleryPreview('../')}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Bölge SSS</span>
        <h2>Kocaeli Bölgeleri Hakkında Sık Sorulanlar</h2>
      </div>
      ${renderFaqSection(homeFaqs, 'reg-dir-faq')}
    </div>
  </section>
</main>
${lightboxModal()}
${footer('../')}
${stickyActions('Kocaeli')}
${scripts('../')}`;

  writeHtml('bolgeler/index.html', dirHtml);

  // 24 Münferit Bölge Sayfası (Coğrafi Komşu Silo + Zengin Service/Place Schema + Derin Yerel SEO)
  const regionMap = new Map(regions.map(item => [item.slug, item]));
  const serviceMap = new Map(services.map(item => [item.slug, item]));

  regions.forEach((r, idx) => {
    const pageUrl = `/bolgeler/${r.slug}-oto-cekici.html`;
    const neighbors = (r.neighborSlugs || [])
      .map(sl => regionMap.get(sl))
      .filter(Boolean);
    if (neighbors.length < 6) {
      for (let k = 1; neighbors.length < 6 && k < regions.length; k++) {
        const cand = regions[(idx + k) % regions.length];
        if (cand.slug !== r.slug && !neighbors.some(n => n.slug === cand.slug)) neighbors.push(cand);
      }
    }
    const relServices = (r.relatedServices || ['oto-cekici', 'aku-takviye'])
      .map(sl => serviceMap.get(sl))
      .filter(Boolean);
    const relatedBlog = blog[idx % blog.length];

    const regJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: `${r.name} Oto Çekici ve Yol Yardım`,
          serviceType: 'Oto çekici, oto kurtarma ve 7/24 yol yardım',
          description: r.metaDesc || r.summary,
          url: `${biz.domain}${pageUrl}`,
          provider: { '@id': `${biz.domain}/#business` },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: `${r.name}, Kocaeli`,
            geo: { '@type': 'GeoCoordinates', latitude: r.lat || biz.contact.lat, longitude: r.lng || biz.contact.lng },
            containsPlace: r.landmarks.map(lm => ({ '@type': 'Place', name: `${lm}, ${r.name}` }))
          }
        },
        breadcrumbSchema([
          { name: 'Ana Sayfa', url: '/' },
          { name: 'Hizmet Bölgeleri', url: '/bolgeler/' },
          { name: r.name, url: pageUrl }
        ]),
        {
          '@type': 'FAQPage',
          mainEntity: r.faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = head({
      title: r.seoTitle || `${r.name} Çekici & Oto Kurtarma 7/24 | ${biz.brandName}`,
      description: r.metaDesc || `${r.name} bölgesinde 7/24 nöbetçi kayar kasa çekici ve oto kurtarma. ${r.corridor} hattında ${r.eta} ortalama varış ve telefonda sabit fiyat.`,
      canonical: pageUrl,
      ogImage: r.hero,
      preloadDesktop: r.hero,
      preloadMobile: r.hero,
      jsonLd: regJsonLd,
      basePath: '../',
      geoPlace: r.name,
      geoLat: r.lat || biz.contact.lat,
      geoLng: r.lng || biz.contact.lng
    }) + `
<body data-theme="${biz.themeId}">
${headerNav(r, '../', '/bolgeler/')}
<main id="main-content">
  <section class="hero-adac hero-section" aria-label="${r.name} Acil Çekici">
    <div class="container hero-grid">
      <div class="hero-copy">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span>
          <a href="index.html">Hizmet Bölgeleri</a><span class="breadcrumb-sep">/</span>
          <span>${r.name}</span>
        </nav>
        <h1>${r.name} Çekici &amp; Oto Kurtarma</h1>
        <p class="hero-lead">${r.summary}</p>
        <div class="hero-key-pillars">
          <span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>${r.eta} Hızlı İntikal</span></span>
          <span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>%100 Kaskolu Sıfır Hasar</span></span>
          <span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>Sabit Fiyat Telefonda Onay</span></span>
        </div>
        <a href="tel:${biz.contact.phoneHref}" class="hero-mid-call" data-call-placement="hero_orta_arama_butonu">
          ${ICONS.phone}
          <span>${biz.contact.phoneDisplay} | Hemen Ara</span>
        </a>
        <div class="hero-desktop-actions">
          <a href="tel:${biz.contact.phoneHref}" class="btn-primary-dark" data-call-placement="region_hero_${r.slug}">
            ${ICONS.phone}
            <span>${r.name} Ekibini Ara</span>
          </a>
          <a href="#" class="btn-secondary-wp btn-send-location" data-region="${r.name}" data-placement="region_hero_${r.slug}">
            ${ICONS.whatsapp}
            <span>WhatsApp Konum Gönder</span>
          </a>
        </div>
      </div>

      <div class="showcase-card">
        <picture>
          <img src="../${r.hero}" alt="${r.name} 7/24 nöbetçi kayar kasa oto çekici operasyonu" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
        </picture>
      </div>
    </div>
  </section>

  <div class="trust-strip">
    <div class="container trust-strip-grid">
      <div class="trust-pill">${ICONS.clock}<span>${r.eta} Ortalama Varış</span></div>
      <div class="trust-pill">${ICONS.shield}<span>%100 Taşıma Kaskosu</span></div>
      <div class="trust-pill">${ICONS.receipt}<span>Telefonda Sabit Fiyat</span></div>
      <div class="trust-pill">${ICONS.truck}<span>Aparatlı Sıfır Hasar</span></div>
      <div class="trust-pill">${ICONS.pin}<span>7/24 Nöbetçi Filo</span></div>
    </div>
  </div>

  <section class="section section-white">
    <div class="container prose-layout">
      <article class="prose-article">
        <h2>${r.h2_1}</h2>
        <p>${r.p1}</p>
        <p>${r.p2}</p>

        <div class="mid-call-bar">
          <div>
            <strong>${r.name} Bölgesinde Acil Çekici mi Lazım?</strong>
            <span>${r.corridor} hattında nöbetçi aracımız ${r.eta} içinde yanınızda.</span>
          </div>
          <a href="tel:${biz.contact.phoneHref}" class="mid-call-btn" data-call-placement="sayfa_ortasi_arama_butonu">
            ${ICONS.phone}
            <span>${biz.contact.phoneDisplay}</span>
          </a>
        </div>

        <h2>${r.h2_2}</h2>
        <p>${r.p3}</p>
        <p>${r.p4}</p>

        ${r.h2_3 ? `<h2>${r.h2_3}</h2><p>${r.p5}</p>` : ''}

        <div class="callout-box">
          <strong>${r.name} Bölgesinde Öne Çıkan Hizmetler:</strong>
          ${relServices.map(rs => `<a href="../hizmetler/${rs.slug}.html" style="text-decoration:underline;font-weight:600;">${rs.title}</a>`).join(' &middot; ')}
          &nbsp;|&nbsp;
          <a href="../blog/${relatedBlog.slug}.html" style="text-decoration:underline;font-weight:600;">${relatedBlog.category}: ${relatedBlog.title}</a>
        </div>

        <h3>${r.name} İçinde Öncelikli Müdahale Noktalarımız</h3>
        <ul>
          ${r.landmarks.map(lm => `<li>${lm}</li>`).join('\n          ')}
        </ul>

        <h3>Taşınan Araç Tipleri ve Donanım Uyumu</h3>
        <div class="table-wrap">
          <table class="spec-table">
            <thead>
              <tr><th>Araç Segmenti</th><th>Kullanılan Donanım</th><th>Koruma Standardı</th></tr>
            </thead>
            <tbody>
              <tr><td>Binek &amp; Spor Otomobil</td><td>Sıfır Eğimli Kayar Kasa</td><td>4 Tekerlek Spanzet Sabitleme</td></tr>
              <tr><td>SUV, 4x4 &amp; Elektrikli (EV)</td><td>Kayar Kasa / Tekerlek Pateni</td><td>Batarya &amp; Diferansiyel Korumalı</td></tr>
              <tr><td>Kilitli Şanzıman / Kaza</td><td>Ahtapot Vinç &amp; Tambur Halat</td><td>Kaporta Temassız Dikey Kaldırma</td></tr>
              <tr><td>Panelvan, Minibüs &amp; Ticari</td><td>Uzun Şasi Ticari Platform</td><td>Ağır Hizmet Kayış + E-Fatura</td></tr>
            </tbody>
          </table>
        </div>

        <h3>${r.name} Saha Kaydı</h3>
        <p>${r.fieldNote}</p>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>${r.name} İlgili Hizmetler</h3>
          <div class="sidebar-links">
            ${services.slice(0, 6).map(s => `<a href="../hizmetler/${s.slug}.html"><span>${s.title}</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>Yakın Bölgeler</h3>
          <div class="sidebar-links">
            ${neighbors.map(nb => `<a href="${nb.slug}-oto-cekici.html"><span>${nb.name} Çekici</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  ${renderStepsBlock(`${r.name} Bölgesinde 4 Adımda Kurtarma`)}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">${r.name} SSS</span>
        <h2>${r.name} Çekici Hakkında Sık Sorulanlar</h2>
      </div>
      ${renderFaqSection(r.faqs, `reg-${r.slug}-faq`)}
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Yakın Noktalar</span>
        <h2>Diğer Kocaeli Hizmet Bölgeleri</h2>
      </div>
      <div class="regions-grid">
        ${neighbors.map(nb => `
        <article class="region-card">
          <div class="region-card-top">
            <span class="region-pin">${ICONS.pin}</span>
            <span class="region-status"><span class="region-status-dot"></span><span>7/24 Aktif</span></span>
          </div>
          <h3>${nb.name} Çekici</h3>
          <div class="region-corridor">${nb.corridor}</div>
          <p>${nb.summary}</p>
          <a href="${nb.slug}-oto-cekici.html" class="region-card-foot">
            <span>Bölgeyi İncele</span>${ICONS.arrowRight}
          </a>
        </article>`).join('\n')}
      </div>
    </div>
  </section>
</main>
${footer('../')}
${stickyActions(r.name)}
${scripts('../')}`;

    writeHtml(`bolgeler/${r.slug}-oto-cekici.html`, html);
  });
}

// ============================================================================
// 3. HİZMETLER DİZİNİ (/hizmetler/index.html) & 9 HİZMET DETAY SAYFASI
// (Rehber 2.2.4: Üst hero alanında mükerrer Ara/WhatsApp butonları YER ALMAZ!)
// ============================================================================
function generateServicesPages() {
  const dirJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Ana Sayfa', url: '/' },
        { name: 'Hizmetler', url: '/hizmetler/' }
      ]),
      {
        '@type': 'FAQPage',
        mainEntity: homeFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      }
    ]
  };

  const dirHtml = head({
    title: 'Kocaeli Oto Çekici ve Yol Yardım Hizmetlerimiz | Kocaeli Çekici',
    description: 'Kayar kasa oto çekici, kaza oto kurtarma, TEM/Kuzey Marmara yol yardım, yerinde akü takviye, ahtapot çekici, kapalı otopark, ticari ve motosiklet çekici.',
    canonical: '/hizmetler/',
    ogImage: biz.hero.desktopImage,
    jsonLd: dirJsonLd,
    basePath: '../'
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '../', '/hizmetler/')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Hizmetlerimiz</span>
      </nav>
      <h1>Kocaeli Oto Çekici ve Yol Yardım Hizmetleri</h1>
      <p>Binek otomobilden elektrikli araçlara, kapalı otopark tahliyesinden ağır ticari ve motosiklet taşımacılığına kadar her senaryoya özel donanımlı filo.</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="services-grid">
        ${services.map(s => `
        <article class="service-card">
          <div class="service-thumb">
            <img src="../${s.image}" alt="${s.alt}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <h3>${s.title}</h3>
            <p>${s.shortDesc}</p>
            <ul class="service-specs">
              ${s.features.map(f => `<li>${ICONS.check}<span>${f}</span></li>`).join('')}
            </ul>
            <div class="service-foot">
              <a href="${s.slug}.html" class="service-link"><span>Detaylı İncele</span>${ICONS.arrowRight}</a>
            </div>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  ${renderStepsBlock()}
  ${renderWhyBlock('../')}
  ${renderGalleryPreview('../')}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Hizmet SSS</span>
        <h2>Hizmetlerimiz Hakkında Sık Sorulanlar</h2>
      </div>
      ${renderFaqSection(homeFaqs, 'srv-dir-faq')}
    </div>
  </section>
</main>
${lightboxModal()}
${footer('../')}
${stickyActions('Kocaeli')}
${scripts('../')}`;

  writeHtml('hizmetler/index.html', dirHtml);

  services.forEach(s => {
    const pageUrl = `/hizmetler/${s.slug}.html`;
    const srvJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: s.title,
          serviceType: s.title,
          description: s.metaDesc,
          url: `${biz.domain}${pageUrl}`,
          provider: { '@id': `${biz.domain}/#business` },
          areaServed: { '@type': 'AdministrativeArea', name: 'Kocaeli' }
        },
        {
          '@type': 'HowTo',
          name: `Kocaeli ${s.title} Nasıl Yapılır?`,
          step: s.steps.map((st, idx) => ({ '@type': 'HowToStep', position: idx + 1, text: st }))
        },
        breadcrumbSchema([
          { name: 'Ana Sayfa', url: '/' },
          { name: 'Hizmetler', url: '/hizmetler/' },
          { name: s.title, url: pageUrl }
        ]),
        {
          '@type': 'FAQPage',
          mainEntity: s.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        }
      ]
    };

    const html = head({
      title: s.seoTitle,
      description: s.metaDesc,
      canonical: pageUrl,
      ogImage: s.image,
      preloadDesktop: s.image,
      preloadMobile: s.image,
      jsonLd: srvJsonLd,
      basePath: '../'
    }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '../', '/hizmetler/')}
<main id="main-content">
  <section class="hero-adac">
    <div class="container hero-grid">
      <div class="hero-copy">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span>
          <a href="index.html">Hizmetler</a><span class="breadcrumb-sep">/</span>
          <span>${s.title}</span>
        </nav>
        <h1>Kocaeli ${s.title}</h1>
        <p class="hero-lead">${s.intro}</p>
        <div class="hero-key-pillars">
          ${s.features.map(f => `<span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>${f}</span></span>`).join('\n          ')}
          <span class="pillar-item"><span class="pillar-check">${ICONS.check}</span><span>7/24 Sabit Fiyat</span></span>
        </div>
      </div>

      <div class="showcase-card">
        <picture>
          <img src="../${s.image}" alt="${s.alt}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
        </picture>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container prose-layout">
      <article class="prose-article">
        ${s.sections.map(sec => `
        <h2>${sec.h2}</h2>
        <p>${sec.p1}</p>
        <p>${sec.p2}</p>`).join('\n')}

        <h2>Adım Adım ${s.title} Operasyonu</h2>
        <ul>
          ${s.steps.map(st => `<li>${st}</li>`).join('\n          ')}
        </ul>

        <div class="callout-box">
          <strong>Şeffaf Fiyatlandırma:</strong> ${s.pricingNote}
        </div>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>Diğer Hizmetlerimiz</h3>
          <div class="sidebar-links">
            ${services.filter(x => x.slug !== s.slug).map(x => `<a href="${x.slug}.html"><span>${x.title}</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>Popüler Kocaeli Bölgeleri</h3>
          <div class="sidebar-links">
            ${regions.slice(0, 6).map(r => `<a href="../bolgeler/${r.slug}-oto-cekici.html"><span>${r.name} Çekici</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Sıkça Sorulanlar</span>
        <h2>${s.title} Hakkında Merak Edilenler</h2>
      </div>
      ${renderFaqSection(s.faqs, `srv-${s.slug}-faq`)}
    </div>
  </section>
</main>
${footer('../')}
${stickyActions('Kocaeli')}
${scripts('../')}`;

    writeHtml(`hizmetler/${s.slug}.html`, html);
  });
}

// ============================================================================
// 4. BLOG DİZİNİ (/blog/index.html) & 4 BLOG YAZISI
// ============================================================================
function generateBlogPages() {
  const blogDirFaqs = [
    { q: 'Otoyolda aracım arızalandığında ilk olarak kimi aramalıyım?', a: 'Önce emniyet şeridine geçip bariyer arkasında güvenliğinizi alın; ardından 0545 196 54 41 nöbetçi çekici hattımızı arayarak canlı konum ve yön bilginizi paylaşın.' },
    { q: 'Otomatik vitesli aracımı arkadaşımın arabasıyla halatla çekebilir miyim?', a: 'Hayır, motor çalışmazken otomatik şanzıman yağlanmaz ve kısa mesafede dahi ciddi şanzıman hasarı oluşur; mutlaka kayar kasa kullanılmalıdır.' },
    { q: 'Kışın akümün bitmemesi için ne yapmalıyım?', a: '4 yaşını geçmiş akülerin soğuk öncesi voltaj testini yaptırın ve araçta kısa mesafeli kullanımdan sonra ara sıra 20–30 dakikalık kesintisiz sürüş yapın.' },
    { q: 'Kasko poliçem çekici ücretini karşılar mı?', a: 'Çoğu kasko poliçesinde yılda 1–2 kez çekici teminatı bulunur; verdiğimiz resmi KDV’li faturayla sigortanızdan geri ödeme talep edebilirsiniz.' }
  ];

  const dirJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Ana Sayfa', url: '/' },
        { name: 'Sürücü Rehberi', url: '/blog/' }
      ]),
      {
        '@type': 'FAQPage',
        mainEntity: blogDirFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      }
    ]
  };

  const dirHtml = head({
    title: 'Sürücü Rehberi ve Yol Yardım Blogu | Kocaeli Çekici',
    description: 'TEM ve Kuzey Marmara otoyol güvenliği, otomatik ve elektrikli araç çekimi, Kocaeli çekici fiyat hesaplama ve güvenli akü takviye rehberleri.',
    canonical: '/blog/',
    ogImage: biz.hero.desktopImage,
    jsonLd: dirJsonLd,
    basePath: '../'
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '../', '/blog/')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Sürücü Rehberi</span>
      </nav>
      <h1>Sürücü Rehberi ve Yol Güvenliği Yazıları</h1>
      <p>Kocaeli’nin otoyollarında ve şehir içi trafiğinde aracınız arızalandığında doğru karar vermenizi sağlayacak teknik saha rehberleri.</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="blog-grid">
        ${blog.map(post => `
        <article class="blog-card">
          <a href="${post.slug}.html" class="blog-thumb">
            <img src="../${post.image}" alt="${post.alt}" width="640" height="400" loading="lazy" decoding="async">
          </a>
          <div class="blog-body">
            <div class="blog-meta">
              <span class="blog-cat">${post.category}</span>
              <span>${post.readTime}</span>
            </div>
            <h3><a href="${post.slug}.html">${post.title}</a></h3>
            <p>${post.excerpt}</p>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  ${renderStepsBlock('Yolda Arıza Anında İlk 5 Dakika Kılavuzu')}
  ${renderWhyBlock('../')}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Yol Yardım SSS</span>
        <h2>Sürücülerin En Sık Sorduğu Sorular</h2>
      </div>
      ${renderFaqSection(blogDirFaqs, 'blog-dir-faq')}
    </div>
  </section>
</main>
${footer('../')}
${stickyActions('Kocaeli')}
${scripts('../')}`;

  writeHtml('blog/index.html', dirHtml);

  blog.forEach(post => {
    const pageUrl = `/blog/${post.slug}.html`;
    const postJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: post.title,
          description: post.metaDesc,
          articleSection: post.category,
          inLanguage: 'tr-TR',
          image: `${biz.domain}/${post.image}`,
          datePublished: post.date,
          dateModified: post.date,
          author: { '@id': `${biz.domain}/#business` },
          publisher: { '@id': `${biz.domain}/#business` },
          mainEntityOfPage: `${biz.domain}${pageUrl}`
        },
        breadcrumbSchema([
          { name: 'Ana Sayfa', url: '/' },
          { name: 'Sürücü Rehberi', url: '/blog/' },
          { name: post.title, url: pageUrl }
        ]),
        {
          '@type': 'FAQPage',
          mainEntity: post.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        }
      ]
    };

    const html = head({
      title: post.seoTitle,
      description: post.metaDesc,
      canonical: pageUrl,
      ogImage: post.image,
      preloadDesktop: post.image,
      preloadMobile: post.image,
      jsonLd: postJsonLd,
      basePath: '../'
    }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '../', '/blog/')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span>
        <a href="index.html">Sürücü Rehberi</a><span class="breadcrumb-sep">/</span>
        <span>${post.category}</span>
      </nav>
      <h1>${post.title}</h1>
      <p>${post.excerpt}</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container prose-layout">
      <article class="prose-article">
        <div class="showcase-card" style="margin-bottom:24px;">
          <picture>
            <img src="../${post.image}" alt="${post.alt}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>

        <nav class="toc-box" aria-label="İçindekiler">
          <strong>İçindekiler</strong>
          <ol>
            ${post.toc.map(t => `<li><a href="#${t.id}">${t.label}</a></li>`).join('\n            ')}
          </ol>
        </nav>

        ${post.sections.map(sec => `
        <h2 id="${sec.id}">${sec.h2}</h2>
        ${sec.paragraphs.map(p => `<p>${p}</p>`).join('\n        ')}`).join('\n')}

        <div class="callout-box">${post.callout}</div>

        <div class="table-wrap">
          <table class="spec-table">
            <thead><tr>${post.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${post.table.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>İlgili Hizmetler</h3>
          <div class="sidebar-links">
            ${services.slice(0, 5).map(s => `<a href="../hizmetler/${s.slug}.html"><span>${s.title}</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>Kocaeli Bölgeleri</h3>
          <div class="sidebar-links">
            ${regions.slice(0, 6).map(r => `<a href="../bolgeler/${r.slug}-oto-cekici.html"><span>${r.name} Çekici</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>Diğer Rehberler</h3>
          <div class="sidebar-links">
            ${blog.filter(b => b.slug !== post.slug).map(b => `<a href="${b.slug}.html"><span>${b.category}</span>${ICONS.arrowRight}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Sıkça Sorulanlar</span>
        <h2>Bu Rehberle İlgili Sorular</h2>
      </div>
      ${renderFaqSection(post.faqs, `blog-${post.slug}-faq`)}
    </div>
  </section>
</main>
${footer('../')}
${stickyActions('Kocaeli')}
${scripts('../')}`;

    writeHtml(`blog/${post.slug}.html`, html);
  });
}

// ============================================================================
// 5. STATİK KURUMSAL SAYFALAR (hakkimizda, galeri, iletisim, gizlilik, 404)
// ============================================================================
function generateStaticPages() {
  // 5.1 HAKKIMIZDA (Rehber 2.9 — 8 Zorunlu Blok)
  const aboutFaqs = [
    { q: 'Taşıma kaskosu tüm araç tiplerini kapsıyor mu?', a: 'Evet, binek, SUV, elektrikli, spor, motosiklet ve ticari araçların tamamı yüklemeden teslimata kadar emtia taşıma sigortası altındadır.' },
    { q: 'Kurumsal şirket ve OSB filolarıyla anlaşmalı çalışıyor musunuz?', a: 'Evet, GOSB, İMES, TOSB, Alikahya OSB ve İzmit sanayi firmalarına öncelikli sevk ve aylık faturalı filo desteği sunuyoruz.' },
    { q: 'Telefonda verilen fiyat sonradan değişir mi?', a: 'Hayır. Konum, mesafe ve araç durumu netleştikten sonra verilen sabit fiyat teslimatta birebir geçerlidir.' },
    { q: 'Gece 03:00’te aradığımda çağrı merkezi mi yoksa doğrudan operatör mü açar?', a: 'Doğrudan Kocaeli nöbetçi saha sorumlusu telefonu açar ve en yakın aracı vakit kaybetmeden yola çıkarır.' },
    { q: 'Yasal yetki belgeleriniz mevcut mu?', a: 'Evet, filomuz K1 yetki belgeli, periyodik bakımlı ve trafik/kasko sigortalı araçlardan oluşur.' }
  ];

  const aboutHtml = head({
    title: 'Hakkımızda & Filo Standartlarımız | Kocaeli Çekici',
    description: 'İzmit Cedit merkezli Kocaeli Çekici filosu: hidrolik kayar kasa, ahtapot vinç, alçak tavan kapalı otopark kurtarıcısı ve 7/24 kaskolu hizmet.',
    canonical: '/hakkimizda.html',
    ogImage: 'images/oto-kurtarici.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema([{ name: 'Ana Sayfa', url: '/' }, { name: 'Hakkımızda', url: '/hakkimizda.html' }]),
        { '@type': 'FAQPage', mainEntity: aboutFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
      ]
    }
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '/hakkimizda.html')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Hakkımızda</span>
      </nav>
      <h1>Kocaeli’nin 7/24 Lisanslı ve Kaskolu Çekici Filosu</h1>
      <p>İzmit Cedit merkezli saha filomuzla Kocaeli’nin 12 ilçesinde, TEM, Kuzey Marmara ve D-100 koridorlarında doğrudan, şeffaf ve hasarsız oto kurtarma hizmeti veriyoruz.</p>
      <div class="about-stats">
        <div class="stat-tile"><strong>10–15 Dk</strong><span>Şehir İçi Ortalama Varış</span></div>
        <div class="stat-tile"><strong>7 / 24</strong><span>Kesintisiz Nöbetçi Filo</span></div>
        <div class="stat-tile"><strong>%100</strong><span>Emtia Taşıma Kaskosu</span></div>
        <div class="stat-tile"><strong>24 Bölge</strong><span>Tüm Kocaeli &amp; Otoyollar</span></div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container hero-grid">
      <div class="prose-article">
        <h2>Biz Kimiz ve Neden Farklıyız?</h2>
        <p>Yolda kalmak her sürücü için stresli bir andır. Bu anda en çok ihtiyaç duyulan şey; telefonda net konuşan, aracı çağırmadan kendi filosunu gönderen ve teslimatta sürpriz ücret çıkarmayan güvenilir bir yerel ekiptir.</p>
        <p>Kocaeli Çekici olarak İzmit’ten Gebze’ye, Kandıra sahilinden Kartepe zirvesine kadar her bölgenin yol yapısını, otoyol gişelerini ve sanayi girişlerini bilen deneyimli operatörlerle çalışıyoruz. Amacımız aracınızı yalnızca bir noktadan diğerine götürmek değil, sıfır hasarla ve huzurla servisinize ulaştırmaktır.</p>
      </div>
      <div class="showcase-card">
        <img src="images/oto-kurtarici.webp" alt="Kocaeli Çekici profesyonel kurtarıcı aracı" width="800" height="600" loading="lazy" decoding="async">
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Araç Filomuz</span>
        <h2>Modern Donanım ve Kurtarıcı Altyapımız</h2>
      </div>
      <div class="fleet-grid">
        <div class="fleet-card">${ICONS.truck}<h3>Hidrolik Kayar Kasa Çekiciler</h3><p>Binek, SUV, elektrikli (EV) ve alçak tamponlu spor araçlar için sıfır eğimli hasarsız yükleme platformu.</p></div>
        <div class="fleet-card">${ICONS.shield}<h3>Ahtapot &amp; Vinç Donanımlı Kurtarıcılar</h3><p>Tekerleği dönmeyen, şanzımanı kilitli veya dar sokakta sıkışmış araçlar için tekerlek askılı dikey kaldırma.</p></div>
        <div class="fleet-card">${ICONS.pin}<h3>Alçak Tavanlı Kapalı Otopark Araçları</h3><p>AVM, rezidans ve site katlı garajlarına (2.10m altı) sorunsuz giriş yapan özel kurtarıcılar.</p></div>
        <div class="fleet-card">${ICONS.truck}<h3>Ticari &amp; Ağır Hizmet Taşıyıcıları</h3><p>GOSB, İMES ve sanayi hattındaki panelvan, minibüs ve kamyonetler için uzun şasili yüksek tonajlı platform.</p></div>
        <div class="fleet-card">${ICONS.clock}<h3>Mobil Yol Yardım &amp; Dijital Booster</h3><p>12V/24V pik akım korumalı dijital akü takviye cihazları, voltaj ölçüm ve yerinde güvenli marş desteği.</p></div>
      </div>
    </div>
  </section>

  ${renderStepsBlock('4 Aşamalı Standart Operasyon Sürecimiz')}
  ${renderWhyBlock('')}
  ${renderGalleryPreview('')}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Kurumsal SSS</span>
        <h2>Kasko, Fatura ve Çalışma Düzenimiz</h2>
      </div>
      ${renderFaqSection(aboutFaqs, 'about-faq')}
    </div>
  </section>
</main>
${lightboxModal()}
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;
  writeHtml('hakkimizda.html', aboutHtml);

  // 5.2 GALERİ (galeri.html)
  const galleryFaqs = [
    { q: 'Galerideki fotoğraflar gerçek saha operasyonlarınıza mı ait?', a: 'Evet, kayar kasa, ahtapot, kapalı otopark, ticari ve motosiklet kurtarma donanımlarımızın gerçek operasyon kareleridir.' },
    { q: 'Yükleme öncesi araç durumunu fotoğraflıyor musunuz?', a: 'Evet, özellikle şehirlerarası ve kaskolu taşımalarda aracın dört açıdan mevcut durum kaydı tutulur.' },
    { q: 'Araç platformda kaç noktadan sabitleniyor?', a: 'Her araç dört tekerleğinden yüksek mukavemetli tekstil spanzet kayışlarla şasiye temas etmeden sabitlenir.' },
    { q: 'Gece operasyonlarında yeterli aydınlatma sağlanıyor mu?', a: 'Evet, tüm kurtarıcılarımız yüksek güçlü LED çalışma projektörleri ve otoyol ikaz tepe lambalarıyla donatılmıştır.' }
  ];

  const galleryHtml = head({
    title: 'Gerçek Saha Operasyonları Galerisi | Kocaeli Çekici',
    description: 'Kocaeli TEM, D-100, Kuzey Marmara, GOSB ve İzmit içi kayar kasa, ahtapot ve yol yardım saha operasyon fotoğrafları.',
    canonical: '/galeri.html',
    ogImage: biz.hero.desktopImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema([{ name: 'Ana Sayfa', url: '/' }, { name: 'Galeri', url: '/galeri.html' }]),
        { '@type': 'FAQPage', mainEntity: galleryFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
      ]
    }
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '/galeri.html')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Saha Galerisi</span>
      </nav>
      <h1>Gerçek Saha Operasyonları</h1>
      <p>Kocaeli’nin otoyollarında, organize sanayi bölgelerinde ve şehir içi noktalarında gerçekleştirdiğimiz hasarsız çekim ve kurtarma kareleri.</p>
    </div>
  </section>

  ${renderGalleryPreview('')}
  ${renderStepsBlock('Hasarsız Yükleme ve 4 Nokta Sabitleme Adımları')}
  ${renderWhyBlock('')}

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Galeri &amp; Güvenlik SSS</span>
        <h2>Yükleme Güvenliği Hakkında Sorular</h2>
      </div>
      ${renderFaqSection(galleryFaqs, 'gal-faq')}
    </div>
  </section>
</main>
${lightboxModal()}
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;
  writeHtml('galeri.html', galleryHtml);

  // 5.3 İLETİŞİM (iletisim.html)
  const contactHtml = head({
    title: 'İletişim — 7/24 Kocaeli Acil Çekici Hattı | Kocaeli Çekici',
    description: 'Kocaeli Çekici 7/24 telefon: 0545 196 54 41. Adres: Cedit, Gazanfer Bilge Sk. No:1, 41300 İzmit/Kocaeli. Hızlı konum ve acil kurtarıcı sevki.',
    canonical: '/iletisim.html',
    ogImage: biz.hero.desktopImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema([{ name: 'Ana Sayfa', url: '/' }, { name: 'İletişim', url: '/iletisim.html' }]),
        {
          '@type': 'ContactPage',
          name: 'Kocaeli Çekici İletişim',
          url: `${biz.domain}/iletisim.html`,
          mainEntity: { '@id': `${biz.domain}/#business` }
        }
      ]
    }
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '/iletisim.html')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>İletişim</span>
      </nav>
      <h1>7/24 Kocaeli Çekici İletişim</h1>
      <p>İzmit Cedit merkezli sevk noktamızdan tüm Kocaeli ilçelerine ve otoyol koridorlarına 7 gün 24 saat kesintisiz çıkış yapıyoruz.</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container contact-grid">
      <div class="contact-info-list">
        <div class="contact-row">
          <span class="contact-icon">${ICONS.phone}</span>
          <div><strong>7/24 Acil Çekici Hattı</strong><a href="tel:${biz.contact.phoneHref}" data-call-placement="contact_page">${biz.contact.phoneDisplay}</a></div>
        </div>
        <div class="contact-row">
          <span class="contact-icon">${ICONS.whatsapp}</span>
          <div><strong>WhatsApp Konum Hattı</strong><a href="#" class="btn-send-location" data-region="Kocaeli" data-placement="contact_page">WhatsApp’tan Konum Gönder</a></div>
        </div>
        <div class="contact-row">
          <span class="contact-icon">${ICONS.pin}</span>
          <div><strong>Merkez Adres</strong><span>${biz.contact.fullAddress}</span></div>
        </div>
        <div class="contact-row">
          <span class="contact-icon">${ICONS.mail}</span>
          <div><strong>Kurumsal E-posta</strong><a href="mailto:${biz.contact.email}">${biz.contact.email}</a></div>
        </div>
        <div class="contact-row">
          <span class="contact-icon">${ICONS.clock}</span>
          <div><strong>Çalışma Saatleri</strong><span>7 Gün 24 Saat Kesintisiz Nöbetçi Filo</span></div>
        </div>
      </div>

      <div id="map-facade" class="map-facade" data-lat="${biz.contact.lat}" data-lng="${biz.contact.lng}" data-embed="${biz.contact.mapEmbedSrc || ''}">
        <span class="map-pin-circle">${ICONS.pin}</span>
        <h3>Kocaeli Çekici Merkez Konumu</h3>
        <p>${biz.contact.fullAddress}</p>
        <button type="button" id="load-map-btn" class="btn-load-map">${ICONS.pin}<span>İnteraktif Haritayı Yükle</span></button>
        ${biz.contact.mapsUrl ? `<a href="${biz.contact.mapsUrl}" target="_blank" rel="noopener noreferrer" style="margin-top:10px;font-size:.9rem;font-weight:600;text-decoration:underline;">Google Haritalar’da Yol Tarifi Al</a>` : ''}
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">SSS</span>
        <h2>İletişim ve Sevk Hakkında Sık Sorulanlar</h2>
      </div>
      ${renderFaqSection(homeFaqs.slice(0, 3), 'contact-faq')}
    </div>
  </section>
</main>
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;
  writeHtml('iletisim.html', contactHtml);

  // 5.4 GİZLİLİK & KVKK POLİTİKASI (gizlilik-politikasi.html — Google Ads Onay Kalkanı)
  const privacyHtml = head({
    title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni | Kocaeli Çekici',
    description: 'Kocaeli Çekici (kocaelicekici.tr) gizlilik politikası, 6698 sayılı KVKK aydınlatma metni ve çerez kullanım esasları.',
    canonical: '/gizlilik-politikasi.html',
    ogImage: biz.hero.desktopImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [breadcrumbSchema([{ name: 'Ana Sayfa', url: '/' }, { name: 'Gizlilik & KVKK Politikası', url: '/gizlilik-politikasi.html' }])]
    }
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '/gizlilik-politikasi.html')}
<main id="main-content">
  <section class="page-intro">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Ana Sayfa</a><span class="breadcrumb-sep">/</span><span>Gizlilik &amp; KVKK Politikası</span>
      </nav>
      <h1>Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
      <p>Son güncelleme: 2026 &middot; Veri Sorumlusu: ${biz.legalName}</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <article class="prose-article" style="max-width:820px;">
        <h2>1. Veri Sorumlusu Bilgileri</h2>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz; veri sorumlusu sıfatıyla <strong>${biz.legalName}</strong> (Adres: ${biz.contact.fullAddress}, Telefon: ${biz.contact.phoneDisplay}, E-posta: ${biz.contact.email}) tarafından aşağıda açıklanan kapsamda işlenmektedir.</p>

        <h2>2. İşlenen Kişisel Veriler ve İşleme Amaçları</h2>
        <p>Oto çekici, oto kurtarma ve yol yardım talebinizin yerine getirilmesi amacıyla tarafınızca telefon veya WhatsApp üzerinden paylaşılan ad-soyad, telefon numarası, araç konum bilgisi, araç marka/model/plaka bilgisi ve faturalandırma verileri yalnızca:</p>
        <ul>
          <li>En yakın çekici ve yol yardım ekibinin konumunuza sevk edilmesi,</li>
          <li>Taşıma ve emtia kaskosu kapsamında yasal teslim tutanaklarının düzenlenmesi,</li>
          <li>Yasal mevzuat gereği fatura ve muhasebe kayıtlarının oluşturulması,</li>
          <li>Müşteri destek ve kalite süreçlerinin yürütülmesi</li>
        </ul>
        <p>amaçlarıyla sınırlı ve ölçülü olarak işlenir.</p>

        <h2>3. Kişisel Verilerin Aktarılması</h2>
        <p>Kişisel verileriniz üçüncü kişilere pazarlama amacıyla kesinlikle satılmaz veya devredilmez. Veriler yalnızca yasal zorunluluk halinde yetkili kamu kurumlarına, sigorta/kasko süreçlerinde ilgili sigorta şirketine ve faturalandırma için mali müşavirlik sistemlerine aktarılabilir.</p>

        <h2>4. Çerezler (Cookies) ve Analitik Araçlar</h2>
        <p>Web sitemiz (<strong>${biz.domain}</strong>) kullanıcı deneyimini iyileştirmek, sayfa performansını ölçmek ve reklam güvenliğini sağlamak amacıyla temel teknik çerezler ile anonimleştirilmiş trafik ölçüm araçları kullanabilir. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilirsiniz.</p>

        <h2>5. KVKK Kapsamındaki Haklarınız</h2>
        <p>KVKK’nın 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Başvurularınızı <a href="mailto:${biz.contact.email}">${biz.contact.email}</a> adresine veya ${biz.contact.fullAddress} adresine yazılı olarak iletebilirsiniz.</p>
      </article>
    </div>
  </section>
</main>
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;
  writeHtml('gizlilik-politikasi.html', privacyHtml);

  // 5.5 404 SAYFASI (404.html)
  const page404 = head({
    title: 'Sayfa Bulunamadı (404) | Kocaeli Çekici',
    description: 'Aradığınız sayfa bulunamadı. Kocaeli 7/24 acil çekici hattı: 0545 196 54 41.',
    canonical: '',
    ogImage: biz.hero.desktopImage,
    noindex: true
  }) + `
<body data-theme="${biz.themeId}">
${headerNav(null, '', '')}
<main id="main-content">
  <section class="error-404">
    <div class="container">
      <h1>404 — Sayfa Bulunamadı</h1>
      <p>Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Yolda kaldıysanız hemen 7/24 acil hattımızdan bize ulaşabilirsiniz.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="tel:${biz.contact.phoneHref}" class="btn-primary-dark" data-call-placement="404_call">${ICONS.phone}<span>Hemen Ara: ${biz.contact.phoneDisplay}</span></a>
        <a href="/" class="btn-outline-dark"><span>Ana Sayfaya Dön</span></a>
      </div>
    </div>
  </section>
</main>
${footer('')}
${stickyActions('Kocaeli')}
${scripts('')}`;
  writeHtml('404.html', page404);
}

generateHomePage();
generateRegionsPages();
generateServicesPages();
generateBlogPages();
generateStaticPages();
console.log(`✅ Tüm sayfalar üretildi! (Ana + ${regions.length} Bölge + ${services.length} Hizmet + ${blog.length} Blog + 8 Statik/Dizin Sayfası)`);
