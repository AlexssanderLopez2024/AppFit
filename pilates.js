/* Pilates: alfombra, pelota y elásticos */
(()=>{
const {E,EQ,ANIM}=DATA;
const F='var(--fig)',F2='var(--fig2)',B='var(--bar)',G='#2f9e6e';
const D=Math.PI/180,r1=v=>Math.round(v*10)/10;
const mv=(a,L,d)=>[r1(a[0]+L*Math.cos(d*D)),r1(a[1]+L*Math.sin(d*D))];
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);

/* Postura desde la pelvis: ángulos absolutos en grados (0 = derecha, 90 = abajo) */
function Q(px,py,t,hd,a1,a2,l1,l2,o={}){
 const p=[px,py],n=mv(p,50,t),q={h:mv(n,14,hd),n,p};
 q.e=mv(n,22,a1);q.w=mv(q.e,22,a2);q.k=mv(p,30,l1);q.f=mv(q.k,30,l2);
 if(o.A1!=null){q.e2=mv(n,22,o.A1);q.w2=mv(q.e2,22,o.A2??o.A1)}
 if(o.L1!=null){q.k2=mv(p,30,o.L1);q.f2=mv(q.k2,30,o.L2??o.L1)}
 return q;
}
/* articulación intermedia por cinemática inversa; pick elige la solución */
function ik(a,b,L1,L2,pick){
 const d=Math.min(dist(a,b),L1+L2-.01),th=Math.atan2(b[1]-a[1],b[0]-a[0]);
 const al=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
 const c1=[r1(a[0]+L1*Math.cos(th+al)),r1(a[1]+L1*Math.sin(th+al))],c2=[r1(a[0]+L1*Math.cos(th-al)),r1(a[1]+L1*Math.sin(th-al))];
 const by={L:(x,y)=>x[0]<=y[0],R:(x,y)=>x[0]>=y[0],U:(x,y)=>x[1]<=y[1],D:(x,y)=>x[1]>=y[1]}[pick];
 return by(c1,c2)?c1:c2;
}
const arm=(q,w,pk,two)=>{const e=ik(q.n,w,22,22,pk);return two?{...q,e2:e,w2:w}:{...q,e,w}};
const leg=(q,f,pk,two)=>{const k=ik(q.p,f,30,30,pk);return two?{...q,k2:k,f2:f}:{...q,k,f}};
const two=q=>({...q,e2:q.e2||q.e,w2:q.w2||q.w,k2:q.k2||q.k,f2:q.f2||q.f});
const sh=(q,dx,dy)=>Object.fromEntries(Object.entries(q).map(([k,v])=>[k,[r1(v[0]+dx),r1(v[1]+dy)]]));
function rot(q,deg,c){const s=Math.sin(deg*D),co=Math.cos(deg*D);return Object.fromEntries(Object.entries(q).map(([k,v])=>{const x=v[0]-c[0],y=v[1]-c[1];return [k,[r1(c[0]+x*co-y*s),r1(c[1]+x*s+y*co)]]}))}
const ground=(q,y=152)=>{const m=Math.max(...['n','p','k','f'].map(k=>q[k][1]));return sh(q,0,y-m)};

/* dibujo */
const C=(a,b,w,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const SEG=[['p','k',11,F],['k','f',10,F],['n','p',15,F],['n','h',7,F],['n','e',10,F],['e','w',9,F]];
const SEG2=[['p','k2',10,F2],['k2','f2',9,F2],['n','e2',9,F2],['e2','w2',8,F2]];
const MAT=`<rect x="12" y="157" width="176" height="7" rx="3.5" fill="${B}" opacity=".3"/>`;
const clock=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${B}" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-8}" stroke="${B}" stroke-width="3" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x+6}" y2="${y+3}" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`;
const pt=(s,q)=>Array.isArray(s)?s:[r1(q[s.k][0]+(s.dx||0)),r1(q[s.k][1]+(s.dy||0))];
const ballAt=(c,i,q)=>c.ball.pos?c.ball.pos[Math.min(i,c.ball.pos.length-1)]:pt(c.ball.on,q);
const ballSvg=(c,x,y,an='')=>c.ball.small
 ?`<circle cx="${x}" cy="${y}" r="${c.ball.r}" fill="${B}" fill-opacity=".55" stroke="${B}" stroke-width="2.5">${an}</circle>`
 :`<circle cx="${x}" cy="${y}" r="${c.ball.r}" fill="${F2}" fill-opacity=".3" stroke="${F2}" stroke-width="3">${an}</circle>`;
const wallSvg=c=>c.wall?`<line x1="${c.wall}" y1="6" x2="${c.wall}" y2="160" stroke="${F2}" stroke-width="5" stroke-linecap="round"/>`:'';

function still(c){
 const ti=c.th??(c.q.length>1?1:0),q=c.q[ti];let s=wallSvg(c)+(c.bg||'')+(c.noMat?'':MAT);
 if(c.ball&&!c.ball.small){const [x,y]=ballAt(c,ti,q);s+=ballSvg(c,x,y)}
 SEG2.forEach(([a,b,w,col])=>{if(q[a]&&q[b])s+=C(q[a],q[b],w,col)});
 SEG.forEach(([a,b,w,col])=>s+=C(q[a],q[b],w,col));
 s+=`<circle cx="${q.h[0]}" cy="${q.h[1]}" r="10.5" fill="${F}"/>`;
 if(c.ball&&c.ball.small){const [x,y]=ballAt(c,ti,q);s+=ballSvg(c,x,y)}
 if(c.band)s+=C(pt(c.band[0],q),pt(c.band[1],q),3.5,G);
 return s+(c.mk||'');
}
function moving(c){
 const q=c.q,fr=[],ix=[],kt=[],add=i=>{fr.push(q[i]);ix.push(i)};
 if(c.hold){[0,0,1,1,0].forEach(add);kt.push(0,.12,.32,.85,1)}
 else{q.forEach((_,i)=>{add(i);add(i)});add(0);fr.forEach((_,i)=>kt.push(+(i/(fr.length-1)).toFixed(3)))}
 const dur=(c.fast?1.3:c.slow?3.4:2.6)*Math.max(1,q.length/2);
 const ks=Array(fr.length-1).fill('.45 0 .55 1').join(';'),A=`keyTimes="${kt.join(';')}" dur="${dur.toFixed(1)}s" repeatCount="indefinite" calcMode="spline" keySplines="${ks}"`;
 const an=(at,v)=>new Set(v).size>1?`<animate attributeName="${at}" values="${v.join(';')}" ${A}/>`:'';
 const L=(fa,fb,w,col)=>{const a=fr.map(fa),b=fr.map(fb);return `<line x1="${a[0][0]}" y1="${a[0][1]}" x2="${b[0][0]}" y2="${b[0][1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round">${an('x1',a.map(v=>v[0]))}${an('y1',a.map(v=>v[1]))}${an('x2',b.map(v=>v[0]))}${an('y2',b.map(v=>v[1]))}</line>`};
 const ball=()=>{const bp=fr.map((f,i)=>ballAt(c,ix[i],f));return ballSvg(c,bp[0][0],bp[0][1],an('cx',bp.map(v=>v[0]))+an('cy',bp.map(v=>v[1])))};
 let s=wallSvg(c)+(c.bg||'')+(c.noMat?'':MAT);
 if(c.ball&&!c.ball.small)s+=ball();
 SEG2.filter(([a,b])=>fr.every(f=>f[a]&&f[b])).forEach(([a,b,w,col])=>s+=L(f=>f[a],f=>f[b],w,col));
 SEG.forEach(([a,b,w,col])=>s+=L(f=>f[a],f=>f[b],w,col));
 s+=`<circle cx="${fr[0].h[0]}" cy="${fr[0].h[1]}" r="10.5" fill="${F}">${an('cx',fr.map(f=>f.h[0]))}${an('cy',fr.map(f=>f.h[1]))}</circle>`;
 if(c.ball&&c.ball.small)s+=ball();
 if(c.band)s+=L(f=>pt(c.band[0],f),f=>pt(c.band[1],f),3.5,G);
 return s+(c.mk||'');
}

/* ---------- posturas ---------- */
// boca arriba, cabeza a la izquierda
const SUP=Q(112,151,180,180,5,0,-55,65);
const SUPx=Q(112,151,180,180,5,0,0,0);
const HU=(a1,a2,l1,l2,o)=>Q(114,151,192,205,a1,a2,l1,l2,o);
const BRup=Q(107,128,155,180,8,0,-15,80);
// cuadrupedia, mirando a la derecha
const QUAD=(o={},hd=-15)=>Q(72,125,-15,hd,90,90,90,180,o);
// de lado
const SIDE=(o={},l1=0,l2=0)=>Q(112,150,180,195,165,-50,l1,l2,o);
// boca abajo, cabeza a la derecha
const PRONE=Q(90,152,0,8,170,0,180,180);
// rodar hacia atrás
const TUCK=Q(105,148,-110,-30,30,10,-75,15);
// plancha
const PLK=(o)=>Q(110,130,-20,-10,90,90,158,158,o);
const STAND=Q(100,96,-90,-90,90,90,90,90);

const rollA=Q(100,151,180,180,180,180,0,0),rollB=Q(100,151,225,240,-20,-10,0,0),rollC=Q(100,151,-70,-45,15,15,0,0);
const ovA=Q(100,151,0,0,180,180,180,180),ovB=Q(105,150,0,0,180,180,-90,-90),ovC=Q(145,103,85,0,170,180,35,50),ovD=Q(150,100,85,0,170,180,-88,-88);
const sitT=Q(80,150,-90,-90,0,0,0,0);

/* ---------- ejercicios ---------- */
const X={
 // ---- alfombra: básico
 pelvicTilt:{n:'Báscula pélvica',eq:'mat',lv:1,m:'Abdomen profundo y lumbares',cue:'Boca arriba con rodillas dobladas. Exhala y lleva la zona lumbar al suelo inclinando la pelvis; inhala y vuelve a neutro. Movimiento pequeño y lento.',easy:'Hazlo con las manos sobre la pelvis para sentir el movimiento.',hard:'Sostén 3 s abajo antes de volver.',c:{q:[SUP,Q(111,145,172,180,5,0,-48,72)],slow:1}},
 bridgeP:{n:'Puente articulado',eq:'mat',lv:1,m:'Glúteos, isquios y columna',cue:'Sube la pelvis despegando la columna vértebra a vértebra hasta quedar en línea de hombros a rodillas. Baja de la misma forma, desde arriba hacia abajo.',easy:'Sube solo hasta la mitad.',hard:'Puente con pelota pequeña entre las rodillas o a una pierna.',c:{q:[SUP,BRup],slow:1}},
 chestLift:{n:'Elevación de pecho',eq:'mat',lv:1,m:'Abdomen',cue:'Exhala y despega cabeza y hombros del suelo mirando hacia las rodillas. El cuello largo, la zona lumbar quieta.',easy:'Manos detrás de la cabeza para sostener el cuello.',hard:'Sostén 3 respiraciones arriba.',c:{q:[SUP,HU(-15,-5,-55,65)]}},
 toeTap:{n:'Toque de talones',eq:'mat',lv:1,m:'Abdomen profundo',cue:'Piernas en mesa (rodillas a 90°). Baja un pie a tocar el suelo sin mover la pelvis y vuelve. Alterna. Cuenta por lado.',easy:'Baja el pie menos.',hard:'Baja los dos pies a la vez.',c:{q:[Q(112,151,180,180,5,0,-90,0,{L1:-90,L2:0}),Q(112,151,180,180,5,0,-90,0,{L1:-60,L2:70})]}},
 hundredK:{n:'Los cien con rodillas en mesa',eq:'mat',u:'s',lv:1,m:'Abdomen y respiración',cue:'Cabeza y hombros arriba, piernas en mesa. Bombea los brazos arriba y abajo: inhala 5 bombeos, exhala 5. Llega a 100.',easy:'Cabeza apoyada en el suelo.',hard:'Piernas estiradas a 45°.',c:{q:[HU(0,0,-90,0),HU(12,12,-90,0)],fast:1}},
 catCow:{n:'Gato y vaca',eq:'mat',lv:1,m:'Movilidad de columna',cue:'En cuatro apoyos. Inhala y arquea mirando al frente (vaca); exhala y redondea la espalda llevando el mentón al pecho (gato).',easy:'Movimiento más pequeño.',hard:'Hazlo muy lento, vértebra a vértebra.',c:{q:[Q(72,127,-13,-35,90,90,90,180),Q(72,124,-19,65,92,92,92,180)],slow:1}},
 birdDog:{n:'Cuadrupedia con extensión',eq:'mat',lv:1,m:'Core y glúteos',cue:'En cuatro apoyos, estira un brazo al frente y la pierna contraria atrás sin que se mueva la pelvis. Vuelve y cambia. Cuenta por lado.',easy:'Solo la pierna, o solo el brazo.',hard:'Junta codo y rodilla bajo el cuerpo entre repeticiones.',c:{q:[QUAD({A1:90,A2:90,L1:90,L2:180}),QUAD({A1:-3,A2:-3,L1:183,L2:180})],slow:1}},
 clam:{n:'Almeja',eq:'mat',lv:1,m:'Glúteo medio',cue:'De lado, rodillas dobladas y pies juntos. Abre la rodilla de arriba sin mover la pelvis y baja lento. Cuenta por lado.',easy:'Abre menos.',hard:'Con elástico en las rodillas.',c:{q:[SIDE({L1:-20,L2:150},-20,150),SIDE({L1:-60,L2:113},-20,150)]}},
 sideLeg:{n:'Elevación lateral de pierna',eq:'mat',lv:1,m:'Glúteos y cadera',cue:'De lado, cuerpo en línea. Sube la pierna de arriba estirada hasta la altura de la cadera y baja con control. Cuenta por lado.',easy:'Dobla la pierna de abajo para más estabilidad.',hard:'Con elástico en los tobillos.',c:{q:[SIDE({L1:0,L2:0}),SIDE({L1:-28,L2:-28})]}},
 swanPrep:{n:'Cisne, preparación',eq:'mat',lv:1,m:'Espalda y postura',cue:'Boca abajo, manos junto a los hombros. Despega el pecho alargando la columna, sin empujar fuerte con los brazos, y baja lento.',easy:'Despega solo la cabeza.',hard:'Sostén 3 respiraciones arriba.',c:{q:[PRONE,Q(90,152,-25,-30,125,20,180,180)],slow:1}},
 spineStretch:{n:'Estiramiento de columna',eq:'mat',lv:1,m:'Movilidad y espalda',cue:'Sentado, piernas estiradas y separadas. Exhala y enrolla la columna hacia adelante llevando las manos lejos; inhala y vuelve a sentarte alto.',easy:'Rodillas un poco dobladas.',hard:'Agrega una rotación en cada lado (sierra).',c:{q:[sitT,Q(80,150,-45,-25,25,25,0,0)],slow:1}},
 // ---- alfombra: intermedio
 hundred:{n:'Los cien',eq:'mat',u:'s',lv:2,m:'Abdomen y respiración',cue:'Cabeza y hombros arriba, piernas estiradas a 45°. Bombea los brazos: inhala 5, exhala 5, hasta 100. La zona lumbar pegada al suelo.',easy:'Piernas en mesa.',hard:'Baja las piernas más cerca del suelo.',c:{q:[HU(0,0,-38,-38),HU(12,12,-38,-38)],fast:1}},
 rollUp:{n:'Roll up (enrollarse)',eq:'mat',lv:2,m:'Abdomen y columna',cue:'Boca arriba, brazos sobre la cabeza. Sube enrollando la columna hasta estirarte sobre las piernas y baja de la misma forma, sin impulso.',easy:'Roll up asistido con elástico.',hard:'Más lento, 5 s de subida y 5 de bajada.',c:{q:[rollA,rollB,rollC,rollB],slow:1,th:2}},
 singleLeg:{n:'Estiramiento de una pierna',eq:'mat',lv:2,m:'Abdomen',cue:'Cabeza arriba. Lleva una rodilla al pecho y estira la otra pierna; cambia sin mover el tronco. Cuenta por lado.',easy:'Estira la pierna más alta.',hard:'Estira la pierna más cerca del suelo.',c:{q:[HU(-35,-5,-125,-10,{L1:-15,L2:-15}),HU(-35,-5,-15,-15,{L1:-125,L2:-10})]}},
 doubleLeg:{n:'Estiramiento de dos piernas',eq:'mat',lv:2,m:'Abdomen',cue:'Recogido con manos en las canillas. Inhala estirando brazos atrás y piernas adelante; exhala, haz un círculo con los brazos y vuelve a recoger.',easy:'Piernas más altas.',hard:'Piernas más bajas y brazos junto a las orejas.',c:{q:[HU(-35,-5,-125,-10),HU(200,200,-40,-40)]}},
 scissors:{n:'Tijeras',eq:'mat',lv:2,m:'Abdomen y flexibilidad',cue:'Cabeza arriba, una pierna al techo y la otra estirada abajo. Cambia de pierna en dos pulsos, como tijeras. Cuenta por lado.',easy:'Dobla un poco las rodillas.',hard:'Más rápido sin mover la pelvis.',c:{q:[HU(-60,-30,-85,-85,{L1:-15,L2:-15}),HU(-60,-30,-15,-15,{L1:-85,L2:-85})]}},
 rollBall:{n:'Rodar como pelota',eq:'mat',lv:2,m:'Abdomen y control',cue:'Sentado en equilibrio, recogido. Rueda hacia atrás hasta los omóplatos y vuelve a quedar en equilibrio sin tocar el suelo con los pies.',easy:'Rueda más corto.',hard:'Sostén el equilibrio 2 s en cada vuelta.',c:{q:[TUCK,ground(rot(TUCK,-55,[100,148]),150)],th:0}},
 legCircle:{n:'Círculos con una pierna',eq:'mat',lv:2,m:'Cadera y abdomen',cue:'Boca arriba, una pierna al techo. Dibuja círculos pequeños con la pierna sin que la pelvis se mueva. 5 hacia cada lado, por pierna.',easy:'Dobla la pierna de abajo.',hard:'Círculos más grandes.',c:{q:[Q(112,151,180,180,5,0,-95,-95,{L1:0,L2:0}),Q(112,151,180,180,5,0,-75,-70,{L1:0,L2:0}),Q(112,151,180,180,5,0,-60,-60,{L1:0,L2:0}),Q(112,151,180,180,5,0,-82,-90,{L1:0,L2:0})]}},
 teaserPrep:{n:'Teaser con rodillas dobladas',eq:'mat',lv:2,m:'Abdomen',cue:'Piernas en mesa. Sube el tronco enrollando la columna hasta formar una V con las rodillas dobladas, brazos paralelos a las piernas. Baja lento.',easy:'Pies apoyados en el suelo.',hard:'Piernas estiradas (teaser).',c:{q:[Q(100,151,180,180,180,180,-90,0),Q(100,151,-125,-110,-35,-35,-45,0)]}},
 swimming:{n:'Natación',eq:'mat',u:'s',lv:2,m:'Espalda y glúteos',cue:'Boca abajo, brazos y piernas estirados y despegados. Alterna brazo y pierna contrarios en pulsos cortos y rápidos, sin bajar el pecho.',easy:'Solo piernas o solo brazos.',hard:'Más tiempo y más altura.',c:{q:[Q(88,152,-6,-12,-15,-10,183,183,{A1:10,A2:6,L1:168,L2:168}),Q(88,152,-6,-12,10,6,168,168,{A1:-15,A2:-10,L1:183,L2:183})],fast:1}},
 swan:{n:'Cisne',eq:'mat',lv:2,m:'Espalda y hombros',cue:'Boca abajo, manos bajo los hombros. Estira los brazos levantando el pecho y alargando la columna; baja vértebra a vértebra.',easy:'Cisne, preparación.',hard:'Sostén arriba y suelta las manos un instante.',c:{q:[PRONE,Q(90,152,-45,-40,88,88,180,180)],slow:1}},
 legPullFront:{n:'Plancha con pierna arriba',eq:'mat',lv:2,m:'Core, hombros y glúteos',cue:'En plancha con brazos estirados, sube una pierna estirada sin mover la pelvis y bájala. Alterna. Cuenta por lado.',easy:'Plancha sola.',hard:'Sostén la pierna arriba 2 s.',c:{q:[PLK({L1:158,L2:158}),PLK({L1:178,L2:176})]}},
 // ---- alfombra: avanzado
 teaser:{n:'Teaser',eq:'mat',lv:3,m:'Abdomen',cue:'Desde boca arriba, sube piernas y tronco a la vez hasta formar una V en equilibrio, brazos paralelos a las piernas. Baja enrollando la columna.',easy:'Teaser con rodillas dobladas.',hard:'Sostén la V 3 respiraciones.',c:{q:[rollA,Q(100,151,-125,-110,-35,-35,-40,-40)]}},
 rollOver:{n:'Roll over',eq:'mat',lv:3,m:'Abdomen y columna',cue:'Boca arriba, brazos al costado. Sube las piernas y llévalas sobre la cabeza hasta quedar paralelas al suelo; baja vértebra a vértebra con control.',easy:'Lleva las piernas solo hasta la vertical.',hard:'Baja más lento y sin apoyar con los brazos.',c:{q:[ovA,ovB,ovC,ovB],slow:1,th:2}},
 jackknife:{n:'Navaja',eq:'mat',lv:3,m:'Abdomen y hombros',cue:'Desde el roll over, dispara las piernas hacia el techo quedando apoyado en los hombros. Baja la columna lento con las piernas verticales.',easy:'Roll over.',hard:'Sostén arriba 2 s.',c:{q:[ovA,ovC,ovD,ovC],slow:1,th:2}},
 legPullBack:{n:'Plancha invertida con pierna arriba',eq:'mat',lv:3,m:'Glúteos, isquios y hombros',cue:'Sentado, manos atrás. Sube la pelvis hasta quedar recto boca arriba. Patea una pierna hacia el techo y bájala sin que caiga la cadera. Cuenta por lado.',easy:'Plancha invertida sin patada.',hard:'Más lento, 3 s arriba.',c:{q:[Q(99,129,200,200,90,90,20,20,{L1:20,L2:20}),Q(99,129,200,200,90,90,20,20,{L1:-30,L2:-30})]}},
 pushUpP:{n:'Flexión pilates',eq:'mat',lv:3,m:'Pecho, hombros y core',cue:'De pie, baja enrollando la columna hasta apoyar las manos. Camina con las manos a plancha, haz una flexión, vuelve caminando y sube enrollando.',easy:'Sin la flexión, o con rodillas apoyadas.',hard:'3 flexiones en cada vuelta.',c:{q:[STAND,arm(Q(100,96,19,72,90,90,90,90),[150,156],'L'),PLK(),arm(Q(110,138,-10,-5,0,0,158,158),[157,156],'U'),PLK(),arm(Q(100,96,19,72,90,90,90,90),[150,156],'L')],slow:1,th:3}},
 // ---- pelota
 ballSquat:{n:'Sentadilla con pelota en la pared',eq:'pelota',lv:1,m:'Piernas y glúteos',cue:'Pelota grande entre la espalda baja y la pared, pies adelantados. Baja rodando la pelota hasta que los muslos queden paralelos al suelo y sube.',easy:'Baja hasta la mitad.',hard:'Sostén 10 s abajo o hazla a una pierna.',c:{wall:34,ball:{r:20,pos:[[56,84],[58,112]]},q:[leg(Q(82,98,-90,-90,0,0,90,90),[112,156],'R'),leg(Q(86,126,-90,-90,0,0,0,90),[114,156],'R')]}},
 ballBridge:{n:'Puente con pies en la pelota',eq:'pelota',lv:1,m:'Glúteos y estabilidad',cue:'Boca arriba, talones sobre una pelota grande. Sube la pelvis sin que la pelota se mueva y baja lento.',easy:'Puente en el suelo.',hard:'Con una sola pierna sobre la pelota.',c:{ball:{r:19,pos:[[165,138]]},q:[leg(Q(108,151,180,180,5,0,0,0),[160,121],'U'),leg(Q(106,127,155,180,8,0,0,0),[160,121],'U')],slow:1}},
 bridgeSqueeze:{n:'Puente apretando pelota pequeña',eq:'pelota',lv:1,m:'Glúteos y aductores',cue:'Pelota pequeña o cojín entre las rodillas. Apriétala y sube en puente articulado; baja sin soltarla.',easy:'Puente articulado sin pelota.',hard:'Sostén arriba 5 s apretando.',c:{ball:{r:8,small:1,on:{k:'k',dx:-3,dy:3}},q:[SUP,BRup],slow:1}},
 ballBackExt:{n:'Extensión de espalda en pelota',eq:'pelota',lv:1,m:'Lumbares y glúteos',cue:'Boca abajo sobre la pelota grande, pies apoyados atrás y manos en la nuca. Sube el pecho hasta quedar en línea y baja redondeando sobre la pelota.',easy:'Brazos a los costados.',hard:'Brazos estirados al frente.',c:{ball:{r:22,pos:[[96,135]]},q:[leg(Q(92,113,40,62,190,10,0,0),[44,154],'U'),leg(Q(92,113,-12,-15,190,10,0,0),[44,154],'U')],slow:1}},
 ballRollout:{n:'Rodillo con pelota',eq:'pelota',lv:2,m:'Abdomen y hombros',cue:'De rodillas, antebrazos sobre la pelota grande. Rueda hacia adelante estirando el cuerpo sin hundir la espalda y vuelve.',easy:'Rueda menos distancia.',hard:'Rueda hasta que los brazos queden sobre la cabeza.',c:{ball:{r:17,pos:[[130,140],[160,140]]},q:[arm({...Q(72.3,126.8,-26.5,-20,0,0,0,0),k:[62,156],f:[32,156]},[143,124],'D'),arm({...Q(88,139,-12,-10,0,0,0,0),k:[62,156],f:[32,156]},[172,134],'D')]}},
 ballPass:{n:'Pase de pelota manos a pies',eq:'pelota',lv:2,m:'Abdomen',cue:'Boca arriba con la pelota en las manos. Sube brazos y piernas a la vez y pasa la pelota a los pies; baja y vuelve a pasarla a las manos.',easy:'Rodillas dobladas.',hard:'Baja más cerca del suelo sin tocarlo.',c:{ball:{r:15,pos:[[20,141],[130,80]]},q:[Q(124,151,180,180,180,180,0,0),Q(118,151,-125,-110,-60,-60,-60,-60)]}},
 ballHamCurl:{n:'Curl femoral con pelota',eq:'pelota',lv:3,m:'Isquios y glúteos',cue:'En puente con talones sobre la pelota. Dobla las rodillas acercando la pelota sin bajar la pelvis y estira de nuevo.',easy:'Puente con pies en la pelota.',hard:'A una pierna.',c:{ball:{r:19,pos:[[166,138],[142,138]]},q:[leg(Q(106,129,158,180,5,0,0,0),[166,121],'U'),leg(Q(105,122,150,180,5,0,0,0),[142,121],'U')]}},
 ballPike:{n:'Pica con pies en la pelota',eq:'pelota',lv:3,m:'Abdomen y hombros',cue:'En plancha con las canillas sobre la pelota. Sube la pelvis al techo rodando la pelota hacia las manos, con piernas estiradas, y vuelve a plancha.',easy:'Recoge las rodillas al pecho en vez de la pica.',hard:'Agrega una flexión en la plancha.',c:{ball:{r:20,pos:[[50,137],[80,140]]},q:[Q(108,115,-3,10,90,90,177,177),leg(arm(Q(122,78,44,75,0,0,0,0),[158,156],'R'),[80,120],'U')]}},
 // ---- elásticos
 bandRow:{n:'Remo sentado con elástico',eq:'elas',lv:1,m:'Espalda y postura',cue:'Sentado alto, elástico alrededor de los pies. Lleva los codos atrás juntando los omóplatos y vuelve lento.',easy:'Elástico más suave o más largo.',hard:'Sostén 2 s atrás.',c:{band:[{k:'w'},{k:'f',dx:3,dy:-6}],q:[Q(70,150,-90,-90,8,4,0,0),Q(70,150,-90,-90,165,0,0,0)]}},
 bandApart:{n:'Apertura de brazos con elástico',eq:'elas',lv:1,m:'Espalda alta y hombros',cue:'De pie, brazos estirados al frente sujetando el elástico. Ábrelos hacia los lados juntando los omóplatos y vuelve con control.',easy:'Toma el elástico más ancho.',hard:'Elástico más corto o más fuerte.',c:{band:[{k:'w'},{k:'w2'}],q:[
  {h:[100,30],n:[100,46],e:[86,60],w:[92,50],e2:[114,60],w2:[108,50],p:[100,98],k:[94,126],f:[90,154],k2:[106,126],f2:[110,154]},
  {h:[100,30],n:[100,46],e:[78,46],w:[56,46],e2:[122,46],w2:[144,46],p:[100,98],k:[94,126],f:[90,154],k2:[106,126],f2:[110,154]}]}},
 bandFront:{n:'Elevación frontal con elástico',eq:'elas',lv:1,m:'Hombros',cue:'De pie sobre el elástico. Sube los brazos estirados al frente hasta la altura de los hombros y baja lento.',easy:'Elástico más suave.',hard:'Sube hasta arriba de la cabeza.',c:{band:[{k:'f',dx:4,dy:-2},{k:'w'}],q:[Q(100,96,-90,-90,92,90,90,90),Q(100,96,-90,-90,0,0,90,90)]}},
 bandLegPress:{n:'Prensa de pierna con elástico',eq:'elas',lv:1,m:'Piernas',cue:'Boca arriba, elástico en la planta de un pie. Estira la pierna empujando el elástico y vuelve a doblarla lento. Cuenta por lado.',easy:'Elástico más suave.',hard:'Estira la pierna más baja.',c:{band:[{k:'w'},{k:'f'}],q:[Q(112,151,180,180,-50,-10,-120,-30,{L1:0,L2:0}),Q(112,151,180,180,-50,-10,-40,-40,{L1:0,L2:0})]}},
 bandRollUp:{n:'Roll up asistido con elástico',eq:'elas',lv:1,m:'Abdomen y columna',cue:'Elástico alrededor de los pies. Sube enrollando la columna ayudándote con el elástico y baja igual de lento.',easy:'Rodillas dobladas.',hard:'Ayúdate menos con los brazos.',c:{band:[{k:'w'},{k:'f',dx:2,dy:-4}],q:[Q(100,151,180,180,-15,-5,0,0),rollB,rollC,rollB],slow:1,th:2}},
 bandClam:{n:'Almeja con elástico',eq:'elas',lv:2,m:'Glúteo medio',cue:'Igual que la almeja, con el elástico sobre las rodillas. Abre contra la resistencia sin girar la pelvis. Cuenta por lado.',easy:'Almeja sin elástico.',hard:'Elástico más fuerte o pies despegados.',c:{band:[{k:'k',dx:-8,dy:2},{k:'k2',dx:-8,dy:2}],q:[SIDE({L1:-20,L2:150},-20,150),SIDE({L1:-60,L2:113},-20,150)]}},
 bandKick:{n:'Patada de glúteo con elástico',eq:'elas',lv:2,m:'Glúteos',cue:'En cuatro apoyos, elástico entre las manos y un pie. Empuja el pie hacia atrás y arriba sin arquear la espalda. Cuenta por lado.',easy:'Sin elástico.',hard:'Elástico más fuerte, 2 s arriba.',c:{band:[{k:'w'},{k:'f2'}],q:[QUAD({L1:90,L2:180}),QUAD({L1:195,L2:195})]}},
 bandSideLeg:{n:'Elevación lateral con elástico',eq:'elas',lv:2,m:'Glúteos y cadera',cue:'De lado con el elástico en los tobillos. Sube la pierna de arriba contra la resistencia y baja con control. Cuenta por lado.',easy:'Elevación lateral sin elástico.',hard:'Elástico más fuerte.',c:{band:[{k:'f',dx:-14},{k:'f2',dx:-14}],q:[SIDE({L1:0,L2:0}),SIDE({L1:-26,L2:-26})]}}
};
EQ.mat='Alfombra';EQ.pelota='Pelota';EQ.elas='Elástico';
Object.entries(X).forEach(([k,x])=>{
 const c=x.c;if(x.u==='s')c.mk=(c.mk||'')+clock(178,22);
 E[k]={n:x.n,eq:x.eq,u:x.u,lv:x.lv,m:x.m,cue:x.cue,easy:x.easy,hard:x.hard,pil:1,s:still(c)};
 if(c.q.length>1)ANIM[k]={full:moving(c)};
});

/* ---------- progresiones ---------- */
const fam=[
 {n:'Los cien',d:'Respiración y abdomen profundo',ks:['toeTap','hundredK','hundred']},
 {n:'Enrollarse (roll up y teaser)',d:'Del abdomen básico al teaser',ks:['pelvicTilt','chestLift','bandRollUp','rollUp','teaserPrep','teaser']},
 {n:'Puente',d:'Glúteos y posterior, del suelo a la pelota',ks:['pelvicTilt','bridgeP','bridgeSqueeze','ballBridge','ballHamCurl']},
 {n:'Serie de abdominales',d:'La serie clásica de pilates',ks:['chestLift','singleLeg','doubleLeg','scissors','ballPass']},
 {n:'Extensión de espalda',d:'Espalda fuerte y buena postura',ks:['swanPrep','ballBackExt','swimming','swan']},
 {n:'Volteos',d:'Control de la columna',ks:['rollBall','legCircle','rollOver','jackknife']},
 {n:'Planchas',d:'Core y hombros',ks:['birdDog','plank','legPullFront','ballRollout','legPullBack','ballPike','pushUpP']},
 {n:'Cadera de lado',d:'Glúteo medio y estabilidad',ks:['clam','sideLeg','bandClam','bandSideLeg','sideP']},
 {n:'Movilidad',d:'Columna y caderas',ks:['catCow','spineStretch']},
 {n:'Elástico: tren superior',d:'Espalda y hombros',ks:['bandApart','bandRow','bandFront']},
 {n:'Piernas',d:'Con pelota y elástico',ks:['ballSquat','bandLegPress','bandKick']}
];

/* ---------- rutinas ---------- */
const progs=[
 {id:'pil1',g:'pil',c:'pcomp',l:1,n:'Fundamentos',rest:30,wk:'3 días por semana, alternando A y B',d:'Aprendes a respirar, activar el centro y mover la columna con control.',
  days:[{n:'A · Alfombra',it:[['catCow',2,8,10],['pelvicTilt',2,10,12],['bridgeP',3,8,10],['hundredK',2,30,40],['chestLift',2,10,12],['toeTap',2,8,10],['clam',2,10,12],['swanPrep',2,8,10],['spineStretch',2,6,8]]},
        {n:'B · Pelota y elástico',it:[['ballSquat',3,10,12],['bridgeSqueeze',3,10,12],['bandRow',3,12,15],['bandApart',2,12,15],['ballBackExt',2,10,12],['birdDog',2,8,10],['bandRollUp',2,6,8],['sideLeg',2,10,12]]}],
  goal:['Los cien con rodillas en mesa completos (100 bombeos)','10 puentes articulados lentos','8 roll up asistidos con elástico','30 s de plancha']},
 {id:'pilx1',g:'pil',c:'pexp',l:1,n:'Express básico',rest:20,wk:'Cuando tengas poco tiempo',d:'Una rutina corta en la alfombra para activar el centro y soltar la espalda.',
  days:[{n:'Alfombra',it:[['catCow',1,8,10],['hundredK',1,40,50],['bridgeP',2,8,10],['toeTap',2,8,10],['swanPrep',2,6,8],['clam',2,10,12],['spineStretch',1,6,8]]}],
  goal:['Hacerla 3 veces en una semana']},
 {id:'pil2',g:'pil',c:'pcomp',l:2,n:'Mat clásico',rest:30,wk:'3 días por semana, alternando A y B',d:'Los ejercicios clásicos de pilates en la alfombra, más trabajo con pelota y elástico.',
  days:[{n:'A · Alfombra',it:[['hundred',2,50,60],['rollUp',3,6,8],['legCircle',2,5,8],['rollBall',2,8,10],['singleLeg',3,8,10],['doubleLeg',3,6,8],['swimming',3,20,30],['legPullFront',2,6,8],['sideP',2,20,30]]},
        {n:'B · Pelota y elástico',it:[['ballBridge',3,10,12],['ballRollout',3,8,10],['ballPass',3,6,8],['bandClam',3,12,15],['bandKick',3,10,12],['bandLegPress',3,10,12],['swan',2,6,8],['scissors',3,8,10],['teaserPrep',3,5,8]]}],
  goal:['10 roll up seguidos sin impulso','Los cien con piernas a 45°','30 s de natación','5 teaser con rodillas dobladas']},
 {id:'pilx2',g:'pil',c:'pcore',l:2,n:'Core intermedio',rest:20,wk:'2 a 3 veces por semana, sola o después de otra rutina',d:'La serie de abdominales de pilates, seguida y con descansos cortos.',
  days:[{n:'Alfombra',it:[['hundred',1,50,60],['rollUp',2,6,8],['singleLeg',2,8,10],['doubleLeg',2,6,8],['scissors',2,8,10],['legPullFront',2,6,8],['swimming',2,20,30]]}],
  goal:['Hacerla completa sin bajar la cabeza entre ejercicios']},
 {id:'pil3',g:'pil',c:'pcomp',l:3,n:'Avanzado',rest:30,wk:'3 días por semana, alternando A y B',d:'Teaser, roll over, navaja y trabajo exigente con pelota.',
  days:[{n:'A · Alfombra',it:[['hundred',2,60,60],['rollUp',3,8,10],['rollOver',3,5,6],['teaser',3,3,5],['jackknife',3,4,6],['scissors',3,10,12],['legPullBack',3,5,6],['pushUpP',3,4,6],['swan',3,8,8]]},
        {n:'B · Pelota y elástico',it:[['ballHamCurl',3,8,12],['ballPike',3,6,10],['ballPass',3,10,10],['bandSideLeg',3,12,15],['legPullFront',3,8,8],['swimming',3,40,45],['doubleLeg',3,10,10],['teaser',2,5,5]]}],
  goal:['5 teaser seguidos','5 roll over controlados','10 curl femoral con pelota','5 flexiones pilates']},
 {id:'pilx3',g:'pil',c:'ppel',l:3,n:'Pelota y elástico avanzado',rest:25,wk:'1 a 2 veces por semana',d:'Circuito de cuerpo completo usando solo la pelota y los elásticos.',
  days:[{n:'Circuito',it:[['ballSquat',3,15,15],['ballHamCurl',3,10,12],['ballPike',3,8,10],['bandRow',3,15,15],['bandFront',3,12,15],['ballRollout',3,10,12],['bandKick',3,12,15],['ballPass',3,10,10]]}],
  goal:['Completar las 3 vueltas sin pausas extra']},
 {id:'pilc1',g:'pil',c:'pcore',l:1,n:'Core básico',rest:25,wk:'2 a 3 veces por semana',d:'Aprendes a activar el abdomen profundo sin forzar el cuello ni la espalda.',
  days:[{n:'Alfombra',it:[['pelvicTilt',2,10,12],['toeTap',3,8,10],['hundredK',2,40,50],['chestLift',3,10,12],['birdDog',2,8,10],['plank',2,20,30],['bandRollUp',2,6,8]]}],
  goal:['Los cien con rodillas en mesa completos','45 s de plancha','10 toques de talones por lado sin mover la pelvis']},
 {id:'pilc3',g:'pil',c:'pcore',l:3,n:'Core avanzado',rest:25,wk:'2 a 3 veces por semana',d:'Teaser, navaja y pica con pelota: abdomen fuerte y con mucho control.',
  days:[{n:'Alfombra y pelota',it:[['hundred',2,60,60],['teaser',3,4,5],['doubleLeg',3,10,10],['scissors',3,12,12],['jackknife',3,4,6],['ballPike',3,6,8],['legPullFront',3,8,8],['rollOver',2,5,5]]}],
  goal:['5 teaser seguidos','5 navajas controladas','8 picas con pelota']},
 {id:'pilp1',g:'pil',c:'ppel',l:1,n:'Pelota y elástico básico',rest:30,wk:'2 a 3 veces por semana',d:'Cuerpo completo con pelota grande y elásticos, ideal para empezar.',
  days:[{n:'Circuito',it:[['ballSquat',3,10,12],['bridgeSqueeze',3,10,12],['ballBridge',2,8,10],['bandRow',3,12,15],['bandApart',2,12,15],['bandFront',2,10,12],['ballBackExt',2,10,12],['bandLegPress',2,10,12]]}],
  goal:['15 sentadillas con pelota','12 puentes con pies en la pelota','15 remos con elástico']},
 {id:'pilp2',g:'pil',c:'ppel',l:2,n:'Pelota y elástico intermedio',rest:30,wk:'2 a 3 veces por semana',d:'Más estabilidad: rodillo, pase de pelota y glúteos con elástico.',
  days:[{n:'Circuito',it:[['ballBridge',3,12,12],['ballRollout',3,8,10],['ballPass',3,6,8],['bandClam',3,12,15],['bandKick',3,12,12],['bandSideLeg',3,12,12],['bandRow',3,15,15],['ballSquat',3,15,15]]}],
  goal:['10 rodillos con pelota','8 pases de pelota manos a pies','15 patadas de glúteo con elástico por lado']},
 {id:'pile2',g:'pil',c:'pexp',l:2,n:'Express intermedio',rest:20,wk:'Cuando tengas poco tiempo',d:'Los clásicos de la alfombra en 15 minutos.',
  days:[{n:'Alfombra',it:[['hundred',1,50,60],['rollUp',2,6,6],['singleLeg',2,8,10],['swimming',2,20,30],['legPullFront',2,6,6],['clam',2,12,12],['spineStretch',1,6,8]]}],
  goal:['Hacerla 3 veces en una semana']},
 {id:'pile3',g:'pil',c:'pexp',l:3,n:'Express avanzado',rest:20,wk:'Cuando tengas poco tiempo',d:'Teaser, roll over y flexión pilates en 15 minutos.',
  days:[{n:'Alfombra',it:[['hundred',1,60,60],['teaser',2,4,5],['rollOver',2,5,5],['doubleLeg',2,10,10],['swimming',2,40,40],['legPullBack',2,5,5],['pushUpP',2,4,5]]}],
  goal:['Hacerla 3 veces en una semana']}
];
const cats={
 pcomp:{n:'Pilates completo',d:'Rutinas de cuerpo completo: un día en la alfombra y otro con pelota y elástico.',tip:'En pilates importa más el control que la cantidad: cada repetición lenta, exhala en el esfuerzo y mantén el ombligo hacia la columna.'},
 pcore:{n:'Pilates core',d:'Abdomen profundo, oblicuos y control de la columna. Sola o después de otra rutina.',tip:'Si sientes tensión en el cuello, apoya la cabeza y baja el nivel. La zona lumbar no debe despegarse del suelo.'},
 ppel:{n:'Pilates con pelota y elástico',d:'Cuerpo completo con pelota grande y elásticos.',tip:'Con la pelota, avanza solo cuando la controles sin que ruede. Con el elástico, vuelve siempre lento: esa parte también trabaja.'},
 pexp:{n:'Pilates express',d:'Rutinas cortas de unos 15 minutos para los días con poco tiempo.',tip:'Hazla seguida, con descansos cortos. Es ideal al despertar o como pausa activa.'}
};
const ORD=Object.keys(cats);progs.sort((a,b)=>ORD.indexOf(a.c)-ORD.indexOf(b.c)||a.l-b.l);
const hero=(()=>{const fs=[rollA,rollB,rollC,Q(100,151,-125,-110,-35,-35,-40,-40)];
 const one=q=>SEG.map(([a,b,w])=>C(q[a],q[b],w,F)).join('')+`<circle cx="${q.h[0]}" cy="${q.h[1]}" r="10.5" fill="${F}"/>`;
 return `<svg viewBox="0 30 800 140" role="img" aria-label="Del roll up al teaser">${fs.map((q,i)=>`<g transform="translate(${i*200},0)"><rect x="18" y="157" width="164" height="6" rx="3" fill="${B}" opacity=".55"/>${one(q)}</g>`).join('')}${[[175,225],[375,425],[575,625]].map(([a,b])=>`<path d="M${a} 70 L${b-8} 70" stroke="currentColor" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/><polygon points="${b-2},70 ${b-12},64 ${b-12},76" fill="currentColor"/>`).join('')}</svg>`;})();
const warm=['1 min de respiración: inhala por la nariz abriendo las costillas, exhala largo por la boca','8 básculas pélvicas lentas','8 gato y vaca','10 círculos de hombros y 5 de cadera por lado','3 bajadas de columna de pie, vértebra a vértebra','30 s activando el centro: ombligo hacia la columna'];
DATA.PIL={progs,fam,warm,cats,hero,eq:['mat','pelota','elas']};
DATA.FIG={Q,ik,arm,leg,two,sh,rot,ground,still,moving,clock,F,F2,B};
})();
