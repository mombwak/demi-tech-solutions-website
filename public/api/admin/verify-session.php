<?php
/**
 * Demi Tech Solutions – cPanel Native Admin Session Verification Endpoint
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['authenticated' => false, 'error' => 'Method not allowed']);
    exit;
}

$authHeader = $_SERVER['HTTP_AUTHORIZATION']
    ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
    ?? '';

if ($authHeader === '' && function_exists('apache_request_headers')) {
    $headers = apache_request_headers();
    foreach ($headers as $k => $v) {
        if (strcasecmp($k, 'Authorization') === 0) {
            $authHeader = (string)$v;
            break;
        }
    }
}

$token = preg_replace('/^Bearer\s+/i', '', trim((string)$authHeader));

if (empty($token)) {
    echo json_encode(['authenticated' => false]);
    exit;
}

$safeToken = preg_replace('/[^a-zA-Z0-9]/', '', $token);
if (strlen($safeToken) < 32) {
    echo json_encode(['authenticated' => false]);
    exit;
}

$sessionFile = sys_get_temp_dir() . '/admin_session_' . $safeToken . '.json';

if (!file_exists($sessionFile)) {
    echo json_encode(['authenticated' => false]);
    exit;
}

$session = json_decode((string)file_get_contents($sessionFile), true);
if (!is_array($session) || empty($session['expiresAt']) || $session['expiresAt'] < time()) {
    @unlink($sessionFile);
    echo json_encode(['authenticated' => false]);
    exit;
}

echo json_encode([
    'authenticated' => true,
    'username' => $session['username'] ?? 'admin_demitech',
    'expiresAt' => ($session['expiresAt'] ?? 0) * 1000
]);
