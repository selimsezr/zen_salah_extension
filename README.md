# 🕌 Vakit Takibi – Firefox / Zen Browser Eklentisi

**Vakit Takibi**, bulunduğunuz konuma göre namaz vakitlerini takip eden ve bir sonraki vakte kalan süreyi tarayıcı araç çubuğunda görsel olarak gösteren hafif ve modern bir eklentidir.

Eklenti, arka planda sürekli çalışır ve dakika bazında otomatik olarak güncellenir.

English documentation: [README.en.md](README.en.md)

Zen CSS modu: [zen-theme/README.md](zen-theme/README.md)

---

## 📸 Ekran Görüntüleri

| Açık tema | Koyu tema | Vakitler ve konum seçimi |
|:---:|:---:|:---:|
| <img src="screenshots/popup-light.png" alt="Açık temada Vakit Takibi popup ekranı" width="240"> | <img src="screenshots/popup-dark.png" alt="Koyu temada Vakit Takibi popup ekranı" width="240"> | <img src="screenshots/prayer-times-and-location.png" alt="Namaz vakitleri ve konum seçimi ekranı" width="240"> |

---

## ✨ Özellikler

- ⏳ Bir sonraki namaz vaktine kalan süreyi anlık takip
- 🎨 Modern ve minimalist ikon (pasta/progress görünümü)
- 🔄 Dakikada bir otomatik güncelleme
- 🌍 Ülke / şehir / bölge bazlı hesaplama
- 💾 Günlük vakitleri cache’leyerek performanslı çalışma
- 💤 Popup açılmadan da arka planda çalışır
- 🌐 Türkçe ve İngilizce arayüz (tarayıcı diline göre)

---

## 🧠 Nasıl Çalışır?

- Namaz vakitleri [Aladhan API](https://aladhan.com/prayer-times-api) üzerinden alınır
- İstekler ülke / şehir ve hesaplama yöntemi (method) parametreleriyle yapılır; koordinat tabanlı sorgular da desteklenir
- Günlük vakitler local storage’da saklanır
- Firefox `alarms` API ile her dakika güncellenir
- Kalan süreye göre ikon içindeki doluluk oranı hesaplanır
- Tooltip üzerinde **“X saat Y dk kaldı”** formatında bilgi gösterilir

> **Not:** Aladhan API, namaz vakitlerini hesaplamak için kullanılan standart bir kaynak olup, farklı hesaplama yöntemleri (method) ve mezhep (school) ayarları destekler. Vakitlerin doğruluğu, seçilen yöntem ve konuma göre değişebilir.

---

## 🧩 Teknolojiler

- Firefox WebExtensions (Manifest V2)
- JavaScript (ES6+)
- `OffscreenCanvas` ile dinamik ikon çizimi
- `browser.storage.local`
- `browser.alarms`

---

## 📦 Kurulum (Geliştirici Modu)

1. Bu projeyi klonlayın:
   ```bash
   git clone https://github.com/kullanici-adi/vakit-takibi.git
   ```
