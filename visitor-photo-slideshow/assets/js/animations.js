(function(){document.documentElement.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Section reveal + stat counters
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
document.querySelectorAll('.count').forEach(el=>{const n=+el.dataset.n;let i=0;const s=Math.max(1,Math.ceil(n/30));const id=setInterval(()=>{i=Math.min(n,i+s);el.textContent=i;if(i>=n)clearInterval(id)},25)});
// Letter-by-letter heading reveal
const vt=document.getElementById('vt');
if(vt){const t=vt.textContent;vt.textContent='';[...t].forEach((c,i)=>{const s=document.createElement('span');s.className='ch';s.textContent=c;s.setAttribute('aria-hidden','true');s.style.animationDelay=(0.3+i*0.09)+'s';vt.appendChild(s)})}
// Scroll progress line
const pg=document.getElementById('prog');
if(pg)addEventListener('scroll',()=>{const h=document.documentElement;pg.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
if(rm)return;
// Mouse-follow 3D tilt + hero parallax
document.querySelectorAll('[data-tilt]').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*14+'deg) rotateX('+-y*14+'deg) scale(1.04)'});
 c.addEventListener('mouseleave',()=>c.style.transform='')});
const hb=document.querySelectorAll('.hero-bg');
addEventListener('scroll',()=>{hb.forEach(b=>b.style.translate='0 '+Math.min(scrollY*.12,60)+'px')},{passive:true});
// Ambient lights: soft turquoise, gold, coral and pink glows
const c=document.getElementById('particles');if(!c)return;
const x=c.getContext('2d');let w,h;const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener('resize',rs);
const cols=['6,215,160','255,209,103','247,140,106','240,71,112'];
const ps=Array.from({length:32},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.2+.6,s:Math.random()*.35+.08,a:Math.random()*.45+.15,c:cols[Math.floor(Math.random()*4)]}));
(function f(){x.clearRect(0,0,w,h);ps.forEach(p=>{p.y-=p.s;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba('+p.c+','+p.a+')';x.shadowBlur=12;x.shadowColor='rgba('+p.c+',.8)';x.fill()});requestAnimationFrame(f)})();
})();
