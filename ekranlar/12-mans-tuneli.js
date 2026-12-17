/* 12. ekran: 12. Mans Tuneli */
'use strict';
(()=>{
const html=`<!-- 12. Manş Tüneli: harita, Folkestone ↔ Calais, km sayaçları -->
<section class="slide active" id="s-tunnel" data-steps="1" data-photos-last data-auto-photo="foto/mans-tuneli.mp4" data-backdrop="linear-gradient(#4FA3DB,#2F7DB8)">
  <!-- 1) Harita: Folkestone (İngiltere) ↔ Calais (Fransa) -->
  <div class="tv tv-map on">
    <svg class="scene" viewBox="0 0 1600 900">
      <defs><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6BB8E8"/><stop offset="1" stop-color="#3A8DC8"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#seaG)"/>
      <g class="tcam"><path class="land tland"/><path class="en ten"/>
        <line class="troute" stroke="#14213D" stroke-width="9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        <line class="troute2" stroke="#FFD23F" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/></g>
    </svg>
    <div class="pin tpinEN"><div class="pflag"><svg viewBox="0 0 300 200"><rect width="300" height="200" rx="10" fill="#fff" stroke="#ddd" stroke-width="4"/><rect y="80" width="300" height="40" fill="#CE1124"/><rect x="130" width="40" height="200" fill="#CE1124"/></svg></div><i></i></div>
    <div class="pin tpinFR"><div class="pflag"><svg viewBox="0 0 300 200"><rect width="100" height="200" fill="#002395"/><rect x="100" width="100" height="200" fill="#fff"/><rect x="200" width="100" height="200" fill="#ED2939"/></svg></div><i></i></div>
    <div class="chips"><div class="chip tkm"><b>0</b> km</div></div>
    <h1 class="baslik" style="right:4%;top:5%">MANŞ TÜNELİ</h1>
  </div>
  <!-- 1. adım: çizgi film, yandan bakış (uzaktan): tren denizin altındaki tünelden İngiltere'den Fransa'ya geçer -->
  <div class="tv tv-side">
    <div class="scene" style="background:linear-gradient(#7FCBF7,#DDF3FF 32%)"></div>
    <div class="cloud" data-cloud style="top:4%;width:7cqw"></div>
    <div class="cloud" data-cloud style="top:12%;width:5cqw"></div>
    <svg class="scene" viewBox="0 0 1600 900">
      <defs><linearGradient id="seaT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB0E6"/><stop offset="1" stop-color="#1E5F96"/></linearGradient></defs>
      <rect x="0" y="300" width="1600" height="210" fill="url(#seaT)"/>
      <path class="twave" d="M0 300 Q30 288 60 300 Q90 288 120 300 Q150 288 180 300 Q210 288 240 300 Q270 288 300 300 Q330 288 360 300 Q390 288 420 300 Q450 288 480 300 Q510 288 540 300 Q570 288 600 300 Q630 288 660 300 Q690 288 720 300 Q750 288 780 300 Q810 288 840 300 Q870 288 900 300 Q930 288 960 300 Q990 288 1020 300 Q1050 288 1080 300 Q1110 288 1140 300 Q1170 288 1200 300 Q1230 288 1260 300 Q1290 288 1320 300 Q1350 288 1380 300 Q1410 288 1440 300 Q1470 288 1500 300 Q1530 288 1560 300 Q1590 288 1620 300 Q1650 288 1680 300 Q1710 288 1740 300" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
      <path d="M0 498 Q400 488 800 500 T1600 496 L1600 900 L0 900Z" fill="#E6C98E"/>
      <path d="M0 522 Q500 510 1000 522 T1600 518 L1600 900 L0 900Z" fill="#B08A5E"/>
      <path d="M0 760 Q600 744 1600 770 L1600 900 L0 900Z" fill="#8B6B4A"/>
      <!-- İngiltere: beyaz kayalıklar -->
      <path d="M0 282 L290 282 Q302 290 306 320 L312 420 L316 505 L0 505Z" fill="#F4F1E8"/>
      <path d="M290 282 Q302 290 306 320 L312 420 L316 505 L302 505 L298 420 L292 320 Q290 294 280 286Z" fill="#D9D3C2"/>
      <path d="M0 276 Q150 268 294 280 L294 290 L0 290Z" fill="#6DB844"/>
      <rect x="120" y="180" width="6" height="100" fill="#9AA5B1"/><g class="sflagL"><rect x="126" y="182" width="64" height="42" fill="#fff" stroke="#ddd" stroke-width="2"/><rect x="126" y="197" width="64" height="11" fill="#CE1124"/><rect x="152" y="182" width="11" height="42" fill="#CE1124"/></g>
      <!-- Fransa: yeşil kıyı -->
      <path d="M1600 282 L1310 282 Q1298 290 1294 320 L1288 420 L1284 505 L1600 505Z" fill="#7CC74F"/>
      <path d="M1310 282 Q1298 290 1294 320 L1288 420 L1284 505 L1298 505 L1302 420 L1308 320 Q1310 294 1320 286Z" fill="#5FAE3A"/>
      <rect x="1474" y="180" width="6" height="102" fill="#9AA5B1"/><g class="sflagR"><rect x="1410" y="182" width="21" height="42" fill="#002395"/><rect x="1431" y="182" width="22" height="42" fill="#fff"/><rect x="1453" y="182" width="21" height="42" fill="#ED2939"/></g>
      <!-- tünel -->
      <path d="M-120 282 C-35 282 220 592 305 592 L1295 592 C1380 592 1635 282 1720 282" stroke="#C9CFD6" stroke-width="88" fill="none" stroke-linejoin="round"/>
      <path class="stube" d="M-120 282 C-35 282 220 592 305 592 L1295 592 C1380 592 1635 282 1720 282" stroke="#3E4652" stroke-width="74" fill="none" stroke-linejoin="round"/>
      <g><circle cx="360" cy="568" r="4" fill="#FFE58A"/><circle cx="420" cy="568" r="4" fill="#FFE58A"/><circle cx="480" cy="568" r="4" fill="#FFE58A"/><circle cx="540" cy="568" r="4" fill="#FFE58A"/><circle cx="600" cy="568" r="4" fill="#FFE58A"/><circle cx="660" cy="568" r="4" fill="#FFE58A"/><circle cx="720" cy="568" r="4" fill="#FFE58A"/><circle cx="780" cy="568" r="4" fill="#FFE58A"/><circle cx="840" cy="568" r="4" fill="#FFE58A"/><circle cx="900" cy="568" r="4" fill="#FFE58A"/><circle cx="960" cy="568" r="4" fill="#FFE58A"/><circle cx="1020" cy="568" r="4" fill="#FFE58A"/><circle cx="1080" cy="568" r="4" fill="#FFE58A"/><circle cx="1140" cy="568" r="4" fill="#FFE58A"/><circle cx="1200" cy="568" r="4" fill="#FFE58A"/></g>
    </svg>
    <div class="fish" style="left:34%;top:42%;width:4.2cqw"><svg viewBox="0 0 100 60"><path d="M10 30 Q35 2 68 30 Q35 58 10 30Z" fill="#FF8A3D"/><path d="M66 30 L95 10 L88 30 L95 50Z" fill="#FF6A1A"/><circle cx="26" cy="26" r="5" fill="#fff"/><circle cx="25" cy="26" r="2.6" fill="#14213D"/></svg></div>
    <div class="fish" style="left:64%;top:50%;width:3.4cqw"><svg viewBox="0 0 100 60"><path d="M10 30 Q35 2 68 30 Q35 58 10 30Z" fill="#FFD23F"/><path d="M66 30 L95 10 L88 30 L95 50Z" fill="#F2B705"/><circle cx="26" cy="26" r="5" fill="#fff"/><circle cx="25" cy="26" r="2.6" fill="#14213D"/></svg></div>
    <img class="shadow sboat" src="canva/boat.png" alt="" style="width:9cqw;left:45%;bottom:66%">
    <img class="strain" src="canva/eurostar.png" alt="" style="width:13cqw;left:0;top:0;opacity:0">
    <h1 class="baslik" style="left:50%;top:5%;translate:-50% 0">MANŞ TÜNELİ</h1>
  </div>
</section>`;
class TunnelScene extends Scene{
  static id='s-tunnel';
  // Tünel ağızları (Natural Earth Mercator, harita.js ile aynı koordinatlar): Folkestone ve Coquelles/Calais
  static FOLK=[805.096,252.4];static CAL=[807.903,253.635];
  static KM=50;
  onEnter(){this.mapIntro()}
  // Harita: İngiltere'den Manş'a yakınlaş, bayraklar düşer, çizgi çizilirken km sayılır
  mapIntro(){const M=HARITA,L=this.$('.tv-map'),cam=R(L,'.tcam'),F=TunnelScene.FOLK,C=TunnelScene.CAL;
    R(L,'.tland').setAttribute('d',M.land);R(L,'.ten').setAttribute('d',M.en);
    const mid=[(F[0]+C[0])/2,(F[1]+C[1])/2],A={cx:(M.england[0]+mid[0])/2,cy:(M.england[1]+mid[1])/2+1.5,k:11},B={cx:mid[0],cy:mid[1],k:150},V={...A};
    const scr=p=>[(p[0]-V.cx)*V.k+800,(p[1]-V.cy)*V.k+450];
    const pins=[[R(L,'.tpinEN'),F],[R(L,'.tpinFR'),C]];
    const apply=()=>{cam.setAttribute('transform',`translate(800 450) scale(${V.k}) translate(${-V.cx} ${-V.cy})`);
      pins.forEach(([el,p])=>{const [x,y]=scr(p);el.style.left=x/16+'%';el.style.top=y/9+'%'})};
    gsap.set(pins.map(x=>x[0]),{xPercent:-45,yPercent:-100,opacity:0});apply();
    const lines=RA(L,'.troute,.troute2');lines.forEach(l=>{l.setAttribute('x1',F[0]);l.setAttribute('y1',F[1]);l.setAttribute('x2',F[0]);l.setAttribute('y2',F[1])});
    const km=R(L,'.tkm b');km.textContent='0';
    const t={v:0},d={v:0},drop=el=>gsap.fromTo(el,{opacity:0,y:-cq(6)},{opacity:1,y:0,duration:.5,ease:'bounce.out'});
    gsap.timeline({delay:1.5})
     .to(t,{v:1,duration:3,ease:'power1.inOut',onUpdate(){V.cx=A.cx+(B.cx-A.cx)*t.v;V.cy=A.cy+(B.cy-A.cy)*t.v;V.k=A.k*Math.pow(B.k/A.k,t.v);apply()}})
     .add(drop(pins[0][0])).add(drop(pins[1][0]),'<')
     .to(R(L,'.tkm'),{opacity:1,duration:.4})
     .to(d,{v:1,duration:1.5,ease:'none',onUpdate(){const x=F[0]+(C[0]-F[0])*d.v,y=F[1]+(C[1]-F[1])*d.v;
        lines.forEach(l=>{l.setAttribute('x2',x);l.setAttribute('y2',y)});km.textContent=Math.round(TunnelScene.KM*d.v)}})
     .call(()=>confetti(80,.5,.45))}
  // 1. adım: haritadan çizgi filme geç; tren tünelden denizin altına iner, Fransa'da çıkar (döngü)
  onStep(k){assert(k===1,`${this.name}: bilinmeyen adım ${k}`);const L=this.$('.tv-side');
    this.$$('.tv').forEach(x=>x.classList.toggle('on',x===L));gsap.fromTo(L,{opacity:0},{opacity:1,duration:.6});
    gsap.fromTo(R(L,'.baslik'),{scale:.4,opacity:0},{scale:1,opacity:1,duration:.8,ease:'back.out(2)',delay:.3});
    const tr=R(L,'.strain'),path=R(L,'.stube'),len=path.getTotalLength();this.clouds(L);
    gsap.to(R(L,'.sboat'),{y:cq(-.5),rotation:2,duration:1.2,ease:'sine.inOut',yoyo:true,repeat:-1});
    gsap.to(R(L,'.twave'),{x:-80,duration:2.4,ease:'none',repeat:-1});
    RA(L,'.fish').forEach((f,i)=>{gsap.fromTo(f,{x:0},{x:-cq(i?30:18),duration:9+i*3,ease:'sine.inOut',yoyo:true,repeat:-1});gsap.to(f,{y:cq(.8),duration:.9+i*.2,ease:'sine.inOut',yoyo:true,repeat:-1})});
    [R(L,'.sflagL'),R(L,'.sflagR')].forEach((f,i)=>gsap.to(f,{skewY:i?-4:4,transformOrigin:i?'100% 50%':'0% 50%',duration:.8,yoyo:true,repeat:-1,ease:'sine.inOut'}));
    // tren tünel yolunu izler (SVG path üzerinde konum + eğim)
    const W=cq(13),H=W*322/1889,place=v=>{const p=path.getPointAtLength(v*len),q=path.getPointAtLength(Math.min(len,v*len+4));
      const ang=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;tr.style.left=`calc(${p.x/16}% - ${W/2}px)`;tr.style.top=`calc(${p.y/9}% - ${H/2}px)`;tr.style.transform=`rotate(${ang}deg)`};
    const o={v:0};place(0);
    gsap.timeline({delay:.5,repeat:-1,repeatDelay:.8}).set(tr,{opacity:1})
      .fromTo(o,{v:0},{v:1,duration:8,ease:'none',onUpdate(){place(o.v)}})
      .set(tr,{opacity:0})}
}
function MansTuneli(props){return h(Slayt,{...props,html,Sahne:TunnelScene})}
EKRANLAR[12]=MansTuneli;
})();
