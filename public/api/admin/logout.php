<?php
/**
 * Demi Tech Solutions – cPanel Native Admin Logout Endpoint
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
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

if (!empty($token)) {
    $safeToken = preg_replace('/[^a-zA-Z0-9]/', '', $token);
    if (strlen($safeToken) >= 32) {
        $sessionFile = sys_get_temp_dir() . '/admin_session_' . $safeToken . '.json';
        if (file_exists($sessionFile)) {
            @unlink($sessionFile);
        }
    }
}

echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
