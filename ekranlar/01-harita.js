/* 1. ekran: 1. Harita */
'use strict';
(()=>{
const html=`<!-- 1. Haritada İngiltere: Türkiye'den kuş uçuşu -->
<section class="slide active" id="s-map" data-backdrop="linear-gradient(#4FA3DB,#2F7DB8)" data-steps="1">
  <svg class="scene" viewBox="0 0 1600 900">
    <defs><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6BB8E8"/><stop offset="1" stop-color="#3A8DC8"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#seaG)"/>
    <g id="cam"><path class="land"/><path class="tr"/><path class="en"/><g class="ldnwrap" opacity="0"><path class="ldn-o"/><path class="ldn-f"/></g></g>
  </svg>
  <svg class="scene" viewBox="0 0 1600 900"><line id="route" stroke="#fff" stroke-width="7" stroke-dasharray="18 14" stroke-linecap="round" opacity="0"/></svg>
  <div class="pin" id="pinTR"><div class="pflag"><svg viewBox="0 0 300 200"><rect width="300" height="200" rx="10" fill="#E30A17"/><circle cx="112" cy="100" r="50" fill="#fff"/><circle cx="125" cy="100" r="40" fill="#E30A17"/><polygon points="151.0,100.0 172.2,93.3 172.2,71.7 185.3,89.9 206.7,83.3 193.5,100.0 206.7,116.7 185.3,110.1 172.2,128.3 172.2,106.7" fill="#fff"/></svg></div><i></i></div>
  <div class="pin" id="pinEN"><div class="pflag"><svg viewBox="0 0 300 200"><rect width="300" height="200" rx="10" fill="#fff" stroke="#ddd" stroke-width="4"/><rect y="80" width="300" height="40" fill="#CE1124"/><rect x="130" width="40" height="200" fill="#CE1124"/></svg></div><i></i></div>
  <div class="larrow"><svg viewBox="0 0 120 120"><path d="M112 8 L40 80" stroke="#fff" stroke-width="22" stroke-linecap="round"/><polygon points="8,112 18,52 68,102" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M112 8 L40 80" stroke="#E30A17" stroke-width="13" stroke-linecap="round"/><polygon points="8,112 18,52 68,102" fill="#E30A17" stroke="#E30A17" stroke-width="2" stroke-linejoin="round"/></svg></div>
  <img class="mplane" src="canva/plane.png" alt="">
  <div class="km">✈️ <b>0</b> km</div>
  <div class="intro">
    <div class="introbg"></div><div class="introshade"></div>
    <div class="maptitle">
      <div class="tflag"><svg viewBox="0 0 300 200"><rect width="300" height="200" rx="8" fill="#fff"/><rect y="80" width="300" height="40" fill="#CE1124"/><rect x="130" width="40" height="200" fill="#CE1124"/></svg></div>
      <h1 class="tword">İngiltere</h1>
    </div>
  </div>
</section>`;
class MapScene extends Scene{
  static id='s-map';
  onEnter(){const s=this.el,snd=this.snd,M=HARITA,cam=R(s,'#cam'),pl=R(s,'.mplane'),line=R(s,'#route'),kmB=R(s,'.km b'),pTR=R(s,'#pinTR'),pEN=R(s,'#pinEN');
   R(s,'.land').setAttribute('d',M.land);R(s,'.tr').setAttribute('d',M.tr);R(s,'.en').setAttribute('d',M.en);RA(s,'.ldn-o,.ldn-f').forEach(e=>e.setAttribute('d',M.ldn));
   const WORLD={cx:800,cy:430,k:1},EU={cx:(M.ankara[0]+M.london[0])/2,cy:(M.ankara[1]+M.london[1])/2,k:5.5},EN={cx:M.england[0],cy:M.england[1],k:16},LDN={cx:M.ldnc[0],cy:M.ldnc[1],k:60};
   const C={...WORLD},scr=p=>[(p[0]-C.cx)*C.k+800,(p[1]-C.cy)*C.k+450];
   const place=(el,p)=>{const [x,y]=scr(p);el.style.left=x/16+'%';el.style.top=y/9+'%'};
   const apply=()=>{cam.setAttribute('transform',`translate(800 450) scale(${C.k}) translate(${-C.cx} ${-C.cy})`);place(pTR,M.ankara);place(pEN,M.london)};
   const zoom=(A,B,dur)=>{const t={v:0};return gsap.to(t,{v:1,duration:dur,ease:'power2.inOut',onUpdate(){C.cx=A.cx+(B.cx-A.cx)*t.v;C.cy=A.cy+(B.cy-A.cy)*t.v;C.k=A.k*Math.pow(B.k/A.k,t.v);apply()}})};
   const fly={v:0};let A0,B0,ang;
   const km=R(s,'.km'),tw=R(s,'.tword');
   if(!tw.querySelector('span'))tw.innerHTML=[...tw.textContent].map(c=>`<span>${c}</span>`).join('');
   const pulse=gsap.fromTo(R(s,'.en'),{fill:'#FFC93C'},{fill:'#FFF0B0',duration:.8,yoyo:true,repeat:-1,ease:'sine.inOut',paused:true});
   this.reset=()=>{Object.assign(C,WORLD);apply();fly.v=0;kmB.textContent='0';pulse.pause(0);
     gsap.set([pl,line,km,pTR,pEN],{opacity:0});gsap.killTweensOf(RA(s,'.ldnwrap,.ldn-f,.larrow'));gsap.set(R(s,'.ldnwrap'),{opacity:0});gsap.set(R(s,'.ldn-f'),{fill:'#E30A17'});gsap.set(R(s,'.larrow'),{opacity:0,x:0,y:0})};
   gsap.set([pTR,pEN],{xPercent:-45,yPercent:-100});this.reset();
   gsap.fromTo(R(s,'.introbg'),{scale:1},{scale:1.12,duration:24,ease:'none'});
   gsap.fromTo(R(s,'.tflag'),{y:-cq(8),opacity:0,rotation:-20},{y:0,opacity:1,rotation:0,duration:.9,ease:'back.out(2)',delay:.2});
   gsap.to(R(s,'.tflag'),{rotation:4,skewY:3,duration:1.1,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.1});
   gsap.fromTo(RA(s,'.tword span'),{y:-cq(30),opacity:0,rotation:()=>gsap.utils.random(-25,25)},{y:0,opacity:1,rotation:0,duration:.9,ease:'bounce.out',stagger:.09,delay:.4});
   gsap.to(RA(s,'.tword span'),{y:-cq(.8),duration:.9,ease:'sine.inOut',stagger:{each:.12,repeat:-1,yoyo:true},delay:2});
   const drop=el=>gsap.fromTo(el,{opacity:0,y:-cq(6)},{opacity:1,y:0,duration:.7,ease:'bounce.out'});
   this.tl=gsap.timeline({paused:true})
    .add(drop(pTR),.4).call(()=>snd.ding(),null,.5)
    .add(zoom(WORLD,EU,2.4),1.6)
    .call(()=>{A0=scr(M.ankara);B0=scr(M.london);ang=Math.atan2(B0[1]-A0[1],B0[0]-A0[0])*180/Math.PI;
      line.setAttribute('x1',A0[0]);line.setAttribute('y1',A0[1]);line.setAttribute('x2',A0[0]);line.setAttribute('y2',A0[1]);
      pl.style.left=A0[0]/16+'%';pl.style.top=A0[1]/9+'%';pl.style.transform=`translate(-50%,-50%) rotate(${ang-180}deg) scaleX(-1)`},null,4.1)
    .to([pl,line],{opacity:1,duration:.4},4.1).to(R(s,'.km'),{opacity:1,duration:.4},4.1)
    .call(()=>snd.jet(),null,4.2)
    .to(fly,{v:1,duration:4.2,ease:'power1.inOut',onUpdate(){const x=A0[0]+(B0[0]-A0[0])*fly.v,y=A0[1]+(B0[1]-A0[1])*fly.v;
      line.setAttribute('x2',x);line.setAttribute('y2',y);pl.style.left=x/16+'%';pl.style.top=y/9+'%';
      kmB.textContent=Math.round(M.km*fly.v).toLocaleString('tr-TR')}},4.4)
    .add(drop(pEN),8.6).call(()=>{snd.ding();snd.chime()},null,8.7)
    .call(()=>confetti(120,B0[0]/1600,B0[1]/900),null,8.9)
    .to(pl,{opacity:0,duration:.5},9.6)
    .to([line,R(s,'.km')],{opacity:0,duration:.6},10.6)
    .call(()=>pulse.play(),null,9)
    .add(zoom(EU,EN,2.6),10.6)
    .to(pEN,{opacity:0,duration:.4},13.2)
    .add(zoom(EN,LDN,2.4),13.4)
    .call(()=>{const W=R(s,'.ldnwrap'),A=R(s,'.larrow'),[x,y]=scr(M.ldnc);
      gsap.to(W,{opacity:1,duration:.5});
      gsap.fromTo(R(s,'.ldn-f'),{fill:'#E30A17'},{fill:'#FF8A94',duration:.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:.5});
      A.style.left=(x/16+5)+'%';A.style.top=(y/9-27)+'%';
      gsap.fromTo(A,{opacity:0,x:cq(6),y:-cq(6)},{opacity:1,x:0,y:0,duration:.6,ease:'back.out(1.6)'});
      gsap.to(A,{x:-cq(1.2),y:cq(1.2),duration:.45,yoyo:true,repeat:-1,ease:'sine.inOut',delay:.6});
      confetti(90,x/1600,y/900)},null,15.9)}
  // Tek ek adım: uçuşu başlat (ileri tuşu ya da ekrana tıklama)
  // Ekrana tıklamak (fare) uçuşu başlatır: kabuğa ileri adımı olarak iletilir
  tiklaBaslat(){return this.storyStep<1}
  onStep(){const s=this.el;
    gsap.to(RA(s,'.tword span'),{y:-cq(40),opacity:0,rotation:()=>gsap.utils.random(-40,40),duration:.6,ease:'power2.in',stagger:.04,overwrite:true});
    gsap.to(R(s,'.tflag'),{opacity:0,y:-cq(4),duration:.4,overwrite:true});
    gsap.to(R(s,'.introbg'),{scale:1.35,duration:1.2,ease:'power2.in',overwrite:true});
    gsap.to(R(s,'.intro'),{autoAlpha:0,duration:.8,delay:.5,onComplete:()=>this.tl.play(0)})}
}
function Harita(props){return h(Slayt,{...props,html,Sahne:MapScene})}
EKRANLAR[1]=Harita;
})();
