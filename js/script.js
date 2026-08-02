// Tunggu sampai semua komponen HTML selesai dimasukkan ke halaman
document.addEventListener('DOMContentLoaded', function() {
    
    // Menangani klik global
    document.addEventListener('click', function(e) {
        
        // Tambahkan ini di dalam bagian document.addEventListener('click', ...) yang sudah ada
if (e.target.classList.contains('btn-discover')) {
    // Kita arahkan ke Gallery karena biasanya "Discover More" itu melihat suasana
    const galleryTarget = document.querySelector('#gallery-target');
    
    if (galleryTarget) {
        window.scrollTo({
            top: galleryTarget.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}
        // --- LOGIKA 1: UNTUK NAVBAR (Link <a>) ---
        const targetLink = e.target.closest('a[href^="#"]');
        if (targetLink) {
            e.preventDefault();
            const targetId = targetLink.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            return; // Berhenti di sini jika yang diklik adalah link navbar
        }

        // --- LOGIKA 2: UNTUK TOMBOL EXPLORE MENU (.btn-explore) ---
        if (e.target.classList.contains('btn-explore')) {
            const menuTarget = document.querySelector('#menu-target');
            if (menuTarget) {
                window.scrollTo({
                    top: menuTarget.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Efek Navbar berubah warna saat scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    // Jika tidak ketemu navbar, berhenti agar tidak error
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(29, 20, 18, 0.95)'; 
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        navbar.style.padding = '15px 8%'; // Opsional: navbar sedikit mengecil
    } else {
        navbar.style.background = 'transparent';
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '25px 8%'; // Kembali ke ukuran awal
    }
});
// Logika untuk menggeser Galeri
document.addEventListener('click', function(e) {
    const wrapper = document.querySelector('.gallery-wrapper');
    if (!wrapper) return;

    const scrollAmount = 400; // Jarak geser setiap klik (pixel)

    if (e.target.closest('.btn-next')) {
        wrapper.scrollLeft += scrollAmount;
    }

    if (e.target.closest('.btn-prev')) {
        wrapper.scrollLeft -= scrollAmount;
    }
});