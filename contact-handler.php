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

$onderwerp = ($reden === 'website' ? '[Website] ' : '[Fotografie] ') . 'Bericht van ' . $naam_header;
$inhoud  = "Reden: " . ($reden === 'website' ? 'Website' : 'Fotografieopdracht') . "\n";
$inhoud .= "Naam: $naam\n";
$inhoud .= "E-mail: $email\n";
if ($reden === 'website' && $opdracht !== '') {
    $inhoud .= "Wat er nodig is: $opdracht\n";
}
if ($reden === 'fotografie' && $soort !== '') {
    $inhoud .= "Soort event: $soort\n";
}
if ($reden === 'fotografie' && $locatie !== '') {
    $inhoud .= "Locatie: $locatie\n";
}
if ($reden === 'fotografie' && $datum !== '') {
    $inhoud .= "Datum van het event: $datum\n";
}
$inhoud .= "Taal van de site: $taal\n";
$inhoud .= "Verstuurd op: " . date('d-m-Y H:i') . "\n\n";
$inhoud .= $bericht . "\n";

$headers  = "From: Portfolio Maarten Ceulemans <$van_email>\r\n";
$headers .= "Reply-To: $naam_header <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// -f zet de envelope sender op het eigen domein, zodat SPF klopt en de mail niet als spam wordt geweigerd
if (mail($naar_email, '=?UTF-8?B?' . base64_encode($onderwerp) . '?=', $inhoud, $headers, '-f' . $van_email)) {
    antwoord(200, true, $tekst['ok']);
}
antwoord(500, false, $tekst['fout']);
