<?php
// Sta alleen POST-verzoeken toe
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}

// Vertel de browser dat we JSON terugsturen
header('Content-Type: application/json; charset=UTF-8');

// ─── INSTELLINGEN ──────────────────────────────────────────
$naar_email = 'info@designbymaarten.com';      // ← jouw e-mailadres
$van_domein = 'info@designbymaarten.com';      // ← een adres op jouw domein, bv. noreply@jouwdomein.nl
// ───────────────────────────────────────────────────────────

// Invoer ophalen en opschonen
$naam      = htmlspecialchars(strip_tags(trim($_POST['name']    ?? '')));
$email     = htmlspecialchars(strip_tags(trim($_POST['email']   ?? '')));
$dienst    = htmlspecialchars(strip_tags(trim($_POST['service'] ?? '')));
$onderwerp = htmlspecialchars(strip_tags(trim($_POST['subject'] ?? '')));
$bericht   = htmlspecialchars(strip_tags(trim($_POST['message'] ?? '')));

// Validatie
if (!$naam || !$email || !$dienst || !$onderwerp || !$bericht) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Vul alle velden in.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Ongeldig e-mailadres.']);
    exit;
}

// Datum en tijd
$datum = date('d-m-Y \o\m H:i');

// ─── HTML E-MAIL ───────────────────────────────────────────
$html = '<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:\'Helvetica Neue\',Helvetica,Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background-color:#323232;border-radius:12px 12px 0 0;padding:36px 40px;text-align:center;">
              <p style="margin:0 0 8px 0;font-size:13px;color:#ffae00;letter-spacing:2px;text-transform:uppercase;font-weight:600;">Portfolio</p>
              <h1 style="margin:0;font-size:24px;font-weight:300;color:#ffffff;letter-spacing:-0.5px;">
                Nieuw bericht ontvangen
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#ffffff;padding:40px;">

              <!-- Intro -->
              <p style="margin:0 0 32px 0;font-size:15px;color:#666666;line-height:1.6;">
                Je hebt een nieuw contactverzoek ontvangen via je portfoliowebsite op <strong style="color:#323232;">' . $datum . '</strong>.
              </p>

              <!-- Info blokken -->
              <table width="100%" cellpadding="0" cellspacing="0">

                <tr>
                  <td style="padding-bottom:16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9;border-radius:8px;border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0;font-size:11px;color:#999999;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Naam</p>
                          <p style="margin:0;font-size:16px;color:#323232;font-weight:600;">' . $naam . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9;border-radius:8px;border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0;font-size:11px;color:#999999;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">E-mailadres</p>
                          <p style="margin:0;font-size:16px;color:#323232;">
                            <a href="mailto:' . $email . '" style="color:#ffae00;text-decoration:none;font-weight:600;">' . $email . '</a>
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9;border-radius:8px;border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0;font-size:11px;color:#999999;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Dienst</p>
                          <p style="margin:0;font-size:16px;color:#323232;font-weight:600;">' . $dienst . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9f9f9;border-radius:8px;border-left:4px solid #ffae00;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="margin:0 0 4px 0;font-size:11px;color:#999999;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Onderwerp</p>
                          <p style="margin:0;font-size:16px;color:#323232;font-weight:600;">' . $onderwerp . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>

              <!-- Bericht -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
                <tr>
                  <td style="background-color:#f9f9f9;border-radius:8px;border-left:4px solid #323232;padding:20px;">
                    <p style="margin:0 0 10px 0;font-size:11px;color:#999999;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Bericht</p>
                    <p style="margin:0;font-size:15px;color:#444444;line-height:1.8;white-space:pre-wrap;">' . $bericht . '</p>
                  </td>
                </tr>
              </table>

              <!-- Beantwoorden knop -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="mailto:' . $email . '?subject=Re: ' . rawurlencode($onderwerp) . '"
                       style="display:inline-block;background-color:#ffae00;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;padding:14px 36px;border-radius:50px;letter-spacing:0.3px;">
                      Beantwoord dit bericht
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f0f0f0;border-radius:0 0 12px 12px;padding:24px 40px;text-align:center;">
              <p style="margin:0;font-size:12px;color:#999999;line-height:1.6;">
                Dit bericht is automatisch verstuurd via het contactformulier op jouw portfoliowebsite.<br />
                Reageer niet op dit e-mailadres — gebruik de knop hierboven om te antwoorden.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>';

// Plaintext fallback
$plaintext  = "Nieuw bericht via je portfoliowebsite ($datum)\n";
$plaintext .= str_repeat('=', 40) . "\n\n";
$plaintext .= "Naam:      $naam\n";
$plaintext .= "E-mail:    $email\n";
$plaintext .= "Dienst:    $dienst\n";
$plaintext .= "Onderwerp: $onderwerp\n\n";
$plaintext .= "Bericht:\n$bericht\n";

// ─── MULTIPART E-MAIL (HTML + plaintext fallback) ──────────
$boundary = '----=_Part_' . md5(uniqid());

$headers  = "From: $van_domein\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

$body  = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $plaintext . "\r\n";
$body .= "--$boundary\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $html . "\r\n";
$body .= "--$boundary--";

$onderwerp_mail = 'Nieuwe aanvraag (' . $dienst . '): ' . $onderwerp;

// Versturen
if (mail($naar_email, $onderwerp_mail, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Verzenden mislukt. Probeer het later opnieuw.']);
}