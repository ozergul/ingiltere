/* Uygulama: hangi ekranın, hangi adımın açık olduğunu yönetir. Adres: index.html?s=3 (3. ekran), ?s=3&a=2 (2. adım).
   Sayfa hiç yenilenmez; ekran değişince yalnızca React bileşeni değişir, tam ekran açık kalır. */
'use strict';
const TOPLAM=EKRANLAR.length-1;
for(let i=1;i<=TOPLAM;i++)assert(typeof EKRANLAR[i]==='function',`${i}. ekran bileşeni yok`);
assert(typeof NOTES==='undefined'||NOTES.length===TOPLAM,'veli notu sayısı ekran sayısına eşit değil');
const notesEl=document.getElementById('notes'),backdrop=document.getElementById('backdrop');
// eski adresler: index.html#12, index-12.html → ?s=12
(function(){const m=location.hash.match(/^#(\d+)(?:\.(\d+))?$/);if(m&&!location.search){history.replaceState(null,'','?s='+m[1]+(m[2]?'&a='+m[2]:''))}})();
const q=new URLSearchParams(location.search);
const durum={n:Math.min(TOPLAM,Math.max(1,parseInt(q.get('s'))||1)),step:0,seq:[],sahne:null,bekleyen:parseInt(q.get('a'))||0};
let yenile=null; // React'e "ekranı değiştir/baştan aç" demek için
function adresYaz(){const u='?s='+durum.n+(durum.step?'&a='+durum.step:'');history.replaceState(null,'',u)}
function ekranaGit(n,bastan=false){if(n<1||n>TOPLAM)return;hidePhoto();durum.n=n;durum.step=0;durum.seq=[];durum.sahne=null;yenile(n,bastan)}
function next(){const d=durum;if(!d.sahne){d.bekleyen++;return}
  if(d.step>=d.seq.length){ekranaGit(d.n+1);return}
  d.step++;const it=d.seq[d.step-1];
  if(it.photo)showPhoto(it.photo);else{hidePhoto();d.sahne.step(it.story)}
  adresYaz()}
function prev(){const d=durum;if(!d.sahne)return;
  if(d.step===0){ekranaGit(d.n-1);return}
  if(d.seq[d.step-1].story){ekranaGit(d.n,true);return}
  d.step--;const it=d.step?d.seq[d.step-1]:null;if(it&&it.photo)showPhoto(it.photo);else hidePhoto();
  adresYaz()}
function hazir(sahne){const d=durum;d.sahne=sahne;d.seq=sahne.sequence;d.step=0;
  backdrop.style.background=sahne.el.dataset.backdrop||'#1d3b5c';
  preload(d.seq.filter(x=>x.photo).map(x=>x.photo));
  if(typeof NOTES!=='undefined'){const t=NOTES[d.n-1];notesEl.innerHTML=`<h3><span>📝 ${t.t}</span></h3><ul>${t.l.map(x=>`<li>${x}</li>`).join('')}</ul>`}
  adresYaz();const k=Math.min(d.bekleyen,d.seq.length);d.bekleyen=0;for(let i=0;i<k;i++)next()}

/* ---- tam ekran butonu (1. ekranda) ---- */
const tamMi=()=>document.fullscreenElement||document.webkitFullscreenElement;
function TamEkranButonu(){
  const [tam,setTam]=React.useState(!!tamMi());
  React.useEffect(()=>{const f=()=>setTam(!!tamMi());document.addEventListener('fullscreenchange',f);document.addEventListener('webkitfullscreenchange',f);
    return ()=>{document.removeEventListener('fullscreenchange',f);document.removeEventListener('webkitfullscreenchange',f)}},[]);
  if(tam||!(document.fullscreenEnabled||document.webkitFullscreenEnabled))return null;
  const ac=e=>{e.stopPropagation();const el=document.documentElement;(el.requestFullscreen||el.webkitRequestFullscreen).call(el)};
  return h('button',{id:'tamEkran',title:'Tam ekran','aria-label':'Tam ekran',onClick:ac,onPointerDown:e=>e.stopPropagation()},
    h('svg',{viewBox:'0 0 100 100'},h('circle',{cx:50,cy:50,r:48,fill:'#14213D'}),
      h('path',{d:'M28 42V28h14M72 42V28H58M28 58v14h14M72 58v14H58',stroke:'#fff',strokeWidth:9,fill:'none',strokeLinecap:'round',strokeLinejoin:'round'})))}

function Uygulama(){
  const [ekran,setEkran]=React.useState({n:durum.n,surum:0});
  React.useLayoutEffect(()=>{yenile=(n,bastan)=>setEkran(e=>({n,surum:bastan||n===e.n?e.surum+1:e.surum}))},[]);
  const snd=React.useMemo(()=>sounds.scene(),[ekran.n,ekran.surum]);
  const Ekran=EKRANLAR[ekran.n];
  return h(React.Fragment,null,
    h(Ekran,{key:ekran.n+'-'+ekran.surum,snd,onHazir:hazir}),
    ekran.n===1&&h(TamEkranButonu))}
ReactDOM.createRoot(document.getElementById('uygulama')).render(h(Uygulama));

/* ---- girdiler ---- */
addEventListener('pointerdown',()=>sounds.unlock(),true);addEventListener('touchend',()=>sounds.unlock(),true);addEventListener('keydown',()=>sounds.unlock(),true);
addEventListener('keydown',e=>{const k=e.key;
  if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();next()}
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();ekranaGit(1)}else if(k==='End'){e.preventDefault();ekranaGit(TOPLAM)}});
// Fare/dokunma: resme tıklayınca kendi gerçek fotoğrafı; dokunmatikte sağ taraf ileri, sol taraf geri, kaydırma
let lastPtr='mouse',sw=null,swUsed=false;
stage.addEventListener('pointerdown',e=>{lastPtr=e.pointerType;if(e.pointerType!=='mouse')document.body.classList.add('touch');sw={x:e.clientX,y:e.clientY,t:Date.now()};swUsed=false});
stage.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-sw.t<800){swUsed=true;dx<0?next():prev()}sw=null});
stage.addEventListener('click',e=>{const s=durum.sahne;if(!s||e.target.closest('#notes,#tamEkran'))return;if(swUsed){swUsed=false;return}
  if(lastPtr!=='mouse'){e.clientX>innerWidth*.35?next():prev();return}
  if(s.tiklaBaslat&&s.tiklaBaslat()){next();return}
  const t=e.target.closest('[data-photo]');if(t)showPhoto(t.dataset.photo)});
// Fotoğraf açıkken: fareyle tıklamak kapatır; dokunmatikte sağ taraf ileri, sol geri
photo.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')e.clientX>innerWidth*.35?next():prev();else hidePhoto()});
document.getElementById('rotate').addEventListener('click',()=>document.body.classList.add('rot-ok'));
if(typeof NOTES!=='undefined')document.getElementById('printNotes').innerHTML='<h1>İngiltere Gezisi – Veli Notları</h1>'+NOTES.map(n=>`<section><h2>${n.t}</h2><ul>${n.l.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('');
window.__app={durum,next,prev,ekranaGit,sounds};
