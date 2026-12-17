/* 8. ekran: 8. Yagmur */
'use strict';
(()=>{
const html=`<!-- 5. Yağmur ve gökkuşağı -->
<section class="slide active" id="s-rain" data-auto-photo="foto/rain.jpg" data-auto-delay="6" data-backdrop="linear-gradient(#7F8C9D,#C3CCD6 70%,#6DB844 70%)">
  <div class="scene sky-grey" style="background:linear-gradient(#7C8A9C,#C9D2DC 75%)"></div>
  <div class="scene sky-blue" style="background:linear-gradient(#5DB9F2,#D3F1FF 75%);opacity:0"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <g class="sun" opacity="0"><g class="rays" fill="#FFB703"></g><circle cx="1360" cy="170" r="85" fill="#FFD23F"/></g>
    <g class="rainbow" opacity="0" fill="none" stroke-width="34">
      <path d="M260 720 A540 540 0 0 1 1340 720" stroke="#E63946"/><path d="M294 720 A506 506 0 0 1 1306 720" stroke="#F77F00"/>
      <path d="M328 720 A472 472 0 0 1 1272 720" stroke="#FFD23F"/><path d="M362 720 A438 438 0 0 1 1238 720" stroke="#6CC24A"/>
      <path d="M396 720 A404 404 0 0 1 1204 720" stroke="#2E86C1"/><path d="M430 720 A370 370 0 0 1 1170 720" stroke="#5E4AA8"/></g>
    <rect x="0" y="700" width="1600" height="200" fill="#6DB844"/>
    <path d="M0 700 Q400 670 800 700 T1600 690 L1600 720 L0 720Z" fill="#7CC74F"/>
    <ellipse cx="300" cy="800" rx="150" ry="26" fill="#8FB8DA" opacity=".85"/><ellipse cx="1220" cy="830" rx="190" ry="30" fill="#8FB8DA" opacity=".85"/>
  </svg>
  <div class="cloud dark dl" data-cloud="#6B7889" style="top:2%;left:4%;width:30cqw"></div>
  <div class="cloud dark dr" data-cloud="#768394" style="top:10%;left:62%;width:27cqw"></div>
  <div class="rain"></div>
  <img class="shadow umbrella" data-photo="foto/rain.jpg" src="canva/umbrella.png" alt="" style="width:29cqw;left:35.5%;bottom:16%">
</section>`;
class RainScene extends Scene{
  static id='s-rain';
  setDrops(state){this.$$('.drop').forEach(d=>d.style.animationPlayState=state)}
  onEnter(){this.setDrops('running');this.snd.rainLoop();
   gsap.to(this.$('.umbrella'),{rotation:4,transformOrigin:'50% 100%',duration:1.6,ease:'sine.inOut',yoyo:true,repeat:-1});
   gsap.to(this.$$('.dark'),{x:cq(1.5),duration:3,ease:'sine.inOut',yoyo:true,repeat:-1})}
  onExit(){this.setDrops('paused')}
}
function Yagmur(props){return h(Slayt,{...props,html,Sahne:RainScene})}
EKRANLAR[8]=Yagmur;
})();
