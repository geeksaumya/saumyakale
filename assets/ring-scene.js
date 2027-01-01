import * as THREE from './vendor/three.module.js';
export function createRing(canvas){
 const layer=document.createElement('canvas');layer.className='ring-webgl';layer.setAttribute('aria-hidden','true');canvas.before(layer);
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas:layer,alpha:true,antialias:true,powerPreference:'low-power'})}catch{layer.remove();return null}
 renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:820px)').matches?1.5:2));
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-450,450,350,-350,.1,2000);camera.position.z=1000;
 const group=new THREE.Group();scene.add(group);const lines=matchMedia('(max-width:820px)').matches?28:42;
 for(let i=0;i<lines;i++){const u=Math.PI*2*i/lines,points=[];for(let j=0;j<80;j++){const v=Math.PI*2*j/80,r=218+78*Math.cos(v);points.push(new THREE.Vector3(r*Math.cos(u),r*Math.sin(u),90*Math.sin(v)+70*Math.sin(3*u)))}const geometry=new THREE.BufferGeometry().setFromPoints(points),material=new THREE.LineBasicMaterial({color:i%7===0?0xc9668a:0x2f8b85,transparent:true,opacity:i%7===0?.52:.65});group.add(new THREE.LineLoop(geometry,material))}
 let pointer={x:0,y:0};canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5}});canvas.addEventListener('pointerleave',()=>pointer={x:0,y:0});
 const resize=()=>{const r=canvas.getBoundingClientRect();renderer.setSize(r.width,r.height,false)};new ResizeObserver(resize).observe(canvas);resize();
 return angle=>{group.rotation.x+=(.55+pointer.y*.12-group.rotation.x)*.06;group.rotation.y+=(pointer.x*.16-group.rotation.y)*.06;group.rotation.z=angle;renderer.render(scene,camera)};
}
