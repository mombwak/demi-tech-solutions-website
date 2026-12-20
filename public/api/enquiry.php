<?php
/**
 * Demi Tech Solutions - Customer Enquiry Intake Endpoint (cPanel Native PHP)
 * Includes honeypot spam filtering, IP rate limiting, input validation, and JSONL persistence.
 * SPDX-License-Identifier: Apache-2.0
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error' => 'Method not allowed. Use POST.',
    ]);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Invalid JSON payload.',
    ]);
    exit;
}

// Honeypot anti-spam trap (hidden field "website_url" must remain blank)
if (!empty(trim((string)($data['website_url'] ?? '')))) {
    echo json_encode([
        'success' => true,
        'id' => 'FILTERED',
        'filtered' => true,
        'message' => 'Enquiry received.',
    ]);
    exit;
}

// IP-based rate limiting: max 8 submissions per 10 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/demitech_enq_' . md5($ip) . '.json';
$now = time();
$windowSeconds = 600;
$maxRequests = 8;

$timestamps = [];
if (file_exists($rateFile)) {
    $loaded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($loaded)) {
        $timestamps = array_values(array_filter($loaded, function ($ts) use ($now, $windowSeconds) {
            return is_int($ts) && ($now - $ts) < $windowSeconds;
        }));
    }
}

if (count($timestamps) >= $maxRequests) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => 'Rate limit exceeded. Please wait a few minutes before submitting another enquiry.',
    ]);
    exit;
}

$name = trim((string)($data['name'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$county = trim((string)($data['county'] ?? 'Kisumu'));
$projectType = trim((string)($data['projectType'] ?? 'Other'));
$projectLocation = trim((string)($data['projectLocation'] ?? ''));
$estimatedBudget = trim((string)($data['estimatedBudget'] ?? 'Not yet determined'));
$projectTimeline = trim((string)($data['projectTimeline'] ?? ''));
$sourcePage = trim((string)($data['sourcePage'] ?? 'website'));
$message = trim((string)($data['message'] ?? ''));
$servicesRequired = is_array($data['servicesRequired'] ?? null) ? $data['servicesRequired'] : [];
$enquiryTypes = is_array($data['enquiryTypes'] ?? null) ? $data['enquiryTypes'] : [];
$procurementMetaRaw = is_array($data['procurementMeta'] ?? null) ? $data['procurementMeta'] : null;
$enquiryId = !empty($data['id']) ? preg_replace('/[^A-Za-z0-9_-]/', '', (string)$data['id']) : 'DTS-ENQ-' . substr((string)time(), -6);

if (mb_strlen($name) < 2 || mb_strlen($phone) < 7 || mb_strlen($message) < 5) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please provide a valid name, telephone number, and project description.',
    ]);
    exit;
}

$phoneCleaned = preg_replace('/[\s\-()]/', '', $phone);
if (!preg_match('/^(?:\+?254[71]\d{8}|0[71]\d{8})$/', (string)$phoneCleaned)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please enter a valid Kenyan phone or WhatsApp number (e.g. 0712345678, 0112345678, or +254712345678).',
    ]);
    exit;
}

if (mb_strlen($name) > 120 || mb_strlen($phone) > 30 || mb_strlen($message) > 3000) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'One or more fields exceed the allowed character length.',
    ]);
    exit;
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please provide a valid email address.',
    ]);
    exit;
}

$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);

$cleanServices = array_map(function ($item) {
    return htmlspecialchars(mb_substr(trim((string)$item), 0, 120), ENT_QUOTES, 'UTF-8');
}, array_slice($servicesRequired, 0, 12));

$cleanEnquiryTypes = array_map(function ($item) {
    return htmlspecialchars(mb_substr(trim((string)$item), 0, 80), ENT_QUOTES, 'UTF-8');
}, array_slice($enquiryTypes, 0, 8));

$cleanProcurementMeta = null;
if ($procurementMetaRaw !== null) {
    $cleanProcurementMeta = [
        'category' => htmlspecialchars(mb_substr(trim((string)($procurementMetaRaw['category'] ?? '')), 0, 140), ENT_QUOTES, 'UTF-8'),
        'quantity' => htmlspecialchars(mb_substr(trim((string)($procurementMetaRaw['quantity'] ?? '')), 0, 100), ENT_QUOTES, 'UTF-8'),
        'intendedApplication' => htmlspecialchars(mb_substr(trim((string)($procurementMetaRaw['intendedApplication'] ?? '')), 0, 120), ENT_QUOTES, 'UTF-8'),
        'unsureGuidance' => (bool)($procurementMetaRaw['unsureGuidance'] ?? false),
        'attachmentNote' => htmlspecialchars(mb_substr(trim((string)($procurementMetaRaw['attachmentNote'] ?? '')), 0, 200), ENT_QUOTES, 'UTF-8'),
    ];
}

$logDir = __DIR__ . '/../../data';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0750, true);
}

$enquiryFile = $logDir . '/customer_enquiries.jsonl';
$record = [
    'id' => $enquiryId,
    'createdAt' => date('c'),
    'name' => htmlspecialchars($name, ENT_QUOTES, 'UTF-8'),
    'company' => htmlspecialchars($company, ENT_QUOTES, 'UTF-8'),
    'phone' => htmlspecialchars($phone, ENT_QUOTES, 'UTF-8'),
    'email' => htmlspecialchars($email, ENT_QUOTES, 'UTF-8'),
    'county' => htmlspecialchars($county, ENT_QUOTES, 'UTF-8'),
    'projectLocation' => htmlspecialchars($projectLocation, ENT_QUOTES, 'UTF-8'),
    'projectType' => htmlspecialchars($projectType, ENT_QUOTES, 'UTF-8'),
    'servicesRequired' => $cleanServices,
    'enquiryTypes' => $cleanEnquiryTypes,
    'procurementMeta' => $cleanProcurementMeta,
    'estimatedBudget' => htmlspecialchars($estimatedBudget, ENT_QUOTES, 'UTF-8'),
    'projectTimeline' => htmlspecialchars($projectTimeline, ENT_QUOTES, 'UTF-8'),
    'sourcePage' => htmlspecialchars($sourcePage, ENT_QUOTES, 'UTF-8'),
    'message' => htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
    'status' => 'NEW',
    'ip' => $ip,
];

@file_put_contents($enquiryFile, json_encode($record) . PHP_EOL, FILE_APPEND | LOCK_EX);

echo json_encode([
    'success' => true,
    'id' => $enquiryId,
    'message' => 'Enquiry logged successfully. An engineer will respond within business hours.',
]);
