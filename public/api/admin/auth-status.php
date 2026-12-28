<?php
/**
 * Demi Tech Solutions – cPanel Native Admin Auth Status Endpoint
 * Read-only status check; never exposes credentials or hashes.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

function getServerEnvVarStatus(string $name): string {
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

$expectedUser = getServerEnvVarStatus('ADMIN_USERNAME');
if ($expectedUser === '') {
    $expectedUser = 'admin_demitech';
}
$expectedPassHash = getServerEnvVarStatus('ADMIN_PASSWORD_HASH');
$configured = $expectedPassHash !== '';

echo json_encode([
    'configured' => $configured,
    'setupRequired' => false,
    'configRequired' => !$configured,
    'envManaged' => true,
    'usernameHint' => $expectedUser,
]);
