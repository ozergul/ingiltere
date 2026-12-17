/* 13. ekran: 13. Soru Otobus */
'use strict';
(()=>{
const html=`<!-- Hangisi? (resimli sorular, 3 seçenek) -->
<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:4%"><img src="canva/bus.png" alt="" style="filter:hue-rotate(205deg) saturate(1.1)"></div>
  <div class="qcard q3 right" style="left:36%"><img src="canva/bus.png" alt=""></div>
  <div class="qcard q3" style="left:68%"><img src="canva/bus.png" alt="" style="filter:hue-rotate(48deg) saturate(1.3) brightness(1.1)"></div>
  <h1 class="baslik soru">İngiltere'deki otobüsler hangi renk?</h1>
</section>`;

function SoruOtobus(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[13]=SoruOtobus;
})();
