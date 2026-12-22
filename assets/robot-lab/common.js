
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
const featuredDetails=[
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
// Resolve research images relative to the installed assets, never to a remote host.
const assetRoot=new URL('../../',document.currentScript.src);
const assetUrl=path=>new URL(path,assetRoot).href;
const imageUrl=p=>assetUrl('images/'+p.image);
const thumbUrl=p=>assetUrl('images/'+(p.thumbnail||p.image));
const thumb=p=>p.id==='sax'?`<svg class="thumb sax-thumb" viewBox="0 0 310 170" role="img" aria-label="${p.alt}" preserveAspectRatio="xMidYMid slice"><image href="${imageUrl(p)}" width="1548" height="345" x="-851" y="-83"/></svg>`:`<img class="thumb${p.contain?" paper-thumb":""}" src="${thumbUrl(p)}" alt="${p.thumbnailAlt||p.alt}" decoding="async" loading="eager">`;
const saxPanel=name=>assetUrl('assets/robot-lab/panel-'+name+'.png');
const frames=[['006','v1'],['007','v11'],['008','v132'],['009','v147']];
const simulator=()=>`<div class="sim"><div class="sim-display"><figure><img src="${saxPanel('000')}" alt="Reference scene with a potted plant" width="408" height="408"><figcaption>Observed scene</figcaption></figure><figure><img class="revised" src="${saxPanel('009')}" alt="Agent-built simulator of the plant" width="384" height="384"><figcaption>Simulator <output>v147</output></figcaption></figure></div><div class="sim-buttons" aria-label="Choose a simulator version"><button data-sequence>${icon('play',14)}Play</button>${frames.map(([,v],j)=>`<button data-frame="${j}" aria-pressed="${j===3}">${v}</button>`).join('')}</div><div class="frame-note" aria-live="polite">The final saved version shows the container tilted toward the plant.</div></div>`;

function detail(id){
 if(id==='publications')return papers();
 const p=publications.find(x=>x.id===id);
 if(!p)return `<div class="about-top"><img src="images/new_amish.jpg" alt="Amish Sethi"><h2 id="dialogTitle">Amish Sethi</h2></div>${profile}<p><a href="about.html">Full biography, news, awards and service</a></p>${socials(true)}`;
 return `<small class="venue">${p.venueUrl?link(p.venueUrl,p.venue):p.venue}</small><h2 id="dialogTitle">${p.title}</h2><div class="authors">${p.authorHtml||p.authors.replace('Amish Sethi','<strong>Amish Sethi</strong>')}${id==='sax'?'<br>† Equal advising':''}</div>${p.image?link(imageUrl(p),`<img class="diagram" src="${imageUrl(p)}" alt="${p.alt}">`):''}${p.imageCaption?`<p class="figure-caption">${p.imageCaption}</p>`:''}<p>${p.detail}</p>${p.result?`<p>${p.result}</p>`:''}${id==='sax'?walk():''}<div class="socials">${Object.entries(p.links).map(([t,u])=>link(u,t)).join('')}</div>`;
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
// Complete union of the publications page and the December 2026 CV.
// Retain the four existing project summaries and use the source metadata for the others.
const publications=[
 {...featuredDetails[0], links:{'Full-size figure':'images/sax-figure-1.jpg','Project':'publications.html#sax'}},
 {id:'robomme',title:'Can a Frontier VLM Serve as a Robot Policy for Memory-Dependent Manipulation?',authors:'Jack B. Jedlicki, Amish Sethi, Heng Yang',venue:'arXiv preprint, October 2026',image:'robomme-system.png',thumbnail:'robomme-movecube.jpg',thumbnailAlt:'MoveCube rollout in RoboMME: front and wrist camera views of the simulated robot moving a cube to a target.',alt:'The model reads episode history, predicts a waypoint and receives new camera frames after each action.',contain:true,brief:'A frozen vision-language model uses episode history to control a robot on memory-dependent manipulation tasks.',detail:'A frozen vision-language model keeps the episode history in context and directly commands the robot’s end-effector and gripper. It succeeded on 92.1% of 800 RoboMME test episodes across 16 memory-dependent manipulation tasks without benchmark-specific training.',links:{arXiv:'https://arxiv.org/abs/2610.17350',Website:'https://embodied-astra.github.io/', 'Code & logs':'https://github.com/jackbjed/embodied-astra-robomme'}},
 {id:'crosssearch',title:'CrossSearch: Benchmarking Multimodal Agents on Tasks Requiring Both Local Files and Live Web Evidence',authors:'Amish Sethi, Peter Jiashu Shen, Aiden Ryou, Brandon Y. Yang, Spencer Mateega, Sam Jung',venue:'Under review at TheWebConf (WWW) 2027',image:'crosssearch-performance.svg',imageCaption:'Cost versus full-credit rate in the blog’s 14-model evaluation.',alt:'CrossSearch blog figure: full credit versus agent cost per fully correct answer for fourteen models.',contain:true,brief:'A benchmark of 100 expert-written tasks that require evidence from both local files and the live web.',detail:'CrossSearch evaluates 10 frontier models over 3,000 graded rollouts on tasks requiring evidence from both a local workspace and the live web. The dataset includes the grading protocol, harness adapters, and rollouts.',links:{Blog:'https://www.afterquery.com/blog/crosssearch',Dataset:'https://huggingface.co/datasets/AfterQuery/CrossSearch'}},
 {...featuredDetails[2],venue:'NeurIPS 2026',links:{...featuredDetails[2].links,'Model checkpoints':'https://huggingface.co/ASethi04/vgl-checkpoints'}},
 {...featuredDetails[1],venue:'CoRL 2026 UMI Arena Workshop',links:{...featuredDetails[1].links,Hardware:'https://branyang02.github.io/umi-live/hardware.html'}},
 {id:'ravla',title:'Retrieval-Augmented Vision-Language-Action Model',authors:'Jiani Huang*, Amish Sethi*, Brandon Y. Yang*, Yuchen Zheng, Christopher Watson, Jianing Qian, Mayur Naik, Dinesh Jayaraman',venue:'Senior thesis, University of Pennsylvania, 2026',image:'vla_web.png',alt:'Retrieval-Augmented VLA research diagram',contain:true,brief:'Retrieves and adapts similar robot demonstrations to guide a policy in a new scene.',detail:'RA-VLA retrieves a semantically similar demonstration from a large robot dataset, warps it to the current scene with a multimodal language model, and overlays it as guidance for a fine-tuned policy. It improves task success on the RoboLab-120 simulator and real-world tasks with no new demonstrations collected.',links:{'Related essay':'blog/why-retrieval-belongs-in-robot-learning.html'}},
 {...featuredDetails[3],venue:'NeurIPS 2025 · Spotlight, top 3%',links:{...featuredDetails[3].links,Code:'https://github.com/video-fm/LASER','Google Blog':'https://opensource.googleblog.com/2025/12/grounding-embodied-agents-with-scene-graphs-accelerated-by-jax.html'}},
 {id:'delta',title:'Delta Activations: A Representation for Finetuned Large Language Models',authors:'Zhiqiu Xu*, Amish Sethi*, Mayur Naik, Ser-Nam Lim',venue:'NeurIPS 2025 ER Workshop',image:'delta_activations.png',alt:'Delta Activations research figure',contain:true,brief:'Represents finetuned language models through shifts in their internal activations for task-based retrieval.',detail:'Delta Activations represent a finetuned model by how its internal activations shift from a base model, which clusters models by domain and enables task-based retrieval. I led the experiments and released more than 700 finetuned open-source models on Hugging Face.',links:{arXiv:'https://arxiv.org/abs/2509.04442',Website:'https://oscarxzq.github.io/delta_activation/'}},
 {id:'dolphin',title:'Dolphin: A Programmable Framework for Scalable Neurosymbolic Learning',authors:'Aaditya Naik, Jason Liu, Claire Wang, Amish Sethi, Saikat Dutta, Mayur Naik, Eric Wong',venue:'ICML 2025',image:'dolphin.png',alt:'Dolphin research diagram',contain:true,brief:'Combines symbolic reasoning with neural computation for scalable neurosymbolic learning.',detail:'Dolphin pairs symbolic reasoning with neural computation on a CPU and GPU hybrid, reaching up to 62 times faster convergence than baselines across 13 benchmarks that span text, image, and video.',links:{arXiv:'https://arxiv.org/abs/2410.03348'}},
 {id:'clam',title:'CLAM: Unifying Finetuning, Quantization, and Pruning by Chaining LLM Adapter Modules',authors:'Neelay Velingker, Amish Sethi*, Jason Liu*, William Dodds*, Zhiqiu Xu, Saikat Dutta, Mayur Naik, Eric Wong',venue:'ICML 2024 ES-FoMo Workshop',image:'clam.png',alt:'CLAM research diagram',contain:true,brief:'Unifies finetuning, quantization and pruning through composable LLM adapter modules.',detail:'CLAM unifies finetuning, quantization, and pruning as weight-based adaptations that chain freely, letting CLAM compositions match uncompressed models while using 86 percent fewer bits.',links:{Paper:'https://openreview.net/pdf?id=1mKtFkElnu'}},
 {id:'vine',title:'VINE: A Foundation Model for Video Understanding',authors:'Amish Sethi*, Jiani Huang*, Matthew Kuo*, Ziyang Li, Mayank Keoliya, Neelay Velingker, Mayur Naik, Ser-Nam Lim',venue:'Open model · Foundation model behind ESCA',image:'vine.png',alt:'VINE foundation model research figure',contain:true,brief:'A promptable video foundation model that produces probabilistic spatio-temporal scene graphs.',detail:'VINE turns video into probabilistic scene graphs of entities, attributes, and relations. Trained on more than 87,000 videos with neurosymbolic learning, it is promptable and finetunable for many downstream tasks.',links:{Website:'https://video-fm.github.io',Code:'https://github.com/video-fm/LASER_v0',Model:'https://huggingface.co/video-fm/vine_v0',Dataset:'https://huggingface.co/datasets/video-fm/ESCA-video-87K'}},
 {id:'alz',title:"Functional Genetic Biomarkers of Alzheimer's Disease and Gene Expression from Peripheral Blood",authors:"Andrew Ni*, Amish Sethi*, Alzheimer's Disease Neuroimaging Initiative",venue:'bioRxiv, 2021 · ISEF Finalist',image:'alz.png',alt:"Alzheimer's biomarkers research figure",contain:true,brief:"Uses peripheral blood gene expression to identify functional genetic biomarkers of Alzheimer's disease.",detail:"Using clustering and dimensionality reduction, this work found genes that differ in Alzheimer's and predicted the disease from peripheral blood gene expression with 98 percent accuracy.",links:{Paper:'https://www.biorxiv.org/content/10.1101/2021.01.15.426891v1.full.pdf'}}
];

// Original coauthor and conference hyperlinks from the complete publications page.
const originalMetadata={
 "sax": {
  "authorHtml": "<strong>Amish Sethi</strong>, Haldun Balim, Hansen Lillemark, Yilun Du<sup>†</sup>, Heng Yang<sup>†</sup>"
 },
 "robomme": {
  "authorHtml": "Jack B. Jedlicki, <strong>Amish Sethi</strong>, Heng Yang"
 },
 "vgl": {
  "authorHtml": "<strong>Amish Sethi</strong>, <a href=\"https://boyazeng.github.io/\" target=\"_blank\" rel=\"noopener\">Boya Zeng</a>, <a href=\"https://wenhaochai.com/\" target=\"_blank\" rel=\"noopener\">Wenhao Chai</a>, <a href=\"https://liuzhuang13.github.io/\" target=\"_blank\" rel=\"noopener\">Zhuang Liu</a>",
  "venueUrl": "https://neurips.cc/Conferences/2026"
 },
 "umi": {
  "authorHtml": "Govind Velamoor*, Adrian Lin*, Sam Jung, Spencer Mateega, Brandon Y. Yang&dagger;, <strong>Amish Sethi</strong>&dagger;",
  "venueUrl": "https://www.corl.org"
 },
 "ravla": {
  "authorHtml": "<a href=\"https://www.cis.upenn.edu/~jianih/\" target=\"_blank\" rel=\"noopener\">Jiani Huang</a>*, <strong>Amish Sethi</strong>*, Brandon Y. Yang*, Yuchen Zheng, <a href=\"https://cwatson1998.github.io/\" target=\"_blank\" rel=\"noopener\">Christopher Watson</a>, <a href=\"https://www.grasp.upenn.edu/people/jianing-aurora-qian/\" target=\"_blank\" rel=\"noopener\">Jianing Qian</a>, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>, <a href=\"https://www.seas.upenn.edu/~dineshj/\" target=\"_blank\" rel=\"noopener\">Dinesh Jayaraman</a>"
 },
 "esca": {
  "authorHtml": "<a href=\"https://www.cis.upenn.edu/~jianih/\" target=\"_blank\" rel=\"noopener\">Jiani Huang</a>, <strong>Amish Sethi</strong>*, Matthew Kuo*, Mayank Keoliya, <a href=\"https://nvelingker.github.io\" target=\"_blank\" rel=\"noopener\">Neelay Velingker</a>, JungHo Jung, Ziyang Li, <a href=\"https://sites.google.com/site/sernam\" target=\"_blank\" rel=\"noopener\">Ser-Nam Lim</a>, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>",
  "venueUrl": "https://neurips.cc/Conferences/2025"
 },
 "delta": {
  "authorHtml": "<a href=\"https://oscarxzq.github.io\" target=\"_blank\" rel=\"noopener\">Zhiqiu Xu</a>*, <strong>Amish Sethi</strong>*, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>, <a href=\"https://sites.google.com/site/sernam\" target=\"_blank\" rel=\"noopener\">Ser-Nam Lim</a>",
  "venueUrl": "https://efficient-reasoning.github.io/"
 },
 "dolphin": {
  "authorHtml": "Aaditya Naik, Jason Liu, Claire Wang, <strong>Amish Sethi</strong>, Saikat Dutta, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>, Eric Wong",
  "venueUrl": "https://icml.cc/Conferences/2025"
 },
 "clam": {
  "authorHtml": "<a href=\"https://nvelingker.github.io\" target=\"_blank\" rel=\"noopener\">Neelay Velingker</a>, <strong>Amish Sethi</strong>*, Jason Liu*, William Dodds*, <a href=\"https://oscarxzq.github.io\" target=\"_blank\" rel=\"noopener\">Zhiqiu Xu</a>, Saikat Dutta, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>, Eric Wong",
  "venueUrl": "https://icml.cc/Conferences/2024"
 },
 "vine": {
  "authorHtml": "<strong>Amish Sethi</strong>*, <a href=\"https://www.cis.upenn.edu/~jianih/\" target=\"_blank\" rel=\"noopener\">Jiani Huang</a>*, Matthew Kuo*, Ziyang Li, Mayank Keoliya, <a href=\"https://nvelingker.github.io\" target=\"_blank\" rel=\"noopener\">Neelay Velingker</a>, <a href=\"https://www.cis.upenn.edu/~mhnaik/\" target=\"_blank\" rel=\"noopener\">Mayur Naik</a>, <a href=\"https://sites.google.com/site/sernam\" target=\"_blank\" rel=\"noopener\">Ser-Nam Lim</a>"
 },
 "alz": {
  "authorHtml": "Andrew Ni*, <strong>Amish Sethi</strong>*, Alzheimer's Disease Neuroimaging Initiative"
 },
 "crosssearch": {
  "venueUrl": "https://www2027.thewebconf.org/"
 }
};
for(const p of publications)Object.assign(p,originalMetadata[p.id]||{});

const researchImagePreloads=[...new Set([...publications.map(imageUrl),saxPanel('000'),...frames.map(([name])=>saxPanel(name))])].map(src=>{const img=new Image();img.src=src;return img;});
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
 qs('.revised',el).src=saxPanel(img);qs('output',el).textContent=v;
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
