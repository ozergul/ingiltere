/* Slayt sayfası çalışma zamanı: her slides/*.html bunu yükler.
   Sayfa tek bir sahne (Scene alt sınıfı) çalıştırır. Kabuk (index.html) ile postMessage ile konuşur:
     sayfa → kabuk: hazir (adım sırası, arka plan), ses, sesDur, niyet (ileri/geri/foto), tus, hata
     kabuk → sayfa: adim (hikâye adımı k)
   Sayfa tek başına açılırsa (kabuksuz) sesleri kendisi çalar, ileri tuşu hikâye adımlarını oynatır. */
'use strict';
function assert(c,msg){if(!c){const e=new Error('ASSERT: '+msg);console.error(e);throw e}}
const stage=document.getElementById('stage');
const R=(s,sel)=>s.querySelector(sel),RA=(s,sel)=>s.querySelectorAll(sel);
const cq=n=>n*stage.clientWidth/100; // sahne genişliğinin %n'i, piksel olarak
const KABUKLU=window.parent!==window;
const post=m=>{if(KABUKLU)window.parent.postMessage({kanal:'ingiltere',...m},'*')};
addEventListener('error',e=>post({t:'hata',msg:String(e.message||e)}));
addEventListener('unhandledrejection',e=>post({t:'hata',msg:String(e.reason)}));

/* ---- çizimde kullanılan ortak parçalar (yalnızca sayfada ilgili öğe varsa çalışır) ---- */
const cloudSVG=c=>`<svg viewBox="0 0 200 112"><g fill="${c||'#fff'}"><circle cx="60" cy="66" r="38"/><circle cx="105" cy="48" r="46"/><circle cx="150" cy="68" r="34"/><rect x="36" y="62" width="138" height="44" rx="22"/></g></svg>`;
document.querySelectorAll('[data-cloud]').forEach(el=>el.innerHTML=cloudSVG(el.dataset.cloud));

// Londra sokağı: sıra evler
(function(){let s='';const cols=['#C8735A','#E9D3B0','#B85C48','#F2E3C6','#C96E55','#DCC39C','#B9644D','#EBD8B6'];
  for(let i=0;i<8;i++){const x=i*200,h=330+((i*53)%70),y=650-h,c=cols[i];
    s+=`<rect x="${x}" y="${y}" width="200" height="${h}" fill="${c}"/><rect x="${x}" y="${y-18}" width="200" height="22" fill="#7D4A3A" opacity=".55"/>`;
    for(let r=0;r<3;r++)for(let k=0;k<2;k++){const wy=y+40+r*95;if(wy>590)continue;s+=`<rect x="${x+40+k*80}" y="${wy}" width="44" height="62" rx="4" fill="#fff"/><rect x="${x+46+k*80}" y="${wy+6}" width="32" height="50" fill="#9CD3F2"/>`}
    s+=`<rect x="${x+82}" y="560" width="36" height="90" rx="18" fill="${['#1D3557','#2A9D8F','#E63946','#264653'][i%4]}"/>`;
    s+=`<rect x="${x+60}" y="${y-60}" width="22" height="44" fill="#8B5E3C"/><rect x="${x+130}" y="${y-50}" width="18" height="34" fill="#8B5E3C"/>`}
  s+=`<rect x="0" y="650" width="1600" height="62" fill="#D9D3C7"/><rect x="0" y="706" width="1600" height="10" fill="#A8A296"/><rect x="0" y="714" width="1600" height="186" fill="#6E7680"/>`;
  for(let x=20;x<1600;x+=140)s+=`<rect x="${x}" y="802" width="80" height="10" rx="5" fill="#fff" opacity=".85"/>`;
  const h=document.getElementById('houses');if(h)h.innerHTML=s})();

// Çay evi: tavandan sarkan küçük İngiltere bayrakları
(function(){if(!document.getElementById('teaFlags'))return;let g='';for(let i=0;i<9;i++){const x=60+i*125,t=x/1120,y=40+2*(1-t)*t*110;
  g+=`<g transform="translate(${x-34} ${y})"><rect width="68" height="46" fill="#fff" stroke="#ddd" stroke-width="2"/><rect y="17" width="68" height="12" fill="#CE1124"/><rect x="28" width="12" height="46" fill="#CE1124"/></g>`}
  document.getElementById('teaFlags').innerHTML=g})();

// Dalgalanan bayrak: ince şeritler
(function(){const w=document.querySelector('.wflag'),N=48;if(!w)return;let h='';
  for(let i=0;i<N;i++)h+=`<i style="left:${(i*100/N).toFixed(3)}%;width:${(100/N+.25).toFixed(3)}%;background-size:${N*100}% 100%;background-position:${(i/(N-1)*100).toFixed(3)}% 0"></i>`;
  w.innerHTML=h})();

// Futbol sahası şeritleri
(function(){if(!document.getElementById('pitch'))return;let s='';for(let i=0;i<10;i++)s+=`<rect x="${i*160}" y="420" width="160" height="480" fill="${i%2?'#5DB13F':'#4FA335'}"/>`;
  document.getElementById('pitch').innerHTML=s})();

// Güneş ışınları
(function(){if(!document.querySelector('#s-rain .rays'))return;let s='';for(let i=0;i<12;i++)s+=`<rect x="1352" y="40" width="16" height="50" rx="8" transform="rotate(${i*30} 1360 170)"/>`;
  document.querySelector('#s-rain .rays').innerHTML=s})();

// Quiz bayrak süsü
document.querySelectorAll('.bunting').forEach(b=>{let s='';const c=['#C8102E','#fff','#C8102E','#fff'];
  for(let i=0;i<34;i++)s+=`<polygon points="${i*48},4 ${i*48+48},4 ${i*48+24},50" fill="${c[i%4]}" stroke="rgba(0,0,0,.08)"/>`;
  b.innerHTML=`<svg viewBox="0 0 1600 60" preserveAspectRatio="none" style="position:absolute;top:0;left:0;width:100%;height:6.7%"><path d="M0 4 H1600" stroke="#555" stroke-width="3"/>${s}</svg>`});

// Yağmur damlaları
(function(){const r=document.querySelector('#s-rain .rain');if(!r)return;let h='';
  for(let i=0;i<130;i++)h+=`<i class="drop" style="left:${(Math.random()*100).toFixed(1)}%;animation-duration:${(.55+Math.random()*.45).toFixed(2)}s;animation-delay:-${(Math.random()*1.2).toFixed(2)}s"></i>`;
  r.innerHTML=h})();


/* ---- konfeti ---- */
const cv=document.getElementById('confetti'),cx=cv.getContext('2d');let parts=[],raf=null;
function sizeCanvas(){const r=stage.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',sizeCanvas);sizeCanvas();
function confetti(n=160,fx=.5,fy=.45){const W=cv.clientWidth,H=cv.clientHeight,u=W/100,cols=['#C8102E','#FFD23F','#1D4E89','#43A047','#fff'];
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(.4+Math.random()*.9)*u;
    parts.push({x:fx*W,y:fy*H,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.5*u,r:(.4+Math.random()*.5)*u,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4,life:160,g:.022*u})}
  if(!raf)loop()}
function loop(){const W=cv.clientWidth,H=cv.clientHeight;cx.clearRect(0,0,W,H);parts=parts.filter(p=>p.life-->0&&p.y<H+40);
  for(const p of parts){p.vy+=p.g;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore()}
  raf=parts.length?requestAnimationFrame(loop):(cx.clearRect(0,0,W,H),null)}


/* ---- ses: kabuğa iletilir (tek başına açıldıysa sayfa kendisi çalar) ---- */
const SES_DOSYA={bigben:'bigben',ship:'gemi',rain:'yagmur',goal:'gol',bus:'otobus',plane:'ucak',clap:'alkis',whistle:'duduk'};
const yerel=[];
function sesCal(ad,o={}){assert(ad in SES_DOSYA,'bilinmeyen ses: '+ad);
  if(KABUKLU)return post({t:'ses',ad,o});
  const a=new Audio('../ses/'+SES_DOSYA[ad]+'.mp3');a.volume=o.vol??.8;a.loop=!!o.loop;a.play().catch(()=>{});yerel.push(a)}
function sesDur(){if(KABUKLU)return post({t:'sesDur'});yerel.splice(0).forEach(a=>a.pause())}
// Gerçek kaydı olmayan eski efektler (ding, chime…) sessiz kalır
const snd={alive:()=>true,play:sesCal,stopAll:sesDur,
  bong:()=>sesCal('bigben'),boat:()=>sesCal('ship',{vol:.7}),horn:()=>sesCal('bus'),jet:()=>sesCal('plane',{vol:.6}),
  rainLoop:()=>sesCal('rain',{loop:true,fadeIn:1}),cheer:()=>sesCal('goal'),whistle:()=>sesCal('whistle',{vol:.6}),clap:()=>sesCal('clap',{vol:.7}),
  
  ding(){},chime(){},fanfare(){},firework(){},kick(){},clink(){},pop(){}};

/* ---- sahne temel sınıfı: sayfa açılınca onEnter, kabuk adım gönderince onStep(k) ---- */
class Scene{
  constructor(el){this.el=el;this.snd=snd;this.storyStep=0;this.ctx=gsap.context(()=>{},el)}
  get name(){return this.constructor.name+(this.el.id?'#'+this.el.id:'')}
  get photos(){return (this.el.dataset.autoPhoto||'').split('|').filter(Boolean)}
  get extraSteps(){return +this.el.dataset.steps||0}
  // Adım sırası: varsayılan önce gerçek fotoğraflar, sonra sahnenin kendi adımları; data-photos-last ile tersi
  get sequence(){const ph=this.photos.map(photo=>({photo})),st=Array.from({length:this.extraSteps},(_,i)=>({story:i+1}));
    return 'photosLast' in this.el.dataset?[...st,...ph]:[...ph,...st]}
  $(q){return this.el.querySelector(q)}
  $$(q){return this.el.querySelectorAll(q)}
  run(fn){return this.ctx.add(fn)}
  later(sec,fn){return this.run(()=>gsap.delayedCall(sec,fn))}
  step(k){assert(k===this.storyStep+1&&k<=this.extraSteps,`${this.name}: adım sırası bozuk (${this.storyStep} → ${k})`);this.storyStep=k;this.run(()=>this.onStep(k))}
  onEnter(){}
  onStep(k){}
  clouds(root=this.el){root.querySelectorAll('.cloud:not(.dark)').forEach((c,i)=>gsap.fromTo(c,{left:`${-20+i*37}%`},{left:'110%',duration:60+i*15,ease:'none',repeat:-1}))}
}

/* ---- açılış: sahneyi kur, kabuğa hazır de, girdileri ilet ---- */
let sahne=null;
function boot(SceneClass){
  const el=document.querySelector('.slide');assert(el,'sayfada .slide yok');
  sahne=new SceneClass(el);sahne.run(()=>sahne.onEnter());
  // başlık (varsa) zıplayarak gelir
  sahne.run(()=>el.querySelectorAll('.baslik').forEach(b=>gsap.fromTo(b,{scale:.4,opacity:0},{scale:1,opacity:1,duration:.8,ease:'back.out(2)',delay:.4})));
  window.__sahne=sahne;
  post({t:'hazir',id:el.id||'quiz',seq:sahne.sequence,backdrop:el.dataset.backdrop||''})}
addEventListener('message',e=>{const m=e.data;if(!m||m.kanal!=='ingiltere'||e.source!==window.parent||!sahne)return;
  if(m.t==='adim')sahne.step(m.k)});
// Klavye: kabuk yönetir. Tek başına açılmışsa ileri tuşu hikâye adımlarını oynatır.
addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','PageDown','PageUp',' ','Enter','Backspace','Home','End'].includes(e.key))e.preventDefault();
  if(KABUKLU)return post({t:'tus',key:e.key});
  if(['ArrowRight',' ','PageDown','Enter'].includes(e.key)&&sahne&&sahne.storyStep<sahne.extraSteps)sahne.step(sahne.storyStep+1)});
// Fare/dokunma: resme tıklayınca kendi gerçek fotoğrafı; dokunmatikte sağ taraf ileri, sol taraf geri, kaydırma
let lastPtr='mouse',sw=null,swUsed=false;
stage.addEventListener('pointerdown',e=>{lastPtr=e.pointerType;sw={x:e.clientX,y:e.clientY,t:Date.now()};swUsed=false;post({t:'dokun',tip:e.pointerType})});
stage.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-sw.t<800){swUsed=true;post({t:'niyet',n:dx<0?'ileri':'geri'})}sw=null});
stage.addEventListener('click',e=>{if(swUsed){swUsed=false;return}
  if(e.target.closest('.mapbtn')&&sahne.replay){sahne.replay();return}
  if(lastPtr!=='mouse'){post({t:'niyet',n:e.clientX>innerWidth*.35?'ileri':'geri'});return}
  if(sahne.tiklaBaslat&&sahne.tiklaBaslat()){post({t:'niyet',n:'ileri'});return}
  const t=e.target.closest('[data-photo]');if(t)post({t:'niyet',n:'foto',src:t.dataset.photo})});
let fareT=0;addEventListener('mousemove',()=>{const n=Date.now();if(n-fareT>500){fareT=n;post({t:'fare'})}});
