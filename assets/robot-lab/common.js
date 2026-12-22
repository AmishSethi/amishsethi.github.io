
'use strict';
const qs=(s,el=document)=>el.querySelector(s), all=(s,el=document)=>Array.from(el.querySelectorAll(s)), main=qs('main'), dlg=qs('dialog');
const icon=(key,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 6.8L21 6"/>',
 schol:'<path d="M1 9 12 3 23 9 12 15Z M5 11v6q7 6 14 0v-6M22 10v7"/>',
 git:'<path d="M9 21.5v-3.4c0-1.2.4-1.6.7-1.9-3.8-.45-6.6-1.6-6.6-6.1 0-1.3.5-2.6 1.6-3.5C4.3 5.4 4 4 4.9 2.5c1 0 2.3.4 4.1 1.5a13.4 13.4 0 0 1 6 0c1.8-1.1 3.1-1.5 4.1-1.5.9 1.5.6 2.9.2 4.1 1.1.9 1.6 2.2 1.6 3.5 0 4.5-2.8 5.65-6.6 6.1.3.3.7.7.7 1.9v3.4M9 19c-4.6 1.3-4-2.2-6.5-2.6"/>',
 cv:'<path d="M5 2h9l5 5v15H5Z M14 2v6h5M9 12h6m-6 4h6"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 4q0-2 1.8-1l13 8q1.5 1 0 2l-13 8Q6 22 6 20Z"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 moon:'<path d="M21 14.2a9.5 9.5 0 0 1-11.2-11.3A9.35 9.35 0 1 0 21 14.2Z"/>',
 lab:'<path d="M4 21h16M6 21v-5l7-11 6 5v3m-3 3v-3h6v3"/><circle cx="6" cy="16" r="3" fill="currentColor"/><circle cx="13" cy="5" r="2.5" fill="currentColor"/>',
 desktop:'<rect x="2" y="3.5" width="20" height="14" rx="2"/><path d="M8 21h8m-4 0v-3"/>',
 notebook:'<path d="M4 3h16v18H4zM8 3v18M11 8h6"/>',
 restore:'<path d="M3 5v6h6M3.5 11a9 9 0 1 1 2.5 7"/>',
 views:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
})[key]}</svg>`;
const email='amishsethi@g.harvard.edu';
const urls={mail:'mailto:'+email,schol:'https://scholar.google.com/citations?user=g17tgp4AAAAJ',git:'https://github.com/AmishSethi',cv:'data/cv.pdf',pub:'publications.html'};
const link=(href,text,cls='')=>`<a class="${cls}" href="${href}" ${href.startsWith('mailto:')?'':'target="_blank" rel="noopener"'}>${text}</a>`;
const advisors=link('https://yilundu.github.io/','Yilun Du')+' and '+link('https://hankyang.seas.harvard.edu/','Heng Yang');
const socials=(cv=false)=>`<div class="socials">${(cv?['mail','schol','git','cv']:['mail','schol','git']).map(k=>link(urls[k],icon(k)+({mail:'Email',schol:'Scholar',git:'GitHub',cv:'CV'})[k])).join('')}</div>`;
const profile=`<p>I’m a PhD student in computer science at Harvard, advised by ${advisors}. I’m supported by the NSF Graduate Research Fellowship and the Kempner Institute Graduate Fellowship.</p><p>I work on agentic robotics and world models, with a particular interest in connecting model-based learning and inference-time optimization. In SAX, we study how a robot can improve its own simulator through interaction and use it to plan as it acts.</p><p>Before Harvard, I earned my bachelor’s and master’s degrees at Penn. My earlier work spans foundation models for video, language and robot action, neurosymbolic learning, and generative models. I also led research on embodied agents and bimanual data collection at AfterQuery.</p>`;
const projects=[
 {id:'sax',name:'SAX',title:'SAX: Simulator-Augmented Robot Agent eXploration',venue:'Under review at RSS ’27',image:'sax-figure-1.jpg',alt:'A Franka arm tests a grasp in simulation and manipulates a spray bottle in the lab.',brief:'A robot writes its own simulator, probes the scene to refine it, and tests motions before it acts.',authors:'Amish Sethi, Haldun Balim, Hansen Lillemark, Yilun Du†, Heng Yang†',detail:'Which parts of a scene does a robot need to model to complete a task? In SAX, a coding agent builds a MuJoCo simulator and uses the outcome of each attempt to revise it. During execution, its controller updates the simulator from observations and rolls out candidate actions.',result:'Across four simulated dexterous manipulation tasks, SAX solved 47% of held-out layouts in four attempts, compared with 18.8% for the same agent without a simulator. We also tested the approach on a physical Franka arm.',links:{'Full-size figure':'images/sax-figure-1.jpg'}},
 {id:'umi',name:'UMI-Live',title:'UMI-Live for In-The-Wild Bimanual Robotics Data Collection',venue:'CoRL ’26 · UMI Arena Workshop',image:'umi_live.jpg',alt:'The UMI-Live bimanual demonstration system',brief:'Handheld grippers capture two-handed demonstrations outside the robotics lab.',authors:'Govind Velamoor*, Adrian Lin*, Sam Jung, Spencer Mateega, Brandon Y. Yang†, Amish Sethi†',detail:'Each gripper combines a camera, LiDAR, inertial sensing and onboard compute. We reconstruct the motion of both hands from these recordings and turn the demonstrations into a LeRobot dataset for policy training.',links:{Project:'https://branyang02.github.io/umi-live/',Code:'https://github.com/AfterQuery-Research/umi-live'}},
 {id:'vgl',name:'Visual Generative Lab',title:'Do Diffusion Models Learn to Generalize Basic Visual Skills',venue:'NeurIPS ’26',image:'vgl.webp',alt:'Grid of visual generalization experiments',brief:'We isolate size, position and rotation to test what diffusion models learn about geometry.',authors:'Amish Sethi, Boya Zeng, Wenhao Chai, Zhuang Liu',detail:'If a model has only seen circles of certain sizes, can it draw a larger one? We trained diffusion models on controlled synthetic data. They interpolated well within the training range but struggled to extrapolate beyond it.',links:{Project:'https://amishsethi.github.io/visual-generative-lab/',Paper:'https://arxiv.org/abs/2611.22427',Code:'https://github.com/AmishSethi/visual-generative-lab'}},
 {id:'esca',name:'ESCA',title:'ESCA: Contextualizing Embodied Agents via Scene-Graph Generation',venue:'NeurIPS ’25 · Spotlight',image:'vine_pipeline_final.png',alt:'Video to scene graph pipeline',brief:'Scene graphs give embodied agents a record of how spatial relationships change over time.',authors:'Jiani Huang, Amish Sethi*, Matthew Kuo*, Mayank Keoliya, Neelay Velingker, JungHo Jung, Ziyang Li, Ser-Nam Lim, Mayur Naik',detail:'ESCA turns videos into graphs that track objects and their spatial relationships. Providing this context reduced perception errors on EmbodiedBench from 69% to 30% without retraining the underlying vision-language models.',links:{Project:'https://video-fm.github.io/',Paper:'esca.pdf'}}
];
const essays=[
 ['Why retrieval belongs in the robot learning stack','why-retrieval-belongs-in-robot-learning','Jun 12, 2026','6 min'],
 ['World models, and why inverse dynamics beats joint prediction','world-models-and-inverse-dynamics','May 28, 2026','7 min'],
 ['Scene graphs as the interface between perception and action','scene-graphs-perception-and-action','Apr 30, 2026','5 min']
];
const writing=()=>`<div class="articles">${essays.map(([t,s,d,m])=>link('blog/'+s+'.html',`<span>${t}</span><small>${d} &nbsp;·&nbsp; ${m}</small>`)).join('')}</div>`;
const thumb=p=>p.id==='sax'?`<svg class="thumb sax-thumb" viewBox="0 0 310 170" role="img" aria-label="${p.alt}" preserveAspectRatio="xMidYMid slice"><image href="images/${p.image}" width="1548" height="345" x="-851" y="-83"/></svg>`:`<img class="thumb" src="images/${p.image}" alt="${p.alt}">`;
const frames=[['006','v1'],['007','v11'],['008','v132'],['009','v147']];
const simulator=()=>`<div class="sim"><div class="sim-display"><figure><img src="assets/robot-lab/panel-000.png" alt="Reference scene with a potted plant"><figcaption>Observed scene</figcaption></figure><figure><img class="revised" src="assets/robot-lab/panel-009.png" alt="Agent-built simulator of the plant"><figcaption>Simulator <output>v147</output></figcaption></figure></div><div class="sim-buttons" aria-label="Choose a simulator version"><button data-sequence>${icon('play',14)}Play</button>${frames.map(([,v],j)=>`<button data-frame="${j}" aria-pressed="${j===3}">${v}</button>`).join('')}</div><div class="frame-note" aria-live="polite">The final saved version shows the container tilted toward the plant.</div></div>`;
function detail(id){
 if(id==='publications')return papers();
 const p=projects.find(x=>x.id===id);
 if(!p)return `<div class="about-top"><img src="images/new_amish.jpg" alt="Amish Sethi"><h2 id="dialogTitle">Amish Sethi</h2></div>${profile}<p><a href="about.html">Full biography, news, awards and service</a></p>${socials(true)}`;
 return `<small class="venue">${p.venue}</small><h2 id="dialogTitle">${p.title}</h2><div class="authors">${p.authors.replace('Amish Sethi','<strong>Amish Sethi</strong>')}${id==='sax'?'<br>† Equal advising':''}</div>${link('images/'+p.image,`<img class="diagram" src="images/${p.image}" alt="${p.alt}">`)}<p>${p.detail}</p>${p.result?`<p>${p.result}</p>`:''}${id==='sax'?walk():''}<div class="socials">${Object.entries(p.links).map(([t,u])=>link(u,t)).join('')}</div>`;
}
function modal(id){
 const archiveReturn=dlg.dataset.page==='publications'&&id!=='publications';
 dlg.dataset.page=id;
 dlg.innerHTML=`<button class="dismiss" aria-label="Close" data-dismiss>${icon('close')}</button><div class="detail">${archiveReturn?'<button data-project="publications" class="back-list">All publications</button>':''}${detail(id)}</div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;qs('.dismiss',dlg).focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-project],[data-dismiss],[data-frame],[data-scroll]');
 if(!b)return;
 if(b.hasAttribute('data-dismiss'))dlg.close();
 if(b.dataset.project)modal(b.dataset.project);
 if(b.dataset.scroll)document.getElementById(b.dataset.scroll)?.scrollIntoView();
 if(b.dataset.frame){
  const el=b.closest('.sim');
  playSequence(el,false);showFrame(el,Number(b.dataset.frame));
 }
});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const timeCambridge=()=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'});
function clock(){
 const render=()=>all('[data-time]').forEach(v=>v.textContent=timeCambridge());
 render();setInterval(render,15000);
}
const publications=[
 projects[0],
 {title:'Can a Frontier VLM Serve as a Robot Policy for Memory-Dependent Manipulation?',authors:'Jack B. Jedlicki, Amish Sethi, Heng Yang',venue:'arXiv · October 2026',links:{Paper:'https://arxiv.org/abs/2610.17350',Project:'https://embodied-astra.github.io/',Code:'https://github.com/jackbjed/embodied-astra-robomme'}},
 projects[2],projects[1],
 {title:'CrossSearch: Benchmarking Multimodal Agents on Tasks Requiring Both Local Files and Live Web Evidence',authors:'Amish Sethi, Peter Jiashu Shen, Aiden Ryou, Brandon Y. Yang, Spencer Mateega, Sam Jung',venue:'Under review at The Web Conference ’27',links:{Blog:'https://www.afterquery.com/blog/crosssearch',Dataset:'https://huggingface.co/datasets/AfterQuery/CrossSearch'}},
 {title:'Retrieval-Augmented Vision-Language-Action Model',authors:'Jiani Huang*, Amish Sethi*, Brandon Y. Yang*, Yuchen Zheng, Christopher Watson, Jianing Qian, Mayur Naik, Dinesh Jayaraman',venue:'Senior thesis · Penn, 2026',links:{'Related essay':'blog/why-retrieval-belongs-in-robot-learning.html'}},
 projects[3],
 {title:'Delta Activations: A Representation for Finetuned Large Language Models',authors:'Zhiqiu Xu*, Amish Sethi*, Mayur Naik, Ser-Nam Lim',venue:'NeurIPS ’25 · ER Workshop',links:{Paper:'https://arxiv.org/abs/2509.04442',Project:'https://oscarxzq.github.io/delta_activation/'}},
 {title:'Dolphin: A Programmable Framework for Scalable Neurosymbolic Learning',authors:'Aaditya Naik, Jason Liu, Claire Wang, Amish Sethi, Saikat Dutta, Mayur Naik, Eric Wong',venue:'ICML ’25',links:{Paper:'https://arxiv.org/abs/2410.03348'}},
 {title:'CLAM: Unifying Finetuning, Quantization, and Pruning by Chaining LLM Adapter Modules',authors:'Neelay Velingker, Amish Sethi*, Jason Liu*, William Dodds*, Zhiqiu Xu, Saikat Dutta, Mayur Naik, Eric Wong',venue:'ICML ’24 · ES-FoMo Workshop',links:{Paper:'https://openreview.net/pdf?id=1mKtFkElnu'}},
 {title:'VINE: A Foundation Model for Video Understanding',authors:'Amish Sethi*, Jiani Huang*, Matthew Kuo*, Ziyang Li, Mayank Keoliya, Neelay Velingker, Mayur Naik, Ser-Nam Lim',venue:'Foundation model behind ESCA',links:{Project:'https://video-fm.github.io/',Code:'https://github.com/video-fm/LASER_v0',Model:'https://huggingface.co/video-fm/vine_v0'}},
 {title:'Functional Genetic Biomarkers of Alzheimer’s Disease and Gene Expression from Peripheral Blood',authors:'Andrew Ni*, Amish Sethi*, Alzheimer’s Disease Neuroimaging Initiative',venue:'bioRxiv · 2021',links:{Paper:'https://www.biorxiv.org/content/10.1101/2021.01.15.426891v1.full.pdf'}}
];
function papers(){
 return `<section class="archive"><h2 id="dialogTitle">Publications</h2><div class="authors">* Equal contribution &nbsp; · &nbsp; † Equal advising</div>
 <label class="filter"><input type="search" aria-label="Filter publications" placeholder="Search by paper, author or venue"></label>
 <div class="citations">${publications.map(p=>`<article><small class="venue">${p.venue}</small><h3>${p.title}</h3><div class="authors">${p.authors.replace('Amish Sethi','<strong>Amish Sethi</strong>')}</div><div class="refs">${p.id?`<button data-project="${p.id}">${p.id==='sax'?'Explore the experiment':'Summary'}</button>`:''}${Object.entries(p.links).map(([t,u])=>link(u,t)).join('')}</div></article>`).join('')}</div>
 <p class="empty" hidden>No matching papers. Try a different author or keyword.</p><p><a href="publications.html">Full publication page</a></p></section>`;
}
function playSequence(sim,play){
 const control=qs('[data-sequence]',sim);
 const setPlaying=active=>{
  if(!sim.isConnected)return;
  control.innerHTML=active?'<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M5 2v12m6-12v12" stroke="currentColor" stroke-width="3"/></svg>Pause':icon('play',14)+'Play';
 };
 clearInterval(sim.timeline);
 if(!play){sim.timeline=null;setPlaying(false);return}
 let index=Number(qs('[aria-pressed=true]',sim).dataset.frame);
 if(index===3)index=0;
 setPlaying(true);
 showFrame(sim,index);
 sim.timeline=setInterval(()=>{
  if(!sim.isConnected||index===3){playSequence(sim,false);return}
  showFrame(sim,++index);
  if(index===3)playSequence(sim,false);
 },1800);
}
function showFrame(el,i){
 const [img,v]=frames[i];
 qs('.revised',el).src='assets/robot-lab/panel-'+img+'.png';qs('output',el).textContent=v;
 all('[data-frame]',el).forEach(x=>x.setAttribute('aria-pressed',Number(x.dataset.frame)===i));
 const notes=['The first model represents the plant as a single upright cylinder.','The revised model adds individual stems around the center of the plant.','In this rollout, the hand brings the red container alongside the pot.','The final saved version shows the container tilted toward the plant.'];
 qs('.frame-note',el).textContent=notes[i];
}
const walk=()=>`<section class="walk"><h3>How the simulator changes</h3><p>These four snapshots come from one simulated plant-watering task. Compare what the agent observed on the left with the model it built on the right.</p>${simulator()}</section>`;
dlg.addEventListener('close',()=>{dlg.replaceChildren();dlg.removeAttribute('data-page')});
document.addEventListener('input',e=>{
 if(!e.target.closest('.filter'))return;
 const terms=e.target.value.trim().toLowerCase().split(/\s+/);
 const matches=all('.citations article');
 for(const entry of matches)entry.hidden=!terms.every(t=>entry.textContent.toLowerCase().includes(t));
 qs('.archive .empty').hidden=matches.some(x=>!x.hidden);
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-sequence]');
 if(b){const sim=b.closest('.sim');playSequence(sim,!sim.timeline)}
});
