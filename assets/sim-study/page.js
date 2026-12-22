{
const IMG='/assets/img/',$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
// Drawn into sim-study.html: the player's view buttons, and the map of packages.
// The player's views
const V=[['tour','City'],['mon','Flow chart'],['tue','Under the city'],['wed','Subway map'],['thu','Factory'],['fri','Christmas tree']];
$('#sl-tabs').innerHTML=V.map(([k,n],i)=>`<button data-v="${k}" aria-pressed="${!i}">${n}</button>`).join('');
$('#sl-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;all('#sl-tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=$('#sl-vid');const c=b.dataset.v;v.poster=c==='tour'?'/assets/sim-study/tour.jpg':`${IMG}study-machine-series/${c}/poster.png`;v.src=c==='tour'?'/assets/sim-study/tour.mp4':`${IMG}study-machine-series/${c}/loop.mp4`;v.play().catch(()=>{})});

// The package map. Wide and narrow layouts share nodes and edges.
const N={ // id: name, sub, hue, wide [x,y,w,h], narrow [x,y,w,h]
 sd:['sim.data','YAML and SQL workflows','c2',[16,16,190,56],[16,10,150,48]],
 ds:['gsm.datasim','simulates the raw data','c2',[16,128,190,56],[194,10,150,48]],
 sb:['study.builder','','c5',[290,96,430,300],[12,96,336,246]],
 raw:['Raw tables','13 tables','c5',[312,128,140,56],[24,132,312,44]],
 ad:['Analysis data','ADaM','c5',[558,228,140,56],[128,212,104,48]],
 me:['Site metrics','8, from gsm','c5',[396,320,130,56],[240,212,96,48]],
 re:['Risk results','from gsm','c5',[558,320,140,56],[240,284,96,48]],
 sm:['study.machine','six views','c4',[800,128,160,56],[12,384,108,52]],
 sv:['safety.viz','safety charts','c4',[800,228,160,56],[126,384,108,52]],
 gv:['gsm.viz','site risk charts','c4',[800,320,160,56],[240,384,108,52]],
 ss:['Sim Study','plays it all','c1',[1034,128,150,248],[12,480,336,56]]};
const E=[ // from, to, wide path, narrow path, dashed
 ['ds','raw','M206 156H308','M269 58V128'],['sd','raw','M170 72V100H248V156','M150 58V128',1],
 ['sd','sm','M206 44H880V124','M16 34H5V410H8'],['raw','sm','M452 156H796','M60 176V380'],
 ['raw','ad','M352 184V256H554','M180 176V208'],['raw','me','M352 184V348H392','M288 176V208'],['me','re','M526 348H554','M288 260V280'],
 ['ad','sv','M698 256H796','M180 260V380'],['re','gv','M698 348H796','M294 332V380'],
 ['sm','ss','M960 156H1030','M66 436V476'],['sv','ss','M960 256H1030','M180 436V476'],['gv','ss','M960 348H1030','M294 436V476']];
const I={
 ss:['Sim Study','One page that plays a trial on a clock, with a tab for each department.','The built study, plus all three drawing packages','A trial you can play, pause and drag to any day','https://jwildfire.github.io/sim.study/','projects/sim-study.jpg','Sim Study: a city of sites beside a panel of site risk scores'],
 sd:['sim.data','Simulates raw data from small YAML files of SQL. It is the newest piece.','A seed and a few settings','23 raw tables. Today Sim Study uses one example study; the plan (dashed line) is for sim.data to replace gsm.datasim','https://jwildfire.github.io/sim.data/','study-machine-series/mon/workflow-map-light-1600.png','sim.data\'s tree of workflows, from study to raw tables'],
 ds:['gsm.datasim','Simulates the raw data behind the studies you play. Sim Study uses a modified copy of Gilead\'s package.','Phase, sites, participants and a schedule of visits','Raw tables, one set per monthly snapshot','https://github.com/jwildfire/gsm.datasim/tree/safety-results-2.1'],
 sb:['study.builder','Builds a whole study in the browser: runs the simulator, then every workflow after it.','Your settings, or a published protocol','One study file with every table, from raw to results','https://jwildfire.github.io/study.builder/','projects/study-builder.jpg','study.builder\'s home page, with its steps from raw to reporting'],
 raw:['Raw tables','What a study database would hold: participants, visits, labs, vital signs, adverse events and more.','gsm.datasim','Everything else in the study is made from these 13 tables','https://jwildfire.github.io/study.builder/study.html'],
 ad:['Analysis data','ADaM tables shaped for charts of participants. Each is made by a workr workflow, a YAML file you can read.','Raw tables','ADSL, ADAE, ADLB, ADVS and others','https://jwildfire.github.io/study.builder/study.html'],
 me:['Site metrics','Eight measures of how each site is doing, such as its adverse event rate, worked out by gsm\'s own workflows.','Raw tables','A score and a flag for every site','https://gilead-biostats.github.io/gsm.core/'],
 re:['Risk results','The metrics in the shape a chart reads, with the limits where flags begin.','Site metrics','Results, bounds, groups and metrics tables','https://gilead-biostats.github.io/gsm.core/'],
 sm:['study.machine','Draws a study as a place: a city, a subway map, a factory, a Christmas tree.','Raw tables, turned into a log of dated events','Six views that can show any day','https://jwildfire.github.io/study.machine/','study-machine-series/wed/poster.png','The subway map view of the pilot study'],
 sv:['safety.viz','Interactive charts for reviewing participant safety.','Analysis data','Adverse event, lab and liver safety charts','https://jwildfire.github.io/safety.viz/','projects/safety-viz.jpg','The safety.viz gallery'],
 gv:['gsm.viz','Charts that compare sites and show which ones are flagged.','Risk results','Scatter, bar and time series charts','https://github.com/Gilead-Public/gsm.viz','KRI']};
let cur='ss',wide;
function draw(){const w=$('#sl-chart').clientWidth;if(!w)return;wide=w>=760;const o=wide?3:4,fs=wide?17:13.5,ss=wide?14:12;
 const node=id=>{const n=N[id],[x,y,W,H]=n[o],box=id==='sb',cx=x+W/2;
  const t=box?`<text x="${x+14}" y="${y+(wide?23:22)}" font-size="${fs}" font-weight="600">study.builder</text>`:id==='raw'&&!wide?`<text x="${cx}" y="${y+27}" text-anchor="middle" font-size="${fs}" font-weight="600">Raw tables</text>`:`<text x="${cx}" y="${y+H/2-(wide?3:2)}" text-anchor="middle" font-size="${id==='ss'&&wide?21:fs}" font-weight="600">${n[0]}</text><text class="sm" x="${cx}" y="${y+H/2+(wide?17:15)}" text-anchor="middle" font-size="${ss}">${n[1]}</text>`;
  return `<g class="n ${n[2]}${box?' box':''}${id===cur?' on':''}" data-n="${id}" role="button" tabindex="0" aria-pressed="${id===cur}" aria-label="${n[0]}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="5"/>${t}</g>`};
 const inBox=['raw','ad','me','re'];
 const edge=e=>{const lit=e[0]===cur||e[1]===cur||(cur==='sb'&&inBox.includes(e[0])!==inBox.includes(e[1]));return `<path class="${e[4]?'dash ':''}${lit?'lit':''}" d="${e[wide?2:3]}" marker-end="url(#ah)"/>`};
 const lab=wide?`<text class="sm" x="560" y="36" text-anchor="middle" font-size="14">one example study</text><text class="sm" x="182" y="92" font-size="14">planned</text>`:`<text class="sm" x="156" y="82" font-size="12">planned</text>`;
 $('#sl-chart').innerHTML=`<svg viewBox="0 0 ${wide?'1200 412':'360 546'}" role="group" aria-label="How the packages fit together: gsm.datasim simulates raw tables, study.builder turns them into analysis data and site risk results, study.machine, safety.viz and gsm.viz draw them, and Sim Study plays it all"><defs><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" style="fill:var(--sl-soft);stroke:none"/></marker></defs>${node('sb')}${E.map(edge).join('')}${Object.keys(N).filter(k=>k!=='sb').map(node).join('')}${lab}</svg>`;}
function detail(){const d=I[cur];$('#sl-det').innerHTML=`<div><h2>${d[0]}</h2><p>${d[1]}</p><dl><dt>Takes in</dt><dd>${d[2]}</dd><dt>Gives back</dt><dd>${d[3]}</dd></dl><a href="${d[4]}">Open ${d[0]}</a></div><div>${d[5]==='KRI'?'<svg class="ch" data-kri viewBox="0 0 460 202" role="img" aria-label="Adverse events by days on study for each site, with flag limits"></svg>':d[5]?`<img src="${IMG}${d[5]}" alt="${d[6]}">`:''}</div>`;kri()}
function pick(g){cur=g.dataset.n;draw();detail();$(`[data-n=${cur}]`).focus({preventScroll:true})}
$('#sl-chart').addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(g)pick(g)});
$('#sl-chart').addEventListener('keydown',e=>{const g=e.target.closest('[data-n]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g)}});

// gsm.viz's picture: the pilot study's adverse event rate by site, from assets/sim-study/data.js
function kri(){const l=Math.log,x=d=>34+(l(d)-l(60))/(l(3000)-l(60))*412,y=n=>158-n/115*145;
 const line=(k,c,dash)=>`<polyline fill="none" stroke="${c}" stroke-width="1.6" ${dash?'stroke-dasharray="5 4"':''} points="${BOUNDS[k].filter(p=>p[1]<=112&&p[1]>=0).map(p=>x(p[0]).toFixed(1)+','+y(p[1]).toFixed(1)).join(' ')}"/>`;
 all('[data-kri]').forEach(s=>s.innerHTML=line('0','var(--sl-soft)',1)+line('-1','var(--sl-s1)')+line('2','var(--sl-s1)')+`<line x1="34" x2="446" y1="158" y2="158" stroke="var(--sl-rule)"/>`+[100,300,1000,3000].map(d=>`<text class="g" x="${x(d)}" y="175" text-anchor="${d===3000?'end':'middle'}">${d.toLocaleString('en-US')}</text>`).join('')+`<text class="g" x="34" y="197">Days on study</text><text class="g" x="34" y="14">Adverse events</text><text class="g" x="28" y="${y(50)+4}" text-anchor="end">50</text>`+KRI.map(k=>`<circle cx="${x(k[1])}" cy="${y(k[2])}" r="${k[0]==='9432'?7:4.5}" fill="${k[3]?'var(--sl-s1)':'var(--sl-s4)'}" stroke="var(--sl-card)"/>`).join('')+`<path d="M${x(565)} ${y(10)-9}V${y(42)}" stroke="var(--sl-ink)" fill="none"/><text x="${x(565)}" y="${y(42)-6}" text-anchor="middle" font-weight="600">Site 9432</text>`)}
detail();draw();
let lw=0;new ResizeObserver(()=>{const w=$('#sl-chart').clientWidth;if(w&&w!==lw){lw=w;draw()}}).observe($('#sl-chart'));
}
