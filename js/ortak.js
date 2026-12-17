/* Ortak çalışma zamanı: her slayt ayrı bir sayfadır (index.html = 1. slayt, index-2.html … index-20.html).
   Sayfa tek bir sahne (Scene alt sınıfı) çalıştırır: açılınca onEnter, ileri tuşuyla adımlar (gerçek fotoğraf/video ya da
   sahnenin kendi hikâye adımı onStep(k)); adımlar bitince ileri tuşu sonraki sayfaya gider. */
'use strict';
const SAYFALAR=['index.html','index-2.html','index-3.html','index-4.html','index-5.html','index-6.html','index-7.html','index-8.html','index-9.html','index-10.html','index-11.html','index-12.html','index-13.html','index-14.html','index-15.html','index-16.html','index-17.html','index-18.html','index-19.html','index-20.html'];
function assert(c,msg){if(!c){const e=new Error('ASSERT: '+msg);console.error(e);throw e}}
const stage=document.getElementById('stage');
const SAYFA_NO=+document.body.dataset.sayfa;
assert(SAYFA_NO>=1&&SAYFA_NO<=SAYFALAR.length,'body data-sayfa geçersiz');
assert(typeof NOTES==='undefined'||NOTES.length===SAYFALAR.length,'veli notu sayısı sayfa sayısına eşit değil');
const R=(s,sel)=>s.querySelector(sel),RA=(s,sel)=>s.querySelectorAll(sel);
const cq=n=>n*stage.clientWidth/100; // sahne genişliğinin %n'i, piksel olarak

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



/* ---- gerçek fotoğraf / video penceresi ----
   Yeni görsel önce tamamen yüklenir, sonra pencere açılır: bir önceki görsel hiçbir an görünmez. */
const photo=document.getElementById('photo'),pframe=photo.querySelector('.frame'),pimg=photo.querySelector('img'),pvid=photo.querySelector('video'),pdim=photo.querySelector('.dim');
let photoAR=1.5,photoTok=0;
const photoOpen=()=>photo.classList.contains('acik');
function fitPhoto(){const el=pvid.style.display==='block'?pvid:pimg,pad=2*Math.min(innerWidth*.006,innerHeight*.011);
  const maxW=innerWidth*.96-pad,maxH=(window.visualViewport?visualViewport.height:innerHeight)*.94-pad;
  const w=Math.min(maxW,maxH*photoAR);el.style.width=w+'px';el.style.height=(w/photoAR)+'px'}
addEventListener('resize',()=>{if(photoOpen())fitPhoto()});
function showPhoto(src){const tok=++photoTok,isVid=/\.mp4$/i.test(src),wasOpen=photoOpen();
  gsap.killTweensOf([pframe,pdim]);
  photo.classList.add('acik');photo.style.visibility='visible';
  if(!wasOpen)gsap.fromTo(pdim,{opacity:0},{opacity:1,duration:.35});
  const reveal=()=>{if(tok!==photoTok)return;fitPhoto();
    gsap.fromTo(pframe,{scale:.2,rotation:-14,opacity:0,x:0},{scale:1,rotation:(Math.random()*2-1)*.6,opacity:1,duration:.7,ease:'back.out(1.6)'})};
  const load=()=>{if(tok!==photoTok)return;gsap.set(pframe,{opacity:0,x:0});
    if(isVid){pimg.style.display='none';pimg.removeAttribute('src');pvid.style.display='block';
      const go=()=>{if(tok!==photoTok)return;photoAR=pvid.videoWidth/pvid.videoHeight||16/9;pvid.currentTime=0;pvid.play().catch(()=>{});reveal()};
      if(pvid.getAttribute('src')!==src){pvid.src=src;pvid.load()}
      if(pvid.readyState>=2)go();else pvid.addEventListener('loadeddata',go,{once:true})}
    else{pvid.pause();const im=new Image();
      im.onload=()=>{if(tok!==photoTok)return;pvid.style.display='none';pimg.style.display='block';pimg.src=src;photoAR=im.naturalWidth/im.naturalHeight||1.5;reveal()};
      im.src=src}};
  // açık bir görsel varsa anında gizlenir; yenisi yüklenince açılır (eski görsel hiç görünmez)
  load()}
function hidePhoto(){photoTok++;pvid.pause();gsap.killTweensOf([pframe,pdim]);gsap.set(pframe,{x:0,opacity:0});
  photo.classList.remove('acik');photo.style.visibility='hidden'}
// sayfadaki gerçek görselleri önceden yükle (açılış anında beklemesin)
function preload(list){list.forEach(src=>{if(/\.mp4$/i.test(src)){if(!pvid.getAttribute('src')){pvid.preload='auto';pvid.src=src}}else{const i=new Image();i.src=src}})}

/* ---- sesler ---- */
// Telefonlarda (özellikle iPhone) ses ancak bir dokunuşla açılabilir: ilk dokunuşta/tuşta ses motoru açılır ve dosyalar yüklenir.
// Her slayt girişinde scene() yeni bir kapsam açar: önceki tüm sesler susar, eski kapsamdan gelen geç çağrılar (gecikmeli
// callback, unutulmuş tween) hiçbir şey çalmaz. Slaytlar sese sadece kendilerine verilen kapsamla (snd) erişir.
class SoundBank{
  constructor(files){this.files=files;this.ac=null;this.buf={};this.live=new Set();this.id=0}
  unlock(){try{if(!this.ac){this.ac=new(window.AudioContext||window.webkitAudioContext)();
      Object.entries(this.files).forEach(([k,u])=>fetch(u).then(r=>r.arrayBuffer()).then(ab=>new Promise((ok,no)=>this.ac.decodeAudioData(ab,ok,no))).then(b=>this.buf[k]=b).catch(()=>{}))}
    if(this.ac.state==='suspended')this.ac.resume();
    const sb=this.ac.createBufferSource();sb.buffer=this.ac.createBuffer(1,1,22050);sb.connect(this.ac.destination);sb.start(0)}catch(e){}}
  play(name,{vol=.8,loop=false,fadeIn=0}={},scope=this.id){const ac=this.ac,b=this.buf[name];let h;
    if(ac&&b&&ac.state==='running'){const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;src.loop=loop;
      const t=ac.currentTime;g.gain.setValueAtTime(fadeIn?0.0001:vol,t);if(fadeIn)g.gain.exponentialRampToValueAtTime(vol,t+fadeIn);
      src.connect(g).connect(ac.destination);src.start();
      h={stop:()=>{try{g.gain.setTargetAtTime(0.0001,ac.currentTime,.04);src.stop(ac.currentTime+.2)}catch(e){}}};
      src.onended=()=>this.live.delete(h)}
    else{const url=this.files[name];if(!url)return null;const a=new Audio(url);a.volume=vol;a.loop=loop;let stopped=false;
      a.play().then(()=>{if(stopped)a.pause()}).catch(()=>{});
      h={stop:()=>{stopped=true;try{gsap.to(a,{volume:0,duration:.15,onComplete:()=>a.pause()})}catch(e){a.pause()}}};
      a.onended=()=>this.live.delete(h)}
    h.name=name;h.scope=scope;this.live.add(h);return h}
  stopAll(){this.live.forEach(h=>h.stop());this.live.clear()}
  // Yeni sahne kapsamı: önceki tüm sesler susar; dispose() ya da sonraki scene() çağrısından sonra bu kapsam hiçbir şey çalmaz
  scene(){const id=++this.id;this.stopAll();let dead=false;
    const alive=()=>!dead&&id===this.id,p=(n,o)=>alive()?this.play(n,o,id):null;
    // Gerçek kaydı olmayan eski efektler (ding, chime…) sessiz kalır
    return {alive,play:p,stopAll:()=>{if(alive())this.stopAll()},
      dispose:()=>{dead=true;this.live.forEach(h=>{if(h.scope===id){h.stop();this.live.delete(h)}})},
      bong:()=>p('bigben'),boat:()=>p('ship',{vol:.7}),horn:()=>p('bus'),jet:()=>p('plane',{vol:.6}),
      rainLoop:()=>p('rain',{loop:true,fadeIn:1}),cheer:()=>p('goal'),whistle:()=>p('whistle',{vol:.6}),clap:()=>p('clap',{vol:.7}),
      ding(){},chime(){},fanfare(){},firework(){},kick(){},clink(){},pop(){}}}
}
const sounds=new SoundBank({bigben:'ses/bigben.mp3',ship:'ses/gemi.mp3',rain:'ses/yagmur.mp3',goal:'ses/gol.mp3',bus:'ses/otobus.mp3',plane:'ses/ucak.mp3',clap:'ses/alkis.mp3',whistle:'ses/duduk.mp3'});


const snd=sounds.scene();

/* ---- sahne temel sınıfı ---- */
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

/* ---- sayfa yönetimi: adımlar ve sayfalar arası geçiş ---- */
const dots=document.getElementById('dots'),notes=document.getElementById('notes'),backdrop=document.getElementById('backdrop');
let sahne=null,seq=[],step=0,gidiyor=false;
function git(n){if(gidiyor||n<1||n>SAYFALAR.length)return;gidiyor=true;sounds.stopAll();location.href=SAYFALAR[n-1]}
function bastan(){gidiyor=true;sounds.stopAll();history.replaceState(null,'',location.pathname);location.reload()}
function render(){dots.innerHTML=seq.length?seq.map((_,i)=>`<i class="${i<step?'on':''}"></i>`).join(''):'';
  history.replaceState(null,'',step?'#'+step:location.pathname)}
function check(){assert(step>=0&&step<=seq.length,`adım aralık dışında (${step}/${seq.length})`)}
// İleri: adım sırasını izler (fotoğraf/video aç ya da sahnenin hikâye adımı); adımlar bitince sonraki sayfa
function next(){if(!sahne||gidiyor)return;
  if(step>=seq.length){git(SAYFA_NO+1);return}
  step++;const it=seq[step-1];
  if(it.photo)showPhoto(it.photo);else{hidePhoto();sahne.step(it.story)}
  render();check()}
// Geri: fotoğraftaysa bir önceki adım; hikâye adımındaysa sayfa baştan; adım yoksa önceki sayfa
function prev(){if(!sahne||gidiyor)return;
  if(step===0){git(SAYFA_NO-1);return}
  if(seq[step-1].story){bastan();return}
  step--;const it=step?seq[step-1]:null;if(it&&it.photo)showPhoto(it.photo);else hidePhoto();
  render();check()}
function boot(SceneClass){
  const el=document.querySelector('.slide');assert(el,'sayfada .slide yok');
  // eski adresler: index.html#12 → index-12.html
  if(SAYFA_NO===1){const m=location.hash.match(/^#(\d+)(?:\.(\d+))?$/);if(m&&+m[1]>=2&&+m[1]<=SAYFALAR.length){location.replace(SAYFALAR[+m[1]-1]+(m[2]?'#'+m[2]:''));return}}
  sahne=new SceneClass(el);seq=sahne.sequence;
  backdrop.style.background=el.dataset.backdrop||'#1d3b5c';
  sahne.run(()=>sahne.onEnter());
  // başlık (varsa) zıplayarak gelir
  sahne.run(()=>el.querySelectorAll('.baslik').forEach(b=>gsap.fromTo(b,{scale:.4,opacity:0},{scale:1,opacity:1,duration:.8,ease:'back.out(2)',delay:.4})));
  preload(seq.filter(x=>x.photo).map(x=>x.photo));
  if(SAYFA_NO<SAYFALAR.length){const l=document.createElement('link');l.rel='prefetch';l.href=SAYFALAR[SAYFA_NO];document.head.appendChild(l)}
  if(typeof NOTES!=='undefined'){const t=NOTES[SAYFA_NO-1];notes.innerHTML=`<h3><span>📝 ${t.t}</span></h3><ul>${t.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    document.getElementById('printNotes').innerHTML='<h1>İngiltere Gezisi – Veli Notları</h1>'+NOTES.map(n=>`<section><h2>${n.t}</h2><ul>${n.l.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}
  window.__sahne=sahne;window.__app={get step(){return step},seq,sahne,sounds,SAYFA_NO};
  // adres: #2 = bu sayfanın 2. adımı (render adresi güncellemeden önce okunur)
  const k=parseInt(location.hash.slice(1))||0;
  render();for(let i=0;i<Math.min(k,seq.length);i++)next()}

/* ---- girdiler ---- */
addEventListener('pointerdown',()=>sounds.unlock(),true);addEventListener('touchend',()=>sounds.unlock(),true);addEventListener('keydown',()=>sounds.unlock(),true);
addEventListener('keydown',e=>{const k=e.key;
  if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();next()}
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();git(1)}else if(k==='End'){e.preventDefault();git(SAYFALAR.length)}});
// Fare/dokunma: resme tıklayınca kendi gerçek fotoğrafı; dokunmatikte sağ taraf ileri, sol taraf geri, kaydırma
let lastPtr='mouse',sw=null,swUsed=false;
stage.addEventListener('pointerdown',e=>{lastPtr=e.pointerType;if(e.pointerType!=='mouse')document.body.classList.add('touch');sw={x:e.clientX,y:e.clientY,t:Date.now()};swUsed=false});
stage.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-sw.t<800){swUsed=true;dx<0?next():prev()}sw=null});
stage.addEventListener('click',e=>{if(!sahne||e.target.closest('#notes'))return;if(swUsed){swUsed=false;return}
  if(e.target.closest('.mapbtn')&&sahne.replay){sahne.replay();return}
  if(lastPtr!=='mouse'){e.clientX>innerWidth*.35?next():prev();return}
  if(sahne.tiklaBaslat&&sahne.tiklaBaslat()){next();return}
  const t=e.target.closest('[data-photo]');if(t)showPhoto(t.dataset.photo)});
// Fotoğraf açıkken: fareyle tıklamak kapatır; dokunmatikte sağ taraf ileri, sol geri
photo.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')e.clientX>innerWidth*.35?next():prev();else hidePhoto()});
document.getElementById('rotate').addEventListener('click',()=>document.body.classList.add('rot-ok'));
