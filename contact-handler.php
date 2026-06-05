<?php
// 1. Accepteer alleen POST-verzoeken
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Methode niet toegestaan.']);
    exit;
}

// 2. Vertel de browser dat we JSON terugsturen
header('Content-Type: application/json; charset=UTF-8');

// ==========================================
// INSTELLINGEN
// ==========================================
$naar_email = 'info@designbymaarten.com';      // Het e-mailadres waar je de berichten op wilt ontvangen
$van_domein = 'info@designbymaarten.com';      // Het afzenderadres (moet een adres op jouw server/domein zijn)

// 3. Invoer ophalen en beveiligen tegen XSS
$naam      = htmlspecialchars(strip_tags(trim($_POST['name'] ?? '')));
$email     = htmlspecialchars(strip_tags(trim($_POST['email'] ?? '')));
$onderwerp = htmlspecialchars(strip_tags(trim($_POST['subject'] ?? '')));
$bericht   = htmlspecialchars(strip_tags(trim($_POST['message'] ?? '')));

// 4. Validatie
if (empty($naam) || empty($email) || empty($onderwerp) || empty($bericht)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Vul alsjeblieft alle velden in.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Ongeldig e-mailadres.']);
    exit;
}

$datum = date('d-m-Y \o\m H:i');

// ==========================================
// STUNNING HTML E-MAIL TEMPLATE
// ==========================================
$html = '
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family:\'Helvetica Neue\', Helvetica, Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          
          <!-- Header -->
          <tr>
            <td style="background-color:#323232; padding:40px; text-align:center;">
              <p style="margin:0 0 8px 0; font-size:13px; color:#ffae00; letter-spacing:2px; text-transform:uppercase; font-weight:700;">Design By Maarten</p>
              <h1 style="margin:0; font-size:26px; font-weight:300; color:#ffffff; letter-spacing:-0.5px;">
                Nieuw bericht ontvangen
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 30px 0; font-size:16px; color:#555555; line-height:1.6;">
                Je hebt een nieuw contactverzoek ontvangen via je portfolio website op <strong style="color:#323232;">' . $datum . '</strong>.
              </p>

              <!-- Info blokken -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-bottom:15px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9; border-radius:8px; border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0; font-size:11px; color:#999999; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Naam</p>
                          <p style="margin:0; font-size:16px; color:#323232; font-weight:600;">' . $naam . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:15px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9; border-radius:8px; border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0; font-size:11px; color:#999999; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">E-mailadres</p>
                          <p style="margin:0; font-size:16px;">
                            <a href="mailto:' . $email . '" style="color:#ffae00; text-decoration:none; font-weight:600;">' . $email . '</a>
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:25px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9; border-radius:8px; border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0; font-size:11px; color:#999999; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Onderwerp</p>
                          <p style="margin:0; font-size:16px; color:#323232; font-weight:600;">' . $onderwerp . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Bericht -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#f9f9f9; border-radius:8px; border-left:4px solid #323232; padding:20px;">
                    <p style="margin:0 0 10px 0; font-size:11px; color:#999999; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Bericht</p>
                    <p style="margin:0; font-size:15px; color:#444444; line-height:1.8; white-space:pre-wrap;">' . $bericht . '</p>
                  </td>
                </tr>
              </table>

              <!-- Beantwoorden knop -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:35px;">
                <tr>
                  <td align="center">
                    <a href="mailto:' . $email . '?subject=Re: ' . rawurlencode($onderwerp) . '" 
                       style="display:inline-block; background-color:#ffae00; color:#ffffff; text-decoration:none; font-size:15px; font-weight:700; padding:16px 36px; border-radius:50px; letter-spacing:0.5px;">
                      Beantwoord dit bericht
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa; border-top:1px solid #eeeeee; border-radius:0 0 12px 12px; padding:24px 40px; text-align:center;">
              <p style="margin:0; font-size:12px; color:#aaaaaa; line-height:1.6;">
                Dit bericht is automatisch verstuurd via het contactformulier op je website.<br />
                Reageer direct via de oranje knop hierboven.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
';

// ==========================================
// PLAINTEXT FALLBACK (Voor e-mail clients zonder HTML)
// ==========================================
$plaintext  = "Nieuw bericht via Design By Maarten ($datum)\n";
$plaintext .= "========================================\n\n";
$plaintext .= "Naam:      $naam\n";
$plaintext .= "E-mail:    $email\n";
$plaintext .= "Onderwerp: $onderwerp\n\n";
$plaintext .= "Bericht:\n$bericht\n";

// ==========================================
// E-MAIL HEADERS & VERZENDEN
// ==========================================
$boundary = '----=_Part_' . md5(uniqid());

$headers  = "From: Design By Maarten Website <$van_domein>\r\n";
$headers .= "Reply-To: $naam <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Multipart Body samenstellen
$body  = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $plaintext . "\r\n";

$body .= "--$boundary\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $html . "\r\n";
$body .= "--$boundary--";

$onderwerp_mail = 'Nieuw bericht van ' . $naam . ' via je portfolio';

// Mail daadwerkelijk versturen
if (mail($naar_email, $onderwerp_mail, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Verzenden mislukt. Controleer je server instellingen.']);
}