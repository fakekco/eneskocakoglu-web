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

