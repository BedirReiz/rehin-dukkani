# Rehin Dükkânı: Pazarlık Ustası

HTML5, CSS ve JavaScript ile yazıldı. Oyun motoru, kütüphane, sunucu, hesap ya da internet gerekmez.

## Oyna

Site: https://bedirreiz.github.io/rehin-dukkani/ (giriş istemez)

**iPhone ve iPad:** Adresi Safari ile aç. Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokun. Oyuna ana ekrandaki simgeden başla; Safari'deki kayıt ile simgedeki kayıt ayrı tutulur.

**Android:** Adresi Chrome ile aç. Sağ üstteki üç noktaya, sonra "Ana ekrana ekle" ya da "Uygulamayı yükle"ye dokun.

Oyunu ana ekrandan bir kez internet varken aç. Sonrasında uçak modunda da çalışır.

### Bilgisayarda denemek

`rehin-dukkani-tek-dosya.html` dosyasını bilgisayarda ya da Android'de bir tarayıcıyla aç. iPhone'un Dosyalar önizlemesi oyunu çalıştırmaz.

## Kayıtlar

Oyun 12 saniyede bir, gün başında ve oyundan çıkarken kendini kaydeder. Son iki günün yedeği de tutulur. Tarayıcı verilerini silersen kayıt da silinir. Ayarlar > "Kayıt kodunu göster" ile kodu kopyalayıp sakla.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `js/data.js` | Eşyalar, müşteriler, olaylar, görevler, başarımlar. Yeni içerik buraya eklenir. |
| `js/engine.js` | Oyun kuralları ve ekonomi |
| `js/art.js` | Bütün çizimler |
| `js/ui.js` | Ekranlar ve dokunma |
| `js/audio.js` | Sesler ve müzik |
| `sw.js`, `manifest.webmanifest`, `icons/` | PWA dosyaları |
| `testler/` | Testler ve sonuçları |
| `yap.py` | Tek dosyalık sürümü yeniden üretir |

Bir dosyayı değiştirip yeniden yayımlarsan `sw.js` içindeki sürüm numarasını bir artır (örneğin `rehin-2` yerine `rehin-3`). Yoksa telefon eski sürümü gösterir.
