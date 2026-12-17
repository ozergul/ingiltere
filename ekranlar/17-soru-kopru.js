/* 17. ekran: 17. Soru Kopru */
'use strict';
(()=>{
const html=`<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:4%"><img src="canva/londoneye.png" alt=""></div>
  <div class="qcard q3 right" style="left:36%"><img src="canva/towerbridge.png" alt=""></div>
  <div class="qcard q3" style="left:68%"><img src="canva/bigben.png" alt=""></div>
  <h1 class="baslik soru">Ortası açılan köprü hangisi?</h1>
</section>`;

function SoruKopru(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[17]=SoruKopru;
})();
