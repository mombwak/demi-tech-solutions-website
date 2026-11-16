<?php
/**
 * Demi Tech Solutions – cPanel M-Pesa Status Verification Endpoint
 * Only returns SUCCESS when explicitly confirmed by Safaricom callback or authorized sandbox test.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$checkoutId = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($_GET['id'] ?? $_GET['checkoutRequestId'] ?? ''));
if (empty($checkoutId)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Checkout request ID is required.']);
    exit;
}

$tmpFile = sys_get_temp_dir() . '/mpesa_' . $checkoutId . '.json';
if (!file_exists($tmpFile)) {
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'status' => 'NOT_FOUND',
        'error' => 'Transaction reference not found or expired.'
    ]);
    exit;
}

$data = json_decode((string)@file_get_contents($tmpFile), true) ?? [];
$status = $data['status'] ?? 'PENDING';
$resultDesc = $data['resultDesc'] ?? ($status === 'PENDING' ? 'Awaiting M-Pesa PIN entry.' : 'Processed.');
$receipt = $data['mpesaReceiptNumber'] ?? ($data['receipt'] ?? null);

echo json_encode([
    'success' => true,
    'status' => $status,
    'resultCode' => $status === 'SUCCESS' ? 0 : ($status === 'CANCELLED' ? 1032 : ($status === 'FAILED' ? 1 : null)),
    'resultDesc' => $resultDesc,
    'mpesaReceiptNumber' => $receipt,
    'checkoutRequestId' => $checkoutId
], JSON_PRETTY_PRINT);
