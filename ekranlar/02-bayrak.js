/* 2. ekran: 2. Bayrak */
'use strict';
(()=>{
const html=`<!-- Bayrak: İngiltere bayrağı dalgalanıyor -->
<section class="slide active" id="s-flag" data-backdrop="linear-gradient(#2E9BEA,#BFE8FF 70%,#6DB844 70%)">
  <div class="scene" style="background:radial-gradient(circle at 50% 37%,#E8F7FF 0%,#9AD7FB 30%,#3FA4EE 70%,#2B8FDD 100%)"></div>
  <svg class="scene" viewBox="0 0 1600 900"><g class="rays" fill="#fff" opacity=".18"><path d="M800 330 L2200 330 L2152 692Z"/><path d="M800 330 L2012 1030 L1790 1320Z"/><path d="M800 330 L1500 1542 L1162 1682Z"/><path d="M800 330 L800 1730 L438 1682Z"/><path d="M800 330 L100 1542 L-190 1320Z"/><path d="M800 330 L-412 1030 L-552 692Z"/><path d="M800 330 L-600 330 L-552 -32Z"/><path d="M800 330 L-412 -370 L-190 -660Z"/><path d="M800 330 L100 -882 L438 -1022Z"/><path d="M800 330 L800 -1070 L1162 -1022Z"/><path d="M800 330 L1500 -882 L1790 -660Z"/><path d="M800 330 L2012 -370 L2152 -32Z"/></g></svg>
  <div class="cloud" data-cloud style="top:9%;width:11cqw"></div>
  <div class="cloud" data-cloud style="top:24%;width:7cqw"></div>
  <div class="bunting"></div>
  <img src="canva/bigben.png" alt="" style="width:4.2cqw;left:8%;bottom:24%;filter:brightness(0) invert(1) opacity(.55)">
  <img src="canva/towerbridge.png" alt="" style="width:24cqw;left:68%;bottom:23.5%;filter:brightness(0) invert(1) opacity(.5)">
  <img src="canva/londoneye.png" alt="" style="width:13cqw;left:85%;bottom:24%;filter:brightness(0) invert(1) opacity(.45)">
  <svg class="scene" viewBox="0 0 1600 900">
    <path d="M0 700 Q300 650 650 690 T1250 670 T1600 680 L1600 900 L0 900Z" fill="#8ED25E"/>
    <g fill="#4E9A35"><circle cx="60" cy="742" r="34"/><circle cx="120" cy="736" r="40"/><circle cx="1480" cy="728" r="40"/><circle cx="1545" cy="734" r="34"/><circle cx="300" cy="770" r="26"/><circle cx="1260" cy="762" r="28"/></g>
    <path d="M0 760 Q400 700 800 745 T1600 730 L1600 900 L0 900Z" fill="#74C44A"/>
    <path d="M0 815 Q500 775 1000 810 T1600 795 L1600 900 L0 900Z" fill="#5FB23B"/>
    <g fill="#fff"><circle cx="180" cy="840" r="7"/><circle cx="260" cy="868" r="6"/><circle cx="1350" cy="850" r="7"/><circle cx="1450" cy="872" r="6"/><circle cx="1120" cy="878" r="6"/></g>
    <g fill="#FFD23F"><circle cx="180" cy="840" r="3"/><circle cx="260" cy="868" r="2.5"/><circle cx="1350" cy="850" r="3"/><circle cx="1450" cy="872" r="2.5"/><circle cx="1120" cy="878" r="2.5"/></g>
    <ellipse cx="394" cy="795" rx="70" ry="16" fill="#4E9A35"/>
    <rect x="386" y="110" width="16" height="685" rx="8" fill="#9AA5B1"/><rect x="392" y="110" width="4" height="685" fill="#fff" opacity=".45"/>
    <circle cx="394" cy="104" r="18" fill="#FFC93C"/><circle cx="388" cy="98" r="6" fill="#fff" opacity=".7"/>
  </svg>
  <div class="wflag" style="left:25%;top:14%;width:50cqw;height:30cqw"></div>
</section>`;
class FlagScene extends Scene{
  static id='s-flag';
  // Ekranda yalnızca bayrak dalgalanır
  onEnter(){const s=this.el,w=R(s,'.wflag'),st=RA(s,'.wflag i'),N=st.length;
   gsap.fromTo(w,{y:cq(30),opacity:0},{y:0,opacity:1,duration:1.6,ease:'power2.out'});
   st.forEach((el,i)=>{const a=cq(1.6)*(.15+.85*i/N);gsap.fromTo(el,{y:-a,filter:'brightness(1.08)'},{y:a,filter:'brightness(.86)',duration:.75,ease:'sine.inOut',yoyo:true,repeat:-1,delay:-(i/N)*1.5})})}
}
function Bayrak(props){return h(Slayt,{...props,html,Sahne:FlagScene})}
EKRANLAR[2]=Bayrak;
})();
