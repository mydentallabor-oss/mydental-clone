# 🦷 MyDentalLab Web Sitesi

Modern ve duyarlı (responsive) bir **diş laboratuvarı web sitesi**.  
Bootstrap 5 + özel CSS ile geliştirilmiş olup, Netlify üzerinden yayınlanmıştır.  

---

## 🚀 Canlı Demo
🔗 **[MyDentalLab Web Sitesini Görüntüle](https://mydentallabor.netlify.app)**  

[![Netlify Status](https://api.netlify.com/api/v1/badges/e56728d7-eab2-4eeb-90cf-2c40c67eaf60/deploy-status)](https://app.netlify.com/projects/mydentallabor/deploys)

---

## 📂 Proje Yapısı
- `index.html` → Ana sayfa (navbar, hero, hizmetler, footer).  
- `gallery.html` → Galeri sayfası (örnek çalışmalar).  
- `filesend.html` → Dosya gönderme sayfası.  
- `contact.html` → İletişim sayfası.  
- `style.css` → Özel stiller ve Bootstrap eklemeleri.  
- `images/` → Projede kullanılan görseller.  

---

## 🛠️ Kullanılan Teknolojiler
- **HTML5**
- **CSS3**
- **Bootstrap 5**
- **JavaScript (Bootstrap Bundle)**
- **Google Fonts**
- **Netlify (Deployment)**

---

## 📸 Özellikler
✅ Mobil uyumlu (responsive) tasarım  
✅ Navbar ve footer tüm sayfalarda tutarlı  
✅ Galeri sayfasında hover + lightbox desteği  
✅ Dosya gönderme sayfası (müşteri yüklemeleri için)  
✅ Modern tipografi (Montserrat & Poppins fontları)  

---

## 📌 Geliştirici Notları
- Yeni sayfa eklendiğinde navbar ve footer güncellenmelidir.  
- Resimler `images/` klasöründe saklanmalı ve doğru yollar kullanılmalıdır.  
- Canlı geliştirme için **Visual Studio Code + Live Server** önerilir.  

---

## 👨‍💻 Katkı Sağlamak
Projeyi bilgisayarına klonla:
```bash
git clone https://github.com/kullaniciadi/MyDentalLab.git
```

## 🔧 Yerel Fonksiyon Testi (Netlify Dev)

Fonksiyonları yerelde test etmek için Netlify CLI kullanılabilir:

1. Netlify CLI yükle: `npm i -g netlify-cli`
2. Ortam değişkenlerini bir `.env` dosyasında veya terminalde ayarlayın (AWS ve SendGrid anahtarları gereklidir).
3. Proje kökünde `netlify dev` çalıştırın. Site ve fonksiyonlar yerelde çalışacaktır: `http://localhost:8888`.

Not: Gizli anahtarları asla repoya eklemeyin; `.env` dosyanızı .gitignore'a ekleyin.
