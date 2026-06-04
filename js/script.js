// Menunggu seluruh elemen HTML (DOM) selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. VALIDASI FORM KONTAK (Wajib sesuai soal)
    // ==========================================
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            // Mencegah halaman reload secara default saat tombol diklik
            event.preventDefault();

            // Mengambil nilai dari masing-masing input dan menghapus spasi berlebih
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Validasi 1: Memastikan tidak ada kolom yang kosong
            if (name === "" || email === "" || message === "") {
                alert("Peringatan: Semua kolom (Nama, Email, dan Pesan) wajib diisi!");
                return; // Menghentikan eksekusi lebih lanjut
            }

            // Validasi 2: Memastikan format email valid (menggunakan Regular Expression)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Peringatan: Format email yang Anda masukkan tidak valid!");
                return;
            }

            // Jika semua validasi lolos
            alert(`Terima kasih, ${name}! Pesan Anda telah berhasil divalidasi dan "dikirim".`);
            
            // Mengosongkan form kembali setelah sukses
            contactForm.reset();
        });
    }

    // ==========================================
    // 2. EFEK SCROLL PADA NAVBAR (Bonus Interaktif)
    // ==========================================
    // Menambahkan bayangan pada header saat di-scroll ke bawah agar terlihat lebih modern
    const header = document.querySelector("header");
    
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
        }
    });

});