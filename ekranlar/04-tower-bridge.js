/* 4. ekran: 4. Tower Bridge */
'use strict';
(()=>{
const html=`<!-- 3. Tower Bridge -->
<section class="slide active river" id="s-bridge" data-auto-photo="resimler/bridge.jpg|foto/towerbridge-fb.mp4" data-auto-gap="5" data-backdrop="linear-gradient(#6EC6F5,#CBEFFF 70%,#3D8FCB 70%)">
  <div class="scene" style="background:linear-gradient(#6EC6F5,#D5F1FF 72%)"></div>
  <div class="cloud" data-cloud style="top:6%;width:12cqw"></div>
  <div class="cloud" data-cloud style="top:16%;width:8cqw"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <g fill="#A9D3EC"><rect x="300" y="520" width="70" height="120" rx="6"/><rect x="380" y="480" width="50" height="160" rx="6"/><rect x="440" y="540" width="80" height="100" rx="6"/>
      <rect x="1080" y="500" width="60" height="140" rx="6"/><rect x="1150" y="540" width="70" height="100" rx="6"/><path d="M560 640 L560 560 Q600 500 640 560 L640 640Z"/></g>
    <rect x="0" y="632" width="1600" height="16" fill="#B7AE9C"/>
    <rect x="0" y="646" width="1600" height="130" fill="#3D8FCB"/>
    <g class="ripples" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"><path d="M90 690 h70"/><path d="M420 740 h90"/><path d="M780 700 h60"/><path d="M1120 750 h80"/><path d="M1400 700 h70"/><path d="M250 760 h50"/></g>
    <rect x="0" y="772" width="1600" height="128" fill="#D3CAB8"/>
    <rect x="0" y="772" width="1600" height="10" fill="#B7AE9C"/>
    <line x1="0" y1="800" x2="1600" y2="800" stroke="#3E4A59" stroke-width="5"/>
  </svg>
  <img class="shadow hero" data-photo="resimler/bridge.jpg" src="canva/towerbridge.png" alt="" style="width:70cqw;left:15%;bottom:19%">
  <img class="shadow boat" src="canva/boat.png" alt="" style="width:15cqw;left:-20%;bottom:15.5%">
  <h1 class="baslik" style="left:50%;top:3%;translate:-50% 0">TOWER BRIDGE</h1>
</section>`;
class BridgeScene extends RiverScene{
  static id='s-bridge';
  onEnter(){super.onEnter();const b=this.$('.boat');
   gsap.fromTo(b,{left:'-20%'},{left:'105%',duration:20,ease:'none',repeat:-1});
   gsap.to(b,{y:cq(-.4),rotation:1.2,duration:1.1,ease:'sine.inOut',yoyo:true,repeat:-1});
   this.later(1.5,()=>this.snd.boat());
   gsap.to(this.hero,{y:cq(-.4),duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.1})}
}
function TowerBridge(props){return h(Slayt,{...props,html,Sahne:BridgeScene})}
EKRANLAR[4]=TowerBridge;
})();
