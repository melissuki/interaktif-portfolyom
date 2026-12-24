// Kartlara basınca açılan sayfaların içeriği.
// Görsel ve video eklemek için: dosyayı public/medya klasörüne koy, aşağıdaki MEDIA listesine yaz. Örnek:
//   guarda: [{ src: 'medya/guarda-1.jpg', cap: T('Kampüste ilk gün', 'First day on campus', 'Primer día en el campus') }, { src: 'medya/guarda.mp4' }],
const T = (tr, en, es) => ({ tr, en, es });
export const MEDIA = {
  guarda: [], istanbul: [], czestochowa: [], // Erasmus
  'is-0': [], 'is-1': [], // deneyim: DK-TREND, T3 Vakfı
  papagan: [], telefon: [], pizza: [], canta: [], koli: [], konsol: [], bilgisayar: [], anahtar: [], konteyner: [], // projeler
  fatura: [{ src: 'medya/fatura-2.jpg', cap: T('60 faturanın sonucu: hatalar, uyarılar ve KDV özeti', 'Results for 60 invoices: errors, warnings and the VAT summary', 'Resultado de 60 facturas: errores, avisos y resumen del IVA') }, { src: 'medya/fatura-3.jpg', cap: T('Hatalı bir faturanın ayrıntısı', 'Details of an invoice with errors', 'Detalle de una factura con errores') }, { src: 'medya/fatura-1.jpg', cap: T('Dosyaları sürükleyip bırakman yeterli', 'Just drag and drop the files', 'Basta con arrastrar y soltar los archivos') }, { src: 'medya/fatura-4.jpg', cap: T('Dosyalar tarayıcıdan çıkmıyor', 'The files never leave the browser', 'Los archivos no salen del navegador') }],
  hamster: [{ src: 'medya/hamster-1.jpg', cap: T('Dört mekan: kafe, kütüphane, yağmurlu çatı katı, gece bahçesi', 'Four places: café, library, rainy attic, night garden', 'Cuatro lugares: café, biblioteca, ático lluvioso y jardín nocturno') }, { src: 'medya/hamster-2.jpg', cap: T('Herkes masasında, sayaç çalışıyor', 'Everyone at their desk, timer running', 'Cada uno en su mesa, el temporizador en marcha') }, { src: 'medya/hamster-3.jpg', cap: T('Telefon ekranları', 'Phone screens', 'Pantallas del móvil') }],
  nishtown: [{ src: 'medya/nishtown-1.jpg', cap: T('Giriş ekranı: karakterin 3B fuayede bekliyor', 'The login screen: your character waits in the 3D atrium', 'La pantalla de inicio: tu personaje espera en el atrio en 3D') }, { src: 'medya/nishtown-2.jpg', cap: T('Tribünlü spor salonu', 'The sports hall and its stands', 'El polideportivo y sus gradas') }, { src: 'medya/nishtown-3.jpg', cap: T('Basamaklı amfi', 'The tiered amphitheatre', 'El anfiteatro escalonado') }, { src: 'medya/nishtown-4.jpg', cap: T('Food Court ve yedi yemekçi', 'The Food Court and its seven shops', 'El Food Court y sus siete locales') }, { src: 'medya/nishtown-5.jpg', cap: T('Radyo ve TV stüdyosu', 'The radio and TV studio', 'El estudio de radio y televisión') }, { src: 'medya/nishtown-6.jpg', cap: T('Duruşma salonu', 'The moot courtroom', 'La sala de juicios simulados') }],
  atolye: [{ src: 'medya/atolye-1.jpg', cap: T('Hesap yok, kurulum yok, internetsiz de açılıyor', 'No account, no install, works offline', 'Sin cuenta, sin instalación, funciona sin conexión') }, { src: 'medya/atolye-2.jpg', cap: T('Devre tahtasında trafik lambası', 'A traffic light on the breadboard', 'Un semáforo en la placa de pruebas') }, { src: 'medya/atolye-3.jpg', cap: T('Robot araba çizgiyi izliyor', 'The robot car follows the line', 'El coche robot sigue la línea') }, { src: 'medya/atolye-4.jpg', cap: T('Drone halkalardan geçiyor', 'The drone flies through the rings', 'El dron pasa por los aros') }],
  fener: [{ src: 'medya/zemheri-1.jpg', cap: T('Balat, 24 Aralık gecesi', 'Balat, the night of 24 December', 'Balat, la noche del 24 de diciembre') }, { src: 'medya/zemheri-2.jpg', cap: T('Köşeden bakan bir yüz', 'A face on the corner', 'Una cara en la esquina') }, { src: 'medya/zemheri-3.jpg', cap: T('Nazife Hanım penceresinden sesleniyor', 'Mrs Nazife calls from her window', 'La señora Nazife llama desde su ventana') }, { src: 'medya/zemheri-4.jpg', cap: T('Cevabında kara olsun', 'Put black in your answer', 'Que tu respuesta diga negro') }],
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
  fatura: [
    T('GİB portalından ya da entegratörden indirilen XML ve ZIP dosyalarını okuyor.', 'Reads the XML and ZIP files downloaded from the tax portal or an e-invoice provider.', 'Lee los archivos XML y ZIP descargados del portal fiscal o de un proveedor de facturación.'),
    T('Vergi numarası kontrol hanesi, satır tutarı, KDV oranı, toplamlar, tevkifat ve mükerrer kayıt için ayrı kurallar.', 'Separate rules for tax ID check digits, line amounts, VAT rates, totals, withholding and duplicates.', 'Reglas para dígitos de control, importes, tipos de IVA, totales, retenciones y duplicados.'),
    T('10.000 hatalı örnek faturanın hepsini yakaladı, temiz faturalarda yanlış alarm vermedi.', 'Caught every error in 10,000 faulty sample invoices with no false alarms on clean ones.', 'Detectó todos los errores en 10.000 facturas de prueba sin falsas alarmas en las correctas.')],
  hamster: [
    T('Süre sunucuda zaman damgasıyla hesaplanıyor; telefon kilitlense de emek kaybolmuyor.', 'Time is computed from timestamps on the server, so locking the phone loses nothing.', 'El tiempo se calcula en el servidor, así que bloquear el móvil no pierde nada.'),
    T('Odada başkası da çalışıyorsa her dakika yüzde 20 fazla tohum.', 'Focusing while someone else in the room focuses earns 20% more seeds.', 'Concentrarse mientras otro también lo hace da un 20 % más de semillas.'),
    T('Kafe uğultusu, yağmur ve cırcır böcekleri Web Audio ile kodda üretiliyor.', 'Café hum, rain and crickets are generated in code with Web Audio.', 'El murmullo del café, la lluvia y los grillos se generan con Web Audio.')],
  nishtown: [
    T('33 mekan: fuaye, Food Court ve yedi yemekçi, kütüphane, derslikler, spor salonu, NishFit, amfi, radyo-TV stüdyosu, gastronomi mutfağı, duruşma salonu, simülatörler.', '33 places: atrium, the Food Court and seven shops, library, classrooms, sports hall, NishFit gym, amphitheatre, radio and TV studio, gastronomy kitchen, moot courtroom, simulators.', '33 lugares: atrio, Food Court con siete locales, biblioteca, aulas, polideportivo, gimnasio NishFit, anfiteatro, estudio de radio y TV, cocina, sala de juicios y simuladores.'),
    T('Geniş ekranda tam ekran 3B; giriş ekranında karakterin 3B fuayede bekliyor. Kuralları sunucu işletiyor: yol bulma, kapılar, sohbet süzgeci, arkadaşlık, engelleme.', 'Full-screen 3D on wide screens, and your character waits in the 3D atrium on the login screen. The server runs the rules: path finding, doors, chat filter, friends and blocking.', 'Pantalla completa en 3D y tu personaje espera en el atrio en 3D al entrar. El servidor aplica las reglas: rutas, puertas, filtro de chat, amistades y bloqueos.'),
    T('Kullanıcı adı ve şifreyle hesap; şifreler tuzlu scrypt özetiyle saklanıyor.', 'Accounts with a username and password, stored as salted scrypt hashes.', 'Cuentas con usuario y contraseña, guardadas como hashes scrypt con sal.')],
  atolye: [
    T('Devreyi düğüm gerilimi analiziyle gerçek zamanlı çözen kendi çözücüm.', 'My own solver computes the circuit in real time with nodal analysis.', 'Mi propio solucionador calcula el circuito en tiempo real con análisis nodal.'),
    T('Öğrencinin kodu tarayıcıyı dondurmasın diye AST üzerinde dönüştürülüp adım adım çalışıyor.', 'Student code is rewritten on its syntax tree so it runs step by step without freezing the browser.', 'El código se transforma en su árbol sintáctico para ejecutarse paso a paso sin bloquear el navegador.'),
    T('70 test, hazır robot kodunun pisti bitirdiğini ve drone’un halkalardan geçtiğini doğruluyor.', '70 tests check that the sample robot code finishes the track and the drone passes the rings.', '70 pruebas comprueban que el robot termina la pista y el dron pasa por los aros.')],
  fener: [
    T('5.694 gerçek bina, 858 sokak ve 131 adlı yer OpenStreetMap’ten üretiliyor.', '5,694 real buildings, 858 streets and 131 named places are generated from OpenStreetMap.', '5.694 edificios reales, 858 calles y 131 lugares con nombre generados desde OpenStreetMap.'),
    T('Karakoncolos 10.800 bina köşesi ve 6.000 çatı kenarından saklanacak yer seçiyor, sokak ağında A* ile kovalıyor.', 'The Karakoncolos picks hiding spots from 10,800 building corners and 6,000 roof edges, and chases you with A* on the street network.', 'El Karakoncolos elige escondites entre 10.800 esquinas y 6.000 bordes de tejado, y te persigue con A* por las calles.'),
    T('Gizli bir akıl ölçüsü düştükçe görüntü bozuluyor, sanrılar başlıyor; oyunda hiç resim ya da ses dosyası yok.', 'A hidden sanity value warps the picture and brings hallucinations as it falls; there is not a single image or audio file.', 'Un valor oculto de cordura deforma la imagen y trae alucinaciones al bajar; no hay ni un archivo de imagen o sonido.')],
  konteyner: [
    T('Docker Compose ile uygulama, Prometheus ve Grafana tek komutla ayağa kalkıyor.', 'Docker Compose starts the app, Prometheus and Grafana with one command.', 'Docker Compose arranca la app, Prometheus y Grafana con un solo comando.'),
    T('Prometheus ölçümleri 5 saniyede bir topluyor, Grafana gösteriyor.', 'Prometheus collects metrics every 5 seconds and Grafana shows them.', 'Prometheus recoge métricas cada 5 segundos y Grafana las muestra.'),
    T('GitHub Actions her push’ta test ediyor, paketliyor ve imajı yayınlıyor.', 'GitHub Actions tests, builds and publishes the image on every push.', 'GitHub Actions prueba, empaqueta y publica la imagen en cada push.')],
};
