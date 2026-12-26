# yildizdigital.github.io

Yildiz Digital'in kurumsal sitesi: https://yildizdigital.github.io

Site [Astro](https://astro.build) ile kayıt dosyalarından üretilir. Kaynak dosyalar **kaynak** dalındadır. Bu dala yapılan her değişiklikte GitHub Actions siteyi üretir, kontrol eder ve hazır dosyaları **main** dalına koyar; GitHub Pages siteyi main dalından yayınlar. main dalı elle düzenlenmez.

## Klasörler

| Klasör | İçinde ne var |
| --- | --- |
| `src/data/` | Oyunlar, uygulamalar, videolar, sosyal hesaplar ve projeler. Her kayıt bir JSON dosyası. |
| `src/views/` | Kurumsal sayfaların tasarımı (ana sayfa, oyunlar, videolar, sosyal medya, projeler, hakkımızda, iletişim, basın kiti). |
| `src/lib/i18n.js` | Diller, sayfa adresleri ve menü yazıları. |
| `public/` | Olduğu gibi yayınlanan dosyalar: CatMouse sayfaları, gizlilik ve şartlar, test sayfası, `app-ads.txt`, görseller, doğrulama dosyaları. |
| `scripts/` | Yayın öncesi adres kontrolü ve alan adı değişikliği için adres düzeltme. |

CatMouse sayfaları (`public/catmouse/`) ve yasal metinler elle yazılmış eski sayfalardır; aynen korunur. Bu metinleri değiştirmek gerekirse dosya `public/catmouse/...` altında düzenlenir.

## Yeni bir şey eklemek

- **Video:** `src/data/videos/` içine yeni bir JSON dosyası ekle (örnek: `catmouse-trailer-en.json`). Videolar sayfasına kendiliğinden gelir.
- **Sosyal hesap:** `src/data/social/` içine dosya ekle. `"active": true` olunca sitede görünür. Purrtakal hesapları hazır ama `false`; hesaplar açılınca `true` yapılır.
- **Oyun veya uygulama:** `src/data/games/` veya `src/data/apps/` içine dosya ekle. Kendi sayfası yoksa `description` yazılır, site `/<kısa-ad>/` ve `/<kısa-ad>/tr/` sayfalarını kendisi üretir. İlk uygulama eklenince Uygulamalar menüsü kendiliğinden açılır.
- **Proje:** `src/data/projects/` içine dosya ekle.
- **Şu an üzerinde çalıştıklarımız:** ana sayfadaki bu bölüm `src/data/now/` dosyalarından gelir. Biten bir işin dosyası silinir ya da durumu değiştirilir.

Eksik bilgi olan bir kayıt sitenin üretilmesini durdurur ve hangi dosyada neyin eksik olduğunu yazar.

## Yerelde çalıştırmak

```
npm ci
npm run build
```

`npm run build` siteyi `dist/` klasörüne üretir, sonra eski sitenin tüm adreslerinin ve sitedeki tüm bağlantıların çalıştığını kontrol eder. Kontrol geçmezse yayın yapılmaz.

## Kendi alan adına taşıma

1. Alan adını GitHub Pages'e bağla (Settings > Pages > Custom domain) ve HTTPS'i aç.
2. `.github/workflows/deploy.yml` içindeki `SITE_URL` değerini yeni adresle değiştir.
3. Yayın sonrası Search Console, Google Play, AdMob ve sosyal profillerdeki adresleri güncelle.

GitHub, eski `yildizdigital.github.io` adreslerini yeni alan adına kendisi yönlendirir.

## Lisanslar

`public/assets/fonts` içindeki yazı tipleri (Poppins, Baloo 2 ve CatMouse sayfalarının yazı tipleri) SIL Open Font License ile kullanılır; lisans dosyaları yanlarındadır.
