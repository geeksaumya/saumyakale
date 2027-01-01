(()=>{
 if(!window.gsap||!window.ScrollTrigger||!window.SplitText)return;
 gsap.registerPlugin(ScrollTrigger,SplitText);
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const phone=matchMedia('(max-width:820px)').matches, splits=[];
  const lenis=new Lenis({autoRaf:true,duration:.85,smoothWheel:!phone,syncTouch:false,anchors:false});
  const anchorLinks=[...document.querySelectorAll('a[href^="#"]')];const navigate=e=>{const hash=e.currentTarget.getAttribute('href'),target=hash==='#top'?0:document.querySelector(hash);if(target!==null){e.preventDefault();lenis.scrollTo(target,{offset:hash==='#top'?0:-100,duration:.8,immediate:hash==='#top'});history.replaceState(null,'',hash)}};anchorLinks.forEach(a=>a.addEventListener('click',navigate));
  lenis.on('scroll',ScrollTrigger.update);
  const loader=document.querySelector('.intro-loader');let seen=true;try{seen=sessionStorage.getItem('saumya-motion-intro')==='1';sessionStorage.setItem('saumya-motion-intro','1')}catch{}
  const name=SplitText.create('.hero h1 > span,.hero h1 > i',{type:'chars',charsClass:'name-char',aria:'auto'});splits.push(name);
  const hero=gsap.timeline({defaults:{ease:'power3.out'}});
  if(!seen){gsap.set(loader,{display:'grid'});const path=loader.querySelector('path'),n=path.getTotalLength();hero.fromTo(path,{strokeDasharray:n,strokeDashoffset:n},{strokeDashoffset:0,duration:.65}).to(loader,{yPercent:-4,opacity:0,duration:.35,onComplete:()=>{loader.style.display='none'}},.65)}
  hero.from(name.chars,{yPercent:85,opacity:0,stagger:phone?.025:.035,duration:.7},seen?0:.65)
   .fromTo('.hero h1 i',{'--underline-scale':0},{'--underline-scale':1,duration:.55},'<.2')
   .from('.hero-copy > small,.hero-copy > p,.hero .links',{y:12,opacity:0,stagger:.08,duration:.55},'<.25');
  document.querySelectorAll('section h2').forEach(el=>{const split=SplitText.create(el,{type:'lines',mask:'lines',linesClass:'motion-line',autoSplit:true,onSplit:self=>gsap.from(self.lines,{yPercent:105,duration:.65,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:el,start:'top 90%',once:true}})});splits.push(split)});
  gsap.fromTo('#work',{'--work-cover':1},{'--work-cover':0,ease:'none',scrollTrigger:{trigger:'#work',start:'top 92%',end:'top 35%',scrub:.5}});
  const cards=[...document.querySelectorAll('.work-card')];
  const sizeCards=()=>cards.forEach((card,i)=>{card.classList.toggle('can-stack',!phone && card.offsetHeight<innerHeight-160);card.style.setProperty('--stack-top',(80+i*14)+'px')});
  const sizing=new ResizeObserver(sizeCards);cards.forEach(card=>sizing.observe(card));sizeCards();
  cards.forEach((card,i)=>{
   card.open=true;
   gsap.from(card,{y:phone?22:55,opacity:.3,duration:.75,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 92%',once:true}});
   if(!phone&&i<cards.length-1)gsap.to(card,{scale:.97,y:-12,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 95%',end:'top 30%',scrub:.6}});
  });
  ScrollTrigger.create({trigger:'.search-demo',start:'top 75%',once:true,onEnter:()=>document.querySelector('#run-search')?.click()});
  ScrollTrigger.create({trigger:'.chart',start:'top 75%',once:true,onEnter:()=>{const slider=document.querySelector('#week');const state={v:0};gsap.to(state,{v:5,duration:1.2,ease:'none',onUpdate:()=>{if(slider.matches(':focus'))return;slider.value=Math.round(state.v);slider.dispatchEvent(new Event('input'))}})}});
  ScrollTrigger.create({trigger:'.chat',start:'top 72%',once:true,onEnter:()=>gsap.from('.chat div p',{y:12,opacity:0,stagger:.25,duration:.5})});
  const words=SplitText.create('#about .about-copy > p',{type:'words',aria:'auto'});splits.push(words);
  gsap.fromTo(words.words,{color:'#99a09b'},{color:'#1b2423',stagger:.08,ease:'none',scrollTrigger:{trigger:'#about',start:'top 85%',end:'center 45%',scrub:.4}});
  gsap.from('.about-pillars article',{y:20,opacity:0,stagger:.1,duration:.6,scrollTrigger:{trigger:'.about-pillars',start:'top 88%',once:true}});
  document.querySelectorAll('#experience > article').forEach(el=>{
   gsap.fromTo(el,{'--dot-scale':.25},{'--dot-scale':1,duration:.4,scrollTrigger:{trigger:el,start:'top 82%',once:true}});
   gsap.from(el.querySelectorAll('li'),{x:phone?8:18,opacity:0,stagger:.12,duration:.5,scrollTrigger:{trigger:el,start:'top 78%',once:true}});
  });
  gsap.to('.hackathon-result',{'--pulse-size':'7px',duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut',scrollTrigger:{trigger:'.hackathon',start:'top 90%',end:'bottom top',toggleActions:'play pause resume pause'}});
  gsap.from('#background .skills > div',{y:22,opacity:0,stagger:.08,duration:.55,scrollTrigger:{trigger:'#background .skills',start:'top 90%',once:true}});
  const email=document.querySelector('.contact-close .email');
  const move=e=>{if(phone)return;const r=email.getBoundingClientRect();gsap.to(email,{x:(e.clientX-r.left-r.width/2)*.035,y:(e.clientY-r.top-r.height/2)*.08,duration:.25})};
  const leave=()=>gsap.to(email,{x:0,y:0,duration:.35});email.addEventListener('pointermove',move);email.addEventListener('pointerleave',leave);
  document.fonts.ready.then(()=>ScrollTrigger.refresh());
  return()=>{anchorLinks.forEach(a=>a.removeEventListener('click',navigate));sizing.disconnect();cards.forEach(card=>card.classList.remove('can-stack'));lenis.destroy();splits.forEach(s=>s.revert());email.removeEventListener('pointermove',move);email.removeEventListener('pointerleave',leave);loader.style.display='none'};
 });
})();
