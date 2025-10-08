# Copilot Instructions for MyDentalLab
```instructions
# Copilot Instructions for MyDentalLab (güncellendi)

## Kısa Özet
Statik, Bootstrap 5 tabanlı tek sayfa-layout'ları olan küçük bir web sitesi. Sunulan dosyalar HTML, CSS, birkaç medya dosyası (images/, videos/). Değişiklikler genelde görsel/İçerik odaklıdır (yeni sayfa, resim, metin, stil düzeltmeleri).

## Hızlı Kurallar (özet)
- Değişiklik yaparken `index.html`, `Hakkimizda.html`, `gallery.html`, `filesend.html`, `contact.html` arasındaki navbar/footeri tutarlı tutun.
- Tüm özel stiller `style.css` içinde toplanmış. Yeni stiller eklerken aynı dosyaya yazın ve mevcut değişken/renk paletini kullanın (ör. `#071021`, `#6ee7b7`).
- Görseller `images/` klasöründe saklanır; `index.html` hero arka planı ve `style.css` `.hero` kuralı birbirine bağlıdır. Yol hatalarına dikkat (örn. `images/mehmet.png`).

## Neden Bu Yapı?
- Proje basit, hızlı yayın için Netlify ile kullanılacak şekilde CDN bağımlılıkları (Bootstrap, Font Awesome) tercih edilmiş. Bu yüzden paket.json veya derleme adımları yok.

## Değişiklik Yaparken Bilinmesi Gereken Teknik Ayrıntılar
- Bootstrap CDN kullanılıyor: yeni bileşen eklerken JS için `bootstrap.bundle.min.js` eklendiğine dikkat edin (mevcut `index.html` sonunda bulunur).
- Yazı tipleri Google Fonts üzerinden yükleniyor; font isimleri `style.css` ve HTML head içinde uyumlu olmalı.
- Video dosyaları `videos/` içinde; tarayıcı oynatma davranışı için `autoplay muted loop playsinline` kullanımı tercih ediliyor (özellikle mobilde autoplay için `muted` gerekli).

## Yapılandırılmış Örnekler (somut)
- Yeni servis kartı eklemek: `index.html` içinde mevcut `.card` yapısını kopyalayın (örneğin `Modern Teknoloji` kartı) ve içeriği değiştirin. Stil sınıfları `.card`, `.card-title` ve `.card-text` kullanılarak `style.css` tarafından biçimlendirilir.
- Hero arka planını değiştirmek: `index.html` header içindeki inline `style` veya `style.css` içindeki `.hero` seçicisini güncelleyin. Mevcut resim: `images/mehmet.png`.
- Galeriye resim eklemek: `gallery.html` dosyasına bir `.gallery-item` ekleyin ve `images/` içine kopyalayın. `.gallery-item img` hover davranışı `style.css`'de tanımlıdır.

## Yaygın Hatalar / Kontroller
- Navbar linkleri sayfa ismiyle eşleşmeli (`Hakkimizda.html` büyük/küçük harf duyarlı olabilir). Dosya adlarındaki boşluk veya özel karakterlerden kaçının.
- CDN URL'leri güncellenmiş mi? (`bootstrap@5.3.3` ve Font Awesome 6.5.0 kullanılıyor) Tarayıcı konsolunda 404/403 kontrol edin.
- Video ve görsel yollarını test etmek için `index.html`'i Live Server ile açın; büyük medya dosyaları Netlify üzerinde doğru yüklenmezse bağlantı hataları olur.

## Ne Yapılmamalı
- JavaScript veya build araçları ekmeden sunucu tarafı logic/rota değişikliği gibi büyük mimari değişiklikler yapmayın. Bu repo statik site olarak tutuluyor.

## Referans Dosyalar (öncelikle bakılacaklar)
- `index.html` — ana düzen, navbar, hero ve footer
- `style.css` — tüm özel stiller (renk paleti ve `.hero`, `.card`, `.gallery-item` kuralları)
- `gallery.html`, `filesend.html`, `contact.html`, `Hakkimizda.html` — diğer sayfa örnekleri
- `images/`, `videos/` — medya içerikleri
- `README.md` — deploy ve canlı demo bilgileri (Netlify linki)

---
Bu dosya mevcut içeriği korudu ve projeye özgü kısa yönergeler ekledi. Eksik veya belirsiz bir nokta görüyorsanız belirtin; gerektiğinde örnek snippets veya küçük düzeltmeler ekleyebilirim.
 
## Hızlı Örnekler (direkt uygulanabilir)
- Yeni hizmet kartı eklemek: `index.html` içinde mevcut kart bloğunu kopyala, başlık için `.card-title`, açıklama için `.card-text` kullan.
	Örnek: `<!-- card start --><div class="col-md-4"><div class="card"><div class="card-body"><h5 class="card-title">Yeni Hizmet</h5><p class="card-text">Kısa açıklama...</p></div></div></div><!-- card end -->`
- Hero arka planını değiştirmek: `index.html` header içindeki `style="background: ... url('images/mehmet.png') ..."` ifadesini güncelle veya `style.css` içindeki `.hero` kuralındaki `url('images/IMG_3134.PNG')` değerini değiştirin.
- Galeriye resim ekleme: `images/` klasörüne resmi yükle, `gallery.html` içinde yeni `.gallery-item` blok ekle. Görselin hover davranışı `style.css`'de `col-md-4 img:hover` ile tanımlıdır.

## PR / Değişiklik Kontrol Listesi
- Navbar/footer linklerini kontrol et (dosya adı eşleşmesi, büyük/küçük harf).
- Yeni görselleri `images/` içine koyun; dosya adlarında boşluk veya özel karakter kullanmayın.
- Videolar `videos/` klasöründe olmalı; büyük dosyaları Netlify yüklemeden önce sıkıştırın.
- CDN linklerini kontrol edin (Bootstrap & Font Awesome sürümleri konsolda 404 hatası vermemeli).

---
Bu dosyaya daha ayrıntılı HTML snippetleri veya PR template eklememi isterseniz söyleyin; ekleyebilirim.
```