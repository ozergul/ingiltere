/* 9. ekran: 9. Cay Saati */
'use strict';
(()=>{
const html=`<!-- 6. Çay saati -->
<section class="slide active" id="s-tea" data-auto-photo="foto/tea.jpg|resimler/creamtea.jpg|resimler/fish.jpg" data-auto-delay="3.5" data-auto-gap="5" data-backdrop="linear-gradient(#FFF1DC 62%,#C8102E 62%)">
  <div class="scene" style="background:repeating-linear-gradient(90deg,#FFF4E0 0 4cqw,#FCE6CC 4cqw 8cqw)"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <g transform="translate(1180 70)"><rect width="300" height="240" rx="14" fill="#8ED1FC" stroke="#8B5E3C" stroke-width="16"/>
      <line x1="150" y1="0" x2="150" y2="240" stroke="#8B5E3C" stroke-width="10"/><line x1="0" y1="120" x2="300" y2="120" stroke="#8B5E3C" stroke-width="10"/>
      <g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"><line x1="40" y1="40" x2="40" y2="70"/><line x1="100" y1="150" x2="100" y2="180"/><line x1="210" y1="50" x2="210" y2="80"/><line x1="250" y1="160" x2="250" y2="190"/></g></g>
    <path d="M0 40 Q560 150 1120 40" stroke="#666" stroke-width="4" fill="none"/>
    <g id="teaFlags"></g>
  </svg>
  <div class="abs" style="left:0;right:0;bottom:0;height:38%;background:repeating-conic-gradient(#D7263D 0 25%,#fff 0 50%) 0 0/5cqw 5cqw;box-shadow:0 -.4cqw 0 #B71C30"></div>
  <img class="shadow food f1" data-photo="foto/tea.jpg" src="canva/teacup.png" alt="" style="width:22cqw;left:9%;bottom:20%">
  <img class="shadow food f2" data-photo="resimler/creamtea.jpg" src="canva/scones.png" alt="" style="width:27cqw;left:36.5%;bottom:18%">
  <img class="shadow food f3" data-photo="resimler/fish.jpg" src="canva/fishchips.png" alt="" style="width:24cqw;left:67%;bottom:19%">
</section>`;
class TeaScene extends Scene{
  static id='s-tea';
  onEnter(){[0,.25,.5].forEach(t=>this.later(t+.5,()=>this.snd.pop()));this.later(1.6,()=>this.snd.clink());
   this.$$('.food').forEach((f,i)=>gsap.fromTo(f,{y:cq(12),opacity:0},{y:0,opacity:1,duration:.9,ease:'back.out(1.5)',delay:.25*i}));
   gsap.to(this.$$('.food'),{y:cq(-.6),duration:1.6,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1.4,stagger:.3})}
}
function CaySaati(props){return h(Slayt,{...props,html,Sahne:TeaScene})}
EKRANLAR[9]=CaySaati;
})();
