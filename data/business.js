// Tek Kaynak: Kocaeli Çekici İşletme, İletişim, Tema ve Analitik Yapılandırması
module.exports = {
  themeId: 'otoban-endustriyel',
  brandName: 'Kocaeli Çekici',
  legalName: 'Kocaeli Çekici & Oto Kurtarma',
  tagline: '7/24 Otoyol & Şehir İçi Kurtarma',
  domain: 'https://kocaelicekici.tr',
  siteGuardId: 'kocaeli',

  contact: {
    phoneDisplay: '0536 861 39 55',
    phoneHref: '+905368613955',
    whatsappNumber: '905368613955',
    email: 'info@kocaelicekici.tr',
    streetAddress: 'Cedit, Gazanfer Bilge Sk. No:1',
    postalCode: '41300',
    district: 'İzmit',
    city: 'Kocaeli',
    fullAddress: 'Cedit, Gazanfer Bilge Sk. No:1, 41300 İzmit/Kocaeli',
    lat: 40.765648,
    lng: 29.940243,
    hasMap: '', // Google Maps CID eklendiğinde buraya yazılır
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
