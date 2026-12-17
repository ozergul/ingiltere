/* 16. ekran: 16. Soru Saray */
'use strict';
(()=>{
const html=`<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:4%"><img src="canva/bigben.png" alt=""></div>
  <div class="qcard q3" style="left:36%"><img src="canva/towerbridge.png" alt=""></div>
  <div class="qcard q3 right" style="left:68%"><img src="canva/palace.png" alt=""></div>
  <h1 class="baslik soru">Kral nerede yaşıyor?</h1>
</section>`;

function SoruSaray(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[16]=SoruSaray;
})();
