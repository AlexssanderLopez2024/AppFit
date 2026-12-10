/* Dedos, agarre e isometría para calistenia, y su lugar en las rutinas */
(()=>{
const {E,EQ,ANIM,PROG,FAM,P:PP}=DATA;
const {Q,arm,still,moving,clock,F,F2,B}=DATA.FIG;
const G='#2f9e6e';
const FLOOR=`<line x1="8" y1="160" x2="192" y2="160" stroke="${F2}" stroke-width="3" stroke-linecap="round"/>`;
const bar=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${B}" stroke-width="2" opacity=".45"/><circle cx="${x}" cy="${y}" r="4.5" fill="${B}"/>`;
const post=(x,y)=>`<line x1="${x}" y1="${y}" x2="${x}" y2="160" stroke="${B}" stroke-width="4" opacity=".5"/>`;
const pbar=(y,x1=40,x2=160)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${B}" stroke-width="6" stroke-linecap="round"/><line x1="${x1+6}" y1="${y}" x2="${x1+6}" y2="176" stroke="${B}" stroke-width="4" opacity=".55"/><line x1="${x2-6}" y1="${y}" x2="${x2-6}" y2="176" stroke="${B}" stroke-width="4" opacity=".55"/>`;
const ring=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${B}" stroke-width="3"/>`;
const CLK=clock(176,24);
EQ.mano='Toalla o liga';

/* posturas */
const HANG=Q(100,116,-90,-80,-90,-90,90,95);
const PLK=Q(110,130,-20,-10,90,90,158,158);
const PLKd=arm(Q(110,138,-10,-5,0,0,158,158),[157,156],'U');
const QUADa=Q(72,125,-15,-15,90,90,90,180);
const QUADb={...arm(Q(84,124,-13,-15,0,0,0,0),[120,156],'L'),k:[72,155],f:[42,155]};

/* mano vista de frente: dedos que se abren contra una liga */
function handSvg(animate){
 const base=[[80,120],[86,98],[96,93],[106,93],[116,98]];
 const shut=[[94,74],[97,58],[100,55],[103,55],[106,59]];
 const open=[[50,100],[68,48],[94,34],[120,38],[142,58]];
 const A=`dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.15;.5;.65;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1"`;
 const v=(a,b,i,j)=>[a[i][j],a[i][j],b[i][j],b[i][j],a[i][j]].join(';');
 const f0=animate?shut:open;
 let s=`<line x1="100" y1="150" x2="100" y2="178" stroke="${F}" stroke-width="22" stroke-linecap="round"/><rect x="76" y="90" width="48" height="62" rx="16" fill="${F}"/>`;
 base.forEach((b,i)=>{const w=i?9:11;s+=`<line x1="${b[0]}" y1="${b[1]}" x2="${f0[i][0]}" y2="${f0[i][1]}" stroke="${F}" stroke-width="${w}" stroke-linecap="round">${animate?`<animate attributeName="x2" values="${v(shut,open,i,0)}" ${A}/><animate attributeName="y2" values="${v(shut,open,i,1)}" ${A}/>`:''}</line>`});
 const pts=a=>a.map(p=>p.join(',')).join(' ');
 s+=`<polygon points="${pts(f0)}" fill="none" stroke="${G}" stroke-width="3.5" stroke-linejoin="round">${animate?`<animate attributeName="points" values="${[pts(shut),pts(shut),pts(open),pts(open),pts(shut)].join(';')}" ${A}/>`:''}</polygon>`;
 return s;
}

const X={
 // ---- dedos y agarre
 towelWring:{n:'Escurrir toalla',eq:'mano',u:'s',lv:1,m:'Agarre y antebrazos',cue:'Toma una toalla enrollada con las dos manos y retuércela con toda tu fuerza en sentidos contrarios, como escurriéndola. Mantén la tensión todo el tiempo y luego cambia el sentido.',easy:'Toalla más delgada o menos tiempo.',hard:'Toalla más gruesa o doblada en dos.',
  c:{noMat:1,bg:FLOOR+`<rect x="134" y="30" width="18" height="34" rx="7" fill="${F2}" opacity=".85"/><path d="M124 24 q19 -14 38 0" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><polygon points="162,24 152,20 156,30" fill="${B}"/><path d="M162 72 q-19 14 -38 0" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><polygon points="124,72 134,76 130,66" fill="${B}"/>`,q:[Q(100,96,-90,-90,15,-15,90,90)],mk:clock(40,30)}},
 fingerExt:{n:'Apertura de dedos con liga',eq:'mano',lv:1,m:'Extensores de los dedos',cue:'Pon una liga o elástico pequeño alrededor de los cinco dedos. Ábrelos lo más que puedas contra la liga y ciérralos lento. Equilibra el trabajo de agarre y cuida codos y muñecas. Cuenta por mano.',easy:'Liga más suave.',hard:'Dos ligas o pausa de 2 s abierto.',custom:1},
 wristRock:{n:'Balanceo de muñecas',eq:'suelo',lv:1,m:'Muñecas y antebrazos',cue:'En cuatro apoyos, manos bajo los hombros y dedos abiertos. Lleva el peso hacia adelante y atrás sobre las manos, sin dolor. Luego repite con los dedos apuntando hacia las rodillas.',easy:'Menos recorrido o menos peso.',hard:'Apoyado en las yemas, con las palmas despegadas.',
  c:{noMat:1,bg:FLOOR,q:[QUADa,QUADb],slow:1}},
 fingerPlank:{n:'Plancha sobre los dedos',eq:'suelo',u:'s',lv:2,m:'Dedos y antebrazos',cue:'Plancha con brazos estirados apoyando solo las yemas, con los dedos bien abiertos y levemente doblados. Cuerpo recto de cabeza a talones.',easy:'Con las rodillas en el suelo.',hard:'Con menos dedos o más tiempo.',
  c:{noMat:1,bg:FLOOR,q:[PLK],mk:ring(157,156)+CLK}},
 towelHang:{n:'Colgado con toalla',eq:'alta',u:'s',lv:2,m:'Agarre y dedos',cue:'Pasa una o dos toallas por la barra y cuélgate tomándolas. Hombros activos y cuerpo quieto. Exige mucho más a los dedos que la barra sola.',easy:'Una mano en la toalla y la otra en la barra.',hard:'Una sola toalla con las dos manos, o remos y dominadas en toalla.',
  c:{noMat:1,bg:`<line x1="95" y1="22" x2="97" y2="44" stroke="${F2}" stroke-width="6" stroke-linecap="round"/><line x1="105" y1="22" x2="103" y2="44" stroke="${F2}" stroke-width="6" stroke-linecap="round"/>`+bar(100,22),q:[Q(100,134,-90,-80,-90,-90,60,150)],mk:CLK}},
 fingerPush:{n:'Flexiones sobre los dedos',eq:'suelo',lv:3,m:'Dedos, pecho y tríceps',cue:'Flexión completa apoyando solo las yemas de los dedos, bien abiertos. Baja controlado sin que los dedos se aplasten.',easy:'Plancha sobre los dedos, o flexiones de rodillas sobre los dedos.',hard:'Más repeticiones o con menos dedos.',
  c:{noMat:1,bg:FLOOR,q:[PLK,PLKd],mk:ring(157,156)}},
 hang1:{n:'Colgado a una mano',eq:'alta',u:'s',lv:3,m:'Agarre y hombros',cue:'Cuélgate de una mano con el hombro activo y el cuerpo quieto. La otra mano cerca de la barra por seguridad. Cuenta por mano.',easy:'Colgado con dos manos, apoyando solo dos dedos de la otra mano.',hard:'Más tiempo o colgado a una mano en toalla.',
  c:{noMat:1,bg:bar(100,22),q:[Q(100,116,-90,-80,-90,-90,90,95,{A1:62,A2:82})],mk:CLK}},
 // ---- isometrías
 bridgeHold:{n:'Puente isométrico',eq:'suelo',u:'s',lv:1,m:'Glúteos e isquios',cue:'Sube al puente de glúteo y mantén la pelvis arriba, apretando glúteos, sin arquear la zona lumbar.',easy:'Menos tiempo.',hard:'A una pierna.',
  c:{noMat:1,bg:FLOOR,q:[PP.bridge],mk:CLK}},
 pushHold:{n:'Isometría abajo en flexión',eq:'suelo',u:'s',lv:1,m:'Pecho, hombros y tríceps',cue:'Baja a la posición de flexión y quédate con el pecho a 2 o 3 cm del suelo, codos a 45° y cuerpo recto, sin apoyarte.',easy:'Con las rodillas apoyadas.',hard:'Con los pies en alto o más tiempo.',
  c:{noMat:1,bg:FLOOR,q:[PLKd],mk:CLK}},
 splitHold:{n:'Isometría en zancada',eq:'suelo',u:'s',lv:1,m:'Piernas y glúteos',cue:'Baja a la zancada con la rodilla de atrás a 2 cm del suelo y quédate ahí, tronco recto. Cuenta por pierna.',easy:'Menos profundidad.',hard:'Pie de atrás sobre un banco (búlgara).',
  c:{noMat:1,bg:FLOOR,q:[PP.lunge],mk:CLK}},
 rowHold:{n:'Isometría arriba en remo',eq:'baja',u:'s',lv:1,m:'Espalda y bíceps',cue:'En remo australiano, sube el pecho a la barra y mantén ahí, juntando los omóplatos y con el cuerpo recto.',easy:'Rodillas dobladas.',hard:'Pies en alto o más tiempo.',
  c:{noMat:1,bg:FLOOR+post(136,88),q:[PP.row],mk:bar(136,88)+clock(40,30)}},
 pull90:{n:'Isometría a 90° en dominada',eq:'alta',u:'s',lv:2,m:'Espalda y bíceps',cue:'Sube a media dominada, con los codos en ángulo recto, y mantén sin balancearte. Es el punto donde más cuesta la dominada.',easy:'Pies apoyados en un cajón.',hard:'Más tiempo o a un brazo asistido.',
  c:{noMat:1,bg:bar(100,22),q:[arm(Q(100,100,-90,-80,0,0,95,95),[100,22],'R')],mk:CLK}},
 dipHold:{n:'Isometría abajo en fondos',eq:'par',u:'s',lv:2,m:'Pecho, tríceps y hombros',cue:'Baja en las paralelas hasta tener los codos a 90° y mantén ahí, hombros lejos de las orejas.',easy:'Menos profundidad.',hard:'Más tiempo.',
  c:{noMat:1,bg:pbar(100),q:[PP.dip],mk:CLK}},
 pullHold:{n:'Isometría arriba en dominada',eq:'alta',u:'s',lv:2,m:'Espalda y bíceps',cue:'Barbilla sobre la barra, pecho cerca y hombros abajo. Mantén sin apoyar el mentón.',easy:'Sube con un salto o un cajón y mantén.',hard:'Más tiempo o agarre más abierto.',
  c:{noMat:1,bg:bar(100,22),q:[arm(Q(100,80,-90,-75,0,0,95,95),[99,22],'R')],mk:CLK}}
};
Object.entries(X).forEach(([k,x])=>{
 const base={n:x.n,eq:x.eq,u:x.u,lv:x.lv,m:x.m,cue:x.cue,easy:x.easy,hard:x.hard};
 if(x.custom){E[k]={...base,s:handSvg(false)};ANIM[k]={full:handSvg(true)};return}
 E[k]={...base,s:still(x.c)};
 if(x.c.q.length>1)ANIM[k]={full:moving(x.c)};
});

FAM.push(
 {n:'Agarre y dedos',d:'Dedos, antebrazos y muñecas',ks:['towelWring','fingerExt','wristRock','hang','fingerPlank','towelHang','fingerPush','hang1']},
 {n:'Isometrías',d:'Pausas en el punto más difícil de cada movimiento',ks:['bridgeHold','pushHold','splitHold','rowHold','wallsit','pull90','dipHold','pullHold']}
);

/* ---------- ajustes a las rutinas ----------
 - descanso base de al menos 90 s en fuerza, hipertrofia y generales (Singer 2024; ACSM 2009)
 - cada rutina termina con una isometría y un ejercicio de agarre o dedos */
const GRIP={bars:[['hang',2,30,45],['towelHang',3,15,30],['hang1',3,8,15]],free:[['towelWring',2,20,30],['fingerPlank',3,15,30],['fingerPush',3,3,6]]};
const ISO={bars:[['rowHold','pushHold'],['pull90','dipHold'],['pullHold','dipHold']],free:[['pushHold','bridgeHold'],['pushHold','splitHold'],['pushHold','splitHold']]};
const isoSets=[[2,15,25],[3,20,30],[3,20,30]];
PROG.forEach(p=>{
 if(!['exp','core'].includes(p.g))p.rest=Math.max(p.rest,90);
 const L=p.l-1,kind=p.bars?'bars':'free',short=p.g==='exp';
 p.days.forEach((d,i)=>{
  const ks=d.it.map(x=>x[0]),timed=ks.filter(k=>E[k].u==='s').length;
  if(p.g==='hab'&&!p.bars&&!ks.includes('wristRock'))d.it.unshift(['wristRock',2,10,12,45]);
  let iso=p.g==='pier'?['splitHold','bridgeHold'][i%2]:ISO[kind][L][i%2];
  if(p.g!=='core'&&p.g!=='hab'&&timed<2&&!ks.includes(iso)){const [n,lo,hi]=isoSets[L];d.it.push([iso,short?2:n,lo,hi,short?30:75])}
  let g=GRIP[kind][L];if(g[0]==='hang'&&ks.includes('hang'))g=['towelWring',2,20,30];
  if(!ks.includes(g[0])){const [k,n,lo,hi]=g;d.it.push([k,short?2:n,lo,hi,short?30:60])}
 });
});
})();
