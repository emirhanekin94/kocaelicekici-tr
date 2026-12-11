// Tek Kaynak: Kocaeli Çekici İşletme, İletişim, Tema ve Analitik Yapılandırması
module.exports = {
  themeId: 'otoban-endustriyel',
  brandName: 'Kocaeli Çekici',
  legalName: 'Kocaeli Çekici & Oto Kurtarma',
  tagline: '7/24 Otoyol & Şehir İçi Kurtarma',
  domain: 'https://kocaelicekici.tr',
  siteGuardId: 'kocaeli',

  contact: {
    phoneDisplay: '0545 196 54 41',
    phoneHref: '+905451965441',
    whatsappNumber: '905451965441',
    email: 'info@kocaelicekici.tr',
    streetAddress: 'Cedit, Gazanfer Bilge Sk. No:1',
    postalCode: '41300',
    district: 'İzmit',
    city: 'Kocaeli',
    fullAddress: 'Cedit, Gazanfer Bilge Sk. No:1, 41300 İzmit/Kocaeli',
    lat: 40.7673526,
    lng: 29.8197179,
    hasMap: 'https://www.google.com/maps?cid=3262508092013414702',
    mapsUrl: 'https://maps.app.goo.gl/yTLsNbppVzsVpSa9A',
    mapEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.7577469623907!2d29.819717876519857!3d40.76735263422502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86f1af4c9b877c17%3A0x2d46c1d2fd4c092e!2zU01OIE90byBLdXJ0YXLEsWPEsSBZb2wgWWFyZMSxbQ!5e0!3m2!1str!2str!4v1796997022413!5m2!1str!2str',
    sameAs: []  // Sosyal medya profilleri açıldığında buraya eklenir
  },

  analytics: {
    ga4Id: '',                // Örn: 'G-XXXXXXXXXX'
    adsId: '',                // Örn: 'AW-XXXXXXXXXX'
    adsCallConversion: '',    // Örn: 'AW-XXXXXXXXXX/AbCdEfGhIjKlMnOp'
    adsWhatsappConversion: '' // Örn: 'AW-XXXXXXXXXX/QrStUvWxYz123456'
  },

  hero: {
    desktopImage: 'images/kocaeli-hero.webp',
    mobileImage: 'images/kocaeli-hero-m.webp',
    alt: 'Kocaeli TEM ve D-100 hattında 7/24 nöbetçi kayar kasa oto çekici operasyonu',
    h1: 'Kocaeli Çekici & Oto Kurtarma',
    lead: 'İzmit merkezden Gebze’ye, TEM ve D-100’den Kuzey Marmara Otoyolu’na kadar Kocaeli genelinde 7/24 nöbetçi kayar kasa çekici filosu. Konumunuzu paylaşın, net fiyatla 10–15 dakikada yanınızda olalım.',
    pillars: [
      '10–15 Dakika Hızlı İntikal',
      '%100 Kaskolu Sıfır Hasar',
      'Sabit Fiyat Telefonda Onay'
    ],
    corridors: [
      { code: 'O-4', label: 'TEM Otoyolu' },
      { code: 'O-7', label: 'Kuzey Marmara' },
      { code: 'D-100', label: 'E-5 Karayolu' },
      { code: 'D-130', label: 'Yalova – Gölcük' },
      { code: 'OSB', label: 'GOSB • İMES • Sanayi' }
    ]
  }
};
