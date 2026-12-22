
'use strict';
function scene(){
 const g=(id,stops,dir='x2="0" y2="1"')=>`<linearGradient id="${id}" ${dir}>${stops.split(' ').map((c,j,a)=>`<stop offset="${j/(a.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const metal='url(#metal)',orange='url(#orange)',cap='url(#cap)',black='url(#black)';
 function gear(r){
  return `<g stroke="#532308" stroke-width="1.3">
  <circle r="${r}" fill="url(#case)" cy="5" cx="5"/>
  <circle r="${r}" fill="${cap}" />
  <circle r="${r-5}" fill="#ed5305" stroke="#ffb25d"/>
  <circle r="${r*.69}" fill="${black}" stroke="#1a1b1d"/>
  <circle r="${r*.55}" fill="none" stroke="#0d0d0e" stroke-width="3"/>
  <circle r="${r*.44}" fill="${cap}" stroke="#120e0d" stroke-width="1.8"/>
  <circle r="${r*.34}" fill="none" stroke="#872900" stroke-width=".9"/>
  ${Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45}) translate(0 ${r*.817})"><circle r="${r*.054}" stroke="none" fill="#36251d"/><path d="M-1 1h2" stroke="#d1bdb0" stroke-width=".65"/></g>`).join('')}</g>`;
 }
 const limb=(l,b,h,second)=>`<g stroke-linejoin="round" stroke-width="1.25" stroke="#632510">
  <path d="M0 ${-b}L${l-3} ${-h}l9 8v${h*2}L3 ${b+7}Z" fill="#a63508"/>
  <path d="M0 ${-b}L${l} ${-h}v${h*2}L0 ${b}Z" fill="${orange}"/>
  <path d="M8 ${-b+3}L${l-5} ${-h+3}" stroke="#ffc280" stroke-width="2"/>
  <path d="M46 ${-b+14}l${l-89} 3q8 0 8 8v${h*2-30}q0 5-8 5l${-l+89} 5Q36 16 36 6v-10q0-9 10-11Z" fill="#ef550a" stroke="#9f3909"/>
  <path d="M40 12L${l-38} 8" stroke="#ff924c" fill="none" stroke-width="2"/>
  ${second?`<g transform="translate(110 0) rotate(180)"><rect x="-30" y="-10" width="60" height="20" rx="2" fill="#272423" stroke-width="0"/><text x="0" y="4" text-anchor="middle" font-family="Plex, monospace" font-size="12" stroke="none" fill="#fff9ed">AS–01</text></g>`:`<g transform="translate(65 5) skewX(-24)" stroke="#612005" stroke-width="4.4">${Array.from({length:6},(_,i)=>`<path d="M${8*i} -14v15"/>`).join('')}</g><path d="M130 -11h28v19h-28z" fill="#fff3bf"/><path d="M144 -8l9 13h-18Z" fill="#edb100" stroke="#252424"/><path d="M144 -4v5m0 1v1" stroke="#0a0a0a"/>`}
 </g>`;
 return `<svg id="rig" viewBox="0 0 580 425" tabindex="0" role="group" aria-label="Teleoperate a simulated robot arm with pointer or arrow keys. Press Space to grasp or release." aria-describedby="manual-help">
 <defs>
 ${g('orange','#ffb261 #ff7f24 #ff6506 #ff7012 #ca3d00')}
 ${g('case','#ed5501 #ff8011 #e64605 #ae3504 #702109')}
 ${g('cap','#ffa53a #ff6e0d #e44303','x2=".65" y2="1"')}
 ${g('metal','#73777c #e4e5e7 #aeb4ba #f8f9fa #78797b','x2="1" y2="0"')}
 ${g('black','#191a1d #57595c #353638 #222326 #15161b','x2=".35" y2="1"')}
 ${g('stand','#bc3c03 #ff6807 #ff8325 #ff7614 #f54c02 #9a2c02','x2="1" y2="0"')}
 <pattern id="iso" width="66" height="32" patternUnits="userSpaceOnUse"><path d="M0 0 66 32M0 32 66 0" fill="none" stroke="currentColor" opacity=".32" stroke-width=".7"/></pattern>
 <radialGradient id="fog"><stop offset=".38" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <mask id="fader"><ellipse cx="290" cy="335" rx="306" ry="87" fill="url(#fog)"/></mask>
 <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter>
 </defs>
 <rect y="240" width="580" height="185" fill="url(#iso)" mask="url(#fader)"/>
 <ellipse cx="405" cy="351" rx="94" ry="16" fill="#30210f" opacity=".19" filter="url(#blur)"/>
 <g transform="translate(410 345)" stroke="#271e16" stroke-width="1.3">
 <path d="M-67 -5v11c0 16 134 16 134 0V-5" fill="${black}"/><ellipse rx="67" ry="12" cy="-5" fill="#404045"/>
 <path d="M-54 -4C-54 7 54 7 54-4L48-26H-48Z" fill="url(#stand)"/>
 <ellipse rx="48" ry="10" cy="-26" fill="#fc6315"/>
 <path d="M-45-39v13c0 11 90 11 90 0v-13" fill="${black}"/><ellipse rx="45" ry="8" cy="-39" fill="#252221"/>
 <path d="M-42-39C-42-30 42-30 42-39V-71C42-120-42-114-42-71Z" fill="url(#stand)"/>
 <path d="M-43-16q39 9 84 1M-60 3q54 11 118 0" fill="none" stroke="#ffebcc" opacity=".6"/>
 <rect x="-12" y="-11" width="24" height="9" rx="1.5" fill="#242223"/><path d="M-9-7h10" stroke="#d2ff67" stroke-width="2"/>
 ${[-56,56].map(x=>`<rect x="${x-3}" y="-9" width="6" height="6" rx="1.5" fill="${metal}"/>`).join('')}
 </g>
 <g fill="none" stroke-linecap="round"><path class="wire" stroke="#131315" stroke-width="11"/><path class="wire" stroke="#636365" stroke-width="2" transform="translate(-2 -2)"/></g>
 <g id="boneA">${limb(215,38,28,false)}</g><g transform="translate(410 280)">${gear(44)}</g>
 <g id="boneB">${limb(190,32,22,true)}</g><g id="elbow">${gear(37)}</g>
 <g id="guide" fill="none" stroke="#537ad3" stroke-width="1.4" stroke-dasharray="5 4"><path d="M154 342 Q210 267 284 342"/></g>
 <g id="goal" stroke="#248c73" fill="#248c7315" stroke-width="2"><path d="M251 343l33-17 33 17-33 17Z"/><text x="284" y="379" text-anchor="middle" stroke="none" fill="currentColor" font-family="Plex,monospace" font-size="13">TARGET</text></g>
 <g id="aim" fill="none" stroke="#dd611d" stroke-width="1.2" pointer-events="none" opacity=".7"><circle r="12" stroke-dasharray="3 3"/><path d="M-17 0h6m22 0h6M0-17v6m0 22v6"/></g>
 <ellipse id="cast" cx="154" cy="345" rx="31" ry="9" fill="#203561" opacity=".23" filter="url(#blur)"/>
 <g id="cube" stroke="#133d8d" stroke-width="1.4" stroke-linejoin="round">
 <path d="M-22-12 0-23 22-12V19L0 30-22 19Z" fill="#1559df"/>
 <path d="M0-1 22-12V19L0 30Z" fill="#133ead"/>
 <path d="M-22-12 0-23 22-12 0-1Z" fill="#699bff"/>
 <path d="M-20-11 0-1 21-11M0-1V28" stroke="#98beff" opacity=".6"/>
 </g>
 <g id="tool" stroke="#242020" stroke-width="1.3">
 <path d="M-15 5v28h30V5" fill="${metal}"/>
 <rect x="-18" y="23" width="36" height="11" rx="2" fill="${black}"/>
 <rect x="-16" y="34" width="32" height="10" fill="${metal}"/>
 <rect x="-33" y="43" width="66" height="16" rx="4" fill="${black}"/>
 <rect x="-24" y="48" width="48" height="5" rx="2" fill="${metal}"/>
 ${[-1,1].map(i=>`<g transform="scale(${i} 1)"><g class="claw"><path d="M1 53h13v10L9 68v18H1Z" fill="${black}"/><path d="M2 68h3v17H0" fill="#878a90"/><circle cx="7" cy="59" r="2.6" fill="${metal}"/></g></g>`).join('')}
 ${gear(25)}</g>
 <g fill="none" stroke="currentColor" opacity=".47"><path d="M92 87h63l45 45" stroke-dasharray="3 3"/><circle cx="92" cy="87" r="3"/><path d="M489 202h40m-20-20v40M89 282h15m-7.5-7v15"/><circle cx="509" cy="202" r="12" stroke-dasharray="2 3"/></g>
 <g font-family="Plex,monospace" font-size="13" fill="currentColor" opacity=".75"><text id="xx" x="87" y="60"/><text id="yy" x="87" y="77"/></g>
 </svg>`;
}
main.innerHTML=`<header class="bar"><div class="signature"><img src="assets/robot-lab/mark.svg" alt="AS" width="40" height="40"><span>Cambridge, MA &nbsp; <time data-time></time></span></div><nav><button data-scroll="research">Research</button><button data-scroll="writing">Writing</button><button data-project="about">About</button>${link(urls.cv,'CV','cv')}<button class="theme" title="Toggle color theme" aria-label="Toggle color theme">${icon('moon',19)}</button></nav></header>
<section class="hero" id="about"><div class="intro">
<div class="idline"><button data-project="about" aria-label="Read biography"><img src="images/new_amish.jpg" alt="Amish Sethi"></button>Harvard &nbsp;/&nbsp; CS PhD student</div>
<h1>Amish Sethi<span>.</span></h1>
<p>I work on <strong>agentic robotics</strong> and <strong>world models</strong>, connecting model-based learning with inference-time optimization.</p>
<p>In <button class="inline-sax" data-project="sax">SAX</button>, a robot probes an unfamiliar scene to build a simulator, then uses it to evaluate motions as it acts.</p>
<p class="mentors">Advised by ${advisors} at Harvard.</p>
${socials()}</div>
<div class="workbench"><div class="task-header"><span>Teleoperation · Pick &amp; place</span><span id="task-state" class="task-state" aria-live="polite">Ready</span></div>${scene()}<div class="tele-controls"><button id="grasp" class="grasp-button">Grasp <kbd>Space</kbd></button><button id="reset" class="arm-button" aria-label="Reset robot task">${icon('restore',16)} Reset</button><button id="run" class="arm-button" aria-label="Play active simulation illustration">${icon('play',14)}<span>Auto demo</span></button></div><p id="manual-help" class="task-help">Click, drag, or use arrow keys to aim. Pick up the blue block and place it on the green target.</p></div>
</section>
<section id="research"><span id="publications"></span><div class="section-label"><h2>Selected research</h2><button class="pub-index" data-project="publications">All publications</button></div>
<div class="work">${projects.map(p=>`<button class="project" id="${p.id}" data-project="${p.id}"><span class="visual">${thumb(p)}</span><span class="work-copy"><small class="venue">${p.venue}</small><strong>${p.title}</strong><span class="byline">${p.authors.replace('Amish Sethi','<b>Amish Sethi</b>')}</span><span>${p.brief}</span></span><i>${icon('plus',22)}</i></button>`).join('')}</div></section>
<section id="writing"><div class="section-label"><h2>Writing</h2><a class="pub-index" href="blog.html">All writing</a></div>${writing()}</section><footer>${link(urls.mail,email)}<a href="about.html#news">News &amp; background</a><button data-scroll="main">Back to top</button></footer>`;
clock();
qs('.theme').onclick=()=>{qs('.theme').innerHTML=icon(document.body.classList.toggle('dark')?'sun':'moon',19)};
const rig=qs('#rig'), go=qs('#run'), reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const trans=(id,x,y,r=0)=>qs('#'+id).setAttribute('transform',`translate(${x} ${y}) rotate(${r*180/Math.PI})`);
function pose(x,y,gap,bx,by){
 const dx=x-410,dy=y-280,d=Math.hypot(dx,dy);
 const a=Math.atan2(dy,dx)+Math.acos((d*d+215*215-190*190)/(430*d));
 const ex=410+215*Math.cos(a), ey=280+215*Math.sin(a);
 const b=Math.atan2(y-ey,x-ex);
 trans('boneA',410,280,a);trans('boneB',ex,ey,b);trans('elbow',ex,ey);trans('tool',x,y);
 all('.wire').forEach(w=>w.setAttribute('d',`M430 292 C${ex+169} ${ey+86} ${ex+66} ${ey-100} ${ex-25} ${ey-34} Q${ex-81} ${ey-5} ${x+4} ${y-11}`));
 all('.claw').forEach(el=>el.setAttribute('transform',`translate(${gap} 0)`));
 trans('cube',bx,by);qs('#cast').setAttribute('cx',bx);qs('#cast').setAttribute('opacity',.22-(315-by)*.0013);
 qs('#aim').setAttribute('transform',`translate(${x} ${y+76})`);
 qs('#xx').textContent='X '+String(Math.round(x)).padStart(3,'0');
 qs('#yy').textContent='Y '+String(Math.round(y)).padStart(3,'0');
}
const GRIP_OFFSET=76, FLOOR=315, GOAL=284;
const grasp=qs('#grasp'), reset=qs('#reset'), status=qs('#task-state'), help=qs('#manual-help'), goal=qs('#goal');
let x=154,y=168,tx=x,ty=y,bx=154,by=FLOOR,held=false,gap=29,complete=false,running=false,raf=0,autoCancel=null;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const instruction='Click, drag, or use arrow keys to aim. Pick up the blue block and place it on the green target.';
function message(label,detail){
 status.textContent=label;
 help.textContent=detail;
}
function draw(){
 if(held){bx=x;by=Math.min(FLOOR,y+GRIP_OFFSET);}
 pose(x,y,gap,bx,by);
 goal.classList.toggle('placed',complete);
 const label=gap<25?'Release':'Grasp';
 if(grasp.dataset.label!==label){grasp.dataset.label=label;grasp.innerHTML=label+' <kbd>Space</kbd>';}
 grasp.setAttribute('aria-label',gap<25?'Release block':'Grasp block');
 grasp.setAttribute('aria-pressed',gap<25?'true':'false');
}
function stopAuto(){
 if(autoCancel)autoCancel();
 autoCancel=null;running=false;
 rig.classList.remove('forecast','automatic');
 go.innerHTML=icon('play',14)+'<span>Auto demo</span>';
 go.setAttribute('aria-label','Play active simulation illustration');
 go.onclick=playModel;
 grasp.disabled=false;
}
function resetTask(){
 stopAuto();cancelAnimationFrame(raf);raf=0;
 x=tx=154;y=ty=168;bx=154;by=FLOOR;held=false;gap=29;complete=false;
 draw();message('Ready',instruction);
}
function follow(){
 if(running){raf=0;return}
 const immediate=reduced?1:.23;
 x+=(tx-x)*immediate;y+=(ty-y)*immediate;
 if(Math.hypot(tx-x,ty-y)<.35){x=tx;y=ty;raf=0}else raf=requestAnimationFrame(follow);
 draw();
}
function aim(nx,ny){
 if(running)return;
 tx=clamp(nx,106,321);ty=clamp(ny,106,239);
 if(!raf)raf=requestAnimationFrame(follow);
}
function aimPointer(e){
 const rect=rig.getBoundingClientRect();
 aim((e.clientX-rect.left)/rect.width*580,(e.clientY-rect.top)/rect.height*425-GRIP_OFFSET);
}
rig.addEventListener('pointermove',e=>{if(rig.hasPointerCapture(e.pointerId))aimPointer(e)});
rig.addEventListener('pointerdown',e=>{
 if(running)return;
 rig.focus({preventScroll:true});aimPointer(e);
 rig.setPointerCapture(e.pointerId);
});
function toggleGrip(){
 if(running)return;
 // Finish the current commanded move before closing the gripper.
 cancelAnimationFrame(raf);raf=0;x=tx;y=ty;draw();
 if(gap>=25){
  gap=21;
  if(Math.abs(x-bx)<=20 && Math.abs(y+GRIP_OFFSET-by)<=17){
   held=true;complete=false;message('Block grasped','Lift the block, move to the green target, lower it, and release.');
  }else{held=false;message('Empty gripper','Open the gripper, aim at the block’s center, then grasp again.')}
 }else{
  gap=29;
  if(held){
   const nearGoal=Math.abs(bx-GOAL)<=18 && by>=FLOOR-18;
   held=false;by=FLOOR;
   if(nearGoal){bx=GOAL;complete=true;message('Task complete ✓','Nice! You completed a simulated pick-and-place. Reset to try again or watch the model plan.')}
   else{complete=false;message('Block released','Aim at the blue block to try again. Lower it onto the target before releasing.')}
  }else message('Ready',instruction);
 }
 draw();
}
grasp.onclick=toggleGrip;reset.onclick=resetTask;
rig.addEventListener('keydown',e=>{
 const d=e.shiftKey?24:9;
 const delta={ArrowUp:[0,-d],ArrowDown:[0,d],ArrowLeft:[-d,0],ArrowRight:[d,0]}[e.key];
 if(delta){e.preventDefault();aim(tx+delta[0],ty+delta[1])}
 else if(e.code==='Space'||e.key==='Enter'){e.preventDefault();if(!e.repeat)toggleGrip()}
});
const model=document.createElementNS('http://www.w3.org/2000/svg','g');
model.setAttribute('class','prediction');model.setAttribute('aria-hidden','true');
model.innerHTML=`<g class="projected-arm" fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="bone-fill"/><path class="bone-edge"/><path class="centerline"/><circle cx="410" cy="280" r="10"/><circle class="hinge" r="25"/><g class="fingers"><circle r="18"/><path d="M-10 16v24h-24v14h68V40H10V16"/><path class="grip"/></g><path class="projection" d="M-22-12 0-23 22-12V19L0 30-22 19Z M-22-12 0-1 22-12 M0-1V30"/></g>`;
rig.append(model);
function predict(x,y,gap,bx,by){
 const dx=x-410,dy=y-280,d=Math.hypot(dx,dy);
 const a=Math.atan2(dy,dx)+Math.acos((d*d+215*215-190*190)/(430*d));
 const ex=410+215*Math.cos(a), ey=280+215*Math.sin(a);
 for(const p of all('.bone-fill,.bone-edge,.centerline',model))p.setAttribute('d',`M410 280L${ex} ${ey}L${x} ${y}`);
 qs('.hinge',model).setAttribute('cx',ex);qs('.hinge',model).setAttribute('cy',ey);
 qs('.fingers',model).setAttribute('transform',`translate(${x} ${y})`);
 qs('.grip',model).setAttribute('d',`M${-gap-4} 54v31M${gap+4} 54v31`);
 qs('.projection',model).setAttribute('transform',`translate(${bx} ${by})`);
}
function playModel(){
 resetTask();running=true;grasp.disabled=true;rig.classList.add('automatic');
 const duration=2350;
 const keys=[[0,154,168,29,154,315],[.12,154,179,29,154,315],[.26,154,239,29,154,315],[.33,154,239,21,154,315],[.50,154,145,21,154,221],[.68,284,145,21,284,221],[.81,284,239,21,284,315],[.88,284,239,29,284,315],[1,284,168,29,284,315]];
 let start=performance.now(),pausedAt=0,frame,paused=false;
 autoCancel=()=>cancelAnimationFrame(frame);
 const stateAt=t=>{
  const i=keys.findIndex((k,i)=>i&&k[0]>=t),a=keys[i-1],b=keys[i];
  const f=(1-Math.cos(Math.PI*(t-a[0])/(b[0]-a[0])))/2;
  return a.slice(1).map((v,j)=>v+f*(b[j+1]-v));
 };
 const tick=now=>{
  if(paused||!running)return;
  const t=reduced?2.1:Math.min(2.1,Math.max(0,(now-start)/duration));
  if(t<1.1){
   rig.classList.add('forecast');predict(...stateAt(Math.min(1,t)));
   if(status.textContent!=='Simulating')message('Simulating','Illustrative world-model rollout: predict the motion before executing it.');
  }else{
   rig.classList.remove('forecast');pose(...stateAt(Math.min(1,t-1.1)));
   if(status.textContent!=='Executing')message('Executing','The planned grasp and place motion is executed in this illustrative demo.');
  }
  if(t<2.1){frame=requestAnimationFrame(tick);return}
  x=tx=284;y=ty=168;bx=284;by=FLOOR;held=false;gap=29;complete=true;stopAuto();draw();
  message('Plan executed ✓','Try teleoperating the arm yourself. Reset to move the block back.');
 };
 const updateControl=()=>{
  go.innerHTML=paused?icon('play',14)+'<span>Resume</span>':'<span aria-hidden="true">Ⅱ</span><span>Pause</span>';
  go.setAttribute('aria-label',paused?'Resume illustration':'Pause illustration');
 };
 updateControl();
 go.onclick=()=>{
  paused=!paused;updateControl();
  if(paused){pausedAt=performance.now();cancelAnimationFrame(frame);message('Paused','Resume the rollout, or reset to control the robot manually.')}
  else{start+=performance.now()-pausedAt;frame=requestAnimationFrame(tick)}
 };
 frame=requestAnimationFrame(tick);
}
resetTask();
// Preserve published deep links from the previous homepage.
function routeHash(){
 const id=location.hash.slice(1);
 if(id==='activesim')document.getElementById('sax').scrollIntoView();
 else if(['news','awards','experience','service'].includes(id))location.replace('about.html#'+id);
 else if(id==='robomme')location.replace('publications.html#robomme');
 else if(id)document.getElementById(id)?.scrollIntoView();
}
addEventListener('hashchange',routeHash);if(location.hash)requestAnimationFrame(routeHash);
