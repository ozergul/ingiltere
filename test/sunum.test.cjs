// Sunum testleri: node test/sunum.test.cjs  (ya da npm test)
// Gerçek tarayıcıda (Playwright/Chromium) sunumu açar; yapı, sahne yaşam döngüsü, adımlar ve ses izolasyonunu denetler.
const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'..');

// Yerelde sunum.html + yazı.txt, yayın reposunda index.html + yazi.txt
const PAGE=process.env.PAGE||(fs.existsSync(path.join(ROOT,'sunum.html'))?'sunum.html':'index.html');
const NOTES_TXT=['yazı.txt','yazi.txt'].map(f=>path.join(ROOT,f)).find(f=>fs.existsSync(f));
const SCENE_ORDER=['MapScene','FlagScene','BigBenScene','BridgeScene','EyeScene','StreetScene','KingScene','RainScene','TeaScene','FootballScene',
  'ShakespeareScene','TunnelScene','MetroScene','QuizScene','QuizScene','QuizScene','QuizScene','QuizScene','QuizScene','ByeScene'];
// Hangi ses hangi slaytta çalabilir (1 tabanlı slayt numarası)
const SOUND_OWNER={ucak:[1,20],bigben:[3],gemi:[4],otobus:[6],yagmur:[8],duduk:[10],gol:[10],alkis:[11,14,15,16,17,18,19],tren:[12],metro:[13],mindthegap:[13]};

// ---- küçük statik sunucu (fetch ile ses yükleme file:// üzerinde çalışmaz) ----
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.mp4':'video/mp4','.txt':'text/plain; charset=utf-8'};
function serve(){return new Promise(ok=>{const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
  srv.listen(0,()=>ok(srv))})}

// Ses başlangıçlarını kaydeden enstrümantasyon: Web Audio + <audio>
function instrument(){window.__sounds=[];const cur=()=>{const d=window.__app&&window.__app.director;return d?d.i+1:0};
  const name=u=>(String(u).match(/ses\/(\w+)\.mp3/)||[])[1];
  const of=window.fetch;window.fetch=(u,...a)=>of(u,...a).then(res=>{const n=name(u);if(!n)return res;
    const ab=res.arrayBuffer.bind(res);res.arrayBuffer=()=>ab().then(b=>{window.__abName=window.__abName||new WeakMap();window.__abName.set(b,n);return b});return res});
  const od=BaseAudioContext.prototype.decodeAudioData;
  BaseAudioContext.prototype.decodeAudioData=function(ab,ok,no){const n=window.__abName&&window.__abName.get(ab);return od.call(this,ab,b=>{b.__n=n;ok&&ok(b)},no)};
  const st=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...a){if(this.buffer&&this.buffer.__n)window.__sounds.push({n:this.buffer.__n,slide:cur(),t:performance.now()});return st.apply(this,a)};
  const pl=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){const n=name(this.src);if(this.tagName==='AUDIO'&&n)window.__sounds.push({n,slide:cur(),t:performance.now(),html:1});return pl.call(this)}}

let browser,base,failures=0,passed=0;
async function test(title,fn){const pg=await browser.newPage({viewport:{width:1280,height:720}});const errors=[];
  pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await pg.addInitScript(instrument);
  try{await fn(pg,errors);assert.deepEqual(errors,[],'sayfa hatası / assert ihlali');passed++;console.log('  ✓',title)}
  catch(e){failures++;console.log('  ✗',title,'\n     ',String(e.message).split('\n').slice(0,12).join('\n      '))}
  finally{await pg.close()}}
const open=async(pg,hash='1')=>{await pg.goto('about:blank');await pg.goto(`${base}/${PAGE}#${hash}`);await pg.waitForFunction(()=>window.__app&&window.__app.director.scene)};
const state=pg=>pg.evaluate(()=>{const d=__app.director,s=d.scene;return{i:d.i,step:s.step,total:s.totalSteps,photos:s.photos.length,cls:s.constructor.name,
  seq:s.sequence.map(x=>x.photo?'photo':'story'),
  photoOpen:document.getElementById('photo').style.visibility==='visible'}});
// Kapalı slaytlardaki DOM öğelerini hedefleyen canlı tween sayısı (sızıntı)
const leaked=pg=>pg.evaluate(()=>{const act=__app.director.scene.el,out=[];
  for(const t of gsap.globalTimeline.getChildren(true,true,false)){const tg=t.targets?t.targets():[];
    for(const el of tg)if(el instanceof Element){const sl=el.closest('.slide');if(sl&&sl!==act)out.push((sl.id||'quiz')+' '+(el.className.baseVal??el.className))}}
  return out});
const children=pg=>pg.evaluate(()=>gsap.globalTimeline.getChildren(true,true,true).length);
const press=async(pg,k,n=1)=>{for(let i=0;i<n;i++)await pg.keyboard.press(k)};

(async()=>{const srv=await serve();base=`http://localhost:${srv.address().port}`;
  browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const html=fs.readFileSync(path.join(ROOT,PAGE),'utf8');

  console.log('Yapı');
  await test('her referans verilen dosya diskte var',async()=>{
    const refs=[...new Set(html.match(/(?:canva|foto|resimler|ses|lib)\/[\w.\-]+\.(?:png|jpg|jpeg|mp4|mp3|js)/g))];
    const missing=refs.filter(r=>!fs.existsSync(path.join(ROOT,r)));assert.deepEqual(missing,[])});
  await test('slaytlar, sahne sınıfları, veli notları ve yazı.txt aynı sayıda ve sırada',async pg=>{await open(pg);
    const r=await pg.evaluate(()=>({cls:__app.director.scenes.map(s=>s.constructor.name),notes:NOTES.map(n=>n.t)}));
    assert.deepEqual(r.cls,SCENE_ORDER);
    r.notes.forEach((t,i)=>assert.ok(t.startsWith(`${i+1}. `),`not ${i+1} başlığı: ${t}`));
    const txt=fs.readFileSync(NOTES_TXT,'utf8');const heads=[...txt.matchAll(/━+\n(\d+)(?:-(\d+))?\. /g)].flatMap(m=>{const a=+m[1],b=+(m[2]||m[1]);return Array.from({length:b-a+1},(_,k)=>a+k)});
    assert.deepEqual(heads,Array.from({length:SCENE_ORDER.length},(_,k)=>k+1),'yazı.txt başlık numaraları')});
  await test('her quiz slaytında tam bir doğru cevap var',async pg=>{await open(pg);
    const r=await pg.evaluate(()=>[...document.querySelectorAll('.slide.quiz')].map(q=>q.querySelectorAll('.qcard.right').length));
    assert.deepEqual(r,[1,1,1,1,1,1])});
  await test('Manş Tüneli: harita sayacı 50 ve 38 km\'ye ulaşır, 2 adım kendi katmanını açar, fotoğraf yok',async pg=>{await open(pg,'12');
    await pg.waitForTimeout(12000);
    assert.deepEqual(await pg.evaluate(()=>[...document.querySelectorAll('#s-tunnel .tv-map .chip b')].map(b=>b.textContent)),['50','38']);
    const on=()=>pg.evaluate(()=>[...document.querySelectorAll('#s-tunnel .tv.on')].map(x=>x.className.replace('tv ','').replace(' on','')));
    assert.deepEqual(await on(),['tv-map']);assert.equal((await state(pg)).total,2);
    for(const name of ['tv-side','tv-front']){await press(pg,'ArrowRight');await pg.waitForTimeout(300);assert.deepEqual(await on(),[name]);assert.equal((await state(pg)).photoOpen,false)}
    await press(pg,'ArrowLeft');assert.equal((await state(pg)).step,0,'hikâye adımından geri: slayt baştan');assert.deepEqual(await on(),['tv-map']);
    await press(pg,'ArrowRight');await pg.waitForTimeout(2600);
    assert.equal(await pg.evaluate(()=>document.querySelector('#s-tunnel .sdepth b').textContent),'75');
    await press(pg,'ArrowRight',2);assert.equal((await state(pg)).i,12,'2 adımdan sonra metroya geçmeli')});
  await test('Metro: tren gelir, 1. adımda "Mind the gap" çalar, 2. adımda tren gider',async pg=>{await open(pg,'13');await pg.mouse.click(5,5);
    await pg.waitForTimeout(7000);
    const x=()=>pg.evaluate(()=>{const r=document.querySelector('#s-metro .mtrain').getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect();return (r.left-s.left)/s.width});
    const x0=await x();assert.ok(x0>.2&&x0<.3,`tren perona durmalı (${x0})`);
    await press(pg,'ArrowRight');await pg.waitForTimeout(600);
    assert.ok((await pg.evaluate(()=>__sounds)).some(z=>z.n==='mindthegap'),'Mind the gap çalmadı');
    await press(pg,'ArrowRight');await pg.waitForTimeout(6000);assert.ok(await x()>1,'tren gitmedi')});

  console.log('Sahneler');
  await test('her slayt doğrudan açılır, doğru sahne sınıfı aktif, sayfa hatası yok',async(pg,errors)=>{
    for(let i=1;i<=SCENE_ORDER.length;i++){await open(pg,String(i));await pg.waitForTimeout(250);const s=await state(pg);
      assert.equal(s.i,i-1);assert.equal(s.cls,SCENE_ORDER[i-1]);assert.equal(s.step,0)}});
  await test('ileri/geri adımları: önce fotoğraflar, sonra ek adımlar, sonra sonraki slayt',async pg=>{await open(pg);
    for(let i=0;i<SCENE_ORDER.length;i++){let s=await state(pg);assert.equal(s.i,i);assert.equal(s.step,0);
      assert.equal(s.seq.length,s.total);
      for(let k=1;k<=s.total;k++){await press(pg,'ArrowRight');const t=await state(pg);assert.equal(t.i,i);assert.equal(t.step,k);assert.equal(t.photoOpen,s.seq[k-1]==='photo',`slayt ${i+1} adım ${k} foto`)}
      // son adım fotoğrafsa geri tuşu bir önceki adıma döner ve fotoğraf durumu ona uyar
      if(s.seq[s.total-1]==='photo'){await press(pg,'ArrowLeft');const t=await state(pg);assert.equal(t.i,i);assert.equal(t.step,s.total-1);assert.equal(t.photoOpen,s.seq[s.total-2]==='photo',`slayt ${i+1} geri`);await press(pg,'ArrowRight')}
      await press(pg,'ArrowRight')}
    const s=await state(pg);assert.equal(s.i,SCENE_ORDER.length-1,'son slaytta kalmalı');
    await press(pg,'ArrowRight');assert.equal((await state(pg)).i,SCENE_ORDER.length-1);
    await press(pg,'Home');await press(pg,'ArrowLeft');assert.equal((await state(pg)).i,0)});
  await test('kapanan slayttan hiçbir animasyon kalmaz (tween sızıntısı yok)',async pg=>{await open(pg);
    await pg.mouse.click(640,360);await pg.waitForTimeout(300);
    for(let i=0;i<SCENE_ORDER.length+2;i++){await press(pg,'End');await pg.waitForTimeout(120);await press(pg,'Home');await pg.waitForTimeout(120)}
    for(let i=0;i<60;i++){await press(pg,i%5===4?'ArrowLeft':'ArrowRight');await pg.waitForTimeout(90);assert.deepEqual(await leaked(pg),[],`adım ${i}`)}});
  await test('slaytlar arasında dolaşmak global zaman çizelgesini büyütmez',async pg=>{
    await open(pg,'12');await pg.waitForTimeout(800);const fresh=await children(pg);
    for(let i=0;i<3;i++){await press(pg,'Home');await pg.mouse.click(640,360);for(let k=0;k<45;k++){await press(pg,'ArrowRight');await pg.waitForTimeout(40)}}
    await pg.evaluate(()=>__app.director.show(11));await pg.waitForTimeout(800);
    const after=await children(pg);assert.ok(Math.abs(after-fresh)<=2,`taze: ${fresh}, dolaşınca: ${after}`)});
  await test('runtime assert\'leri devrede: kapalı sahne çağrıları hata fırlatır',async(pg,errors)=>{await open(pg);
    const r=await pg.evaluate(()=>{const d=__app.director,other=d.scenes[5],out=[];
      for(const f of [()=>other.exit(),()=>other.advance(),()=>other.run(()=>{}),()=>d.scene.enter(__app.sounds.scene())]){try{f();out.push('fırlatmadı')}catch(e){out.push(e.message.startsWith('ASSERT')?'ok':e.message)}}
      return out});
    assert.deepEqual(r,['ok','ok','ok','ok']);
    // bu testte bilerek tetiklenen assert'ler konsola yazılır; başka hata olmamalı
    assert.ok(errors.every(e=>e.includes('ASSERT:')));errors.length=0});

  console.log('Ses');
  await test('rastgele hızlı gezinmede her ses yalnızca kendi slaytında başlar, önceki sahnenin sesi kalmaz',async pg=>{await open(pg);
    await pg.mouse.click(640,360);await pg.waitForTimeout(1200);
    let seed=11;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
    for(let i=0;i<160;i++){const k=rnd();await press(pg,k<.8?'ArrowRight':k<.95?'ArrowLeft':'Home');await pg.waitForTimeout(80+rnd()*1400);
      const live=await pg.evaluate(()=>[...__app.sounds.live].filter(h=>h.scope!==__app.sounds.id).map(h=>h.name));
      assert.deepEqual(live,[],`adım ${i}: önceki sahneden çalan ses`);
      if(i%10===0)await pg.mouse.click(640,360)}
    await pg.waitForTimeout(6000);
    const log=await pg.evaluate(()=>__sounds);
    const OWN=SOUND_OWNER;const bad=log.filter(x=>OWN[x.n]&&!OWN[x.n].includes(x.slide));
    assert.ok(log.length>=10,`yeterli ses çalmadı (${log.length})`);
    assert.deepEqual(bad,[])},);
  await test('haritada uçuşu başlatıp hemen çıkınca uçak sesi başka slaytta çalmaz',async pg=>{await open(pg);
    for(const wait of [50,300,900,1500,3000,4400]){await press(pg,'Home');await pg.mouse.click(640,360);await pg.waitForTimeout(wait);await press(pg,'ArrowRight');await press(pg,'ArrowRight')}
    await pg.waitForTimeout(12000);
    const bad=(await pg.evaluate(()=>__sounds)).filter(x=>x.n==='ucak'&&x.slide!==1);assert.deepEqual(bad,[])});

  await browser.close();srv.close();
  console.log(`\n${passed} geçti, ${failures} kaldı`);process.exit(failures?1:0)})();
