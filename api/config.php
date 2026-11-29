<?php
/**
 * Konfigurasi Koneksi MySQL - Portal Akademik Mahasiswa (XAMPP / Laragon)
 * Ubah DB_HOST, DB_PORT, DB_USER, DB_PASS jika konfigurasi MySQL berbeda.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

const DB_HOST = '127.0.0.1';
const DB_PORT = '3306';
const DB_NAME = 'portal_akademik_fatihatul';
const DB_USER = 'root';
const DB_PASS = '';

function json_response(array $payload, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function get_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $host = getenv('PORTAL_DB_HOST') ?: DB_HOST;
    $port = getenv('PORTAL_DB_PORT') ?: DB_PORT;
    $name = getenv('PORTAL_DB_NAME') ?: DB_NAME;
    $user = getenv('PORTAL_DB_USER') ?: DB_USER;
    $pass = getenv('PORTAL_DB_PASS') !== false ? (string) getenv('PORTAL_DB_PASS') : DB_PASS;

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    try {
        $pdo = new PDO("mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4", $user, $pass, $options);
    } catch (PDOException $e) {
        // Buat database otomatis jika belum di-import lewat phpMyAdmin
        $serverPdo = new PDO("mysql:host={$host};port={$port};charset=utf8mb4", $user, $pass, $options);
        $safeDb = str_replace('`', '``', $name);
        $serverPdo->exec("CREATE DATABASE IF NOT EXISTS `{$safeDb}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        $pdo = new PDO("mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4", $user, $pass, $options);
    }

    ensure_schema($pdo);
    return $pdo;
}

function ensure_schema(PDO $pdo): void
{
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `users` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `username` VARCHAR(60) NOT NULL,
          `name` VARCHAR(120) NOT NULL,
          `password_hash` VARCHAR(255) NOT NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uq_users_username` (`username`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    $pdo->exec("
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
    ");

    $pdo->exec("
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
    ");

    $pdo->exec("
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
    ");

    // Migrasi kolom Word pada tabel materi bila tabel sudah pernah dibuat sebelumnya
    $materiCols = array_column($pdo->query("SHOW COLUMNS FROM `materi`")->fetchAll(), 'Field');
    if (!in_array('doc_name', $materiCols, true)) {
        $pdo->exec("ALTER TABLE `materi`
          ADD COLUMN `doc_name` VARCHAR(255) NOT NULL DEFAULT '' AFTER `pdf_url`,
          ADD COLUMN `doc_size` BIGINT NOT NULL DEFAULT 0 AFTER `doc_name`,
          ADD COLUMN `doc_url` VARCHAR(500) NOT NULL DEFAULT '' AFTER `doc_size`,
          ADD COLUMN `doc_removed` TINYINT(1) NOT NULL DEFAULT 0 AFTER `pdf_removed`");
    }

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `deleted_defaults` (
          `item_id` VARCHAR(60) NOT NULL,
          `deleted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`item_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    // Pastikan akun default selalu tersedia
    $userCount = (int) $pdo->query("SELECT COUNT(*) FROM `users`")->fetchColumn();
    if ($userCount === 0) {
        $stmt = $pdo->prepare("INSERT INTO `users` (`username`, `name`, `password_hash`) VALUES (?, ?, ?)");
        $stmt->execute(['fatihatul', 'Fatihatul Ikrimah', password_hash('123456', PASSWORD_DEFAULT)]);
    }
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}
