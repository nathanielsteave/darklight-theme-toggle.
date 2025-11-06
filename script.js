document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Ambil Elemen DOM ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Tentukan tema saat ini
    let isDarkMode = false;

    // --- 2. Fungsi Memuat Tema (PENTING) ---
    // Cek preferensi user dari localStorage
    function loadTheme() {
        try {
            const storedTheme = localStorage.getItem('theme');
            if (storedTheme === 'dark') {
                isDarkMode = true;
                document.body.classList.add('dark-mode');
                
            } else {
                isDarkMode = false;
                document.body.classList.remove('dark-mode');
            }
        } catch (error) {
            console.error("Gagal memuat tema dari localStorage:", error);
        }
    }

    // --- 3. Fungsi Mengganti Tema ---
    function toggleTheme() {
        isDarkMode = !isDarkMode; // Balikkan nilainya
        
        if (isDarkMode) {
            // Ganti ke Dark Mode
            document.body.classList.add('dark-mode');
            // Simpan pilihan
            try {
                localStorage.setItem('theme', 'dark');
            } catch (error) {
                console.error("Gagal menyimpan tema:", error);
            }
        } else {
            // Ganti ke Light Mode
            document.body.classList.remove('dark-mode');
            // Simpan pilihan
            try {
                localStorage.setItem('theme', 'light');
            } catch (error) {
                console.error("Gagal menyimpan tema:", error);
            }
        }
    }

    // --- 4. Event Listener ---
    themeToggleBtn.addEventListener('click', toggleTheme);

    // --- 5. Inisialisasi ---
    loadTheme(); // Terapkan tema yang tersimpan saat halaman dimuat

});