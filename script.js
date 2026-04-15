let cart = [];
let total = 0;

// NAVIGASI SPA + URL
function navigate(event, pageId) {
    event.preventDefault();

    // sembunyikan semua halaman
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("show");
    });

    // tampilkan halaman
    document.getElementById(pageId).classList.add("show");

    // menu aktif
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
    });
    document.getElementById("nav-" + pageId).classList.add("active");

    // ubah URL tanpa reload
    history.pushState(null, null, "#" + pageId);
}

// LOAD AWAL
window.onload = function () {
    let page = location.hash.replace("#", "") || "home";
    document.getElementById(page).classList.add("show");
    document.getElementById("nav-" + page).classList.add("active");
};

// BACK BUTTON SUPPORT
window.onpopstate = function () {
    let page = location.hash.replace("#", "") || "home";
    navigate(new Event('click'), page);
};

// CART
function addToCart(nama, harga) {
    cart.push({ nama, harga });
    total += harga;
    renderCart();
}

function renderCart() {
    let list = document.getElementById("cart");
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.nama + " - Rp " + item.harga;
        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

// SEARCH
document.addEventListener("keyup", function (e) {
    if (e.target.id === "search") {
        let val = e.target.value.toLowerCase();
        document.querySelectorAll(".produk").forEach(p => {
            let nama = p.querySelector("h3").innerText.toLowerCase();
            p.style.display = nama.includes(val) ? "" : "none";
        });
    }
});

// FORM
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Pesan terkirim!");
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "123") {
        alert("Login berhasil!");
    } else {
        alert("Login gagal!");
    }
});