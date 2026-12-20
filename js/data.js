/* REHİN DÜKKÂNI — veri tabanı. Yeni eşya, olay veya başarım eklemek için bu dosyayı düzenlemek yeterlidir.
   Bütün marka, kişi ve eser adları kurgusaldır. */
(function (kok) {
'use strict';
const D = {};

/* ---------- Nadirlik ---------- */
D.NADIR = [
  { ad: 'Sıradan', renk: '#a9a196', kat: 1 }, { ad: 'Sıra dışı', renk: '#7fb58a', kat: 1.35 },
  { ad: 'Nadir', renk: '#5fa3c9', kat: 2 }, { ad: 'Çok nadir', renk: '#a98bd6', kat: 3.2 },
  { ad: 'Destansı', renk: '#d97fa0', kat: 5.5 }, { ad: 'Efsanevi', renk: '#e6b54a', kat: 10 },
  { ad: 'Benzersiz', renk: '#ff8d5c', kat: 1 }
];

/* ---------- Kategoriler ---------- */
/* aile: ipucu metinlerini belirler; arac: işe yarayan inceleme araçları; tamir: uygun işlem; muze: müze bölümü */
D.KAT = {
  altin: { ad: 'Altın ve gümüş', aile: 'metal', arac: ['buyutec', 'katalog', 'terazi', 'metal'], tamir: 'mucevher', muze: 'mucevher', uzman: 'mucevher' },
  mucevher: { ad: 'Mücevherler', aile: 'tas', arac: ['buyutec', 'katalog', 'terazi', 'mucevher', 'mikroskop'], tamir: 'mucevher', muze: 'mucevher', uzman: 'mucevher' },
  saat: { ad: 'Antika saatler', aile: 'saat', arac: ['buyutec', 'katalog', 'metal', 'mikroskop'], tamir: 'saat', muze: 'antika', uzman: 'antika' },
  telefon: { ad: 'Eski telefonlar', aile: 'elektronik', arac: ['buyutec', 'katalog', 'elektronik'], tamir: 'elektronik', muze: 'teknoloji', uzman: 'elektronik' },
  bilgisayar: { ad: 'Bilgisayarlar', aile: 'elektronik', arac: ['buyutec', 'katalog', 'elektronik'], tamir: 'elektronik', muze: 'teknoloji', uzman: 'elektronik' },
  konsol: { ad: 'Oyun konsolları', aile: 'elektronik', arac: ['buyutec', 'katalog', 'elektronik'], tamir: 'elektronik', muze: 'teknoloji', uzman: 'elektronik' },
  kart: { ad: 'Koleksiyon kartları', aile: 'kagit', arac: ['buyutec', 'katalog', 'uv', 'mikroskop'], tamir: 'antika', muze: 'gizem', uzman: 'antika' },
  oyuncak: { ad: 'Nadir oyuncaklar', aile: 'oyuncak', arac: ['buyutec', 'katalog', 'uv'], tamir: 'antika', muze: 'gizem', uzman: 'antika' },
  para: { ad: 'Eski paralar', aile: 'metal', arac: ['buyutec', 'katalog', 'terazi', 'metal', 'mikroskop'], tamir: 'antika', muze: 'para', uzman: 'mucevher' },
  pul: { ad: 'Pullar', aile: 'kagit', arac: ['buyutec', 'katalog', 'uv', 'mikroskop'], tamir: 'antika', muze: 'para', uzman: 'antika' },
  muzik: { ad: 'Müzik aletleri', aile: 'ahsap', arac: ['buyutec', 'katalog', 'uv'], tamir: 'mobilya', muze: 'sanat', uzman: 'antika' },
  tablo: { ad: 'Tablolar', aile: 'tablo', arac: ['buyutec', 'katalog', 'uv', 'mikroskop'], tamir: 'tablo', muze: 'sanat', uzman: 'antika' },
  heykel: { ad: 'Heykeller', aile: 'heykel', arac: ['buyutec', 'katalog', 'terazi', 'metal'], tamir: 'antika', muze: 'sanat', uzman: 'antika' },
  belge: { ad: 'Tarihi belgeler', aile: 'kagit', arac: ['buyutec', 'katalog', 'uv', 'mikroskop'], tamir: 'antika', muze: 'antika', uzman: 'antika' },
  fosil: { ad: 'Fosiller', aile: 'fosil', arac: ['buyutec', 'katalog', 'uv', 'mikroskop'], tamir: 'antika', muze: 'fosil', uzman: 'antika' },
  kamera: { ad: 'Eski fotoğraf makineleri', aile: 'elektronik', arac: ['buyutec', 'katalog', 'elektronik'], tamir: 'elektronik', muze: 'teknoloji', uzman: 'elektronik' },
  mobilya: { ad: 'Antika mobilyalar', aile: 'ahsap', arac: ['buyutec', 'katalog', 'uv'], tamir: 'mobilya', muze: 'antika', uzman: 'antika' },
  kutu: { ad: 'Gizemli kutular', aile: 'kutu', arac: ['buyutec', 'katalog', 'terazi'], tamir: null, muze: 'gizem', uzman: 'antika' },
  eser: { ad: 'Kurgusal tarihi eserler', aile: 'eser', arac: ['buyutec', 'katalog', 'uv', 'metal', 'mikroskop'], tamir: 'antika', muze: 'gizem', uzman: 'antika' }
};

/* ---------- Eşya türleri ----------
   [kimlik, ad, temel değer (TL), en erken yıl, en geç yıl, çizim, çizim ayarı, malzeme, ağırlık (gram)] */
const T = {
  altin: [
    ['gyuzuk', 'Gümüş Yüzük', 95, 1940, 1995, 'yuzuk', { m: 'gumus' }, 'gumus', 7],
    ['gkutu', 'Gümüş Pudra Kutusu', 280, 1910, 1960, 'tabaka', { m: 'gumus' }, 'gumus', 92],
    ['alyans', 'Altın Alyans', 820, 1930, 1990, 'yuzuk', { m: 'altin', sade: 1 }, 'altin', 5],
    ['gsamdan', 'Gümüş Şamdan', 620, 1870, 1940, 'samdan', { m: 'gumus' }, 'gumus', 410],
    ['azincir', 'Altın Zincir', 1900, 1935, 1995, 'kolye', { m: 'altin', sade: 1 }, 'altin', 14],
    ['abilezik', 'Burma Altın Bilezik', 3100, 1925, 1985, 'bilezik', { m: 'altin' }, 'altin', 22],
    ['kulce', 'Darphane Külçesi', 6200, 1950, 1990, 'kulce', { m: 'altin' }, 'altin', 50],
    ['gkasik', 'Gümüş Kaşık Takımı', 190, 1900, 1965, 'kasik', { m: 'gumus' }, 'gumus', 165]
  ],
  mucevher: [
    ['camkolye', 'Vintaj Taşlı Kolye', 130, 1945, 1980, 'kolye', { m: 'gumus', tas: '#4f86c9' }, 'gumus', 24],
    ['incikupe', 'İnci Küpe Çifti', 360, 1925, 1975, 'kupe', { m: 'altin', tas: '#efe6d8' }, 'altin', 6],
    ['safir', 'Safir Yüzük', 2600, 1900, 1970, 'yuzuk', { m: 'altin', tas: '#2f55b8' }, 'altin', 6],
    ['yakutbros', 'Yakut Broş', 2100, 1890, 1950, 'bros', { m: 'altin', tas: '#b3203a' }, 'altin', 15],
    ['zumrut', 'Zümrüt Kolye', 4800, 1880, 1950, 'kolye', { m: 'altin', tas: '#1f8a58' }, 'altin', 31],
    ['elmas', 'Pırlanta Yüzük', 5600, 1910, 1985, 'yuzuk', { m: 'gumus', tas: '#dff1f7' }, 'altin', 4],
    ['ametist', 'Ametist Bilezik', 540, 1920, 1975, 'bilezik', { m: 'gumus', tas: '#8a55b8' }, 'gumus', 28],
    ['tac', 'Gelin Tacı', 8800, 1870, 1930, 'tac', { m: 'altin', tas: '#dff1f7' }, 'altin', 140]
  ],
  saat: [
    ['calar', 'Çanlı Çalar Saat', 110, 1935, 1975, 'calar', { c: '#7c2f2b' }, 'celik', 420],
    ['kurmali', 'Kurmalı Kol Saati', 340, 1945, 1980, 'kolsaat', { c: '#efe6d2', k: '#5c3a22' }, 'celik', 48],
    ['kosteklig', 'Gümüş Köstekli Saat', 780, 1880, 1935, 'kostek', { m: 'gumus' }, 'gumus', 105],
    ['kostekaltin', 'Altın Köstekli Saat', 3600, 1870, 1930, 'kostek', { m: 'altin' }, 'altin', 98],
    ['somine', 'Şömine Saati', 1150, 1865, 1925, 'somine', { c: '#3b2416' }, 'bronz', 3900],
    ['kronograf', 'Norvik Kronograf', 2900, 1955, 1975, 'kolsaat', { c: '#20242b', k: '#2a2a2a', krono: 1 }, 'celik', 72],
    ['guguk', 'Oymalı Guguklu Saat', 690, 1900, 1960, 'guguk', {}, 'pirinc', 2400],
    ['denizci', 'Gemi Kronometresi', 7400, 1860, 1920, 'denizci', {}, 'pirinc', 3100]
  ],
  telefon: [
    ['cevirmeli', 'Çevirmeli Telefon', 120, 1950, 1978, 'cevirmeli', { c: '#2b2b2c' }, null, 1900],
    ['kirmizitel', 'Kırmızı Makam Telefonu', 410, 1948, 1972, 'cevirmeli', { c: '#9c2420' }, null, 2000],
    ['tugla', 'Tuğla Cep Telefonu', 480, 1986, 1993, 'tugla', { c: '#5b5d5f' }, null, 790],
    ['tuslu', 'Klavyeli Cep Telefonu', 60, 1998, 2005, 'tuslu', { c: '#33506d' }, null, 110],
    ['kapakli', 'Kapaklı Telefon', 85, 2001, 2008, 'kapakli', { c: '#8f9499' }, null, 95],
    ['duvartel', 'Ahşap Duvar Telefonu', 1350, 1898, 1928, 'duvartel', {}, null, 5200]
  ],
  bilgisayar: [
    ['evbil', 'Bozkır Ev Bilgisayarı', 260, 1983, 1990, 'evbil', { c: '#5d7468' }, null, 1800],
    ['kule', 'Kule Kasa Bilgisayar', 75, 1996, 2006, 'kule', { c: '#cdc6b4' }, null, 9500],
    ['tasinir', 'İlk Nesil Dizüstü', 330, 1989, 1997, 'dizustu', { c: '#77756e' }, null, 3300],
    ['monolit', 'Tümleşik Masaüstü', 890, 1984, 1991, 'monolit', { c: '#9a7f5c' }, null, 7800],
    ['delikli', 'Delikli Kart Hesaplayıcısı', 5200, 1935, 1958, 'daktilo', { c: '#3d4a44', hesap: 1 }, null, 14000],
    ['daktilo', 'Mekanik Daktilo', 240, 1925, 1968, 'daktilo', { c: '#24332e' }, null, 7200],
    ['suslu', 'Oyuncu Dizüstüsü', 520, 2012, 2019, 'dizustu', { c: '#26282c', rgb: 1 }, null, 2700]
  ],
  konsol: [
    ['kartuslu', 'Pikselya Kartuşlu Konsol', 190, 1984, 1992, 'konsol', { c: '#b9b4a8', v: '#8c2d2d' }, null, 1300],
    ['elkonsol', 'CepArena El Konsolu', 150, 1990, 1999, 'elkonsol', { c: '#a9aa9a' }, null, 300],
    ['ahsapkonsol', 'Ahşap Kaplama İlk Konsol', 980, 1976, 1982, 'konsol', { c: '#2c2522', ahsap: 1, v: '#c27a2c' }, null, 1700],
    ['disk', 'Orbita Disk Konsolu', 230, 1995, 2002, 'konsol', { c: '#8d9096', disk: 1, v: '#3e6f9c' }, null, 1500],
    ['salonmak', 'Salon Oyun Makinesi', 3400, 1980, 1990, 'salon', {}, null, 92000],
    ['seffaf', 'Şeffaf Kasa El Konsolu', 420, 1997, 2001, 'elkonsol', { c: '#7a5fa8' }, null, 280]
  ],
  kart: [
    ['ejderkart', 'Parlak Ejder Kartı', 210, 1996, 2003, 'kart', { c: '#a83a1e', s: 'ejder' }, null, 2],
    ['sporcu', 'Efsane Golcü Kartı', 160, 1958, 1985, 'kart', { c: '#2c6a46', s: 'sporcu' }, null, 2],
    ['buyucu', 'Ay Büyücüsü Kartı', 580, 1993, 1999, 'kart', { c: '#37367e', s: 'ay' }, null, 2],
    ['ilkbaski', 'İlk Baskı Anka Kartı', 1750, 1993, 1996, 'kart', { c: '#b8862a', s: 'anka' }, null, 2],
    ['cikolata', 'Çikolatadan Çıkan Kart', 45, 1965, 1990, 'kart', { c: '#7b4a2c', s: 'gemi' }, null, 2],
    ['deste', 'Elle Boyanmış İskambil', 860, 1870, 1915, 'deste', {}, null, 110]
  ],
  oyuncak: [
    ['tenearaba', 'Teneke Yarış Arabası', 170, 1935, 1965, 'araba', { c: '#a12c24' }, 'teneke', 320],
    ['ayi', 'Cam Gözlü Oyuncak Ayı', 230, 1915, 1955, 'ayi', { c: '#9b6b3a' }, null, 450],
    ['bebek', 'Porselen Bebek', 640, 1880, 1930, 'bebek', { c: '#6b8fa8' }, null, 700],
    ['robot', 'Kurmalı Teneke Robot', 880, 1950, 1968, 'robot', { c: '#6f7f86' }, 'teneke', 540],
    ['tren', 'Minyatür Lokomotif', 720, 1925, 1960, 'tren', { c: '#23463a' }, 'teneke', 980],
    ['topac', 'Ahşap Topaç', 35, 1930, 1980, 'topac', {}, null, 60],
    ['atlikarinca', 'Müzikli Atlıkarınca', 1450, 1900, 1948, 'karinca', {}, 'pirinc', 2100]
  ],
  para: [
    ['bakirpara', 'Eski Bakır Sikke', 55, 1840, 1910, 'sikke', { m: 'bakir', s: 'ay' }, 'bakir', 11],
    ['gumuspara', 'Gümüş Liman Parası', 290, 1820, 1900, 'sikke', { m: 'gumus', s: 'gemi' }, 'gumus', 24],
    ['altinpara', 'Altın Taç Sikkesi', 2700, 1790, 1890, 'sikke', { m: 'altin', s: 'tac' }, 'altin', 8],
    ['hatalibaski', 'Hatalı Basım Madenî Para', 460, 1955, 1985, 'sikke', { m: 'bakir', s: 'kartal', hata: 1 }, 'bakir', 7],
    ['antiksikke', 'Antik Baykuş Drahmisi', 4100, 300, 480, 'sikke', { m: 'gumus', s: 'baykus', eski: 1 }, 'gumus', 17],
    ['banknot', 'Tedavülden Kalkmış Banknot', 130, 1925, 1965, 'banknot', { c: '#4c6b57' }, null, 1],
    ['madalya', 'Hatıra Madalyası', 180, 1905, 1955, 'madalya', { m: 'bronz' }, 'bronz', 36]
  ],
  pul: [
    ['postapul', 'Damgalı Posta Pulu', 40, 1935, 1975, 'pul', { c: '#8d4a3a', s: 'gemi' }, null, 1],
    ['havapul', 'Uçak Postası Pulu', 190, 1925, 1945, 'pul', { c: '#3a6d92', s: 'ucak' }, null, 1],
    ['terspul', 'Ters Basım Pul', 2400, 1905, 1932, 'pul', { c: '#6b3f7c', s: 'kus', ters: 1 }, null, 1],
    ['pulalbum', 'Pul Albümü', 420, 1945, 1985, 'album', { c: '#5a2d26' }, null, 1350],
    ['ilkpul', 'Dantelsiz İlk Seri Pul', 5100, 1855, 1872, 'pul', { c: '#26241f', s: 'tac', dantelsiz: 1 }, null, 1]
  ],
  muzik: [
    ['keman', 'Usta İşi Keman', 1300, 1840, 1930, 'keman', { c: '#8a3f1c' }, null, 460],
    ['baglama', 'Sedefli Bağlama', 390, 1945, 1985, 'baglama', { c: '#8b5529' }, null, 1100],
    ['gramofon', 'Borulu Gramofon', 1150, 1905, 1935, 'gramofon', {}, 'pirinc', 8200],
    ['akordeon', 'Akordeon', 520, 1930, 1970, 'akordeon', { c: '#7a1f24' }, null, 7600],
    ['trompet', 'Pirinç Trompet', 340, 1935, 1975, 'trompet', {}, 'pirinc', 1080],
    ['egitar', 'Elektro Gitar', 1600, 1956, 1974, 'gitar', { c: '#b04a1c' }, null, 3500],
    ['kaval', 'Oymalı Kaval', 70, 1920, 1980, 'kaval', {}, null, 180],
    ['radyo', 'Lambalı Radyo', 310, 1938, 1962, 'radyo', {}, null, 6400]
  ],
  tablo: [
    ['manzara', 'Göl Kıyısı Manzarası', 290, 1920, 1975, 'tablo', { s: 'manzara' }, null, 2600],
    ['portre', 'Yeşil Şallı Kadın Portresi', 1400, 1850, 1920, 'tablo', { s: 'portre' }, null, 3400],
    ['natur', 'Narlı Natürmort', 620, 1870, 1945, 'tablo', { s: 'natur' }, null, 2400],
    ['deniztab', 'Fırtınada Yelkenli', 2300, 1840, 1905, 'tablo', { s: 'deniz' }, null, 4300],
    ['soyut', 'Geometrik Soyut Kompozisyon', 1900, 1948, 1978, 'tablo', { s: 'soyut' }, null, 3900],
    ['eskiz', 'Karakalem Eskiz', 140, 1930, 1985, 'tablo', { s: 'eskiz' }, null, 700],
    ['gecetab', 'Gece Şehri', 5900, 1895, 1938, 'tablo', { s: 'gece' }, null, 5200]
  ],
  heykel: [
    ['bust', 'Mermer Filozof Büstü', 2200, 1780, 1890, 'bust', { c: '#d9d3c6' }, null, 11000],
    ['bronzat', 'Bronz Şahlanan At', 1650, 1860, 1935, 'at', { m: 'bronz' }, 'bronz', 6400],
    ['biblo', 'Porselen Kuş Biblosu', 85, 1940, 1980, 'biblo', { c: '#5b8fa6' }, null, 310],
    ['dansci', 'Art Deco Dansçı', 1250, 1921, 1938, 'dansci', { m: 'bronz' }, 'bronz', 3700],
    ['ahsapfil', 'Ahşap Oyma Fil', 120, 1935, 1985, 'fil', { c: '#5a3620' }, null, 900],
    ['aslan', 'Taş Aslan Başı', 3900, 1650, 1800, 'aslan', { c: '#a69a84' }, null, 18500]
  ],
  belge: [
    ['mektup', 'Mühürlü Eski Mektup', 110, 1860, 1925, 'mektup', {}, null, 12],
    ['harita', 'El Çizimi Deniz Haritası', 1900, 1690, 1820, 'harita', {}, null, 85],
    ['gazete', 'İlk Sayı Gazete', 160, 1905, 1950, 'gazete', {}, null, 60],
    ['elyazma', 'Tezhipli El Yazması', 4600, 1620, 1790, 'kitap', { c: '#5d2320', tezhip: 1 }, null, 1250],
    ['gunluk', 'Kaptanın Seyir Defteri', 1250, 1830, 1905, 'kitap', { c: '#2e3b44' }, null, 780],
    ['patent', 'Süslü Hisse Senedi', 230, 1885, 1935, 'senet', {}, null, 14]
  ],
  fosil: [
    ['ammonit', 'Ammonit Fosili', 150, 1975, 2015, 'ammonit', { c: '#8f7350' }, null, 640],
    ['trilobit', 'Trilobit Fosili', 310, 1970, 2015, 'trilobit', { c: '#4f463c' }, null, 380],
    ['kehribar', 'Böcekli Kehribar', 720, 1960, 2012, 'kehribar', {}, null, 32],
    ['dis', 'Dev Köpek Balığı Dişi', 560, 1975, 2015, 'dis', {}, null, 290],
    ['yumurta', 'Dinozor Yumurtası', 5400, 1965, 2008, 'yumurta', {}, null, 2900],
    ['balikfosil', 'Taşlaşmış Balık Levhası', 430, 1970, 2014, 'balikfosil', {}, null, 1700]
  ],
  kamera: [
    ['kutukam', 'Kutu Fotoğraf Makinesi', 95, 1925, 1955, 'kutukam', {}, null, 520],
    ['koruklu', 'Körüklü Fotoğraf Makinesi', 460, 1908, 1945, 'koruklu', {}, null, 760],
    ['slr', 'Lumera Refleks Kamera', 380, 1962, 1984, 'slr', { c: '#26272a' }, null, 820],
    ['telemetre', 'Telemetreli Kamera', 1750, 1936, 1960, 'slr', { c: '#8b8f93', tele: 1 }, null, 610],
    ['sipsak', 'Şipşak Kamera', 170, 1974, 1986, 'sipsak', {}, null, 690],
    ['projek', 'Film Gösterme Makinesi', 620, 1930, 1965, 'projektor', {}, null, 6900]
  ],
  mobilya: [
    ['sandalye', 'Hezaren Sandalye', 130, 1900, 1960, 'sandalye', { c: '#7a4a26' }, null, 4200],
    ['sandik', 'Çeyiz Sandığı', 380, 1870, 1945, 'sandik', { c: '#6a3d20' }, null, 21000],
    ['konsolm', 'Aynalı Konsol', 1500, 1850, 1920, 'dolap', { c: '#5b2f18', ayna: 1 }, null, 48000],
    ['yazimasasi', 'Kapaklı Yazı Masası', 1800, 1840, 1915, 'masa', { c: '#6b3a1c' }, null, 52000],
    ['lamba', 'Vitray Masa Lambası', 1250, 1898, 1935, 'vitray', {}, 'bronz', 4100],
    ['berjer', 'Oymalı Berjer', 940, 1865, 1935, 'berjer', { c: '#24473a' }, null, 23000],
    ['varak', 'Altın Varaklı Ayna', 1100, 1845, 1915, 'ayna', {}, null, 9800]
  ],
  kutu: [
    ['kkutu', 'Kilitli Teneke Kutu', 140, 1930, 1980, 'kutu', { c: '#5c6468' }, null, 1400],
    ['mkutu', 'Mühürlü Ahşap Kutu', 480, 1890, 1950, 'kutu', { c: '#5e3a22', ahsap: 1 }, null, 2600],
    ['skutu', 'Şifreli Çelik Kasa', 2600, 1925, 1970, 'kasa', {}, 'celik', 16500],
    ['gkutug', 'Sedef Kakma Bilmece Kutusu', 7200, 1780, 1880, 'kutu', { c: '#2e1a12', sedef: 1 }, null, 1900]
  ],
  eser: [
    ['tablet', 'Kil Tablet', 1300, 1920, 1975, 'tablet', {}, null, 820],
    ['muska', 'Turkuaz Koruyucu Tılsım', 340, 1915, 1970, 'tilsim', {}, 'gumus', 45],
    ['maske', 'Tören Maskesi', 2400, 1900, 1965, 'maske', { m: 'bronz' }, 'bronz', 1900],
    ['kadeh', 'Kabartmalı Kadeh', 3300, 1895, 1960, 'kadeh', { m: 'altin' }, 'gumus', 620],
    ['hancer', 'Kabzası İşlemeli Tören Hançeri', 2900, 1880, 1950, 'hancer', {}, 'celik', 540],
    ['amfora', 'Küçük Amfora', 760, 1905, 1975, 'amfora', {}, null, 2300],
    ['kandil', 'Pişmiş Toprak Kandil', 180, 1925, 1980, 'kandil', {}, null, 210]
  ]
};

/* ---------- Benzersiz eşyalar ve görev zincirleri ---------- */
D.BENZERSIZ = [
  ['u_pusula', 'Kuzeyi Göstermeyen Pusula', 'eser', 4200, 1741, 'pusula', {}, 'pirinc', 260, 1200,
    'İbresi hep aynı yere dönüyor, ama orası kuzey değil.',
    [['arac', 'uv', 'Pusulanın kapağında çıplak gözle görülmeyen bir yazı olabilir. UV lambasıyla incele.', 'Mor ışıkta bir koordinat belirdi: eski tersane.'],
     ['para', 600, 'Tersane bekçisine arşiv ücreti ödeyip 1741 kayıtlarını araştır.', 'Kayıtlarda pusulanın ustası bulundu: kaybolan oğlunu arayan bir kadın denizci.'],
     ['gun', 2, 'Ustanın torunlarından haber bekle.', 'Torunlar mektup yolladı. Pusula, ustanın evini gösteriyormuş.']]],
  ['u_oyun', 'Hiç Yayımlanmamış Oyun Kartuşu', 'konsol', 9500, 1988, 'kartus', {}, null, 120, 3000,
    'Etiketi elle yazılmış: "Son sürüm. Kimseye verme."',
    [['arac', 'elektronik', 'Kartuşun hâlâ çalıştığını elektronik test cihazıyla doğrula.', 'Açılış ekranında tek bir isim var: N. Aksoylu.'],
     ['itibar', 120, 'Yapımcı güvenmediği kimseyle konuşmuyor. İtibarını 120 puana çıkar.', 'N. Aksoylu aradı. Oyunu kız kardeşi için yazmış.'],
     ['para', 1500, 'Kartuşun kopyasını korumaya aldır.', 'Kopya hazır. Artık orijinalin kaderine karar verebilirsin.']]],
  ['u_saat', 'On Üçüncü Saat', 'saat', 24000, 1882, 'denizci', { onuc: 1 }, 'altin', 3400, 8000,
    'Kadranında on üç rakam var ve şaşmadan çalışıyor.',
    [['arac', 'mikroskop', 'Fazladan rakamın sonradan eklenip eklenmediğini mikroskopla incele.', 'Rakam özgün. Altında minik bir anahtar deliği var.'],
     ['gun', 3, 'Çilingirin anahtarı yapmasını bekle.', 'Anahtar döndü; kasanın içinden katlanmış bir nota çıktı.'],
     ['sat', 4, 'Nota, usta bir saat alıcısını tarif ediyor. Dükkânın adını duyurmak için 4 eşya daha sat.', 'Alıcı dükkânın önünde belirdi.']]],
  ['u_tablo', 'Tamamlanmamış Otoportre', 'tablo', 62000, 1899, 'tablo', { s: 'portre', yarim: 1 }, null, 5100, 25000,
    'Yüzün yarısı boş tuval. Ressam neden bıraktı?',
    [['arac', 'uv', 'Boş kalan alanı UV ışığında incele.', 'Boş alanda silinmiş ikinci bir yüz var.'],
     ['para', 9000, 'Arşivcilere ikinci yüzün kimliğini araştırt.', 'Ressamın ikiz kardeşiymiş. Kardeşi dönmeden tabloyu bitirmek istememiş.'],
     ['itibar', 300, 'Büyük galeriler ancak itibarı 300 olan dükkânlarla görüşüyor.', 'Üç galeri birden teklif için sıraya girdi.']]],
  ['u_yumurta', 'Işıldayan Fosil Yumurta', 'fosil', 110000, 1996, 'yumurta', { isik: 1 }, null, 3300, 60000,
    'Karanlıkta çok hafif, ılık bir ışık yayıyor.',
    [['arac', 'mikroskop', 'Işığın kaynağını mikroskopla incele.', 'Işık, kabuğa yerleşmiş eşsiz bir mineralden geliyor.'],
     ['para', 18000, 'Laboratuvar analizi yaptır.', 'Mineral daha önce hiç kaydedilmemiş. Keşfeden olarak dükkânının adı geçiyor.'],
     ['gun', 3, 'Bilimsel raporun yayımlanmasını bekle.', 'Rapor yayımlandı. Telefonun susmuyor.']]],
  ['u_tac', 'Kayıp Gelgit Tacı', 'mucevher', 340000, 1612, 'tac', { m: 'altin', tas: '#2fa7a0', buyuk: 1 }, 'altin', 520, 200000,
    'Efsaneye göre yalnızca deniz çekildiğinde takılırdı.',
    [['arac', 'mucevher', 'Merkezdeki taşı mücevher analiz cihazıyla doğrula.', 'Taş gerçek. Kesimi dört yüzyıl öncesine ait.'],
     ['sergi', 12, 'Taca layık olduğunu göster: müzende 12 eşya sergile.', 'Tarihçiler tacın senin elinde güvende olduğuna karar verdi.'],
     ['para', 60000, 'Özel koruma camı ve sigorta yaptır.', 'Taç artık hazır. Bütün şehir kararını bekliyor.']]],
  ['u_kitap', 'Her Dilde Yazılmış Kitap', 'belge', 780000, 1433, 'kitap', { c: '#1e3a33', tezhip: 1, gizem: 1 }, null, 2100, 600000,
    'Her sayfası başka bir alfabede, ama hepsi aynı cümleyi söylüyor.',
    [['arac', 'uv', 'Cildin içini UV ışığında tara.', 'İç kapakta bir esnaf yemini var: "Alan da veren de gülsün."'],
     ['itibar', 600, 'Yemini taşıyacak kadar saygın ol: itibarını 600 puana çıkar.', 'Esnaf Meclisi seni kitabın bekçisi saydı.'],
     ['gun', 4, 'Son sayfanın çevirisini bekle.', 'Çeviri geldi: "Her eşya, onu anlatan kişi kadar değerlidir."']]],
  ['u_heykel', 'Gülümseyen Aslan', 'heykel', 2100000, 1204, 'aslan', { c: '#c9b27c', gul: 1 }, null, 26000, 1500000,
    'Bilinen bütün aslan heykelleri kükrer. Bu gülüyor.',
    [['arac', 'metal', 'Dişlerdeki parlak maddeyi metal analiz cihazıyla incele.', 'Dişler saf altın; sonradan eklenmemiş.'],
     ['para', 250000, 'Heykelin bulunduğu vadide izinli araştırmayı destekle.', 'Vadideki köyün adı eski dilde "gülen kapı" demekmiş.'],
     ['sergi', 24, 'Müzende 24 eşya sergile.', 'Dünyanın dört yanından müzeler seninle görüşmek istiyor.']]]
];

D.SABLON = {}; D.SABLON_LISTE = [];
for (const k in T) for (const a of T[k]) {
  const o = { id: a[0], ad: a[1], kat: k, baz: a[2], y1: a[3], y2: a[4], ciz: a[5], opt: a[6], malz: a[7], gr: a[8] };
  D.SABLON[o.id] = o; D.SABLON_LISTE.push(o);
}
for (const a of D.BENZERSIZ) D.SABLON[a[0]] = { id: a[0], ad: a[1], kat: a[2], baz: a[3], y1: a[4], y2: a[4], ciz: a[5], opt: a[6], malz: a[7], gr: a[8], u: 1, esik: a[9], hik: a[10], zincir: a[11] };

/* ---------- Geçmiş hikâyeleri ---------- */
D.HIKAYE = {
  altin: ['Anneannem bunu bayramdan bayrama çıkarırdı.', 'Evlilik yıl dönümünde alınmış, kutusu taşınırken kaybolmuş.', 'Kuyumcu olan dayımın ilk işiymiş.'],
  mucevher: ['Büyük halam bir baloda takmış, fotoğrafı bile var.', 'Çekmecenin astarına dikili bulduk.', 'Uzak bir limandan hediye gelmiş.'],
  saat: ['Dedem istasyon şefiydi, trenleri bununla kaldırırdı.', 'Yıllarca aynı duvarda asılı durdu.', 'Ustası her yıl kendi eliyle yağlarmış.'],
  telefon: ['Köyün ilk telefonu buymuş.', 'İlk maaşımla almıştım.', 'Kapanan bir otelin resepsiyonundan kaldı.'],
  bilgisayar: ['İlk programımı bunda yazdım.', 'Bir okulun deposunda unutulmuş.', 'Abim mühendisti, hep kutusunda sakladı.'],
  konsol: ['Mahallenin bütün çocukları bizim eve dolardı.', 'Doğum günü hediyesiydi, çok az oynandı.', 'Kapanan bir oyun salonundan çıkma.'],
  kart: ['Okul yıllarında takas etmiştim.', 'Eski bir ceketin cebinden çıktı.', 'Koleksiyoncu komşum taşınırken bıraktı.'],
  oyuncak: ['Babamın çocukluğundan kalan tek şey.', 'Vitrinde durdu, kimse oynamadı.', 'Kapanan bir oyuncakçıdan almıştık.'],
  para: ['Tarlayı sürerken değil, dedemin çekmecesinde bulduk.', 'Denizci bir akrabamız getirmiş.', 'Eski bir kumbarayı kırınca ortaya çıktı.'],
  pul: ['Babam her mektubun pulunu buharla sökerdi.', 'Postacı amcamın biriktirdiklerinden.', 'Bir kitap arasında düz kalmış.'],
  muzik: ['Dayım düğünlerde bununla çalardı.', 'Konservatuvar sınavına bununla girmiştim.', 'Kapanan bir gazinonun sahnesinden.'],
  tablo: ['Salonumuzda otuz yıl asılı kaldı.', 'Ressam borcuna karşılık dedeme vermiş.', 'Eski konağın tavan arasından çıktı.'],
  heykel: ['Bahçedeydi, kışın içeri aldık.', 'Bir otelin lobisinden kalma.', 'Teyzem yurt dışından kucağında getirmiş.'],
  belge: ['Aile sandığının dibindeydi.', 'Eski bir noterin arşivinden ayrılmış.', 'Kitapçı bir dostum emanet etmişti.'],
  fosil: ['Jeolog hocamın koleksiyonundan, izin belgesi duruyor.', 'Kapanan özel bir müzeden aldım.', 'Dedem mineral fuarından almış.'],
  kamera: ['Düğün fotoğraflarımızı bununla çekmişler.', 'Stüdyosu olan amcamın yedek makinesi.', 'İçinde hâlâ yarım film vardı.'],
  mobilya: ['Konak satılırken payımıza bu düştü.', 'Marangoz dedemin ustasının işi.', 'Taşınıyoruz, yeni eve sığmıyor.'],
  kutu: ['Anahtarı hiç bulunamadı.', 'Dedem "açmayın" derdi, hiç açmadık.', 'Eski bir emanet bürosundan çıktı.'],
  eser: ['Kayıtlı bir koleksiyondan devraldım, evrakı var.', 'Dedem bir antika fuarından almış.', 'Kapanan bir kültür derneğinden kaldı.']
};
D.HIKAYE_SUPHE = ['Şey... bir arkadaştan aldım, adını hatırlamıyorum.', 'Nereden geldiği önemli mi? Eşya ortada işte.', 'Belgesi vardı ama dün kayboldu. Tesadüf.', 'Bunu kimseye göstermeseniz iyi olur.'];

/* ---------- İpucu metinleri ----------
   iyi: özgün eşyada görülür; kotu: sahtede görülür. Oyun bunları asla "sahte" diye etiketlemez. */
D.IPUCU = {
  metal: {
    buyutec: { iyi: ['Kenarlardaki aşınma, elin değeceği yerlerde yoğunlaşmış.', 'Yüzeyde tek renk metal var, çiziklerin içi de aynı tonda.', 'Kabartmaların kenarları keskin ve temiz.'], kotu: ['Derin çiziğin dibinde sarımsı gri, başka renk bir metal görünüyor.', 'Kenar boyunca ince bir döküm birleşme çizgisi uzanıyor.', 'Yüzey, küçük hava kabarcıklarının izleriyle dolu.'] },
    mikroskop: { iyi: ['Metalin akış çizgileri baskıyla uyumlu, radyal dağılmış.'], kotu: ['Yüzey kumlu; akış çizgisi yok, döküm gözenekleri var.'] }
  },
  tas: {
    buyutec: { iyi: ['Taşın içinde doğal, düzensiz ince çizgiler var.', 'Taş yuvası elle sıkılmış, tırnaklar hafifçe farklı.', 'Faset kenarları jilet gibi keskin.'], kotu: ['Taşın içinde yuvarlak hava kabarcıkları görünüyor.', 'Faset kenarları yumuşak ve yuvarlanmış.', 'Taşın arkasında aynalı bir boya tabakası var.'] },
    mucevher: { iyi: ['Isı iletkenliği doğal taş aralığında. Kırılma indisi referansla örtüşüyor.'], kotu: ['Isı iletkenliği cam seviyesinde. Kırılma indisi referansın çok altında.'] },
    mikroskop: { iyi: ['Kristal büyüme çizgileri düz ve açılı.'], kotu: ['Büyüme çizgileri kavisli; akışkan cam dokusuna benziyor.'] }
  },
  saat: {
    buyutec: { iyi: ['Vida başlarında yılların ince izleri var, hepsi aynı yaşta.', 'Kadran yazısı hafif kabarık ve pürüzsüz.', 'Mekanizma köprüsündeki süsleme kesintisiz sürüyor.'], kotu: ['Kadran yazısının kenarları tırtıklı, mürekkep noktalı.', 'Mekanizma, kasaya sonradan yapılmış plastik bir halkayla oturtulmuş.', 'Kadranda iki sözcük farklı yazı tipiyle basılmış.'] },
    mikroskop: { iyi: ['Dişlilerde el eğesinin düzenli izleri görülüyor.'], kotu: ['Dişliler kalıptan çıkma; kenarlarında çapak var.'] }
  },
  elektronik: {
    buyutec: { iyi: ['Kasa birleşim yerleri düzgün, vidalar fabrika boyalı.', 'Etiketin köşeleri doğal biçimde sararmış.', 'Bağlantı uçları eşit aralıklı ve temiz.'], kotu: ['Marka yazısında bir harf eksik basılmış.', 'Kasa iki farklı gri tondaki plastikten birleştirilmiş.', 'Vida yuvalarında yeni tornavida izleri, etikette taze yapışkan var.'] },
    elektronik: { iyi: ['Devre kartı dönemine uygun, bileşen kodları tutarlı.'], kotu: ['İçinden yeni nesil tek yongalı bir taklit kart çıktı.'] }
  },
  kagit: {
    buyutec: { iyi: ['Kâğıt lifleri uzun ve düzensiz, kenarlar doğal sararmış.', 'Mürekkep kâğıdın içine işlemiş.', 'Kenar kesimi dönemin makinesine uygun, hafif pürüzlü.'], kotu: ['Desen, düzenli renkli noktacıklardan oluşuyor; modern baskıya benziyor.', 'Sararma kâğıdın üstünde lekeler hâlinde, çay gibi akmış.', 'Kenarlar lazerle kesilmiş gibi kusursuz ve hafif yanık.'] },
    uv: { iyi: ['Kâğıt UV ışığında mat ve koyu kalıyor.'], kotu: ['Kâğıt UV ışığında parlak mavi ışıyor. Optik beyazlatıcı 1950 sonrası kullanıldı.'] },
    mikroskop: { iyi: ['Mürekkep çizgisi tek parça ve dolgun.'], kotu: ['Mürekkep dört renkli püskürtme noktalarından oluşuyor.'] }
  },
  oyuncak: {
    buyutec: { iyi: ['Boya çatlakları ince ve doğal bir ağ oluşturuyor.', 'Dikiş ve perçinler elde yapılmış, aralıkları biraz farklı.', 'Oyun izleri tekerlek ve tutma yerlerinde toplanmış.'], kotu: ['Boya, perçinlerin üstünden geçiyor; yeni sıkılmış gibi.', 'Altta modern bir geri dönüşüm simgesi silinmeye çalışılmış.', 'Eskitme lekeleri her yerde aynı fırça desenini tekrarlıyor.'] },
    uv: { iyi: ['Boya UV ışığında donuk ve eşit görünüyor.'], kotu: ['Boya UV ışığında yer yer canlı ışıyor; yeni reçine olabilir.'] }
  },
  ahsap: {
    buyutec: { iyi: ['Cila, dokunulan yerlerde yumuşakça incelmiş.', 'Birleşim dişleri elle kesilmiş, küçük farklılıklar var.', 'Ahşap kurumayla hafifçe çekmiş, çatlaklar damar yönünde.'], kotu: ['Kurt delikleri kusursuz yuvarlak ve aynı çapta; matkap ucu gibi.', 'Damar deseni her yirmi santimde kendini tekrarlıyor.', 'Çizikler ve cila aynı yaşta, altından sunta görünüyor.'] },
    uv: { iyi: ['Cila UV ışığında sıcak turuncu ışıyor; doğal gomalak böyle görünür.'], kotu: ['Cila UV ışığında süt mavisi; sentetik vernik böyle görünür.'] }
  },
  tablo: {
    buyutec: { iyi: ['Boya çatlakları tuval dokusunu izliyor.', 'Fırça darbelerinin yüksekliği ışıkta seçiliyor.', 'Tuval çivileri paslanmış, çevresinde izleri var.'], kotu: ['Fırça izi gibi görünen kabartı bütün yüzeyde aynı; jel sürülmüş.', 'Görüntü küçük baskı noktalarından oluşuyor.', 'İmza, çatlakların üzerinden atılmış.'] },
    uv: { iyi: ['Eski vernik yeşilimsi ve eşit ışıyor.'], kotu: ['Vernik ışımıyor; imza ise koyu leke gibi ayrılıyor.'] },
    mikroskop: { iyi: ['Pigment taneleri iri ve düzensiz, elde öğütülmüş.'], kotu: ['Pigment taneleri eş boyda; modern sentetik boya.'] }
  },
  heykel: {
    buyutec: { iyi: ['Oyuklarda keski izleri ve yılların tozu var.', 'Patina çukurlarda koyu, çıkıntılarda açık.', 'Kaidedeki aşınma tek yöne doğru.'], kotu: ['Gövde boyunca kalıp birleşme çizgisi zımparalanmış.', 'Kırık köşeden beyaz alçı ya da reçine görünüyor.', 'Patina tırnakla kazınabilecek kadar yüzeysel.'] }
  },
  fosil: {
    buyutec: { iyi: ['Kabuk dokusu ile taş dokusu birbirine karışarak geçiyor.', 'Büyüme halkaları düzensiz ve doğal.', 'Küçük kırıklar minerallerle dolmuş.'], kotu: ['Gövde ile taş arasında ince bir yapıştırıcı çizgisi var.', 'Yüzeyde hava kabarcığı çukurları görünüyor.', 'İki yanındaki desen birebir ayna görüntüsü.'] },
    uv: { iyi: ['Fosil ile çevre taş UV ışığında farklı, doğal tonlarda.'], kotu: ['Geniş alanlar parlak sarı-yeşil ışıyor; reçine dolgu olabilir.'] },
    mikroskop: { iyi: ['Hücresel doku ve mineral kristalleri seçiliyor.'], kotu: ['Doku yok; düz reçine ve öğütülmüş taş tozu var.'] }
  },
  kutu: {
    buyutec: { iyi: ['Kilit çevresi yıllardır açılmamış, toz tabakası bozulmamış.', 'Menteşelerin pası eşit.', 'Mühür tek parça ve sağlam.'], kotu: ['Kilit çevresinde yeni zorlanma çizikleri var.', 'Mühür kırılıp yeniden eritilmiş.', 'Menteşe vidaları yepyeni.'] }
  },
  eser: {
    buyutec: { iyi: ['Oyma izleri el aletiyle, derinlikleri değişken.', 'Toprak kalıntısı gözeneklerin içine işlemiş.', 'Aşınma, desenin en çıkıntılı yerlerinde.'], kotu: ['Desen çizgileri eş derinlikte; makineyle oyulmuş gibi.', 'Toprak yüzeye yapıştırıcıyla tutturulmuş.', 'Tabanda silinmiş bir hediyelik eşya damgası seçiliyor.'] },
    uv: { iyi: ['Yüzey UV ışığında doğal ve lekeli.'], kotu: ['Çatlak boyunca beyaz ışıyan yapıştırıcı var.'] },
    mikroskop: { iyi: ['Yüzeyde yavaş oluşmuş mineral kabuğu var.'], kotu: ['Mineral kabuğu yok; altında zımpara izleri var.'] }
  }
};
D.KON_METIN = [[92, 'Neredeyse kusursuz; kullanım izi yok denecek kadar az.'], [75, 'Hafif kullanım izleri ve birkaç ince çizik var.'], [55, 'Belirgin çizikler ve yer yer aşınma var.'], [35, 'Derin aşınmalar, küçük eksikler göze çarpıyor.'], [0, 'Ağır hasarlı; kırık ve eksik parçalar var.']];
D.ONARIM = ['Eski bir onarım izi var; özenle kapatılmış.', 'Bir parça sonradan değiştirilmiş, rengi hafif farklı.', 'İnce bir çatlak yapıştırılmış.'];
D.ARIZA_IZ = { elektronik: ['Pil yuvasında yeşilimsi akma izi var.', 'Havalandırma deliklerinden hafif yanık kokusu geliyor.', 'Güç girişinin çevresi kararmış.'], saat: ['Kurma kolu boşa dönüyor.', 'Mekanizmadan düzensiz bir tıkırtı geliyor.', 'Dişlilerin arasında pas tozu birikmiş.'] };
D.CALINTI_IZ = ['Seri numarasının olduğu yer taze biçimde kazınmış.', 'Altında sökülmüş bir demirbaş etiketinin yapışkanı duruyor.', 'İç yüzüne başka birinin adı kazınmış, üzeri çizilmiş.'];
D.METAL = { altin: ['Altın %75, gümüş %13, bakır %12.', 'Yüzey altın; çekirdek %91 pirinç.'], gumus: ['Gümüş %92, bakır %8.', 'Nikel %64, çinko %22; gümüş yalnızca yüzeyde.'], bronz: ['Bakır %88, kalay %11.', 'Çinko %93; üzerinde bronz renkli boya.'], pirinc: ['Bakır %68, çinko %31.', 'Demir %96; üzerinde ince pirinç kaplama.'], celik: ['Demir %97, karbon ve krom izleri; dönemine uygun.', 'Modern krom-nikel alaşımı; belirtilen dönemde yoktu.'], bakir: ['Bakır %97, kalay izleri.', 'Çinko %90; üzerinde bakır kaplama.'], teneke: ['Kalay kaplı demir.', 'Alüminyum alaşımı.'] };
D.METAL_AD = { altin: 'altın', gumus: 'gümüş', bronz: 'bronz', pirinc: 'pirinç', celik: 'çelik', bakir: 'bakır', teneke: 'teneke' };

/* ---------- Araçlar ---------- */
D.ARAC = {
  buyutec: { ad: 'Büyüteç', f: 0, dk: 4, m: 'Damga, çizik ve onarım izlerini gösterir.' },
  katalog: { ad: 'Antika katalogları', f: 0, dk: 5, m: 'Üretim yılını, damga biçimini, ağırlığı ve nadirlik sınıfını verir.' },
  terazi: { ad: 'Hassas terazi', f: 260, dk: 2, m: 'Ağırlığı ölçer. Katalogla karşılaştır.' },
  uv: { ad: 'UV lambası', f: 480, dk: 3, m: 'Kâğıt, vernik ve yapıştırıcıdaki modern maddeleri gösterir.' },
  elektronik: { ad: 'Elektronik test cihazı', f: 900, dk: 6, m: 'Cihazın çalışıp çalışmadığını ve iç devreyi gösterir.' },
  metal: { ad: 'Metal analiz cihazı', f: 2200, dk: 4, m: 'Alaşım oranlarını verir.' },
  mucevher: { ad: 'Mücevher analiz cihazı', f: 4500, dk: 5, m: 'Taşın ısı iletkenliğini ve kırılma indisini ölçer.' },
  mikroskop: { ad: 'Mikroskop', f: 7500, dk: 7, m: 'Baskı, pigment ve metal dokusunu gösterir.' },
  ekspertiz: { ad: 'Profesyonel ekspertiz sistemi', f: 28000, dk: 12, m: 'Bütün bulguları birleştirip bir olasılık verir. Kesin sonuç değildir.' }
};

/* ---------- Müşteri türleri ----------
   sabir, bilgi (0-1), taban (kabul edebileceği oran), istek (açılış fiyatı çarpanı), guven, paz (pazarlık gücü), alici (alırken ödeyebileceği oran) */
D.MUS = {
  acil: { ad: 'Acil paraya ihtiyacı olan', ag: 14, sabir: 55, bilgi: .55, taban: [.36, .52], istek: [.75, .98], guven: .85, paz: .25, alici: [.85, 1], izlenim: 'Elleri titriyor, gözü kasada.',
    selam: ['Selam usta, acelem var. Bu akşama para lazım.', 'Kira günü geldi çattı. Bir bakar mısınız?', 'Çok düşünmeye vaktim yok, adil bir fiyat verin yeter.'], neden: ['Hastane masrafı çıktı, bekleyemem.', 'Ev sahibi kapıda bekliyor.', 'Arabam bozuldu, işe gidemiyorum.'] },
  koleksiyoncu: { ad: 'Deneyimli koleksiyoncu', ag: 9, sabir: 75, bilgi: .95, taban: [.68, .82], istek: [1.02, 1.2], guven: .95, paz: .65, alici: [1, 1.28], izlenim: 'Eşyayı eldivenle tutuyor, terimleri doğru kullanıyor.',
    selam: ['İyi günler. Koleksiyonumu sadeleştiriyorum.', 'Parçanın değerini biliyorum, boşuna yormayalım birbirimizi.', 'Dükkânınızı duydum. Bakalım gözünüz iyi mi.'], neden: ['Daha iyi bir örneğini buldum, yer açıyorum.', 'Koleksiyonumun yönünü değiştiriyorum.'] },
  tuccar: { ad: 'Profesyonel tüccar', ag: 9, sabir: 60, bilgi: .9, taban: [.58, .72], istek: [.98, 1.22], guven: .75, paz: .8, alici: [.72, .9], izlenim: 'Konuşurken kafasından hesap yapıyor.',
    selam: ['Toplu çalışırım, hızlı karar veririm. Rakamınızı söyleyin.', 'İkimiz de kazanalım. Bu parça elinizde durmaz.', 'Piyasayı iki yandan da biliyorum.'], neden: ['Nakit döndürmem lazım, bu kadar basit.', 'Başka bir parti mal geldi, yer açıyorum.'] },
  bilmeyen: { ad: 'Eşyanın değerini bilmeyen', ag: 13, sabir: 70, bilgi: .2, taban: [.35, .6], istek: [.6, 1.35], guven: .9, paz: .2, alici: [.9, 1.15], izlenim: 'Eşyayı ters tutuyor, size soru soruyor.',
    selam: ['Merhaba, bunu tavan arasında bulduk. İşe yarar mı?', 'Ben anlamam bu işlerden, siz ne dersiniz?', 'Atacaktım, komşum "bir göster" dedi.'], neden: ['Evde yer kaplıyor.', 'Kimden kaldığını bile bilmiyorum.'] },
  sabirsiz: { ad: 'Sabırsız', ag: 10, sabir: 34, bilgi: .6, taban: [.48, .64], istek: [.9, 1.12], guven: .8, paz: .4, alici: [.95, 1.12], izlenim: 'Ayağını yere vuruyor, saatine bakıyor.',
    selam: ['Hadi, çabuk olalım. Arabam yanlış yerde.', 'Beş dakikam var. Alıyor musunuz?', 'Uzun pazarlık sevmem.'], neden: ['Uğraşmak istemiyorum, o kadar.', 'Sebep mi lazım? Satıyorum işte.'] },
  zengin: { ad: 'Zengin', ag: 7, sabir: 65, bilgi: .6, taban: [.55, .78], istek: [1.05, 1.3], guven: .9, paz: .35, alici: [1.1, 1.45], izlenim: 'Paltosu tek başına dükkân kirasından pahalı.',
    selam: ['Yazlıkta fazlalık yapıyordu, bakın isterseniz.', 'Para mühim değil ama hafife alınmayı sevmem.', 'Şoförüm bekliyor. Dinliyorum.'], neden: ['Yeni dekorasyona uymadı.', 'Aynısından üç tane var.'] },
  supheli: { ad: 'Şüpheli', ag: 6, sabir: 45, bilgi: .5, taban: [.22, .38], istek: [.5, .75], guven: .3, paz: .4, alici: [.8, 1], izlenim: 'Sürekli kapıya bakıyor, kimlik sorulmasından hoşlanmıyor.',
    selam: ['Kısa keselim. Nakit mi?', 'Soru sormayan dükkân burası mı?', 'Bunu bugün elden çıkarmam lazım.'], neden: ['Sana ne sebebinden?', 'Bir arkadaş için satıyorum diyelim.'] },
  sahtekar: { ad: 'Sahtekâr', ag: 8, sabir: 58, bilgi: .9, taban: [.2, .34], istek: [.75, 1.05], guven: .12, paz: .7, alici: [.8, .95], izlenim: 'Fazla gülümsüyor, cümlesi ezberlenmiş gibi.',
    selam: ['Gözünüz aydın! Böyle parça on yılda bir gelir.', 'Uzmanlar görünce ağladı, inanın.', 'Size özel fiyat. Başkasına göstermedim bile.'], neden: ['Yurt dışına taşınıyorum, hepsi bu.', 'Değerini bilen birine gitsin istedim.'] },
  inatci: { ad: 'İnatçı pazarlıkçı', ag: 9, sabir: 88, bilgi: .7, taban: [.56, .7], istek: [1.2, 1.5], guven: .85, paz: .95, alici: [.85, 1.02], izlenim: 'Sandalyeyi çekip oturdu. Uzun sürecek.',
    selam: ['Otuz yıl pazarda tezgâh açtım, ona göre.', 'İlk fiyat pazarlık içindir, başlayalım.', 'Çayı söyleyin, konuşuruz.'], neden: ['Satmasam da olur. Fiyata bakar.', 'Keyfimden satıyorum.'] },
  unlu: { ad: 'Ünlü koleksiyoncu', ag: 3, sabir: 70, bilgi: 1, taban: [.7, .84], istek: [1.05, 1.22], guven: 1, paz: .6, alici: [1.2, 1.6], izlenim: 'Dışarıda fısıldaşan bir kalabalık var.',
    selam: ['Adınız çevrelerde geçiyor. Merak ettim.', 'Koleksiyonumdan çıkan her parça bir hikâyedir.', 'Fotoğraf yok lütfen. İşe bakalım.'], neden: ['Yeni bir salon açıyorum, finansmanı bununla olacak.', 'Bu parçanın yeni bir sahibi hak ettiğini düşünüyorum.'] },
  sadik: { ad: 'Sadık', ag: 8, sabir: 85, bilgi: .6, taban: [.46, .6], istek: [.85, 1.02], guven: .98, paz: .3, alici: [1, 1.15], izlenim: 'Sizi adınızla selamlıyor.',
    selam: ['Hayırlı işler! Önce size getirdim.', 'Geçen seferki gibi anlaşırız, değil mi?', 'Sizden başkasına gitmem.'], neden: ['Size güveniyorum, gerisi bahane.', 'Torunun okul taksiti var.'] },
  gizemli: { ad: 'Gizemli', ag: 4, sabir: 66, bilgi: .85, taban: [.4, .75], istek: [.7, 1.4], guven: .7, paz: .5, alici: [.9, 1.5], izlenim: 'Geldiğini kapı zili bile duymadı.',
    selam: ['Bu eşya sizi seçti. Ben yalnızca taşıyorum.', 'Kaç para ettiğini değil, neden burada olduğunu sorun.', 'Saat tam üçte gelmemi söylemişlerdi.'], neden: ['Artık bende kalamaz.', 'Sebebini siz bulacaksınız.'] }
};
D.TEPKI = {
  kabul: ['Tamam, hayırlı olsun.', 'Anlaştık.', 'El sıkışalım.', 'Peki, sizin dediğiniz olsun.'],
  karsi: ['O kadar inemem. {f} diyelim.', 'Biraz daha çıkın. {f} olur.', '{f}. Bundan sonrası zor.', 'Gelin {f} TL’de buluşalım.', 'Bana da yazık. {f} yeter.'],
  son: ['Son sözüm {f}. Alırsan al.', '{f}, bir kuruş aşağı olmaz.'],
  kizgin: ['Dalga mı geçiyorsunuz?', 'Bu fiyata kutusunu bile vermem!', 'Ayıp oluyor ama.', 'Beni ne sandınız?'],
  ayril: ['Vaktimi harcadınız. İyi günler!', 'Başka dükkân mı yok!', 'Buradan iş çıkmaz.'],
  kusurVar: ['Haklısınız, onu ben de fark etmiştim... {f} olsun.', 'Gözünüz keskinmiş. {f} diyelim.'],
  kusurYok: ['Nesi varmış? Gösterin bakalım.', 'Boş laf bunlar, kusur filan yok.'],
  sohbet: ['Sağ olun, çayınız güzelmiş.', 'Bak bunu sevdim, iyi insansınız.', 'Eskiden dükkânlar hep böyleydi.'],
  nakit: ['Peşin mi? O zaman {f} olur.', 'Nakit iyidir. {f} diyelim.'],
  nakitYok: ['Zaten peşin olacaktı, farkı ne?'],
  sus: ['...Peki, {f}. Öyle bakmayın.', 'Sessizliğiniz pahalıya patladı. {f}.'],
  susYok: ['Bakışmaya mı geldik?', 'Dilinizi mi yuttunuz?'],
  aliciKarsi: ['{f} veririm.', 'Cebimden {f} çıkar.', '{f} desek, paket yapsanız?'],
  rehinAz: ['Bu para işimi görmez. Biraz artırın.', 'En az biraz daha lazım.'],
  rehinPahali: ['Hizmet bedeli çok yüksek, ödeyemem.', 'Bu bedelle altından kalkamam.'],
  rehinKisa: ['Bu kadar kısa sürede toparlayamam.'],
  rehinKabul: ['Anlaştık. Eşyama iyi bakın, geri geleceğim.', 'Allah razı olsun. Süresinde buradayım.']
};
D.ISIM = {
  e: ['Kenan', 'Orhan', 'Selim', 'Tarık', 'Levent', 'Haluk', 'Cevdet', 'Emre', 'Barış', 'Yavuz', 'Ferit', 'Nihat', 'Onur', 'Rıfat', 'Sinan', 'Turgut', 'Volkan', 'Ziya', 'Arda', 'Burhan', 'Doruk', 'Ekrem', 'Hulusi', 'İlhan', 'Kaya', 'Mahir', 'Necati', 'Poyraz'],
  k: ['Ayla', 'Belgin', 'Ceren', 'Defne', 'Emel', 'Feride', 'Gönül', 'Hale', 'İnci', 'Jale', 'Leyla', 'Meral', 'Nermin', 'Oya', 'Perihan', 'Reyhan', 'Sevim', 'Tülin', 'Ülkü', 'Vildan', 'Yasemin', 'Zehra', 'Suna', 'Melis', 'Nazlı', 'Pelin'],
  s: ['Akçay', 'Balaban', 'Çınarlı', 'Demirel', 'Erguvan', 'Fındıklı', 'Göksu', 'Hanoğlu', 'Ilgaz', 'Karaca', 'Laçin', 'Menteş', 'Nalbant', 'Ocaklı', 'Pınarbaşı', 'Savran', 'Taşkın', 'Uluçay', 'Varol', 'Yalın', 'Zeybek', 'Koru', 'Tunalı', 'Saraç']
};

/* ---------- Özel müşteri hikâyeleri ---------- */
D.OZEL = [
  { id: 'nur', ad: 'Nuriye Hanım', c: 'k', yas: 72, tip: 'sadik', kat: 'mobilya', bolum: ['Kocamın atölyesinden kalanları birer birer getiriyorum. Önce en değersizinden başladım ki sizi tanıyayım.', 'Geçen seferki parçayı düzgün anlattınız bana. Bu, atölyenin ikinci işi.', 'Bu sandalyeyi bana evlenme teklif ederken yapmıştı. Ama siz iyi bakarsınız.', 'Atölyenin anahtarını size bırakıyorum. Kalan tezgâh aletlerini hak eden sizsiniz.'], odul: { arac: 1, para: 900, itibar: 40, m: 'Nuriye Hanım atölye aletlerini bağışladı: onarımların başarı şansı kalıcı olarak arttı.' , bonus: 'tamir' } },
  { id: 'kap', ad: 'Kaptan Rüstem', c: 'e', yas: 64, tip: 'gizemli', kat: 'belge', bolum: ['Denizde kırk yıl. Şimdi karada bir sandık dolusu kâğıtla kaldım.', 'Haritalardan biri yalan söylüyor, hangisi olduğunu bulamadım.', 'O yalan haritadaki adayı buldum. Haritada değil, rüyamda.', 'Artık denize dönüyorum. Rotayı size bırakıyorum, belki siz çözersiniz.'], odul: { para: 2500, itibar: 50, m: 'Kaptanın rotası sayesinde depo ilanlarında fazladan bir ipucu göreceksin.', bonus: 'depo' } },
  { id: 'mel', ad: 'Küçük Melih', c: 'e', yas: 19, tip: 'bilmeyen', kat: 'kart', bolum: ['Abi, harçlığım için satıyorum. Bunlar para eder mi?', 'Geçen sefer öğrettiklerinizi uyguladım, bakın bunu pazardan buldum!', 'Artık sahtesini ayırt edebiliyorum. Bu gerçek, eminim.', 'Kendi tezgâhımı açtım! İlk kazancımın bir kısmı sizin hakkınız.'], odul: { para: 1800, itibar: 60, m: 'Melih her gün seni anlatıyor: dükkâna daha çok müşteri gelecek.', bonus: 'musteri' } },
  { id: 'vic', ad: 'Madam Viktorya', c: 'k', yas: 58, tip: 'zengin', kat: 'mucevher', bolum: ['Bu kolyeyi satmıyorum aslında. Sizi sınıyorum.', 'Sınavı geçmişsiniz sayalım. Bu kez ciddiyim.', 'Kız kardeşim aynı broşun eşini takıyordu. Onu hiç bulamadık.', 'Broşun eşini vitrininizin önünden geçen bir kadında gördüm. Kardeşimmiş. Size borçluyum.'], odul: { para: 12000, itibar: 90, m: 'Madam Viktorya zengin çevresine seni tavsiye etti.', bonus: 'zengin' } },
  { id: 'sel', ad: 'Saatçi Selahattin', c: 'e', yas: 69, tip: 'inatci', kat: 'saat', bolum: ['Gençler saatten anlamıyor. Siz anlar mısınız, görelim.', 'Fena değilsiniz. Bu sefer daha zorunu getirdim.', 'Gözlerim artık ince işi görmüyor. Bunu son kez ben kurdum.', 'Çırağım olmadı hiç. Defterimi size bırakıyorum.'], odul: { para: 3000, itibar: 50, m: 'Selahattin Usta’nın defteri pazarlık gücünü kalıcı olarak artırdı.', bonus: 'pazarlik' } }
];

/* ---------- Beceriler ---------- */
D.BECERI = {
  paz: { ad: 'Pazarlık', m: 'Müşteriler tekliflerine daha kolay yaklaşır.' },
  ins: { ad: 'İnsan sarrafı', m: 'Müşterinin sabrını, türünü ve bilgisini okursun.' },
  goz: { ad: 'Keskin göz', m: 'Değer tahminlerin daralır.' },
  tic: { ad: 'Ticaret', m: 'Satışlar hızlanır, komisyonlar düşer.' },
  tam: { ad: 'El işçiliği', m: 'Onarımların başarı şansı artar.' },
  say: { ad: 'Saygınlık', m: 'Kazandığın itibar artar.' }
};

/* ---------- Dükkân geliştirmeleri ---------- */
D.UST = {
  tezgah: { ad: 'Tezgâh', f: 300, m: 'Müşterilerin başlangıç sabrı artar.', s: ['Eski ve çizik', 'Cilalı çam', 'Ceviz', 'Mermer tablalı', 'Pirinç işlemeli', 'Usta işi maun'] },
  vitrin: { ad: 'Vitrinler', f: 350, m: 'Her seviye 3 vitrin yeri ekler.', s: ['Tek raf', 'Camlı dolap', 'Işıklı dolap', 'Çift vitrin', 'Kristal vitrin', 'Müze vitrini'] },
  isik: { ad: 'Aydınlatma', f: 220, m: 'Vitrindeki ürünler daha hızlı satılır.', s: ['Çıplak ampul', 'Abajur', 'Pirinç sarkıt', 'Spot ışıklar', 'Avize', 'Kristal avize'] },
  depo: { ad: 'Depolama alanı', f: 280, m: 'Her seviye 8 yer ekler, sonraki seviyeler daha da fazla.', s: ['Arka köşe', 'Raflı oda', 'Geniş depo', 'Bodrum depo', 'Ek bina', 'İklim kontrollü depo'] },
  guvenlik: { ad: 'Güvenlik sistemi', f: 400, m: 'Hırsızlık ve kaybı azaltır, şüpheli eşyaları haber verir.', s: ['Asma kilit', 'Kapı alarmı', 'Kamera', 'Kepenk', 'Lazer alarm', 'Kasa dairesi'] },
  eksper: { ad: 'Ekspertiz odası', f: 900, m: 'İncelemeler kısalır, tahminler daralır.', s: ['Yok', 'Küçük masa', 'Işıklı masa', 'Laboratuvar', 'İleri laboratuvar', 'Uzmanlık merkezi'] },
  atolye: { ad: 'Tamir atölyesi', f: 700, m: 'Onarımı açar; seviye arttıkça sonuç iyileşir.', s: ['Yok', 'Alet çantası', 'Tezgâh', 'Donanımlı atölye', 'Usta atölyesi', 'Restorasyon merkezi'] },
  bekleme: { ad: 'Müşteri bekleme alanı', f: 320, m: 'Kuyruk uzar, daha çok müşteri gelir.', s: ['Yok', 'Tabure', 'Ahşap bank', 'Deri koltuk', 'Çay köşesi', 'Özel salon'] },
  koleksiyon: { ad: 'Koleksiyon odası', f: 2500, m: 'Koleksiyoncular daha sık gelir ve daha yüksek öder.', s: ['Yok', 'Küçük dolap', 'Duvar vitrini', 'Özel oda', 'Galeri', 'Koleksiyon salonu'] }
};

/* ---------- Çalışanlar ---------- */
D.IS = {
  satis: { ad: 'Satış danışmanı', maas: 70, sv: 2, m: 'Vitrine gelen alıcılarla kendi ilgilenir, satışları hızlandırır.' },
  antika: { ad: 'Antika uzmanı', maas: 110, sv: 3, m: 'Antika, kâğıt, sanat ve fosillerde ücretsiz görüş verir.' },
  mucevher: { ad: 'Mücevher uzmanı', maas: 120, sv: 3, m: 'Takı, altın ve paralarda ücretsiz görüş verir.' },
  elektronik: { ad: 'Elektronik uzmanı', maas: 90, sv: 2, m: 'Telefon, bilgisayar, konsol ve kameralarda görüş verir.' },
  restorasyon: { ad: 'Restorasyon ustası', maas: 130, sv: 4, m: 'Onarımların başarısını artırır, maliyetini düşürür.' },
  guvenlik: { ad: 'Güvenlik görevlisi', maas: 80, sv: 3, m: 'Hırsızlığı önler, kuyruktaki gerginliği azaltır.' },
  depo: { ad: 'Depo sorumlusu', maas: 75, sv: 4, m: 'Kapasiteyi artırır, boşalan vitrini depodan doldurur.' },
  mudur: { ad: 'Mağaza müdürü', maas: 260, sv: 7, m: 'Şubelerin gelirini artırır, çalışanların verimini yükseltir.' }
};

/* ---------- Onarım ---------- */
D.TAMIR = {
  elektronik: { ad: 'Elektronik tamiri', or: .1 }, saat: { ad: 'Saat mekanizması onarımı', or: .11 }, mobilya: { ad: 'Ahşap restorasyonu', or: .1 },
  mucevher: { ad: 'Mücevher temizliği', or: .05 }, antika: { ad: 'Antika bakımı', or: .09 }, tablo: { ad: 'Tablo restorasyonu', or: .13 }
};

/* ---------- Şubeler ---------- */
D.SUBE = [
  { ad: 'Küçük rehin dükkânı', f: 40000, g: 1500, gid: 560, kad: 2, itb: 0 }, { ad: 'Normal mağaza', f: 120000, g: 4300, gid: 1600, kad: 4, itb: 100 },
  { ad: 'Antika mağazası', f: 350000, g: 12500, gid: 4600, kad: 5, itb: 200 }, { ad: 'Lüks mücevher mağazası', f: 1200000, g: 42000, gid: 15500, kad: 7, itb: 300 },
  { ad: 'Koleksiyon merkezi', f: 3500000, g: 122000, gid: 45000, kad: 10, itb: 420 }, { ad: 'Açık artırma salonu', f: 12000000, g: 420000, gid: 152000, kad: 16, itb: 550 },
  { ad: 'Uluslararası mağaza zinciri', f: 50000000, g: 1750000, gid: 640000, kad: 40, itb: 700 }
];
D.SEHIR = [
  { ad: 'İstanbul', p: 'Kalabalık ve çeşitli', c: 1.25, gd: 1.3, sev: [1, 1, 1.1, 1.2, 1.1, 1.2, 1.2] }, { ad: 'Ankara', p: 'Temkinli memurlar, belge meraklıları', c: 1, gd: 1, sev: [1.1, 1.1, 1, .95, 1, .95, 1] },
  { ad: 'İzmir', p: 'Rahat alıcılar, yazın canlı', c: 1.05, gd: 1, sev: [1, 1.15, 1.1, 1, 1, .95, 1] }, { ad: 'Bursa', p: 'Aileler, mobilya sevenler', c: .98, gd: .9, sev: [1.15, 1.1, 1.15, .9, .95, .9, .9] },
  { ad: 'Antalya', p: 'Turistler, hızlı alışveriş', c: 1.1, gd: 1.1, sev: [.95, 1.1, 1.1, 1.2, 1, 1, 1.1] }, { ad: 'Gaziantep', p: 'Pazarlığı seven esnaf', c: .95, gd: .82, sev: [1.2, 1.1, 1, 1.1, .85, .85, .9] },
  { ad: 'Trabzon', p: 'Denizciler ve gurbetçiler', c: .92, gd: .8, sev: [1.15, 1.05, 1, 1, .95, .85, .85] }, { ad: 'Berlin', p: 'Koleksiyoncular ve tasarımcılar', c: 1.3, gd: 1.35, sev: [.8, 1, 1.2, 1, 1.35, 1.15, 1.25] },
  { ad: 'Londra', p: 'Müzayede tutkunları', c: 1.45, gd: 1.55, sev: [.8, .95, 1.2, 1.15, 1.2, 1.5, 1.35] }, { ad: 'Dubai', p: 'Lüks arayanlar', c: 1.5, gd: 1.5, sev: [.7, .9, .95, 1.55, 1.1, 1.3, 1.4] }
];
D.DUNYA = ['Aurelia Ticaret', 'Kuzey Işığı Antik', 'Halden & Oğulları', 'Safran Yolu', 'Büyük Pergel', 'Mavi Kubbe', 'Orsola Koleksiyon', 'Demir Anahtar', 'Yedi Tepe Müzayede', 'Vantor Grup', 'Zümrüt Liman', 'Eski Dünya Ltd.', 'Papirüs Ortaklığı', 'Altın Terazi', 'Nilüfer Galeri', 'Gece Pazarı A.Ş.', 'Karahindiba', 'Üç Mühür', 'Köşe Başı Rehin'];
D.RAKIP = [{ ad: 'Pazarcı Necmi', m: 'Ucuz alır, ucuz satar', g: 30 }, { ad: 'Altın Kantar Rehin', m: 'Takıya yüksek fiyat verir', g: 55 }, { ad: 'Retro Köşe', m: 'Elektronik müşterisini kapar', g: 45 }, { ad: 'Konak Antik', m: 'Zengin çevresi geniştir', g: 75 }];

/* ---------- Müze ---------- */
D.MUZE = {
  antika: { ad: 'Antikalar', kosul: 0 }, teknoloji: { ad: 'Eski teknolojiler', kosul: 0 }, para: { ad: 'Tarihi paralar', kosul: 3 }, sanat: { ad: 'Sanat eserleri', kosul: 6 },
  mucevher: { ad: 'Nadir mücevherler', kosul: 10 }, fosil: { ad: 'Fosiller', kosul: 14 }, gizem: { ad: 'Gizemli koleksiyonlar', kosul: 18 }
};

/* ---------- Depo ipuçları: tema ve kaliteyle bağlantılı ---------- */
D.DEPO_TEMA = {
  ev: { ad: 'Ev eşyası', kat: ['mobilya', 'saat', 'muzik', 'tablo'], ip: ['Kapı aralığından oymalı bir ayak görünüyor.', 'İçeriden cila ve eski kumaş kokusu geliyor.'] },
  tekno: { ad: 'Elektronik', kat: ['telefon', 'bilgisayar', 'konsol', 'kamera'], ip: ['Kapının altından kablo uçları çıkıyor.', 'Duvarda bir tamirci takvimi asılı.'] },
  koleksiyon: { ad: 'Koleksiyon', kat: ['kart', 'pul', 'para', 'oyuncak'], ip: ['Üst üste etiketli, numaralı kutular seçiliyor.', 'Kapıda solmuş bir koleksiyoncular derneği çıkartması var.'] },
  antika: { ad: 'Antika', kat: ['eser', 'heykel', 'belge', 'fosil', 'altin', 'mucevher'], ip: ['Battaniyeye sarılı ağır bir siluet görünüyor.', 'Kapıda eski bir nakliye sigortası etiketi duruyor.'] }
};
D.DEPO_KALITE = [['Kilit paslı, kapının önü çöp dolu.', 'Çatıda delik var, yerde su izi görülüyor.'], ['Kilit sıradan, kira düzenli ödenmiş.', 'Kutular düzenli, üstleri tozlu.'], ['İki ayrı asma kilit takılmış.', 'Zeminde nem önleyici paletler var.', 'Eşyalar balonlu naylona sarılmış.']];
D.DEPO_GIZLI = 'Dışarıdan ölçülen derinlik, içeriden görünenden fazla.';
D.COP = ['Kırık saksı', 'Küflü halı', 'Boş boya kutuları', 'Tek ayakkabı', 'Yırtık perde', 'Islanmış dergiler', 'Paslı boru', 'Delik kova'];

/* ---------- Günlük görevler ---------- */
D.GOREV = [
  { id: 'al', m: '{n} eşya satın al', ist: 'alis', n: [2, 4], o: 1 }, { id: 'sat', m: '{n} eşya sat', ist: 'satis', n: [2, 5], o: 1.1 }, { id: 'incele', m: '{n} ipucu bul', ist: 'ipucu', n: [6, 14], o: .8 },
  { id: 'kar', m: 'Tek satışta en az %{n} kâr et', ist: 'g_karyuzde', n: [40, 70], o: 1.2, max: 1 }, { id: 'adil', m: '{n} adil anlaşma yap', ist: 'adil', n: [2, 3], o: 1.2 }, { id: 'rehin', m: '{n} rehin ver', ist: 'rehin', n: [1, 2], o: 1 },
  { id: 'kanaat', m: '{n} eşya için doğru kanaat belirt', ist: 'kanaatdogru', n: [1, 2], o: 1.2 }, { id: 'tamir', m: '{n} onarım tamamla', ist: 'tamir', n: [1, 2], o: 1.2, k: S => S.ust.atolye > 0 }, { id: 'soru', m: 'Müşterilere {n} soru sor', ist: 'soru', n: [4, 8], o: .7 },
  { id: 'online', m: 'Çevrimiçi pazarda {n} satış yap', ist: 's_online', n: [1, 2], o: 1 }, { id: 'acik', m: 'Açık artırmada {n} eşya kazan', ist: 'acikkazan', n: [1, 1], o: 1.6, k: S => S.sv >= 3 }, { id: 'kusur', m: '{n} kez kusuru göstererek indirim al', ist: 'kusur', n: [1, 3], o: 1 }
];

/* ---------- Başarımlar: [kimlik, ad, açıklama, istatistik, hedef, gizli] ---------- */
D.BASARIM = [
  ['a1', 'Siftah', 'İlk eşyanı satın al', 'alis', 1], ['a2', 'Raflar doluyor', '25 eşya satın al', 'alis', 25], ['a3', 'Durmak yok', '100 eşya satın al', 'alis', 100], ['a4', 'Her şeyin alıcısı', '500 eşya satın al', 'alis', 500],
  ['s1', 'Bereket', 'İlk satışını yap', 'satis', 1], ['s2', 'Esnaf', '25 satış yap', 'satis', 25], ['s3', 'Usta esnaf', '100 satış yap', 'satis', 100], ['s4', 'Çarşının yıldızı', '500 satış yap', 'satis', 500],
  ['n1', 'İlk bin', 'Net servetin 1.000 TL olsun', 'm_servet', 1000], ['n2', 'Sermaye', 'Net servetin 10.000 TL olsun', 'm_servet', 1e4], ['n3', 'Sağlam zemin', 'Net servetin 100.000 TL olsun', 'm_servet', 1e5], ['n4', 'Milyoner', 'Net servetin 1.000.000 TL olsun', 'm_servet', 1e6], ['n5', 'Yolun başı', 'Net servetin 10.000.000 TL olsun', 'm_servet', 1e7], ['n6', 'İmparator', 'Net servetin 1 milyar TL olsun', 'm_servet', 1e9],
  ['p1', 'Tatlı dil', '10 pazarlığı anlaşmayla bitir', 'pazarlik', 10], ['p2', 'Pazarlık ustası', '100 pazarlığı anlaşmayla bitir', 'pazarlik', 100], ['p3', 'Adil terazi', '25 adil anlaşma yap', 'adil', 25], ['p4', 'Güvenilir isim', '150 adil anlaşma yap', 'adil', 150], ['p5', 'Kılı kırk yaran', '20 kez kusuru göstererek indirim al', 'kusur', 20], ['p6', 'Büyük vurgun', 'Tek satışta 1.000 TL kâr et', 'm_kar', 1000], ['p7', 'Dudak uçuklatan', 'Tek satışta 50.000 TL kâr et', 'm_kar', 50000],
  ['i1', 'Meraklı göz', '50 ipucu bul', 'ipucu', 50], ['i2', 'Dedektif', '500 ipucu bul', 'ipucu', 500], ['i3', 'Sahtesini tanırım', '5 sahte eşyayı doğru teşhis et', 'sahtebul', 5], ['i4', 'Kimse kandıramaz', '50 sahte eşyayı doğru teşhis et', 'sahtebul', 50], ['i5', 'Tam donanım', '9 aracın hepsine sahip ol', 'm_arac', 9], ['i6', 'Hayır diyebilmek', '5 şüpheli eşyayı geri çevir', 'supheret', 5],
  ['r1', 'Emanetçi', '5 rehin ver', 'rehin', 5], ['r2', 'Güven kapısı', '25 rehin eşyayı sahibine geri ver', 'rehiniade', 25], ['r3', 'Söz senettir', '50 rehin ver', 'rehin', 50],
  ['t1', 'Yeniden hayat', 'İlk onarımını tamamla', 'tamir', 1], ['t2', 'Altın eller', '30 onarımı başarıyla tamamla', 'tamiriyi', 30], ['t3', 'Patinaya saygı', 'Riskli bir eşyayı onarmadan sat', 'patinasat', 1, 1],
  ['c1', 'İlk iş arkadaşı', 'Bir çalışan işe al', 'isealim', 1], ['c2', 'Tam kadro', 'Aynı anda 8 çalışanın olsun', 'm_calisan', 8],
  ['g1', 'Yeni tezgâh', 'Bir dükkân geliştirmesi yap', 'gelistirme', 1], ['g2', 'Göz alıcı', '20 dükkân geliştirmesi yap', 'gelistirme', 20], ['g3', 'Lüks merkez', 'Bütün geliştirmeleri tamamla', 'gelistirme', 45],
  ['k1', 'Çekiç indi', 'Açık artırmada bir eşya kazan', 'acikkazan', 1], ['k2', 'Salonun hâkimi', 'Açık artırmalarda 25 eşya kazan', 'acikkazan', 25], ['k3', 'Vazgeçmesini bilen', 'Açık artırmadan 10 kez çekil', 'acikcekil', 10, 1],
  ['d1', 'Kapının ardında', 'Bir depo satın al', 'depo', 1], ['d2', 'Depo avcısı', '20 depo satın al', 'depo', 20], ['d3', 'Duvarın arkası', 'Gizli bir bölme bul', 'gizlibolme', 1, 1],
  ['m1', 'Müze kapıları', 'Müzede ilk eşyanı sergile', 'm_sergi', 1], ['m2', 'Küratör', 'Müzede 20 eşya sergile', 'm_sergi', 20], ['m3', 'Şehrin gururu', 'Müzede 50 eşya sergile', 'm_sergi', 50], ['m4', 'Bin ziyaretçi', '1.000 ziyaretçi ağırla', 'ziyaretci', 1000],
  ['b1', 'İkinci dükkân', 'İlk şubeni aç', 'sube', 1], ['b2', 'Zincir', '5 şubeye ulaş', 'sube', 5], ['b3', 'Dünya sıralaması', 'Dünya sıralamasında ilk 10’a gir', 'm_dunya', 10], ['b4', 'Zirve', 'Dünya sıralamasında birinci ol', 'm_dunya', 19],
  ['e1', 'Çeşit çeşit', '40 farklı eşya türü keşfet', 'm_tur', 40], ['e2', 'Ansiklopedi', '100 farklı eşya türü keşfet', 'm_tur', 100], ['e3', 'Tek örnek', 'Benzersiz bir eşyaya sahip ol', 'benzersiz', 1], ['e4', 'Hikâyenin sonu', 'Bir görev zincirini tamamla', 'zincir', 1],
  ['z1', 'Eski dost', 'Bir müşteriyle 5 kez anlaş', 'm_dost', 5], ['z2', 'Anlatılan hikâye', 'Bir özel müşterinin hikâyesini tamamla', 'ozel', 1], ['z3', 'İlk hafta', '7. günü tamamla', 'm_gun', 7], ['z4', 'Bir ay', '30. günü tamamla', 'm_gun', 30], ['z5', 'Yüzüncü gün', '100. günü tamamla', 'm_gun', 100],
  ['h1', 'Sessizliğin gücü', 'Susarak indirim al', 'susbasari', 1, 1], ['h2', 'Kaçan balık', '25 müşteriyi kızdırıp kaçır', 'kacan', 25, 1], ['h3', 'Gözden kaçmadı', 'Değeri bilinmeyen nadir bir parça yakala', 'kelepir', 1, 1], ['h4', 'Kutudan çıkan', '10 gizemli kutu aç', 'kutuac', 10, 1], ['h5', 'Dürüst satıcı', '10 sahte eşyayı replika etiketiyle sat', 'replika', 10, 1]
];

/* ---------- Rastgele olaylar ----------
   k: koşul, s: seçenekler [yazı, işlev]. İşlev sonuç metnini döndürür. E: motorun olay yardımcıları. */
const tal = (b, m, kat, c, g) => ({ b, m, s: [['Anladım', E => { kat.forEach(k => E.talep(k, c, g)); return c > 1 ? 'Talep yükseldi.' : 'Talep düştü.'; }]] });
D.OLAY = [
  { b: 'Ünlü bir ziyaretçi', m: 'Ünlü bir koleksiyoncu kapıda. Onu nasıl karşılayacaksın?', s: [['Özel çay ikram et (−{p1})', E => { E.para(-E.p(.01, 30)); E.itibar(8); E.musteri('unlu'); return 'İlgiden memnun kaldı. Sıraya girdi.'; }], ['Herkes gibi davran', E => { E.musteri('unlu'); return 'Sakinliğini takdir etti.'; }]], p1: [.01, 30] },
  { b: 'Tavan arası koleksiyonu', m: 'Komşu apartman yıkılmadan önce tavan arası boşaltılıyor. İçeriden üç parça alabilirsin.', s: [['Hepsini al (−{p1})', E => { if (!E.ode(E.p(.12, 90))) return 'Nakdin yetmedi, fırsat kaçtı.'; for (let i = 0; i < 3; i++) E.esya({}); return 'Üç parça depoya girdi. İncelemeden satma!'; }], ['İlgilenme', () => 'Başkası aldı.']], p1: [.12, 90] },
  tal('Mücevher fiyatları fırladı', 'Düğün mevsimi erken başladı. Altın ve mücevhere talep artıyor.', ['altin', 'mucevher'], 1.4, 4),
  tal('Elektronikte durgunluk', 'Yeni modeller çıktı, eski cihazlara ilgi azaldı.', ['telefon', 'bilgisayar', 'konsol'], .65, 4),
  tal('Nostalji rüzgârı', 'Bir dizi seksenleri yeniden moda yaptı.', ['konsol', 'kamera', 'telefon'], 1.45, 4),
  tal('Pul fuarı', 'Şehirde pul ve para fuarı başladı.', ['pul', 'para'], 1.5, 3),
  tal('Müze sergisi', 'Büyük müzede açılan sergi sanat merakını artırdı.', ['tablo', 'heykel'], 1.35, 4),
  tal('Sadelik modası', 'Dergiler boş duvarları övüyor. Tablo ve antika mobilya satışları yavaşladı.', ['tablo', 'mobilya'], .7, 4),
  tal('Dinozor filmi', 'Yeni film fosil merakını uçurdu.', ['fosil', 'oyuncak'], 1.5, 4),
  tal('Darphane açıklaması', 'Yeni gümüş stoku açıklandı, gümüş ve altın geriledi.', ['altin', 'para'], .75, 3),
  tal('Kart turnuvası', 'Ulusal kart turnuvası bu hafta.', ['kart', 'oyuncak'], 1.5, 3),
  tal('Konser sezonu', 'Müzik okulları kayıt açtı, enstrüman aranıyor.', ['muzik'], 1.5, 4),
  { b: 'Yeni rakip', m: 'Karşı kaldırımda yeni bir rehin dükkânı açıldı. Açılış indirimi yapıyorlar.', s: [['Reklam ver (−{p1})', E => { if (!E.ode(E.p(.04, 60))) return 'Reklam için nakdin yetmedi.'; E.trafik(1.25, 3); return 'Afişler işe yaradı, dükkân doldu.'; }], ['Hoş geldin çiçeği yolla (−{p2})', E => { E.para(-E.p(.01, 20)); E.itibar(10); E.rakip(-8); return 'Jestin çarşıda konuşuldu.'; }], ['Görmezden gel', E => { E.trafik(.85, 2); return 'Birkaç gün müşteri biraz azalacak.'; }]], p1: [.04, 60], p2: [.01, 20] },
  { b: 'İstifa mektubu', m: 'Bir çalışanın başka bir yerden teklif almış.', k: S => S.calisan.length > 0, s: [['Maaşına %15 zam yap', E => E.calisanZam()], ['Yolun açık olsun de', E => E.calisanGit()]] },
  { b: 'Tavan akıtıyor', m: 'Dün geceki yağmurdan sonra tavanda leke var.', s: [['Ustaya yaptır (−{p1})', E => { E.para(-E.p(.02, 40)); return 'Tavan sağlam. İçin rahat.'; }], ['Kova koy, bekle', E => E.R() < .45 ? E.hasar() : 'Şanslısın, leke büyümedi.']], p1: [.02, 40] },
  { b: 'Özel müzayede daveti', m: 'Kapalı bir müzayedeye davetlisin. Katılım ücretsiz.', k: S => S.sv >= 3, s: [['Daveti kabul et', E => { E.ozelMuzayede(); return 'Açık Artırma ekranına özel parçalar eklendi.'; }], ['Teşekkür et', () => 'Davetiyeyi çekmeceye koydun.']] },
  { b: 'Gizemli miras', m: 'Bir avukat arıyor: uzak bir akraba sana kilitli bir kutu bırakmış.', s: [['Kutuyu kabul et', E => { E.esya({ sablon: E.R() < .7 ? 'mkutu' : 'skutu', bedava: 1 }); return 'Kutu depoda. Envanterden açabilirsin.'; }], ['Hayır kurumuna bağışla', E => { E.itibar(18); return 'Cömertliğin duyuldu.'; }]] },
  { b: 'Sahte mal uyarısı', m: 'Emniyet, çevrede sahte eşya satan bir ekip olduğunu duyurdu.', s: [['Dikkatli olacağım', E => { E.musteri('sahtekar'); return 'Bugün gelen parlak fırsatlara iki kez bak.'; }]] },
  { b: 'Emanet vitrinlik', m: 'Yaşlı bir tüccar, kapattığı dükkânından kalan çok değerli bir parçayı önce sana sunuyor.', s: [['Görmek istiyorum', E => { E.musteri('koleksiyoncu', { nad: 3 }); return 'Tüccar sıraya girdi.'; }], ['Şimdi sırası değil', () => 'Anlayışla karşıladı.']] },
  { b: 'Koleksiyoncudan mektup', m: 'Bir koleksiyoncu, envanterindeki en değerli parça için teklif yolladı.', k: S => S.env.some(i => i.yer === 'depo' || i.yer === 'vitrin'), s: [['Teklifi kabul et', E => E.enIyiSat(1.12)], ['Daha fazlasını iste', E => E.R() < .5 ? E.enIyiSat(1.28) : 'Koleksiyoncu vazgeçti.'], ['Satmıyorum', () => 'Parça sende kaldı.']] },
  { b: 'Dükkân dillerde', m: 'Bir gezi yazarı dükkânını övdü. Kapıda kuyruk var.', s: [['Harika!', E => { E.trafik(1.5, 2); E.itibar(6); return 'İki gün boyunca daha çok müşteri gelecek.'; }]] },
  { b: 'Elektrik kesintisi', m: 'Sokakta elektrik yok.', s: [['Gaz lambası yak', E => { E.itibar(3); return 'Müşteriler bu hâli daha çok sevdi.'; }], ['Jeneratör kirala (−{p1})', E => { E.para(-E.p(.01, 25)); E.trafik(1.15, 1); return 'Çarşıda ışığı yanan tek dükkân sensin.'; }]], p1: [.01, 25] },
  { b: 'Kayıp cüzdan', m: 'Tezgâhın altında içi dolu bir cüzdan buldun.', s: [['Sahibini bul', E => { E.itibar(15); E.musteri('sadik'); return 'Sahibi gözyaşlarıyla teşekkür etti.'; }], ['Emniyete teslim et', E => { E.itibar(9); return 'Memur adını not aldı.'; }]] },
  { b: 'Vergi denetimi', m: 'Defterlerin kontrol ediliyor.', s: [['Defterleri göster', E => { if (E.S.ist.supheal > 0 && E.R() < .5) { E.para(-E.p(.03, 40)); E.itibar(-8); return 'Kaynağı belirsiz bir alım için uyarı bedeli ödedin.'; } E.itibar(6); return 'Her şey düzgün. Memur tebrik etti.'; }], ['Muhasebeci tut (−{p1})', E => { E.para(-E.p(.015, 30)); return 'Denetim sorunsuz geçti.'; }]], p1: [.015, 30] },
  { b: 'Okul gezisi', m: 'Bir öğretmen öğrencilerini dükkânına getirmek istiyor.', s: [['Memnuniyetle', E => { E.itibar(12); E.xp(15); return 'Çocuklar en çok gramofonu sordu.'; }], ['Kırılacak eşya çok', () => 'Öğretmen anlayış gösterdi.']] },
  { b: 'Vitrin camı çatladı', m: 'Bir top vitrine çarptı.', s: [['Camı değiştir (−{p1})', E => { E.para(-E.p(.015, 35)); return 'Yeni cam pırıl pırıl.'; }], ['Bantla idare et', E => { E.trafik(.88, 2); return 'Görüntü biraz kötü, birkaç müşteri geçip gitti.'; }]], p1: [.015, 35] },
  { b: 'Kervan satıcısı', m: 'Gezgin bir satıcı, kapalı bir çuvalı uygun fiyata bırakmak istiyor.', s: [['Çuvalı al (−{p1})', E => { if (!E.ode(E.p(.05, 50))) return 'Nakdin yetmedi.'; E.esya({}); if (E.R() < .5) E.esya({}); return 'Çuvaldan çıkanlar depoda.'; }], ['İçini göster de', E => E.R() < .5 ? (E.musteri('tuccar'), 'Satıcı tek tek göstermeyi kabul etti.') : 'Satıcı omuz silkip gitti.']], p1: [.05, 50] },
  { b: 'Hırsızlık girişimi', m: 'Gece biri arka kapıyı zorlamış.', k: S => S.gun > 4, s: [['Kontrol et', E => E.hirsiz()]] },
  { b: 'Esnaf derneği', m: 'Dernek üyelik aidatı istiyor. Karşılığında seni tavsiye edecekler.', s: [['Üye ol (−{p1})', E => { if (!E.ode(E.p(.03, 50))) return 'Aidat için nakdin yetmedi.'; E.itibar(14); E.trafik(1.15, 4); return 'Adın dernek panosunda.'; }], ['Şimdilik kalsın', () => 'Kapı her zaman açık, dediler.']], p1: [.03, 50] },
  { b: 'Film ekibi', m: 'Bir film ekibi, sahne için dükkânını yarım gün kiralamak istiyor.', s: [['Kirala (+{p1})', E => { E.para(E.p(.05, 80), 'diger'); E.trafik(.8, 1); return 'Yönetmen tezgâhına hayran kaldı.'; }], ['Kendi eşyalarını kullandır', E => { E.itibar(14); return 'Jenerikte dükkânının adı geçecek.'; }]], p1: [.05, 80] },
  { b: 'Yağmurlu gün', m: 'Sağanak başladı. Saçağının altına sığınanlar var.', s: [['İçeri davet et', E => { E.musteri(); E.itibar(5); return 'Biri çantasından bir şey çıkardı.'; }], ['Kapıyı kapat', () => 'Dükkân sessiz ve kuru.']] },
  { b: 'Eski bir borç', m: 'Dedenin dostu geldi: yıllar önceki borcunu ödemek istiyor.', k: S => !S.bir.borc, s: [['Parayı kabul et (+{p1})', E => { E.S.bir.borc = 1; E.para(E.p(.06, 90), 'diger'); return 'Helalleştiniz.'; }], ['Helal olsun de', E => { E.S.bir.borc = 1; E.itibar(20); return 'Adam bunu bütün çarşıya anlattı.'; }]], p1: [.06, 90] },
  { b: 'Yanlış teslimat', m: 'Kargo, sana ait olmayan değerli bir paket bıraktı.', s: [['Kargoyu ara', E => { E.itibar(11); return 'Paketin sahibi müşterin olmaya söz verdi.'; }], ['Sahibine kendin götür', E => { E.itibar(15); E.gecikme(40); return 'Yol uzundu ama değdi.'; }]] },
  { b: 'Usta tavsiyesi', m: 'Emekli bir pazarlıkçı, bir çaya karşılık sır vereceğini söylüyor.', s: [['Çay söyle', E => { E.xp(30); return '"İlk fiyatı duyunca sus" dedi. Tecrübe kazandın.'; }]] },
  { b: 'Toplu sipariş', m: 'Bir kafe, dekorasyon için belirli türde bir eşya arıyor.', s: [['Siparişi al', E => { E.siparis(); return 'Sipariş, Görevler ekranında.'; }], ['Uğraşamam', () => 'Kafe başka yere sordu.']] },
  { b: 'Koleksiyon takası', m: 'Bir müşteri, depondaki rastgele bir parçayla kendi kutusunu takas etmek istiyor.', k: S => S.env.filter(i => i.yer === 'depo').length > 1, s: [['Takas et', E => E.takas()], ['Kendi eşyam bana yeter', () => 'Takas olmadı.']] },
  { b: 'Sokak festivali', m: 'Çarşıda festival var. Stant açabilirsin.', s: [['Stant aç (−{p1})', E => { if (!E.ode(E.p(.02, 40))) return 'Stant ücretine nakdin yetmedi.'; E.trafik(1.6, 1); return 'Stant tıklım tıklım.'; }], ['Dükkânda kal', E => { E.trafik(1.1, 1); return 'Festivalden birkaç kişi uğradı.'; }]], p1: [.02, 40] },
  { b: 'Gazete röportajı', m: 'Muhabir soruyor: "En önemli kuralınız nedir?"', s: [['"Dürüstlük."', E => { E.itibar(14); return 'Manşet: "Adil Terazi".'; }], ['"Göz, her şeydir."', E => { E.xp(25); return 'Uzmanlar röportajını paylaştı.'; }], ['"Kazanç!"', E => { E.itibar(-6); E.musteri('tuccar'); return 'Tüccarlar seni sevdi, mahalle pek değil.'; }]] },
  { b: 'Su baskını riski', m: 'Bodrumdaki boru ses yapıyor.', k: S => S.ust.depo > 1, s: [['Tesisatçı çağır (−{p1})', E => { E.para(-E.p(.02, 60)); return 'Boru zamanında değişti.'; }], ['Eşyaları yukarı taşı', E => { E.gecikme(60); return 'Yoruldun ama her şey kuru.'; }]], p1: [.02, 60] },
  { b: 'Antikacının vedası', m: 'Eski bir antikacı emekli oluyor, kataloglarını sana bırakmak istiyor.', k: S => !S.bir.veda, s: [['Minnetle kabul et', E => { E.S.bir.veda = 1; E.uzman(3, 40); return 'Üç alanda uzmanlığın arttı.'; }]] },
  { b: 'Pazarlık yarışması', m: 'Çarşıda dostça bir pazarlık yarışması düzenleniyor.', s: [['Katıl', E => { if (E.R() < .35 + E.S.bec.paz * .1) { E.para(E.p(.05, 100), 'diger'); E.itibar(10); return 'Birinci oldun! Ödülü kaptın.'; } E.xp(15); return 'Kazanamadın ama çok şey öğrendin.'; }], ['İzle', E => { E.xp(8); return 'İyi numaralar gördün.'; }]] },
  { b: 'Kedi misafir', m: 'Tüylü bir kedi vitrinin en pahalı köşesine kıvrıldı.', k: S => !S.bir.kedi, s: [['Kalsın', E => { E.S.bir.kedi = 1; E.itibar(10); return 'Artık dükkânın bir maskotu var.'; }], ['Nazikçe dışarı al', () => 'Kedi sana uzun uzun baktı.']] },
  { b: 'Sahte ihbar', m: 'Biri, dükkânında sahte eşya satıldığını iddia ediyor.', k: S => S.gun > 5, s: [['Ürünlerimi incelet', E => { const n = E.S.env.filter(i => i.yer === 'vitrin' && i.sahte && !i.replika).length; if (n) { E.itibar(-10); return 'Vitrinde gerçekten ' + n + ' kusurlu etiket vardı. Replika olarak işaretlemelisin.'; } E.itibar(12); return 'Vitrin tertemiz çıktı. İtibarın arttı.'; }], ['Önemseme', E => { E.itibar(-5); return 'Söylenti birkaç gün sürdü.'; }]] },
  { b: 'Kuyumcunun ricası', m: 'Komşu kuyumcu, kasası dolduğu için bir parçayı indirimli bırakıyor.', k: S => S.sv >= 2, s: [['Bak bakalım', E => { E.musteri('tuccar', { kat: 'altin' }); return 'Kuyumcu sıraya girdi.'; }], ['Sağ ol', () => 'Selam verip gitti.']] }
];

/* ---------- Öğretici ---------- */
D.OGRETICI = [
  ['Hoş geldin', 'Bu küçük rehin dükkânı artık senin. Kasada 500 TL var. Hedefin: ucuza al, doğru tanı, kârla sat.'],
  ['Eşyayı incele', 'Müşteri bir eşya getirince önce büyüteçle bak, sonra kataloğu aç. Damganın harfi ve yılı katalogla uyuşmuyorsa dikkat et.'],
  ['Pazarlık et', 'İlk fiyatı kabul etmek zorunda değilsin. Bulduğun kusurları göster, ama sabır çubuğunu izle.'],
  ['Vitrine koy', 'Aldığın eşyaya Envanter ekranından fiyat ver ve vitrine koy. Tahminine yakın fiyatlar daha hızlı satılır.']
];
kok.D = D;
if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
