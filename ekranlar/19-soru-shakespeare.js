/* 19. ekran: 19. Soru Shakespeare */
'use strict';
(()=>{
const html=`<!-- 19. Hangisi? Shakespeare hangisi -->
<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:16%;width:29cqw;height:37cqw;top:20%"><img src="foto/einstein.jpg" alt="" style="max-width:90%;max-height:90%;border-radius:1cqw"></div>
  <div class="qcard q3 right" style="left:55%;width:29cqw;height:37cqw;top:20%"><img src="foto/shakespeare.jpg" alt="" style="max-width:90%;max-height:90%;border-radius:1cqw"></div>
  <h1 class="baslik soru">Shakespeare hangisi?</h1>
</section>`;

function SoruShakespeare(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[19]=SoruShakespeare;
})();
