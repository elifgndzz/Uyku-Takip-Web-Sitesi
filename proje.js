console.log("Proje JS çalışıyor");

// HAKKIMDA KISMI
// ============================
const hakkimdaAlan = document.getElementById("hakkimda");

if (hakkimdaAlan) {         //GENEL STİLİ 

    const container = document.createElement("div");   //Yeni div elementi oluştur.Bunu conteinerda tut.
    container.style.maxWidth = "1200px";
    container.style.margin = "10px auto"; // Üst ve alt boşluk 10px
    container.style.display = "flex";  //yan yana iki metin ayarla.
    container.style.justifyContent = "space-between";
    container.style.gap = "80px"; //iki metin arası boşluk.

    // ---- SOL TARAF ----
    const sol = document.createElement("div");
    sol.style.width = "40%";  //sol metin genişliği

    const h1 = document.createElement("h2");
    h1.textContent = "01 / UYKUNUN ÖNEMİ";
    h1.style.color = "#296bcfff";

    const p1 = document.createElement("p"); //bir paragraf elementi oluştur.
    p1.textContent =
        "Uyku, fiziksel ve zihinsel sağlığın temel yapı taşlarından biridir. " +
        "Düzenli ve kaliteli uyku, bağışıklık sistemini güçlendirir, hafızayı geliştirir " +
        "ve günlük yaşamda daha verimli olmamızı sağlar."+
        "Ayrıca, yeterli uyku ruh halini dengeler ve yaşam kalitesini arttırır." +
        "Bu sayede beden ve zihin, gün boyu karşılaştığı zorluklara karşı daha dirençli hale gelir.";

    p1.style.lineHeight = "1.6";   //paragrafın satır yüksekliği
    p1.style.color = "#ece9e9ff";

    sol.appendChild(h1); //sol taraf divine ekle.
    sol.appendChild(p1);

    // ---- SAĞ TARAF ----
    const sag = document.createElement("div");
    sag.style.width = "45%";
    sag.style.textAlign = "left";

    const h2 = document.createElement("h2");
    h2.textContent = "02 / MİSYONUMUZ";
    h2.style.color = "#296bcfff";

    const p2 = document.createElement("p");
    p2.textContent =
        "Bu web sitesinin amacı, kullanıcıların uyku düzenlerini basit ve anlaşılır bir şekilde takip etmelerini sağlamaktır.Toplanan veriler"+
        "sayesinde kullanıcılar uyku alışkanlıklarını analiz edebilir ve doktorlar bu verileri inceleyerek " +
        "değerlendirmede bulunabilir."+
        "Böylece, sağlıklı uyku alışkanlıkları geliştirerek günlük yaşamda daha enerjik ve verimli olabilirler.";

    p2.style.lineHeight = "1.6";
    p2.style.color = "#ece9e9ff";

    sag.appendChild(h2);
    sag.appendChild(p2);

    container.appendChild(sol);
    container.appendChild(sag);
    hakkimdaAlan.appendChild(container);
}
// DAHA FAZLA ÖZELLİKLER
// ============================
const ozellikAlan = document.getElementById("ozellikler");

if (ozellikAlan) {
    const baslik = document.createElement("h2");
    baslik.textContent = "DAHA FAZLA ÖZELLİK";
    baslik.style.textAlign = "center";
    baslik.style.color = "white";
    baslik.style.margin = "50px 0 30px";

    ozellikAlan.appendChild(baslik); //başlığı özelliklere ekle

    const grid = document.createElement("div");
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(2, 1fr)"; //2 satırda göster
    grid.style.gap = "20px";
    grid.style.maxWidth = "1200px";
    grid.style.margin = "0 auto";

    const ozellikler = [
        { no: "01", baslik: "Yerel Veri", aciklama: "Uyku verileri LocalStorage üzerinde saklanır." },
        { no: "02", baslik: "Doktor Erişimi", aciklama: "Doktorlar hastaların verilerini inceleyebilir." },
        { no: "03", baslik: "Basit Rapor", aciklama: "Veriler anlaşılır grafiklerle sunulur." },
        { no: "04", baslik: "Rozet", aciklama: "Uyku düzenine göre rozet kazanma fırsatı sunulur." }
    ];

    ozellikler.forEach(item => {
        const kart = document.createElement("div");
        kart.style.border = "3px groove #DEE0FC"; //üç boyutlu kenarlık stili
        kart.style.borderRadius = "16px";
        kart.style.padding = "14px";
        kart.style.color = "white";

        const h3 = document.createElement("h3");
        h3.textContent = item.no + " / " + item.baslik;  
        h3.style.color = "#DEE0FC";

        const p = document.createElement("p");
        p.textContent = item.aciklama;

        kart.appendChild(h3);
        kart.appendChild(p);
        grid.appendChild(kart);
    });

    ozellikAlan.appendChild(grid); //tüm gridi özellikler alanına ekle
}

// ============================
// BLOG BÖLÜMÜ
// ============================
const blogAlan = document.getElementById("blog");

if (blogAlan) {
    const baslik = document.createElement("h2");
    baslik.textContent = "BLOG";
    baslik.style.textAlign = "center";
    baslik.style.color = "white";
    baslik.style.margin = "50px 0 30px";

    blogAlan.appendChild(baslik);

    const bloglar = [
        {
            baslik: "Uyku ve Sağlık 🩺",
            kisa: "Uyku, vücudun ve beynin sağlıklı çalışması için temel bir ihtiyaçtır.",
            devami: "Düzenli uyku, metabolizmayı düzenler ve kronik hastalık riskini azaltır.Aynı zamanda duygusal dengemizi korur."
        },
        {
            baslik: "Teknoloji ve Uyku 💻",
            kisa: "Telefonunuzu yatmadan önce kapatmazsanız beyniniz 1 saat daha uyanık kalıyor.",
            devami: "Yeni bir araştırmaya göre, yatmadan hemen önce telefon veya tablet kullanan kişiler, mavi ışık nedeniyle melatonin"+
            "üretiminin azalmasıyla uykuya geçişte ortalama 60 dakika kaybediyor. Uzmanlar, dijital cihaz kullanımını sınırlamanın hem "+
            "daha hızlı uyumayı hem de daha kaliteli uyumayı sağladığını vurguluyor."
        },
        {
            baslik: "Uyku ve Yemek 🥗",
            kisa: "Bilim insanları daha fazla meyve ve sebze tüketmenin uyku kalitesini %16 artırdığını buldu.",
            devami: "Yeni bir araştırma, günlük beslenmede meyve ve sebze miktarını artırmanın gece uykusunu belirgin şekilde"+
            "iyileştirdiğini gösterdi. Çalışmada katılımcılar günde beş bardak kadar meyve ve sebze tükettiklerinde,uyku parçalanmasının"+
            "azaldığı ve daha dinlendirici bir uyku deneyimi yaşadıkları tespit edildi."
        }
    ];

        bloglar.forEach(yazi => {
        const kutu = document.createElement("div");
        kutu.style.background="#140836ff"
        kutu.style.padding = "15px";
        kutu.style.marginBottom = "15px";
        kutu.style.borderRadius = "12px";
        kutu.style.color = "white";

        const h3 = document.createElement("h3");
        h3.textContent = yazi.baslik;

        const p = document.createElement("p");
        p.textContent = yazi.kisa;

        const devam = document.createElement("span"); //devam span oluştur.
        devam.textContent = yazi.devami;
        devam.style.display = "none"; //başlangıçta gizli

        const btn = document.createElement("button");
        btn.textContent = "Devamını Oku"; //buton yazısı
        btn.style.marginTop = "10px";
        

        btn.addEventListener("click", function () { //butona tıklandığında fonksiyonu
            devam.style.display = "inline";
            btn.style.display = "none";   //butonu gizle
        });

        p.appendChild(devam);
        kutu.appendChild(h3);
        kutu.appendChild(p);
        kutu.appendChild(btn);

        blogAlan.appendChild(kutu);
    });
}
