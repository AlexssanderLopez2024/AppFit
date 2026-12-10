/* Datos: ilustraciones, ejercicios y programas */
const DATA = (() => {
const C=(a,b,w,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const F='var(--fig)',F2='var(--fig2)',B='var(--bar)';
function body(p,dx=0,dy=0){
  const t=a=>a?[a[0]+dx,a[1]+dy]:null;
  const h=t(p.h),n=t(p.n),e=t(p.e),w=t(p.w),q=t(p.p),k=t(p.k),f=t(p.f);
  let s='';
  if(p.k2) s+=C(q,t(p.k2),10,F2)+C(t(p.k2),t(p.f2),9,F2);
  if(p.e2) s+=C(n,t(p.e2),9,F2)+C(t(p.e2),t(p.w2),8,F2);
  s+=C(q,k,11,F)+C(k,f,10,F)+C(n,q,15,F)+C(n,h,7,F)+C(n,e,10,F)+C(e,w,9,F);
  s+=`<circle cx="${h[0]}" cy="${h[1]}" r="10.5" fill="${F}"/>`;
  return s;
}
const bar=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${B}" stroke-width="2" opacity=".45"/><circle cx="${x}" cy="${y}" r="4.5" fill="${B}"/>`;
const post=(x,y)=>`<line x1="${x}" y1="${y}" x2="${x}" y2="160" stroke="${B}" stroke-width="4" opacity=".5"/>`;
const floor=(y=160)=>`<line x1="8" y1="${y}" x2="192" y2="${y}" stroke="${F2}" stroke-width="3" stroke-linecap="round"/>`;
const pbar=(y,x1=40,x2=160)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${B}" stroke-width="6" stroke-linecap="round"/><line x1="${x1+6}" y1="${y}" x2="${x1+6}" y2="176" stroke="${B}" stroke-width="4" opacity=".55"/><line x1="${x2-6}" y1="${y}" x2="${x2-6}" y2="176" stroke="${B}" stroke-width="4" opacity=".55"/>`;
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${F2}" opacity=".7"/>`;
function arr(x1,y1,x2,y2,lab){
  const a=Math.atan2(y2-y1,x2-x1),L=9;
  const p1=[x2-L*Math.cos(a-.5),y2-L*Math.sin(a-.5)],p2=[x2-L*Math.cos(a+.5),y2-L*Math.sin(a+.5)];
  let s=`<line x1="${x1}" y1="${y1}" x2="${x2-4*Math.cos(a)}" y2="${y2-4*Math.sin(a)}" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${B}"/>`;
  if(lab) s+=`<text x="${(x1+x2)/2+10}" y="${(y1+y2)/2+5}" font-size="14" font-weight="800" fill="${F}" style="font-family:Archivo,sans-serif">${lab}</text>`;
  return s;
}
const hold=(x,y,lab)=>`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${B}" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-9}" stroke="${B}" stroke-width="3" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x+7}" y2="${y+3}" stroke="${B}" stroke-width="3" stroke-linecap="round"/>${lab?`<text x="${x+21}" y="${y+5}" font-size="14" font-weight="800" fill="${F}" style="font-family:Archivo,sans-serif">${lab}</text>`:''}`;

const P={
 hang:{h:[106,60],n:[100,70],e:[100,50],w:[100,30],p:[100,122],k:[100,148],f:[100,172]},
 pullTop:{h:[106,18],n:[100,42],e:[86,52],w:[100,30],p:[98,94],k:[104,120],f:[96,144]},
 archer:{h:[96,20],n:[92,42],e:[80,54],w:[92,30],p:[94,94],k:[100,120],f:[92,144],e2:[124,34],w2:[156,30]},
 chest:{h:[106,20],n:[94,38],e:[78,46],w:[100,30],p:[90,88],k:[100,114],f:[90,138]},
 row:{h:[141,95],n:[127,104],e:[115,110],w:[136,88],p:[78,133],k:[54,146],f:[30,157]},
 rowE:{h:[141,92],n:[127,100],e:[115,108],w:[136,86],p:[80,118],k:[56,126],f:[32,134]},
 incl:{h:[152,80],n:[140,88],e:[152,104],w:[156,120],p:[85,123],k:[57,140],f:[30,158]},
 push:{h:[162,103],n:[148,111],e:[148,134],w:[148,158],p:[90,133],k:[60,144],f:[30,156]},
 archP:{h:[150,103],n:[138,111],e:[136,134],w:[138,158],p:[84,133],k:[58,144],f:[30,156],e2:[164,132],w2:[188,156]},
 decl:{h:[162,112],n:[148,118],e:[148,138],w:[148,158],p:[90,121],k:[60,122],f:[32,124]},
 bench:{h:[90,66],n:[86,79],e:[86,95],w:[86,110],p:[100,120],k:[140,121],f:[150,158]},
 squat:{h:[107,66],n:[100,78],e:[122,90],w:[144,90],p:[84,124],k:[124,132],f:[100,158]},
 stand:{h:[100,30],n:[100,44],e:[100,66],w:[100,88],p:[100,96],k:[100,124],f:[100,150]},
 hollow:{h:[60,131],n:[72,140],e:[48,128],w:[26,123],p:[110,152],k:[140,147],f:[170,140]},
 plank:{h:[164,122],n:[150,128],e:[150,156],w:[176,156],p:[95,136],k:[64,146],f:[32,156]},
 bridge:{h:[36,150],n:[50,152],e:[62,156],w:[78,157],p:[108,126],k:[138,116],f:[150,158]},
 dip:{h:[103,50],n:[98,63],e:[100,82],w:[100,100],p:[95,110],k:[100,134],f:[80,150]},
 support:{h:[100,34],n:[100,48],e:[100,67],w:[100,86],p:[100,100],k:[102,126],f:[98,150]},
 lsit:{h:[98,32],n:[96,46],e:[96,66],w:[96,86],p:[96,94],k:[126,94],f:[156,94]},
 sbd:{h:[104,34],n:[98,48],e:[100,67],w:[100,86],p:[94,94],k:[100,122],f:[94,148]},
 pike:{h:[72,136],n:[80,121],e:[68,140],w:[62,158],p:[110,88],k:[130,123],f:[150,158]},
 pikeE:{h:[72,136],n:[80,121],e:[68,140],w:[62,158],p:[104,80],k:[132,100],f:[158,120]},
 bulg:{h:[101,57],n:[98,70],e:[98,94],w:[98,116],p:[96,116],k:[122,136],f:[122,158],k2:[74,146],f2:[48,121]},
 lunge:{h:[100,54],n:[100,68],e:[100,90],w:[100,110],p:[100,108],k:[126,130],f:[126,158],k2:[84,150],f2:[58,156]},
 pistol:{h:[118,70],n:[108,82],e:[132,88],w:[154,90],p:[90,124],k:[118,128],f:[100,158],k2:[130,122],f2:[168,118]},
 knees:{h:[106,60],n:[100,70],e:[100,50],w:[100,30],p:[100,120],k:[128,106],f:[128,134]},
 legs:{h:[106,60],n:[100,70],e:[100,50],w:[100,30],p:[100,120],k:[126,120],f:[152,120]},
 t2b:{h:[110,62],n:[102,72],e:[100,50],w:[100,30],p:[96,118],k:[106,78],f:[114,38]},
 high:{h:[104,42],n:[96,58],e:[80,64],w:[100,70],p:[92,106],k:[98,132],f:[90,156]},
 low:{h:[128,70],n:[114,78],e:[98,86],w:[110,96],p:[84,112],k:[68,136],f:[56,158]},
 trans:{h:[120,34],n:[106,42],e:[88,46],w:[100,60],p:[94,90],k:[90,116],f:[80,138]},
 inclH:{h:[134,58],n:[124,68],e:[138,80],w:[150,72],p:[84,114],k:[62,136],f:[44,158]},
 kneeP:{h:[162,103],n:[148,111],e:[148,134],w:[148,158],p:[100,136],k:[66,156],f:[40,142]},
 lpull:{h:[106,18],n:[100,42],e:[86,52],w:[100,30],p:[98,94],k:[124,94],f:[150,94]},
 rowK:{h:[141,95],n:[127,104],e:[115,110],w:[136,88],p:[84,134],k:[62,118],f:[52,158]},
 rowArch:{h:[141,95],n:[127,104],e:[115,110],w:[136,88],p:[78,133],k:[54,146],f:[30,157],e2:[152,96],w2:[176,88]},
 tuckFL:{h:[118,64],n:[104,62],e:[102,46],w:[100,30],p:[66,64],k:[86,44],f:[70,40]},
 advFL:{h:[118,64],n:[104,62],e:[102,46],w:[100,30],p:[62,64],k:[62,40],f:[40,42]},
 fl:{h:[118,64],n:[104,62],e:[102,46],w:[100,30],p:[62,64],k:[36,64],f:[10,64]},
 pseudo:{h:[160,108],n:[148,116],e:[138,138],w:[124,158],p:[90,134],k:[60,145],f:[30,156]},
 wallHS:{h:[110,132],n:[124,118],e:[121,138],w:[120,158],p:[134,72],k:[140,46],f:[144,20]},
 stepUp:{h:[104,24],n:[102,38],e:[102,60],w:[102,80],p:[102,88],k:[120,104],f:[118,124],k2:[96,120],f2:[94,156]},
 shrimp:{h:[110,54],n:[104,68],e:[82,100],w:[66,124],p:[96,112],k:[124,132],f:[118,158],k2:[86,150],f2:[64,128]},
 nordic:{h:[124,86],n:[112,96],e:[124,112],w:[136,126],p:[84,126],k:[60,156],f:[24,156]},
 deadbug:{h:[40,148],n:[54,152],e:[56,128],w:[58,104],p:[100,154],k:[102,122],f:[134,122],k2:[118,132],f2:[150,150]},
 superman:{h:[56,140],n:[70,148],e:[48,140],w:[26,134],p:[110,154],k:[140,150],f:[170,142]},
 tuckSit:{h:[98,32],n:[96,46],e:[96,66],w:[96,86],p:[96,94],k:[120,84],f:[122,108]},
 pknees:{h:[100,34],n:[100,48],e:[100,67],w:[100,86],p:[100,100],k:[124,86],f:[126,112]},
 climber:{h:[162,103],n:[148,111],e:[148,134],w:[148,158],p:[96,130],k:[124,140],f:[104,154],k2:[64,144],f2:[34,156]},
 wallsit:{h:[90,76],n:[88,90],e:[98,112],w:[110,128],p:[88,130],k:[126,130],f:[126,158]},
 bridge1:{h:[36,150],n:[50,152],e:[62,156],w:[78,157],p:[108,126],k:[138,116],f:[150,158],k2:[134,114],f2:[162,102]},
 crow:{h:[138,128],n:[118,122],e:[120,140],w:[122,158],p:[86,106],k:[112,128],f:[90,134]},
 headst:{h:[110,150],n:[110,134],e:[94,146],w:[86,158],p:[110,88],k:[110,60],f:[110,32]},
 wwalk:{h:[90,132],n:[100,120],e:[98,140],w:[96,158],p:[126,100],k:[140,94],f:[152,86]},
 pushW:{h:[30,128],n:[42,120],e:[42,140],w:[42,158],p:[94,138],k:[120,147],f:[148,156]},
 c2w:{h:[130,134],n:[138,120],e:[136,140],w:[136,158],p:[140,72],k:[142,46],f:[144,20]},
 freeHS:{h:[92,134],n:[100,120],e:[100,140],w:[100,158],p:[100,72],k:[100,46],f:[100,20],k2:[100,46],f2:[100,20]},
 kickA:{h:[104,40],n:[102,54],e:[106,32],w:[110,12],p:[100,100],k:[124,126],f:[128,158],k2:[84,128],f2:[64,156]},
 kickB:{h:[108,136],n:[116,122],e:[118,140],w:[120,158],p:[104,96],k:[90,70],f:[78,46],k2:[100,126],f2:[92,156]},
 wallHSoff:{h:[110,132],n:[124,118],e:[121,138],w:[120,158],p:[128,72],k:[130,46],f:[132,20]},
 invHang:{h:[94,118],n:[98,104],e:[99,82],w:[100,60],p:[104,58],k:[106,32],f:[108,6]},
 tuckInv:{h:[92,110],n:[98,96],e:[99,78],w:[100,60],p:[108,80],k:[126,62],f:[112,46]},
 towel:{h:[92,48],n:[100,60],e:[114,76],w:[132,72],p:[116,104],k:[128,128],f:[140,158]},
 towelDown:{h:[80,62],n:[90,74],e:[110,74],w:[130,74],p:[110,110],k:[126,132],f:[140,158]},
 lrf:{h:[30,150],n:[44,152],e:[60,156],w:[76,157],p:[100,154],k:[130,154],f:[160,154]},
 lrfUp:{h:[30,150],n:[44,152],e:[60,156],w:[76,157],p:[100,154],k:[110,126],f:[118,98]},
 vupA:{h:[40,146],n:[54,150],e:[36,140],w:[18,136],p:[100,154],k:[130,152],f:[160,150]},
 vupB:{h:[72,108],n:[80,120],e:[100,104],w:[118,92],p:[100,154],k:[116,124],f:[130,96]},
 ytwDown:{h:[56,146],n:[70,150],e:[48,152],w:[26,154],p:[110,154],k:[140,152],f:[170,150]},
 standF:{h:[102,30],n:[100,44],e:[120,46],w:[140,46],p:[100,102],k:[102,130],f:[100,158]},
 rowDown:{h:[142,122],n:[130,126],e:[133,107],w:[136,88],p:[80,141],k:[55,149],f:[30,157]},
 rowKDown:{h:[142,122],n:[130,126],e:[133,107],w:[136,88],p:[90,146],k:[64,124],f:[52,158]},
 rowEDown:{h:[142,122],n:[130,126],e:[133,107],w:[136,88],p:[82,128],k:[57,131],f:[32,134]},
 inclDown:{h:[158,100],n:[146,108],e:[134,114],w:[156,120],p:[88,130],k:[58,144],f:[30,158]},
 inclHDown:{h:[148,66],n:[136,74],e:[128,82],w:[150,72],p:[88,116],k:[64,137],f:[44,158]},
 sbdDown:{h:[112,70],n:[104,82],e:[82,92],w:[100,86],p:[96,124],k:[100,148],f:[94,172]},
 benchDown:{h:[92,82],n:[88,96],e:[68,100],w:[86,110],p:[102,134],k:[140,128],f:[150,158]},
 hsDown:{h:[110,150],n:[124,136],e:[106,146],w:[120,158],p:[134,90],k:[140,64],f:[144,38]},
 lungeUp:{h:[100,30],n:[100,44],e:[100,66],w:[100,86],p:[100,86],k:[116,122],f:[126,158],k2:[84,122],f2:[64,156]},
 bulgUp:{h:[101,34],n:[98,47],e:[98,71],w:[98,93],p:[96,96],k:[116,128],f:[122,158],k2:[72,112],f2:[48,121]},
 pistolUp:{h:[104,30],n:[100,44],e:[120,48],w:[140,50],p:[100,102],k:[102,130],f:[100,158],k2:[124,110],f2:[150,112]},
 shrimpUp:{h:[106,28],n:[102,42],e:[86,70],w:[72,96],p:[98,86],k:[110,120],f:[118,158],k2:[86,112],f2:[70,98]},
 stepTop:{h:[120,8],n:[118,22],e:[118,44],w:[118,64],p:[118,72],k:[118,98],f:[118,124],k2:[112,100],f2:[108,124]},
 bridgeDown:{h:[36,150],n:[50,152],e:[62,156],w:[78,157],p:[104,152],k:[136,122],f:[150,158]},
 bridge1Down:{h:[36,150],n:[50,152],e:[62,156],w:[78,157],p:[104,152],k:[136,122],f:[150,158],k2:[130,138],f2:[158,128]},
 nordicUp:{h:[68,46],n:[66,60],e:[70,82],w:[76,104],p:[64,110],k:[60,156],f:[24,156]},
 climber2:{h:[162,103],n:[148,111],e:[148,134],w:[148,158],p:[96,130],k:[64,144],f:[34,156],k2:[124,140],f2:[104,154]},
 deadbug2:{h:[40,148],n:[54,152],e:[38,134],w:[20,124],p:[100,154],k:[118,132],f:[150,150],k2:[102,122],f2:[134,122]},
 lhang:{h:[106,60],n:[100,70],e:[100,50],w:[100,30],p:[100,122],k:[126,122],f:[152,122]}
};
const sh=(q,dx,dy)=>Object.fromEntries(Object.entries(q).map(([k,v])=>[k,[v[0]+dx,v[1]+dy]]));
const pd=q=>({...q,n:[q.n[0],q.n[1]+22],h:[q.h[0],q.h[1]+22],e:[q.w[0]-18,q.w[1]-12],p:[q.p[0],q.p[1]+10],k:[q.k[0],q.k[1]+4]});
const pkd=q=>({...q,n:[q.n[0]+6,q.n[1]+12],h:[q.h[0]+4,q.h[1]+16],e:[q.w[0]+18,q.w[1]-10]});
const svg=s=>`<svg viewBox="0 0 200 180" role="img" aria-hidden="true">${s}</svg>`;
const BAR=bar(100,30);

/* eq: alta = barra alta, par = paralelas, baja = barra baja, suelo = suelo */
const E={
 hang:{n:'Colgado activo',eq:'alta',u:'s',lv:1,m:'Agarre y hombros',cue:'Cuélgate y baja los hombros, alejándolos de las orejas, sin doblar los codos. Cuerpo firme.',easy:'Pies apoyados en un cajón o banco.',hard:'Colgado a una mano, alternando.',s:body(P.hang)+BAR+arr(136,110,136,80)+hold(160,150)},
 scap:{n:'Retracciones escapulares',eq:'alta',lv:1,m:'Espalda alta',cue:'Colgado con brazos estirados, sube unos centímetros solo bajando y juntando las escápulas.',easy:'Hazlas en remo australiano.',hard:'Pausa de 2 s arriba.',s:body(P.hang)+BAR+arr(136,96,136,74)},
 neg:{n:'Negativas de dominada',eq:'alta',lv:1,m:'Espalda y bíceps',cue:'Sube saltando hasta tener el mentón sobre la barra y baja lo más lento que puedas.',easy:'Bajada de 3 s.',hard:'Bajada de 8 s; luego intenta la dominada completa.',s:body(P.pullTop)+BAR+arr(140,54,140,112,'5 s')},
 pull:{n:'Dominada estricta',eq:'alta',lv:2,m:'Espalda y bíceps',cue:'Agarre prono algo más ancho que los hombros. Desde brazos estirados hasta el mentón sobre la barra, sin balanceo.',easy:'Negativas o dominada con banda.',hard:'Pausa de 2 s arriba o dominada arquero.',s:body(P.pullTop)+BAR+arr(140,120,140,62)},
 chin:{n:'Dominada supina',eq:'alta',lv:2,m:'Bíceps y espalda',cue:'Palmas hacia ti, al ancho de los hombros. Lleva el pecho hacia la barra y baja completo.',easy:'Negativas supinas.',hard:'Bajada lenta de 4 s.',s:body(P.pullTop)+BAR+arr(140,120,140,62)+`<text x="20" y="40" font-size="13" font-weight="800" fill="${F}" style="font-family:Archivo,sans-serif">palmas</text><text x="20" y="56" font-size="13" font-weight="800" fill="${F}" style="font-family:Archivo,sans-serif">hacia ti</text>`},
 wide:{n:'Dominada abierta',eq:'alta',lv:2,m:'Dorsales',cue:'Agarre bastante más ancho que los hombros. Saca el pecho y lleva los codos hacia las costillas.',easy:'Dominada normal.',hard:'Pausa arriba de 2 s.',s:body(P.pullTop)+BAR+arr(140,120,140,62)+arr(60,30,30,30)+arr(140,30,170,30)},
 chest:{n:'Dominada explosiva al pecho',eq:'alta',lv:2,m:'Espalda, potencia',cue:'Tira lo más rápido que puedas, llevando la barra al pecho. Velocidad, no cantidad.',easy:'Dominada normal lo más rápido posible.',hard:'Dominada alta a la cintura.',s:body(P.chest)+BAR+arr(140,126,140,56)},
 archer:{n:'Dominada arquero',eq:'alta',lv:3,m:'Espalda y bíceps, un brazo',cue:'Agarre muy ancho: sube hacia una mano mientras el otro brazo queda casi estirado. Alterna lados.',easy:'Dominada abierta con pausa.',hard:'Dominada a un brazo asistida.',s:body(P.archer)+bar(92,30)+bar(156,30)+`<line x1="60" y1="30" x2="180" y2="30" stroke="${B}" stroke-width="3" opacity=".4"/>`+arr(40,120,40,62)},
 high:{n:'Dominada alta a la cintura',eq:'alta',lv:3,m:'Espalda, potencia',cue:'Explosiva, con un pequeño balanceo hacia atrás. Busca que la barra llegue al ombligo.',easy:'Dominada explosiva al pecho.',hard:'Muscle up.',s:body(P.high)+bar(100,70)+arr(140,160,140,104)},
 knees:{n:'Rodillas al pecho colgado',eq:'alta',lv:1,m:'Abdomen',cue:'Colgado activo, sube las rodillas hacia el pecho sin balancearte y baja lento.',easy:'En las paralelas, con los brazos de apoyo.',hard:'Piernas estiradas.',s:body(P.knees)+BAR+arr(164,150,164,112)},
 legs:{n:'Elevación de piernas colgado',eq:'alta',lv:2,m:'Abdomen y flexores',cue:'Piernas estiradas hasta la horizontal, sin balanceo. Baja en 2 s.',easy:'Rodillas al pecho.',hard:'Pies a la barra.',s:body(P.legs)+BAR+arr(164,164,164,128)},
 t2b:{n:'Pies a la barra',eq:'alta',lv:3,m:'Abdomen completo',cue:'Desde colgado activo, lleva los empeines hasta tocar la barra con las piernas casi estiradas.',easy:'Elevación de piernas a la horizontal.',hard:'Bajada de 4 s.',s:body(P.t2b)+BAR+arr(150,120,150,52)},
 low:{n:'Transición en barra baja',eq:'baja',lv:2,m:'Técnica de muscle up',cue:'Barra a la altura del pecho, pies en el suelo. Ensaya pasar el pecho por encima rotando las muñecas.',easy:'Ayúdate más con las piernas.',hard:'Barra más alta, menos ayuda.',s:floor()+post(110,96)+body(P.low)+bar(110,96)+arr(78,80,98,64)},
 band:{n:'Muscle up asistido',eq:'alta',lv:3,m:'Técnica de muscle up',cue:'Con banda bajo las rodillas o saltando desde un cajón. Haz el movimiento completo.',easy:'Banda más gruesa o salto más alto.',hard:'Banda más fina.',s:`<path d="M100 60 L84 118 M100 60 L96 118 M84 118 Q90 124 96 118" stroke="${B}" stroke-width="3" fill="none"/>`+body(P.trans)+bar(100,60)+arr(146,120,146,70)},
 negmu:{n:'Negativas de muscle up',eq:'alta',lv:3,m:'Técnica de muscle up',cue:'Sube saltando a la posición de arriba y baja controlando la transición hasta colgado.',easy:'Baja solo hasta la transición.',hard:'Bajada de 8 s.',s:body(P.sbd)+bar(100,86)+arr(140,40,140,110,'5 s')},
 mu:{n:'Muscle up',eq:'alta',lv:3,m:'Cuerpo completo',cue:'Colgado activo, tirón explosivo a la cintura, transición rápida y empuje hasta arriba.',easy:'Muscle up asistido.',hard:'2 o 3 seguidos, sin balanceo.',s:body(P.trans)+bar(100,60)+arr(150,128,150,60)},
 row:{n:'Remo australiano',eq:'baja',lv:1,m:'Espalda y bíceps',cue:'Cuerpo recto como tabla y el pecho a la barra. Aprieta las escápulas arriba.',easy:'Rodillas dobladas o barra más alta.',hard:'Pies elevados.',s:floor()+post(136,88)+body(P.row)+bar(136,88)+arr(108,138,122,118)},
 rowE:{n:'Remo con pies elevados',eq:'baja',lv:2,m:'Espalda y bíceps',cue:'Pies sobre un banco u otra barra baja, cuerpo recto. Pecho a la barra con pausa de 1 s.',easy:'Remo australiano normal.',hard:'Remo arquero.',s:floor()+post(136,86)+box(12,136,40,24)+body(P.rowE)+bar(136,86)+arr(108,126,122,106)},
 incl:{n:'Flexiones inclinadas',eq:'baja',lv:1,m:'Pecho y tríceps',cue:'Manos en la barra baja, cuerpo recto. Lleva el pecho a la barra.',easy:'Barra más alta.',hard:'Barra más baja o flexiones en el suelo.',s:floor()+post(156,120)+body(P.incl)+bar(156,120)+arr(120,70,128,92)},
 sbd:{n:'Fondos en barra recta',eq:'baja',lv:2,m:'Tríceps y pecho',cue:'Barra a la altura de la cadera. Inclina el pecho sobre la barra y empuja hasta estirar los brazos.',easy:'Pies apoyados en el suelo.',hard:'Barra alta, sin apoyo.',s:body(P.sbd)+bar(100,86)+arr(136,42,136,80)},
 bench:{n:'Fondos en banco',eq:'banco',lv:1,m:'Tríceps',cue:'Manos en un banco o barra baja detrás. Baja hasta que el brazo quede paralelo al suelo.',easy:'Rodillas dobladas.',hard:'Piernas estiradas o fondos en paralelas.',s:floor()+box(38,110,52,50)+body(P.bench)+arr(56,64,56,96)},
 support:{n:'Soporte en paralelas',eq:'par',u:'s',lv:1,m:'Hombros y tríceps',cue:'Brazos estirados, hombros abajo y lejos de las orejas, cuerpo firme.',easy:'Pies apoyados ligeramente.',hard:'L-sit.',s:pbar(86)+body(P.support)+hold(160,50)},
 negdip:{n:'Negativas de fondo',eq:'par',lv:1,m:'Pecho y tríceps',cue:'Empieza arriba en las paralelas y baja en 4 s hasta que el hombro quede a la altura del codo.',easy:'Bajada más corta.',hard:'Fondo completo.',s:pbar(100)+body(P.dip)+arr(136,50,136,86,'4 s')},
 dip:{n:'Fondos en paralelas',eq:'par',lv:2,m:'Pecho y tríceps',cue:'Baja hasta que el hombro quede a la altura del codo, torso algo inclinado, y empuja hasta arriba.',easy:'Negativas de fondo.',hard:'Bajada lenta de 4 s o fondos en barra recta.',s:pbar(100)+body(P.dip)+arr(136,86,136,50)},
 lsit:{n:'L-sit en paralelas',eq:'par',u:'s',lv:3,m:'Abdomen y hombros',cue:'Desde el soporte, sube las piernas estiradas a la horizontal y mantén.',easy:'Una pierna doblada o rodillas al pecho.',hard:'Más tiempo, piernas más altas.',s:pbar(86)+body(P.lsit)+hold(60,130)},
 push:{n:'Flexiones',eq:'suelo',lv:1,m:'Pecho y tríceps',cue:'Codos a unos 45° del cuerpo, cuerpo recto y pecho casi al suelo.',easy:'Flexiones inclinadas en barra baja.',hard:'Pies elevados o diamante.',s:floor()+body(P.push)+arr(178,106,178,140)},
 diamond:{n:'Flexiones diamante',eq:'suelo',lv:2,m:'Tríceps',cue:'Manos juntas bajo el pecho, formando un rombo con los dedos. Codos pegados al cuerpo.',easy:'Manos al ancho de hombros, codos pegados.',hard:'Pies elevados.',s:floor()+body(P.push)+arr(178,106,178,140)+`<path d="M140 166 L148 160 L156 166 L148 172 Z" fill="${B}"/>`},
 decl:{n:'Flexiones con pies elevados',eq:'banco',lv:2,m:'Pecho alto y hombros',cue:'Pies sobre un banco o la barra baja, manos en el suelo. Cuerpo recto, pecho al suelo.',easy:'Flexiones normales.',hard:'Pies más altos.',s:floor()+box(12,127,42,33)+body(P.decl)+arr(178,112,178,146)},
 archP:{n:'Flexiones arquero',eq:'suelo',lv:3,m:'Pecho y tríceps, un brazo',cue:'Manos muy abiertas: baja hacia un lado mientras el otro brazo queda estirado. Alterna lados.',easy:'Flexiones abiertas.',hard:'Flexión a un brazo asistida.',s:floor()+body(P.archP)+arr(110,96,110,128)},
 pike:{n:'Flexiones en pica',eq:'suelo',lv:2,m:'Hombros',cue:'Cadera alta y la cabeza baja delante de las manos, formando un triángulo.',easy:'Menos inclinación.',hard:'Pies elevados.',s:floor()+body(P.pike)+arr(38,104,38,140)},
 pikeE:{n:'Pica con pies elevados',eq:'banco',lv:3,m:'Hombros',cue:'Pies en un banco o barra baja, cadera sobre los hombros. La cabeza baja delante de las manos.',easy:'Flexiones en pica en el suelo.',hard:'Pies más altos.',s:floor()+box(140,122,44,38)+body(P.pikeE)+arr(38,104,38,140)},
 squat:{n:'Sentadilla',eq:'suelo',lv:1,m:'Piernas y glúteos',cue:'Peso en todo el pie, rodillas siguiendo la punta de los pies, espalda neutra.',easy:'Sentadilla a un banco.',hard:'Pausa de 2 s abajo o con salto.',s:floor()+body(P.squat)+arr(52,96,52,134)},
 jump:{n:'Sentadilla con salto',eq:'suelo',lv:2,m:'Piernas, potencia',cue:'Baja a sentadilla y salta lo más alto que puedas. Aterriza suave, con rodillas flexionadas.',easy:'Sentadilla rápida sin salto.',hard:'Salto a un banco.',s:floor()+body(P.squat)+arr(52,140,52,92)},
 lunge:{n:'Zancadas',eq:'suelo',lv:1,m:'Piernas y glúteos',cue:'Paso largo, baja hasta que la rodilla de atrás casi toque el suelo. Torso recto.',easy:'Paso más corto, con apoyo en la barra.',hard:'Sentadilla búlgara.',s:floor()+body(P.lunge)+arr(160,70,160,106)},
 bulg:{n:'Sentadilla búlgara',eq:'banco',lv:2,m:'Piernas y glúteos',cue:'Pie trasero en un banco o barra baja. Baja recto hasta que la rodilla de atrás casi toque el suelo.',easy:'Zancadas.',hard:'Bajada de 3 s o con salto.',s:floor()+box(18,121,46,39)+body(P.bulg)+arr(156,76,156,112)},
 pistol:{n:'Sentadilla a una pierna',eq:'suelo',lv:3,m:'Piernas, equilibrio',cue:'Una pierna estirada adelante, baja sobre la otra. Si lo necesitas, sujétate de una barra baja o un marco de puerta.',easy:'Sentada a un banco con una pierna.',hard:'Sin ayuda y con pausa abajo.',s:floor()+body(P.pistol)+arr(40,90,40,128)},
 calf:{n:'Elevación de talones',eq:'suelo',lv:1,m:'Pantorrillas',cue:'Puntas en un borde o escalón, talones abajo. Sube lo más alto que puedas y baja lento.',easy:'En el suelo, con las dos piernas.',hard:'A una pierna.',s:floor()+box(80,150,44,10)+body(P.stand)+arr(140,140,140,108)},
 bridge:{n:'Puente de glúteo',eq:'suelo',lv:1,m:'Glúteos',cue:'Acostado, pies cerca de la cadera. Sube la cadera apretando glúteos y mantén 1 s arriba.',easy:'Rango más corto.',hard:'A una pierna o pies elevados.',s:floor()+body(P.bridge)+arr(108,156,108,138)},
 plank:{n:'Plancha',eq:'suelo',u:'s',lv:1,m:'Abdomen',cue:'Antebrazos en el suelo, cuerpo recto de cabeza a talones. Aprieta abdomen y glúteos.',easy:'Rodillas apoyadas.',hard:'Hollow body o plancha con una pierna.',s:floor()+body(P.plank)+hold(100,90)},
 hollow:{n:'Hollow body',eq:'suelo',u:'s',lv:1,m:'Abdomen',cue:'Zona lumbar pegada al suelo. Brazos y piernas estirados, a pocos centímetros del suelo.',easy:'Rodillas dobladas al pecho.',hard:'Balanceo en hollow.',s:floor()+body(P.hollow)+hold(100,90)},
 apull:{n:'Dominada asistida con pies',eq:'alta',lv:1,m:'Espalda y bíceps',cue:'Pies apoyados en un cajón o en la barra baja. Tira con los brazos y ayúdate con las piernas solo lo necesario.',easy:'Más ayuda de las piernas.',hard:'Negativas de dominada.',s:box(66,146,60,14)+body(P.pullTop)+BAR+arr(140,120,140,62)},
 lpull:{n:'Dominada en L',eq:'alta',lv:3,m:'Espalda y abdomen',cue:'Piernas estiradas a la horizontal durante toda la dominada. Sin balanceo.',easy:'Rodillas recogidas.',hard:'Dominada arquero en L.',s:body(P.lpull)+BAR+arr(40,120,40,62)},
 typew:{n:'Dominada máquina de escribir',eq:'alta',lv:3,m:'Espalda, un brazo',cue:'Agarre muy ancho. Sube, desplázate arriba de la barra hacia una mano y luego hacia la otra antes de bajar.',easy:'Dominada arquero.',hard:'Negativa a un brazo.',s:body(P.archer)+bar(92,30)+bar(156,30)+`<line x1="60" y1="30" x2="180" y2="30" stroke="${B}" stroke-width="3" opacity=".4"/>`+arr(70,10,150,10)+arr(150,10,70,10)},
 oaneg:{n:'Negativa a un brazo',eq:'alta',lv:3,m:'Espalda y bíceps',cue:'Sube con los dos brazos, suelta una mano y baja con un solo brazo lo más lento que puedas.',easy:'Dominada arquero.',hard:'Bajada de 5 s o más.',s:body(P.pullTop)+BAR+arr(140,54,140,112,'1 brazo')},
 rowK:{n:'Remo con rodillas dobladas',eq:'baja',lv:1,m:'Espalda y bíceps',cue:'Rodillas dobladas y pies cerca de la barra. Cadera arriba, pecho a la barra.',easy:'Barra más alta, cuerpo más vertical.',hard:'Remo australiano con piernas estiradas.',s:floor()+post(136,88)+body(P.rowK)+bar(136,88)+arr(108,138,122,118)},
 rowSup:{n:'Remo supino',eq:'baja',lv:1,m:'Bíceps y espalda',cue:'Como el remo australiano, pero con las palmas hacia ti. Codos pegados al cuerpo.',easy:'Rodillas dobladas.',hard:'Pies elevados.',s:floor()+post(136,88)+body(P.row)+bar(136,88)+arr(108,138,122,118)},
 rowArch:{n:'Remo arquero',eq:'baja',lv:3,m:'Espalda, un brazo',cue:'Agarre muy ancho: tira hacia una mano mientras el otro brazo queda estirado. Alterna lados.',easy:'Remo con pies elevados.',hard:'Remo a un brazo.',s:floor()+post(136,88)+`<line x1="100" y1="88" x2="186" y2="88" stroke="${B}" stroke-width="3" opacity=".4"/>`+body(P.rowArch)+bar(136,88)+bar(176,88)+arr(108,138,122,118)},
 tuckFL:{n:'Front lever recogido',eq:'alta',u:'s',lv:2,m:'Espalda y abdomen',cue:'Colgado con brazos estirados, lleva la espalda a la horizontal con las rodillas pegadas al pecho. Escápulas abajo.',easy:'Colgado activo con rodillas al pecho.',hard:'Recogido avanzado.',s:body(P.tuckFL)+BAR+hold(160,110)},
 advFL:{n:'Front lever recogido avanzado',eq:'alta',u:'s',lv:3,m:'Espalda y abdomen',cue:'Espalda plana y horizontal, muslos en 90° con el torso. Brazos estirados.',easy:'Front lever recogido.',hard:'Front lever completo.',s:body(P.advFL)+BAR+hold(160,110)},
 fl:{n:'Front lever',eq:'alta',u:'s',lv:3,m:'Cuerpo completo',cue:'Cuerpo recto y horizontal bajo la barra, brazos estirados. Aprieta glúteos y abdomen.',easy:'Con las piernas abiertas o una pierna recogida.',hard:'Más tiempo o remos en front lever.',s:body(P.fl)+BAR+hold(160,110)},
 wallP:{n:'Flexiones en barra alta',eq:'baja',lv:1,m:'Pecho y tríceps',cue:'Manos en una barra a la altura del pecho, cuerpo recto. Lleva el pecho a la barra.',easy:'Más cerca de la barra.',hard:'Flexiones inclinadas en barra baja.',s:floor()+post(150,72)+body(P.inclH)+bar(150,72)+arr(100,46,112,66)},
 kneeP:{n:'Flexiones de rodillas',eq:'suelo',lv:1,m:'Pecho y tríceps',cue:'Rodillas apoyadas, cuerpo recto de la cabeza a las rodillas. Pecho casi al suelo.',easy:'Flexiones inclinadas.',hard:'Flexiones completas.',s:floor()+body(P.kneeP)+arr(178,106,178,140)},
 scapP:{n:'Flexión escapular',eq:'suelo',lv:1,m:'Serrato y hombros',cue:'En posición de flexión con brazos estirados, junta y separa las escápulas sin doblar los codos.',easy:'De rodillas.',hard:'Con pausa de 2 s.',s:floor()+body(P.push)+arr(120,94,120,112)+arr(120,112,120,94)},
 pseudo:{n:'Flexión pseudo plancha',eq:'suelo',lv:3,m:'Pecho, hombros y abdomen',cue:'Manos a la altura de la cintura con dedos hacia afuera, hombros por delante de las manos. Mantén esa inclinación al bajar.',easy:'Menos inclinación.',hard:'Manos más atrás.',s:floor()+body(P.pseudo)+arr(178,106,178,140)},
 wallHS:{n:'Parada de manos contra la pared',eq:'suelo',u:'s',lv:2,m:'Hombros y equilibrio',cue:'Manos a un palmo de la pared o poste, sube y apoya los talones. Brazos estirados, empuja el suelo.',easy:'Pica con pies elevados.',hard:'Separar los pies de la pared.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.wallHS)+hold(50,60)},
 hspuNeg:{n:'Negativa de flexión en parada',eq:'suelo',lv:3,m:'Hombros y tríceps',cue:'En parada contra la pared, baja en 4 a 5 s hasta apoyar la cabeza suavemente. Baja los pies y repite.',easy:'Pica con pies elevados.',hard:'Flexión en parada completa.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.wallHS)+arr(60,40,60,100,'5 s')},
 hspu:{n:'Flexión en parada contra la pared',eq:'suelo',lv:3,m:'Hombros y tríceps',cue:'En parada contra la pared, baja hasta que la cabeza casi toque el suelo y empuja hasta estirar los brazos.',easy:'Negativas.',hard:'Más rango, con las manos sobre dos apoyos.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.wallHS)+arr(60,100,60,40)},
 squatBox:{n:'Sentadilla a banco',eq:'banco',lv:1,m:'Piernas y glúteos',cue:'Baja hasta tocar el banco con los glúteos, sin dejarte caer, y sube empujando el suelo.',easy:'Banco más alto.',hard:'Sentadilla completa.',s:floor()+box(56,128,38,32)+body(P.squat)+arr(30,96,30,134)},
 stepUp:{n:'Subida a banco',eq:'banco',lv:1,m:'Piernas y glúteos',cue:'Un pie arriba del banco, sube empujando con esa pierna sin impulsarte con la de abajo. Alterna.',easy:'Banco más bajo.',hard:'Banco más alto o bajada lenta.',s:floor()+box(96,126,54,34)+body(P.stepUp)+arr(166,100,166,64)},
 shrimp:{n:'Sentadilla shrimp',eq:'suelo',lv:3,m:'Piernas, una pierna',cue:'Toma el pie de atrás con la mano y baja hasta que esa rodilla toque el suelo. Sube con la pierna de adelante.',easy:'Sentadilla búlgara.',hard:'Sin tomar el pie, con los brazos adelante.',s:floor()+body(P.shrimp)+arr(160,70,160,106)},
 pistolBox:{n:'Sentadilla a una pierna a banco',eq:'banco',lv:2,m:'Piernas, una pierna',cue:'Una pierna estirada adelante, baja sobre la otra hasta sentarte en el banco y sube sin impulso.',easy:'Banco más alto.',hard:'Sentadilla a una pierna completa.',s:floor()+box(64,128,38,32)+body(P.pistol)+arr(40,90,40,128)},
 nordic:{n:'Curl nórdico',eq:'baja',lv:3,m:'Isquiotibiales',cue:'De rodillas con los talones enganchados bajo la barra baja. Baja el torso recto lo más lento que puedas y frena con las manos.',easy:'Rango más corto.',hard:'Subir sin empujar con las manos.',s:floor()+bar(24,146)+body(P.nordic)+arr(160,70,172,110)},
 bridge1:{n:'Puente de glúteo a una pierna',eq:'suelo',lv:2,m:'Glúteos',cue:'Una pierna estirada en el aire. Sube la cadera con la otra apretando el glúteo, sin girar la pelvis.',easy:'Puente con las dos piernas.',hard:'Pie apoyado en un banco.',s:floor()+body(P.bridge1)+arr(108,156,108,138)},
 superman:{n:'Superman',eq:'suelo',u:'s',lv:1,m:'Lumbares y glúteos',cue:'Boca abajo, levanta brazos y piernas estirados unos centímetros y mantén. Cuello neutro.',easy:'Solo brazos o solo piernas.',hard:'Más tiempo.',s:floor()+body(P.superman)+hold(100,90)},
 deadbug:{n:'Dead bug',eq:'suelo',lv:1,m:'Abdomen',cue:'Boca arriba, lumbar pegada al suelo. Estira un brazo y la pierna contraria sin despegar la espalda. Alterna.',easy:'Solo piernas.',hard:'Más lento, pausa de 2 s.',s:floor()+body(P.deadbug)},
 sideP:{n:'Plancha lateral',eq:'suelo',u:'s',lv:1,m:'Oblicuos',cue:'Apoyado en un antebrazo y el costado de los pies, cadera arriba en línea recta. Cambia de lado.',easy:'Rodillas apoyadas.',hard:'Levanta la pierna de arriba.',s:floor()+body(P.plank)+hold(90,90,'lateral')},
 tuckSit:{n:'L-sit recogido',eq:'par',u:'s',lv:2,m:'Abdomen y hombros',cue:'En las paralelas, brazos estirados, sube las rodillas al pecho y mantén.',easy:'Una pierna apoyada.',hard:'L-sit con piernas estiradas.',s:pbar(86)+body(P.tuckSit)+hold(160,50)},
 pknees:{n:'Rodillas al pecho en paralelas',eq:'par',lv:1,m:'Abdomen',cue:'En soporte con brazos estirados, sube las rodillas al pecho y baja lento sin balancearte.',easy:'Una pierna a la vez.',hard:'Piernas estiradas.',s:pbar(86)+body(P.pknees)+arr(170,126,170,92)},
 climber:{n:'Escaladores',eq:'suelo',u:'s',lv:1,m:'Abdomen y cardio',cue:'En posición de flexión, lleva las rodillas al pecho alternando, rápido y con la cadera baja.',easy:'Más lento.',hard:'Más rápido o más tiempo.',s:floor()+body(P.climber)+arr(76,118,108,118)},
 burpee:{n:'Burpees',eq:'suelo',lv:2,m:'Cuerpo completo y cardio',cue:'Baja a sentadilla, apoya las manos, salta atrás a flexión, vuelve y salta arriba con los brazos estirados.',easy:'Sin flexión y sin salto.',hard:'Con flexión y salto alto.',s:floor()+body(P.squat)+arr(52,140,52,92)+`<text x="122" y="40" font-size="14" font-weight="800" fill="${F}" style="font-family:Archivo,sans-serif">+ flexión</text>`},
 wallsit:{n:'Sentadilla isométrica',eq:'suelo',u:'s',lv:1,m:'Cuádriceps',cue:'Espalda apoyada en un poste o pared, muslos paralelos al suelo. Mantén sin apoyar las manos.',easy:'Menos profundidad.',hard:'Más tiempo o a una pierna.',s:floor()+`<line x1="76" y1="40" x2="76" y2="160" stroke="${F2}" stroke-width="5"/>`+body(P.wallsit)+hold(150,60)}
,
 crow:{n:'Cuervo',eq:'suelo',u:'s',lv:2,m:'Equilibrio sobre las manos',cue:'Manos al ancho de hombros, rodillas apoyadas en la parte de atrás de los brazos. Inclínate adelante hasta despegar los pies.',easy:'Un pie a la vez.',hard:'Más tiempo o cuervo con brazos estirados.',s:floor()+body(P.crow)+hold(50,60)},
 headst:{n:'Parada de cabeza (trípode)',eq:'suelo',u:'s',lv:2,m:'Hombros, abdomen y equilibrio',cue:'Cabeza y manos forman un triángulo en el suelo. Sube con las rodillas recogidas y luego estira las piernas. Peso en las manos, no en el cuello.',easy:'Rodillas apoyadas en los codos.',hard:'Piernas estiradas más tiempo.',s:floor()+body(P.headst)+hold(160,60)},
 wwalk:{n:'Caminata por la pared',eq:'suelo',lv:2,m:'Hombros y confianza invertido',cue:'En plancha con los pies junto a la pared, sube los pies por la pared mientras acercas las manos. Baja igual de controlado.',easy:'Sube solo hasta la mitad.',hard:'Llega con el pecho a la pared.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.wwalk)+arr(176,140,176,80)},
 c2w:{n:'Pino de pecho a la pared',eq:'suelo',u:'s',lv:2,m:'Hombros y línea del cuerpo',cue:'Entra caminando por la pared hasta quedar de frente a ella, manos a un palmo. Cuerpo recto, empuja el suelo y mira entre las manos.',easy:'Manos más lejos de la pared.',hard:'Manos más cerca, una pierna despegada.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.c2w)+hold(50,60)},
 kick:{n:'Patada al pino',eq:'suelo',lv:2,m:'Entrada al pino',cue:'Brazos arriba, da un paso largo, apoya las manos y patea con la pierna de atrás hasta la vertical. Usa la pared al comienzo.',easy:'Contra la pared.',hard:'Sin pared, quedándote arriba.',s:floor()+body(P.kickA)+arr(150,120,150,40)},
 heelPull:{n:'Despegues de la pared',eq:'suelo',lv:3,m:'Equilibrio del pino',cue:'En pino de espalda a la pared, despega los talones empujando con los dedos de las manos y busca el equilibrio unos segundos.',easy:'Despega solo un pie.',hard:'Mantén más tiempo sin pared.',s:floor()+`<line x1="152" y1="8" x2="152" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.wallHS)+arr(176,30,166,30)},
 freeHS:{n:'Pino libre',eq:'suelo',u:'s',lv:3,m:'Equilibrio y hombros',cue:'Patea al pino y busca el equilibrio con los dedos: si caes hacia la espalda, empuja con los dedos; si caes hacia los pies, con la base de la mano.',easy:'Pino de pecho a la pared.',hard:'Más tiempo, piernas juntas y rectas.',s:floor()+body(P.freeHS)+hold(150,60)},
 invHang:{n:'Colgado invertido',eq:'alta',u:'s',lv:2,m:'Espalda, abdomen y hombros',cue:'Colgado de la barra, sube las piernas entre los brazos hasta quedar cabeza abajo con el cuerpo vertical. Brazos estirados.',easy:'Con las rodillas recogidas.',hard:'Bajar lento a colgado alemán.',s:`<line x1="40" y1="60" x2="160" y2="60" stroke="${B}" stroke-width="4" opacity=".5"/>`+body(P.invHang)+bar(100,60)+hold(160,110)},
 skin:{n:'Piel de gato',eq:'alta',lv:3,m:'Hombros y movilidad',cue:'Desde colgado, sube las piernas entre los brazos, pasa por la invertida y baja por detrás hasta donde sea cómodo. Vuelve por el mismo camino.',easy:'Solo hasta la invertida.',hard:'Más lento y más profundo.',s:`<line x1="40" y1="60" x2="160" y2="60" stroke="${B}" stroke-width="4" opacity=".5"/>`+body(P.invHang)+bar(100,60)+`<path d="M150 150 A50 50 0 0 0 150 30" fill="none" stroke="${B}" stroke-width="3.5"/>`},
 tableRow:{n:'Remo bajo una mesa',eq:'casa',lv:1,m:'Espalda y bíceps',cue:'Acostado bajo una mesa firme, toma el borde y tira del pecho hacia ella con el cuerpo recto. Revisa antes que la mesa no se vuelque.',easy:'Rodillas dobladas.',hard:'Pies elevados o pausa arriba.',s:floor()+`<line x1="104" y1="88" x2="186" y2="88" stroke="${F2}" stroke-width="6" stroke-linecap="round"/><line x1="176" y1="88" x2="176" y2="160" stroke="${F2}" stroke-width="4"/>`+body(P.row)+arr(108,138,122,118)},
 towelRow:{n:'Remo con toalla en la puerta',eq:'casa',lv:1,m:'Espalda y bíceps',cue:'Toalla firme atrapada en una puerta cerrada (del lado que abre hacia el otro lado). Inclínate atrás con brazos estirados y tira del pecho hacia la puerta.',easy:'Cuerpo más vertical.',hard:'Pies más cerca de la puerta.',s:floor()+`<line x1="160" y1="20" x2="160" y2="160" stroke="${F2}" stroke-width="6"/><line x1="160" y1="62" x2="132" y2="72" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`+body(P.towel)+arr(70,90,96,80)},
 ytw:{n:'Y-T-W boca abajo',eq:'suelo',lv:1,m:'Espalda alta y hombros',cue:'Boca abajo, levanta los brazos formando una Y, luego una T y luego una W, apretando las escápulas en cada una.',easy:'Solo la T.',hard:'Pausa de 3 s en cada letra.',s:floor()+body(P.superman)+arr(30,118,30,100)},
 legRaiseF:{n:'Elevación de piernas en el suelo',eq:'suelo',lv:1,m:'Abdomen bajo',cue:'Boca arriba, lumbar pegada al suelo. Sube las piernas estiradas hasta la vertical y baja lento sin tocar el suelo.',easy:'Rodillas dobladas.',hard:'Bajada de 4 s.',s:floor()+body(P.lrf)+arr(150,140,130,104)},
 vup:{n:'V-ups',eq:'suelo',lv:2,m:'Abdomen completo',cue:'Desde acostado y estirado, sube a la vez el torso y las piernas hasta tocar los pies con las manos. Baja controlado.',easy:'Una pierna a la vez o rodillas dobladas.',hard:'Más lento, sin apoyar entre repeticiones.',s:floor()+body(P.vupA)+arr(150,128,128,100)}
};

/* animaciones: secuencia de posturas por ejercicio (s = postura dibujada en la ilustración fija) */
const S100=sh(P.support,0,14),H60=sh(P.hang,0,30),TOP60=sh(P.sbd,0,-26),JUMP=sh(P.standF,0,-22);
const ANIM={
 pull:{s:'pullTop',q:[P.hang,P.pullTop]},chin:{s:'pullTop',q:[P.hang,P.pullTop]},wide:{s:'pullTop',q:[P.hang,P.pullTop]},apull:{s:'pullTop',q:[P.hang,P.pullTop]},
 neg:{s:'pullTop',q:[P.pullTop,P.hang],neg:1},oaneg:{s:'pullTop',q:[P.pullTop,P.hang],neg:1},
 lpull:{s:'lpull',q:[P.lhang,P.lpull]},chest:{s:'chest',q:[P.hang,P.chest],fast:1},scap:{s:'hang',q:[P.hang,sh(P.hang,0,-8)]},
 knees:{s:'knees',q:[P.hang,P.knees]},legs:{s:'legs',q:[P.hang,P.legs]},t2b:{s:'t2b',q:[P.hang,P.t2b]},pknees:{s:'pknees',q:[P.support,P.pknees]},
 mu:{s:'trans',q:[H60,P.trans,TOP60]},band:{s:'trans',q:[H60,P.trans,TOP60]},
 row:{s:'row',q:[P.rowDown,P.row]},rowSup:{s:'row',q:[P.rowDown,P.row]},tableRow:{s:'row',q:[P.rowDown,P.row]},
 rowK:{s:'rowK',q:[P.rowKDown,P.rowK]},rowE:{s:'rowE',q:[P.rowEDown,P.rowE]},towelRow:{s:'towel',q:[P.towelDown,P.towel]},
 push:{s:'push',q:[P.push,pd(P.push)]},diamond:{s:'push',q:[P.push,pd(P.push)]},kneeP:{s:'kneeP',q:[P.kneeP,pd(P.kneeP)]},decl:{s:'decl',q:[P.decl,pd(P.decl)]},pseudo:{s:'pseudo',q:[P.pseudo,pd(P.pseudo)]},
 scapP:{s:'push',q:[P.push,{...P.push,n:[148,117],h:[162,109]}]},
 incl:{s:'incl',q:[P.incl,P.inclDown]},wallP:{s:'inclH',q:[P.inclH,P.inclHDown]},
 dip:{s:'dip',q:[S100,P.dip]},negdip:{s:'dip',q:[S100,P.dip],neg:1},sbd:{s:'sbd',q:[P.sbdDown,P.sbd]},bench:{s:'bench',q:[P.bench,P.benchDown]},
 pike:{s:'pike',q:[P.pike,pkd(P.pike)]},pikeE:{s:'pikeE',q:[P.pikeE,pkd(P.pikeE)]},
 hspu:{s:'wallHS',q:[P.wallHS,P.hsDown]},hspuNeg:{s:'wallHS',q:[P.wallHS,P.hsDown],neg:1},heelPull:{s:'wallHS',q:[P.wallHS,P.wallHSoff]},
 squat:{s:'squat',q:[P.standF,P.squat]},squatBox:{s:'squat',q:[P.standF,P.squat]},jump:{s:'squat',q:[P.squat,JUMP],fast:1},
 burpee:{s:'squat',q:[P.standF,P.squat,P.push,P.squat,JUMP],fast:1},
 lunge:{s:'lunge',q:[P.lungeUp,P.lunge]},bulg:{s:'bulg',q:[P.bulgUp,P.bulg]},pistol:{s:'pistol',q:[P.pistolUp,P.pistol]},pistolBox:{s:'pistol',q:[P.pistolUp,P.pistol]},
 shrimp:{s:'shrimp',q:[P.shrimpUp,P.shrimp]},stepUp:{s:'stepUp',q:[P.stepUp,P.stepTop]},calf:{s:'stand',q:[P.stand,sh(P.stand,0,-8)]},
 bridge:{s:'bridge',q:[P.bridgeDown,P.bridge]},bridge1:{s:'bridge1',q:[P.bridge1Down,P.bridge1]},nordic:{s:'nordic',q:[P.nordicUp,P.nordic],neg:1},
 climber:{s:'climber',q:[P.climber,P.climber2],fast:1},legRaiseF:{s:'lrf',q:[P.lrf,P.lrfUp]},vup:{s:'vupA',q:[P.vupA,P.vupB]},
 ytw:{s:'superman',q:[P.ytwDown,P.superman]},deadbug:{s:'deadbug',q:[P.deadbug,P.deadbug2]},
 kick:{s:'kickA',q:[P.kickA,P.kickB,P.freeHS]},wwalk:{s:'wwalk',q:[P.pushW,P.wwalk]},
 skin:{s:'invHang',q:[H60,P.tuckInv,P.invHang]},invHang:{s:'invHang',q:[H60,P.tuckInv,P.invHang],hold:1},
 tuckFL:{s:'tuckFL',q:[P.hang,P.tuckFL],hold:1},advFL:{s:'advFL',q:[P.hang,P.advFL],hold:1},fl:{s:'fl',q:[P.hang,P.fl],hold:1},
 lsit:{s:'lsit',q:[P.support,P.lsit],hold:1},tuckSit:{s:'tuckSit',q:[P.support,P.tuckSit],hold:1}
};
const SEG=[['p','k',11,F],['k','f',10,F],['n','p',15,F],['n','h',7,F],['n','e',10,F],['e','w',9,F]];
const SEG2=[['p','k2',10,F2],['k2','f2',9,F2],['n','e2',9,F2],['e2','w2',8,F2]];
function abody(a){
 const q=a.q,n=q.length,fr=[],kt=[];
 if(a.neg){fr.push(q[0],q[0],q[1],q[1],q[0]);kt.push(0,.12,.72,.86,1)}
 else if(a.hold){fr.push(q[0],q[0],q[1],q[1],q[0]);kt.push(0,.12,.32,.85,1)}
 else{q.forEach(x=>fr.push(x,x));fr.push(q[0]);fr.forEach((_,i)=>kt.push(+(i/(fr.length-1)).toFixed(3)))}
 const dur=(a.fast?1.2:2.4)*Math.max(1,n/2);
 const ks=Array(fr.length-1).fill('.45 0 .55 1').join(';'),A=`keyTimes="${kt.join(';')}" dur="${dur.toFixed(1)}s" repeatCount="indefinite" calcMode="spline" keySplines="${ks}"`;
 const an=(at,vals)=>new Set(vals).size>1?`<animate attributeName="${at}" values="${vals.join(';')}" ${A}/>`:'';
 const ln=([a1,b1,w,c])=>`<line x1="${fr[0][a1][0]}" y1="${fr[0][a1][1]}" x2="${fr[0][b1][0]}" y2="${fr[0][b1][1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round">${an('x1',fr.map(f=>f[a1][0]))}${an('y1',fr.map(f=>f[a1][1]))}${an('x2',fr.map(f=>f[b1][0]))}${an('y2',fr.map(f=>f[b1][1]))}</line>`;
 const opt=SEG2.filter(([x,y])=>fr.every(f=>f[x]&&f[y]));
 return opt.map(ln).join('')+SEG.map(ln).join('')+`<circle cx="${fr[0].h[0]}" cy="${fr[0].h[1]}" r="10.5" fill="${F}">${an('cx',fr.map(f=>f.h[0]))}${an('cy',fr.map(f=>f.h[1]))}</circle>`;
}
const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function svgA(k){
 const x=E[k],a=ANIM[k];if(!x)return '';if(a&&a.full)return svg(RM?x.s:a.full);if(!a||RM)return svg(x.s);
 const st=body(P[a.s]);if(!x.s.includes(st))return svg(x.s);
 return svg(x.s.replace(st,abody(a)));
}

const EQ={suelo:'Suelo',banco:'Banco o silla',casa:'Mesa o puerta',baja:'Barra baja',par:'Paralelas',alta:'Barra alta'};
const BARS=['alta','par','baja'];
const LV=['','Básico','Intermedio','Avanzado'];
const GOALS={gen:{n:'Cuerpo completo',d:'Rutinas generales para todo el cuerpo, desde cero hasta avanzado.'},mu:{n:'Muscle up',d:'Fuerza de tirón y empuje, más la técnica, hasta lograr tu primer muscle up.'},fz:{n:'Fuerza',d:'Pocas repeticiones con variantes difíciles y descansos largos. Más fuerza sin necesidad de ganar tamaño.'},hp:{n:'Hipertrofia',d:'Más volumen, repeticiones medias cerca del fallo y descansos cortos para ganar músculo.'},pier:{n:'Piernas',d:'Piernas y glúteos sin pesas: de la sentadilla a banco hasta la sentadilla a una pierna.'},core:{n:'Core',d:'Abdomen, oblicuos y lumbares. Puedes hacerlo solo o al final de otra rutina.'},exp:{n:'Express 20 min',d:'Circuitos cortos para los días con poco tiempo: un ejercicio tras otro con descansos breves.'},hab:{n:'Habilidades',d:'Pino, invertidas, L-sit y front lever, paso a paso.'}};

/* item: [ejercicio, series, mín, máx, descanso (s, opcional)] */
const PROG=[
 {id:'mu1',g:'mu',l:1,n:'Base',rest:90,wk:'3 días por semana, la misma rutina',d:'Aprendes a colgarte, tirar y empujar. Semanas 1 a 6, aprox.',
  days:[{n:'Cuerpo completo',it:[['hang',3,20,30],['row',3,8,12],['neg',3,3,5],['push',3,8,15],['support',3,15,25],['squat',3,15,20],['hollow',3,20,30]]}],
  goal:['5 dominadas estrictas','20 flexiones seguidas','10 fondos en paralelas','60 s de colgado activo','30 s de hollow body']},
 {id:'mu2',g:'mu',l:2,n:'Fuerza para el muscle up',rest:120,wk:'3 días por semana, alternando A y B',d:'A es fuerza; B es potencia y prepara las dos mitades del muscle up. Semanas 7 a 14, aprox.',
  days:[{n:'A · Fuerza',it:[['pull',4,5,8],['dip',4,6,10],['pike',3,6,10],['bulg',3,8,10],['hollow',3,30,40,60]]},
        {n:'B · Potencia',it:[['chest',5,3,3,150],['sbd',3,5,8],['legs',3,8,12],['rowE',3,8,12],['diamond',3,8,12],['jump',3,8,10]]}],
  goal:['10–12 dominadas estrictas','3–5 dominadas al pecho','15 fondos en paralelas','8 fondos en barra recta','10 elevaciones de piernas']},
 {id:'mu3',g:'mu',l:3,n:'Técnica del muscle up',rest:150,wk:'3 días por semana, alternando A y B',d:'La técnica va primero, cuando estás fresco. Luego viene la fuerza en menos series.',
  days:[{n:'A · Tirón alto',it:[['high',5,2,3],['low',3,5,5],['pull',2,6,8,120],['dip',2,8,10,120],['bulg',2,8,10,90],['legs',2,10,12,90]]},
        {n:'B · Transición',it:[['band',4,2,3],['negmu',3,2,3],['mu',3,1,1,180],['sbd',2,6,8,120],['rowE',2,10,12,90],['hollow',2,30,40,60]]}],
  goal:['Tu primer muscle up limpio','5 muscle ups sueltos en una sesión','2–3 muscle ups seguidos']},
 {id:'fz1',g:'fz',l:1,n:'Fuerza inicial',rest:120,wk:'3 días por semana, alternando A y B',d:'Construyes la base con las variantes más fáciles, controlando la bajada.',
  days:[{n:'A · Tirón y piernas',it:[['neg',4,3,5],['row',4,6,10],['lunge',3,8,10,90],['knees',3,8,12,90],['plank',3,30,45,60]]},
        {n:'B · Empuje y piernas',it:[['negdip',4,3,5],['push',4,6,12],['squat',3,12,15,90],['bridge',3,12,15,60],['hollow',3,20,30,60]]}],
  goal:['5 dominadas estrictas','10 fondos en paralelas','20 flexiones','10 zancadas por pierna con control']},
 {id:'fz2',g:'fz',l:2,n:'Fuerza intermedia',rest:150,wk:'3 días por semana, alternando A y B',d:'Pocas repeticiones con técnica perfecta y descansos de 2 a 3 minutos.',
  days:[{n:'A',it:[['pull',5,3,5],['dip',5,5,8],['pistol',4,4,6,120],['legs',3,6,10,90]]},
        {n:'B',it:[['chin',5,3,5],['decl',4,6,10],['pikeE',4,5,8],['bulg',3,6,8,120],['lsit',3,10,15,90]]}],
  goal:['12 dominadas estrictas','20 fondos en paralelas','5 sentadillas a una pierna asistidas por pierna','15 s de L-sit']},
 {id:'fz3',g:'fz',l:3,n:'Fuerza avanzada',rest:180,wk:'3 días por semana, alternando A y B',d:'Variantes a un brazo y a una pierna. Descansa lo necesario para que cada repetición salga perfecta.',
  days:[{n:'A',it:[['archer',5,2,4],['sbd',5,5,8],['pistol',4,3,5,150],['t2b',4,5,8,120]]},
        {n:'B',it:[['wide',5,4,6],['archP',4,4,6],['pikeE',4,6,10],['dip',4,8,12,150],['lsit',4,15,20,90]]}],
  goal:['3 dominadas arquero por lado','5 sentadillas a una pierna sin ayuda','20 s de L-sit','5 flexiones arquero por lado']},
 {id:'hp1',g:'hp',l:1,n:'Hipertrofia inicial',rest:75,wk:'3 días por semana, alternando A y B',d:'Cuerpo completo con repeticiones medias. Termina cada serie a 1 o 2 repeticiones del fallo.',
  days:[{n:'A',it:[['row',3,10,15],['incl',3,10,15],['squat',3,15,20],['lunge',3,10,12],['plank',3,30,45,45]]},
        {n:'B',it:[['neg',3,4,6,90],['push',3,8,15],['bench',3,10,15],['bridge',3,15,20],['knees',3,10,15]]}],
  goal:['3 meses entrenando sin faltar','15 flexiones seguidas','12 remos con pies elevados','5 dominadas estrictas']},
 {id:'hp2',g:'hp',l:2,n:'Hipertrofia intermedia',rest:75,wk:'3 o 4 días por semana, alternando A y B',d:'A trabaja tirón y piernas; B trabaja empuje y piernas. Baja en 3 s en cada repetición.',
  days:[{n:'A · Tirón',it:[['pull',4,6,10,90],['rowE',3,10,15],['chin',3,8,12],['bulg',4,10,12],['legs',3,10,15,60]]},
        {n:'B · Empuje',it:[['dip',4,8,12,90],['decl',3,12,20],['pike',3,8,12],['diamond',3,10,15],['lunge',3,12,15],['calf',3,15,20,45]]}],
  goal:['12 dominadas estrictas','20 fondos en paralelas','30 flexiones seguidas','15 sentadillas búlgaras por pierna']},
 {id:'hp3',g:'hp',l:3,n:'Hipertrofia avanzada',rest:75,wk:'3 a 6 días por semana, rotando A, B y C',d:'Tirón, empuje y piernas en días separados para meter más volumen por músculo.',
  days:[{n:'A · Tirón',it:[['wide',4,8,12,90],['chin',4,8,12,90],['rowE',4,12,15],['archer',3,3,5,120],['t2b',4,8,12,60]]},
        {n:'B · Empuje',it:[['dip',4,10,15,90],['sbd',4,8,12],['decl',4,15,20],['pikeE',4,8,12],['diamond',3,12,20,60]]},
        {n:'C · Piernas y abdomen',it:[['pistol',4,6,10,90],['bulg',4,12,15],['jump',3,10,12],['calf',4,15,20,45],['lsit',4,15,20,60],['hollow',3,30,45,45]]}],
  goal:['Sube repeticiones o variantes cada 1–2 semanas','Cambia algunos ejercicios cada 6–8 semanas','Mide cintura, brazo y peso una vez al mes']}
];

PROG.push(
 {id:'gen1',g:'gen',l:1,n:'Desde cero',rest:75,wk:'2 o 3 días por semana',d:'Si nunca has entrenado o vuelves después de mucho tiempo. De 4 a 6 semanas.',
  days:[{n:'Cuerpo completo',it:[['hang',3,10,20],['rowK',3,6,10],['wallP',3,8,12],['squatBox',3,10,15],['bridge',3,10,15],['deadbug',3,6,10,45],['plank',3,15,30,45]]}],
  goal:['20 s de colgado activo','10 remos con rodillas dobladas','12 flexiones inclinadas','15 sentadillas completas','30 s de plancha']},
 {id:'gen2',g:'gen',l:2,n:'Cuerpo completo intermedio',rest:90,wk:'3 días por semana, alternando A y B',d:'Tirón, empuje, piernas y abdomen en cada sesión, con variantes de nivel medio.',
  days:[{n:'A',it:[['pull',4,4,8],['dip',4,6,10],['rowE',3,8,12],['pike',3,6,10],['bulg',3,8,10],['legs',3,8,12,60]]},
        {n:'B',it:[['chin',4,4,8],['decl',3,8,15],['row',3,10,15],['sbd',3,5,8],['pistolBox',3,5,8],['hollow',3,20,30,45]]}],
  goal:['10 dominadas estrictas','15 fondos en paralelas','8 fondos en barra recta','8 sentadillas a una pierna a banco']},
 {id:'gen3',g:'gen',l:3,n:'Cuerpo completo avanzado',rest:120,wk:'3 o 4 días por semana, alternando A y B',d:'Variantes a un brazo, a una pierna y estáticos, en una rutina equilibrada.',
  days:[{n:'A',it:[['archer',4,3,5],['sbd',4,6,10],['rowArch',3,5,8],['pikeE',4,6,10],['pistol',4,4,6],['t2b',3,6,10,60]]},
        {n:'B',it:[['lpull',4,4,6],['dip',4,10,15],['pseudo',3,6,10],['tuckFL',4,10,15],['shrimp',3,4,6],['lsit',3,10,20,60]]}],
  goal:['5 dominadas arquero por lado','5 sentadillas a una pierna','20 s de L-sit','15 s de front lever recogido']},
 {id:'pier1',g:'pier',l:1,n:'Piernas básico',rest:60,wk:'2 días por semana',d:'Aprendes a bajar bien y a controlar cada pierna.',
  days:[{n:'Piernas',it:[['squatBox',3,12,15],['squat',3,12,20],['lunge',3,8,12],['stepUp',3,8,12],['bridge',3,12,20],['calf',3,15,20,45],['wallsit',2,30,45]]}],
  goal:['25 sentadillas seguidas','12 zancadas por pierna','60 s de sentadilla isométrica']},
 {id:'pier2',g:'pier',l:2,n:'Piernas intermedio',rest:75,wk:'2 días por semana, alternando A y B',d:'Trabajo a una pierna, potencia e isquiotibiales.',
  days:[{n:'A',it:[['bulg',4,8,12],['pistolBox',3,5,8],['jump',3,8,10],['bridge1',3,10,12],['calf',4,15,20,45]]},
        {n:'B',it:[['squat',4,20,25],['lunge',3,12,15],['stepUp',3,10,12],['nordic',3,3,5,90],['wallsit',3,45,60,60]]}],
  goal:['15 búlgaras por pierna','8 sentadillas a una pierna a banco','5 curl nórdico lentos']},
 {id:'pier3',g:'pier',l:3,n:'Piernas avanzado',rest:90,wk:'2 días por semana, alternando A y B',d:'Sentadillas a una pierna completas y curl nórdico.',
  days:[{n:'A',it:[['pistol',4,4,8],['shrimp',3,4,6],['jump',4,6,8],['nordic',4,4,6,120],['calf',4,20,25,45]]},
        {n:'B',it:[['bulg',4,12,15],['pistolBox',3,8,10],['bridge1',4,12,15],['burpee',3,10,12],['wallsit',3,60,90,60]]}],
  goal:['5 sentadillas a una pierna sin ayuda','5 sentadillas shrimp por pierna','8 curl nórdico lentos']},
 {id:'core1',g:'core',l:1,n:'Core básico',rest:45,wk:'2 o 3 veces por semana, al final de tu rutina',d:'Estabilidad del abdomen y la zona lumbar.',
  days:[{n:'Core',it:[['deadbug',3,8,12],['plank',3,20,40],['sideP',3,15,30],['superman',3,15,25],['pknees',3,8,12]]}],
  goal:['60 s de plancha','30 s de plancha lateral por lado','12 rodillas al pecho en paralelas']},
 {id:'core2',g:'core',l:2,n:'Core intermedio',rest:60,wk:'2 o 3 veces por semana',d:'Abdomen colgado de la barra y en las paralelas.',
  days:[{n:'Core',it:[['knees',3,10,15],['hollow',3,30,45],['tuckSit',3,10,15],['legs',3,6,10],['sideP',3,30,45],['climber',3,30,40,45]]}],
  goal:['10 elevaciones de piernas colgado','45 s de hollow body','15 s de L-sit recogido']},
 {id:'core3',g:'core',l:3,n:'Core avanzado',rest:75,wk:'2 o 3 veces por semana',d:'Pies a la barra, L-sit y front lever recogido.',
  days:[{n:'Core',it:[['t2b',4,6,10],['lsit',4,10,20],['tuckFL',4,10,15],['hollow',3,45,60],['legs',3,10,15]]}],
  goal:['10 pies a la barra','20 s de L-sit','15 s de front lever recogido']},
 {id:'exp1',g:'exp',l:1,n:'Express básico',rest:30,wk:'Cuando tengas poco tiempo',d:'Circuito de cuerpo completo en unos 20 minutos.',
  days:[{n:'Circuito',it:[['row',3,8,10],['incl',3,8,12],['squat',3,15,15],['plank',3,20,30],['climber',3,20,30]]}],
  goal:['Terminar el circuito en menos de 20 min','Pasar a flexiones en el suelo']},
 {id:'exp2',g:'exp',l:2,n:'Express intermedio',rest:30,wk:'Cuando tengas poco tiempo',d:'Más intensidad con dominadas, fondos y burpees.',
  days:[{n:'Circuito',it:[['pull',3,5,8],['dip',3,8,10],['jump',3,10,10],['burpee',3,8,10],['hollow',3,20,30]]}],
  goal:['Terminar el circuito en menos de 20 min','10 burpees seguidos sin pausa']},
 {id:'exp3',g:'exp',l:3,n:'Express avanzado',rest:30,wk:'Cuando tengas poco tiempo',d:'Potencia y variantes difíciles en poco tiempo.',
  days:[{n:'Circuito',it:[['chest',3,3,5],['sbd',3,6,8],['pistol',3,3,5],['burpee',3,12,15],['t2b',3,6,8]]}],
  goal:['Terminar el circuito en menos de 20 min']},
 {id:'hs',g:'hab',l:2,n:'Flexión en parada',rest:90,next:'',wk:'2 o 3 días por semana, antes o después de tu rutina',d:'Fuerza de hombros y equilibrio hasta la flexión en parada contra la pared.',
  days:[{n:'Hombros y equilibrio',it:[['pike',3,8,12],['pikeE',3,6,10],['wallHS',4,20,40],['hspuNeg',3,2,4,120],['hollow',3,30,40,45]]}],
  goal:['60 s de parada contra la pared','5 negativas de flexión en parada','3 flexiones en parada contra la pared']},
 {id:'ls',g:'hab',l:2,n:'L-sit',rest:60,next:'',wk:'2 o 3 días por semana, al final de tu rutina',d:'Del soporte en paralelas al L-sit con piernas estiradas.',
  days:[{n:'L-sit',it:[['support',3,20,30],['pknees',3,10,15],['tuckSit',4,10,20],['lsit',4,5,15],['legs',3,8,12]]}],
  goal:['30 s de soporte','20 s de L-sit recogido','10 s de L-sit']},
 {id:'fl',g:'hab',l:3,n:'Front lever',rest:120,next:'',wk:'2 días por semana, al inicio de la sesión',d:'Del recogido al front lever completo. Requiere unas 10 dominadas estrictas.',
  days:[{n:'Front lever',it:[['tuckFL',5,8,15],['advFL',4,5,10],['rowArch',3,5,8],['lpull',3,3,6],['t2b',3,6,10,90]]}],
  goal:['15 s de front lever recogido','10 s de recogido avanzado','3 s de front lever completo']}
);
PROG.forEach(p=>{if(p.id==='core1')p.days[0].it[4]=['legRaiseF',3,10,15]});
PROG.push(
 {id:'gc1',g:'gen',l:1,n:'En casa, sin barras',rest:60,wk:'3 días por semana',d:'Cuerpo completo con suelo, una silla y una mesa firme. Ideal para empezar.',
  days:[{n:'A',it:[['kneeP',3,8,12],['tableRow',3,8,12],['squat',3,12,15],['lunge',3,8,10],['bench',3,8,12],['bridge',3,12,15],['plank',3,20,30,45]]},
        {n:'B',it:[['push',3,5,10],['towelRow',3,8,12],['stepUp',3,8,10],['ytw',3,8,10],['wallsit',3,30,45],['deadbug',3,8,10],['sideP',3,15,25,45]]}],
  goal:['15 flexiones seguidas','12 remos bajo la mesa','20 sentadillas seguidas','45 s de plancha']},
 {id:'gc2',g:'gen',l:2,n:'En casa intermedio',rest:75,wk:'3 o 4 días por semana, alternando A y B',d:'Más volumen y variantes a una pierna, sin necesitar barras.',
  days:[{n:'A',it:[['push',4,10,15],['towelRow',4,10,12],['pike',3,8,12],['bulg',3,8,12],['ytw',3,8,10],['legRaiseF',3,10,15]]},
        {n:'B',it:[['diamond',3,8,12],['tableRow',4,10,15],['bench',3,12,15],['pistolBox',3,6,8],['bridge1',3,10,12],['climber',3,30,40,45],['sideP',3,30,40,45]]}],
  goal:['25 flexiones seguidas','12 flexiones en pica','8 sentadillas a una pierna a banco','15 V-ups']},
 {id:'gc3',g:'gen',l:3,n:'En casa avanzado',rest:90,wk:'3 o 4 días por semana, alternando A y B',d:'Variantes a un brazo, a una pierna y equilibrio sobre las manos.',
  days:[{n:'A',it:[['archP',4,5,8],['towelRow',4,12,15],['pikeE',4,8,12],['shrimp',3,5,8],['vup',3,10,15],['crow',3,15,30]]},
        {n:'B',it:[['pseudo',4,6,10],['tableRow',4,12,15],['wallHS',3,30,45],['pistol',4,5,8],['jump',3,10,12],['hollow',3,30,45,45],['burpee',3,10,15,60]]}],
  goal:['5 flexiones arquero por lado','5 sentadillas a una pierna','30 s de cuervo','60 s de pino contra la pared']},
 {id:'fzc1',g:'fz',l:1,n:'Fuerza en casa',rest:120,wk:'3 días por semana, alternando A y B',d:'Fuerza sin barras: pocas repeticiones con bajadas lentas.',
  days:[{n:'A',it:[['push',4,5,8],['tableRow',4,6,8],['pike',3,6,8],['bulg',3,6,8],['hollow',3,20,30,60]]},
        {n:'B',it:[['decl',4,5,8],['towelRow',4,6,8],['crow',3,10,20],['pistolBox',3,4,6],['legRaiseF',3,8,12,60]]}],
  goal:['10 flexiones con pies elevados','10 remos bajo la mesa con pausa','20 s de cuervo']},
 {id:'fzc2',g:'fz',l:2,n:'Fuerza en casa intermedia',rest:150,wk:'3 días por semana, alternando A y B',d:'Flexiones a un brazo asistidas, pica elevada y sentadillas a una pierna.',
  days:[{n:'A',it:[['archP',5,3,6],['pikeE',5,5,8],['pistolBox',4,5,8],['towelRow',4,6,10],['crow',4,15,30,90]]},
        {n:'B',it:[['pseudo',4,4,6],['wallHS',4,20,40],['shrimp',4,3,5],['tableRow',4,8,12],['vup',3,8,12,90]]}],
  goal:['5 flexiones arquero por lado','5 sentadillas shrimp por pierna','40 s de pino contra la pared']},
 {id:'fzc3',g:'fz',l:3,n:'Fuerza en casa avanzada',rest:180,wk:'3 días por semana, alternando A y B',d:'Flexión en parada, pseudo plancha y sentadilla a una pierna completa.',
  days:[{n:'A',it:[['hspuNeg',5,2,4],['pseudo',5,5,8],['pistol',5,3,5],['towelRow',4,10,12],['hollow',3,45,60,90]]},
        {n:'B',it:[['hspu',5,1,3],['archP',5,6,8],['shrimp',4,5,8],['tableRow',4,12,15],['freeHS',5,5,15,90]]}],
  goal:['3 flexiones en parada contra la pared','5 sentadillas a una pierna por lado','10 s de pino libre']},
 {id:'hpc1',g:'hp',l:1,n:'Hipertrofia en casa',rest:60,wk:'3 días por semana, alternando A y B',d:'Repeticiones medias y bajadas lentas, sin barras.',
  days:[{n:'A',it:[['kneeP',3,10,15],['tableRow',3,10,15],['squat',3,15,20],['lunge',3,10,12],['bench',3,10,15],['legRaiseF',3,10,15,45]]},
        {n:'B',it:[['push',3,8,12],['towelRow',3,10,12],['stepUp',3,10,12],['bridge',3,15,20],['pike',3,8,10],['calf',3,15,20,45],['plank',3,30,45,45]]}],
  goal:['20 flexiones seguidas','15 remos bajo la mesa','15 zancadas por pierna']},
 {id:'hpc2',g:'hp',l:2,n:'Hipertrofia en casa intermedia',rest:75,wk:'4 días por semana, alternando A y B',d:'A trabaja empuje; B trabaja tirón y piernas.',
  days:[{n:'A · Empuje',it:[['push',4,12,20],['decl',3,10,15],['pike',3,8,12],['diamond',3,10,15],['bench',3,12,15],['climber',3,30,40,45]]},
        {n:'B · Tirón y piernas',it:[['tableRow',4,10,15],['towelRow',3,12,15],['ytw',3,10,12],['bulg',4,10,12],['bridge1',3,12,15],['calf',3,20,25,45]]}],
  goal:['30 flexiones seguidas','15 búlgaras por pierna','15 flexiones con pies elevados']},
 {id:'hpc3',g:'hp',l:3,n:'Hipertrofia en casa avanzada',rest:75,wk:'4 a 6 días por semana, rotando A, B y C',d:'Empuje, tirón y piernas por separado, con variantes difíciles.',
  days:[{n:'A · Empuje',it:[['archP',4,6,10],['decl',4,15,20],['pikeE',4,8,12],['pseudo',3,8,10],['diamond',3,12,20,60]]},
        {n:'B · Tirón',it:[['towelRow',4,12,15],['tableRow',4,12,15],['ytw',4,12,15],['vup',3,12,15],['legRaiseF',3,15,20,45]]},
        {n:'C · Piernas',it:[['shrimp',3,6,8],['pistol',3,6,8],['bulg',4,12,15],['jump',3,10,12],['bridge1',3,15,20],['calf',4,20,25,45]]}],
  goal:['Sube repeticiones o variantes cada 1–2 semanas','Mide cintura, brazo y peso una vez al mes']},
 {id:'corec2',g:'core',l:2,n:'Core en el suelo intermedio',rest:45,wk:'2 o 3 veces por semana',d:'Abdomen completo sin barras.',
  days:[{n:'Core',it:[['legRaiseF',3,12,15],['vup',3,8,12],['hollow',3,30,45],['sideP',3,30,45],['climber',3,30,40],['superman',3,20,30]]}],
  goal:['15 V-ups','45 s de hollow body','45 s de plancha lateral por lado']},
 {id:'corec3',g:'core',l:3,n:'Core en el suelo avanzado',rest:60,wk:'2 o 3 veces por semana',d:'Más tiempo y más control, sin barras.',
  days:[{n:'Core',it:[['vup',4,12,15],['hollow',4,45,60],['sideP',3,45,60],['legRaiseF',3,15,20],['crow',3,15,30],['plank',3,60,90]]}],
  goal:['60 s de hollow body','20 V-ups','90 s de plancha']},
 {id:'expc1',g:'exp',l:1,n:'Express en casa básico',rest:30,wk:'Cuando tengas poco tiempo',d:'Circuito sin barras en unos 20 minutos.',
  days:[{n:'Circuito',it:[['kneeP',3,10,12],['squat',3,15,20],['climber',3,20,30],['bridge',3,15,15],['plank',3,20,30]]}],
  goal:['Terminar el circuito en menos de 20 min']},
 {id:'expc2',g:'exp',l:2,n:'Express en casa intermedio',rest:30,wk:'Cuando tengas poco tiempo',d:'Flexiones, saltos y abdomen, sin barras.',
  days:[{n:'Circuito',it:[['push',3,10,15],['jump',3,10,12],['burpee',3,8,10],['lunge',3,10,12],['vup',3,10,12],['climber',3,30,30]]}],
  goal:['Terminar el circuito en menos de 20 min']},
 {id:'expc3',g:'exp',l:3,n:'Express en casa avanzado',rest:30,wk:'Cuando tengas poco tiempo',d:'Intenso y corto, sin barras.',
  days:[{n:'Circuito',it:[['archP',3,5,8],['pistol',3,4,6],['burpee',3,12,15],['pseudo',3,6,8],['jump',3,12,15],['hollow',3,30,40]]}],
  goal:['Terminar el circuito en menos de 20 min']},
 {id:'pino1',g:'hab',l:1,n:'Pino desde cero',rest:75,next:'pino2',wk:'3 días por semana, 20 a 30 minutos',d:'Fuerza de hombros, confianza cabeza abajo y equilibrio en las manos. Sin barras.',
  days:[{n:'Base',it:[['pike',3,8,12],['plank',3,30,45],['crow',4,10,20],['wwalk',3,3,5],['headst',3,15,30],['hollow',3,20,30,45]]}],
  goal:['30 s de parada de cabeza','20 s de cuervo','5 caminatas por la pared']},
 {id:'pino2',g:'hab',l:2,n:'Pino contra la pared',rest:90,next:'pino3',wk:'3 días por semana',d:'Línea recta y resistencia invertido, con la pared como apoyo.',
  days:[{n:'Pared',it:[['wwalk',3,4,6],['wallHS',3,30,45],['c2w',4,20,40],['kick',4,5,8],['pikeE',3,8,12],['hollow',3,30,40,45]]}],
  goal:['60 s de pino de pecho a la pared','Patada al pino controlada 5 de 5 veces']},
 {id:'pino3',g:'hab',l:3,n:'Pino libre',rest:90,next:'',wk:'3 a 5 días por semana, sesiones cortas',d:'Equilibrio sin pared. Practica fresco y muchas veces por semana.',
  days:[{n:'Equilibrio',it:[['c2w',3,45,60],['heelPull',4,6,10],['kick',5,5,8],['freeHS',6,5,15],['hspuNeg',3,3,5,120],['hollow',3,30,45,45]]}],
  goal:['10 s de pino libre','30 s de pino libre']},
 {id:'inv',g:'hab',l:2,n:'Invertidas en barra',rest:90,next:'',wk:'2 días por semana',d:'Colgado invertido y piel de gato, para hombros fuertes y móviles.',
  days:[{n:'Invertidas',it:[['hang',3,20,30],['knees',3,8,12],['tuckFL',3,8,12],['invHang',4,10,20],['skin',3,3,5],['legs',3,8,12,60]]}],
  goal:['20 s de colgado invertido','5 pieles de gato controladas']}
);
PROG.forEach(p=>{p.bars=p.days.some(d=>d.it.some(([k])=>BARS.includes(E[k].eq)))});

const ORDER=Object.keys(GOALS);PROG.sort((a,b)=>ORDER.indexOf(a.g)-ORDER.indexOf(b.g)||a.l-b.l);

/* progresiones: de lo más fácil a lo más difícil */
const FAM=[
 {n:'Dominadas',d:'Tirón vertical en la barra alta',ks:['hang','scap','apull','neg','pull','chin','wide','lpull','archer','typew','oaneg']},
 {n:'Remo sin barras',d:'Tirón para hacer en casa',ks:['ytw','towelRow','tableRow']},
 {n:'Remo y front lever',d:'Tirón horizontal, de la barra baja al front lever',ks:['rowK','row','rowSup','rowE','rowArch','tuckFL','advFL','fl']},
 {n:'Flexiones',d:'Empuje horizontal',ks:['wallP','incl','kneeP','scapP','push','diamond','decl','archP','pseudo']},
 {n:'Fondos',d:'Empuje en paralelas y barra recta',ks:['bench','support','negdip','dip','sbd']},
 {n:'Pino (parada de manos)',d:'Del apoyo en pica al pino libre, sin barras',ks:['pike','crow','wwalk','headst','wallHS','c2w','kick','heelPull','freeHS']},
 {n:'Flexión en parada',d:'Empuje vertical para hombros fuertes',ks:['pike','pikeE','wallHS','hspuNeg','hspu']},
 {n:'Invertidas en barra',d:'Colgado, invertida y piel de gato',ks:['hang','knees','tuckFL','invHang','skin']},
 {n:'Muscle up',d:'Del tirón explosivo al muscle up',ks:['chest','high','low','band','negmu','mu']},
 {n:'Sentadilla',d:'De la sentadilla a banco a la sentadilla a una pierna',ks:['squatBox','squat','lunge','stepUp','bulg','pistolBox','shrimp','pistol']},
 {n:'Glúteos y posterior',d:'Cadena posterior',ks:['bridge','superman','bridge1','nordic']},
 {n:'Abdomen',d:'Del suelo a la barra',ks:['deadbug','plank','sideP','legRaiseF','hollow','vup','knees','legs','t2b']},
 {n:'L-sit',d:'En las paralelas',ks:['support','pknees','tuckSit','lsit']},
 {n:'Complementarios',d:'Potencia, cardio y pantorrillas',ks:['calf','wallsit','climber','jump','burpee']}
];

const WARM=['1 min de trote suave o saltos en el lugar','10 círculos de brazos adelante y 10 atrás','10 giros de muñeca a cada lado y apoyos de palmas','10 dislocaciones de hombro con banda o palo','2 × 8 retracciones escapulares colgado','10 flexiones lentas y 10 sentadillas','1 serie fácil del primer ejercicio, a mitad de esfuerzo'];

const HERO=(()=>{
 const H=[{h:[5,100],n:[0,112],e:[0,92],w:[0,70],p:[0,162],k:[0,190],f:[0,216]},{h:[8,62],n:[-6,80],e:[-20,88],w:[0,70],p:[-10,130],k:[4,156],f:[-6,180]},{h:[24,44],n:[8,52],e:[-12,58],w:[0,70],p:[-6,100],k:[-10,126],f:[-20,150]},{h:[5,14],n:[0,28],e:[0,49],w:[0,70],p:[-3,78],k:[3,106],f:[-3,132]}];
 const xs=[100,300,500,700];
 return `<svg viewBox="0 0 800 232" role="img" aria-label="Las cuatro fases del muscle up">${H.map((p,i)=>body(p,xs[i],0)+bar(xs[i],70)).join('')}${[[150,250],[350,450],[550,650]].map(([a,b])=>`<path d="M${a+8} 120 L${b-8} 120" stroke="currentColor" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/><polygon points="${b-4},120 ${b-14},114 ${b-14},126" fill="currentColor"/>`).join('')}</svg>`;
})();

return {E,EQ,LV,GOALS,PROG,FAM,WARM,HERO,svg,svgA,BARS,ANIM,P};
})();
