<?php
// Contactformulier van portfolio.mcvisuals.be
// Met JavaScript: antwoordt met JSON. Zonder JavaScript: toont een korte bedankpagina of foutpagina.

$naar_email = 'info@mcvisuals.be';
$van_email  = 'info@mcvisuals.be'; // moet een adres op het eigen domein zijn

$wil_json = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
$taal = (($_POST['taal'] ?? 'nl') === 'en') ? 'en' : 'nl';

$tekst = [
    'nl' => [
        'methode' => 'Methode niet toegestaan.',
        'velden'  => 'Vul alle verplichte velden in.',
        'email'   => 'Dit e-mailadres klopt niet.',
        'fout'    => 'Je bericht is niet verstuurd. Mail me rechtstreeks op info@mcvisuals.be.',
        'ok'      => 'Bedankt, je bericht is verstuurd. Ik antwoord via e-mail.',
        'terug'   => 'Terug naar het formulier',
        'home'    => 'Naar de homepage',
        'form'    => '/contact.html',
        'start'   => '/',
    ],
    'en' => [
        'methode' => 'Method not allowed.',
        'velden'  => 'Fill in all required fields.',
        'email'   => 'This email address is not valid.',
        'fout'    => 'Your message was not sent. Email me directly at info@mcvisuals.be.',
        'ok'      => "Thanks, your message has been sent. I'll reply by email.",
        'terug'   => 'Back to the form',
        'home'    => 'Go to the homepage',
        'form'    => '/en/contact.html',
        'start'   => '/en/',
    ],
][$taal];

function antwoord($code, $succes, $bericht) {
    global $wil_json, $tekst, $taal;
    http_response_code($code);
    if ($wil_json) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['success' => $succes, 'message' => $bericht]);
        exit;
    }
    header('Content-Type: text/html; charset=UTF-8');
    $link = $succes ? $tekst['start'] : $tekst['form'];
    $label = $succes ? $tekst['home'] : $tekst['terug'];
    echo '<!DOCTYPE html><html lang="' . $taal . '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
       . '<link rel="stylesheet" href="/css/tokens.css"><link rel="stylesheet" href="/css/styles.css"><title>Contact</title></head>'
       . '<body><main class="container page stack"><p class="notice notice--' . ($succes ? 'success' : 'error') . '">'
       . htmlspecialchars($bericht) . '</p><p><a class="btn" href="' . $link . '">' . $label . '</a></p></main></body></html>';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    antwoord(405, false, $tekst['methode']);
}

// Invoercontrole
$reden   = in_array($_POST['reden'] ?? '', ['website', 'fotografie'], true) ? $_POST['reden'] : '';
$naam    = trim(strip_tags($_POST['naam'] ?? ''));
$email   = trim($_POST['email'] ?? '');
$datum   = trim(strip_tags($_POST['datum'] ?? ''));
$soort   = trim(strip_tags($_POST['soort'] ?? ''));
$opdracht = trim(strip_tags($_POST['opdracht'] ?? ''));
$locatie = trim(strip_tags($_POST['locatie'] ?? ''));
$bericht = trim(strip_tags($_POST['bericht'] ?? ''));

if ($reden === '' || $naam === '' || $email === '' || $bericht === '') {
    antwoord(400, false, $tekst['velden']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwoord(400, false, $tekst['email']);
}

// Geen regeleinden in headers (header injection)
$naam_header = str_replace(["\r", "\n"], ' ', $naam);
date_default_timezone_set('Europe/Brussels');

$reden_label = $reden === 'website' ? 'Website' : 'Fotografie';
$onderwerp   = '[' . $reden_label . '] Bericht van ' . $naam_header;
$verstuurd   = date('d-m-Y') . ' om ' . date('H:i');
$datum_mooi  = preg_match('/^\d{4}-\d{2}-\d{2}$/', $datum) ? date('d-m-Y', strtotime($datum)) : $datum;

// Gegevens in volgorde; lege velden vallen weg
$gegevens = [
    'Reden'  => $reden === 'website' ? 'Website' : 'Fotografieopdracht',
    'Naam'   => $naam,
    'E-mail' => $email,
];
if ($reden === 'website') {
    $gegevens['Wat er nodig is'] = $opdracht;
} else {
    $gegevens['Soort event'] = $soort;
    $gegevens['Datum']       = $datum_mooi;
    $gegevens['Locatie']     = $locatie;
}
$gegevens['Taal van de site'] = $taal === 'en' ? 'Engels' : 'Nederlands';
$gegevens = array_filter($gegevens, function ($w) { return $w !== ''; });

// Tekstversie, voor mailapps zonder HTML
$tekstversie = "Nieuwe aanvraag via portfolio.mcvisuals.be\n\n";
foreach ($gegevens as $label => $waarde) {
    $tekstversie .= "$label: $waarde\n";
}
$tekstversie .= "Verstuurd op: $verstuurd\n\nBericht:\n$bericht\n\nAntwoorden? Klik op Beantwoorden, dan gaat je mail naar $email.\n";

// HTML-versie. Mailapps negeren stijlbladen, dus alles staat inline.
// Kleuren en lettertypes komen uit css/tokens.css; pas ze daar en hier samen aan.
$k = [
    'dark'        => '#0a0b0f', // --color-dark
    'dark_raised' => '#12141a', // --color-dark-raised
    'on_dark'     => '#ffffff', // --color-on-dark
    'on_dark_mut' => '#9a9da3', // --color-on-dark-muted
    'bg'          => '#ffffff', // --color-bg
    'surface'     => '#f4f4f2', // --color-surface
    'text'        => '#0b0b0b', // --color-text
    'text_muted'  => '#5f6066', // --color-text-muted
    'line'        => '#e2e2e0', // --color-line
    'accent'      => '#ff6040', // --color-accent
    'on_accent'   => '#0a0b0f', // --color-on-accent
    'accent_text' => '#b8351a', // --color-accent-text
];
$kop  = "'Anton','Arial Narrow',Impact,sans-serif"; // --font-heading
$body = "'Inter',Arial,sans-serif";                 // --font-body
$h = function ($t) { return htmlspecialchars($t, ENT_QUOTES, 'UTF-8'); };

$rijen = '';
foreach ($gegevens as $label => $waarde) {
    $inhoud_cel = $label === 'E-mail'
        ? '<a href="mailto:' . $h($waarde) . '" style="color:' . $k['accent_text'] . ';text-decoration:underline;">' . $h($waarde) . '</a>'
        : $h($waarde);
    $rijen .= '<tr>'
        . '<td style="padding:12px 0;border-bottom:1px solid ' . $k['line'] . ';width:38%;vertical-align:top;font:500 13px/1.5 ' . $body . ';color:' . $k['text_muted'] . ';">' . $h($label) . '</td>'
        . '<td style="padding:12px 0;border-bottom:1px solid ' . $k['line'] . ';vertical-align:top;font:600 15px/1.5 ' . $body . ';color:' . $k['text'] . ';">' . $inhoud_cel . '</td>'
        . '</tr>';
}
$antwoord_link = 'mailto:' . rawurlencode($email) . '?subject=' . rawurlencode('Re: ' . $onderwerp);
$logo = 'https://portfolio.mcvisuals.be/images/logo/logo-mark-mail.png';

$html = '<!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  . '<meta name="color-scheme" content="light"><title>' . $h($onderwerp) . '</title></head>'
  . '<body style="margin:0;padding:0;background:' . $k['surface'] . ';">'
  . '<div style="display:none;max-height:0;overflow:hidden;">' . $h($reden_label . ' · ' . $naam . ': ' . mb_substr($bericht, 0, 90)) . '</div>'
  . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' . $k['surface'] . ';"><tr><td align="center" style="padding:32px 16px;">'
  . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-radius:16px;overflow:hidden;background:' . $k['bg'] . ';">'

  // Donkere kop met logo, label met koraal stip en titel
  . '<tr><td style="background:' . $k['dark'] . ';padding:28px 32px 32px;">'
  . '<table role="presentation" cellpadding="0" cellspacing="0"><tr>'
  . '<td style="vertical-align:middle;padding-right:10px;"><img src="' . $logo . '" width="28" height="28" alt="" style="display:block;border:0;"></td>'
  . '<td style="vertical-align:middle;font:600 15px/1 ' . $body . ';color:' . $k['on_dark'] . ';">Maarten Ceulemans</td>'
  . '</tr></table>'
  . '<p style="margin:32px 0 10px;font:600 12px/1 ' . $body . ';letter-spacing:.12em;text-transform:uppercase;color:' . $k['on_dark_mut'] . ';">'
  . '<span style="color:' . $k['accent'] . ';font-size:16px;">&#9679;</span>&nbsp; Nieuwe aanvraag · ' . $h($reden_label) . '</p>'
  . '<h1 style="margin:0;font:400 34px/1.1 ' . $kop . ';text-transform:uppercase;color:' . $k['on_dark'] . ';">Bericht van ' . $h($naam)
  . '<span style="color:' . $k['accent'] . ';">.</span></h1>'
  . '<p style="margin:12px 0 0;font:400 14px/1.5 ' . $body . ';color:' . $k['on_dark_mut'] . ';">Via het contactformulier op portfolio.mcvisuals.be, ' . $h($verstuurd) . '.</p>'
  . '</td></tr>'

  // Gegevens
  . '<tr><td style="padding:28px 32px 8px;">'
  . '<p style="margin:0 0 4px;font:600 12px/1 ' . $body . ';letter-spacing:.12em;text-transform:uppercase;color:' . $k['text_muted'] . ';">'
  . '<span style="color:' . $k['accent'] . ';font-size:16px;">&#9679;</span>&nbsp; Gegevens</p>'
  . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rijen . '</table>'
  . '</td></tr>'

  // Bericht
  . '<tr><td style="padding:24px 32px 8px;">'
  . '<p style="margin:0 0 12px;font:600 12px/1 ' . $body . ';letter-spacing:.12em;text-transform:uppercase;color:' . $k['text_muted'] . ';">'
  . '<span style="color:' . $k['accent'] . ';font-size:16px;">&#9679;</span>&nbsp; Bericht</p>'
  . '<div style="background:' . $k['surface'] . ';border-left:3px solid ' . $k['accent'] . ';border-radius:0 10px 10px 0;padding:18px 20px;font:400 15px/1.6 ' . $body . ';color:' . $k['text'] . ';">'
  . nl2br($h($bericht)) . '</div>'
  . '</td></tr>'

  // Knop
  . '<tr><td style="padding:24px 32px 32px;">'
  . '<a href="' . $h($antwoord_link) . '" style="display:inline-block;background:' . $k['accent'] . ';color:' . $k['on_accent'] . ';border-radius:999px;padding:14px 26px;font:600 15px/1 ' . $body . ';text-decoration:none;">'
  . 'Beantwoord ' . $h($naam) . ' &rarr;</a>'
  . '<p style="margin:14px 0 0;font:400 13px/1.5 ' . $body . ';color:' . $k['text_muted'] . ';">Of klik gewoon op Beantwoorden: je antwoord gaat naar ' . $h($email) . '.</p>'
  . '</td></tr>'

  // Voet
  . '<tr><td style="background:' . $k['dark_raised'] . ';padding:18px 32px;font:400 12px/1.5 ' . $body . ';color:' . $k['on_dark_mut'] . ';">'
  . 'portfolio.mcvisuals.be · <a href="https://mcvisuals.be" style="color:' . $k['on_dark_mut'] . ';">mcvisuals.be</a></td></tr>'

  . '</table></td></tr></table></body></html>';

// Multipart: tekst en HTML, base64 zodat lange regels geen probleem zijn
$grens = 'mcv-' . bin2hex(random_bytes(12));
$headers  = "From: Portfolio Maarten Ceulemans <$van_email>\r\n";
$headers .= "Reply-To: $naam_header <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"$grens\"\r\n";

$inhoud  = "--$grens\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
         . chunk_split(base64_encode($tekstversie)) . "\r\n";
$inhoud .= "--$grens\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
         . chunk_split(base64_encode($html)) . "\r\n";
$inhoud .= "--$grens--\r\n";

// -f zet de envelope sender op het eigen domein, zodat SPF klopt en de mail niet als spam wordt geweigerd
if (mail($naar_email, '=?UTF-8?B?' . base64_encode($onderwerp) . '?=', $inhoud, $headers, '-f' . $van_email)) {
    antwoord(200, true, $tekst['ok']);
}
antwoord(500, false, $tekst['fout']);
