-- ============================================================================
-- Database MySQL: Portal Akademik Mahasiswa - Fatihatul Ikrimah (240511136)
-- Kompatibel dengan: XAMPP / Laragon (MySQL 5.7+ / MySQL 8.0+ / MariaDB 10.4+)
-- Cara Import: Buka phpMyAdmin -> klik tab "Import" -> pilih file ini -> Go/Kirim
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `portal_akademik_fatihatul`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `portal_akademik_fatihatul`;

-- ----------------------------------------------------------------------------
-- 1. Tabel Pengguna (users) - Menyimpan akun Login & Daftar
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(60) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Akun bawaan: username "fatihatul" / password "123456" (SHA-256 kompatibel)
INSERT INTO `users` (`username`, `name`, `password_hash`) VALUES
  ('fatihatul', 'Fatihatul Ikrimah', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92')
ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`);

-- ----------------------------------------------------------------------------
-- 2. Tabel Mata Kuliah (courses)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `courses` (
  `id` VARCHAR(40) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `kelas` VARCHAR(30) NOT NULL,
  `dosen` VARCHAR(120) NOT NULL,
  `nidn` VARCHAR(40) NOT NULL DEFAULT '',
  `sks` INT NOT NULL DEFAULT 3,
  `hari` VARCHAR(30) NOT NULL DEFAULT 'Senin',
  `jam` VARCHAR(40) NOT NULL DEFAULT '07:30 - 10:00',
  `ruang` VARCHAR(40) NOT NULL DEFAULT 'D 406',
  `peserta` INT NOT NULL DEFAULT 30,
  `sort_order` INT NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `courses` (`id`, `name`, `kelas`, `dosen`, `nidn`, `sks`, `hari`, `jam`, `ruang`, `peserta`, `sort_order`) VALUES
  ('imk',  'Interaksi Manusia & Komputer',              'TI25D', 'Muhamad Imam',          '0412068907',       3, 'Senin',  '11:30 - 13:00', 'D 403', 30, 1),
  ('adpl', 'Analisis dan Design PL',                    'TI24D', 'Dian Novianti',         '0421117105',       3, 'Senin',  '13:00 - 15:30', 'D 406', 29, 2),
  ('pbp',  'Pemrograman Berbasis Platform',             'TI24D', 'Dr. Sugiyanto, M.Kom.', '0404067905',       3, 'Senin',  '10:00 - 12:30', 'D 406', 29, 3),
  ('tti',  'Tata Tulis Ilmiah (Metodologi Penelitian)', 'TI24D', 'Harry Gunawan',         '0408118304',       2, 'Selasa', '09:10 - 11:40', 'D 406', 30, 4),
  ('mpti', 'Manajemen Proyek Teknologi Informasi',      'TI24D', 'Gunadi Dwi Hantoro',    '715775065113011',  3, 'Senin',  '07:30 - 10:00', 'D 406', 29, 5),
  ('aik4', 'AIK 4 (Islam dan Ilmu Pengetahuan)',        'TI24D', 'Masdum Mustaqwa',       '0242761662131163', 2, 'Kamis',  '10:00 - 11:40', 'D 405', 26, 6),
  ('aicp', 'AI Computing Platform',                     '24K2B', 'Freddy Wicaksono',      '0402057307',       3, 'Rabu',   '18:00 - 22:00', 'C 303', 31, 7),
  ('arvr', 'Teknologi AR/VR',                           '24K2B', 'Muhamad Imam',          '0412068907',       3, 'Selasa', '13:00 - 15:30', 'D 406', 31, 8)
ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `kelas` = VALUES(`kelas`),
  `dosen` = VALUES(`dosen`),
  `nidn` = VALUES(`nidn`),
  `sks` = VALUES(`sks`),
  `hari` = VALUES(`hari`),
  `jam` = VALUES(`jam`),
  `ruang` = VALUES(`ruang`),
  `peserta` = VALUES(`peserta`);

-- ----------------------------------------------------------------------------
-- 3. Tabel Daftar Tugas & Laporan (tasks)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `tasks` (
  `id` VARCHAR(60) NOT NULL,
  `course_id` VARCHAR(40) NOT NULL,
  `pertemuan` INT DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `due_date` DATE NOT NULL,
  `is_done` TINYINT(1) NOT NULL DEFAULT 0,
  `pdf_name` VARCHAR(255) NOT NULL DEFAULT '',
  `pdf_size` BIGINT NOT NULL DEFAULT 0,
  `pdf_url` VARCHAR(500) NOT NULL DEFAULT '',
  `doc_name` VARCHAR(255) NOT NULL DEFAULT '',
  `doc_size` BIGINT NOT NULL DEFAULT 0,
  `doc_url` VARCHAR(500) NOT NULL DEFAULT '',
  `drive_link` VARCHAR(500) NOT NULL DEFAULT '',
  `journal_link` VARCHAR(500) NOT NULL DEFAULT '',
  `pdf_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `doc_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `drive_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `journal_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_tasks_course` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `tasks` (
  `id`, `course_id`, `pertemuan`, `title`, `description`, `due_date`, `is_done`,
  `pdf_name`, `pdf_size`, `pdf_url`, `doc_name`, `doc_size`, `doc_url`, `drive_link`, `journal_link`
) VALUES
  (
    'zotero-mendeley-adpl', 'adpl', 1,
    'Pertemuan 1: Panduan Manajemen Referensi (Zotero & Mendeley)',
    'Laporan Tugas & Modul Pertemuan 1 ADPL: Panduan alur kerja manajemen referensi akademik menggunakan Zotero, Mendeley, Google Scholar, penyisipan sitasi & daftar pustaka otomatis di Microsoft Word, serta integrasi repositori GitHub.',
    '2026-11-28', 1,
    'Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf', 779381, 'assets/pdfs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf',
    '', 0, '',
    'https://github.com/fatihatulikrimah41-lgtm/Portal-akademik_Fatihatul-ikrimah', ''
  ),
  (
    'tugas-adpl-p2', 'adpl', 2,
    'Pertemuan 2: Pendekatan Analisis Terstruktur dan Berorientasi Objek',
    'Laporan Tugas Individu ADPL Pertemuan 2: Analisis prinsip terstruktur (DFD & ERD), konsep berorientasi objek (objek, kelas, enkapsulasi, pewarisan, polimorfisme), serta perbandingan kedua pendekatan pada studi kasus SIPUS.',
    '2026-11-29', 1,
    'Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.pdf', 223359, 'assets/pdfs/Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.pdf',
    'Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.docx', 352557, 'assets/docs/Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.docx',
    '', ''
  ),
  (
    'tugas-adpl-p3', 'adpl', 3,
    'Pertemuan 3: Rekayasa Kebutuhan dan Teknik Elisitasi',
    'Laporan Tugas Individu ADPL Pertemuan 3: Siklus rekayasa kebutuhan perangkat lunak, pemetaan pemangku kepentingan (stakeholder), instrumen wawancara & observasi elisitasi, serta dokumentasi temuan kebutuhan berkode.',
    '2026-11-29', 1,
    'Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.pdf', 361438, 'assets/pdfs/Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.pdf',
    'Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.docx', 386828, 'assets/docs/Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.docx',
    'https://drive.google.com/drive/folders/1hYJpP7uKkgrCexNysqJWL9k0cs0CD_JZ?usp=sharing', ''
  ),
  (
    'tugas-adpl-p4', 'adpl', 4,
    'Pertemuan 4: Kebutuhan Fungsional, Non-Fungsional, User Story, dan Prioritas MoSCoW',
    'Makalah Tugas Individu ADPL Pertemuan 4: Perumusan kebutuhan fungsional & non-fungsional terukur mengacu ISO/IEC 25010, penyusunan user story (INVEST & Given-When-Then), serta penentuan prioritas MoSCoW.',
    '2026-11-29', 1,
    'Makalah_ADPL_Pertemuan_4_Kebutuhan_User_Story_MoSCoW_240511136.pdf', 419054, 'assets/pdfs/Makalah_ADPL_Pertemuan_4_Kebutuhan_User_Story_MoSCoW_240511136.pdf',
    '', 0, '',
    '', ''
  ),
  (
    'tugas-adpl-p5', 'adpl', 5,
    'Pertemuan 5: Spesifikasi Kebutuhan Perangkat Lunak (SRS)',
    'Laporan Tugas Individu ADPL Pertemuan 5 & 6: Penyusunan dokumen Software Requirements Specification (SRS) SIPUS berdasarkan ISO/IEC/IEEE 29148, atribut kebutuhan terukur, matriks ketertelusuran, dan jawaban latihan mandiri.',
    '2026-12-06', 1,
    'SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf', 294801, 'assets/pdfs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf',
    'SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx', 378828, 'assets/docs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx',
    '', ''
  ),
  (
    'tugas-adpl-p6', 'adpl', 6,
    'Pertemuan 6: Spesifikasi Kebutuhan Perangkat Lunak (SRS) & Validasi Kebutuhan',
    'Laporan Tugas Individu ADPL Pertemuan 5 & 6: Spesifikasi kebutuhan perangkat lunak (SRS) SIPUS berdasarkan ISO/IEC/IEEE 29148, matriks ketertelusuran kebutuhan dua arah (traceability matrix), analisis dampak perubahan, serta evaluasi validasi checklist peer review.',
    '2026-12-06', 1,
    'SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf', 294801, 'assets/pdfs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf',
    'SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx', 378828, 'assets/docs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx',
    '', ''
  ),
  (
    'tugas-adpl-p7', 'adpl', 7,
    'Pertemuan 7: Pemodelan Proses Bisnis dengan Activity Diagram (As-Is dan To-Be)',
    'Laporan Praktikum 2 ADPL Pertemuan 7: Pemodelan proses bisnis peminjaman dan pengembalian buku pada studi kasus SIPUS (Sistem Informasi Perpustakaan Kampus) menggunakan Activity Diagram (As-Is dan To-Be) lengkap dengan swimlane, decision/merge, fork/join, perbandingan proses, serta manfaat yang diharapkan.',
    '2026-12-16', 1,
    'Laporan Praktikum 2 pertemuan 7_Fatihatul ikrimah_240511136_ Activity Diagram SIPUS.pdf', 704958, 'assets/pdfs/Laporan_ADPL_Pertemuan_7_Fatihatul_Ikrimah_240511136.pdf',
    'Laporan Praktikum 2_pertemuan 7_Fatihatul ikrimah_240511136_  Activity Diagram SIPUS.docx', 1217496, 'assets/docs/Laporan_ADPL_Pertemuan_7_Fatihatul_Ikrimah_240511136.docx',
    '', ''
  ),
  (
    'proposal-web1-adpl', 'adpl', NULL,
    'Proposal Pengembangan Sistem (Website 1) - Portal Akademik Mahasiswa',
    'Dokumentasi & Proposal Pengembangan Sistem Portal Akademik Mahasiswa berbasis Single Page Application (SPA) dengan pendekatan Lightweight Front-End (HTML5, Tailwind CSS Glassmorphism, Vanilla JavaScript ES6) pada mata kuliah Analisis & Desain Perangkat Lunak (ADPL).',
    '2026-11-28', 1,
    'Proposal_Website_1_Portal_Akademik_240511136.pdf', 1430248, 'assets/pdfs/Proposal_Website_1_Portal_Akademik_240511136.pdf',
    'Proposal_Website_1_Portal_Akademik_240511136.docx', 8432397, 'assets/docs/Proposal_Website_1_Portal_Akademik_240511136.docx',
    'https://drive.google.com/drive/folders/1-4L5u3i-4vJ7YBASO5_SO8ySZF9P4LqV?usp=sharing',
    'https://drive.google.com/drive/folders/1aiSuQXcu7SjsMxXMoJ6YYG5d1HlaRyx_?usp=sharing'
  ),
  (
    'proposal-web2-csirs-adpl', 'adpl', NULL,
    'Proposal Pengembangan Sistem (Website 2) - C-SIRS (Cyber Security)',
    'Dokumentasi & Proposal Pengembangan Project System bertema Cyber Security: C-SIRS (Cyber Security Incident Response System) berbasis SPA dengan desain Synthwave/Retro-Cyberpunk untuk monitoring, triase tingkat bahaya, dan investigasi insiden siber.',
    '2026-11-28', 1,
    'Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.pdf', 2047768, 'assets/pdfs/Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.pdf',
    'Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.docx', 5502599, 'assets/docs/Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.docx',
    'https://drive.google.com/drive/folders/1cUp3g93QyEdAX4ZJR-qjXEQQVVYXfgrZ?usp=sharing',
    'https://drive.google.com/drive/folders/1aiSuQXcu7SjsMxXMoJ6YYG5d1HlaRyx_?usp=sharing'
  ),
  (
    'quiz-adpl-default', 'adpl', NULL,
    'QUIZ',
    'Soal Quiz: 1. Beri judul Project System Anda, kemudian jelaskan latarbelakang minimal 5 paragraph beserta citasi nya. 2. Jabarkan urgensi penelitiam Anda beserta Manfaat Penelitiam 3. Jelaskan Metode Penelitian yang digunakan. Jelaskan perbedaannya dari penelitian sebelumnya. Buatkan 5 kajian reference sebelumnya ditinjau dari Metode Penelitian! 4. Uraikan tools yang digunakan! 5. Tuliskan Daftar Pustaka. Minimal 30 referensi yg digunakan',
    '2026-11-16', 1,
    '240511136_Fatihatul ikrimah_TI24D_QUIZ.pdf', 0, 'https://drive.google.com/drive/folders/1AralCU0Or88y3FkNgjsDD2ta9tYtxqRI?usp=sharing',
    '', 0, '',
    'https://drive.google.com/drive/folders/1AralCU0Or88y3FkNgjsDD2ta9tYtxqRI?usp=sharing', ''
  ),
  (
    'task-usecase-adpl', 'adpl', NULL,
    'Diagram Use Case Sistem Perpustakaan',
    'Buat use case diagram lengkap dengan aktor, use case, dan relasi.',
    '2026-11-22', 0,
    '', 0, '', '', 0, '', '', ''
  ),
  (
    'task-canva-imk', 'imk', NULL,
    'download aplikasi canva',
    'buat kelompok',
    '2026-11-23', 0,
    '', 0, '', '', 0, '', '', ''
  ),
  (
    'task-studikasus-adpl', 'adpl', NULL,
    'Studi Kasus & Identifikasi Kebutuhan Sistem',
    'Pilih satu studi kasus lalu identifikasi stakeholder, masalah, dan kebutuhan awal.',
    '2026-11-19', 1,
    '', 0, '', '', 0, '', '', ''
  )
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`),
  `description` = VALUES(`description`),
  `pdf_name` = VALUES(`pdf_name`),
  `pdf_size` = VALUES(`pdf_size`),
  `pdf_url` = VALUES(`pdf_url`),
  `doc_name` = VALUES(`doc_name`),
  `doc_size` = VALUES(`doc_size`),
  `doc_url` = VALUES(`doc_url`),
  `drive_link` = VALUES(`drive_link`),
  `journal_link` = VALUES(`journal_link`),
  `pdf_removed` = 0,
  `doc_removed` = 0,
  `drive_removed` = 0;

-- ----------------------------------------------------------------------------
-- 4. Tabel Materi Perkuliahan (materi)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `materi` (
  `id` VARCHAR(60) NOT NULL,
  `course_id` VARCHAR(40) NOT NULL,
  `pertemuan` INT NOT NULL DEFAULT 1,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `link` VARCHAR(500) NOT NULL DEFAULT '',
  `pdf_name` VARCHAR(255) NOT NULL DEFAULT '',
  `pdf_size` BIGINT NOT NULL DEFAULT 0,
  `pdf_url` VARCHAR(500) NOT NULL DEFAULT '',
  `doc_name` VARCHAR(255) NOT NULL DEFAULT '',
  `doc_size` BIGINT NOT NULL DEFAULT 0,
  `doc_url` VARCHAR(500) NOT NULL DEFAULT '',
  `pdf_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `doc_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `link_removed` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_materi_course` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `materi` (
  `id`, `course_id`, `pertemuan`, `title`, `description`, `link`, `pdf_name`, `pdf_size`, `pdf_url`, `doc_name`, `doc_size`, `doc_url`
) VALUES
  (
    'materi-zotero-mendeley-adpl', 'adpl', 1,
    'Pertemuan 1: Panduan Manajemen Referensi (Zotero & Mendeley)',
    'Modul Pembelajaran ADPL Pertemuan 1: Panduan manajemen referensi akademik menggunakan Zotero, Mendeley, Google Scholar, penyisipan sitasi & daftar pustaka otomatis di Microsoft Word, serta version control GitHub.',
    'https://github.com/fatihatulikrimah41-lgtm/Portal-akademik_Fatihatul-ikrimah',
    'Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf', 779381, 'assets/pdfs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf',
    'Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.docx', 1168611, 'assets/docs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.docx'
  ),
  ('materi-adpl-intro', 'adpl', 1, 'Pengantar Analisis dan Desain Perangkat Lunak', 'SDLC, peran analis sistem, dan perbedaan analisis dengan desain.', '', '', 0, '', '', 0, ''),
  (
    'materi-adpl-p2', 'adpl', 2,
    'Pendekatan Analisis Terstruktur dan Berorientasi Objek',
    'Modul Pembelajaran ADPL Pertemuan 2: Prinsip analisis terstruktur (DFD & ERD), konsep dasar berorientasi objek (objek, kelas, enkapsulasi, pewarisan, polimorfisme), serta perbandingan kedua pendekatan pada studi kasus SIPUS.',
    '', 'Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.pdf', 355858, 'assets/pdfs/Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.pdf',
    'Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.docx', 176927, 'assets/docs/Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.docx'
  ),
  (
    'materi-adpl-p3', 'adpl', 3,
    'Rekayasa Kebutuhan dan Teknik Elisitasi',
    'Modul Pembelajaran ADPL Pertemuan 3: Siklus rekayasa kebutuhan iteratif, identifikasi pemangku kepentingan (stakeholder), perbandingan teknik elisitasi (wawancara, observasi, kuesioner, FGD, prototyping), dan dokumentasi temuan berkode.',
    '', 'Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.pdf', 283838, 'assets/pdfs/Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.pdf',
    'Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.docx', 72564, 'assets/docs/Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.docx'
  ),
  (
    'materi-adpl-p4', 'adpl', 4,
    'Kebutuhan Fungsional, Non-Fungsional, User Story, dan MoSCoW',
    'Modul Pembelajaran ADPL Pertemuan 4: Perumusan kebutuhan fungsional & non-fungsional terukur (ISO/IEC 25010), penulisan user story dengan kriteria INVEST & Given-When-Then, serta penentuan prioritas MoSCoW.',
    '', 'Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.pdf', 206538, 'assets/pdfs/Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.pdf',
    'Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.docx', 28527, 'assets/docs/Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.docx'
  ),
  (
    'materi-adpl-p5', 'adpl', 5,
    'Spesifikasi Kebutuhan Perangkat Lunak (SRS)',
    'Modul Pembelajaran ADPL Pertemuan 5: Penyusunan dokumen Software Requirements Specification (SRS) berdasarkan standar ISO/IEC/IEEE 29148, atribut kebutuhan, matriks ketertelusuran (traceability matrix), dan validasi peer review.',
    '', 'Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.pdf', 177506, 'assets/pdfs/Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.pdf',
    'Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.docx', 27868, 'assets/docs/Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.docx'
  ),
  ('materi-imk-1',  'imk',  1, 'Prinsip Dasar Interaksi Manusia & Komputer', 'Konsep usability, user experience, dan sejarah singkat IMK.', '', '', 0, '', '', 0, ''),
  ('materi-imk-2',  'imk',  2, '10 Heuristik Nielsen', 'Sepuluh prinsip evaluasi antarmuka beserta contoh pelanggarannya.', '', '', 0, '', '', 0, ''),
  ('materi-pbp-1',  'pbp',  1, 'Konsep Platform & Framework', 'Perbedaan platform web, mobile, dan desktop serta pemilihan framework.', '', '', 0, '', '', 0, ''),
  ('materi-pbp-2',  'pbp',  2, 'Arsitektur MVC', 'Pemisahan model, view, dan controller dalam aplikasi web.', '', '', 0, '', '', 0, ''),
  ('materi-tti-1',  'tti',  1, 'Dasar Penulisan Ilmiah', 'Struktur karya tulis ilmiah, kaidah bahasa, dan etika kutipan.', '', '', 0, '', '', 0, ''),
  ('materi-tti-2',  'tti',  2, 'Metode Penelitian Kuantitatif & Kualitatif', 'Perbedaan pendekatan, instrumen, dan teknik analisis data.', '', '', 0, '', '', 0, ''),
  ('materi-mpti-1', 'mpti', 1, 'Siklus Hidup Proyek TI', 'Fase inisiasi, perencanaan, eksekusi, pemantauan, dan penutupan proyek.', '', '', 0, '', '', 0, ''),
  ('materi-mpti-2', 'mpti', 2, 'Manajemen Ruang Lingkup & Waktu', 'Penyusunan WBS, estimasi durasi, dan penjadwalan proyek.', '', '', 0, '', '', 0, ''),
  ('materi-aik4-1', 'aik4', 1, 'Islam dan Ilmu Pengetahuan', 'Pandangan Islam tentang ilmu dan hubungan antara akal dan wahyu.', '', '', 0, '', '', 0, ''),
  ('materi-aik4-2', 'aik4', 2, 'Etika dan Tanggung Jawab Ilmuwan', 'Nilai amanah dan tanggung jawab dalam pengembangan teknologi.', '', '', 0, '', '', 0, ''),
  ('materi-aicp-1', 'aicp', 1, 'Pengenalan Platform Komputasi AI', 'Ekosistem GPU, cloud, dan framework untuk pengembangan AI.', '', '', 0, '', '', 0, ''),
  ('materi-aicp-2', 'aicp', 2, 'Pipeline Machine Learning', 'Dari pengumpulan data, pelatihan, evaluasi, hingga deployment model.', '', '', 0, '', '', 0, ''),
  ('materi-arvr-1', 'arvr', 1, 'Dasar Teknologi AR dan VR', 'Perbedaan AR, VR, dan MR serta komponen perangkat kerasnya.', '', '', 0, '', '', 0, ''),
  ('materi-arvr-2', 'arvr', 2, 'Pengembangan AR dengan Unity', 'Tracking, plane detection, dan penempatan objek 3D.', '', '', 0, '', '', 0, '')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`),
  `description` = VALUES(`description`);

-- ----------------------------------------------------------------------------
-- 5. Tabel Pelacak Item Default yang Dihapus (deleted_defaults)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `deleted_defaults` (
  `item_id` VARCHAR(60) NOT NULL,
  `deleted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
