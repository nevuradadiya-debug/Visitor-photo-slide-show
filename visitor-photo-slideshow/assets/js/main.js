(function(){
const ld=document.getElementById('loader'),hide=()=>ld&&ld.classList.add('hide');addEventListener('load',()=>setTimeout(hide,300));setTimeout(hide,3000);
document.querySelectorAll('.alert-auto').forEach(a=>setTimeout(()=>{a.style.transition='opacity .6s';a.style.opacity=0;setTimeout(()=>a.remove(),600)},6000));
const rf=document.getElementById('register-form');
if(rf)rf.addEventListener('submit',async e=>{e.preventDefault();const box=document.getElementById('reg-errors'),btn=rf.querySelector('button');btn.disabled=true;
 try{const r=await (await fetch('api/register.php',{method:'POST',body:new FormData(rf)})).json();
  if(r.ok){location=r.redirect;return}
  box.innerHTML='';(r.errors||[r.message||'Registration failed.']).forEach(m=>{const d=document.createElement('div');d.className='alert alert-danger';d.textContent=m;box.appendChild(d)});btn.disabled=false;
 }catch(_){rf.submit()}});
// Home hero: cross-fading background of approved photos
const hero=document.getElementById('hero');
if(hero)fetch('api/get-photos.php').then(r=>r.json()).then(d=>{const ps=d.photos.slice(-8);if(!ps.length)return;const L=[...hero.querySelectorAll('.hero-bg')];let t=0,i=0;
 const set=(el,p)=>el.style.backgroundImage="url('uploads/photos/"+encodeURIComponent(p.filename)+"')";set(L[0],ps[0]);
 const cs=[...document.querySelectorAll('#cards .vcard')],cn=document.getElementById('cn'),ct=document.getElementById('ct');if(ct)ct.textContent=String(ps.length).padStart(2,'0');
 const paint=()=>{cs.forEach((c,k)=>{const q=ps[(i+k+1)%ps.length];c.classList.remove('ph');c.querySelector('img').src='uploads/photos/'+encodeURIComponent(q.filename);c.querySelector('.nm').textContent=q.name})};paint();
 if(ps.length>1)setInterval(()=>{i=(i+1)%ps.length;if(cn)cn.textContent=String(i+1).padStart(2,'0');paint();t^=1;set(L[t],ps[i]);L[t].classList.remove('on');void L[t].offsetWidth;L[t].classList.add('on');L[t^1].classList.remove('on')},5000)}).catch(()=>{});
// Gallery full-screen preview
const pv=document.getElementById('pv');
if(pv&&window.bootstrap){const m=new bootstrap.Modal(pv);document.querySelectorAll('.gcard img').forEach(i=>i.addEventListener('click',()=>{document.getElementById('pvimg').src=i.dataset.full;document.getElementById('pvcap').textContent=i.dataset.cap;m.show()}))}
})();
