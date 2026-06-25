// Fungsi Navigasi Halaman
function changeBdayPage(pageNumber) {
    const pages = document.querySelectorAll('.bday-page');
    pages.forEach(page => page.classList.remove('active'));
    
    document.getElementById(`bday-page-${pageNumber}`).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi Peniup Lilin
function blowCandle() {
    document.getElementById('candle-flame').style.display = 'none';
    const statusText = document.getElementById('cake-status');
    statusText.innerHTML = "✨ Lilin ditiup! Semoga semua keinginanmu terwujud... ✨";
    
    document.getElementById('btn-next-gift').style.display = "block";
}

// 🐻 SAKELAR TEMA INTERAKTIF (PINK <-> BIRU) 🐻
function toggleTheme() {
    const htmlElement = document.documentElement;
    const currentTheme = htmlElement.getAttribute('data-theme');
    const themeIcon = document.getElementById('theme-icon');
    
    // Elemen hiasan dekorasi sudut layarnya
    const dec1 = document.getElementById('dec-1');
    const dec3 = document.getElementById('dec-3');
    const welcomeBear = document.getElementById('welcome-bear');

    if (currentTheme === 'pink') {
        // GANTI KE TEMA BIRU (Awan/Kelinci)
        htmlElement.setAttribute('data-theme', 'blue');
        themeIcon.innerText = "☁️";
        
        // Ganti emoji hiasan pinggir biar singkron jadi tema awan/langit biru
        dec1.innerText = "☁️";
        dec3.innerText = "🦕";
        welcomeBear.innerText = "🐰🎂";
    } else {
        // GANTI KE TEMA PINK (Beruang/Bunga)
        htmlElement.setAttribute('data-theme', 'pink');
        themeIcon.innerText = "🌸";
        
        // Kembalikan emoji ke tema bunga/beruang pink manis
        dec1.innerText = "🌸";
        dec3.innerText = "🌷";
        welcomeBear.innerText = "🧸🎂";
    }
}