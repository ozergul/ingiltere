/* 10. ekran: 10. Futbol */
'use strict';
(()=>{
const html=`<!-- 7. Futbol İngiltere'de doğdu -->
<section class="slide active" id="s-football" data-auto-photo="foto/england-team-2026.jpg" data-auto-delay="5" data-backdrop="linear-gradient(#7CCBF7,#D6F2FF 45%,#4FA83A 45%)">
  <div class="scene" style="background:linear-gradient(#78C9F6,#DDF4FF 60%)"></div>
  <div class="cloud" data-cloud style="top:6%;width:11cqw"></div>
  <svg class="scene" viewBox="0 0 1600 900">
    <defs><pattern id="net" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 0 L26 26 M26 0 L0 26" stroke="#fff" stroke-width="2" opacity=".8"/></pattern></defs>
    <rect x="0" y="330" width="1600" height="90" fill="#8A97A8"/>
    <g fill="#C8102E"><rect x="0" y="330" width="1600" height="14"/></g>
        <g id="pitch"></g>
    <path d="M0 640 Q800 600 1600 640" stroke="#fff" stroke-width="8" fill="none" opacity=".85"/>
    <g class="goal"><rect x="1120" y="360" width="400" height="300" fill="url(#net)"/>
      <path d="M1120 660 L1120 360 L1520 360 L1520 660" stroke="#fff" stroke-width="22" fill="none" stroke-linejoin="round"/></g>
    <g fill="#fff"><rect x="40" y="250" width="120" height="78" stroke="#ddd" stroke-width="2"/></g>
    <rect x="40" y="275" width="120" height="26" fill="#CE1124"/><rect x="87" y="250" width="26" height="78" fill="#CE1124"/>
    <rect x="34" y="250" width="8" height="160" fill="#9AA5B1"/>
  </svg>
  <img class="shadow kicker" data-photo="foto/england-team-2026.jpg" src="canva/footballer.png" alt="" style="width:17cqw;left:2%;bottom:4%">
  <img class="shadow ball" data-photo="foto/england-team-2026.jpg" src="canva/football.png" alt="" style="width:8cqw;left:16.5%;bottom:6%">
</section>`;
class FootballScene extends Scene{
  static id='s-football';
  onEnter(){const snd=this.snd;this.clouds();let goals=0;this.later(.3,()=>snd.whistle());const b=this.$('.ball'),g=this.$('.goal'),k=this.$('.kicker');
   gsap.fromTo(k,{x:-cq(20),opacity:0},{x:0,opacity:1,duration:.8,ease:'power2.out'});
   gsap.timeline({repeat:-1,repeatDelay:1.2,delay:.8})
    .set(b,{left:'16.5%',bottom:'6%',rotation:0,scale:1,opacity:1})
    .to(k,{rotation:-9,transformOrigin:'40% 95%',duration:.35,ease:'power2.out'},0)
    .to(k,{rotation:7,duration:.15,ease:'power3.in'},.35)
    .call(()=>snd.kick(),null,.45)
    .to(b,{left:'77%',duration:1.3,ease:'power1.in'},.45)
    .to(b,{bottom:'38%',duration:.65,ease:'power2.out'},.45).to(b,{bottom:'27%',duration:.65,ease:'power2.in'},1.1)
    .to(b,{rotation:720,scale:.75,duration:1.3,ease:'none'},.45)
    .to(k,{rotation:0,duration:.4,ease:'power2.out'},.6)
    .to(g,{x:12,duration:.08,yoyo:true,repeat:5},1.75)
    .call(()=>{confetti(90,.82,.5);if(++goals<=2)snd.cheer()},null,1.75)
    .to(k,{y:-cq(5),duration:.25,ease:'power2.out',yoyo:true,repeat:3},1.8)
    .to(b,{opacity:0,duration:.3},2.8)}
}
function Futbol(props){return h(Slayt,{...props,html,Sahne:FootballScene})}
EKRANLAR[10]=Futbol;
})();
