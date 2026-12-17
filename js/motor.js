/* Motor: tüm ekranların ortak parçaları. Her ekran ayrı bir React bileşenidir (ekranlar/NN-ad.js);
   bileşen takılınca kendi sahnesini (Scene alt sınıfı) kurar, çıkarılınca sahnenin tüm animasyonlarını ve seslerini temizler. */
'use strict';
const h=React.createElement;
function assert(c,msg){if(!c){const e=new Error('ASSERT: '+msg);console.error(e);throw e}}
const stage=document.getElementById('stage');
const R=(s,sel)=>s.querySelector(sel),RA=(s,sel)=>s.querySelectorAll(sel);
const cq=n=>n*stage.clientWidth/100; // sahne genişliğinin %n'i, piksel olarak
const EKRANLAR=[]; // EKRANLAR[n] = n. ekranın React bileşeni (1'den başlar)
const cloudSVG=c=>`<svg viewBox="0 0 200 112"><g fill="${c||'#fff'}"><circle cx="60" cy="66" r="38"/><circle cx="105" cy="48" r="46"/><circle cx="150" cy="68" r="34"/><rect x="36" y="62" width="138" height="44" rx="22"/></g></svg>`;

/* ---- çizimde kullanılan ortak parçalar: ekran takılınca o ekranın kökünde çalışır ---- */
function cizimHazirla(root){

root.querySelectorAll('[data-cloud]').forEach(el=>el.innerHTML=cloudSVG(el.dataset.cloud));

// Londra sokağı: sıra evler
(function(){let s='';const cols=['#C8735A','#E9D3B0','#B85C48','#F2E3C6','#C96E55','#DCC39C','#B9644D','#EBD8B6'];
  for(let i=0;i<8;i++){const x=i*200,h=330+((i*53)%70),y=650-h,c=cols[i];
    s+=`<rect x="${x}" y="${y}" width="200" height="${h}" fill="${c}"/><rect x="${x}" y="${y-18}" width="200" height="22" fill="#7D4A3A" opacity=".55"/>`;
    for(let r=0;r<3;r++)for(let k=0;k<2;k++){const wy=y+40+r*95;if(wy>590)continue;s+=`<rect x="${x+40+k*80}" y="${wy}" width="44" height="62" rx="4" fill="#fff"/><rect x="${x+46+k*80}" y="${wy+6}" width="32" height="50" fill="#9CD3F2"/>`}
    s+=`<rect x="${x+82}" y="560" width="36" height="90" rx="18" fill="${['#1D3557','#2A9D8F','#E63946','#264653'][i%4]}"/>`;
    s+=`<rect x="${x+60}" y="${y-60}" width="22" height="44" fill="#8B5E3C"/><rect x="${x+130}" y="${y-50}" width="18" height="34" fill="#8B5E3C"/>`}
  s+=`<rect x="0" y="650" width="1600" height="62" fill="#D9D3C7"/><rect x="0" y="706" width="1600" height="10" fill="#A8A296"/><rect x="0" y="714" width="1600" height="186" fill="#6E7680"/>`;
  for(let x=20;x<1600;x+=140)s+=`<rect x="${x}" y="802" width="80" height="10" rx="5" fill="#fff" opacity=".85"/>`;
  const h=root.querySelector('#houses');if(h)h.innerHTML=s})();

// Çay evi: tavandan sarkan küçük İngiltere bayrakları
(function(){if(!root.querySelector('#teaFlags'))return;let g='';for(let i=0;i<9;i++){const x=60+i*125,t=x/1120,y=40+2*(1-t)*t*110;
  g+=`<g transform="translate(${x-34} ${y})"><rect width="68" height="46" fill="#fff" stroke="#ddd" stroke-width="2"/><rect y="17" width="68" height="12" fill="#CE1124"/><rect x="28" width="12" height="46" fill="#CE1124"/></g>`}
  root.querySelector('#teaFlags').innerHTML=g})();

// Dalgalanan bayrak: ince şeritler
(function(){const w=root.querySelector('.wflag'),N=48;if(!w)return;let h='';
  for(let i=0;i<N;i++)h+=`<i style="left:${(i*100/N).toFixed(3)}%;width:${(100/N+.25).toFixed(3)}%;background-size:${N*100}% 100%;background-position:${(i/(N-1)*100).toFixed(3)}% 0"></i>`;
  w.innerHTML=h})();

// Futbol sahası şeritleri
(function(){if(!root.querySelector('#pitch'))return;let s='';for(let i=0;i<10;i++)s+=`<rect x="${i*160}" y="420" width="160" height="480" fill="${i%2?'#5DB13F':'#4FA335'}"/>`;
  root.querySelector('#pitch').innerHTML=s})();

// Güneş ışınları
(function(){if(!root.querySelector('#s-rain .rays'))return;let s='';for(let i=0;i<12;i++)s+=`<rect x="1352" y="40" width="16" height="50" rx="8" transform="rotate(${i*30} 1360 170)"/>`;
  root.querySelector('#s-rain .rays').innerHTML=s})();

// Quiz bayrak süsü
root.querySelectorAll('.bunting').forEach(b=>{let s='';const c=['#C8102E','#fff','#C8102E','#fff'];
  for(let i=0;i<34;i++)s+=`<polygon points="${i*48},4 ${i*48+48},4 ${i*48+24},50" fill="${c[i%4]}" stroke="rgba(0,0,0,.08)"/>`;
  b.innerHTML=`<svg viewBox="0 0 1600 60" preserveAspectRatio="none" style="position:absolute;top:0;left:0;width:100%;height:6.7%"><path d="M0 4 H1600" stroke="#555" stroke-width="3"/>${s}</svg>`});

// Yağmur damlaları
(function(){const r=root.querySelector('#s-rain .rain');if(!r)return;let h='';
  for(let i=0;i<130;i++)h+=`<i class="drop" style="left:${(Math.random()*100).toFixed(1)}%;animation-duration:${(.55+Math.random()*.45).toFixed(2)}s;animation-delay:-${(Math.random()*1.2).toFixed(2)}s"></i>`;
  r.innerHTML=h})();


}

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



/* ---- sahne temel sınıfı ---- */
class Scene{
  constructor(el,snd){this.el=el;this.snd=snd;this.storyStep=0;this.ctx=gsap.context(()=>{},el)}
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

/* ---- Slayt: her ekran bileşeninin kullandığı ortak gövde ----
   Takılınca: çizimi hazırla, sahneyi kur, onEnter; çıkarılınca: sahnenin gsap bağlamını geri al, seslerini sustur. */
function Slayt({html,Sahne,snd,onHazir}){
  const ref=React.useRef(null);
  React.useLayoutEffect(()=>{const el=ref.current.querySelector('.slide');assert(el,'ekranda .slide yok');
    cizimHazirla(el);
    const sahne=new Sahne(el,snd);sahne.run(()=>sahne.onEnter());
    // başlık (varsa) zıplayarak gelir
    sahne.run(()=>el.querySelectorAll('.baslik').forEach(b=>gsap.fromTo(b,{scale:.4,opacity:0},{scale:1,opacity:1,duration:.8,ease:'back.out(2)',delay:.4})));
    onHazir&&onHazir(sahne);
    return ()=>{sahne.ctx.revert();snd.dispose()}},[]);
  return h('div',{ref,className:'ekran',dangerouslySetInnerHTML:{__html:html}})}
