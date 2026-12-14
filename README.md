🎬 Kore Dizisi İzleme Listem (K-Drama Watchlist)

Modern web geliştirme eğitimi kapsamında ReactJS kullanılarak geliştirilmiş; kullanıcıların izledikleri veya izlemek istedikleri Kore dizilerini takip edebilecekleri dinamik bir izleme listesi (CRUD) uygulamasıdır.

🚀 Özellikler

• Ekleme (Create): Dizi adı, türü ve izleme durumu seçilerek listeye yeni dizi ekleme.
• Otomatik Veri Çekme (API): TVMaze API entegrasyonu sayesinde girilen Kore dizisinin afişi ve toplam bölüm sayısı otomatik olarak çekilir.
• Listeleme (Read): Eklenen dizilerin duyarlı (responsive) 4'lü kart ızgarası düzeninde görüntülenmesi.
• Güncelleme (Update): Mevcut dizilerin bilgilerini, izleme durumunu ve yıldız puanını düzenleme.
• Koşullu Puanlama: Yalnızca "İzlendi" veya "Favori" durumundaki dizilere 1–5 yıldız arası puan verebilme.
• Silme (Delete): İstenmeyen dizileri listeden kaldırma.
• Kalıcı Veri Saklama: LocalStorage desteği ile sayfa yenilense bile eklenen verilerin korunması.

🛠️ Kullanılan Teknolojiler

• ReactJS (Vite)
• JavaScript (ES6+)
• HTML5 & Özel Responsive CSS3
• TVMaze REST API
• LocalStorage

📂 Proje Klasör Yapısı

src/
├── Components/      # DramaForm.jsx ve DramaKart.jsx bileşenleri
├── Interfaces/      # DramaModel.js başlangıç veri yapısı
├── Pages/           # AnaSayfa.jsx ana uygulama görünümü
├── App.jsx          # Kök bileşen
└── main.jsx         # Uygulama giriş noktası


### Netlify Linki
https://app.netlify.com/projects/react-kdrama-list/overview

📸 Ekran Görüntüsü

### Dizi Ekleme Ekranı
![Dizi Ekleme](./Screenshots/Ekleme.png)

### Listeleme Görünümü
![Dizi Eklendi](./Screenshots/DiziEklendi.png)

### Güncelleme ve Silme İşlemleri
![Güncelleme ve Silme](./Screenshots/DiziSilme_OlanıGüncelleme.png)
