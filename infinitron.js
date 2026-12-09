/* INFINITRON — full campaign. Runs in the mobile app shell and in a desktop browser. */
(()=>{
const APP=!!window.INF_APP;
const LW=960,LH=720,CX=480,CY=400,A=330,TAU=Math.PI*2;
const C={blue:'#2d7bff',cyan:'#00D4FF',pink:'#FF2D87',orange:'#FF6B00',yellow:'#FFD600',green:'#00E060',purple:'#9b5cff',white:'#E8F4FF',red:'#FF3344',sky:'#7dd3ff',magenta:'#ff3df2'};
const ACTCOL=['#2d7bff','#00c48a','#9b5cff'],ROMAN=['I','II','III'],ACTNAME=['BOOT','NETWORK','KERNEL'];
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,$=id=>document.getElementById(id);
let BIG=APP||(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
const ZS=BIG?1.35:1,ZL=BIG?1.4:1; /* phones: bigger sprites and thicker lines */

/* ---------- vector font ---------- */
const F={A:['0602204246','0343'],B:['06003041423303','3344453606'],C:['40000646'],D:['00304244360600'],E:['40000646','0333'],F:['400006','0333'],G:['41400006464323'],H:['0006','4046','0343'],I:['0040','2026','0646'],J:['40460604'],K:['0006','400346'],L:['000646'],M:['0600234046'],N:['06004640'],O:['0040460600'],P:['0600404303'],Q:['0040460600','2446'],R:['0600404303','1346'],S:['400003434606'],T:['0040','2026'],U:['00064640'],V:['002640'],W:['0006234640'],X:['0046','4006'],Y:['002340','2326'],Z:['00400646'],
'0':['0040460600','0640'],'1':['112026','0646'],'2':['004043030646'],'3':['00404606','1343'],'4':['000343','4046'],'5':['400003434606'],'6':['400006464303'],'7':['004016'],'8':['0040460600','0343'],'9':['430300404606'],
'-':['1333'],'.':['2526'],',':['2516'],':':['2122','2425'],'!':['2024','2526'],'?':['0040422324','2526'],"'":['2021'],'/':['0640'],'>':['004306'],'<':['400346'],'=':['0242','0444'],'+':['0343','2125'],'(':['20111526'],')':['20313526']};
for(const k in F)F[k]=F[k].map(s=>{const p=[];for(let i=0;i<s.length;i+=2)p.push([+s[i],+s[i+1]]);return p});

/* ---------- shapes ---------- */
const star=(n,r1,r2)=>Array.from({length:n*2},(_,i)=>{const a=i/(n*2)*TAU,r=i%2?r2:r1;return[Math.sin(a)*r,-Math.cos(a)*r]});
const poly=(n,r)=>Array.from({length:n},(_,i)=>{const a=i/n*TAU;return[Math.cos(a)*r,Math.sin(a)*r]});
const SH={spiker:[star(8,16,6)],mini:[star(8,16,6)],splitter:[[[0,-17],[15,0],[0,17],[-15,0]],[[0,-7],[6,0],[0,7],[-6,0]]],
 zigger:[[[-12,-13],[12,-13],[-3,-1],[12,13],[-12,13],[3,1]]],leech:[[[0,-15],[13,10],[5,4],[0,14],[-5,4],[-13,10]],[[0,-5],[3,1],[-3,1]]],
 bomber:[[[-24,0],[-11,-7],[11,-7],[24,0],[11,7],[-11,7]],[[-9,-7],[-5,-14],[5,-14],[9,-7]],[[-24,0],[24,0]]],
 worm:[poly(6,10)],head:[[[0,-14],[11,6],[5,10],[0,4],[-5,10],[-11,6]]],
 shield:[[[0,-8],[11,-2],[9,10],[-9,10],[-11,-2]],[[-4,2],[4,2]]],glitcher:[[[0,-13],[13,0],[0,13],[-13,0]],[[0,-5],[5,0],[0,5],[-5,0]]],
 patch:[[[-12,-12],[12,-12],[12,12],[-12,12]],[[-7,0],[7,0]],[[0,-7],[0,7]]],
 player:[[[-13,9],[-10,-8],[-4,-2],[0,-15],[4,-2],[10,-8],[13,9],[0,3]]]};
const E={spiker:{hp:1,sp:54,r:14,sc:100,col:C.pink},mini:{hp:1,sp:105,r:9,sc:50,col:C.pink},splitter:{hp:2,sp:50,r:15,sc:150,col:C.orange},zigger:{hp:1,sp:92,r:13,sc:200,col:C.green},leech:{hp:2,sp:70,r:13,sc:300,col:C.red},bomber:{hp:3,sp:0,r:22,sc:500,col:C.cyan},worm:{hp:1,sp:72,r:10,sc:50,col:C.purple},head:{hp:2,sp:72,r:12,sc:500,col:C.yellow},shield:{hp:2,sp:56,r:14,sc:250,col:C.sky},glitcher:{hp:1,sp:46,r:13,sc:250,col:C.magenta},patch:{hp:1,sp:80,r:13,sc:0,col:C.green}};

/* ---------- campaign ---------- */
const LV=[
 {act:0,name:'RAM',title:'THE SWARM WAKES',col:C.pink,lines:['NULL HAS ENTERED MEMORY.','SPIKERS ARE HEADING FOR THE CORES.','STOP THEM AT THE LOOP.'],n:16,pool:{spiker:.85,splitter:.15}},
 {act:0,name:'HEAP',title:'FRAGMENTS',col:C.orange,lines:['THE HEAP IS FRAGMENTING.','SPLITTERS BREAK IN TWO WHEN HIT.','FINISH THE PIECES.'],n:22,pool:{spiker:.5,splitter:.5}},
 {act:0,name:'STACK',title:'COLUMNS',col:C.green,lines:['THINGS ARRIVE IN STACKS NOW.','WHOLE COLUMNS AT ONCE.','ZIGGERS NEVER FLY STRAIGHT.'],n:26,pool:{spiker:.45,splitter:.2,zigger:.35},form:1},
 {act:0,name:'CACHE',title:'LEECHES',col:C.red,lines:['LEECHES CLING TO THE CORES.','INWARD FIRE KNOCKS THEM OFF.','SHOOT GREEN PATCHES TO REPAIR.'],n:26,pool:{spiker:.35,zigger:.25,leech:.3,splitter:.1},patch:1},
 {act:0,name:'WORM KING',title:'BOSS',col:C.yellow,lines:['SOMETHING HUGE IS COILED','AROUND THE CACHE.','CUT THE BODY, THEN THE HEAD.'],boss:'worm'},
 {act:1,name:'DATA BUS',title:'RUSH HOUR',col:C.cyan,lines:['WELCOME TO THE NETWORK.','BOMBERS CIRCLE AND DROP SHOTS.','KEEP MOVING.'],n:28,pool:{spiker:.4,zigger:.35,splitter:.25},bomb:3,patch:1},
 {act:1,name:'FIREWALL',title:'SHIELDERS',col:C.sky,lines:['SHIELDED PACKETS. FRONT IS ARMOR.','LET THEM PASS THE LOOP,','THEN SHOOT THEM IN THE BACK.'],n:24,pool:{shield:.45,spiker:.35,zigger:.2},patch:1},
 {act:1,name:'PACKET STORM',title:'FASTER',col:C.orange,lines:['PACKET STORM.','EVERYTHING MOVES FASTER.','DO NOT BLINK.'],n:34,pool:{spiker:.3,splitter:.4,zigger:.3},speed:1.3,form:1,patch:1},
 {act:1,name:'LAG',title:'GLITCHERS',col:C.magenta,lines:['THE CONNECTION IS LAGGING.','GLITCHERS SKIP AHEAD.','WATCH THEIR GHOSTS.'],n:28,pool:{glitcher:.4,spiker:.3,leech:.15,zigger:.15},bomb:1,patch:1},
 {act:1,name:'TROJAN',title:'BOSS',col:C.green,lines:['A GIFT HAS ARRIVED.','DO NOT TRUST IT.','HIT THE CORE WHEN IT OPENS.'],boss:'trojan'},
 {act:2,name:'KERNEL',title:'THE WORMS',col:C.purple,lines:['WE ARE IN THE KERNEL NOW.','WORMS CRAWL IN LONG CHAINS.','CUT THEM DOWN.'],n:22,pool:{spiker:.3,zigger:.3,leech:.2,shield:.2},worm:4,patch:1},
 {act:2,name:'DEADLOCK',title:'LOCKED',col:C.red,lines:['THREADS ARE LOCKING UP.','THE CROSSING WILL CLOSE.','DEFEND THE SIDE YOU ARE ON.'],n:28,pool:{spiker:.3,zigger:.25,splitter:.2,shield:.25},bomb:2,lock:1,patch:1},
 {act:2,name:'BLACKOUT',title:'DARKNESS',col:C.white,lines:['POWER FAILURE.','YOU ONLY SEE WHAT IS NEAR.','WATCH FOR THE RADAR PING.'],n:26,pool:{spiker:.3,glitcher:.25,zigger:.25,leech:.2},dark:1,patch:1},
 {act:2,name:'OVERCLOCK',title:'DOUBLE POINTS',col:C.yellow,lines:['THE CPU IS OVERCLOCKED.','EVERYTHING FASTER. DOUBLE POINTS.','ONE LAST PUSH.'],n:30,pool:{spiker:.25,zigger:.25,splitter:.15,shield:.15,glitcher:.1,leech:.1},bomb:2,worm:1,speed:1.35,score:2,form:1,patch:1},
 {act:2,name:'NULL',title:'BOSS',col:C.red,lines:['NULL HAS SHOWN ITSELF.','BREAK ITS THREE SHELLS.','THEN HIT THE EYE.'],boss:'null'}];
const ENDING=['LOOP-1 IS ONLINE.','THE CORES ARE SAFE.','THANK YOU, DEBUG-8.','','BUT NULL IS NEVER GONE.','IT JUST LOOPS.'];

/* ---------- display pipeline ---------- */
const disp=$('cv'),D=disp.getContext('2d'),mk2=()=>document.createElement('canvas');
const buf=mk2(),B=buf.getContext('2d'),b1=mk2(),B1=b1.getContext('2d'),b2=mk2(),B2=b2.getContext('2d'),ov=mk2(),trail=mk2(),TR=trail.getContext('2d');
let q=1,dw=960,dh=720;
function resize(){const r=disp.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);dw=Math.max(320,Math.round(r.width*dpr));dh=Math.max(200,Math.round(r.height*dpr));disp.width=dw;disp.height=dh;
  q=clamp(Math.max(dw/LW,dh/LH)*(BIG?1.25:1),.6,1.6);buf.width=trail.width=Math.round(LW*q);buf.height=trail.height=Math.round(LH*q);b1.width=buf.width>>2;b1.height=buf.height>>2;b2.width=buf.width>>3;b2.height=buf.height>>3;
  ov.width=dw;ov.height=dh;const o=ov.getContext('2d'),step=Math.max(3,Math.round(dh/240));o.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<dh;y+=step)o.fillRect(0,y,dw,Math.max(1,step/3));
  const g=o.createRadialGradient(dw/2,dh/2,dh*.35,dw/2,dh/2,dw*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');o.fillStyle=g;o.fillRect(0,0,dw,dh)}
new ResizeObserver(resize).observe(disp);
/* view: which part of the 960x720 world is shown. Phones zoom in on the loop during play. */
const V={x:0,y:0,w:LW,h:LH};
function fitBox(x,y,w,h){const a=dw/dh;let W=w,H=h;if(w/h>a)H=w/a;else W=h*a;return{x:x+w/2-W/2,y:y+h/2-H/2,w:W,h:H}}
function viewTarget(){return BIG&&G&&(st==='brief'||st==='play'||st==='clear'||st==='over')?fitBox(110,50,740,580):fitBox(0,0,LW,LH)}
function viewStep(){const T=viewTarget(),k=V.w===LW&&V.h===LH&&!viewStep.init?1:.12;viewStep.init=1;for(const c of['x','y','w','h'])V[c]+=(T[c]-V[c])*k;if(Math.abs(V.w-T.w)<.5)Object.assign(V,T)}
function blit(src,alpha){const k=src.width/LW,x0=Math.max(0,V.x),y0=Math.max(0,V.y),x1=Math.min(LW,V.x+V.w),y1=Math.min(LH,V.y+V.h);if(x1<=x0||y1<=y0)return;D.globalAlpha=alpha;
  D.drawImage(src,x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,(x0-V.x)/V.w*dw,(y0-V.y)/V.h*dh,(x1-x0)/V.w*dw,(y1-y0)/V.h*dh)}

function vs(col,lw=2){lw*=ZL;B.strokeStyle=col;B.lineWidth=lw;B.stroke();B.strokeStyle='rgba(255,255,255,.45)';B.lineWidth=lw*.4;B.stroke()}
function shape(sh,x,y,a,s,col,lw=2){s*=ZS;B.save();B.translate(x,y);B.rotate(a);B.scale(s,s);B.beginPath();for(const p of sh){p.forEach((v,i)=>i?B.lineTo(v[0],v[1]):B.moveTo(v[0],v[1]));B.closePath()}B.restore();vs(col,lw)}
function vt(str,x,y,h,col,al='l',lw){if(BIG&&h<20)h=20;str=String(str).toUpperCase();const s=h/6,adv=6*s,w=str.length*adv-2*s;let x0=al==='c'?x-w/2:al==='r'?x-w:x;B.beginPath();
  for(let i=0;i<str.length;i++){const g=F[str[i]];if(!g)continue;for(const p of g)p.forEach((v,k)=>{const px=x0+i*adv+v[0]*s,py=y+v[1]*s;k?B.lineTo(px,py):B.moveTo(px,py)})}vs(col,lw||Math.max(1.6,h/9))}
const lem=t=>{const s=Math.sin(t),c=Math.cos(t),d=1+s*s;return{x:CX+A*c/d,y:CY+A*s*c/d}};
function tan(t){const a=lem(t-.002),b=lem(t+.002),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return{x:dx/l,y:dy/l,sp:l/.004}}
const SAMP=Array.from({length:360},(_,i)=>{const t=i/360*TAU;return[t,lem(t)]});
const inside=(x,y)=>{const dx=x-CX,dy=y-CY,r2=dx*dx+dy*dy;return r2*r2<A*A*(dx*dx-dy*dy)};
const lobeOf=t=>(((t+Math.PI/2)%TAU+TAU)%TAU)<Math.PI?1:0; // 1 = right lobe, 0 = left lobe

/* ---------- audio + haptics ---------- */
let AC=null,master=null,muted=false,nb=null;
function au(){if(AC){AC.state!=='running'&&AC.resume();return}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.3;master.connect(AC.destination);const s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,22050);s.connect(AC.destination);s.start(0);AC.resume()}catch(e){AC=null}}
function tone(f,d,ty='square',v=.15,sl=0,dl=0){if(!AC||muted)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*sl),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function noise(d,v,f){if(!AC||muted)return;if(!nb){nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=nb;fl.type='lowpass';fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(60,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl);fl.connect(g);g.connect(master);s.start(t,Math.random()*.4);s.stop(t+d+.02)}
let shotN=0;
const sfx={out:()=>{if((shotN++&1)===0)tone(1400,.06,'square',.03,.35)},inw:()=>tone(700,.07,'square',.035,.5),boom:()=>noise(.35,.26,2400),big:()=>{noise(1.2,.45,3000);tone(60,1,'sawtooth',.2,.4)},
 core:()=>{tone(90,.45,'sawtooth',.25,.5);noise(.3,.2,900)},die:()=>{noise(1.4,.5,2000);tone(400,1.2,'square',.12,.08)},pulse:()=>{tone(110,.9,'sawtooth',.16,16);tone(165,.9,'square',.07,16)},
 tick:()=>tone(240,.03,'square',.04),tink:()=>tone(2200,.04,'square',.03,.7),patch:()=>[0,4,7,12,16].forEach((n,i)=>tone(523*2**(n/12),.1,'triangle',.12,0,i*.06)),
 jingle:()=>[0,3,7,10,12,15].forEach((n,i)=>tone(220*2**(n/12),.12,'square',.07,0,i*.09)),life:()=>[0,7,12,19,24].forEach((n,i)=>tone(440*2**(n/12),.09,'square',.08,0,i*.07)),
 alarm:()=>tone(880,.12,'square',.05),ping:()=>tone(1760,.25,'sine',.06,.5),lock:()=>[0,1,2].forEach(i=>tone(140,.12,'square',.08,0,i*.16))};
let hapT=0;
function hap(k){const n=performance.now();if(k!=='HEAVY'&&n-hapT<90)return;hapT=n;try{const H=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;
  if(H){if(k==='success')H.notification({type:'SUCCESS'});else H.impact({style:k})}else if(navigator.vibrate&&BIG)navigator.vibrate(k==='HEAVY'?60:k==='MEDIUM'?25:10)}catch(e){}}

/* ---------- state ---------- */
let G=null,st='attract',stT=0,paused=false,SH_=0,shards=[],dots=[],txt=[],touchMode=false;
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let HS=store.get('infinitron-hs',null);if(!Array.isArray(HS)||HS.length!==5)HS=[['DBG',30000],['ILP',25000],['NUL',20000],['CPU',15000],['RAM',10000]];
HS=HS.map(r=>[String(r[0]).toUpperCase().replace(/[^A-Z]/g,'A').slice(0,3).padEnd(3,'A'),Math.max(0,+r[1]||0)]);
let unlocked=clamp(+store.get('infinitron-act',1)||1,1,3);
const L=()=>LV[G.level];
const dif=()=>(1+(G.loop-1)*.22+G.level*.012)*(L().speed||1);
const LM=()=>1+(G.loop-1)*.5;

/* ---------- input ---------- */
const IN={l:0,r:0,u:0,d:0,out:0,inw:0};let pulseReq=false,startReq=false,entryKey=null,steer=null,startAct=1;
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'out',KeyK:'out',ShiftLeft:'inw',ShiftRight:'inw',KeyJ:'inw'};
const stage=$('stage')||disp;
function onScreen(){const r=disp.getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-60}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;au();const k=KM[e.code];
  if(onScreen()&&(k||e.code==='Enter'||e.code==='KeyX'))e.preventDefault();
  if(st==='entry'){entryKey=e.code;return}
  if(k){IN[k]=1;touchMode=false}if(e.code==='KeyX'||e.code==='KeyL')pulseReq=true;
  if(st==='attract'&&/^Digit[123]$/.test(e.code)){const a=+e.code[5];if(a<=unlocked){startAct=a;startReq=true}}
  if(e.code==='Enter'||(e.code==='Space'&&st!=='play'))startReq=true;if(e.code==='KeyP'&&G&&st!=='attract')togglePause();if(e.code==='KeyM')toggleMute()});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)IN[k]=0});
function toL(e){const r=disp.getBoundingClientRect();return{x:V.x+(e.clientX-r.left)/r.width*V.w,y:V.y+(e.clientY-r.top)/r.height*V.h}}
stage.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('button'))return;au();const P=toL(e);
  if(st==='entry'){entryTap(P.x,P.y);return}
  if(paused){togglePause();return}
  if(st==='attract'){attractTap(P.x,P.y);return}
  if(st==='over'){startReq=true;return}
  if(st==='ending'){startReq=true;return}
  if(steer&&steer.id!==e.pointerId){pulseReq=true;return}
  steer={id:e.pointerId,x:P.x,y:P.y};touchMode=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}
  if(st==='brief'&&G.brief.t>1)startReq=true});
stage.addEventListener('pointermove',e=>{if(steer&&steer.id===e.pointerId){const P=toL(e);steer.x=P.x;steer.y=P.y}});
const pend=e=>{if(steer&&steer.id===e.pointerId)steer=null};
stage.addEventListener('pointerup',pend);stage.addEventListener('pointercancel',pend);
stage.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!paused&&st!=='attract'&&st!=='entry')togglePause()});
function togglePause(){paused=!paused;const b=$('pauseBtn');if(b)b.setAttribute('aria-label',paused?'Resume':'Pause')}
for(const t of ['touchend','pointerup','click'])addEventListener(t,au,{passive:true});
function toggleMute(){muted=!muted;const b=$('mute')||$('muteBtn');if(b)b.classList.toggle('off',muted)}
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;
  const dn=e=>{e.preventDefault();e.stopPropagation();au();b.classList.add('on');if(st==='entry'){entryKey={u:'ArrowUp',d:'ArrowDown',l:'ArrowLeft',r:'ArrowRight',out:'Enter',start:'Enter',inw:'ArrowRight',pulse:'Enter'}[k];return}
    if(k==='start')startReq=true;else if(k==='pulse'){if(st==='play')pulseReq=true;else if(st!=='brief')startReq=true}else{IN[k]=1;touchMode=false;if(k==='out'&&st!=='play')startReq=true}};
  const up=()=>{b.classList.remove('on');if(IN[k]!==undefined)IN[k]=0};
  b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);b.addEventListener('contextmenu',e=>e.preventDefault())}
const pb=$('pauseBtn');if(pb)pb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();au();if(G&&st!=='attract'&&st!=='entry')togglePause()});
const mb=$('mute')||$('muteBtn');if(mb)mb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();au();toggleMute()});
const tut=$('tut');if(tut){const ok=$('tutOk');ok&&ok.addEventListener('click',e=>{e.stopPropagation();tut.hidden=true;store.set('infinitron-tut',1);paused=false})}
function maybeTutorial(){if(tut&&BIG&&!store.get('infinitron-tut',0)){tut.hidden=false;paused=true}}

/* ---------- game flow ---------- */
function newGame(act){G={score:0,lives:3,next:20000,level:(act-1)*5,loop:1,cores:[{x:CX-A/Math.SQRT2,y:CY,hp:12,fl:0},{x:CX+A/Math.SQRT2,y:CY,hp:12,fl:0}],
  pl:{t:-2.356,x:0,y:0,nx:0,ny:-1,dir:1,inv:2,dead:0,fo:0,fi:0},pulse:{m:1,on:false,p:0,t0:0},en:[],bl:[],eb:[],left:{n:0,bomb:0,worm:0},spawnT:0,gap:1,boss:null,patchT:14,alarmT:0,msg:'',brief:null,lock:null,ping:0};
  shards=[];dots=[];txt=[];placePlayer();startBrief();maybeTutorial()}
function placePlayer(){const p=G.pl,P=lem(p.t),t=tan(p.t);p.x=P.x;p.y=P.y;let nx=-t.y,ny=t.x;const co=G.cores[P.x<CX?0:1];if(nx*(P.x-co.x)+ny*(P.y-co.y)<0){nx=-nx;ny=-ny}p.nx=nx;p.ny=ny}
function startBrief(){const l=L(),first=G.level%5===0;G.brief={title:'SECTOR '+(G.level+1)+'  '+l.name,sub:(first?'ACT '+ROMAN[l.act]+' - '+ACTNAME[l.act]:'ACT '+ROMAN[l.act])+(l.boss?' - BOSS':''),col:l.col,
  lines:G.loop>1&&G.level===0?['NULL IS NEVER GONE.','IT JUST LOOPS.','LOOP '+G.loop+'. EVERYTHING IS FASTER.']:l.lines.map(s=>BIG?s.replace('INWARD FIRE KNOCKS THEM OFF.','INWARD FIRE IS AUTOMATIC.'):s),t:0};
  st='brief';stT=0;G.bl=[];G.eb=[];G.lock=null;sfx.jingle()}
const briefLen=()=>G.brief.lines.join('').length/38+.8;
function startSector(){const l=L();st='play';stT=0;G.boss=null;
  if(l.boss){G.boss=l.boss==='worm'?mkWorm():l.boss==='trojan'?mkTrojan():mkNull();G.left={n:0,bomb:0,worm:0}}
  else G.left={n:Math.round(l.n*(1+(G.loop-1)*.3)),bomb:(l.bomb||0)+(G.loop>1?1:0),worm:l.worm||0};
  G.gap=Math.max(.3,1.05-(G.level%5)*.1-l.act*.08-(G.loop-1)*.15)/(l.speed||1);G.spawnT=.6;G.patchT=l.patch?rnd(10,16):1e9;G.lock=l.lock?{st:'idle',t:6}:null;G.ping=0}
function nextLevel(){if(G.level===14){st='ending';stT=0;return}G.level++;startBrief()}
function clearSector(title){st='clear';stT=0;const bonus=(G.cores[0].hp+G.cores[1].hp)*100*G.loop;addScore(bonus,true);const full=!!L().boss;for(const c of G.cores)c.hp=full?12:Math.min(12,c.hp+3);G.msg=[title,'CORE BONUS  '+bonus,full?'CORES FULLY REPAIRED':'CORES REPAIRED +3'];hap('success');
  if(L().boss){const na=Math.min(3,L().act+2);if(na>unlocked){unlocked=na;store.set('infinitron-act',unlocked)}}}
function gameOver(m){st='over';stT=0;G.msg=m;G.pulse.on=false}
function addScore(n,raw){if(!raw)n*=(L().score||1);G.score+=n;if(G.score>=G.next){G.next+=30000;G.lives=Math.min(6,G.lives+1);sfx.life();txt.push({x:G.pl.x,y:G.pl.y-30,s:'EXTRA DEBUG',c:C.yellow,l:1.5})}}

function edgePoint(){const s=Math.floor(rnd(0,4));return s===0?{x:rnd(40,LW-40),y:-20}:s===1?{x:rnd(40,LW-40),y:LH+20}:s===2?{x:-20,y:rnd(80,LH-40)}:{x:LW+20,y:rnd(80,LH-40)}}
function mk(k,x,y){const d=E[k];return{k,x,y,vx:0,vy:0,a:rnd(0,TAU),va:rnd(-3,3),hp:d.hp,r:d.r*ZS,sc:d.sc,col:d.col,sp:d.sp*dif(),core:x<CX?0:1,t:rnd(0,5),fl:0,safe:0,jt:rnd(1,1.6)}}
function pickType(pool){let x=Math.random();for(const t in pool){x-=pool[t];if(x<=0)return t}return'spiker'}
function spawn(){const Lf=G.left,tot=Lf.n+Lf.bomb+Lf.worm;if(tot<=0)return;let r=Math.random()*tot;const p=edgePoint(),l=L();
  if(r<Lf.bomb){Lf.bomb--;const e=mk('bomber',0,0);e.th=Math.random()<.5?Math.PI:0;e.w=e.th?.32:-.32;e.cd=2;e.life=16;e.x=CX+430*Math.cos(e.th);e.y=CY-20+290*Math.sin(e.th);G.en.push(e);burstDots(e.x,e.y,C.cyan,20);return}
  r-=Lf.bomb;if(r<Lf.worm){Lf.worm--;let lead=mk('head',p.x,p.y);G.en.push(lead);for(let i=0;i<7;i++){const s=mk('worm',p.x,p.y);s.lead=lead;s.core=lead.core;G.en.push(s);lead=s}return}
  if(l.form&&Lf.n>=4&&Math.random()<.3){const top=Math.random()<.5,x=rnd(120,LW-120),n=Math.min(5,Lf.n);for(let i=0;i<n;i++){const e=mk('spiker',x,top?-20-i*34:LH+20+i*34);e.core=x<CX?0:1;G.en.push(e)}Lf.n-=n;return}
  Lf.n--;G.en.push(mk(pickType(l.pool),p.x,p.y))}

/* ---------- bosses ---------- */
function mkWorm(){const hp=Math.round(12*LM()),b={type:'worm',name:'WORM KING',x:CX,y:-60,a:Math.PI,t:0,mode:'enter',th:-Math.PI/2,hist:[],segs:[],hp,max:hp,timer:6,fl:0,spawnT:3};
  for(let i=100;i>=0;i--)b.hist.push({x:CX,y:-60-i*4});for(let i=0;i<16;i++)b.segs.push({hp:2,alive:true,x:CX,y:-80-i*20});return b}
function mkTrojan(){const hp=Math.round(36*LM());return{type:'trojan',name:'TROJAN',x:CX,y:140,t:0,phase:'closed',pt:4,open:0,hp,max:hp,fl:0,cd:1,rel:0,relT:0}}
function mkNull(){const hp=Math.round(28*LM());return{type:'null',name:'NULL',x:CX,y:130,t:0,hp,max:hp,cd:2.2,n:0,regen:2.4,fl:0,drones:null,rings:[{r:42,n:10,spd:.9,col:C.pink},{r:60,n:14,spd:-.6,col:C.purple},{r:78,n:18,spd:.42,col:C.blue}].map(g=>({...g,rot:0,seg:Array(g.n).fill(1)}))}}
function bossShoot(x,y,a,s,col=C.red){G.eb.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:col})}
function updBoss(dt){const b=G.boss;if(!b)return;const p=G.pl;b.t+=dt;b.fl-=dt;const k=1+(G.loop-1)*.15;
  if(b.type==='worm'){const rage=!b.segs.some(s=>s.alive);let tx,ty,sp;
    if(b.mode!=='dive'){b.th+=.45*dt*(rage?1.6:1);tx=CX+440*Math.cos(b.th);ty=CY-10+300*Math.sin(b.th);sp=220;if(b.mode==='enter'&&Math.hypot(tx-b.x,ty-b.y)<40)b.mode='orbit';
      if(b.mode==='orbit'){b.timer-=dt;if(b.timer<=0){b.mode='dive';b.core=G.cores[0].hp<G.cores[1].hp?1:0;if(Math.random()<.4)b.core=1-b.core;b.timer=rage?4.5:7.5;tone(70,.6,'sawtooth',.15,2)}}}
    else{const c=G.cores[b.core];tx=c.x;ty=c.y;sp=rage?240:185;if(Math.hypot(c.x-b.x,c.y-b.y)<50){hitCore(c,G.loop>1?2:1);b.mode='orbit';b.th=Math.atan2((b.y-CY+10)/300,(b.x-CX)/440)}}
    const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy)||1,step=Math.min(d,sp*k*dt);b.x+=dx/d*step;b.y+=dy/d*step;b.a=aLerp(b.a,Math.atan2(dy,dx)+Math.PI/2,dt*6);
    const lh=b.hist[b.hist.length-1];if(Math.hypot(b.x-lh.x,b.y-lh.y)>=4){b.hist.push({x:b.x,y:b.y});if(b.hist.length>220)b.hist.shift()}
    b.segs.forEach((s,i)=>{const h=b.hist[Math.max(0,b.hist.length-1-(i+1)*5)];s.x=h.x;s.y=h.y});
    b.spawnT-=dt;if(b.spawnT<=0){b.spawnT=rage?1.8:3;const al=b.segs.filter(s=>s.alive),src=al.length?al[Math.floor(rnd(0,al.length))]:b;const m=mk('mini',src.x,src.y);m.core=src.x<CX?0:1;m.safe=.5;const c=G.cores[m.core],a=Math.atan2(c.y-src.y,c.x-src.x);m.vx=Math.cos(a)*100;m.vy=Math.sin(a)*100;G.en.push(m)}
    if(p.dead<=0&&p.inv<=0){if(Math.hypot(b.x-p.x,b.y-p.y)<26)killPlayer();else for(const s of b.segs)if(s.alive&&Math.hypot(s.x-p.x,s.y-p.y)<17){killPlayer();break}}}
  else if(b.type==='trojan'){const rage=b.hp<b.max/2;b.x=CX+Math.sin(b.t*.4)*240;b.y=140+Math.sin(b.t*1.1)*10;b.pt-=dt;
    if(b.phase==='closed'){b.open=Math.max(0,b.open-dt*3);if(b.pt<=0){b.phase='open';b.pt=rage?3:3.6;b.rel=rage?6:4;b.relT=.3;tone(200,.5,'square',.1,3)}}
    else{b.open=Math.min(1,b.open+dt*4);b.relT-=dt;if(b.rel>0&&b.relT<=0){b.rel--;b.relT=.28;const pool=G.loop>1||rage?{spiker:.3,zigger:.25,shield:.2,glitcher:.15,leech:.1}:{spiker:.4,zigger:.3,splitter:.2,leech:.1};const e=mk(pickType(pool),b.x+rnd(-30,30),b.y+20);e.core=Math.random()<.5?0:1;G.en.push(e);burstDots(e.x,e.y,C.green,8)}
      b.cd-=dt;if(b.cd<=0){b.cd=rage?.8:1.1;const a=Math.atan2(p.y-b.y,p.x-b.x);for(const o of[-.3,-.15,0,.15,.3])bossShoot(b.x,b.y,a+o,200*k,C.green);tone(160,.2,'sawtooth',.08,.5)}
      if(b.pt<=0){b.phase='closed';b.pt=rage?3:4.5}}}
  else{const rage=b.hp<b.max/2;b.x=CX+Math.sin(b.t*.45)*260;b.y=130+Math.sin(b.t*1.3)*12;for(const g of b.rings)g.rot+=g.spd*dt*(rage?1.8:1);
    if(rage&&!b.drones){b.drones=[{a:0,hp:4},{a:Math.PI,hp:4}].map(d=>({...d,cd:rnd(1,2)}));sfx.big();SH_=1;txt.push({x:b.x,y:b.y+110,s:'DRONES',c:C.pink,l:1.5})}
    if(b.drones)for(const d of b.drones){if(d.hp<=0)continue;d.a+=1.3*dt;d.x=b.x+Math.cos(d.a)*120;d.y=b.y+Math.sin(d.a)*55;d.cd-=dt;if(d.cd<=0){d.cd=rnd(1.8,2.6);bossShoot(d.x,d.y,Math.atan2(p.y-d.y,p.x-d.x),230*k,C.pink)}}
    b.cd-=dt;if(b.cd<=0){b.n++;b.cd=rage?1.15:1.8;const a=Math.atan2(p.y-b.y,p.x-b.x),s=210*(rage?1.25:1)*k;for(const o of[-.22,0,.22])bossShoot(b.x,b.y,a+o,s);tone(160,.25,'sawtooth',.1,.5);
      if(b.n%4===0)for(const c of[0,1]){const e=mk('spiker',b.x,b.y+40);e.core=c;G.en.push(e)}}
    b.regen-=dt;if(b.regen<=0){b.regen=rage?1.5:2.4;const g=b.rings[Math.floor(rnd(0,3))],miss=g.seg.map((v,i)=>v?-1:i).filter(i=>i>=0);if(miss.length)g.seg[miss[Math.floor(rnd(0,miss.length))]]=1}}}
function bossHit(bl){const b=G.boss,dx=bl.x-b.x,dy=bl.y-b.y,d=Math.hypot(dx,dy);
  if(b.type==='worm'){for(const s of b.segs)if(s.alive&&Math.hypot(bl.x-s.x,bl.y-s.y)<14){s.hp--;burstDots(bl.x,bl.y,C.purple,6);sfx.tick();if(s.hp<=0){s.alive=false;explode(SH.worm,s.x,s.y,0,1,C.purple);sfx.boom();addScore(100*G.loop);if(!b.segs.some(q=>q.alive)){txt.push({x:b.x,y:b.y-40,s:'HEAD EXPOSED',c:C.yellow,l:1.6});sfx.alarm()}}return true}
    if(d<26){if(b.segs.some(s=>s.alive)){sfx.tink();burstDots(bl.x,bl.y,C.white,4)}else{b.hp--;b.fl=.1;sfx.tick();hap('LIGHT');if(b.hp<=0)bossDie()}return true}return false}
  if(b.type==='trojan'){if(d>64)return false;if(b.open>.6&&d<24){b.hp--;b.fl=.1;sfx.tick();hap('LIGHT');burstDots(bl.x,bl.y,C.red,6);if(b.hp<=0)bossDie();return true}if(b.open<.5&&d<56){sfx.tink();burstDots(bl.x,bl.y,C.green,3);return true}return false}
  if(b.drones)for(const dr of b.drones)if(dr.hp>0&&Math.hypot(bl.x-dr.x,bl.y-dr.y)<15){dr.hp--;sfx.tick();burstDots(bl.x,bl.y,C.pink,6);if(dr.hp<=0){explode([poly(4,12)],dr.x,dr.y,0,1,C.pink,2);sfx.boom();addScore(1000*G.loop)}return true}
  if(d>90)return false;
  if(d<20){b.hp--;b.fl=.1;sfx.tick();hap('LIGHT');burstDots(bl.x,bl.y,C.red,6);if(b.hp<=0)bossDie();return true}
  for(let i=2;i>=0;i--){const g=b.rings[i];if(Math.abs(d-g.r)<8){const ang=((Math.atan2(dy,dx)-g.rot)%TAU+TAU)%TAU,kk=Math.floor(ang/TAU*g.n)%g.n;if(g.seg[kk]){g.seg[kk]=0;addScore(10);burstDots(bl.x,bl.y,g.col,8);sfx.tick();return true}}}return false}
function bossDie(){const b=G.boss;G.boss=null;for(const e of G.en)if(!e.dead)killEnemy(e,false);G.en=[];G.eb=[];addScore(10000*(L().act+1)*G.loop,true);SH_=1.6;sfx.big();hap('HEAVY');
  for(let i=0;i<8;i++)setTimeout(()=>{explode([poly(8,20+i*8)],b.x+rnd(-40,40),b.y+rnd(-40,40),i,1,[C.pink,C.purple,C.blue,C.yellow,C.white][i%5],2);sfx.boom()},i*140);
  clearSector(b.name+' TERMINATED')}

/* ---------- effects ---------- */
function explode(sh,x,y,a,s,col,n=1){const ca=Math.cos(a),sa=Math.sin(a);for(const p of sh)for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];const ux=(u[0]*ca-u[1]*sa)*s,uy=(u[0]*sa+u[1]*ca)*s,vx=(v[0]*ca-v[1]*sa)*s,vy=(v[0]*sa+v[1]*ca)*s,mx=(ux+vx)/2,my=(uy+vy)/2;
  shards.push({x:x+mx,y:y+my,hx:(vx-ux)/2,hy:(vy-uy)/2,vx:mx*rnd(3,7)*n+rnd(-40,40),vy:my*rnd(3,7)*n+rnd(-40,40),a:0,va:rnd(-9,9),l:rnd(.6,1.2),col})}burstDots(x,y,col,10*n)}
function burstDots(x,y,col,n){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(40,260);dots.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.3,.8),col})}if(dots.length>900)dots.splice(0,dots.length-900)}
function fxUpd(dt){for(const s of shards){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=1-dt*1.5;s.vy*=1-dt*1.5;s.a+=s.va*dt;s.l-=dt}shards=shards.filter(s=>s.l>0);
  for(const d of dots){d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=dt}dots=dots.filter(d=>d.l>0);for(const t of txt){t.y-=24*dt;t.l-=dt}txt=txt.filter(t=>t.l>0);SH_=Math.max(0,SH_-dt*2)}
function aLerp(a,b,k){const d=((b-a+Math.PI*3)%TAU)-Math.PI;return a+d*Math.min(1,k)}

/* ---------- update ---------- */
function assist(base,list,cone,range){let fa=base,bd=1e9;for(const e of list){const dx=e.x-G.pl.x,dy=e.y-G.pl.y,d=Math.hypot(dx,dy);if(d>range)continue;const da=Math.atan2(Math.sin(Math.atan2(dy,dx)-base),Math.cos(Math.atan2(dy,dx)-base));if(Math.abs(da)<cone&&d<bd){bd=d;fa=base+da}}return fa}
function bossTargets(){const b=G.boss;if(!b)return[];if(b.type==='worm'){const s=b.segs.find(q=>q.alive);return[s||b]}if(b.type==='trojan')return b.open>.5?[b]:[];if(b.drones){const d=b.drones.find(q=>q.hp>0);if(d)return[d]}return[b]}
function updPlayer(dt){const p=G.pl;if(p.dead>0){p.dead-=dt;if(p.dead<=0)p.inv=2.5;return}p.inv-=dt;p.fo-=dt;p.fi-=dt;const prev=p.t;
  if(steer&&touchMode){let bt=p.t,bd=1e9;for(const[t,P]of SAMP){const d=(P.x-steer.x)**2+(P.y-steer.y)**2;if(d<bd){bd=d;bt=t}}
    let diff=((bt-p.t)%TAU+TAU*1.5)%TAU-Math.PI;const mx=430/tan(p.t).sp*dt;if(Math.abs(diff)>mx)diff=Math.sign(diff)*mx;p.t+=diff;steer.tt=bt}
  else{const kx=IN.r-IN.l,ky=IN.d-IN.u;if(kx||ky){const t=tan(p.t),s=kx*t.x+ky*t.y;if(Math.abs(s)>.3)p.dir=Math.sign(s);p.t+=p.dir*380/t.sp*dt}}
  if(G.lock&&G.lock.st==='on'&&lobeOf(p.t)!==G.lock.lobe)p.t=prev;
  if(p.t!==prev)placePlayer();
  const foes=G.en.filter(e=>!e.dead&&e.k!=='patch'),ins=foes.filter(e=>e.k!=='bomber'&&(e.lat||inside(e.x,e.y)));
  const out=IN.out||(touchMode&&(foes.length||G.boss)),inw=IN.inw||(touchMode&&ins.length);
  if(out&&p.fo<=0&&G.bl.filter(b=>!b.i).length<7){const fa=assist(Math.atan2(p.ny,p.nx),foes.filter(e=>!inside(e.x,e.y)).concat(bossTargets()),.7,520);G.bl.push({x:p.x+p.nx*14,y:p.y+p.ny*14,vx:Math.cos(fa)*780,vy:Math.sin(fa)*780,l:1.3,i:0});p.fo=.11;sfx.out()}
  if(inw&&p.fi<=0&&G.bl.filter(b=>b.i).length<3){const fa=assist(Math.atan2(-p.ny,-p.nx),ins,1,300);G.bl.push({x:p.x-p.nx*10,y:p.y-p.ny*10,vx:Math.cos(fa)*620,vy:Math.sin(fa)*620,l:.5,i:1});p.fi=.17;sfx.inw()}}
function killPlayer(){const p=G.pl;if(p.dead>0||p.inv>0)return;explode(SH.player,p.x,p.y,Math.atan2(p.ny,p.nx)+Math.PI/2,1.4,C.yellow,2);burstDots(p.x,p.y,C.white,40);sfx.die();hap('HEAVY');SH_=1.2;G.lives--;p.dead=2;G.eb=[];
  if(G.lives<=0){p.dead=99;gameOver('GAME OVER')}}
function hitCore(co,n){if(st!=='play')return;co.hp=Math.max(0,co.hp-n);co.fl=.6;SH_=Math.min(1.2,SH_+.5);sfx.core();hap('MEDIUM');
  if(co.hp<=0){for(let i=0;i<4;i++)explode([poly(6,26)],co.x,co.y,i,1+i*.6,[C.cyan,C.white,C.pink,C.yellow][i],2);sfx.big();hap('HEAVY');SH_=1.5;gameOver('SYSTEM CRASH')}}
function hitEnemy(e,n){e.hp-=n;e.fl=.08;if(e.hp<=0)killEnemy(e,true);else sfx.tick()}
function killEnemy(e,pts){if(e.dead)return;e.dead=true;explode(SH[e.k],e.x,e.y,e.a,e.k==='bomber'?1.2:e.k==='mini'?.6:1,e.col);sfx.boom();SH_=Math.min(1.2,SH_+.08);
  if(e.k==='patch'){for(const c of G.cores)c.hp=Math.min(12,c.hp+3);txt.push({x:e.x,y:e.y-20,s:'PATCH +3',c:C.green,l:1.4});sfx.patch();hap('success');return}
  if(pts){const v=e.sc*G.loop*(L().score||1);addScore(e.sc*G.loop);G.pulse.m=Math.min(1,G.pulse.m+.05);txt.push({x:e.x,y:e.y-16,s:String(v),c:C.white,l:.7})}
  if(e.k==='splitter'){const co=G.cores[e.core],b=Math.atan2(co.y-e.y,co.x-e.x);for(const o of[-.7,.7]){const m=mk('mini',e.x,e.y);m.core=e.core;m.safe=.4;m.vx=Math.cos(b+o)*120;m.vy=Math.sin(b+o)*120;G.en.push(m)}}}
function updEnemies(dt){const p=G.pl;
  for(const e of G.en){if(e.dead)continue;e.t+=dt;e.fl-=dt;e.safe-=dt;const co=G.cores[e.core],dx=co.x-e.x,dy=co.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
    if(e.k==='spiker'||e.k==='splitter'){e.vx=ux*e.sp;e.vy=uy*e.sp;e.a+=e.va*dt}
    else if(e.k==='shield'){e.vx=ux*e.sp;e.vy=uy*e.sp;e.a=Math.atan2(uy,ux)+Math.PI/2}
    else if(e.k==='glitcher'){e.vx=ux*e.sp;e.vy=uy*e.sp;e.a+=2*dt;e.jt-=dt;if(e.jt<.55&&e.gx===undefined){const j=Math.min(95,d-30);e.gx=e.x+ux*j;e.gy=e.y+uy*j}
      if(e.jt<=0){burstDots(e.x,e.y,C.magenta,8);e.x=e.gx;e.y=e.gy;e.gx=undefined;e.jt=rnd(1.1,1.6);burstDots(e.x,e.y,C.magenta,10);tone(900,.06,'square',.03,.5)}}
    else if(e.k==='mini'){e.vx+=(ux*e.sp-e.vx)*dt*1.5;e.vy+=(uy*e.sp-e.vy)*dt*1.5;e.a+=8*dt}
    else if(e.k==='zigger'){const w=Math.cos(e.t*5)*1.3;e.vx=(ux-uy*w)*e.sp;e.vy=(uy+ux*w)*e.sp;e.a=Math.atan2(e.vy,e.vx)+Math.PI/2}
    else if(e.k==='head'){const w=Math.sin(e.t*4)*.8;e.vx=(ux-uy*w)*e.sp;e.vy=(uy+ux*w)*e.sp;e.a=Math.atan2(e.vy,e.vx)+Math.PI/2}
    else if(e.k==='worm'){if(e.lead.coreHit){e.dead=true;e.coreHit=1;burstDots(e.x,e.y,C.purple,6);continue}if(e.lead.dead){e.k='head';e.col=C.yellow;e.sc=500}else{const lx=e.lead.x-e.x,ly=e.lead.y-e.y,l=Math.hypot(lx,ly)||1;if(l>17){e.x=e.lead.x-lx/l*17;e.y=e.lead.y-ly/l*17}e.a+=2*dt;e.vx=e.vy=0}}
    else if(e.k==='leech'){if(!e.lat){e.vx=ux*e.sp;e.vy=uy*e.sp;if(d<52){e.lat=1;e.ang=Math.atan2(-dy,-dx);e.dr=1.2}}else{e.vx=e.vy=0;e.ang+=.4*dt;e.x=co.x+Math.cos(e.ang)*48;e.y=co.y+Math.sin(e.ang)*48;e.dr-=dt;if(e.dr<=0){e.dr=1.6;hitCore(co,1)}}e.a=Math.atan2(co.y-e.y,co.x-e.x)+Math.PI/2}
    else if(e.k==='bomber'){e.life-=dt;e.a=Math.sin(e.t*2)*.15;if(e.life>0){e.th+=e.w*dt;e.x=CX+430*Math.cos(e.th);e.y=CY-20+290*Math.sin(e.th);e.cd-=dt;if(e.cd<=0&&p.dead<=0){e.cd=rnd(1.8,2.6);const b=Math.atan2(p.y-e.y,p.x-e.x);G.eb.push({x:e.x,y:e.y,vx:Math.cos(b)*160*dif(),vy:Math.sin(b)*160*dif(),c:C.orange});tone(300,.15,'triangle',.06,.5)}}
      else{const ox=e.x-CX,oy=e.y-CY,ol=Math.hypot(ox,oy)||1;e.x+=ox/ol*220*dt;e.y+=oy/ol*220*dt;if(e.x<-60||e.x>LW+60||e.y<-60||e.y>LH+60)e.dead=true}}
    else if(e.k==='patch'){e.a+=dt;if(e.x<-40||e.x>LW+40)e.dead=true}
    if(e.k!=='worm'&&e.k!=='bomber'&&!e.lat){e.x+=e.vx*dt;e.y+=e.vy*dt}
    if(e.dead)continue;
    if(e.k!=='leech'&&e.k!=='bomber'&&e.k!=='patch')for(const c of G.cores)if((e.x-c.x)**2+(e.y-c.y)**2<36*36){explode(SH[e.k],e.x,e.y,e.a,1,e.col);e.dead=true;e.coreHit=1;hitCore(c,e.k==='head'?2:1);break}
    if(!e.dead&&p.dead<=0&&e.safe<=0&&(e.x-p.x)**2+(e.y-p.y)**2<(e.r*.7+6)**2){if(e.k==='patch')killEnemy(e,false);else if(p.inv<=0){killEnemy(e,false);killPlayer()}}}
  for(const b of G.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<-20||b.x>LW+20||b.y<-20||b.y>LH+20)b.dead=1;else if(p.dead<=0&&p.inv<=0&&(b.x-p.x)**2+(b.y-p.y)**2<64){b.dead=1;killPlayer()}}
  G.eb=G.eb.filter(b=>!b.dead);G.en=G.en.filter(e=>!e.dead)}
function updBullets(dt){for(const bl of G.bl){for(let s=0;s<2&&bl.l>0;s++){bl.x+=bl.vx*dt/2;bl.y+=bl.vy*dt/2;
    if(G.boss&&bossHit(bl)){bl.l=0;break}
    for(const e of G.en){if(e.dead)continue;if((bl.x-e.x)**2+(bl.y-e.y)**2<(e.r+8)**2){bl.l=0;
      if(e.k==='shield'){const ev=Math.hypot(e.vx,e.vy)||1;if((e.vx*bl.vx+e.vy*bl.vy)/(ev*Math.hypot(bl.vx,bl.vy))<-.2){sfx.tink();burstDots(bl.x,bl.y,C.white,4);break}}
      hitEnemy(e,1);break}}}
    bl.l-=dt;if(bl.x<-10||bl.x>LW+10||bl.y<-10||bl.y>LH+10)bl.l=0}G.bl=G.bl.filter(b=>b.l>0)}
function updPulse(dt){const P=G.pulse;if(pulseReq&&P.m>=1&&!P.on&&G.pl.dead<=0){P.on=true;P.p=0;P.m=0;P.t0=G.pl.t;sfx.pulse();hap('HEAVY');SH_=Math.min(1.2,SH_+.3)}pulseReq=false;
  if(!P.on)return;P.p+=dt/.9*Math.PI;if(P.p>=Math.PI){P.on=false;return}
  for(const h of[lem(P.t0+P.p),lem(P.t0-P.p)]){for(const e of G.en){if(e.dead||e.k==='patch')continue;if((e.x-h.x)**2+(e.y-h.y)**2<70*70){if(e.k==='bomber')hitEnemy(e,3);else killEnemy(e,true)}}
    const b=G.boss;if(b&&b.type==='worm')for(const s of b.segs)if(s.alive&&Math.hypot(s.x-h.x,s.y-h.y)<70){s.alive=false;explode(SH.worm,s.x,s.y,0,1,C.purple);addScore(100*G.loop)}
    G.eb=G.eb.filter(q=>(q.x-h.x)**2+(q.y-h.y)**2>70*70);burstDots(h.x,h.y,C.yellow,3)}}
function updLock(dt){const k=G.lock;if(!k)return;k.t-=dt;
  if(k.st==='idle'&&k.t<=0){k.st='warn';k.t=1.6;sfx.lock();txt.push({x:CX,y:CY-60,s:'DEADLOCK',c:C.red,l:1.6})}
  else if(k.st==='warn'&&k.t<=0){k.st='on';k.t=5;k.lobe=lobeOf(G.pl.t);hap('MEDIUM')}
  else if(k.st==='on'&&k.t<=0){k.st='idle';k.t=rnd(7,10)}}
function updPlay(dt){updPlayer(dt);updPulse(dt);updLock(dt);const l=L();
  const Lf=G.left;if(Lf.n+Lf.bomb+Lf.worm>0){G.spawnT-=dt;if(G.spawnT<=0){spawn();G.spawnT=G.gap*rnd(.6,1.3)}}
  G.patchT-=dt;if(G.patchT<=0){G.patchT=rnd(16,24);const lft=Math.random()<.5,e=mk('patch',lft?-20:LW+20,rnd(120,LH-60));e.vx=(lft?1:-1)*80;e.vy=0;G.en.push(e)}
  if(l.dark){G.ping-=dt;if(G.ping<=0){G.ping=1.8;sfx.ping()}}
  updEnemies(dt);updBoss(dt);updBullets(dt);
  for(const c of G.cores)c.fl-=dt;
  if(st==='play'&&(G.cores[0].hp<=3||G.cores[1].hp<=3)){G.alarmT-=dt;if(G.alarmT<=0){G.alarmT=.8;sfx.alarm()}}
  if(st==='play'&&!l.boss&&Lf.n+Lf.bomb+Lf.worm<=0&&!G.en.some(e=>e.k!=='patch'))clearSector('SECTOR CLEAR')}

/* ---------- attract + high score entry ---------- */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let ent=null;
const ACTX=[300,480,660];
function attractTap(x,y){const page=Math.floor(stT/7)%4;if(page!==0){stT=0;return}
  if(unlocked>1&&y>520&&y<620){let best=0,bd=1e9;ACTX.forEach((ax,i)=>{const d=Math.abs(ax-x);if(i<unlocked&&d<bd){bd=d;best=i}});startAct=best+1}else startAct=1;startReq=true}
function qualifies(){return G&&G.score>HS[4][1]}
function entryTap(x,y){if(y>440&&y<510&&Math.abs(x-CX)<90){saveEntry();return}for(let i=0;i<3;i++){const lx=CX-90+i*90;if(Math.abs(x-lx)<42&&y>240&&y<430){ent.pos=i;ent.c[i]=(ent.c[i]+(y<335?1:25))%26;sfx.tick()}}}
function saveEntry(){HS.push([ent.c.map(i=>AB[i]).join(''),G.score]);HS.sort((a,b)=>b[1]-a[1]);HS=HS.slice(0,5);store.set('infinitron-hs',HS);sfx.jingle();st='attract';stT=21}
function updEntry(){if(!entryKey)return;const k=entryKey;entryKey=null;if(k==='ArrowUp')ent.c[ent.pos]=(ent.c[ent.pos]+1)%26;else if(k==='ArrowDown')ent.c[ent.pos]=(ent.c[ent.pos]+25)%26;
  else if(k==='ArrowLeft'||k==='Backspace')ent.pos=Math.max(0,ent.pos-1);else if(k==='ArrowRight'||k==='Enter'||k==='Space'){if(ent.pos<2)ent.pos++;else saveEntry()}else if(/^Key[A-Z]$/.test(k)){ent.c[ent.pos]=k.charCodeAt(3)-65;if(ent.pos<2)ent.pos++}sfx.tick()}

/* ---------- drawing ---------- */
const actCol=()=>G?ACTCOL[L().act]:ACTCOL[0];
function drawTrack(t,col=ACTCOL[0]){B.beginPath();for(let i=0;i<=160;i++){const P=lem(i/160*TAU);i?B.lineTo(P.x,P.y):B.moveTo(P.x,P.y)}vs(col,2);
  B.fillStyle=C.cyan;for(let i=0;i<36;i++){const P=lem((t*.06+i/36)*TAU);B.fillRect(P.x-1.5,P.y-1.5,3,3)}}
function drawCore(c,t,i){const low=c.hp<=3&&Math.floor(t*4)%2,col=c.fl>0||low?C.red:C.cyan;
  shape([poly(6,24)],c.x,c.y,t*(i?-.6:.6),1,col);shape([poly(4,11)],c.x,c.y,-t*1.4,1,C.white,1.6);
  for(let k=0;k<12;k++){if(k>=c.hp)continue;const a0=k/12*TAU+.06-Math.PI/2,a1=(k+1)/12*TAU-.06-Math.PI/2;B.beginPath();B.arc(c.x,c.y,40,a0,a1);B.arc(c.x,c.y,46,a1,a0,true);B.closePath();vs(col,1.6)}}
function cube(b,t,col){const s=42,ry=t*.8,rx=t*.5,V=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1]){let X=x*s,Y=y*s,Z=z*s;let x1=X*Math.cos(ry)+Z*Math.sin(ry),z1=-X*Math.sin(ry)+Z*Math.cos(ry);let y1=Y*Math.cos(rx)-z1*Math.sin(rx),z2=Y*Math.sin(rx)+z1*Math.cos(rx);const pf=300/(300+z2);V.push({x:b.x+x1*pf,y:b.y+y1*pf+(y<0?-1:1)*b.open*34,top:y<0})}
  const Ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];B.beginPath();for(const[a,c]of Ed){if(b.open>.2&&V[a].top!==V[c].top)continue;B.moveTo(V[a].x,V[a].y);B.lineTo(V[c].x,V[c].y)}vs(col,2.2)}
function drawEye(x,y,r,fl,col=C.red){const p=G.pl;shape([poly(16,r)],x,y,0,1,fl>0?C.white:col,2.4);const a=Math.atan2(p.y-y,p.x-x);shape([poly(10,r*.38)],x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,0,1,C.white,2)}
function drawBoss(b,t){
  if(b.type==='worm'){for(let i=b.segs.length-1;i>=0;i--){const s=b.segs[i];if(s.alive)shape(SH.worm,s.x,s.y,t*2+i,1.1,C.purple);else{B.fillStyle='rgba(155,92,255,.5)';B.fillRect(s.x-2,s.y-2,4,4)}}
    const armored=b.segs.some(s=>s.alive);shape(SH.head,b.x,b.y,b.a,2,b.fl>0?C.white:C.yellow,2.6);if(armored)shape([poly(12,30)],b.x,b.y,t,1,C.sky,1.6)}
  else if(b.type==='trojan'){const rage=b.hp<b.max/2;if(b.open>.05)drawEye(b.x,b.y,18*b.open+2,b.fl);cube(b,t*(rage?1.6:1),rage?C.orange:C.green)}
  else{for(const g of b.rings){const sg=TAU/g.n;for(let k=0;k<g.n;k++){if(!g.seg[k])continue;const a0=g.rot+k*sg+.05,a1=g.rot+(k+1)*sg-.05;B.beginPath();B.arc(b.x,b.y,g.r-5,a0,a1);B.arc(b.x,b.y,g.r+5,a1,a0,true);B.closePath();vs(g.col,1.8)}}
    drawEye(b.x,b.y,18,b.fl);if(b.drones)for(const d of b.drones)if(d.hp>0)shape([poly(4,12)],d.x,d.y,t*4,1,C.pink,2)}
  const BY=Math.max(0,V.y)+62;B.beginPath();B.rect(LW/2-200,BY,400,6);B.strokeStyle='rgba(255,51,68,.35)';B.lineWidth=1;B.stroke();B.beginPath();B.moveTo(LW/2-200,BY+3);B.lineTo(LW/2-200+400*Math.max(0,b.hp/b.max),BY+3);vs(C.red,5);vt(b.name,LW/2,BY+14,13,C.red,'c')}
function hud(t){const X0=Math.max(0,V.x)+24,X1=Math.min(LW,V.x+V.w)-24,XM=(X0+X1)/2,Y0=Math.max(0,V.y),Y1=Math.min(LH,V.y+V.h);vt('1UP',X0,Y0+16,13,C.pink);vt(G.score,X0,Y0+38,20,C.white);if(!(Y0>0&&(st==='brief'||st==='clear'||st==='over'))){vt('HIGH',XM,Y0+16,13,C.pink,'c');vt(Math.max(HS[0][1],G.score),XM,Y0+38,20,C.white,'c')}
  const l=L();vt('SECTOR '+(G.level+1)+(G.loop>1?' L'+G.loop:''),X1,Y0+16,13,C.pink,'r');vt(l.name,X1,Y0+38,20,l.col,'r');
  for(let i=0;i<G.lives-1;i++)shape(SH.player,X0+10+i*30,Y1-26,0,.8,C.yellow,1.6);
  if(!APP){const m=G.pulse.m;vt('LOOP',X1-188,Y1-34,13,C.yellow);for(let i=0;i<10;i++){B.beginPath();B.rect(X1-130+i*13,Y1-36,9,16);if(i<m*10)vs(C.yellow,1.6);else{B.strokeStyle='rgba(255,214,0,.25)';B.lineWidth=1;B.stroke()}}
    if(m>=1&&Math.floor(t*3)%2)vt('PULSE READY',XM,Y1-34,13,C.yellow,'c')}
  if(l.score>1)vt('2X',LW-24,64,16,C.yellow,'r')}
function visA(e){if(!L().dark)return 1;const p=G.pl;const d=Math.min(Math.hypot(e.x-p.x,e.y-p.y)-120,...G.cores.map(c=>Math.hypot(e.x-c.x,e.y-c.y)-80));const near=clamp(1-d/90,0,1),ping=clamp(1-(1.8-G.ping)/.7,0,1)*.8;return Math.max(near,ping)}
function drawGame(t){const p=G.pl,l=L();drawTrack(t,actCol());
  if(G.lock&&G.lock.st!=='idle'){const on=G.lock.st==='on',bl=on||Math.floor(t*8)%2;if(bl){shape([[[-16,-16],[16,16]],[[16,-16],[-16,16]]],CX,CY,0,1,C.red,3);shape([poly(4,26)],CX,CY,Math.PI/4,1,C.red,2)}
    if(on){B.beginPath();for(let i=0;i<=60;i++){const tt=(G.lock.lobe?-Math.PI/2:Math.PI/2)+i/60*Math.PI,P=lem(tt);i?B.lineTo(P.x,P.y):B.moveTo(P.x,P.y)}vs('rgba(255,51,68,.8)',3)}}
  G.cores.forEach((c,i)=>drawCore(c,t,i));
  if(steer&&touchMode&&steer.tt!==undefined&&st!=='over'){const P=lem(steer.tt);shape([poly(4,9)],P.x,P.y,Math.PI/4+t*2,1,'rgba(255,214,0,.7)',1.6)}
  if(G.pulse.on){const P=G.pulse;for(const sg of[1,-1]){B.beginPath();for(let i=0;i<=24;i++){const Q=lem(P.t0+sg*P.p*i/24);i?B.lineTo(Q.x,Q.y):B.moveTo(Q.x,Q.y)}vs(C.yellow,4);const h=lem(P.t0+sg*P.p);shape([star(6,26,8)],h.x,h.y,t*9,1,C.white,2.4)}}
  for(const e of G.en){const a=visA(e);if(a<=.02)continue;B.globalAlpha=a;const col=e.fl>0?C.white:e.col;
    if(e.k==='glitcher'){shape(SH.glitcher,e.x+rnd(-2,2),e.y,e.a,1,'rgba(255,45,135,.7)');shape(SH.glitcher,e.x,e.y,e.a,1,col);if(e.gx!==undefined&&Math.floor(t*16)%2)shape(SH.glitcher,e.gx,e.gy,e.a,1,'rgba(255,61,242,.4)',1.2)}
    else shape(SH[e.k],e.x,e.y,e.a,e.k==='mini'?.6:1,col);
    if(e.k==='shield'){B.beginPath();B.arc(e.x,e.y,20,e.a-Math.PI/2-1,e.a-Math.PI/2+1);vs(C.white,2.6)}
    B.globalAlpha=1}
  if(l.dark&&G.ping>1.1){const r=(1.8-G.ping)*900;B.globalAlpha=clamp((G.ping-1.1)*1.6,0,.6);B.beginPath();B.arc(p.x,p.y,r,0,TAU);vs(C.green,1.6);B.globalAlpha=1}
  if(G.boss)drawBoss(G.boss,t);
  for(const b of G.eb)shape([poly(4,5)],b.x,b.y,t*10,1,b.c,2);
  for(const b of G.bl){B.beginPath();B.moveTo(b.x,b.y);B.lineTo(b.x-b.vx*.018,b.y-b.vy*.018);vs(b.i?C.cyan:C.white,2.6)}
  if(p.dead<=0&&!(p.inv>0&&Math.floor(t*14)%2))shape(SH.player,p.x,p.y,Math.atan2(p.ny,p.nx)+Math.PI/2,1,C.yellow,2.2);
  hud(t)}
function drawFx(){for(const s of shards){const c=Math.cos(s.a),n=Math.sin(s.a),hx=s.hx*c-s.hy*n,hy=s.hx*n+s.hy*c;B.globalAlpha=clamp(s.l/.5,0,1);B.beginPath();B.moveTo(s.x-hx,s.y-hy);B.lineTo(s.x+hx,s.y+hy);vs(s.col,2)}
  for(const d of dots){B.globalAlpha=clamp(d.l*2,0,1);B.fillStyle=d.col;B.fillRect(d.x-1.5,d.y-1.5,3,3)}B.globalAlpha=1;
  for(const x of txt){B.globalAlpha=clamp(x.l*2,0,1);vt(x.s,x.x,x.y,13,x.c,'c',1.6)}B.globalAlpha=1}
const STORY=['1984. INFINITYLOOP SYSTEMS BUILDS LOOP-1,','A COMPUTER WITH TWIN CORES','ON AN ENDLESS FIGURE EIGHT.','','ON LAUNCH NIGHT A VIRUS CALLED NULL','BREAKS IN AND STARTS EATING THE CORES.','','YOU ARE DEBUG-8, A PROBE WELDED TO THE LOOP.','YOU CANNOT LEAVE IT.','YOU CAN ONLY DEFEND IT.'];
const ROSTER=[['spiker','SPIKER','100'],['splitter','SPLITTER','150'],['zigger','ZIGGER','200'],['leech','LEECH','300'],['shield','SHIELDER','250'],['glitcher','GLITCHER','250'],['bomber','BOMBER','500'],['patch','PATCH','REPAIR']];
function drawAttract(t){const page=Math.floor(stT/7)%4,blink=Math.floor(t*2.2)%2,go=BIG?'TAP TO START':'PRESS START';vt('HIGH  '+HS[0][0]+'  '+HS[0][1],LW/2,18,13,C.pink,'c');
  if(page===0){drawTrack(t);drawCore({x:CX-A/Math.SQRT2,y:CY,hp:12,fl:0},t,0);drawCore({x:CX+A/Math.SQRT2,y:CY,hp:12,fl:0},t,1);
    const pp=(t*.9)%(Math.PI*1.4);if(pp<Math.PI)for(const sg of[1,-1]){const h=lem(-2.356+sg*pp);shape([star(6,22,7)],h.x,h.y,t*9,1,C.yellow,2)}
    const tt=-2.356+Math.sin(t*.7)*.9,P=lem(tt),tg=tan(tt);let nx=-tg.y,ny=tg.x;if(nx*(P.x-(CX-A/Math.SQRT2))+ny*(P.y-CY)<0){nx=-nx;ny=-ny}shape(SH.player,P.x,P.y,Math.atan2(ny,nx)+Math.PI/2,1,C.yellow,2.2);
    vt('INFINITRON',LW/2+3,98,66,'rgba(0,212,255,.6)','c',3.4);vt('INFINITRON',LW/2,94,66,C.pink,'c',3.4);vt('DEFEND THE LOOP',LW/2,190,18,C.cyan,'c');
    if(unlocked>1){vt('CHOOSE ACT',LW/2,535,14,C.yellow,'c');ACTX.forEach((x,i)=>vt('ACT '+ROMAN[i],x,570,22,i<unlocked?(blink||i?C.white:C.yellow):'rgba(232,244,255,.25)','c'))}
    else if(blink)vt(go,LW/2,575,24,C.white,'c');
    vt('FREE PLAY',LW/2,636,13,C.yellow,'c');vt('(C) 1984-2026 INFINITYLOOP',LW/2,674,13,C.blue,'c')}
  else if(page===1){vt('THE STORY',LW/2,80,26,C.yellow,'c');STORY.forEach((l,i)=>{const sh=Math.floor((stT-7)*30)-STORY.slice(0,i).join('').length;if(sh>0)vt(l.slice(0,sh),LW/2,170+i*40,16,C.cyan,'c')});if(blink)vt(go,LW/2,640,18,C.white,'c')}
  else if(page===2){vt('MEET THE VIRUS',LW/2,60,26,C.yellow,'c');ROSTER.forEach((r,i)=>{const y=145+i*60;shape(SH[r[0]],300,y,r[0]==='spiker'?t*2:0,1,E[r[0]].col);if(r[0]==='shield'){B.beginPath();B.arc(300,y,20,-Math.PI/2-1,-Math.PI/2+1);vs(C.white,2.4)}
      vt(r[1],370,y-9,18,C.white);vt(r[2],680,y-9,18,C.yellow,'r')});if(blink)vt(go,LW/2,670,18,C.white,'c')}
  else{vt('HIGH SCORES',LW/2,110,30,C.yellow,'c');HS.forEach((h,i)=>{const y=220+i*62,c=[C.pink,C.orange,C.yellow,C.green,C.cyan][i];vt((i+1)+'.',300,y,24,c,'r');vt(h[0],340,y,24,c);vt(h[1],660,y,24,c,'r')});if(blink)vt(go,LW/2,620,18,C.white,'c')}}
function drawOverlayText(t){B.save();B.translate(0,Math.max(0,V.y)*.5);drawOverlayText0(t);B.restore()}
function drawOverlayText0(t){if(st==='brief'){const b=G.brief,n=Math.floor(b.t*38);vt(b.title,LW/2,90,30,b.col,'c');if(b.t>.4)vt(b.sub,LW/2,140,16,C.white,'c');let used=0;b.lines.forEach((l,i)=>{const k=n-used;used+=l.length;if(k>0)vt(l.slice(0,k),LW/2,184+i*28,14,C.cyan,'c')})}
  if(st==='clear'){vt(G.msg[0],LW/2,110,34,C.yellow,'c');if(stT>.6)vt(G.msg[1],LW/2,170,18,C.white,'c');if(stT>1.2)vt(G.msg[2],LW/2,206,14,C.green,'c')}
  if(st==='over'){vt(G.msg,LW/2+3,133,52,'rgba(0,212,255,.6)','c',3);vt(G.msg,LW/2,130,52,C.red,'c',3);if(stT>1)vt('FINAL SCORE '+G.score,LW/2,210,18,C.white,'c')}
  if(paused){vt('PAUSED',LW/2,290,40,C.white,'c');vt(BIG?'TAP TO CONTINUE':'PRESS P TO CONTINUE',LW/2,350,14,C.cyan,'c')}}
function drawEnding(t){vt('SYSTEM RESTORED',LW/2,110,40,C.yellow,'c');ENDING.forEach((l,i)=>{const sh=Math.floor(stT*24)-ENDING.slice(0,i).join('').length;if(sh>0)vt(l.slice(0,sh),LW/2,210+i*44,20,i<3?C.cyan:C.red,'c')});vt('SCORE '+G.score,LW/2,520,22,C.white,'c');if(stT>5&&Math.floor(t*2)%2)vt(BIG?'TAP TO LOOP AGAIN':'PRESS START TO LOOP AGAIN',LW/2,600,18,C.white,'c')}
function drawEntry(t){vt('NEW HIGH SCORE',LW/2,90,34,C.yellow,'c');vt(String(G.score),LW/2,150,24,C.white,'c');vt('ENTER YOUR INITIALS',LW/2,205,16,C.cyan,'c');
  for(let i=0;i<3;i++){const x=CX-90+i*90,on=i===ent.pos;vt(AB[ent.c[i]],x,300,60,on?C.pink:C.white,'c',3.4);if(on&&Math.floor(t*4)%2){B.beginPath();B.moveTo(x-22,380);B.lineTo(x+22,380);vs(C.pink,3)}
    shape([[[0,-8],[8,4],[-8,4]]],x,265,0,1,C.blue,1.6);shape([[[0,8],[8,-4],[-8,-4]]],x,405,0,1,C.blue,1.6)}
  vt('END',LW/2,460,22,C.yellow,'c');vt(BIG?'TAP ARROWS TO CHANGE, TAP END':'UP DOWN CHANGE  ENTER NEXT  OR TAP',LW/2,560,13,C.blue,'c')}

/* ---------- main loop ---------- */
const pulseBtn=$('pulseBtn');
function tick(dt){if(paused)return;stT+=dt;fxUpd(dt);
  if(st==='attract'){if(startReq){startReq=false;newGame(startAct);startAct=1}}
  else if(st==='brief'){G.brief.t+=dt;updPlayer(dt);updBullets(dt);if(G.brief.t>briefLen()+1.8||(startReq&&G.brief.t>.8))startSector();startReq=false}
  else if(st==='play'){updPlay(dt);startReq=false}
  else if(st==='clear'){updPlayer(dt);updBullets(dt);updEnemies(dt);if(stT>3.4)nextLevel();startReq=false}
  else if(st==='ending'){if(stT>12||(startReq&&stT>5)){startReq=false;G.loop++;G.level=0;startBrief()}startReq=false}
  else if(st==='over'){if(stT>3.4||(startReq&&stT>1.5)){startReq=false;if(qualifies()){ent={c:[0,0,0],pos:0};st='entry';entryKey=null}else{st='attract';stT=21}}}
  else if(st==='entry')updEntry();
  if(st!=='play')pulseReq=false}
function draw(t){B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.globalAlpha=1;B.fillStyle='#000';B.fillRect(0,0,buf.width,buf.height);
  B.globalCompositeOperation='source-over';B.globalAlpha=.55;B.drawImage(trail,0,0);B.globalAlpha=1;B.globalCompositeOperation='difference';B.fillStyle='rgb(3,3,3)';B.fillRect(0,0,buf.width,buf.height);
  B.setTransform(q,0,0,q,0,0);const sh=SH_*SH_*10;B.translate(rnd(-sh,sh),rnd(-sh,sh));B.globalCompositeOperation='lighter';B.lineCap='round';B.lineJoin='round';
  if(st==='attract')drawAttract(t);else if(st==='entry')drawEntry(t);else if(st==='ending')drawEnding(t);else{drawGame(t);drawOverlayText(t)}
  drawFx();
  TR.globalCompositeOperation='copy';TR.drawImage(buf,0,0);
  B1.globalCompositeOperation='copy';B1.drawImage(buf,0,0,b1.width,b1.height);B2.globalCompositeOperation='copy';B2.drawImage(b1,0,0,b2.width,b2.height);
  viewStep();D.globalCompositeOperation='copy';D.globalAlpha=1;D.fillStyle='#000';D.fillRect(0,0,dw,dh);D.globalCompositeOperation='source-over';blit(buf,1);D.globalCompositeOperation='lighter';blit(b1,.75);blit(b2,.65);
  D.globalAlpha=1;D.globalCompositeOperation='source-over';D.drawImage(ov,0,0);D.fillStyle=`rgba(0,0,0,${rnd(0,.05)})`;D.fillRect(0,0,dw,dh);
  if(pulseBtn){const m=G&&(st==='play'||st==='brief')?G.pulse.m:0;pulseBtn.style.setProperty('--p',m);pulseBtn.classList.toggle('ready',m>=1&&st==='play')}}
let last=performance.now();
function frame(now){const dt=Math.min(.033,(now-last)/1000);last=now;tick(dt);draw(now/1000);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.INFINITRON={SH,E,pause(v){if(G&&st!=='attract'&&st!=='entry'&&paused!==!!v)togglePause()}};
if(window.INF_DEBUG)window.__inf={get st(){return st},get G(){return G},tick,draw,IN,lem,tan,placePlayer,setReq:(a,b)=>{startReq=a;pulseReq=b},set steer(v){steer=v;touchMode=!!v},LV};
try{const SB=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.StatusBar;SB&&SB.hide()}catch(e){}
})();
