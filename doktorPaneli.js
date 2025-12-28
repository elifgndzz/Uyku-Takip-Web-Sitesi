// Aktif doktor kontrolü
const currentUser = localStorage.getItem("currentUser");

if (currentUser !== "cisem.yasar@gmail.com") {
    alert("Yetkisiz erişim!");
    window.location.href = "giris_yap.html";
}

// Hoşgeldin yazısı
document.getElementById("hosgeldin").textContent = "Hoşgeldin 👩‍⚕️ Dr. Çisem";

// Menü geçişleri
document.querySelectorAll(".nav-link[data-page]").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const page = link.getAttribute("data-page");

        document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
        document.getElementById(page).classList.add("active");

        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Hasta listes
const hastalar = [
    { ad: "Ayşe Yıldırım", email: "ayse.yildirim@gmail.com" },
    { ad: "Kubilay Eren", email: "kubilay.elif@gmail.com" }
];

const tbody = document.getElementById("hastaListe");
const select = document.getElementById("hastaSec");

hastalar.forEach(h => {
    tbody.innerHTML += `
        <tr>
            <td>${h.ad}</td>
            <td>${h.email}</td>
            <td><button class="btn btn-sm btn-info">İncele</button></td>
        </tr>
    `;

    select.innerHTML += `<option value="${h.email}">${h.ad}</option>`;
});

// Yorum ekleme
document.getElementById("yorumEkleBtn").addEventListener("click", () => {
    const hasta = select.value;
    const metin = document.getElementById("yorumMetni").value.trim();

    // REGEX KULLANIMI : en az 5 karakter kontrolü
    const regex = /^.{5,}$/;

    if (!regex.test(metin)) {
        alert("Yorum en az 5 karakter olmalıdır");
        return;
    }

    alert("Yorum kaydedildi ✔️");
    document.getElementById("yorumMetni").value = "";
});


// Çıkış
document.getElementById("logoutBtn")?.addEventListener("click", function () {
    localStorage.removeItem("currentUser"); // LocalStorage silme
    window.location.href = "giris_yap.html";
});

