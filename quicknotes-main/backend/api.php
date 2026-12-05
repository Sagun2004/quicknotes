<?php
// QuickNotes Board — REST API
// INTERNBOOT Web Development Programme 2026

// ── CORS Headers ──────────────────────────────────────────────────────────────
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ── Database Configuration ────────────────────────────────────────────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'quicknotes_db');
define('DB_USER', 'root');        // Change to your MySQL username
define('DB_PASS', '');            // Change to your MySQL password
define('DB_CHARSET', 'utf8mb4');

// ── PDO Connection ────────────────────────────────────────────────────────────
function getConnection(): PDO {
    $dsn = sprintf(
        "mysql:host=%s;dbname=%s;charset=%s",
        DB_HOST, DB_NAME, DB_CHARSET
    );
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    try {
        return new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
        exit();
    }
}

// ── Helper ────────────────────────────────────────────────────────────────────
function respond(int $code, mixed $payload): void {
    http_response_code($code);
    echo json_encode($payload);
    exit();
}

// ── Router ────────────────────────────────────────────────────────────────────
$method = $_SERVER['REQUEST_METHOD'];
$pdo    = getConnection();

switch ($method) {

    // ── GET — Fetch all notes ─────────────────────────────────────────────────
    case 'GET':
        $stmt  = $pdo->query("SELECT * FROM notes ORDER BY created_at DESC");
        $notes = $stmt->fetchAll();
        respond(200, $notes);

    // ── POST — Create a new note ──────────────────────────────────────────────
    case 'POST':
        $body = json_decode(file_get_contents('php://input'), true);

        if (
            empty($body['title'])   ||
            empty($body['content']) ||
            empty($body['color'])
        ) {
            respond(400, ['error' => 'title, content, and color are required.']);
        }

        $stmt = $pdo->prepare(
            "INSERT INTO notes (title, content, color) VALUES (:title, :content, :color)"
        );
        $stmt->execute([
            ':title'   => htmlspecialchars(trim($body['title']),   ENT_QUOTES, 'UTF-8'),
            ':content' => htmlspecialchars(trim($body['content']), ENT_QUOTES, 'UTF-8'),
            ':color'   => htmlspecialchars(trim($body['color']),   ENT_QUOTES, 'UTF-8'),
        ]);

        $newId = $pdo->lastInsertId();
        $note  = $pdo->prepare("SELECT * FROM notes WHERE id = :id");
        $note->execute([':id' => $newId]);
        respond(201, $note->fetch());

    // ── DELETE — Remove a note by id ─────────────────────────────────────────
    case 'DELETE':
        $body = json_decode(file_get_contents('php://input'), true);
        $id   = $body['id'] ?? $_GET['id'] ?? null;

        if (!$id || !is_numeric($id)) {
            respond(400, ['error' => 'A valid numeric id is required.']);
        }

        $stmt = $pdo->prepare("DELETE FROM notes WHERE id = :id");
        $stmt->execute([':id' => (int) $id]);

        if ($stmt->rowCount() === 0) {
            respond(404, ['error' => 'Note not found.']);
        }

        respond(200, ['success' => true, 'deleted_id' => (int) $id]);

    // ── 405 — Method not allowed ──────────────────────────────────────────────
    default:
        respond(405, ['error' => 'Method not allowed.']);
}
