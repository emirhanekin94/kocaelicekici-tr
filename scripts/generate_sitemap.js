// Otomatik sitemap.xml, robots.txt, llms.txt, netlify.toml ve site.webmanifest üreticisi
const fs = require('fs');
const path = require('path');
const biz = require('../data/business');
const regions = require('../data/regions');
const services = require('../data/services');
const blog = require('../data/blog');

const ROOT = path.resolve(__dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/bolgeler/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/hizmetler/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/blog/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/hakkimizda.html', priority: '0.7', changefreq: 'monthly' },
  { loc: '/galeri.html', priority: '0.7', changefreq: 'monthly' },
  { loc: '/iletisim.html', priority: '0.8', changefreq: 'monthly' },
  { loc: '/gizlilik-politikasi.html', priority: '0.3', changefreq: 'yearly' },
  ...regions.map(r => ({ loc: `/bolgeler/${r.slug}-oto-cekici.html`, priority: '0.9', changefreq: 'weekly' })),
  ...services.map(s => ({ loc: `/hizmetler/${s.slug}.html`, priority: '0.85', changefreq: 'monthly' })),
  ...blog.map(b => ({ loc: `/blog/${b.slug}.html`, priority: '0.75', changefreq: 'monthly' }))
];

// 1. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${biz.domain}${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${biz.domain}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

// 3. llms.txt
const llmsTxt = `# ${biz.brandName}

> ${biz.tagline} — ${biz.domain}

## Özet
${biz.legalName}, ${biz.contact.fullAddress} merkezli olarak Kocaeli'nin 12 ilçesi, TEM Otoyolu (O-4), Kuzey Marmara Otoyolu (O-7), D-100 (E-5), D-130, Osmangazi Köprüsü bağlantı yolu ve tüm Organize Sanayi Bölgelerinde (GOSB, İMES, TOSB, Alikahya OSB) 7/24 oto çekici, oto kurtarma ve yol yardım hizmeti sunar.

## İletişim
- Telefon / WhatsApp: ${biz.contact.phoneDisplay} (${biz.contact.phoneHref})
- E-posta: ${biz.contact.email}
- Adres: ${biz.contact.fullAddress}
- Koordinat: ${biz.contact.lat}, ${biz.contact.lng}

## Hizmetler
${services.map(s => `- ${s.title}: ${biz.domain}/hizmetler/${s.slug}.html`).join('\n')}

## Hizmet Bölgeleri (${regions.length} Bölge)
${regions.map(r => `- ${r.name} Çekici: ${biz.domain}/bolgeler/${r.slug}-oto-cekici.html`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

// 4. netlify.toml
const netlifyToml = `[build]
  publish = "."

[build.processing]
  skip_processing = false

[build.processing.css]
  bundle = false
  minify = true

[build.processing.js]
  bundle = false
  minify = true

[build.processing.html]
  pretty_urls = false

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "SAMEORIGIN"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/css/*"
  [headers.values]
    Cache-Control = "public, max-age=604800"

[[headers]]
  for = "/js/*"
  [headers.values]
    Cache-Control = "public, max-age=604800"

[[redirects]]
  from = "/*"
  to = "/404.html"
  status = 404
`;
fs.writeFileSync(path.join(ROOT, 'netlify.toml'), netlifyToml, 'utf8');

// 5. site.webmanifest
const manifest = {
  name: biz.legalName,
  short_name: biz.brandName,
  start_url: '/',
  display: 'standalone',
  background_color: '#F9F8F5',
  theme_color: '#121316',
  icons: [
    { src: '/favicon.png', sizes: '64x64', type: 'image/png' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
  ]
};
fs.writeFileSync(path.join(ROOT, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');

console.log(`✅ sitemap.xml (${urls.length} URL), robots.txt, llms.txt, netlify.toml ve site.webmanifest üretildi.`);
