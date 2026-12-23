/* n0eyes — TR/EN. Statik HTML: sözlük TR innerHTML ile anahtarlı (HTML'e data-i18n eklemeye gerek yok).
   JS'ten üretilen metinler: I18N.js[lang]. Dil: localStorage 'n0eyes-lang' > ?lang= > tr. */
window.I18N = (() => {
  // [TR innerHTML, EN innerHTML] — boşluklar normalize edilerek eşleşir
  const P = [
    // intro
    [`Yükleniyor`, `Loading`],
    [`<b>n<span class="n0">0</span>eyes</b> · AI Vision System`, `<b>n<span class="n0">0</span>eyes</b> · AI Vision System`],
    [`Mevcut kameralarınızı yapay zekâ ile izler`, `AI-powered video analytics for your existing cameras`],
    [`İşleme ve kayıt tesisinizdeki kutuda · Duygu tanıma yok`, `Processed and stored on the device at your site · No emotion recognition`],
    [`İstanbul, Türkiye · <span class="g">Plug. Install. See More.</span>`, `Istanbul, Türkiye · <span class="g">Plug. Install. See More.</span>`],
    [`KAYDIR`, `SCROLL`], [`<span></span>KAYDIR`, `<span></span>SCROLL`],
    [`Siteye geç <i>→</i>`, `Skip to site <i>→</i>`],
    // tanıma (VD-3)
    [`AYNI MOTOR · FARKLI ANLAM`, `ONE ENGINE · MANY MEANINGS`],
    [`Hepsini görür. <span class="g">Hangisi olduğunu bilir.</span>`, `It sees them all. <span class="g">It knows which is which.</span>`],
    [`SINIFLANDIRMA`, `CLASSIFICATION`], [`<span class="dot"></span>SINIFLANDIRMA`, `<span class="dot"></span>CLASSIFICATION`],
    [`Tanıma`, `Recognition`], [`Bir kamera için hepsi hareket eden bir lekedir. n0eyes insanı araçtan, kamyonu otomobilden ve motosikletten ayırır.`, `To a plain camera they are all just moving shapes. n0eyes tells a person from a vehicle, and a truck from a car or a motorcycle.`],
    // nav
    [`Ürün`, `Product`], [`Nasıl Analiz Eder`, `How It Analyzes`],
    [`Yetenekler`, `Capabilities`], [`Tesis`, `Facility`], [`Pilot`, `Pilot`], [`Demo Talep Et`, `Request a Demo`], [`AI Sizi Arasın`, `Let AI Call You`],
    [`Görüşme Planla`, `Book a Meeting`], [`Müşteri Girişi`, `Customer Login`],
    [`Sunumu E-postayla Al`, `Get the Presentation by Email`],
    [`Tanıtım sunumu ve broşür <strong>PDF</strong> olarak hemen e-postanıza gönderilir.`, `Our presentation and brochure are sent to your inbox right away as <strong>PDF</strong>s.`],
    // hero
    [`NASIL ANALİZ EDER`, `HOW IT ANALYZES`], [`ÖRNEK KAYIT`, `RECORDED SAMPLE`],
    [`mevcut kameralar`, `existing cameras`], [`duygu tanıma yok`, `no emotion recognition`], [`işleme ve kayıt tesiste`, `processed and stored on-site`],
    [`Kameralarınızı<br>akıllı bir denetim<br>sistemine dönüştürün.`, `Turn your cameras<br>into an intelligent<br>monitoring system.`],
    [`n0eyes, mevcut kamera altyapısına ve sunucularınıza müdahale etmeden; ayrı bir bilgisayar üzerinden canlı görüntüleri izler, anlamlandırır ve yöneticiye raporlanabilir içgörü üretir. Fabrika, depo ve sevkiyat alanları için.`,
     `n0eyes analyzes your existing camera feeds on a dedicated device — without changing your camera infrastructure or servers — and turns observations into actionable operational insights. Built for factories, warehouses, and shipping areas.`],
    [`Nasıl analiz ettiğini izle`, `See how it analyzes`],
    // problem
    [`BUGÜNKÜ SORUN`, `THE PROBLEM TODAY`],
    [`Kameralar çoğu zaman <span class="muted">sadece kayıt alır.</span>`, `Most cameras <span class="muted">only record.</span>`],
    [`n0eyes bu pasif görüntüyü, işletmenin günlük operasyonunu anlayan aktif bir analiz katmanına dönüştürür.`, `n0eyes turns that passive footage into an active analysis layer that understands your daily operation.`],
    [`Pasif kayıt`, `Passive recording`],
    [`Kamera görüntüleri çoğu zaman olay olduktan sonra geriye dönük izlenir. Kayıt vardır, ama gözlem yoktur.`, `Footage is usually reviewed after the fact. There is a recording, but no observation.`],
    [`Manuel takip`, `Manual monitoring`],
    [`Rampa doluluğu, bekleme, güvenlik ve olağan dışı hareketler insan kontrolüne kalır. İnsan yorulur, sistem yorulmaz.`, `Dock occupancy, wait times, safety and unusual movement are left to people. People get tired; the system doesn't.`],
    [`Dağınık görünürlük`, `Fragmented visibility`],
    [`Yönetici sahadaki akışı tek ekranda ve ölçülebilir şekilde göremez; kameralar arasında kaybolur.`, `Managers can't see the flow on one screen in measurable terms; they get lost between cameras.`],
    // nasıl
    // canlı
    [`Bir güvenlik görevlisi gibi <span class="g">ekrandaki görüntüyü</span> okur.`, `Reads <span class="g">what's on screen</span> like a security guard would.`],
    [`Aşağıdaki görüntü gerçek bir depodan — mal kabul rampası, sabah mesaisi. Kişi kutuları, bölge çizgileri ve olaylar sistemin kendi çıktısıdır.`, `The footage below is from a real warehouse — receiving dock, morning shift. Person detection boxes, zone boundaries, and events are the system's own output.`],
    [`CAM 2 · MAL KABUL`, `CAM 2 · RECEIVING`],
    [`KİŞİ`, `PEOPLE`], [`HAREKETSİZ`, `STATIONARY`], [`RAMPA`, `DOCK`], [`DOLU`, `OCCUPIED`], [`ARAÇ`, `VEHICLE`],
    [`OLAY AKIŞI`, `EVENT FEED`], [`Olaylar video ile eş zamanlı akar…`, `Events stream in sync with the video…`],
    [`Duygu tanıma yok`, `No emotion recognition`], [`İşleme tesiste`, `Processed on-site`],
    [`60 sn`, `60 s`],
    [`kutu her kamerayı dakikada bir yoklar · kamera arızası bildirilir`, `the system checks every camera once a minute · camera faults are reported`],
    [`ayırt edilen sınıf · insan, araç, forklift`, `object types recognized · people, vehicles, forklifts`],
    // fabrika (#79; metinler Morte önerisi, Haqd onayına)
    [`Fabrika`, `Factory`],
    [`Gerçek fabrika. Gerçek tespitler. <span class="g">Görüntü yok.</span>`, `A real factory. Real detections. <span class="g">No footage.</span>`],
    [`Bir tekstil fabrikasında n0eyes'ın kaydettiği gerçek tespitlerden üretildi. İnsanlar nokta ve iz olarak gösterilir; yüz ve görüntü yoktur.`,
     `Generated from real detections n0eyes recorded in a textile factory. People appear as dots and tracks; no faces, no footage.`],
    [`Bu gösterimdeki tespit sayısı`, `Detections in this demo`],
    // yetenekler
    [`ANA YETENEKLER`, `CORE CAPABILITIES`],
    [`İnsanı değil, <span class="g">akışı ve olayı</span> takip ediyoruz.`, `We track <span class="g">flow and events,</span> not individuals.`],
    [`Fabrika, depo ve sevkiyat alanlarında sistem; insan hareketi, alan kullanımı ve olağan dışı olayları yöneticinin anlayacağı sade raporlara çevirir.`,
     `In factories, warehouses and shipping areas the system turns movement, space usage and unusual events into plain reports a manager can act on.`],
    [`Mesai dışı uyarısı`, `After-hours alerts`], [`Yalnız sizin verdiğiniz saatlerde. Her kişi ayrı satırdır: giriş saati, çıkış saati, ne kadar kaldığı.`, `Only during the hours you set. Each person is a separate line: time in, time out, how long they stayed.`],
    [`Bekleme ve akış`, `Wait times and operational flow`], [`Gün içi yoğunluk, duruş, bekleme süreleri ve alan bazlı çalışma ritmini hat/bölge bazında raporlar.`, `Track observed activity, occupancy, wait times, and movement patterns by production line and zone.`],
    [`Tehlike ve anomali`, `Hazards and anomalies`], [`Yasak bölgeye giriş, mesai dışı hareket — kanıt karesiyle.`, `Person in a restricted zone, person detected after hours — each with an evidence frame.`],
    [`Alan ve varlık takibi`, `Area and asset monitoring`], [`Giriş-çıkışlar, rampa/kapı doluluğu, depo ve üretim hattı çevresindeki akış görünür olur.`, `Monitor loading dock occupancy, entry and exit counts, and movement around the warehouse and production line.`],
    [`Canlı uyarı mantığı`, `Real-time alerts`], [`Yöneticinin hızlı aksiyon alması için uyarı üretir; olayları tarih, saat ve kamera bazında kaydeder.`, `Alert managers to configured events and provide a searchable history by date, time, and camera.`],
    [`Yönetici raporu`, `Management reports`], [`Teknik görüntü verisini sabah brifine, trend panellerine ve günlük raporlara dönüştürür.`, `Turns video analysis into morning briefings, trends, and daily reports.`],
    // tesis
    [`TESİSİN HER YERİNDE`, `ACROSS THE WHOLE FACILITY`],
    [`Bütün kameralar. <span class="g">Tek bir göz.</span>`, `Every camera. <span class="g">One eye.</span>`],
    [`Otoparktan rampaya, depodan ofis girişine — mevcut her kamera n0eyes bilgisayarına bağlanır. Kamera sayınız bir kutuyu aşarsa sahaya ikinci kutu eklenir; iki kutu tek sistem gibi çalışır, uyarılar ve kayıtlar tek yerden gelir.`, `From the parking lot to the dock, from the warehouse to the office entrance — every existing camera connects to the n0eyes device. If your cameras exceed one device's capacity, a second device is added; the two work as one system, with alerts and records in one place.`],
    [`Tesis planı: kameralar n0eyes bilgisayarına bağlı`, `Facility plan: cameras connected to the n0eyes device`],
    [`OTOPARK`, `PARKING LOT`], [`DIŞ AVLU`, `YARD`], [`DEPO`, `WAREHOUSE`], [`MAL KABUL`, `RECEIVING`], [`SEVKİYAT`, `SHIPPING`], [`ÜRETİM HATTI`, `PRODUCTION LINE`], [`OFİS GİRİŞİ`, `OFFICE ENTRANCE`],
    [`DİNLENME`, `BREAK AREA`], [`n0eyes bilgisayarı`, `n0eyes device`],
    [`CAM 5 · Otopark`, `CAM 5 · Parking lot`], [`CAM 1 · Avlu`, `CAM 1 · Yard`], [`CAM 3 · Depo içi`, `CAM 3 · Warehouse`], [`CAM 6 · Raf koridoru`, `CAM 6 · Rack aisle`],
    [`CAM 2 · Rampa`, `CAM 2 · Dock`], [`CAM 4 · Yükleme`, `CAM 4 · Loading`], [`CAM 7 · Hat başı`, `CAM 7 · Start of line`], [`CAM 8 · Ofis girişi`, `CAM 8 · Office entrance`],
    [`kamera bağlı`, `cameras connected`], [`yeni kamera`, `new cameras`],
    // gizlilik
    // pilot
    [`PİLOT PLAN`, `PILOT PLAN`],
    [`İlk amaç satmak değil; <span class="muted">kör noktaları görünür kılmak.</span>`, `Start with a discovery pilot <span class="muted">to identify operational monitoring gaps.</span>`],
    [`Hızlı pilot kurulumla gerçek saha verisi üzerinde değer üretiriz. Başarı ölçüsü: patronun tahmini ile gerçek arasındaki fark.`, `A quick pilot works on your real site data. Evaluate the pilot against measurable operational questions.`],
    [`Keşif`, `Discovery`], [`Kamera noktaları, izlenecek alanlar ve raporlama ihtiyacı netleştirilir.`, `Camera positions, areas to monitor and reporting needs are defined.`],
    [`Kurulum`, `Installation`], [`USB'yi takın: kutu kendini kurar, kayıt anahtarıyla kendini bağlar. Telefonunuz 6 haneli kodla eşleşir; telefona VPN kurmanız gerekmez. Kayıt cihazları uygulamadan bağlanır.`, `Plug in the USB drive: the device installs itself and registers with its key. Your phone pairs with a 6-digit code; no VPN is needed on the phone. Recorders are connected from the app.`],
    [`Sessiz başlangıç`, `Silent trial`], [`İsterseniz kutu ilk hafta sessiz başlar: kurallar işler, alarmlar kaydedilir ama size gönderilmez. Kamera arızası ve kayıt cihazı kesintisi bu haftada da hemen bildirilir.`, `During the optional first-week silent trial, the system records detected events without sending routine alerts. Camera fault and recorder outage alerts are still sent right away.`],
    [`Raporlama`, `Reporting`], [`Günlük/haftalık yönetici çıktıları ve canlı uyarılar sade panelde sunulur.`, `Daily and weekly reports with real-time alerts in a single dashboard.`],
    [`Güvenlik`, `Safety`], [`Olağan dışı olaylar ve riskli hareketler daha erken fark edilir.`, `Unusual events and risky movement are noticed earlier.`],
    [`Verimlilik`, `Efficiency`], [`Bekleme, duruş ve alan yoğunluğu görünür hale gelir.`, `Wait times, stoppages, and area occupancy become visible.`],
    [`Şeffaflık`, `Transparency`], [`Yönetici, kameralar arasında kaybolmadan sade özetler görür.`, `Managers see plain summaries without getting lost between cameras.`],
    [`Fiyat Bilgisi`, `Pricing`],
    [`Hakkımızda`, `About Us`],
    [`Güvenli Ödeme`, `Secure Payment`],   // alt bilgi — odeme logolari seridi      // alt bilgi — sayfanin kendisi fiyat.html
    // cta
    [`Mevcut kameralarını bozma.<br><span class="g">Yeni bir görüntü zekâsı katmanı ekle.</span>`, `Don't rip out your cameras.<br><span class="g">Add a layer of visual intelligence.</span>`],
    [`İnsanları, alanları ve olayları daha güvenli, daha akıllı ve daha parlak bir operasyon için anlamlandır. Pilot için 15 dakikalık bir keşif görüşmesi yeterli.`, `Understand activity across your facility, identify operational patterns, and review potential safety events. A 15-minute discovery call is enough to start a pilot.`],
    [`Ad Soyad<input type="text" name="ad" required autocomplete="name">`, `Full name<input type="text" name="ad" required autocomplete="name">`],
    [`Firma<input type="text" name="firma" required autocomplete="organization">`, `Company<input type="text" name="firma" required autocomplete="organization">`],
    [`E-posta<input type="email" name="eposta" required autocomplete="email">`, `Email<input type="email" name="eposta" required autocomplete="email">`],
    [`Telefon<input type="tel" name="telefon" autocomplete="tel">`, `Phone<input type="tel" name="telefon" autocomplete="tel">`],
    [`Kaç kameranız var, hangi alanları izlemek istersiniz?<textarea name="mesaj" rows="3"></textarea>`, `How many cameras do you have, and which areas would you like to monitor?<textarea name="mesaj" rows="3"></textarea>`],
    [`İletişim bilgilerimin talebime dönüş yapmak için işlenmesini kabul ediyorum. <a href="kvkk.html" class="g">KVKK Aydınlatma Metni</a>`, `I agree that my contact details may be processed to answer this request. <a href="kvkk.html" class="g">Data Protection Notice</a>`],
    [`Yanıtı <strong>info@n0eyes.com</strong> adresinden alırsınız; onay e-postası hemen gönderilir.`, `You'll hear back from <strong>info@n0eyes.com</strong>; a confirmation email is sent right away.`],
    // footer
    [`Şirket`, `Company`], [`Tesis Haritası`, `Facility Map`], [`Pilot Plan`, `Pilot Plan`], [`İletişim`, `Contact`],
    [`Yasal`, `Legal`], [`Sık Sorulan Sorular`, `FAQ`], [`KVKK Aydınlatma Metni`, `Data Protection Notice`], [`Gizlilik Politikası`, `Privacy Policy`], [`Çerez Politikası`, `Cookie Policy`], [`Kullanım Koşulları`, `Terms of Use`],
    [`Mesafeli Satış Sözleşmesi`, `Distance Sales Agreement`], [`Teslimat ve Kurulum`, `Delivery and Installation`], [`İptal, İade ve Geri Ödeme`, `Cancellation, Returns and Refunds`], [`Destek · support@n0eyes.com`, `Support · support@n0eyes.com`],
    [`YÜZ TANIMA YOK`, `NO FACE RECOGNITION`],
    [`Mevcut kameralarınızı yapay zekâ ile izleyen bağımsız görüntü analiz katmanı.`, `AI-powered video analytics for your existing cameras.`],
    [`© 2026 n<span class="n0">0</span>eyes. Tüm hakları saklıdır.`, `© 2026 n<span class="n0">0</span>eyes. All rights reserved.`],
  ];
  const norm = (s) => s.replace(/=""/g, '').replace(/\s+/g, ' ').trim(); // required="" -> required
  const en = new Map(P.map(([tr, e]) => [norm(tr), e]));

  // JS'ten üretilen metinler
  const js = {
    tr: {
      captions: ['Kamera zaten orada.', 'n0eyes onu görmeye başlar.', 'Fabrika. Depo. Sevkiyat.', 'Rampa. Avlu. Üretim.', 'Tek kutu. Bütün kameralar.'],
      etiket: ['İNSAN', 'ARAÇ', 'MOTOR', 'GEMİ'],
      fabrika: { rozet: 'KAYITTAN · GÖRÜNTÜSÜZ', sentetik: 'SENTETİK ÖRNEK VERİ · YAYIN İÇİN DEĞİL', kisi: 'KİŞİ', arac: 'ARAÇ' },
      events: [['Rampa dolu', "Kasa kamyon rampada · 09:19'dan beri"], ['Boşaltma sürüyor', 'Kumaş topu → kafes araba döngüsü'], ['Bekleme', '4/5 kişi hareketsiz · 20 sn'], ['Akış normale döndü', '3/4 kişi aktif'], ['İş güvenliği notu', 'Kasa üstünde kişi · yüksekte çalışma'], ['Sayım', '%46 hareketsiz süre (pencere)']],
      recoLabels: ['KONTEYNER GEMİSİ', 'TEKNE', 'KAMYON', 'FORKLİFT', 'AMBULANS', 'OTOMOBİL', 'MOTOSİKLET', 'İNSAN', 'DOKTOR', 'GÜVENLİK GÖREVLİSİ', 'KAFE PERSONELİ', 'TEKERLEKLİ SANDALYE', 'BEBEK ARABASI', 'KÖPEK'],
      recoGroups: [
        [0.00, 'DENİZ TAŞITLARI', 'Konteyner gemisi mi, tekne mi? Biri limanın iş yükü, diğeri bir ziyaret. Aynı silüet, bambaşka operasyon.'],
        [0.216, 'AĞIR ARAÇ', 'Kamyon rampaya yanaşır ve sayaç başlar; insan araç yolundaysa bu bir iş güvenliği olayıdır.'],
        [0.36, 'ACİL VE TRAFİK', 'Ambulans bir olaydır, otomobil bir ziyaret, motosiklet bir kurye. Sınıf değişince kural da değişir.'],
        [0.577, 'İNSAN VE ROL', 'Herkes “insan” değildir: doktor, güvenlik görevlisi, kafe personeli. Üniforma rolü söyler, rol de neyin normal olduğunu.'],
        [0.81, 'HASSAS NESNELER', 'Tekerlekli sandalye, bebek arabası, köpek — öncelik, erişim ve güvenlik kuralları bunlara göre şekillenir.'],
      ],
      title: 'n0eyes — AI Vision System | Mevcut kameralarınızı yapay zekâ ile izleyin',
      desc: 'n0eyes, mevcut kamera altyapınıza dokunmadan canlı görüntüyü izler, anlamlandırır ve yöneticiye raporlanabilir içgörü üretir. Plug. Install. See More.',
      brief: `n0eyes · 22.08.2026

RAMPA · 1 araç · toplam 21dk 49sn
   09:18–09:40  (21dk 49sn)

AVLUDA ARAÇ BEKLEMESİ · 2 kez · 12dk 34sn
   09:09–09:18  (9dk 28sn) · CAM 1
   09:36–09:39  (3dk 5sn) · CAM 1

BEKLEME · 2 kez · toplam 1dk 57sn
   en uzunu 09:18 · 1dk 2sn · 2 kişi hareketsiz

SAHADAKİ KİŞİ
   CAM 1: tepe 3 kişi
   CAM 2: tepe 5 kişi

Toplam 5 olay.`,
    },
    en: {
      captions: ['The camera is already there.', 'n0eyes starts to see.', 'Factory. Warehouse. Shipping.', 'Dock. Yard. Production.', 'One device. Every camera.'],
      etiket: ['PERSON', 'VEHICLE', 'MOTO', 'SHIP'],
      fabrika: { rozet: 'FROM RECORDED DATA · NO FOOTAGE', sentetik: 'SYNTHETIC SAMPLE DATA · NOT FOR RELEASE', kisi: 'PEOPLE', arac: 'VEHICLES' },
      events: [['Dock occupied', 'Box truck at the dock · since 09:19'], ['Unloading in progress', 'Fabric roll → cage trolley cycle'], ['Stationary', '4/5 people stationary · 20 s'], ['Flow back to normal', '3/4 people active'], ['Safety note', 'Person on truck bed · working at height'], ['Count', '46% stationary time (window)']],
      recoLabels: ['CARGO SHIP', 'YACHT', 'TRUCK', 'FORKLIFT', 'AMBULANCE', 'CAR', 'MOTORCYCLE', 'PERSON', 'DOCTOR', 'SECURITY GUARD', 'CAFÉ STAFF', 'WHEELCHAIR', 'STROLLER', 'DOG'],
      recoGroups: [
        [0.00, 'VESSELS', 'Cargo ship or yacht? One is the port’s workload, the other a visit. Same silhouette, a whole different operation.'],
        [0.216, 'HEAVY VEHICLES', 'A truck docks and the clock starts; a person in a vehicle lane is a safety event.'],
        [0.36, 'EMERGENCY & TRAFFIC', 'An ambulance is an incident, a car is a visit, a motorcycle is a courier. Change the class and the rule changes with it.'],
        [0.577, 'PEOPLE & ROLES', 'Not everyone is just “a person”: doctor, security guard, café staff. The uniform tells the role — the role tells what’s normal.'],
        [0.81, 'SENSITIVE OBJECTS', 'Wheelchair, stroller, dog — priority, access and safety rules are shaped around these.'],
      ],
      title: 'n0eyes — AI Vision System | AI video analytics for your existing cameras',
      desc: 'n0eyes analyzes your existing camera feeds on a dedicated device and turns observations into actionable operational insights. Plug. Install. See More.',
      brief: `n0eyes · 22.08.2026

DOCK · 1 vehicle · total 21m 49s
   09:18–09:40  (21m 49s)

VEHICLE WAITING IN YARD · 2× · 12m 34s
   09:09–09:18  (9m 28s) · CAM 1
   09:36–09:39  (3m 5s) · CAM 1

STATIONARY · 2× · total 1m 57s
   longest 09:18 · 1m 2s · 2 people stationary

PEOPLE OBSERVED
   CAM 1: peak 3 people
   CAM 2: peak 5 people

5 events in total.`,
    },
  };

  const orig = new WeakMap();      // el -> TR innerHTML
  const ARIA = { 'Tanıtım videosu': 'Intro video', 'n0eyes ana sayfa': 'n0eyes home', 'Menü': 'Menu', 'Oynat': 'Play' };   // aria-label TR -> EN
  const INLINE = new Set(['SPAN', 'B', 'STRONG', 'BR', 'I', 'EM', 'INPUT', 'TEXTAREA', 'A']);   // A: bağlantı içeren cümle de tek parça çevrilir (form onayı + KVKK bağlantısı)
  const leafish = (el) => [...el.childNodes].every(n => n.nodeType === 3 || (n.nodeType === 1 && INLINE.has(n.tagName) && leafish(n)));

  let lang = 'tr';
  const apply = (l) => {
    lang = l === 'en' ? 'en' : 'tr';
    document.documentElement.lang = lang;
    document.querySelectorAll('body *').forEach(el => {
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'PRE') return;
      if (!leafish(el)) return;
      if (lang === 'tr') { if (orig.has(el)) { el.innerHTML = orig.get(el); orig.delete(el); } return; }
      const key = norm(orig.get(el) ?? el.innerHTML);
      const tr = en.get(key);
      if (tr === undefined) return;
      if (!orig.has(el)) orig.set(el, el.innerHTML);
      el.innerHTML = tr;
    });
    document.querySelectorAll('[aria-label]:not(.lang)').forEach(el => {
      const t0 = el.dataset.ariaTr ?? el.getAttribute('aria-label'); if (ARIA[t0] === undefined) return;
      el.dataset.ariaTr = t0; el.setAttribute('aria-label', lang === 'en' ? ARIA[t0] : t0);
    });
    document.title = js[lang].title;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = js[lang].desc;
    const pre = document.querySelector('.brief__body'); if (pre) pre.textContent = js[lang].brief;
    document.querySelectorAll('.lang').forEach(b => { b.textContent = lang === 'tr' ? 'EN' : 'TR'; b.setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç'); });
    try { (window.n0Riza && window.n0Riza() ? localStorage : sessionStorage).setItem('n0eyes-lang', lang); } catch {}
    dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  };

  const initial = () => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q) return q;
    try { const s = localStorage.getItem('n0eyes-lang') || sessionStorage.getItem('n0eyes-lang'); if (s) return s; } catch {}
    return 'tr';
  };
  return { apply, initial, get lang() { return lang; }, t: (k) => js[lang][k] };
})();
