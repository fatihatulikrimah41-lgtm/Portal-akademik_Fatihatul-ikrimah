<?php
/**
 * Endpoint Autentikasi Pengguna (Login & Register) berbasis MySQL
 */
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

try {
    $pdo = get_pdo();
    $body = read_json_body();
    $action = strtolower(trim((string) ($body['action'] ?? 'login')));
    $username = strtolower(trim((string) ($body['username'] ?? '')));
    $password = (string) ($body['password'] ?? '');

    if ($username === '' || $password === '') {
        json_response(['ok' => false, 'error' => 'Username dan kata sandi wajib diisi.'], 400);
    }

    if ($action === 'register') {
        $name = trim((string) ($body['name'] ?? ''));
        if ($name === '') {
            json_response(['ok' => false, 'error' => 'Nama lengkap wajib diisi.'], 400);
        }

        $chk = $pdo->prepare('SELECT `id` FROM `users` WHERE `username` = ? LIMIT 1');
        $chk->execute([$username]);
        if ($chk->fetch()) {
            json_response(['ok' => false, 'error' => 'Username sudah dipakai.'], 409);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $ins = $pdo->prepare('INSERT INTO `users` (`username`, `name`, `password_hash`) VALUES (?, ?, ?)');
        $ins->execute([$username, $name, $hash]);

        json_response([
            'ok' => true,
            'source' => 'mysql',
            'user' => [
                'username' => $username,
                'name' => $name,
            ],
        ]);
    }

    // Login
    $stmt = $pdo->prepare('SELECT `username`, `name`, `password_hash` FROM `users` WHERE `username` = ? LIMIT 1');
    $stmt->execute([$username]);
    $row = $stmt->fetch();

    if (!$row) {
        json_response(['ok' => false, 'error' => 'Username atau kata sandi salah.'], 401);
    }

    $stored = (string) $row['password_hash'];
    $valid = password_verify($password, $stored) || hash_equals($stored, hash('sha256', $password));

    if (!$valid) {
        json_response(['ok' => false, 'error' => 'Username atau kata sandi salah.'], 401);
    }

    json_response([
        'ok' => true,
        'source' => 'mysql',
        'user' => [
            'username' => (string) $row['username'],
            'name' => (string) $row['name'],
        ],
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'error' => 'Koneksi MySQL gagal: ' . $e->getMessage()], 500);
}
