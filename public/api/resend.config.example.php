<?php
/**
 * 3 Axial — Resend API Configuration (GoDaddy Server Only)
 *
 * Instructions:
 *   1. Rename/copy this file to `resend.config.php` in `public_html/api/` on GoDaddy.
 *   2. Replace `re_YOUR_RESEND_API_KEY_HERE` with your live Resend API key.
 *   3. Ensure `RESEND_FROM_EMAIL` uses your verified Resend domain (`3axialsteeldetail.com`).
 */

if (!defined('THREE_AXIAL_INTERNAL')) {
    http_response_code(403);
    exit;
}

define('RESEND_API_KEY', 're_YOUR_RESEND_API_KEY_HERE');
define('RESEND_FROM_EMAIL', '3 Axial Website <no-reply@3axialsteeldetail.com>');
