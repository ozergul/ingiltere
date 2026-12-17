/* 15. ekran: 15. Soru Dil */
'use strict';
(()=>{
const html=`<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q2" style="left:12%"><svg viewBox="0 0 300 220"><path d="M30 20 H270 Q290 20 290 40 V140 Q290 160 270 160 H130 L80 205 L92 160 H30 Q10 160 10 140 V40 Q10 20 30 20Z" fill="#E30A17" stroke="#14213D" stroke-width="6"/><text x="150" y="108" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="52" fill="#fff" stroke="#14213D" stroke-width="3" paint-order="stroke">Merhaba!</text></svg></div>
  <div class="qcard q2 right" style="left:54%"><svg viewBox="0 0 300 220"><path d="M30 20 H270 Q290 20 290 40 V140 Q290 160 270 160 H130 L80 205 L92 160 H30 Q10 160 10 140 V40 Q10 20 30 20Z" fill="#1D4E89" stroke="#14213D" stroke-width="6"/><text x="150" y="108" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="52" fill="#fff" stroke="#14213D" stroke-width="3" paint-order="stroke">Hello!</text></svg></div>
  <h1 class="baslik soru">Hangi dili konuşurlar?</h1>
</section>`;

function SoruDil(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[15]=SoruDil;
})();
