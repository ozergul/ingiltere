/* 7. ekran: 7. Kral */
'use strict';
(()=>{
const html=`<!-- 4. Kral, saray ve muhafızlar -->
<section class="slide active" id="s-king" data-auto-photo="foto/king.jpg|resimler/palace.jpg|foto/muhafiz.jpg" data-auto-delay="3" data-auto-gap="5" data-backdrop="linear-gradient(#8ED1FC,#DDF3FF 65%,#E3D3B0 65%)">
  <div class="scene" style="background:linear-gradient(#86CEFA,#E0F5FF 70%)"></div>
  <div class="cloud" data-cloud style="top:6%;width:10cqw"></div>
  <div class="cloud" data-cloud style="top:12%;width:7cqw"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <rect x="0" y="628" width="1600" height="272" fill="#E6D6B4"/>
    <rect x="0" y="628" width="1600" height="12" fill="#CDB98F"/>
    <g fill="#5FA83E"><circle cx="60" cy="640" r="70"/><circle cx="170" cy="650" r="55"/><circle cx="1540" cy="640" r="70"/><circle cx="1430" cy="652" r="55"/></g>
  </svg>
  <img class="shadow" data-photo="resimler/palace.jpg" src="canva/palace.png" alt="" style="width:60cqw;left:20%;bottom:29%">
  <img class="shadow guard g1" data-photo="foto/muhafiz.jpg" src="canva/guard.png" alt="" style="width:8.4cqw;left:11%;bottom:4%">
  <img class="shadow guard g2" data-photo="foto/muhafiz.jpg" src="canva/guard.png" alt="" style="width:8.4cqw;left:80.6%;bottom:4%">
  <img class="shadow king" data-photo="foto/king.jpg" src="canva/king.png" alt="" style="width:20cqw;left:40%;bottom:2%">
  <h1 class="baslik" style="left:50%;top:3%;translate:-50% 0;font-size:5.2cqw">BUCKINGHAM SARAYI</h1>
</section>`;
class KingScene extends Scene{
  static id='s-king';
  onEnter(){this.clouds();
   gsap.fromTo(this.$$('.guard'),{y:0},{y:cq(-1),duration:.5,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.25});
   gsap.fromTo(this.$('.king'),{y:cq(20),opacity:0},{y:0,opacity:1,duration:1.2,ease:'back.out(1.4)'});
   gsap.to(this.$('.king'),{rotation:2,transformOrigin:'50% 100%',duration:1.4,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1.2})}
}
function Kral(props){return h(Slayt,{...props,html,Sahne:KingScene})}
EKRANLAR[7]=Kral;
})();
