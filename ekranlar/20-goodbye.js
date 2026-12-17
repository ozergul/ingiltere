/* 20. ekran: 20. Goodbye */
'use strict';
(()=>{
const html=`<!-- 11. Goodbye -->
<section class="slide active" id="s-bye" data-backdrop="linear-gradient(#FF8A65,#FFC48C 60%,#3B2A55 60%)">
  <div class="scene" style="background:linear-gradient(#FF7E5F 0%,#FFB88C 50%,#FFE3B3 80%)"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <circle class="sunset" cx="800" cy="640" r="150" fill="#FFE07A" opacity=".9"/>
    <path d="M0 900 L0 650 L120 650 L120 600 L200 600 L200 640 L300 640 L300 560 L360 560 L360 640 L470 640 L470 590 Q520 520 570 590 L570 640 L700 640 L700 610 L820 610 L820 660 L940 660 L940 590 L1000 590 L1000 650 L1120 650 L1120 600 L1180 600 L1180 650 L1300 650 L1300 620 L1600 620 L1600 900 Z" fill="#3B2A55"/>
  </svg>
  <img src="canva/bigben.png" alt="" style="width:7cqw;left:13%;bottom:14%;filter:brightness(0) saturate(0) opacity(.75)">
  <img src="canva/londoneye.png" alt="" style="width:20cqw;left:70%;bottom:14%;filter:brightness(0) saturate(0) opacity(.6)">
  <div class="abs" style="left:0;right:0;bottom:0;height:15%;background:#2C1F42"></div>
  <img class="shadow plane-out" src="canva/plane.png" alt="" style="width:20cqw;left:20%;top:40%">
  <div class="abs waves-emoji" style="left:0;right:0;bottom:2%;display:flex;justify-content:center;gap:8cqw;font-size:7cqw">
    <span>👋</span><span>👋</span><span>👋</span></div>
</section>`;
class ByeScene extends Scene{
  static id='s-bye';
  onEnter(){this.later(1,()=>this.snd.jet());this.later(.6,()=>this.snd.chime());
   gsap.timeline().to(this.$('.plane-out'),{left:'110%',top:'2%',scale:.5,duration:7,ease:'power1.in',delay:1});
   gsap.to(this.$$('.waves-emoji span'),{rotation:25,transformOrigin:'70% 90%',duration:.35,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.12});
   gsap.fromTo(this.$('.sunset'),{attr:{cy:600}},{attr:{cy:760},duration:10,ease:'none'});
   this.later(.6,()=>confetti(120,.5,.3))}
}
function Goodbye(props){return h(Slayt,{...props,html,Sahne:ByeScene})}
EKRANLAR[20]=Goodbye;
})();
