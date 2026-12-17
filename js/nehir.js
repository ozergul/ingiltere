/* Big Ben, Tower Bridge, London Eye: ortak nehir kıyısı sahnesi */
class RiverScene extends Scene{
  onEnter(){this.clouds();
   const rp=this.$$('.ripples path');if(rp.length)gsap.to(rp,{x:40,duration:2.6,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.25});
   this.hero=this.$('.hero');gsap.fromTo(this.hero,{y:cq(25),opacity:0,scale:.85},{y:0,opacity:1,scale:1,duration:1.1,ease:'back.out(1.4)'})}
}
