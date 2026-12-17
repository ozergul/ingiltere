/* 11. ekran: 11. Shakespeare */
'use strict';
(()=>{
const html=`<!-- 11. William Shakespeare: tiyatro sahnesi, perde açılır -->
<section class="slide active" id="s-shakespeare" data-auto-photo="foto/shakespeare.jpg" data-backdrop="linear-gradient(#3A0A14,#6B1424 70%,#7A4A26 70%)">
  <div class="scene" style="background:radial-gradient(ellipse at 50% 35%,#5A1A2E,#2A0A16 75%)"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <g fill="#FFD23F" class="sstars"><path d="M300 260 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3Z"/><path d="M1290 230 l8 18 20 2 -15 13 4 20 -17 -10 -17 10 4 -20 -15 -13 20 -2Z"/><path d="M1180 420 l6 13 14 2 -10 9 3 14 -13 -7 -13 7 3 -14 -10 -9 14 -2Z"/><path d="M420 450 l6 13 14 2 -10 9 3 14 -13 -7 -13 7 3 -14 -10 -9 14 -2Z"/></g>
    <rect x="0" y="700" width="1600" height="200" fill="#A86A3A"/>
    <g stroke="#7A4A26" stroke-width="4"><line x1="0" y1="700" x2="-200.0" y2="900"/><line x1="120" y1="700" x2="-50.0" y2="900"/><line x1="240" y1="700" x2="100.0" y2="900"/><line x1="360" y1="700" x2="250.0" y2="900"/><line x1="480" y1="700" x2="400.0" y2="900"/><line x1="600" y1="700" x2="550.0" y2="900"/><line x1="720" y1="700" x2="700.0" y2="900"/><line x1="840" y1="700" x2="850.0" y2="900"/><line x1="960" y1="700" x2="1000.0" y2="900"/><line x1="1080" y1="700" x2="1150.0" y2="900"/><line x1="1200" y1="700" x2="1300.0" y2="900"/><line x1="1320" y1="700" x2="1450.0" y2="900"/><line x1="1440" y1="700" x2="1600.0" y2="900"/><line x1="1560" y1="700" x2="1750.0" y2="900"/><line x1="1680" y1="700" x2="1900.0" y2="900"/></g>
    <rect x="0" y="700" width="1600" height="16" fill="#7A4A26"/>
    <rect x="0" y="820" width="1600" height="80" fill="#5C3418"/>
  </svg>
  <div class="spot"></div>
  <div class="flights"><i style="left:8%"></i><i style="left:20%"></i><i style="left:32%"></i><i style="left:44%"></i><i style="left:56%"></i><i style="left:68%"></i><i style="left:80%"></i><i style="left:92%"></i></div>
  <img class="shadow hero shk" data-photo="foto/shakespeare.jpg" src="canva/shakespeare.png" alt="" style="width:25cqw;left:37.5%;bottom:18%">
  <div class="curtain cl"></div><div class="curtain cr"></div>
  <div class="valance"><svg viewBox="0 0 1600 120" preserveAspectRatio="none"><path d="M0 0 H1600 V70 Q1550 130 1500 70 Q1450 130 1400 70 Q1350 130 1300 70 Q1250 130 1200 70 Q1150 130 1100 70 Q1050 130 1000 70 Q950 130 900 70 Q850 130 800 70 Q750 130 700 70 Q650 130 600 70 Q550 130 500 70 Q450 130 400 70 Q350 130 300 70 Q250 130 200 70 Q150 130 100 70 Q50 130 0 70 Z" fill="#B10E25"/><path d="M0 0 H1600 V22 H0Z" fill="#7A0A1A"/><path d="M0 70 Q50 130 100 70 Q150 130 200 70 Q250 130 300 70 Q350 130 400 70 Q450 130 500 70 Q550 130 600 70 Q650 130 700 70 Q750 130 800 70 Q850 130 900 70 Q950 130 1000 70 Q1050 130 1100 70 Q1150 130 1200 70 Q1250 130 1300 70 Q1350 130 1400 70 Q1450 130 1500 70 Q1550 130 1600 70" stroke="#FFC93C" stroke-width="7" fill="none"/></svg></div>
</section>`;
class ShakespeareScene extends Scene{
  static id='s-shakespeare';
  onEnter(){const cl=this.$('.cl'),cr=this.$('.cr'),h=this.$('.shk');
   gsap.set([cl,cr],{scaleX:1});gsap.set(h,{opacity:0,y:cq(10)});
   gsap.to([cl,cr],{scaleX:.2,duration:2,ease:'power2.inOut',delay:.5});
   gsap.to(this.$('.spot'),{opacity:1,duration:1,delay:1.2});
   gsap.to(h,{opacity:1,y:0,duration:1,ease:'back.out(1.5)',delay:1.5});
   gsap.to(h,{rotation:3,transformOrigin:'50% 100%',duration:1.3,ease:'sine.inOut',yoyo:true,repeat:-1,delay:2.6});
   this.later(2.4,()=>this.snd.clap());
   this.$$('.flights i').forEach(l=>gsap.to(l,{opacity:.45,duration:gsap.utils.random(.5,1),yoyo:true,repeat:-1,ease:'sine.inOut',delay:gsap.utils.random(0,1)}));
   this.$$('.sstars path').forEach(t=>gsap.to(t,{opacity:.2,scale:.7,transformOrigin:'50% 50%',duration:gsap.utils.random(.7,1.4),yoyo:true,repeat:-1,ease:'sine.inOut',delay:gsap.utils.random(0,1.5)}))}
}
function Shakespeare(props){return h(Slayt,{...props,html,Sahne:ShakespeareScene})}
EKRANLAR[11]=Shakespeare;
})();
