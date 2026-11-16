<?php
/**
 * Demi Tech Solutions – cPanel M-Pesa Configuration Status
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$consumerKey = trim((string)(getenv('MPESA_CONSUMER_KEY') ?: ''));
$consumerSecret = trim((string)(getenv('MPESA_CONSUMER_SECRET') ?: ''));
$hasRealCredentials = !empty($consumerKey) && !empty($consumerSecret);
$environment = strtolower(trim((string)(getenv('MPESA_ENVIRONMENT') ?: 'production'))) === 'sandbox' ? 'sandbox' : 'production';
$allowSimulation = getenv('ALLOW_SIMULATION') === 'true';
$tillNumber = trim((string)(getenv('MPESA_PARTY_B') ?: '5829259'));

echo json_encode([
    'configured' => $hasRealCredentials || $allowSimulation,
    'hasRealCredentials' => $hasRealCredentials,
    'environment' => $environment,
    'simulatorMode' => !$hasRealCredentials && $allowSimulation,
    'shortcode' => trim((string)(getenv('MPESA_SHORTCODE') ?: '')),
    'tillNumber' => $tillNumber,
    'modeDescription' => $hasRealCredentials
        ? "Safaricom Daraja STK Push Active ({$environment})"
        : ($allowSimulation
            ? 'Daraja Sandbox Test Mode Active'
            : "Manual M-Pesa Buy Goods Till ({$tillNumber}) Active")
], JSON_PRETTY_PRINT);
