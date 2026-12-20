// ====upper button====
const yukariBtn = document.getElementById("yukari-btn");
window.addEventListener("scroll", function() {
    if (window.scrollY > 100) {
        yukariBtn.classList.add("show");
    } else {
        yukariBtn.classList.remove("show");
    }
});
yukariBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ====theme button====
const temaBtn = document.getElementById("tema-btn");

if (localStorage.getItem("tema") === "acik") {
    document.body.classList.add("acik");
    temaBtn.textContent = "🌙";
}
temaBtn.addEventListener("click", function () {
    document.body.classList.toggle("acik");
    if (document.body.classList.contains("acik")) {
        localStorage.setItem("tema", "acik");
        temaBtn.textContent = "🌙";
    } else {
        localStorage.removeItem("tema");
        temaBtn.textContent = "☀️";
    }
});

//====filter kurfonk====
function filtreyiKur() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".box");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const chosen = button.dataset.filter;
            cards.forEach(function (card) {
                if (chosen === "all" || card.dataset.kategori === chosen) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });
            button.classList.add("active");
        });
    });
}
//====popup kurfonk====
function popupKur(yazilar) {
    const modal = document.getElementById("yazi-modal");
    const kartlar = document.querySelectorAll(".box");

    kartlar.forEach(function (kart, ) {
        kart.addEventListener("click", function () {
            const yazi =yazilar[kart.dataset.index];

            document.getElementById("modal-baslik").textContent = yazi.baslik;
            document.getElementById("modal-tarih").textContent = yazi.tarih;
            document.getElementById("modal-icerik").textContent = yazi.icerik;

            modal.showModal();
        });
    });

    document.getElementById("modal-kapat").addEventListener("click", function () {
        modal.close();
    });
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });
}

//====blog posts====
const blogAlani = document.getElementById("blog-yazilari");

if (blogAlani) { 
    fetch("/api/yazilar")
        .then(function (response) {
            return response.json();
        })
        .then(function (yazilar) {
            let html = "";
            yazilar.forEach(function (yazi, i) {
                html += `
                    <article class="box" data-index="${i}" data-kategori="${yazi.kategori}">
                        <h3>${yazi.baslik}</h3>
                        <h1>${yazi.tarih}</h1>
                        <p>${yazi.ozet}</p>
                    </article>
                `;
            });
            blogAlani.innerHTML = html;

            filtreyiKur();
            popupKur(yazilar);
        });
}

//====form massages
function showMessage(message, isError) {
    const mesajAlani =document.getElementById("form-mesaj");
    mesajAlani.textContent = message;
    mesajAlani.className = isError ? "hata" : "basarili";
}

//====sign up====
const kayitFormu = document.getElementById("kayit-formu");

if (kayitFormu){
    kayitFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        const sifre= document.getElementById("password").value;
        const sifreTekrar= document.getElementById("confirm_password").value;

        if (sifre.length < 8 ){
            showMessage("Şifre en az 8 karakter olmalıdır.", true);
            return;
        }
        if (sifre !== sifreTekrar){
            showMessage("Şifreler eşleşmiyor.", true);
            return;
        }

        fetch("/api/kayit", {
            method: "POST",
            headers: { "Content-Type":"application/json" },
            body: JSON.stringify({
                kullanici_adi: document.getElementById("username").value,
                email: document.getElementById("email").value,
                ad_soyad: document.getElementById("fullname").value,
                sifre: sifre
            })
        })
            .then(function (response) {
                return response.json();
            })
            .then(function(veri){
                if (veri.hata){
                    showMessage(veri.hata, true);
                } else{
                    showMessage("Kayıt başarılı! Giriş yapabilirsiniz.", false);
                    setTimeout(function(){
                        window.location.href = "Sign_In.html";    
                    }, 1500);
                }
            });
    });
}

//====sign in====
const girisFormu = document.getElementById("sign-in");
if (girisFormu){
    girisFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        fetch("/api/giris", {
            method: "POST",
            headers: { "Content-Type":"application/json" },
            body: JSON.stringify({
                kullanici_adi: document.getElementById("sign-in-username").value,
                sifre: document.getElementById("sign-in-password").value
            })
        })
            .then(function (response) {
                return response.json();
            })
            .then(function(veri){
                if (veri.hata){
                    showMessage(veri.hata, true);
                } else{
                    showMessage("Giriş başarılı!", false);
                    setTimeout(function(){
                        window.location.href = "Mainpage.html";    
                    }, 1500);
                }
            });
    });
}

//==== header: logged in/out====
const girisBtn = document.querySelector(".btn-sgnin");

if (girisBtn) {
    fetch("/api/ben")
        .then(function (response) {
            return response.json();
        })
        .then(function (veri) {
            if (veri.giris_yapti){
                girisBtn.textContent = "Çıkış Yap("+ veri.kullanici_adi + ")";
                girisBtn.href="#";
                girisBtn.addEventListener("click", function (event) {
                    event.preventDefault();
                    fetch("/api/cikis", { method: "POST" })
                        .then(function(){
                            window.location.reload();
                        });
                });
            }
        });
}
