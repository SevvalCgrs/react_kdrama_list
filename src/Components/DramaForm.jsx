import { useState, useEffect } from "react";
import { initialDrama } from "../Interfaces/DramaModel";

export default function DramaForm({ kaydet, duzenlenenDizi, duzenlemeyiIptalEt }) {
  const [formVerisi, setFormVerisi] = useState(initialDrama);
  const [yukleniyor, setYukleniyor] = useState(false);

  // Puan verilebilir durum kontrolü
  const puanVerilebilirMi =
    formVerisi.durum === "İzlendi" || formVerisi.durum === "Favori";

  useEffect(() => {
    if (duzenlenenDizi) {
      setFormVerisi({
        ...initialDrama,
        ...duzenlenenDizi,
        puan: duzenlenenDizi.puan || 5,
      });
    } else {
      setFormVerisi(initialDrama);
    }
  }, [duzenlenenDizi]);

  const formuGonder = async (olay) => {
    olay.preventDefault();
    if (!formVerisi.ad || !formVerisi.ad.trim()) return;

    setYukleniyor(true);
    let bulunanResim = formVerisi.resim || "";
    let bolumSayisi = formVerisi.bolumSayisi || null;

    if (!duzenlenenDizi || duzenlenenDizi.ad !== formVerisi.ad) {
      try {
        const temelUrl = ["https://api", "tvmaze", "com/search/shows?q="].join(".");
        const cevap = await fetch(temelUrl + encodeURIComponent(formVerisi.ad));

        if (cevap.ok) {
          const sonuclar = await cevap.json();
          const koreDizisi = sonuclar.find(
            (el) =>
              el.show.language === "Korean" ||
              el.show.network?.country?.code === "KR" ||
              el.show.webChannel?.country?.code === "KR"
          );

          const secilenDizi = koreDizisi ? koreDizisi.show : sonuclar[0]?.show;

          if (secilenDizi) {
            if (secilenDizi.image?.medium) {
              bulunanResim = secilenDizi.image.medium;
            }
            if (secilenDizi.id) {
              const bolumUrl =
                ["https://api", "tvmaze", "com/shows/"].join(".") +
                secilenDizi.id +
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
      } catch (hata) {
        console.log("Bilgiler çekilemedi");
      }
    }

    // Eğer İzlenecek veya İzleniyor ise puanı null (boş) olarak kaydet
    const sonPuan = puanVerilebilirMi ? Number(formVerisi.puan || 5) : null;

    kaydet({
      ...formVerisi,
      resim: bulunanResim,
      bolumSayisi,
      puan: sonPuan,
    });
    setFormVerisi(initialDrama);
    setYukleniyor(false);
  };

  return (
    <div className="form-kutu">
      <div className="form-ust">
        {duzenlenenDizi ? "Diziyi Güncelle" : "Yeni Kore Dizisi Ekle"}
      </div>
      <form onSubmit={formuGonder} className="form-icerik">
        <div className="form-grup" style={{ flex: 2 }}>
          <label>Dizi Adı</label>
          <input
            type="text"
            placeholder="Örn: Squid Game, Vincenzo, Mouse..."
            value={formVerisi.ad || ""}
            onChange={(olay) => setFormVerisi({ ...formVerisi, ad: olay.target.value })}
            required
          />
        </div>

        <div className="form-grup">
          <label>Tür</label>
          <select
            value={formVerisi.tur || "Bilim Kurgu"}
            onChange={(olay) => setFormVerisi({ ...formVerisi, tur: olay.target.value })}
          >
            <option value="Bilim Kurgu">Bilim Kurgu</option>
            <option value="Fantastik">Fantastik</option>
            <option value="Gerilim / Gizem">Gerilim / Gizem</option>
            <option value="Aksiyon">Aksiyon</option>
            <option value="Romantik">Romantik</option>
            <option value="Komedi">Komedi</option>
            <option value="Tarihi">Tarihi</option>
            <option value="Dram">Dram</option>
          </select>
        </div>

        <div className="form-grup">
          <label>Durum</label>
          <select
            value={formVerisi.durum || "İzlenecek"}
            onChange={(olay) => setFormVerisi({ ...formVerisi, durum: olay.target.value })}
          >
            <option value="İzlenecek">İzlenecek</option>
            <option value="İzleniyor">İzleniyor</option>
            <option value="İzlendi">İzlendi</option>
            <option value="Favori">Favori</option>
          </select>
        </div>

        {/* Sadece İzlendi veya Favori seçildiğinde Puan kutusu görünür */}
        {puanVerilebilirMi && (
          <div className="form-grup" style={{ minWidth: "130px" }}>
            <label>Puanım</label>
            <select
              value={formVerisi.puan || 5}
              onChange={(olay) =>
                setFormVerisi({ ...formVerisi, puan: Number(olay.target.value) })
              }
            >
              <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
              <option value={4}>⭐⭐⭐⭐ (4)</option>
              <option value={3}>⭐⭐⭐ (3)</option>
              <option value={2}>⭐⭐ (2)</option>
              <option value={1}>⭐ (1)</option>
            </select>
          </div>
        )}

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" className="mor-buton" disabled={yukleniyor}>
            {yukleniyor ? "Aranıyor..." : duzenlenenDizi ? "Kaydet" : "Ekle"}
          </button>
          {duzenlenenDizi && (
            <button type="button" className="btn-iptal" onClick={duzenlemeyiIptalEt}>
              İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
