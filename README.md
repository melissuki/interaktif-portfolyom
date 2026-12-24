# İnteraktif Portfolyo

Portfolyom. Ziyaretçiler, kedim Lokum'u yönetir ve masadaki eşyaları yere iter. Düşen her eşya bir proje ya da hikâye açar.

**Canlı:** [interaktif-portfolyom.vercel.app](https://interaktif-portfolyom.vercel.app/)

Klasik bir portfolyo sayfası yapmak istemedim. Kendimi, projelerimi ve evdeki asıl patronu aynı odada anlatan bir şey olsun istedim.

## Neler var?

- **21 eşya:** Her birinde bir projem, deneyimim ya da Erasmus anım var. Lokum yirmisini yere itiyor. Biri Şemsettin; ona dokunmuyor, onunla oynuyor.
- **Gerçek saat ve hava:** Oda İstanbul saatine göre aydınlanıp kararıyor. Camlardaki hava, siteye bakan kişinin olduğu yere göre değişiyor.
- **Melis masada mı?** Durumumu ben ayarlıyorum. Ayarlamazsam site saate göre tahmin ediyor.
- **Not panosu:** Bana not bırakabilirsin. Onayladıklarımı duvardaki panoya asıyorum.
- **Finaller haftasının projeleri:** Fatura Denetçi (fatura destesi), Hamster Odası (hamster topu), NishTown (simit), Sanal Atölye (devre tahtası) ve Sis Bekçisi (fener). Kodları şimdilik özel; sayfalarında ekran görüntüleri, videolar ve nasıl yaptığım var.
- **Günlük:** Atölyeden, projelerden ve hayattan paylaşımlarım çekmecedeki defterde. Sayfaları gerçek kitap gibi dönüyor.
- **Radyo:** Masadaki radyo, Mac'imdeki Spotify'da o an ne çaldığını gösteriyor. Çalmıyorsa son şarkım duruyor.
- **Vaktim yok:** Acelesi olan zile basıyor, kısa özet açılıyor.
- **Telefonda bambaşka:** Küçük ekranda bu kez Lokum'un kendisi düşüyor. Kaydırdıkça 21 katlı bir apartmanda döşemeleri kırarak iniyor, her katta bir işim var. Acelesi olan asansöre biniyor.
- **Üç dil:** Türkçe, İngilizce ve İspanyolca.

## Teknolojiler

React, GSAP ve Vite. Çizimler SVG, ses efektleri WebAudio ile kodda üretiliyor. Site Vercel'de çalışıyor, notlar, durumum ve canlıdan yazdığım günlük Upstash Redis'te duruyor.

## Çalıştırma

```bash
npm install
npm run dev
```

`npm run build` yayınlanacak siteyi `dist` klasörüne yazar.

Farklı saat ve havaları denemek için adrese `?saat=21&hava=kar` gibi bir ek koyuyorum. Hava seçenekleri: `gunes`, `bulut`, `sis`, `yagmur`, `kar`, `firtina`.

## Yönetim paneli

Masadaki MacBook benim panelim. Giriş yapınca eşyaları, günlüğü, durumumu ve gelen notları buradan düzenliyorum.

- İçerik `public/content/custom.json`, görseller `public/content/foto` klasöründe. Repo herkese açık olduğu için buraya eklediklerim de herkese açık.
- Giriş bilgilerim `.env.admin` dosyasında, şifrenin kendisi değil karması duruyor. Bu dosya GitHub'a çıkmıyor. Şifremi unutursam dosyayı silip yenisini belirliyorum.
- Mac'te eklediğim videolar 720p MP4'e çevriliyor, konum ve cihaz bilgileri siliniyor. Canlı panel yalnızca 4 MB'a kadar H.264 MP4 alıyor.
- Notlar yerelde `.notlar/` klasöründe duruyor, o da GitHub'a çıkmıyor.

### Canlı sitedeki ayarlar

| Değişken | Ne işe yarıyor |
| --- | --- |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Notlar, durum ve canlıda yazılan günlük. Vercel'e Upstash Redis bağlanınca kendiliğinden geliyor |
| `ADMIN_USER`, `ADMIN_HASH`, `SESSION_SECRET` | Panele canlıda giriş. Yoksa panel kilitli kalıyor |
| `GITHUB_REPO`, `GITHUB_TOKEN` | İsteğe bağlı: canlı panelden eşyaları ve görselleri de kaydetmek. Yoksa canlıda notlar, durum ve günlük yazıları çalışıyor. Token yalnızca bu repoya, yalnızca "Contents: Read and write" izinli |
| `GITHUB_BRANCH` | Boşsa `main` |

## Ne nerede?

| Dosya | İçerik |
| --- | --- |
| `src/data.js` | Metinler, projeler, bağlantılar, deneyim, sertifikalar ve kısa özet |
| `src/es.js` | İspanyolca karşılıklar. Anahtar İngilizce metin, biri değişince diğeri de değişmeli |
| `src/World.jsx` | Masa, Lokum ve itme hareketi |
| `src/Room.jsx`, `src/time.js` | Oda, manzara, ışık ve günün renkleri |
| `src/weather.js`, `api/weather.js` | Hava durumu (Open-Meteo). Konum izni istemiyor, konumu saklamıyor |
| `src/toys.jsx` | Sahnelerdeki oyuncaklar |
| `src/Melis.jsx`, `src/art.jsx` | Çizimler |
| `src/Mac.jsx`, `src/MacHome.jsx`, `src/status.js` | Bilgisayar ekranı, panel ve durum |
| `src/Diary.jsx`, `src/Book.jsx` | Günlük ve sayfa çevirme |
| `src/Radio.jsx`, `server/radio.js` | Radyo |
| `mac/radyo.swift` | Mac'imde çalışan yardımcı: Spotify'da şarkı değişince siteye imzalı haber gönderiyor |
| `src/Page.jsx`, `src/pages.js` | Kart sayfaları. Fotoğraf ve videolar `public/medya` klasöründe, `MEDIA` listesinde |
| `src/sound.js`, `public/muzik.m4a` | Ses efektleri ve arka plan şarkısı |
| `server/`, `api/` | Giriş, kaydetme, notlar ve video hazırlama |
| `vercel.json` | Güvenlik başlıkları |

## İletişim

[GitHub](https://github.com/melissuki) üzerinden ya da sitedeki panoya not bırakarak bana ulaşabilirsin.

Melis Su Kaya
