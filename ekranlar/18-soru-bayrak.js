/* 18. ekran: 18. Soru Bayrak */
'use strict';
(()=>{
const html=`<section class="slide active quiz" data-backdrop="radial-gradient(#FFE08A,#FFC94D)" data-steps="1">
  <div class="scene" style="background:radial-gradient(circle at 50% 110%,#FFE9A8,#FFC94D)"></div>
  <div class="bunting"></div>
  <div class="qcard q3" style="left:4%"><svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#E30A17"/><circle cx="112" cy="100" r="50" fill="#fff"/><circle cx="125" cy="100" r="40" fill="#E30A17"/><polygon points="151.0,100.0 169.5,93.8 169.7,74.3 181.2,90.0 199.8,84.1 188.5,100.0 199.8,115.9 181.2,110.0 169.7,125.7 169.5,106.2" fill="#fff"/></svg></div>
  <div class="qcard q3 right" style="left:36%"><svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#fff" stroke="#ccc" stroke-width="4"/><rect y="80" width="300" height="40" fill="#CE1124"/><rect x="130" width="40" height="200" fill="#CE1124"/></svg></div>
  <div class="qcard q3" style="left:68%"><svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#DA291C"/><rect x="130" y="45" width="40" height="110" fill="#fff"/><rect x="95" y="80" width="110" height="40" fill="#fff"/></svg></div>
  <h1 class="baslik soru">İngiltere'nin bayrağı hangisi?</h1>
</section>`;

function SoruBayrak(props){return h(Slayt,{...props,html,Sahne:QuizScene})}
EKRANLAR[18]=SoruBayrak;
})();
