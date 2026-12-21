/* n0eyes — TR/EN. Statik HTML: sözlük TR innerHTML ile anahtarlı (HTML'e data-i18n eklemeye gerek yok).
   JS'ten üretilen metinler: I18N.js[lang]. Dil: localStorage 'n0eyes-lang' > ?lang= > tr. */
window.I18N = (() => {
  // [TR innerHTML, EN innerHTML] — boşluklar normalize edilerek eşleşir
  const P = [
    // intro
    [`Yükleniyor`, `Loading`],
    [`<b>n<span class="n0">0</span>eyes</b> · AI Vision System`, `<b>n<span class="n0">0</span>eyes</b> · AI Vision System`],
    [`Mevcut kameralarınızı yapay zekâ ile izler`, `Watches your existing cameras with AI`],
    [`İşleme ve kayıt tesisinizdeki kutuda · Duygu tanıma yok`, `Processed and stored on the box at your site · No emotion recognition`],
    [`İstanbul, Türkiye · <span class="g">Plug. Install. See More.</span>`, `Istanbul, Türkiye · <span class="g">Plug. Install. See More.</span>`],
    [`KAYDIR`, `SCROLL`], [`<span></span>KAYDIR`, `<span></span>SCROLL`],
    [`Siteye geç <i>→</i>`, `Skip to site <i>→</i>`],
    // tanıma (VD-3)
    [`AYNI MOTOR · FARKLI ANLAM`, `ONE ENGINE · MANY MEANINGS`],
    [`Hepsini görür. <span class="g">Hangisi olduğunu bilir.</span>`, `It sees them all. <span class="g">It knows which is which.</span>`],
    [`SINIFLANDIRMA`, `CLASSIFICATION`], [`<span class="dot"></span>SINIFLANDIRMA`, `<span class="dot"></span>CLASSIFICATION`],
    [`Tanıma`, `Recognition`], [`Bir kamera için hepsi hareket eden bir lekedir. n0eyes insanı araçtan, kamyonu otomobilden ve motosikletten ayırır.`, `To a plain camera they are all just moving shapes. n0eyes tells a person from a vehicle, and a truck from a car or a motorcycle.`],
    // nav
    [`Ürün`, `Product`], [`Nasıl Analiz Eder`, `How It Analyses`],
    [`Yetenekler`, `Capabilities`], [`Tesis`, `Facility`], [`Pilot`, `Pilot`], [`Demo Talep Et`, `Request a Demo`], [`AI Sizi Arasın`, `Let AI Call You`],
    [`Görüşme Planla`, `Book a Meeting`], [`Müşteri Girişi`, `Customer Login`],
    [`Sunumu E-postayla Al`, `Get the Presentation by E-mail`],
    [`Tanıtım sunumu ve broşür <strong>PDF</strong> olarak hemen e-postanıza gönderilir.`, `Our presentation and brochure are sent to your inbox right away as <strong>PDF</strong>s.`],
    // hero
    [`NASIL ANALİZ EDER`, `HOW IT ANALYSES`], [`ÖRNEK KAYIT`, `RECORDED SAMPLE`],
    [`mevcut kameralar`, `existing cameras`], [`duygu tanıma yok`, `no emotion recognition`], [`işleme ve kayıt tesiste`, `processed and stored on-site`],
    [`Kameralarınızı<br>izleme işini<br>kutuya bırakın.`, `Leave the watching<br>of your cameras<br>to the box.`],
    [`n0eyes, kayıt cihazınızın (NVR) yanına konan bir kutudur. Kameralarınızı kendi ekran kartıyla izler, önemli bir şey olduğunda sizi telefonunuzdan uyarır ve kanıt klibini gösterir. Siz ekran başında beklemezsiniz. Önce fabrika ve depolar için.`, `n0eyes is a box placed next to your video recorder (NVR). It watches your cameras with its own graphics card, alerts you on your phone when something important happens and shows you the evidence clip. You don't sit in front of a screen. Built first for factories and warehouses.`],
    [`Nasıl analiz ettiğini izle`, `See how it analyses`],
    // problem
    [`BUGÜNKÜ SORUN`, `THE PROBLEM TODAY`],
    [`Kameralar çoğu zaman <span class="muted">sadece kayıt alır.</span>`, `Most cameras <span class="muted">only record.</span>`],
    [`n0eyes bu pasif görüntüyü, işletmenin günlük operasyonunu anlayan aktif bir analiz katmanına dönüştürür.`, `n0eyes turns that passive footage into an active analysis layer that understands your daily operation.`],
    [`Pasif kayıt`, `Passive recording`],
    [`Kamera görüntüleri çoğu zaman olay olduktan sonra geriye dönük izlenir. Kayıt vardır, ama gözlem yoktur.`, `Footage is usually reviewed after the fact. There is a recording, but no observation.`],
    [`Manuel takip`, `Manual monitoring`],
    [`Rampa doluluğu, bekleme, güvenlik ve olağan dışı hareketler insan kontrolüne kalır. İnsan yorulur, sistem yorulmaz.`, `Dock occupancy, idle time, safety and unusual movement are left to people. People get tired; the system doesn't.`],
    [`Dağınık görünürlük`, `Scattered visibility`],
    [`Yönetici sahadaki akışı tek ekranda ve ölçülebilir şekilde göremez; kameralar arasında kaybolur.`, `Managers can't see the flow on one screen in measurable terms; they get lost between cameras.`],
    // nasıl
    // canlı
    [`Siz ekran başında <span class="g">beklemezsiniz.</span>`, `You don't <span class="g">sit in front of a screen.</span>`],
    [`Aşağıdaki görüntü gerçek bir depodan — mal kabul rampası, sabah mesaisi. Kişi kutuları, bölge çizgileri ve olaylar sistemin kendi çıktısıdır.`, `The footage below is from a real warehouse — receiving dock, morning shift. Person boxes, zone lines and events are the system's own output.`],
    [`CAM 2 · MAL KABUL`, `CAM 2 · RECEIVING`],
    [`KİŞİ`, `PEOPLE`], [`HAREKETSİZ`, `IDLE`], [`RAMPA`, `DOCK`], [`DOLU`, `BUSY`], [`ARAÇ`, `VEHICLE`],
    [`OLAY AKIŞI`, `EVENT FEED`], [`Olaylar video ile eş zamanlı akar…`, `Events stream in sync with the video…`],
    [`Duygu tanıma yok`, `No emotion recognition`], [`İşleme tesiste`, `Processed on-site`],
    [`60 sn`, `60 s`],
    [`kutu her kamerayı dakikada bir yoklar · kamera arızası bildirilir`, `the box checks every camera once a minute · camera faults are reported`],
    // fabrika (#79; metinler Morte önerisi, Haqd onayına)
    [`Fabrika`, `Factory`],
    [`Gerçek fabrika. Gerçek tespitler. <span class="g">Görüntü yok.</span>`, `A real factory. Real detections. <span class="g">No footage.</span>`],
    [`Bir tekstil fabrikasında n0eyes'ın kaydettiği gerçek tespitlerden üretildi. İnsanlar nokta ve iz olarak gösterilir; yüz ve görüntü yoktur.`,
     `Generated from real detections n0eyes recorded in a textile factory. People appear as dots and tracks; no faces, no footage.`],
    [`Bu gösterimdeki tespit sayısı`, `Detections in this demo`],
    // yetenekler
    [`ANA YETENEKLER`, `CORE CAPABILITIES`],
    [`Size ne zaman <span class="g">haber verir.</span>`, `When it <span class="g">alerts you.</span>`],
    [`Mesai dışı uyarısı`, `After-hours alerts`], [`Mesai dışı biri içerideyse — yalnız sizin verdiğiniz saatlerde. Her kişi ayrı satırdır: giriş saati, çıkış saati, ne kadar kaldığı.`, `Someone inside after hours — only during the hours you set. Each person is a separate line: time in, time out, how long they stayed.`],
    [`Yasak alana giriş`, `Restricted-zone entry`], [`Çatı, kimyasal depo gibi her an yasak bölgeler ya da saatli bölgeler.`, `Areas that are always off-limits, such as a roof or a chemical store, or zones with set hours.`],
    [`Kamera ve kayıt cihazı`, `Cameras and recorder`], [`Kamera çevrildi, önü kapandı, kayıt cihazı kesildi, kutuya ulaşılamıyor. Kutu her kamerayı dakikada bir yoklar.`, `A camera turned or covered, the recorder cut off, the box unreachable. The box checks every camera once a minute.`],
    [`Telefonunuzda`, `On your phone`], [`Kişi olaylarında kanıt karesi ve kısa klip, boş alan ve arıza uyarılarında o anın karesi; dokunun, o kameranın canlı görüntüsüne geçin. Görüntü uçtan uca şifreli taşınır; aracı sunucu içeriği göremez.`, `Person events come with an evidence frame and a short clip, empty-area and fault alerts with a frame of that moment; tap to switch to that camera's live view. Video is carried end-to-end encrypted; the relay server cannot see the content.`],
    [`Asistan'a sorun`, `Ask the Assistant`], [`“Vardiya bitmeden çıkışta kaç kişi toplandı?” gibi soruları Türkçe sorarsınız; kutu kendi kayıtlarından cevaplar.`, `You ask questions like “How many people gathered at the exit before the shift ended?”; the box answers from its own records.`],
    [`Kurulumda sizinle açılanlar`, `Switched on with you at installation`], [`Önce gölgede, sahanızda ölçülünce telefona: üretim alanında N dakikadır çalışma yok uyarısı, forklift–yaya yakınlaşması, çizgi geçiş sayacı, kalabalık eşiği, yangın/duman ipucu.`, `Shadow first, then to your phone once measured on your site: no work in a production area for N minutes, forklift–pedestrian proximity, line-crossing counter, crowding threshold, fire/smoke cue.`],
    // tesis
    [`TESİSİN HER YERİNDE`, `ACROSS THE WHOLE FACILITY`],
    [`Bütün kameralar. <span class="g">Tek bir göz.</span>`, `Every camera. <span class="g">One eye.</span>`],
    [`Otoparktan rampaya, depodan ofis girişine — mevcut her kamera n0eyes bilgisayarına bağlanır. Kamera sayınız bir kutuyu aşarsa sahaya ikinci kutu eklenir; iki kutu tek sistem gibi çalışır, uyarılar ve kayıtlar tek yerden gelir.`, `From the car park to the dock, from the warehouse to the office entrance — every existing camera connects to the n0eyes computer. If your cameras outgrow one box, a second box is added; the two work as one system, with alerts and records in one place.`],
    [`Tesis planı: kameralar n0eyes bilgisayarına bağlı`, `Facility plan: cameras connected to the n0eyes computer`],
    [`OTOPARK`, `CAR PARK`], [`DIŞ AVLU`, `YARD`], [`DEPO`, `WAREHOUSE`], [`MAL KABUL`, `RECEIVING`], [`SEVKİYAT`, `SHIPPING`], [`ÜRETİM HATTI`, `PRODUCTION LINE`], [`OFİS GİRİŞİ`, `OFFICE ENTRANCE`],
    [`DİNLENME`, `BREAK AREA`], [`n0eyes bilgisayarı`, `n0eyes computer`],
    [`CAM 5 · Otopark`, `CAM 5 · Car park`], [`CAM 1 · Avlu`, `CAM 1 · Yard`], [`CAM 3 · Depo içi`, `CAM 3 · Warehouse`], [`CAM 6 · Raf koridoru`, `CAM 6 · Rack aisle`],
    [`CAM 2 · Rampa`, `CAM 2 · Dock`], [`CAM 4 · Yükleme`, `CAM 4 · Loading`], [`CAM 7 · Hat başı`, `CAM 7 · Line head`], [`CAM 8 · Ofis girişi`, `CAM 8 · Office entrance`],
    [`kamera bağlı`, `cameras connected`], [`yeni kamera`, `new cameras`],
    // gizlilik
    // pilot
    [`PİLOT PLAN`, `PILOT PLAN`],
    [`İlk amaç satmak değil; <span class="muted">kör noktaları görünür kılmak.</span>`, `The first goal isn't to sell; <span class="muted">it's to surface blind spots.</span>`],
    [`Hızlı pilot kurulumla gerçek saha verisi üzerinde değer üretiriz. Başarı ölçüsü: patronun tahmini ile gerçek arasındaki fark.`, `A quick pilot creates value on real site data. The measure of success: the gap between what the boss assumed and what's real.`],
    [`Keşif`, `Discovery`], [`Kamera noktaları, izlenecek alanlar ve raporlama ihtiyacı netleştirilir.`, `Camera positions, areas to watch and reporting needs are defined.`],
    [`Kurulum`, `Installation`], [`USB'yi takın: kutu kendini kurar, kayıt anahtarıyla kendini bağlar. Telefonunuz 6 haneli kodla eşleşir; telefona VPN kurmanız gerekmez. Kayıt cihazları uygulamadan bağlanır.`, `Plug in the USB stick: the box installs itself and registers itself with its key. Your phone pairs with a 6-digit code; no VPN on the phone. Recorders are connected from the app.`],
    [`Sessiz başlangıç`, `Quiet start`], [`İsterseniz kutu ilk hafta sessiz başlar: kurallar işler, alarmlar kaydedilir ama size gönderilmez. Kamera arızası ve kayıt cihazı kesintisi bu haftada da hemen bildirilir.`, `If you wish, the box starts quietly for the first week: rules run and alarms are recorded but not sent to you. Camera faults and recorder outages are still reported right away.`],
    [`Bakım`, `Maintenance`], [`Güncellemeler gece kendiliğinden gelir; kutu sağlık kontrolünden geçemezse eski sürüme kendisi döner.`, `Updates arrive by themselves at night; if the box fails its health check it rolls back to the previous version on its own.`],
    [`Güvenlik`, `Safety`], [`Olağan dışı olaylar ve riskli hareketler daha erken fark edilir.`, `Unusual events and risky movement are noticed earlier.`],
    [`Verimlilik`, `Efficiency`], [`Bekleme, duruş ve alan yoğunluğu görünür hale gelir.`, `Idle time, stoppages and area density become visible.`],
    [`Şeffaflık`, `Transparency`], [`Yönetici, kameralar arasında kaybolmadan sade özetler görür.`, `Managers see plain summaries without getting lost between cameras.`],
    [`Fiyat Bilgisi`, `Pricing`],
    [`Hakkımızda`, `About Us`],
    [`Güvenli Ödeme`, `Secure Payment`],   // alt bilgi — odeme logolari seridi      // alt bilgi — sayfanin kendisi fiyat.html
    // cta
    [`Mevcut kameralarını bozma.<br><span class="g">Yeni bir görüntü zekâsı katmanı ekle.</span>`, `Don't rip out your cameras.<br><span class="g">Add a layer of visual intelligence.</span>`],
    [`Kameralarınız zaten var; n0eyes onları sizin yerinize izler, önemli olduğunda haber verir, kanıtı gösterir. Pilot için 15 dakikalık bir keşif görüşmesi yeterli.`, `Your cameras are already there; n0eyes watches them for you, tells you when it matters and shows you the evidence. A 15-minute discovery call is enough to start a pilot.`],
    [`Ad Soyad<input type="text" name="ad" required autocomplete="name">`, `Full name<input type="text" name="ad" required autocomplete="name">`],
    [`Firma<input type="text" name="firma" required autocomplete="organization">`, `Company<input type="text" name="firma" required autocomplete="organization">`],
    [`E-posta<input type="email" name="eposta" required autocomplete="email">`, `E-mail<input type="email" name="eposta" required autocomplete="email">`],
    [`Telefon<input type="tel" name="telefon" autocomplete="tel">`, `Phone<input type="tel" name="telefon" autocomplete="tel">`],
    [`Kaç kameranız var, hangi alanları izlemek istersiniz?<textarea name="mesaj" rows="3"></textarea>`, `How many cameras do you have, and which areas would you like to watch?<textarea name="mesaj" rows="3"></textarea>`],
    [`İletişim bilgilerimin talebime dönüş yapmak için işlenmesini kabul ediyorum. <a href="kvkk.html" class="g">KVKK Aydınlatma Metni</a>`, `I agree that my contact details may be processed to answer this request. <a href="kvkk.html" class="g">Data Protection Notice</a>`],
    [`Yanıtı <strong>info@n0eyes.com</strong> adresinden alırsınız; onay e-postası hemen gönderilir.`, `You'll hear back from <strong>info@n0eyes.com</strong>; a confirmation e-mail is sent right away.`],
    // footer
    [`Şirket`, `Company`], [`Tesis Haritası`, `Facility Map`], [`Pilot Plan`, `Pilot Plan`], [`İletişim`, `Contact`],
    [`Yasal`, `Legal`], [`Sık Sorulan Sorular`, `FAQ`], [`KVKK Aydınlatma Metni`, `Data Protection Notice`], [`Gizlilik Politikası`, `Privacy Policy`], [`Çerez Politikası`, `Cookie Policy`], [`Kullanım Koşulları`, `Terms of Use`],
    [`YÜZ TANIMA YOK`, `NO FACE RECOGNITION`],
    [`Mevcut kameralarınızı yapay zekâ ile izleyen bağımsız görüntü analiz katmanı.`, `An independent video-analysis layer that watches your existing cameras with AI.`],
    [`© 2026 n<span class="n0">0</span>eyes. Tüm hakları saklıdır.`, `© 2026 n<span class="n0">0</span>eyes. All rights reserved.`],
  ];
  const norm = (s) => s.replace(/=""/g, '').replace(/\s+/g, ' ').trim(); // required="" -> required
  const en = new Map(P.map(([tr, e]) => [norm(tr), e]));

  // JS'ten üretilen metinler
  const js = {
    tr: {
      captions: ['Kamera zaten orada.', 'n0eyes onu görmeye başlar.', 'Fabrika. Depo. Sevkiyat.', 'Rampa. Avlu. Üretim.', 'Tek kutu. Bütün kameralar.'],
      fabrika: { rozet: 'KAYITTAN · GÖRÜNTÜSÜZ', sentetik: 'SENTETİK ÖRNEK VERİ · YAYIN İÇİN DEĞİL', kisi: 'KİŞİ', arac: 'ARAÇ' },
      events: [['Rampa dolu', "Kasa kamyon rampada · 09:19'dan beri"], ['Boşaltma sürüyor', 'Kumaş topu → kafes araba döngüsü'], ['Bekleme', '4/5 kişi hareketsiz · 20 sn'], ['Akış normale döndü', '3/4 kişi aktif'], ['İş güvenliği notu', 'Kasa üstünde kişi · yüksekte çalışma'], ['Sayım', '28 adam-dk · %46 hareketsiz (pencere)']],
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

İŞ GÜCÜ
   CAM 1: tepe 3 kişi · 7 adam-dk
   CAM 2: tepe 5 kişi · 28 adam-dk

Toplam 5 olay.`,
    },
    en: {
      captions: ['The camera is already there.', 'n0eyes starts to see.', 'Factory. Warehouse. Shipping.', 'Dock. Yard. Production.', 'One box. Every camera.'],
      fabrika: { rozet: 'FROM RECORDED DATA · NO FOOTAGE', sentetik: 'SYNTHETIC SAMPLE DATA · NOT FOR RELEASE', kisi: 'PEOPLE', arac: 'VEHICLES' },
      events: [['Dock occupied', 'Box truck at the dock · since 09:19'], ['Unloading in progress', 'Fabric roll → cage trolley cycle'], ['Idle', '4/5 people idle · 20 s'], ['Flow back to normal', '3/4 people active'], ['Safety note', 'Person on truck bed · working at height'], ['Count', '28 man-min · 46% idle (window)']],
      title: 'n0eyes — AI Vision System | Watch your existing cameras with AI',
      desc: 'n0eyes watches live feeds without touching your camera infrastructure, understands what it sees and turns it into reportable insight for management. Plug. Install. See More.',
      brief: `n0eyes · 22.08.2026

DOCK · 1 vehicle · total 21m 49s
   09:18–09:40  (21m 49s)

VEHICLE WAITING IN YARD · 2× · 12m 34s
   09:09–09:18  (9m 28s) · CAM 1
   09:36–09:39  (3m 5s) · CAM 1

IDLE · 2× · total 1m 57s
   longest 09:18 · 1m 2s · 2 people idle

WORKFORCE
   CAM 1: peak 3 people · 7 man-min
   CAM 2: peak 5 people · 28 man-min

5 events in total.`,
    },
  };

  const orig = new WeakMap();      // el -> TR innerHTML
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
