<?php require 'includes/functions.php';
$c=fn($q)=>(int)$pdo->query($q)->fetchColumn();
$st=['Visitors'=>$c('SELECT COUNT(*) FROM visitors'),'Photos shared'=>$c("SELECT COUNT(*) FROM photos p JOIN visitors v ON v.id=p.visitor_id WHERE p.status='approved' AND v.display_consent=1"),'Returning visitors'=>$c('SELECT COUNT(*) FROM visitors WHERE visits>1')];
head('Home');?>
<section id="hero" class="vhero glass"><div class="hero-bg on"></div><div class="hero-bg"></div>
<div class="vhero-grid"><div>
<div class="counter"><span id="cn">01</span><span class="ln"></span><span id="ct">01</span></div>
<p class="eyebrow mb-0">Visitor Photo Experience</p>
<h1 class="vtitle" id="vt" aria-label="Vistora">VISTORA</h1>
<p class="vdesc mb-4">Share your visit, watch your moment glow on the big screen, and explore every shared memory in one cinematic gallery.</p>
<div class="vcta"><a class="btn btn-primary btn-lg rounded-pill me-2 mb-2" href="gallery.php">Explore Gallery <span class="arr">&rarr;</span></a><a class="btn btn-outline-secondary btn-lg rounded-pill mb-2" href="register.php">Join as a visitor</a></div>
</div>
<div class="cards" id="cards"><?php for($i=1;$i<=3;$i++)echo '<div class="vcard ph" data-tilt><span class="tag"><span><i class="fa-solid fa-location-dot"></i> <b class="nm">Visitor</b></span><span>0'.($i+1).'</span></span><img class="ci" alt="" src="assets/images/background.jpg"></div>';?></div>
</div><div class="scroll">SCROLL TO EXPLORE &darr;</div></section>
<section class="row g-3 my-4"><?php foreach($st as $k=>$v)echo '<div class="col-12 col-md-4 reveal"><div class="glass p-4 rounded-4 text-center"><div class="statnum count" data-n="'.$v.'">0</div><div class="text-secondary">'.$k.'</div></div></div>';?></section>
<div class="sec-h reveal"><h2>How it works</h2></div>
<section class="row g-4"><?php foreach([['fa-user-plus','Register','Tell us who you are and choose how your photos may be used.'],['fa-cloud-arrow-up','Upload','Drag and drop photos with live preview and progress.'],['fa-tv','Watch','Approved photos appear on the full-screen slideshow.']] as $k=>$f)echo '<div class="col-12 col-md-4 reveal"><div class="glass step h-100"><span class="n">0'.($k+1).'</span><div class="ic"><i class="fa-solid '.$f[0].'"></i></div><h4>'.$f[1].'</h4><p class="text-secondary mb-0">'.$f[2].'</p></div></div>';?></section>
<section class="glass cta-band reveal"><h2 class="mb-3">Be part of the big screen</h2><p class="lead mb-4">Register in under a minute and see your moment light up the slideshow.</p><a class="btn btn-primary btn-lg rounded-pill px-5" href="register.php">Get started <span class="arr">&rarr;</span></a></section>
<?php foot();
