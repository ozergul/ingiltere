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
  <svg class="balloon b1" viewBox="0 0 100 160" style="position:absolute;left:10%;top:30%;width:5.5cqw;overflow:visible"><defs><clipPath id="bcb1"><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z"/></clipPath></defs><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="#C8102E"/><g clip-path="url(#bcb1)"><path d="M30 6 Q6 50 38 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M40 6 Q28 50 44 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M50 6 Q50 50 50 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M60 6 Q72 50 56 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M70 6 Q94 50 62 96" stroke="#fff" stroke-width="9" fill="none"/></g><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/><path d="M43 108 L40 128 M57 108 L60 128" stroke="#6b4f2a" stroke-width="2"/><rect x="38" y="127" width="24" height="18" rx="3" fill="#A0522D"/><ellipse cx="30" cy="34" rx="8" ry="14" fill="#fff" opacity=".35" transform="rotate(20 30 34)"/></svg><svg class="balloon b2" viewBox="0 0 100 160" style="position:absolute;left:80%;top:12%;width:4.2cqw;overflow:visible"><defs><clipPath id="bcb2"><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z"/></clipPath></defs><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="#fff"/><g clip-path="url(#bcb2)"><path d="M30 6 Q6 50 38 96" stroke="#C8102E" stroke-width="9" fill="none"/><path d="M40 6 Q28 50 44 96" stroke="#C8102E" stroke-width="9" fill="none"/><path d="M50 6 Q50 50 50 96" stroke="#C8102E" stroke-width="9" fill="none"/><path d="M60 6 Q72 50 56 96" stroke="#C8102E" stroke-width="9" fill="none"/><path d="M70 6 Q94 50 62 96" stroke="#C8102E" stroke-width="9" fill="none"/></g><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/><path d="M43 108 L40 128 M57 108 L60 128" stroke="#6b4f2a" stroke-width="2"/><rect x="38" y="127" width="24" height="18" rx="3" fill="#A0522D"/><ellipse cx="30" cy="34" rx="8" ry="14" fill="#fff" opacity=".35" transform="rotate(20 30 34)"/></svg><svg class="balloon b3" viewBox="0 0 100 160" style="position:absolute;left:62%;top:48%;width:3.4cqw;overflow:visible"><defs><clipPath id="bcb3"><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z"/></clipPath></defs><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="#1D4E89"/><g clip-path="url(#bcb3)"><path d="M30 6 Q6 50 38 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M40 6 Q28 50 44 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M50 6 Q50 50 50 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M60 6 Q72 50 56 96" stroke="#fff" stroke-width="9" fill="none"/><path d="M70 6 Q94 50 62 96" stroke="#fff" stroke-width="9" fill="none"/></g><path d="M50 2 C80 2 98 26 98 52 C98 80 70 96 58 108 L42 108 C30 96 2 80 2 52 C2 26 20 2 50 2Z" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/><path d="M43 108 L40 128 M57 108 L60 128" stroke="#6b4f2a" stroke-width="2"/><rect x="38" y="127" width="24" height="18" rx="3" fill="#A0522D"/><ellipse cx="30" cy="34" rx="8" ry="14" fill="#fff" opacity=".35" transform="rotate(20 30 34)"/></svg>
  <img class="shadow fguard fg1" src="canva/guard.png" alt="" style="width:7.5cqw;left:6%;bottom:3%">
  <img class="shadow fguard fg2" src="canva/guard.png" alt="" style="width:7.5cqw;left:84%;bottom:3%">
  <div class="floaters abs" style="inset:0;pointer-events:none"></div>
  <div class="wflag" style="left:25%;top:14%;width:50cqw;height:30cqw"></div>
</section>`;
class FlagScene extends Scene{
  static id='s-flag';
  onEnter(){const s=this.el,snd=this.snd;this.clouds();const w=R(s,'.wflag'),st=RA(s,'.wflag i'),N=st.length;
   gsap.to(R(s,'.rays'),{rotation:360,svgOrigin:'800 330',duration:90,ease:'none',repeat:-1});
   RA(s,'.balloon').forEach((b,k)=>{gsap.fromTo(b,{y:cq(40)},{y:-cq(60),duration:28+k*6,ease:'none',repeat:-1,delay:-k*9});
     gsap.to(b,{x:cq(2),rotation:4,duration:2.2+k*.4,ease:'sine.inOut',yoyo:true,repeat:-1})});
   gsap.fromTo(RA(s,'.fguard'),{y:cq(20),opacity:0},{y:0,opacity:1,duration:.9,ease:'back.out(1.6)',stagger:.2,delay:.3});
   gsap.to(RA(s,'.fguard'),{y:-cq(1.2),rotation:(i)=>i?-4:4,transformOrigin:'50% 100%',duration:.45,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.22,delay:1.3});
   this.later(1.6,()=>{confetti(140,.35,.25);confetti(140,.65,.25);snd.pop()});
   this.later(.4,()=>snd.fanfare());
   const fl=R(s,'.floaters');fl.innerHTML='';
   for(let k=0;k<16;k++){const d=document.createElement('i');const c=k%2?'#C8102E':'#fff';
     d.textContent='★';d.style.cssText=`position:absolute;left:${gsap.utils.random(3,97)}%;top:105%;font-style:normal;font-size:${gsap.utils.random(1.2,2.4)}cqw;color:${c};text-shadow:0 0 .4cqw rgba(0,0,0,.15)`;fl.appendChild(d);
     gsap.to(d,{top:'-8%',rotation:gsap.utils.random(-180,180),x:cq(gsap.utils.random(-4,4)),duration:gsap.utils.random(9,15),ease:'none',repeat:-1,delay:-gsap.utils.random(0,15)})}
   gsap.fromTo(w,{y:cq(30),opacity:0},{y:0,opacity:1,duration:1.6,ease:'power2.out'});
   st.forEach((el,i)=>{const a=cq(1.6)*(.15+.85*i/N);gsap.fromTo(el,{y:-a,filter:'brightness(1.08)'},{y:a,filter:'brightness(.86)',duration:.75,ease:'sine.inOut',yoyo:true,repeat:-1,delay:-(i/N)*1.5})})}
  onExit(){this.$('.floaters').innerHTML=''}
}
function Bayrak(props){return h(Slayt,{...props,html,Sahne:FlagScene})}
EKRANLAR[2]=Bayrak;
})();
