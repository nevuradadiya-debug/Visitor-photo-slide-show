<?php $adm=strpos($_SERVER['SCRIPT_NAME'],'/admin/')!==false;?>
<!doctype html><html lang="en" data-bs-theme="dark"><head><meta charset="utf-8"><meta name="theme-color" content="#073A4B"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?=e($title)?> · VISTORA</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"><link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Anton&display=swap" rel="stylesheet">
<link href="<?=$base?>assets/css/style.css" rel="stylesheet"><?php if($adm)echo '<link href="'.$base.'assets/css/admin.css" rel="stylesheet">';?><link href="<?=$base?>assets/css/responsive.css" rel="stylesheet"></head><body>
<div id="prog"></div><div id="loader"><div class="lword">VISTORA</div><div class="spin"></div></div><div class="orbs"><i></i><i></i><i></i></div><canvas id="particles"></canvas>
