<?php
/**
 * Endpoint Upload Lampiran File PDF / Word (.docx/.doc) ke Server Lokal
 */
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

if (!isset($_FILES['file']) || !is_array($_FILES['file'])) {
    json_response(['ok' => false, 'error' => 'File tidak ditemukan.'], 400);
}

$file = $_FILES['file'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    json_response(['ok' => false, 'error' => 'Gagal mengunggah file (kode ' . (int) ($file['error'] ?? -1) . ').'], 400);
}

$origName = basename((string) ($file['name'] ?? 'dokumen'));
$ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
$allowed = ['pdf', 'docx', 'doc'];

if (!in_array($ext, $allowed, true)) {
    json_response(['ok' => false, 'error' => 'Hanya file .pdf, .docx, atau .doc yang diizinkan.'], 400);
}

$uploadDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads';
if (!is_dir($uploadDir) && !mkdir($uploadDir, 0775, true) && !is_dir($uploadDir)) {
    json_response(['ok' => false, 'error' => 'Gagal membuat folder uploads.'], 500);
}

$stem = preg_replace('/[^A-Za-z0-9._-]+/', '_', pathinfo($origName, PATHINFO_FILENAME)) ?: 'dokumen';
$storedName = date('Ymd_His') . '_' . bin2hex(random_bytes(3)) . '_' . $stem . '.' . $ext;
$destPath = $uploadDir . DIRECTORY_SEPARATOR . $storedName;

if (!move_uploaded_file((string) $file['tmp_name'], $destPath)) {
    json_response(['ok' => false, 'error' => 'Gagal menyimpan file ke folder uploads.'], 500);
}

json_response([
    'ok' => true,
    'source' => 'mysql',
    'fileName' => $origName,
    'fileSize' => (int) filesize($destPath),
    'fileUrl' => 'uploads/' . $storedName,
]);
