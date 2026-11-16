<?php
/**
 * Demi Tech Solutions – Disabled in Production
 * Daraja API credentials must be managed securely on the server environment, never submitted from unauthenticated browsers.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
http_response_code(403);
echo json_encode([
    'success' => false,
    'error' => 'Runtime credential submission is disabled. Configure MPESA_* variables cleanly in server environment.'
]);
