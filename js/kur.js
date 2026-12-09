/* n0eyes — Fiyat sayfasının (fiyat.html) TL karşılıkları.

   Liste fiyatları USD'dir. TL karşılığı BİLGİ AMAÇLIDIR: gerçek tutar,
   faturanın kesildiği gün TCMB döviz alış kuruyla hesaplanıp faturaya yazılır
   (portaldaki tcmb.py ile aynı kaynak, aynı kur tipi).

   Kur portalden gelir; TCMB'nin kendi XML'i CORS başlığı göndermediği için
   tarayıcıdan doğrudan okunamaz. Uç cevap vermezse kur kutusu gizli kalır ve
   .tl alanları boş görünür — sayfa eksiksiz durur, YANLIŞ BİR RAKAM GÖSTERİLMEZ.

   Kimlik DEĞİL sınıf kullanılır: sayfada TR ve EN blokları yan yana durur
   (yalnız biri görünür), yani her alandan iki tane vardır. Biçim her alanın
   kendi [data-dil] bloğuna göre seçilir. */
(() => {
  const kutular = document.querySelectorAll('.kur-kutu');
  if (!kutular.length) return;
  const yerel = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const UC = yerel ? 'http://127.0.0.1:8099/api/kur' : 'https://portal.n0eyes.com/api/kur';

  const AY = {
    tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };
  const KAYNAK = { tr: 'TCMB döviz alış', en: 'CBRT FX buying rate' };

  // Ögenin dili: once kendi [data-dil] blogu, yoksa sayfanin dili.
  const dilOf = (el) => {
    const b = el.closest('[data-dil]');
    if (b) return b.dataset.dil === 'en' ? 'en' : 'tr';
    if (window.I18N && I18N.lang === 'en') return 'en';
    return document.documentElement.lang === 'en' ? 'en' : 'tr';
  };
  const yerelAd = (l) => (l === 'en' ? 'en-US' : 'tr-TR');

  const gun = (iso, l) => {
    const [y, a, g] = (iso || '').split('-').map(Number);
    if (!y) return '';
    return l === 'en' ? `${AY.en[a - 1]} ${g}, ${y}` : `${g} ${AY.tr[a - 1]} ${y}`;
  };

  const ciz = (kur, tarih) => {
    document.querySelectorAll('.kur-deger').forEach(el => {
      const l = dilOf(el);
      el.textContent = '1 USD = ' + kur.toLocaleString(yerelAd(l), { minimumFractionDigits: 4, maximumFractionDigits: 4 }) + ' ₺';
    });
    document.querySelectorAll('.kur-tarih').forEach(el => {
      const l = dilOf(el);
      el.textContent = KAYNAK[l] + ' · ' + gun(tarih, l);
    });
    document.querySelectorAll('.tl[data-usd]').forEach(el => {
      const l = dilOf(el);
      el.textContent = '≈ ' + Math.round(+el.dataset.usd * kur).toLocaleString(yerelAd(l)) + ' ₺';
    });
    kutular.forEach(k => { k.hidden = false; });
  };

  fetch(UC, { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(v => { if (v && v.ok && v.usd > 0) ciz(+v.usd, v.tarih); })
    .catch(() => {});
})();
