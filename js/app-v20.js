/* [v20] Portal Akademik - Fatihatul Ikrimah (Updated: Proposal Website 1 & Website 2 C-SIRS + PDF Preview & Upload) */
(function () {
  window.PORTAL_BUILD = "v31-20261216";
  try { console.log("Portal build", window.PORTAL_BUILD); } catch (e) {}
  const K = {
    users: "portalAkademik.v12.users",
    session: "portalAkademik.session",
    data: "portalAkademik.v12.data",
  };
  const DEFAULT_DRIVE_LINK =
    "https://drive.google.com/drive/folders/1AralCU0Or88y3FkNgjsDD2ta9tYtxqRI?usp=sharing";
  const PROPOSAL_WEB1_DRIVE_LINK =
    "https://drive.google.com/drive/folders/1-4L5u3i-4vJ7YBASO5_SO8ySZF9P4LqV?usp=sharing";
  const PROPOSAL_WEB2_DRIVE_LINK =
    "https://drive.google.com/drive/folders/1cUp3g93QyEdAX4ZJR-qjXEQQVVYXfgrZ?usp=sharing";
  const JURNAL_DRIVE_LINK =
    "https://drive.google.com/drive/folders/1aiSuQXcu7SjsMxXMoJ6YYG5d1HlaRyx_?usp=sharing";
  const REMOVED_PERTEMUAN_DRIVE_LINK =
    "https://drive.google.com/drive/folders/1V4zRSZ7iXmQU1P0Ca7w6fT8FB_h6SbM_?usp=sharing";
  const DEFAULT_PDF_NAME = "240511136_Fatihatul ikrimah_TI24D_QUIZ.pdf";

  const PROPOSAL_WEB1 = {
    id: "proposal-web1-adpl",
    courseId: "adpl",
    title: "Proposal Pengembangan Sistem (Website 1) - Portal Akademik Mahasiswa",
    desc: "Dokumentasi & Proposal Pengembangan Sistem Portal Akademik Mahasiswa berbasis Single Page Application (SPA) dengan pendekatan Lightweight Front-End (HTML5, Tailwind CSS Glassmorphism, Vanilla JavaScript ES6) pada mata kuliah Analisis & Desain Perangkat Lunak (ADPL).",
    due: "2026-11-28",
    done: true,
    pdfId: "",
    pdfName: "Proposal_Website_1_Portal_Akademik_240511136.pdf",
    pdfSize: 1430248,
    pdfUrl: "assets/pdfs/Proposal_Website_1_Portal_Akademik_240511136.pdf",
    docId: "",
    docName: "Proposal_Website_1_Portal_Akademik_240511136.docx",
    docSize: 8432397,
    docUrl: "assets/docs/Proposal_Website_1_Portal_Akademik_240511136.docx",
    driveLink: PROPOSAL_WEB1_DRIVE_LINK,
    journalLink: JURNAL_DRIVE_LINK,
  };

  const PROPOSAL_WEB2 = {
    id: "proposal-web2-csirs-adpl",
    courseId: "adpl",
    title: "Proposal Pengembangan Sistem (Website 2) - C-SIRS (Cyber Security)",
    desc: "Dokumentasi & Proposal Pengembangan Project System bertema Cyber Security: C-SIRS (Cyber Security Incident Response System) berbasis SPA dengan desain Synthwave/Retro-Cyberpunk untuk monitoring, triase tingkat bahaya, dan investigasi insiden siber.",
    due: "2026-11-28",
    done: true,
    pdfId: "",
    pdfName: "Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.pdf",
    pdfSize: 2047768,
    pdfUrl: "assets/pdfs/Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.docx",
    docSize: 5502599,
    docUrl: "assets/docs/Proposal_Website_2_CSIRS_Fatihatul_Ikrimah_240511136.docx",
    driveLink: PROPOSAL_WEB2_DRIVE_LINK,
    journalLink: JURNAL_DRIVE_LINK,
  };

  const QUIZ_DEFAULT = {
    id: "quiz-adpl-default",
    courseId: "adpl",
    title: "QUIZ",
    desc: "Soal Quiz: 1. Beri judul Project System Anda, kemudian jelaskan latarbelakang minimal 5 paragraph beserta citasi nya. 2. Jabarkan urgensi penelitiam Anda beserta Manfaat Penelitiam 3. Jelaskan Metode Penelitian yang digunakan. Jelaskan perbedaannya dari penelitian sebelumnya. Buatkan 5 kajian reference sebelumnya ditinjau dari Metode Penelitian! 4. Uraikan tools yang digunakan! 5. Tuliskan Daftar Pustaka. Minimal 30 referensi yg digunakan",
    due: "2026-11-16",
    done: true,
    pdfId: "",
    pdfName: DEFAULT_PDF_NAME,
    pdfSize: 0,
    pdfUrl: DEFAULT_DRIVE_LINK,
    driveLink: DEFAULT_DRIVE_LINK,
  };

  const ZOTERO_MENDELEY_TASK = {
    id: "zotero-mendeley-adpl",
    courseId: "adpl",
    pertemuan: 1,
    title: "Pertemuan 1: Panduan Manajemen Referensi (Zotero & Mendeley)",
    desc: "Laporan Tugas & Modul Pertemuan 1 ADPL: Panduan alur kerja manajemen referensi akademik menggunakan Zotero, Mendeley, Google Scholar, penyisipan sitasi & daftar pustaka otomatis di Microsoft Word, serta integrasi repositori GitHub.",
    due: "2026-11-28",
    done: true,
    pdfId: "",
    pdfName: "Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf",
    pdfSize: 779381,
    pdfUrl: "assets/pdfs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf",
    docId: "",
    docName: "240511136_FATIHATUL IKRIMAH_TI24D.docx",
    docSize: 1168611,
    docUrl: "assets/docs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/10p8K4ODRbW3ulm8cmFXM9InV1n9d00hI?usp=sharing",
    journalLink: "https://github.com/fatihatulikrimah41-lgtm/Portal-akademik_Fatihatul-ikrimah",
  };

  const ADPL_TASK_P2 = {
    id: "tugas-adpl-p2",
    courseId: "adpl",
    pertemuan: 2,
    title: "Pertemuan 2: Pendekatan Analisis Terstruktur dan Berorientasi Objek",
    desc: "Laporan Tugas Individu ADPL Pertemuan 2: Analisis prinsip terstruktur (DFD & ERD), konsep berorientasi objek (objek, kelas, enkapsulasi, pewarisan, polimorfisme), serta perbandingan kedua pendekatan pada studi kasus SIPUS.",
    due: "2026-11-29",
    done: true,
    pdfId: "",
    pdfName: "Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.pdf",
    pdfSize: 223359,
    pdfUrl: "assets/pdfs/Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.docx",
    docSize: 352557,
    docUrl: "assets/docs/Makalah_ADPL_Pertemuan_2_Fatihatul_Ikrimah_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/1l9OZBgVzkZgLCNTflWvIcQoOLgUsuwkt?usp=sharing",
  };

  const ADPL_TASK_P3 = {
    id: "tugas-adpl-p3",
    courseId: "adpl",
    pertemuan: 3,
    title: "Pertemuan 3: Rekayasa Kebutuhan dan Teknik Elisitasi",
    desc: "Laporan Tugas Individu ADPL Pertemuan 3: Siklus rekayasa kebutuhan perangkat lunak, pemetaan pemangku kepentingan (stakeholder), instrumen wawancara & observasi elisitasi, serta dokumentasi temuan kebutuhan berkode.",
    due: "2026-11-29",
    done: true,
    pdfId: "",
    pdfName: "Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.pdf",
    pdfSize: 361438,
    pdfUrl: "assets/pdfs/Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.docx",
    docSize: 386828,
    docUrl: "assets/docs/Laporan_ADPL_Pertemuan_3_Fatihatul_Ikrimah_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/1ZfF1CcT_QJzyGBXi9TBRJdCoWMcvTpC6?usp=sharing",
    journalLink: "https://drive.google.com/drive/folders/1OwxmFYqzf2Vi8OohRf0OsRdF3nIR7Bzj?usp=sharing",
  };

  const ADPL_TASK_P4 = {
    id: "tugas-adpl-p4",
    courseId: "adpl",
    pertemuan: 4,
    title: "Pertemuan 4: Kebutuhan Fungsional, Non-Fungsional, User Story, dan Prioritas MoSCoW",
    desc: "Makalah Tugas Individu ADPL Pertemuan 4: Perumusan kebutuhan fungsional & non-fungsional terukur mengacu ISO/IEC 25010, penyusunan user story (INVEST & Given-When-Then), serta penentuan prioritas MoSCoW.",
    due: "2026-11-29",
    done: true,
    pdfId: "",
    pdfName: "240511136_Fatihatul ikrimah_TI24D_KEBUTUHAN FUNGSIONAL, NON-FUNGSIONAL,USER STORY, DAN PRIORITAS MOSCOW.pdf",
    pdfSize: 419054,
    pdfUrl: "assets/pdfs/Makalah_ADPL_Pertemuan_4_Kebutuhan_User_Story_MoSCoW_240511136.pdf",
    docId: "",
    docName: "240511136_Fatihatul ikrimah_TI24D_KEBUTUHAN FUNGSIONAL, NON-FUNGSIONAL,USER STORY, DAN PRIORITAS MOSCOW.docx",
    docSize: 368537,
    docUrl: "assets/docs/Makalah_ADPL_Pertemuan_4_Kebutuhan_User_Story_MoSCoW_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/11hFsYeQh-V1ead9Mw126iBrkNEAvK7Mg?usp=sharing",
  };

  const ADPL_TASK_P5 = {
    id: "tugas-adpl-p5",
    courseId: "adpl",
    pertemuan: 5,
    title: "Pertemuan 5: Spesifikasi Kebutuhan Perangkat Lunak (SRS)",
    desc: "Laporan Tugas Individu ADPL Pertemuan 5 & 6: Penyusunan dokumen Software Requirements Specification (SRS) SIPUS berdasarkan ISO/IEC/IEEE 29148, atribut kebutuhan terukur, matriks ketertelusuran, dan jawaban latihan mandiri.",
    due: "2026-12-06",
    done: true,
    pdfId: "",
    pdfName: "SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf",
    pdfSize: 294801,
    pdfUrl: "assets/pdfs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx",
    docSize: 378828,
    docUrl: "assets/docs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/1JdomKkne-FuZukH-NeQfQ_O3DpoBAUyi?usp=sharing",
  };

  const ADPL_TASK_P6 = {
    id: "tugas-adpl-p6",
    courseId: "adpl",
    pertemuan: 6,
    title: "Pertemuan 6: Spesifikasi Kebutuhan Perangkat Lunak (SRS) & Validasi Kebutuhan",
    desc: "Laporan Tugas Individu ADPL Pertemuan 5 & 6: Spesifikasi kebutuhan perangkat lunak (SRS) SIPUS berdasarkan ISO/IEC/IEEE 29148, matriks ketertelusuran kebutuhan dua arah (traceability matrix), analisis dampak perubahan, serta evaluasi validasi checklist peer review.",
    due: "2026-12-06",
    done: true,
    pdfId: "",
    pdfName: "SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf",
    pdfSize: 294801,
    pdfUrl: "assets/pdfs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx",
    docSize: 378828,
    docUrl: "assets/docs/SRS_SIPUS_Pertemuan_5_dan_6_Fatihatul_Ikrimah_240511136.docx",
    driveLink: "https://drive.google.com/drive/folders/1VjKXQENlvQ5HLZCBTKqfa4E8w2JDVjgH?usp=sharing",
  };

  const ADPL_TASK_P7 = {
    id: "tugas-adpl-p7",
    courseId: "adpl",
    pertemuan: 7,
    title: "Pertemuan 7: Pemodelan Proses Bisnis dengan Activity Diagram (As-Is dan To-Be)",
    desc: "Laporan Praktikum 2 ADPL Pertemuan 7: Pemodelan proses bisnis peminjaman dan pengembalian buku pada studi kasus SIPUS (Sistem Informasi Perpustakaan Kampus) menggunakan Activity Diagram (As-Is dan To-Be) lengkap dengan swimlane, decision/merge, fork/join, perbandingan proses, serta manfaat yang diharapkan.",
    due: "2026-12-16",
    done: true,
    pdfId: "",
    pdfName: "Laporan Praktikum 2 pertemuan 7_Fatihatul ikrimah_240511136_ Activity Diagram SIPUS.pdf",
    pdfSize: 704958,
    pdfUrl: "assets/pdfs/Laporan_ADPL_Pertemuan_7_Fatihatul_Ikrimah_240511136.pdf",
    docId: "",
    docName: "Laporan Praktikum 2_pertemuan 7_Fatihatul ikrimah_240511136_  Activity Diagram SIPUS.docx",
    docSize: 1217496,
    docUrl: "assets/docs/Laporan_ADPL_Pertemuan_7_Fatihatul_Ikrimah_240511136.docx",
    driveLink: "",
  };

  const ZOTERO_MENDELEY_MATERI = {
    id: "materi-zotero-mendeley-adpl",
    courseId: "adpl",
    pertemuan: 1,
    title: "Pertemuan 1: Panduan Manajemen Referensi (Zotero & Mendeley)",
    desc: "Modul Pembelajaran ADPL Pertemuan 1: Panduan manajemen referensi akademik menggunakan Zotero, Mendeley, Google Scholar, penyisipan sitasi & daftar pustaka otomatis di Microsoft Word, serta version control GitHub.",
    link: "https://github.com/fatihatulikrimah41-lgtm/Portal-akademik_Fatihatul-ikrimah",
    pdfId: "",
    pdfName: "Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf",
    pdfSize: 779381,
    pdfUrl: "assets/pdfs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.pdf",
    docId: "",
    docName: "Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.docx",
    docSize: 1168611,
    docUrl: "assets/docs/Pertemuan_1_Panduan_Manajemen_Referensi_Zotero_Mendeley_240511136.docx",
  };

  const ADPL_MODUL_P2 = {
    id: "materi-adpl-p2",
    courseId: "adpl",
    pertemuan: 2,
    title: "Pendekatan Analisis Terstruktur dan Berorientasi Objek",
    desc: "Modul Pembelajaran ADPL Pertemuan 2: Prinsip analisis terstruktur (DFD & ERD), konsep dasar berorientasi objek (objek, kelas, enkapsulasi, pewarisan, polimorfisme), serta perbandingan kedua pendekatan pada studi kasus SIPUS.",
    link: "",
    pdfId: "",
    pdfName: "Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.pdf",
    pdfSize: 355858,
    pdfUrl: "assets/pdfs/Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.pdf",
    docId: "",
    docName: "Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.docx",
    docSize: 176927,
    docUrl: "assets/docs/Modul_ADPL_Pertemuan_2_Analisis_Terstruktur_dan_OO.docx",
  };

  const ADPL_MODUL_P3 = {
    id: "materi-adpl-p3",
    courseId: "adpl",
    pertemuan: 3,
    title: "Rekayasa Kebutuhan dan Teknik Elisitasi",
    desc: "Modul Pembelajaran ADPL Pertemuan 3: Siklus rekayasa kebutuhan iteratif, identifikasi pemangku kepentingan (stakeholder), perbandingan teknik elisitasi (wawancara, observasi, kuesioner, FGD, prototyping), dan dokumentasi temuan berkode.",
    link: "",
    pdfId: "",
    pdfName: "Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.pdf",
    pdfSize: 283838,
    pdfUrl: "assets/pdfs/Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.pdf",
    docId: "",
    docName: "Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.docx",
    docSize: 72564,
    docUrl: "assets/docs/Modul_ADPL_Pertemuan_3_Rekayasa_Kebutuhan_dan_Elisitasi.docx",
  };

  const ADPL_MODUL_P4 = {
    id: "materi-adpl-p4",
    courseId: "adpl",
    pertemuan: 4,
    title: "Kebutuhan Fungsional, Non-Fungsional, User Story, dan MoSCoW",
    desc: "Modul Pembelajaran ADPL Pertemuan 4: Perumusan kebutuhan fungsional & non-fungsional terukur (ISO/IEC 25010), penulisan user story dengan kriteria INVEST & Given-When-Then, serta penentuan prioritas MoSCoW.",
    link: "",
    pdfId: "",
    pdfName: "Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.pdf",
    pdfSize: 206538,
    pdfUrl: "assets/pdfs/Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.pdf",
    docId: "",
    docName: "Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.docx",
    docSize: 28527,
    docUrl: "assets/docs/Modul_ADPL_Pertemuan_4_Kebutuhan_Fungsional_User_Story_MoSCoW.docx",
  };

  const ADPL_MODUL_P5 = {
    id: "materi-adpl-p5",
    courseId: "adpl",
    pertemuan: 5,
    title: "Spesifikasi Kebutuhan Perangkat Lunak (SRS)",
    desc: "Modul Pembelajaran ADPL Pertemuan 5: Penyusunan dokumen Software Requirements Specification (SRS) berdasarkan standar ISO/IEC/IEEE 29148, atribut kebutuhan, matriks ketertelusuran (traceability matrix), dan validasi peer review.",
    link: "",
    pdfId: "",
    pdfName: "Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.pdf",
    pdfSize: 177506,
    pdfUrl: "assets/pdfs/Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.pdf",
    docId: "",
    docName: "Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.docx",
    docSize: 27868,
    docUrl: "assets/docs/Modul_ADPL_Pertemuan_5_Spesifikasi_Kebutuhan_SRS.docx",
  };

  const ADPL_MODUL_P6 = {
    id: "materi-adpl-p6",
    courseId: "adpl",
    pertemuan: 6,
    title: "Spesifikasi Kebutuhan Perangkat Lunak (SRS) & Validasi Kebutuhan",
    desc: "Modul Pembelajaran ADPL Pertemuan 6: Fungsi dokumen SRS, struktur SRS berdasarkan ISO/IEC/IEEE 29148, matriks ketertelusuran (traceability matrix), dan validasi kebutuhan melalui peer review.",
    link: "",
    pdfId: "",
    pdfName: "Modul_ADPL_Pertemuan_6_Spesifikasi_Kebutuhan_SRS_Validasi.pdf",
    pdfSize: 93671,
    pdfUrl: "assets/pdfs/Modul_ADPL_Pertemuan_6_Spesifikasi_Kebutuhan_SRS_Validasi.pdf",
    docId: "",
    docName: "Modul_ADPL_Pertemuan_6_Spesifikasi_Kebutuhan_SRS_Validasi.docx",
    docSize: 27868,
    docUrl: "assets/docs/Modul_ADPL_Pertemuan_6_Spesifikasi_Kebutuhan_SRS_Validasi.docx",
  };

  const MANDATORY_DEFAULT_TASKS = [
    ZOTERO_MENDELEY_TASK,
    ADPL_TASK_P2,
    ADPL_TASK_P3,
    ADPL_TASK_P4,
    ADPL_TASK_P5,
    ADPL_TASK_P6,
    ADPL_TASK_P7,
    PROPOSAL_WEB1,
    PROPOSAL_WEB2,
    QUIZ_DEFAULT,
  ];
  const MANDATORY_DEFAULT_MATERI = [
    ZOTERO_MENDELEY_MATERI,
    ADPL_MODUL_P2,
    ADPL_MODUL_P3,
    ADPL_MODUL_P4,
    ADPL_MODUL_P5,
    ADPL_MODUL_P6,
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c]
    );
  const uid = () => Math.random().toString(36).slice(2, 9);
  const read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch (e) {
      return d;
    }
  };
  const write = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
  const fmtSize = (bytes) => {
    const n = Number(bytes);
    if (!n || isNaN(n)) return "";
    if (n < 1024) return n + " B";
    if (n < 1048576) return (n / 1024).toFixed(1) + " KB";
    return (n / 1048576).toFixed(2) + " MB";
  };
  const isLocalAssetPath = (url) =>
    /^(assets\/|\.\/assets\/|uploads\/|\.\/uploads\/)/i.test(String(url || "").trim());
  const isCloudFileUrl = (url) =>
    /^https?:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//i.test(String(url || "").trim());
  const isDirectFileUrl = (url) => isLocalAssetPath(url) || isCloudFileUrl(url);
  const normalizeUrl = (url) => {
    const s = String(url || "").trim();
    if (!s) return "";
    if (isLocalAssetPath(s)) return s.replace(/^\.\//, "");
    if (/^https?:\/\//i.test(s)) return s;
    return "https://" + s;
  };

  // Penyimpanan file PDF lokal menggunakan IndexedDB (mendukung file besar & persisten antar refresh)
  const PdfStore = (() => {
    const DB_NAME = "portalAkademik.files.v1";
    const STORE = "pdfs";
    const memFallback = new Map();

    function openDb() {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) return reject(new Error("IndexedDB tidak tersedia"));
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const idb = e.target.result;
          if (!idb.objectStoreNames.contains(STORE)) {
            idb.createObjectStore(STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function saveFile(file) {
      const id = "pdf_" + Date.now().toString(36) + "_" + uid();
      const buffer = await file.arrayBuffer();
      const record = {
        id,
        name: file.name,
        size: file.size,
        type: file.type || "application/pdf",
        buffer,
        savedAt: Date.now(),
      };
      try {
        const idb = await openDb();
        await new Promise((resolve, reject) => {
          const tx = idb.transaction(STORE, "readwrite");
          tx.objectStore(STORE).put(record);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        idb.close();
      } catch (e) {
        memFallback.set(id, record);
      }
      return { pdfId: id, pdfName: file.name, pdfSize: file.size };
    }

    async function getFile(id) {
      if (!id) return null;
      let rec = memFallback.get(id) || null;
      if (!rec) {
        try {
          const idb = await openDb();
          rec = await new Promise((resolve, reject) => {
            const tx = idb.transaction(STORE, "readonly");
            const req = tx.objectStore(STORE).get(id);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
          });
          idb.close();
        } catch (e) {
          rec = null;
        }
      }
      if (!rec) return null;
      const blob =
        rec.blob instanceof Blob
          ? rec.blob
          : new Blob([rec.buffer], { type: rec.type || "application/pdf" });
      return { ...rec, blob };
    }

    async function deleteFile(id) {
      if (!id) return;
      memFallback.delete(id);
      try {
        const idb = await openDb();
        await new Promise((resolve, reject) => {
          const tx = idb.transaction(STORE, "readwrite");
          tx.objectStore(STORE).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        idb.close();
      } catch (e) {}
    }

    return { saveFile, getFile, deleteFile };
  })();

  const dayOffset = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    d.setHours(0, 0, 0, 0);
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  };
  const daysLeft = (iso) =>
    Math.round(
      (new Date(iso + "T00:00:00") - new Date().setHours(0, 0, 0, 0)) / 86400000
    );
  const fmtDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso || "-";
    return d.toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  function seed() {
    const courses = [
      { id: "imk", name: "Interaksi Manusia & Komputer", kelas: "TI25D", dosen: "Muhamad Imam", nidn: "0412068907", sks: 3, hari: "Senin", jam: "11:30 - 13:00", ruang: "D 403", peserta: 30 },
      { id: "adpl", name: "Analisis dan Design PL", kelas: "TI24D", dosen: "Dian Novianti", nidn: "0421117105", sks: 3, hari: "Senin", jam: "13:00 - 15:30", ruang: "D 406", peserta: 29 },
      { id: "pbp", name: "Pemrograman Berbasis Platform", kelas: "TI24D", dosen: "Dr. Sugiyanto, M.Kom.", nidn: "0404067905", sks: 3, hari: "Senin", jam: "10:00 - 12:30", ruang: "D 406", peserta: 29 },
      { id: "tti", name: "Tata Tulis Ilmiah (Metodologi Penelitian)", kelas: "TI24D", dosen: "Harry Gunawan", nidn: "0408118304", sks: 2, hari: "Selasa", jam: "09:10 - 11:40", ruang: "D 406", peserta: 30 },
      { id: "mpti", name: "Manajemen Proyek Teknologi Informasi", kelas: "TI24D", dosen: "Gunadi Dwi Hantoro", nidn: "715775065113011", sks: 3, hari: "Senin", jam: "07:30 - 10:00", ruang: "D 406", peserta: 29 },
      { id: "aik4", name: "AIK 4 (Islam dan Ilmu Pengetahuan)", kelas: "TI24D", dosen: "Masdum Mustaqwa", nidn: "0242761662131163", sks: 2, hari: "Kamis", jam: "10:00 - 11:40", ruang: "D 405", peserta: 26 },
      { id: "aicp", name: "AI Computing Platform", kelas: "24K2B", dosen: "Freddy Wicaksono", nidn: "0402057307", sks: 3, hari: "Rabu", jam: "18:00 - 22:00", ruang: "C 303", peserta: 31 },
      { id: "arvr", name: "Teknologi AR/VR", kelas: "24K2B", dosen: "Muhamad Imam", nidn: "0412068907", sks: 3, hari: "Selasa", jam: "13:00 - 15:30", ruang: "D 406", peserta: 31 },
    ];
    const t = (courseId, title, desc, d, done, extra = {}) => ({
      id: extra.id || uid(),
      courseId,
      title,
      desc,
      due: extra.due || dayOffset(d),
      done: !!done,
      pdfId: extra.pdfId || "",
      pdfName: extra.pdfName || "",
      pdfSize: extra.pdfSize || 0,
      pdfUrl: extra.pdfUrl || "",
      driveLink: extra.driveLink || "",
    });
    const tasks = [
      { ...ZOTERO_MENDELEY_TASK },
      { ...ADPL_TASK_P2 },
      { ...ADPL_TASK_P3 },
      { ...ADPL_TASK_P4 },
      { ...ADPL_TASK_P5 },
      { ...ADPL_TASK_P6 },
      { ...ADPL_TASK_P7 },
      { ...PROPOSAL_WEB1 },
      { ...PROPOSAL_WEB2 },
      t("adpl", "Diagram Use Case Sistem Perpustakaan", "Buat use case diagram lengkap dengan aktor, use case, dan relasi.", 2, false, {
        id: "task-usecase-adpl",
        due: "2026-11-22",
      }),
      t("imk", "download aplikasi canva", "buat kelompok", 3, false, {
        id: "task-canva-imk",
        due: "2026-11-23",
      }),
      { ...QUIZ_DEFAULT },
      t("adpl", "Studi Kasus & Identifikasi Kebutuhan Sistem", "Pilih satu studi kasus lalu identifikasi stakeholder, masalah, dan kebutuhan awal.", -1, true, {
        id: "task-studikasus-adpl",
        due: "2026-11-19",
      }),
    ];
    const m = (courseId, pertemuan, title, desc) => ({
      id: uid(),
      courseId,
      pertemuan,
      title,
      desc,
      link: "",
      pdfId: "",
      pdfName: "",
      pdfSize: 0,
      pdfUrl: "",
    });
    const materi = [
      { ...ZOTERO_MENDELEY_MATERI },
      m("adpl", 1, "Pengantar Analisis dan Desain Perangkat Lunak", "SDLC, peran analis sistem, dan perbedaan analisis dengan desain."),
      { ...ADPL_MODUL_P2 },
      { ...ADPL_MODUL_P3 },
      { ...ADPL_MODUL_P4 },
      { ...ADPL_MODUL_P5 },
      { ...ADPL_MODUL_P6 },
      m("imk", 1, "Prinsip Dasar Interaksi Manusia & Komputer", "Konsep usability, user experience, dan sejarah singkat IMK."),
      m("imk", 2, "10 Heuristik Nielsen", "Sepuluh prinsip evaluasi antarmuka beserta contoh pelanggarannya."),
      m("pbp", 1, "Konsep Platform & Framework", "Perbedaan platform web, mobile, dan desktop serta pemilihan framework."),
      m("pbp", 2, "Arsitektur MVC", "Pemisahan model, view, dan controller dalam aplikasi web."),
      m("tti", 1, "Dasar Penulisan Ilmiah", "Struktur karya tulis ilmiah, kaidah bahasa, dan etika kutipan."),
      m("tti", 2, "Metode Penelitian Kuantitatif & Kualitatif", "Perbedaan pendekatan, instrumen, dan teknik analisis data."),
      m("mpti", 1, "Siklus Hidup Proyek TI", "Fase inisiasi, perencanaan, eksekusi, pemantauan, dan penutupan proyek."),
      m("mpti", 2, "Manajemen Ruang Lingkup & Waktu", "Penyusunan WBS, estimasi durasi, dan penjadwalan proyek."),
      m("aik4", 1, "Islam dan Ilmu Pengetahuan", "Pandangan Islam tentang ilmu dan hubungan antara akal dan wahyu."),
      m("aik4", 2, "Etika dan Tanggung Jawab Ilmuwan", "Nilai amanah dan tanggung jawab dalam pengembangan teknologi."),
      m("aicp", 1, "Pengenalan Platform Komputasi AI", "Ekosistem GPU, cloud, dan framework untuk pengembangan AI."),
      m("aicp", 2, "Pipeline Machine Learning", "Dari pengumpulan data, pelatihan, evaluasi, hingga deployment model."),
      m("arvr", 1, "Dasar Teknologi AR dan VR", "Perbedaan AR, VR, dan MR serta komponen perangkat kerasnya."),
      m("arvr", 2, "Pengembangan AR dengan Unity", "Tracking, plane detection, dan penempatan objek 3D."),
    ];
    return { courses, tasks, materi, deletedDefaultIds: [] };
  }

  function ensureDefaultTasksInDb() {
    if (!db || !Array.isArray(db.tasks)) return false;
    if (!Array.isArray(db.deletedDefaultIds)) db.deletedDefaultIds = [];
    let changed = false;

    // Patch sekali jalan (v20): data lama di browser/MySQL sering menyimpan flag
    // pdfRemoved/docRemoved/driveRemoved dan flag patchV19 sehingga PDF, Word, dan link
    // Drive baru tidak pernah muncul. Di sini semuanya dipulihkan satu kali, lalu
    // penghapusan manual berikutnya tetap dihormati.
    // Penanda juga disimpan di deletedDefaultIds supaya ikut tersimpan di MySQL (XAMPP).
    if (!db.patchV20 && !db.deletedDefaultIds.includes("__patchV20")) {
      const isP3Title = (t) =>
        t.id === "tugas-adpl-p3" || /pertemuan\s*3.*rekayasa\s*kebutuhan/i.test(String(t.title || ""));
      const p3Old = db.tasks.filter(isP3Title);
      if (p3Old.length) {
        const keepDone = p3Old.some((t) => t.done);
        db.tasks = db.tasks.filter((t) => !isP3Title(t));
        db.tasks.push({ ...ADPL_TASK_P3, done: keepDone || ADPL_TASK_P3.done });
      }
      for (const def of MANDATORY_DEFAULT_TASKS) {
        if (db.deletedDefaultIds.includes(def.id)) continue;
        const ex = db.tasks.find((t) => t.id === def.id);
        if (!ex) continue;
        if (def.pdfUrl && isLocalAssetPath(def.pdfUrl) && (ex.pdfRemoved || (!ex.pdfId && !ex.pdfUrl))) {
          ex.pdfId = "";
          ex.pdfName = def.pdfName;
          ex.pdfSize = def.pdfSize || 0;
          ex.pdfUrl = def.pdfUrl;
          delete ex.pdfRemoved;
        }
        if (def.docUrl && (ex.docRemoved || (!ex.docId && !ex.docUrl))) {
          ex.docId = "";
          ex.docName = def.docName;
          ex.docSize = def.docSize || 0;
          ex.docUrl = def.docUrl;
          delete ex.docRemoved;
        }
        if (def.driveLink && (ex.driveRemoved || !ex.driveLink)) {
          ex.driveLink = def.driveLink;
          delete ex.driveRemoved;
        }
      }
      db.patchV16 = db.patchV17 = db.patchV18 = db.patchV19 = db.patchV20 = true;
      if (!db.deletedDefaultIds.includes("__patchV20")) db.deletedDefaultIds.push("__patchV20");
      changed = true;
    }

    // Patch sekali jalan (v25): selaraskan tugas Pertemuan 1-6 persis dengan folder Google Drive
    // (nama file, Word Pertemuan 1 & 3, tautan folder Drive P1-P6, dan Referensi Jurnal P3).
    if (!db.patchV25 && !db.deletedDefaultIds.includes("__patchV25")) {
      const pTasks = [
        ZOTERO_MENDELEY_TASK,
        ADPL_TASK_P2,
        ADPL_TASK_P3,
        ADPL_TASK_P4,
        ADPL_TASK_P5,
        ADPL_TASK_P6,
      ];
      for (const def of pTasks) {
        if (db.deletedDefaultIds.includes(def.id)) continue;
        const ex = db.tasks.find((t) => t.id === def.id);
        if (!ex) continue;
        if (!ex.pdfId && !ex.pdfRemoved && def.pdfUrl) {
          ex.pdfName = def.pdfName;
          ex.pdfSize = def.pdfSize || 0;
          ex.pdfUrl = def.pdfUrl;
        }
        if (!ex.docId && !ex.docRemoved && def.docUrl) {
          ex.docName = def.docName;
          ex.docSize = def.docSize || 0;
          ex.docUrl = def.docUrl;
        }
        if (!ex.driveRemoved && def.driveLink) {
          ex.driveLink = def.driveLink;
        }
        if (!ex.journalRemoved && def.journalLink) {
          ex.journalLink = def.journalLink;
        }
      }
      db.patchV25 = true;
      db.deletedDefaultIds.push("__patchV25");
      changed = true;
    }

    // Patch sekali jalan (v27): perbarui Referensi Jurnal P3 dan tambahkan Word P4 sesuai Google Drive terbaru
    if (!db.patchV27 && !db.deletedDefaultIds.includes("__patchV27")) {
      if (!db.deletedDefaultIds.includes("tugas-adpl-p3")) {
        const p3 = db.tasks.find((t) => t.id === "tugas-adpl-p3");
        if (p3 && !p3.journalRemoved) {
          p3.journalLink = ADPL_TASK_P3.journalLink;
        }
      }
      if (!db.deletedDefaultIds.includes("tugas-adpl-p4")) {
        const p4 = db.tasks.find((t) => t.id === "tugas-adpl-p4");
        if (p4) {
          if (!p4.docId && !p4.docRemoved) {
            p4.docName = ADPL_TASK_P4.docName;
            p4.docSize = ADPL_TASK_P4.docSize;
            p4.docUrl = ADPL_TASK_P4.docUrl;
          }
          if (p4.journalLink && /1FjS0AlbCntihfkKwx3B7wzYb8FhlMhbn/i.test(p4.journalLink)) {
            p4.journalLink = "";
          }
        }
      }
      db.patchV27 = true;
      db.deletedDefaultIds.push("__patchV27");
      changed = true;
    }

    // Patch sekali jalan (v28): perbarui PDF + Word Pertemuan 2, 3, 5 & 6 serta Proposal Website 2 (Fatihatul_Ikrimah)
    if (!db.patchV28 && !db.deletedDefaultIds.includes("__patchV28")) {
      const updatedTasks = [
        ADPL_TASK_P2,
        ADPL_TASK_P3,
        ADPL_TASK_P5,
        ADPL_TASK_P6,
        PROPOSAL_WEB2,
      ];
      for (const def of updatedTasks) {
        if (db.deletedDefaultIds.includes(def.id)) continue;
        const ex = db.tasks.find((t) => t.id === def.id);
        if (!ex) continue;
        if (!ex.pdfId && def.pdfUrl) {
          ex.pdfName = def.pdfName;
          ex.pdfSize = def.pdfSize || 0;
          ex.pdfUrl = def.pdfUrl;
          delete ex.pdfRemoved;
        }
        if (!ex.docId && def.docUrl) {
          ex.docName = def.docName;
          ex.docSize = def.docSize || 0;
          ex.docUrl = def.docUrl;
          delete ex.docRemoved;
        }
        if (def.desc) ex.desc = def.desc;
        if (def.due && (def.id === "tugas-adpl-p5" || def.id === "tugas-adpl-p6")) {
          ex.due = def.due;
        }
      }
      db.patchV28 = true;
      db.deletedDefaultIds.push("__patchV28");
      changed = true;
    }

    // Patch sekali jalan (v30): tautkan PDF + Word Pertemuan 7 (Activity Diagram SIPUS)
    if (!db.patchV30 && !db.deletedDefaultIds.includes("__patchV30")) {
      if (!db.deletedDefaultIds.includes(ADPL_TASK_P7.id)) {
        const ex = db.tasks.find((t) => t.id === ADPL_TASK_P7.id);
        if (ex) {
          if (!ex.pdfId && ADPL_TASK_P7.pdfUrl) {
            ex.pdfName = ADPL_TASK_P7.pdfName;
            ex.pdfSize = ADPL_TASK_P7.pdfSize || 0;
            ex.pdfUrl = ADPL_TASK_P7.pdfUrl;
            delete ex.pdfRemoved;
          }
          if (!ex.docId && ADPL_TASK_P7.docUrl) {
            ex.docName = ADPL_TASK_P7.docName;
            ex.docSize = ADPL_TASK_P7.docSize || 0;
            ex.docUrl = ADPL_TASK_P7.docUrl;
            delete ex.docRemoved;
          }
        }
      }
      db.patchV30 = true;
      db.deletedDefaultIds.push("__patchV30");
      changed = true;
    }

    // Patch sekali jalan (v31): samakan nama tampilan PDF + Word Pertemuan 7 dengan nama file asli
    if (!db.patchV31 && !db.deletedDefaultIds.includes("__patchV31")) {
      if (!db.deletedDefaultIds.includes(ADPL_TASK_P7.id)) {
        const ex = db.tasks.find((t) => t.id === ADPL_TASK_P7.id);
        if (ex) {
          if (!ex.pdfId && ADPL_TASK_P7.pdfUrl) {
            ex.pdfName = ADPL_TASK_P7.pdfName;
            ex.pdfSize = ADPL_TASK_P7.pdfSize || 0;
            ex.pdfUrl = ADPL_TASK_P7.pdfUrl;
            delete ex.pdfRemoved;
          }
          if (!ex.docId && ADPL_TASK_P7.docUrl) {
            ex.docName = ADPL_TASK_P7.docName;
            ex.docSize = ADPL_TASK_P7.docSize || 0;
            ex.docUrl = ADPL_TASK_P7.docUrl;
            delete ex.docRemoved;
          }
        }
      }
      db.patchV31 = true;
      db.deletedDefaultIds.push("__patchV31");
      changed = true;
    }

    for (const def of MANDATORY_DEFAULT_TASKS) {
      if (db.deletedDefaultIds.includes(def.id)) continue;
      let existing = db.tasks.find(
        (t) => t.id === def.id || (def.id === "quiz-adpl-default" && t.title === "QUIZ")
      );
      if (!existing) {
        db.tasks.push({ ...def });
        changed = true;
      } else {
        if (def.pertemuan && !existing.pertemuan) {
          existing.pertemuan = def.pertemuan;
          changed = true;
        }
        if (def.id === "zotero-mendeley-adpl") {
          if (!existing.title || !existing.title.includes("Pertemuan 1")) {
            existing.title = def.title;
            existing.desc = def.desc;
            changed = true;
          }
          if (!existing.pertemuan) {
            existing.pertemuan = 1;
            changed = true;
          }
          if (!existing.pdfId && !existing.pdfRemoved && existing.pdfUrl !== def.pdfUrl) {
            existing.pdfName = def.pdfName;
            existing.pdfSize = def.pdfSize;
            existing.pdfUrl = def.pdfUrl;
            changed = true;
          }
        }
        if (!existing.pdfId && !existing.pdfRemoved) {
          if (!existing.pdfName) {
            existing.pdfName = def.pdfName;
            changed = true;
          }
          if (!existing.pdfSize && def.pdfSize) {
            existing.pdfSize = def.pdfSize;
            changed = true;
          }
          if (!existing.pdfUrl || (def.id === "quiz-adpl-default" && existing.pdfUrl.startsWith("./"))) {
            existing.pdfUrl = def.pdfUrl;
            changed = true;
          }
        }
        if (!def.docUrl && existing.docUrl && /^assets\/docs\/Laporan_ADPL_/i.test(existing.docUrl)) {
          existing.docId = "";
          existing.docName = "";
          existing.docSize = 0;
          existing.docUrl = "";
          changed = true;
        }
        if (!existing.docId && !existing.docRemoved && def.docUrl) {
          if (!existing.docName || existing.docUrl !== def.docUrl) {
            existing.docName = def.docName;
            existing.docSize = def.docSize || 0;
            existing.docUrl = def.docUrl;
            changed = true;
          }
        }
        if (existing.driveLink === REMOVED_PERTEMUAN_DRIVE_LINK) {
          existing.driveLink = def.driveLink || "";
          changed = true;
        }
        const isOldProposalPlaceholderLink =
          (def.id === "proposal-web1-adpl" &&
            (existing.driveLink === "https://github.com/fatihatulikrimah41-lgtm/Portal-akademik_Fatihatul-ikrimah" ||
              existing.driveLink === PROPOSAL_WEB2_DRIVE_LINK)) ||
          (def.id === "proposal-web2-csirs-adpl" &&
            existing.driveLink === "https://private-c-sirs-1.onrender.com");
        if ((!existing.driveLink || isOldProposalPlaceholderLink) && !existing.driveRemoved && def.driveLink) {
          existing.driveLink = def.driveLink;
          changed = true;
        }
        if (!existing.journalLink && !existing.journalRemoved && def.journalLink) {
          existing.journalLink = def.journalLink;
          changed = true;
        }
      }
    }
    return changed;
  }

  function ensureDefaultMateriInDb() {
    if (!db || !Array.isArray(db.materi)) return false;
    if (!Array.isArray(db.deletedDefaultIds)) db.deletedDefaultIds = [];
    let changed = false;

    // Patch sekali jalan (v13): pastikan modul Pertemuan 6 tampil walau data lama di browser
    // pernah menandainya terhapus. Setelah itu penghapusan manual tetap dihormati.
    if (!db.patchV13) {
      db.deletedDefaultIds = db.deletedDefaultIds.filter((id) => id !== "materi-adpl-p6");
      db.materi = db.materi.filter((m) => m.id !== "materi-adpl-p6");
      db.patchV13 = true;
      changed = true;
    }

    const oldUmlIdx = db.materi.findIndex(
      (m) => m.courseId === "adpl" && Number(m.pertemuan) === 2 && m.title === "Pemodelan dengan UML" && !m.pdfName
    );
    if (oldUmlIdx !== -1 && !db.deletedDefaultIds.includes("materi-adpl-p2")) {
      db.materi.splice(oldUmlIdx, 1);
      changed = true;
    }

    for (const def of MANDATORY_DEFAULT_MATERI) {
      if (db.deletedDefaultIds.includes(def.id)) continue;
      let existing = db.materi.find((m) => m.id === def.id);
      if (!existing) {
        db.materi.push({ ...def });
        changed = true;
      } else {
        if (def.id === "materi-zotero-mendeley-adpl") {
          if (!existing.title || !existing.title.includes("Pertemuan 1")) {
            existing.title = def.title;
            existing.desc = def.desc;
            changed = true;
          }
          if (!existing.pdfId && !existing.pdfRemoved && existing.pdfUrl !== def.pdfUrl) {
            existing.pdfName = def.pdfName;
            existing.pdfSize = def.pdfSize;
            existing.pdfUrl = def.pdfUrl;
            changed = true;
          }
        }
        if (!existing.pdfId && !existing.pdfRemoved) {
          if (!existing.pdfName) {
            existing.pdfName = def.pdfName;
            changed = true;
          }
          if (!existing.pdfSize && def.pdfSize) {
            existing.pdfSize = def.pdfSize;
            changed = true;
          }
          if (!existing.pdfUrl) {
            existing.pdfUrl = def.pdfUrl;
            changed = true;
          }
          if (def.link && !existing.link && !existing.linkRemoved) {
            existing.link = def.link;
            changed = true;
          }
        }
        if (!existing.docId && !existing.docRemoved && def.docUrl) {
          if (!existing.docName || existing.docUrl !== def.docUrl) {
            existing.docName = def.docName;
            existing.docSize = def.docSize || 0;
            existing.docUrl = def.docUrl;
            changed = true;
          }
        }
      }
    }
    return changed;
  }

  let mysqlActive = false;
  let mysqlSyncTimer = null;
  let cloudActive = false;
  let cloudSyncTimer = null;

  function getSupabaseConfig() {
    const cfg = window.SUPABASE_CONFIG || {};
    const url = String(cfg.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(cfg.anonKey || "").trim();
    const bucket = String(cfg.bucket || "portal-files").trim() || "portal-files";
    if (!url || !anonKey) return null;
    return { url, anonKey, bucket };
  }

  function setSyncBadge(label, tone = "emerald") {
    const clsMap = {
      emerald: {
        desktop:
          "inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5 shadow-sm",
        mobile:
          "inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5 shrink-0",
        icon: "fas fa-cloud text-emerald-600",
      },
      amber: {
        desktop:
          "inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 shadow-sm",
        mobile:
          "inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5 shrink-0",
        icon: "fas fa-cloud text-amber-500",
      },
      rose: {
        desktop:
          "inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-full px-3 py-1.5 shadow-sm",
        mobile:
          "inline-flex items-center gap-1 text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-full px-2 py-0.5 shrink-0",
        icon: "fas fa-exclamation-circle text-rose-500",
      },
    };
    const st = clsMap[tone] || clsMap.emerald;
    const d = $("syncStatusDesktop");
    if (d) {
      d.className = st.desktop;
      d.innerHTML = `<i class="${st.icon}"></i><span>${esc(label)}</span>`;
    }
    const m = $("syncStatusMobile");
    if (m) {
      m.className = st.mobile;
      const shortLabel = label.replace("Cloud Aktif", "Cloud").replace("Lokal (Browser)", "Lokal");
      m.innerHTML = `<i class="${st.icon} text-[9px]"></i> <span>${esc(shortLabel)}</span>`;
    }
  }

  async function pushDbToMysql() {
    if (!mysqlActive) return;
    try {
      await fetch("api/data.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(db),
      });
    } catch (e) {}
  }

  function scheduleMysqlSync() {
    if (!mysqlActive) return;
    if (mysqlSyncTimer) clearTimeout(mysqlSyncTimer);
    mysqlSyncTimer = setTimeout(() => {
      pushDbToMysql();
    }, 80);
  }

  async function pushDbToCloud() {
    if (!cloudActive) return;
    const cfg = getSupabaseConfig();
    if (!cfg) return;
    setSyncBadge("Menyimpan...", "amber");
    try {
      const resp = await fetch(`${cfg.url}/rest/v1/portal_state?on_conflict=id`, {
        method: "POST",
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify({
          id: "main",
          payload: db,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      setSyncBadge("Cloud Aktif", "emerald");
    } catch (e) {
      setSyncBadge("Gagal Sync", "rose");
    }
  }

  function scheduleCloudSync() {
    if (!cloudActive) return;
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      pushDbToCloud();
    }, 120);
  }

  async function uploadFileToSupabase(file) {
    const cfg = getSupabaseConfig();
    if (!cfg) return null;
    const safeName = String(file.name || "dokumen")
      .replace(/[^a-zA-Z0-9._-]+/g, "_")
      .slice(-120);
    const key = `${Date.now()}_${uid()}_${safeName}`;
    const resp = await fetch(`${cfg.url}/storage/v1/object/${encodeURIComponent(cfg.bucket)}/${key}`, {
      method: "POST",
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${cfg.anonKey}`,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "true",
      },
      body: file,
    });
    if (!resp.ok) throw new Error("Upload gagal (" + resp.status + ")");
    return {
      id: "",
      name: file.name,
      size: file.size,
      url: `${cfg.url}/storage/v1/object/public/${encodeURIComponent(cfg.bucket)}/${key}`,
    };
  }

  async function saveAttachmentSmart(file) {
    if (cloudActive) {
      try {
        const uploaded = await uploadFileToSupabase(file);
        if (uploaded && uploaded.url) return uploaded;
      } catch (e) {}
    }
    if (mysqlActive) {
      try {
        const fd = new FormData();
        fd.append("file", file);
        const resp = await fetch("api/upload.php", { method: "POST", body: fd });
        const txt = await resp.text();
        const json = JSON.parse(txt);
        if (resp.ok && json && json.ok && json.fileUrl) {
          return {
            id: "",
            name: json.fileName || file.name,
            size: Number(json.fileSize) || file.size,
            url: json.fileUrl,
          };
        }
      } catch (e) {}
    }
    const saved = await PdfStore.saveFile(file);
    return {
      id: saved.pdfId,
      name: saved.pdfName,
      size: saved.pdfSize,
      url: "",
    };
  }

  async function pullFromSupabase(isInitial = false) {
    const cfg = getSupabaseConfig();
    if (!cfg) return false;
    try {
      const resp = await fetch(`${cfg.url}/rest/v1/portal_state?id=eq.main&select=payload`, {
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
        },
        cache: "no-store",
      });
      if (!resp.ok) return false;
      const rows = await resp.json();
      cloudActive = true;
      const remote = Array.isArray(rows) && rows[0] && rows[0].payload ? rows[0].payload : null;
      if (!remote || !Array.isArray(remote.courses) || !remote.courses.length) {
        if (isInitial) {
          ensureDefaultTasksInDb();
          ensureDefaultMateriInDb();
          await pushDbToCloud();
        }
        setSyncBadge("Cloud Aktif", "emerald");
        return true;
      }
      db = {
        courses: Array.isArray(remote.courses) ? remote.courses : [],
        tasks: Array.isArray(remote.tasks) ? remote.tasks : [],
        materi: Array.isArray(remote.materi) ? remote.materi : [],
        deletedDefaultIds: Array.isArray(remote.deletedDefaultIds) ? remote.deletedDefaultIds : [],
      };
      const c1 = ensureDefaultTasksInDb();
      const c2 = ensureDefaultMateriInDb();
      write(K.data, db);
      renderAll();
      if (c1 || c2) {
        await pushDbToCloud();
      } else {
        setSyncBadge("Cloud Aktif", "emerald");
      }
      return true;
    } catch (e) {
      if (isInitial) {
        cloudActive = false;
        setSyncBadge("Lokal (Browser)", "amber");
      }
      return false;
    }
  }

  async function initSupabaseBackend() {
    const cfg = getSupabaseConfig();
    if (!cfg) {
      setSyncBadge("Lokal (Browser)", "amber");
      return;
    }
    setSyncBadge("Menghubungkan...", "amber");
    const ok = await pullFromSupabase(true);
    if (ok) {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && cloudActive && !cloudSyncTimer) {
          pullFromSupabase(false);
        }
      });
    }
  }

  async function initMysqlBackend() {
    if (!/^https?:$/i.test(window.location.protocol)) return;
    try {
      const resp = await fetch("api/data.php", { cache: "no-store" });
      if (!resp.ok) return;
      const txt = await resp.text();
      if (!txt || txt.trim().startsWith("<?php")) return;
      const json = JSON.parse(txt);
      if (!json || json.ok !== true || json.source !== "mysql") return;

      mysqlActive = true;
      setSyncBadge("MySQL Aktif", "emerald");
      if (json.empty || !json.data || !Array.isArray(json.data.courses) || !json.data.courses.length) {
        ensureDefaultTasksInDb();
        ensureDefaultMateriInDb();
        await pushDbToMysql();
      } else {
        db = {
          courses: Array.isArray(json.data.courses) ? json.data.courses : [],
          tasks: Array.isArray(json.data.tasks) ? json.data.tasks : [],
          materi: Array.isArray(json.data.materi) ? json.data.materi : [],
          deletedDefaultIds: Array.isArray(json.data.deletedDefaultIds) ? json.data.deletedDefaultIds : [],
        };
        const c1 = ensureDefaultTasksInDb();
        const c2 = ensureDefaultMateriInDb();
        write(K.data, db);
        renderAll();
        if (c1 || c2) {
          await pushDbToMysql();
        }
      }
    } catch (e) {
      mysqlActive = false;
    }
  }

  function save() {
    ensureDefaultTasksInDb();
    ensureDefaultMateriInDb();
    write(K.data, db);
    scheduleMysqlSync();
    scheduleCloudSync();
  }

  let db = read(K.data, null);
  if (
    !db ||
    !Array.isArray(db.courses) ||
    !Array.isArray(db.tasks) ||
    !Array.isArray(db.materi) ||
    !db.courses.length
  ) {
    db = seed();
    save();
  } else {
    const c1 = ensureDefaultTasksInDb();
    const c2 = ensureDefaultMateriInDb();
    if (c1 || c2) write(K.data, db);
  }

  const course = (id) => db.courses.find((c) => c.id === id);
  const courseName = (id) => (course(id) ? course(id).name : "-");

  let activePreviewBlobUrl = null;
  window.closeOv = function (el) {
    el.classList.remove("flex", "opacity-100");
    el.classList.add("hidden");
  };
  function openOv(el) {
    el.classList.remove("hidden", "opacity-0");
    el.classList.add("flex", "opacity-100");
  }
  function showModal(title, body) {
    $("modalTitle").textContent = title;
    $("modalBody").textContent = body;
    openOv($("customModal"));
  }
  window.closeModal = () => window.closeOv($("customModal"));
  window.closeFilePreviewModal = () => {
    window.closeOv($("filePreviewModal"));
    $("previewContainer").innerHTML = "";
    if (activePreviewBlobUrl) {
      URL.revokeObjectURL(activePreviewBlobUrl);
      activePreviewBlobUrl = null;
    }
  };

  function confirmDel(title, body, fn) {
    $("confirmTitle").textContent = title;
    $("confirmBody").textContent = body;
    $("confirmOk").onclick = () => {
      window.closeOv($("confirmModal"));
      fn();
    };
    openOv($("confirmModal"));
  }

  function getItemByKind(kind, id) {
    return kind === "materi"
      ? db.materi.find((m) => m.id === id)
      : db.tasks.find((t) => t.id === id);
  }

  function renderPdfBlock(kind, item) {
    if (!item.pdfName) return "";
    const sizeLabel = item.pdfSize
      ? fmtSize(item.pdfSize)
      : item.pdfId
        ? "PDF tersimpan"
        : item.pdfName === DEFAULT_PDF_NAME
          ? "2.6 MB"
          : "PDF";
    return `<div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 bg-pink-50/90 px-3 py-2 rounded-xl border border-pink-100 mt-2">
      <div class="flex items-center gap-2 min-w-0">
        <i class="fas fa-file-pdf text-rose-500 text-base shrink-0"></i>
        <div class="min-w-0">
          <p class="text-xs font-semibold text-gray-800 truncate" title="${esc(item.pdfName)}">${esc(item.pdfName)}</p>
          <p class="text-[11px] text-gray-500">${esc(sizeLabel)}</p>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="previewPdf('${kind}','${item.id}')" class="px-2.5 py-1 bg-white border border-pink-200 text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-semibold transition">
          <i class="fas fa-eye mr-0.5"></i> Lihat
        </button>
        <button type="button" onclick="downloadPdf('${kind}','${item.id}')" class="px-2.5 py-1 bg-primary text-white hover:bg-pink-600 rounded-lg text-xs font-semibold transition" title="Unduh / Buka PDF">
          <i class="fas fa-download"></i>
        </button>
        <button type="button" onclick="removeItemPdf('${kind}','${item.id}')" class="px-2 py-1 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-xs transition" title="Hapus PDF">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`;
  }

  function renderDocBlock(kind, item) {
    if (!item.docName) return "";
    const sizeLabel = item.docSize
      ? fmtSize(item.docSize)
      : item.docId
        ? "Word tersimpan"
        : "DOCX";
    return `<div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 bg-blue-50/85 px-3 py-2 rounded-xl border border-blue-100 mt-2">
      <div class="flex items-center gap-2 min-w-0">
        <i class="fas fa-file-word text-blue-600 text-base shrink-0"></i>
        <div class="min-w-0">
          <p class="text-xs font-semibold text-gray-800 truncate" title="${esc(item.docName)}">${esc(item.docName)}</p>
          <p class="text-[11px] text-gray-500">${esc(sizeLabel)} · Word</p>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="previewDoc('${kind}','${item.id}')" class="px-2.5 py-1 bg-white border border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-semibold transition">
          <i class="fas fa-eye mr-0.5"></i> Lihat
        </button>
        <button type="button" onclick="downloadDoc('${kind}','${item.id}')" class="px-2.5 py-1 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-xs font-semibold transition" title="Unduh File Word (.docx)">
          <i class="fas fa-download"></i>
        </button>
        <button type="button" onclick="removeItemDoc('${kind}','${item.id}')" class="px-2 py-1 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-xs transition" title="Hapus Word">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`;
  }

  function renderLinkBlock(kind, item, rawUrl, fieldKey = "driveLink") {
    const href = normalizeUrl(rawUrl);
    if (!href) return "";
    const isDrive = /drive\.google\.com/i.test(href);
    const isGithub = /github\.com/i.test(href);
    const isJournal =
      !isGithub &&
      (fieldKey === "journalLink" ||
        /1aiSuQXcu7SjsMxXMoJ6YYG5d1HlaRyx_|1hYJpP7uKkgrCexNysqJWL9k0cs0CD_JZ|1OwxmFYqzf2Vi8OohRf0OsRdF3nIR7Bzj/i.test(
          href
        ));
    const isProposalFolder =
      /1cUp3g93QyEdAX4ZJR-qjXEQQVVYXfgrZ|1-4L5u3i-4vJ7YBASO5_SO8ySZF9P4LqV/i.test(href);
    const isPertemuanFolder =
      isDrive &&
      !isJournal &&
      !isProposalFolder &&
      item &&
      item.pertemuan &&
      /10p8K4ODRbW3ulm8cmFXM9InV1n9d00hI|1l9OZBgVzkZgLCNTflWvIcQoOLgUsuwkt|1ZfF1CcT_QJzyGBXi9TBRJdCoWMcvTpC6|11hFsYeQh-V1ead9Mw126iBrkNEAvK7Mg|1JdomKkne-FuZukH-NeQfQ_O3DpoBAUyi|1VjKXQENlvQ5HLZCBTKqfa4E8w2JDVjgH/i.test(
        href
      );
    const iconCls = isJournal
      ? isDrive
        ? "fab fa-google-drive text-emerald-600"
        : "fas fa-book-open text-rose-500"
      : isDrive
        ? "fab fa-google-drive text-emerald-600"
        : isGithub
          ? "fab fa-github text-gray-800"
          : "fas fa-link text-primary";
    const linkTitle = isJournal
      ? isDrive
        ? "Google Drive - Referensi Jurnal"
        : "Link Referensi Jurnal"
      : isProposalFolder
        ? "Google Drive - Folder Proposal"
        : isPertemuanFolder
          ? `Google Drive - Folder Pertemuan ${item.pertemuan}`
          : isDrive
            ? "Google Drive - Folder Tugas & PDF"
            : isGithub
              ? "Repositori GitHub Proyek"
              : "Link Tautan Proyek";
    return `<div class="flex items-center justify-between gap-2 bg-rose-50/80 px-3 py-2 rounded-xl border border-pink-100 mt-2">
      <div class="flex items-center gap-2 min-w-0">
        <i class="${iconCls} text-sm shrink-0"></i>
        <div class="min-w-0">
          <p class="text-xs font-semibold text-gray-800 truncate">${esc(linkTitle)}</p>
          <p class="text-[10px] text-gray-500 truncate" title="${esc(href)}">${esc(href)}</p>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 bg-white border border-pink-200 text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-semibold transition inline-flex items-center gap-1">
          <span>Buka</span> <i class="fas fa-external-link-alt text-[10px]"></i>
        </a>
        <button type="button" onclick="removeItemLink('${kind}','${item.id}','${fieldKey}')" class="px-2 py-1 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-xs transition" title="Hapus Tautan">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`;
  }

  async function renderPdfBytesIntoContainer(rawBytes, container) {
    if (!window.pdfjsLib) throw new Error("PDF.js tidak tersedia");
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: rawBytes }).promise;
    container.innerHTML = "";
    const maxW = Math.min(container.clientWidth - 32 || 760, 820);
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const baseVp = page.getViewport({ scale: 1 });
      const scale = Math.max(0.8, Math.min(1.6, maxW / baseVp.width));
      const viewport = page.getViewport({ scale });
      const wrap = document.createElement("div");
      wrap.className = "bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center";
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.className = "max-w-full h-auto block";
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;
      wrap.appendChild(canvas);
      const cap = document.createElement("div");
      cap.className = "w-full text-center text-[11px] text-gray-400 py-1 bg-gray-50 border-t";
      cap.textContent = `Halaman ${p} dari ${pdf.numPages}`;
      wrap.appendChild(cap);
      container.appendChild(wrap);
    }
  }

  function setPreviewModalHeaderIcon(isWord) {
    const ic = $("previewFileIcon");
    if (!ic) return;
    ic.className = isWord
      ? "fas fa-file-word text-blue-600 text-lg shrink-0"
      : "fas fa-file-pdf text-rose-500 text-lg shrink-0";
  }

  window.previewPdf = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    setPreviewModalHeaderIcon(false);

    // 1. Jika file disimpan secara lokal di IndexedDB
    if (item.pdfId) {
      const rec = await PdfStore.getFile(item.pdfId);
      if (!rec) {
        showModal(
          "File PDF Tidak Ditemukan",
          "File PDF tersimpan di browser perangkat sebelumnya atau sudah terhapus. Silakan unggah ulang file PDF melalui tombol Ubah."
        );
        return;
      }
      if (activePreviewBlobUrl) URL.revokeObjectURL(activePreviewBlobUrl);
      activePreviewBlobUrl = URL.createObjectURL(rec.blob);
      const fileName = item.pdfName || rec.name || "dokumen.pdf";

      $("previewFileName").textContent = fileName;
      const dlBtn = $("previewDownloadBtn");
      const tabBtn = $("previewNewTabBtn");
      dlBtn.classList.remove("hidden");
      dlBtn.classList.add("inline-flex");
      dlBtn.onclick = () => triggerBlobDownload(rec.blob, fileName);
      tabBtn.classList.remove("hidden");
      tabBtn.classList.add("inline-flex");
      tabBtn.href = activePreviewBlobUrl;

      const container = $("previewContainer");
      container.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-gray-600 gap-2">
        <i class="fas fa-spinner fa-spin text-2xl text-primary"></i>
        <p class="text-sm font-medium">Memuat pratinjau PDF...</p>
      </div>`;
      openOv($("filePreviewModal"));

      try {
        const rawBytes = rec.buffer
          ? new Uint8Array(rec.buffer.slice(0))
          : new Uint8Array(await rec.blob.arrayBuffer());
        await renderPdfBytesIntoContainer(rawBytes, container);
        return;
      } catch (err) {
        container.innerHTML = `<iframe src="${activePreviewBlobUrl}" class="w-full h-full min-h-[72vh] rounded-xl bg-white border border-gray-200" title="${esc(fileName)}"></iframe>`;
        return;
      }
    }

    // 2. Jika file merupakan aset PDF di repositori atau file Cloud Storage Supabase
    if (item.pdfUrl && isDirectFileUrl(item.pdfUrl)) {
      const assetPath = isLocalAssetPath(item.pdfUrl) ? item.pdfUrl.replace(/^\.\//, "") : item.pdfUrl;
      const fileName = item.pdfName || assetPath.split("/").pop() || "dokumen.pdf";
      const dlHref = isCloudFileUrl(assetPath)
        ? assetPath + (assetPath.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(fileName)
        : assetPath;

      $("previewFileName").textContent = fileName;
      const dlBtn = $("previewDownloadBtn");
      const tabBtn = $("previewNewTabBtn");
      dlBtn.classList.remove("hidden");
      dlBtn.classList.add("inline-flex");
      dlBtn.onclick = () => triggerUrlDownload(dlHref, fileName);
      tabBtn.classList.remove("hidden");
      tabBtn.classList.add("inline-flex");
      tabBtn.href = assetPath;

      const container = $("previewContainer");
      container.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-gray-600 gap-2">
        <i class="fas fa-spinner fa-spin text-2xl text-primary"></i>
        <p class="text-sm font-medium">Memuat pratinjau dokumen PDF...</p>
      </div>`;
      openOv($("filePreviewModal"));

      try {
        const resp = await fetch(assetPath + (assetPath.includes("?") ? "&" : "?") + "v=" + encodeURIComponent(window.PORTAL_BUILD || Date.now()));
        if (!resp.ok) throw new Error("Gagal memuat PDF");
        const buf = await resp.arrayBuffer();
        await renderPdfBytesIntoContainer(new Uint8Array(buf), container);
        return;
      } catch (err) {
        container.innerHTML = `<iframe src="${esc(assetPath)}" class="w-full h-full min-h-[72vh] rounded-xl bg-white border border-gray-200" title="${esc(fileName)}"></iframe>`;
        return;
      }
    }

    // 3. Jika PDF berupa tautan eksternal (seperti data bawaan QUIZ Google Drive)
    const extHref = item.pdfUrl
      ? normalizeUrl(item.pdfUrl)
      : normalizeUrl(item.driveLink || item.link);
    if (extHref) {
      window.open(extHref, "_blank", "noopener,noreferrer");
    } else {
      showModal("PDF Tidak Tersedia", "File PDF belum diunggah atau tautan tidak ditemukan.");
    }
  };

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "dokumen.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function triggerUrlDownload(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "dokumen.pdf";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  window.downloadPdf = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    if (item.pdfId) {
      const rec = await PdfStore.getFile(item.pdfId);
      if (!rec) {
        showModal(
          "File PDF Tidak Ditemukan",
          "File PDF belum tersimpan di browser ini. Silakan unggah ulang melalui tombol Ubah."
        );
        return;
      }
      triggerBlobDownload(rec.blob, item.pdfName || rec.name || "dokumen.pdf");
      return;
    }
    if (item.pdfUrl && isDirectFileUrl(item.pdfUrl)) {
      const assetPath = isLocalAssetPath(item.pdfUrl) ? item.pdfUrl.replace(/^\.\//, "") : item.pdfUrl;
      const fileName = item.pdfName || "dokumen.pdf";
      const dlHref = isCloudFileUrl(assetPath)
        ? assetPath + (assetPath.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(fileName)
        : assetPath;
      triggerUrlDownload(dlHref, fileName);
      return;
    }
    const extHref = item.pdfUrl
      ? normalizeUrl(item.pdfUrl)
      : normalizeUrl(item.driveLink || item.link);
    if (extHref) window.open(extHref, "_blank", "noopener,noreferrer");
  };

  async function renderDocxBufferIntoContainer(arrayBuffer, container, fileName) {
    if (!window.mammoth) throw new Error("Mammoth.js belum siap");
    const result = await window.mammoth.convertToHtml({ arrayBuffer });
    container.innerHTML = `<style>
      .docx-sheet h1, .docx-sheet h2, .docx-sheet h3, .docx-sheet h4 { font-weight: 700; color: #111827; margin: 1rem 0 0.5rem; }
      .docx-sheet h1 { font-size: 1.25rem; text-align: center; }
      .docx-sheet h2 { font-size: 1.12rem; }
      .docx-sheet p { margin: 0.45rem 0; line-height: 1.65; color: #1f2937; text-align: justify; }
      .docx-sheet table { width: 100%; border-collapse: collapse; margin: 0.85rem 0; font-size: 0.85rem; }
      .docx-sheet th, .docx-sheet td { border: 1px solid #d1d5db; padding: 0.45rem 0.6rem; vertical-align: top; text-align: left; }
      .docx-sheet tr:first-child td, .docx-sheet th { background: #fdf2f8; font-weight: 600; }
      .docx-sheet img { max-width: 100%; height: auto; margin: 0.75rem auto; display: block; border-radius: 0.5rem; }
      .docx-sheet ul, .docx-sheet ol { padding-left: 1.5rem; margin: 0.45rem 0; }
    </style>
    <div class="docx-sheet bg-white rounded-xl shadow-md w-full max-w-3xl px-6 sm:px-12 py-8 sm:py-10 text-sm text-gray-800 overflow-x-auto">
      ${result.value || `<p class="text-center text-gray-500">Dokumen Word siap diunduh (${esc(fileName)}).</p>`}
    </div>`;
  }

  window.previewDoc = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    setPreviewModalHeaderIcon(true);

    const tabBtn = $("previewNewTabBtn");
    const dlBtn = $("previewDownloadBtn");
    if (tabBtn) {
      tabBtn.classList.add("hidden");
      tabBtn.classList.remove("inline-flex");
    }

    if (item.docId) {
      const rec = await PdfStore.getFile(item.docId);
      if (!rec) {
        showModal(
          "File Word Tidak Ditemukan",
          "File Word tersimpan di browser perangkat sebelumnya atau sudah terhapus. Silakan unggah ulang melalui tombol Ubah."
        );
        return;
      }
      const fileName = item.docName || rec.name || "dokumen.docx";
      $("previewFileName").textContent = fileName;
      dlBtn.classList.remove("hidden");
      dlBtn.classList.add("inline-flex");
      dlBtn.onclick = () => triggerBlobDownload(rec.blob, fileName);

      const container = $("previewContainer");
      container.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-gray-600 gap-2">
        <i class="fas fa-spinner fa-spin text-2xl text-blue-600"></i>
        <p class="text-sm font-medium">Memuat pratinjau dokumen Word...</p>
      </div>`;
      openOv($("filePreviewModal"));

      try {
        const buf = rec.buffer ? rec.buffer.slice(0) : await rec.blob.arrayBuffer();
        await renderDocxBufferIntoContainer(buf, container, fileName);
      } catch (err) {
        container.innerHTML = `<div class="bg-white rounded-xl p-8 text-center shadow max-w-md">
          <i class="fas fa-file-word text-blue-600 text-4xl mb-3"></i>
          <p class="font-semibold text-gray-800 mb-2">${esc(fileName)}</p>
          <p class="text-xs text-gray-500 mb-4">Klik tombol Unduh di atas untuk membuka dokumen di Microsoft Word.</p>
        </div>`;
      }
      return;
    }

    if (item.docUrl && isDirectFileUrl(item.docUrl)) {
      const assetPath = isLocalAssetPath(item.docUrl) ? item.docUrl.replace(/^\.\//, "") : item.docUrl;
      const fileName = item.docName || assetPath.split("/").pop() || "dokumen.docx";
      const dlHref = isCloudFileUrl(assetPath)
        ? assetPath + (assetPath.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(fileName)
        : assetPath;
      $("previewFileName").textContent = fileName;
      dlBtn.classList.remove("hidden");
      dlBtn.classList.add("inline-flex");
      dlBtn.onclick = () => triggerUrlDownload(dlHref, fileName);

      const container = $("previewContainer");
      container.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-gray-600 gap-2">
        <i class="fas fa-spinner fa-spin text-2xl text-blue-600"></i>
        <p class="text-sm font-medium">Memuat pratinjau dokumen Word...</p>
      </div>`;
      openOv($("filePreviewModal"));

      try {
        const resp = await fetch(assetPath + (assetPath.includes("?") ? "&" : "?") + "v=" + encodeURIComponent(window.PORTAL_BUILD || Date.now()));
        if (!resp.ok) throw new Error("Gagal memuat file Word");
        const buf = await resp.arrayBuffer();
        await renderDocxBufferIntoContainer(buf, container, fileName);
      } catch (err) {
        container.innerHTML = `<div class="bg-white rounded-xl p-8 text-center shadow max-w-md">
          <i class="fas fa-file-word text-blue-600 text-4xl mb-3"></i>
          <p class="font-semibold text-gray-800 mb-2">${esc(fileName)}</p>
          <p class="text-xs text-gray-500 mb-4">Klik tombol Unduh di kanan atas untuk mengunduh file Word (.docx).</p>
        </div>`;
      }
      return;
    }

    showModal("File Word Tidak Tersedia", "File Word (.docx) belum diunggah.");
  };

  window.downloadDoc = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    if (item.docId) {
      const rec = await PdfStore.getFile(item.docId);
      if (!rec) {
        showModal(
          "File Word Tidak Ditemukan",
          "File Word belum tersimpan di browser ini. Silakan unggah ulang melalui tombol Ubah."
        );
        return;
      }
      triggerBlobDownload(rec.blob, item.docName || rec.name || "dokumen.docx");
      return;
    }
    if (item.docUrl && isDirectFileUrl(item.docUrl)) {
      const assetPath = isLocalAssetPath(item.docUrl) ? item.docUrl.replace(/^\.\//, "") : item.docUrl;
      const fileName = item.docName || "dokumen.docx";
      const dlHref = isCloudFileUrl(assetPath)
        ? assetPath + (assetPath.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(fileName)
        : assetPath;
      triggerUrlDownload(dlHref, fileName);
    }
  };

  window.removeItemDoc = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    if (item.docId) await PdfStore.deleteFile(item.docId);
    item.docId = "";
    item.docName = "";
    item.docSize = 0;
    item.docUrl = "";
    item.docRemoved = true;
    save();
    if (kind === "materi") renderMateri();
    else renderTasks();
  };

  window.removeItemPdf = async function (kind, id) {
    const item = getItemByKind(kind, id);
    if (!item) return;
    if (item.pdfId) await PdfStore.deleteFile(item.pdfId);
    item.pdfId = "";
    item.pdfName = "";
    item.pdfSize = 0;
    item.pdfUrl = "";
    item.pdfRemoved = true;
    save();
    if (kind === "materi") renderMateri();
    else renderTasks();
  };

  window.removeItemLink = function (kind, id, fieldKey = "driveLink") {
    const item = getItemByKind(kind, id);
    if (!item) return;
    if (kind === "materi") {
      item.link = "";
      item.linkRemoved = true;
    } else if (fieldKey === "journalLink") {
      item.journalLink = "";
      item.journalRemoved = true;
    } else {
      item.driveLink = "";
      item.driveRemoved = true;
    }
    save();
    if (kind === "materi") renderMateri();
    else renderTasks();
  };

  function openForm(title, fields, onSubmit) {
    const pdfState = {};
    const html = fields
      .map((f) => {
        const v = f.value ?? "";
        let input;
        if (f.type === "textarea") {
          input = `<textarea name="${f.name}" rows="3" class="field" placeholder="${esc(f.placeholder || "")}" ${f.required ? "required" : ""}>${esc(v)}</textarea>`;
        } else if (f.type === "select") {
          input = `<select name="${f.name}" class="field">${f.options
            .map(
              (o) =>
                `<option value="${esc(o.value)}" ${String(o.value) === String(v) ? "selected" : ""}>${esc(o.label)}</option>`
            )
            .join("")}</select>`;
        } else if (f.type === "pdf" || f.type === "doc") {
          const isWordField = f.type === "doc";
          pdfState[f.name] = {
            kind: f.type,
            file: null,
            existingName: f.existingName || "",
            existingSize: f.existingSize || 0,
            removeExisting: false,
          };
          input = `<div class="space-y-2">
            <label for="pdfInput_${f.name}" class="flex flex-col items-center justify-center gap-1.5 w-full px-4 py-3.5 border-2 border-dashed ${isWordField ? "border-blue-300 bg-blue-50/50 hover:bg-blue-50 hover:border-blue-500" : "border-pink-300 bg-pink-50/60 hover:bg-pink-50 hover:border-primary"} rounded-xl transition cursor-pointer text-center">
              <i class="fas ${isWordField ? "fa-file-word text-blue-600" : "fa-file-pdf text-rose-500"} text-2xl pointer-events-none"></i>
              <span class="text-sm font-semibold text-gray-700 pointer-events-none">Klik untuk pilih file ${isWordField ? "Word (.docx)" : "PDF"}</span>
              <span class="text-[11px] text-gray-500 pointer-events-none">Format ${isWordField ? ".docx / .doc" : ".pdf"} (opsional)</span>
              <input id="pdfInput_${f.name}" data-pdf-field="${f.name}" type="file" accept="${isWordField ? ".docx,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword" : "application/pdf,.pdf"}" class="sr-only" />
            </label>
            <div id="pdfPreviewInfo_${f.name}"></div>
          </div>`;
        } else {
          input = `<input name="${f.name}" type="${f.type || "text"}" value="${esc(v)}" placeholder="${esc(f.placeholder || "")}" class="field" ${f.required ? "required" : ""} ${f.min != null ? `min="${f.min}"` : ""}>`;
        }
        return `<div><label class="label">${esc(f.label)}</label>${input}</div>`;
      })
      .join("");

    $("formBox").innerHTML = `<h3 class="text-xl font-bold text-gray-900 mb-4">${esc(title)}</h3>
      <form id="genForm" class="space-y-3" novalidate>${html}
      <p id="formErr" class="text-sm text-red-500 hidden"></p>
      <div class="flex justify-end gap-3 pt-2">
        <button type="button" onclick="closeOv(formModal)" class="bg-white border border-gray-200 text-gray-700 font-medium py-2 px-5 rounded-lg hover:bg-gray-50 transition">Batal</button>
        <button type="submit" id="formSubmitBtn" class="bg-primary hover:bg-pink-600 text-white font-medium py-2 px-5 rounded-lg transition shadow-md">Simpan</button>
      </div></form>`;

    const renderPdfChip = (name) => {
      const st = pdfState[name];
      const box = $("pdfPreviewInfo_" + name);
      if (!box || !st) return;
      if (st.file) {
        box.innerHTML = `<div class="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <i class="fas fa-check-circle text-emerald-600 shrink-0"></i>
            <span class="font-semibold text-gray-800 truncate" title="${esc(st.file.name)}">${esc(st.file.name)}</span>
            <span class="text-gray-500 shrink-0">(${esc(fmtSize(st.file.size))})</span>
          </div>
          <button type="button" data-clear-pdf="${name}" class="text-red-500 hover:text-red-700 font-semibold shrink-0 px-1.5">Batal</button>
        </div>`;
      } else if (st.existingName && !st.removeExisting) {
        const sz = st.existingSize ? ` (${fmtSize(st.existingSize)})` : "";
        const isW = st.kind === "doc";
        box.innerHTML = `<div class="flex items-center justify-between gap-2 ${isW ? "bg-blue-50 border-blue-200" : "bg-pink-50 border-pink-200"} border rounded-xl px-3 py-2 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <i class="fas ${isW ? "fa-file-word text-blue-600" : "fa-file-pdf text-rose-500"} shrink-0"></i>
            <span class="font-semibold text-gray-700 truncate" title="${esc(st.existingName)}">Tersimpan: ${esc(st.existingName)}${esc(sz)}</span>
          </div>
          <button type="button" data-remove-existing-pdf="${name}" class="text-red-500 hover:text-red-700 font-semibold shrink-0 px-1.5">Hapus</button>
        </div>`;
      } else if (st.existingName && st.removeExisting) {
        box.innerHTML = `<div class="flex items-center justify-between gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-500">
          <span>File lama akan dihapus saat disimpan.</span>
          <button type="button" data-undo-remove-pdf="${name}" class="text-primary hover:underline font-semibold shrink-0">Urungkan</button>
        </div>`;
      } else {
        box.innerHTML = "";
      }
    };

    Object.keys(pdfState).forEach((name) => {
      renderPdfChip(name);
      const fileEl = $("pdfInput_" + name);
      if (fileEl) {
        fileEl.onchange = () => {
          const file = fileEl.files && fileEl.files[0];
          const er = $("formErr");
          const isW = pdfState[name].kind === "doc";
          if (file) {
            const lower = file.name.toLowerCase();
            const valid = isW
              ? lower.endsWith(".docx") || lower.endsWith(".doc")
              : file.type === "application/pdf" || lower.endsWith(".pdf");
            if (!valid) {
              er.textContent = isW
                ? "File yang dipilih harus berformat Word (.docx / .doc)."
                : "File yang dipilih harus berformat PDF (.pdf).";
              er.classList.remove("hidden");
              fileEl.value = "";
              return;
            }
            er.classList.add("hidden");
            pdfState[name].file = file;
            pdfState[name].removeExisting = false;
          } else {
            pdfState[name].file = null;
          }
          renderPdfChip(name);
        };
      }
    });

    $("genForm").addEventListener("click", (e) => {
      const clearBtn = e.target.closest("[data-clear-pdf]");
      if (clearBtn) {
        const name = clearBtn.getAttribute("data-clear-pdf");
        pdfState[name].file = null;
        const inp = $("pdfInput_" + name);
        if (inp) inp.value = "";
        renderPdfChip(name);
        return;
      }
      const remBtn = e.target.closest("[data-remove-existing-pdf]");
      if (remBtn) {
        const name = remBtn.getAttribute("data-remove-existing-pdf");
        pdfState[name].removeExisting = true;
        renderPdfChip(name);
        return;
      }
      const undoBtn = e.target.closest("[data-undo-remove-pdf]");
      if (undoBtn) {
        const name = undoBtn.getAttribute("data-undo-remove-pdf");
        pdfState[name].removeExisting = false;
        renderPdfChip(name);
      }
    });

    $("genForm").onsubmit = async (e) => {
      e.preventDefault();
      const er = $("formErr");
      er.classList.add("hidden");
      const data = Object.fromEntries(new FormData(e.target).entries());
      const missing = fields.find(
        (f) => f.required && f.type !== "pdf" && f.type !== "doc" && !String(data[f.name] || "").trim()
      );
      if (missing) {
        er.textContent = `"${missing.label}" wajib diisi.`;
        er.classList.remove("hidden");
        return;
      }
      const submitBtn = $("formSubmitBtn");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Menyimpan...";
      }
      try {
        await onSubmit(data, pdfState);
        window.closeOv($("formModal"));
      } catch (err) {
        er.textContent = "Gagal menyimpan data. Silakan coba lagi.";
        er.classList.remove("hidden");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Simpan";
        }
      }
    };
    openOv($("formModal"));
  }

  const courseOptions = () =>
    db.courses.map((c) => ({ value: c.id, label: c.name + " " + c.kelas }));

  function dueInfo(task) {
    if (task.done) return { text: "Selesai", cls: "bg-green-100 text-green-600" };
    const n = daysLeft(task.due);
    if (n < 0) return { text: `Terlambat ${-n} hari`, cls: "bg-red-100 text-red-600" };
    if (n === 0) return { text: "Hari ini!", cls: "bg-red-100 text-red-600" };
    if (n <= 3) return { text: `${n} hari lagi`, cls: "bg-amber-100 text-amber-600" };
    return { text: `${n} hari lagi`, cls: "bg-pink-100 text-primary" };
  }

  function renderTasks() {
    ensureDefaultTasksInDb();
    const list = [...db.tasks].sort((a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return Number(Boolean(a.done)) - Number(Boolean(b.done));
      if (!a.done) return String(a.due || "").localeCompare(String(b.due || ""));
      const grpA = a.pertemuan ? 0 : a.pdfName ? 1 : 2;
      const grpB = b.pertemuan ? 0 : b.pdfName ? 1 : 2;
      if (grpA !== grpB) return grpA - grpB;
      if (grpA === 0) {
        return (
          courseName(a.courseId).localeCompare(courseName(b.courseId)) ||
          Number(a.pertemuan) - Number(b.pertemuan)
        );
      }
      return (
        String(b.due || "").localeCompare(String(a.due || "")) ||
        String(a.title || "").localeCompare(String(b.title || ""))
      );
    });
    const done = db.tasks.filter((x) => x.done).length;
    $("taskSummary").textContent = `${db.tasks.length} tugas | ${done} selesai | ${db.tasks.length - done} belum selesai`;
    $("taskList").innerHTML = list.length
      ? list
          .map((x) => {
            const di = dueInfo(x);
            const pdfBlock = renderPdfBlock("task", x);
            const docBlock = renderDocBlock("task", x);
            const isP3Task =
              x.id === "tugas-adpl-p3" ||
              (x.courseId === "adpl" && Number(x.pertemuan) === 3) ||
              /pertemuan\s*3.*rekayasa\s*kebutuhan/i.test(String(x.title || ""));
            const effectiveDrive =
              x.driveLink || (isP3Task && !x.driveRemoved ? ADPL_TASK_P3.driveLink : "");
            const linkBlock = renderLinkBlock("task", x, effectiveDrive, "driveLink");
            const journalBlock = renderLinkBlock("task", x, x.journalLink, "journalLink");

            return `<div class="card p-5 flex flex-col ${x.done ? "opacity-95" : ""}">
        <div class="flex justify-between items-start gap-2 mb-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="badge bg-fuchsia-100 text-fuchsia-600">${esc(courseName(x.courseId))}</span>
            ${x.pertemuan ? `<span class="badge bg-pink-100 text-primary">Pertemuan ${esc(x.pertemuan)}</span>` : ""}
          </div>
          <span class="badge ${di.cls}">${di.text}</span></div>
        <h3 class="font-bold text-gray-900 mb-1 ${x.done ? "line-through text-gray-500" : ""}">${esc(x.title)}</h3>
        <p class="text-sm text-gray-600 flex-grow mb-3">${esc(x.desc)}</p>
        <p class="text-xs text-gray-500 mb-3"><i class="far fa-calendar-alt mr-1"></i>Tenggat: ${esc(fmtDate(x.due))}</p>
        <div class="flex justify-between items-center">
          <button type="button" onclick="toggleTask('${x.id}')" class="text-sm font-semibold ${x.done ? "text-gray-500" : "text-primary"} hover:underline">
            <i class="fas ${x.done ? "fa-undo" : "fa-check-circle"} mr-1"></i>${x.done ? "Tandai belum" : "Tandai selesai"}</button>
          <div class="flex gap-2"><button type="button" class="icon-btn" title="Ubah" onclick="editTask('${x.id}')"><i class="fas fa-pen"></i></button>
          <button type="button" class="icon-btn danger" title="Hapus" onclick="delTask('${x.id}')"><i class="fas fa-trash"></i></button></div>
        </div>
        ${pdfBlock || docBlock || linkBlock || journalBlock ? `<div class="mt-3 pt-2 border-t border-pink-100">${pdfBlock}${docBlock}${linkBlock}${journalBlock}</div>` : ""}
        </div>`;
          })
          .join("")
      : `<p class="col-span-full text-center text-gray-500">Belum ada tugas.</p>`;
    renderDue();
  }
  window.renderTasks = renderTasks;

  window.toggleTask = (id) => {
    const x = db.tasks.find((t) => t.id === id);
    if (x) {
      x.done = !x.done;
      save();
      renderTasks();
    }
  };
  window.delTask = (id) => {
    const x = db.tasks.find((t) => t.id === id);
    if (!x) return;
    confirmDel("Hapus tugas?", `Tugas "${x.title}" akan dihapus.`, async () => {
      if (x.pdfId) await PdfStore.deleteFile(x.pdfId);
      if (x.docId) await PdfStore.deleteFile(x.docId);
      if (!Array.isArray(db.deletedDefaultIds)) db.deletedDefaultIds = [];
      if (MANDATORY_DEFAULT_TASKS.some((def) => def.id === id) && !db.deletedDefaultIds.includes(id)) {
        db.deletedDefaultIds.push(id);
      }
      db.tasks = db.tasks.filter((t) => t.id !== id);
      save();
      renderTasks();
      renderCourses();
    });
  };

  const taskFields = (x = {}) => [
    { name: "title", label: "Judul tugas", value: x.title || "", required: true },
    { name: "courseId", label: "Mata kuliah", type: "select", options: courseOptions(), value: x.courseId },
    { name: "pertemuan", label: "Pertemuan ke- (opsional)", type: "number", min: 1, value: x.pertemuan ?? "" },
    { name: "desc", label: "Deskripsi", type: "textarea", value: x.desc || "" },
    { name: "due", label: "Tenggat", type: "date", value: x.due || dayOffset(7), required: true },
    {
      name: "pdfFile",
      label: "File PDF (opsional)",
      type: "pdf",
      existingName: x.pdfName || "",
      existingSize: x.pdfSize || 0,
    },
    {
      name: "docFile",
      label: "File Word .docx (opsional)",
      type: "doc",
      existingName: x.docName || "",
      existingSize: x.docSize || 0,
    },
    {
      name: "driveLink",
      label: "Link Tautan Utama (opsional)",
      type: "url",
      value: x.driveLink || "",
      placeholder: "https://... (opsional)",
    },
    {
      name: "journalLink",
      label: "Link Jurnal / Tautan Tambahan (opsional)",
      type: "url",
      value: x.journalLink || "",
      placeholder: "https://... (opsional)",
    },
  ];

  window.openTaskForm = () =>
    openForm("Tambah Tugas", taskFields(), async (d, pdfState) => {
      const pdfMeta = { pdfId: "", pdfName: "", pdfSize: 0, pdfUrl: "" };
      const picked = pdfState.pdfFile && pdfState.pdfFile.file;
      if (picked) {
        const saved = await saveAttachmentSmart(picked);
        pdfMeta.pdfId = saved.id;
        pdfMeta.pdfName = saved.name;
        pdfMeta.pdfSize = saved.size;
        pdfMeta.pdfUrl = saved.url;
      }
      const docMeta = { docId: "", docName: "", docSize: 0, docUrl: "" };
      const pickedDoc = pdfState.docFile && pdfState.docFile.file;
      if (pickedDoc) {
        const savedDoc = await saveAttachmentSmart(pickedDoc);
        docMeta.docId = savedDoc.id;
        docMeta.docName = savedDoc.name;
        docMeta.docSize = savedDoc.size;
        docMeta.docUrl = savedDoc.url;
      }
      const pNum = Number(d.pertemuan);
      const item = {
        id: uid(),
        done: false,
        title: d.title.trim(),
        courseId: d.courseId,
        desc: (d.desc || "").trim(),
        due: d.due,
        driveLink: normalizeUrl(d.driveLink),
        journalLink: normalizeUrl(d.journalLink),
        ...pdfMeta,
        ...docMeta,
      };
      if (pNum > 0) item.pertemuan = pNum;
      db.tasks.push(item);
      save();
      renderTasks();
      renderCourses();
    });

  window.editTask = (id) => {
    const x = db.tasks.find((t) => t.id === id);
    if (!x) return;
    openForm("Ubah Tugas", taskFields(x), async (d, pdfState) => {
      x.title = d.title.trim();
      x.courseId = d.courseId;
      const pNum = Number(d.pertemuan);
      if (pNum > 0) x.pertemuan = pNum;
      else delete x.pertemuan;
      x.desc = (d.desc || "").trim();
      x.due = d.due;
      x.driveLink = normalizeUrl(d.driveLink);
      if (!x.driveLink) x.driveRemoved = true;
      else delete x.driveRemoved;
      x.journalLink = normalizeUrl(d.journalLink);
      if (!x.journalLink) x.journalRemoved = true;
      else delete x.journalRemoved;

      const ps = pdfState.pdfFile;
      if (ps && ps.file) {
        if (x.pdfId) await PdfStore.deleteFile(x.pdfId);
        const saved = await saveAttachmentSmart(ps.file);
        x.pdfId = saved.id;
        x.pdfName = saved.name;
        x.pdfSize = saved.size;
        x.pdfUrl = saved.url;
        delete x.pdfRemoved;
      } else if (ps && ps.removeExisting) {
        if (x.pdfId) await PdfStore.deleteFile(x.pdfId);
        x.pdfId = "";
        x.pdfName = "";
        x.pdfSize = 0;
        x.pdfUrl = "";
        x.pdfRemoved = true;
      }

      const ds = pdfState.docFile;
      if (ds && ds.file) {
        if (x.docId) await PdfStore.deleteFile(x.docId);
        const savedDoc = await saveAttachmentSmart(ds.file);
        x.docId = savedDoc.id;
        x.docName = savedDoc.name;
        x.docSize = savedDoc.size;
        x.docUrl = savedDoc.url;
        delete x.docRemoved;
      } else if (ds && ds.removeExisting) {
        if (x.docId) await PdfStore.deleteFile(x.docId);
        x.docId = "";
        x.docName = "";
        x.docSize = 0;
        x.docUrl = "";
        x.docRemoved = true;
      }
      save();
      renderTasks();
      renderCourses();
    });
  };

  function renderCourses() {
    $("courseList").innerHTML = db.courses.length
      ? db.courses
          .map((c) => {
            const nt = db.tasks.filter((t) => t.courseId === c.id).length;
            const nm = db.materi.filter((m) => m.courseId === c.id).length;
            return `<div class="card p-6">
        <div class="flex justify-between items-start gap-4">
          <div><span class="badge bg-pink-100 text-primary mb-2">${esc(c.kelas)} | ${esc(c.sks ?? 3)} SKS</span>
            <h3 class="text-xl font-bold text-gray-900">${esc(c.name)}</h3>
            <p class="text-sm text-gray-600 mt-1"><i class="fas fa-user-tie mr-1 text-primary"></i>${esc(c.dosen)}${c.nidn ? ` <span class="text-gray-400">(${esc(c.nidn)})</span>` : ""}</p></div>
          <div class="flex gap-2"><button type="button" class="icon-btn" title="Ubah" onclick="editCourse('${c.id}')"><i class="fas fa-pen"></i></button>
          <button type="button" class="icon-btn danger" title="Hapus" onclick="delCourse('${c.id}')"><i class="fas fa-trash"></i></button></div></div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5 text-sm">
          <div><p class="text-gray-400 text-xs">Hari / Jam</p><p class="font-semibold">${esc(c.hari)}, ${esc(c.jam)}</p></div>
          <div><p class="text-gray-400 text-xs">Ruang</p><p class="font-semibold">${esc(c.ruang)}</p></div>
          <div><p class="text-gray-400 text-xs">Peserta</p><p class="font-semibold">${esc(c.peserta ?? 30)} mhs</p></div>
          <div><p class="text-gray-400 text-xs">Tugas / Materi</p><p class="font-semibold">${nt} / ${nm}</p></div>
        </div></div>`;
          })
          .join("")
      : `<p class="text-center text-gray-500">Belum ada mata kuliah.</p>`;
  }
  window.renderCourses = renderCourses;

  window.openCourseForm = () =>
    openForm(
      "Tambah Mata Kuliah",
      [
        { name: "name", label: "Nama MK", required: true },
        { name: "kelas", label: "Kelas", required: true },
        { name: "dosen", label: "Dosen", required: true },
        { name: "nidn", label: "NIDN (opsional)" },
        { name: "sks", label: "SKS", type: "number", min: 1, value: 3 },
        { name: "hari", label: "Hari", value: "Senin" },
        { name: "jam", label: "Jam", value: "07:30 - 10:00" },
        { name: "ruang", label: "Ruang", value: "D 406" },
        { name: "peserta", label: "Peserta", type: "number", min: 0, value: 30 },
      ],
      (d) => {
        db.courses.push({ id: uid(), ...d });
        save();
        renderAll();
      }
    );

  window.editCourse = (id) => {
    const c = db.courses.find((x) => x.id === id);
    if (!c) return;
    openForm(
      "Ubah Mata Kuliah",
      [
        { name: "name", label: "Nama MK", value: c.name, required: true },
        { name: "kelas", label: "Kelas", value: c.kelas, required: true },
        { name: "dosen", label: "Dosen", value: c.dosen, required: true },
        { name: "nidn", label: "NIDN (opsional)", value: c.nidn || "" },
        { name: "sks", label: "SKS", type: "number", min: 1, value: c.sks ?? 3 },
        { name: "hari", label: "Hari", value: c.hari },
        { name: "jam", label: "Jam", value: c.jam },
        { name: "ruang", label: "Ruang", value: c.ruang },
        { name: "peserta", label: "Peserta", type: "number", min: 0, value: c.peserta ?? 30 },
      ],
      (d) => {
        Object.assign(c, d);
        save();
        renderAll();
      }
    );
  };

  window.delCourse = (id) => {
    confirmDel("Hapus Mata Kuliah?", "Mata kuliah beserta tugas dan materinya akan dihapus.", async () => {
      for (const t of db.tasks.filter((x) => x.courseId === id)) {
        if (t.pdfId) await PdfStore.deleteFile(t.pdfId);
        if (MANDATORY_DEFAULT_TASKS.some((def) => def.id === t.id) && !db.deletedDefaultIds.includes(t.id)) {
          db.deletedDefaultIds.push(t.id);
        }
      }
      for (const m of db.materi.filter((x) => x.courseId === id)) {
        if (m.pdfId) await PdfStore.deleteFile(m.pdfId);
        if (MANDATORY_DEFAULT_MATERI.some((def) => def.id === m.id) && !db.deletedDefaultIds.includes(m.id)) {
          db.deletedDefaultIds.push(m.id);
        }
      }
      db.courses = db.courses.filter((x) => x.id !== id);
      db.tasks = db.tasks.filter((x) => x.courseId !== id);
      db.materi = db.materi.filter((x) => x.courseId !== id);
      save();
      renderAll();
    });
  };

  function renderMateri() {
    ensureDefaultMateriInDb();
    const sel = $("materiFilter"),
      cur = sel.value || "all";
    sel.innerHTML =
      `<option value="all">Semua mata kuliah</option>` +
      db.courses
        .map((c) => `<option value="${c.id}">${esc(c.name)} ${esc(c.kelas)}</option>`)
        .join("");
    sel.value = db.courses.some((c) => c.id === cur) ? cur : "all";
    const list = db.materi
      .filter((m) => sel.value === "all" || m.courseId === sel.value)
      .sort(
        (a, b) =>
          Number(Boolean(b.pdfName)) - Number(Boolean(a.pdfName)) ||
          courseName(a.courseId).localeCompare(courseName(b.courseId)) ||
          Number(a.pertemuan) - Number(b.pertemuan)
      );
    $("materiSummary").textContent = `${list.length} materi`;
    $("materiList").innerHTML = list.length
      ? list
          .map((m) => {
            const pdfBlock = renderPdfBlock("materi", m);
            const docBlock = renderDocBlock("materi", m);
            const linkBlock = renderLinkBlock("materi", m, m.link);
            return `<div class="card p-5 flex flex-col">
      <div class="flex justify-between items-start gap-2 mb-2"><span class="badge bg-fuchsia-100 text-fuchsia-600">${esc(courseName(m.courseId))}</span>
        <span class="badge bg-pink-100 text-primary">Pertemuan ${esc(m.pertemuan)}</span></div>
      <h3 class="font-bold text-gray-900 mb-1">${esc(m.title)}</h3>
      <p class="text-sm text-gray-600 flex-grow mb-3">${esc(m.desc)}</p>
      <div class="flex justify-end gap-2">
        <button type="button" class="icon-btn" title="Ubah" onclick="editMateri('${m.id}')"><i class="fas fa-pen"></i></button>
        <button type="button" class="icon-btn danger" title="Hapus" onclick="delMateri('${m.id}')"><i class="fas fa-trash"></i></button>
      </div>
      ${pdfBlock || docBlock || linkBlock ? `<div class="mt-3 pt-2 border-t border-pink-100">${pdfBlock}${docBlock}${linkBlock}</div>` : ""}
      </div>`;
          })
          .join("")
      : `<p class="col-span-full text-center text-gray-500">Belum ada materi.</p>`;
  }
  window.renderMateri = renderMateri;

  const materiFields = (m = {}) => [
    { name: "title", label: "Judul materi", value: m.title || "", required: true },
    { name: "courseId", label: "Mata kuliah", type: "select", options: courseOptions(), value: m.courseId },
    { name: "pertemuan", label: "Pertemuan ke-", type: "number", min: 1, value: m.pertemuan ?? 1 },
    { name: "desc", label: "Ringkasan", type: "textarea", value: m.desc || "" },
    {
      name: "pdfFile",
      label: "File PDF (opsional)",
      type: "pdf",
      existingName: m.pdfName || "",
      existingSize: m.pdfSize || 0,
    },
    {
      name: "docFile",
      label: "File Word .docx (opsional)",
      type: "doc",
      existingName: m.docName || "",
      existingSize: m.docSize || 0,
    },
    {
      name: "link",
      label: "Link Tautan (opsional)",
      type: "url",
      value: m.link || "",
      placeholder: "https://... (opsional)",
    },
  ];

  window.openMateriForm = () =>
    openForm("Tambah Materi", materiFields(), async (d, pdfState) => {
      const pdfMeta = { pdfId: "", pdfName: "", pdfSize: 0, pdfUrl: "" };
      const picked = pdfState.pdfFile && pdfState.pdfFile.file;
      if (picked) {
        const saved = await saveAttachmentSmart(picked);
        pdfMeta.pdfId = saved.id;
        pdfMeta.pdfName = saved.name;
        pdfMeta.pdfSize = saved.size;
        pdfMeta.pdfUrl = saved.url;
      }
      const docMeta = { docId: "", docName: "", docSize: 0, docUrl: "" };
      const pickedDoc = pdfState.docFile && pdfState.docFile.file;
      if (pickedDoc) {
        const savedDoc = await saveAttachmentSmart(pickedDoc);
        docMeta.docId = savedDoc.id;
        docMeta.docName = savedDoc.name;
        docMeta.docSize = savedDoc.size;
        docMeta.docUrl = savedDoc.url;
      }
      db.materi.push({
        id: uid(),
        title: d.title.trim(),
        courseId: d.courseId,
        pertemuan: Number(d.pertemuan) || 1,
        desc: (d.desc || "").trim(),
        link: normalizeUrl(d.link),
        ...pdfMeta,
        ...docMeta,
      });
      save();
      renderMateri();
      renderCourses();
    });

  window.editMateri = (id) => {
    const m = db.materi.find((x) => x.id === id);
    if (!m) return;
    openForm("Ubah Materi", materiFields(m), async (d, pdfState) => {
      m.title = d.title.trim();
      m.courseId = d.courseId;
      m.pertemuan = Number(d.pertemuan) || 1;
      m.desc = (d.desc || "").trim();
      m.link = normalizeUrl(d.link);
      if (!m.link) m.linkRemoved = true;
      else delete m.linkRemoved;

      const ps = pdfState.pdfFile;
      if (ps && ps.file) {
        if (m.pdfId) await PdfStore.deleteFile(m.pdfId);
        const saved = await saveAttachmentSmart(ps.file);
        m.pdfId = saved.id;
        m.pdfName = saved.name;
        m.pdfSize = saved.size;
        m.pdfUrl = saved.url;
        delete m.pdfRemoved;
      } else if (ps && ps.removeExisting) {
        if (m.pdfId) await PdfStore.deleteFile(m.pdfId);
        m.pdfId = "";
        m.pdfName = "";
        m.pdfSize = 0;
        m.pdfUrl = "";
        m.pdfRemoved = true;
      }

      const ds = pdfState.docFile;
      if (ds && ds.file) {
        if (m.docId) await PdfStore.deleteFile(m.docId);
        const savedDoc = await saveAttachmentSmart(ds.file);
        m.docId = savedDoc.id;
        m.docName = savedDoc.name;
        m.docSize = savedDoc.size;
        m.docUrl = savedDoc.url;
        delete m.docRemoved;
      } else if (ds && ds.removeExisting) {
        if (m.docId) await PdfStore.deleteFile(m.docId);
        m.docId = "";
        m.docName = "";
        m.docSize = 0;
        m.docUrl = "";
        m.docRemoved = true;
      }
      save();
      renderMateri();
      renderCourses();
    });
  };

  window.delMateri = (id) => {
    const m = db.materi.find((x) => x.id === id);
    confirmDel("Hapus Materi?", `Materi "${m ? m.title : ""}" akan dihapus.`, async () => {
      if (m && m.pdfId) await PdfStore.deleteFile(m.pdfId);
      if (m && m.docId) await PdfStore.deleteFile(m.docId);
      if (!Array.isArray(db.deletedDefaultIds)) db.deletedDefaultIds = [];
      if (MANDATORY_DEFAULT_MATERI.some((def) => def.id === id) && !db.deletedDefaultIds.includes(id)) {
        db.deletedDefaultIds.push(id);
      }
      db.materi = db.materi.filter((x) => x.id !== id);
      save();
      renderMateri();
      renderCourses();
    });
  };

  function renderDue() {
    const soon = db.tasks.filter((x) => !x.done && daysLeft(x.due) <= 3);
    $("dueBanner").innerHTML = soon
      .map((x) => {
        const n = daysLeft(x.due),
          late = n < 0;
        return `<div class="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${late ? "bg-red-50 border-red-200 text-red-700" : "bg-amber-50 border-amber-200 text-amber-700"}">
      <i class="fas fa-bell"></i><span><strong>${esc(x.title)}</strong> (${esc(courseName(x.courseId))}) - ${late ? `terlambat ${-n} hari` : n === 0 ? "tenggat hari ini" : `${n} hari lagi`}</span></div>`;
      })
      .join("");
  }

  function renderAll() {
    renderTasks();
    renderCourses();
    renderMateri();
  }

  async function hash(s) {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b))
        .map((x) => x.toString(16).padStart(2, "0"))
        .join("");
    } catch (e) {
      return s;
    }
  }

  let mode = "login";
  function renderAuth(msg) {
    const reg = mode === "register";
    $("authTitle").textContent = reg ? "Daftar" : "Masuk";
    $("authSub").textContent = reg
      ? "Buat akun untuk menyimpan tugasmu."
      : "Masuk ke Portal Akademik.";
    $("authForm").innerHTML = `${reg ? `<div><label class="label">Nama lengkap</label><input id="aName" class="field" autocomplete="name"></div>` : ""}
      <div><label class="label">Username</label><input id="aUser" class="field" autocomplete="username" value="${reg ? "" : "fatihatul"}"></div>
      <div>
        <label class="label">Kata sandi</label>
        <div class="relative">
          <input id="aPass" type="password" class="field pr-10" autocomplete="${reg ? "new-password" : "current-password"}" value="${reg ? "" : "123456"}">
          <button type="button" id="togglePass" class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-primary"><i class="fas fa-eye" id="eyeIcon"></i></button>
        </div>
      </div>
      <p id="aErr" class="text-xs text-red-500 ${msg ? "" : "hidden"}">${esc(msg || "")}</p>
      <button type="submit" class="w-full bg-primary hover:bg-pink-600 text-white font-semibold py-2.5 rounded-xl shadow-md transition">${reg ? "Daftar" : "Masuk"}</button>
      ${reg ? "" : `<p class="text-[11px] text-gray-400 text-center">Contoh: <b>fatihatul</b> / <b>123456</b></p>`}`;
    $("authLinks").innerHTML = reg
      ? `Sudah punya akun? <a href="#" id="swAuth" class="text-primary font-semibold">Masuk</a>`
      : `Belum punya akun? <a href="#" id="swAuth" class="text-primary font-semibold">Daftar</a>`;
    $("swAuth").onclick = (e) => {
      e.preventDefault();
      mode = reg ? "login" : "register";
      renderAuth();
    };
    $("togglePass").onclick = () => {
      const pwd = $("aPass"),
        icon = $("eyeIcon");
      if (pwd.type === "password") {
        pwd.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
      } else {
        pwd.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
      }
    };
  }

  async function submitAuth(e) {
    e.preventDefault();
    const username = $("aUser").value.trim().toLowerCase(),
      pass = $("aPass").value;
    if (!username || !pass) return renderAuth("Username dan kata sandi wajib diisi.");
    const nameInput = mode === "register" ? $("aName").value.trim() : "";
    if (mode === "register" && !nameInput) return renderAuth("Nama lengkap wajib diisi.");

    if (mysqlActive || /^https?:$/i.test(window.location.protocol)) {
      try {
        const resp = await fetch("api/auth.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: mode === "register" ? "register" : "login",
            username,
            password: pass,
            name: nameInput,
          }),
        });
        const txt = await resp.text();
        if (txt && !txt.trim().startsWith("<?php")) {
          const json = JSON.parse(txt);
          if (json && json.source === "mysql") {
            mysqlActive = true;
          }
          if (json && json.ok && json.user) {
            startSession(json.user);
            return;
          }
          if (json && json.error && mysqlActive) {
            return renderAuth(json.error);
          }
        }
      } catch (err) {}
    }

    const users = read(K.users, []);
    const h = await hash(pass);
    if (mode === "register") {
      if (users.some((u) => u.username === username)) return renderAuth("Username sudah dipakai.");
      users.push({ username, name: nameInput, pass: h });
      write(K.users, users);
      startSession({ username, name: nameInput });
    } else {
      const u = users.find((x) => x.username === username && x.pass === h);
      if (!u) return renderAuth("Username atau kata sandi salah.");
      startSession(u);
    }
  }

  function startSession(u) {
    try {
      sessionStorage.setItem(
        K.session,
        JSON.stringify({ username: u.username, name: u.name })
      );
    } catch (e) {}
    document.documentElement.classList.add("authed");
    showUser(u);
    renderAll();
  }

  function showUser(u) {
    $("navUser").textContent = u.name;
    $("navUserM").textContent = u.name;
  }

  window.logout = function () {
    try {
      sessionStorage.removeItem(K.session);
    } catch (e) {}
    document.documentElement.classList.remove("authed");
    mode = "login";
    renderAuth();
    location.hash = "#beranda";
  };

  document.addEventListener("DOMContentLoaded", async () => {
    if (!read(K.users, []).length)
      write(K.users, [
        { username: "fatihatul", name: "Fatihatul Ikrimah", pass: await hash("123456") },
      ]);
    $("authForm").addEventListener("submit", submitAuth);
    const notifBtn = $("globalNotificationBtn");
    if (notifBtn) {
      notifBtn.addEventListener("click", () => {
        const soon = db.tasks.filter((x) => !x.done && daysLeft(x.due) <= 3);
        if (!soon.length) {
          showModal("Pemberitahuan", "Tidak ada tugas dengan tenggat dekat saat ini.");
        } else {
          const lines = soon
            .map((x) => {
              const n = daysLeft(x.due);
              const status =
                n < 0 ? `terlambat ${-n} hari` : n === 0 ? "hari ini" : `${n} hari lagi`;
              return `• ${x.title} (${status})`;
            })
            .join("\n");
          showModal("Pengingat Tenggat", lines);
        }
      });
    }
    renderAuth();
    renderAll();
    initMysqlBackend().then(() => {
      if (!mysqlActive) initSupabaseBackend();
    });
    const hashNav = window.location.hash;
    if (hashNav && document.getElementById(hashNav.replace("#", ""))) {
      navigateToSection(hashNav);
    }
    let s = null;
    try {
      s = JSON.parse(sessionStorage.getItem(K.session));
    } catch (e) {}
    if (s && s.name) {
      document.documentElement.classList.add("authed");
      showUser(s);
    } else {
      document.documentElement.classList.remove("authed");
    }
  });
})();
