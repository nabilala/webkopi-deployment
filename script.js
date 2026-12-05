console.log("JavaScript WebKopi berhasil dijalankan!");

// Mengambil semua tombol kategori
const filterButtons = document.querySelectorAll(".filter-btn");

// Mengambil semua card produk
const menuCards = document.querySelectorAll(".menu-card");

// Memberikan event click pada setiap tombol
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Mengambil kategori dari tombol
        const kategori = button.dataset.filter;

        // Menghapus class active pada semua tombol
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Menambahkan class active pada tombol yang diklik
        button.classList.add("active");

        // Memeriksa setiap card produk
        menuCards.forEach(function(card) {

            // Mengambil kategori produk
            const kategoriProduk = card.dataset.category;

            // Menentukan produk yang ditampilkan
            if (kategori === "semua" ||
                kategori === kategoriProduk) {
                card.style.display = "";
            } else {

                card.style.display = "none";
            }
        });
    });
});


// Mengambil elemen form
const contactForm = document.getElementById("contactForm");

// Mengambil elemen untuk menampilkan pesan
const formMessage = document.getElementById("formMessage");

// Menjalankan fungsi ketika form dikirim
contactForm.addEventListener("submit", function(event) {

    // Mencegah halaman melakukan submit otomatis
    event.preventDefault();

    // Mengambil nilai input pengguna
    const nama = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("message").value.trim();

    // Menghapus pesan validasi sebelumnya
    formMessage.textContent = "";
    formMessage.className = "";

    // Memeriksa apakah ada input yang kosong
    if (nama === "" || email === "" || pesan === "") {

        formMessage.textContent =
            "Semua kolom wajib diisi!";

        formMessage.classList.add("error");

        return;
    }

    // Memeriksa format email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(email)) {

        formMessage.textContent =
            "Format email tidak valid!";

        formMessage.classList.add("error");

        return;
    }

    // Menampilkan pesan keberhasilan validasi
    formMessage.textContent =
        "Terima kasih, " + nama +
        "! Form berhasil divalidasi. " +
        "Pesan belum dikirim ke server.";

    formMessage.classList.add("success");

    // Mengosongkan input setelah validasi berhasil
    contactForm.reset();

});


// Mengambil tombol Back to Top
const backToTop = document.getElementById("backToTop");

// Mendeteksi ketika halaman di-scroll
window.addEventListener("scroll", function() {

    // Menampilkan tombol setelah scroll 300 pixel
    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

// Menjalankan aksi ketika tombol diklik
backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
