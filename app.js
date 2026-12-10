{
const {E,EQ,LV,GOALS,PROG,FAM,WARM,HERO,svg,svgA}=DATA;const PIL=DATA.PIL;const ALLP=[...PROG,...PIL.progs];
const KEY='barras-v1';
const DEF={v:1,prog:'mu1',pprog:'pil1',disc:'cal',sessions:[],active:null,goals:{},week:3,beep:true,wake:true};
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const fmtMin=s=>{const m=Math.round(s/60);return m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
const fmtD=t=>new Date(t).toLocaleDateString('es-CL',{weekday:'short',day:'numeric',month:'short'});
const DAY=864e5;
const P=id=>ALLP.find(p=>p.id===id);
const U=k=>E[k].u==='s'?'s':'rep';
const u2=k=>E[k].u==='s'?'segundos':'repeticiones';
const rng=(lo,hi,k)=>(lo===hi?lo:lo+'–'+hi)+(E[k].u==='s'?' s':'');
const rx=(n,lo,hi,k)=>`${n} × ${rng(lo,hi,k)}`;
const progName=p=>p.g==='pil'?`${PIL.cats[p.c].n} · ${LV[p.l]}`:`${GOALS[p.g].n} · ${LV[p.l]}`;
const isP=()=>S.disc==='pil';
const sesPil=s=>s.pil??(!!s.prog&&P(s.prog)?.g==='pil');
const myS=()=>S.sessions.filter(s=>sesPil(s)===isP());
const CAT=()=>isP()?PIL.cats:GOALS;
const LIST=()=>isP()?PIL.progs:PROG;
const FM=()=>isP()?PIL.fam:FAM;
const gk=p=>p.g==='pil'?p.c:p.g;
const curP=()=>P(isP()?S.pprog:S.prog);
const discSw=()=>`<div class="disc" role="group" aria-label="Calistenia o pilates"><button data-a="disc" data-d="cal" class="${isP()?'':'on'}" aria-pressed="${!isP()}">Calistenia</button><button data-a="disc" data-d="pil" class="${isP()?'on':''}" aria-pressed="${isP()}">Pilates</button></div>`;
const monday=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();

let S;
function load(){try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S={...DEF}}if(!Array.isArray(S.sessions))S.sessions=[];if(!P(S.prog))S.prog='mu1';if(!P(S.pprog))S.pprog='pil1'}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('No se pudo guardar en este dispositivo')}}
load();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

const openF=new Set();let view='hoy',pickDay=null,gTab=null,eqF='',q='',chK=null,ejMode='prog',barF='';

/* ---------- historial ---------- */
function lastFor(k){for(let i=S.sessions.length-1;i>=0;i--){const s=S.sessions[i],e=s.ex.find(x=>x.k===k&&x.sets.length);if(e)return{v:e.sets,t:s.t0}}return null}
function ready(k){const hits=[];for(let i=S.sessions.length-1;i>=0&&hits.length<2;i--){const e=S.sessions[i].ex.find(x=>x.k===k);if(e)hits.push(e)}
 return hits.length===2&&hits.every(e=>e.sets.length>=e.n&&e.sets.every(v=>v>=e.hi))}
function chainNext(k){for(const f of [...FAM,...PIL.fam]){const i=f.ks.indexOf(k),n=f.ks[i+1];if(i>=0&&n&&E[n].lv>=E[k].lv&&E[n].eq===E[k].eq)return n}return null}
function tooHard(k){for(let i=S.sessions.length-1;i>=0;i--){const e=S.sessions[i].ex.find(x=>x.k===k&&x.sets.length);if(e)return e.sets.length>=e.n&&Math.max(...e.sets)<e.lo-(E[k].u==='s'?5:1)}return false}
const upTip=k=>{const n=chainNext(k);return `Listo para subir: ${n?`pasa a ${E[n].n} o agrega 1 serie`:E[k].hard}`};
const progTag=k=>ready(k)?`<span class="up">${esc(upTip(k))}</span>`:tooHard(k)?`<span class="dn">Muy exigente: ${esc(E[k].easy)}</span>`:'';
function trainedWeeks(){let n=0;for(let wk=monday(Date.now())-7*DAY;n<60;wk-=7*DAY){if(myS().some(s=>s.t0>=wk&&s.t0<wk+7*DAY))n++;else break}return n}
function weeksOn(p){const f=S.sessions.find(s=>s.prog===p.id);return f?Math.floor((Date.now()-f.t0)/(7*DAY)):0}
function best(k){let b=null;S.sessions.forEach(s=>s.ex.forEach(e=>{if(e.k===k)e.sets.forEach(v=>{if(!b||v>b.v)b={v,t:s.t0}})}));return b}
function nextDay(p){for(let i=S.sessions.length-1;i>=0;i--){const s=S.sessions[i];if(s.prog===p.id)return (s.day+1)%p.days.length}return 0}
const sod=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const ago=t=>{const d=Math.round((sod(Date.now())-sod(t))/DAY);return d<=0?'hoy':d===1?'ayer':`hace ${d} días`};

/* ---------- sesión ---------- */
function mkEx(k,n,lo,hi,rest){const l=lastFor(k);return{k,lo,hi,rest,sets:Array.from({length:n},(_,i)=>({v:l?(l.v[i]??l.v[l.v.length-1]):lo,d:false}))}}
function start(pid,di){
 const p=P(pid),d=p.days[di];
 S.active={id:Date.now().toString(36),t0:Date.now(),prog:pid,pil:p.g==='pil',day:di,name:`${progName(p)} · ${d.n}`,warm:[],note:'',ex:d.it.map(([k,n,lo,hi,r])=>mkEx(k,n,lo,hi,r||p.rest))};
 save();pickDay=null;go('hoy');wake();
}
function startFree(){S.active={id:Date.now().toString(36),t0:Date.now(),prog:null,pil:isP(),day:0,name:isP()?'Pilates libre':'Entreno libre',warm:[],note:'',ex:[]};save();go('hoy');wake()}
async function finish(noAsk){
 const a=S.active;const done=a.ex.filter(e=>e.sets.some(s=>s.d));
 if(!done.length){if(await ask('No marcaste ninguna serie. ¿Descartar esta sesión?','Descartar',true)){S.active=null;save();stopT();unwake();go('hoy')}return}
 if(!noAsk&&!await ask(`¿Terminar y guardar? Llevas ${fmtT((Date.now()-a.t0)/1000)}.`,'Guardar'))return;
 S.sessions.push({id:a.id,t0:a.t0,t1:Date.now(),prog:a.prog,pil:sesPil(a),day:a.day,name:a.name,note:($('#note')?.value||a.note||'').slice(0,2000),ex:done.map(e=>({k:e.k,lo:e.lo,hi:e.hi,n:e.sets.length,sets:e.sets.filter(s=>s.d).map(s=>s.v)}))});
 S.active=null;save();stopT();unwake();toast('Sesión guardada');go('avance');
}
const A=()=>S.active;
const isPil=()=>{const a=A();return !!a&&sesPil(a)};
const WLst=()=>isPil()?PIL.warm:WARM;
const WTit=()=>isPil()?'Movilidad, 5 min':'Calentamiento, 8 min';
const guided=()=>!!A()&&view==='hoy'&&A().mode!=='list';
const repaint=i=>{if(guided())render();else paintEx(i)};
function order(){const o=[];A().ex.forEach((e,i)=>e.sets.forEach((s,j)=>o.push([i,j])));return o}
function nextAfter(i,j){const a=A(),o=order(),p=o.findIndex(([x,y])=>x===i&&y===j);for(let n=1;n<=o.length;n++){const [x,y]=o[(p+n+o.length)%o.length];if(!a.ex[x].sets[y].d)return{i:x,j:y}}return null}
function curSet(){const a=A(),c=a.cur;if(c&&a.ex[c.i]&&a.ex[c.i].sets[c.j]&&!a.ex[c.i].sets[c.j].d)return c;const f=order().find(([x,y])=>!a.ex[x].sets[y].d);return f?{i:f[0],j:f[1]}:null}
function step(i,j,dir){const e=A().ex[i],s=e.sets[j],st=E[e.k].u==='s'?5:1;s.v=Math.max(0,Math.min(999,s.v+dir*st));save();repaint(i)}
function markDone(i,j,force){
 const a=A(),e=a.ex[i],s=e.sets[j];s.d=force?true:!s.d;
 if(s.d){const nx=nextAfter(i,j);a.cur=nx;save();
  if(!nx){stopT();beep();toast('¡Entrenamiento completo!')}
  else startT('rest',e.rest,`Descanso · ${E[e.k].n}`,nx.i,nx.j);
 }else{save();if(T&&T.mode!=='rest'&&T.i===i&&T.j===j)stopT()}
 repaint(i);
}
function startPrep(i,j){startT('prep',5,'Prepárate',i,j);T.v=A().ex[i].sets[j].v}

/* ---------- temporizador ---------- */
let T=null,endFlash=0;
function startT(mode,sec,label,i,j){T={mode,end:Date.now()+sec*1000,dur:sec,label,i,j};endFlash=0;paintT()}
function stopT(){T=null;endFlash=0;$('#tb').hidden=true}
function paintT(){
 const tb=$('#tb');
 if(guided()){tb.hidden=true;if(T){const left=(T.end-Date.now())/1000,gt=$('#gt'),gf=$('#gf');if(gt)gt.textContent=fmtT(Math.ceil(left));if(gf)gf.style.width=Math.max(0,Math.min(100,100*(1-left/T.dur)))+'%'}return}
 if(!T){if(endFlash&&Date.now()<endFlash)return;tb.hidden=true;return}
 const left=(T.end-Date.now())/1000;
 tb.hidden=false;tb.className='tb'+(T.mode==='hold'?' hold':'');
 $('#tbl').textContent=T.label;$('#tbt').textContent=fmtT(Math.ceil(left));
 $('#tbf').style.width=Math.max(0,Math.min(100,100*(1-left/T.dur)))+'%';
}
function tick(){
 const el=$('#el');if(el&&A())el.textContent=fmtT((Date.now()-A().t0)/1000);
 if(!T){if(endFlash&&Date.now()>=endFlash){endFlash=0;$('#tb').hidden=true}return}
 if(Date.now()>=T.end){
  const t=T;T=null;
  if(t.mode==='prep'&&A()){blip();startT('hold',t.v,`Mantén · ${E[A().ex[t.i].k].n}`,t.i,t.j);if(guided())render();return}
  beep();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}
  if(t.mode==='hold'&&A()){markDone(t.i,t.j,true);return}
  if(guided()){const a=A(),e=a.ex[t.i];a.cur={i:t.i,j:t.j};save();if(e&&E[e.k].u==='s'&&!e.sets[t.j].d)startPrep(t.i,t.j);render();return}
  const tb=$('#tb');tb.hidden=false;tb.className='tb end';$('#tbl').textContent='¡A la siguiente serie!';$('#tbt').textContent='0:00';$('#tbf').style.width='100%';endFlash=Date.now()+4000;return;
 }
 paintT();
}
setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(A())wake()}});

let AC=null;
function unlock(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended')AC.resume()}catch(e){}}
function beep(){if(!S.beep||!AC)return;try{const t0=AC.currentTime;[0,.28,.56].forEach((d,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=i===2?1320:880;g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.35,t0+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.2);o.connect(g);g.connect(AC.destination);o.start(t0+d);o.stop(t0+d+.22)})}catch(e){}}
function blip(){if(!S.beep||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime;o.frequency.value=1320;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.3,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.25);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+.27)}catch(e){}}
let WL=null;
async function wake(){if(!S.wake||WL||!('wakeLock' in navigator))return;try{WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}catch(e){WL=null}}
function unwake(){try{WL&&WL.release()}catch(e){}WL=null}

/* ---------- interfaz común ---------- */
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2600)}
let dlgDone=null;
function sheet(html){const d=$('#dlg');d.innerHTML=`<div class="dbox" role="dialog" aria-modal="true">${html}</div>`;d.hidden=false;d.scrollTop=0}
function closeDlg(v){$('#dlg').hidden=true;$('#dlg').innerHTML='';const f=dlgDone;dlgDone=null;f&&f(v)}
function ask(msg,ok='Sí',danger){return new Promise(res=>{sheet(`<p style="font-size:18px;font-weight:700">${esc(msg)}</p><div class="drow"><button class="btn ghost" data-a="dno">Cancelar</button><button class="btn ${danger?'red':''}" data-a="dyes">${esc(ok)}</button></div>`);dlgDone=res})}
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')closeDlg(false)});

const IC={
 pil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.6" r="2.2"/><path d="M12 7.5v6.5M5 11l7 3 7-3M7.5 19.5 12 14l4.5 5.5M3 21.5h18"/></svg>',
 hoy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 5h18"/><path d="M12 5v4"/><circle cx="12" cy="11.5" r="2.2"/><path d="M12 14v4l-3 3M12 18l3 3M8 9l4 3 4-3"/></svg>',
 prog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
 ej:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
 avance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 aj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>'
};
function paintTabs(){
 const t=[['hoy',A()?'Entrenando':'Hoy'],['prog','Programas'],['ej','Ejercicios'],['avance','Progreso'],['aj','Ajustes']];
 $('#tabs').innerHTML=t.map(([k,n])=>`<button data-a="tab" data-v="${k}" class="${view===k?'on':''}" ${view===k?'aria-current="page"':''}>${IC[k]}<span>${n}</span>${k==='hoy'&&A()&&view!=='hoy'?'<i class="dot"></i>':''}</button>`).join('');
}
function go(v){view=v;render();window.scrollTo(0,0)}
function render(){paintTabs();const f={hoy:A()?vSession:vHoy,prog:vProg,ej:vEj,avance:vAvance,aj:vAj}[view];$('#app').innerHTML=f();if(view==='avance')drawChart()}

const HASA=new Set(Object.keys(E).filter(k=>svgA(k)!==svg(E[k].s)));
const th=(k,cls='')=>`<span class="th ${cls}" data-a="anim" data-k="${k}" role="button" aria-label="Ver movimiento de ${esc(E[k].n)}">${svg(E[k].s)}<i class="pl ${HASA.has(k)?'':'fx'}"></i></span>`;
const planList=it=>`<ul class="plan">${it.map(([k,n,lo,hi])=>`<li>${th(k,'mini')}<span><b>${E[k].n}</b><small>${rx(n,lo,hi,k)} · ${EQ[E[k].eq]}</small>${progTag(k)}</span></li>`).join('')}</ul>`;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=/android/i.test(navigator.userAgent);
const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
let BIP=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;if(view==='hoy'&&!A())render()});
window.addEventListener('appinstalled',()=>{BIP=null;toast('App instalada');if(view==='hoy'&&!A())render()});

/* ---------- vista: hoy ---------- */
let optBar=null;
const optB=()=>optBar||(P(S.prog).bars?'si':'no');
function estMin(p,d){return Math.max(10,Math.round(d.it.reduce((t,[k,n,lo,hi,r])=>t+n*((E[k].u==='s'?(lo+hi)/2:(lo+hi)/2*3.5)+(r||p.rest)),0)/60+8))}
const optSel={},optDay={},openOpt=new Set();
function options(){
 const cur=curP(),want=optB()==='si',out=[];
 Object.keys(CAT()).forEach(g=>{
  const c=LIST().filter(p=>gk(p)===g&&(isP()||p.bars===want)).sort((a,b)=>a.l-b.l);
  if(!c.length)return;
  const c2=c.filter(p=>p.id!==cur.id),def=(c2.length?c2:c).slice().sort((a,b)=>Math.abs(a.l-cur.l)-Math.abs(b.l-cur.l)||(b.l-a.l))[0];
  const p=c.find(x=>x.id===optSel[g])||def,i=optDay[p.id]??nextDay(p);
  out.push({g,p,d:p.days[i],i,c});
 });
 return out;
}
function optCard(o){
 const dup=new Set(o.c.map(x=>x.l)).size<o.c.length;
 return `<details class="opt" data-og="${o.g}" ${openOpt.has(o.g)?'open':''}><summary><span class="fs">${o.d.it.slice(0,3).map(([k])=>svg(E[k].s)).join('')}</span><span class="ft"><b>${esc(CAT()[o.g].n)} · ${LV[o.p.l]}</b><small>${esc(o.p.n)}${o.p.days.length>1?' · Rutina '+esc(o.d.n):''} · ${o.d.it.length} ejercicios · ≈ ${estMin(o.p,o.d)} min</small></span><i class="chev"></i></summary>
 <p class="olab">Nivel</p><div class="seg">${o.c.map(x=>`<button data-a="optlv" data-g="${o.g}" data-id="${x.id}" class="${x.id===o.p.id?'on':''}">${dup?esc(x.n):LV[x.l]}</button>`).join('')}</div>
 ${o.p.days.length>1?`<p class="olab">Rutina</p><div class="seg">${o.p.days.map((d,i)=>`<button data-a="optday" data-id="${o.p.id}" data-i="${i}" class="${i===o.i?'on':''}">${esc(d.n)}</button>`).join('')}</div>`:''}
 <p class="small" style="margin:10px 0 8px">${esc(o.p.d)}</p>
 ${planList(o.d.it)}<button class="btn org wide" style="margin-top:10px" data-a="start2" data-p="${o.p.id}" data-i="${o.i}">Empezar ${esc(CAT()[o.g].n)} · ${LV[o.p.l]}</button></details>`;
}
function weekInfo(){const m=monday(Date.now());const ss=myS().filter(s=>s.t0>=m);return{ss,days:[0,1,2,3,4,5,6].map(i=>ss.some(s=>sameDay(s.t0,m+i*DAY+3600e3*12))),secs:ss.reduce((a,s)=>a+(s.t1-s.t0)/1000,0)}}
function vHoy(){
 const p=curP(),di=pickDay??nextDay(p),d=p.days[di],w=weekInfo(),last=myS()[myS().length-1];
 const today=(new Date().getDay()+6)%7;
 return `<header class="top"><div class="wrap">${discSw()}<p class="eye">Tu programa: ${progName(p)} · ${esc(p.n)}</p><h1>${isP()?'Pilates de hoy':'Hoy toca'}: ${esc(d.n)}</h1><p>${d.it.length} ejercicios · descanso base ${fmtT(p.rest)}${isP()?' · '+[...new Set(d.it.map(([k])=>EQ[E[k].eq]))].join(', ').toLowerCase():''}</p>${isP()?PIL.hero:HERO}</div></header>
 <div class="wrap pad stack">
 ${isIOS&&!standalone?`<div class="hint"><b>Instálala en tu iPhone</b>En Safari toca Compartir y luego "Agregar a inicio". Así se abre a pantalla completa y funciona sin internet.</div>`:''}
 ${isAndroid&&!standalone?`<div class="hint"><b>Instálala en tu Android</b>${BIP?`Tócala para dejarla en tu pantalla de inicio. Se abre a pantalla completa y funciona sin internet.<button class="btn wide" style="margin-top:10px" data-a="install">Instalar app</button>`:'En Chrome toca el menú ⋮ y luego "Instalar app" o "Agregar a pantalla principal". Así se abre a pantalla completa y funciona sin internet.'}</div>`:''}
 <div><div class="week">${['L','M','M','J','V','S','D'].map((n,i)=>`<div class="${w.days[i]?'on':''} ${i===today?'today':''}">${n}<b>${w.days[i]?'✓':'·'}</b></div>`).join('')}</div>
 <p class="small mute" style="margin-top:6px">${w.ss.length} de ${S.week} sesiones de ${isP()?'pilates':'calistenia'} esta semana${w.secs?` · ${fmtMin(w.secs)} entrenados`:''}</p></div>
 ${p.days.length>1?`<div class="seg" role="group" aria-label="Rutina">${p.days.map((x,i)=>`<button data-a="pick" data-i="${i}" class="${i===di?'on':''}">${esc(x.n)}</button>`).join('')}</div>`:''}
 ${trainedWeeks()>=6&&trainedWeeks()%6===0?`<div class="hint"><b>Semana de descarga sugerida</b>Llevas ${trainedWeeks()} semanas seguidas. Esta semana haz cerca de la mitad de las series, con la misma técnica, para recuperarte y seguir progresando.</div>`:''}
 ${planList(d.it)}
 <p class="small mute">Haz cada serie terminando a 1 o 2 repeticiones del fallo. Cuando completes el tope del rango en todas las series dos sesiones seguidas, la app te avisa para subir.</p>
 <button class="btn org wide big" data-a="start" data-i="${di}">${isP()?'Empezar sesión de pilates':'Empezar entrenamiento'}</button>
 <h2 style="margin-top:10px">Otras opciones para hoy</h2>
 ${isP()?'':`<div class="seg" role="group" aria-label="Equipo">${[['si','Con barras'],['no','Sin barras']].map(([k,n])=>`<button data-a="optb" data-b="${k}" class="${optB()===k?'on':''}">${n}</button>`).join('')}</div>`}
 <div class="stack">${options().map(optCard).join('')}</div>
 <button class="btn ghost wide" data-a="free">${isP()?'Pilates libre':'Entreno libre'} (eliges los ejercicios)</button>
 ${last?`<div class="card soft"><p class="small mute">Última sesión · ${ago(last.t0)}</p><h3 style="margin-top:4px">${esc(last.name)}</h3><p class="small">${fmtMin((last.t1-last.t0)/1000)} · ${last.ex.reduce((a,e)=>a+e.sets.length,0)} series</p></div>`:`<div class="card soft"><h3>Tu primera sesión${isP()?' de pilates':''}</h3><p class="small mute" style="margin-top:4px">Cada serie que marques queda guardada en este teléfono. La próxima vez verás lo que hiciste y la app te avisará cuándo subir de nivel.</p></div>`}
 </div>`;
}

/* ---------- vista: sesión activa ---------- */
function exCard(e,i){
 const x=E[e.k],l=lastFor(e.k),u=U(e.k),ok=e.sets.length&&e.sets.every(s=>s.d);
 return `<article class="ex ${ok?'ok':''}" id="ex${i}">
 <div class="exh"><button class="thumb" data-a="info" data-k="${e.k}" aria-label="Ver ${esc(x.n)}">${svg(x.s)}</button>
 <div><h3>${esc(x.n)}</h3><div class="rx">${rng(e.lo,e.hi,e.k)} <small>· descanso ${fmtT(e.rest)}</small></div>
 <p class="last">${l?`Última vez: ${l.v.join(' · ')} ${u}`:'Primera vez'}</p>${progTag(e.k)}</div>
 <button class="x" data-a="rmex" data-i="${i}" aria-label="Quitar ejercicio">×</button></div>
 <p class="cue">${esc(x.cue)}</p>
 <div class="sets">${e.sets.map((s,j)=>`<div class="set ${s.d?'ok':''}"><span class="sn">${j+1}</span><button class="st" data-a="dec" data-i="${i}" data-j="${j}" aria-label="Menos">−</button><span class="sv">${s.v}<small>${u}</small></span><button class="st" data-a="inc" data-i="${i}" data-j="${j}" aria-label="Más">+</button><span class="acts">${u==='s'&&!s.d?`<button class="ck go" data-a="hold" data-i="${i}" data-j="${j}">Iniciar</button><button class="ck sq" data-a="done" data-i="${i}" data-j="${j}" aria-label="Marcar hecha">✓</button>`:`<button class="ck" data-a="done" data-i="${i}" data-j="${j}">${s.d?'✓ Hecha':'Hecha'}</button>`}</span></div>`).join('')}</div>
 <div class="exf"><button data-a="addset" data-i="${i}">+ Serie</button><button data-a="delset" data-i="${i}">− Serie</button></div></article>`;
}
function paintEx(i){const el=$('#ex'+i);if(el)el.outerHTML=exCard(A().ex[i],i)}
function vSession(){
 const a=A(),g=a.mode!=='list';
 return `<header class="top act"><div class="wrap"><div class="nm">${esc(a.name)}</div><b class="el" id="el">${fmtT((Date.now()-a.t0)/1000)}</b><button class="btn sm" data-a="finish">Terminar</button></div></header>
 <div class="wrap pad stack">
 <div class="seg" role="group" aria-label="Modo"><button data-a="mode" data-m="guide" class="${g?'on':''}">Guiado</button><button data-a="mode" data-m="list" class="${g?'':'on'}">Ver lista completa</button></div>
 ${g?vGuide():vList()}</div>`;
}
function vList(){
 const a=A();
 return `<details class="warm"><summary>${WTit()} <span class="small mute" id="wc">${a.warm.length} de ${WLst().length}</span></summary>${WLst().map((w,i)=>`<label class="chk"><input type="checkbox" data-w="${i}" ${a.warm.includes(i)?'checked':''}> ${esc(w)}</label>`).join('')}<div style="height:8px"></div></details>
 <div class="stack" id="exs">${a.ex.map(exCard).join('')||'<p class="empty">Agrega tu primer ejercicio.</p>'}</div>
 <button class="btn ghost wide" data-a="addex">+ Agregar ejercicio</button>
 <label class="f">Notas de la sesión<textarea id="note" placeholder="Cómo te sentiste, molestias, qué cambiar…">${esc(a.note)}</textarea></label>
 <button class="btn org wide big" data-a="finish">Terminar y guardar</button>
 <p style="text-align:center"><button class="link" data-a="discard">Descartar sesión</button></p>`;
}
function vGuide(){
 const a=A(),o=order(),dn=o.filter(([i,j])=>a.ex[i].sets[j].d).length;
 const bar=`<div class="gprog" aria-label="Progreso de la sesión"><i style="width:${o.length?dn/o.length*100:0}%"></i></div><p class="small mute" style="margin-top:-6px">${dn} de ${o.length} series</p>`;
 if(!a.ex.length)return `<p class="empty">Esta sesión no tiene ejercicios.</p><button class="btn org wide big" data-a="addex">+ Agregar ejercicio</button>`;
 if(!a.warmOk)return `${bar}<section class="g"><p class="glab">Antes de empezar</p><h1 class="gname">${WTit()}</h1><div>${WLst().map((w,i)=>`<label class="chk"><input type="checkbox" data-w="${i}" ${a.warm.includes(i)?'checked':''}> ${esc(w)}</label>`).join('')}</div>
 <button class="btn org wide big" data-a="warmok">Listo, empezar</button><p style="text-align:center"><button class="link" data-a="warmok">Saltar calentamiento</button></p></section>`;
 if(T&&T.mode==='rest'&&a.ex[T.i]){
  const e=a.ex[T.i],x=E[e.k],s=e.sets[T.j],left=(T.end-Date.now())/1000;
  return `${bar}<section class="g"><p class="glab">Descanso</p><div class="gtime" id="gt">${fmtT(Math.ceil(left))}</div><div class="gbar"><i id="gf"></i></div>
  <div class="g3"><button class="btn ghost" data-a="tminus">−15 s</button><button class="btn ghost" data-a="tplus">+15 s</button><button class="btn" data-a="tskip">Saltar</button></div>
  <p class="glab" style="color:var(--mute);margin-top:6px">Lo que viene</p><div class="gart sm">${svgA(e.k)}</div><h2 style="text-align:center">${esc(x.n)}</h2><p style="text-align:center;font-weight:800">Serie ${T.j+1} de ${e.sets.length} · ${s.v} ${u2(e.k)}</p>
  <p class="small mute">${esc(x.cue)}</p></section>`;
 }
 if(T&&(T.mode==='hold'||T.mode==='prep')&&a.ex[T.i]){
  const e=a.ex[T.i],x=E[e.k],pr=T.mode==='prep';
  return `${bar}<section class="g"><p class="glab">${pr?'Prepárate':'¡Mantén!'}</p><h1 class="gname">${esc(x.n)}</h1><div class="gart sm">${svgA(e.k)}</div>
  <div class="gtime ${pr?'':'hot'}" id="gt">${fmtT(Math.ceil((T.end-Date.now())/1000))}</div><div class="gbar"><i id="gf"></i></div>
  <p class="small mute" style="text-align:center">Serie ${T.j+1} de ${e.sets.length}${pr?` · luego ${e.sets[T.j].v} s`:''}</p>
  ${pr?`<button class="btn org wide big" data-a="hnow">Empezar ya</button>`:`<button class="btn wide big" data-a="hstop">Terminar ya</button>`}<p style="text-align:center"><button class="link" data-a="hcancel">Cancelar</button></p></section>`;
 }
 const c=curSet();
 if(!c){const reps=a.ex.reduce((t,e)=>t+e.sets.reduce((q,s)=>q+(E[e.k].u==='s'?0:s.v),0),0);
  return `${bar}<section class="g"><p class="glab">¡Bien hecho!</p><h1 class="gname">Entrenamiento completo</h1>
  <div class="stats"><div class="stat"><b>${fmtT((Date.now()-a.t0)/1000)}</b><span>tiempo total</span></div><div class="stat"><b>${o.length}</b><span>series</span></div><div class="stat"><b>${a.ex.length}</b><span>ejercicios</span></div><div class="stat"><b>${reps}</b><span>repeticiones</span></div></div>
  <label class="f">Notas de la sesión<textarea id="note" placeholder="Cómo te sentiste, molestias, qué cambiar…">${esc(a.note)}</textarea></label>
  <button class="btn org wide big" data-a="save">Guardar entrenamiento</button><button class="btn ghost wide" data-a="addex">+ Agregar otro ejercicio</button></section>`;}
 const e=a.ex[c.i],x=E[e.k],s=e.sets[c.j],u=U(e.k),l=lastFor(e.k);
 return `${bar}<section class="g">
 <p class="gpos">Ejercicio ${c.i+1} de ${a.ex.length} · Serie ${c.j+1} de ${e.sets.length}</p>
 <button class="gart" data-a="info" data-k="${e.k}" aria-label="Ver técnica de ${esc(x.n)}">${svgA(e.k)}</button>
 <h1 class="gname">${esc(x.n)}</h1>
 <div class="gdots">${e.sets.map((q,j)=>`<i class="${q.d?'ok':j===c.j?'cur':''}"></i>`).join('')}</div>
 <div class="gval"><button class="st" data-a="dec" data-i="${c.i}" data-j="${c.j}" aria-label="Menos">−</button><div><b>${s.v}</b><small>${u==='s'?'segundos':'repeticiones'}</small></div><button class="st" data-a="inc" data-i="${c.i}" data-j="${c.j}" aria-label="Más">+</button></div>
 <p class="small mute" style="text-align:center">Objetivo ${rng(e.lo,e.hi,e.k)}${u==='s'?' con esfuerzo alto':', terminando a 1–2 del fallo'} · descanso ${fmtT(e.rest)}${l?` · última vez ${l.v.join(' · ')}`:''}</p>
 ${progTag(e.k)?`<p style="text-align:center">${progTag(e.k)}</p>`:''}
 <p class="cue" style="text-align:center">${esc(x.cue)}</p>
 ${u==='s'?`<button class="btn org wide big" data-a="hold" data-i="${c.i}" data-j="${c.j}">Empezar · ${s.v} s</button>`:`<button class="btn org wide big" data-a="done" data-i="${c.i}" data-j="${c.j}">✓ Serie hecha</button>`}
 <div class="g3"><button class="btn ghost sm" data-a="gmove" data-d="-1">‹ Anterior</button><button class="btn ghost sm" data-a="gskip" data-i="${c.i}" data-j="${c.j}">Saltar serie</button><button class="btn ghost sm" data-a="gmove" data-d="1">Siguiente ›</button></div>
 </section>`;
}
function addExSheet(){
 sheet(`<h2>Agregar ejercicio</h2><input class="search" id="aq" placeholder="Buscar…" style="margin-top:12px"><div class="pick" id="al">${pickList('')}</div><div class="drow"><button class="btn ghost" data-a="dno">Cerrar</button></div>`);
 $('#aq').addEventListener('input',e=>$('#al').innerHTML=pickList(e.target.value));
}
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const pickList=f=>Object.entries(E).filter(([k,x])=>!f||norm(x.n+' '+x.m).includes(norm(f))).sort((a,b)=>(!!b[1].pil===isPil())-(!!a[1].pil===isPil())).map(([k,x])=>`<button data-a="addk" data-k="${k}"><span>${svg(x.s)}</span><span><b>${esc(x.n)}</b><small>${EQ[x.eq]} · ${LV[x.lv]} · ${esc(x.m)}</small></span></button>`).join('');

/* ---------- vista: programas ---------- */
const TIPS={gen:'Si una variante te queda muy difícil, usa la versión más fácil que aparece en la ficha del ejercicio. Lo importante es la constancia.',pier:'Controla la bajada y que la rodilla siga la dirección de la punta del pie. A una pierna, sujétate de la barra baja si lo necesitas.',core:'Mantén la zona lumbar controlada: si se arquea, acorta el tiempo o usa la variante más fácil.',exp:'Haz los ejercicios en circuito: uno tras otro con el descanso indicado y repite la vuelta según las series.',hab:'Las habilidades se entrenan frescas: al inicio de la sesión, con buena técnica y sin llegar al fallo.',mu:'Haz la técnica al inicio de la sesión, cuando estás fresco. Si te duelen codos, hombros o muñecas, vuelve al nivel anterior.',fz:'Descansa de 2 a 3 minutos entre series. Cuando completes todas las series en el máximo de repeticiones, pasa a la variante más difícil.',hp:'Termina cada serie a 1 o 2 repeticiones del fallo y baja en 3 segundos. Para ganar músculo también importan comer suficiente proteína y dormir bien.'};
function vProg(){
 const cp=curP(),g=gTab&&CAT()[gTab]?gTab:gk(cp),list=LIST().filter(p=>gk(p)===g&&(isP()||!barF||(barF==='si')===p.bars));
 return `<header class="top"><div class="wrap">${discSw()}<h1>Programas${isP()?' de pilates':''}</h1><p>${isP()?`${PIL.progs.length} programas de pilates en ${Object.keys(PIL.cats).length} tipos, de básico a avanzado. Con alfombra, pelota y elásticos.`:`${PROG.length} programas en ${Object.keys(GOALS).length} objetivos, de básico a avanzado. Con barras o en casa, sin pesas.`}</p></div></header>
 <div class="wrap pad stack">
 <div class="seg">${Object.entries(CAT()).map(([k,x])=>`<button data-a="gtab" data-g="${k}" class="${k===g?'on':''}">${x.n}</button>`).join('')}</div>
 ${isP()?'':`<div class="seg" role="group" aria-label="Equipo">${[['','Todos'],['si','Con barras'],['no','Sin barras']].map(([k,n])=>`<button data-a="barf" data-b="${k}" class="${barF===k?'on':''}">${n}</button>`).join('')}</div>`}
 <p>${esc(CAT()[g].d)}</p>
 ${list.length?'':`<p class="empty">No hay programas ${barF==='no'?'sin barras':'con barras'} en este objetivo. Prueba con otro objetivo.</p>`}
 ${list.map(p=>{const cur=p.id===cp.id;return `<article class="pc ${cur?'cur':''}"><span class="lvl">${LV[p.l]}${cur?' · actual':''}</span> ${isP()?eqTags(p):`<span class="eqb ${p.bars?'':'nb'}">${p.bars?'Con barras':'Sin barras'}</span>`}<h2>${esc(p.n)}</h2><p style="margin-top:6px">${esc(p.d)}</p><p class="small mute" style="margin-top:6px">${esc(p.wk)} · descanso ${fmtT(p.rest)}</p>
 <details ${cur?'open':''}><summary>Ver rutinas (${p.days.length})</summary>${p.days.map(d=>`<h4>${esc(d.n)}</h4>${planList(d.it)}`).join('')}<div class="goalb"><b>Pasas al siguiente nivel con:</b><ul>${p.goal.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details>
 <div style="margin-top:12px">${cur?`<button class="btn ghost wide" data-a="tab" data-v="hoy">Ir a la sesión de hoy</button>`:`<button class="btn wide" data-a="use" data-id="${p.id}">Usar este programa</button>`}</div></article>`}).join('')}
 ${sciCard()}
 <div class="card soft"><b>Consejo</b><p class="small" style="margin-top:4px">${esc(isP()?PIL.cats[g].tip:TIPS[g])}</p></div>
 </div>`;
}


/* ---------- pilates ---------- */
const openP=new Set();
function eqTags(p){return [...new Set(p.days.flatMap(d=>d.it.map(([k])=>E[k].eq)))].filter(e=>PIL.eq.includes(e)).map(e=>`<span class="eqb nb">${EQ[e]}</span>`).join(' ')}


/* ---------- base científica ---------- */
const REF={
 acsm26:['American College of Sports Medicine (2026). Posición actualizada sobre entrenamiento de fuerza para adultos sanos (reemplaza la de 2009).','https://acsm.org/resistance-training-guideline/'],
 acsm:['American College of Sports Medicine (2009). Progression models in resistance training for healthy adults. Med Sci Sports Exerc 41(3):687-708.','https://pubmed.ncbi.nlm.nih.gov/19204579/'],
 vol:['Schoenfeld, Ogborn y Krieger (2017). Dose-response relationship between weekly resistance training volume and increases in muscle mass. J Sports Sci 35(11):1073-1082.','https://pubmed.ncbi.nlm.nih.gov/27433992/'],
 freq:['Schoenfeld, Ogborn y Krieger (2016). Effects of resistance training frequency on measures of muscle hypertrophy. Sports Med 46(11):1689-1697.','https://pubmed.ncbi.nlm.nih.gov/27102172/'],
 load:['Schoenfeld, Grgic, Ogborn y Krieger (2017). Strength and hypertrophy adaptations between low- vs. high-load resistance training. J Strength Cond Res 31(12):3508-3523.','https://pubmed.ncbi.nlm.nih.gov/28834797/'],
 rest:['Singer y col. (2024). Give it a rest: inter-set rest interval duration and muscle hypertrophy. Front Sports Act Living 6:1429789.','https://pubmed.ncbi.nlm.nih.gov/39205815/'],
 push:['Kikuchi y Nakazato (2017). Low-load bench press and push-up induce similar muscle hypertrophy and strength gain. J Exerc Sci Fit 15(1):37-42.','https://pubmed.ncbi.nlm.nih.gov/29541130/'],
 iso:['Oranchuk y col. (2019). Isometric training and long-term adaptations: effects of muscle length, intensity, and intent. Scand J Med Sci Sports 29(4):484-503.','https://pubmed.ncbi.nlm.nih.gov/30580468/'],
 tend:['Bohm, Mersmann y Arampatzis (2015). Human tendon adaptation in response to mechanical loading. Sports Med Open 1:7.','https://pubmed.ncbi.nlm.nih.gov/27747846/'],
 grip:['Leong y col. (2015). Prognostic value of grip strength: findings from the PURE study. Lancet 386:266-273.','https://pubmed.ncbi.nlm.nih.gov/25982160/'],
 finger:['Medernach, Kleinöder y Lötzerich (2015). Fingerboard in competitive bouldering: training effects on grip strength and endurance. J Strength Cond Res 29(8):2286-2295.','https://pubmed.ncbi.nlm.nih.gov/26203738/'],
 deload:['Bell y col. (2023). Integrating deloading into strength and physique sports training programmes: an international Delphi consensus. Sports Med Open 9:87.','https://pubmed.ncbi.nlm.nih.gov/37730925/'],
 pil:['Kloubec (2010). Pilates for improvement of muscle endurance, flexibility, balance, and posture. J Strength Cond Res 24(3):661-667.','https://pubmed.ncbi.nlm.nih.gov/20145572/']
};
const SCI_CAL=[
 ['Repeticiones y cargas','Con tu peso corporal ganas fuerza y músculo si cada serie termina cerca del fallo, sin necesidad de llegar a él. Con cargas bajas o altas el músculo crece de forma parecida si el esfuerzo es alto, y la flexión funciona como un press de banca liviano.',['load','push','acsm26']],
 ['Series por semana','Más series semanales dan más músculo, de forma gradual. Por eso las rutinas de hipertrofia intermedias y avanzadas suman unas 10 a 20 series por grupo muscular a la semana; las básicas parten con menos.',['vol']],
 ['Frecuencia','Entrenar cada músculo al menos 2 veces por semana da mejores resultados que 1, y la constancia pesa más que un programa complicado. Por eso las rutinas son de cuerpo completo o alternan A y B, 3 días o más.',['freq','acsm26']],
 ['Descansos','Para hipertrofia conviene descansar más de 60 s; sobre 90 s no se ve un beneficio claro. Para fuerza, 2 a 3 minutos o más en los ejercicios difíciles.',['rest','acsm']],
 ['Cuándo subir','Doble progresión: cuando completas el tope del rango en todas las series dos sesiones seguidas, pasas a la variante más difícil o agregas una serie. Equivale a subir la carga entre 2 y 10 %, como recomienda el ACSM.',['acsm']],
 ['Cuándo cambiar de nivel','Tendones y articulaciones se adaptan más lento que el músculo (12 semanas o más con cargas altas). Por eso se recomienda al menos 6 semanas por nivel, además de cumplir las metas.',['tend']],
 ['Isometría','Las isometrías aumentan fuerza y músculo. En posiciones de músculo largo dan más hipertrofia y se transfieren mejor al movimiento, y un esfuerzo alto (sobre 70 %) adapta los tendones. Por eso cada rutina incluye una pausa en el punto más difícil.',['iso']],
 ['Dedos y agarre','La fuerza de agarre se asocia a mejor salud a largo plazo, y los colgados en barra o tabla mejoran la fuerza y resistencia de los dedos en pocas semanas. Por eso cada rutina termina con un ejercicio de agarre.',['grip','finger']],
 ['Descarga','Cada 4 a 8 semanas conviene una semana con menos volumen para recuperarse. Es una práctica recomendada por consenso de entrenadores, aunque aún hay poca investigación.',['deload']]
];
const SCI_PIL=[
 ['Qué mejora','En un ensayo de 12 semanas, 2 clases de 1 hora por semana, el pilates mejoró la resistencia muscular y la flexibilidad; no cambió la postura ni el equilibrio.',['pil']],
 ['Cuándo subir','Primero control y técnica: sube cuando completes el tope de repeticiones con buena forma en todas las series dos sesiones seguidas.',['acsm']],
 ['Posiciones sostenidas','Los ejercicios mantenidos (los cien, planchas, natación) son trabajo isométrico: aumenta el tiempo antes de pasar a una versión más difícil.',['iso']],
 ['Descarga','Cada 4 a 8 semanas, una semana con menos series ayuda a recuperarse.',['deload']]
];
function sciCard(){
 const L=isP()?SCI_PIL:SCI_CAL,used=[...new Set(L.flatMap(x=>x[2]))];
 return `<details class="card sci"><summary><b>¿En qué se basan estas rutinas?</b></summary>
 ${L.map(([t,txt,r])=>`<h4>${t}</h4><p>${txt} <span class="mute">[${r.map(k=>used.indexOf(k)+1).join(', ')}]</span></p>`).join('')}
 <h4>Referencias</h4><ol>${used.map(k=>`<li><a href="${REF[k][1]}" target="_blank" rel="noopener">${esc(REF[k][0])}</a></li>`).join('')}</ol>
 <p class="small mute" style="margin-top:10px">Las rutinas aplican estos principios generales; no son un programa probado tal cual en un estudio. Si tienes dolor o una lesión, consulta a un profesional de la salud.</p></details>`;
}

/* ---------- vista: ejercicios ---------- */
function vEj(){
 return `<header class="top"><div class="wrap">${discSw()}<h1>Ejercicios${isP()?' de pilates':''}</h1><p>${Object.values(E).filter(x=>!!x.pil===isP()).length} ejercicios en ${FM().length} progresiones. Toca uno para ver la técnica, cómo hacerlo más fácil o más difícil, y tus récords.</p></div></header>
 <div class="wrap pad stack">
 <div class="seg"><button data-a="ejm" data-m="prog" class="${ejMode==='prog'?'on':''}">Progresiones</button><button data-a="ejm" data-m="all" class="${ejMode==='all'?'on':''}">Todos los ejercicios</button></div>
 ${ejMode==='prog'?`<p class="small mute">Toca una progresión para desplegarla. Toca la imagen para ver el movimiento y el nombre para ver la técnica.</p>`+FM().map((f,fi)=>`<details class="fam" data-f="${isP()?'p':''}${fi}" ${openF.has((isP()?'p':'')+fi)?'open':''}><summary><span class="fs">${f.ks.slice(0,4).map(k=>svg(E[k].s)).join('')}</span><span class="ft"><b>${esc(f.n)}</b><small>${f.ks.length} pasos · ${esc(f.d)}</small></span><i class="chev"></i></summary><ol class="prg">${f.ks.map((k,i)=>`<li><span class="pn">${i+1}</span>${th(k,'mini')}<button data-a="info" data-k="${k}"><b>${esc(E[k].n)}</b><small>${LV[E[k].lv]} · ${EQ[E[k].eq]}</small></button></li>`).join('')}</ol></details>`).join(''):`
 <input class="search" id="q" placeholder="Buscar por nombre o músculo…" value="${esc(q)}">
 <div class="seg">${[['','Todos'],...Object.entries(EQ).filter(([k])=>PIL.eq.includes(k)===isP())].map(([k,n])=>`<button data-a="eqf" data-e="${k}" class="${eqF===k?'on':''}">${n}</button>`).join('')}</div>
 <div class="grid" id="eg">${ejGrid()}</div>`}</div>`;
}
function ejGrid(){const r=Object.entries(E).filter(([k,x])=>!!x.pil===isP()&&(!eqF||x.eq===eqF)&&(!q||norm(x.n+' '+x.m).includes(norm(q)))).sort((a,b)=>a[1].lv-b[1].lv);
 return r.map(([k,x])=>`<div class="ec">${th(k)}<button data-a="info" data-k="${k}"><b>${esc(x.n)}</b><small>${EQ[x.eq]} · ${LV[x.lv]}</small></button></div>`).join('')||'<p class="empty">Sin resultados.</p>'}
function infoSheet(k){
 const x=E[k],b=best(k),l=lastFor(k),u=U(k);
 sheet(`<div class="big" data-a="pause">${svgA(k)}</div>${HASA.has(k)?'<p class="small mute" style="text-align:center;margin-top:6px">Toca la imagen para pausar o seguir el movimiento.</p>':'<p class="small mute" style="text-align:center;margin-top:6px">Postura fija: mantén esta posición.</p>'}<h2 style="margin-top:14px">${esc(x.n)}</h2><p class="small mute" style="margin-top:4px">${EQ[x.eq]} · ${LV[x.lv]} · ${esc(x.m)}</p>
 <p style="margin-top:12px">${esc(x.cue)}</p>
 <div class="goalb"><p><b>Más fácil:</b> ${esc(x.easy)}</p><p style="margin-top:6px"><b>Más difícil:</b> ${esc(x.hard)}</p></div>
 ${[...FAM,...PIL.fam].filter(f=>f.ks.includes(k)).map(f=>`<p style="margin-top:14px"><b>Progresión: ${esc(f.n)}</b> <span class="small mute">· paso ${f.ks.indexOf(k)+1} de ${f.ks.length}</span></p><div class="chs">${f.ks.map((kk,i)=>`<button data-a="info" data-k="${kk}" class="${kk===k?'on':''}"><span class="pn">${i+1}</span>${svg(E[kk].s)}<small>${esc(E[kk].n)}</small></button>`).join('')}</div>`).join('')}
 ${b?`<p style="margin-top:12px"><b>Tu récord:</b> ${b.v} ${u} (${fmtD(b.t)})${l?` · <b>Última vez:</b> ${l.v.join(' · ')} ${u}`:''}</p>`:''}
 <p class="small mute" style="margin-top:12px">¿Quieres verlo en movimiento? Busca "${esc(x.n)} ${x.pil?'pilates':'calistenia'}" en YouTube.</p>
 <div class="drow"><button class="btn ghost" data-a="dno">Cerrar</button></div>`);
 setTimeout(()=>document.querySelectorAll('.chs .on').forEach(b=>{const c=b.parentElement;c.scrollLeft=b.offsetLeft-c.clientWidth/2+b.clientWidth/2}),30);
}

/* ---------- vista: progreso ---------- */
function vAvance(){
 const ss=myS(),w=weekInfo(),m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);
 const monthSecs=ss.filter(s=>s.t0>=m0.getTime()).reduce((a,s)=>a+(s.t1-s.t0)/1000,0);
 let streak=0;for(let wk=monday(Date.now());;wk-=7*DAY){const n=ss.filter(s=>s.t0>=wk&&s.t0<wk+7*DAY).length;if(n)streak++;else if(wk!==monday(Date.now()))break;if(streak>520)break}
 const weeks=[...Array(8)].map((_,i)=>{const m=monday(Date.now())-(7-i)*7*DAY;const n=ss.filter(s=>s.t0>=m&&s.t0<m+7*DAY).length;return{m,n}});
 const mx=Math.max(S.week,...weeks.map(x=>x.n));
 const ks=[...new Set(ss.flatMap(s=>s.ex.map(e=>e.k)))];
 if(!ks.includes(chK))chK=ks.includes('pull')?'pull':ks[0]||null;
 const p=curP(),gd=p.goal.map((g,i)=>!!S.goals[p.id+'-'+i]),all=gd.every(Boolean),nx=p.next!==undefined?P(p.next):LIST().find(x=>gk(x)===gk(p)&&x.l===p.l+1);
 return `<header class="top"><div class="wrap">${discSw()}<h1>Tu progreso${isP()?' en pilates':''}</h1><p>${ss.length?`${ss.length} ${ss.length===1?'sesión':'sesiones'} de ${isP()?'pilates':'calistenia'} desde ${fmtD(ss[0].t0)}.`:`Aquí verás tus sesiones de ${isP()?'pilates':'calistenia'}, récords y tiempos.`}</p></div></header>
 <div class="wrap pad stack">
 <div class="stats"><div class="stat"><b>${w.ss.length}/${S.week}</b><span>sesiones esta semana</span></div><div class="stat"><b>${streak}</b><span>semanas seguidas</span></div><div class="stat"><b>${fmtMin(monthSecs)}</b><span>entrenados este mes</span></div><div class="stat"><b>${ss.length}</b><span>sesiones en total</span></div></div>
 <div class="card"><h3>Sesiones por semana</h3><div class="bars" style="margin-top:12px">${weeks.map(x=>`<div><em>${x.n||''}</em><i class="${x.n<S.week?'lo':''}" style="height:${x.n/mx*100}%"></i><small>${new Date(x.m).getDate()}/${new Date(x.m).getMonth()+1}</small></div>`).join('')}</div><p class="small mute" style="margin-top:8px">En naranja, las semanas en que cumpliste tu meta de ${S.week}.</p></div>
 <div class="card"><h3>Evolución por ejercicio</h3>${ks.length?`<select id="chsel" style="margin-top:10px" aria-label="Ejercicio">${ks.map(k=>`<option value="${k}" ${k===chK?'selected':''}>${esc(E[k]?.n||k)}</option>`).join('')}</select><p class="small mute" id="chinfo" style="margin-top:8px"></p><div class="fig" id="fig"><svg id="ch"></svg></div>`:'<p class="empty">Completa una sesión para ver tu evolución.</p>'}</div>
 ${ks.length?`<div class="card"><h3>Récords</h3><div class="rec" style="margin-top:10px">${ks.filter(k=>E[k]).map(k=>{const b=best(k);return `<span>${esc(E[k].n)}</span><span>${b.v} ${U(k)}</span>`}).join('')}</div></div>`:''}
 <div class="card"><h3>Metas de ${esc(progName(p))}</h3><p class="small mute" style="margin-top:4px">Márcalas cuando las logres en una prueba. Llevas ${weeksOn(p)} ${weeksOn(p)===1?'semana':'semanas'} en este nivel.</p>${p.goal.map((g,i)=>`<label class="chk"><input type="checkbox" data-goal="${p.id}-${i}" ${gd[i]?'checked':''}> ${esc(g)}</label>`).join('')}
 ${all&&nx&&weeksOn(p)<6?`<p class="small" style="margin-top:10px">¡Cumpliste las metas! Lo recomendado es llevar al menos 6 semanas por nivel antes de subir: tendones y articulaciones se adaptan más lento que el músculo.</p>`:''}${all&&nx?`<button class="btn org wide" style="margin-top:10px" data-a="use" data-id="${nx.id}">Pasar a ${esc(progName(nx))}</button>`:''}</div>
 <div class="card"><h3>Historial</h3><div class="hist">${ss.length?ss.slice().reverse().map(s=>`<details><summary><span>${esc(s.name)}<small>${fmtD(s.t0)} · ${s.ex.reduce((a,e)=>a+e.sets.length,0)} series</small></span><em>${fmtMin((s.t1-s.t0)/1000)}</em></summary><ul>${s.ex.map(e=>`<li>${esc(E[e.k]?.n||e.k)}: ${e.sets.join(' · ')} ${E[e.k]?U(e.k):''}</li>`).join('')}</ul>${s.note?`<p class="small" style="margin-bottom:8px">${esc(s.note)}</p>`:''}<button class="link" data-a="delses" data-id="${esc(s.id)}">Borrar esta sesión</button></details>`).join(''):'<p class="empty">Aún no hay sesiones.</p>'}</div></div>
 </div>`;
}
let ro=null;
function drawChart(){
 const s=$('#ch');if(ro){ro.disconnect();ro=null}if(!s||!chK)return;
 const pts=S.sessions.filter(x=>x.ex.some(e=>e.k===chK&&e.sets.length)).map(x=>({t:x.t0,v:Math.max(...x.ex.filter(e=>e.k===chK).flatMap(e=>e.sets))})).slice(-30);
 const b=best(chK),u=U(chK);$('#chinfo').textContent=`Mejor serie de cada sesión. Récord: ${b?b.v+' '+u:'—'}.`;
 const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W)return;
  const L=34,R=12,Tp=14,Bt=26,mx=Math.max(...pts.map(p=>p.v),1),mn=0;
  const x=i=>pts.length<2?(L+W-R)/2:L+i*(W-L-R)/(pts.length-1),y=v=>Tp+(1-(v-mn)/(mx-mn))*(H-Tp-Bt);
  const ticks=[0,Math.round(mx/2),mx].filter((v,i,a)=>a.indexOf(v)===i);
  let g=ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${v}</text>`).join('');
  if(pts.length>1)g+=`<polyline points="${pts.map((p,i)=>x(i)+','+y(p.v)).join(' ')}" fill="none" stroke="var(--org)" stroke-width="3" stroke-linejoin="round"/>`;
  g+=pts.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="${p.v===mx?5.5:4}" fill="${p.v===mx?'var(--org)':'var(--bg)'}" stroke="var(--org)" stroke-width="2.5"/>`).join('');
  const lab=W<420?[0,pts.length-1]:[0,Math.floor((pts.length-1)/2),pts.length-1];
  g+=[...new Set(lab)].map(i=>pts[i]?`<text x="${x(i)}" y="${H-6}" text-anchor="${i===0&&pts.length>1?'start':i===pts.length-1&&pts.length>1?'end':'middle'}" font-size="12" fill="var(--mute)">${new Date(pts[i].t).getDate()}/${new Date(pts[i].t).getMonth()+1}</text>`:'').join('');
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=g;
 };
 ro=new ResizeObserver(draw);ro.observe(s);draw();
}

/* ---------- vista: ajustes ---------- */
function vAj(){
 return `<header class="top"><div class="wrap"><h1>Ajustes</h1><p>Tus datos se guardan solo en este teléfono.</p></div></header>
 <div class="wrap pad stack">
 <div class="card"><div class="row"><span>Meta de sesiones por semana</span><span class="stp"><button data-a="wk" data-d="-1" aria-label="Menos">−</button><b>${S.week}</b><button data-a="wk" data-d="1" aria-label="Más">+</button></span></div>
 <label class="row"><span>Sonido al terminar el descanso<small>En iPhone no suena si el interruptor de silencio está activado. En Android además vibra.</small></span><input type="checkbox" class="sw" data-set="beep" ${S.beep?'checked':''}></label>
 <label class="row"><span>Mantener la pantalla encendida<small>Mientras entrenas, si tu iPhone lo permite.</small></span><input type="checkbox" class="sw" data-set="wake" ${S.wake?'checked':''}></label></div>
 <div class="card"><h3>Respaldo</h3><p class="small mute" style="margin-top:4px">Si borras los datos de Safari o cambias de teléfono, pierdes el historial. Descarga un respaldo cada cierto tiempo y guárdalo en Archivos o iCloud Drive.</p>
 <div class="drow"><button class="btn" data-a="export">Guardar respaldo</button><label class="btn ghost" style="cursor:pointer">Restaurar<input type="file" id="imp" accept="application/json,.json" hidden></label></div></div>
 <div class="card soft"><h3>Instalar en el teléfono</h3>
 <p class="small" style="margin-top:8px"><b>iPhone</b></p><ol class="small" style="margin:4px 0 0;padding-left:1.2em"><li>Abre esta página en <b>Safari</b>.</li><li>Toca el botón <b>Compartir</b> (el cuadrado con la flecha).</li><li>Elige <b>Agregar a inicio</b> y confirma.</li></ol>
 <p class="small" style="margin-top:10px"><b>Android</b></p><ol class="small" style="margin:4px 0 0;padding-left:1.2em"><li>Abre esta página en <b>Chrome</b>.</li><li>Toca el menú <b>⋮</b> (arriba a la derecha).</li><li>Elige <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.</li></ol>
 ${BIP?'<button class="btn wide" style="margin-top:10px" data-a="install">Instalar app</button>':''}
 <p class="small mute" style="margin-top:8px">Ábrela siempre desde ese ícono. En iPhone, los datos de la app instalada son distintos a los de la pestaña de Safari. Cada teléfono guarda sus propios datos: para pasarlos a otro, usa el respaldo.</p></div>
 <div class="card"><h3>Borrar datos</h3><p class="small mute" style="margin-top:4px">Elimina todas las sesiones, metas y ajustes de este teléfono.</p><div class="drow"><button class="btn red" data-a="wipe">Borrar todo</button></div></div>
 <p class="small mute" style="text-align:center">Barras · versión 1.6 · ${S.sessions.length} sesiones guardadas</p>
 </div>`;
}
async function exportData(){
 const d=new Date(),n=`respaldo-barras-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
 const txt=JSON.stringify({app:'barras',v:1,at:Date.now(),data:{...S,active:null}});
 try{const f=new File([txt],n,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Respaldo de Barras'});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
}
async function importData(file){
 try{const j=JSON.parse(await file.text());const d=j&&j.data;if(!d||!Array.isArray(d.sessions))throw 0;
  if(!await ask(`Este respaldo tiene ${d.sessions.length} sesiones. Reemplazará lo que hay en este teléfono. ¿Continuar?`,'Restaurar',true))return;
  S=Object.assign({},DEF,d,{active:null});if(!P(S.prog))S.prog='mu1';if(!P(S.pprog))S.pprog='pil1';save();toast('Respaldo restaurado');render();
 }catch(e){toast('Ese archivo no es un respaldo válido')}
}

/* ---------- eventos ---------- */
const act={
 tab:b=>go(b.dataset.v),
 pick:b=>{pickDay=+b.dataset.i;render()},
 start:b=>start(curP().id,+b.dataset.i),
 free:()=>startFree(),
 finish:()=>finish(),
 discard:async()=>{if(await ask('¿Descartar esta sesión? No se guardará nada.','Descartar',true)){S.active=null;save();stopT();unwake();go('hoy')}},
 dec:b=>step(+b.dataset.i,+b.dataset.j,-1),
 inc:b=>step(+b.dataset.i,+b.dataset.j,1),
 done:b=>markDone(+b.dataset.i,+b.dataset.j),
 hold:b=>{const i=+b.dataset.i,j=+b.dataset.j;A().cur={i,j};startPrep(i,j);if(guided())render()},
 hnow:()=>{if(T&&T.mode==='prep'){T.end=Date.now();tick()}},
 hstop:()=>{if(!T||T.mode!=='hold')return;const t=T,el=Math.round((Date.now()-(t.end-t.dur*1000))/1000);stopT();A().ex[t.i].sets[t.j].v=Math.max(1,el);markDone(t.i,t.j,true)},
 hcancel:()=>{stopT();render()},
 mode:b=>{A().mode=b.dataset.m;save();render()},
 warmok:()=>{A().warmOk=true;save();render();window.scrollTo(0,0)},
 save:()=>finish(true),
 gskip:b=>{const a=A();a.cur=nextAfter(+b.dataset.i,+b.dataset.j);save();render()},
 gmove:b=>{const a=A(),c=curSet();if(!c)return;const n=a.ex.length,d=+b.dataset.d;for(let k=1;k<=n;k++){const i=(c.i+d*k+n*k)%n,j=a.ex[i].sets.findIndex(s=>!s.d);if(j>=0){a.cur={i,j};save();render();window.scrollTo(0,0);return}}toast('No quedan series en otros ejercicios')},
 ejm:b=>{ejMode=b.dataset.m;render()},
 disc:b=>{S.disc=b.dataset.d;gTab=null;eqF='';pickDay=null;chK=null;save();render();window.scrollTo(0,0)},
 optb:b=>{optBar=b.dataset.b;render()},
 start2:b=>start(b.dataset.p,+b.dataset.i),
 optlv:b=>{optSel[b.dataset.g]=b.dataset.id;openOpt.add(b.dataset.g);render()},
 optday:b=>{optDay[b.dataset.id]=+b.dataset.i;openOpt.add(P(b.dataset.id).g);render()},
 anim:b=>{const k=b.dataset.k;if(!HASA.has(k)){toast('Postura fija: se mantiene sin moverse');return}const on=!b.classList.contains('on');b.classList.toggle('on',on);b.innerHTML=(on?svgA(k):svg(E[k].s))+'<i class="pl"></i>'},
 pause:b=>{const v=b.querySelector('svg');if(!v||!v.pauseAnimations)return;if(v.animationsPaused())v.unpauseAnimations();else v.pauseAnimations()},
 barf:b=>{barF=b.dataset.b;render()},
 addset:b=>{const e=A().ex[+b.dataset.i],l=e.sets[e.sets.length-1];e.sets.push({v:l?l.v:e.lo,d:false});save();paintEx(+b.dataset.i)},
 delset:b=>{const i=+b.dataset.i,e=A().ex[i];if(e.sets.length>1){e.sets.pop();save();paintEx(i)}},
 rmex:async b=>{const i=+b.dataset.i;if(await ask(`¿Quitar ${E[A().ex[i].k].n} de esta sesión?`,'Quitar')){A().ex.splice(i,1);save();render()}},
 addex:()=>addExSheet(),
 addk:b=>{const k=b.dataset.k,x=E[k],t=x.u==='s';A().ex.push(mkEx(k,3,t?20:8,t?30:12,90));A().cur={i:A().ex.length-1,j:0};save();closeDlg();render();setTimeout(()=>{const el=$('#ex'+(A().ex.length-1));el&&el.scrollIntoView({behavior:'smooth',block:'start'})},50)},
 info:b=>infoSheet(b.dataset.k),
 dno:()=>closeDlg(false),dyes:()=>closeDlg(true),
 tminus:()=>{if(T){T.end-=15e3;T.dur=Math.max(1,T.dur-15);tick()}},
 tplus:()=>{if(T){T.end+=15e3;T.dur+=15;paintT()}},
 tskip:()=>{if(!T)return;const t=T;stopT();if(t.mode==='hold')markDone(t.i,t.j,true);else if(guided()){A().cur={i:t.i,j:t.j};save();render()}},
 gtab:b=>{gTab=b.dataset.g;render()},
 use:async b=>{const p=P(b.dataset.id);if(A()&&!await ask('Tienes una sesión en curso. Se mantiene; el cambio aplica a la próxima. ¿Cambiar de programa?','Cambiar'))return;if(p.g==='pil'){S.pprog=p.id;S.disc='pil'}else{S.prog=p.id;S.disc='cal'}pickDay=null;gTab=null;save();toast(`Programa: ${progName(p)}`);go('hoy')},
 eqf:b=>{eqF=b.dataset.e;render()},
 delses:async b=>{if(await ask('¿Borrar esta sesión del historial?','Borrar',true)){S.sessions=S.sessions.filter(s=>s.id!==b.dataset.id);save();render()}},
 wk:b=>{S.week=Math.max(1,Math.min(7,S.week+ +b.dataset.d));save();render()},
 export:()=>exportData(),
 install:async()=>{if(!BIP)return;try{BIP.prompt();await BIP.userChoice}catch(e){}BIP=null;render()},
 wipe:async()=>{if(await ask('Se borrarán todas tus sesiones, metas y ajustes de este teléfono. No se puede deshacer.','Borrar todo',true)){S={...DEF,sessions:[],goals:{}};save();stopT();toast('Datos borrados');go('hoy')}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;unlock();const f=act[b.dataset.a];if(f){e.preventDefault();f(b)}});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset.w!=null&&A()){const i=+t.dataset.w,w=A().warm;t.checked?w.includes(i)||w.push(i):w.splice(w.indexOf(i),1);save();const c=$('#wc');if(c)c.textContent=`${w.length} de ${WLst().length}`;if(A().warm.length===WLst().length&&guided()){A().warmOk=true;save();render();window.scrollTo(0,0)}}
 else if(t.dataset.goal){S.goals[t.dataset.goal]=t.checked;save();render()}
 else if(t.dataset.set){S[t.dataset.set]=t.checked;save();if(t.dataset.set==='wake'&&!t.checked)unwake()}
 else if(t.id==='chsel'){chK=t.value;drawChart()}
 else if(t.id==='imp'&&t.files[0]){importData(t.files[0]);t.value=''}
});
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('fam')){const i=t.dataset.f;t.open?openF.add(i):openF.delete(i)}else if(t.classList&&t.classList.contains('opt')&&t.dataset.op){t.open?openP.add(t.dataset.op):openP.delete(t.dataset.op)}else if(t.classList&&t.classList.contains('opt')){const g=t.dataset.og;t.open?openOpt.add(g):openOpt.delete(g)}},true);
document.addEventListener('input',e=>{
 if(e.target.id==='note'&&A()){A().note=e.target.value;save()}
 else if(e.target.id==='q'){q=e.target.value;$('#eg').innerHTML=ejGrid()}
});

render();
if(A())wake();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
