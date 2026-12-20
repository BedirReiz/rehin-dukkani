# Test raporu (20 Aralık 2026)

Motor: 29 testin 29'u geçti (`testler/motor-sonuc.txt`).
Ekran: 27 testin 27'si geçti (`testler/ekran-sonuc.txt`).

## İstenen testler

| Konu | Sonuç |
|---|---|
| Pazarlık ve tepkiler | Geçti. Çok düşük teklifte 200 müşterinin yaklaşık yarısı dükkândan ayrıldı, kalanların sabrı düştü. Kişilikler farklı taban fiyat kullanıyor. |
| Eşya değeri ve nadirlik | Geçti. Efsanevi ama sahte bir eşya, özgün ve nadir bir eşyadan ucuz. |
| Sahte ipuçları | Geçti. 20.000 sahtenin hepsinde yalnızca büyüteç ve katalogla görülebilen bir çelişki var. 20.000 özgün eşyada yanıltıcı sahtelik belirtisi çıkmadı. |
| Satın alma ve satış | Geçti. Gerçek dokunuşla alma ve vitrine koyma da denendi. |
| Rehin | Geçti. Geri ödeme ve gelinmeyen rehin ayrı ayrı denendi. |
| Yetersiz bakiye | Geçti. Teklif, rehin, araç, geliştirme, şube, depo, müze ve müzayede engelleniyor. |
| Depo ve açık artırma | Geçti. Kötü depolar ortalama zarar, iyi depolar kâr ettiriyor. Müzayedede azami bütçe hiç aşılmadı. |
| Kayıt ve yükleme | Geçti. Bozuk kayıtta yedeğe dönüyor, kod ile taşınıyor. |
| Mobil uyum | 360×740, 390×844, 844×390, 820×1180 ve 1280×800 boyutlarında 20 ekran hatasız ve taşmasız. |
| İnternetsiz oynama | Geçti. Chromium'da bağlantı kesilip sayfa yeniden açıldı. |
| Kapalıyken durma | Geçti. Motor gerçek saate hiç bakmıyor. |

## Ekonomi

Oyuncu gibi yalnızca görünen bilgiyi kullanan bir bot 20 ayrı oyun oynadı. Net servet ortancası:

| Gün | Eşyaları inceleyen | İncelemeyen |
|---|---|---|
| 1 | 718 TL | 678 TL |
| 10 | 2.395 TL | 1.588 TL |
| 20 | 40.334 TL | 7.904 TL |
| 30 | 272.087 TL | 66.659 TL |
| 45 | 1.165.525 TL | 473.166 TL |
| 60 | 2.828.044 TL | 1.744.959 TL |
| 120 | 21,0 Mn TL | 16,5 Mn TL |

Gerçek bir oyuncu bottan hızlı ya da yavaş ilerleyebilir. Bir oyun günü 1× hızda, pazarlıklar hariç yaklaşık 3,5 dakika sürer.

## Denenmeyenler ve sınırlar

- Gerçek bir iPhone, iPad ya da Android cihazda denenmedi. Testler Chromium'da ve Safari'nin motoru WebKit'te, telefon taklidiyle yapıldı.
- Ses ve müzik çalıştırıldı ama kulakla dinlenip ayarlanmadı.
- Pil tüketimi ve eski telefonlardaki akıcılık ölçülmedi. Yavaşlık olursa Ayarlar'dan animasyonları kapat.
- Çizimler kodla üretildi: ayrıntılı ve ışıklı, ama fotoğraf gerçekliğinde değil. Müşteriler yarım boy görünür ve yürümez.
- Eşyaların değer üst sınırı var. Çok ileri günlerde büyümenin çoğu şubelerden gelir.
- Benzersiz eşya zincirleri (8) ve özel müşteri hikâyeleri (5) bitince yenileri gelmez. Müşteriler, eşyalar, olaylar ve günlük görevler sürer.
- Mağaza müdürü şube gelirini ve çalışan verimini artırır, ama senin yerine pazarlık yapmaz.
- Yalnızca Türkçe var. Bulut kaydı yok; cihaz değişimi kayıt koduyla yapılır.
