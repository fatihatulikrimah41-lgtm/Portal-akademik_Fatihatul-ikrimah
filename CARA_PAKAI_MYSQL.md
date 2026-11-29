# Panduan Menjalankan Portal Akademik dengan MySQL (XAMPP / Laragon)

Tampilan website **tidak berubah sedikit pun**, namun seluruh data (**Akun Login/Daftar**, **Daftar Tugas**, **Mata Kuliah**, **Materi Perkuliahan**, serta **Upload File PDF/Word**) otomatis tersimpan permanen ke database **MySQL** saat dijalankan di XAMPP / Laragon.

> Saat dibuka di GitHub Pages (tanpa server PHP/MySQL), website tetap berjalan normal menggunakan penyimpanan browser seperti biasa tanpa error.

---

## Langkah Cepat di XAMPP (Windows)

1. Buka **XAMPP Control Panel**, lalu klik **Start** pada **Apache** dan **MySQL**.
2. Salin seluruh isi folder repositori ini ke dalam folder:
   ```text
   C:\xampp\htdocs\Portal-akademik_Fatihatul-ikrimah
   ```
3. *(Opsional — juga dibuat otomatis)* Buka `http://localhost/phpmyadmin`:
   - Klik tab **Import** -> **Choose File** -> pilih file `database/portal_akademik.sql` -> klik **Import / Go**.
   - Database **`portal_akademik_fatihatul`** beserta 5 tabel (`users`, `courses`, `tasks`, `materi`, `deleted_defaults`) langsung terbentuk lengkap dengan data awal.
   - *(Catatan: walaupun langkah ke-3 dilewati, saat pertama kali membuka web di localhost, `api/config.php` akan otomatis membuatkan database & tabelnya untuk Anda!)*
4. Buka di browser:
   ```text
   http://localhost/Portal-akademik_Fatihatul-ikrimah/
   ```
5. Login menggunakan akun bawaan (`fatihatul` / `123456`) atau buat akun baru lewat menu **Daftar**. Semua perubahan tambah/ubah/hapus tugas, mata kuliah, materi, maupun upload file PDF/Word langsung tersimpan di MySQL (`portal_akademik_fatihatul`) dan dapat dicek langsung di **phpMyAdmin**.

---

## Struktur File Backend & Database

- `database/portal_akademik.sql` — Skema tabel & data awal MySQL siap *import* di phpMyAdmin.
- `api/config.php` — Konfigurasi koneksi PDO MySQL (`127.0.0.1`, user `root`, password kosong `""`, database `portal_akademik_fatihatul`).
- `api/auth.php` — Endpoint autentikasi **Masuk** & **Daftar** ke tabel `users` (mendukung `password_hash` Bcrypt).
- `api/data.php` — Endpoint baca (`GET`) & simpan sinkronisasi (`POST`) tabel `courses`, `tasks`, `materi`, dan `deleted_defaults`.
- `api/upload.php` — Endpoint penyimpanan fisik file lampiran `.pdf` dan `.docx` ke folder `uploads/`.
