// Kartlara basınca açılan sayfaların içeriği.
// Görsel ve video eklemek için: dosyayı public/medya klasörüne koy, aşağıdaki MEDIA listesine yaz. Örnek:
//   guarda: [{ src: 'medya/guarda-1.jpg', cap: T('Kampüste ilk gün', 'First day on campus', 'Primer día en el campus') }, { src: 'medya/guarda.mp4' }],
const T = (tr, en, es) => ({ tr, en, es });
export const MEDIA = {
  guarda: [], istanbul: [], czestochowa: [], // Erasmus
  'is-0': [], 'is-1': [], // deneyim: DK-TREND, T3 Vakfı
  papagan: [], telefon: [], pizza: [], canta: [], koli: [], konsol: [], bilgisayar: [], anahtar: [], konteyner: [], // projeler
};

const SCHOOL = T('Okul', 'School', 'Universidad'), TERM = T('Dönem', 'Dates', 'Fechas'), FIELD = T('Bölüm', 'Field', 'Carrera'), STATE = T('Durum', 'Status', 'Estado');
export const CITY = {
  guarda: { bg: '#1f4d68', fg: '#eef8ff', facts: [[SCHOOL, 'Instituto Politécnico da Guarda'], [TERM, T('Şubat–Ağustos 2026', 'February to August 2026', 'De febrero a agosto de 2026')], [FIELD, T('Bilgisayar bilimi', 'Computer science', 'Informática')], [T('Program', 'Programme', 'Programa'), 'Erasmus+']] },
  istanbul: { bg: '#5b1f4a', fg: '#ffeaf0', facts: [[SCHOOL, T('İstanbul Nişantaşı Üniversitesi', 'İstanbul Nişantaşı University', 'Universidad Nişantaşı de Estambul')], [FIELD, T('Yazılım mühendisliği', 'Software engineering', 'Ingeniería de software')], [T('Ortalama', 'GPA', 'Nota media'), '3.30/4.00'], [T('Mezuniyet', 'Graduation', 'Graduación'), T('Haziran 2027', 'June 2027', 'Junio de 2027')]] },
  czestochowa: { bg: '#7c1230', fg: '#fff3dc', facts: [[SCHOOL, 'Politechnika Częstochowska'], [T('Program', 'Programme', 'Programa'), T('İkinci Erasmus+ hakkı', 'Second Erasmus+ placement', 'Segunda plaza Erasmus+')], [STATE, T('Hak kazandı, gitmemeyi seçti', 'Awarded, chose not to go', 'Concedida, decidió no ir')]] },
};
export const JOB_LOOK = [{ bg: '#1f3f8f', fg: '#f3f6ff' }, { bg: '#9c2038', fg: '#fff1ee' }];

// Her projeden öne çıkanlar; repolardaki açıklamalardan alındı.
export const POINTS = {
  papagan: [
    T('Metni parçalara ayıran BPE tokenizer’ı da ekip yazdı.', 'The team also wrote the BPE tokenizer that splits text into pieces.', 'El equipo también escribió el tokenizador BPE que divide el texto.'),
    T('Model PyTorch ile kurulan bir Transformer; 54 dakikada loss 9.01’den 1.73’e indi.', 'The model is a Transformer built in PyTorch; loss fell from 9.01 to 1.73 in 54 minutes.', 'El modelo es un Transformer en PyTorch; la pérdida bajó de 9.01 a 1.73 en 54 minutos.'),
    T('Sıradaki adım, talimatları izleyen bir instruct modeli.', 'Next comes an instruct model that follows directions.', 'El siguiente paso es un modelo instruct que siga instrucciones.')],
  telefon: [
    T('E-posta doğrulamalı üyelik, benzersiz kullanıcı adı ve şifre sıfırlama.', 'Sign-up with email verification, unique usernames and password reset.', 'Registro con verificación por correo, usuario único y restablecimiento de contraseña.'),
    T('Akış ve mesajlar Supabase Realtime ile anında güncelleniyor.', 'The feed and messages update live through Supabase Realtime.', 'El feed y los mensajes se actualizan al instante con Supabase Realtime.'),
    T('Veritabanında satır bazlı güvenlik: erişim kuralları kullanıcıya göre işliyor.', 'Row-level security in the database: access rules apply per user.', 'Seguridad a nivel de fila en la base de datos: las reglas se aplican por usuario.')],
  pizza: [
    T('Üç sayfa: anasayfa, sipariş formu ve sipariş özeti.', 'Three pages: home, order form and order summary.', 'Tres páginas: inicio, formulario y resumen del pedido.'),
    T('Sipariş, Axios ile bir test API’sine gönderiliyor.', 'Orders are sent to a test API with Axios.', 'Los pedidos se envían a una API de prueba con Axios.'),
    T('Sipariş akışı Cypress ile uçtan uca test ediliyor.', 'The order flow is tested end to end with Cypress.', 'El flujo de pedido se prueba de principio a fin con Cypress.')],
  canta: [
    T('Workintech’in 480 saatlik programının bitirme projesi.', 'The capstone of Workintech’s 480-hour programme.', 'El proyecto final del programa de 480 horas de Workintech.'),
    T('Ürün listeleme, filtre, sayfalama ve ürün detayı.', 'Product listing, filters, pagination and product detail.', 'Listado, filtros, paginación y detalle de producto.'),
    T('Sepet ve oturum durumu Redux ile, istekler thunk ile yönetiliyor.', 'Cart and session state live in Redux; thunk handles the requests.', 'El carrito y la sesión viven en Redux; thunk gestiona las peticiones.')],
  koli: [
    T('Tarayıcı Trendyol’a hiç bağlanmıyor; anahtarlar ve istekler yalnızca sunucuda.', 'The browser never contacts Trendyol; keys and requests stay on the server.', 'El navegador nunca contacta con Trendyol; las claves y peticiones quedan en el servidor.'),
    T('Sipariş ve iade verileri birleştirilip gün gün gruplanıyor.', 'Orders and returns are merged and grouped day by day.', 'Los pedidos y devoluciones se combinan y agrupan día a día.'),
    T('Bir ürüne basınca bütün hareketleri 4 sayfalı Excel olarak iniyor.', 'Click a product and its full history downloads as a 4-sheet Excel file.', 'Al pulsar un producto, su historial se descarga en un Excel de 4 hojas.')],
  konsol: [
    T('Görev bitirdikçe XP kazanıp seviye atlıyorsun.', 'Finish tasks to earn XP and level up.', 'Completa tareas para ganar XP y subir de nivel.'),
    T('25 dakikalık pomodoro sayacı.', 'A 25-minute pomodoro timer.', 'Un temporizador pomodoro de 25 minutos.'),
    T('Seninle büyüyen piksel bir evcil hayvan.', 'A pixel pet that grows with you.', 'Una mascota de píxeles que crece contigo.')],
  bilgisayar: [
    T('Sürüklenen pencereleriyle macOS havasında bir masaüstü.', 'A macOS-flavoured desktop with draggable windows.', 'Un escritorio al estilo macOS con ventanas arrastrables.'),
    T('İki dil ve karanlık mod; tercihler tarayıcıda saklanıyor.', 'Two languages and dark mode, with preferences kept in the browser.', 'Dos idiomas y modo oscuro; las preferencias se guardan en el navegador.'),
    T('Kendi yazdığı hook’lar Vitest ile testli.', 'Her own hooks are tested with Vitest.', 'Sus propios hooks están probados con Vitest.')],
  anahtar: [
    T('Ziyaretçi tarafı: ürün gezme, sepet ve sipariş.', 'Visitor side: browsing, cart and checkout.', 'Lado del visitante: catálogo, carrito y pedido.'),
    T('Yönetici tarafı: ürün ekleme, düzenleme, silme ve siparişler.', 'Admin side: adding, editing and deleting products, plus orders.', 'Lado del administrador: crear, editar y borrar productos, y ver pedidos.'),
    T('Yetkisiz girişleri özel bir middleware giriş sayfasına yolluyor.', 'A custom middleware sends unauthorised visitors to the login page.', 'Un middleware propio envía a los no autorizados a la página de acceso.')],
  konteyner: [
    T('Docker Compose ile uygulama, Prometheus ve Grafana tek komutla ayağa kalkıyor.', 'Docker Compose starts the app, Prometheus and Grafana with one command.', 'Docker Compose arranca la app, Prometheus y Grafana con un solo comando.'),
    T('Prometheus ölçümleri 5 saniyede bir topluyor, Grafana gösteriyor.', 'Prometheus collects metrics every 5 seconds and Grafana shows them.', 'Prometheus recoge métricas cada 5 segundos y Grafana las muestra.'),
    T('GitHub Actions her push’ta test ediyor, paketliyor ve imajı yayınlıyor.', 'GitHub Actions tests, builds and publishes the image on every push.', 'GitHub Actions prueba, empaqueta y publica la imagen en cada push.')],
};
