/* REHİN DÜKKÂNI — oyun motoru. Ekranla ilgisi yoktur; Node üzerinde de çalışır ve test edilir.
   Zaman yalnızca tick() çağrıldığında ilerler: oyun kapalıyken hiçbir şey olmaz. */
(function (kok) {
'use strict';
const D = kok.D || require('./data.js');
let S = null, rng = Math.random, dinle = () => {};
const M = {};
const R = () => rng();
const ar = (a, b) => a + (b - a) * R();
const tam = (a, b) => Math.floor(ar(a, b + 1));
const sec = a => a[Math.floor(R() * a.length)];
const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
const agirlik = (o) => { let t = 0; for (const k in o) t += o[k]; let r = R() * t; for (const k in o) { r -= o[k]; if (r <= 0) return k; } return Object.keys(o)[0]; };
const yuv = x => { x = Math.max(0, x); const b = x < 100 ? 1 : x < 1000 ? 5 : x < 10000 ? 25 : Math.pow(10, Math.floor(Math.log10(x)) - 2); return Math.max(1, Math.round(x / b) * b); };
const fmt = x => { x = Math.round(x); const e = x < 0 ? '−' : ''; x = Math.abs(x); if (x >= 1e9) return e + (x / 1e9).toFixed(2).replace('.', ',') + ' Mr'; if (x >= 1e7) return e + (x / 1e6).toFixed(1).replace('.', ',') + ' Mn'; return e + String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
const tl = x => fmt(x) + ' TL';
const kimlik = () => 'n' + (S.sayac++).toString(36);
const bildir = (t, d) => dinle(t, d || {});
const haber = (m, tur) => { S.haber.unshift({ g: S.gun, d: Math.floor(S.dk), m, t: tur || '' }); S.haber.length = Math.min(S.haber.length, 40); bildir('haber', { m, t: tur }); };
const ist = (k, n = 1) => { S.ist[k] = (S.ist[k] || 0) + n; };
const enb = (k, v) => { if (!(S.ist[k] >= v)) S.ist[k] = v; };
const say = (f, l) => (l || S.env).reduce((a, x) => a + (f(x) ? 1 : 0), 0);

Object.assign(M, { R, ar, tam, sec, sinir, yuv, fmt, tl, rastgele: f => { rng = f; }, dinleyici: f => { dinle = f; }, GUN: 600 });
Object.defineProperty(M, 'S', { get: () => S, set: x => { S = x; } });

/* ================= Yeni oyun ================= */
M.yeniOyun = function () {
  S = {
    v: 1, sayac: 1, gun: 1, dk: 0, acik: false, nakit: 500, itibar: 20, xp: 0, sv: 1, puan: 1,
    bec: { paz: 0, ins: 0, goz: 0, tic: 0, tam: 0, say: 0 }, uz: {}, env: [], ust: {}, arac: { buyutec: 1, katalog: 1 },
    talep: {}, mus: [], aktif: null, sonrakiMus: 4, rehin: [], tanidik: {}, ozel: {}, bonus: {}, calisan: [], aday: [], adayGun: 0, sube: [],
    muze: { acik: 0, gen: {}, ziy: 0 }, ist: {}, basarim: {}, gorev: [], rapor: [], defter: {}, gunluk: { enKar: 0, must: 0 }, bekOlay: [], olay: null, olayDk: [], sonOlay: [],
    haber: [], siparis: [], rakip: D.RAKIP.map((r, i) => ({ i, guc: r.g, dost: 0, kapali: 0 })), dunya: D.DUNYA.map((ad, i) => ({ ad, s: Math.round(60000 * Math.pow(2.05, i)), b: 0 })),
    zincir: {}, tur: {}, trafik: { c: 1, g: 0 }, muzayede: { lot: [] }, acikArt: null, depolar: [], depoAcik: null, iade: [], bir: {}, borc: 0, destekGun: -9, ogr: 0,
    ayar: { ses: 1, muzik: 1, hareket: 1, hiz: 1 }
  };
  for (const k in D.UST) S.ust[k] = 0;
  for (const k in D.KAT) { S.uz[k] = 0; S.talep[k] = { d: ar(.92, 1.1), h: [] }; S.talep[k].h.push(+S.talep[k].d.toFixed(2)); }
  sabah();
  return S;
};

/* ================= Eşya ================= */
const sab = it => D.SABLON[it.s];
M.sab = sab;
const konF = k => .25 + .95 * Math.pow(k / 100, 1.4);
const SAHTE_F = [1, .06, .1, .14];
/* Gerçek değer: nadirlik tek başına yetmez; özgünlük, kondisyon, arıza ve talep birlikte belirler. */
M.deger = function (it, o) {
  o = o || {}; const t = sab(it), sahte = o.sahte === undefined ? it.sahte : o.sahte, nad = o.nad === undefined ? it.nad : o.nad, kon = o.kon === undefined ? it.kon : o.kon, ar_ = o.ariza === undefined ? it.ariza : o.ariza;
  let v = t.baz * (t.u ? 1 : D.NADIR[nad].kat) * konF(kon) * it.vr * (sahte ? SAHTE_F[sahte] : 1) * (ar_ ? .42 : 1) * (sahte ? 1 : it.kol);
  if (!o.talepsiz) v *= S.talep[t.kat].d;
  return v;
};
const uzSv = k => Math.min(10, Math.floor(Math.sqrt((S.uz[k] || 0) / 12)));
M.uzSv = uzSv;
const uzEkle = (k, n) => { const a = uzSv(k); S.uz[k] = (S.uz[k] || 0) + n; if (uzSv(k) > a) haber(D.KAT[k].ad + ' uzmanlığın ' + uzSv(k) + '. seviyeye çıktı.', 'iyi'); };
M.bulgular = it => { const a = []; for (const k in it.ip) it.ip[k].forEach((c, i) => { if (it.bul[k + i]) a.push(Object.assign({ arac: k, i }, c)); }); return a; };
const bulundu = (it, tip) => M.bulgular(it).some(c => c.k === tip);

/* Oyuncunun tahmini: gerçek değeri açıklamaz; yalnızca bilinenlerden bir aralık üretir. */
M.tahmin = function (it) {
  const t = sab(it), n = M.bulgular(it).length, kat = !!(it.bul.katalog0);
  let u = .42 - uzSv(t.kat) * .02 - S.bec.goz * .018 - S.ust.eksper * .014 - n * .018 - (kat ? .05 : 0);
  u = sinir(u, .07, .5);
  const konBil = bulundu(it, 'kon');
  const kon = konBil ? it.kon : sinir(it.kon + it.sp * 14, 5, 100);
  let o = M.deger(it, { sahte: 0, nad: kat ? it.nad : it.iddia, kon, ariza: bulundu(it, 'ariza') ? 1 : 0 });
  if (it.kanaat === 'sahte') o *= .1;
  o *= 1 + it.sp * u * .55;
  return { alt: yuv(o * (1 - u)), ust: yuv(o * (1 + u)), orta: yuv(o), u };
};

const NAG = { 0: 50, 1: 27, 2: 13, 3: 6, 4: 3, 5: 1 };
M.guc = () => Math.max(420, Math.pow(Math.max(0, S.nakit), .985) * .85 + Math.pow(M.servet(), .95) * .12) * (1 + S.itibar / 2500);
/* o: {kat, sablon, nad (en az), hedef:[alt,üst], sahteP, calP} */
M.esyaUret = function (o) {
  o = o || {}; let t, nad, en = 1e9;
  if (o.sablon) { t = D.SABLON[o.sablon]; nad = t.u ? 6 : +agirlik(NAG); }
  else {
    const g = M.guc(), ust = o.hedef ? o.hedef[1] : g, alt = o.hedef ? o.hedef[0] : Math.max(28, g * .035);
    const hed = Math.exp(ar(Math.log(alt), Math.log(ust)));
    const liste = o.kat ? D.SABLON_LISTE.filter(x => [].concat(o.kat).includes(x.kat)) : D.SABLON_LISTE;
    for (let i = 0; i < 46; i++) {
      const tt = sec(liste); let nn = +agirlik(NAG); if (o.nad) nn = Math.max(nn, o.nad);
      const v = tt.baz * D.NADIR[nn].kat, uz = Math.abs(Math.log(v / hed)) + (nn > 3 && v < hed * .5 ? .5 : 0) + R() * .5;
      if (uz < en) { en = uz; t = tt; nad = nn; }
    }
  }
  const kon = t.u ? tam(74, 92) : tam(22, 98), elek = D.KAT[t.kat].aile === 'elektronik' || t.kat === 'saat';
  const sahteP = t.u || t.kat === 'kutu' ? 0 : o.sahteP === undefined ? .06 : o.sahteP;
  const it = {
    id: kimlik(), s: t.id, yil: tam(t.y1, t.y2), kon, nad, iddia: nad, sahte: R() < sahteP ? +agirlik({ 1: 40, 2: 36, 3: 24 }) : 0, ariza: elek && !t.u && R() < .24 ? 1 : 0,
    calinti: !t.u && R() < (o.calP || 0) ? 1 : 0, onarim: !t.u && R() < .16 ? 1 : 0, patina: ['para', 'heykel', 'eser', 'mobilya', 'belge', 'altin'].includes(t.kat) && (2026 - t.y1) > 95 && R() < .55 ? 1 : 0,
    rest: tam(25, 95), kol: +(1 + Math.max(0, nad - 1) * ar(0, .06)).toFixed(3), vr: +ar(.88, 1.16).toFixed(3), sp: +ar(-1, 1).toFixed(3), tohum: tam(1, 99999), ip: {}, bul: {}, kanaat: null, maliyet: 0, alGun: 0, yer: 'depo', f: 0
  };
  if (it.onarim) it.vr = +(it.vr * .93).toFixed(3);
  if (it.sahte) it.ariza = 0;
  if (!t.u && !it.sahte && nad > 1 && R() < .09) it.iddia = nad - tam(1, 2);
  else if (!t.u && !it.sahte && o.abart && R() < .3) it.iddia = Math.min(5, nad + tam(1, 2));
  it.iddia = Math.max(0, it.iddia);
  it.hik = it.calinti ? sec(D.HIKAYE_SUPHE) : t.u ? t.hik : sec(D.HIKAYE[t.kat]);
  ipucuKur(it);
  return it;
};

/* İpuçları. Adalet kuralı: her sahtenin, başlangıç araçlarıyla (büyüteç + katalog) bulunabilen en az bir çelişkisi vardır. */
function ipucuKur(it) {
  const t = sab(it), K = D.KAT[t.kat], A = D.IPUCU[K.aile], kt = t.kat === 'kutu';
  const harf = 'KRVMNTSLBDZH', on = harf[t.ad.length % 12] + harf[(t.baz + t.y1) % 12], yazYil = t.y1 > 1500 && t.kat !== 'fosil';
  let pre = on, yy = it.yil, hata = null;
  if (it.sahte) {
    hata = it.sahte === 1 ? (R() < .4 ? 'on' : null) : it.sahte === 2 ? (R() < .6 ? 'on' : yazYil ? 'yil' : 'on') : (yazYil && R() < .5 ? 'yil' : 'on');
    if (hata === 'on') { do { pre = on[0] + sec(harf.split('')); } while (pre === on); }
    if (hata === 'yil') yy = R() < .5 ? t.y2 + tam(4, 30) : t.y1 - tam(4, 25);
  }
  const no = tam(1000, 9999), damga = yazYil ? `${pre}-${yy}-${no}` : `${pre}-${no}`;
  const etiket = { fosil: 'Koleksiyon etiketi', tablo: 'Tuval arkası damgası', kagit: 'Baskı kodu', elektronik: 'Seri numarası', kutu: 'Kilit numarası', ahsap: 'Atölye damgası' }[K.aile] || 'Üretici damgası';
  const b = [];
  b.push({ k: 'seri', t: `${etiket}: ${damga}`, y: hata ? -1 : 1 });
  b.push({ k: 'kon', t: D.KON_METIN.find(x => it.kon >= x[0])[1], y: it.kon < 55 ? -1 : 0, kusur: it.kon < 75 ? 1 : 0 });
  const belli = it.sahte === 1 || it.sahte === 2 && R() < .7;
  b.push({ k: 'doku', t: sec(belli && A.buyutec ? A.buyutec.kotu : A.buyutec.iyi), y: belli ? -1 : 1 });
  if (it.onarim) b.push({ k: 'onarim', t: sec(D.ONARIM), y: -1, kusur: 1 });
  if (it.ariza) b.push({ k: 'arizaiz', t: sec(D.ARIZA_IZ[t.kat === 'saat' ? 'saat' : 'elektronik']), y: -1, kusur: 1 });
  if (it.calinti) b.push({ k: 'calinti', t: sec(D.CALINTI_IZ), y: -1 });
  b.forEach((c, i) => { const a = i / b.length * 6.28 + ar(-.35, .35) + it.tohum; c.x = +(.5 + Math.cos(a) * ar(.14, .25)).toFixed(3); c.y_ = +(.5 + Math.sin(a) * ar(.12, .25)).toFixed(3); });
  it.ip.buyutec = b;
  const ga = t.gr * .97, gu = t.gr * 1.03, gf = g => g < 100 ? g.toFixed(1).replace('.', ',') + ' g' : g < 5000 ? Math.round(g) + ' g' : (g / 1000).toFixed(2).replace('.', ',') + ' kg';
  it.ip.katalog = [{ k: 'katalog', y: 0, t: `${t.ad}. ${t.kat === 'fosil' ? 'Kayıt yılları' : 'Üretim'}: ${t.y1 === t.y2 ? t.y1 : t.y1 + '–' + t.y2}. Özgün örneklerde damga ${on} ile başlar${yazYil ? ' ve üretim yılını taşır' : ''}. Ağırlık: ${gf(ga)} – ${gf(gu)}. Sınıfı: ${D.NADIR[it.nad].ad}.` + (it.patina ? ' Not: Bu türde eskime tabakası değerin parçasıdır; temizlenmesi önerilmez.' : '') }];
  if (K.arac.includes('terazi')) { const g = it.sahte ? t.gr * (R() < .7 ? ar(.62, .88) : ar(1.12, 1.3)) : t.gr * ar(.975, 1.025); it.ip.terazi = [{ k: 'agirlik', t: (kt ? 'Ağırlık: ' + gf(t.gr * ar(1.05, 1.5)) + '. Boş hâlinden ağır; içinde bir şey var.' : 'Ağırlık: ' + gf(g) + '.'), y: it.sahte ? -1 : 1 }]; }
  if (K.arac.includes('metal')) { const m = t.malz && D.METAL[t.malz]; it.ip.metal = [m ? { k: 'metal', t: `${m[it.sahte ? 1 : 0]} Eşya ${D.METAL_AD[t.malz]} olarak tanıtılıyor.`, y: it.sahte ? -1 : 1 } : { k: 'metal', t: 'Ölçülebilir metal bulunmadı; bu eşyada sonuç vermiyor.', y: 0 }]; }
  for (const a of ['uv', 'mucevher', 'mikroskop']) if (K.arac.includes(a) && A[a]) it.ip[a] = [{ k: a, t: sec(A[a][it.sahte ? 'kotu' : 'iyi']), y: it.sahte ? -1 : 1 }];
  if (K.arac.includes('elektronik')) { it.ip.elektronik = [{ k: 'devre', t: A.elektronik[it.sahte ? 'kotu' : 'iyi'][0], y: it.sahte ? -1 : 1 }, it.ariza ? { k: 'ariza', t: 'Cihaz açılmıyor. Güç hattında kesinti ölçüldü.', y: -1, kusur: 1 } : { k: 'calisma', t: 'Cihaz açılıyor, temel işlevler yanıt veriyor.', y: 1 }]; }
  if (t.kat === 'saat' && it.ariza) it.ip.mikroskop.push({ k: 'ariza', t: 'Denge çarkının mili kırık. Saat çalışmıyor.', y: -1, kusur: 1 });
  it.ip.ekspertiz = [{ k: 'eks', y: it.sahte ? -1 : 1, t: `Birleşik değerlendirme: özgün olma olasılığı %${it.sahte ? tam(6, 38) : tam(68, 96)}.` + (it.calinti ? ' Kayıt sorgusunda sahiplik uyuşmazlığı görünüyor.' : '') + ' Bu bir olasılıktır, garanti değildir.' }];
}

M.aracSure = a => Math.max(1, Math.round(D.ARAC[a].dk * (1 - S.ust.eksper * .12)));
/* Büyüteçte i verilir; diğer araçlarda o aracın bütün bulguları açılır. */
M.incele = function (it, arac, i) {
  if (!S.arac[arac]) return { hata: 'Bu araca henüz sahip değilsin.' };
  const l = it.ip[arac]; if (!l) return { hata: D.ARAC[arac].ad + ' bu eşyada işe yaramıyor.' };
  const yeni = [];
  l.forEach((c, j) => { if (arac === 'buyutec' && j !== i) return; if (!it.bul[arac + j]) { it.bul[arac + j] = 1; yeni.push(c); } });
  if (yeni.length) {
    ist('ipucu', yeni.length); uzEkle(sab(it).kat, yeni.length); xp(yeni.length);
    const m = S.aktif; if (m && m.it === it && arac !== 'buyutec') { m.sabir = Math.max(8, m.sabir - (m.tip === 'sabirsiz' ? 5 : 2)); }
    M.tick(arac === 'buyutec' ? 1 : M.aracSure(arac), true);
  }
  return { yeni };
};
M.kanaat = (it, k) => { it.kanaat = it.kanaat === k ? null : k; };
function kanaatSonuc(it) {
  if (it.sonuc || !it.kanaat) return; it.sonuc = 1;
  if ((it.kanaat === 'sahte') === !!it.sahte) { ist('kanaatdogru'); if (it.sahte) ist('sahtebul'); uzEkle(sab(it).kat, 5); xp(5); } else uzEkle(sab(it).kat, 2);
}
/* Uzman görüşü: yanılabilir; ayrıca gözden kaçan bir ipucunu gösterir. */
M.uzmanUcret = it => { const r = D.KAT[sab(it).kat].uzman; return M.calisanEtki(r) ? 0 : Math.max(15, yuv(M.tahmin(it).orta * .03)); };
M.uzmanaDanis = function (it) {
  if (it.uzm) return { hata: 'Uzman bu eşya için görüşünü zaten verdi.' };
  const r = D.KAT[sab(it).kat].uzman, e = M.calisanEtki(r), u = M.uzmanUcret(it);
  if (u > S.nakit) return { hata: 'Uzman ücreti için nakdin yetmiyor.' };
  if (u) M.para(-u, 'uzman');
  const isabet = Math.min(.97, .78 + e * .14), dogru = R() < isabet, sah = dogru ? !!it.sahte : !it.sahte, ac = [];
  for (const k in it.ip) if (k !== 'ekspertiz') it.ip[k].forEach((c, i) => { if (!it.bul[k + i] && c.y < 0) ac.push([k, i, c]); });
  let ek = ''; if (ac.length) { const c = sec(ac); it.bul[c[0] + c[1]] = 1; ek = ' Şuna dikkat edin: ' + c[2].t; ist('ipucu'); }
  it.uzm = (sah ? sec(['İçime sinmedi. Özgün olduğunu sanmıyorum.', 'Şüphelerim var; ben olsam düşük tutardım.']) : sec(['Bana özgün görünüyor.', 'Dönemine uygun, beni rahatsız eden bir şey yok.'])) + ek + ` (İsabet oranı: %${Math.round(isabet * 100)})`;
  if (S.aktif && S.aktif.it === it) S.aktif.sabir = Math.max(8, S.aktif.sabir - 4);
  M.tick(8, true);
  return { m: it.uzm, u };
};

/* ================= Para, itibar, tecrübe ================= */
M.para = function (n, tur) { n = Math.round(n); if (n < 0) n = -Math.min(-n, S.nakit); S.nakit += n; tur = tur || (n > 0 ? 'diger' : 'gider'); S.defter[tur] = (S.defter[tur] || 0) + n; bildir('para', { n, tur }); return n; };
M.itibar = function (n) { if (n > 0) n *= (1 + S.bec.say * .1) * (1.15 - S.itibar / 1000); S.itibar = sinir(S.itibar + n, 0, 1000); bildir('itibar', { n }); };
M.yildiz = () => S.itibar / 200;
M.xpGerek = sv => Math.round(45 * Math.pow(sv, 1.55));
function xp(n) { S.xp += n; while (S.xp >= M.xpGerek(S.sv)) { S.xp -= M.xpGerek(S.sv); S.sv++; S.puan++; bildir('seviye', { sv: S.sv }); haber(S.sv + '. seviyeye ulaştın. 1 beceri puanı kazandın.', 'iyi'); } }
M.xp = xp;
M.beceriAl = k => { if (S.puan < 1 || S.bec[k] >= 8) return false; S.puan--; S.bec[k]++; return true; };
M.kapasite = () => { const l = S.ust.depo; return 10 + l * 8 + Math.max(0, l - 2) * 8 + Math.round(M.calisanEtki('depo') * 10) + (S.ust.ek || 0) * 10; };
M.dolu = () => say(i => i.yer !== 'muze');
M.yerVar = (n = 1) => M.dolu() + n <= M.kapasite();
M.vitrinYer = () => 3 + S.ust.vitrin * 3;
M.onlineYer = () => 3 + Math.floor(S.sv / 3) + S.bec.tic;
M.servet = function () {
  let v = S.nakit - S.borc;
  for (const i of S.env) v += i.yer === 'rehin' ? i.maliyet : M.deger(i, { sahte: i.kanaat === 'sahte' || i.sonuc ? i.sahte : 0, nad: Math.min(i.nad, i.iddia) }) * .8;
  for (const b of S.sube) v += D.SUBE[b.t].f * (.7 + .35 * (b.sv - 1));
  if (S.muze.acik) v += 15000;
  return Math.max(0, Math.round(v));
};

/* ================= Müşteri ================= */
const yeniAd = c => sec(D.ISIM[c]) + ' ' + sec(D.ISIM.s);
M.musteriUret = function (tip, o) {
  o = o || {}; let m, tan = null, oz = null;
  if (!tip && !o.kat) {
    const oa = D.OZEL.filter(z => { const s = S.ozel[z.id]; return S.gun >= 2 + D.OZEL.indexOf(z) * 2 && (!s || s.b < z.bolum.length && S.gun - s.g >= 3); });
    if (oa.length && R() < .14) oz = sec(oa);
    else { const tl_ = Object.values(S.tanidik).filter(t => S.gun > t.son.gun && !S.mus.some(x => x.tan === t.id)); if (tl_.length && R() < .26) tan = sec(tl_); }
  }
  if (!tip) {
    const a = {}; for (const k in D.MUS) { let g = D.MUS[k].ag; if (k === 'unlu') g *= S.itibar / 150; if (k === 'zengin') g *= .4 + S.itibar / 250 + (S.bonus.zengin ? 1 : 0); if (k === 'koleksiyoncu') g *= .6 + S.ust.koleksiyon * .25 + S.itibar / 500; if (k === 'sadik') g *= Object.keys(S.tanidik).length ? 1 : .2; if (k === 'sahtekar') g *= S.gun < 2 ? .25 : 1; if (k === 'supheli') g *= S.gun < 2 ? .3 : 1 - S.ust.guvenlik * .08; a[k] = g; }
    tip = oz ? oz.tip : tan ? tan.tip : agirlik(a);
  }
  const P = D.MUS[tip], c = oz ? oz.c : tan ? tan.c : R() < .5 ? 'e' : 'k';
  m = { id: kimlik(), tip, c, ad: oz ? oz.ad : tan ? tan.ad : yeniAd(c), seed: tan ? tan.seed : oz ? 1000 + D.OZEL.indexOf(oz) * 77 : tam(1, 1e6), yas: oz ? oz.yas : tan ? tan.yas : tam(22, 78), tan: tan && tan.id, ozel: oz && oz.id, tur: 0, soz: [], sorulan: {}, takt: {}, bek: tam(90, 170) + S.ust.bekleme * 25 + (M.calisanEtki('guvenlik') ? 20 : 0) };
  m.sabir = m.sabirMax = sinir(P.sabir + ar(-8, 8) + S.ust.tezgah * 4 + (tan ? Math.min(12, tan.anlasma * 2) : 0), 20, 100);
  const vit = S.env.filter(i => i.yer === 'vitrin');
  const uBul = !tip || o.kat ? null : D.BENZERSIZ.find(u => S.nakit >= u[3] * .5 && !S.env.some(i => i.s === u[0]) && !(S.zincir[u[0]] && S.zincir[u[0]].bitti) && !(S.bir[u[0]] > S.gun - 7) && !S.tur[u[0]]);
  let alir = vit.length && !o.kat && !o.nad && !oz && R() < .3 + Math.min(.16, vit.length * .02);
  if (alir) {
    const it = aliciSec(vit); const v = aliciDeger(it), oran = ar(P.alici[0], P.alici[1]) * (1 + S.itibar / 8000 + S.ust.koleksiyon * .015);
    m.niyet = 'al'; m.esId = it.id; m.tavan = yuv(v * oran); m.teklif = yuv(Math.min(it.f, m.tavan * ar(.66, .84)));
    if (m.tavan < it.f * .5) alir = false;
    else soyle(m, `${sec(['Vitrindeki', 'Şuradaki', 'Gözüme takılan'])} ${sab(it).ad.toLocaleLowerCase('tr')} için geldim. ${it.f <= m.tavan * .86 ? 'Fiyatı makul görünüyor.' : 'Fiyatı biraz yüksek geldi.'} ${fmt(m.teklif)} TL versem?`);
  }
  if (!alir) {
    const u = uBul && (tip === 'gizemli' || R() < .05) ? uBul[0] : null;
    const sahteP = { sahtekar: .8, supheli: .12, bilmeyen: .09, unlu: .01, koleksiyoncu: .03 }[tip];
    const it = M.esyaUret({ sablon: u, kat: o.kat || (oz && oz.kat), nad: o.nad || (tip === 'unlu' ? 3 : tip === 'koleksiyoncu' && R() < .5 ? 2 : 0), sahteP: oz || S.gun === 1 && S.gunluk.must < 2 ? 0 : sahteP === undefined ? .06 : sahteP, calP: tip === 'supheli' ? .62 : 0, abart: tip === 'sahtekar' || tip === 'tuccar' });
    if (u) S.bir[u] = S.gun;
    m.it = it;
    const g = M.deger(it, { sahte: 0, nad: it.iddia, ariza: P.bilgi > .65 && tip !== 'sahtekar' ? it.ariza : 0 }), al = g * (1 + (1 - P.bilgi) * ar(-.45, .32));
    m.niyet = !u && !o.kat && !o.nad && !oz && !['tuccar', 'unlu', 'koleksiyoncu', 'zengin'].includes(tip) && R() < (tip === 'acil' ? .42 : .2) ? 'rehin' : 'sat';
    m.al = al;
    const dostluk = tan ? sinir(tan.iyi, -4, 6) * .012 : 0;
    m.taban = Math.max(5, al * (ar(P.taban[0], P.taban[1]) - dostluk));
    m.ist = yuv(Math.max(m.taban * 1.08, al * ar(P.istek[0], P.istek[1])));
    const ne = sab(it).ad.toLocaleLowerCase('tr');
    if (m.niyet === 'rehin') { m.iht = yuv(al * ar(.24, .44)); m.tol = ar(.85, 1.3) * (tip === 'acil' ? 1.35 : 1); soyle(m, `Bu ${ne} bende kalsın isterim ama ${sec(['birkaç günlüğüne', 'kısa süreliğine', 'ay başına kadar'])} ${fmt(m.iht)} TL’ye ihtiyacım var. Rehin alır mısınız?`); }
    else {
      if (oz) { const s = S.ozel[oz.id] || { b: 0, g: 0 }; soyle(m, oz.bolum[s.b]); }
      else if (tan) soyle(m, hatirla(tan));
      else soyle(m, sec(P.selam));
      soyle(m, sec([`Bu ${ne} için ${fmt(m.ist)} TL istiyorum.`, `${sab(it).ad}. ${fmt(m.ist)} TL’ye sizin.`, `Elimdeki ${ne}. Aklımdaki rakam ${fmt(m.ist)} TL.`]));
      if (it.iddia >= 2 && !sab(it).u) soyle(m, `Üstelik ${D.NADIR[it.iddia].ad.toLocaleLowerCase('tr')} bir parça.`);
    }
  }
  return m;
};
function hatirla(t) {
  const s = t.son, e = s.ad.toLocaleLowerCase('tr');
  if (s.ne === 'kac') return 'Geçen sefer anlaşamamıştık. Bu kez daha makul konuşalım.';
  if (s.ne === 'rehin') return `Rehin bıraktığım ${e} için teşekkürler. Yine size geldim.`;
  if (s.ne === 'al') return `Sizden aldığım ${e} salonun baş köşesinde. Bu sefer ben satıyorum.`;
  return s.adil ? `Geçen gün ${e} için verdiğiniz ${fmt(s.f)} TL adildi. Yine size geldim.` : `O ${e} için ${fmt(s.f)} TL almıştım. Sonradan değerini öğrendim... Bu sefer dikkatliyim.`;
}
const soyle = (m, t, k) => { m.soz.push({ k: k || 'm', t }); if (m.soz.length > 24) m.soz.shift(); };
const aliciDeger = it => M.deger(it, it.replika ? {} : { sahte: 0, nad: it.iddia, ariza: it.arizaBil === undefined ? it.ariza : it.ariza });
function aliciSec(l) { const a = {}; l.forEach((i, n) => a[n] = satisHizi(i) + .05); return l[+agirlik(a)]; }
/* Fiyat/değer oranına göre ilgi: pahalı ürün bekler, uygun ürün çabuk gider. */
function satisHizi(it) { const r = it.f / Math.max(1, aliciDeger(it)); return r <= .7 ? 2.4 : r <= 1 ? 2.4 - (r - .7) * 4.2 : r <= 1.9 ? 1.14 * Math.pow((1.9 - r) / .9, 2.1) : 0; }
M.satisHizi = satisHizi;

M.kuyrukYer = () => 2 + S.ust.bekleme;
function musteriGelsin(tip, o) { if (S.mus.length >= M.kuyrukYer() + (tip ? 2 : 0)) return null; const m = M.musteriUret(tip, o); S.mus.push(m); S.gunluk.must++; bildir('musteri', { m }); return m; }
M.musteriGelsin = musteriGelsin;
M.cagir = function (id) { if (S.aktif) return S.aktif; const i = S.mus.findIndex(m => m.id === id); if (i < 0) return null; const m = S.mus[i]; if (m.niyet === 'al' && !S.env.some(x => x.id === m.esId && x.yer === 'vitrin')) { S.mus.splice(i, 1); haber(m.ad + ' istediği eşya satılınca ayrıldı.'); return null; } S.mus.splice(i, 1); S.aktif = m; return m; };
const aktifEsya = () => { const m = S.aktif; return m && (m.it || S.env.find(i => i.id === m.esId)); };
M.aktifEsya = aktifEsya;
const bitir = (m, tur, d) => { S.aktif = null; S.sonAnlasma = Object.assign({ tur, ad: m.ad }, d); M.tick(4, true); bildir('bitti', { tur, m, d }); return Object.assign({ bitti: tur }, d); };
function tanit(m, son) {
  if (m.ozel) return; let t = S.tanidik[m.tan];
  if (!t) { if (Object.keys(S.tanidik).length >= 60) { const e = Object.values(S.tanidik).sort((a, b) => a.son.gun - b.son.gun)[0]; delete S.tanidik[e.id]; } t = S.tanidik[m.id] = { id: m.id, ad: m.ad, c: m.c, tip: m.tip, seed: m.seed, yas: m.yas, anlasma: 0, iyi: 0 }; }
  if (son.ne !== 'kac') { t.anlasma++; enb('m_dost', t.anlasma); t.iyi += son.adil ? 1 : -1; } else t.iyi -= .5;
  t.son = Object.assign({ gun: S.gun }, son);
}
const paz = () => S.bec.paz + (S.bonus.pazarlik ? 2 : 0);
const gTaban = m => m.taban * (1 - paz() * .016) * (1 - (m.kusurN || 0) * .07);
function kacti(m) { soyle(m, sec(D.TEPKI.ayril)); ist('kacan'); M.itibar(-1.5); if (!m.tan) { if (R() < .3) tanit(m, { ne: 'kac', ad: m.it ? sab(m.it).ad : '' }); } else tanit(m, { ne: 'kac', ad: '' }); return bitir(m, 'kacti', { m: m.soz[m.soz.length - 1].t }); }
const tepki = (a, f) => sec(D.TEPKI[a]).replace('{f}', fmt(f));

/* Oyuncunun teklifi. Satan ve alan müşteri için ortak giriş. */
M.teklif = function (o) {
  const m = S.aktif; if (!m) return { hata: 'Aktif müşteri yok.' }; o = Math.round(o);
  if (!(o > 0)) return { hata: 'Geçerli bir rakam gir.' };
  return m.niyet === 'al' ? aliciTeklif(m, o) : saticiTeklif(m, o);
};
function saticiTeklif(m, o) {
  if (o > S.nakit) return { hata: 'Kasada bu kadar nakit yok.' };
  if (!M.yerVar()) return { hata: 'Depoda yer yok. Önce bir eşya sat ya da depoyu büyüt.' };
  soyle(m, fmt(o) + ' TL veririm.', 'o');
  if (o >= m.ist) return satinAl(m, o);
  const P = D.MUS[m.tip], t = gTaban(m), r = o / t; m.tur++;
  if (r >= 1) {
    const p = .24 + (o - t) / Math.max(1, m.ist - t) * .65 + paz() * .03 + m.tur * .07;
    if (R() < p || m.ist - o < m.ist * .03) return satinAl(m, o);
    m.sabir -= 6; m.ist = yuv(Math.max(o * 1.02, m.ist - (m.ist - Math.max(o, t)) * ar(.35, .6) * (1.15 - P.paz * .45)));
  } else if (r >= .74) { m.sabir -= 11 * (1 - paz() * .04); m.ist = yuv(Math.max(t, m.ist - (m.ist - t) * ar(.18, .38) * (1.15 - P.paz * .5))); }
  else if (r >= .48) { m.sabir -= 20 * (1 - paz() * .04); m.ist = yuv(Math.max(t, m.ist - (m.ist - t) * .08)); if (R() < .5) { soyle(m, sec(D.TEPKI.kizgin)); m.kizgin = 1; } }
  else { m.sabir -= 38; m.kizgin = 1; soyle(m, sec(D.TEPKI.kizgin)); M.itibar(-.5); if (R() < .28 + (m.tip === 'zengin' || m.tip === 'sabirsiz' ? .25 : 0)) return kacti(m); }
  return devam(m, r >= 1 ? 'karsi' : null);
}
function devam(m) {
  if (m.sabir <= 0) return kacti(m);
  if (m.sabir < 16 && !m.son) { m.son = 1; soyle(m, tepki('son', m.ist)); } else soyle(m, tepki('karsi', m.ist));
  return { devam: 1 };
}
function satinAl(m, f) {
  const it = m.it, g = M.deger(it), adil = f >= g * .5; soyle(m, sec(D.TEPKI.kabul));
  M.para(-f, 'alis'); it.maliyet = f; it.alGun = S.gun; it.yer = 'depo'; S.env.push(it); turKaydet(it);
  ist('alis'); ist('pazarlik'); xp(6); uzEkle(sab(it).kat, 3);
  if (it.calinti) { ist('supheal'); S.iade.push({ t: 'cal', id: it.id, ad: sab(it).ad, gun: S.gun + tam(1, 3) }); }
  if (adil) { ist('adil'); M.itibar(2.2); } else if (D.MUS[m.tip].bilgi < .5 && f < g * .25) M.itibar(-1.5);
  if (it.nad > it.iddia && it.nad >= 2) ist('kelepir');
  if (sab(it).u) benzersizAl(it);
  tanit(m, { ne: 'sat', f, ad: sab(it).ad, adil }); ozelIlerle(m);
  return bitir(m, 'alindi', { f, it, adil });
}
M.kabul = function () { const m = S.aktif; if (!m) return { hata: 'Aktif müşteri yok.' }; return m.niyet === 'al' ? aliciTeklif(m, m.teklif) : saticiTeklif(m, m.ist); };
function ozelIlerle(m) {
  if (!m.ozel) return; const z = D.OZEL.find(x => x.id === m.ozel), s = S.ozel[z.id] = S.ozel[z.id] || { b: 0, g: 0 }; s.b++; s.g = S.gun;
  if (s.b >= z.bolum.length) { ist('ozel'); M.para(z.odul.para, 'diger'); M.itibar(z.odul.itibar); S.bonus[z.odul.bonus] = 1; S.bekOlay.push({ ozel: 1, b: z.ad + ': hikâyenin sonu', m: z.odul.m + ' Ayrıca ' + tl(z.odul.para) + ' kazandın.' }); }
}
function turKaydet(it) { if (!S.tur[it.s]) { S.tur[it.s] = it.nad + 1; enb('m_tur', Object.keys(S.tur).length); } else S.tur[it.s] = Math.max(S.tur[it.s], it.nad + 1); if (it.nad >= 3) bildir('nadir', { it }); }

/* Alıcıyla pazarlık */
function aliciTeklif(m, p) {
  const it = aktifEsya(); if (!it) { S.aktif = null; return { hata: 'Eşya artık yok.' }; }
  if (p > m.teklif) soyle(m, fmt(p) + ' TL’den aşağı olmaz.', 'o');
  const t = m.tavan * (1 + paz() * .012);
  if (p <= m.teklif) return aliciAl(m, it, m.teklif);
  m.tur++; const r = p / t;
  if (r <= 1) { if (R() < .22 + (t - p) / Math.max(1, t - m.teklif) * .6 + paz() * .03 + m.tur * .08) return aliciAl(m, it, p); m.sabir -= 8; m.teklif = yuv(Math.min(p, m.teklif + (Math.min(p, t) - m.teklif) * ar(.35, .65))); }
  else if (r <= 1.3) { m.sabir -= 14; m.teklif = yuv(m.teklif + (t - m.teklif) * ar(.25, .55)); }
  else { m.sabir -= 30; m.kizgin = r > 1.7 ? 1 : 0; m.teklif = yuv(m.teklif + (t - m.teklif) * .12); if (r > 1.7) soyle(m, sec(D.TEPKI.kizgin)); }
  if (m.sabir <= 0) return kacti(m);
  soyle(m, (m.sabir < 16 ? 'Son teklifim: ' : '') + tepki('aliciKarsi', m.teklif)); return { devam: 1 };
}
function aliciAl(m, it, f) { soyle(m, sec(D.TEPKI.kabul)); const s = sat(it, f, 'vitrin'); ist('pazarlik'); tanit(m, { ne: 'al', f, ad: sab(it).ad, adil: f <= M.deger(it, { talepsiz: 0 }) * 1.15 }); return bitir(m, 'satildi', { f, it, kar: s.kar }); }

/* Sorular ve pazarlık taktikleri */
M.sor = function (ne) {
  const m = S.aktif; if (!m || m.sorulan[ne]) return { hata: 'Bunu zaten sordun.' }; m.sorulan[ne] = 1; ist('soru'); M.tick(2, true);
  const it = aktifEsya(), P = D.MUS[m.tip];
  if (ne === 'gecmis') {
    soyle(m, 'Bu eşyanın geçmişi nedir?', 'o');
    if (m.niyet === 'al') { soyle(m, sec(['Koleksiyonumda tam bunun yeri boş.', 'Bir arkadaşıma hediye edeceğim.', 'Çocukluğumu hatırlattı.'])); m.sabir = Math.min(100, m.sabir + 4); return {}; }
    soyle(m, it.hik); const t = sab(it);
    if (!t.u && m.tip !== 'supheli') { const yalan = it.sahte && m.tip === 'sahtekar' && R() < .55; soyle(m, yalan ? `${t.y2 + tam(5, 25)} yapımı olduğunu söylediler, çok eskidir.` : `${it.yil} yılından olduğunu biliyorum.`); }
    if (m.tip === 'supheli') m.sabir -= 8;
  } else {
    soyle(m, m.niyet === 'al' ? 'Neden bunu arıyorsunuz?' : 'Neden satmak istiyorsunuz?', 'o');
    soyle(m, m.niyet === 'al' ? sec(['Yatırım diyelim.', 'Eşim görürse sevinecek.', 'Uzun zamandır arıyordum.']) : sec(P.neden)); m.nedenBil = 1;
    if (m.tip === 'acil') m.acilBil = 1; if (m.tip === 'supheli') m.sabir -= 8;
  }
  return {};
};
M.taktik = function (k) {
  const m = S.aktif; if (!m) return { hata: 'Aktif müşteri yok.' }; const it = aktifEsya(), al = m.niyet === 'al', P = D.MUS[m.tip];
  if (k === 'kusur') {
    if (al) return { hata: 'Bu taktik yalnızca satın alırken işe yarar.' };
    const l = M.bulgular(it).filter(c => c.y < 0), kalan = l.filter(c => !(m.kusurKul || []).includes(c.arac + c.i));
    if (!kalan.length) { if (l.length) return { hata: 'Bulduğun bütün kusurları gösterdin. Daha fazlasını incele.' }; soyle(m, 'Bunda bir kusur var gibi.', 'o'); soyle(m, sec(D.TEPKI.kusurYok)); m.sabir -= 12; if (m.sabir <= 0) return kacti(m); return {}; }
    const c = kalan[0]; (m.kusurKul = m.kusurKul || []).push(c.arac + c.i); soyle(m, 'Şuna bakın: ' + c.t, 'o');
    const agir = !c.kusur && c.k !== 'kon' || c.k === 'ariza'; m.kusurN = (m.kusurN || 0) + (agir ? 2 : 1); ist('kusur');
    m.ist = yuv(Math.max(gTaban(m), m.ist * (agir ? ar(.7, .84) : ar(.85, .93)))); m.sabir -= 3;
    if (m.tip === 'sahtekar' && agir && R() < .4) { soyle(m, 'Eee... Benim acil bir işim çıktı.'); ist('sahtebul', it.sahte ? 1 : 0); return bitir(m, 'kacti', { m: 'Foyası ortaya çıkınca hızla uzaklaştı.' }); }
    if (m.niyet === 'rehin') { m.iht = yuv(m.iht * .93); soyle(m, 'Anladım... ' + fmt(m.iht) + ' TL de olur.'); } else soyle(m, tepki('kusurVar', m.ist)); return { iyi: 1 };
  }
  if (m.takt[k]) return { hata: 'Bunu bir kez yapabilirsin.' }; m.takt[k] = 1; M.tick(k === 'sohbet' ? 6 : 1, true);
  if (k === 'sohbet') { soyle(m, 'Bir çayımı içer misiniz?', 'o'); if (m.tip === 'sabirsiz' || m.tip === 'supheli') { soyle(m, 'Çay mı? Zamanım yok!'); m.sabir -= 6; } else { soyle(m, sec(D.TEPKI.sohbet)); m.sabir = Math.min(m.sabirMax + 10, m.sabir + 14 + S.ust.bekleme * 2); m.kizgin = 0; } return { iyi: 1 }; }
  const sans = k === 'nakit' ? { acil: .95, sabirsiz: .8, supheli: .8, tuccar: .6, sahtekar: .6 }[m.tip] || .3 : sinir(.62 - P.paz * .5 + paz() * .05 + S.bec.ins * .04, .08, .85);
  soyle(m, k === 'nakit' ? (al ? 'Peşin öderseniz paketi ben yaparım.' : 'Parayı şimdi, peşin sayarım.') : '(Hiçbir şey söylemeden bekliyorsun.)', 'o');
  if (R() < sans) {
    if (m.niyet === 'rehin') { m.tol *= 1.15; soyle(m, 'Peki, bedeli biraz daha esnetebilirim.'); }
    else if (al) { m.teklif = yuv(Math.min(m.tavan, m.teklif * ar(1.05, 1.12))); soyle(m, tepki('aliciKarsi', m.teklif)); }
    else { m.ist = yuv(Math.max(gTaban(m), m.ist * ar(.87, .94))); soyle(m, tepki(k === 'nakit' ? 'nakit' : 'sus', m.ist)); }
    if (k === 'sus') ist('susbasari'); return { iyi: 1 };
  }
  soyle(m, sec(D.TEPKI[k === 'nakit' ? 'nakitYok' : 'susYok'])); m.sabir -= k === 'sus' ? 10 : 2; if (m.sabir <= 0) return kacti(m); return {};
};
M.reddet = function (neden) {
  const m = S.aktif; if (!m) return { hata: 'Aktif müşteri yok.' }; const it = m.it; let msg = 'Kibarca geri çevirdin.';
  if (neden === 'suphe' && it) {
    it.kanaat = it.kanaat || 'sahte';
    if (it.calinti || it.sahte) { ist('supheret'); if (it.sahte) ist('sahtebul'); M.itibar(6); xp(8); msg = it.calinti ? 'Haklıydın: eşyanın kökeni gerçekten şüpheliydi. Çarşı sana teşekkür borçlu.' : 'Haklıydın: eşya özgün değildi. Dikkatin duyuldu.'; }
    else { M.itibar(-2.5); msg = 'Müşteri alındı. Eşyada aslında sorun yoktu.'; }
  } else if (it && it.sahte && it.kanaat === 'sahte') { ist('sahtebul'); xp(4); msg = 'Doğru karar: eşya özgün değildi.'; }
  if (m.ozel) { const s = S.ozel[m.ozel] = S.ozel[m.ozel] || { b: 0, g: 0 }; s.g = S.gun; }
  return bitir(m, 'red', { m: msg });
};

/* ================= Rehin ================= */
M.rehinUcretTavan = (m, gun) => (.06 + gun * .025) * m.tol;
M.rehinTeklif = function (borc, yuzde, gun) {
  const m = S.aktif; if (!m || m.niyet === 'al') return { hata: 'Bu müşteri rehin için gelmedi.' }; borc = Math.round(borc);
  if (!(borc > 0)) return { hata: 'Borç miktarını gir.' }; if (borc > S.nakit) return { hata: 'Kasada bu kadar nakit yok.' }; if (!M.yerVar()) return { hata: 'Rehin eşya için depoda yer yok.' };
  if (m.niyet === 'sat') { if (m.rehinSor === undefined) { m.rehinSor = R() < (m.tip === 'acil' ? .8 : .35) ? 1 : 0; m.iht = yuv(m.taban * .8); m.tol = 1; } if (!m.rehinSor) { soyle(m, 'Rehin bırakmam, satmaya geldim.'); return {}; } }
  const ucret = Math.round(borc * yuzde / 100); soyle(m, `${fmt(borc)} TL borç, ${gun} gün süre, ${fmt(ucret)} TL hizmet bedeli.`, 'o');
  if (borc < m.iht * .9 * (1 - paz() * .012)) { m.sabir -= borc < m.iht * .6 ? 24 : 12; soyle(m, sec(D.TEPKI.rehinAz)); return m.sabir <= 0 ? kacti(m) : {}; }
  if (yuzde / 100 > M.rehinUcretTavan(m, gun)) { m.sabir -= 12; soyle(m, sec(gun <= 3 ? D.TEPKI.rehinKisa.concat(D.TEPKI.rehinPahali) : D.TEPKI.rehinPahali)); return m.sabir <= 0 ? kacti(m) : {}; }
  const it = m.it, v = M.deger(it); soyle(m, sec(D.TEPKI.rehinKabul)); M.para(-borc, 'rehinver');
  it.maliyet = borc; it.yer = 'rehin'; it.alGun = S.gun; S.env.push(it); turKaydet(it);
  const p = it.sahte || it.calinti ? .08 : sinir(.97 - borc / v * .4 - yuzde / 100 * .9 + (m.tip === 'sadik' ? .12 : 0) + (m.tip === 'supheli' ? -.3 : 0), .25, .95);
  S.rehin.push({ id: kimlik(), esya: it.id, ad: m.ad, tip: m.tip, c: m.c, seed: m.seed, yas: m.yas, tan: m.tan || m.id, borc, ucret, son: S.gun + gun, p: +p.toFixed(2), uzat: 0 });
  ist('rehin'); ist('pazarlik'); xp(7); M.itibar(1.2); tanit(m, { ne: 'rehin', f: borc, ad: sab(it).ad, adil: 1 }); ozelIlerle(m);
  return bitir(m, 'rehin', { f: borc, it });
};
function rehinGelsin(r) {
  const it = S.env.find(i => i.id === r.esya); if (!it) return; const uz = !r.uzat && R() < .16;
  const m = { id: kimlik(), tip: r.tip, c: r.c, ad: r.ad, seed: r.seed, yas: r.yas, tan: r.tan, niyet: 'geri', rid: r.id, esId: it.id, uz, tur: 0, soz: [], sorulan: {}, takt: {}, sabir: 80, sabirMax: 80, bek: 9999 };
  soyle(m, uz ? `Bu hafta toparlayamadım. ${sab(it).ad} için iki gün daha verir misiniz? Bedeli ${fmt(Math.round(r.borc * .05))} TL artırırım.` : `Söz verdiğim gibi geldim. ${fmt(r.borc + r.ucret)} TL burada, ${sab(it).ad.toLocaleLowerCase('tr')} hazır mı?`);
  S.mus.push(m); bildir('musteri', { m }); r.geldi = 1;
}
M.rehinBitir = function (k) {
  const m = S.aktif; if (!m || m.niyet !== 'geri') return { hata: 'Rehin sahibi burada değil.' }; const r = S.rehin.find(x => x.id === m.rid), it = S.env.find(i => i.id === r.esya);
  if (k === 'uzat') { r.son += 2; r.ucret += Math.round(r.borc * .05); r.uzat = 1; r.geldi = 0; r.p = Math.min(.95, r.p + .1); M.itibar(3); return bitir(m, 'uzat', { m: 'Süreyi iki gün uzattın. ' + r.ad + ' minnettar.' }); }
  if (k === 'reddet') { rehinDus(r, it); M.itibar(-2); return bitir(m, 'dustu', { m: 'Süre uzatılmadı. Eşya artık senin.' }); }
  rehinOde(r, it); return bitir(m, 'geri', { f: r.borc + r.ucret, kar: r.ucret, it });
};
function rehinOde(r, it) { M.para(r.borc, 'rehinver'); M.para(r.ucret, 'rehin'); S.env.splice(S.env.indexOf(it), 1); S.rehin.splice(S.rehin.indexOf(r), 1); ist('rehiniade'); M.itibar(2.5); xp(5); const t = S.tanidik[r.tan]; if (t) t.iyi++; }
function rehinDus(r, it) { it.yer = 'depo'; S.rehin.splice(S.rehin.indexOf(r), 1); haber(`${r.ad} gelmedi. Rehin süresi dolan ${sab(it).ad} artık satılabilir.`, 'bilgi'); }

/* ================= Satış ================= */
M.KANAL = { vitrin: ['Dükkân vitrini', 'Komisyon yok. Fiyatı sen belirlersin.'], online: ['Çevrimiçi pazar', 'Geniş kitle. 1–3 gün sürer, %10 komisyon.'], koleksiyoncu: ['Koleksiyoncular', 'Nadir ve iyi durumda parçalar için yüksek teklif.'], acik: ['Açık artırma', 'Ertesi gün sonuçlanır, %15 komisyon. Riskli ama yüksek tavan.'], toptan: ['Toptancı', 'Hemen nakit. Değerin yarısından biraz fazlası.'], ozel: ['Özel müşteri', 'Siparişi karşılarsan piyasanın üstünde öder.'] };
M.onlineKom = () => Math.max(.04, .1 - S.bec.tic * .008);
function sat(it, f, kanal, kom) {
  kom = kom || 0; const net = Math.round(f * (1 - kom)); M.para(net, 'satis'); const kar = net - it.maliyet - (it.masraf || 0), i = S.env.indexOf(it); if (i >= 0) S.env.splice(i, 1);
  ist('satis'); ist('s_' + kanal); ist('ciro', net); ist('karTop', kar); enb('m_kar', kar); xp(6 + Math.min(20, Math.round(Math.log10(Math.max(1, kar)) * 3))); uzEkle(sab(it).kat, 3);
  if (it.maliyet > 0) S.gunluk.enKar = Math.max(S.gunluk.enKar, Math.round(kar / it.maliyet * 100));
  if (it.sahte && it.replika) { ist('replika'); M.itibar(1.5); } else if (it.sahte) { S.iade.push({ t: 'iade', ad: sab(it).ad, f, gun: S.gun + tam(1, 3) }); } else M.itibar(1);
  if (it.patina && !it.tamirli && it.bul.katalog0) ist('patinasat');
  kanaatSonuc(it); const z = S.zincir[it.s]; if (z && !z.bitti) delete S.zincir[it.s];
  bildir('satis', { it, f: net, kar, kanal }); return { kar, net };
}
M.listele = function (id, yer, f, replika) {
  const it = S.env.find(i => i.id === id); if (!it || ['rehin', 'muze', 'tamir'].includes(it.yer)) return { hata: 'Bu eşya şu an satışa çıkarılamaz.' };
  if (yer === 'depo') { it.yer = 'depo'; return {}; }
  if (yer === 'vitrin' && it.yer !== 'vitrin' && say(i => i.yer === 'vitrin') >= M.vitrinYer()) return { hata: 'Vitrinde boş yer yok.' };
  if (yer === 'online' && it.yer !== 'online' && say(i => i.yer === 'online') >= M.onlineYer()) return { hata: 'Çevrimiçi ilan sınırına ulaştın.' };
  if (yer === 'vitrin' || yer === 'online') { f = Math.round(f); if (!(f > 0)) return { hata: 'Geçerli bir fiyat gir.' }; it.f = f; }
  if (yer === 'koleksiyoncu') { if (it.iddia < 2) return { hata: 'Koleksiyoncular en az “Nadir” sınıfında parça arıyor.' }; if (it.kon < 45) return { hata: 'Kondisyonu koleksiyoncular için yetersiz.' }; it.tek = 0; it.bekle = tam(60, 240) - S.ust.koleksiyon * 12; }
  if (yer === 'acik') it.bekleGun = S.gun + 1;
  it.replika = !!replika; it.yer = yer; it.listeGun = S.gun; return {};
};
M.toptanTeklif = it => { if (!it.top || it.topGun !== S.gun) { it.top = yuv(M.deger(it) * ar(.54, .64) * (1 + S.bec.tic * .01)); it.topGun = S.gun; } return it.top; };
M.toptanSat = id => { const it = S.env.find(i => i.id === id); if (!it || it.yer === 'rehin' || it.yer === 'muze') return { hata: 'Satılamaz.' }; const f = M.toptanTeklif(it); it.replika = true; const r = sat(it, f, 'toptan'); return { f, kar: r.kar }; };
M.kolKabul = id => { const it = S.env.find(i => i.id === id); if (!it || !it.tek) return { hata: 'Teklif yok.' }; const f = it.tek; const r = sat(it, f, 'koleksiyoncu'); return { f, kar: r.kar }; };
M.kolRed = id => { const it = S.env.find(i => i.id === id); if (it) { it.yer = 'depo'; it.tek = 0; } };
M.siparisUygun = (s, it) => sab(it).kat === s.kat && it.kon >= s.kon && it.yer !== 'rehin' && it.yer !== 'muze' && it.yer !== 'tamir';
M.siparisVer = function (sid, id) {
  const s = S.siparis.find(x => x.id === sid), it = S.env.find(i => i.id === id); if (!s || !it || !M.siparisUygun(s, it)) return { hata: 'Bu eşya siparişe uymuyor.' };
  if (it.sahte) { it.kanaat = 'sahte'; M.itibar(-4); return { hata: 'Müşteri parçayı uzmanına gösterdi: özgün değil. Siparişi almadı.' }; }
  const f = yuv(M.deger(it) * s.car); S.siparis.splice(S.siparis.indexOf(s), 1); const r = sat(it, f, 'ozel'); M.itibar(5); return { f, kar: r.kar };
};
function siparisEkle() { if (S.siparis.length >= 4) return; const c = R() < .5 ? 'e' : 'k'; S.siparis.push({ id: kimlik(), ad: yeniAd(c), c, seed: tam(1, 1e6), kat: sec(Object.keys(D.KAT).filter(k => k !== 'kutu')), kon: sec([30, 45, 60]), car: +ar(1.2, 1.6).toFixed(2), son: S.gun + tam(4, 8) }); }

/* ================= Gizemli kutu ================= */
M.kutuAc = function (id) {
  const it = S.env.find(i => i.id === id); if (!it || sab(it).kat !== 'kutu' || it.yer !== 'depo') return { hata: 'Önce kutuyu depoya al.' };
  const n = R() < .35 ? 2 : 1; if (M.dolu() - 1 + n > M.kapasite()) return { hata: 'İçinden çıkacaklar için yer aç.' };
  const v = sab(it).baz * D.NADIR[it.nad].kat; S.env.splice(S.env.indexOf(it), 1); ist('kutuac'); xp(8);
  const cik = []; for (let i = 0; i < n; i++) { const r = R(), h = r < .42 ? [v * .15, v * .6] : r < .86 ? [v * .7, v * 1.8] : [v * 2.5, v * 6]; const e = M.esyaUret({ hedef: h, sahteP: .04, kat: Object.keys(D.KAT).filter(k => !['kutu', 'mobilya', 'heykel'].includes(k)) }); e.maliyet = Math.round(it.maliyet / n); e.alGun = S.gun; S.env.push(e); turKaydet(e); cik.push(e); }
  return { cik };
};

/* ================= Onarım ================= */
M.tamirBilgi = function (it) {
  const k = D.KAT[sab(it).kat].tamir; if (!k) return null; const T = D.TAMIR[k], e = M.calisanEtki('restorasyon');
  const f = Math.max(12, yuv(M.tahmin(it).orta * T.or * (it.ariza ? 1.5 : 1) * (1 - e * .18))), risk = it.patina && k !== 'elektronik' && k !== 'saat';
  const sans = sinir(.52 + it.rest / 400 + S.ust.atolye * .05 + S.bec.tam * .03 + e * .13 + (S.bonus.tamir ? .06 : 0), .4, .97);
  return { k, ad: T.ad, f, sure: Math.max(30, 130 - S.ust.atolye * 15 - Math.round(e * 25)), sans, risk, riskBil: risk && !!it.bul.katalog0, gerek: it.kon < 88 || it.ariza };
};
M.tamirEt = function (id) {
  const it = S.env.find(i => i.id === id); if (!it || it.yer !== 'depo') return { hata: 'Eşya depoda olmalı.' }; if (!S.ust.atolye) return { hata: 'Önce tamir atölyesini kur.' }; if (it.tamirli) return { hata: 'Bu eşya zaten elden geçti.' };
  const b = M.tamirBilgi(it); if (!b || !b.gerek) return { hata: 'Bu eşyanın onarıma ihtiyacı yok.' }; if (b.f > S.nakit) return { hata: 'Onarım için nakdin yetmiyor.' };
  if (say(i => i.yer === 'tamir') >= 1 + Math.ceil(S.ust.atolye / 2)) return { hata: 'Atölyede boş tezgâh yok.' };
  M.para(-b.f, 'tamir'); it.masraf = (it.masraf || 0) + b.f; it.yer = 'tamir'; it.bekle = b.sure; return { b };
};
function tamirBitir(it) {
  const b = M.tamirBilgi(it); it.yer = 'depo'; it.tamirli = 1; ist('tamir'); let m;
  if (b.risk) { it.vr = +(it.vr * .68).toFixed(3); it.kon = Math.min(96, it.kon + 10); m = `${sab(it).ad} parladı, ama eskime tabakası gitti. Koleksiyoncular bundan hoşlanmayacak.`; haber(m, 'kotu'); }
  else if (R() < b.sans) { const a = Math.round((100 - it.kon) * ar(.4, .75) * (.5 + it.rest / 130)); it.kon = Math.min(97, it.kon + a); it.ariza = 0; delete it.bul.elektronik1; ist('tamiriyi'); m = `${sab(it).ad} onarıldı. Kondisyonu ${a} puan arttı.`; haber(m, 'iyi'); xp(8); }
  else { it.kon = Math.max(5, it.kon - tam(2, 8)); m = `${sab(it).ad} onarımı beklendiği gibi gitmedi.`; haber(m, 'kotu'); }
  const k = it.ip.buyutec.find(c => c.k === 'kon'); k.t = D.KON_METIN.find(x => it.kon >= x[0])[1]; k.y = it.kon < 55 ? -1 : 0;
  if (!it.ariza) { it.ip.buyutec = it.ip.buyutec.map(c => c.k === 'arizaiz' ? Object.assign(c, { t: 'Yenilenmiş parça yerine tam oturuyor.', y: 0, k: 'yenilendi' }) : c); for (const a of ['elektronik', 'mikroskop']) if (it.ip[a]) it.ip[a].forEach(c => { if (c.k === 'ariza') { c.k = 'calisma'; c.t = 'Çalışıyor, ölçümler normal.'; c.y = 1; } }); }
  bildir('tamir', { it, m });
}

/* ================= Geliştirme, araç, çalışan ================= */
M.ustFiyat = k => { const l = S.ust[k] || 0; return yuv(D.UST[k].f * .55 * Math.pow(4.1, l)); };
M.ustAl = function (k) { const l = S.ust[k]; if (l >= 5) return { hata: 'En üst seviyede.' }; const f = M.ustFiyat(k); if (f > S.nakit) return { hata: 'Bunun için ' + tl(f - S.nakit) + ' daha gerekiyor.' }; M.para(-f, 'gelistirme'); S.ust[k]++; ist('gelistirme'); xp(12); M.itibar(3); bildir('gelistirme', { k }); return {}; };
M.ekDepoFiyat = () => yuv(60000 * Math.pow(1.7, S.ust.ek || 0));
M.ekDepoAl = () => { if (S.ust.depo < 5) return { hata: 'Önce depoyu en üst seviyeye çıkar.' }; const f = M.ekDepoFiyat(); if (f > S.nakit) return { hata: 'Nakdin yetmiyor.' }; M.para(-f, 'gelistirme'); S.ust.ek = (S.ust.ek || 0) + 1; return {}; };
M.aracAl = k => { const f = D.ARAC[k].f; if (S.arac[k]) return { hata: 'Zaten sende var.' }; if (f > S.nakit) return { hata: 'Bunun için ' + tl(f - S.nakit) + ' daha gerekiyor.' }; M.para(-f, 'gelistirme'); S.arac[k] = 1; enb('m_arac', Object.keys(S.arac).length); xp(10); return {}; };
M.calisanEtki = rol => { let e = 0; for (const c of S.calisan) if (c.rol === rol) e = Math.max(e, (.5 + c.den * .12) * c.ver); const md = rol !== 'mudur' && S.calisan.some(c => c.rol === 'mudur'); return +(e * (md ? 1.12 : 1)).toFixed(3); };
function adaylar() { S.aday = []; const l = Object.keys(D.IS).sort(() => R() - .5); for (let i = 0; i < 5; i++) { const rol = l[i], c = R() < .5 ? 'e' : 'k', den = tam(1, 5), ver = +ar(.75, 1.25).toFixed(2); S.aday.push({ id: kimlik(), rol, c, ad: yeniAd(c), seed: tam(1, 1e6), yas: 24 + den * 6 + tam(0, 8), den, ver, maas: Math.round(D.IS[rol].maas * (.6 + den * .18) * (.6 + ver * .4) * Math.max(1, Math.pow(S.sv / 5, 1.1))) }); } S.adayGun = S.gun; }
M.iseAl = id => { const a = S.aday.find(x => x.id === id); if (!a) return { hata: 'Aday artık yok.' }; if (S.sv < D.IS[a.rol].sv) return { hata: D.IS[a.rol].sv + '. seviyede açılır.' }; if (S.calisan.some(c => c.rol === a.rol)) return { hata: 'Bu görevde zaten biri var.' }; if (S.nakit < a.maas * 2) return { hata: 'En az iki günlük maaş kadar nakit tut.' }; S.aday.splice(S.aday.indexOf(a), 1); a.gun = S.gun; S.calisan.push(a); ist('isealim'); enb('m_calisan', S.calisan.length); return {}; };
M.isCikar = id => { S.calisan = S.calisan.filter(c => c.id !== id); };
M.adayYenile = () => { const f = Math.max(20, S.sv * 15); if (S.nakit < f) return { hata: 'İlan ücreti ' + tl(f) + '.' }; M.para(-f, 'gider'); adaylar(); return {}; };

/* ================= Açık artırma ================= */
const RAK_AD = ['Bay Orhun', 'Fahriye Hanım', 'Koleksiyoner B.', 'Tüccar Nizam', 'Dr. Serpil', 'Galeri Nova', 'Antikacı Rıza', 'Bayan Elçin', 'Telefondaki alıcı'];
M.KILIT = { acik: 3, depo: 4, sube: 6, muze: 5, calisan: 2 };
function lotUret(n, ozel) { const a = []; for (let i = 0; i < n; i++) { const g = M.guc(), it = M.esyaUret({ hedef: ozel ? [g * .5, g * 2] : [g * .12, g * 1.25], nad: ozel ? 3 : i % 2, sahteP: ozel ? 0 : .07 }); const v = M.deger(it, { sahte: 0 }), ac = [0, 2]; ac.forEach(j => it.bul['buyutec' + j] = 1); a.push({ it, bas: yuv(v * ar(.22, .4)), alt: yuv(v * ar(.6, .82)), ust: yuv(v * ar(1.05, 1.4)), ozel: ozel ? 1 : 0 }); } return a; }
M.acikBasla = function (i) { const l = S.muzayede.lot[i]; if (!l || l.bitti) return { hata: 'Bu parça satıldı.' }; if (S.nakit < l.bas) return { hata: 'Başlangıç fiyatı için nakdin yetmiyor.' }; if (!M.yerVar()) return { hata: 'Kazanırsan koyacak yerin yok.' };
  const v = M.deger(l.it, { sahte: 0 }), rk = RAK_AD.slice().sort(() => R() - .5).slice(0, tam(2, 4)).map(ad => ({ ad, max: v * ar(.42, 1.02) })); S.acikArt = { i, fiyat: l.bas, lider: null, say: 0, max: 0, rk, log: [{ ad: 'Salon', f: l.bas }], bitti: 0, tur: 0 }; return {}; };
M.acikArtis = f => Math.max(1, yuv(f * .06));
M.acikTeklif = function (k) { const a = S.acikArt; if (!a || a.bitti) return { hata: 'Açık artırma bitti.' }; if (a.lider === 'sen') return { hata: 'En yüksek teklif zaten sende.' }; const f = a.lider ? yuv(a.fiyat + M.acikArtis(a.fiyat) * (k || 1)) : yuv(a.fiyat * (1 + ((k || 1) - 1) * .06)); if (f > S.nakit) return { hata: 'Nakdin bu teklife yetmiyor.' }; a.fiyat = f; a.lider = 'sen'; a.say = 0; a.log.unshift({ ad: 'Sen', f }); return {}; };
M.acikMax = v => { if (S.acikArt) S.acikArt.max = Math.min(Math.round(v) || 0, S.nakit); };
/* Her adım yaklaşık bir saniyelik salon turudur. */
M.acikAdim = function () {
  const a = S.acikArt; if (!a || a.bitti) return; a.tur++;
  const f = a.lider ? yuv(a.fiyat + M.acikArtis(a.fiyat)) : a.fiyat, ist_ = a.rk.filter(r => r.ad !== a.lider && r.max >= f);
  if (ist_.length && R() < .62) { const r = sec(ist_), z = R() < .15 && r.max > f * 1.2 ? yuv(f * 1.12) : f; a.fiyat = z; a.lider = r.ad; a.say = 0; a.log.unshift({ ad: r.ad, f: z }); a.log.length = Math.min(a.log.length, 12); }
  else if (a.lider !== 'sen' && a.max >= f && f <= S.nakit) { M.acikTeklif(1); return; }
  else a.say++;
  if (a.say >= (a.lider ? 3 : 5)) {
    a.bitti = 1; const l = S.muzayede.lot[a.i]; l.bitti = a.lider || 'Satılmadı';
    if (a.lider === 'sen') { M.para(-a.fiyat, 'alis'); const it = l.it; it.maliyet = a.fiyat; it.alGun = S.gun; it.yer = 'depo'; S.env.push(it); turKaydet(it); ist('alis'); ist('acikkazan'); xp(12); if (sab(it).u) benzersizAl(it); }
  }
};
M.acikCekil = () => { const a = S.acikArt; if (a && !a.bitti) { if (a.lider === 'sen') return { hata: 'En yüksek teklif sendeyken çekilemezsin.' }; S.muzayede.lot[a.i].bitti = 'Çekildin'; ist('acikcekil'); } S.acikArt = null; M.tick(10, true); return {}; };

/* ================= Depolar ================= */
/* İçerik ilan hazırlanırken belirlenir; fiyat gerçek içeriğe ve kaliteye göre konur. Böylece dış ipuçları güvenilirdir. */
function depoUret() {
  S.depolar = []; const g = M.guc();
  for (let i = 0; i < 3; i++) {
    const tema = sec(Object.keys(D.DEPO_TEMA)), kal = +agirlik({ 0: 34, 1: 40, 2: 26 }), gizli = R() < .17, top = g * ar(.2, .62), n = tam(3, 4 + kal), k = [], pay = Array.from({ length: n }, () => ar(.4, 1.6)), tp = pay.reduce((a, b) => a + b, 0);
    for (const p of pay) { const h = top * p / tp; k.push({ it: M.esyaUret({ hedef: [h * .7, h * 1.3], kat: D.DEPO_TEMA[tema].kat, sahteP: .07 }) }); }
    const v = k.reduce((a, x) => a + M.deger(x.it), 0), f = yuv(Math.max(20, v / [ar(.45, .95), ar(.95, 1.5), ar(1.3, 2.1)][kal]));
    for (const x of k) x.it.maliyet = Math.round(f * M.deger(x.it) / v);
    for (let z = 0; z < 4 - kal; z++) k.push({ cop: sec(D.COP) }); k.sort(() => R() - .5);
    if (gizli) { const it = M.esyaUret({ hedef: [top * .5, top * 1.5], nad: 2, sahteP: 0 }); it.maliyet = 0; k.push({ it, gizli: 1 }); }
    const ip = [sec(D.DEPO_KALITE[kal]), sec(D.DEPO_TEMA[tema].ip)]; if (gizli) ip.push(D.DEPO_GIZLI); else if (S.bonus.depo) ip.push(sec(D.DEPO_KALITE[kal])); if (R() < .25) ip[0] = 'Pencere boyanmış, içerisi seçilmiyor.';
    S.depolar.push({ id: kimlik(), no: tam(11, 98), tema, kal, gizli, f, k, ip: [...new Set(ip)] });
  }
}
M.depoAl = function (id) {
  const d = S.depolar.find(x => x.id === id); if (!d || d.satildi) return { hata: 'Bu depo satıldı.' }; if (S.depoAcik) return { hata: 'Önce açık depoyu boşalt.' }; if (d.f > S.nakit) return { hata: 'Nakdin yetmiyor.' };
  M.para(-d.f, 'depo'); d.satildi = 1; ist('depo'); xp(12); S.depoAcik = { no: d.no, tema: d.tema, k: d.k }; d.k = null; return {};
};
M.depoKutu = i => { const k = S.depoAcik && S.depoAcik.k[i]; if (!k || k.ac) return; k.ac = 1; if (k.gizli) ist('gizlibolme'); if (k.it) turKaydet(k.it); M.tick(5, true); return k; };
M.depoTasi = (i, hurda) => { const k = S.depoAcik && S.depoAcik.k[i]; if (!k || !k.ac || k.bitti) return { hata: 'Önce kutuyu aç.' }; if (k.cop) { k.bitti = 1; M.para(tam(2, 12), 'diger'); return {}; } if (hurda) { k.bitti = 1; const f = yuv(M.deger(k.it) * .5); M.para(f, 'satis'); return { f }; } if (!M.yerVar()) return { hata: 'Depoda yer yok. Hurdacıya verebilir ya da yer açabilirsin.' }; k.bitti = 1; k.it.alGun = S.gun; k.it.yer = 'depo'; S.env.push(k.it); return {}; };
M.depoKapat = () => { if (S.depoAcik && S.depoAcik.k.some(k => k.it && !k.bitti)) return { hata: 'İçeride hâlâ eşya var.' }; S.depoAcik = null; return {}; };

/* ================= Şubeler ================= */
M.subeAc = function (t, c) { const T = D.SUBE[t]; if (S.itibar < T.itb) return { hata: 'En az ' + T.itb + ' itibar gerekiyor.' }; if (S.sube.some(b => b.c === c && b.t === t)) return { hata: 'Bu şehirde aynı türde şuben var.' }; if (T.f > S.nakit) return { hata: 'Sermayen yetmiyor.' }; M.para(-T.f, 'sube'); S.sube.push({ id: kimlik(), t, c, sv: 1, kad: Math.ceil(T.kad / 2), pol: 1, son: 0, top: 0 }); ist('sube'); xp(60); M.itibar(8); return {}; };
M.subeHesap = function (b) {
  const T = D.SUBE[b.t], C = D.SEHIR[b.c], k = b.kad / T.kad, isg = Math.min(1.12, .35 + k * .65 + Math.max(0, k - 1) * .12), pol = [[.86, .8], [1, 1], [1.16, 1.26]][b.pol], md = 1 + M.calisanEtki('mudur') * .12, svc = Math.pow(1.45, b.sv - 1);
  const g = T.g * C.c * C.sev[b.t] * isg * pol[0] * md * svc * (1 + S.itibar / 5000), maas = T.gid * .6 * k * C.gd * svc, kira = T.gid * .4 * C.gd * pol[1] * svc; return { g: Math.round(g), maas: Math.round(maas), kira: Math.round(kira), net: Math.round(g - maas - kira) };
};
M.subeGelFiyat = b => yuv(D.SUBE[b.t].f * .55 * Math.pow(1.5, b.sv - 1));
M.subeGelistir = id => { const b = S.sube.find(x => x.id === id), f = M.subeGelFiyat(b); if (f > S.nakit) return { hata: 'Sermayen yetmiyor.' }; M.para(-f, 'sube'); b.sv++; xp(25); return {}; };
M.subeAyar = (id, k, v) => { const b = S.sube.find(x => x.id === id); if (k === 'kad') b.kad = sinir(v, 1, Math.ceil(D.SUBE[b.t].kad * 1.5)); else b.pol = sinir(v, 0, 2); };
M.subeKapat = id => { const b = S.sube.find(x => x.id === id); M.para(D.SUBE[b.t].f * .5 * (1 + (b.sv - 1) * .25), 'sube'); S.sube = S.sube.filter(x => x !== b); };
M.dunyaSira = () => S.dunya.map(d => ({ ad: d.ad, s: d.s, b: d.b })).concat({ ad: 'Senin şirketin', s: M.servet(), sen: 1 }).sort((a, b) => b.s - a.s);

/* ================= Müze ================= */
M.muzeFiyat = 25000;
M.muzeAc = () => { if (S.sv < M.KILIT.muze) return { hata: M.KILIT.muze + '. seviyede açılır.' }; if (S.nakit < M.muzeFiyat) return { hata: 'Müze için ' + tl(M.muzeFiyat) + ' gerekiyor.' }; M.para(-M.muzeFiyat, 'muze_yatirim'); S.muze.acik = 1; M.itibar(20); xp(60); return {}; };
M.sergiler = b => S.env.filter(i => i.yer === 'muze' && (!b || D.KAT[sab(i).kat].muze === b));
M.muzeYer = b => 6 + (S.muze.gen[b] || 0) * 4;
M.bolumAcik = b => M.sergiler().length >= D.MUZE[b].kosul;
M.sergile = function (id) { const it = S.env.find(i => i.id === id), b = D.KAT[sab(it).kat].muze; if (!S.muze.acik) return { hata: 'Önce müzeyi kur.' }; if (it.yer === 'rehin' || it.yer === 'tamir') return { hata: 'Bu eşya şu an sergilenemez.' }; if (it.iddia < 2 && !sab(it).u) return { hata: 'Müze en az “Nadir” sınıfında eşya kabul ediyor.' }; if (!M.bolumAcik(b)) return { hata: D.MUZE[b].ad + ' bölümü ' + D.MUZE[b].kosul + ' sergiyle açılır.' }; if (M.sergiler(b).length >= M.muzeYer(b)) return { hata: 'Bu bölüm dolu. Genişletebilirsin.' }; it.yer = 'muze'; enb('m_sergi', M.sergiler().length); M.itibar(2 + it.nad); xp(10); return {}; };
M.sergidenAl = id => { if (!M.yerVar()) return { hata: 'Depoda yer yok.' }; S.env.find(i => i.id === id).yer = 'depo'; return {}; };
M.prestijEsya = it => { const u = sab(it).u; return Math.round(Math.pow((it.sahte ? 0 : it.nad) + 1, 1.8) * (it.kon / 60) * (1 + Math.log10(Math.max(10, M.deger(it, { talepsiz: 1 }))) / 2) * (u ? (S.zincir[it.s] && S.zincir[it.s].bitti ? 4 : 2) : 1)); };
M.prestij = () => { let p = 0; for (const b in D.MUZE) { const l = M.sergiler(b), cs = new Set(l.map(i => i.s)).size; p += l.reduce((a, i) => a + M.prestijEsya(i), 0) * (cs >= 5 ? 1.5 : cs >= 3 ? 1.2 : 1); } return Math.round(p); };
M.muzeHesap = () => { const p = M.prestij(), z = Math.round(Math.pow(p, .92) * 1.1 * (1 + S.itibar / 900)), bilet = 4 + Math.floor(Math.pow(p, .55) * .9); return { p, z, bilet, g: z * bilet, gid: Math.round(40 + M.sergiler().length * 9) }; };
M.muzeGenFiyat = b => yuv(12000 * Math.pow(2.1, S.muze.gen[b] || 0));
M.muzeGen = b => { const f = M.muzeGenFiyat(b); if (f > S.nakit) return { hata: 'Nakdin yetmiyor.' }; M.para(-f, 'muze_yatirim'); S.muze.gen[b] = (S.muze.gen[b] || 0) + 1; return {}; };

/* ================= Görev zincirleri ================= */
function benzersizAl(it) { ist('benzersiz'); if (!S.zincir[it.s]) S.zincir[it.s] = { a: 0, gun: S.gun, satis: S.ist.satis || 0, bitti: 0 }; haber(sab(it).ad + ' artık sende. Hikâyesi Görevler ekranında başladı.', 'nadir'); bildir('nadir', { it, u: 1 }); }
M.zincirDurum = function (sid) {
  const z = S.zincir[sid], t = D.SABLON[sid], ad = t.zincir[z.a]; if (!ad) return { son: 1 }; const [tip, v, m] = ad; let ok, ek = '';
  if (tip === 'arac') { ok = !!S.arac[v]; ek = ok ? D.ARAC[v].ad + ' hazır.' : D.ARAC[v].ad + ' gerekiyor.'; } else if (tip === 'para') { ok = S.nakit >= v; ek = 'Maliyet: ' + tl(v); } else if (tip === 'itibar') { ok = S.itibar >= v; ek = `İtibar: ${Math.floor(S.itibar)} / ${v}`; } else if (tip === 'gun') { ok = S.gun - z.gun >= v; ek = ok ? 'Haber geldi.' : `${v - (S.gun - z.gun)} gün kaldı.`; } else if (tip === 'sat') { const s = (S.ist.satis || 0) - z.satis; ok = s >= v; ek = `Satış: ${Math.min(s, v)} / ${v}`; } else if (tip === 'sergi') { const s = M.sergiler().length; ok = s >= v; ek = `Sergi: ${s} / ${v}`; }
  return { m, ok, ek, tip };
};
M.zincirYap = function (sid) { const z = S.zincir[sid], d = M.zincirDurum(sid); if (!d.ok) return { hata: d.ek }; const ad = D.SABLON[sid].zincir[z.a]; if (ad[0] === 'para') M.para(-ad[1], 'gider'); z.a++; z.gun = S.gun; z.satis = S.ist.satis || 0; xp(30); M.itibar(5); if (!D.SABLON[sid].zincir[z.a]) { z.bitti = 1; ist('zincir'); xp(80); } return { m: ad[3] }; };
M.zincirSon = function (sid, k) { const it = S.env.find(i => i.s === sid), z = S.zincir[sid]; if (!it || !z.bitti || z.sec) return { hata: 'Bu eşya artık sende değil.' }; if (k === 'muze') { if (!S.muze.acik) return { hata: 'Önce müzeyi kur.' }; const r = M.sergile(it.id); if (r.hata) return r; z.sec = k; M.itibar(40); return { m: 'Müzenin en değerli köşesinde. Prestiji dört kat sayılacak.' }; } z.sec = k; if (k === 'sat') { const f = yuv(D.SABLON[sid].baz * 3.2); sat(it, f, 'ozel'); return { m: 'Özel alıcıya ' + tl(f) + ' karşılığında satıldı.' }; } S.env.splice(S.env.indexOf(it), 1); M.itibar(120); return { m: 'Ait olduğu yere döndü. Adın uzun süre konuşulacak.' }; };

/* ================= Rakipler ================= */
M.rakipIs = function (i, k) {
  const r = S.rakip[i], s = M.servet(); if (r.kapali) return { hata: 'Bu dükkân artık senin.' };
  if (k === 'kampanya') { const f = Math.max(60, yuv(s * .03)); if (f > S.nakit) return { hata: 'Kampanya bedeli ' + tl(f) + '.' }; M.para(-f, 'gider'); r.guc = Math.max(5, r.guc - tam(6, 14)); S.trafik = { c: Math.max(S.trafik.c, 1.15), g: 2 }; return { m: 'Kampanya tuttu. ' + D.RAKIP[i].ad + ' müşteri kaybetti.' }; }
  if (k === 'dost') { if (r.dost >= 3) return { hata: 'Zaten iyi dostsunuz.' }; const f = Math.max(40, yuv(s * .015)); if (f > S.nakit) return { hata: 'Davet bedeli ' + tl(f) + '.' }; M.para(-f, 'gider'); r.dost++; M.itibar(6); return { m: r.dost >= 3 ? 'Artık birbirinize müşteri yönlendiriyorsunuz.' : 'Yemek güzel geçti. Aranız ısındı.' }; }
  const f = M.rakipFiyat(i); if (f > S.nakit) return { hata: 'Devralma bedeli ' + tl(f) + '.' }; M.para(-f, 'sube'); r.kapali = 1; r.guc = 0; M.itibar(15); return { m: D.RAKIP[i].ad + ' artık senin çatında. Müşterileri sana geliyor.' };
};
M.rakipFiyat = i => yuv(9000 + S.rakip[i].guc * 900 * (i + 1));

/* ================= Olaylar ================= */
const E = {
  get S() { return S; }, R, xp, para: M.para, itibar: M.itibar,
  p: (o, m) => yuv(Math.max(m, Math.min(S.nakit * o * 1.6, M.servet() * o))), ode: n => { if (S.nakit < n) return false; M.para(-n, 'gider'); return true; },
  talep: (k, c, g) => { S.talep[k].ol = c; S.talep[k].og = g; S.talep[k].d = sinir(S.talep[k].d * c, .5, 1.9); }, trafik: (c, g) => { S.trafik = { c, g }; }, musteri: (t, o) => { const m = musteriGelsin(t, o); return m; },
  esya: o => { const it = M.esyaUret({ sablon: o.sablon }); it.alGun = S.gun; S.env.push(it); turKaydet(it); return it; }, rakip: n => S.rakip.forEach(r => { r.guc = Math.max(5, r.guc + n); }), gecikme: n => { S.dk = Math.min(M.GUN - 1, S.dk + n); },
  calisanZam: () => { const c = sec(S.calisan); c.maas = Math.round(c.maas * 1.15); c.ver = +Math.min(1.4, c.ver + .05).toFixed(2); return c.ad + ' kaldı ve daha istekli çalışıyor.'; }, calisanGit: () => { const c = sec(S.calisan); M.isCikar(c.id); return c.ad + ' ekipten ayrıldı.'; },
  hasar: () => { const l = S.env.filter(i => i.yer === 'depo'); if (!l.length) return 'Su yere damladı, zarar gören eşya yok.'; const i = sec(l); i.kon = Math.max(5, i.kon - 15); return sab(i).ad + ' ıslandı, kondisyonu düştü.'; }, ozelMuzayede: () => { S.muzayede.lot = lotUret(2, 1).concat(S.muzayede.lot); },
  enIyiSat: c => { const l = S.env.filter(i => (i.yer === 'depo' || i.yer === 'vitrin') && !i.sahte).sort((a, b) => M.deger(b) - M.deger(a))[0]; if (!l) return 'Koleksiyoncu parçaları inceledi ama özgün bulmadı.'; const f = yuv(M.deger(l) * c); sat(l, f, 'koleksiyoncu'); return `${sab(l).ad}, ${tl(f)} karşılığında satıldı.`; },
  hirsiz: () => { const k = sinir(.3 + S.ust.guvenlik * .14 + M.calisanEtki('guvenlik') * .3, 0, 1); if (R() < k) { M.itibar(4); return 'Kapı dayandı. Güvenlik önlemlerin işe yaradı.'; } const l = S.env.filter(i => ['depo', 'vitrin'].includes(i.yer) && !sab(i).u).sort((a, b) => M.deger(a) - M.deger(b)); if (!l.length) return 'Boş dükkândan bir şey çıkmamış.'; const i = l[Math.floor(l.length / 3)]; S.env.splice(S.env.indexOf(i), 1); return sab(i).ad + ' çalınmış. Güvenliği geliştirmek bu riski azaltır.'; },
  siparis: siparisEkle, takas: () => { const l = S.env.filter(i => i.yer === 'depo' && !sab(i).u), i = sec(l); if (!i) return 'Takasa uygun eşya yok.'; const v = M.deger(i, { sahte: 0 }); S.env.splice(S.env.indexOf(i), 1); const y = M.esyaUret({ hedef: [v * .7, v * 1.7] }); y.maliyet = i.maliyet; y.alGun = S.gun; S.env.push(y); turKaydet(y); return `${sab(i).ad} gitti, ${sab(y).ad} geldi.`; },
  uzman: (n, p) => { for (let i = 0; i < n; i++) uzEkle(sec(Object.keys(D.KAT)), p); }
};
M.E = E;
M.olayFiyat = o => ({ p1: o.p1 && E.p(o.p1[0], o.p1[1]), p2: o.p2 && E.p(o.p2[0], o.p2[1]) });
function olayCikar() {
  const l = D.OLAY.map((o, i) => i).filter(i => !S.sonOlay.includes(i) && (!D.OLAY[i].k || D.OLAY[i].k(S))); if (!l.length) return; const i = sec(l); S.sonOlay.push(i); if (S.sonOlay.length > 22) S.sonOlay.shift(); S.bekOlay.push({ i });
}
M.olayGetir = () => { if (!S.olay && S.bekOlay.length) S.olay = S.bekOlay.shift(); return S.olay; };
M.olayVeri = function (o) {
  if (o.i !== undefined) { const v = D.OLAY[o.i], f = M.olayFiyat(v); return { b: v.b, m: v.m, s: v.s.map(x => x[0].replace('{p1}', tl(f.p1 || 0)).replace('{p2}', tl(f.p2 || 0))) }; }
  if (o.ozel) return { b: o.b, m: o.m, s: ['Teşekkür ederim'] };
  if (o.t === 'iade') return { b: 'İade talebi', m: `Sattığın ${o.ad.toLocaleLowerCase('tr')} özgün çıkmamış. Alıcı ${tl(o.f)} geri istiyor.`, s: ['Özür dile ve parayı iade et (−' + tl(o.f) + ')', 'Kabul etme'] };
  return { b: 'Polis ziyareti', m: `Aldığın ${o.ad.toLocaleLowerCase('tr')} kayıp eşya listesinde çıktı. Memur parçayı geri istiyor.`, s: ['Eşyayı teslim et ve iş birliği yap'] };
};
M.olaySec = function (n) {
  const o = S.olay; if (!o) return ''; S.olay = null;
  if (o.i !== undefined) { ist('olay'); return D.OLAY[o.i].s[n][1](E) || ''; } if (o.ozel) return '';
  if (o.t === 'iade') { if (n === 0) { const od = -M.para(-Math.min(o.f, S.nakit), 'iade'); if (od < o.f) S.borc += o.f - od; M.itibar(1); return 'Hatanı düzelttin. Dürüstlüğün kaybı karşıladı.'; } M.itibar(-Math.min(60, 18 + S.itibar * .05)); return 'Alıcı bunu herkese anlatıyor. İtibarın zarar gördü.'; }
  const it = S.env.find(x => x.id === o.id); if (it) S.env.splice(S.env.indexOf(it), 1); M.itibar(-5); return it ? 'Eşya sahibine dönecek. Kazınmış numara gibi izlere dikkat etmelisin.' : 'Eşya çoktan satılmış. Memur ifadeni alıp gitti.';
};

/* ================= Gün akışı ================= */
function gorevler() { const l = D.GOREV.filter(g => !g.k || g.k(S)).sort(() => R() - .5).slice(0, 3); S.gorev = l.map(g => { const n = tam(g.n[0], g.n[1]); return { id: g.id, m: g.m.replace('{n}', n), n: g.max || n, es: g.max ? n : 0, ist: g.ist, bas: S.ist[g.ist] || 0, al: 0, para: yuv(Math.max(25, M.servet() * .018 * g.o)), itb: Math.round(4 * g.o) }; }); }
M.gorevIler = g => g.ist === 'g_karyuzde' ? (S.gunluk.enKar >= g.es ? 1 : 0) : Math.min(g.n, (S.ist[g.ist] || 0) - g.bas);
M.gorevAl = i => { const g = S.gorev[i]; if (!g || g.al || M.gorevIler(g) < g.n) return { hata: 'Görev henüz tamamlanmadı.' }; g.al = 1; M.para(g.para, 'gorev'); M.itibar(g.itb); xp(15); ist('gorevbit'); return { f: g.para }; };
M.kira = () => Math.round(12 + Object.values(S.ust).reduce((a, b) => a + b, 0) * 7 * Math.max(1, Math.pow(S.sv / 4, 1.2)));
function sabah() {
  S.dk = 0; S.acik = false; S.defter = {}; S.gunluk = { enKar: 0, must: 0, basServet: 0 }; S.sonrakiMus = 3; S.mus = []; gorevler();
  if (!S.aday.length || S.gun - S.adayGun >= 3) adaylar();
  if (S.gun % 2 === 1 || !S.depolar.length) depoUret();
  S.muzayede.lot = lotUret(S.sv >= 6 ? 5 : 4, 0); S.acikArt = null;
  if (R() < .4) siparisEkle(); S.siparis = S.siparis.filter(s => s.son >= S.gun);
  S.olayDk = [tam(60, 260)]; if (R() < .55) S.olayDk.push(tam(300, 540));
  S.gunluk.basServet = M.servet();
  for (const r of S.rehin.filter(r => r.son <= S.gun)) r.gelDk = R() < r.p ? tam(20, 420) : 9999;
  for (const i of S.iade.filter(i => i.gun <= S.gun)) S.bekOlay.push(i); S.iade = S.iade.filter(i => i.gun > S.gun);
  for (const it of S.env.filter(i => i.yer === 'acik' && i.bekleGun <= S.gun)) {
    if (it.sahte && !it.replika) { it.yer = 'depo'; it.kanaat = 'sahte'; haber(`Müzayede evi ${sab(it).ad} parçasını özgün bulmadı ve iade etti.`, 'kotu'); M.itibar(-3); continue; }
    const f = yuv(M.deger(it) * (ar(.62, 1.28) + it.nad * .045 + S.ust.koleksiyon * .015)), r = sat(it, f, 'acik', .15); haber(`Açık artırmada ${sab(it).ad} ${tl(f)} etti. Kârın ${tl(r.kar)}.`, r.kar >= 0 ? 'iyi' : 'kotu');
  }
  if (S.nakit < 70 && !S.env.length && S.gun - S.destekGun >= 2) { S.destekGun = S.gun; M.para(300, 'diger'); S.bekOlay.push({ ozel: 1, b: 'Esnaf dayanışması', m: 'Komşu esnaf zor durumda olduğunu duydu ve aralarında 300 TL topladı. Geri ödemen gerekmiyor.' }); }
}
M.dukkanAc = () => { if (S.acik || S.bitti) return; S.acik = true; bildir('acildi'); };

M.tick = function (dk, zorla) {
  if (!S.acik || (!zorla && (S.aktif || S.olay || S.bitti))) return; dk = Math.min(dk, 30);
  while (dk > 0) { adim(Math.min(1, dk)); dk--; }
  if (S.dk >= M.GUN && !S.aktif && !S.bitti) gunSonu();
  basarimBak();
};
function adim(d) {
  S.dk += d; if (S.dk >= M.GUN) { S.dk = M.GUN; return; }
  S.sonrakiMus -= d;
  if (S.sonrakiMus <= 0 && S.dk < M.GUN - 25) {
    const rk = S.rakip.reduce((a, r) => a + (r.kapali ? -12 : r.dost >= 3 ? r.guc * .15 : r.guc), 0), tr = (1 + S.itibar / 1400 + S.ust.bekleme * .07 + (S.bonus.musteri ? .12 : 0) + S.ust.isik * .02) * S.trafik.c * sinir(1.12 - rk / 1700, .8, 1.15);
    S.sonrakiMus = ar(34, 66) / tr; musteriGelsin();
  }
  for (const m of S.mus.slice()) { if (S.aktif && m.niyet === 'geri') continue; m.bek -= d; if (m.bek <= 0) { S.mus.splice(S.mus.indexOf(m), 1); bildir('gitti', { m }); if (R() < .3) M.itibar(-.5); } }
  for (const r of S.rehin) if (!r.geldi && r.gelDk && S.dk >= r.gelDk && r.gelDk < 999) { r.gelDk = 0; rehinGelsin(r); }
  for (const o of S.olayDk.slice()) if (S.dk >= o) { S.olayDk.splice(S.olayDk.indexOf(o), 1); olayCikar(); }
  const e = M.calisanEtki('satis'), hz = d / M.GUN * (1 + S.ust.isik * .09 + S.bec.tic * .05 + S.itibar / 1800 + e * .55);
  for (const it of S.env.slice()) {
    if (it.yer === 'vitrin' && !(S.aktif && S.aktif.esId === it.id)) { if (R() < satisHizi(it) * hz * .8) { const r = sat(it, it.f, 'vitrin'); haber(`${sab(it).ad} vitrinden ${tl(it.f)} karşılığında satıldı. Kâr: ${tl(r.kar)}.`, r.kar >= 0 ? 'iyi' : 'kotu'); } }
    else if (it.yer === 'online') { if (S.gun > it.listeGun || S.dk > 200) if (R() < satisHizi(it) * d / M.GUN * .62 * (1 + S.bec.tic * .06)) { const k = M.onlineKom(), r = sat(it, it.f, 'online', k); haber(`${sab(it).ad} çevrimiçi pazarda satıldı. Kâr: ${tl(r.kar)}.`, r.kar >= 0 ? 'iyi' : 'kotu'); } }
    else if (it.yer === 'koleksiyoncu' && !it.tek) { it.bekle -= d; if (it.bekle <= 0) { if (it.sahte && R() < .9) { it.yer = 'depo'; it.kanaat = 'sahte'; M.itibar(-3); haber(`Koleksiyoncu, ${sab(it).ad} için “özgün değil” dedi ve geri yolladı.`, 'kotu'); } else { it.tek = yuv(M.deger(it) * (ar(.94, 1.2) + S.ust.koleksiyon * .02)); haber(`${sab(it).ad} için koleksiyoncudan ${tl(it.tek)} teklif geldi.`, 'iyi'); bildir('teklif', { it }); } } }
    else if (it.yer === 'tamir') { it.bekle -= d; if (it.bekle <= 0) tamirBitir(it); }
  }
  const de = M.calisanEtki('depo'); if (de && Math.floor(S.dk) % 60 === 0 && d === 1 && say(i => i.yer === 'vitrin') < M.vitrinYer()) { const it = S.env.find(i => i.yer === 'depo' && i.kanaat !== 'sahte' && !sab(i).u && sab(i).kat !== 'kutu' && !i.sakla && i.alGun < S.gun); if (it) { const t = M.tahmin(it); M.listele(it.id, 'vitrin', Math.max(t.orta, it.maliyet * 1.1)); haber('Depo sorumlusu vitrine koydu: ' + sab(it).ad + '.'); } }
}
M.erkenKapat = () => { if (!S.acik || S.aktif) return; S.dk = M.GUN; gunSonu(); };

function gunSonu() {
  S.aktif = null; S.bitti = 1; const D_ = S.defter;
  for (const r of S.rehin.slice()) if (r.son <= S.gun) { const it = S.env.find(i => i.id === r.esya); if (!it) { S.rehin.splice(S.rehin.indexOf(r), 1); continue; } if (r.geldi) { const m = S.mus.find(x => x.rid === r.id); if (m && m.uz) { r.son += 2; r.uzat = 1; r.geldi = 0; r.ucret += Math.round(r.borc * .05); } else { rehinOde(r, it); haber(`${r.ad} kapanışta borcunu ödedi ve eşyasını aldı.`, 'iyi'); } } else rehinDus(r, it); }
  for (const it of S.env) if (it.yer === 'tamir') { it.bekle -= 100; if (it.bekle <= 0) tamirBitir(it); }
  let gid = M.kira(); const gider = (n, k) => { const o = -M.para(-n, k); if (o < n) S.borc += n - o; }; gider(gid, 'kira');
  const ms = S.calisan.reduce((a, c) => a + c.maas, 0); if (ms) gider(ms, 'maas');
  for (const c of S.calisan) { c.xp = (c.xp || 0) + 1; if (c.xp >= 8 * c.den && c.den < 10) { c.den++; c.xp = 0; haber(c.ad + ' deneyim kazandı.', 'iyi'); } }
  for (const b of S.sube) { const h = M.subeHesap(b), n = Math.round(h.net * ar(.75, 1.25)); b.son = n; b.top += n; if (n >= 0) M.para(n, 'sube_gelir'); else gider(-n, 'sube_gelir'); }
  if (S.muze.acik) { const h = M.muzeHesap(), z = Math.round(h.z * ar(.8, 1.2)); S.muze.sonZ = z; S.muze.ziy += z; ist('ziyaretci', z); M.para(z * h.bilet, 'muze'); gider(h.gid, 'muze'); M.itibar(Math.min(6, h.p / 400)); }
  if (S.borc > 0 && S.nakit > 0) { const o = Math.min(S.borc, S.nakit); M.para(-o, 'borc'); S.borc -= o; }
  for (const k in S.talep) { const t = S.talep[k]; if (t.og > 0) { t.og--; t.d += (1 - t.d) * .05 + ar(-.04, .04); } else t.d += (1 - t.d) * .22 + ar(-.1, .1); t.d = sinir(t.d, .5, 1.9); t.h.push(+t.d.toFixed(2)); if (t.h.length > 14) t.h.shift(); }
  if (S.trafik.g > 0 && --S.trafik.g === 0) S.trafik.c = 1;
  for (const r of S.rakip) if (!r.kapali) r.guc = sinir(r.guc + tam(-4, 5) + (S.itibar > 400 ? -1 : 0), 10, 100);
  for (const d of S.dunya) { d.b = +ar(-.012, .022).toFixed(4); d.s = Math.round(d.s * (1 + d.b)); }
  const sv = M.servet(); enb('m_servet', sv); enb('m_gun', S.gun); enb('m_dunya', 20 - M.dunyaSira().findIndex(x => x.sen)); if (S.itibar > 300) M.itibar(-.6 * (S.itibar - 300) / 400);
  S.sonRapor = { gun: S.gun, defter: Object.assign({}, D_), servet: sv, fark: sv - S.gunluk.basServet, nakit: S.nakit, must: S.gunluk.must, itibar: Math.round(S.itibar) };
  S.rapor.push(S.sonRapor); if (S.rapor.length > 60) S.rapor.shift(); basarimBak(); bildir('gunsonu', S.sonRapor);
}
M.yeniGun = function () { if (!S.bitti) return; S.bitti = 0; S.gun++; sabah(); S.acik = true; bildir('yenigun'); };
function basarimBak() { enb('m_servet', S.nakit); for (const b of D.BASARIM) if (!S.basarim[b[0]] && (S.ist[b[3]] || 0) >= b[4]) { S.basarim[b[0]] = S.gun; M.itibar(3); xp(20); bildir('basarim', { b }); } }
M.gunKazanc = () => { let t = 0; for (const k in S.defter) if (!['alis', 'rehinver', 'gelistirme', 'sube', 'depo', 'muze_yatirim', 'borc'].includes(k)) t += S.defter[k]; return t; };
M.saat = () => { const t = 540 + Math.floor(S.dk); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };

/* ================= Kayıt ================= */
const AN = 'rehin_kayit', kontrol = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
M.paketle = () => { const j = JSON.stringify(S); return kontrol(j) + '|' + j; };
M.coz = function (p) { if (!p || typeof p !== 'string') return null; const i = p.indexOf('|'); if (i < 0) return null; const j = p.slice(i + 1); if (kontrol(j) !== p.slice(0, i)) return null; try { const s = JSON.parse(j); return s && s.v && Array.isArray(s.env) && typeof s.nakit === 'number' ? s : null; } catch (e) { return null; } };
M.kaydet = dep => { try { const p = M.paketle(); dep.setItem(AN, p); return true; } catch (e) { return false; } };
M.yedekle = dep => { try { const b = dep.getItem(AN + '_y1'); if (b) dep.setItem(AN + '_y2', b); dep.setItem(AN + '_y1', M.paketle()); } catch (e) { } };
M.yukle = dep => { for (const k of ['', '_y1', '_y2']) { let p = null; try { p = dep.getItem(AN + k); } catch (e) { } const s = M.coz(p); if (s) { S = s; return k ? 'yedek' : 'ana'; } } return null; };
M.yedekBilgi = dep => ['_y1', '_y2'].map(k => { try { const s = M.coz(dep.getItem(AN + k)); return s && { k, gun: s.gun, nakit: s.nakit }; } catch (e) { return null; } }).filter(Boolean);
M.yedekYukle = (dep, k) => { const s = M.coz(dep.getItem(AN + k)); if (s) { S = s; return true; } return false; };
M.sil = dep => { try { ['', '_y1', '_y2'].forEach(k => dep.removeItem(AN + k)); } catch (e) { } };
M.disaAktar = () => { const p = M.paketle(); return 'REHIN1:' + (typeof btoa !== 'undefined' ? btoa(unescape(encodeURIComponent(p))) : Buffer.from(p).toString('base64')); };
M.iceAktar = k => { try { k = k.trim().replace(/\s+/g, ''); if (!k.startsWith('REHIN1:')) return false; const b = k.slice(7), p = typeof atob !== 'undefined' ? decodeURIComponent(escape(atob(b))) : Buffer.from(b, 'base64').toString(); const s = M.coz(p); if (!s) return false; S = s; return true; } catch (e) { return false; } };

kok.M = M; if (typeof module !== 'undefined') module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
