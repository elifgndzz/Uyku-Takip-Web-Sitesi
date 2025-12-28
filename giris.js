/*  
Hocam, aşağıdaki kullanıcılarla giriş yapabilirsiniz:
1- ayse.yildirim@gmail.com / Ayse2024
2- kubilay.elif@gmail.com / kubilay4000
*/
// Kullanıcı verileri
let users = [
    { ad: "Ayşe", soyad: "Yıldırım", email: "ayse.yildirim@gmail.com", sifre: "Ayse2024" },
    { ad: "Talha Kubilay", soyad: "Eren", email: "kubilay.elif@gmail.com", sifre: "kubilay4000" }
];
// LocalStorage'a kaydetme
if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Giriş butonu eventi

//function(e)=durdurmak,engellemek

document.getElementById("kullaniciGirisButon").addEventListener("click", function (e) {
    e.preventDefault();

    let email = document.getElementById("kullaniciEmail").value.trim(); //boşlukları temizlemek için.
    let sifre = document.getElementById("kullaniciSifre").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Kullanıcıyı bul
    let bulunan = users.find(u => u.email === email && u.sifre === sifre);

    if (bulunan) {
        localStorage.setItem("currentUser", email);
        alert("Giriş başarılı!");
        window.location.href = "kullaniciPaneli.html"; // Kullanıcı paneline yönlendir
    } else {
        alert("Email veya şifre hatalı!");
    }
});
