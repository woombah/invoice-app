<#ftl output_format="HTML" auto_esc=true>
<!doctype html>
<html lang="de" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Anmelden · Rechnungsverwaltung</title>
<link rel="stylesheet" href="/assets/invoice/nx.css">
<link rel="stylesheet" href="/assets/invoice/workspace.css">
<script defer src="/assets/invoice/nx.umd.js"></script>
<script defer src="/assets/invoice/nx-de.js"></script>
<script defer src="/assets/invoice/workspace.js"></script>
</head>
<body class="login">
<main class="login-panel"><nx-card>
<div class="brand"><img src="/assets/invoice/cosboo.png" width="116" height="38" alt="COSBOO"></div>
<h1>Anmelden</h1>
<p>Rechnungsverwaltung mit Ihrem ARGO-Konto öffnen.</p>
<form data-session="login" action="/api/login" method="post">
<nx-input label="Benutzername" name="username" autocomplete="username" required></nx-input>
<nx-input label="Passwort" name="password" type="password" autocomplete="current-password" required></nx-input>
<nx-accordion><nx-accordion-item title="Einmalcode eingeben"><nx-input label="Einmalcode" name="pin" autocomplete="one-time-code"></nx-input></nx-accordion-item></nx-accordion>
<nx-alert class="notice" variant="destructive" role="alert" hidden></nx-alert>
<nx-button type="submit" full-width>Anmelden</nx-button>
</form>
</nx-card></main>
</body>
</html>
