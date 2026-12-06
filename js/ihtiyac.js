/* n0eyes — İşletme ihtiyaç formu (ihtiyac-formu.html)
   Adım adım form; yeşil önerilere dokununca cevap yazılır. Gönderim müşteri
   portalına gider (hesap gerekmez) ve yönetimde "Formlar" altına düşer.
   Alan anahtarları portaldaki ihtiyac.py ile AYNI olmalı. */
(() => {
  const yerel = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const UC = yerel ? 'http://127.0.0.1:8099/ihtiyac-formu/gonder' : 'https://portal.n0eyes.com/ihtiyac-formu/gonder';
  const SAKLA = 'n0eyes-ihtiyac-v1';
  const ADIM_ADLARI = ['İşletme bilgileri', 'Önemli konular', 'Takip edilecek alanlar', 'Özel kurallar', 'Bildirim ve rapor', 'Kurulum ve sınırlar'];

  const KONULAR = [
    ['is_guvenligi', 'İş güvenliği ve tehlikeli durumlar'],
    ['yangin', 'Yangın ve duman belirtileri'],
    ['forklift', 'Forklift ve çalışanların güvenliği'],
    ['yetkisiz', 'Yetkisiz girişler / mesai dışı güvenlik'],
    ['doluluk', 'Çalışma alanlarının doluluk ve sahipsiz kalma süreleri'],
    ['mola', 'Mola ve yemekhane alanlarının kullanımı'],
    ['giris_cikis', 'Giriş-çıkış ve yoğunluk takibi'],
    ['sevkiyat', 'Sevkiyat, rampa ve araç bekleme süreleri'],
    ['kkd', 'Koruyucu ekipman kullanımı (ör. baret, yelek)'],
    ['acil_cikis', 'Acil çıkışların ve geçiş yollarının açık kalması'],
  ];
  const ONCELIK = [['kritik', 'Kritik'], ['onemli', 'Önemli'], ['istege', 'İsteğe bağlı'], ['istemiyor', 'İstemiyorum']];
  const ALAN_ONERI = ['Sevkiyat rampası', 'Depo', 'Üretim hattı', 'Ana giriş / turnike', 'Forklift koridoru', 'Hammadde alanı', 'Yemekhane', 'Otopark', 'Tesis çevresi'];
  const NE_ONERI = ['Forklift ve çalışanların karşılaşması', 'Mesai dışı hareket', 'Yetkisiz giriş', 'Araç bekleme süresi', 'Alanın boş kalması', 'Yoğunluk', 'Acil çıkış önünün kapanması', 'Baret / yelek kullanımı'];
  const SAAT_ONERI = ['Tüm vardiyalar', 'Mesai dışı', 'Gece vardiyası', 'Hafta sonu'];

  const f = document.getElementById('ihtiyacForm'); if (!f) return;
  const adimlar = [...f.querySelectorAll('.ifo__adim')];
  const $ = (id) => document.getElementById(id);
  const durum = { adim: 1, tek: {}, konular: {} };

  // ---- yardımcılar
  const el = (tag, ozel = {}, ...cocuk) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(ozel)) { if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else e.setAttribute(k, v); }
    cocuk.forEach((c) => e.append(c)); return e;
  };
  const satirlar = (v) => v.split('\n').map((s) => s.trim()).filter(Boolean);

  // Çok satırlı alan + öneri çipleri: dokununca satır eklenir / tekrar dokununca çıkar
  const coklu = (alan, oneriler) => {
    const kutu = el('div', { class: 'ifo__cipler' });
    const ciz = () => {
      const var_ = new Set(satirlar(alan.value));
      kutu.querySelectorAll('button').forEach((b) => b.classList.toggle('on', var_.has(b.dataset.o)));
    };
    oneriler.forEach((o) => {
      const b = el('button', { type: 'button', 'data-o': o, text: o });
      b.addEventListener('click', () => {
        const s = satirlar(alan.value);
        alan.value = (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]).join('\n');
        alan.dispatchEvent(new Event('input', { bubbles: true }));
        otoBoy(alan);
      });
      kutu.append(b);
    });
    alan.addEventListener('input', ciz);
    alan.after(kutu); ciz();
    return ciz;
  };
  // Tek değerli alan + öneri: dokununca değer o olur
  const tekli = (alan, oneriler) => {
    const kutu = el('div', { class: 'ifo__cipler ifo__cipler--kucuk' });
    const ciz = () => kutu.querySelectorAll('button').forEach((b) => b.classList.toggle('on', alan.value.trim() === b.dataset.o));
    oneriler.forEach((o) => {
      const b = el('button', { type: 'button', 'data-o': o, text: o });
      b.addEventListener('click', () => { alan.value = alan.value.trim() === o ? '' : o; alan.dispatchEvent(new Event('input', { bubbles: true })); });
      kutu.append(b);
    });
    alan.addEventListener('input', ciz);
    alan.after(kutu); ciz();
    return ciz;
  };
  const otoBoy = (t) => { if (t.tagName !== 'TEXTAREA') return; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 420) + 'px'; };
  const yenileyiciler = [];

  // ---- tek seçimli düğme grupları (sektör, düzen, kat planı)
  const tekGrubu = (kap, ad, secilince) => {
    const ciz = () => kap.querySelectorAll('button').forEach((b) => {
      const on = durum.tek[ad] === b.dataset.d; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    kap.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      durum.tek[ad] = durum.tek[ad] === b.dataset.d ? '' : b.dataset.d; ciz(); secilince && secilince(); sakla();
    }));
    yenileyiciler.push(ciz); ciz();
  };
  f.querySelectorAll('[data-tek]').forEach((kap) => {
    const ad = kap.dataset.tek;
    tekGrubu(kap, ad, ad === 'sektor' ? () => { f.sektor_diger.hidden = durum.tek.sektor !== 'diger'; } : null);
  });

  // ---- konu matrisi
  const kk = $('konular');
  KONULAR.forEach(([k, ad]) => {
    const satir = el('div', { class: 'ifo__konu' }, el('span', { class: 'ifo__konuad', text: ad }));
    const grp = el('div', { class: 'ifo__secim ifo__secim--konu', role: 'group', 'aria-label': ad });
    ONCELIK.forEach(([d, et]) => grp.append(el('button', { type: 'button', 'data-d': d, 'data-ton': d, text: et })));
    satir.append(grp); kk.append(satir);
    const ciz = () => grp.querySelectorAll('button').forEach((b) => b.classList.toggle('on', durum.konular[k] === b.dataset.d));
    grp.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      durum.konular[k] = durum.konular[k] === b.dataset.d ? '' : b.dataset.d; ciz(); sakla();
    }));
    yenileyiciler.push(ciz);
  });

  // ---- alan satırları (bölüm 3)
  const alanKap = $('alanlar');
  const alanSatiri = (v = {}) => {
    const no = alanKap.children.length + 1;
    const s = el('div', { class: 'ifo__alansatir' });
    const bas = el('div', { class: 'ifo__alanbas' }, el('b', { text: `Alan ${no}` }));
    const sil = el('button', { type: 'button', class: 'ifo__sil', 'aria-label': 'Bu alanı sil', text: 'Sil' });
    sil.addEventListener('click', () => { s.remove(); numarala(); sakla(); });
    bas.append(sil); s.append(bas);

    const alan = el('input', { type: 'text', 'data-k': 'alan', maxlength: '200', placeholder: 'Alan / konum — örn. Sevkiyat rampası' });
    const ne = el('textarea', { 'data-k': 'ne', rows: '2', maxlength: '600', placeholder: 'Ne takip edilsin? — örn. Forklift ve çalışanların karşılaşması' });
    const saat = el('input', { type: 'text', 'data-k': 'saat', maxlength: '200', placeholder: 'Özel saat — örn. Tüm vardiyalar' });
    alan.value = v.alan || ''; ne.value = v.ne || ''; saat.value = v.saat || '';
    s.append(el('label', { class: 'ifo__alt', text: '' }, el('span', { text: 'Alan / konum' }), alan));
    s.append(el('label', { class: 'ifo__alt' }, el('span', { text: 'Ne takip edilsin?' }), ne));
    const oncGrp = el('div', { class: 'ifo__secim ifo__secim--konu', 'data-k': 'oncelik' });
    ONCELIK.slice(0, 3).forEach(([d, et]) => oncGrp.append(el('button', { type: 'button', 'data-d': d, 'data-ton': d, text: et })));
    s.dataset.oncelik = v.oncelik || '';
    const oncCiz = () => oncGrp.querySelectorAll('button').forEach((b) => b.classList.toggle('on', s.dataset.oncelik === b.dataset.d));
    oncGrp.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { s.dataset.oncelik = s.dataset.oncelik === b.dataset.d ? '' : b.dataset.d; oncCiz(); sakla(); }));
    oncCiz();
    s.append(el('div', { class: 'ifo__alt' }, el('span', { text: 'Öncelik' }), oncGrp));
    s.append(el('label', { class: 'ifo__alt' }, el('span', { text: 'Özel saat' }), saat));
    alanKap.append(s);
    tekli(alan, ALAN_ONERI); coklu(ne, NE_ONERI); tekli(saat, SAAT_ONERI); otoBoy(ne);
  };
  const numarala = () => [...alanKap.children].forEach((s, i) => { s.querySelector('.ifo__alanbas b').textContent = `Alan ${i + 1}`; });
  $('alanEkle').addEventListener('click', () => { if (alanKap.children.length < 20) { alanSatiri(); sakla(); alanKap.lastElementChild.querySelector('input').focus(); } });

  // ---- serbest metin önerileri
  f.querySelectorAll('textarea[data-oneri]').forEach((t) => { yenileyiciler.push(coklu(t, t.dataset.oneri.split('|'))); t.addEventListener('input', () => otoBoy(t)); });
  f.querySelectorAll('input[data-oneri-tek]').forEach((t) => yenileyiciler.push(tekli(t, t.dataset.oneriTek.split('|'))));

  // ---- veri topla / sakla / geri yükle
  const DUZ = ['firma', 'sektor_diger', 'saatler', 'irtibat_ad', 'irtibat_rol', 'irtibat_tel', 'irtibat_eposta', 'diger',
    'kural_girilmez', 'kural_forklift', 'kural_sure', 'bildirim_hemen', 'bildirim_rapor', 'bildirim_rol', 'izlenmez', 'gizlilik', 'dogrulayan'];
  const topla = () => {
    const d = {};
    DUZ.forEach((k) => { d[k] = (f.elements[k].value || '').trim(); });
    d.sektor = durum.tek.sektor || ''; d.duzen = durum.tek.duzen || ''; d.kat_plani = durum.tek.kat_plani || '';
    if (d.sektor !== 'diger') d.sektor_diger = '';
    d.konular = Object.fromEntries(Object.entries(durum.konular).filter(([, v]) => v));
    d.alanlar = [...alanKap.children].map((s) => ({
      alan: s.querySelector('[data-k=alan]').value.trim(), ne: s.querySelector('[data-k=ne]').value.trim(),
      oncelik: s.dataset.oncelik || '', saat: s.querySelector('[data-k=saat]').value.trim(),
    })).filter((a) => a.alan || a.ne);
    return d;
  };
  let zam;
  const sakla = () => { clearTimeout(zam); zam = setTimeout(() => { try { localStorage.setItem(SAKLA, JSON.stringify({ d: topla(), adim: durum.adim, t: Date.now() })); } catch {} }, 250); };
  f.addEventListener('input', sakla);

  const yukle = () => {
    let k; try { k = JSON.parse(localStorage.getItem(SAKLA) || 'null'); } catch {}
    if (!k || !k.d || Date.now() - (k.t || 0) > 30 * 864e5) { alanSatiri(); return; }
    const d = k.d;
    DUZ.forEach((x) => { if (d[x]) f.elements[x].value = d[x]; });
    durum.tek = { sektor: d.sektor || '', duzen: d.duzen || '', kat_plani: d.kat_plani || '' };
    durum.konular = d.konular || {};
    (d.alanlar && d.alanlar.length ? d.alanlar : [{}]).forEach(alanSatiri);
    f.sektor_diger.hidden = durum.tek.sektor !== 'diger';
    durum.adim = Math.min(Math.max(+k.adim || 1, 1), adimlar.length);
  };
  yukle();
  yenileyiciler.forEach((r) => r());
  f.querySelectorAll('textarea').forEach((t) => t.dispatchEvent(new Event('input')));
  f.querySelectorAll('input[data-oneri-tek]').forEach((t) => t.dispatchEvent(new Event('input')));

  // ---- adımlar
  const hata = $('hata');
  const uyar = (m) => { hata.textContent = m; hata.hidden = !m; };
  const goster = (n, kaydir = true) => {
    durum.adim = n;
    adimlar.forEach((a) => { a.hidden = +a.dataset.adim !== n; });
    $('geri').hidden = n === 1; $('ileri').hidden = n === adimlar.length; $('gonder').hidden = n !== adimlar.length;
    $('ilerlemeCubuk').style.width = `${(n / adimlar.length) * 100}%`;
    $('adimYazi').textContent = `Adım ${n} / ${adimlar.length} · ${ADIM_ADLARI[n - 1]}`;
    uyar('');
    f.querySelectorAll('.ifo__adim:not([hidden]) textarea').forEach(otoBoy);
    if (kaydir) document.querySelector('.ifo__ilerleme').scrollIntoView({ behavior: 'smooth', block: 'center' });
    sakla();
  };
  $('ileri').addEventListener('click', () => {
    if (durum.adim === 1 && f.firma.value.trim().length < 2) { uyar('Lütfen firma / tesis adını yazın.'); f.firma.focus(); return; }
    goster(durum.adim + 1);
  });
  $('geri').addEventListener('click', () => goster(durum.adim - 1));
  goster(durum.adim, false);

  // ---- gönderim
  const tuzak = el('input', { type: 'text', name: 'sirket', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
  tuzak.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
  f.append(tuzak);

  let gidiyor = false;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (gidiyor) return;
    const d = topla();
    if (d.firma.length < 2) { goster(1); uyar('Lütfen firma / tesis adını yazın.'); return; }
    if (!f.onay.checked) { uyar('Göndermek için lütfen onay kutusunu işaretleyin.'); return; }
    gidiyor = true;
    const dg = $('gonder'); const eski = dg.textContent; dg.textContent = 'Gönderiliyor…'; dg.disabled = true;
    try {
      const govde = new URLSearchParams({ veri: JSON.stringify(d), onay: '1', sirket: tuzak.value, kaynak: location.pathname + location.search });
      const r = await fetch(UC, { method: 'POST', body: govde });
      const j = await r.json().catch(() => ({ ok: r.ok }));
      if (!j.ok) throw new Error(j.hata || 'hata');
      try { localStorage.removeItem(SAKLA); } catch {}
      f.hidden = true; document.querySelector('.ifo__ilerleme').hidden = true; $('adimYazi').hidden = true;
      $('tamam').hidden = false; $('tamam').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      const k = err && err.message;
      uyar(k === 'sinir' ? 'Kısa sürede çok fazla gönderim yapıldı. Lütfen biraz sonra yeniden deneyin.'
        : k === 'eksik' ? 'Lütfen firma adını yazıp onay kutusunu işaretleyin.'
        : 'Gönderilemedi — bağlantınızı kontrol edip yeniden deneyin ya da info@n0eyes.com adresine yazın. Cevaplarınız bu cihazda saklı.');
    } finally { dg.textContent = eski; dg.disabled = false; gidiyor = false; }
  });
})();
