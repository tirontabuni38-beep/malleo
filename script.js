// 1. EFEK SCROLL NAVBAR & MENU MOBILE
const header = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Tutup menu mobile saat link diklik
document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 2. FILTER DESTINASI WISATA
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Ubah tombol aktif
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        cards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || filterValue === category) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// 3. KALKULATOR ESTIMASI BIAYA REAL-TIME
const pilihDestinasi = document.getElementById('pilih-destinasi');
const jumlahOrang = document.getElementById('jumlah-orang');
const durasiHari = document.getElementById('durasi-hari');
const tipeAkomodasi = document.getElementById('tipe-akomodasi');
const hasilEstimasi = document.getElementById('hasil-estimasi');

function hitungBiaya() {
    const hargaPerHari = parseFloat(pilihDestinasi.value) || 0;
    const orang = parseInt(jumlahOrang.value) || 1;
    const hari = parseInt(durasiHari.value) || 1;
    const pengaliAkomodasi = parseFloat(tipeAkomodasi.value) || 1;

    const total = hargaPerHari * orang * hari * pengaliAkomodasi;

    // Format ke mata uang Rupiah
    hasilEstimasi.textContent = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(total);
}

// Jalankan perhitungan setiap kali input berubah
[pilihDestinasi, jumlahOrang, durasiHari, tipeAkomodasi].forEach(el => {
    el.addEventListener('input', hitungBiaya);
});

// Hitung nilai awal saat halaman dimuat
hitungBiaya();

// 4. MODAL DETAIL DESTINASI
const modal = document.getElementById('detail-modal');
const closeModalBtn = document.querySelector('.close-modal');

function bukaModal(judul, deskripsi, harga) {
    document.getElementById('modal-title').textContent = judul;
    document.getElementById('modal-desc').textContent = deskripsi;
    document.getElementById('modal-price').textContent = 'Estimasi Paket: ' + harga;
    modal.style.display = 'flex';
}

function tutupModal() {
    modal.style.display = 'none';
}

closeModalBtn.addEventListener('click', tutupModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        tutupModal();
    }
});

// 5. SIMULASI PENGIRIMAN FORMULIR BOOKING
const bookingForm = document.getElementById('booking-form');
const formFeedback = document.getElementById('form-feedback');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    
    formFeedback.textContent = `Terima kasih, ${nama}! Permintaan jadwal wisata Anda telah kami terima. Tim lokal Papua akan segera menghubungi WhatsApp Anda.`;
    bookingForm.reset();
});