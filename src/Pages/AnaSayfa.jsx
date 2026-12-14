import { useState, useEffect } from "react";
import DramaForm from "../Components/DramaForm";
import DramaKart from "../Components/DramaKart";

export default function AnaSayfa() {
  const [diziler, setDiziler] = useState(() => {
    const kayitliVeri = localStorage.getItem("kdrama_listem");
    return kayitliVeri ? JSON.parse(kayitliVeri) : [];
  });

  const [duzenlenenDizi, setDuzenlenenDizi] = useState(null);

  // İlk kez siteye giren biri için senin seçtiğin 4 örnek diziyi afişi ve bölüm sayısıyla getir
  useEffect(() => {
    const dahaOnceYuklendiMi = localStorage.getItem("ornekler_yuklendi");
    if (diziler.length === 0 && !dahaOnceYuklendiMi) {
      const ornekListesi = [
        { ad: "Reply 1988", tur: "Dram", durum: "Favori" , puan: 5},
        { ad: "Signal", tur: "Gerilim / Gizem", durum: "İzlenecek" , puan: null },
        { ad: "True Beauty", tur: "Romantik", durum: "İzlendi" , puan: 3},
        { ad: "Squid Game", tur: "Aksiyon", durum: "İzlendi" , puan: 4},
      ];

      const ornekleriGetir = async () => {
        const temelUrl = ["https://api", "tvmaze", "com/search/shows?q="].join(".");
        const hazirDiziler = [];

        for (let i = 0; i < ornekListesi.length; i++) {
          const ornek = ornekListesi[i];
          let resimUrl = "";
          let bolumSayisi = null;

          try {
            const cevap = await fetch(temelUrl + encodeURIComponent(ornek.ad));
            if (cevap.ok) {
              const sonuclar = await cevap.json();
              const koreDizisi = sonuclar.find(
                (el) =>
                  el.show.language === "Korean" ||
                  el.show.network?.country?.code === "KR" ||
                  el.show.webChannel?.country?.code === "KR"
              );

              const secilen = koreDizisi ? koreDizisi.show : sonuclar[0]?.show;

              if (secilen) {
                if (secilen.image?.medium) {
                  resimUrl = secilen.image.medium;
                }
                if (secilen.id) {
                  const bolumUrl =
                    ["https://api", "tvmaze", "com/shows/"].join(".") +
                    secilen.id +
                    "/episodes";
                  const bolumCevap = await fetch(bolumUrl);
                  if (bolumCevap.ok) {
                    const bolumler = await bolumCevap.json();
                    if (bolumler.length > 0) {
                      bolumSayisi = bolumler.length;
                    }
                  }
                }
              }
            }
          } catch (e) {}

          hazirDiziler.push({
            id: Date.now() + i,
            ad: ornek.ad,
            tur: ornek.tur,
            durum: ornek.durum,
            resim: resimUrl,
            bolumSayisi: bolumSayisi,
            puan: ornek.puan,
          });
        }

        setDiziler(hazirDiziler);
        localStorage.setItem("ornekler_yuklendi", "evet");
      };

      ornekleriGetir();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kdrama_listem", JSON.stringify(diziler));
  }, [diziler]);

  const diziKaydet = (gelenDizi) => {
    if (gelenDizi.id) {
      setDiziler(
        diziler.map((item) => (item.id === gelenDizi.id ? gelenDizi : item))
      );
      setDuzenlenenDizi(null);
    } else {
      const yeniDizi = { ...gelenDizi, id: Date.now() };
      setDiziler([yeniDizi, ...diziler]);
    }
  };

  const diziSil = (id) => {
    setDiziler(diziler.filter((item) => item.id !== id));
    if (duzenlenenDizi && duzenlenenDizi.id === id) {
      setDuzenlenenDizi(null);
    }
  };

  return (
    <div className="ana-kapsayici">
      <h1 className="mor-baslik">🎬 Kore Dizisi İzleme Listem</h1>
      <p className="alt-aciklama">
        İzlediğin ve izlemek istediğin dizileri ekle, düzenle ve takip et!
      </p>

      <DramaForm
        kaydet={diziKaydet}
        duzenlenenDizi={duzenlenenDizi}
        duzenlemeyiIptalEt={() => setDuzenlenenDizi(null)}
      />

      <h3 style={{ marginBottom: "16px", color: "#333" }}>
        Listemdeki Diziler ({diziler.length})
      </h3>

      {diziler.length === 0 ? (
        <div className="form-kutu" style={{ padding: "20px", color: "#555" }}>
          Henüz listene hiç dizi eklemedin. Yukarıdaki formdan ilk dizini ekleyebilirsin!
        </div>
      ) : (
        <div className="kart-izgara">
          {diziler.map((dizi) => (
            <DramaKart
              key={dizi.id}
              dizi={dizi}
              duzenleSec={setDuzenlenenDizi}
              sil={diziSil}
            />
          ))}
        </div>
      )}
    </div>
  );
}
