/* 13-19. Hangisi? soruları: ortak sahne (soru, kartların üstünde başlık olarak yazar) */
class QuizScene extends Scene{
  static matches(el){return el.classList.contains('quiz')}
  onEnter(){this.$$('.qcard').forEach((c,i)=>gsap.fromTo(c,{y:cq(20),opacity:0,rotation:(i-1)*6},{y:0,opacity:1,rotation:0,duration:.8,ease:'back.out(1.4)',delay:.18*i}));
}
  // Ek adım: doğru cevabı göster
  onStep(){const right=this.$('.qcard.right'),wrong=this.$$('.qcard:not(.right)');
   assert(right,`${this.name}: doğru cevap kartı (.qcard.right) yok`);
   right.classList.add('reveal');gsap.to(right,{scale:1.1,duration:.5,ease:'back.out(2)'});gsap.to(wrong,{opacity:.3,scale:.9,duration:.5});
   this.snd.chime();this.snd.clap();const r=right.getBoundingClientRect(),st=stage.getBoundingClientRect();confetti(180,(r.left+r.width/2-st.left)/st.width,.45)}
  onExit(){this.$$('.reveal').forEach(x=>x.classList.remove('reveal'))}
}

