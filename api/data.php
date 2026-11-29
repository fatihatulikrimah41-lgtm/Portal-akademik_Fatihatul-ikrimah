<?php
/**
 * Endpoint Baca & Simpan Data Portal Akademik (courses, tasks, materi) di MySQL
 */
declare(strict_types=1);

require_once __DIR__ . '/config.php';

try {
    $pdo = get_pdo();
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($method === 'GET') {
        $coursesRows = $pdo->query('SELECT * FROM `courses` ORDER BY `sort_order` ASC, `name` ASC')->fetchAll();
        $tasksRows = $pdo->query('SELECT * FROM `tasks` ORDER BY `due_date` DESC, `id` ASC')->fetchAll();
        $materiRows = $pdo->query('SELECT * FROM `materi` ORDER BY `course_id` ASC, `pertemuan` ASC, `id` ASC')->fetchAll();
        $deletedRows = $pdo->query('SELECT `item_id` FROM `deleted_defaults`')->fetchAll();

        $courses = array_map(static fn(array $r): array => [
            'id' => (string) $r['id'],
            'name' => (string) $r['name'],
            'kelas' => (string) $r['kelas'],
            'dosen' => (string) $r['dosen'],
            'nidn' => (string) $r['nidn'],
            'sks' => (int) $r['sks'],
            'hari' => (string) $r['hari'],
            'jam' => (string) $r['jam'],
            'ruang' => (string) $r['ruang'],
            'peserta' => (int) $r['peserta'],
        ], $coursesRows);

        $tasks = array_map(static function (array $r): array {
            $item = [
                'id' => (string) $r['id'],
                'courseId' => (string) $r['course_id'],
                'title' => (string) $r['title'],
                'desc' => (string) ($r['description'] ?? ''),
                'due' => (string) $r['due_date'],
                'done' => ((int) $r['is_done']) === 1,
                'pdfId' => '',
                'pdfName' => (string) $r['pdf_name'],
                'pdfSize' => (int) $r['pdf_size'],
                'pdfUrl' => (string) $r['pdf_url'],
                'docId' => '',
                'docName' => (string) $r['doc_name'],
                'docSize' => (int) $r['doc_size'],
                'docUrl' => (string) $r['doc_url'],
                'driveLink' => (string) $r['drive_link'],
                'journalLink' => (string) $r['journal_link'],
            ];
            if ($r['pertemuan'] !== null && (int) $r['pertemuan'] > 0) {
                $item['pertemuan'] = (int) $r['pertemuan'];
            }
            if (((int) $r['pdf_removed']) === 1) {
                $item['pdfRemoved'] = true;
            }
            if (((int) $r['doc_removed']) === 1) {
                $item['docRemoved'] = true;
            }
            if (((int) $r['drive_removed']) === 1) {
                $item['driveRemoved'] = true;
            }
            if (((int) $r['journal_removed']) === 1) {
                $item['journalRemoved'] = true;
            }
            return $item;
        }, $tasksRows);

        $materi = array_map(static function (array $r): array {
            $item = [
                'id' => (string) $r['id'],
                'courseId' => (string) $r['course_id'],
                'pertemuan' => (int) $r['pertemuan'],
                'title' => (string) $r['title'],
                'desc' => (string) ($r['description'] ?? ''),
                'link' => (string) $r['link'],
                'pdfId' => '',
                'pdfName' => (string) $r['pdf_name'],
                'pdfSize' => (int) $r['pdf_size'],
                'pdfUrl' => (string) $r['pdf_url'],
                'docId' => '',
                'docName' => (string) ($r['doc_name'] ?? ''),
                'docSize' => (int) ($r['doc_size'] ?? 0),
                'docUrl' => (string) ($r['doc_url'] ?? ''),
            ];
            if (((int) $r['pdf_removed']) === 1) {
                $item['pdfRemoved'] = true;
            }
            if (((int) ($r['doc_removed'] ?? 0)) === 1) {
                $item['docRemoved'] = true;
            }
            if (((int) $r['link_removed']) === 1) {
                $item['linkRemoved'] = true;
            }
            return $item;
        }, $materiRows);

        $deletedDefaultIds = array_values(array_map(static fn(array $r): string => (string) $r['item_id'], $deletedRows));

        json_response([
            'ok' => true,
            'source' => 'mysql',
            'empty' => count($courses) === 0 && count($tasks) === 0 && count($materi) === 0,
            'data' => [
                'courses' => $courses,
                'tasks' => $tasks,
                'materi' => $materi,
                'deletedDefaultIds' => $deletedDefaultIds,
            ],
        ]);
    }

    if ($method === 'POST') {
        $body = read_json_body();
        $courses = is_array($body['courses'] ?? null) ? $body['courses'] : [];
        $tasks = is_array($body['tasks'] ?? null) ? $body['tasks'] : [];
        $materi = is_array($body['materi'] ?? null) ? $body['materi'] : [];
        $deletedDefaultIds = is_array($body['deletedDefaultIds'] ?? null) ? $body['deletedDefaultIds'] : [];

        $pdo->beginTransaction();

        // 1. Sinkronisasi courses
        $courseIds = [];
        $upCourse = $pdo->prepare("
            INSERT INTO `courses` (`id`, `name`, `kelas`, `dosen`, `nidn`, `sks`, `hari`, `jam`, `ruang`, `peserta`, `sort_order`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              `name` = VALUES(`name`),
              `kelas` = VALUES(`kelas`),
              `dosen` = VALUES(`dosen`),
              `nidn` = VALUES(`nidn`),
              `sks` = VALUES(`sks`),
              `hari` = VALUES(`hari`),
              `jam` = VALUES(`jam`),
              `ruang` = VALUES(`ruang`),
              `peserta` = VALUES(`peserta`),
              `sort_order` = VALUES(`sort_order`)
        ");
        foreach ($courses as $idx => $c) {
            if (!is_array($c) || empty($c['id'])) {
                continue;
            }
            $cid = (string) $c['id'];
            $courseIds[] = $cid;
            $upCourse->execute([
                $cid,
                (string) ($c['name'] ?? ''),
                (string) ($c['kelas'] ?? ''),
                (string) ($c['dosen'] ?? ''),
                (string) ($c['nidn'] ?? ''),
                (int) ($c['sks'] ?? 3),
                (string) ($c['hari'] ?? 'Senin'),
                (string) ($c['jam'] ?? ''),
                (string) ($c['ruang'] ?? ''),
                (int) ($c['peserta'] ?? 30),
                $idx + 1,
            ]);
        }
        if (count($courseIds) > 0) {
            $ph = implode(',', array_fill(0, count($courseIds), '?'));
            $delCourse = $pdo->prepare("DELETE FROM `courses` WHERE `id` NOT IN ({$ph})");
            $delCourse->execute($courseIds);
        } else {
            $pdo->exec('DELETE FROM `courses`');
        }

        // 2. Sinkronisasi tasks
        $taskIds = [];
        $upTask = $pdo->prepare("
            INSERT INTO `tasks` (
              `id`, `course_id`, `pertemuan`, `title`, `description`, `due_date`, `is_done`,
              `pdf_name`, `pdf_size`, `pdf_url`, `doc_name`, `doc_size`, `doc_url`,
              `drive_link`, `journal_link`, `pdf_removed`, `doc_removed`, `drive_removed`, `journal_removed`
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              `course_id` = VALUES(`course_id`),
              `pertemuan` = VALUES(`pertemuan`),
              `title` = VALUES(`title`),
              `description` = VALUES(`description`),
              `due_date` = VALUES(`due_date`),
              `is_done` = VALUES(`is_done`),
              `pdf_name` = VALUES(`pdf_name`),
              `pdf_size` = VALUES(`pdf_size`),
              `pdf_url` = VALUES(`pdf_url`),
              `doc_name` = VALUES(`doc_name`),
              `doc_size` = VALUES(`doc_size`),
              `doc_url` = VALUES(`doc_url`),
              `drive_link` = VALUES(`drive_link`),
              `journal_link` = VALUES(`journal_link`),
              `pdf_removed` = VALUES(`pdf_removed`),
              `doc_removed` = VALUES(`doc_removed`),
              `drive_removed` = VALUES(`drive_removed`),
              `journal_removed` = VALUES(`journal_removed`)
        ");
        foreach ($tasks as $t) {
            if (!is_array($t) || empty($t['id'])) {
                continue;
            }
            $tid = (string) $t['id'];
            $taskIds[] = $tid;
            $pert = isset($t['pertemuan']) && (int) $t['pertemuan'] > 0 ? (int) $t['pertemuan'] : null;
            $due = (string) ($t['due'] ?? date('Y-m-d'));
            if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $due)) {
                $due = date('Y-m-d');
            }
            $upTask->execute([
                $tid,
                (string) ($t['courseId'] ?? ''),
                $pert,
                (string) ($t['title'] ?? ''),
                (string) ($t['desc'] ?? ''),
                $due,
                !empty($t['done']) ? 1 : 0,
                (string) ($t['pdfName'] ?? ''),
                (int) ($t['pdfSize'] ?? 0),
                (string) ($t['pdfUrl'] ?? ''),
                (string) ($t['docName'] ?? ''),
                (int) ($t['docSize'] ?? 0),
                (string) ($t['docUrl'] ?? ''),
                (string) ($t['driveLink'] ?? ''),
                (string) ($t['journalLink'] ?? ''),
                !empty($t['pdfRemoved']) ? 1 : 0,
                !empty($t['docRemoved']) ? 1 : 0,
                !empty($t['driveRemoved']) ? 1 : 0,
                !empty($t['journalRemoved']) ? 1 : 0,
            ]);
        }
        if (count($taskIds) > 0) {
            $ph = implode(',', array_fill(0, count($taskIds), '?'));
            $delTask = $pdo->prepare("DELETE FROM `tasks` WHERE `id` NOT IN ({$ph})");
            $delTask->execute($taskIds);
        } else {
            $pdo->exec('DELETE FROM `tasks`');
        }

        // 3. Sinkronisasi materi
        $materiIds = [];
        $upMateri = $pdo->prepare("
            INSERT INTO `materi` (
              `id`, `course_id`, `pertemuan`, `title`, `description`, `link`,
              `pdf_name`, `pdf_size`, `pdf_url`, `doc_name`, `doc_size`, `doc_url`,
              `pdf_removed`, `doc_removed`, `link_removed`
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              `course_id` = VALUES(`course_id`),
              `pertemuan` = VALUES(`pertemuan`),
              `title` = VALUES(`title`),
              `description` = VALUES(`description`),
              `link` = VALUES(`link`),
              `pdf_name` = VALUES(`pdf_name`),
              `pdf_size` = VALUES(`pdf_size`),
              `pdf_url` = VALUES(`pdf_url`),
              `doc_name` = VALUES(`doc_name`),
              `doc_size` = VALUES(`doc_size`),
              `doc_url` = VALUES(`doc_url`),
              `pdf_removed` = VALUES(`pdf_removed`),
              `doc_removed` = VALUES(`doc_removed`),
              `link_removed` = VALUES(`link_removed`)
        ");
        foreach ($materi as $m) {
            if (!is_array($m) || empty($m['id'])) {
                continue;
            }
            $mid = (string) $m['id'];
            $materiIds[] = $mid;
            $upMateri->execute([
                $mid,
                (string) ($m['courseId'] ?? ''),
                max(1, (int) ($m['pertemuan'] ?? 1)),
                (string) ($m['title'] ?? ''),
                (string) ($m['desc'] ?? ''),
                (string) ($m['link'] ?? ''),
                (string) ($m['pdfName'] ?? ''),
                (int) ($m['pdfSize'] ?? 0),
                (string) ($m['pdfUrl'] ?? ''),
                (string) ($m['docName'] ?? ''),
                (int) ($m['docSize'] ?? 0),
                (string) ($m['docUrl'] ?? ''),
                !empty($m['pdfRemoved']) ? 1 : 0,
                !empty($m['docRemoved']) ? 1 : 0,
                !empty($m['linkRemoved']) ? 1 : 0,
            ]);
        }
        if (count($materiIds) > 0) {
            $ph = implode(',', array_fill(0, count($materiIds), '?'));
            $delMateri = $pdo->prepare("DELETE FROM `materi` WHERE `id` NOT IN ({$ph})");
            $delMateri->execute($materiIds);
        } else {
            $pdo->exec('DELETE FROM `materi`');
        }

        // 4. Sinkronisasi deleted_defaults
        $pdo->exec('DELETE FROM `deleted_defaults`');
        if (count($deletedDefaultIds) > 0) {
            $insDel = $pdo->prepare('INSERT IGNORE INTO `deleted_defaults` (`item_id`) VALUES (?)');
            foreach ($deletedDefaultIds as $did) {
                $didStr = trim((string) $did);
                if ($didStr !== '') {
                    $insDel->execute([$didStr]);
                }
            }
        }

        $pdo->commit();
        json_response(['ok' => true, 'source' => 'mysql']);
    }

    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    json_response(['ok' => false, 'error' => 'MySQL error: ' . $e->getMessage()], 500);
}
