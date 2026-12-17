/* 14. ekran: 14. Soru Yemek */
'use strict';
(()=>{
const html=`<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:4%"><img src="canva/pizza.png" alt=""></div>
  <div class="qcard q3" style="left:36%"><img src="canva/simit.png" alt=""></div>
  <div class="qcard q3 right" style="left:68%"><img src="canva/fishchips.png" alt=""></div>
  <h1 class="baslik soru">Meşhur yemekleri hangisi?</h1>
</section>`;

function SoruYemek(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[14]=SoruYemek;
})();
