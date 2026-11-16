<?php
/**
 * Demi Tech Solutions – cPanel M-Pesa STK Push Endpoint
 * Dispatches genuine Safaricom Daraja STK Push requests when environment credentials are set.
 * Never simulates fake production receipts when unconfigured.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true) ?? [];

$phoneNumber = preg_replace('/\D/', '', (string)($input['phoneNumber'] ?? ''));
if (strpos($phoneNumber, '0') === 0 && strlen($phoneNumber) === 10) {
    $phoneNumber = '254' . substr($phoneNumber, 1);
} elseif (strlen($phoneNumber) === 9) {
    $phoneNumber = '254' . $phoneNumber;
}

if (!preg_match('/^254[71]\d{8}$/', $phoneNumber)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please enter a valid Safaricom M-Pesa phone number (e.g., 0712345678 or 254712345678).'
    ]);
    exit;
}

$amount = (int)round((float)($input['amount'] ?? 0));
if ($amount <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid payment amount.']);
    exit;
}

$consumerKey = trim((string)(getenv('MPESA_CONSUMER_KEY') ?: ''));
$consumerSecret = trim((string)(getenv('MPESA_CONSUMER_SECRET') ?: ''));
$passkey = trim((string)(getenv('MPESA_PASSKEY') ?: ''));
$shortcode = trim((string)(getenv('MPESA_SHORTCODE') ?: ''));
$partyB = trim((string)(getenv('MPESA_PARTY_B') ?: '5829259'));
$txType = trim((string)(getenv('MPESA_TRANSACTION_TYPE') ?: 'CustomerBuyGoodsOnline'));
$environment = strtolower(trim((string)(getenv('MPESA_ENVIRONMENT') ?: 'production'))) === 'sandbox' ? 'sandbox' : 'production';
$allowSimulation = getenv('ALLOW_SIMULATION') === 'true';

// Do not simulate fake payments in production without credentials
if (empty($consumerKey) || empty($consumerSecret) || empty($passkey) || empty($shortcode)) {
    if ($allowSimulation) {
        $checkoutId = 'ws_CO_SIM_' . date('dmYHis') . '_' . random_int(100, 999);
        $merchantId = 'MR_SIM_' . date('dmYHis');
        $txRecord = [
            'checkoutRequestId' => $checkoutId,
            'merchantRequestId' => $merchantId,
            'phoneNumber' => $phoneNumber,
            'amount' => $amount,
            'status' => 'PENDING',
            'isSimulated' => true,
            'createdAt' => time(),
        ];
        $tmpFile = sys_get_temp_dir() . '/mpesa_' . preg_replace('/[^a-zA-Z0-9_-]/', '', $checkoutId) . '.json';
        @file_put_contents($tmpFile, json_encode($txRecord), LOCK_EX);

        echo json_encode([
            'success' => true,
            'checkoutRequestId' => $checkoutId,
            'merchantRequestId' => $merchantId,
            'customerMessage' => "Sandbox test prompt sent for {$phoneNumber}.",
            'isSimulated' => true,
            'tillNumber' => $partyB,
        ]);
        exit;
    }

    http_response_code(503);
    echo json_encode([
        'success' => false,
        'configured' => false,
        'error' => "Safaricom Daraja STK Push credentials are not configured on this server. Please complete payment using Manual M-Pesa Buy Goods Till Number {$partyB}.",
        'tillNumber' => $partyB,
    ]);
    exit;
}

// Execute genuine Safaricom Daraja OAuth + STK Push
$baseUrl = $environment === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke';

$ch = curl_init($baseUrl . '/oauth/v1/generate?grant_type=client_credentials');
curl_setopt_array($ch, [
    CURLOPT_HTTPHEADER => [
        'Authorization: Basic ' . base64_encode($consumerKey . ':' . $consumerSecret),
        'Content-Type: application/json'
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_SSL_VERIFYPEER => true,
]);
$authBody = curl_exec($ch);
$authCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$authData = json_decode((string)$authBody, true);
$accessToken = $authData['access_token'] ?? '';

if ($authCode !== 200 || empty($accessToken)) {
    http_response_code(502);
    echo json_encode([
        'success' => false,
        'error' => "Unable to authenticate with Safaricom Daraja Gateway. Please pay manually via Buy Goods Till Number {$partyB}.",
        'tillNumber' => $partyB,
    ]);
    exit;
}

date_default_timezone_set('Africa/Nairobi');
$timestamp = date('YmdHis');
$password = base64_encode($shortcode . $passkey . $timestamp);
$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'www.demitechsolutions.com';
$callbackUrl = rtrim((string)(getenv('APP_URL') ?: "{$scheme}://{$host}"), '/') . '/api/mpesa/callback';

$accountRef = substr(preg_replace('/[^A-Za-z0-9-]/', '', (string)($input['accountReference'] ?? 'DEMI-TECH')), 0, 12);
$txDesc = substr(preg_replace('/[^A-Za-z0-9 ]/', '', (string)($input['transactionDesc'] ?? 'Consultation')), 0, 13);

$payload = [
    'BusinessShortCode' => $shortcode,
    'Password' => $password,
    'Timestamp' => $timestamp,
    'TransactionType' => $txType,
    'Amount' => $amount,
    'PartyA' => $phoneNumber,
    'PartyB' => $partyB,
    'PhoneNumber' => $phoneNumber,
    'CallBackURL' => $callbackUrl,
    'AccountReference' => $accountRef ?: 'DEMI-TECH',
    'TransactionDesc' => $txDesc ?: 'Consultation',
];

$stkCh = curl_init($baseUrl . '/mpesa/stkpush/v1/processrequest');
curl_setopt_array($stkCh, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $accessToken,
        'Content-Type: application/json'
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_SSL_VERIFYPEER => true,
]);
$stkBody = curl_exec($stkCh);
$stkCode = curl_getinfo($stkCh, CURLINFO_HTTP_CODE);
curl_close($stkCh);

$stkData = json_decode((string)$stkBody, true) ?? [];
if ($stkCode === 200 && ($stkData['ResponseCode'] ?? '') === '0' && !empty($stkData['CheckoutRequestID'])) {
    $checkoutId = $stkData['CheckoutRequestID'];
    $tmpFile = sys_get_temp_dir() . '/mpesa_' . preg_replace('/[^a-zA-Z0-9_-]/', '', $checkoutId) . '.json';
    @file_put_contents($tmpFile, json_encode([
        'checkoutRequestId' => $checkoutId,
        'merchantRequestId' => $stkData['MerchantRequestID'] ?? '',
        'phoneNumber' => $phoneNumber,
        'amount' => $amount,
        'status' => 'PENDING',
        'isSimulated' => false,
        'createdAt' => time(),
    ]), LOCK_EX);

    echo json_encode([
        'success' => true,
        'checkoutRequestId' => $checkoutId,
        'merchantRequestId' => $stkData['MerchantRequestID'] ?? '',
        'isSimulated' => false,
        'customerMessage' => $stkData['CustomerMessage'] ?? "STK Push prompt dispatched to {$phoneNumber}. Enter your M-Pesa PIN on your handset.",
        'tillNumber' => $partyB,
    ]);
    exit;
}

http_response_code(400);
echo json_encode([
    'success' => false,
    'error' => $stkData['errorMessage'] ?? $stkData['ResponseDescription'] ?? 'Failed to initiate M-Pesa STK Push.',
    'tillNumber' => $partyB,
]);
