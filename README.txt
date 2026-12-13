PAKET PENAMBAHAN SERTIFIKAT — PORTOFOLIO APIKKO OKYA PUTRA

Isi folder:
- sertifikat/: 4 gambar sertifikat yang sudah dioptimalkan.
- certificates-section.html: blok HTML galeri + modal.
- certificates.css: gaya tampilan responsif.
- certificates.js: fitur klik untuk memperbesar gambar.
- README.txt: petunjuk pemasangan.

CARA MEMASANG KE REPOSITORY GITHUB
Repository: https://github.com/mbul92529-alt/Portofolio
Website: https://mbul92529-alt.github.io/Portofolio/

1. Ekstrak ZIP ini.
2. Upload folder `sertifikat` ke root repository (sejajar dengan index.html, style.css, dan script.js).
3. Buka index.html di GitHub, pilih Edit.
4. Cari bagian `<section class="contact-section" id="contact">`.
5. Tempel seluruh isi `certificates-section.html` tepat SEBELUM bagian contact tersebut.
6. Buka style.css, tempel isi `certificates.css` di bagian PALING BAWAH.
7. Buka script.js, tempel isi `certificates.js` di bagian PALING BAWAH.
8. Simpan perubahan dengan Commit changes.
9. Tunggu GitHub Pages memperbarui website, lalu buka kembali link portofolio.

PENTING:
- Jangan menghapus isi website lama.
- Gambar sertifikat Admin Perkantoran berisi tampilan sertifikat dan rincian materi dalam satu gambar, sesuai file yang dikirim.
- Galeri menampilkan empat kartu. Klik gambar untuk memperbesar; tekan Escape atau klik area gelap untuk menutup.
- Menu navigasi saat ini tidak otomatis ditambah tautan sertifikat. Jika ingin tautan menu, tambahkan:
  <a href="#certificates">Sertifikat</a>
  di dalam elemen `<nav class="nav-links">` pada index.html.
