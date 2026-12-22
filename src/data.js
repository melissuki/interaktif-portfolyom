// Sitedeki bütün içerik burada. Metin, link veya proje değiştirmek için başka dosyaya dokunmana gerek yok.
export const ME = {
  name: 'Melis Su Kaya',
  email: 'melissukaya2004@gmail.com',
  github: 'https://github.com/melissuki',
  linkedin: 'https://www.linkedin.com/in/melis-su-kaya-397529248/',
};

const gh = (r) => `https://github.com/melissuki/${r}`;
const b = (tr, en) => ({ tr, en });

export const JOBS = [
  { t: b('Yazılım geliştirici ve e-ticaret operasyonları uzmanı', 'Software developer and e-commerce operations specialist'), o: 'DK-TREND', d: b('Haziran 2026’dan beri', 'Since June 2026'),
    x: b('Mali müşavirin çok kanallı satış özetlerini tek ekranda görebildiği dahili bir panel geliştirdi. Karmaşık Excel verilerini gruplayan betiklerle elle raporlamayı hızlandırdı, insan hatasını azalttı.', 'Built an internal dashboard where the company’s accountant sees multi-channel sales summaries on one screen. Wrote scripts that group messy Excel data, speeding up manual reporting and cutting human error.') },
  { t: b('Gönüllü eğitmen', 'Volunteer instructor'), o: b('T3 Vakfı Teknoloji Atölyeleri', 'T3 Foundation Technology Workshops'), d: b('Eylül 2026’dan beri', 'Since September 2026'),
    x: b('İlkokul ve ortaokul öğrencilerine yazılım, teknoloji ve mühendisliğin temellerini uygulamalı anlatıyor, proje atölyelerini koordine ediyor.', 'Teaches primary and middle school students the basics of software, technology and engineering hands-on, and coordinates project workshops.') },
];
export const CLUBS = [
  { t: b('Başkan', 'President'), o: b('Microsoft Learn Student Ambassadors topluluğu', 'Microsoft Learn Student Ambassadors community'), d: b('2024’ten beri', 'Since 2024'), x: b('Kampüs topluluğuna liderlik ediyor; öğrencilerin geliştirici araçlarını deneyerek öğrenmesini sağlıyor.', 'Leads the campus community and helps students learn developer tools by using them.') },
  { t: b('Başkan', 'President'), o: b('Yapay Zekâ ve Veri Kulübü', 'AI and Data Club'), d: '2023', x: b('Yapay zekâ etrafında bir topluluk kurdu, Cumhurbaşkanlığı Dijital Dönüşüm Ofisi’ne teknik gezi düzenledi.', 'Built a community around AI and organised a technical visit to the Presidency’s Digital Transformation Office.') },
  { t: b('Yönetim üyesi', 'Board member'), o: b('Kalite ve Verimlilik Kulübü', 'Quality and Productivity Club'), d: b('ÜNİDES 6. dönem', 'ÜNİDES, 6th term'), x: b('“Genç Kalite Elçileri: Geleceğini Tasarla” projesini ekibiyle yürüttü; kalite temsilcilerini bir araya getiren etkinliği koordine etti.', 'Ran the “Young Quality Ambassadors: Design Your Future” project with her team and coordinated the event that brought quality representatives together.') },
];
const tc = (id) => `https://gelecegiyazanlar.turkcell.com.tr/sertifika/${id}`;
export const CERTS = [
  { t: b('Frontend Developer, 480 saat', 'Frontend Developer, 480 hours'), o: 'Workintech', d: b('Ağustos 2026', 'August 2026'), url: 'https://certopus.s3.ap-south-1.amazonaws.com/images/13617bdd1a5d46d29559ee898d209cf9.jpeg' },
  { t: b('Python Programlama 101', 'Python Programming 101'), o: 'Turkcell Geleceği Yazanlar', d: b('Kasım 2026', 'November 2026'), url: tc('8e80030abf704c118ac30907555dd080') },
  { t: b('Python Programlama 201', 'Python Programming 201'), o: 'Turkcell Geleceği Yazanlar', d: b('Kasım 2026', 'November 2026'), url: tc('d30ea28b379143c0813fe82b7ebc6557') },
  { t: b('Prompt Mühendisliği', 'Prompt Engineering'), o: 'Turkcell Geleceği Yazanlar', d: b('Kasım 2026', 'November 2026'), url: tc('2b48bae111054fbb888d1865e39f9a74') },
  { t: 'IAB UniChallenge Tech 2026', o: b('IAB Türkiye. Lenovo brief’i için üretken yapay zekâyla medya planı', 'IAB Türkiye. A media plan for a Lenovo brief, made with generative AI'), d: b('Eylül 2026', 'September 2026'), url: 'https://verified.sertifier.com/tr/verify/25539608199496/' },
  { t: b('ÜNİDES Proje Tamamlama', 'ÜNİDES Project Completion'), o: b('T.C. Gençlik ve Spor Bakanlığı', 'Turkish Ministry of Youth and Sports'), d: '2025–2026' },
  { t: b('Öğrenci Kalite Çalıştayı', 'Student Quality Workshop'), o: b('Düzce Üniversitesi', 'Düzce University'), d: b('Mayıs 2026', 'May 2026') },
  { t: 'Developer Career Summit', o: b('Katılım', 'Participation'), d: '', url: 'https://credsverse.com/credentials/cb2666b2-d44a-477a-8028-886976d8b6a8?preview=1' },
];

// "Vaktim yok" sayfası: zile basınca açılan kısa özet.
export const QUICK = {
  lead: { tr: 'Full-stack geliştirici ve yazılım mühendisliği öğrencisi, İstanbul. React, Next.js ve Java ile uçtan uca uygulamalar yazıyor.', en: 'Full-stack developer and software engineering student in İstanbul. She builds end-to-end apps with React, Next.js and Java.', es: 'Desarrolladora full-stack y estudiante de ingeniería de software en Estambul. Crea aplicaciones completas con React, Next.js y Java.' },
  projects: ['papagan', 'telefon', 'canta', 'pizza'],
  edu: [
    { t: { tr: 'Yazılım mühendisliği', en: 'Software engineering', es: 'Ingeniería de software' }, o: 'İstanbul Nişantaşı Üniversitesi', d: { tr: 'mezuniyet Haziran 2027', en: 'graduating June 2027', es: 'graduación en junio de 2027' } },
    { t: { tr: 'Erasmus+ dönemi, bilgisayar bilimi', en: 'Erasmus+ term, computer science', es: 'Semestre Erasmus+, informática' }, o: 'Instituto Politécnico da Guarda', d: { tr: 'Şubat–Ağustos 2026', en: 'February to August 2026', es: 'de febrero a agosto de 2026' } },
    { t: { tr: 'Frontend geliştirme, 480 saat', en: 'Frontend development, 480 hours', es: 'Desarrollo frontend, 480 horas' }, o: 'Workintech', d: { tr: 'Ağustos 2026', en: 'August 2026', es: 'agosto de 2026' } },
  ],
  langs: { tr: 'Türkçe (ana dil), İngilizce (B2), İspanyolca ve Portekizce (temel)', en: 'Turkish (native), English (B2), Spanish and Portuguese (basic)', es: 'Turco (nativo), inglés (B2), español y portugués (básico)' },
};

export const BASE_ITEMS = [
  {
    id: 'fincan', w: 170, h: 150, bg: '#5b2433', fg: '#ffeef0', ac: '#f7a9bb', boom: b('ŞANGIR!', 'CRASH!'),
    name: b('Fincan', 'Coffee cup'), about: b('Hakkımda', 'About me'),
    quip: b('Bu fincan bana yan baktı.', 'This cup looked at me funny.'),
    title: b('Fal kapandı, bakalım', 'Your fortune, in the grounds'),
    text: b(
      'Melis Su Kaya full-stack geliştirici ve İstanbul Nişantaşı Üniversitesi’nde yazılım mühendisliği öğrencisi; Haziran 2027’de mezun oluyor. React, Next.js ve Java ile uçtan uca uygulamalar yazıyor, ekibiyle sıfırdan bir dil modeli eğitti. Gerisi telvede yazıyor.',
      'Melis Su Kaya is a full-stack developer studying software engineering at İstanbul Nişantaşı University, graduating in June 2027. She builds end-to-end apps with React, Next.js and Java, and trained a language model from scratch with her team. The rest is written in the coffee grounds.'),
    damage: b('1 fincan, 1 tabak, yarım yudum kahve', '1 cup, 1 saucer, half a sip of coffee'),
    tags: ['Full-stack', 'React', 'Java', 'İstanbul'], links: [],
  },
  {
    id: 'evrak', w: 200, h: 165, bg: '#ecb73c', fg: '#331a06', ac: '#2f57c9', boom: b('KÜT!', 'WHAM!'),
    name: b('Evrak çantası', 'Briefcase'), about: b('Deneyim', 'Experience'),
    quip: b('Bunun yüzünden evden çıkıyor. Suçlu bulundu.', 'This is why she leaves the house. Guilty.'),
    title: b('Yaka kartları', 'Name badges'),
    text: b('Çantadan iki yaka kartı çıktı, ikisi de hâlâ kullanımda. Tutup salla ya da birine bas, sayfası açılsın.', 'Two name badges fell out, both still in use. Give them a swing, or tap one to open its page.'),
    damage: b('1 çanta, 2 yaka kartı', '1 briefcase, 2 name badges'), tags: [], links: [], list: JOBS,
  },
  {
    id: 'kitaplar', w: 190, h: 190, bg: '#1f6f6b', fg: '#f2fff6', ac: '#ffd166', boom: b('PAT PAT!', 'THUD THUD!'),
    name: b('Kitaplar', 'Books'), about: b('Eğitim', 'Education'),
    quip: b('Okumadım. Üstünde uyudum.', 'Never read them. Slept on them.'),
    title: b('Dökülen kitaplar', 'The fallen books'),
    text: b('Üniversite bir yanda, bootcamp öbür yanda, en üstte Java. Bir kitaba dokun, altta açılsın.',
      'University on one side, a bootcamp on the other, Java on top. Tap a book to pull it out.'),
    damage: b('5 kitap, köşeleri kıvrık', '5 books, dog-eared (by a cat)'),
    tags: ['Workintech', 'Java', 'Spring Boot', 'SQL'],
    links: [{ label: b('Alıştırma repoları', 'Exercise repos'), url: 'https://github.com/melissuki?tab=repositories' }],
  },
  {
    id: 'papagan', friend: true, w: 170, h: 230, bg: '#1f7a52', fg: '#f0fff4', ac: '#ffd166', boom: b('MİYAV!', 'MEOW!'),
    name: b('Şemsettin', 'Şemsettin'), about: b('Şemsettin.si', 'Şemsettin.si'),
    quip: b('Şemsettin itilmez. Şemsettin’le oynanır.', 'We do not push Şemsettin. We play with him.'),
    title: b('Şemsettin.si', 'Şemsettin.si'),
    text: b('Melis ve ekibinin sıfırdan yaptığı dil modeli. Hazır ağırlık yok, hazır API yok: tokenizer’dan sohbet arayüzüne her parça kendilerinin. 54 dakikalık eğitimde loss 9.01’den 1.73’e indi. Sırada instruct modeli var.',
      'A language model Melis and her team built from scratch. No pretrained weights, no borrowed API: every part is theirs, from the tokenizer to the chat interface. In 54 minutes of training, loss fell from 9.01 to 1.73. An instruct model is next.'),
    damage: b('Hasar yok. İki kedi oyun oynadı, 8.192 token gördü.', 'No damage. Two cats played, 8,192 tokens watched.'),
    tags: ['Python', 'PyTorch', 'Transformer', 'BPE'], links: [],
  },
  {
    id: 'telefon', w: 120, h: 190, bg: '#ff6f91', fg: '#35091a', ac: '#ffffff', boom: b('ÇAT!', 'CRACK!'),
    name: b('Telefon', 'Phone'), about: b('Catstagram', 'Catstagram'),
    quip: b('İçinde benim fotoğrafım var. Yine de iterim.', 'My photo is in there. Still pushing it.'),
    title: b('Catstagram', 'Catstagram'),
    text: b('Kediler için sosyal ağ. Profil, akış, hikâyeler, bildirimler, anlık mesajlaşma ve Treat Catcher adında 30 saniyelik bir mama yakalama oyunu. Arkasında Supabase: kimlik doğrulama, Postgres, dosya depolama ve satır bazlı güvenlik.',
      'A social network for cats. Profiles, a feed, stories, notifications, live messaging and Treat Catcher, a 30-second snack-catching game. Supabase underneath: auth, Postgres, storage and row-level security.'),
    damage: b('1 ekran, 0 pişmanlık', '1 screen, 0 regrets'),
    tags: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'PostgreSQL'],
    links: [{ label: b('Siteyi aç', 'Open the site'), url: 'https://catstagram-nine.vercel.app' }, { label: b('Kodu gör', 'See the code'), url: gh('catstagram') }],
  },
  {
    id: 'pizza', w: 230, h: 90, bg: '#ce2829', fg: '#fff3e2', ac: '#fdc913', boom: b('LAP!', 'SPLAT!'),
    name: b('Pizza kutusu', 'Pizza box'), about: b('Teknolojik Yemekler', 'Teknolojik Yemekler'),
    quip: b('Bana sormadan ananas koymuşlar.', 'They put pineapple on it without asking me.'),
    title: b('Teknolojik Yemekler', 'Teknolojik Yemekler'),
    text: b('Kendi pizzanı kurduğun sipariş uygulaması. Anlık fiyat hesabı, form doğrulama ve Cypress ile uçtan uca testler. Buradaki pizza gerçek uygulamanın kurallarıyla çalışıyor.',
      'An ordering app where you build your own pizza. Live pricing, form validation and end-to-end tests in Cypress. The pizza here follows the real app’s rules.'),
    damage: b('1 pizza, ters düştü', '1 pizza, landed face down'),
    tags: ['React', 'React Router', 'Axios', 'Cypress'],
    links: [{ label: b('Siteyi aç', 'Open the site'), url: 'https://pizza-iota-taupe.vercel.app' }, { label: b('Kodu gör', 'See the code'), url: gh('pizza') }],
  },
  {
    id: 'bavul', w: 200, h: 180, bg: '#2f57c9', fg: '#f3f6ff', ac: '#ffd166', boom: b('GÜM!', 'BOOM!'),
    name: b('Bavul', 'Suitcase'), about: b('Erasmus+', 'Erasmus+'),
    quip: b('Bavul demek gitmek demek. Olmaz.', 'A suitcase means leaving. Unacceptable.'),
    title: b('Bavuldan çıkanlar', 'What fell out of the suitcase'),
    text: b('Üç şehirden üç kartpostal. Birine bas, sayfası açılsın. Yanında dört dil de var: Türkçe ana dil, İngilizce B2, İspanyolca ve Portekizce temel düzeyde.',
      'Three postcards, three cities. Tap one to open its page. Four languages came along too: native Turkish, B2 English, basic Spanish and Portuguese.'),
    damage: b('1 fermuar, 3 kartpostal', '1 zip, 3 postcards'),
    tags: ['Guarda', 'Częstochowa', 'İstanbul'], links: [],
  },
  {
    id: 'canta', w: 170, h: 200, bg: '#ffc9b5', fg: '#40121c', ac: '#23856d', boom: b('FŞŞT!', 'WHOOSH!'),
    name: b('Alışveriş çantası', 'Shopping bag'), about: b('Bandage', 'Bandage'),
    quip: b('İçine girerim, sonra iterim.', 'First I sit in it. Then I push it.'),
    title: b('Bandage', 'Bandage'),
    text: b('Workintech bitirme projesi: baştan sona bir e-ticaret arayüzü. Ürün listeleme, filtre, sayfalama, ürün detayı, giriş ve kayıt. Durum yönetimi Redux ve thunk ile. Ürünlere dokun, sepete at, Redux ne görüyorsa sen de gör.',
      'The Workintech capstone: a full e-commerce frontend. Listing, filters, pagination, product detail, login and signup, with state in Redux and thunk. Tap the products and watch what Redux sees.'),
    damage: b('1 çanta, 4 parça kıyafet, hepsi tüylü', '1 bag, 4 garments, all covered in fur'),
    tags: ['React', 'Redux', 'React Router', 'Tailwind'],
    links: [{ label: b('Siteyi aç', 'Open the site'), url: 'https://e-commerce-project-sigma-six.vercel.app' }, { label: b('Kodu gör', 'See the code'), url: gh('E-commerce-Project') }],
  },
  {
    id: 'kavanoz', w: 140, h: 185, bg: '#b9d47c', fg: '#27310c', ac: '#c8203f', boom: b('ŞIKIR ŞIKIR!', 'CLATTER!'),
    name: b('Şeker kavanozu', 'Candy jar'), about: b('Teknolojiler', 'Tech stack'),
    quip: b('Otuz altı tane top. Hepsi benim.', 'Thirty-six balls. All mine.'),
    title: b('Kavanoz döküldü', 'The jar tipped over'),
    text: b('Kullandığı diller ve araçlar yere saçıldı. Topları it, savur; bir gruba basınca toplananları gör.',
      'The languages and tools she uses, all over the floor. Shove them around, or pick a group to gather it.'),
    damage: b('1 kavanoz, 36 şeker', '1 jar, 36 candies'),
    tags: [], links: [],
  },
  {
    id: 'koli', w: 200, h: 150, bg: '#f27a1a', fg: '#2d1000', ac: '#fff6ea', boom: b('PAT!', 'THUMP!'),
    name: b('Koli', 'Parcel'), about: b('Trendyol satış paneli', 'Trendyol sales panel'),
    quip: b('Kutunun kendisi yeter, içi sizin olsun.', 'Keep the contents. I want the box.'),
    title: b('Trendyol satış paneli', 'Trendyol sales panel'),
    text: b('Bir mağazanın satış, iptal ve iadelerini gün gün toplayıp gerçek net ciroyu çıkaran araç. API anahtarları yalnızca sunucuda duruyor, uzun aralıklar 14 günlük parçalara bölünüyor, sonuç 4 sayfalık Excel olarak iniyor.',
      'A tool that adds up a store’s sales, cancellations and returns day by day to find the real net revenue. API keys stay on the server, long ranges are fetched in 14-day chunks, and the result downloads as a 4-sheet Excel file.'),
    damage: b('1 koli, kargo görevlisi şaşırmadı', '1 parcel, the courier was not surprised'),
    tags: ['React', 'Node.js', 'Express', 'ExcelJS'],
    links: [{ label: b('Siteyi aç', 'Open the site'), url: 'https://trendyol-panel-tawny.vercel.app' }, { label: b('Kodu gör', 'See the code'), url: gh('trendyol-panel') }],
  },
  {
    id: 'megafon', w: 200, h: 170, bg: '#e8553d', fg: '#2e0a04', ac: '#fff6ea', boom: b('ZIIIT!', 'SCREECH!'),
    name: b('Megafon', 'Megaphone'), about: b('Liderlik ve topluluk', 'Leadership and community'),
    quip: b('Bu evde bağıran tek kişi ben olmalıyım.', 'I should be the only loud one in this house.'),
    title: b('Sesi açık bırakılmış', 'It was left on'),
    text: b('Üniversitede üç kulüp, iki başkanlık. Bir düğmeye bas, megafon anlatsın.', 'Three university clubs, two presidencies. Press a button and let the megaphone tell you.'),
    damage: b('1 megafon, 3 kulüp', '1 megaphone, 3 clubs'), tags: [], links: [], list: CLUBS,
  },
  {
    id: 'konsol', w: 130, h: 195, bg: '#b2e2f2', fg: '#1c2b3a', ac: '#ff6b6b', boom: b('BİP!', 'BEEP!'),
    name: b('El konsolu', 'Handheld'), about: b('Pixel Quest', 'Pixel Quest'),
    quip: b('Oyunu ben kazandım. Üstüne oturarak.', 'I won the game. By sitting on it.'),
    title: b('Pixel Quest', 'Pixel Quest'),
    text: b('Yapılacaklar listesini oyuna çeviren uygulama: görev bitir, XP topla, seviye atla. 25 dakikalık pomodoro ve seninle büyüyen piksel bir evcil hayvan var. Görevleri tamamla, kediyi büyüt.',
      'A to-do list turned into a game: finish tasks, earn XP, level up. It has a 25-minute pomodoro and a pixel pet that grows with you. Finish the tasks to grow the cat.'),
    damage: b('2 pil, 1 yüksek skor', '2 batteries, 1 high score'),
    tags: ['React', 'JavaScript', 'localStorage'],
    links: [{ label: b('Kodu gör', 'See the code'), url: gh('pixel-quest') }],
  },
  {
    id: 'bilgisayar', w: 180, h: 200, bg: '#e6dccb', fg: '#2b2320', ac: '#ff5a5f', boom: b('DONK!', 'CLUNK!'),
    name: b('Eski bilgisayar', 'Old computer'), about: b('macOS portfolyo', 'macOS portfolio'),
    quip: b('Sıcaktı, üstünde yatardım. Artık soğuk.', 'It used to be warm. Now it is cold.'),
    title: b('Bir önceki portfolyo', 'The previous portfolio'),
    text: b('Bu masadan önce bir masaüstü vardı: macOS havasında, iki dilli, karanlık modlu kişisel site. Tercihler localStorage’da, hook’lar Vitest ile testli. Pencereleri sürükle, düğmeler çalışıyor.',
      'Before this desk there was a desktop: a macOS-flavoured, bilingual personal site with dark mode. Preferences live in localStorage and the hooks are tested with Vitest. Drag the windows, the switches work.'),
    damage: b('1 monitör, 1 nostalji', '1 monitor, 1 nostalgia'),
    tags: ['React', 'Tailwind', 'Context API', 'Vitest'],
    links: [{ label: b('Siteyi aç', 'Open the site'), url: 'https://kisisel-web-sitesi-omega.vercel.app' }, { label: b('Kodu gör', 'See the code'), url: gh('kisisel-web-sitesi') }],
  },
  {
    id: 'anahtar', w: 150, h: 170, bg: '#7a1f3d', fg: '#ffeaf0', ac: '#ffd166', boom: b('ŞINGIR!', 'JINGLE!'),
    name: b('Anahtarlık', 'Key hook'), about: b('Laravel mağazası', 'Laravel store'),
    quip: b('Anahtar yoksa dışarı çıkmak da yok.', 'No keys, no going out.'),
    title: b('İki anahtar, iki dünya', 'Two keys, two worlds'),
    text: b('İleri web programlama dersi için Laravel 11 ile yazılmış mağaza. Ziyaretçi ürün gezer, sepete ekler, sipariş verir. Yönetici ürünleri ve siparişleri idare eder. Anahtarı değiştir, kapının ardı değişsin.',
      'A store written in Laravel 11 for an advanced web programming course. Visitors browse, fill a cart and order. Admins run products and orders. Swap the key to change what is behind the door.'),
    damage: b('2 anahtar, koltuğun altında', '2 keys, now under the sofa'),
    tags: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    links: [{ label: b('Kodu gör', 'See the code'), url: gh('LaravelProject') }],
  },
  {
    id: 'konteyner', w: 240, h: 140, bg: '#16324f', fg: '#eaf6ff', ac: '#ffb02e', boom: b('GÜÜÜM!', 'KABOOM!'),
    name: b('Oyuncak konteyner', 'Toy container'), about: b('Koddan canlıya', 'From code to production'),
    quip: b('Ağır dediler. Meydan okuma saydım.', 'They said it was heavy. I took it personally.'),
    title: b('Koddan canlıya', 'From code to production'),
    text: b('Küçük bir Flask not API’si, ama asıl iş etrafında: Docker ile paketleniyor, Prometheus ve Grafana ile izleniyor, GitHub Actions her push’ta test edip imajı yayınlıyor. İstek at, grafiğe bak. Hata da üretebilirsin, kedi yaptı deriz.',
      'A small Flask notes API; the real work is around it. Packaged with Docker, watched by Prometheus and Grafana, tested and published by GitHub Actions on every push. Send requests and watch the graph. Break it if you like, we will blame the cat.'),
    damage: b('1 konteyner, servis hâlâ ayakta', '1 container, service still up'),
    tags: ['Python', 'Flask', 'Docker', 'Prometheus', 'Grafana', 'GitHub Actions'],
    links: [{ label: b('Kodu gör', 'See the code'), url: gh('esof401-project') }],
  },
  {
    id: 'sertifika', w: 170, h: 180, bg: '#d5c3ee', fg: '#2b1746', ac: '#c8203f', boom: b('ÇATIR!', 'SMASH!'),
    name: b('Çerçeve', 'Picture frame'), about: b('Sertifikalar', 'Certificates'),
    quip: b('Fazla düz duruyordu.', 'It was hanging too straight.'),
    title: b('Çerçeveler yamulmuş', 'The frames are crooked'),
    text: b('Sekiz belge, hepsi hafif yamuk. Dokunup düzeltebilirsin. Lokum’un ne diyeceğine karışmam.', 'Eight certificates, all slightly off. Tap to straighten them. No promises about what Lokum does next.'),
    damage: b('1 çerçeve, 8 sertifika', '1 frame, 8 certificates'), tags: [], links: [], list: CERTS,
  },
];

export const FORTUNES = [
  { id: 'yol', label: b('Yol', 'Road'), text: b('Üç vakte kadar bir yol görünüyor… Görünmüş bile: Guarda, Portekiz. Bir dönem Erasmus+ yapıp dönmüş.', 'I see a journey… already made: Guarda, Portugal. One Erasmus+ semester, there and back.') },
  { id: 'kapi', label: b('Kapı', 'Door'), text: b('Bir kapı açılmış, üstünde Workintech yazıyor. İçeri öğrenci girmiş, sertifikalı frontend geliştirici çıkmış.', 'A door has opened. It says Workintech. A student walked in, a certified frontend developer walked out.') },
  { id: 'dag', label: b('Dağ', 'Mountain'), text: b('Önünde bir dağ var, adı backend. Java, Spring Boot, SQL… Tırmanıyor, manzaradan memnun.', 'There is a mountain ahead, named backend. Java, Spring Boot, SQL… she is climbing and enjoying the view.') },
  { id: 'kedi', label: b('Kedi', 'Cat'), text: b('Bir kedi çıkmış, çok yakışıklı. Adına koca bir sosyal ağ yapılmış. Falın en önemli yeri burası.', 'A cat appears, very handsome. A whole social network was built for him. This is the most important part.') },
  { id: 'kus', label: b('Kuş', 'Bird'), text: b('Haber kuşu bu. Beklediğin haber sende: Melis’e sen yazacaksın, o da cevap verecek.', 'A messenger bird. The message is yours to send: you write to Melis, and she writes back.') },
];

export const BOOKS = [
  { c: '#c8203f', h: 74, t: b('Yazılım Mühendisliği', 'Software Engineering'), s: b('İstanbul Nişantaşı Üniversitesi', 'İstanbul Nişantaşı University'), d: b('Lisans, ortalama 3.30/4.00, mezuniyet Haziran 2027. Veri yapıları ve algoritmalar, veritabanı sistemleri, işletim sistemleri, yapay zekâya giriş. Bu masadaki Laravel mağazası ile Docker konteyneri de ders projeleri.', 'B.Sc., GPA 3.30/4.00, graduating June 2027. Data structures and algorithms, database systems, operating systems, introduction to AI. The Laravel store and the Docker container on this desk are both course projects.') },
  { c: '#ffd166', h: 62, t: b('Workintech', 'Workintech'), s: b('Sertifikalı frontend geliştirici', 'Certified frontend developer'), d: b('480 saatlik frontend programı, Ağustos 2026’da tamamlandı. Pizza uygulaması ve Bandage buradan çıktı.', 'A 480-hour frontend programme, finished in August 2026. The pizza app and Bandage came out of it.') },
  { c: '#f7a9bb', h: 56, t: b('Java ve nesneler', 'Java and objects'), s: b('OOP, koleksiyonlar, algoritmalar', 'OOP, collections, algorithms'), d: b('Kapsülleme, kalıtım, kompozisyon, HashMap ve HashSet üzerine alıştırma repoları, ayrıca verileri aynı anda işleyen çok iş parçacıklı bir Java uygulaması.', 'Exercise repos on encapsulation, inheritance, composition, HashMap and HashSet, plus a multi-threaded Java app that processes data concurrently.') },
  { c: '#fff6ea', h: 58, t: b('SQL ve JPA', 'SQL and JPA'), s: b('Join, gruplama, Hibernate', 'Joins, aggregation, Hibernate'), d: b('SQL sorguları, tablo tasarımı, Spring Data JPA ve gelişmiş Hibernate eşlemeleri.', 'SQL queries, table design, Spring Data JPA and advanced Hibernate mappings.') },
  { c: '#f27a1a', h: 66, t: b('Spring Boot', 'Spring Boot'), s: b('Şu an okunan', 'Currently reading'), d: b('Bağımlılık enjeksiyonu, servis katmanı ve Spring Security. Backend tarafını tamamlayan parça.', 'Dependency injection, the service layer and Spring Security. The piece that completes the backend side.') },
];

export const STACK = {
  dil: { name: b('Diller', 'Languages'), c: '#c8203f', f: '#fff', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'PHP', 'Java', 'Python', 'C', 'C++', 'Assembly'] },
  arayuz: { name: b('Arayüz', 'Interface'), c: '#2f57c9', f: '#fff', items: ['React', 'Next.js', 'Redux', 'Tailwind', 'Bootstrap', 'Vite', 'jQuery', 'Figma'] },
  sunucu: { name: b('Sunucu ve veri', 'Server and data'), c: '#fff6ea', f: '#27310c', items: ['Node.js', 'Django', 'Laravel', 'MongoDB', 'Supabase', 'SQLite', 'MySQL'] },
  arac: { name: b('Yayın', 'Deployment'), c: '#ffb02e', f: '#27310c', items: ['AWS', 'GCP', 'Docker', 'Actions', 'Vercel', 'Git', 'ESP32'] },
  yz: { name: b('Yapay zekâ', 'AI'), c: '#23856d', f: '#fff', items: ['PyTorch', 'BPE', 'Prompt', 'ElevenLabs'] },
};

export const CITIES = [
  { id: 'guarda', name: 'Guarda', stamp: b('Tamamlandı', 'Completed'), text: b('Instituto Politécnico da Guarda, Portekiz. Şubat–Ağustos 2026, uluslararası bir sınıfta bilgisayar bilimi.', 'Instituto Politécnico da Guarda, Portugal. February to August 2026, computer science in an international class.') },
  { id: 'istanbul', name: 'İstanbul', stamp: b('Ev', 'Home'), text: b('Her şeyin başladığı yer. Nişantaşı Üniversitesi, kahve ve Lokum burada.', 'Where it all started. Home to Nişantaşı University, the coffee and Lokum.') },
  { id: 'czestochowa', name: 'Częstochowa', stamp: b('Hak kazanıldı', 'Awarded'), text: b('Politechnika Częstochowska, Polonya. İkinci Erasmus+ hakkını kazandı, gitmek yerine kendi projelerine odaklanmayı seçti.', 'Politechnika Częstochowska, Poland. She won a second Erasmus+ placement and chose to stay and focus on her own projects.') },
];
