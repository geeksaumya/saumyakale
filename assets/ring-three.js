import {createRing} from './ring-scene.js';
/* A closed wireframe and a small, self-playing ring challenge share one canvas. */
(()=>{
 const canvas=document.querySelector('.orbit canvas');if(!canvas)return;
 const renderRing=createRing(canvas);
 const ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)'),scoreNode=document.querySelector('#ring-score'),pause=document.querySelector('#ring-pause');
 const dpr=Math.min(devicePixelRatio,2);canvas.width=900*dpr;canvas.height=700*dpr;ctx.scale(dpr,dpr);
 let score=0,angle=.25,last=0,frame=0,visible=true,paused=motion.matches,auto=true,touched=0,drag=null;
 const ball={x:390,y:350,vx:0,vy:0},gate={x:680,y:350,scored:false};
 const rings=Array.from({length:42},(_,i)=>Array.from({length:65},(_,j)=>{const u=Math.PI*2*i/42,v=Math.PI*2*j/64,r=218+78*Math.cos(v);return[r*Math.cos(u),r*Math.sin(u),90*Math.sin(v)+70*Math.sin(3*u)]}));
 function label(){scoreNode.textContent=(auto?'Auto':'Score')+' · '+score;pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-label',paused?'Play ring animation':'Pause ring animation')}
 function resetGate(){gate.x=730;gate.y=260+Math.random()*150;gate.scored=false}
 function draw(now){frame=0;const dt=Math.min(.035,(now-last)/1000||.016);last=now;
 if(!paused){if(!auto&&now-touched>9000&&!drag)auto=true;angle+=dt*.14;
  gate.x-=dt*105;
  if(auto){ball.x+=(390-ball.x)*dt*4;ball.y+=(gate.y-ball.y)*dt*5;ball.vy=0}else if(!drag){ball.vy+=dt*330;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vx*=Math.pow(.35,dt);if(ball.y>535){ball.y=535;ball.vy=-Math.abs(ball.vy)*.7}if(ball.y<150){ball.y=150;ball.vy=Math.abs(ball.vy)*.7}ball.x=Math.max(210,Math.min(680,ball.x))}
  if(!gate.scored&&gate.x<=ball.x){gate.scored=true;if(Math.abs(ball.y-gate.y)<48)score++;else if(!auto)score=0;label()}
  if(gate.x<190)resetGate();
 }
 ctx.clearRect(0,0,900,700);const a=Math.cos(angle),b=Math.sin(angle),c=Math.cos(.55),d=Math.sin(.55);
 if(renderRing)renderRing(angle);else{ rings.forEach((ring,i)=>{ctx.beginPath();ring.forEach(([x,y,z],j)=>{const h=x*b+y*a,px=450+(x*a-y*b)*1.03,py=340+(h*c-z*d)*.95;j?ctx.lineTo(px,py):ctx.moveTo(px,py)});ctx.closePath();ctx.strokeStyle=i%7===0?'#c9668a88':'#2f8b8580';ctx.lineWidth=1.3;ctx.stroke()});}

 ctx.beginPath();ctx.ellipse(gate.x,gate.y,16,58,0,0,Math.PI*2);ctx.strokeStyle='#2f6f6b';ctx.lineWidth=3;ctx.stroke();
 ctx.beginPath();ctx.arc(ball.x,ball.y,12,0,Math.PI*2);ctx.fillStyle='#df628f';ctx.shadowColor='#df628f70';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#fffaf7';ctx.lineWidth=2;ctx.stroke();
 if(visible&&!paused)frame=requestAnimationFrame(draw);
 }
 function wake(){if(!frame){last=performance.now();frame=requestAnimationFrame(draw)}}
 function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*900/r.width,y:(e.clientY-r.top)*700/r.height}}
 function interact(){auto=false;touched=performance.now();paused=false;label()}
 canvas.addEventListener('pointerdown',e=>{const p=point(e);interact();if(Math.hypot(p.x-ball.x,p.y-ball.y)<55){canvas.setPointerCapture(e.pointerId);drag={...p,t:performance.now()};ball.vx=ball.vy=0}else ball.vy=-205;wake()});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const p=point(e),now=performance.now(),dt=Math.max(.016,(now-drag.t)/1000);ball.vx=Math.max(-500,Math.min(500,(p.x-drag.x)/dt));ball.vy=Math.max(-400,Math.min(400,(p.y-drag.y)/dt));ball.x=Math.max(210,Math.min(680,p.x));ball.y=Math.max(150,Math.min(535,p.y));drag={...p,t:now};touched=now});
 const release=()=>{drag=null;touched=performance.now()};canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
 canvas.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();interact();ball.vy=-205;wake()}});
 pause.addEventListener('click',()=>{paused=!paused;label();if(paused){cancelAnimationFrame(frame);frame=0}else wake()});
 motion.addEventListener('change',()=>{paused=motion.matches;label();cancelAnimationFrame(frame);frame=0;wake()});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else{cancelAnimationFrame(frame);frame=0}}).observe(canvas);
 document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible)wake();else{cancelAnimationFrame(frame);frame=0}});
 label();wake();
})();
