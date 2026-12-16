/* Kabuk: slaytları sırayla iframe'de açar; ileri/geri adımları, gerçek fotoğraflar, sesler ve veli notları burada.
   Her slayt ayrı bir sayfadır (slides/NN-ad.html). Slayt değişince eski sayfa tamamen kapanır;
   bir slayttaki hata ya da animasyon diğerlerine geçemez. Ses kabukta çalar (telefonlarda ses kilidi bir kez açılır). */
'use strict';
const SAYFALAR=[
  'slides/01-harita.html',
  'slides/02-bayrak.html',
  'slides/03-big-ben.html',
  'slides/04-tower-bridge.html',
  'slides/05-london-eye.html',
  'slides/06-kirmizi-londra.html',
  'slides/07-kral.html',
  'slides/08-yagmur.html',
  'slides/09-cay-saati.html',
  'slides/10-futbol.html',
  'slides/11-shakespeare.html',
  'slides/12-mans-tuneli.html',
  'slides/13-soru-otobus.html',
  'slides/14-soru-yemek.html',
  'slides/15-soru-dil.html',
  'slides/16-soru-saray.html',
  'slides/17-soru-kopru.html',
  'slides/18-soru-bayrak.html',
  'slides/19-soru-shakespeare.html',
  'slides/20-goodbye.html'
];
function assert(c,msg){if(!c){const e=new Error('ASSERT: '+msg);console.error(e);throw e}}
const stage=document.getElementById('stage');
const cq=n=>n*stage.clientWidth/100;
let parts=[]; // eski fotoğraf kodu uyumluluğu (konfeti artık sayfalarda)

/* ---- gerçek fotoğraf penceresi ---- */
const photo=document.getElementById('photo'),pframe=photo.querySelector('.frame'),pimg=photo.querySelector('img'),pvid=photo.querySelector('video');
// Fotoğraf/video pencerenin neredeyse tamamını kaplar, en-boy oranı korunur (sahnenin 16:9 kutusundan bağımsız)
let photoAR=1.5;
function fitPhoto(){const el=pvid.style.display==='block'?pvid:pimg,pad=2*Math.min(innerWidth*.006,innerHeight*.011);
  const maxW=innerWidth*.96-pad,maxH=(window.visualViewport?visualViewport.height:innerHeight)*.94-pad;
  const w=Math.min(maxW,maxH*photoAR);el.style.width=w+'px';el.style.height=(w/photoAR)+'px'}
addEventListener('resize',()=>{if(photo.style.visibility==='visible')fitPhoto()});
function showPhoto(src){gsap.killTweensOf([pframe,photo.querySelector('.dim')]);
  const isVid=/\.mp4$/i.test(src);
  const open=()=>{photo.style.visibility='visible';
    if(isVid){pimg.style.display='none';pvid.style.display='block';pvid.src=src;pvid.currentTime=0;pvid.play().catch(()=>{});
      const fitV=()=>{photoAR=pvid.videoWidth/pvid.videoHeight||16/9;fitPhoto()};
      photoAR=16/9;fitPhoto();if(pvid.readyState>=1)fitV();else pvid.onloadedmetadata=fitV}
    else{pvid.pause();pvid.style.display='none';pimg.style.display='block';pimg.src=src;
      const fit=()=>{photoAR=pimg.naturalWidth/pimg.naturalHeight||1.5;fitPhoto()};
      if(pimg.complete&&pimg.naturalWidth)fit();else pimg.onload=fit}
    gsap.fromTo(photo.querySelector('.dim'),{opacity:0},{opacity:1,duration:.4});
    gsap.fromTo(pframe,{scale:.2,rotation:-14,opacity:0},{scale:1,rotation:(Math.random()*2-1)*.6,opacity:1,duration:.7,ease:'back.out(1.6)'})};
  if(photo.style.visibility==='visible')gsap.to(pframe,{x:innerWidth*.6,rotation:20,opacity:0,duration:.35,ease:'power2.in',onComplete:()=>{gsap.set(pframe,{x:0});open()}});
  else open()}
function hidePhoto(){pvid.pause();gsap.killTweensOf([pframe,photo.querySelector('.dim')]);gsap.set(pframe,{x:0});photo.style.visibility='hidden'}



// Fotoğraf açıkken pencere tıklamaları yakalar (altındaki slayt sayfasına gitmez)
new MutationObserver(()=>photo.classList.toggle('acik',photo.style.visibility==='visible')).observe(photo,{attributes:true,attributeFilter:['style']});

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
const unlockAudio=()=>sounds.unlock();
addEventListener('pointerdown',unlockAudio,true);addEventListener('touchend',unlockAudio,true);addEventListener('keydown',unlockAudio,true);


/* ---- yönetmen: hangi slayt, hangi adım ---- */
const notes=document.getElementById('notes'),dots=document.getElementById('dots'),backdrop=document.getElementById('backdrop');
class Director{
  constructor(pages){assert(pages.length===NOTES.length,`veli notu sayısı (${NOTES.length}) slayt sayısına (${pages.length}) eşit değil`);
    this.pages=pages;this.i=-1;this.step=0;this.seq=null;this.frame=null;this.snd=null;this.bekleyen=0}
  get ready(){return !!this.seq}
  get item(){return this.step&&this.seq?this.seq[this.step-1]:null}
  // Yeni slayt: yeni iframe gizli yüklenir, "hazir" gelince öncekinin yerine geçer ve önceki kapatılır
  show(n,ileriSar=0){n=Math.max(0,Math.min(this.pages.length-1,n));
    this.i=n;this.step=0;this.seq=null;this.bekleyen=ileriSar;hidePhoto();
    this.snd=sounds.scene();
    const f=document.createElement('iframe');f.className='bekliyor';f.title='slayt';f.allow='autoplay; fullscreen';
    f.src=this.pages[n];stage.insertBefore(f,stage.firstChild);this.frame=f;
    this.render();try{history.replaceState(null,'','#'+(n+1))}catch(e){}}
  hazir(m){const f=this.frame;f.classList.remove('bekliyor');
    stage.querySelectorAll('iframe').forEach(x=>{if(x!==f)x.remove()});
    assert(Array.isArray(m.seq),'adım sırası gelmedi');this.seq=m.seq;
    backdrop.style.background=m.backdrop||'#1d3b5c';this.render();this.check();
    while(this.bekleyen>0){this.bekleyen--;this.next()}}
  send(m){this.frame.contentWindow.postMessage({kanal:'ingiltere',...m},'*')}
  // İleri: adım sırasını izler (fotoğraf aç ya da sayfaya hikâye adımını gönder); adımlar bitince sonraki slayt
  next(){if(!this.ready){this.bekleyen++;return}
    if(this.step>=this.seq.length){if(this.i<this.pages.length-1)this.show(this.i+1);return}
    this.step++;const it=this.item;
    if(it.photo)showPhoto(it.photo);else{hidePhoto();this.send({t:'adim',k:it.story})}
    this.render();this.check()}
  // Geri: fotoğraftaysa bir önceki adım; hikâye adımındaysa slayt baştan; adım yoksa önceki slayt
  prev(){if(!this.ready)return;
    if(this.step===0){if(this.i>0)this.show(this.i-1);return}
    if(this.item.story){this.show(this.i);return}
    this.step--;const it=this.item;if(it&&it.photo)showPhoto(it.photo);else hidePhoto();
    this.render();this.check()}
  render(){const n=this.seq?this.seq.length:0;dots.innerHTML=n?Array.from({length:n},(_,i)=>`<i class="${i<this.step?'on':''}"></i>`).join(''):'';
    const t=NOTES[this.i];notes.innerHTML=`<h3><span>📝 ${t.t}</span><button id="bPrint">Tüm notları yazdır</button></h3><ul>${t.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    document.getElementById('bPrint').onclick=e=>{e.stopPropagation();window.print()}}
  check(){assert(this.ready&&this.step>=0&&this.step<=this.seq.length,`adım aralık dışında (${this.step})`);
    assert(stage.querySelectorAll('iframe').length===1,'tek slayt sayfası açık olmalı');
    assert([...sounds.live].every(h=>h.scope===sounds.id),'önceki slayttan çalan ses kaldı')}
}
const director=new Director(SAYFALAR);
window.__app={director,sounds,assert};

/* ---- sayfalardan gelen mesajlar: yalnızca o anki slayt sayfası dinlenir ---- */
const next=()=>director.next(),prev=()=>director.prev();
const fullscreen=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
function tus(k){
  if(['ArrowRight','PageDown',' ','Enter'].includes(k))next();
  else if(['ArrowLeft','PageUp','Backspace'].includes(k))prev();
  else if(k==='f'||k==='F')fullscreen();
  else if(k==='Home')director.show(0);else if(k==='End')director.show(director.pages.length-1)}
addEventListener('message',e=>{const m=e.data;if(!m||m.kanal!=='ingiltere')return;
  if(!director.frame||e.source!==director.frame.contentWindow)return; // eski sayfadan gelen geç mesajlar yok sayılır
  sounds.unlock();
  if(m.t==='hazir')director.hazir(m);
  else if(m.t==='ses')director.snd.play(m.ad,m.o);
  else if(m.t==='sesDur')director.snd.stopAll();
  else if(m.t==='tus')tus(m.key);
  else if(m.t==='niyet'){if(m.n==='ileri')next();else if(m.n==='geri')prev();else if(m.n==='foto')showPhoto(m.src)}
  else if(m.t==='dokun'){if(m.tip&&m.tip!=='mouse')document.body.classList.add('touch')}
  else if(m.t==='fare'){stage.classList.add('show-ctl');clearTimeout(hideT);hideT=setTimeout(()=>stage.classList.remove('show-ctl'),2500)}
  else if(m.t==='hata')console.error('Slayt '+(director.i+1)+': '+m.msg)});
addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','PageDown','PageUp',' ','Enter','Backspace'].includes(e.key))e.preventDefault();tus(e.key)});
// Fotoğraf açıkken tıklamak kapatır (dokunmatikte sağ taraf ileri, sol geri)
photo.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')e.clientX>innerWidth*.35?next():prev();else hidePhoto()});
document.getElementById('rotate').addEventListener('click',()=>document.body.classList.add('rot-ok'));
document.getElementById('bNotes').onclick=e=>{e.stopPropagation();notes.classList.toggle('show')};
document.getElementById('bFull').onclick=e=>{e.stopPropagation();fullscreen()};
let hideT;addEventListener('mousemove',()=>{stage.classList.add('show-ctl');clearTimeout(hideT);hideT=setTimeout(()=>stage.classList.remove('show-ctl'),2500)});
document.getElementById('printNotes').innerHTML='<h1>İngiltere Gezisi – Veli Notları</h1>'+NOTES.map(n=>`<section><h2>${n.t}</h2><ul>${n.l.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('');

// Adres: #3 = 3. slayt, #3.2 = 3. slayt 2. adım
const [hs,hst]=location.hash.slice(1).split('.'),startAt=parseInt(hs)-1;director.show(isNaN(startAt)?0:startAt,parseInt(hst)||0);
