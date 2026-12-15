IZH-RAMADHAN (PWA)
Powered by IZUHA COMPANY TEAM ©2026

Isi: index.html, manifest.webmanifest, sw.js, icons/
Cara pakai: unggah seluruh isi folder ke hosting HTTPS (atau jalankan di localhost).
Service worker dan tombol "Pasang di layar utama" hanya aktif lewat HTTPS/localhost, bukan saat file dibuka langsung (file://).

MEMPERBARUI VERSI (Panduan Aplikasi ikut otomatis)
1. Edit index.html, lalu di bagian atas skrip ubah APP.v (mis. '3.2.0') dan tambah satu entri di RIWAYAT.
2. Jika menambah/mengubah menu, tambahkan satu baris penjelasan di objek PANDUAN dengan kunci yang sama seperti data-t pada tile menu.
   (Jika lupa, halaman Panduan Aplikasi menampilkan "Belum ada penjelasan" dan konsol peramban memberi peringatan.)
3. Unggah ulang index.html. Pengguna selalu mendapat HTML terbaru karena sw.js mengambil index.html dari jaringan lebih dulu
   (cache hanya cadangan saat offline). Tombol "Periksa pembaruan" dan notifikasi "Versi baru tersedia" membandingkan APP.v.
4. Naikkan nomor V di sw.js hanya jika ikon atau manifest berubah.

Setelah MUI menetapkan awal Ramadan dan Idulfitri, isi C.start dan C.eid (format YYYY-MM-DD) dan C.src di bagian atas skrip.

Catatan konten: nomor hadits dan fatwa mengikuti nukilan sumber yang tercantum di tombol "Sumber" dan halaman "Rujukan".
Isi belum ditinjau ustadz; periksa kembali ke kitab aslinya sebelum dirilis.
