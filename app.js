{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TMICON='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2h5"/></svg>';
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fmtD=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const fmtDY=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const fmtT=ms=>new Date(ms).toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit'});
const st=lb=>{const s=Math.floor(lb/14+1e-9);const r=Math.round((lb-s*14)*2)/2;return s+'st '+r+'lb'};
const num=n=>Math.round(n).toLocaleString('en-GB');
const GOAL=168, RUN0={date:'2026-12-09',km:4.0}, HEIGHT_M=1.753, KCAL=2000, PROT=130;
const MILES=[{lb:186,n:'13st 4lb'},{lb:181,n:'Out of the 13s'},{lb:178,n:'12st 10lb'},{lb:175,n:'12st 7lb'},{lb:171,n:'12st 3lb'},{lb:168,n:'12 stone'}];
const LEVELS=[
 {n:'Wall stop, knees',h:'Kneel facing a wall about an arm and a half away. Roll until the wheel taps the wall, come back. 3 × 8.',r:'3 × 8'},
 {n:'Full knee rollout',h:'On your knees, no wall: roll as far as you can with a flat back. 3 × 10.',r:'3 × 10'},
 {n:'Knee rollout with pause',h:'Hold 2 seconds at the far point. 3 × 8.',r:'3 × 8'},
 {n:'Slow knee rollouts',h:'3 seconds out, 3 seconds back. 3 × 12.',r:'3 × 12'},
 {n:'Standing to the wall',h:'Standing, feet wide, wheel stops at a wall close to your feet. Each week move a few centimetres further away. 3 × 5.',r:'3 × 5'},
 {n:'Standing negatives',h:'Roll out standing as far as you can, lower to your knees, roll back on your knees. 3 × 4.',r:'3 × 4'},
 {n:'Long wall rollout',h:'Wall far enough that you are nearly flat. 3 × 5.',r:'3 × 5'},
 {n:'One standing rollout',h:'Full standing rollout and back, no wall. One clean rep. The big one.',r:'1 clean rep'},
 {n:'Standing sets',h:'3 × 5 full standing rollouts.',r:'3 × 5'},
 {n:'The egg hop',h:'Roll out, lift and hop the wheel over a line of eggs and back without touching one. Start with plastic eggs.',r:'Clear the eggs',boss:1}
];
const LSTEPS=[
 ['3 × 4 to the wall','3 × 6','3 × 8','3 × 8, slow on the way back','3 × 8 slow, flat back on every rep'],
 ['3 × 10, nearly to the bottom','3 × 10, one rep each set all the way flat','3 × 10, last 3 reps of each set flat','3 × 10, every rep flat','3 × 10 flat, slow on the way back'],
 ['3 × 5 with the 2-second pause','3 × 6','3 × 7','3 × 8','3 × 8, flat back on every pause'],
 ['3 × 6 slow','3 × 8 slow','3 × 10 slow','3 × 12 slow','3 × 12 slow, no rushing the last reps'],
 ['3 × 3 to a wall close to your feet','3 × 5 at that wall','Move the wall a few cm: 3 × 5','Move it again: 3 × 5','3 × 5 at the furthest wall, back flat'],
 ['3 × 2 negatives','3 × 3','3 × 4','3 × 4, a little further out each rep','3 × 4, all the way to flat'],
 ['3 × 3 nearly flat','3 × 4','3 × 5','3 × 5 with a 1-second pause','3 × 5 with the pause, back flat'],
 ['Standing negative all the way to flat','From flat, roll back a few cm','From flat, roll halfway back','One full rep, no wall','One full rep again, cleanly'],
 ['2 full reps in a session','3 × 2','3 × 3','3 × 4','3 × 5'],
 ['Hop over one plastic egg','Three plastic eggs','A line of plastic eggs','One real egg (on a towel)','Clear a line of real eggs']
];
/* A level passes after AB_NEED clean sessions (one a day, each ticks the next step) AND at least AB_DAYS days on the level. */
const AB_NEED=5,AB_DAYS=7,AB_FROM='2026-12-15';
/* 1.3.4: weekly rule. Good days needed in a Mon-Sun week, per activity. Hit it and you move up the next Monday. */
const AB_WEEK={r:5,p:4,b:5},AB_START='2026-12-14';
LEVELS.forEach((l,i)=>l.st=LSTEPS[i]);
const LVNAMES=['Warming up','Getting going','Regular','Committed','Strong','Trail runner','Summit hunter','Iron core','Legend'];
const SLEEP=[['1:30am',90],['1:00am',60],['12:30am',30],['12:00am',0]];
const STEPL=[5000,6000,7000,8000,9000,10000];
const FASTL=[1,4,10,25,52];
const RGOALS=[['g1','Run 5k without stopping, three times'],['g2','First visit to the gym'],['g3','Incline walk 10% for 20 min'],['g4','Incline walk 12% for 30 min at 5 km/h'],['g5','Stair climber 15 min non-stop'],['g6','Stair climber 30 floors'],['g7','First parkrun'],['g8','5k under 30 min at the gym']];
const FOODS=[
 ['Zinger burger',450,28,'take'],['Fillet burger',455,30,'take'],['KFC regular fries',260,3,'take'],['KFC large fries',370,4,'take'],['KFC chicken piece',230,18,'take'],
 ['Pizza: whole',1800,70,'treat'],['Pizza: half',900,35,'treat'],['Kind PB bar',210,7,'snack'],['2 easy peelers',70,1,'snack'],['Cinnamon bun',350,5,'treat'],['Chocolate mousse pot',110,3,'treat'],
 ['Football burger',550,25,'take'],['Chinese takeaway',1100,35,'take'],['Curry + rice + naan',1300,40,'take'],['Fish and chips',1100,40,'take'],['Restaurant meal',1200,45,'take'],
 ['My Protein meal',450,35,'meal'],['Jacket potato + tuna',450,30,'meal'],['Sandwich',400,20,'meal'],['Protein shake',150,25,'snack'],['Greek yoghurt pot',100,15,'snack']
];

/* ---------- storage: on this phone first, synced through your helper ---------- */
const LS='summit12',CFG='summit12-cfg',PEND='summit12-pend';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let E=rd(LS)||{},cfg=rd(CFG)||{},pend=rd(PEND)||{set:{},del:[]};
const keepLocal=()=>{wr(LS,E);wr(PEND,pend)};
const syncOn=()=>!!(cfg.url&&cfg.token);
function setSync(t){const s=$('sync');if(s)s.textContent=t}
function put(k,v){if(v==null){delete E[k];delete pend.set[k];if(!pend.del.includes(k))pend.del.push(k)}else{E[k]=v;pend.set[k]=v;pend.del=pend.del.filter(x=>x!==k)};flushSoon()}
function save(k,v){put(k,v);keepLocal();render()}
async function api(path,opt={}){const r=await fetch(cfg.url.replace(/\/+$/,'')+path,{...opt,headers:{'Authorization':'Bearer '+cfg.token,'Content-Type':'application/json',...(opt.headers||{})}});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||('Error '+r.status)),{status:r.status});return j}
function applyRemote(remote){E={...remote};for(const k in pend.set)E[k]=pend.set[k];pend.del.forEach(k=>delete E[k]);keepLocal();render()}
let flushT=null,busy=false;
function flushSoon(){if(!syncOn())return;clearTimeout(flushT);flushT=setTimeout(flush,800)}
async function flush(){if(!syncOn()||busy)return;if(!Object.keys(pend.set).length&&!pend.del.length)return;busy=true;
 const sent=pend;pend={set:{},del:[]};wr(PEND,pend);
 try{const res=await api('/data',{method:'POST',body:JSON.stringify(sent)});applyRemote(res.entries||{});setSync('Synced · phone and computer stay in step')}
 catch(e){pend={set:{...sent.set,...pend.set},del:[...new Set([...sent.del,...pend.del])]};for(const k in pend.set)pend.del=pend.del.filter(x=>x!==k);wr(PEND,pend);setSync(e.status===401?'Sync token is wrong: check Settings':'Offline: saved on this phone, will sync later')}
 finally{busy=false;if(Object.keys(pend.set).length||pend.del.length)flushSoon()}}
async function pull(){if(!syncOn()){setSync('Saved on this phone · set up sync in Settings');return}
 try{const res=await api('/data');const remote=res.entries||{};
  if(!cfg.synced){for(const k in E)if(!(k in remote))pend.set[k]=E[k];cfg.synced=true;wr(CFG,cfg)}
  applyRemote(remote);setSync('Synced · phone and computer stay in step');flush()}
 catch(e){setSync(e.status===401?'Sync token is wrong: check Settings':'Offline: saved on this phone, will sync later')}}

/* ---------- days: your day runs until 5am ---------- */
const dayDate=()=>{const d=new Date();if(d.getHours()<5)d.setDate(d.getDate()-1);d.setHours(0,0,0,0);return d};
const today=()=>ymd(dayDate());
let qOff=0,qShowDone=false; const qDate=()=>addDays(dayDate(),-qOff);
let fdOff=0; const fdDay=()=>ymd(addDays(dayDate(),-fdOff));
const byPre=p=>Object.keys(E).filter(k=>k.startsWith(p)).sort().map(k=>({key:k,date:k.slice(2,12),...E[k]}));
const START=()=>E['c-start']||{date:'2026-12-09',lb:188};
const weights=()=>{const s=START(),w=byPre('w-').filter(x=>x.date>=s.date);return w.length&&w[0].date===s.date?w:[s,...w]};
const runs=()=>[RUN0,...byPre('r-').filter(x=>x.date!==RUN0.date)];
const dayDoc=d=>E['d-'+d]||{};
const dayT=d=>dayDoc(d).t||[];
const curLb=()=>{const w=weights();return w[w.length-1].lb};
const abLv=()=>(E['c-ab']&&E['c-ab'].lv)||0;
function migrateAb(){migrateAb2();let c=E['c-ab'];if(c.v>=4)return;
 if(c.v<3){const lv=c.lv||0,s={...(c.s||{})},since={...(c.since||{})};s[lv]=0;since[lv]=AB_FROM>today()?AB_FROM:today();c={...c,s,since,v:3}}
 /* 1.3.4: weekly scoring from Mon 14 Dec. Keep the level and today's plank time; balance becomes one stage for both feet. */
 const pt=Math.min(120,30+5*plankWeeks(parse(AB_START))),B=balSt();
 put('c-bal',{...B,st:B.st!=null?B.st:Math.min(B.r||0,B.l||0)});put('c-ab',{...c,v:4,wk:AB_START,pt,pw:{},hist:[]});keepLocal()}
function migrateAb2(){const c=E['c-ab'];if(c&&c.v>=2)return;const old=(c&&c.lv)||0,s={};if(c&&c.s)for(const k in c.s)if(+k>=1)s[+k-1]=c.s[k];
 const lv=old<=2?1:old-1;if(old<=2)s[1]=Math.max(s[1]||0,1);put('c-ab',{lv,s,v:2});keepLocal()}
const sleepI=()=>(E['c-sleep']&&E['c-sleep'].i)||0;
const maxRun=()=>Math.max(...runs().map(r=>r.km));
const nextRun=()=>Math.min(5,Math.round((maxRun()+0.1)*10)/10);
const isRunDay=g=>g!==2&&g!==4;
function fiveKDate(){let left=Math.round((5-maxRun())*10);if(left<=0)return null;
 let d=dayDate();if(runs().some(r=>r.date===today()))d=addDays(d,1);
 for(let i=0;i<400;i++){if(isRunDay(d.getDay())){left--;if(!left)return d}d=addDays(d,1)}return null}
const weekStart=(d=dayDate())=>addDays(d,-((d.getDay()+6)%7));
const foods=()=>byPre('n-').map(x=>({...x,date:x.d}));
const foodsOn=d=>foods().filter(x=>x.d===d);
const steps7=()=>{let s=0,n=0;for(let i=0;i<7;i++){const v=dayDoc(ymd(addDays(dayDate(),-i))).steps;if(v){s+=v;n++}}return n?s/n:0};
const sleepHits7=()=>{let n=0;for(let i=0;i<7;i++)if(dayT(ymd(addDays(dayDate(),-i))).includes('sleep'))n++;return n};

/* ---------- quests ---------- */
const DEF={
 move:{d:[0,1,3,5,6],t:()=>maxRun()<5?'Run '+nextRun().toFixed(1)+' km':'Move: run, stairs or incline walk',s:()=>maxRun()<5?'100m more than last time':'Mix it up to save the legs'},
 yoga:{d:[2],t:()=>'Yoga',s:()=>'Your Tuesday class'},
 pt:{d:[4],t:()=>'PT session',s:()=>'Ask your PT to check the left shoulder'},
 steps:{d:[0,1,2,3,4,5,6],t:g=>'Steps: '+(isRunDay(g)?'6,000':'4,000'),s:g=>isRunDay(g)?'Your run is about 4,000 already':'Walk to class or the gym; walk while an agent runs'},
 wedplan:{d:[2],t:()=>"Pick Wednesday's dinner",s:()=>"On the Fast tab. Decide while you're full"},
 tuedin:{d:[2],t:()=>'Dinner, then start the fast',s:()=>'Tap Start on the Fast tab when you finish'},
 fast:{d:[3],t:()=>'Hold the fast to dinner',s:()=>'Water, black coffee, tea. Hunger waves pass'},
 brk:{d:[3],t:()=>'Break it with a protein meal',s:()=>{const b=E['c-brk'];return b&&b.d===today()?'Planned: '+b.meal:'Planned dinner, no midnight raid'}},
 after2:{d:[3],t:()=>'Nothing extra for 2 hours after dinner',s:()=>'The danger window. Herbal tea, then bed',xp:15},
 rescue:{d:[3],t:()=>'Rescue snack, if needed',s:()=>'Shake, yoghurt or eggs counts as a win',xp:10},
 noon:{d:[0,1,2,4,5,6],t:()=>'Nothing before 12',s:()=>'Your eating window is 12pm to 10pm'},
 protein:{d:[0,1,2,4,5,6],t:()=>'Protein in every meal',s:()=>'About 130 g today; a My Protein meal is 30–45 g'},
 kitchen:{d:[0,1,2,4,5,6],t:()=>'Kitchen closed by 10pm',s:()=>'Herbal tea or brush your teeth at 10: done for the night'},
 pizza:{d:[0],t:()=>'Pizza and NFL, guilt free',s:()=>'Earned. Enjoy it at kick-off'},
 salad:{d:[0],t:()=>'Bonus: add salad or veg',s:()=>'Fills you up, costs almost nothing',xp:15},
 halfpz:{d:[0],t:()=>'Bonus: save half for Monday lunch',s:()=>'Saves about 900 kcal',xp:20},
 abs:{d:[0,1,3,5,6],t:()=>'Ab roller set',s:()=>'Level '+(abLv()+1)+': '+LEVELS[abLv()].r+', cleanly',xp:15},
 plank:{d:[0,1,3,5,6],t:()=>'Plank 3 × '+plankT()+' s',s:()=>'A bit longer each week'},
 balance:{d:[0,1,2,3,4,5,6],t:()=>'One-leg balance, both feet',s:()=>'Hold '+balStage()+' on each foot, right first',xp:5},
 posture:{d:[0,1,2,3,4,5,6],t:()=>'2-minute posture reset',s:()=>'Chin tucks, wall angels, hip stretch'},
 water:{d:[0,1,2,3,4,5,6],t:()=>'2 litres of water',s:()=>'Keeps hunger quieter'},
 sleep:{d:[0,1,2,3,4,5,6],t:()=>'In bed by '+SLEEP[sleepI()][0],s:()=>'Five nights a week moves the target on'}
};
const ORDER=['yoga','pt','move','steps','wedplan','tuedin','fast','brk','after2','rescue','noon','protein','kitchen','pizza','salad','halfpz','abs','plank','balance','posture','water','sleep'];
const NEWQ=[['noon','protein'],['wedplan','tuedin'],['after2','brk'],['plank','abs'],['balance','posture']];
const MIGD={abs:'1,3,5,6',kitchen:'0,1,4,5,6'};
const qList=()=>{const C=E['c-quests'],L0=C&&C.list;if(!L0)return ORDER.map(id=>({id,d:DEF[id].d}));const gone=C.gone||[];
 const L=L0.map(q=>MIGD[q.id]&&String(q.d)===MIGD[q.id]?{...q,d:DEF[q.id].d}:q);
 NEWQ.forEach(([id,after])=>{if(gone.includes(id)||L.some(q=>q.id===id))return;const i=L.findIndex(q=>q.id===after);L.splice(i<0?L.length:i+1,0,{id,d:DEF[id].d})});return L};
const qTitle=(q,g)=>q.t||(DEF[q.id]?DEF[q.id].t(g):'Quest');
const qSub=(q,g)=>q.t&&!DEF[q.id]?'':(DEF[q.id]?DEF[q.id].s(g):'');
const qXp=id=>(DEF[id]&&DEF[id].xp)||10;
const NOTQ=['kfc1','kfc2','cmppick','warm','bk1','bk2','bk3','bk4','fm12','fm16','fm20','fm24'];
const XPX={kfc1:0,kfc2:15,abs:15,cmppick:10,bk1:2,bk2:2,bk3:2,bk4:2,fm12:5,fm16:5,fm20:10,fm24:10};
function toggle(id){const d=ymd(qDate()),doc={...dayDoc(d)},t=(doc.t||[]).slice(),i=t.indexOf(id);
 if(i>=0)t.splice(i,1);else{t.push(id);pop('+'+qXp(id)+' XP')}
 doc.t=t;save('d-'+d,doc)}
function addTick(d,id){const doc={...dayDoc(d)},t=(doc.t||[]).slice();if(!t.includes(id))t.push(id);doc.t=t;E['d-'+d]=doc}
const goodDay=k=>dayT(k).filter(x=>!NOTQ.includes(x)).length>=4;
const saverOf=ws=>E['s-'+ymd(ws)]&&E['s-'+ymd(ws)].d;
const wonDay=k=>goodDay(k)||saverOf(weekStart(parse(k)))===k;
function winWeeks(){const keys=byPre('d-').map(x=>x.date);if(!keys.length)return 0;const set=new Set(keys.map(k=>ymd(weekStart(parse(k)))));let n=0;
 set.forEach(w=>{const ws=parse(w);if([0,1,2,3,4,5,6].filter(i=>wonDay(ymd(addDays(ws,i)))).length>=5)n++});return n}

/* ---------- XP ---------- */
function xp(){let x=0;
 for(const k in E){const v=E[k];
  if(k.startsWith('d-')){(v.t||[]).forEach(id=>{x+=id in XPX?XPX[id]:qXp(id)});if(v.steps)x+=5;if(v.crave)x+=5*v.crave}
  else if(k.startsWith('w-')||k.startsWith('x-'))x+=10;
  else if(k.startsWith('r-'))x+=20;
  else if(k.startsWith('f-'))x+=40;
  else if(k.startsWith('n-'))x+=2;
  else if(k.startsWith('g-'))x+=5;}
 {const S=(E['c-ab']&&E['c-ab'].s)||{},B=E['c-bal']||{};for(const l in S)x+=10*S[l];x+=10*((B.r||0)+(B.l||0))}
 x+=MILES.filter(m=>curLb()<=m.lb).length*100+abLv()*50+(maxRun()>=5?200:0)+sleepI()*60+winWeeks()*50+((E['c-rgoals']&&E['c-rgoals'].done)||[]).length*40;return x}

/* ---------- ladders: next targets ---------- */
function targets(){const T=[],lb=curLb(),s=START();
 const nf=MILES.find(m=>lb>m.lb);if(nf){const prev=[s.lb,...MILES.map(m=>m.lb)][MILES.indexOf(nf)];const p=(prev-lb)/(prev-nf.lb);T.push({a:'Weight',t:nf.n,n:Math.round((lb-nf.lb)*2)/2+' lb to go',p,tab:'weight'})}
 const xs=byPre('x-');if(!xs.length)T.push({a:'Waist',t:'First waist measurement',n:'Tap for how to measure',p:.6,tab:'weight',go:'waistcard'});
 else{const c=xs[xs.length-1].in;if(c>34.5){const goal=Math.max(34.5,Math.ceil(c*2)/2-.5);T.push({a:'Waist',t:goal+' in',n:(c-goal).toFixed(2)+' in to go',p:1-(c-goal)/.5,tab:'weight'})}}
 if(maxRun()<5){const l=Math.round((5-maxRun())*10);T.push({a:'Run',t:'5k on the treadmill',n:l+' runs to go',p:(maxRun()-4)/1,tab:'run'})}
 else{const g=RGOALS.find(r=>!((E['c-rgoals']&&E['c-rgoals'].done)||[]).includes(r[0]));if(g)T.push({a:'Gym',t:g[1],n:'Tick it on the Run tab',p:.4,tab:'run'})}
 const a7=steps7(),ns=STEPL.find(v=>a7<v);if(ns)T.push({a:'Steps',t:num(ns)+' a day average',n:a7?num(a7)+' now (7 days)':'Log steps on Today',p:a7/ns,tab:'today'});
 if(sleepI()<SLEEP.length-1||sleepHits7()<5)T.push({a:'Sleep',t:'5 nights in bed by '+SLEEP[sleepI()][0],n:sleepHits7()+' of 5 this week',p:sleepHits7()/5,tab:'today'});
 const fc=byPre('f-').length,nfz=FASTL.find(v=>fc<v);if(nfz)T.push({a:'Fasting',t:nfz+' fast'+(nfz>1?'s':'')+' done',n:fc+' so far',p:fc/nfz,tab:'fast'});
 const al=abLv();if(al<LEVELS.length-1){const rn=wkCount(rollerGood);T.push({a:'Abs',t:'Level up: '+LEVELS[al].n,n:rn+' of '+AB_WEEK.r+' good roller days this week'+(rn>=AB_WEEK.r?' · Level '+(al+2)+' on Monday':''),p:Math.min(.95,rn/AB_WEEK.r),tab:'abs'})}
 const ws=weekStart(),late=[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i))).filter(k=>k<=today()&&foodsOn(k).length&&!foodsOn(k).some(f=>{const h=+f.tm.slice(0,2);return h>=1&&h<5})).length;
 T.push({a:'Food',t:'5 days this week with nothing after 1am',n:late+' of 5 (logged days)',p:late/5,tab:'food'});
 return T.filter(x=>x.p<1).sort((a,b)=>b.p-a.p)}

/* ---------- pictures ---------- */
const NS=(W,H,inner)=>'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
function drawMtn(){const s=$('mtn'),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const R=[[0,.72],[.18,.58],[.32,.64],[.5,.42],[.62,.47],[.8,.12],[.9,.3],[1,.4]];
 const ry=x=>{for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i];if(x<=b[0]*W){const f=(x-a[0]*W)/((b[0]-a[0])*W);return (a[1]+(b[1]-a[1])*f)*H}}return R[R.length-1][1]*H};
 const tp=f=>{const x=W*(.07+f*.73);return [x,Math.min(H-14,ry(x)+(1-f)*.2*H+8)]};
 const pts=a=>a.map(p=>(p[0]*W)+','+(p[1]*H)).join(' ');
 const S0=START().lb,span=S0-GOAL,f=Math.max(0,Math.min(1,(S0-curLb())/span));
 let path='',walked='';for(let i=0;i<=40;i++){let [x,y]=tp(i/40);path+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);[x,y]=tp(f*i/40);walked+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
 const narrow=W<520;
 const flags=MILES.map((m,i)=>{const mf=Math.max(0,(S0-m.lb)/span),[x,y]=tp(mf),got=curLb()<=m.lb,last=i===MILES.length-1,show=!narrow||i%2===1||last;
  return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-24)+'" stroke="var(--ink)" stroke-width="2"/><path d="M'+x+' '+(y-24)+'l14 5-14 5z" fill="'+(got?'var(--blue)':'#fff')+'" stroke="var(--ink)" stroke-width="1.2"/>'+
  (show?'<text x="'+(x+(last?-6:0))+'" y="'+(y-30)+'" text-anchor="'+(last?'end':'middle')+'" fill="var(--ink)" stroke="var(--soft)" stroke-width="4" font-weight="700">'+m.n+'</text>':'')}).join('');
 const [cx,cy]=tp(f);
 s.innerHTML=NS(W,H,'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--blue)"/><stop offset="1" stop-color="var(--soft)"/></linearGradient><linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--deep)"/><stop offset="1" stop-color="var(--rock)"/></linearGradient></defs>'+
  '<rect width="'+W+'" height="'+H+'" fill="url(#sky)"/><circle cx="'+(W*.2)+'" cy="'+(H*.2)+'" r="'+(H*.09)+'" fill="#fff" opacity=".85"/>'+
  '<polygon points="0,'+H+' '+pts([[0,.55],[.2,.4],[.4,.5],[.65,.28],[.85,.4],[1,.3]])+' '+W+','+H+'" fill="#fff" opacity=".18"/>'+
  '<polygon points="0,'+H+' '+pts(R)+' '+W+','+H+'" fill="url(#rock)"/>'+
  '<polygon points="'+pts([[.8,.12],[.9,.3],[1,.4],[1,1],[.8,1]])+'" fill="#000" opacity=".18"/>'+
  '<polygon points="'+pts([[.74,.21],[.8,.12],[.86,.21],[.82,.19],[.79,.23]])+'" fill="#fff" opacity=".9"/>'+
  '<path d="'+path+'" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" opacity=".8"/>'+
  '<path d="'+walked+'" fill="none" stroke="var(--blue)" stroke-width="5" stroke-linecap="round"/>'+flags+
  '<circle cx="'+cx+'" cy="'+cy+'" r="11" fill="var(--blue)" stroke="#fff" stroke-width="3"/>'+
  '<text x="'+Math.max(10,Math.min(W-150,cx+16))+'" y="'+Math.min(H-34,cy+26)+'" fill="#fff" stroke="var(--deep)" stroke-width="4" font-weight="700" font-size="16">You · '+st(curLb())+'</text>'+
  '<text x="'+(W-12)+'" y="'+(H-12)+'" text-anchor="end" fill="#fff" stroke="var(--deep)" stroke-width="4" font-weight="600">'+(curLb()>GOAL?Math.round((curLb()-GOAL)*2)/2+' lb to the summit':'Summit reached!')+'</text>')}
function weekAvgs(){const w=weights(),g={};w.forEach(x=>{const k=ymd(weekStart(parse(x.date)));(g[k]=g[k]||[]).push(x.lb)});return Object.keys(g).sort().map(k=>({date:k,lb:g[k].reduce((a,b)=>a+b,0)/g[k].length}))}
function drawW(){const s=$('wchart'),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const w=weights(),wa=weekAvgs(),S0=START(),m={l:W<520?40:56,r:16,t:16,b:30};
 const t0=Math.min(parse(w[0].date).getTime(),parse(wa[0].date).getTime());
 const t1=Math.max(parse(w[w.length-1].date).getTime()+14*864e5,t0+56*864e5);
 const lo=GOAL-2,hi=Math.max(...w.map(x=>x.lb))+2;
 const X=t=>m.l+(t-t0)/(t1-t0)*(W-m.l-m.r),Y=v=>m.t+(hi-v)/(hi-lo)*(H-m.t-m.b);
 let g='';for(let v=Math.ceil(lo/4)*4;v<=hi;v+=4)g+='<line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="var(--line)"/><text x="'+(m.l-6)+'" y="'+(Y(v)+5)+'" text-anchor="end" fill="var(--mut)" stroke="var(--soft)" stroke-width="3">'+(W<520?Math.floor(v/14)+'·'+(v%14):st(v).replace('lb',''))+'</text>';
 g+='<line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+Y(GOAL)+'" y2="'+Y(GOAL)+'" stroke="var(--or)" stroke-width="2"/><text x="'+(W-m.r)+'" y="'+(Y(GOAL)-6)+'" text-anchor="end" fill="var(--or2)" stroke="var(--soft)" stroke-width="4" font-weight="700">12st goal</text>';
 const ts=parse(S0.date).getTime(),pe=Math.min(ts+(S0.lb-GOAL)*7*864e5,t1),pv=S0.lb-(pe-ts)/(7*864e5);
 g+='<line x1="'+X(ts)+'" y1="'+Y(S0.lb)+'" x2="'+X(pe)+'" y2="'+Y(pv)+'" stroke="var(--mut)" stroke-dasharray="5 5"/>';
 g+=w.map(x=>'<circle cx="'+X(parse(x.date).getTime())+'" cy="'+Y(x.lb)+'" r="4" fill="var(--or)" opacity=".75"/>').join('');
 const ap=wa.map(x=>[X(parse(x.date).getTime()+3*864e5),Y(x.lb)]);
 g+='<path d="'+ap.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('')+'" fill="none" stroke="var(--blue)" stroke-width="3"/>'+ap.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="var(--blue)" stroke="var(--soft)" stroke-width="2"/>').join('');
 let d=new Date(t0);d.setDate(1);d.setMonth(d.getMonth()+1);while(d.getTime()<t1){g+='<text x="'+X(d.getTime())+'" y="'+(H-8)+'" text-anchor="middle" fill="var(--mut)" stroke="var(--soft)" stroke-width="3">'+d.toLocaleDateString('en-GB',{month:'short'})+'</text>';d=new Date(d);d.setMonth(d.getMonth()+1)}
 s.innerHTML=NS(W,H,g)}
const ro1=new ResizeObserver(drawMtn);ro1.observe($('mtn'));
const ro2=new ResizeObserver(drawW);ro2.observe($('wchart'));

/* ---------- render ---------- */
let pt;function pop(t){const p=$('pop');p.textContent=t;p.classList.add('show');clearTimeout(pt);pt=setTimeout(()=>p.classList.remove('show'),1200)}
function badges(){const r=maxRun(),lb=curLb(),f=byPre('f-').length,ab=abLv(),days=byPre('d-'),has=id=>days.filter(x=>(x.t||[]).includes(id)).length;
 return [['First ticks','Complete a quest',days.some(x=>(x.t||[]).length)],['Winning week','5 good days in a week',winWeeks()>=1],['4.5k','Halfway up the ladder',r>=4.5],['5k club','The big one',r>=5],
 ['Fast finisher','First 24h fast',f>=1],['Fasting regular','10 fasts done',f>=10],['Smart order','KFC swap ×3',has('kfc2')>=3],['Half-time','Save half the pizza ×4',has('halfpz')>=4],
 ['Food logger','20 foods logged',foods().length>=20],['Step up','7-day average 6,000',steps7()>=6000],['Night owl tamed','Sleep target moved on',sleepI()>=1],['Tape measure','First waist logged',byPre('x-').length>=1],
 ['13st 4lb','First flag',lb<=186],['Out of the 13s','12st 13lb',lb<=181],['12st 7lb','Nearly there',lb<=175],['12 stone','Summit',lb<=GOAL],
 ['Knee roll, paused','Pass the full knee rollout',ab>=2],['On your feet','Roller level 5',ab>=4],['Standing roll','The big one',ab>=7],['Egg hopper','Like the 70-year-old',((E['c-ab']&&E['c-ab'].s)||{})[9]>=5],
 ['Little and often','25 little wins',byPre('g-').length>=25],['Hundred club','100 little wins',byPre('g-').length>=100]]}

function renderToday(){
 const now=dayDate(),td=today(),g=now.getDay(),qd=qDate(),qk=ymd(qd),qg=qd.getDay();
 const hs={0:'Sunday: pizza and NFL day',1:'Monday: weigh-in and waist day',2:'Tuesday: yoga, then the fast starts after dinner',3:'Wednesday: fast day, dinner is the finish line',4:'Thursday: PT day, legs off the treadmill',5:'Friday: run day',6:'Saturday: run day'};
 {const rn=new Date();$('hsub').textContent=rn.getHours()<5?fmtD(rn)+' · still counts as '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][g]+' until 5am':fmtD(now)+' · '+hs[g]}
 const ws=weekStart(),tags=['','Yoga','Fast','PT','','','Pizza'],sv=saverOf(ws);
 $('week').innerHTML=[0,1,2,3,4,5,6].map(i=>{const d=addDays(ws,i),k=ymd(d),n=dayT(k).filter(x=>!NOTQ.includes(x)).length,gd=goodDay(k);
  return '<div class="day'+(k===td?' now':'')+(gd?' won':(sv===k?' saved':''))+'"><b>'+DN[d.getDay()]+'</b>'+(tags[i]||'&nbsp;')+'<br>'+(sv===k&&!gd?'saved':n+'✓')+'</div>'}).join('');
 const won=[0,1,2,3,4,5,6].filter(i=>wonDay(ymd(addDays(ws,i)))).length;
 const cand=[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i))).filter(k=>k<=td&&!goodDay(k)).pop();
 $('saver').disabled=!!sv||!cand;
 $('saver').textContent=sv?'Streak saver used ('+DN[parse(sv).getDay()]+')':cand?'Use streak saver on '+(cand===td?'today':DN[parse(cand).getDay()]):'Streak saver ready';
 $('savernote').textContent=won+' of 5 good days this week';
 // body clock
 const fs=E['c-fast']&&E['c-fast'].start;renderClock();
 // quests
 $('dToday').classList.toggle('on',qOff===0);$('dYest').classList.toggle('on',qOff===1);
 const ql=qList().filter(q=>q.d.includes(qg)),t=dayT(qk);
 const qDoneN=ql.filter(q=>t.includes(q.id)).length,qVis=qShowDone?ql:ql.filter(q=>!t.includes(q.id));
 $('quests').innerHTML=(ql.length&&qDoneN===ql.length&&!qShowDone?'<div class="qall">Every quest done'+(qOff?' yesterday':' today')+'. Clean sweep!</div>':'')+(qVis.length?qVis.map(q=>{const on=t.includes(q.id),sb=qSub(q,qg);return '<div class="q'+(on?' done':'')+'" role="checkbox" tabindex="0" aria-checked="'+on+'" data-q="'+esc(q.id)+'"><span class="box">'+(on?'✓':'')+'</span><span><div class="qt">'+esc(qTitle(q,qg))+'</div>'+(sb?'<div class="qs">'+esc(sb)+'</div>':'')+'</span><span class="xp">+'+qXp(q.id)+'</span></div>'}).join(''):(ql.length?'':'<p class="tip">No quests for this day. Add some with Edit my quests.</p>'))+(qDoneN?'<div class="qdone"><span>'+qDoneN+' done'+(qOff?' yesterday':' today')+'</span><button class="ghost sm" id="qshowdone" type="button">'+(qShowDone?'Hide done':'Show done')+'</button></div>':'');
 const done=ql.filter(q=>t.includes(q.id)).length;
 $('qhead').textContent=(qOff?'Yesterday: ':'Today: ')+done+' of '+ql.length;
 const sd=dayDoc(qk).steps;$('steps').placeholder=sd?num(sd):(isRunDay(qg)?'6,000 target':'4,000 target');$('steps').value='';
 const fk=fiveKDate(),left=Math.round((5-maxRun())*10);let msg;
 const hr=new Date().getHours()+new Date().getMinutes()/60,ca=E['c-after'];
 if(qOff)msg='Catching up on yesterday. Ticks here count for that day.';
 else if(ca&&Date.now()-ca.end<2*36e5)msg='Dinner done, fast finished. Nothing extra until '+fmtT(ca.end+2*36e5)+': that is the danger window.';
 else if(!fs&&hr>=21.5&&hr<22&&g!==3)msg="Kitchen closes at 10. Make a herbal tea or brush your teeth: that's the signal you're done for the night.";
 else if(!fs&&(hr>=22||hr<5))msg="Kitchen's closed. Fancy something? Beat a craving on the Fast tab: give it 20 minutes.";
 else if(ql.length&&done===ql.length)msg='Clean sweep today. That is how the 13s disappear.';
 else if(fs)msg='You only have to hold until '+fmtT(fs+864e5)+', then a proper dinner. Midnight is off the menu.';
 else if(left>0&&left<=3)msg='Only '+left+' run'+(left>1?'s':'')+' to 5k. You can see the top from here.';
 else if(left>0&&fk)msg=left+' runs to 5k: on track for '+fmtD(fk)+(fk.getMonth()===11&&fk.getDate()<25?', before Christmas.':'.');
 else msg=won+' good days this week (4+ ticks). Five makes it a winning week.';
 $('msg').textContent=msg;
 $('targets').innerHTML=targets().slice(0,3).map(x=>'<a href="#'+x.tab+'"'+(x.go?' data-go="'+x.go+'"':'')+' style="color:inherit;text-decoration:none"><div class="tg"><span><b>'+esc(x.a)+':</b> '+esc(x.t)+'</span><small>'+esc(x.n)+'</small><div class="meter"><i style="width:'+Math.max(4,x.p*100)+'%"></i></div></div></a>').join('')+
  (sleepHits7()>=5&&sleepI()<SLEEP.length-1?'<div class="form"><button class="orng" id="sleepup">Sleep target hit: move to '+SLEEP[sleepI()+1][0]+'</button></div>':'');
 const lb=curLb(),S0=START().lb;
 const wf=Math.max(0,Math.min(100,(S0-lb)/(S0-GOAL)*100)),rf=Math.max(0,Math.min(100,(maxRun()-4)*100)),af=Math.min(100,abLv()/7*100);
 $('tri').innerHTML=[['12 stone',st(lb),Math.max(0,Math.round((lb-GOAL)*2)/2)+' lb to go',wf],['5k on the treadmill',maxRun().toFixed(1)+' km',left>0?'Next: '+nextRun().toFixed(1)+' km':'Done! Now the gym ladder',rf],['Standing ab roll','Level '+(abLv()+1),LEVELS[abLv()].n,af]]
  .map(x=>'<div class="stat"><small>'+x[0]+'</small><div class="big">'+x[1]+'</div><div class="meter"><i style="width:'+x[3]+'%"></i></div><small>'+esc(x[2])+'</small></div>').join('');
 {const B=badges();$('trophyh').textContent='Trophies: '+B.filter(b=>b[2]).length+' of '+B.length}
 $('badges').innerHTML=badges().map(b=>'<div class="bd'+(b[2]?' got':'')+'"><b>'+b[0]+'</b>'+b[1]+'</div>').join('');
 if(!$('qedit').classList.contains('hide'))renderQEdit();
}
function renderQEdit(){const L=qList();
 $('qedit').innerHTML='<p class="tip">Rename, choose days, or remove. Changes save as you go.</p>'+L.map((q,i)=>'<div class="qe"><input class="wide" data-qn="'+i+'" value="'+esc(q.t||(DEF[q.id]?DEF[q.id].t(dayDate().getDay()):''))+'" aria-label="Quest name"><div class="row2">'+[1,2,3,4,5,6,0].map(dd=>'<button class="dchip'+(q.d.includes(dd)?' on':'')+'" data-qd="'+i+':'+dd+'">'+DN[dd]+'</button>').join('')+'<button class="x" data-qr="'+i+'">Remove</button></div></div>').join('')+
 '<form class="form" id="qadd"><label class="grow">New quest<input id="qnew" class="wide" maxlength="50" placeholder="e.g. Walk while the agents run"></label><button type="submit">Add</button><button type="button" class="ghost" id="qreset">Reset to defaults</button></form>'}
function saveQ(L,gone){save('c-quests',{list:L,gone:gone||(E['c-quests']&&E['c-quests'].gone)||[]})}

function renderFood(){const td=fdDay(),list=foodsOn(td),k=list.reduce((a,x)=>a+(+x.kcal||0),0),p=list.reduce((a,x)=>a+(+x.p||0),0),g=parse(td).getDay(),past=fdOff>0;
 $('kcal').textContent=num(k);$('prot').textContent=num(p)+' g';
 $('kcalnote').textContent=g===3?(past?'fast day: only dinner counts':'fast day: only dinner counts today'):'of about 2,000 kcal';
 $('kbar').style.width=Math.min(100,k/KCAL*100)+'%';$('pbar').style.width=Math.min(100,p/PROT*100)+'%';
 $('fdhead').textContent=past?(fdOff===1?'Food yesterday':'Food on '+fmtD(parse(td))):k>KCAL?'Food today: over, that\'s fine, tomorrow resets':'Food today';
 $('fdnext').disabled=!past;$('fdprev').disabled=fdOff>=90;
 const d7=[6,5,4,3,2,1,0].map(o=>{const dk=ymd(addDays(dayDate(),-o)),L=foodsOn(dk);return{o,dk,n:L.length,k:L.reduce((a,x)=>a+(+x.kcal||0),0),p:L.reduce((a,x)=>a+(+x.p||0),0)}}),lg=d7.filter(x=>x.n);
 $('fd7').innerHTML=d7.map(x=>'<button class="'+(x.o===fdOff?'on':'')+'" data-fdd="'+x.o+'" aria-label="'+fmtD(parse(x.dk))+': '+num(x.k)+' kcal"><span>'+(x.o===0?'Today':DN[parse(x.dk).getDay()])+'</span><span class="bar"><i class="'+(x.k>KCAL?'over':'')+'" style="height:'+Math.min(100,x.k/KCAL*100)+'%"></i></span><small>'+(x.n?(x.k>=1000?(Math.round(x.k/100)/10)+'k':num(x.k)):'–')+'</small></button>').join('');
 $('fd7note').textContent=(past?'Anything you tap or log now goes on '+fmtD(parse(td))+'. ':'')+(lg.length?'Last 7 days: '+num(lg.reduce((a,x)=>a+x.k,0)/lg.length)+' kcal and '+num(lg.reduce((a,x)=>a+x.p,0)/lg.length)+' g protein a day ('+lg.length+' day'+(lg.length>1?'s':'')+' logged). Tap a day to see it.':'Tap a day to look back at what you ate.');
 const fav=[...((E['c-foods']&&E['c-foods'].list)||[]).map(x=>[x.n,x.k,x.p,x.t,1]),...FOODS];
 $('foods').innerHTML=fav.map((f,i)=>'<button class="fd'+(f[3]==='treat'?' treat':'')+'" data-food="'+i+'">'+esc(f[0])+'<small>'+num(f[1])+' kcal · '+num(f[2])+' g'+(f[4]?' · yours':'')+'</small></button>').join('');
 $('foods').dataset.n=fav.length;window.__fav=fav;
 $('flog').innerHTML=list.length?list.sort((a,b)=>a.key<b.key?-1:1).map(x=>'<li><span>'+(String(x.tm).startsWith('-')?'added':esc(x.tm))+'</span><span class="nm">'+esc(x.name)+'</span><span>'+num(x.kcal)+' kcal</span><button class="x" data-del="'+esc(x.key)+'">Remove</button></li>').join(''):'<li><span class="nm note">'+(past?'Nothing logged on this day.':'Nothing logged yet today.')+'</span></li>';
 // weak spots
 const ws=weekStart(),days=[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i))),wk=foods().filter(x=>days.includes(x.d));
 const sl=[['Before 5pm',x=>{const h=+x.tm.slice(0,2);return h>=5&&h<17}],['5pm–10pm',x=>{const h=+x.tm.slice(0,2);return h>=17&&h<22}],['10pm–1am',x=>{const h=+x.tm.slice(0,2);return h>=22||h<1}],['After 1am',x=>{const h=+x.tm.slice(0,2);return h>=1&&h<5}]];
 const tot=wk.reduce((a,x)=>a+(+x.kcal||0),0)||1,vals=sl.map(s=>wk.filter(s[1]).reduce((a,x)=>a+(+x.kcal||0),0));
 $('slots').innerHTML=wk.length?sl.map((s,i)=>'<div class="slot"><span>'+s[0]+'</span><div class="meter'+(i<2?' b':'')+'"><i style="width:'+(vals[i]/tot*100)+'%"></i></div><span>'+num(vals[i])+'</span></div>').join(''):'';
 const lateP=Math.round((vals[2]+vals[3])/tot*100);
 $('wkline').textContent=wk.length?lateP+'% of this week\'s calories came after 10pm.'+(lateP>25?' That\'s the spot to work on.':' Nice: the evenings are under control.'):'Log food for a few days and this shows where the calories land.';
 const cnt=t=>wk.filter(x=>x.tag===t).length,big=Object.entries(wk.reduce((a,x)=>{a[x.name]=(a[x.name]||0)+(+x.kcal||0);return a},{})).sort((a,b)=>b[1]-a[1])[0];
 const kfc=days.reduce((a,k)=>a+dayT(k).filter(x=>x==='kfc1'||x==='kfc2').length,0)+wk.filter(x=>/zinger|fillet|kfc/i.test(x.name)).length;
 $('wkstats').innerHTML=wk.length?'<li>Treats<span>'+cnt('treat')+'</span></li><li>Takeaways<span>'+cnt('take')+'</span></li><li>KFC items (aim: 2 visits)<span>'+kfc+'</span></li>'+(big?'<li><span class="nm">Biggest source: '+esc(big[0])+'</span><span>'+num(big[1])+' kcal</span></li>':''):'';
}
function renderWeight(){const lb=curLb(),w=weights(),S0=START();
 $('whead').textContent=lb>GOAL?st(lb)+': '+(Math.round((lb-GOAL)*2)/2)+' lb to 12 stone':'12 stone. You did it.';
 $('bmi1').textContent=((lb*0.4536)/(HEIGHT_M**2)).toFixed(1);
 $('eta1').textContent=fmtDY(addDays(dayDate(),Math.max(0,Math.round((lb-GOAL)*7))));
 const wa=weekAvgs();
 $('wlist').innerHTML=(wa.length>1?'<li><span>Weekly average</span><b>'+st(wa[wa.length-1].lb)+'</b><span class="note">'+(wa[wa.length-1].lb<=wa[wa.length-2].lb?'▼ ':'▲ ')+Math.abs(Math.round((wa[wa.length-1].lb-wa[wa.length-2].lb)*2)/2)+' lb</span></li>':'')+
  [...w].reverse().slice(0,8).map(x=>'<li><span>'+fmtD(parse(x.date))+(parse(x.date).getDay()===1?' ★':'')+'</span><b>'+st(x.lb)+'</b>'+(E['w-'+x.date]?'<button class="x" data-del="w-'+x.date+'">Remove</button>':'<span class="note">start</span>')+'</li>').join('');
 $('startnote').innerHTML='Starting point: '+st(S0.lb)+' on '+fmtDY(parse(S0.date))+'. <button class="x" id="startedit" type="button">Change</button>';
 const xs=byPre('x-');
 $('waist').innerHTML=xs.length?'<ul class="list">'+[...xs].reverse().slice(0,8).map((x,i,a)=>'<li><span>'+fmtD(parse(x.date))+'</span><b>'+x.in+' in</b><span class="note">'+(i<a.length-1?(x.in<=a[i+1].in?'▼ ':'▲ ')+Math.abs(x.in-a[i+1].in).toFixed(2):'first')+'</span><button class="x" data-del="x-'+x.date+'">Remove</button></li>').join('')+'</ul><p class="note">'+(xs.length>1?(xs[0].in-xs[xs.length-1].in).toFixed(2)+' in lost since '+fmtD(parse(xs[0].date))+'. ':'')+(xs[xs.length-1].in>34.5?(xs[xs.length-1].in-34.5).toFixed(2)+' in to the healthy mark.':'Under the healthy mark!')+'</p>':'<p class="note">No waist logged yet. Monday is a good day to start.</p>';
 $('flags').innerHTML=MILES.map(m=>'<li><span>'+(lb<=m.lb?'✓ ':'')+m.n+'</span><span class="note">'+(lb<=m.lb?'reached':(Math.round((lb-m.lb)*2)/2)+' lb away')+'</span></li>').join('');
}
function renderRun(){const r=runs(),nr=nextRun(),left=Math.round((5-maxRun())*10),fk=fiveKDate();
 $('rhead').textContent=left>0?'Next run':'5k reached';
 $('rnext').textContent=left>0?nr.toFixed(1)+' km':'5.0 km ✓';
 $('rsub').textContent=left>0?left+' runs to go. Resting Tuesdays and Thursdays, that puts 5k on '+(fk?fmtD(fk):'—')+'.':'Now the gym ladder: speed, incline and stairs instead of more distance.';
 $('ladder').innerHTML=Array.from({length:11},(_,i)=>{const k=4+i/10;return '<div class="rung'+(maxRun()>=k-1e-9?' hit':(Math.abs(k-nr)<1e-9&&left>0?' next':''))+'" style="height:'+(40+i*4)+'px">'+(i%5===0?k.toFixed(1):'.'+i)+'</div>'}).join('');
 $('rkm').placeholder=nr.toFixed(1);$('rmin').placeholder=Math.round(nr*6)+'';
 $('rlist').innerHTML=[...r].reverse().slice(0,8).map(x=>'<li><span>'+fmtD(parse(x.date))+'</span><b>'+x.km.toFixed(1)+' km'+(x.min?' · '+x.min+' min · '+(60*x.km/x.min).toFixed(1)+' km/h':'')+'</b>'+(E['r-'+x.date]?'<button class="x" data-del="r-'+x.date+'">Remove</button>':'<span class="note">start</span>')+'</li>').join('');
 const dn=(E['c-rgoals']&&E['c-rgoals'].done)||[];
 $('rgoals').innerHTML=RGOALS.map(g=>{const on=dn.includes(g[0]);return '<div class="q'+(on?' done':'')+'" role="checkbox" tabindex="0" aria-checked="'+on+'" data-rg="'+g[0]+'"><span class="box">'+(on?'✓':'')+'</span><span class="qt">'+g[1]+'</span><span class="xp">+40</span></div>'}).join('');
}
function renderAbs(){const al=abLv(),ss=byPre('a-'),CA=E['c-ab']||{},PD=CA.passed||{},L=LEVELS[al];
 {const c=CA.cele;$('abcele').innerHTML=c!=null&&LEVELS[c]?'<div class="cele"><div class="celet">★ Level '+(c+1)+' passed</div><p><b>'+esc(LEVELS[c].n)+'</b>: five good roller days in a week. +60 XP.</p>'+(LEVELS[c+1]&&c<al?'<p>Now on <b>Level '+(c+2)+': '+esc(LEVELS[c+1].n)+'</b>. Daily target: '+esc(LEVELS[c+1].r)+'. Five good days in a week to move up again.</p>':'<p>That was the egg hop. Every level cleared!</p>')+'<div class="form"><button class="orng" id="celeok" type="button">Brilliant</button></div></div>':''}
 renderCore();renderAbTicks();renderAbWeek();
 $('abhowb').innerHTML='<p><b>Level '+(al+1)+' of '+LEVELS.length+': '+esc(L.n)+'</b></p><p class="tip">'+esc(L.h)+'</p><p class="tip"><b>Today\'s target: '+esc(L.r)+'.</b> Shoulder warm-up first. Only clean sets count: flat back, slow, roll only as far as you can come back from, and no shoulder pain.</p>';
 $('acap').textContent='Cap: 3 slow sets. Quality beats volume and protects the shoulder.';
 $('alist').innerHTML=ss.length?'<li><b>Recent sessions</b></li>'+[...ss].reverse().slice(0,8).map(x=>'<li><span>'+fmtD(parse(x.date))+'</span><span class="nm">'+(x.alt?'Dead bugs (shoulder day)':x.stt!=null?'L'+(x.lv+1)+' · '+(x.clean?'clean: ':'not clean: ')+x.stt:'L'+(x.lv+1)+' · '+x.sets+' × '+x.reps)+'</span><button class="x" data-del="'+x.key+'">Remove</button></li>').join(''):'<li><span class="nm note">No sessions yet. Log today\'s in the list at the top.</span></li>';
 $('levels').innerHTML=LEVELS.map((l,i)=>'<div class="lv'+(i<al?' past':i===al?' cur':'')+(l.boss?' boss':'')+'"><span class="n">'+(l.boss?'★':i+1)+'</span><div><h3>'+l.n+(i===al?' · you are here':i<al?' · passed'+(PD[i]?' '+fmtD(parse(PD[i])):''):'')+'</h3><p>'+l.h+'</p><p class="note">Daily target: '+esc(l.r)+'</p></div></div>').join('');
}
function renderFast(){fastMilestones();const b=bodyClock(),fs=E['c-fast']&&E['c-fast'].start,h=b.h,p=Math.min(1,h/b.goal),C=2*Math.PI*45;
 $('ring').innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="50" cy="50" r="45" fill="none" stroke="var(--or)" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+(C*p)+' '+C+'" transform="rotate(-90 50 50)"/></svg><div><div class="big">'+Math.floor(h)+':'+pad(Math.floor(h%1*60))+'</div><small>'+(fs?(h<24?'Dinner at '+fmtT(fs+864e5):'24 hours done!'):'since you last ate')+'</small></div>';
 $('fhead').textContent=fs?'Fasting: '+(h<24?hm(24-h)+' to go':'goal reached'):'Body clock';
 $('fbtns').innerHTML=fs?'<div class="form" style="justify-content:center"><button class="orng" id="fend">End fast'+(h>=16?' +40':'')+'</button><button class="ghost" id="fcancel">Cancel</button></div>':
  '<p class="note" style="text-align:center">'+(b.src==='log'?'Counting from the last food you logged, '+fmtD(new Date(b.start))+' '+fmtT(b.start):'Nothing logged lately, so counting from 10pm')+'. '+(b.fast?'Fast day: dinner at '+fmtT(b.start+864e5):windowNote())+'.</p><h3 style="text-align:center">Start the 24-hour fast</h3><div class="form" style="justify-content:center"><button id="fnow">Start now</button></div><form class="form" id="fat" style="justify-content:center"><label>Finished dinner at<input type="time" id="ftime" value="21:00"></label><button class="ghost" type="submit">Start from then</button></form>';
 $('fmiles').innerHTML=b.fast?'<div class="mrow" style="justify-content:center">'+MS.map(m=>'<span class="mchip'+(fs&&h>=m?' on':'')+'">'+(fs&&h>=m?'✓ ':'')+m+' h · +'+XPX['fm'+m]+'</span>').join('')+'</div>'+(fs?'':'<p class="note" style="text-align:center">Fast day. Press Start (or Start from then) to earn the milestones.</p>'):'';
 const si=stageAt(h);$('stages').innerHTML=STAGES.map((x,i)=>'<li class="'+(i===si?'on':'')+(x[0]>b.goal?' far':'')+'"><span>'+x[0]+' h</span><span>'+x[1]+'</span></li>').join('');
 const f=byPre('f-'),nx=FASTL.find(v=>f.length<v);
 $('fladder').innerHTML='<p class="tip">'+f.length+' done'+(nx?'. Next trophy at '+nx+'.':'. Every ladder cleared!')+' Fast streak: '+fastStreak()+' week'+(fastStreak()===1?'':'s')+' · kitchen closed by 10: '+kitStreak()+' night'+(kitStreak()===1?'':'s')+' in a row.</p><div class="meter"><i style="width:'+(nx?f.length/nx*100:100)+'%"></i></div>';
 $('fhist').innerHTML=[...f].reverse().slice(0,8).map(x=>'<li><span>'+fmtD(parse(x.date))+'</span><b>'+x.h+' h</b><button class="x" data-del="'+x.key+'">Remove</button></li>').join('');
}
function fastStreak(){const S=new Set(byPre('f-').map(x=>ymd(weekStart(parse(x.date))))),ws=weekStart();let n=0,j=S.has(ymd(ws))?0:1;while(S.has(ymd(addDays(ws,-7*j)))){n++;j++}return n}
function kitStreak(){let n=0,d=dayDate();if(!dayT(ymd(d)).includes('kitchen'))d=addDays(d,-1);for(let i=0;i<400;i++){if(d.getDay()===3){d=addDays(d,-1);continue}if(!dayT(ymd(d)).includes('kitchen'))break;n++;d=addDays(d,-1)}return n}
function render(){migrateAb();abRoll();recordWins();if($('hver'))$('hver').textContent='v'+(window.APP_VERSION||'');const X=xp(),L=Math.floor(X/300);
 $('lvname').textContent=(L+1)+' · '+LVNAMES[Math.min(L,LVNAMES.length-1)];
 $('lvbar').style.width=(X%300)/3+'%';$('lvxp').textContent=X+' XP · '+(300-X%300)+' to next level';
 if($('fixabnow'))$('fixabnow').innerHTML='Now on <b>Level '+(abLv()+1)+': '+esc(LEVELS[abLv()].n)+'</b> ('+esc(LEVELS[abLv()].r)+').';
 renderToday();renderFood();renderWeight();renderRun();renderAbs();renderFast();renderBday();renderLittle();renderCmp();renderRecipes();renderBack();renderFastTicks();renderCrave();renderBrk();renderComfy();applyFold();drawMtn();drawW()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const q=e.target.closest('.q[data-q]');if(q){if(!q.classList.contains('done')&&!qShowDone&&!q.classList.contains('leaving')){q.classList.add('leaving');setTimeout(()=>toggle(q.dataset.q),matchMedia('(prefers-reduced-motion: reduce)').matches?0:360);return}if(!q.classList.contains('leaving'))toggle(q.dataset.q);return}
 if(e.target.id==='qshowdone'){qShowDone=!qShowDone;renderToday();return}
 const go=e.target.closest('[data-go]');if(go){const id=go.dataset.go;setTimeout(()=>{const el=$(id);if(el){el.classList.remove('folded');window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-12));el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}},200)}
 const rg=e.target.closest('[data-rg]');if(rg){const dn=((E['c-rgoals']&&E['c-rgoals'].done)||[]).slice(),i=dn.indexOf(rg.dataset.rg);if(i>=0)dn.splice(i,1);else{dn.push(rg.dataset.rg);pop('Gym goal +40 XP')}return save('c-rgoals',{done:dn})}
 const del=e.target.closest('[data-del]');if(del)return save(del.dataset.del,null);
 const fd=e.target.closest('[data-food]');if(fd){const f=window.__fav[+fd.dataset.food];logFood(f[0],f[1],f[2],f[3]);return}
 const qd=e.target.closest('[data-qd]');if(qd){const [i,d]=qd.dataset.qd.split(':').map(Number),L=qList().map(x=>({...x,d:x.d.slice()})),k=L[i].d.indexOf(d);if(k>=0)L[i].d.splice(k,1);else L[i].d.push(d);return saveQ(L)}
 const qr=e.target.closest('[data-qr]');if(qr){const L=qList().slice(),gone=((E['c-quests']&&E['c-quests'].gone)||[]).slice(),rm=L.splice(+qr.dataset.qr,1)[0];if(rm&&DEF[rm.id]&&!gone.includes(rm.id))gone.push(rm.id);return saveQ(L,gone)}
 const id=e.target.id;
 if(id==='fdprev'&&fdOff<90){fdOff++;renderFood()}
 if(id==='fdnext'&&fdOff>0){fdOff--;renderFood()}
 const fdd=e.target.closest('[data-fdd]');if(fdd){fdOff=+fdd.dataset.fdd;renderFood()}
 if(id==='dToday'){qOff=0;renderToday()}
 if(id==='dYest'){qOff=1;renderToday()}
 if(id==='qeditBtn'){$('qedit').classList.toggle('hide');e.target.textContent=$('qedit').classList.contains('hide')?'Edit my quests':'Done editing';renderQEdit()}
 if(id==='qreset')save('c-quests',null);
 if(id==='saver'){const ws=weekStart(),td=today(),cand=[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i))).filter(k=>k<=td&&!goodDay(k)).pop();if(cand){save('s-'+ymd(ws),{d:cand});pop('Streak saved')}}
 if(id==='sleepup'&&sleepI()<SLEEP.length-1){save('c-sleep',{i:sleepI()+1});pop('New sleep target +60 XP')}
 if(id==='fnow'){if(dayDate().getDay()===2)addTick(today(),'tuedin');save('c-fast',{start:Date.now()})}
 if(id==='fcancel')save('c-fast',null);
 if(id==='fend'){const fs=E['c-fast'].start,h=(Date.now()-fs)/36e5;if(h>=16){put('f-'+today(),{h:Math.round(h*10)/10,s:fs});if(h>=20)addTick(today(),'fast');put('d-'+today(),E['d-'+today()]||{});pop('Fast done +40 XP')}put('c-after',{end:Date.now()});save('c-fast',null)}
 if(id==='abup'&&abLv()<LEVELS.length-1){save('c-ab',{...E['c-ab'],lv:abLv()+1});pop('Now on Level '+(abLv()+1))}
 if(id==='abdown'&&abLv()>0){save('c-ab',{...E['c-ab'],lv:abLv()-1});pop('Now on Level '+(abLv()+1))}
 if(id==='aalt'){abSession('alt');pop('Dead bugs logged +15 XP. It doesn\'t count today, but it doesn\'t break anything')}
 if(id==='startedit'){$('startform').classList.toggle('hide');const s=START();$('sst').value=Math.floor(s.lb/14);$('slb').value=s.lb%14;$('sdate').value=s.date}
 if(id==='askgo')ask();
});
document.addEventListener('keydown',e=>{const q=e.target.closest&&!e.target.closest('button')&&e.target.closest('.q');if(q&&(e.key===' '||e.key==='Enter')){e.preventDefault();q.click()}});
document.addEventListener('change',e=>{const n=e.target.dataset&&e.target.dataset.qn;if(n!=null){const L=qList().map(x=>({...x}));const v=e.target.value.trim();if(v)L[+n].t=v;else delete L[+n].t;saveQ(L)}});
document.addEventListener('submit',e=>{const f=e.target;
 if(f.id==='qadd'){e.preventDefault();const v=$('qnew').value.trim();if(!v)return;const L=qList().slice();L.push({id:'c'+Date.now(),t:v,d:[0,1,2,3,4,5,6]});saveQ(L);pop('Quest added')}
 if(f.id==='fat'){e.preventDefault();const [hh,mm]=$('ftime').value.split(':').map(Number);const d=new Date();d.setHours(hh,mm,0,0);if(d>new Date())d.setDate(d.getDate()-1);if(dayDate().getDay()===2)addTick(today(),'tuedin');save('c-fast',{start:d.getTime()})}
});
function logFood(name,kcal,p,tag,src){const n=new Date(),dd=fdOff?fdDay():today(),k='n-'+dd+'-'+pad(n.getHours())+pad(n.getMinutes())+pad(n.getSeconds())+'-'+Math.floor(Math.random()*1e3);
 if(fdOff)setTimeout(()=>pop('Logged to '+fmtD(parse(dd))),0);
 save(k,{d:dd,tm:fdOff?'--:--':pad(n.getHours())+':'+pad(n.getMinutes()),name:String(name).slice(0,60),kcal:Math.round(+kcal||0),p:Math.round(+p||0),tag:tag||'meal',...(src?{src}:{})});pop('Logged '+num(kcal)+' kcal')}
$('wform').addEventListener('submit',e=>{e.preventDefault();const s=+$('wst').value,l=+$('wlb').value||0,d=$('wdate').value||today();if(!s)return;
 const before=curLb(),v=s*14+l;save('w-'+d,{lb:v});const hit=MILES.filter(m=>v<=m.lb&&before>m.lb);pop(hit.length?'Flag reached: '+hit[hit.length-1].n+'!':'+10 XP');$('wlb').value=''});
$('startform').addEventListener('submit',e=>{e.preventDefault();const s=+$('sst').value,l=+$('slb').value||0,d=$('sdate').value;if(!s||!d)return;save('c-start',{lb:s*14+l,date:d});$('startform').classList.add('hide')});
$('xform').addEventListener('submit',e=>{e.preventDefault();const v=+$('xin').value;if(!v)return;save('x-'+($('xdate').value||today()),{in:v});pop('+10 XP');$('xin').value=''});
$('rform').addEventListener('submit',e=>{e.preventDefault();const km=+$('rkm').value||nextRun(),d=$('rdate').value||today(),mn=+$('rmin').value||0,was=maxRun();
 put('r-'+d,mn?{km,min:mn}:{km});addTick(d,'move');save('d-'+d,E['d-'+d]);pop(km>=5&&was<5?'5K CLUB!':'+20 XP');$('rkm').value='';$('rmin').value=''});
$('stform').addEventListener('submit',e=>{e.preventDefault();const v=+$('steps').value;if(!v)return;const d=ymd(qDate()),doc={...dayDoc(d),steps:v};
 const tg=isRunDay(qDate().getDay())?6000:4000;if(v>=tg&&!(doc.t||[]).includes('steps')){doc.t=[...(doc.t||[]),'steps'];pop('Steps quest done +15 XP')}else pop('+5 XP');save('d-'+d,doc)});
$('aform').addEventListener('submit',e=>{e.preventDefault();const s=Math.min(3,+$('asets').value||3),r=+$('areps').value;if(!r)return;const td=today();
 put('a-'+td+'-'+Date.now(),{lv:abLv(),sets:s,reps:r});addTick(td,'abs');save('d-'+td,E['d-'+td]);pop(s*r>45?'Logged. Ease off: quality over volume':'+15 XP');$('areps').value=''});
$('pform').addEventListener('submit',e=>{e.preventDefault();const a=+$('p1').value,b=+$('p2').value,sh=+$('p3').value;
 let lv=a===0?0:a===1?(b>=1?1:0):(b===2?2:b===1?1:0);if(sh)lv=Math.min(lv,0);
 $('pres').textContent='Start at level '+(lv+1)+': '+LEVELS[lv].n+'.'+(sh?' Shoulder sore, so start gentle with the wall stop and get your PT to check it.':' Five good roller days in a week (Mon to Sun) and you move up the next Monday.');
 save('c-ab',{...E['c-ab'],lv});});
$('favform').addEventListener('submit',e=>{e.preventDefault();const n=$('fvn').value.trim(),k=+$('fvk').value,p=+$('fvp').value||0;if(!n||!k)return;
 const L=((E['c-foods']&&E['c-foods'].list)||[]).slice();L.unshift({n,k,p,t:$('fvt').value});save('c-foods',{list:L});pop('Added to favourites');$('fvn').value='';$('fvk').value='';$('fvp').value=''});
['wdate','rdate','xdate'].forEach(i=>$(i).value=today());
$('wst').value=Math.floor(curLb()/14);


/* ---------- Claude estimate through your helper ---------- */
let lastEst=null;
function shrink(file){return new Promise((ok,bad)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=1280,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.82).split(',')[1])};img.onerror=()=>bad(new Error('Could not read that photo.'));img.src=u})}
function clearEst(){$('askres').innerHTML='';$('askt').value='';$('askf').value=''}
function showEst(v,fallback){lastEst={n:String(v.name||fallback||'Food').slice(0,40),k:Math.round(+v.kcal||0),p:Math.round(+v.protein_g||0),t:['meal','snack','treat','take'].includes(v.type)?v.type:'meal'};
 $('askres').innerHTML='<div class="est"><b>'+esc(lastEst.n)+'</b><div class="big2" style="font-size:40px">about '+num(lastEst.k)+' kcal</div><p class="tip">'+num(lastEst.p)+' g protein · '+esc(v.confidence||'medium')+' confidence. '+esc(v.note||'')+'</p><div class="form"><button id="estlog">Log it</button><button class="ghost" id="estfav">Log and save as favourite</button></div></div>';
 $('estlog').onclick=()=>{logFood(lastEst.n,lastEst.k,lastEst.p,lastEst.t);clearEst()};
 $('estfav').onclick=()=>{const L=((E['c-foods']&&E['c-foods'].list)||[]).slice();L.unshift(lastEst);put('c-foods',{list:L});logFood(lastEst.n,lastEst.k,lastEst.p,lastEst.t);clearEst()}}
async function ask(){const t=$('askt').value.trim(),file=$('askf').files[0];
 if(!syncOn()){$('askmsg').textContent='Set up your helper in Settings first (the gear, top right).';return}
 if(!t&&!file){$('askmsg').textContent='Describe it or add a photo first.';return}
 $('askgo').disabled=true;$('askmsg').textContent='Estimating…';$('askres').innerHTML='';
 try{const body={text:t};if(file)body.image={media_type:'image/jpeg',data:await shrink(file)};
  const v=await api('/estimate',{method:'POST',body:JSON.stringify(body)});if(!isFinite(+v.kcal))throw new Error('No estimate came back.');
  showEst(v,t);$('askmsg').textContent=''}
 catch(e){$('askmsg').textContent=e.message||'Could not get an estimate.'}
 finally{$('askgo').disabled=false}}

/* ---------- barcode scanner + Open Food Facts ---------- */
let scanStream=null,scanTimer=null,zxReader=null,scanning=false;
const loadScript=src=>new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>bad(new Error('Could not load the scanner.'));document.head.appendChild(s)});
async function startScan(){if(scanning)return;scanning=true;$('scanbox').classList.remove('hide');$('scanmsg').textContent='Point the camera at the barcode…';$('prodres').innerHTML='';
 const v=$('scanvid');
 try{
  if('BarcodeDetector' in window){const fm=await BarcodeDetector.getSupportedFormats();const want=['ean_13','ean_8','upc_a','upc_e'].filter(f=>fm.includes(f));
   if(want.length){const det=new BarcodeDetector({formats:want});scanStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});v.srcObject=scanStream;await v.play();
    const tick=async()=>{if(!scanning)return;try{const r=await det.detect(v);if(r.length){gotCode(r[0].rawValue);return}}catch(e){}scanTimer=setTimeout(tick,200)};tick();return}}
  if(!window.ZXing)await loadScript('https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js');
  const hints=new Map();hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A,ZXing.BarcodeFormat.UPC_E]);
  zxReader=new ZXing.BrowserMultiFormatReader(hints);
  await zxReader.decodeFromConstraints({video:{facingMode:{ideal:'environment'}},audio:false},v,res=>{if(res&&scanning)gotCode(res.getText())});
 }catch(e){$('scanmsg').textContent=e&&e.name==='NotAllowedError'?'Camera blocked. Allow camera access for this site in your phone settings, or type the number below.':'Camera not available here. Type the barcode number below.';stopScan(true)}}
function stopScan(keepBox){scanning=false;clearTimeout(scanTimer);if(zxReader){try{zxReader.reset()}catch(e){}zxReader=null}
 if(scanStream){scanStream.getTracks().forEach(t=>t.stop());scanStream=null}const v=$('scanvid');if(v)v.srcObject=null;if(!keepBox)$('scanbox').classList.add('hide')}
function gotCode(code){stopScan(true);$('scanvid').parentNode.classList.add('hide');if(navigator.vibrate)navigator.vibrate(60);lookup(code)}
const prodCache={};
async function lookup(code){code=String(code).replace(/\D/g,'');if(code.length<6){$('scanmsg').textContent='That number looks too short.';return}
 const saved=((E['c-foods']&&E['c-foods'].list)||[]).find(f=>f.bc===code);
 $('scanbox').classList.remove('hide');$('scanmsg').textContent='Barcode '+code;
 $('prodres').innerHTML='<p class="tip">Looking it up…</p>';
 try{let p=prodCache[code];
  if(!p){const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_en,brands,nutriments,serving_size,serving_quantity,product_quantity,quantity');
   const j=await r.json();if(j.status!==1||!j.product)throw new Error('notfound');p=prodCache[code]=j.product}
  const n=p.nutriments||{},k100=+n['energy-kcal_100g']||(+n.energy_100g?n.energy_100g/4.184:0),p100=+n.proteins_100g||0;
  const name=((p.brands?String(p.brands).split(',')[0]+' ':'')+(p.product_name_en||p.product_name||'Product')).slice(0,40);
  if(!k100)throw new Error('nokcal');
  const sv=+p.serving_quantity||0,pk=+p.product_quantity||0;
  const opts=[];if(sv)opts.push(['1 serving ('+num(sv)+' g)',sv]);else opts.push(['100 g',100]);if(pk&&pk!==sv&&pk<=500)opts.push(['Whole pack ('+num(pk)+' g)',pk]);if(sv)opts.push(['100 g',100]);
  $('prodres').innerHTML='<div class="est"><b>'+esc(name)+'</b><p class="tip">'+num(k100)+' kcal and '+(Math.round(p100*10)/10)+' g protein per 100 g</p>'+
   '<div class="form" id="portions">'+opts.map((o,i)=>'<button class="'+(i?'ghost ':'')+'sm" data-g="'+o[1]+'">Log '+esc(o[0])+'</button>').join('')+'</div>'+
   '<form class="form" id="gform"><label>Or grams<input type="number" id="grams" min="1" max="3000" inputmode="decimal" value="'+(sv||100)+'"></label><button type="submit">Log</button></form>'+
   '<label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="pfav" style="width:22px;min-height:22px"'+(saved?'':' checked')+'> Save to my favourites</label><p class="note" id="gcalc"></p></div>';
  const calc=g=>({k:Math.round(k100*g/100),p:Math.round(p100*g/100)});
  const upd=()=>{const c=calc(+$('grams').value||0);$('gcalc').textContent=num(c.k)+' kcal · '+c.p+' g protein for '+num(+$('grams').value||0)+' g'};upd();$('grams').oninput=upd;
  const logIt=g=>{const c=calc(g),nm=name+(g===sv?'':' ('+num(g)+' g)');
   if($('pfav').checked&&!saved){const L=((E['c-foods']&&E['c-foods'].list)||[]).slice();L.unshift({n:nm,k:c.k,p:c.p,t:'snack',bc:code});put('c-foods',{list:L})}
   logFood(nm,c.k,c.p,'snack','bc');$('prodres').innerHTML='';$('scanbox').classList.add('hide')};
  $('portions').onclick=e=>{const b=e.target.closest('[data-g]');if(b)logIt(+b.dataset.g)};
  $('gform').onsubmit=e=>{e.preventDefault();const g=+$('grams').value;if(g)logIt(g)};
 }catch(e){$('prodres').innerHTML='<div class="est"><p class="tip">'+(e.message==='nokcal'?'Found it, but it has no calorie figures yet.':e.message==='notfound'?'That barcode isn\'t in the Open Food Facts database yet.':'Could not look it up just now (are you online?).')+' Take a photo of the nutrition label and use Ask Claude below instead.</p></div>'}}

/* ---------- UK menus ---------- */
let menuChain='';
const GENERIC=['Pizza','Football ground','Chippy','Chinese','Indian','Coffee shop','Extras'];
function renderMenus(){const M=window.MENUS||[],chains=[...new Set(M.map(x=>x[0]))],q=($('msearch').value||'').trim().toLowerCase();
 $('mchains').innerHTML=['All',...chains].map(c=>'<button class="dchip'+((c==='All'?'':c)===menuChain?' on':'')+'" data-chain="'+esc(c==='All'?'':c)+'">'+esc(c)+'</button>').join('');
 const hits=M.map((x,i)=>[x,i]).filter(([x])=>(!menuChain||x[0]===menuChain)&&(!q||(x[0]+' '+x[1]).toLowerCase().includes(q)));
 $('mlist').innerHTML=(!menuChain&&!q)?'<p class="tip">Pick a place or search, e.g. "zinger", "naan", "big mac".</p>':hits.length?hits.slice(0,40).map(([x,i])=>'<button class="fd'+(x[4]==='treat'?' treat':'')+'" data-menu="'+i+'">'+esc(x[1])+'<small>'+esc(x[0])+' · '+num(x[2])+' kcal · '+x[3]+' g</small></button>').join(''):'<p class="tip">Nothing matches. Try Ask Claude below.</p>'}

/* ---------- settings, backup, birthday ---------- */
const BDAY=()=>cfg.bday||'2027-04-26';
function applyTheme(){const t=cfg.theme||'light';if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;document.querySelectorAll('[data-thm]').forEach(b=>b.classList.toggle('on',b.dataset.thm===t))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-thm]');if(!b)return;cfg.theme=b.dataset.thm;wr(CFG,cfg);applyTheme();drawMtn();drawW()});
function renderSettings(){applyTheme();$('linknew').classList.toggle('hide',syncOn());$('linkold').classList.toggle('hide',!syncOn());$('cfgurl').value=cfg.url||'';$('cfgtok').value=cfg.token||'';$('cfgbday').value=BDAY();
 $('appver').textContent=window.APP_VERSION||'?';
 $('chlog').innerHTML=(window.CHANGELOG||[]).map(v=>'<h4>'+esc(v[0])+'<span>'+esc(v[1])+'</span></h4><ul>'+v[2].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>').join('')}
async function latestVersion(){const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});return (await r.json()).version}
function checkVersion(){latestVersion().then(v=>{if(v&&v!==window.APP_VERSION)showBanner('Version '+esc(v)+' is ready. <button type="button" onclick="forceUpdate()">Update now</button>')}).catch(()=>{})}
document.addEventListener('click',async e=>{if(e.target.id!=='updchk')return;$('updmsg').textContent='Checking…';
 try{const v=await latestVersion();if(v&&v!==window.APP_VERSION){$('updmsg').textContent='Updating to '+v+'…';forceUpdate()}
  else $('updmsg').innerHTML='You\'re up to date. <button type="button" class="ghost sm" onclick="forceUpdate()">Reload anyway</button>'}
 catch(err){$('updmsg').textContent='Couldn\'t check: are you online?'}});
/* ---------- link another device with a 6-digit code ---------- */
const HELPER_DEFAULT='https://summit-helper.languagecheatsheets.workers.dev';
let pairTimer=null;
async function showPairCode(){if(!syncOn())return;$('pairgo').disabled=true;$('paircode').innerHTML='<p class="note">Making a code…</p>';
 try{const v=await api('/pair',{method:'POST'}),c=String(v.code);clearInterval(pairTimer);
  const tick=()=>{const s=Math.max(0,Math.round((v.expires-Date.now())/1000));
   if(!s){clearInterval(pairTimer);$('paircode').innerHTML='<p class="note">That code has run out. Make a new one when you\'re ready.</p>';$('pairgo').disabled=false;return}
   $('paircode').innerHTML='<div class="pcode" aria-label="Linking code '+c.split('').join(' ')+'">'+c.slice(0,3)+' '+c.slice(3)+'</div><p class="note">Works once · '+Math.floor(s/60)+':'+pad(s%60)+' left</p>'};
  tick();pairTimer=setInterval(tick,1000)}
 catch(e){$('paircode').innerHTML='<p class="note">'+esc(e.message||'Could not make a code. Are you online?')+'</p>'}
 finally{setTimeout(()=>{$('pairgo').disabled=false},1500)}}
async function claimCode(){const code=$('claimin').value.replace(/\D/g,'');
 if(code.length!==6){$('claimmsg').textContent='Type all 6 digits.';return}
 $('claimgo').disabled=true;$('claimmsg').textContent='Linking…';const url=(cfg.url||HELPER_DEFAULT).replace(/\/+$/,'');
 try{const r=await fetch(url+'/claim',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.token)throw new Error(j.error||'That code didn\'t work.');
  cfg.url=url;cfg.token=j.token;cfg.synced=false;wr(CFG,cfg);$('claimin').value='';renderSettings();$('cfgmsg').textContent='Linked. Sync and Claude estimates are on.';pop('Device linked');pull()}
 catch(e){$('claimmsg').textContent=e.message||'Could not reach the helper. Are you online?'}
 finally{$('claimgo').disabled=false}}
document.addEventListener('click',e=>{if(e.target.id==='pairgo')showPairCode()});
$('claimform').addEventListener('submit',e=>{e.preventDefault();claimCode()});
async function testSync(){cfg.url=$('cfgurl').value.trim();cfg.token=$('cfgtok').value.trim();cfg.bday=$('cfgbday').value||BDAY();wr(CFG,cfg);render();
 if(!syncOn()){$('cfgmsg').textContent='Saved. Add the helper address and token to turn on sync and estimates.';return}
 $('cfgmsg').textContent='Checking…';try{await api('/ping');$('cfgmsg').textContent='Connected. Sync and Claude estimates are on.';pull()}catch(e){$('cfgmsg').textContent=e.status===401?'The helper answered, but the token is wrong.':'Could not reach the helper. Check the address.'}}
function backup(){const blob=new Blob([JSON.stringify({app:'summit12',saved:new Date().toISOString(),entries:E},null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='summit-backup-'+today()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);$('bkmsg').textContent='Backup saved to your downloads.'}
async function restore(file){try{const j=JSON.parse(await file.text());if(!j||typeof j.entries!=='object')throw 0;for(const k in j.entries)put(k,j.entries[k]);keepLocal();render();$('bkmsg').textContent='Restored '+Object.keys(j.entries).length+' entries.'}catch(e){$('bkmsg').textContent='That file is not a Summit backup.'}}
function renderBday(){if(!$('bday'))return;const bd=parse(BDAY()),days=Math.round((bd-dayDate())/864e5);
 if(days<0){$('bday').innerHTML='<h3>Happy 50th!</h3><p class="tip">Every target from here is a bonus.</p>';return}
 const wk=Math.max(1,days/7),lb=curLb(),need=(lb-GOAL)/wk,fk=fiveKDate(),al=abLv(),xs=byPre('x-'),fc=byPre('f-').length,s7=steps7(),lastX=xs.length?xs[xs.length-1].in:0;
 const rows=[
  ['12 stone',lb<=GOAL?'done':need<=1.25?'on track':need<=1.75?'push':'stretch',lb<=GOAL?'Reached!':(Math.round(need*10)/10)+' lb a week from here'],
  ['5k run',maxRun()>=5?'done':fk&&fk<=bd?'on track':'push',maxRun()>=5?'Done!':fk?'Due '+fmtD(fk):'Keep logging runs'],
  ['Ab roller: on your feet',al>=4?'done':'step by step',al>=4?'Done! Standing to the wall':'Level '+(al+1)+' now, one small step at a time'],
  ['Waist under 36 in',lastX&&lastX<36?'done':xs.length?'on track':'push',xs.length?'Now '+lastX+' in':'Measure on Monday'],
  ['Steps: 8,000 a day average',s7>=8000?'done':s7>=6000?'on track':'push',s7?num(s7)+' now':'Log steps on Today'],
  ['16 fasts done',fc>=16?'done':'on track',fc+' so far, one a week gets there']];
 const col={'done':'var(--or2)','on track':'var(--blue)','push':'var(--or2)','stretch':'var(--mut)'};
 $('bday').innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"><h3>Road to your 50th · '+fmtDY(bd)+'</h3><span class="big2" style="font-size:34px">'+Math.ceil(days/7)+' weeks</span></div>'+
  rows.map(r=>'<div class="tg"><span><b>'+r[0]+'</b><br><span class="note">'+esc(r[2])+'</span></span><small style="color:'+col[r[1]]+';font-weight:700">'+(r[1]==='done'?'✓ done':r[1])+'</small></div>').join('')}

/* ---------- events for the new parts ---------- */
document.addEventListener('click',e=>{const id=e.target.id;
 if(id==='scango'){$('scanvid').parentNode.classList.remove('hide');startScan()}
 if(id==='scanstop')stopScan();
 if(id==='cfgsave')testSync();
 if(id==='bkdown')backup();
 const ch=e.target.closest('[data-chain]');if(ch){menuChain=ch.dataset.chain;renderMenus()}
 const mn=e.target.closest('[data-menu]');if(mn){const x=window.MENUS[+mn.dataset.menu];logFood(GENERIC.includes(x[0])?x[1]:x[0]+' '+x[1],x[2],x[3],x[4])}
});
$('codeform').addEventListener('submit',e=>{e.preventDefault();stopScan(true);$('scanvid').parentNode.classList.add('hide');lookup($('codein').value)});
$('msearch').addEventListener('input',renderMenus);
$('bkup').addEventListener('change',e=>{if(e.target.files[0])restore(e.target.files[0]);e.target.value=''});

/* ---------- meal comparer ---------- */
const CMPK='summit12-cmp';
const PRESETS=[
 ['Friday takeaway',['Chinese','Indian','Chippy'],[['Sweet & sour chicken (battered)','Egg fried rice','Prawn crackers, bag'],['Chicken tikka masala','Pilau rice','Plain naan'],['Cod & chips, regular','Mushy peas']]],
 ['Burger run',["McDonald's",'Burger King','KFC'],[["McDonald's Big Mac","McDonald's Fries, medium",'Regular cola 500 ml'],['Burger King Whopper','Burger King Fries, medium','Regular cola 500 ml'],['KFC Zinger burger','KFC Fries, regular','Regular cola 500 ml']]],
 ['Chicken night',['KFC',"Nando's",'Fakeaway'],[['KFC Original Recipe chicken piece (average)','KFC Original Recipe chicken piece (average)','KFC Fries, regular','KFC Coleslaw, regular'],["Nando's Half chicken","Nando's Peri chips, regular"],['Fakeaway: Peri-peri chicken with spicy rice and corn']]],
 ['Pizza night',["Domino's",'Chicago Town','Fakeaway'],[["Domino's Medium pepperoni, whole"],['Chicago Town stuffed crust, whole'],['Fakeaway: Sunday wrap pizzas (two of them)']]],
 ['Curry night',['Korma','Jalfrezi','Fakeaway'],[['Chicken korma','Pilau rice','Peshwari naan'],['Chicken jalfrezi','Boiled rice'],['Fakeaway: Chicken tikka masala and pilau rice','Fakeaway: Two-ingredient garlic naan']]],
 ['Takeaway or fakeaway',['Chinese','Fakeaway','My Protein'],[['Salt & pepper chicken','Egg fried rice'],['Fakeaway: Salt and pepper chicken with egg fried rice'],['My Protein meal']]],
 ['KFC order',['Big order','Usual','Light'],[['KFC Zinger Tower burger','KFC Fries, large','Regular cola 500 ml'],['KFC Zinger burger','KFC Fries, regular','Zero-sugar drink'],['KFC Mini fillets ×3','KFC Corn cob','Zero-sugar drink']]],
 ['Football day',['Ground food','Lighter','Eat first'],[['Burger','Chips','Pint of lager'],['Burger','Zero-sugar drink'],['Fakeaway: Matchday hot dog with fried onions','Zero-sugar drink']]],
 ['Late snack',['Bakery','Bar','Fakeaway'],[['Cinnamon bun'],['Kind PB bar'],['Fakeaway: Chocolate yoghurt mousse']]]
];
function cmpSrc(){const out=[],seen=new Set(),add=(n,k,p,t)=>{if(!seen.has(n)){seen.add(n);out.push({n,k:+k||0,p:+p||0,t})}};
 ((E['c-foods']&&E['c-foods'].list)||[]).forEach(f=>add(f.n,f.k,f.p,f.t));
 [...(window.RECIPES||[]),...((E['c-recipes']&&E['c-recipes'].list)||[])].forEach(r=>add('Fakeaway: '+r.n,r.k,r.p,'meal'));
 FOODS.forEach(f=>add(f[0],f[1],f[2],f[3]));
 (window.MENUS||[]).forEach(x=>add(GENERIC.includes(x[0])?x[1]:x[0]+' '+x[1],x[2],x[3],x[4]));return out}
let cmp=rd(CMPK);
function cmpPreset(i){const src=cmpSrc(),f=n=>src.find(s=>s.n===n);cmp={open:null,name:PRESETS[i][0],labels:PRESETS[i][1].slice(),plates:PRESETS[i][2].map(pl=>pl.map(f).filter(Boolean))};wr(CMPK,cmp);renderCmp()}
function plateTot(pl){return pl.reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p}),{k:0,p:0})}
const cmpLab=i=>(cmp&&cmp.labels&&cmp.labels[i])||'';
const cmpName=i=>'ABC'[i]+(cmpLab(i)?' ('+cmpLab(i)+')':'');
function renderHits(){if(cmp.open==null){$('cmphits').innerHTML='';return}
 const q=($('cmpq').value||'').trim().toLowerCase();
 $('cmphits').innerHTML=q.length<2?'<p class="note" style="grid-column:1/-1">Type 2 or more letters: zinger, curry, pizza, naan, or fakeaway for the lighter home versions.</p>':
  (cmpSrc().filter(s=>s.n.toLowerCase().includes(q)).slice(0,14).map(s=>'<button class="fd'+(s.t==='treat'?' treat':'')+'" data-cadd="'+esc(s.n)+'">'+esc(s.n)+'<small>'+num(s.k)+' kcal · '+num(s.p)+' g</small></button>').join('')||'<p class="tip" style="grid-column:1/-1">Nothing matches. Add it yourself below.</p>')}
function renderCmp(){if(!$('cmpcard'))return;if(!cmp||!cmp.plates){cmpPreset(0);return}
 if(!('open' in cmp))cmp.open=null;
 const L='ABC',kg=curLb()*0.4536,bd=parse(BDAY()),wks=Math.max(0,(bd-dayDate())/(7*864e5)),o=cmp.open;
 $('cmppre').innerHTML=PRESETS.map((p,i)=>'<button class="dchip'+(cmp.name===p[0]?' on':'')+'" data-pre="'+i+'">'+esc(p[0])+'</button>').join('')+'<button class="dchip" data-pre="clear">Build your own</button>';
 const T=cmp.plates.map(plateTot),used=[0,1,2].filter(i=>cmp.plates[i].length);
 $('cmpplates').innerHTML=[0,1,2].map(i=>'<div class="plate'+(o===i?' act':'')+'"><div class="ph"><b>'+L[i]+'</b><span>'+num(T[i].k)+' kcal</span></div>'+(cmpLab(i)?'<div class="plab">'+esc(cmpLab(i))+'</div>':'')+
  cmp.plates[i].map((x,j)=>'<div class="pi"><span>'+esc(x.n)+'</span><button class="x" data-crm="'+i+':'+j+'" aria-label="Remove '+esc(x.n)+'">×</button></div>').join('')+
  '<button class="sm ghost" data-cplus="'+i+'" aria-expanded="'+(o===i)+'">'+(o===i?'Adding here…':'+ Add food')+'</button>'+
  (cmp.plates[i].length?'<button class="sm" data-clog="'+i+'">I\'m having '+L[i]+': log it</button>':'')+'</div>').join('');
 $('cmpadd').classList.toggle('hide',o==null);
 if(o!=null){$('cmpaddh').textContent='Adding to '+cmpName(o);if(document.activeElement!==$('cmplab'))$('cmplab').value=cmpLab(o)}
 renderHits();
 if(used.length<1){$('cmptable').innerHTML='';$('cmpverdict').classList.add('hide');return}
 const lo=Math.min(...used.map(i=>T[i].k)),hiP=Math.max(...used.map(i=>T[i].p)),best=(i,v,low)=>used.length>1&&(low?v===lo:v===hiP)?' class="best"':'';
 const rows=[
  ['Calories',i=>num(T[i].k),i=>best(i,T[i].k,1)],
  ['Protein',i=>num(T[i].p)+' g',i=>best(i,T[i].p,0)],
  ['Share of your day',i=>Math.round(T[i].k/KCAL*100)+'%'],
  ['Run to burn it off',i=>(T[i].k/kg).toFixed(1)+' km · '+Math.round(T[i].k/kg*6)+' min'],
  ['Or walk it off',i=>num(Math.round(T[i].k/(kg*0.0005)/100)*100)+' steps'],
  ['Fills you up (protein per 100 kcal)',i=>T[i].k?(T[i].p/T[i].k*100).toFixed(1)+' g':'–']];
 $('cmptable').innerHTML='<tr><th></th>'+used.map(i=>'<th>'+L[i]+(cmpLab(i)?'<div class="note" style="font:600 12px Barlow">'+esc(cmpLab(i))+'</div>':'')+'</th>').join('')+'</tr>'+rows.map(r=>'<tr><td>'+r[0]+'</td>'+used.map(i=>'<td'+(r[2]?r[2](i):'')+'>'+r[1](i)+'</td>').join('')+'</tr>').join('');
 const v=$('cmpverdict');
 if(used.length<2){v.classList.remove('hide');v.textContent='Add a second meal to compare.';return}
 const s=used.slice().sort((a,b)=>T[a].k-T[b].k),li=s[0],hi=s[s.length-1],diff=T[hi].k-T[li].k,lb=diff*2*wks/3500,left=Math.max(1,curLb()-GOAL);
 let txt=cmpName(li)+' saves '+num(diff)+' kcal against '+cmpName(hi)+', about '+(diff/kg).toFixed(1)+' km of running.';
 if(wks>=1&&diff>0)txt+=' Choose it twice a week until '+bd.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+' and that\'s roughly '+lb.toFixed(1)+' lb, '+Math.min(100,Math.round(lb/left*100))+'% of what\'s left to 12 stone.';
 if(T[hi].p-T[li].p>=15)txt+=' '+cmpName(hi)+' has '+num(T[hi].p-T[li].p)+' g more protein, so add a shake or yoghurt to '+L[li]+' to stay full.';
 else if(T[li].p>=T[hi].p+10)txt+=' And '+L[li]+' has more protein too. Easy choice.';
 v.classList.remove('hide');v.textContent=txt}
function cmpOpen(i){cmp.open=i;wr(CMPK,cmp);$('cmpq').value='';renderCmp();if(i!=null){$('cmpownbox').open=false;const a=$('cmpadd');window.scrollTo(0,Math.max(0,a.getBoundingClientRect().top+window.scrollY-80));setTimeout(()=>$('cmpq').focus({preventScroll:true}),50)}}
document.addEventListener('click',e=>{
 const pr=e.target.closest('[data-pre]');if(pr){if(pr.dataset.pre==='clear'){cmp={open:null,name:'',labels:['','',''],plates:[[],[],[]]};wr(CMPK,cmp);cmpOpen(0)}else cmpPreset(+pr.dataset.pre);return}
 const pl=e.target.closest('[data-cplus]');if(pl){const i=+pl.dataset.cplus;cmpOpen(cmp.open===i?null:i);return}
 if(e.target.id==='cmpclose'){cmpOpen(null);$('cmpcard').scrollIntoView({block:'start'});return}
 const ad=e.target.closest('[data-cadd]');if(ad&&cmp.open!=null){const it=cmpSrc().find(s=>s.n===ad.dataset.cadd);if(it){cmp.plates[cmp.open].push(it);cmp.name='';wr(CMPK,cmp);$('cmpq').value='';renderCmp();pop('Added to '+'ABC'[cmp.open]);$('cmpq').focus({preventScroll:true})}return}
 const rm=e.target.closest('[data-crm]');if(rm){const [i,j]=rm.dataset.crm.split(':').map(Number);cmp.plates[i].splice(j,1);cmp.name='';wr(CMPK,cmp);renderCmp();return}
 const lg=e.target.closest('[data-clog]');if(lg){const i=+lg.dataset.clog,T=cmp.plates.map(plateTot),used=[0,1,2].filter(k=>cmp.plates[k].length);
  const lightest=used.length>1&&T[i].k===Math.min(...used.map(k=>T[k].k));
  if(lightest){addTick(today(),'cmppick');put('d-'+today(),E['d-'+today()])}
  cmp.plates[i].forEach(x=>logFood(x.n,x.k,x.p,x.t));if(lightest)pop('Smart pick +10 XP');return}
});
$('cmpq').addEventListener('input',renderHits);
$('cmplab').addEventListener('input',e=>{if(cmp.open==null)return;cmp.labels=cmp.labels||['','',''];cmp.labels[cmp.open]=e.target.value.trim().slice(0,24);cmp.name='';wr(CMPK,cmp);renderCmp()});
$('cmpown').addEventListener('submit',e=>{e.preventDefault();if(cmp.open==null)return;const n=$('cown_n').value.trim(),k=+$('cown_k').value,p=+$('cown_p').value||0;if(!n||!k)return;
 cmp.plates[cmp.open].push({n,k,p,t:'meal'});cmp.name='';wr(CMPK,cmp);
 if($('cown_fav').checked){const L=((E['c-foods']&&E['c-foods'].list)||[]).slice();if(!L.some(x=>x.n===n)){L.unshift({n,k,p,t:'meal'});put('c-foods',{list:L});keepLocal()}}
 $('cown_n').value='';$('cown_k').value='';$('cown_p').value='';$('cown_fav').checked=false;renderCmp();pop('Added to '+'ABC'[cmp.open])});

/* ---------- little goals ---------- */
function littleGoals(){const td=today(),ws=weekStart(),wk=ymd(ws),K=[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i))),past=K.filter(k=>k<td),upto=K.filter(k=>k<=td),g0=dayDate().getDay();
 const fd=k=>foodsOn(k),late=f=>{const h=+String(f.tm).slice(0,2);return h>=22||h<5},kc=k=>fd(k).reduce((a,x)=>a+(+x.kcal||0),0);
 const ql=qList().filter(q=>q.d.includes(g0)),t=dayT(td),done=ql.filter(q=>t.includes(q.id)).length,stT=isRunDay(g0)?6000:4000,G=[];
 // Today
 G.push({id:'t4q',tab:'today',per:'day',t:'4 quests done today',c:done,n:4});
 G.push({id:'tsweep',tab:'today',per:'day',t:'Clean sweep: every quest today',c:done,n:Math.max(1,ql.length)});
 G.push({id:'tsteps',tab:'today',per:'day',t:'Steps target today',c:dayDoc(td).steps||0,n:stT,big:1});
 G.push({id:'tsleep',tab:'today',per:'week',t:'In bed by '+SLEEP[sleepI()][0]+' on 3 nights',c:upto.filter(k=>dayT(k).includes('sleep')).length,n:3});
 G.push({id:'tgood',tab:'today',per:'week',t:'3 good days this week',c:upto.filter(k=>wonDay(k)).length,n:3});
 // Food
 G.push({id:'f3',tab:'food',per:'day',t:'Log 3 things today',c:fd(td).length,n:3});
 G.push({id:'fprot',tab:'food',per:'day',t:'100 g of protein today',c:fd(td).reduce((a,x)=>a+(+x.p||0),0),n:100,u:' g'});
 G.push({id:'flate',tab:'food',per:'week',t:'3 nights with nothing after 10pm',c:past.filter(k=>fd(k).length&&!fd(k).some(late)).length,n:3});
 G.push({id:'fcal',tab:'food',per:'week',t:'2 logged days under 2,000 kcal',c:past.filter(k=>fd(k).length>=2&&kc(k)<KCAL).length,n:2});
 G.push({id:'fpick',tab:'food',per:'week',t:'Log the lighter option from the comparer',c:upto.filter(k=>dayT(k).includes('cmppick')).length,n:1});
 G.push({id:'frec',tab:'food',per:'week',t:'Cook a fakeaway from the recipes',c:foods().filter(x=>K.includes(x.d)&&x.src==='rec').length,n:1});
 G.push({id:'fscan',tab:'food',per:'week',t:'Scan a barcode',c:foods().filter(x=>K.includes(x.d)&&x.src==='bc').length,n:1});
 // Weight
 const mon=K[0],wt=byPre('w-');let st=0,i=E['w-'+mon]?0:1;while(E['w-'+ymd(addDays(ws,-7*i))]){st++;i++}
 const before=wt.filter(x=>x.date<mon).map(x=>x.lb),thisw=wt.filter(x=>K.includes(x.date)).map(x=>x.lb),base=Math.min(START().lb,...before);
 G.push({id:'wmon',tab:'weight',per:'week',t:'Monday weigh-in',c:E['w-'+mon]?1:0,n:1});
 G.push({id:'wstreak',tab:'weight',per:'week',t:'4 Mondays in a row',c:st,n:4});
 G.push({id:'wwaist',tab:'weight',per:'week',t:'Measure your waist',c:byPre('x-').filter(x=>K.includes(x.date)).length,n:1});
 G.push({id:'wlow',tab:'weight',per:'week',t:'New lowest weigh-in',c:thisw.length&&Math.min(...thisw)<base?1:0,n:1});
 // Run
 const rw=byPre('r-').filter(x=>K.includes(x.date)),rb=runs().filter(x=>x.date<mon),pace=x=>x.min?x.km/x.min:0,bw=Math.max(0,...rw.map(pace)),bb=Math.max(0,...rb.map(pace));
 G.push({id:'rback',tab:'run',per:'week',t:'Posture reset on 5 days',c:upto.filter(k=>dayT(k).includes('posture')).length,n:5});
 G.push({id:'r5',tab:'run',per:'week',t:'All 5 run days this week',c:rw.length,n:5});
 const rkm=rw.reduce((a,x)=>a+(+x.km||0),0),lastW=byPre('r-').filter(x=>x.date>=ymd(addDays(ws,-7))&&x.date<mon).reduce((a,x)=>a+(+x.km||0),0);
 G.push({id:'rkm',tab:'run',per:'week',t:'Run 20 km this week',c:Math.floor(rkm*10)/10,n:20,u:' km'});
 G.push({id:'rup',tab:'run',per:'week',t:'Beat last week\'s total distance',c:lastW>0&&rkm>lastW?1:0,n:1});
 G.push({id:'rmin',tab:'run',per:'week',t:'Log the minutes on every run (4 or more)',c:rw.length>=4&&rw.every(x=>x.min)?1:0,n:1});
 G.push({id:'rpace',tab:'run',per:'week',t:'Beat your best speed (log the minutes)',c:bw>0&&bw>bb?1:0,n:1});
 // Abs
 const as=byPre('a-').filter(x=>!x.alt&&x.reps),la=as[as.length-1],pa=as[as.length-2];let aw=0;
 for(let j=0;j<104;j++){const w0=addDays(ws,-7*j),n=[0,1,2,3,4,5,6].filter(d=>dayT(ymd(addDays(w0,d))).includes('abs')).length;if(n>=4)aw++;else if(j>0)break}
 G.push({id:'a5',tab:'abs',per:'week',t:'Ab session on all 5 run days',c:upto.filter(k=>isRunDay(new Date(k+'T12:00').getDay())&&dayT(k).includes('abs')).length,n:5});
 G.push({id:'awarm',tab:'abs',per:'week',t:'Shoulder warm-up before a session',c:upto.filter(k=>dayT(k).includes('warm')).length,n:1,tick:'warm'});
 G.push({id:'arep',tab:'abs',per:'week',t:'One more rep than last time',c:la&&pa&&K.includes(la.date)&&la.lv===pa.lv&&la.sets*la.reps>pa.sets*pa.reps?1:0,n:1});
 G.push({id:'aplank',tab:'abs',per:'week',t:'Plank on 4 run days',c:upto.filter(k=>dayT(k).includes('plank')).length,n:4});
 G.push({id:'abal',tab:'abs',per:'week',t:'One-leg balance on 5 days',c:upto.filter(k=>dayT(k).includes('balance')).length,n:5});
 G.push({id:'a3wk',tab:'abs',per:'week',t:'3 weeks in a row with 4 or more sessions',c:aw,n:3});
 // Fast
 const fw=byPre('f-').filter(x=>K.includes(x.date));
 G.push({id:'zdone',tab:'fast',per:'week',t:"This week's 24-hour fast",c:fw.filter(x=>x.h>=24).length,n:1});
 G.push({id:'z20',tab:'fast',per:'week',t:'Get past 20 hours',c:Math.floor(Math.max(0,...fw.map(x=>x.h))),n:20,u:' h'});
 G.push({id:'znores',tab:'fast',per:'week',t:'Fast without the rescue snack',c:fw.length&&!K.some(k=>dayT(k).includes('rescue'))?1:0,n:1});
 G.push({id:'zearly',tab:'fast',per:'week',t:'Start the fast by 10pm',c:fw.some(x=>x.s&&new Date(x.s).getHours()>=12&&new Date(x.s).getHours()<22)?1:0,n:1});
 G.push({id:'zkit',tab:'fast',per:'week',t:'Kitchen closed by 10 on 5 nights',c:upto.filter(k=>dayT(k).includes('kitchen')).length,n:5});
 G.push({id:'zcrave',tab:'fast',per:'week',t:'Beat 3 cravings',c:upto.reduce((a,k)=>a+cravesOn(k),0),n:3});
 G.push({id:'zcomfy',tab:'fast',per:'week',t:'Pick a lighter comfort snack',c:foods().filter(x=>K.includes(x.d)&&x.src==='comfy').length,n:1});
 {const fk=fastStreak();G.push({id:'zstreak',tab:'fast',per:'week',t:(fk<4?4:fk<8?8:fk<12?12:fk<26?26:52)+' weekly fasts in a row',c:fk,n:fk<4?4:fk<8?8:fk<12?12:fk<26?26:52})}
 return G.map(x=>({...x,pk:x.per==='day'?td:wk,key:'g-'+x.id+'-'+(x.per==='day'?td:wk)}))}
let winsReady=false;
function recordWins(){const fresh=[];let gone=0;littleGoals().forEach(g=>{if(g.c>=g.n&&!E[g.key]){put(g.key,{t:Date.now()});fresh.push(g)}else if(g.c<g.n&&E[g.key]){put(g.key,null);gone++}});if(gone&&!fresh.length)keepLocal();
 if(fresh.length){keepLocal();if(winsReady)pop('Little win: '+fresh[0].t+' +5')}winsReady=true}
function lwRow(g){const ok=!!E[g.key],c=Math.min(g.c,g.n),pr=g.big?num(c)+' of '+num(g.n):g.n===1?'':c+(g.u||'')+' of '+g.n+(g.u||'');
 return '<div class="q lw'+(ok?' done':'')+'"><span class="box">'+(ok?'✓':'')+'</span><span><div class="qt">'+esc(g.t)+'</div><div class="qs">'+(g.per==='day'?'Today':'This week')+(pr&&!ok?' · '+pr:'')+'</div>'+(!ok&&g.n>1?'<div class="meter b" style="height:6px;margin:4px 0 0"><i style="width:'+(c/g.n*100)+'%"></i></div>':'')+'</span>'+
  (g.tick&&!ok?'<button class="sm ghost" data-ltick="'+g.tick+'">Done</button>':'<span class="xp">+5</span>')+'</div>'}
function renderLittle(){const G=littleGoals(),wk=ymd(weekStart()),wins=Object.keys(E).filter(k=>k.startsWith('g-')&&k.slice(-10)>=wk),total=Object.keys(E).filter(k=>k.startsWith('g-')).length;
 ['food','weight','run','abs','fast'].forEach(tab=>{const el=$('lw-'+tab);if(!el)return;const mine=G.filter(g=>g.tab===tab),n=mine.filter(g=>E[g.key]).length;
  el.innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><h3>Little wins</h3><span class="note">'+n+' of '+mine.length+' this week</span></div>'+mine.map(lwRow).join('')});
 const el=$('lw-today');if(!el)return;
 const near=G.filter(g=>g.tab!=='today'&&!E[g.key]&&g.c>0).sort((a,b)=>b.c/b.n-a.c/a.n).slice(0,3),tabName={food:'Food',weight:'Weight',run:'Run',abs:'Abs',fast:'Fast'};
 el.innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap"><h3>Little wins</h3><span class="big2" style="font-size:34px">'+wins.length+'<span class="note" style="font-family:Barlow;font-size:14px;font-weight:500"> this week · '+total+' all time</span></span></div>'+
  G.filter(g=>g.tab==='today').map(lwRow).join('')+(near.length?'<p class="note" style="margin:10px 0 0">Nearly there on other tabs:</p>'+near.map(g=>'<a href="#'+g.tab+'" style="color:inherit;text-decoration:none">'+lwRow({...g,t:tabName[g.tab]+': '+g.t})+'</a>').join(''):'')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ltick]');if(b){const td=today();addTick(td,b.dataset.ltick);save('d-'+td,E['d-'+td])}});

/* ---------- fakeaway recipes ---------- */
let recCat='All',recOpen=null,lastRec=null;
const recSaved=()=>(E['c-recipes']&&E['c-recipes'].list)||[];
const recAll=()=>[...(window.RECIPES||[]),...recSaved().map(r=>({...r,cat:'Saved'}))];
function recWas(r){if(r.wasN!=null)return{n:r.wasN,k:+r.wasK||0,p:0,items:[{n:r.wasN,k:+r.wasK||0,p:0,t:'take'}]};
 const src=cmpSrc(),items=(r.was||[]).map(n=>src.find(s=>s.n===n)).filter(Boolean),cnt={};
 (r.was||[]).forEach(n=>cnt[n]=(cnt[n]||0)+1);
 return{n:Object.entries(cnt).map(([n,c])=>(c>1?c+' × ':'')+n.replace(' (average)','')).join(' + '),k:items.reduce((a,x)=>a+x.k,0),p:items.reduce((a,x)=>a+x.p,0),items}}
function recBody(r,ai){const w=recWas(r),sv=w.k-r.k;
 return '<div class="recbody"><p class="tip" style="margin:0">'+(r.serves>1?'Serves '+r.serves+'. Figures are per serving. ':'Serves 1. ')+(r.mins?r.mins+' minutes.':'')+'</p>'+
  '<h3 style="margin-top:8px">You need</h3><ul class="tip">'+(r.ing||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
  '<h3>Method</h3><ol class="tip">'+(r.steps||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+
  (r.tip?'<p class="tip"><b>The big swap:</b> '+esc(r.tip)+'</p>':'')+
  (sv>0?'<p class="tip">Make this in place of '+esc(w.n)+' once a week until your birthday and that\'s about <b>'+num(sv*Math.max(0,(parse(BDAY())-dayDate())/(7*864e5))/3500)+' lb</b>.</p>':'')+
  '<div class="form">'+(ai?'<button type="button" data-reckeep="1">Keep this recipe</button>':'')+
  '<button type="button" '+(ai?'class="ghost" ':'')+'data-reclog="'+esc(r.id)+'">I made it: log a serving</button>'+
  '<button type="button" class="ghost" data-reccmp="'+esc(r.id)+'">Compare with the takeaway</button>'+
  (ai?'':'<button type="button" class="ghost" data-recfav="'+esc(r.id)+'">Save as favourite</button>')+
  (r.cat==='Saved'?'<button type="button" class="ghost" data-recdel="'+esc(r.id)+'">Remove</button>':'')+'</div></div>'}
function recRow(r,ai){const w=recWas(r),sv=w.k-r.k,open=ai||recOpen===r.id;
 return (ai?'<div class="rec open">':'<button class="rec'+(open?' open':'')+'" data-rec="'+esc(r.id)+'" aria-expanded="'+open+'">')+esc(r.n)+
  '<small>Instead of '+esc(w.n)+(w.k?' ('+num(w.k)+' kcal)':'')+'</small>'+
  '<small>'+num(r.k)+' kcal · '+num(r.p)+' g protein'+(r.mins?' · '+r.mins+' min':'')+(sv>0?' · <span class="save">saves '+num(sv)+' kcal</span>':'')+'</small>'+(ai?'</div>':'</button>')+(open?recBody(r,ai):'')}
function renderRecipes(){if(!$('reccard'))return;const all=recAll(),cats=['All',...new Set(all.map(r=>r.cat))];if(!cats.includes(recCat))recCat='All';
 $('reccats').innerHTML=cats.map(c=>'<button class="dchip'+(c===recCat?' on':'')+'" data-reccat="'+esc(c)+'">'+esc(c)+'</button>').join('');
 const list=all.filter(r=>recCat==='All'||r.cat===recCat);
 $('reclist').innerHTML=list.map(r=>recRow(r)).join('')||'<p class="tip">No recipes here yet.</p>';
 $('recai').innerHTML=lastRec?recRow(lastRec,true):''}
const recFind=id=>lastRec&&lastRec.id===id?lastRec:recAll().find(r=>r.id===id);
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-reccat]');if(c){recCat=c.dataset.reccat;recOpen=null;renderRecipes();return}
 const o=e.target.closest('[data-rec]');if(o){recOpen=recOpen===o.dataset.rec?null:o.dataset.rec;renderRecipes();return}
 const l=e.target.closest('[data-reclog]');if(l){const r=recFind(l.dataset.reclog);if(r)logFood(r.n,r.k,r.p,'meal','rec');return}
 const f=e.target.closest('[data-recfav]');if(f){const r=recFind(f.dataset.recfav),L=((E['c-foods']&&E['c-foods'].list)||[]).slice();if(r&&!L.some(x=>x.n===r.n)){L.unshift({n:r.n,k:r.k,p:r.p,t:'meal'});save('c-foods',{list:L})}pop('In your favourites');return}
 const m=e.target.closest('[data-reccmp]');if(m){const r=recFind(m.dataset.reccmp);if(!r)return;cmp={open:null,name:'',labels:['Takeaway','Fakeaway',''],plates:[recWas(r).items,[{n:'Fakeaway: '+r.n,k:r.k,p:r.p,t:'meal'}],[]]};wr(CMPK,cmp);renderCmp();$('cmpcard').scrollIntoView({behavior:'smooth',block:'start'});return}
 const k=e.target.closest('[data-reckeep]');if(k&&lastRec){const L=recSaved().slice(),r={...lastRec};delete r.cat;L.unshift(r);lastRec=null;recCat='Saved';recOpen=r.id;save('c-recipes',{list:L.slice(0,40)});pop('Recipe kept');return}
 const d=e.target.closest('[data-recdel]');if(d){save('c-recipes',{list:recSaved().filter(r=>r.id!==d.dataset.recdel)});return}
});
$('recform').addEventListener('submit',async e=>{e.preventDefault();const t=$('recq').value.trim();
 if(!syncOn()){$('recmsg').textContent='Set up your helper in Settings first (the gear, top right).';return}
 if(!t){$('recmsg').textContent='Say what you fancy first.';return}
 $('recgo').disabled=true;$('recmsg').textContent='Writing a recipe… this takes about 20 seconds.';lastRec=null;renderRecipes();
 try{const v=await api('/recipe',{method:'POST',body:JSON.stringify({text:t})});if(!isFinite(+v.kcal))throw new Error('No recipe came back.');
  lastRec={id:'ai'+Date.now(),cat:'Claude',n:String(v.name||t).slice(0,60),wasN:String(v.replaces||t).slice(0,80),wasK:Math.round(+v.replaces_kcal||0),k:Math.round(+v.kcal||0),p:Math.round(+v.protein_g||0),mins:Math.round(+v.mins||0),serves:Math.max(1,Math.round(+v.serves||1)),ing:(v.ingredients||[]).slice(0,20).map(String),steps:(v.steps||[]).slice(0,10).map(String),tip:String(v.tip||'')};
  $('recmsg').textContent='';$('recq').value='';renderRecipes()}
 catch(err){$('recmsg').textContent=err.message||'Could not get a recipe.'}
 finally{$('recgo').disabled=false}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&fdOff){fdOff=0;renderFood()}});

/* ---------- back care: daily tick-off ---------- */
const BKPIC={
 bk1:'<svg class="bkpic" viewBox="0 0 240 130" role="img" aria-label="Side view: the head slides straight back, chin level"><path class="dash" d="M150 46a18 18 0 1 0 .1 0"/><circle class="hd" cx="118" cy="46" r="18"/><circle cx="126" cy="42" r="1.5" style="fill:var(--ink)"/><path d="M135 44l6 5-6 1"/><path d="M118 64v54M118 80l-16 22M118 80l14 24"/><path class="hl" d="M164 20h-40M124 20l8-6M124 20l8 6"/><path class="hl" d="M110 54v14"/><text x="8" y="20">Side view</text><text x="150" y="104">Eyes level,</text><text x="150" y="118">head slides back</text></svg>',
 bk2:'<svg class="bkpic" viewBox="0 0 240 150" role="img" aria-label="Front view against a wall: arms in a goalpost, slide up and down"><rect class="wall" x="60" y="4" width="120" height="142" rx="6"/><circle class="hd" cx="120" cy="34" r="13"/><path d="M120 47v48M120 95l-12 44M120 95l12 44"/><path class="hl" d="M120 58H92V30M120 58h28V30"/><path class="dash" d="M98 58L88 12M142 58l10-46"/><path class="hl" d="M80 44V22M80 22l-5 7M80 22l5 7M160 44V22M160 22l-5 7M160 22l5 7"/><text x="184" y="118">back, bum</text><text x="184" y="132">and head</text><text x="184" y="146">on the wall</text></svg>',
 bk3:'<svg class="bkpic" viewBox="0 0 240 140" role="img" aria-label="Side view: kneeling on one knee, other foot flat in front, hips pushed forward"><path class="floor" d="M10 124h220"/><circle class="hd" cx="112" cy="26" r="13"/><path d="M112 39v46M112 85l40 0v39M152 124h14M112 85l-18 39h-40"/><path d="M112 52l-8 26"/><ellipse class="hlf" cx="104" cy="94" rx="10" ry="14"/><path class="hl" d="M126 72h22M148 72l-7-6M148 72l-7 6"/><text x="8" y="16">Side view</text><text x="20" y="114">knee down</text><text x="170" y="114">foot flat</text><text x="150" y="62">hips forward</text></svg>',
 bk4:'<svg class="bkpic" viewBox="0 0 240 140" role="img" aria-label="Side view: standing tall, squeezing the buttocks"><path class="floor" d="M10 130h220"/><circle class="hd" cx="120" cy="22" r="13"/><path d="M120 35v52M120 87l-4 43M120 87l4 43M120 50l-6 30"/><ellipse class="hlf" cx="111" cy="88" rx="12" ry="13"/><path class="hl" d="M84 88h14M98 88l-6-5M98 88l-6 5"/><text x="8" y="16">Side view</text><text x="20" y="80">squeeze</text><text x="140" y="70">stand tall,</text><text x="140" y="84">knees soft</text></svg>'
};
const BK=[
 ['bk1','Chin tucks','Hold 3 seconds, 8 times',
  ['Sit or stand up tall and look straight ahead.','Keep your eyes level (don\'t look down) and slide your whole head straight back, as if you\'re making a double chin.','Hold for 3 seconds, then let your head relax forward again. That\'s one.','Do 8.'],
  'A gentle stretch at the back of your neck and the top of your shoulders.','Tipping your head down to your chest. Your head moves back, not down.','It undoes the "head poking forward" posture from screens and your phone, which pulls on your upper back.',
  [[3,'Tuck','Slide your head straight back'],[2,'Relax','',1]],8],
 ['bk2','Wall angels','Slide your arms up and down, 8 times',
  ['Stand with your back against a wall, feet a small step away from it, knees slightly bent.','Press your bottom, your shoulders and the back of your head against the wall.','Bring your arms up like a goalpost: elbows bent at a right angle, the backs of your arms and hands touching the wall.','Slowly slide your arms up the wall as high as you can while they stay touching it, then slide them back down to the goalpost. That\'s one.','Do 8.'],
  'Between your shoulder blades and across the front of your chest.','Arching your lower back off the wall to get your arms higher. Only go as high as you can with your back on the wall; that might be quite low at first, and that\'s fine. If your left shoulder pinches, stop below that point.','It opens up your chest and wakes up the muscles that pull your shoulders back, the opposite of hunching over a laptop.',
  [[3,'Slide up','Arms stay touching the wall'],[3,'Slide down','Back to the goalpost',1]],8],
 ['bk3','Hip-flexor stretch','30 seconds each side',
  ['Kneel on your right knee (put a cushion under it). Put your left foot flat on the floor in front, so both knees make right angles, like you\'re proposing.','Stand tall through your body, hands on your hips.','Squeeze your right buttock and gently push your hips forward until you feel a stretch at the front of your right hip.','Hold for 30 seconds, breathing normally. Then swap: left knee down, right foot in front.'],
  'At the front of the hip and top of the thigh on the side of the knee that\'s down.','Leaning forward or arching your lower back. Keep your body upright and tuck your bottom under a little.','Long hours of sitting and standing tighten these muscles, and tight hip flexors pull on your lower back.',
  [[30,'Right knee down','Squeeze your right buttock, hips forward'],[5,'Swap legs','Left knee down, right foot in front',1],[30,'Left knee down','Squeeze your left buttock, hips forward']],1],
 ['bk4','Glute squeeze','Hold 5 seconds, 8 times',
  ['Stand tall, feet hip-width apart, knees soft (not locked).','Squeeze your buttocks together as hard as you can, as if you\'re holding a coin between them. Your hips tuck under a little and you\'ll stand a touch taller.','Hold for 5 seconds, then relax. That\'s one.','Do 8. You can do these anywhere, even at the football.'],
  'In your bum muscles, and your lower back should ease off.','Holding your breath or locking your knees. Breathe normally.','Switched-on glutes take the load off your lower back when you\'ve been standing for a long time.',
  [[5,'Squeeze','As hard as you can, keep breathing'],[3,'Relax','',1]],8]
];
const backDone=k=>dayT(k).includes('posture')||BK.every(b=>dayT(k).includes(b[0]));
function bkHow(b){return '<details class="bkhow" data-bkh="'+b[0]+'"'+(openBk.has(b[0])?' open':'')+'><summary>How to do it</summary>'+BKPIC[b[0]]+'<ol>'+b[3].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p><b>Where you feel it:</b> '+esc(b[4])+'</p><p><b>Watch out for:</b> '+esc(b[5])+'</p><p><b>Why it helps:</b> '+esc(b[6])+'</p><div class="form" style="margin:6px 0"><button class="tmrb" type="button" data-tmr="'+b[0]+'">'+TMICON+'Start the timer</button></div></details>'}
const openBk=new Set();
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.bkh){if(d.open)openBk.add(d.dataset.bkh);else openBk.delete(d.dataset.bkh)}},true);
function renderBack(){if(!$('backlist'))return;const td=today(),t=dayT(td),ws=weekStart();
 $('backlist').innerHTML=BK.map(b=>{const on=t.includes(b[0]);return '<div class="q'+(on?' done':'')+'" role="checkbox" tabindex="0" aria-checked="'+on+'" data-bk="'+b[0]+'"><span class="box">'+(on?'✓':'')+'</span><span><div class="qt">'+esc(b[1])+'</div><div class="qs">'+esc(b[2])+'</div></span><span class="xp">+2</span></div>'+bkHow(b)}).join('');
 $('backweek').innerHTML=[0,1,2,3,4,5,6].map(i=>{const k=ymd(addDays(ws,i));return '<span class="'+(backDone(k)?'on':'')+(k===td?' now':'')+'">'+DN[addDays(ws,i).getDay()]+'</span>'}).join('');
 let st=0,d=backDone(td)?dayDate():addDays(dayDate(),-1);while(backDone(ymd(d))&&st<400){st++;d=addDays(d,-1)}
 const wk=[0,1,2,3,4,5,6].filter(i=>backDone(ymd(addDays(ws,i)))).length;
 $('backstreak').textContent=(backDone(td)?'Done today. ':'')+wk+' of 7 days this week'+(st>1?' · '+st+'-day streak':'')+'. Five days earns a little win.'}
function bkTick(ids){const td=today(),doc={...dayDoc(td)},t=(doc.t||[]).slice();ids.forEach(id=>{if(!t.includes(id))t.push(id)});
 if(BK.every(x=>t.includes(x[0]))&&!t.includes('posture')){t.push('posture');pop('Posture reset done +10')}doc.t=t;save('d-'+td,doc)}
document.addEventListener('click',e=>{const b=!e.target.closest('[data-tmr],details')&&e.target.closest('[data-bk]');if(!b)return;const td=today(),doc={...dayDoc(td)},t=(doc.t||[]).slice(),i=t.indexOf(b.dataset.bk);
 if(i>=0)t.splice(i,1);else t.push(b.dataset.bk);
 const all=BK.every(x=>t.includes(x[0]));if(all&&!t.includes('posture')){t.push('posture');pop('Posture reset done +10')}
 doc.t=t;save('d-'+td,doc)});
/* ---------- foldable cards ---------- */
const FOLDK='summit12-fold',FOLD_DEF={trophycard:1,worthcard:1,placecard:1,abhow:1,levelscard:1,plankcard:1,balcard:1,formcard:1,shcard:1,'lw-abs':1};
let fold=rd(FOLDK)||{};
function cardKey(c){if(c.id)return c.id;const v=c.closest('section.view');return (v?v.id:'x')+':'+[...(v||document).querySelectorAll('.card')].indexOf(c)}
function applyFold(){document.querySelectorAll('section.view .card').forEach(c=>{
 const hd=[...c.children].find(x=>x.matches('h2,h3')||x.querySelector(':scope>h2,:scope>h3'));if(!hd)return;
 const k=cardKey(c),f=k in fold?!!fold[k]:!!FOLD_DEF[k],h=hd.matches('h2,h3')?hd:hd.querySelector(':scope>h2,:scope>h3');
 c.classList.add('fold');c.classList.toggle('folded',f);[...c.children].forEach(x=>x.classList.toggle('fhd',x===hd));
 h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded',String(!f))})}
function toggleFold(hd){const c=hd.parentElement,k=cardKey(c),f=!c.classList.contains('folded');fold[k]=f;wr(FOLDK,fold);c.classList.toggle('folded',f);
 const h=hd.matches('h2,h3')?hd:hd.querySelector(':scope>h2,:scope>h3');if(h)h.setAttribute('aria-expanded',String(!f))}
document.addEventListener('click',e=>{const hd=e.target.closest('.card.fold>.fhd');if(!hd||e.target.closest('button,input,select,label,a,textarea,.seg,.dnav'))return;toggleFold(hd)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.fhd [role=button],.fhd[role=button]')){e.preventDefault();toggleFold(e.target.closest('.fhd'))}});


/* ---------- body clock: hours since you last ate ---------- */
const STAGES=[[0,'Digesting; blood sugar up from the meal'],[4,'Blood sugar settling; running on stored sugar (glycogen)'],[8,'Glycogen dropping; starting to use more fat'],[12,'Fat burning picking up'],[14,'Hunger comes in waves; each passes in about 20 minutes'],[16,'More fat used for fuel; many people feel clearer here'],[20,'Home straight; plan the protein dinner'],[24,'Done. Break with protein and veg']];
const stageAt=h=>{let i=0;STAGES.forEach((s,j)=>{if(h>=s[0])i=j});return i};
const hm=h=>Math.floor(h)+'h '+pad(Math.floor(h%1*60))+'m';
const dayOf=ts=>{const d=new Date(ts);if(d.getHours()<5)d.setDate(d.getDate()-1);d.setHours(0,0,0,0);return d};
function foodTs(x){if(!x.tm||!/^\d\d:\d\d$/.test(x.tm)||!x.d)return 0;const [hh,mm]=x.tm.split(':').map(Number),d=parse(x.d);if(hh<5)d.setDate(d.getDate()+1);d.setHours(hh,mm,0,0);return d.getTime()}
function lastAte(){let t=0;const now=Date.now();foods().forEach(x=>{if((+x.kcal||0)>=20){const s=foodTs(x);if(s>t&&s<=now)t=s}});return t}
function bodyClock(){const now=Date.now(),fs=E['c-fast']&&E['c-fast'].start;
 if(fs)return{start:fs,goal:24,h:Math.max(0,(now-fs)/36e5),fast:1,src:'timer'};
 const r=new Date();r.setHours(22,0,0,0);if(r.getTime()>now)r.setDate(r.getDate()-1);
 const la=Math.max(lastAte(),(E['c-after']&&E['c-after'].end)||0),useLog=!!la&&la>=r.getTime()-6*36e5,start=useLog?la:r.getTime(),sd=new Date(start);
 const tue=(sd.getDay()===2&&sd.getHours()>=17)||(sd.getDay()===3&&sd.getHours()<5);
 let goal=24;if(!tue){const n=new Date(start);n.setHours(12,0,0,0);while(n.getTime()-start<8*36e5)n.setDate(n.getDate()+1);goal=Math.min(18,Math.max(12,(n.getTime()-start)/36e5))}
 return{start,goal,h:Math.max(0,(now-start)/36e5),fast:tue?1:0,src:useLog?'log':'10pm'}}
function bcBar(b){const p=x=>Math.min(100,x/b.goal*100),M=b.fast?[12,16,20,24]:[4,8,12].filter(x=>x<b.goal-0.5);
 const lab=(m,t,c)=>'<span class="'+(c||'')+'" style="left:'+p(m)+'%'+(p(m)>=97?';transform:translateX(-100%)':'')+'">'+t+'</span>';
 return '<div class="bcbar"><i style="width:'+Math.max(2,p(b.h))+'%"></i>'+M.filter(m=>p(m)<99).map(m=>'<s style="left:'+p(m)+'%"></s>').join('')+'</div><div class="bclab">'+M.map(m=>lab(m,(b.h>=m&&b.src==='timer'?'✓ ':'')+m+'h',b.h>=m?'ok':'')).join('')+(b.fast?'':lab(b.goal,'12pm'))+'</div>'}
function windowNote(){const hr=new Date().getHours();return hr>=12&&hr<22?'Eating window open until 10pm':hr>=22||hr<5?'Kitchen closed until 12pm':'Window opens at 12pm'}
const MS=[12,16,20,24];
function fastMilestones(){const fs=E['c-fast']&&E['c-fast'].start;if(!fs)return;const h=(Date.now()-fs)/36e5,got=[];
 MS.forEach(m=>{const id='fm'+m,k=ymd(dayOf(fs+m*36e5));if(h>=m&&!dayT(k).includes(id)){addTick(k,id);put('d-'+k,E['d-'+k]);got.push(m)}});
 if(got.length){keepLocal();const m=got[got.length-1];pop(m+' hours! +'+XPX['fm'+m]+' XP')}}
function renderClock(){fastMilestones();const b=bodyClock(),si=stageAt(b.h),left=b.goal-b.h,ca=E['c-after'],hr=new Date().getHours();
 const after=ca&&Date.now()-ca.end<2*36e5?'<p class="bcst">Dinner done. Nothing extra until '+fmtT(ca.end+2*36e5)+'.</p>':'';
 $('fastbar').innerHTML='<div class="bcbox"><div class="bchd"><b>'+(b.src==='timer'?'Fasting '+hm(b.h):hm(b.h)+' since you last ate')+'</b><span>'+(b.fast?(left>0?'Dinner at '+fmtT(b.start+864e5)+' · '+hm(left)+' to go':'24 hours done: eat!'):windowNote())+'</span></div>'+bcBar(b)+
  '<p class="bcst">'+esc(STAGES[si][1])+(si<STAGES.length-1&&STAGES[si+1][0]<=b.goal?' <span class="note">· next at '+STAGES[si+1][0]+' h</span>':'')+'</p>'+after+
  (hr>=21||hr<5?'<a class="bccrave" href="#fast" data-go="cravecard">Fancy something? Beat a craving</a>':'')+'</div>'}

/* ---------- plank and one-leg balance ---------- */
function plankWeeks(before){const set={},b=ymd(before);byPre('d-').forEach(x=>{if((x.t||[]).includes('plank')){const w=ymd(weekStart(parse(x.date)));set[w]=(set[w]||0)+1}});return Object.keys(set).filter(w=>w<b&&set[w]>=3).length}
const plankT=(d=dayDate())=>{const c=E['c-ab']||{},w=ymd(weekStart(d));if(c.pw&&c.pw[w])return c.pw[w];if(w>=AB_START&&c.pt)return c.pt;return Math.min(120,30+5*plankWeeks(weekStart(d)))};
const PLANKM=[45,60,75,90,120];
const plankBest=()=>Math.max(0,...byPre('d-').filter(x=>(x.t||[]).includes('plank')).map(x=>plankT(parse(x.date))));
const BAL=['15 s','30 s','45 s','60 s','30 s, eyes closed','30 s in tree pose'];
const balSt=()=>({r:0,l:0,...(E['c-bal']||{})});
const balSec=i=>i<BAL.length?parseInt(BAL[i],10):30,balI=()=>{const B=balSt();return B.st!=null?B.st:Math.min(B.r||0,B.l||0)},balStage=()=>BAL[Math.min(balI(),BAL.length-1)];
/* ---------- weekly scoring (1.3.4) ---------- */
const wkDays=(ws=weekStart())=>[0,1,2,3,4,5,6].map(i=>ymd(addDays(ws,i)));
const runK=k=>isRunDay(parse(k).getDay());
const rollerClean=k=>byPre('a-'+k).some(x=>x.clean&&!x.alt);
const rollerGood=k=>runK(k)&&rollerClean(k)&&dayT(k).includes('warm');
const plankGood=k=>runK(k)&&dayT(k).includes('plank');
const balGood=k=>dayT(k).includes('balance');
const wkCount=(f,ws=weekStart())=>wkDays(ws).filter(k=>k>=AB_START&&f(k)).length;
/* What a day needs to count: run days = warm-up + clean roller + plank + balance; Thursday (PT) = balance + PT log; Tuesday = balance. */
const dayNeeds=k=>runK(k)?[['warm','Warm-up',k=>dayT(k).includes('warm')],['roller','Roller (clean)',rollerClean],['plank','Plank',plankGood],['balance','Balance',balGood]]:parse(k).getDay()===4?[['balance','Balance',balGood],['ptlog','PT log',k=>ptDone(k)]]:[['balance','Balance',balGood]];
const dayCounts=k=>dayNeeds(k).every(x=>x[2](k));
/* On a new week, settle every finished week: level up, longer plank, next balance stage. */
function abRoll(){const c0=E['c-ab'];if(!c0||!c0.wk)return;const cur=ymd(weekStart());if(c0.wk>=cur)return;
 const c={...c0,passed:{...(c0.passed||{})},pw:{...(c0.pw||{})},hist:(c0.hist||[]).slice()},B={...balSt()};let wk=c.wk;
 while(wk<cur){const ws=parse(wk),r=wkCount(rollerGood,ws),p=wkCount(plankGood,ws),b=wkCount(balGood,ws),h={w:wk,lv:c.lv||0,r,p,b,pt:c.pt||30,bs:B.st||0},nx=ymd(addDays(ws,7));
  c.pw[wk]=c.pt||30;
  if(r>=AB_WEEK.r&&!((c.lv||0)===LEVELS.length-1&&c.passed[c.lv||0])){const lv=c.lv||0;c.passed[lv]=nx;c.cele=lv;h.up=1;if(lv<LEVELS.length-1)c.lv=lv+1}
  if(p>=AB_WEEK.p&&(c.pt||30)<120){c.pt=Math.min(120,(c.pt||30)+5);h.pup=1}
  if(b>=AB_WEEK.b&&(B.st||0)<BAL.length){B.st=(B.st||0)+1;h.bup=1}
  c.hist.push(h);wk=nx}
 c.hist=c.hist.slice(-26);c.wk=cur;put('c-bal',B);put('c-ab',c);keepLocal()}
const abSt=()=>((E['c-ab']&&E['c-ab'].s)||{})[abLv()]||0;
const abSave=o=>save('c-ab',{...(E['c-ab']||{}),...o});
const tomorrow=()=>ymd(addDays(dayDate(),1));
const abSince=(lv=abLv())=>((E['c-ab']&&E['c-ab'].since)||{})[lv]||today();
const abPassOn=(lv=abLv())=>ymd(addDays(parse(abSince(lv)),AB_DAYS));
/* Move to a level, starting it fresh on the given date. */
function abGoTo(lv,from,extra){const c=E['c-ab']||{},s={...(c.s||{})},since={...(c.since||{})};s[lv]=0;since[lv]=from;return {...c,s,since,lv,...(extra||{})}}
/* Pass the level once 5 clean sessions are in and a week has gone by. Runs on every render. */
function abCheckPass(){const lv=abLv();if(lv>=LEVELS.length-1&&((E['c-ab']||{}).passed||{})[lv])return;
 if(abSt()<AB_NEED||today()<abPassOn(lv))return;const P={...((E['c-ab']&&E['c-ab'].passed)||{}),[lv]:today()};
 if(lv<LEVELS.length-1)put('c-ab',abGoTo(lv+1,today(),{passed:P,cele:lv}));else put('c-ab',{...E['c-ab'],passed:P,cele:lv});keepLocal()}
function renderCore(){if(!$('plankcard'))return;const T=plankT(),best=plankBest(),pn=wkCount(plankGood),bi=balI();
 $('plankbody').innerHTML='<p class="tip">Forearm plank, glutes squeezed, 3 holds with a minute\'s rest between, on your run days. <b>A good plank day</b> = all 3 holds at this week\'s time. Get <b>'+AB_WEEK.p+' good days</b> in a week (Mon to Sun) and next week\'s holds go up 5 seconds, up to 2 minutes.</p><div class="form" style="margin-top:0"><button class="tmrb" type="button" data-tmr="plank">'+TMICON+'Start the plank timer</button></div>'+
  '<p><b>This week: 3 × '+T+' s</b> · '+pn+' of '+AB_WEEK.p+' good days'+(T>=120?' · 2 minutes: you\'ve reached the top':'')+'</p>'+
  '<div class="mrow">'+PLANKM.map(m=>'<span class="mchip'+(best>=m?' on':'')+'">'+(best>=m?'✓ ':'')+({45:'45 s',60:'1 min',75:'1 min 15',90:'1 min 30',120:'2 min'})[m]+'</span>').join('')+'</div>';
 $('balbody').innerHTML='<p class="tip">One minute a day, near a wall or a chair. Right foot first, because it\'s the weaker side. <b>A good balance day</b> = you hold your stage on both feet. Get <b>'+AB_WEEK.b+' good days</b> in a week (Mon to Sun) and you move to the next stage on Monday.</p><div class="form" style="margin-top:0"><button class="tmrb" type="button" data-tmr="balance">'+TMICON+'Start the balance timer</button></div>'+
  BAL.map((x,i)=>'<div class="q sm auto'+(i<bi?' done':i===bi?' cur':' locked')+'"><span class="box">'+(i<bi?'✓':'')+'</span><span><span class="qt">Stage '+(i+1)+': '+x+' each foot</span>'+(i===bi?'<div class="qs">You are here · '+wkCount(balGood)+' of '+AB_WEEK.b+' good days this week</div>':'')+'</span></div>').join('')+(bi>=BAL.length?'<p class="tip"><b>Every stage done.</b> Keep holding 30 s in tree pose each day.</p>':'')}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-tmr]'))return;
 const tk=e.target.closest('[data-tick]');if(tk){const td=today(),doc={...dayDoc(td)},t=(doc.t||[]).slice(),i=t.indexOf(tk.dataset.tick);if(i>=0)t.splice(i,1);else{t.push(tk.dataset.tick);pop('+'+qXp(tk.dataset.tick)+' XP')}doc.t=t;return save('d-'+td,doc)}
 const as=e.target.closest('[data-abst]');if(as){const lv=abLv(),L=LEVELS[lv],n=abSt(),i=+as.dataset.abst,s={...((E['c-ab']&&E['c-ab'].s)||{})};
  if(i===n){s[lv]=n+1;if(i===L.st.length-1){if(lv<LEVELS.length-1){pop('Level passed! +60 XP');return abSave({s,lv:lv+1})}pop('EGG HOPPER! +60 XP')}else pop('+10 XP');return abSave({s})}
  if(i===n-1){s[lv]=n-1;return abSave({s})}}
});

/* ---------- cravings, Wednesday's dinner, lighter snacks ---------- */
const COMFY=[['Popcorn, 20 g bag',90,2],['Sugar-free jelly pot',10,0],['Greek yoghurt 0% + berries',130,15],['Protein bar',200,20],['Light hot chocolate',40,2],['Frozen grapes, a bowl',70,1],['Babybel Light ×2',100,12],['Apple + 1 tsp peanut butter',130,3]];
const cravesOn=k=>dayDoc(k).crave||0;
function renderCrave(){if(!$('crave'))return;const c=E['c-crave'],ws=weekStart(),wk=[0,1,2,3,4,5,6].reduce((a,i)=>a+cravesOn(ymd(addDays(ws,i))),0),all=byPre('d-').reduce((a,x)=>a+(x.crave||0),0);
 if(c){const m=(Date.now()-c.start)/6e4,left=Math.max(0,20-m);
  $('crave').innerHTML='<div class="big2" style="text-align:center">'+Math.floor(left)+':'+pad(Math.floor(left%1*60))+'</div><p class="tip">'+(left>0?'Have a big drink: water, tea or black coffee. Get up, do something with your hands, and let it pass. Cravings usually fade in about 20 minutes.':'20 minutes up. Still want something? Pick one from the lighter list. That counts as a win too.')+'</p><div class="form"><button class="orng" id="cravewon">It passed +5</button><button class="ghost" id="craveate">I had something</button></div>'}
 else $('crave').innerHTML='<p class="tip">Fancy something while you relax? That\'s usually habit, not hunger, and it fades in about 20 minutes. Tap to start the timer.</p><div class="form"><button id="cravego">I fancy something</button></div><p class="note">'+wk+' beaten this week · '+all+' all time</p>'}
function nextWed(){const d=dayDate();return ymd(addDays(d,(3-d.getDay()+7)%7))}
function renderBrk(){if(!$('brk'))return;const w=nextWed(),isWed=w===today(),b=E['c-brk'],pl=b&&b.d===w?b.meal:'',ca=E['c-after'];
 let h='';
 if(ca&&isWed&&Date.now()-ca.end<6*36e5){const l=ca.end+2*36e5-Date.now(),dn=dayT(today()).includes('after2');
  h+='<div class="bcbox" style="margin-bottom:10px"><b>'+(l>0?'Nothing extra until '+fmtT(ca.end+2*36e5)+' · '+hm(l/36e5)+' to go':'2 hours done. The danger window has passed.')+'</b>'+(l<=0&&!dn?'<div class="form"><button class="orng" data-tick="after2">I made it +15</button></div>':'')+'</div>'}
 if(pl)h+='<p><b>'+esc(pl)+'</b></p><p class="tip">'+(isWed?(ca&&Date.now()-ca.end<6*36e5?'Enjoy it. Protein and veg first.':'Tonight: eat this first, then nothing extra for 2 hours. The 2-hour countdown starts when you press End fast.'):'Decided. Wednesday-you will thank you.')+'</p><div class="form"><button class="ghost sm" id="brkchg" type="button">Change</button></div>';
 else{const sug=['My Protein meal','Jacket potato + tuna',...(window.RECIPES||[]).slice(0,4).map(r=>r.n)];
  h+='<p class="tip">'+(isWed?'Pick tonight\'s dinner now, before the hunger picks it for you.':'Pick it on Tuesday, while you\'re full, so Wednesday night is already decided. Protein and veg first.')+'</p><form class="form" id="brkform"><label class="grow">Dinner<input id="brkin" class="wide" maxlength="60" placeholder="e.g. Chicken fajitas"></label><button type="submit">Save</button></form><div class="mrow">'+sug.map(s=>'<button type="button" class="dchip" data-brk="'+esc(s)+'">'+esc(s)+'</button>').join('')+'</div>'}
 $('brk').innerHTML=h}
function saveBrk(meal){meal=String(meal||'').trim().slice(0,60);if(!meal)return;const td=today();if(new Date().getDay()===2||dayDate().getDay()===2){addTick(td,'wedplan');put('d-'+td,E['d-'+td])}save('c-brk',{d:nextWed(),meal});pop("Wednesday's dinner saved")}
function renderComfy(){if(!$('comfy'))return;$('comfy').innerHTML=COMFY.map((x,i)=>'<button type="button" class="fd" data-comfy="'+i+'">'+esc(x[0])+'<small>about '+num(x[1])+' kcal · '+x[2]+' g</small></button>').join('')}
document.addEventListener('click',e=>{const id=e.target.id;
 if(id==='cravego'){save('c-crave',{start:Date.now()});return}
 if(id==='cravewon'){const td=today(),doc={...dayDoc(td),crave:cravesOn(td)+1};put('c-crave',null);save('d-'+td,doc);pop('Craving beaten +5 XP');return}
 if(id==='craveate'){save('c-crave',null);pop('No problem. A lighter one is a win too');const el=$('comfycard');if(el)window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-12));return}
 if(id==='brkchg'){save('c-brk',null);return}
 const bk=e.target.closest('[data-brk]');if(bk)return saveBrk(bk.dataset.brk);
 const cf=e.target.closest('[data-comfy]');if(cf){const x=COMFY[+cf.dataset.comfy];logFood(x[0],x[1],x[2],'snack','comfy');return}
});
document.addEventListener('submit',e=>{if(e.target.id==='brkform'){e.preventDefault();saveBrk($('brkin').value)}});
setInterval(()=>{if(E['c-crave']&&location.hash==='#fast')renderCrave()},1000);
setInterval(()=>{renderClock();if(location.hash==='#fast'){renderFast()}},30000);


/* ---------- daily checklists on the Abs and Fast tabs ---------- */
function tickRowT(id,title,sub,xp,auto,tmr){const on=dayT(today()).includes(id);return '<div class="q'+(on?' done':'')+(auto?' auto':'')+'" '+(auto?'':'role="checkbox" tabindex="0" aria-checked="'+on+'" data-tick="'+id+'"')+'><span class="box">'+(on?'✓':'')+'</span><span><div class="qt">'+esc(title)+'</div>'+(sub?'<div class="qs">'+esc(sub)+'</div>':'')+'</span>'+(tmr?'<button class="tmrb" type="button" data-tmr="'+tmr+'" aria-label="Timer for '+esc(title)+'">'+TMICON+'Timer</button>':'')+'<span class="xp">'+(xp?'+'+xp:'')+'</span></div>'}
const todayQ=id=>qList().some(q=>q.id===id&&q.d.includes(dayDate().getDay()));
const abToday=()=>byPre('a-'+today()).filter(x=>!x.alt||x.alt);
/* 1.4.0: what kind of day it is, and a form tip for the current roller level. */
const dayKind=g=>g===2?'yoga':g===4?'pt':'run';
const KINDTAG={run:'Run day',yoga:'Yoga day',pt:'PT day'};
const FOCUS=[
 ['Squeeze your glutes before every rep, so your lower back stays flat.','Let the wall do the stopping: roll out smoothly, tap, and come back.','Breathe out as you pull the wheel back in.','Start with your hands under your shoulders, so the left shoulder isn\'t strained.'],
 ['Only roll as far as you can keep your back flat. The far point grows by itself.','Think "ribs down": don\'t let your chest drop as you reach.','Pull back with your abs, not your arms or hips.','Slow on the way back. That\'s where the work is.'],
 ['In the 2-second pause, keep breathing and keep your glutes squeezed.','If your back starts to sag in the pause, shorten the roll a little.','Count the pause: one-thousand, two-thousand.','Come back slower than you went out.'],
 ['Three seconds out, three back. Count it, don\'t guess.','Keep the last reps as slow as the first.','Tailbone tucked under the whole time.','If you speed up, the set is over. Rest and go again.'],
 ['Feet wide for balance, and hinge at the hips to reach the wheel.','Move the wall only when every rep at this distance is clean.','Arms straight, back slightly rounded, never arched.','Brace before you roll, like someone is about to poke your stomach.'],
 ['Control the way down. It\'s fine to land on your knees.','Lower only as far as your back stays flat.','Reset fully between reps.','Breathe out as you roll back on your knees.'],
 ['Brace hard before you start.','Nearly flat means hips low, not sagging.','Breathe out on the way back.','Keep your shoulders over the wheel at the start of each rep.'],
 ['One clean rep beats five ugly ones.','Rest well between attempts. Fresh tries are safer.','If your back arches, stop there and do negatives today.','Squeeze everything: glutes, abs, fists on the handles.'],
 ['Rest as long as you need between sets.','Stop a set when your form slips.','Keep your shoulders over the wheel at the start.','Same slow speed on every rep.'],
 ['Plastic eggs first. Always.','Lift the wheel with your core, not by jerking your arms.','Brace, breathe, hop. Have fun with this one: you earned it.']
];
function focusLine(g){const k=dayKind(g),lv=abLv(),F=FOCUS[Math.min(lv,FOCUS.length-1)],n=Math.floor(dayDate().getTime()/864e5);
 if(k==='yoga')return ['Yoga today','No roller or plank: your abs recover today. Do your balance, and let yoga stretch your hips and shoulders.'];
 if(k==='pt')return ['PT today','No roller or plank: PT is your workout. Ask your PT to watch the left shoulder, then log what you did below.'];
 return ['Focus · Level '+(lv+1),F[n%F.length]]}
/* PT log: p-DATE = {ex:[{n,s,r,kg}]} */
const ptLog=k=>((E['p-'+k]&&E['p-'+k].ex)||[]);
const ptDone=k=>ptLog(k).length>0;
const ptTxt=x=>esc(x.n)+(x.s||x.r?' · '+(x.s||'?')+' × '+(x.r||'?'):'')+(x.kg?' · '+x.kg+' kg':'');
let ptDraft=null,ptErr='';
/* Steps of today's guided session that aren't done yet (run days only). */
function sessionLeft(){const td=today(),T=dayT(td);if(!runK(td))return [];const L=[];
 if(!T.includes('warm'))L.push(['warm','Warm-up']);
 if(!byPre('a-'+td).length)L.push(['roller','Roller']);
 if(!T.includes('plank'))L.push(['plank','Plank']);
 if(!T.includes('balance'))L.push(['balance','Balance']);return L}
function renderAbTicks(){if(!$('abticks'))return;const td=today(),g=dayDate().getDay(),run=isRunDay(g),kind=dayKind(g),lv=abLv(),L=LEVELS[lv],ses=byPre('a-'+td),last=ses[ses.length-1];let h='';
 $('abtodayh').textContent='Today · '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][g];
 $('abtodaytag').innerHTML='<span class="tag">'+KINDTAG[kind]+'</span>';
 const F=focusLine(g);$('abfocus').innerHTML='<b>'+esc(F[0])+'</b>'+esc(F[1]);
 const left=sessionLeft();
 $('abguide').innerHTML=run&&left.length?'<div class="abguide"><button class="orng" type="button" data-tmr="session">▶ '+(left.length===4?'Start today\'s session':'Carry on with today\'s session')+'</button><span class="note">'+left.map(x=>x[1]).join(' → ')+', one after another. You tap when you\'re ready for each part.</span></div>':'';
 if(run){h+=tickRowT('warm','Shoulder warm-up, 2 minutes','Do it first: arm circles, wall slides, plank taps on knees',10,0,'warm');
  if(last){const txt=last.alt?'Dead bugs instead (shoulder day). Doesn\'t count today':last.clean?'Done cleanly'+(dayT(td).includes('warm')?'':'. Tick the warm-up too so today counts'):'Sets done, not clean yet. Doesn\'t count today';
   h+='<div class="q auto'+(last.clean?' done':' nogood')+'"><span class="box">'+(last.clean?'✓':'✗')+'</span><span><div class="qt">Roller: '+esc(last.stt||L.r)+'</div><div class="qs">'+esc(txt)+'</div></span><button class="ghost sm" id="abundo" type="button">Undo</button></div>'}
  else h+='<div class="abses"><div class="qt">Roller: '+esc(L.r)+'</div><div class="qs">Level '+(lv+1)+': '+esc(L.n)+'. Only clean sets count: flat back, slow, no shoulder pain.</div><div class="form"><button class="tmrb" type="button" data-tmr="roller">'+TMICON+'Set timer</button><button class="orng" id="abclean" type="button">Done it cleanly +15</button><button class="ghost" id="abnot" type="button">Did my sets, not clean yet +15</button><button class="ghost" id="aalt" type="button">Shoulder sore: did dead bugs +15</button></div></div>';
  h+=tickRowT('plank','Plank 3 × '+plankT()+' s','All 3 holds, glutes squeezed',qXp('plank'),0,'plank')}
 h+=tickRowT('balance','One-leg balance: '+balStage()+' each foot','Right foot first. Tick it when both feet have held it',qXp('balance'),0,'balance');
 $('abticks').innerHTML=h;
 renderPT();
 const need=dayNeeds(td),done=need.filter(x=>x[2](td)),lft=need.filter(x=>!x[2](td)),ok=!lft.length;
 $('abverdict').innerHTML='<div class="abv '+(ok?'done':'todo')+'"><div class="abring" style="--p:'+Math.round(done.length/need.length*100)+'%"><i>'+(ok?'✓':done.length+'/'+need.length)+'</i></div><div><div class="abvbig">'+(ok?'Today counts':lft.length+' more to make today count')+'</div><div class="note">'+(ok?'Everything done. Nice work.':'Still to do: '+lft.map(x=>x[1]).join(', '))+'</div></div></div>'}
/* The PT log shows on Thursdays (PT day). */
function renderPT(force){const el=$('abpt');if(!el)return;const td=today();
 if(dayKind(dayDate().getDay())!=='pt'){el.innerHTML='';ptDraft=null;return}
 if(!force&&ptDraft&&document.activeElement&&el.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;
 const saved=ptLog(td),done=saved.length>0;
 if(!ptDraft&&done){el.innerHTML='<div class="q done auto"><span class="box">✓</span><span><div class="qt">PT session logged</div><ul class="ptlist">'+saved.map(x=>'<li>'+ptTxt(x)+'</li>').join('')+'</ul></span><button class="ghost sm" id="ptedit" type="button">Edit</button></div>';return}
 if(!ptDraft){el.innerHTML='<div class="q" role="button" tabindex="0" id="ptopen"><span class="box"></span><span><div class="qt">Log your PT session</div><div class="qs">What you did: exercises, sets, reps and weight. Needed for today to count</div></span><span class="xp">+'+qXp('pt')+'</span></div>';return}
 const names=[...new Set(byPre('p-').flatMap(x=>(x.ex||[]).map(e=>e.n)).filter(Boolean))].sort();
 el.innerHTML='<div class="abses"><div class="qt">Log your PT session</div><datalist id="ptnames">'+names.map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist>'+
  ptDraft.map((x,i)=>'<div class="ptrow"><label>Exercise<input list="ptnames" maxlength="40" data-pti="'+i+'" data-ptf="n" value="'+esc(x.n)+'" placeholder="Goblet squat"></label><label>Sets<input type="number" inputmode="numeric" min="0" max="20" data-pti="'+i+'" data-ptf="s" value="'+esc(x.s)+'"></label><label>Reps<input type="number" inputmode="numeric" min="0" max="200" data-pti="'+i+'" data-ptf="r" value="'+esc(x.r)+'"></label><label>kg<input type="number" inputmode="decimal" min="0" max="500" step="0.5" data-pti="'+i+'" data-ptf="kg" value="'+esc(x.kg)+'"></label><button class="x" type="button" data-ptdel="'+i+'" aria-label="Remove this exercise">✕</button></div>').join('')+
  (ptErr?'<p class="note" style="color:light-dark(#b42318,#ff8a80)">'+esc(ptErr)+'</p>':'')+
  '<div class="form"><button class="ghost" type="button" id="ptadd">+ Add exercise</button><button class="orng" type="button" id="ptsave">Save PT session</button>'+(done?'<button class="ghost" type="button" id="ptcancel">Cancel</button>':'')+'</div></div>'}
function ptSave(){const td=today(),ex=(ptDraft||[]).map(x=>({n:String(x.n||'').trim().slice(0,40),s:x.s===''?'':Math.max(0,Math.round(+x.s||0)),r:x.r===''?'':Math.max(0,Math.round(+x.r||0)),kg:x.kg===''?'':Math.max(0,Math.round((+x.kg||0)*2)/2)})).filter(x=>x.n);
 if(!ex.length){ptErr='Add at least one exercise first.';return renderPT(1)}
 ptErr='';ptDraft=null;addTick(td,'pt');put('d-'+td,E['d-'+td]);save('p-'+td,{ex});pop('PT session logged')}
document.addEventListener('input',e=>{const f=e.target.closest('[data-pti]');if(!f||!ptDraft)return;const x=ptDraft[+f.dataset.pti];if(x)x[f.dataset.ptf]=f.value;if(ptErr&&f.dataset.ptf==='n'&&f.value.trim()){ptErr='';const p=$('abpt').querySelector('p.note');if(p)p.remove()}});
document.addEventListener('click',e=>{const id=e.target.id;
 if(e.target.closest('#ptopen')){ptDraft=[{n:'',s:'',r:'',kg:''}];ptErr='';renderPT(1);const i=$('abpt').querySelector('input');i&&i.focus();return}
 if(id==='ptedit'){ptDraft=ptLog(today()).map(x=>({...x}));ptErr='';renderPT(1);return}
 if(id==='ptadd'){ptDraft.push({n:'',s:'',r:'',kg:''});renderPT(1);const L=$('abpt').querySelectorAll('input[data-ptf="n"]');L.length&&L[L.length-1].focus();return}
 if(id==='ptcancel'){ptDraft=null;ptErr='';renderPT(1);return}
 if(id==='ptsave'){ptSave();return}
 const d=e.target.closest('[data-ptdel]');if(d&&ptDraft){ptDraft.splice(+d.dataset.ptdel,1);if(!ptDraft.length)ptDraft.push({n:'',s:'',r:'',kg:''});renderPT(1);return}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.id==='ptopen'){e.preventDefault();e.target.click()}});
/* This week, one row per day: what's planned, and for days gone by what was done. */
function abWkRow(k,td){const g=parse(k).getDay(),kind=dayKind(g),t=dayT(k),pre=k<AB_START,fut=k>td,isT=k===td,y=(on,txt)=>'<span class="'+(on?'aby':'abn')+'">'+txt+(on?' ✓':' ✗')+'</span>';
 let jobs;
 if(fut||pre)jobs=kind==='run'?'Warm-up · roller · plank · balance':kind==='yoga'?'Yoga · balance':'PT · balance · PT log';
 else if(kind==='run'){const ses=byPre('a-'+k),last=ses[ses.length-1];
  jobs=[y(t.includes('warm'),'Warm-up'),last?(last.alt?'<span class="abn">Dead bugs (shoulder)</span>':last.clean?y(1,'Roller clean'):'<span class="abn">Roller, not clean</span>'):y(0,'Roller'),y(t.includes('plank'),'Plank '+plankT(parse(k))+' s'),y(t.includes('balance'),'Balance')].join(' · ')}
 else if(kind==='yoga')jobs=(t.includes('yoga')?'<span class="aby">Yoga ✓</span>':'<span class="aby">Yoga</span>')+' · '+y(t.includes('balance'),'Balance');
 else{const P=ptLog(k);jobs='<span class="aby">PT</span> · '+y(t.includes('balance'),'Balance')+' · '+y(P.length>0,'PT log')+(P.length?'<span class="wkpt">'+P.map(ptTxt).join(' · ')+'</span>':'')}
 const c=!pre&&!fut&&dayCounts(k),st=pre||fut?'':c?'<span class="wkst ok" aria-label="counted">✓</span>':isT?'<span class="wkst" aria-label="not yet">…</span>':'<span class="wkst no" aria-label="didn\'t count">✗</span>';
 return '<div class="wkrow'+(isT?' now':'')+(fut?' fut':'')+'"><span class="wkdn">'+DN[g]+'<span class="wkpt">'+parse(k).getDate()+'</span></span><span class="wkjobs">'+jobs+'</span>'+st+'</div>'}
function renderAbWeek(){if(!$('abweek'))return;const td=today(),ds=wkDays(),lv=abLv(),CA=E['c-ab']||{},H=(CA.hist||[])[(CA.hist||[]).length-1],bi=balI(),T=plankT();
 $('abwkr').textContent=fmtD(parse(ds[0])).replace(/^\w+ /,'')+' – '+fmtD(parse(ds[6])).replace(/^\w+ /,'');
 $('abweek').innerHTML=ds.map(k=>abWkRow(k,td)).join('')+'<p class="note" style="margin:8px 0 0">Roller and plank on run days (Sun, Mon, Wed, Fri, Sat). Tuesday is yoga, Thursday is PT. ✓ the day counted · ✗ something was missed</p>';
 /* tracks */
 const leftDays=(f,runOnly)=>ds.filter(k=>k>=td&&k>=AB_START&&(!runOnly||runK(k))&&!(k===td&&f(k))).length;
 const track=(lab,title,n,need,left,next,stay,last)=>{const msg=n>=need?'<b>Done for this week! '+next+'.</b>':need-n<=left?'<b>'+(need-n)+' more by Sunday → '+next+'.</b>':'Not enough days left this week, so '+stay+' Keep the habit going.';
  return '<div class="trk"><div class="trkh"><div><div class="lab">'+lab+'</div><h3>'+title+'</h3></div><span class="trkn">'+n+'/'+need+'</span></div><div class="tdots">'+Array.from({length:Math.max(need,n)},(_,i)=>'<span class="'+(i<n?'f':'')+'"></span>').join('')+'</div><p class="note" style="margin:0">'+msg+(last?' <span class="trklast">'+last+'</span>':'')+'</p></div>'};
 const rn=wkCount(rollerGood),pn=wkCount(plankGood),bn=wkCount(balGood),top=lv>=LEVELS.length-1;
 $('abtracks').innerHTML=
  track('Ab roller · Level '+(lv+1)+' of '+LEVELS.length,esc(LEVELS[lv].n)+' · '+esc(LEVELS[lv].r),rn,AB_WEEK.r,leftDays(rollerGood,1),top?'egg hop done':'Level '+(lv+2)+' on Monday','you stay on Level '+(lv+1)+' and go again next week.',H?'Last week: '+H.r+' of '+AB_WEEK.r+(H.up?', moved up':'')+'.':'')+
  track('Plank','3 × '+T+' s',pn,AB_WEEK.p,leftDays(plankGood,1),T>=120?'you\'re at the top time':'3 × '+Math.min(120,T+5)+' s next week','the time stays the same next week.',H?'Last week: '+H.p+' of '+AB_WEEK.p+'.':'')+
  track('One-leg balance · stage '+Math.min(bi+1,BAL.length)+' of '+BAL.length,(bi<BAL.length?BAL[bi]:'All stages done')+' each foot',bn,AB_WEEK.b,leftDays(balGood,0),bi+1<BAL.length?'stage '+(bi+2)+' ('+BAL[bi+1]+') on Monday':'ladder complete','you stay on this stage next week.',H?'Last week: '+H.b+' of '+AB_WEEK.b+'.':'')}
function abSession(kind){const td=today(),lv=abLv(),ent={lv,stt:LEVELS[lv].r};
 if(kind==='clean')ent.clean=1;else if(kind==='alt')ent.alt=1;
 put('a-'+td+'-'+Date.now(),ent);addTick(td,'abs');save('d-'+td,E['d-'+td]);
 if(kind==='clean')pop(dayT(td).includes('warm')?'Good roller day: '+wkCount(rollerGood)+' of '+AB_WEEK.r+' this week':'Clean! Tick the warm-up too so today counts');
 else if(kind==='not')pop('+15 XP. Logged, but only clean sets count towards the level')}
function abUndo(){const td=today(),ses=byPre('a-'+td),last=ses[ses.length-1];if(!last)return;
 if(last.prevC)put('c-ab',last.prevC);
 put(last.key,null);if(ses.length===1){const doc={...dayDoc(td)};doc.t=(doc.t||[]).filter(x=>x!=='abs');put('d-'+td,doc)}keepLocal();render()}
function renderFastTicks(){if(!$('fticks'))return;const g=dayDate().getDay(),T=dayT(today()),fs=E['c-fast']&&E['c-fast'].start;let h='';
 $('ftodayh').textContent='Today · '+DN[g]+(g===2?' (fast starts tonight)':g===3?' (fast day)':'');
 const q=(id,auto)=>{if(!todayQ(id))return '';const d=DEF[id];return tickRowT(id,d.t(g),d.s(g),qXp(id),auto)};
 if(g===3){h+=q('fast');
  h+=MS.map(m=>tickRowT('fm'+m,m+' hours','Ticks itself when the timer passes '+m+' h',XPX['fm'+m],1)).join('');
  if(!fs&&!T.includes('fm12'))h+='<p class="note">Milestones need the timer running: start it below.</p>';
  h+=q('brk')+q('after2')+q('water')}
 else{h+=q('noon');if(g===2)h+=q('wedplan')+q('tuedin');h+=q('kitchen')+q('water')}
 const cr=cravesOn(today());h+='<div class="q'+(cr?' done':'')+' auto"><span class="box">'+(cr?'✓':'')+'</span><span><div class="qt">Beat a craving'+(cr>1?' ×'+cr:'')+'</div><div class="qs">Bonus. Use the timer below when you fancy something</div></span><span class="xp">+5</span></div>';
 $('fticks').innerHTML=h}
document.addEventListener('click',e=>{const id=e.target.id;
 if(id==='abclean')abSession('clean');
 if(id==='abnot')abSession('not');
 if(id==='abundo')abUndo();
 if(id==='celeok'){const c={...(E['c-ab']||{})};delete c.cele;save('c-ab',c)}
});

/* ---------- views ---------- */
const VIEWS=['today','food','weight','run','abs','fast','settings'];
function show(){const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'today';
 VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
 if(v!=='food'&&scanning)stopScan();if(v==='settings')renderSettings();
 requestAnimationFrame(()=>{drawMtn();drawW()})}
window.addEventListener('hashchange',show);
render();renderMenus();show();pull();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){pull();checkVersion()}else flush()});
checkVersion();
setInterval(()=>{if(document.visibilityState==='visible')pull()},120000);
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- timer: start by voice ("go") or tap; pings and speaks at every change ----------
   Programs are lists of phases {s:seconds (0 = open, ends on "done"), l:label, n:note, r:rest?}.
   A 3-second "Get ready" phase goes first. Times come from Date.now(), so a slow phone stays accurate. */
const TMK='summit12-tmr',SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const TM={open:false,p:null,i:0,st:'idle',end:0,left:0,t0:0,iv:null,rec:null,micWant:true,micOk:null,ac:null,wl:null,said:{},lastSec:-1,restarts:0};
function tmProg(id){const ph=[];let t='',done=null,msg='';
 const bk=BK.find(b=>b[0]===id),bkPh=(b,tag)=>{const reps=b[8],out=[];for(let k=0;k<reps;k++)b[7].forEach(([s,l,n,r])=>{if(r&&k===reps-1&&reps>1)return;out.push({s,l:reps>1&&!r?l+' '+(k+1)+' of '+reps:l,v:reps>1&&!r?l+' '+(k+1):l,n:n||(tag||''),r:!!r})});return out};
 if(id==='plank'){const T=plankT();t='Plank 3 × '+T+' s';for(let k=0;k<3;k++){ph.push({s:T,l:'Hold '+(k+1)+' of 3',n:'Forearms down, body in a straight line, glutes squeezed. Breathe.'});if(k<2)ph.push({s:60,l:'Rest',n:'Shake out your arms and breathe.',r:1})}done=['plank'];msg='Plank ticked for today.'}
 else if(id==='balance'){const bs=balI(),sec=balSec(bs),st=BAL[bs]||'30 s in tree pose';t='One-leg balance';ph.push({s:sec,l:'Right foot',n:'Stand on your right foot, near a wall or chair. Your stage: '+st+'.'},{s:5,l:'Swap feet',n:'Next: left foot',r:1},{s:sec,l:'Left foot',n:'Now stand on your left foot. Your stage: '+st+'.'});done=['balance'];msg='Balance ticked for today.'}
 else if(id==='warm'){t='Shoulder warm-up';ph.push({s:40,l:'Arm circles',n:'Arms straight out to the sides. Small circles forwards, getting bigger, then backwards.'},{s:40,l:'Wall slides',n:'Face a wall with your forearms on it. Slowly slide your arms up the wall and back down.'},{s:40,l:'Plank taps on knees',n:'On your hands and knees in a short plank. Tap your left shoulder with your right hand, then swap. Keep your hips still.'});done=['warm'];msg='Warm-up ticked. Now the roller.'}
 else if(id==='roller'){const L=LEVELS[abLv()],rps=(L.r.match(/×\s*(\d+)/)||[])[1];t='Ab roller: 3 slow sets';for(let k=0;k<3;k++){ph.push({s:0,l:'Set '+(k+1)+' of 3',n:(rps?rps+' clean reps':'Today\'s target: '+L.r)+'. Say "done" or tap Done when you finish the set.'});if(k<2)ph.push({s:0,l:'Rest',n:'Let your shoulders settle. Take as long as you need, then tap Ready (or say "ready") for the next set.',r:1})}msg='Now log it: Done it cleanly, or Did my sets, not clean yet.'}
 else if(bk){t=bk[1];ph.push(...bkPh(bk,bk[1]));done=[bk[0]];msg=bk[1]+' ticked for today.'}
 else if(id==='bkall'){t='Back care: all four';BK.forEach((b,j)=>{if(j)ph.push({s:8,l:'Next: '+b[1],n:b[3][0],r:1});ph.push(...bkPh(b,b[1]))});done=BK.map(b=>b[0]);msg='All four done. Posture reset ticked.'}
 else if(id==='session'){const left=sessionLeft();t='Today\'s session';if(!left.length)return null;
  left.forEach(([pid,lab],j)=>{if(j)ph.push({s:0,l:'Next: '+lab,n:'Tap Ready (or say "ready") when you are.',r:1});
   const sub=tmProg(pid).ph.slice(1);if(pid==='roller')sub.push({s:0,l:'How did the sets go?',n:'Only clean sets count: flat back, slow, no shoulder pain.',ask:1});else sub[sub.length-1].tk=pid;ph.push(...sub)});
  msg='That\'s today\'s session done. Well done.'}
 else if(id==='free'){const c=rd(TMK)||{h:30,r:15,n:3};t='Timer: '+c.n+' × '+c.h+' s';for(let k=0;k<c.n;k++){ph.push({s:c.h,l:c.n>1?'Round '+(k+1)+' of '+c.n:'Go',v:c.n>1?'Round '+(k+1):'Go'});if(k<c.n-1&&c.r)ph.push({s:c.r,l:'Rest',r:1})}}
 else return null;
 ph.unshift({s:3,l:'Get ready',n:'',r:1,ready:1});return {id,t,ph,done,msg}}
function tmBeep(f,d,v){try{const a=TM.ac;if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.35,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function tmSay(t){try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();if(!t)return;const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}
function tmBuzz(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
async function tmWake(){try{if('wakeLock' in navigator&&!TM.wl){TM.wl=await navigator.wakeLock.request('screen');TM.wl.addEventListener('release',()=>{TM.wl=null})}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(TM.open&&document.visibilityState==='visible'){tmWake();if(TM.micWant&&!TM.rec)tmMic()}});
/* Voice. Android Chrome is unreliable with continuous listening, so listen in short rounds and restart.
   The panel shows what the phone hears, so it's clear whether the mic is working. */
const TMERR={'not-allowed':'The microphone is blocked for this app. In Chrome, tap the padlock (or ⋮ → Settings → Site settings → Microphone) and allow it, then tap Voice on.',
 'service-not-allowed':'This phone\'s speech service is switched off or missing. On Android, check the Google app is installed and up to date, then tap Voice on.',
 'audio-capture':'No microphone found, or another app is using it. Close other apps using the mic, then tap Voice on.',
 'network':'Voice needs an internet connection on this phone (Android sends speech to Google). Tap the buttons for now.',
 'language-not-supported':'Voice doesn\'t support English on this phone. Tap the buttons instead.',
 'flaky':'Voice keeps stopping on this phone. Tap the buttons instead, or tap Voice on to try again.'};
function tmMic(){if(!SR||!TM.micWant||TM.rec||!TM.open)return;let rec;
 try{rec=new SR();rec.lang=TM.lang||'en-GB';rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=3}catch(e){TM.micOk=false;TM.mErr='service-not-allowed';return tmMicDraw()}
 const said={};TM.mT0=Date.now();
 rec.onstart=()=>{TM.mState='on';TM.micOk=true;tmMicDraw()};
 rec.onresult=e=>{for(let j=e.resultIndex;j<e.results.length;j++){if(said[j])continue;const R=e.results[j],alts=[...R].map(a=>(a.transcript||'').toLowerCase().trim()).filter(Boolean);
   if(alts.length){TM.heard=alts[0];TM.fails=0;tmMicHeard()}
   if(alts.some(a=>tmHeard(a))){said[j]=1;TM.heardOk=Date.now();tmMicHeard()}}};
 rec.onerror=e=>{const c=e.error;if(c==='no-speech'||c==='aborted')return;
  if(c==='language-not-supported'&&TM.lang!=='en-US'){TM.lang='en-US';return}
  TM.mErr=c;if(TMERR[c]){TM.micOk=false;TM.micWant=false}tmMicDraw()};
 rec.onend=()=>{TM.rec=null;if(!TM.open||!TM.micWant||TM.micOk===false){TM.mState='off';return tmMicDraw()}
  TM.fails=Date.now()-TM.mT0<1200?(TM.fails||0)+1:0;
  if(TM.fails>=6){TM.micOk=false;TM.micWant=false;TM.mErr='flaky';return tmMicDraw()}
  setTimeout(tmMic,TM.fails?600:150)};
 try{rec.start();TM.rec=rec;if(TM.mState!=='on')TM.mState='starting'}catch(e){TM.mState='off'}tmMicDraw()}
function tmMicOff(){const r=TM.rec;TM.rec=null;TM.mState='off';if(r){r.onend=null;try{r.abort()}catch(e){}}}
function tmMicHeard(){const h=$('tmheard');if(h)h.innerHTML='Heard: <b>“'+esc(TM.heard||'')+'”</b>'+(TM.heardOk&&Date.now()-TM.heardOk<1500?' ✓':'')}
/* Words the timer listens for. It never says these itself, so it can't hear its own voice. */
function tmHeard(w){const P0=TM.p&&TM.p.ph[TM.i];if(/\b(go|start|started|starting|begin|resume|ready|let'?s go|lets go)\b/.test(w)){if(TM.st==='idle'||TM.st==='setup'){tmStart();return 1}if(TM.st==='pause'){tmResume();return 1}if(TM.st==='run'&&P0&&P0.s===0&&P0.r){tmNext();return 1}}
 if(/\b(pause|stop|wait|hold on)\b/.test(w)&&TM.st==='run'){tmPause();return 1}
 if(/\b(done|next|finished|finish|that's it)\b/.test(w)&&TM.st==='run'&&TM.p.ph[TM.i].s===0&&!TM.p.ph[TM.i].ask){tmNext();return 1}return 0}
const tmFmt=s=>{s=Math.max(0,Math.ceil(s));return s>=60?Math.floor(s/60)+':'+pad(s%60):String(s)},tmUp=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+pad(s%60)};
function tmOpen(id){const p=tmProg(id);if(!p)return;TM.p=p;TM.i=0;TM.st=id==='free'?'setup':'idle';TM.open=true;TM.restarts=0;
 try{if(!TM.ac){const A=window.AudioContext||window.webkitAudioContext;if(A)TM.ac=new A()}TM.ac&&TM.ac.resume()}catch(e){}tmSay('');
 $('tmr').classList.remove('hide');document.body.style.overflow='hidden';tmDraw();tmWake();tmMic();clearInterval(TM.iv);TM.iv=setInterval(tmTick,100);setTimeout(()=>{const b=$('tmclose');b&&b.focus()},50)}
function tmClose(){TM.open=false;TM.heard='';TM.st='idle';clearInterval(TM.iv);tmMicOff();tmSay('');try{TM.wl&&TM.wl.release()}catch(e){}TM.wl=null;$('tmr').classList.add('hide');$('tmr').innerHTML='';document.body.style.overflow=''}
function tmStart(){if(TM.st==='setup'){tmSaveSetup();TM.p=tmProg('free')}TM.i=0;TM.st='run';tmPhase()}
function tmPhase(){const ph=TM.p.ph[TM.i];TM.end=Date.now()+ph.s*1000;TM.t0=Date.now();TM.lastSec=-1;
 if(ph.r){tmBeep(520,.25);if(ph.s>3||ph.ready)tmSay(ph.ready?'Get ready':ph.l)}else{tmBeep(880,.3);tmBuzz(200);tmSay(ph.v||ph.l)}tmDraw()}
function tmNext(skip){const cur=TM.p.ph[TM.i];if(!skip&&cur&&cur.tk&&TM.st==='run'){bkTick([cur.tk]);pop('Ticked: '+({warm:'warm-up',plank:'plank',balance:'balance'}[cur.tk]||cur.tk))}TM.i++;if(TM.i>=TM.p.ph.length)return tmFinish();tmPhase()}
function tmFinish(){TM.st='done';tmBeep(880,.2);setTimeout(()=>tmBeep(988,.2),250);setTimeout(()=>tmBeep(1175,.45),500);tmBuzz([200,100,200,100,400]);tmSay('Done. Well done.');
 if(TM.p.done){bkTick(TM.p.done);pop('Done! Ticked for today')}tmDraw()}
function tmPause(){if(TM.st!=='run')return;TM.left=TM.end-Date.now();TM.st='pause';tmBeep(400,.15);tmDraw()}
function tmResume(){if(TM.st!=='pause')return;TM.end=Date.now()+TM.left;TM.st='run';tmBeep(880,.15);tmDraw()}
function tmTick(){if(!TM.open||TM.st!=='run')return;const ph=TM.p.ph[TM.i],el=$('tmbig');
 if(ph.s===0){if(el)el.textContent=tmUp((Date.now()-TM.t0)/1000);return}
 const left=(TM.end-Date.now())/1000;if(left<=0)return tmNext();const sec=Math.ceil(left);
 if(sec!==TM.lastSec){TM.lastSec=sec;if(sec<=3&&ph.s>=4&&!ph.ready)tmBeep(660,.08,.25);if(ph.ready)tmBeep(660,.08,.25);if(el)el.textContent=tmFmt(left);
  const m=$('tmbar');if(m){const tot=TM.p.ph.reduce((a,x)=>a+(x.s||30),0),dn=TM.p.ph.slice(0,TM.i).reduce((a,x)=>a+(x.s||30),0)+(ph.s-left);m.style.width=Math.min(100,dn/tot*100)+'%'}}}
function tmMicDraw(){const m=$('tmmic');if(!m)return;
 if(!SR){m.className='tmmic';m.innerHTML='Voice isn\'t available in this browser, so tap the buttons instead. On Android use Chrome; on iPhone use Safari. The pings and spoken cues still work.';return}
 if(TM.micOk===false){m.className='tmmic err';m.innerHTML='<span>'+esc(TMERR[TM.mErr]||'Voice stopped working ('+esc(TM.mErr||'unknown')+'). Tap the buttons instead.')+'</span><button class="ghost sm" type="button" id="tmmicon">Voice on</button>';return}
 if(!TM.micWant){m.className='tmmic';m.innerHTML='<span>Voice is off.</span><button class="ghost sm" type="button" id="tmmicon">Voice on</button>';return}
 const on=TM.mState==='on';
 m.className='tmmic'+(on?' on':'');m.innerHTML='<span>'+(on?'🎤 <b>Listening.</b> Say <b>"start"</b> or <b>"go"</b>, <b>"pause"</b> to pause'+(TM.p&&TM.p.ph.some(x=>x.s===0)?', <b>"done"</b> after each set':'')+'.':'🎤 Starting the microphone… If your phone asks, tap <b>Allow</b>.')+'</span><button class="ghost sm" type="button" id="tmmicoff">Voice off</button><span class="tmheard" id="tmheard">'+(TM.heard?'':'Nothing heard yet')+'</span>';
 if(TM.heard)tmMicHeard()}
function tmSaveSetup(){const v=id=>Math.max(0,Math.min(3600,Math.round(+($(id)&&$(id).value)||0)));const c={h:Math.max(1,v('tmh')),r:v('tmrs'),n:Math.max(1,Math.min(50,v('tmn')))};wr(TMK,c)}
function tmDraw(){const P=TM.p,el=$('tmr');if(!P||!el)return;const st=TM.st,ph=P.ph[TM.i],nx=P.ph[TM.i+1];
 let main='';
 if(st==='setup'){const c=rd(TMK)||{h:30,r:15,n:3};
  main='<div class="tmset"><p class="tip" style="margin:0">Set your own timer for anything: stretches, holds, rounds.</p><div class="row2">'+[[30,15,3,'30 s × 3'],[45,15,3,'45 s × 3'],[60,30,3,'1 min × 3'],[20,10,8,'20 s × 8'],[120,0,1,'2 min']].map(x=>'<button class="dchip" type="button" data-tmpre="'+x.slice(0,3).join(',')+'">'+x[3]+'</button>').join('')+'</div>'+
  '<div class="form" style="margin:0"><label>Hold (seconds)<input id="tmh" type="number" inputmode="numeric" min="1" value="'+c.h+'"></label><label>Rest (seconds)<input id="tmrs" type="number" inputmode="numeric" min="0" value="'+c.r+'"></label><label>Rounds<input id="tmn" type="number" inputmode="numeric" min="1" max="50" value="'+c.n+'"></label></div>'+
  '<div class="tmbtns"><button class="orng" type="button" id="tmgo">Start</button></div></div>'}
 else if(st==='done')main='<div class="tmph">Done!</div><div class="tmbig">✓</div><p class="tmnote">'+esc(P.msg||'Nice work.')+'</p><div class="tmbtns">'+(P.id==='session'?'':'<button type="button" id="tmagain" class="ghost">Do it again</button>')+'<button type="button" class="orng" id="tmclose2">Close</button></div>';
 else if(st==='idle')main='<div class="tmph">'+esc(P.t)+'</div><div class="tmbig">'+(P.ph[1].s?tmFmt(P.ph[1].s):'Ready')+'</div><p class="tmnote">'+esc(P.ph[1].n||'')+'</p><p class="tmnext">'+(P.ph.length-1)+' parts · '+tmFmt(P.ph.reduce((a,x)=>a+x.s,0)-3)+(P.ph.some(x=>x.s===0)?' plus your sets':'')+'</p><div class="tmbtns"><button class="orng" type="button" id="tmgo">Start</button></div>';
 else main='<div class="tmph">'+esc(ph.l)+'</div><div class="tmbig" id="tmbig">'+(ph.s?tmFmt(st==='pause'?TM.left/1000:(TM.end-Date.now())/1000):tmUp((Date.now()-TM.t0)/1000))+'</div>'+(ph.n?'<p class="tmnote">'+esc(ph.n)+'</p>':'')+(nx?'<p class="tmnext">Then: '+esc(nx.l)+(nx.s?' · '+tmFmt(nx.s)+(nx.s<60?' s':''):'')+'</p>':'<p class="tmnext">Last one</p>')+'<div class="meter"><i id="tmbar" style="width:0"></i></div>'+
  (ph.ask&&st==='run'?'<div class="tmbtns" style="flex-direction:column"><button class="orng" type="button" data-tmask="clean">Done it cleanly +15</button><button class="ghost" type="button" data-tmask="not">Did my sets, not clean yet +15</button><button class="ghost" type="button" data-tmask="alt">Shoulder sore: did dead bugs +15</button></div>':'')+'<div class="tmbtns">'+(ph.s===0&&st==='run'&&!ph.ask?'<button class="orng" type="button" id="tmnext">'+(ph.r?'Ready':'Done')+'</button>':'')+(st==='run'?'<button class="ghost" type="button" id="tmpause">Pause</button>':'<button class="orng" type="button" id="tmresume">Resume</button>')+'<button class="ghost" type="button" id="tmskip">Skip</button>'+(st==='pause'?'<button class="ghost" type="button" id="tmrestart">Start again</button>':'')+'</div>';
 el.className=ph&&ph.r&&st!=='idle'&&st!=='done'&&st!=='setup'?'rest':'';
 el.innerHTML='<div class="tmtop"><h2 id="tmtitle">'+esc(st==='setup'?'Timer':P.t)+'</h2><button class="ghost sm" type="button" id="tmclose">Close</button></div><div class="tmmain">'+main+'</div><div class="tmmic" id="tmmic"></div>';
 tmMicDraw();TM.lastSec=-1;tmTick()}
document.addEventListener('click',e=>{const o=e.target.closest('[data-tmr]');if(o){e.preventDefault();return tmOpen(o.dataset.tmr)}
 if(!TM.open||!e.target.closest('#tmr'))return;const b=e.target.closest('button');if(!b)return;const id=b.id;
 if(id==='tmclose'||id==='tmclose2')tmClose();else if(id==='tmgo')tmStart();else if(id==='tmpause')tmPause();else if(id==='tmresume')tmResume();else if(id==='tmskip')tmNext(true);else if(b.dataset.tmask){abSession(b.dataset.tmask);tmNext()}else if(id==='tmnext')tmNext();
 else if(id==='tmrestart'){TM.i=0;TM.st='run';tmPhase()}else if(id==='tmagain'){TM.p=tmProg(TM.p.id);TM.i=0;TM.st=TM.p.id==='free'?'setup':'idle';tmDraw()}
 else if(id==='tmmicoff'){TM.micWant=false;tmMicOff();tmMicDraw()}else if(id==='tmmicon'){TM.micWant=true;TM.micOk=null;TM.mErr=null;TM.fails=0;TM.heard='';tmMic()}
 else if(b.dataset.tmpre){const [h,r,n]=b.dataset.tmpre.split(',');$('tmh').value=h;$('tmrs').value=r;$('tmn').value=n}});
document.addEventListener('keydown',e=>{if(TM.open&&e.key==='Escape')tmClose()});
}
