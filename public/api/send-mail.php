<?php

/**
 * 3 Axial — GoDaddy Resend Mail Handler
 *
 * Routes:
 *   - type = "career"              -> career@3axialsteeldetail.com (with strict PDF-only resume attachment)
 *   - type = "contact"|"bid"|"enquiry" -> info@3axialsteeldetail.com
 *
 * Setup on GoDaddy:
 *   Copy resend.config.example.php to resend.config.php in this same /api folder
 *   and set your Resend API key (re_...), OR configure RESEND_API_KEY in cPanel env.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
  exit;
}

// Block cross-origin browser relays when an Origin header is supplied
$originHeader = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($originHeader !== '') {
  $originHost = strtolower((string) (parse_url($originHeader, PHP_URL_HOST) ?? ''));
  $serverHost = strtolower((string) preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
  $allowedOrigins = ['3axialsteeldetail.com', 'www.3axialsteeldetail.com', 'localhost', '127.0.0.1'];
  if ($originHost === '' || (!in_array($originHost, $allowedOrigins, true) && $originHost !== $serverHost)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Origin not permitted.']);
    exit;
  }
}

// Load optional server-side config file if present (never exposed publicly)
$configFile = __DIR__ . '/resend.config.php';
if (is_file($configFile)) {
  define('THREE_AXIAL_INTERNAL', true);
  require_once $configFile;
}

$apiKey = '';
if (defined('RESEND_API_KEY') && is_string(RESEND_API_KEY)) {
  $apiKey = trim(RESEND_API_KEY);
}
if ($apiKey === '') {
  $envKey = getenv('RESEND_API_KEY');
  if (is_string($envKey) && trim($envKey) !== '') {
    $apiKey = trim($envKey);
  } elseif (!empty($_SERVER['RESEND_API_KEY'])) {
    $apiKey = trim((string) $_SERVER['RESEND_API_KEY']);
  }
}

$fromEmail = '3 Axial Website <no-reply@3axialsteeldetail.com>';
if (defined('RESEND_FROM_EMAIL') && is_string(RESEND_FROM_EMAIL) && trim(RESEND_FROM_EMAIL) !== '') {
  $fromEmail = trim(RESEND_FROM_EMAIL);
} else {
  $envFrom = getenv('RESEND_FROM_EMAIL');
  if (is_string($envFrom) && trim($envFrom) !== '') {
    $fromEmail = trim($envFrom);
  }
}

if ($apiKey === '' || $apiKey === 're_YOUR_RESEND_API_KEY_HERE') {
  http_response_code(503);
  echo json_encode([
    'ok' => false,
    'error' => 'Mail service is not configured yet on the server (missing RESEND_API_KEY in api/resend.config.php).',
  ]);
  exit;
}

// Parse JSON (capped at 128 KB) or multipart/form-data payload
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$data = $_POST;
if (stripos($contentType, 'application/json') !== false) {
  $rawBody = file_get_contents('php://input', false, null, 0, 131072);
  $decoded = json_decode($rawBody ?: '{}', true);
  if (is_array($decoded)) {
    $data = $decoded;
  }
}

$cleanText = static function ($val, int $maxLen = 4000, bool $singleLine = false): string {
  $str = trim((string) ($val ?? ''));
  $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str) ?? '';
  if ($singleLine) {
    $str = preg_replace('/[\r\n]+/', ' ', $str) ?? '';
  }
  return mb_substr(trim($str), 0, $maxLen);
};

$type = strtolower($cleanText($data['type'] ?? '', 32, true));
$name = $cleanText($data['name'] ?? '', 120, true);
$email = $cleanText($data['email'] ?? '', 160, true);
$phone = $cleanText($data['phone'] ?? '', 60, true);

if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Please enter a valid name and email address.']);
  exit;
}

// Strictly map form types to fixed verified recipient addresses (cannot be spoofed by client)
if ($type === 'career') {
  $toEmail = 'career@3axialsteeldetail.com';
} elseif (in_array($type, ['contact', 'bid', 'enquiry'], true)) {
  $toEmail = 'info@3axialsteeldetail.com';
} else {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid submission type.']);
  exit;
}

$attachments = [];
$rows = [];

if ($type === 'career') {
  if ($phone === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Phone number is required for career applications.']);
    exit;
  }

  $jobTitle = $cleanText($data['jobTitle'] ?? 'General Role', 160, true);
  $department = $cleanText($data['department'] ?? '', 120, true);
  $location = $cleanText($data['location'] ?? '', 120, true);
  $experience = $cleanText($data['experience'] ?? '', 200, true);

  // Strict PDF-only resume handling
  if (isset($_FILES['resume']) && $_FILES['resume']['error'] !== UPLOAD_ERR_NO_FILE) {
    $fileErr = (int) $_FILES['resume']['error'];
    if ($fileErr !== UPLOAD_ERR_OK) {
      http_response_code(400);
      echo json_encode(['ok' => false, 'error' => 'Resume upload failed. Please try a PDF under 5 MB.']);
      exit;
    }

    $maxBytes = 5 * 1024 * 1024;
    $tmpPath = (string) $_FILES['resume']['tmp_name'];
    $origName = (string) $_FILES['resume']['name'];
    $fileSize = (int) $_FILES['resume']['size'];

    if ($fileSize <= 0 || $fileSize > $maxBytes) {
      http_response_code(400);
      echo json_encode(['ok' => false, 'error' => 'Resume PDF must be non-empty and under 5 MB.']);
      exit;
    }

    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    if ($ext !== 'pdf') {
      http_response_code(400);
      echo json_encode(['ok' => false, 'error' => 'Only PDF (.pdf) resume files are accepted.']);
      exit;
    }

    $bytes = file_get_contents($tmpPath);
    if ($bytes === false || substr($bytes, 0, 5) !== '%PDF-') {
      http_response_code(400);
      echo json_encode(['ok' => false, 'error' => 'Invalid file signature. Only valid PDF documents are accepted.']);
      exit;
    }

    if (function_exists('finfo_open')) {
      $finfo = finfo_open(FILEINFO_MIME_TYPE);
      $mime = $finfo ? finfo_file($finfo, $tmpPath) : '';
      if ($finfo) {
        finfo_close($finfo);
      }
      if ($mime !== '' && $mime !== 'application/pdf' && $mime !== 'application/x-pdf') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid resume MIME type. Please upload a valid PDF file.']);
        exit;
      }
    }

    $safePdfName = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($origName)) ?: 'resume.pdf';
    if (!str_ends_with(strtolower($safePdfName), '.pdf')) {
      $safePdfName .= '.pdf';
    }

    $attachments[] = [
      'filename' => $safePdfName,
      'content' => base64_encode($bytes),
    ];
  }

  $greetingText = 'Hi Hiring Team,';
  $introText = "A new career application has been submitted from the 3 Axial website for {$jobTitle}. Please review the applicant profile below and the attached PDF resume.";
  $ctaLabel = 'Reply to Applicant';
  $closingNote = "Direct reply goes to {$name} ({$email}).";
  $subject = "[Career Application] {$jobTitle} — {$name}";
  $rows = [
    'Position' => $jobTitle,
    'Department' => $department ?: 'N/A',
    'Location' => $location ?: 'N/A',
    'Applicant Name' => $name,
    'Email' => $email,
    'Phone' => $phone,
    'Years of Experience' => $experience ?: 'Not specified',
    'Resume Attached' => count($attachments) > 0 ? $attachments[0]['filename'] . ' (PDF)' : 'No file attached',
  ];
} else {
  $company = $cleanText($data['company'] ?? '', 160, true);
  $scope = $cleanText($data['scope'] ?? ($data['service'] ?? 'General Enquiry'), 180, true);
  $standards = $cleanText($data['standards'] ?? '', 180, true);
  $message = $cleanText($data['notes'] ?? ($data['message'] ?? ''), 4000);

  $prefix = $type === 'bid' ? 'Project Bid Request' : ($type === 'enquiry' ? 'Home Website Enquiry' : 'Contact Desk Inquiry');
  $greetingText = 'Hi Engineering & Estimation Team,';
  $introText = "A new {$prefix} has been submitted through the 3 Axial website. Below are the contact and project details for review.";
  $ctaLabel = 'Reply to Inquiry';
  $closingNote = "Direct reply goes to {$name} ({$email}).";
  $subject = "[{$prefix}] {$name}" . ($company !== '' ? " ({$company})" : '');

  $rows = [
    'Source Form' => $prefix,
    'Name' => $name,
    'Email' => $email,
    'Phone' => $phone ?: 'Not provided',
    'Company' => $company ?: 'Not provided',
    'Service / Scope' => $scope ?: 'Not specified',
  ];
  if ($standards !== '') {
    $rows['Code Standard'] = $standards;
  }
  $rows['Details / Message'] = $message !== '' ? $message : 'No additional notes provided.';
}

// Strict domain allowlist for email logo & links (prevents Host header poisoning)
$rawHost = strtolower((string) preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
$allowedPublicHosts = ['3axialsteeldetail.com', 'www.3axialsteeldetail.com'];
$siteUrl = in_array($rawHost, $allowedPublicHosts, true) ? 'https://' . $rawHost : 'https://3axialsteeldetail.com';
$logoUrl = $siteUrl . '/images/3axial-email-logo.png';

// Escaped template variables
$eGreeting = htmlspecialchars($greetingText, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eIntro = htmlspecialchars($introText, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eCtaLabel = htmlspecialchars($ctaLabel, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eClosingNote = htmlspecialchars($closingNote, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eLogoUrl = htmlspecialchars($logoUrl, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eSiteUrl = htmlspecialchars($siteUrl, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eCareersUrl = htmlspecialchars($siteUrl . '/careers', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$eContactUrl = htmlspecialchars($siteUrl . '/contact', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$replyHref = htmlspecialchars('mailto:' . $email . '?subject=' . rawurlencode('Re: ' . $subject), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

// Build structured detail rows & plain-text fallback
$htmlRows = '';
$plainLines = [$greetingText, '', $introText, ''];
foreach ($rows as $label => $val) {
  $eLabel = htmlspecialchars($label, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
  $eVal = nl2br(htmlspecialchars($val, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));
  $htmlRows .= "<tr><td width=\"168\" valign=\"top\" style=\"width:168px;padding:11px 14px;border-bottom:1px solid #e5e7eb;background-color:#f9fafb;font-family:Arial, Helvetica, sans-serif;font-size:13.5px;font-weight:700;line-height:1.45;color:#1f2a37;vertical-align:top;\">{$eLabel}</td><td valign=\"top\" style=\"padding:11px 14px;border-bottom:1px solid #e5e7eb;background-color:#ffffff;font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.5;color:#4b5563;vertical-align:top;word-break:break-word;\">{$eVal}</td></tr>";
  $plainLines[] = "{$label}: {$val}";
}
$plainLines[] = '';
$plainLines[] = $closingNote;
$plainLines[] = 'Regards,';
$plainLines[] = '3Axial Steel Detailing Services Pvt. Ltd.';

$htmlBody = <<<HTML
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="x-apple-disable-message-reformatting">
<style>
body{margin:0;padding:0}
table{mso-table-lspace:0;mso-table-rspace:0}
p,span,h1,h2,h3,h4,h5,h6{margin:0;padding:0}
p{line-height:inherit}
a[x-apple-data-detectors]{color:inherit!important;text-decoration:inherit!important}
#MessageViewBody a{color:inherit;text-decoration:none}
img+div{display:none}
@media (max-width:599px){.ecw{width:100%!important;min-width:0!important}}
</style>
<!--[if mso]><div><noscript><xml><w:WordDocument xmlns:w="urn:schemas-microsoft-com:office:word"><w:DontUseAdvancedTypographyReadingMail/></w:WordDocument><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript></div><![endif]-->
<!--[if !mso]><!--><style>@media (max-width:450px){
.l0-c0,.l0-c1,.l0-c2{display:block!important;width:100%!important}
.l0-s0,.l0-s1{display:block!important;width:auto!important;height:0px;font-size:0}
}</style><!--<![endif]-->
</head>
<body style="width:100%;-webkit-text-size-adjust:100%;text-size-adjust:100%;background-color:#f0f1f5;margin:0;padding:0">
<table width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#f0f1f5" style="background-color:#f0f1f5">
  <tbody>
    <tr>
      <td style="background-color:#f0f1f5">
        <!--[if mso]><center><table align="center" border="0" cellpadding="0" cellspacing="0" width="600"><tbody><tr><td><![endif]-->
        <table align="center" width="600" border="0" cellpadding="0" cellspacing="0" role="presentation" class="ecw" style="max-width:600px;min-height:600px;margin:0 auto;background-color:#ffffff;width:600px;min-width:600px">
          <tbody>
            <tr>
              <td style="vertical-align:top;padding:0px 0px 0px 0px">
                <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                  <tbody>
                    <tr>
                      <td style="vertical-align:top">
                        <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="color:#000;font-style:normal;font-weight:normal;font-size:16px;line-height:1.4;letter-spacing:0;text-align:left;direction:ltr;border-collapse:collapse;font-family:Arial, Helvetica, sans-serif;white-space:normal;word-wrap:break-word;word-break:break-word">
                          <tbody>
                            <!-- Top 3-Color Accent Stripe -->
                            <tr>
                              <td style="padding:24px 0px 0px">
                                <table border="0" cellpadding="0" cellspacing="0" class="layout-0" align="center" style="display:table;border-spacing:0px;border-collapse:separate;width:100%;max-width:100%;table-layout:fixed;margin:0 auto">
                                  <tbody>
                                    <tr>
                                      <td style="text-align:center;padding:0px 24px">
                                        <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;max-width:552px;table-layout:fixed;margin:0 auto">
                                          <tbody>
                                            <tr>
                                              <td width="33.33%" class="l0-c0" style="width:33.33%;box-sizing:border-box;vertical-align:top;background-color:#1a6fd1">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody><tr><td style="padding:24px"><div style="color:#1a6fd1;font-size:4px;line-height:22.4px">&nbsp;</div></td></tr></tbody>
                                                </table>
                                              </td>
                                              <td width="0" class="l0-s0" style="width:0;box-sizing:border-box;font-size:0">&nbsp;</td>
                                              <td width="33.33%" class="l0-c1" style="width:33.33%;box-sizing:border-box;vertical-align:top;background-color:#f7941e">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody><tr><td style="padding:24px"><div style="color:#f7941e;font-size:4px;line-height:22.4px">&nbsp;</div></td></tr></tbody>
                                                </table>
                                              </td>
                                              <td width="0" class="l0-s1" style="width:0;box-sizing:border-box;font-size:0">&nbsp;</td>
                                              <td width="33.33%" class="l0-c2" style="width:33.33%;box-sizing:border-box;vertical-align:top;background-color:#1fa14a">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody><tr><td style="padding:24px"><div style="color:#1fa14a;font-size:4px;line-height:22.4px">&nbsp;</div></td></tr></tbody>
                                                </table>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <!-- Centered Logo -->
                            <tr>
                              <td>
                                <table border="0" cellpadding="0" cellspacing="0" class="layout-1" align="center" style="display:table;border-spacing:0px;border-collapse:separate;width:100%;max-width:100%;table-layout:fixed;margin:0 auto">
                                  <tbody>
                                    <tr>
                                      <td style="text-align:center;padding:0px 24px">
                                        <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;max-width:552px;table-layout:fixed;margin:0 auto">
                                          <tbody>
                                            <tr>
                                              <td width="100%" style="width:100%;box-sizing:border-box;vertical-align:top">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody>
                                                    <tr>
                                                      <td style="padding:32px">
                                                        <table cellpadding="0" cellspacing="0" border="0" style="width:100%">
                                                          <tbody>
                                                            <tr>
                                                              <td align="center">
                                                                <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="220" style="width:220px"><tbody><tr><td><![endif]-->
                                                                <table cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:220px">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td style="width:100%">
                                                                        <img src="{$eLogoUrl}" alt="3Axial Steel Detailing Services Pvt. Ltd." width="220" height="97" style="display:block;width:220px;height:auto;max-width:100%;border:0">
                                                                      </td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>
                                                                <!--[if mso]></td></tr></tbody></table><![endif]-->
                                                              </td>
                                                            </tr>
                                                          </tbody>
                                                        </table>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <!-- Main Greeting + Structured Form Details -->
                            <tr>
                              <td style="padding:0px 0px 16px">
                                <table border="0" cellpadding="0" cellspacing="0" class="layout-2" align="center" style="display:table;border-spacing:0px;border-collapse:separate;width:100%;max-width:100%;table-layout:fixed;margin:0 auto">
                                  <tbody>
                                    <tr>
                                      <td style="text-align:center;padding:0px 24px">
                                        <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;max-width:552px;table-layout:fixed;margin:0 auto">
                                          <tbody>
                                            <tr>
                                              <td width="100%" style="width:100%;box-sizing:border-box;vertical-align:top">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody>
                                                    <tr>
                                                      <td style="padding:8px 32px 24px">
                                                        <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="color:#000;font-style:normal;font-weight:normal;font-size:16px;line-height:1.4;letter-spacing:0;text-align:left;direction:ltr;border-collapse:collapse;font-family:Arial, Helvetica, sans-serif;white-space:normal;word-wrap:break-word;word-break:break-word">
                                                          <tbody>
                                                            <tr>
                                                              <td dir="ltr" style="color:#1f2a37;font-size:16px;font-weight:700;text-align:left;padding:0px 0px 14px;line-height:1.4;mso-line-height-alt:22.4px">{$eGreeting}</td>
                                                            </tr>
                                                            <tr>
                                                              <td dir="ltr" style="color:#4b5563;font-size:15.5px;text-align:left;padding:0px 0px 20px;line-height:1.5;mso-line-height-alt:23px">{$eIntro}</td>
                                                            </tr>
                                                            <tr>
                                                              <td>
                                                                <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:6px;overflow:hidden">
                                                                  <tbody>
                                                                    {$htmlRows}
                                                                  </tbody>
                                                                </table>
                                                              </td>
                                                            </tr>
                                                          </tbody>
                                                        </table>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <!-- Blue CTA Button -->
                            <tr>
                              <td style="padding:0px 24px 28px">
                                <table cellpadding="0" cellspacing="0" border="0" style="width:100%">
                                  <tbody>
                                    <tr>
                                      <td align="center">
                                        <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="210" style="width:210px"><tbody><tr><td><![endif]-->
                                        <table cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:210px">
                                          <tbody>
                                            <tr>
                                              <td style="width:100%">
                                                <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="{$replyHref}" style="height:48px;width:210px;v-text-anchor:middle;" arcsize="17%" fillcolor="#1a6fd1"><v:stroke dashstyle="Solid" weight="0px" color="#1a6fd1"/><w:anchorlock/><v:textbox inset="0px,0px,0px,0px"><center dir="false" style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:700">{$eCtaLabel}</center></v:textbox></v:roundrect><![endif]-->
                                                <!--[if !mso]><!-->
                                                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;max-width:100%;border-collapse:separate;border-spacing:0">
                                                  <tbody>
                                                    <tr>
                                                      <td bgcolor="#1a6fd1" style="background-color:#1a6fd1;border-radius:8px">
                                                        <a href="{$replyHref}" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:none;display:block;padding:13px 12px;text-align:center;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:700;line-height:22.4px;box-sizing:border-box;mso-line-height-rule:exactly"><span style="word-break:break-word;line-height:22.4px;color:#ffffff">{$eCtaLabel}</span></a>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table>
                                                <!--<![endif]-->
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                        <!--[if mso]></td></tr></tbody></table><![endif]-->
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <!-- Closing Signature -->
                            <tr>
                              <td style="padding:0px 0px 16px">
                                <table border="0" cellpadding="0" cellspacing="0" class="layout-3" align="center" style="display:table;border-spacing:0px;border-collapse:separate;width:100%;max-width:100%;table-layout:fixed;margin:0 auto">
                                  <tbody>
                                    <tr>
                                      <td style="text-align:center;padding:0px 24px">
                                        <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;max-width:552px;table-layout:fixed;margin:0 auto">
                                          <tbody>
                                            <tr>
                                              <td width="100%" style="width:100%;box-sizing:border-box;vertical-align:top">
                                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                                  <tbody>
                                                    <tr>
                                                      <td style="padding:16px 32px 24px">
                                                        <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="color:#000;font-style:normal;font-weight:normal;font-size:16px;line-height:1.4;letter-spacing:0;text-align:left;direction:ltr;border-collapse:collapse;font-family:Arial, Helvetica, sans-serif;white-space:normal;word-wrap:break-word;word-break:break-word">
                                                          <tbody>
                                                            <tr>
                                                              <td dir="ltr" style="color:#4b5563;font-size:15px;text-align:left;padding:0px 0px 16px;line-height:1.4;mso-line-height-alt:22.4px">{$eClosingNote}</td>
                                                            </tr>
                                                            <tr>
                                                              <td dir="ltr" style="color:#1f2a37;font-size:16px;text-align:left;padding:0px 0px 10px;line-height:1.4;mso-line-height-alt:22.4px">Regards,</td>
                                                            </tr>
                                                            <tr>
                                                              <td dir="ltr" style="color:#1f2a37;font-size:16px;font-weight:700;font-family:&quot;Trebuchet MS&quot;, Helvetica, sans-serif;text-align:left;line-height:1.4;mso-line-height-alt:22.4px">3Axial Steel Detailing Services Pvt. Ltd.</td>
                                                            </tr>
                                                          </tbody>
                                                        </table>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <!-- Green Divider Rule -->
                            <tr>
                              <td style="padding:0px 24px">
                                <table cellpadding="0" cellspacing="0" border="0" style="width:100%">
                                  <tbody>
                                    <tr>
                                      <td align="center">
                                        <table cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:552px">
                                          <tbody>
                                            <tr>
                                              <td height="2" style="height:2px;line-height:2px;mso-line-height-rule:exactly;font-size:0;background-color:#1fa14a">&nbsp;</td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <!-- Dark Slate Footer -->
            <tr>
              <td style="vertical-align:top">
                <table border="0" cellpadding="0" cellspacing="0" class="layout-4" align="center" style="display:table;border-spacing:0px;border-collapse:separate;width:100%;max-width:100%;table-layout:fixed;margin:0 auto;background-color:#1f2a37">
                  <tbody>
                    <tr>
                      <td style="text-align:center;padding:0px 24px">
                        <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;max-width:552px;table-layout:fixed;margin:0 auto">
                          <tbody>
                            <tr>
                              <td width="100%" style="width:100%;box-sizing:border-box;vertical-align:top">
                                <table border="0" cellpadding="0" cellspacing="0" style="border-spacing:0px;border-collapse:separate;width:100%;table-layout:fixed">
                                  <tbody>
                                    <tr>
                                      <td style="padding:28px">
                                        <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="color:#000;font-style:normal;font-weight:normal;font-size:16px;line-height:1.4;letter-spacing:0;text-align:left;direction:ltr;border-collapse:collapse;font-family:Arial, Helvetica, sans-serif;white-space:normal;word-wrap:break-word;word-break:break-word">
                                          <tbody>
                                            <tr>
                                              <td dir="ltr" style="color:#ffffff;font-size:16px;font-weight:700;font-family:&quot;Trebuchet MS&quot;, Helvetica, sans-serif;text-align:center;padding:0px 0px 12px;line-height:1.4;mso-line-height-alt:22.4px">3Axial Steel Detailing Services Pvt. Ltd.</td>
                                            </tr>
                                            <tr>
                                              <td dir="ltr" style="color:#d1d5db;font-size:13.3px;text-align:center;padding:0px 0px 14px;line-height:21px;mso-line-height-alt:21px">17B, 3rd Floor, Tech Mahindra Road, Electronic City Phase 2, Bengaluru, Karnataka - 560100</td>
                                            </tr>
                                            <tr>
                                              <td dir="ltr" style="font-size:13.3px;text-align:center;line-height:22.4px;mso-line-height-alt:22.4px">
                                                <a href="{$eSiteUrl}" target="_blank" rel="noopener" style="color:#93c5fd;text-decoration:underline">Website</a>
                                                <span style="color:#9ca3af">&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                                                <a href="{$eCareersUrl}" target="_blank" rel="noopener" style="color:#93c5fd;text-decoration:underline">Careers</a>
                                                <span style="color:#9ca3af">&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                                                <a href="{$eContactUrl}" target="_blank" rel="noopener" style="color:#93c5fd;text-decoration:underline">Contact Us</a>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
        <!--[if mso]></td></tr></tbody></table></center><![endif]-->
      </td>
    </tr>
  </tbody>
</table>
</body>
</html>
HTML;

$resendPayload = [
  'from' => $fromEmail,
  'to' => [$toEmail],
  'reply_to' => $email,
  'subject' => $subject,
  'html' => $htmlBody,
  'text' => implode("\n", $plainLines),
];

if (count($attachments) > 0) {
  $resendPayload['attachments'] = $attachments;
}

if (!function_exists('curl_init')) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'PHP cURL extension is required on hosting server.']);
  exit;
}

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_POST => true,
  CURLOPT_TIMEOUT => 20,
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer ' . $apiKey,
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => json_encode($resendPayload),
]);

$responseBody = curl_exec($ch);
$curlErr = curl_error($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($responseBody === false || $curlErr !== '') {
  http_response_code(502);
  echo json_encode(['ok' => false, 'error' => 'Could not reach Resend mail server right now. Please try again shortly.']);
  exit;
}

$parsed = json_decode($responseBody, true);
if ($httpCode >= 200 && $httpCode < 300) {
  echo json_encode([
    'ok' => true,
    'id' => is_array($parsed) && isset($parsed['id']) ? $parsed['id'] : null,
    'routedTo' => $toEmail,
  ]);
  exit;
}

$errMsg = is_array($parsed) && isset($parsed['message']) ? (string) $parsed['message'] : 'Email dispatch failed via Resend.';
http_response_code($httpCode >= 400 ? $httpCode : 502);
echo json_encode(['ok' => false, 'error' => $errMsg]);
