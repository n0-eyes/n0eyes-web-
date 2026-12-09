/* n0eyes — Fiyat bölümünün TL karşılıkları (index.html #fiyat).
   Liste fiyatları USD'dir. TL karşılığı bilgilendirme amaçlıdır: gerçek tutar
   faturanın kesildiği gün TCMB döviz alış kuruyla hesaplanıp faturaya yazılır
   (portaldaki tcmb.py ile aynı kaynak ve aynı kur tipi).

   Kur portalden gelir; TCMB'nin kendi XML'i CORS göndermediği için tarayıcıdan
   doğrudan okunamaz. Uç gelmezse kur kutusu gizli kalır ve .tl alanları boş
   görünür — sayfa eksiksiz durur, yanlış bir rakam GÖSTERİLMEZ. */
(() => {
  const kutu = document.getElementById('kurKutu');
  if (!kutu) return;                                   // fiyat bölümü olmayan sayfalar
  const yerel = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const UC = yerel ? 'http://127.0.0.1:8099/api/kur' : 'https://portal.n0eyes.com/api/kur';

  const AY = {
    tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };
  const METIN = {
    tr: { kaynak: 'TCMB döviz alış', yak: '≈' },
    en: { kaynak: 'CBRT FX buying rate', yak: '≈' },
  };

  let kur = null, tarih = null;
  const dil = () => (window.I18N && I18N.lang === 'en' ? 'en' : 'tr');

  const gun = (iso, l) => {
    const [y, a, g] = (iso || '').split('-').map(Number);
    if (!y) return '';
    return l === 'en' ? `${AY.en[a - 1]} ${g}, ${y}` : `${g} ${AY.tr[a - 1]} ${y}`;
  };

  const ciz = () => {
    if (!kur) return;
    const l = dil(), yerelAd = l === 'en' ? 'en-US' : 'tr-TR';
    document.getElementById('kurDeger').textContent =
      '1 USD = ' + kur.toLocaleString(yerelAd, { minimumFractionDigits: 4, maximumFractionDigits: 4 }) + ' ₺';
    document.getElementById('kurTarih').textContent = METIN[l].kaynak + ' · ' + gun(tarih, l);
    document.querySelectorAll('#fiyat .tl[data-usd]').forEach(el => {
      const tl = Math.round(+el.dataset.usd * kur);
      el.textContent = METIN[l].yak + ' ' + tl.toLocaleString(yerelAd) + ' ₺';
    });
    kutu.hidden = false;
  };

  fetch(UC, { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(v => {
      if (!v || !v.ok || !(v.usd > 0)) return;          // uç yok / kur yok: sessizce vazgeç
      kur = +v.usd; tarih = v.tarih;
      ciz();
    })
    .catch(() => {});

  addEventListener('langchange', ciz);                  // dil değişince rakamlar yeniden biçimlenir
})();
