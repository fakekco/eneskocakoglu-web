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

//====filter buttons====
const filterButtons = document.querySelectorAll(".filter-btn");
const cards=document.querySelectorAll(".box");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const chosen = button.dataset.filter;
        cards.forEach(function(card) {
            if (chosen === "all" || card.dataset.kategori === chosen) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
    });
});