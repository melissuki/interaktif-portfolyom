# Lokum yaptı

Melis Su Kaya'nın portfolyosu. Ziyaretçi, Melis'in kedisi Lokum'u yönetir ve masadaki eşyaları yere iter. Düşen her eşya bir proje ya da hikâye açar.

React, GSAP ve Vite ile yazıldı. Çizimler SVG, ses efektleri WebAudio ile kodda üretiliyor.

## Çalıştırma

```bash
npm install
npm run dev
```

`npm run build` yayınlanacak siteyi `dist` klasörüne yazar.

## Melis'in bilgisayarı (yönetim paneli)

Masadaki MacBook'a ya da Melis'e tıkla. İlk açılışta kendi kullanıcı adını ve şifreni belirlersin; sonra her giriş bunları sorar. Dosyalardan yazı, görsel, bilgi ve bağlantı ekler, yeni eşya oluşturursun.

- İçerik `public/content/custom.json`, görseller `public/content/foto` klasörüne yazılır.
- Giriş bilgisi `.env.admin` dosyasında durur, şifrenin kendisi değil karması saklanır. Bu dosyayı paylaşma; `.gitignore` onu GitHub'dan uzak tutar.
- Şifreni unutursan `.env.admin` dosyasını sil, panel yeniden şifre belirletir.

### Canlı sitede de kullanmak (Vercel)

Kendi bilgisayarında ekleyip siteyi yeniden yayınlaman yeterli. Paneli canlı sitede de açmak istersen Vercel projesine şu ortam değişkenlerini ekle:

| Değişken | Değer |
| --- | --- |
| `ADMIN_USER`, `ADMIN_HASH`, `SESSION_SECRET` | `.env.admin` dosyandaki değerler |
| `GITHUB_REPO` | `kullanici/repo` |
| `GITHUB_TOKEN` | Yalnızca bu repoya, yalnızca "Contents: Read and write" izni olan fine-grained token |
| `GITHUB_BRANCH` | Boşsa `main` |

Kaydettiğinde değişiklik repoya commit olarak yazılır ve Vercel siteyi yeniden yayınlar. Bu proje reponun kök klasöründe olmalı. Değişkenler yoksa panel canlı sitede kilitli kalır.

## Durumun ve günlüğün

Panelde iki özel dosya var:

- **Durumum:** Masa başındayım, Dışarıdayım, Uyuyorum ya da Saate göre. Dışarıdayken bilgisayarın üstüne bırakacağın notu, çalışırken ne yaptığını yazabilirsin. Açık olan sayfalar değişikliği en geç bir dakikada görür. "Masa başındayım" seçtiğin süre dolunca kendiliğinden biter. Canlı sitede, aşağıdaki notlarla aynı Upstash veritabanını kullanır.
- **Günlük:** Tarihli, fotoğraflı ve videolu paylaşımlar. Bir deneyime, projeye ya da Erasmus şehrine bağlarsan o kartın sayfasında haftalık olarak da görünür. Hepsi masanın çekmecesindeki defterde, her paylaşım kendi sayfasında durur. `public/content/custom.json` dosyasına kaydedilir. Repo herkese açıksa buraya yazdıkların da herkese açıktır.

### Video yüklemek

Günlük'te ve eşya dosyalarında fotoğrafla aynı yerden seçilir. Mac'te her video (iPhone MOV dahil) 720p MP4'e çevrilir; çevrilmiş hali en fazla 60 MB olabilir. Konum ve cihaz bilgisi her yüklemede silinir. Canlı sitedeki panel çeviri yapamaz: yalnızca H.264 MP4 ve en fazla 4 MB kabul eder. Silinen videolar repo geçmişinde kalır.

## Kart sayfalarının fotoğraf ve videoları

Dosyayı `public/medya` klasörüne koy, `src/pages.js` içindeki `MEDIA` listesinde ilgili karta ekle: `{ src: 'medya/guarda-1.jpg', cap: T('Türkçe', 'English', 'Español') }`. Listesi boş kartta bölüm hiç görünmez. Video için MP4 kullan.

## Ziyaretçi notları ve "Vaktim yok"

Duvardaki panoya basan ziyaretçi sana not bırakır. Notlar önce yalnızca sana görünür: Melis'in bilgisayarına gir, **Notlar** dosyasını aç, istediğine "Masada herkes" de (panoya asılır) ya da sil. Bir adresten saatte en fazla 5, toplamda en fazla 500 not kabul edilir.

- **Bilgisayarında** notlar `.notlar/` klasöründe durur ve siteyle birlikte yayınlanmaz.
- **Canlı sitede** bir veritabanı gerekir: Vercel'de projenin Storage bölümünden Upstash Redis ekle. `KV_REST_API_URL` ve `KV_REST_API_TOKEN` kendiliğinden tanımlanır, sonra yeniden yayınla. Kurulmazsa ziyaretçiye e-posta göndermesi önerilir.

Zile basınca açılan kısa özetin metinleri `src/data.js` içindeki `QUICK` bölümünde.

## Hava durumu ve müzik

Camlardaki hava, siteye bakan kişinin bulunduğu yere göre değişir (Open-Meteo, ticari olmayan kullanımda ücretsiz). Konum izni istenmez: Vercel'de yaklaşık konum kullanılır ve saklanmaz, yerelde saat diliminin şehri alınır. Hava alınamazsa güneşli görünür. Denemek için adrese `?hava=yagmur`, `kar`, `firtina`, `sis`, `bulut` ya da `gunes` ekle; saatle birlikte: `?saat=21&hava=kar`.

Arka plan şarkısı `public/muzik.m4a`. Değiştirmek için aynı adla başka bir M4A koyman yeterli; şarkı, son iki saniyesi yeni turun üstüne binerek başa sarar. Yalnızca ziyaretçi müziği açınca indirilir. Miyav, kırılma ve yağmur sesleri `src/sound.js` içinde üretilir.

## Neyi nerede değiştirirsin?

| Dosya | İçerik |
| --- | --- |
| `src/data.js` | Asıl metinler, projeler, bağlantılar, deneyim ve sertifikalar |
| `src/es.js` | İspanyolca karşılıklar. Anahtar İngilizce metindir; İngilizceyi değiştirirsen burayı da güncelle |
| `src/time.js` | Melis'in masada, kahvede ve uykuda göründüğü saatler, günün renkleri |
| `src/toys.jsx` | Sahnelerdeki oyuncaklar |
| `src/World.jsx` | Masa, Lokum ve itme hareketi |
| `src/Room.jsx` | Oda, camlar, manzara ve ortak ışık |
| `src/weather.js`, `api/weather.js` | Hava durumu |
| `src/Melis.jsx`, `src/art.jsx` | Çizimler |
| `src/Mac.jsx` | Bilgisayar ekranı ve dosya düzenleyici |
| `src/MacHome.jsx`, `src/status.js` | Durumum ve Günlük pencereleri, durumun siteye yansıması |
| `src/Diary.jsx`, `src/Book.jsx` | Defter ve sayfa çevirme |
| `src/Page.jsx`, `src/pages.js` | Kartların kendi sayfaları |
| `server/`, `api/` | Giriş, kaydetme ve video hazırlama |
| `vercel.json` | Canlı sitenin güvenlik başlıkları |

Günün başka bir saatini denemek için adrese `?saat=21.5` ekle.
