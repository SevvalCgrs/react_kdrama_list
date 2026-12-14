export default function DramaKart({ dizi, duzenleSec, sil }) {
  const rozetSinifi = (durum) => {
    switch (durum) {
      case "İzlendi":
        return "rozet rozet-izlendi";
      case "İzleniyor":
        return "rozet rozet-izleniyor";
      case "Favori":
        return "rozet rozet-favori";
      default:
        return "rozet rozet-izlenecek";
    }
  };

  const puanGosterilsinMi =
    (dizi.durum === "İzlendi" || dizi.durum === "Favori") && dizi.puan;

  return (
    <div className="ozel-kart">
      {dizi.resim ? (
        <img src={dizi.resim} alt={dizi.ad} className="kart-resim" />
      ) : (
        <div
          className="kart-resim"
          style={{
            background: "linear-gradient(45deg, #ff512f, #8e2de2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.4rem",
          }}
        >
          🎬 K-DRAMA
        </div>
      )}

      <div className="kart-govde">
        <span className={rozetSinifi(dizi.durum)}>{dizi.durum}</span>
        <h3 className="kart-baslik">{dizi.ad}</h3>
        <p className="kart-tur" style={{ marginBottom: "4px" }}>
          Tür: <strong>{dizi.tur}</strong>
        </p>
        {dizi.bolumSayisi && (
          <p className="kart-tur" 
          style={{ 
            fontSize: "0.82rem", 
            color: "#8e2de2", 
            fontWeight: "600", 
            marginBottom: puanGosterilsinMi ? "4px" : "14px" }}>
            📺 {dizi.bolumSayisi} Bölüm
          </p>
        )}

        {puanGosterilsinMi && (
          <p style={{ fontSize: "0.95rem", marginBottom: "14px" }}>
            {"⭐".repeat(dizi.puan)}
          </p>
        )}

        <div className="kart-butonlar">
          <button className="btn-duzenle" onClick={() => duzenleSec(dizi)}>
            Düzenle
          </button>
          <button className="btn-sil" onClick={() => sil(dizi.id)}>
            Sil
          </button>
        </div>
      </div>
    </div>
  );
}
