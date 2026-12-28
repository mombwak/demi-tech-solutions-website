<?php
/**
 * Demi Tech Solutions – cPanel Native Admin Login Endpoint
 * Rate-limited server-side authentication with cryptographic session tokens.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

/**
 * Reads an environment variable across Apache mod_rewrite (REDIRECT_*),
 * SetEnv, PHP-FPM, CGI, and hosting panel environment contexts.
 */
function getServerEnvVar(string $name): string {
    $candidates = [
        getenv($name),
        $_ENV[$name] ?? null,
        $_SERVER[$name] ?? null,
        $_SERVER['REDIRECT_' . $name] ?? null,
    ];
    foreach ($candidates as $val) {
        if ($val !== false && $val !== null && trim((string)$val) !== '') {
            return trim((string)$val);
        }
    }
    return '';
}

$raw = file_get_contents('php://input');
$input = json_decode($raw, true);
if (!is_array($input)) {
    $input = [];
}

$username = trim((string)($input['username'] ?? ''));
$password = (string)($input['password'] ?? '');

$ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$lockFile = sys_get_temp_dir() . '/admin_lock_' . md5($ip) . '.json';

$attemptData = ['count' => 0, 'lockedUntil' => 0];
if (file_exists($lockFile)) {
    $decoded = json_decode((string)file_get_contents($lockFile), true);
    if (is_array($decoded)) {
        $attemptData = $decoded;
    }
}

$now = time();
if (!empty($attemptData['lockedUntil']) && $attemptData['lockedUntil'] > $now) {
    $remainingMinutes = (int)ceil(($attemptData['lockedUntil'] - $now) / 60);
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => "Terminal locked due to multiple failed login attempts. Retry in {$remainingMinutes} minutes."
    ]);
    exit;
}

// Require explicit server environment configuration (no hardcoded credentials)
$expectedUser = getServerEnvVar('ADMIN_USERNAME');
if ($expectedUser === '') {
    $expectedUser = 'admin_demitech';
}
$expectedPassHash = getServerEnvVar('ADMIN_PASSWORD_HASH');

if ($expectedPassHash === '') {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'configRequired' => true,
        'error' => 'Administrator authentication is not configured. Set ADMIN_PASSWORD_HASH (SHA-256 hex or PHP password_hash value) in server environment variables.'
    ]);
    exit;
}

if ($username === '' || $password === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Username and password are required.'
    ]);
    exit;
}

$isPhpPasswordHash = str_starts_with($expectedPassHash, '$2y$')
    || str_starts_with($expectedPassHash, '$2a$')
    || str_starts_with($expectedPassHash, '$2b$')
    || str_starts_with($expectedPassHash, '$argon2');

$passwordValid = $isPhpPasswordHash
    ? password_verify($password, $expectedPassHash)
    : hash_equals(strtolower($expectedPassHash), hash('sha256', $password));

if (!hash_equals($expectedUser, $username) || !$passwordValid) {
    $newCount = (int)($attemptData['count'] ?? 0) + 1;
    $lockedUntil = 0;
    if ($newCount >= 5) {
        $lockedUntil = $now + 900; // 15 minutes lockout
    }
    @file_put_contents($lockFile, json_encode(['count' => $newCount, 'lockedUntil' => $lockedUntil]), LOCK_EX);
    @chmod($lockFile, 0600);

    http_response_code(401);
    echo json_encode([
        'success' => false,
        'error' => 'Invalid administrator credentials. Access denied.',
        'remainingAttempts' => max(0, 5 - $newCount)
    ]);
    exit;
}

// Clear lock on success
if (file_exists($lockFile)) {
    @unlink($lockFile);
}

// Generate high-entropy 256-bit session token
$token = bin2hex(random_bytes(32));
$expiresAt = $now + 7200; // 2 hours

$sessionFile = sys_get_temp_dir() . '/admin_session_' . $token . '.json';
$sessionRecord = [
    'token' => $token,
    'username' => $expectedUser,
    'role' => 'SUPER_ADMIN',
    'ip' => $ip,
    'expiresAt' => $expiresAt,
    'createdAt' => $now
];
@file_put_contents($sessionFile, json_encode($sessionRecord), LOCK_EX);
@chmod($sessionFile, 0600);

echo json_encode([
    'success' => true,
    'message' => 'Authentication successful',
    'token' => $token,
    'username' => $expectedUser,
    'role' => 'SUPER_ADMIN',
    'expiresAt' => $expiresAt * 1000
]);
