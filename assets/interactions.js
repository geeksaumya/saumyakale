const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const week = document.querySelector('#week');
const dates = ['1 Nov','8 Nov','15 Nov','22 Nov','29 Nov','6 Dec'];
const prices = [350,340,360,329,319,300];
const points = prices.map((price,i)=>[i*60, 8+(360-price)*1.15]);
document.querySelector('#line').setAttribute('d','M'+points.join(' L'));
let priceLineAnimated=false;
function animatePriceLine(){
  if(priceLineAnimated)return;
  const line=document.querySelector('#line');
  const length=line.getTotalLength();
  if(!length)return;
  priceLineAnimated=true;
  if(reduceMotion)return;
  line.style.strokeDasharray=String(length);
  line.style.strokeDashoffset=String(length);
  requestAnimationFrame(()=>{line.style.transition='stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)';line.style.strokeDashoffset='0'});
}
function showPrice(){
  const i = week.valueAsNumber;
  const label = '₹'+prices[i]+' · '+dates[i];
  document.querySelector('#price').value = label;
  const difference=Math.round(Math.abs((1-prices[i]/333)*100));
  document.querySelector('#price-verdict').textContent=prices[i]<=333?difference+'% below average':difference+'% above average';
  document.querySelector('#discount-verdict').textContent=Math.round((1-prices[i]/450)*100)+'% off list price';
  week.setAttribute('aria-valuetext',label);
  document.querySelector('#marker').setAttribute('transform','translate('+points[i]+')');
}
week.addEventListener('input',showPrice);
showPrice();

const next = document.querySelector('.chat button');
const messages = document.querySelector('.chat div');
const initial = messages.innerHTML;
let followUp = false;
next.onclick = () => {
  followUp = !followUp;
  messages.innerHTML = followUp
    ? '<p>Can you move it to tomorrow?</p><p>Change “Review search tests” from today to tomorrow? Please confirm before I update the task.</p>'
    : initial;
  next.textContent = followUp ? 'Replay example ↺' : 'Show follow-up →';
};

const links = [...document.querySelectorAll('header nav a')];
const nav = document.querySelector('.site-nav');
const navIndicator = document.querySelector('.nav-indicator');
const progressBar = document.querySelector('.scroll-progress span');
const menuToggle = document.querySelector('.menu-toggle');
const marquee=document.querySelector('.stack-marquee > div');
let priorY=scrollY, tickerReset;
const marqueeSection=document.querySelector('.stack-marquee');
if(marqueeSection){
  new IntersectionObserver(([entry])=>marqueeSection.classList.toggle('in-view',entry.isIntersecting),{threshold:.05}).observe(marqueeSection);
}
function activeLink(){
  const bottom = scrollY+innerHeight >= document.documentElement.scrollHeight-2;
  const current = bottom ? links.at(-1) : links.filter(link=>link.offsetWidth && document.querySelector(link.hash).getBoundingClientRect().top<=150).at(-1);
  for(const link of links){
    if(link===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  if(current&&navIndicator){
    navIndicator.style.left=current.offsetLeft+'px';
    navIndicator.style.width=current.offsetWidth+'px';
  }
  if(!current && navIndicator) navIndicator.style.width="0px";
  const maxScroll=document.documentElement.scrollHeight-innerHeight;
  if(progressBar)progressBar.style.width=(maxScroll>0?Math.min(100,scrollY/maxScroll*100):0)+'%';
}
function updateNav(){
  if(!nav)return;
  nav.classList.toggle('is-scrolled',scrollY>24);
  const inkSection=document.querySelector('#work');
  if(inkSection){
    const rect=inkSection.getBoundingClientRect();
    nav.classList.toggle('on-ink',rect.top<innerHeight*.35&&rect.bottom>innerHeight*.35);
  }
}
addEventListener('scroll',()=>{
  const delta=Math.abs(scrollY-priorY);
  if(marquee&&delta>1){
    marquee.style.animationDuration=Math.max(16,48-Math.min(32,delta*.16))+'s';
    clearTimeout(tickerReset);
    tickerReset=setTimeout(()=>{marquee.style.animationDuration='48s'},300);
  }
  priorY=scrollY;
  activeLink();
  updateNav();
},{passive:true});
addEventListener('resize',()=>{activeLink();updateNav()});
activeLink();
updateNav();

const experience=document.querySelector('#experience');
function updateExperienceLine(){
  if(!experience)return;
  const rect=experience.getBoundingClientRect();
  const articles=[...experience.querySelectorAll(':scope > article')];
  if(!articles.length)return;
  const firstCenter=articles[0].offsetTop+47+8;
  const last=articles.at(-1);
  const lastCenter=last.offsetTop+47+8;
  const lineLength=Math.max(0,lastCenter-firstCenter);
  experience.style.setProperty('--timeline-start',firstCenter+'px');
  experience.style.setProperty('--timeline-length',lineLength+'px');
  const progress=Math.max(0,Math.min(1,(innerHeight*.8-rect.top)/Math.max(1,rect.height)));
  experience.style.setProperty('--timeline-progress',(lineLength*progress)+'px');
}
addEventListener('scroll',updateExperienceLine,{passive:true});
addEventListener('resize',updateExperienceLine);
updateExperienceLine();
if(!reduceMotion&&experience){
  const timelineObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('timeline-hit');timelineObserver.unobserve(entry.target)}
    });
  },{threshold:.45});
  experience.querySelectorAll(':scope > article').forEach(article=>timelineObserver.observe(article));
}

menuToggle?.addEventListener('click',()=>{
  const open=menuToggle.getAttribute('aria-expanded')!=='true';
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.querySelector('.sr-only').textContent=open?'Close navigation':'Open navigation';
  nav.classList.toggle('mobile-open',open);
  nav.classList.remove('nav-hidden');
  document.body.classList.toggle('menu-open',open);
});
links.forEach(link=>link.addEventListener('click',()=>{
  if(!menuToggle)return;
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.querySelector('.sr-only').textContent='Open navigation';
  nav.classList.remove('mobile-open');
  document.body.classList.remove('menu-open');
}));

const emailCopy=document.querySelector('.copy-email');
emailCopy?.addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(emailCopy.dataset.copy);
    emailCopy.textContent='Copied';
    emailCopy.classList.add('copied');
    setTimeout(()=>{emailCopy.textContent='Copy email';emailCopy.classList.remove('copied')},1600);
  }catch{
    emailCopy.textContent='Email above';
    setTimeout(()=>emailCopy.textContent='Copy email',1600);
  }
});

const timeNode=document.querySelector('#local-time');
function updateLocalTime(){
  if(timeNode){
    const parts=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true}).formatToParts(new Date());
    const hour=parts.find(part=>part.type==='hour')?.value||'';
    const minute=parts.find(part=>part.type==='minute')?.value||'';
    const period=parts.find(part=>part.type==='dayPeriod')?.value||'';
    timeNode.innerHTML=hour+'<span class="clock-colon">:</span>'+minute+' '+period;
  }
}
updateLocalTime();
setInterval(updateLocalTime,60000);

if(matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.hero .pill').forEach(button=>{
    button.addEventListener('pointermove',event=>{
      const rect=button.getBoundingClientRect();
      button.style.translate=((event.clientX-rect.left-rect.width/2)*.04)+'px '+((event.clientY-rect.top-rect.height/2)*.08)+'px';
    });
    button.addEventListener('pointerleave',()=>{button.style.translate=''});
  });
}

const proof=document.querySelector('.proof-strip');
if(proof&&!reduceMotion){
  const counterObserver=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    proof.querySelectorAll('[data-count]').forEach(node=>{
      const target=Number(node.dataset.count), suffix=node.textContent.includes('+')?'+':'';
      const start=performance.now(), duration=1200;
      const step=now=>{
        const progress=Math.min(1,(now-start)/duration);
        const eased=1-Math.pow(1-progress,3);
        node.textContent=Math.round(target*eased).toLocaleString('en-IN')+suffix;
        if(progress<1)requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    counterObserver.disconnect();
  },{threshold:.35});
  counterObserver.observe(proof);
}

const searchButton=document.querySelector('#run-search');
const queryNode=document.querySelector('#nanded-query');
const searchTags=document.querySelector('#search-tags');
const sampleMap=document.querySelector('#sample-map');
if(searchButton&&queryNode){
  searchButton.addEventListener('click',()=>{
    searchButton.disabled=true;
    searchButton.textContent='Searching…';
    const query='Mobiles in Nanded';
    queryNode.textContent='';
    let index=0;
    const finish=()=>{
      queryNode.textContent=query;
      searchTags.hidden=false;
      sampleMap.hidden=false;
      document.querySelector('.registration-steps')?.classList.add('demo-complete');
      searchButton.disabled=false;
      searchButton.textContent='Replay demo ↺';
    };
    const typeNext=()=>{
      queryNode.textContent=query.slice(0,++index);
      if(index<query.length)setTimeout(typeNext,reduceMotion?0:35);
      else finish();
    };
    typeNext();
  });
}

const workProgress=document.querySelector('#work-progress');
const projectCards=[...document.querySelectorAll('.work-card')];
function updateWorkProgress(){
  if(!workProgress)return;
  const current=projectCards.findIndex(card=>{const rect=card.getBoundingClientRect();return rect.top<innerHeight*.58&&rect.bottom>innerHeight*.32});
  workProgress.textContent=String((current<0?0:current)+1).padStart(2,'0')+' / 03';
}
addEventListener('scroll',updateWorkProgress,{passive:true});
updateWorkProgress();

for(const button of document.querySelectorAll('.notes')){
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.onclick = () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
  };
}

const cardObserver=new IntersectionObserver((entries)=>{
  for(const entry of entries){
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      entry.target.open=true;
      if(entry.target.id==='worthwait')requestAnimationFrame(animatePriceLine);
      cardObserver.unobserve(entry.target);
    }
  }
},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
projectCards.forEach((card,index)=>{
  if(!reduceMotion)card.style.transitionDelay=(Math.min(index,3)*80)+'ms';
  cardObserver.observe(card);
});

const normalizeSkill=value=>value.toLowerCase().replace(/\.js/g,'').replace(/[^a-z0-9]+/g,' ').trim();
document.querySelectorAll('#background .skills li').forEach(skill=>{
  const key=normalizeSkill(skill.querySelector("span")?.textContent || skill.textContent);
  const targets=projectCards.filter(card=>card.dataset.tech.split(' ').some(tech=>normalizeSkill(tech)===key));
  if(!targets.length)return;
  skill.setAttribute('tabindex','0');
  skill.setAttribute('aria-label',(skill.querySelector('span')?.textContent || skill.textContent)+'; highlight related projects');
  const highlight=on=>{
    skill.classList.toggle('skill-active',on);
    targets.forEach(card=>card.classList.toggle('skill-match',on));
  };
  skill.addEventListener('pointerenter',()=>highlight(true));
  skill.addEventListener('pointerleave',()=>highlight(false));
  skill.addEventListener('focus',()=>highlight(true));
  skill.addEventListener('blur',()=>highlight(false));
});

new ResizeObserver(()=>{activeLink();updateExperienceLine()}).observe(document.body);
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const cursor=document.createElement('div');cursor.className='soft-cursor';cursor.setAttribute('aria-hidden','true');document.body.append(cursor);
 document.addEventListener('pointermove',e=>{cursor.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;cursor.classList.add('visible');cursor.classList.toggle('over-link',!!e.target.closest('a,button,input,summary,[role="button"]'))},{passive:true});
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)cursor.classList.remove('visible')});
}
