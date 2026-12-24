{
const IMG='/assets/img/',$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
// Drawn into sim-study.html: the player's view buttons, and the diagram of packages.
// The player's views
const V=[['tour','City'],['mon','Flow chart'],['tue','Under the city'],['wed','Subway map'],['thu','Factory'],['fri','Christmas tree']];
$('#sl-tabs').innerHTML=V.map(([k,n],i)=>`<button data-v="${k}" aria-pressed="${!i}">${n}</button>`).join('');
$('#sl-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;all('#sl-tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=$('#sl-vid');const c=b.dataset.v;v.poster=c==='tour'?'/assets/sim-study/tour.jpg':`${IMG}study-machine-series/${c}/poster.png`;v.src=c==='tour'?'/assets/sim-study/tour.mp4':`${IMG}study-machine-series/${c}/loop.mp4`;v.play().catch(()=>{})});

// The packages and what passes between them. Wide and narrow layouts share nodes and edges.
const N={ // id: name, sub, hue, wide [x,y,w,h], narrow [x,y,w,h]
 sd:['sim.data','YAML and SQL workflows','c2',[16,24,200,64],[20,10,156,52]],
 ds:['gsm.datasim','simulates the raw data','c2',[16,173,200,64],[192,10,156,52]],
 sb:['study.builder','builds a whole study in the browser','c5',[330,80,320,250],[20,112,328,170]],
 sm:['study.machine','six views','c4',[810,80,180,64],[20,340,104,52]],
 sv:['safety.viz','safety charts','c4',[810,173,180,64],[132,340,104,52]],
 gv:['gsm.viz','site risk charts','c4',[810,266,180,64],[244,340,104,52]],
 ss:['Sim Study','plays it all','c1',[1060,80,124,250],[20,440,328,52]]};
const E=[ // from, to, wide path, narrow path, dashed, label
 ['ds','sb','M216 205H326','M270 62V108',0,'raw tables'],['sd','sb','M116 88V130H326','M98 62V108',1,'planned'],
 ['sd','sm','M216 44H900V76','M20 30H8V366H16',0,'one example study'],
 ['sb','sm','M650 112H806','M72 282V336',0,'raw tables'],['sb','sv','M650 205H806','M184 282V336',0,'analysis data'],['sb','gv','M650 298H806','M296 282V336',0,'risk results'],
 ['sm','ss','M990 112H1056','M72 392V436'],['sv','ss','M990 205H1056','M184 392V436'],['gv','ss','M990 298H1056','M296 392V436']];
// Edge labels: [x,y,anchor] wide, then narrow (null: no label in that layout)
const L=[[[271,197,'middle'],[276,90,'start']],[[124,118,'start'],[104,90,'start']],[[560,36,'middle'],null],
 [[728,104,'middle'],[72,309,'middle']],[[728,197,'middle'],[184,309,'middle']],[[728,290,'middle'],[296,309,'middle']]];
// Inside study.builder: what it makes, and whose workflows make it
const SB=[['raw tables → analysis data',''],['ADaM, by workr workflows','sm'],['raw tables → site metrics → risk results',''],['by gsm\'s workflows','sm']];
const I={
 ss:['Sim Study','One page that plays a trial on a clock, with a tab for each department.','The built study, plus all three drawing packages','A trial you can play, pause and drag to any day','https://jwildfire.github.io/sim.study/','../sim-study/tour.jpg','Sim Study: a city of sites beside a panel of site risk scores'],
 sd:['sim.data','Simulates raw data from small YAML files of SQL. It is the newest piece.','A seed and a few settings','23 raw tables. Today Sim Study uses one example study; the plan (dashed line) is for sim.data to replace gsm.datasim','https://jwildfire.github.io/sim.data/','study-machine-series/mon/workflow-map-light-1600.png','sim.data\'s tree of workflows, from study to raw tables'],
 ds:['gsm.datasim','Simulates the raw data behind the studies you play. Sim Study uses a modified copy of the package.','Phase, sites, participants and a schedule of visits','13 raw tables, such as participants, visits, labs, vital signs and adverse events, one set per monthly snapshot','https://github.com/jwildfire/gsm.datasim/tree/safety-results-2.1'],
 sb:['study.builder','Builds a whole study in the browser: runs the simulator, then every workflow after it. Analysis data (ADaM) come from workr workflows, YAML files you can read. Site metrics, such as each site\'s adverse event rate, and the risk results come from gsm\'s own workflows.','Your settings, or a published protocol','One study file with every table, from raw to results: analysis data such as ADSL, ADAE, ADLB and ADVS, eight site metrics with a score and a flag for every site, and risk results with the limits where flags begin','https://jwildfire.github.io/study.builder/','projects/study-builder.jpg','study.builder\'s home page, with its steps from raw to reporting'],
 sm:['study.machine','Draws a study as a place: a city, a subway map, a factory, a Christmas tree.','Raw tables, turned into a log of dated events','Six views that can show any day','https://jwildfire.github.io/study.machine/','study-machine-series/wed/poster.png','The subway map view of the pilot study'],
 sv:['safety.viz','Interactive charts for reviewing participant safety.','Analysis data','Adverse event, lab and liver safety charts','https://jwildfire.github.io/safety.viz/','projects/safety-viz.jpg','The safety.viz gallery'],
 gv:['gsm.viz','Charts that compare sites and show which ones are flagged.','Risk results','Scatter, bar and time series charts','https://github.com/Gilead-Public/gsm.viz']};
let cur='ss',wide;
function draw(){const w=$('#sl-chart').clientWidth;if(!w)return;wide=w>=760;const o=wide?3:4,fs=wide?17:13.5,ss=wide?14:12,ls=wide?14:12;
 const node=id=>{const n=N[id],[x,y,W,H]=n[o],box=id==='sb',cx=x+W/2;
  const t=box?`<text x="${x+16}" y="${y+(wide?30:24)}" font-size="${wide?20:fs}" font-weight="600">study.builder</text><text class="sm" x="${x+16}" y="${y+(wide?52:42)}" font-size="${ss}">${n[1]}</text>`+SB.map(([s,c],i)=>`<text${c?` class="${c}"`:''} x="${x+16}" y="${y+(wide?104:76)+i*(wide?30:22)+(i>1?(wide?14:8):0)}" font-size="${wide?(c?13.5:15):(c?11.5:12.5)}">${s}</text>`).join(''):`<text x="${cx}" y="${y+H/2-(wide?3:2)}" text-anchor="middle" font-size="${id==='ss'&&wide?19:fs}" font-weight="600">${n[0]}</text><text class="sm" x="${cx}" y="${y+H/2+(wide?17:15)}" text-anchor="middle" font-size="${ss}">${n[1]}</text>`;
  return `<g class="n ${n[2]}${box?' box':''}${id===cur?' on':''}" data-n="${id}" role="button" tabindex="0" aria-pressed="${id===cur}" aria-label="${n[0]}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="5"/>${t}</g>`};
 const edge=e=>`<path class="${e[4]?'dash ':''}${e[0]===cur||e[1]===cur?'lit':''}" d="${e[wide?2:3]}" marker-end="url(#ah)"/>`;
 const lab=L.map((l,i)=>{const p=l[wide?0:1];return p?`<text class="sm lb" x="${p[0]}" y="${p[1]}" text-anchor="${p[2]}" font-size="${ls}">${E[i][5]}</text>`:''}).join('');
 $('#sl-chart').innerHTML=`<svg viewBox="0 0 ${wide?'1200 352':'360 504'}" role="group" aria-label="How the packages fit together: gsm.datasim simulates raw tables; study.builder turns them into analysis data and risk results; study.machine draws from raw tables, safety.viz from analysis data and gsm.viz from risk results; Sim Study plays all three. sim.data gives study.machine one example study and is planned to replace gsm.datasim."><defs><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" style="fill:var(--sl-soft);stroke:none"/></marker></defs>${E.map(edge).join('')}${Object.keys(N).map(node).join('')}${lab}</svg>`;}
function detail(){const d=I[cur];$('#sl-det').innerHTML=`<div><h2>${d[0]}</h2><p>${d[1]}</p><dl><dt>Takes in</dt><dd>${d[2]}</dd><dt>Gives back</dt><dd>${d[3]}</dd></dl><a href="${d[4]}">Open ${d[0]}</a></div><div>${d[5]?`<img src="${IMG}${d[5]}" alt="${d[6]}">`:''}</div>`}
function pick(g){cur=g.dataset.n;draw();detail();$(`[data-n=${cur}]`).focus({preventScroll:true})}
$('#sl-chart').addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(g)pick(g)});
$('#sl-chart').addEventListener('keydown',e=>{const g=e.target.closest('[data-n]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g)}});
detail();draw();
let lw=0;new ResizeObserver(()=>{const w=$('#sl-chart').clientWidth;if(w&&w!==lw){lw=w;draw()}}).observe($('#sl-chart'));
}
