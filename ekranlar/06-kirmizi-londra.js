/* 6. ekran: 6. Kirmizi Londra */
'use strict';
(()=>{
const html=`<!-- 3. Kırmızı Londra: otobüs, telefon kulübesi, posta kutusu, taksi -->
<section class="slide active" id="s-street" data-auto-photo="resimler/bus.jpg|resimler/phone.jpg|foto/taxi.jpg" data-auto-delay="4.5" data-auto-gap="5" data-backdrop="linear-gradient(#8FD3FF,#D9F2FF 55%,#6E7680 55%)">
  <div class="scene" style="background:linear-gradient(#7FCBF7,#DDF3FF)"></div>
  <div class="cloud" data-cloud style="top:5%;width:11cqw"></div>
  <svg class="scene" viewBox="0 0 1600 900" id="houses"></svg>
  <img class="shadow" data-photo="resimler/phone.jpg" src="canva/phonebox.png" alt="" style="width:7.4cqw;left:7%;bottom:22%">
  <img class="shadow" data-photo="foto/postbox.jpg" src="canva/postbox.png" alt="" style="width:5.2cqw;left:19%;bottom:22%">
  <img class="shadow taxi" data-photo="foto/taxi.jpg" src="canva/taxi.png" alt="" style="width:17cqw;left:-25%;bottom:15%">
  <img class="shadow bus" data-photo="resimler/bus.jpg" src="canva/bus.png" alt="" style="width:34cqw;left:-40%;bottom:4%">
</section>`;
class StreetScene extends Scene{
  static id='s-street';
  onEnter(){this.clouds();this.later(.2,()=>this.snd.horn());
   gsap.timeline().to(this.$('.bus'),{left:'37%',duration:3.2,ease:'power2.out'}).to(this.$('.bus'),{y:cq(-.35),duration:.35,ease:'sine.inOut',yoyo:true,repeat:-1});
   gsap.fromTo(this.$('.taxi'),{left:'-25%'},{left:'110%',duration:11,ease:'none',repeat:-1,delay:1.5})}
}
function KirmiziLondra(props){return h(Slayt,{...props,html,Sahne:StreetScene})}
EKRANLAR[6]=KirmiziLondra;
})();
