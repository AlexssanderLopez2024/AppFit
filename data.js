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
 trans:{h:[120,34],n:[106,42],e:[88,46],w:[100,60],p:[94,90],k:[90,116],f:[80,138]}
};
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
 bench:{n:'Fondos en banco',eq:'baja',lv:1,m:'Tríceps',cue:'Manos en un banco o barra baja detrás. Baja hasta que el brazo quede paralelo al suelo.',easy:'Rodillas dobladas.',hard:'Piernas estiradas o fondos en paralelas.',s:floor()+box(38,110,52,50)+body(P.bench)+arr(56,64,56,96)},
 support:{n:'Soporte en paralelas',eq:'par',u:'s',lv:1,m:'Hombros y tríceps',cue:'Brazos estirados, hombros abajo y lejos de las orejas, cuerpo firme.',easy:'Pies apoyados ligeramente.',hard:'L-sit.',s:pbar(86)+body(P.support)+hold(160,50)},
 negdip:{n:'Negativas de fondo',eq:'par',lv:1,m:'Pecho y tríceps',cue:'Empieza arriba en las paralelas y baja en 4 s hasta que el hombro quede a la altura del codo.',easy:'Bajada más corta.',hard:'Fondo completo.',s:pbar(100)+body(P.dip)+arr(136,50,136,86,'4 s')},
 dip:{n:'Fondos en paralelas',eq:'par',lv:2,m:'Pecho y tríceps',cue:'Baja hasta que el hombro quede a la altura del codo, torso algo inclinado, y empuja hasta arriba.',easy:'Negativas de fondo.',hard:'Bajada lenta de 4 s o fondos en barra recta.',s:pbar(100)+body(P.dip)+arr(136,86,136,50)},
 lsit:{n:'L-sit en paralelas',eq:'par',u:'s',lv:3,m:'Abdomen y hombros',cue:'Desde el soporte, sube las piernas estiradas a la horizontal y mantén.',easy:'Una pierna doblada o rodillas al pecho.',hard:'Más tiempo, piernas más altas.',s:pbar(86)+body(P.lsit)+hold(60,130)},
 push:{n:'Flexiones',eq:'suelo',lv:1,m:'Pecho y tríceps',cue:'Codos a unos 45° del cuerpo, cuerpo recto y pecho casi al suelo.',easy:'Flexiones inclinadas en barra baja.',hard:'Pies elevados o diamante.',s:floor()+body(P.push)+arr(178,106,178,140)},
 diamond:{n:'Flexiones diamante',eq:'suelo',lv:2,m:'Tríceps',cue:'Manos juntas bajo el pecho, formando un rombo con los dedos. Codos pegados al cuerpo.',easy:'Manos al ancho de hombros, codos pegados.',hard:'Pies elevados.',s:floor()+body(P.push)+arr(178,106,178,140)+`<path d="M140 166 L148 160 L156 166 L148 172 Z" fill="${B}"/>`},
 decl:{n:'Flexiones con pies elevados',eq:'baja',lv:2,m:'Pecho alto y hombros',cue:'Pies sobre un banco o la barra baja, manos en el suelo. Cuerpo recto, pecho al suelo.',easy:'Flexiones normales.',hard:'Pies más altos.',s:floor()+box(12,127,42,33)+body(P.decl)+arr(178,112,178,146)},
 archP:{n:'Flexiones arquero',eq:'suelo',lv:3,m:'Pecho y tríceps, un brazo',cue:'Manos muy abiertas: baja hacia un lado mientras el otro brazo queda estirado. Alterna lados.',easy:'Flexiones abiertas.',hard:'Flexión a un brazo asistida.',s:floor()+body(P.archP)+arr(110,96,110,128)},
 pike:{n:'Flexiones en pica',eq:'suelo',lv:2,m:'Hombros',cue:'Cadera alta y la cabeza baja delante de las manos, formando un triángulo.',easy:'Menos inclinación.',hard:'Pies elevados.',s:floor()+body(P.pike)+arr(38,104,38,140)},
 pikeE:{n:'Pica con pies elevados',eq:'baja',lv:3,m:'Hombros',cue:'Pies en un banco o barra baja, cadera sobre los hombros. La cabeza baja delante de las manos.',easy:'Flexiones en pica en el suelo.',hard:'Pies más altos.',s:floor()+box(140,122,44,38)+body(P.pikeE)+arr(38,104,38,140)},
 squat:{n:'Sentadilla',eq:'suelo',lv:1,m:'Piernas y glúteos',cue:'Peso en todo el pie, rodillas siguiendo la punta de los pies, espalda neutra.',easy:'Sentadilla a un banco.',hard:'Pausa de 2 s abajo o con salto.',s:floor()+body(P.squat)+arr(52,96,52,134)},
 jump:{n:'Sentadilla con salto',eq:'suelo',lv:2,m:'Piernas, potencia',cue:'Baja a sentadilla y salta lo más alto que puedas. Aterriza suave, con rodillas flexionadas.',easy:'Sentadilla rápida sin salto.',hard:'Salto a un banco.',s:floor()+body(P.squat)+arr(52,140,52,92)},
 lunge:{n:'Zancadas',eq:'suelo',lv:1,m:'Piernas y glúteos',cue:'Paso largo, baja hasta que la rodilla de atrás casi toque el suelo. Torso recto.',easy:'Paso más corto, con apoyo en la barra.',hard:'Sentadilla búlgara.',s:floor()+body(P.lunge)+arr(160,70,160,106)},
 bulg:{n:'Sentadilla búlgara',eq:'baja',lv:2,m:'Piernas y glúteos',cue:'Pie trasero en un banco o barra baja. Baja recto hasta que la rodilla de atrás casi toque el suelo.',easy:'Zancadas.',hard:'Bajada de 3 s o con salto.',s:floor()+box(18,121,46,39)+body(P.bulg)+arr(156,76,156,112)},
 pistol:{n:'Sentadilla a una pierna',eq:'baja',lv:3,m:'Piernas, equilibrio',cue:'Una pierna estirada adelante, baja sobre la otra. Si lo necesitas, sujétate de la barra baja.',easy:'Sentada a un banco con una pierna.',hard:'Sin ayuda y con pausa abajo.',s:floor()+body(P.pistol)+arr(40,90,40,128)},
 calf:{n:'Elevación de talones',eq:'suelo',lv:1,m:'Pantorrillas',cue:'Puntas en un borde o escalón, talones abajo. Sube lo más alto que puedas y baja lento.',easy:'En el suelo, con las dos piernas.',hard:'A una pierna.',s:floor()+box(80,150,44,10)+body(P.stand)+arr(140,140,140,108)},
 bridge:{n:'Puente de glúteo',eq:'suelo',lv:1,m:'Glúteos',cue:'Acostado, pies cerca de la cadera. Sube la cadera apretando glúteos y mantén 1 s arriba.',easy:'Rango más corto.',hard:'A una pierna o pies elevados.',s:floor()+body(P.bridge)+arr(108,156,108,138)},
 plank:{n:'Plancha',eq:'suelo',u:'s',lv:1,m:'Abdomen',cue:'Antebrazos en el suelo, cuerpo recto de cabeza a talones. Aprieta abdomen y glúteos.',easy:'Rodillas apoyadas.',hard:'Hollow body o plancha con una pierna.',s:floor()+body(P.plank)+hold(100,90)},
 hollow:{n:'Hollow body',eq:'suelo',u:'s',lv:1,m:'Abdomen',cue:'Zona lumbar pegada al suelo. Brazos y piernas estirados, a pocos centímetros del suelo.',easy:'Rodillas dobladas al pecho.',hard:'Balanceo en hollow.',s:floor()+body(P.hollow)+hold(100,90)}
};

const EQ={alta:'Barra alta',par:'Paralelas',baja:'Barra baja',suelo:'Suelo'};
const LV=['','Básico','Intermedio','Avanzado'];
const GOALS={mu:{n:'Muscle up',d:'Fuerza de tirón y empuje, más la técnica, hasta lograr tu primer muscle up.'},fz:{n:'Fuerza',d:'Pocas repeticiones con variantes difíciles y descansos largos. Más fuerza sin necesidad de ganar tamaño.'},hp:{n:'Hipertrofia',d:'Más volumen, repeticiones medias cerca del fallo y descansos cortos para ganar músculo.'}};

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

const WARM=['1 min de trote suave o saltos en el lugar','10 círculos de brazos adelante y 10 atrás','10 giros de muñeca a cada lado y apoyos de palmas','10 dislocaciones de hombro con banda o palo','2 × 8 retracciones escapulares colgado','10 flexiones lentas y 10 sentadillas','1 serie fácil del primer ejercicio, a mitad de esfuerzo'];

const HERO=(()=>{
 const H=[{h:[5,100],n:[0,112],e:[0,92],w:[0,70],p:[0,162],k:[0,190],f:[0,216]},{h:[8,62],n:[-6,80],e:[-20,88],w:[0,70],p:[-10,130],k:[4,156],f:[-6,180]},{h:[24,44],n:[8,52],e:[-12,58],w:[0,70],p:[-6,100],k:[-10,126],f:[-20,150]},{h:[5,14],n:[0,28],e:[0,49],w:[0,70],p:[-3,78],k:[3,106],f:[-3,132]}];
 const xs=[100,300,500,700];
 return `<svg viewBox="0 0 800 232" role="img" aria-label="Las cuatro fases del muscle up">${H.map((p,i)=>body(p,xs[i],0)+bar(xs[i],70)).join('')}${[[150,250],[350,450],[550,650]].map(([a,b])=>`<path d="M${a+8} 120 L${b-8} 120" stroke="currentColor" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/><polygon points="${b-4},120 ${b-14},114 ${b-14},126" fill="currentColor"/>`).join('')}</svg>`;
})();

return {E,EQ,LV,GOALS,PROG,WARM,HERO,svg};
})();
