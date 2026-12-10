# Kocaeli Çekici — `kocaelicekici.tr`

Saf statik HTML5 + Vanilla CSS3 + Vanilla JS mimarisiyle üretilmiş, 2026 Quiet-Luxury Editorial & Bento tasarımlı, 46 sayfalık yerel SEO uyumlu Kocaeli 7/24 oto çekici ve yol yardım web sitesi.

## Mimari (Tek Kaynak)
- `data/business.js` — Firma bilgileri, telefon/WhatsApp, GA4/Google Ads ID'leri ve Getpin Ads Guard `siteGuardId`
- `data/regions_1.js`, `data/regions_2.js`, `data/regions.js` — 24 Kocaeli bölgesi (12 ilçe, 3 otoyol, 9 semt/OSB)
- `data/services.js` — 9 teknik oto çekici ve yol yardım hizmeti
- `data/blog.js` — 4 kapsamlı sürücü rehberi
- `scripts/partials.js` — Ortak `head`, dinamik bölge navbarı, 4 sütunlu footer ve sabit aksiyon kapsülü
- `scripts/generate_all.js` — Tüm 46 HTML sayfasını üretir
- `scripts/generate_sitemap.js` — `sitemap.xml`, `robots.txt`, `llms.txt`, `netlify.toml` ve `site.webmanifest` üretir

## Güncelleme & Google Ads / GA4 Aktifleştirme
1. `data/business.js` içindeki `analytics` (`ga4Id`, `adsId`, `adsCallConversion`, `adsWhatsappConversion`) veya `hasMap` / `sameAs` alanlarını doldurun.
2. Tüm sayfaları tek komutla yeniden üretin:
   ```powershell
   node scripts/generate_all.js; node scripts/generate_sitemap.js
   ```
3. Otomatik kalite denetimini çalıştırın:
   ```powershell
   node "C:\Users\emirh\Desktop\iş\verify_site.js" .
   ```
