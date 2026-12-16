/* YUNQUE · motor 3D (de app/js/maquinas.js) + figuras de Kine. Archivo generado por kine/armar.py */
const Y3D=(()=>{
/* ================= matemáticas ================= */
const I=()=>{const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m};
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
const T=(x,y,z)=>{const m=I();m[12]=x;m[13]=y;m[14]=z;return m};
const S=(x,y,z)=>{const m=I();m[0]=x;m[5]=y;m[10]=z;return m};
const D=Math.PI/180,DG=180/Math.PI;
const RX=a=>{a*=D;const m=I(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m};
const RY=a=>{a*=D;const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m};
const RZ=a=>{a*=D;const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m};
const C=(...ms)=>ms.reduce((a,b)=>mul(a,b));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mS=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1e-9;return [a[0]/l,a[1]/l,a[2]/l]};
const perp=(v,ax)=>sub(v,mS(ax,dot(v,ax))),mixv=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],mid=(a,b)=>mixv(a,b,.5),lerp=(a,b,k)=>a+(b-a)*k;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fr=m=>({o:[m[12],m[13],m[14]],x:[m[0],m[1],m[2]],y:[m[4],m[5],m[6]],z:[m[8],m[9],m[10]]});
const toM=f=>{const m=I();m[0]=f.x[0];m[1]=f.x[1];m[2]=f.x[2];m[4]=f.y[0];m[5]=f.y[1];m[6]=f.y[2];m[8]=f.z[0];m[9]=f.z[1];m[10]=f.z[2];m[12]=f.o[0];m[13]=f.o[1];m[14]=f.o[2];return m};
const L2W=(f,p)=>add(add(add(f.o,mS(f.x,p[0])),mS(f.y,p[1])),mS(f.z,p[2]));
const basis=(o,y,zh)=>{const Y=nrm(y);let Z=perp(zh,Y);if(len(Z)<1e-4)Z=perp([0,0,1],Y);if(len(Z)<1e-4)Z=perp([1,0,0],Y);Z=nrm(Z);return {o,x:cross(Y,Z),y:Y,z:Z}};
function persp(f,a,n,fa){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m}
function look(e,c){let z=nrm(sub(e,c));let x=nrm([z[2],0,-z[0]]);const y=cross(z,x);const m=I();m[0]=x[0];m[4]=x[1];m[8]=x[2];m[1]=y[0];m[5]=y[1];m[9]=y[2];m[2]=z[0];m[6]=z[1];m[10]=z[2];m[12]=-dot(x,e);m[13]=-dot(y,e);m[14]=-dot(z,e);return m}
/* ================= colores ================= */
const SKIN=[.2,.24,.31],MUS=[.31,.37,.47],STEEL=[.62,.66,.72],PAINT=[.15,.16,.19],PAD=[.11,.11,.13],PLATE=[.1,.1,.12],CABLE=[.06,.06,.07],ROPE=[.72,.66,.52];
const HOT={P:[1,.26,.08],S:[1,.62,.12],T:[.12,.7,1]};
const MN={pec_med:'Pecho',pec_sup:'Pecho alto',delt_ant:'Hombro frontal',delt_lat:'Hombro lateral',delt_post:'Hombro posterior',biceps:'Bíceps',triceps:'Tríceps',antebrazo:'Antebrazo',dorsal:'Dorsal ancho',trapecio:'Trapecio',esp_alta:'Espalda alta',lumbar:'Lumbar',core:'Abdomen',gluteo:'Glúteo',cuad:'Cuádriceps',isquios:'Isquiotibiales',aductores:'Aductores',gemelos:'Gemelos',cuello:'Cuello',flexores:'Flexores de cadera'};
/* ================= cuerpo: partes por hueso [músculo, x, y, z, sx, sy, sz] ================= */
const PARTS={
 pelvis:[[null,0,.02,0,.15,.1,.1],['gluteo',.07,-.01,-.07,.085,.1,.075],['flexores',.07,.05,.065,.035,.07,.03]],
 lumbar:[[null,0,.1,0,.14,.12,.095],['core',0,.1,.07,.09,.12,.045],['core',.09,.1,.045,.045,.11,.06],['lumbar',.035,.07,-.075,.035,.1,.035]],
 thorax:[[null,0,.07,-.01,.155,.17,.11],['core',0,-.01,.075,.08,.075,.045],['pec_med',.07,.13,.075,.08,.06,.045],['pec_sup',.065,.185,.065,.07,.03,.035],['dorsal',.1,.05,-.05,.07,.14,.06],['esp_alta',0,.14,-.085,.11,.07,.04],['trapecio',0,.23,-.035,.12,.05,.06],['trapecio',.07,.27,-.01,.05,.04,.04]],
 neck:[[null,0,.04,0,.045,.065,.045],['cuello',.03,.035,-.005,.022,.055,.03],[null,0,.15,.015,.085,.105,.095],[null,0,.14,.105,.016,.022,.016]],
 arm:[['delt_ant',0,-.045,.035,.045,.075,.04],['delt_lat',.03,-.05,0,.04,.075,.045],['delt_post',0,-.045,-.035,.045,.075,.04],[null,0,-.15,0,.04,.14,.04],['biceps',0,-.16,.028,.037,.1,.035],['triceps',0,-.15,-.03,.042,.12,.038]],
 fore:[['antebrazo',0,-.11,0,.038,.12,.036],[null,0,-.22,0,.03,.065,.03]],
 handG:[[null,0,-.045,0,.042,.045,.017],[null,0,-.08,.032,.04,.022,.026],[null,.04,-.045,.022,.014,.03,.014]],
 handO:[[null,0,-.045,0,.042,.045,.015],[null,0,-.115,0,.038,.04,.011],[null,.045,-.05,.012,.013,.03,.012]],
 thigh:[[null,0,-.21,0,.06,.21,.06],['cuad',0,-.2,.03,.064,.18,.052],['isquios',0,-.21,-.033,.055,.18,.048],['aductores',-.035,-.12,0,.035,.12,.042]],
 shin:[[null,0,-.22,0,.036,.21,.036],['gemelos',0,-.11,-.03,.046,.1,.042]],
 foot:[[null,0,-.042,.045,.044,.033,.11]]
};
const GRP={pelvis:'pelvis',lumbar:'lumbar',thorax:'thorax',neck:'head',arm:'arm',fore:'fore',handG:'hand',handO:'hand',thigh:'thigh',shin:'shin',foot:'foot'};
const GN={pelvis:'la cadera',lumbar:'la zona lumbar',thorax:'el tronco',head:'la cabeza',arm:'el brazo',fore:'el antebrazo',hand:'la mano',thigh:'el muslo',shin:'la pierna',foot:'el pie'};
const UA=.3,FA=.28,HL=.07,PO=.026,TH=.44,SN=.43;
/* rangos normales de cada articulación (grados) */
const ROM={rodilla:[0,145],codo:[0,150],caderaF:[-30,130],caderaA:[-30,48],hombro:[0,180],munecaF:[-88,80],munecaD:[-35,28],tobillo:[-50,38],lumbarF:[-30,50],toraxF:[-25,40],toraxR:[-35,35],cuelloF:[-60,50],cuelloL:[-45,45],cuelloR:[-80,80]};
/* ================= cinemática ================= */
function ik(A,Tg,l1,l2,pole){const d=sub(Tg,A),dist=len(d),dir=nrm(d),dc=clamp(dist,Math.abs(l1-l2)+1e-3,l1+l2-1e-4);
  const ca=(l1*l1+dc*dc-l2*l2)/(2*l1*dc),sa=Math.sqrt(Math.max(0,1-ca*ca));let b=perp(pole,dir);if(len(b)<1e-5)b=perp([0,1,0],dir);b=nrm(b);
  return {E:add(add(A,mS(dir,l1*ca)),mS(b,l1*sa)),T:add(A,mS(dir,dc)),gap:Math.abs(dist-dc)}}
const D0={pel:[0,.955,0],ry:0,rp:0,rr:0,lf:0,ll:0,lr:0,tf:0,tl:0,tr:0,nf:0,nl:0,nr:0,c:0};
function chain(q){const M0=C(T(...q.pel),RY(q.ry),RX(q.rp),RZ(q.rr)),Ml=C(M0,T(0,.08,0),RY(q.lr),RZ(q.ll),RX(q.lf)),Mt=C(Ml,T(0,.18,0),RY(q.tr),RZ(q.tl),RX(q.tf)),Mn=C(Mt,T(0,.31,0),RY(q.nr),RZ(q.nl),RX(q.nf));
  const c={q,M0,Mt,pelvis:fr(M0),lumbar:fr(Ml),thorax:fr(Mt),neck:fr(Mn)};c.S=s=>L2W(c.thorax,[s*.19,.21,0]);c.H=s=>L2W(c.pelvis,[s*.095,-.02,0]);c.Sm=()=>mid(c.S(1),c.S(-1));return c}
function solveLeg(s,spec,c){const H=c.H(s);let th,sh,ft,K,A,gap=0;
  if(spec.fk){const q=spec.fk,Mth=C(c.M0,T(s*.095,-.02,0),RZ(s*(q.ha||0)),RX(-q.hf),RY(s*(q.hr||0))),Msh=C(Mth,T(0,-TH,0),RX(q.kn)),Mft=C(Msh,T(0,-SN,0),RX(-(q.af||0)));th=fr(Mth);sh=fr(Msh);ft=fr(Mft);K=sh.o;A=ft.o}
  else{const g=spec.ik,r=ik(H,g.A,TH,SN,g.pole);K=r.E;A=r.T;gap=r.gap;const y=sub(H,K);let zh=perp(sub(K,mid(H,A)),nrm(y));if(len(zh)<.01)zh=g.pole;th=basis(H,y,zh);sh=basis(K,sub(K,A),th.z);ft=basis(A,g.u,g.f)}
  return {s,H,K,A,th,sh,ft,gap}}
function solveArm(s,spec,c){const Sp=c.S(s);let ua,fo,hf,E,W,gap=0,grip=!!spec.grip;
  if(spec.fk){const q=spec.fk,Mua=C(c.Mt,T(s*.19,.21,0),RZ(s*q.sa),RX(-q.sf),RY(s*(q.tw||0))),Mfo=C(Mua,T(0,-UA,0),RX(-q.el),RY(-s*(q.pr||0))),Mh=C(Mfo,T(0,-FA,0),RX(-(q.wf||0)),RZ(s*(q.wd||0)));ua=fr(Mua);fo=fr(Mfo);hf=fr(Mh);E=fo.o;W=hf.o}
  else{const g=spec.ik;let h=g.h||nrm(g.a?perp(sub(g.G,Sp),g.a):sub(g.G,Sp)),n,r;
    for(let it=0;it<4;it++){if(g.a){n=nrm(cross(g.a,h));if(dot(n,g.n)<0)n=mS(n,-1)}else n=nrm(perp(g.n,h));
      W=sub(sub(g.G,mS(h,g.flat?0:HL)),mS(n,g.flat?-.03:PO));if(g.flat)W=sub(g.G,mS(h,.05)),W=add(W,[0,.03,0]);r=ik(Sp,W,UA,FA,g.pole);if(g.h)break;const fd=nrm(sub(r.T,r.E));h=g.a?nrm(perp(fd,g.a)):fd}
    E=r.E;W=r.T;gap=r.gap;let zh=perp(sub(W,E),nrm(sub(Sp,E)));if(len(zh)<.02)zh=mS(g.pole,-1);ua=basis(Sp,sub(Sp,E),zh);fo=basis(E,sub(E,W),ua.z);hf=basis(W,mS(h,-1),n);grip=!g.flat}
  return {s,S:Sp,E,W,ua,fo,hf,gap,grip}}
function measure(c,L,Ar){const a={};for(const l of L){const sd=l.s>0?'L':'R';a['knee'+sd]=Math.acos(clamp(dot(nrm(sub(l.K,l.H)),nrm(sub(l.A,l.K))),-1,1))*DG;
    const v=nrm(sub(l.K,l.H)),vy=dot(v,c.pelvis.y),vz=dot(v,c.pelvis.z),vx=dot(v,c.pelvis.x);a['hipF'+sd]=Math.atan2(vz,-vy)*DG;a['hipA'+sd]=Math.asin(clamp(l.s*vx,-1,1))*DG;
    const us=nrm(sub(l.K,l.A));a['ank'+sd]=Math.atan2(dot(us,l.ft.z),dot(us,l.ft.y))*DG}
  for(const r of Ar){const sd=r.s>0?'L':'R';const u=nrm(sub(r.E,r.S));a['elb'+sd]=Math.acos(clamp(dot(u,nrm(sub(r.W,r.E))),-1,1))*DG;a['sh'+sd]=Math.acos(clamp(-dot(u,c.thorax.y),-1,1))*DG;
    const vp=perp(u,c.thorax.z);a['flare'+sd]=Math.atan2(Math.abs(dot(vp,c.thorax.x)),-dot(vp,c.thorax.y))*DG;
    const fa=nrm(sub(r.W,r.E)),h=mS(r.hf.y,-1),fp=nrm(perp(fa,r.hf.x));a['wf'+sd]=Math.atan2(-dot(fp,r.hf.z),dot(fp,h))*DG;a['wd'+sd]=Math.asin(clamp(dot(fa,r.hf.x),-1,1))*DG*r.s}
  const q=c.q;a.lf=q.lf;a.tf=q.tf;a.spine=q.lf+q.tf;a.nf=q.nf;a.nl=q.nl;a.nr=q.nr;a.tr=q.tr;return a}
/* ayudantes de manos y pies */
const flat=(x,z,yaw=0,heel=0,pole)=>{const y=yaw*D,f0=[Math.sin(y),0,Math.cos(y)],ball=add([x,0,z],mS(f0,.13)),h=heel*D,f=nrm(add(mS(f0,Math.cos(h)),[0,-Math.sin(h),0])),u=nrm(add([0,Math.cos(h),0],mS(f0,Math.sin(h))));
  return {ik:{A:add(add(ball,mS(f,-.13)),mS(u,.075)),f,u,pole:pole||add(f0,[0,.2,0])}}};
const tuck=(x,z,pole=[0,-1,0])=>{const f=nrm([0,-1,-.35]),u=nrm(perp([0,0,1],f));return {ik:{A:[x,.15,z],f,u,pole}}};
const grip=(G,a,n,pole)=>({ik:{G,a,n,pole},grip:1});
const handle=(G,n,pole)=>({ik:{G,n,pole},grip:1});
const REST=s=>({fk:{sf:3,sa:8,el:10,pr:70}});
/* ================= equipos (todo fierro es sólido) ================= */
const cap=(a,b,r,name,o={})=>({k:'cap',a,b,r,name,...o});
const box=(c,h,name,o={})=>({k:'box',c,h,name,...o});
const disc=(c,ax,R,t,name,o={})=>({k:'disc',c,ax:nrm(ax),R,t,name,...o});
function barbell(c,a,o={}){const A=mS(a,1);const P=[cap(sub(c,mS(A,.66)),add(c,mS(A,.66)),.014,'la barra',{grip:1,sup:o.sup||[],col:STEEL,metal:1})];
  for(const s of[-1,1]){P.push(cap(add(c,mS(A,s*.66)),add(c,mS(A,s*1.1)),.025,'la barra',{col:STEEL,metal:1}));P.push(disc(add(c,mS(A,s*.665)),A,.04,.012,'el collar',{col:STEEL,metal:1}));
    for(const o2 of[.705,.755])P.push(disc(add(c,mS(A,s*o2)),A,.225,.022,'un disco',{col:PLATE}))}return P}
function dumbbell(hf){const G=L2W(hf,[0,-.078,.02]),a=hf.x,P=[cap(sub(G,mS(a,.065)),add(G,mS(a,.065)),.015,'la mancuerna',{grip:1,col:STEEL,metal:1})];for(const s of[-1,1])P.push(disc(add(G,mS(a,s*.095)),a,.058,.028,'la mancuerna',{col:PLATE}));return P}
const FLOOR=()=>box([0,-.5,0],[6,.5,6],'el suelo',{hide:1});
/* máquina funcional: dos torres con poleas regulables y pilas de pesas */
function trainer(hL,hR,riseL=0,riseR=0,cables=[],gp=0){const P=[];
  for(const s of[-1,1]){const x=s*.88;for(const [dx,z] of [[-.12,-.15],[.12,-.15],[-.12,-.45],[.12,-.45]])P.push(cap([x+dx,0,z],[x+dx,2.15,z],.025,'la torre',{col:PAINT,grip:gp}));
    P.push(box([x,2.15,-.3],[.14,.03,.17],'la torre',{col:PAINT}),box([x,.03,-.3],[.14,.03,.17],'la torre',{col:PAINT}));
    const h=s>0?hL:hR,rise=s>0?riseL:riseR;P.push(box([s*.76,h,-.15],[.035,.07,.035],'el carro de la polea',{col:PAINT}),disc([s*.7,h,-.13],[0,0,1],.045,.013,'la polea',{col:STEEL,metal:1}));
    P.push(box([x,.1+.25+rise,-.3],[.055,.25,.045],'la pila de pesas',{col:PLATE}),cap([x,.06,-.3],[x,2.12,-.3],.006,'la guía',{col:STEEL,metal:1}))}
  P.push(box([0,2.15,-.3],[.74,.035,.04],'la viga',{col:PAINT}));
  for(const [a,b] of cables)P.push(cap(a,b,.004,'el cable',{cable:1,col:CABLE}));
  return P}
/* ================= ejercicios ================= */
const L=s=>s>0?'L':'R';
const both=f=>({L:f(1),R:f(-1)});
const R_={
 muneca:{t:'Muñecas neutras (máx. 20°)',f:a=>Math.max(Math.abs(a.wfL),Math.abs(a.wfR))<=20&&Math.max(Math.abs(a.wdL),Math.abs(a.wdR))<=28},
 espalda:{t:'Espalda neutra, sin redondear',f:a=>Math.abs(a.lf)<=10},
 talones:{t:'Talones en el suelo (tobillo dentro de su rango)',f:a=>Math.max(a.ankL,a.ankR)<=ROM.tobillo[1]},
 rodillas:{t:'Rodillas siguen la punta del pie',f:(a,x)=>x.legs.every(l=>{const d=sub(l.K,l.A);d[1]=0;if(len(d)<.06||a['knee'+(l.s>0?'L':'R')]<35)return true;const f=[l.ft.z[0],0,l.ft.z[2]];return Math.acos(clamp(dot(nrm(d),nrm(f)),-1,1))*DG<=30})},
 info:t=>({t,info:1})
};
const EXS=[
/* ---------- FUERZA ---------- */
{id:'banca',grp:'f',n:'Press de banca',sub:'Barra · banco y rack fijos',P:['pec_med','pec_sup'],Sx:['delt_ant','triceps'],cam:[0,.75,-.25],dist:3.3,
 base:{pel:[0,.602,0],rp:-90,lf:-8,tf:-3,nf:10},
 keys:[{q:{b:0,c:.1},h:.35,lab:'Barra en el pecho medio'},{q:{b:1,c:1},d:1.3,h:.35,lab:'Empuja hasta estirar los brazos'},{q:{b:0,c:.1},d:1.9,lab:'Baja controlado'}],
 legs:()=>both(s=>flat(s*.26,.43,s*10,0,[s*.4,.9,.6])),
 arms:(q,c,x)=>{const c0=L2W(c.thorax,[0,.1,.128]),c1=add(c.Sm(),[0,.615,0]);x.bar=mixv(c0,c1,q.b);return both(s=>grip(add(x.bar,[s*.41,0,0]),[1,0,0],[0,0,1],[s,-.8,.4]))},
 eq:(q,c,x)=>[box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),
   ...[-1,1].flatMap(s=>[cap([s*.56,0,-.66],[s*.56,1.32,-.66],.03,'el rack',{col:PAINT}),box([s*.56,1.12,-.6],[.03,.015,.06],'el gancho del rack',{col:STEEL,metal:1})]),...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()],
 sup:['foot'],
 rules:[R_.muneca,{t:'Codos a 45–75° del cuerpo',f:(a,x)=>x.q.b>.15?null:Math.max(a.flareL,a.flareR)<=78&&Math.min(a.flareL,a.flareR)>=40},{t:'La barra toca el pecho medio',f:(a,x)=>x.q.b>.03?null:Math.abs(x.bar[2]-L2W(x.c.thorax,[0,.1,0])[2])<.05},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)},R_.info('Omóplatos juntos y glúteos en el banco')],
 mob:['hombro','codo','muneca']},
{id:'sentadilla',grp:'f',n:'Sentadilla',sub:'Barra en la espalda · rack fijo',P:['cuad','gluteo'],Sx:['aductores','isquios','core','lumbar'],cam:[0,.85,0],dist:3.6,yaw:-.95,
 base:{},keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'De pie, abdomen firme'},{q:{pel:[0,.5,-.15],rp:42,tf:8,nf:-24,c:1},d:1.8,h:.3,lab:'Baja: cadera atrás y abajo'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube empujando el suelo'}],
 adjust:(q,c)=>{const b=L2W(c.thorax,[0,.225,-.112]);return [0,0,.05-b[2]]},
 legs:()=>both(s=>flat(s*.19,0,s*22,0,[s*.55,0,1])),
 arms:(q,c,x)=>{x.bar=L2W(c.thorax,[0,.225,-.112]);const a=c.thorax.x;return both(s=>grip(add(x.bar,mS(a,s*.37)),a,c.thorax.z,[s*.3,-1,-.6]))},
 eq:(q,c,x)=>[...[-1,1].flatMap(s=>[cap([s*.6,0,.4],[s*.6,2,.4],.03,'el rack',{col:PAINT}),box([s*.6,1.38,.33],[.03,.015,.06],'el gancho del rack',{col:STEEL,metal:1})]),...barbell(x.bar,x.c.thorax.x,{sup:['thorax']}),FLOOR()],
 sup:['foot'],
 rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Barra sobre la mitad del pie',f:(a,x)=>Math.abs(x.bar[2]-.05)<=.04},{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.05)}],
 mob:['cadera','rodilla','tobillo']},
{id:'muerto',grp:'f',n:'Peso muerto',sub:'Barra desde el suelo',P:['gluteo','isquios','lumbar'],Sx:['cuad','trapecio','antebrazo','core','dorsal'],cam:[0,.8,0],dist:3.4,
 base:{pel:[0,.62,-.2]},keys:[{q:{b:0,rp:52,tf:6,nf:-24,c:.15},h:.4,lab:'Barra en el suelo, espalda recta'},{q:{b:.45,rp:52,tf:4,nf:-18,c:.7},d:.8,lab:'La barra sube pegada a las canillas'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:.9,h:.4,lab:'Cadera adelante, glúteos firmes'},{q:{b:.45,rp:52,tf:4,nf:-18,c:.7},d:1,lab:'Baja con la cadera atrás'},{q:{b:0,rp:52,tf:6,nf:-24,c:.15},d:.8}],
 adjust:(q,c,x)=>{const bar=[0,lerp(.225,.795,q.b),.07+.035*clamp((q.b-.7)/.3,0,1)];x.bar=bar;const off=lerp(.03,-.12,q.b),drop=Math.sqrt((UA+FA-.002)**2-.08**2-off**2);const tgt=[0,bar[1]+HL+drop,bar[2]+PO+off];return sub(tgt,c.Sm())},
 legs:()=>both(s=>flat(s*.12,0,s*6,0,[s*.3,0,1])),
 arms:(q,c,x)=>both(s=>grip(add(x.bar,[s*.27,0,0]),[1,0,0],[0,0,-1],[s*.3,0,-1])),
 eq:(q,c,x)=>[...barbell(x.bar,[1,0,0],{sup:['shin','thigh']}),FLOOR()],sup:['foot'],
 rules:[R_.espalda,{t:'Barra sobre la mitad del pie',f:(a,x)=>Math.abs(x.bar[2]-.07)<=.04},{t:'Barra pegada a las piernas',f:(a,x)=>x.legs.every(l=>{const b=[l.K[0],x.bar[1],x.bar[2]],p=x.bar[1]<l.K[1]?segD(b,l.K,l.A):segD(b,l.H,l.K);return p<.12})},{t:'Hombros sobre la barra al empezar',f:(a,x)=>x.q.b>.05?null:x.c.Sm()[2]>=x.bar[2]-.01},{t:'Brazos largos: tira con las piernas, no con los bíceps',f:a=>Math.max(a.elbL,a.elbR)<=25}],
 mob:['cadera','rodilla','columna']},
{id:'dominada',grp:'f',n:'Dominada',sub:'Barra fija, agarre prono',P:['dorsal'],Sx:['biceps','delt_post','esp_alta','antebrazo','core'],cam:[0,1.55,0],dist:4,
 base:{},keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Colgado, brazos estirados'},{q:{v:.03,zz:-.15,rp:-6,tf:-10,nf:-16,c:1},d:1.4,h:.4,lab:'Sube: codos a los bolsillos'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},d:1.8,lab:'Baja controlado'}],
 adjust:(q,c)=>sub([0,2.25-q.v,q.zz],c.Sm()),
 legs:()=>both(s=>({fk:{hf:18,kn:55,ha:4}})),
 arms:()=>both(s=>grip([s*.4,2.25,0],[1,0,0],[0,0,1],[s,-.2,.15])),
 eq:()=>[cap([-1,2.25,0],[1,2.25,0],.016,'la barra',{grip:1,col:STEEL,metal:1}),cap([-1,0,0],[-1,2.4,0],.035,'el poste',{col:PAINT}),cap([1,0,0],[1,2.4,0],.035,'el poste',{col:PAINT}),FLOOR()],
 rules:[{t:'Rango completo abajo',f:(a,x)=>x.q.c>.12?null:Math.max(a.elbL,a.elbR)<=25},{t:'Mentón sobre la barra',f:(a,x)=>x.q.c<.97?null:L2W(x.c.neck,[0,.07,.09])[1]>=2.25},R_.muneca,R_.info('Sin balanceo: piernas quietas')],
 mob:['hombro','codo']},
{id:'militar',grp:'f',n:'Press militar',sub:'Barra de pie',P:['delt_ant','delt_lat'],Sx:['triceps','trapecio','pec_sup','core'],cam:[0,1.2,0],dist:3.5,
 base:{},keys:[{q:{bar:[0,1.5,.15],nf:0,c:.1},h:.3,lab:'Barra sobre las clavículas'},{q:{bar:[0,1.76,.125],nf:-18,c:.6},d:.6,lab:'Cabeza atrás: deja pasar la barra'},{q:{bar:[0,2.01,.03],nf:0,c:1},d:.7,h:.4,lab:'Arriba: cabeza al frente'},{q:{bar:[0,1.76,.125],nf:-18,c:.6},d:.8,lab:'Baja controlado'},{q:{bar:[0,1.5,.15],nf:0,c:.1},d:.6}],
 legs:()=>both(s=>flat(s*.15,.02,s*8)),
 arms:(q,c,x)=>{x.bar=q.bar;return both(s=>grip(add(q.bar,[s*.26,0,0]),[1,0,0],[0,0,1],[s*.4,-1,.7]))},
 eq:(q,c,x)=>[...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()],sup:['foot'],
 rules:[R_.muneca,{t:'Glúteos y abdomen firmes (sin arquear)',f:a=>a.lf>=-6},{t:'Barra en línea recta',f:(a,x)=>Math.abs(x.bar[2]-.08)<=.08},R_.info('La cabeza se mueve para dejar pasar la barra')],
 mob:['hombro','codo','cuello']},
{id:'curl',grp:'f',n:'Curl de bíceps',sub:'Mancuernas de pie',P:['biceps'],Sx:['antebrazo','delt_ant'],cam:[0,1.05,0],dist:3.2,
 base:{},keys:[{q:{el:8,sf:0,c:.05},h:.3,lab:'Brazos estirados'},{q:{el:138,sf:12,c:1},d:1.2,h:.4,lab:'Sube sin mover el codo'},{q:{el:8,sf:0,c:.05},d:2,lab:'Baja lento'}],
 legs:()=>both(s=>flat(s*.13,.02,s*8,0,[s*.2,0,1])),
 arms:q=>both(s=>({fk:{sf:q.sf,sa:14,el:q.el,pr:0},grip:1})),
 eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
 rules:[{t:'Codos pegados al cuerpo',f:a=>Math.max(a.shL,a.shR)<=22},R_.muneca,R_.info('Espalda quieta, sin balancear')],
 mob:['codo','hombro']},
/* ---------- MÁQUINA FUNCIONAL ---------- */
{id:'cruce',grp:'m',n:'Cruce de poleas',sub:'Poleas altas · agarres D',P:['pec_med','pec_sup'],Sx:['delt_ant','core'],cam:[0,1.15,-.05],dist:4.3,yaw:-.35,
 base:{pel:[0,.9,.2],rp:16,tf:4,nf:-8},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos abiertos, codos suaves'},{q:{u:1,c:1},d:1.3,h:.4,lab:'Junta las manos al frente'},{q:{u:0,c:.1},d:1.9,lab:'Abre lento, sin pasar los hombros'}],
 legs:()=>({L:flat(.12,.48,8,0,[.2,0,1]),R:flat(-.14,-.02,-8,28,[-.2,0,1])}),
 arms:(q,c,x)=>both(s=>{const d0=nrm([s*.92,.28,-.22]),d1=nrm([-s*.07,-.45,.9]),dir=nrm(mixv(d0,d1,q.u)),G=add(c.S(s),mS(dir,.645));x['G'+L(s)]=G;return handle(G,nrm(mixv([0,-.2,1],[-s,0,0],q.u)),[s*.15,.5,-1])}),
 eq:(q,c,x)=>{const cab=[1,-1].map(s=>{const P=[s*.7,1.95,-.13],G=x['G'+L(s)],at=add(G,mS(nrm(sub(P,G)),.09));x['at'+L(s)]=at;return [P,at]});x.cab=cab;
   const P=trainer(1.95,1.95,rise(x,0),rise(x,1),cab);for(const s of[1,-1]){const G=x['G'+L(s)],a=x.arms.find(r=>r.s===s).hf.x;P.push(cap(sub(G,mS(a,.06)),add(G,mS(a,.06)),.013,'el agarre',{grip:1,col:STEEL,metal:1}))}return [...P,FLOOR()]},
 sup:['foot'],
 rules:[{t:'Codos fijos y algo doblados',f:a=>Math.min(a.elbL,a.elbR)>=6&&Math.max(a.elbL,a.elbR)<=40},R_.espalda,R_.muneca,R_.info('Pie de atrás en punta, peso adelante')],
 mob:['hombro','codo']},
{id:'triceps',grp:'m',n:'Tríceps con cuerda',sub:'Polea alta · cuerda',P:['triceps'],Sx:['antebrazo','core'],cam:[.35,1.15,-.13],dist:3.6,yaw:.45,
 base:{ry:90,rp:6,nf:-5},keys:[{q:{u:0,c:.1},h:.3,lab:'Codos pegados, manos al pecho'},{q:{u:1,c:1},d:1.1,h:.4,lab:'Estira y abre la cuerda'},{q:{u:0,c:.1},d:1.6,lab:'Sube sin mover los codos'}],
 frame:{o:[.2,0,-.13]},pre:q=>{q.pel=UW([.2,0,-.13],[-.04,.94,0])},
 legs:()=>both(s=>flat(.2+0,-.13-s*.14,90-s*8,0,[1,0,-s*.2])),
 arms:(q,c,x)=>both(s=>{const f=[1,0,0],l=[0,0,-1],Sp=c.S(s),Ef=add(Sp,mS(nrm([.03,-1,s*-.02]),UA)),ud=nrm(sub(Ef,Sp)),ph=lerp(100,6,q.u)*D;let dir=nrm(add(mS(ud,Math.cos(ph)),mS(f,Math.sin(ph))));dir=nrm(add(dir,mS(l,s*.28*q.u)));
   const G=add(Ef,mS(dir,FA+HL));x['G'+L(s)]=G;return handle(G,mS(l,-s),add(mS(f,-1),mS(l,s*.3)))}),
 eq:(q,c,x)=>{const P=[.7,1.95,-.13],m=mid(x.GL,x.GR),R=add(m,mS(nrm(sub(P,m)),.17));x.cab=[[P,R]];const T=trainer(1.95,1.95,rise(x,0),0,x.cab);
   for(const s of[1,-1])T.push(cap(R,x['G'+L(s)],.011,'la cuerda',{grip:1,col:ROPE,soft:1}));return [...T,FLOOR()]},
 sup:['foot'],
 rules:[{t:'Codos pegados al cuerpo',f:a=>Math.max(a.shL,a.shR)<=33},{t:'Abre la cuerda al final',f:(a,x)=>x.q.u<.97?null:len(sub(x.GL,x.GR))>=.24},R_.muneca,R_.espalda],
 mob:['codo','hombro']},
{id:'facepull',grp:'m',n:'Face pull',sub:'Polea a la altura de la cara · cuerda',P:['delt_post','esp_alta'],Sx:['trapecio','biceps'],cam:[.3,1.35,-.13],dist:3.6,yaw:.45,
 base:{ry:90,rp:-4},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos estirados al frente'},{q:{u:1,c:1},d:1.2,h:.5,lab:'Tira a la cara, codos altos'},{q:{u:0,c:.1},d:1.6,lab:'Vuelve controlado'}],
 pre:q=>{q.pel=UW([.02,0,-.13],[-.04,.95,0])},
 legs:()=>both(s=>flat(.02,-.13-s*.15,90-s*6,0,[1,0,-s*.2])),
 arms:(q,c,x)=>both(s=>{const B=[.02,0,-.13],G=mixv(UW(B,[.47,1.52,s*.05]),UW(B,[.07,1.6,s*.22]),q.u);x['G'+L(s)]=G;const l=[0,0,-1];return handle(G,mS(l,-s),mixv(add(mS(l,s),[0,-.4,0]),add(add(mS(l,s),[0,.5,0]),[-.4,0,0]),q.u))}),
 eq:(q,c,x)=>{const P=[.7,1.62,-.13],m=mid(x.GL,x.GR),R=add(m,mS(nrm(sub(P,m)),.17));x.R=R;x.cab=[[P,R]];const T=trainer(1.62,1.95,rise(x,0),0,x.cab);for(const s of[1,-1])T.push(cap(R,x['G'+L(s)],.011,'la cuerda',{grip:1,col:ROPE,soft:1}));return [...T,FLOOR()]},
 sup:['foot'],
 rules:[{t:'Codos altos al final',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[1]>=r.S[1]-.06)},{t:'La cuerda llega a la cara',f:(a,x)=>x.q.u<.97?null:x.R[1]>1.45&&x.R[1]<1.8},R_.muneca,R_.espalda],
 mob:['hombro','codo']},
{id:'curlpolea',grp:'m',n:'Curl en polea baja',sub:'Polea abajo · barra recta',P:['biceps'],Sx:['antebrazo'],cam:[.35,.95,-.13],dist:3.4,yaw:.45,
 base:{ry:90},keys:[{q:{u:0,c:.05},h:.3,lab:'Brazos estirados'},{q:{u:1,c:1},d:1.2,h:.4,lab:'Sube sin mover el codo'},{q:{u:0,c:.05},d:1.8,lab:'Baja lento'}],
 pre:q=>{q.pel=UW([.24,0,-.13],[-.03,.955,0])},
 legs:()=>both(s=>flat(.24,-.13-s*.13,90-s*6,0,[1,0,-s*.2])),
 arms:(q,c,x)=>{const f=[1,0,0],l=[0,0,-1];return both(s=>{const Sp=c.S(s),Ef=add(Sp,mS(nrm([.16,-1,0]),UA)),ud=nrm(sub(Ef,Sp)),ph=lerp(22,135,q.u)*D,dir=nrm(add(mS(ud,Math.cos(ph)),mS(f,Math.sin(ph)))),G=add(Ef,mS(dir,FA+HL));x['G'+L(s)]=G;
   const nh=nrm(add(mS(f,Math.cos(ph)),mS([0,1,0],Math.sin(ph))));return grip(G,l,nh,[-1,0,0])})},
 eq:(q,c,x)=>{const P=[.7,.22,-.13],m=mid(x.GL,x.GR),at=add(m,mS(nrm(sub(P,m)),.05));x.cab=[[P,at]];const T=trainer(1.95,.22,0,rise(x,0),[]);T.push(cap(P,at,.004,'el cable',{cable:1,col:CABLE}));
   T.push(cap(add(m,[0,0,.3]),add(m,[0,0,-.3]),.014,'la barra',{grip:1,sup:['thigh'],col:STEEL,metal:1}));return [...T,FLOOR()]},
 sup:['foot'],rules:[{t:'Codos quietos al lado del cuerpo',f:a=>Math.max(a.shL,a.shR)<=22},R_.muneca,R_.info('Espalda quieta, sin impulso')],mob:['codo']},
/* ---------- MOVILIDAD ---------- */
{id:'cuello',grp:'v',n:'Movilidad de cuello',sub:'Giros e inclinaciones lentas',St:['cuello','trapecio'],cam:[0,1.45,0],dist:2.2,
 base:{},keys:[{q:{},h:.6,lab:'Cabeza al centro'},{q:{nr:65,c:1},d:1.2,h:1.2,lab:'Gira a la izquierda'},{q:{nr:0,c:0},d:1},{q:{nr:-65,c:1},d:1.2,h:1.2,lab:'Gira a la derecha'},{q:{nr:0,c:0},d:1},{q:{nl:-38,c:1},d:1.2,h:1.2,lab:'Oreja al hombro izquierdo'},{q:{nl:0,c:0},d:1},{q:{nl:38,c:1},d:1.2,h:1.2,lab:'Oreja al hombro derecho'},{q:{nl:0,c:0},d:1},{q:{nf:40,c:1},d:1.2,h:1.2,lab:'Barbilla al pecho'},{q:{nf:0,c:0},d:1}],
 legs:()=>both(s=>flat(s*.13,.02,s*8)),arms:()=>both(REST),eq:()=>[FLOOR()],sup:['foot'],
 rules:[R_.info('Hombros abajo y quietos'),R_.info('Lento, sin rebotes'),R_.info('Solo hasta una molestia suave'),{t:'Dentro del rango del cuello',f:a=>Math.abs(a.nr)<=80&&Math.abs(a.nl)<=45}],mob:['cuello']},
{id:'hombros',grp:'v',n:'Círculos de brazos',sub:'Hombros por todo su rango',St:['pec_med','dorsal','delt_ant'],cam:[0,1.25,0],dist:3.2,
 base:{},keys:[{q:{sa:8,sf:0,tw:0},h:.4,lab:'Brazos abajo'},{q:{sa:90,sf:0,tw:0,c:.4},d:1.1,lab:'Abre en cruz'},{q:{sa:172,sf:0,tw:70,c:1},d:1.1,h:.8,lab:'Arriba, sin subir los hombros'},{q:{sa:12,sf:172,tw:0,c:1},d:1.2,h:.4,lab:'Arriba por delante'},{q:{sa:8,sf:0,tw:0,c:0},d:1.3,lab:'Baja por delante'}],
 legs:()=>both(s=>flat(s*.13,.02,s*8)),arms:q=>both(s=>({fk:{sa:q.sa,sf:q.sf,tw:q.tw,el:5,pr:20}})),eq:()=>[FLOOR()],sup:['foot'],
 rules:[{t:'Brazos largos: tira con las piernas, no con los bíceps',f:a=>Math.max(a.elbL,a.elbR)<=25},{t:'Costillas abajo, sin arquear',f:a=>a.lf>=-5},R_.info('Hombros lejos de las orejas')],mob:['hombro']},
{id:'munecas',grp:'v',n:'Movilidad de muñecas',sub:'Flexión, extensión, lados y círculos',St:['antebrazo'],cam:[0,1.3,.25],dist:2.4,yaw:-.9,
 base:{},keys:[{q:{wf:0,wd:0},h:.4,lab:'Brazos al frente'},{q:{wf:-65,c:1},d:1,h:1,lab:'Dedos arriba (extensión)'},{q:{wf:0,c:0},d:.8},{q:{wf:72,c:1},d:1,h:1,lab:'Dedos abajo (flexión)'},{q:{wf:0,c:0},d:.8},{q:{wd:22,c:.7},d:.8,h:.6,lab:'Hacia el pulgar'},{q:{wd:-28,c:.9},d:1,h:.6,lab:'Hacia el meñique'},{q:{wd:0,c:0},d:.8},{q:{wf:-45,wd:0,c:.7},d:.6,lab:'Círculos lentos'},{q:{wf:0,wd:18,c:.7},d:.6,lab:'Círculos lentos'},{q:{wf:45,wd:0,c:.7},d:.6,lab:'Círculos lentos'},{q:{wf:0,wd:-24,c:.7},d:.6,lab:'Círculos lentos'},{q:{wf:-45,wd:0,c:.7},d:.6,lab:'Círculos lentos'},{q:{wf:0,wd:0,c:0},d:.6}],
 legs:()=>both(s=>flat(s*.13,.02,s*8)),arms:q=>both(s=>({fk:{sf:88,sa:6,el:4,pr:90,wf:q.wf,wd:q.wd}})),eq:()=>[FLOOR()],sup:['foot'],
 rules:[{t:'Codos estirados',f:a=>Math.max(a.elbL,a.elbR)<=10},{t:'Dentro del rango de la muñeca',f:a=>a.wfL>=ROM.munecaF[0]&&a.wfL<=ROM.munecaF[1]},R_.info('Hombros relajados')],mob:['muneca']},
{id:'gato',grp:'v',n:'Gato–camello',sub:'Columna vértebra por vértebra',St:['esp_alta','lumbar','core'],cam:[0,.55,.1],dist:2.9,yaw:-1.35,
 base:{pel:[0,.52,-.18],rp:80},keys:[{q:{},h:.5,lab:'Espalda neutra'},{q:{rp:66,lf:14,tf:10,nf:38,c:1},d:1.5,h:1,lab:'Gato: espalda redonda'},{q:{rp:80,lf:0,tf:0,nf:0,c:0},d:1.2},{q:{rp:93,lf:-10,tf:-8,nf:-30,c:1},d:1.5,h:1,lab:'Camello: pecho al frente'},{q:{rp:80,lf:0,tf:0,nf:0,c:0},d:1.2}],
 init:(c0,ex)=>{ex.S0=c0.Sm();ex.G=[1,-1].map(s=>{const S=c0.S(s);return [S[0],0,S[2]+.1]});ex.K=[1,-1].map(s=>{const H=c0.H(s);return [H[0],0,H[2]-.42]})},
  legs:(q,c,x,ex)=>({L:tuck(ex.K[0][0],ex.K[0][2]),R:tuck(ex.K[1][0],ex.K[1][2])}),
 arms:(q,c,x,ex)=>({L:{ik:{G:ex.G[0],h:[0,0,1],n:[0,-1,0],pole:[0,0,-1],flat:1}},R:{ik:{G:ex.G[1],h:[0,0,1],n:[0,-1,0],pole:[0,0,-1],flat:1}}}),
 eq:()=>[FLOOR()],sup:['foot','hand','shin','thigh'],
 rules:[{t:'Manos bajo los hombros',f:(a,x)=>x.arms.every((r,i)=>Math.abs(r.S[2]-x.ex.G[i][2])<=.16)},{t:'Rodillas bajo la cadera',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[2]-l.H[2])<=.12)},R_.info('Mueve una vértebra a la vez'),R_.info('Bota el aire al redondear')],mob:['columna','cuello','muneca']},
{id:'isquios',grp:'v',n:'Isquiotibiales de pie',sub:'Bisagra con rodillas suaves',St:['isquios','gemelos','lumbar'],cam:[0,.75,0],dist:3.1,yaw:-1.2,
 base:{},keys:[{q:{pel:[0,.955,0],rp:0,lf:0,tf:0,nf:0,ah:0,c:0},h:.5,lab:'De pie'},{q:{pel:[0,.945,-.12],rp:80,lf:14,tf:8,nf:18,ah:97,c:1},d:2,h:2.5,lab:'Cadera atrás, manos a las canillas'},{q:{pel:[0,.955,0],rp:0,lf:0,tf:0,nf:0,ah:0,c:0},d:1.8,lab:'Sube con la espalda larga'}],
 legs:()=>both(s=>flat(s*.1,.02,0,0,[0,0,1])),arms:q=>both(s=>({fk:{sf:q.ah,sa:6,el:8,pr:70}})),eq:()=>[FLOOR()],sup:['foot'],
 rules:[{t:'Rodillas suaves, casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=36},{t:'Peso en los talones',f:(a,x)=>x.c.q.pel[2]<=.02},R_.info('Respira y suelta en cada exhalación')],mob:['cadera','rodilla','columna']},
{id:'cuadriceps',grp:'v',n:'Cuádriceps de pie',sub:'Talón al glúteo, en un pie',St:['cuad:R','flexores:R'],cam:[0,.95,0],dist:3.2,yaw:-1.3,
 base:{pel:[.04,.95,0]},keys:[{q:{kn:38,hf:0,g:0,tr:0,ll:0,c:0},h:.4,lab:'De pie'},{q:{kn:100,hf:-2,g:.6,tr:-10,ll:3,c:.3},d:1.2,lab:'Toma el empeine'},{q:{kn:144,hf:-4,g:1,tr:-22,ll:7,c:1},d:1.2,h:2.5,lab:'Talón al glúteo, cadera adelante'},{q:{kn:38,hf:0,g:0,tr:0,ll:0,c:0},d:1.5}],
 legs:q=>({L:flat(.07,.02,4,0,[0,0,1]),R:{fk:{hf:q.hf,kn:q.kn,ha:-3,af:-25}}}),
 arms:(q,c,x)=>{const lr=x.legs.find(l=>l.s<0),rest=solveArm(-1,REST(-1),c),hr=L2W(rest.hf,[0,-.05,0]),ag=add(add(lr.A,mS(lr.ft.z,.05)),mS(lr.ft.y,.05));
   let Gt=mixv(hr,ag,q.g);const Sr=c.S(-1),dd=sub(Gt,Sr);if(len(dd)>.645)Gt=add(Sr,mS(dd,.645/len(dd)));return {L:{fk:{sa:72,sf:8,el:10,pr:80}},R:handle(Gt,mS(lr.ft.y,-1),[0,-.5,-1])}},
 eq:()=>[FLOOR()],sup:['foot','hand'],
 rules:[{t:'Rodillas juntas',f:(a,x)=>Math.abs(x.legs[0].K[0]-x.legs[1].K[0])<=.18},{t:'Espalda recta',f:a=>Math.abs(a.lf)<=8},{t:'Dentro del rango de la rodilla',f:a=>a.kneeR<=ROM.rodilla[1]}],mob:['rodilla','cadera']},
{id:'zancada',grp:'v',n:'Flexor de cadera en zancada',sub:'Rodilla de atrás en el suelo',St:['flexores:R','cuad:R','dorsal:R'],cam:[0,.75,0],dist:3.2,yaw:-1.3,
 base:{},keys:[{q:{pel:[0,.53,-.02],rp:0,lf:0,tl:0,ra:0,c:0},h:.5,lab:'Rodilla en el suelo, tronco alto'},{q:{pel:[0,.49,.1],rp:-8,lf:-2,tl:-12,ra:1,c:1},d:1.8,h:2.5,lab:'Cadera adelante, brazo arriba'},{q:{pel:[0,.53,-.02],rp:0,lf:0,tl:0,ra:0,c:0},d:1.5}],
 legs:()=>({L:flat(.13,.44,0,0,[0,.3,1]),R:tuck(-.12,-.44)}),
 arms:q=>({L:{fk:{sf:22,sa:10,el:30,pr:70}},R:{fk:{sa:lerp(8,165,q.ra),sf:10,el:8,pr:20}}}),eq:()=>[FLOOR()],sup:['foot','shin','thigh'],
 rules:[{t:'Rodilla de adelante sobre el tobillo',f:(a,x)=>Math.abs(x.legs[0].K[2]-x.legs[0].A[2])<=.14},{t:'Pelvis metida (retroversión)',f:(a,x)=>x.q.c<.9?null:x.q.rp<=0},{t:'Tronco alto',f:a=>Math.abs(a.lf)<=10}],mob:['cadera','tobillo']},
{id:'profunda',grp:'v',n:'Sentadilla profunda',sub:'Tobillos y caderas',St:['aductores','gemelos','gluteo'],cam:[0,.6,0],dist:3,yaw:-.7,
 base:{},keys:[{q:{pel:[0,.955,0],rp:0,tf:0,nf:0,c:0},h:.5,lab:'De pie, manos juntas'},{q:{pel:[0,.45,-.13],rp:40,tf:2,nf:-18,c:1},d:2,h:2.5,lab:'Abajo: codos empujan las rodillas'},{q:{pel:[0,.955,0],rp:0,tf:0,nf:0,c:0},d:1.6}],
 legs:()=>both(s=>flat(s*.21,0,s*26,0,[s*.9,0,1])),
 arms:(q,c)=>both(s=>handle(L2W(c.thorax,[s*.035,.15,.27]),mS(c.thorax.x,-s),[s,-.6,.2])),eq:()=>[FLOOR()],sup:['foot'],
 rules:[R_.talones,R_.rodillas,{t:'Pecho alto',f:a=>a.tf<=15}],mob:['tobillo','cadera','rodilla']}
];
function UW(B,p){return [B[0]+p[0],p[1],B[2]-p[2]]}/* frente = +x, izquierda = −z */
function segD(p,a,b){const ab=sub(b,a),t=clamp(dot(sub(p,a),ab)/dot(ab,ab),0,1);return len(sub(p,add(a,mS(ab,t))))}
function rise(x,i){const cb=(x.cab||[])[i];if(!cb)return 0;const Lc=len(sub(cb[1],cb[0])),L0=(x.ex._L0||[])[i];return L0===undefined?0:Math.max(0,(Lc-L0)/2)}
/* ================= resolver una pose ================= */
function keysOf(ex){if(ex._K)return ex._K;let prev={...D0,...ex.base};ex._K=ex.keys.map(k=>prev={...prev,...k.q});ex._T=[];let t=0;const segs=[];
  const h0=ex.keys[0].h||0;if(h0){segs.push({a:0,b:0,t0:t,d:h0});t+=h0}
  for(let i=1;i<ex.keys.length;i++){const k=ex.keys[i];segs.push({a:i-1,b:i,t0:t,d:k.d||1});t+=k.d||1;if(k.h){segs.push({a:i,b:i,t0:t,d:k.h});t+=k.h}}
  ex._S=segs;ex._dur=t;return ex._K}
function lerpQ(a,b,k){const o={};for(const n in a){const x=a[n],y=b[n];o[n]=Array.isArray(x)?x.map((v,i)=>lerp(v,y[i],k)):typeof x==='number'?lerp(x,y,k):x}return o}
function qAt(ex,time){const K=keysOf(ex),t=((time%ex._dur)+ex._dur)%ex._dur;let sg=ex._S[ex._S.length-1];for(const s of ex._S)if(t>=s.t0&&t<s.t0+s.d){sg=s;break}
  const x=clamp((t-sg.t0)/sg.d,0,1),e=.5-.5*Math.cos(Math.PI*x);return {q:lerpQ(K[sg.a],K[sg.b],e),lab:ex.keys[sg.b].lab||ex.keys[sg.a].lab||''}}
function solve(ex,q0){const q={...q0,pel:[...q0.pel]};if(ex.pre)ex.pre(q);const x={q,ex};let c=chain(q);
  if(ex.adjust){for(let i=0;i<2;i++){const d=ex.adjust(q,c,x);q.pel=add(q.pel,d);c=chain(q)}}
  x.c=c;const ls=ex.legs(q,c,x,ex);x.legs=[solveLeg(1,ls.L,c),solveLeg(-1,ls.R,c)];
  const as=ex.arms(q,c,x,ex);x.arms=[solveArm(1,as.L,c),solveArm(-1,as.R,c)];
  x.prims=ex.eq(q,c,x,ex);x.a=measure(c,x.legs,x.arms);return x}

/* ================= máquina funcional: todos sus ejercicios ================= */
const LF=yaw=>{const r=yaw*D;return {f:[Math.sin(r),0,Math.cos(r)],l:[Math.cos(r),0,-Math.sin(r)]}};
const UF=(B,yaw,p)=>{const {f,l}=LF(yaw);return [B[0]+f[0]*p[0]+l[0]*p[2],p[1],B[2]+f[2]*p[0]+l[2]*p[2]]};
const footU=(B,yaw,fw,lt,dy=0,heel=0,pole)=>{const P=UF(B,yaw,[fw,0,lt]);return flat(P[0],P[2],yaw+dy,heel,pole||add(LF(yaw).f,[0,.2,0]))};
const tuckU=(B,yaw,fw,lt)=>{const {f}=LF(yaw),A=UF(B,yaw,[fw,.15,lt]),ff=nrm(add([0,-1,0],mS(f,-.35))),u=nrm(perp(f,ff));return {ik:{A,f:ff,u,pole:[0,-1,0]}}};
const PUL=(s,h)=>[s*.7,h,-.13];
const arcG=(S,d0,d1,u,r)=>add(S,mS(nrm(mixv(nrm(d0),nrm(d1),u)),r));
const elbG=(S,ud,v,phi)=>{ud=nrm(ud);v=nrm(perp(v,ud));const E=add(S,mS(ud,UA)),c=Math.cos(phi*D),s=Math.sin(phi*D),d=nrm(add(mS(ud,c),mS(v,s)));return {E,G:add(E,mS(d,FA+HL)),flex:nrm(add(mS(ud,-s),mS(v,c)))}};
const K3=(a,b,c,d1=1.3,d2=1.8)=>[{q:{u:0,c:.1},h:.3,lab:a},{q:{u:1,c:1},d:d1,h:.4,lab:b},{q:{u:0,c:.1},d:d2,lab:c}];
const palmC=r=>L2W(r.hf,[0,-HL,PO]);
/* accesorios: devuelven las piezas y el punto donde se engancha el cable */
function dHandle(r,P){const G=palmC(r),a=r.hf.x,at=add(G,mS(nrm(sub(P,G)),.1)),e1=add(G,mS(a,.06)),e0=sub(G,mS(a,.06));
  return {at,prims:[cap(e0,e1,.013,'el agarre',{grip:1,col:STEEL,metal:1}),cap(e0,at,.005,'el agarre',{grip:1,soft:1,col:STEEL,metal:1}),cap(e1,at,.005,'el agarre',{grip:1,soft:1,col:STEEL,metal:1})]}}
function stopper(r,P){const G=palmC(r),at=add(G,mS(nrm(sub(P,G)),.05));return {at,prims:[cap(G,at,.016,'el tope del cable',{grip:1,soft:1,col:PLATE})]}}
function rope(rs,P,len=.17){const g=rs.map(palmC),m=mid(g[0],g[1]),R=add(m,mS(nrm(sub(P,m)),len));return {at:R,prims:g.map(G=>cap(R,G,.011,'la cuerda',{grip:1,soft:1,col:ROPE}))}}
function bar(rs,P,axis,half=.3,soft=0){const g=rs.map(palmC),m=mid(g[0],g[1]),a=nrm(axis),at=add(m,mS(nrm(sub(P,m)),.05));return {at,m,prims:[cap(sub(m,mS(a,half)),add(m,mS(a,half)),.014,'la barra',{grip:1,col:STEEL,metal:1,sup:['thigh','shin']}),cap(m,at,.006,'el gancho',{grip:1,soft:1,col:STEEL,metal:1})]}}
function vbar(rs,P){const g=rs.map(palmC),m=mid(g[0],g[1]),at=add(m,mS(nrm(sub(P,m)),.12));return {at,prims:g.map(G=>cap(G,at,.012,'la barra V',{grip:1,soft:1,col:STEEL,metal:1}))}}
function strap(l,P){const A=add(l.A,mS(l.ft.z,.02)),at=add(A,mS(nrm(sub(P,A)),.07));return {at,prims:[disc(A,l.sh.y,.05,.02,'la tobillera',{strap:1,soft:1,col:PAD}),cap(A,at,.005,'la tobillera',{strap:1,soft:1,col:STEEL,metal:1})]}}
/* fábrica de ejercicios de la máquina */
function ft(o){const yaw=o.yaw||0,F=LF(yaw);return {grp:'m',id:o.id,n:o.n,sub:o.sub,P:o.P,Sx:o.Sx||[],St:o.St,cam:o.cam||[.15,1.05,-.1],dist:o.dist||4,yaw:o.camYaw??-.9,
  base:{ry:yaw,...(o.base||{})},keys:o.keys,
  pre:q=>{q.pel=UF(o.B,yaw,[o.pel[0]+(q.pf||0),o.pel[1]+(q.pu||0),o.pel[2]+(q.pl||0)])},
  adjust:o.adjust?(q,c,x)=>o.adjust(q,c,x,F):undefined,
  legs:(q,c,x)=>o.legs(q,c,x,F,o.B),arms:(q,c,x)=>o.arms(q,c,x,F,o.B),
  eq:(q,c,x)=>{const A=o.att(q,c,x,F);x.cab=A.map(k=>[k.P,k.at]);let rl=0,rr=0;x.cab.forEach((k,i)=>{const r=rise(x,i);if(k[0][0]>0)rl=Math.max(rl,r);else rr=Math.max(rr,r)});
    return [...trainer(o.h[0],o.h[1],rl,rr,x.cab,o.gripPost?1:0),...A.flatMap(k=>k.prims),...(o.extra?o.extra(q,c,x):[]),FLOOR()]},
  sup:['foot',...(o.sup||[])],rules:o.rules,mob:o.mob}}
const att=(P,h)=>({P,...h});
const stand=(B,yaw,w=.13,dy=8)=>({L:footU(B,yaw,0,w,dy),R:footU(B,yaw,0,-w,-dy)});
const codosFijos={t:'Codos fijos y algo doblados',f:a=>Math.min(a.elbL,a.elbR)>=6&&Math.max(a.elbL,a.elbR)<=40};
const codoPegado=s=>({t:'Codo pegado al cuerpo',f:a=>a['sh'+(s>0?'L':'R')]<=28});
const FT=[
ft({id:'cruceuno',n:'Cruce a una mano',sub:'Polea media · agarre D',P:['pec_med'],Sx:['delt_ant'],yaw:0,B:[-.3,0,-.05],pel:[0,.95,0],h:[1.3,1.95],base:{rp:4},
 keys:K3('Brazo abierto hacia la polea','Cruza la mano al centro del pecho','Vuelve lento'),
 legs:(q,c,x,F,B)=>stand(B,0,.16),
 arms:(q,c)=>({L:handle(arcG(c.S(1),sub(PUL(1,1.3),c.S(1)),[-.32,-.15,1],q.u,.645),nrm(mixv([0,0,1],[-1,0,0],q.u)),[0,-.4,-1]),R:REST(-1)}),
 att:(q,c,x)=>[att(PUL(1,1.3),dHandle(x.arms[0],PUL(1,1.3)))],
 rules:[{t:'Codo fijo y algo doblado',f:a=>a.elbL>=6&&a.elbL<=40},R_.muneca,R_.info('Tronco quieto, sin girar')],mob:['hombro','codo']}),
ft({id:'crucebajo',n:'Cruce de abajo hacia arriba',sub:'Poleas bajas · agarres D',P:['pec_sup'],Sx:['delt_ant'],yaw:0,B:[0,0,.2],pel:[0,.93,0],h:[.25,.25],base:{rp:8},
 keys:K3('Manos abajo y abiertas, palmas arriba','Sube y junta a la altura del mentón','Baja controlado'),
 legs:(q,c,x,F,B)=>({L:footU(B,0,.23,.12,8),R:footU(B,0,-.18,-.14,-8,25)}),
 arms:(q,c)=>both(s=>handle(arcG(c.S(s),[s*.8,-.55,-.1],[-s*.06,.25,.95],q.u,.62),nrm(mixv([0,0,1],[-s,.6,0],q.u)),[s*.2,-.6,-1])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,.25),dHandle(r,PUL(r.s,.25)))),
 rules:[codosFijos,R_.espalda,R_.muneca],mob:['hombro','codo']}),
ft({id:'presspie',n:'Press de pecho de pie',sub:'Poleas medias · agarres D',P:['pec_med'],Sx:['triceps','delt_ant'],yaw:0,B:[0,0,.28],pel:[0,.93,0],h:[1.3,1.3],base:{rp:8},
 keys:K3('Manos al lado del pecho','Empuja al frente y junta','Vuelve controlado'),
 legs:(q,c,x,F,B)=>({L:footU(B,0,.26,.12,8),R:footU(B,0,-.2,-.14,-8,25)}),
 arms:(q,c)=>both(s=>handle(mixv(add(c.S(s),[s*.08,-.1,.12]),add(c.S(s),[-s*.12,-.06,.56]),q.u),[-s*.3,-1,0],[s,-.4,-.6])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,1.3),dHandle(r,PUL(r.s,1.3)))),
 rules:[R_.muneca,R_.espalda,R_.info('Abdomen firme, sin arquear')],mob:['hombro','codo']}),
ft({id:'pressinc',n:'Press inclinado desde abajo',sub:'Poleas bajas · agarres D',P:['pec_sup'],Sx:['delt_ant','triceps'],yaw:0,B:[0,0,.28],pel:[0,.93,0],h:[.25,.25],base:{rp:6},
 keys:K3('Manos al lado del pecho','Empuja arriba y al frente','Baja controlado'),
 legs:(q,c,x,F,B)=>({L:footU(B,0,.26,.12,8),R:footU(B,0,-.2,-.14,-8,25)}),
 arms:(q,c)=>both(s=>handle(mixv(add(c.S(s),[s*.08,-.1,.12]),add(c.S(s),[-s*.1,.28,.48]),q.u),[-s*.3,-1,0],[s,-.5,-.5])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,.25),dHandle(r,PUL(r.s,.25)))),
 rules:[R_.muneca,R_.espalda],mob:['hombro','codo']}),
ft({id:'pullover',n:'Jalón con brazos rectos',sub:'Polea alta · barra recta',P:['dorsal'],Sx:['triceps','core'],yaw:90,B:[.08,0,-.13],pel:[-.04,.93,0],h:[1.95,1.95],base:{rp:22},cam:[.3,1.15,-.13],camYaw:-.35,
 keys:K3('Brazos arriba, casi rectos','Lleva la barra a los muslos','Sube controlado'),
 legs:(q,c,x,F,B)=>stand(B,90,.13,6),
 arms:(q,c,x,F)=>both(s=>grip(arcG(c.S(s),add(mS(F.f,.55),[0,.83,0]),add(mS(F.f,.25),[0,-.97,0]),q.u,.64),F.l,nrm(mixv([0,-1,0],mS(F.f,-1),q.u)),add(mS(F.f,-1),[0,-.2,0]))),
 att:(q,c,x,F)=>[att(PUL(1,1.95),bar(x.arms,PUL(1,1.95),F.l,.32))],
 rules:[{t:'Brazos largos, casi rectos',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.espalda,R_.muneca],mob:['hombro']}),
ft({id:'jalonuno',n:'Jalón a una mano de pie',sub:'Polea alta · agarre D',P:['dorsal'],Sx:['biceps','delt_post'],yaw:90,B:[.28,0,-.13],pel:[0,.95,0],h:[1.95,1.95],cam:[.4,1.2,-.13],camYaw:-.5,
 keys:K3('Brazo estirado hacia la polea','Lleva el codo a la cadera','Sube controlado'),
 legs:(q,c,x,F,B)=>stand(B,90,.13,6),
 arms:(q,c,x,F)=>{const S=c.S(1);return {L:handle(mixv(add(S,mS(nrm(add(mS(F.f,.35),[0,.92,0])),.62)),add(add(S,mS(F.f,.15)),add([0,-.2,0],mS(F.l,.08))),q.u),mS(F.l,-1),add(add(mS(F.f,-.3),[0,-1,0]),mS(F.l,.3))),R:REST(-1)}},
 att:(q,c,x)=>[att(PUL(1,1.95),dHandle(x.arms[0],PUL(1,1.95)))],
 rules:[{t:'El codo baja hasta el costado',f:(a,x)=>x.q.u<.97?null:x.arms[0].E[1]<x.arms[0].S[1]-.12},R_.espalda,R_.muneca],mob:['hombro','codo']}),
ft({id:'jalonrodilla',n:'Jalón arrodillado a una mano',sub:'Polea alta · agarre D · rodillas en el suelo',P:['dorsal'],Sx:['biceps','core'],yaw:90,B:[.3,0,-.13],pel:[0,.52,0],h:[1.95,1.95],cam:[.4,.9,-.13],camYaw:-.5,sup:['shin','thigh'],
 keys:K3('Brazo estirado hacia la polea','Lleva el codo a la cadera','Sube controlado'),
 legs:(q,c,x,F,B)=>({L:tuckU(B,90,-.42,.1),R:tuckU(B,90,-.42,-.1)}),
 arms:(q,c,x,F)=>{const S=c.S(1);return {L:handle(mixv(add(S,mS(nrm(add(mS(F.f,.4),[0,.92,0])),.62)),add(add(S,mS(F.f,.15)),add([0,-.2,0],mS(F.l,.08))),q.u),mS(F.l,-1),add(add(mS(F.f,-.3),[0,-1,0]),mS(F.l,.3))),R:REST(-1)}},
 att:(q,c,x)=>[att(PUL(1,1.95),dHandle(x.arms[0],PUL(1,1.95)))],
 rules:[{t:'El codo baja hasta el costado',f:(a,x)=>x.q.u<.97?null:x.arms[0].E[1]<x.arms[0].S[1]-.12},{t:'Tronco alto',f:a=>Math.abs(a.lf)<=10},R_.muneca],mob:['hombro','codo']}),
ft({id:'remouno',n:'Remo a una mano de pie',sub:'Polea media · agarre D',P:['dorsal'],Sx:['biceps','delt_post'],yaw:90,B:[0,0,-.13],pel:[-.02,.93,0],h:[1.1,1.1],base:{rp:14},cam:[.3,1.05,-.13],camYaw:-.4,
 keys:K3('Brazo estirado hacia la polea','Codo atrás, pegado al cuerpo','Vuelve controlado'),
 legs:(q,c,x,F,B)=>({L:footU(B,90,-.12,.13,6),R:footU(B,90,.22,-.13,-6)}),
 arms:(q,c,x,F)=>{const S=c.S(1);return {L:handle(mixv(add(S,mS(nrm(add(mS(F.f,.95),[0,-.25,0])),.64)),add(S,add(add([0,-.33,0],mS(F.f,-.04)),mS(F.l,.05))),q.u),mS(F.l,-1),add(add(mS(F.f,-.6),[0,-1,0]),mS(F.l,.25))),R:REST(-1)}},
 att:(q,c,x)=>[att(PUL(1,1.1),dHandle(x.arms[0],PUL(1,1.1)))],
 rules:[{t:'Codo atrás al final',f:(a,x,F)=>x.q.u<.97?null:x.arms[0].E[0]<x.arms[0].S[0]},R_.espalda,R_.muneca],mob:['hombro','codo']}),
ft({id:'remopie',n:'Remo de pie con barra V',sub:'Polea media · barra V',P:['dorsal','esp_alta'],Sx:['biceps','delt_post'],yaw:90,B:[0,0,-.13],pel:[-.02,.93,0],h:[1.1,1.1],base:{rp:12},cam:[.3,1.05,-.13],camYaw:-.4,
 keys:K3('Brazos estirados al frente','Barra al ombligo, codos atrás','Vuelve controlado'),
 legs:(q,c,x,F,B)=>stand(B,90,.14,6),
 arms:(q,c,x,F)=>both(s=>handle(add(mixv(add(c.Sm(),add(mS(F.f,.6),[0,-.16,0])),add(c.Sm(),add(mS(F.f,.15),[0,-.32,0])),q.u),mS(F.l,s*.035)),mS(F.l,-s),add(add(mS(F.f,-1),[0,-.4,0]),mS(F.l,s*.4)))),
 att:(q,c,x)=>[att(PUL(1,1.1),vbar(x.arms,PUL(1,1.1)))],
 rules:[{t:'Codos atrás al final',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[0]<r.S[0])},R_.espalda,R_.muneca],mob:['hombro','codo']}),
ft({id:'elevlat',n:'Elevación lateral en polea',sub:'Polea baja · agarre D · el cable cruza por delante',P:['delt_lat'],Sx:['trapecio'],yaw:0,B:[.15,0,-.33],pel:[0,.95,0],h:[.25,1.95],cam:[0,1.15,0],camYaw:-.2,
 keys:K3('Mano frente a la cadera','Sube el brazo hasta el hombro','Baja lento'),
 legs:(q,c,x,F,B)=>stand(B,0,.14),
 arms:q=>({L:{fk:{sf:6,sa:30,el:80,pr:80}},R:{fk:{sa:lerp(10,86,q.u),sf:18,el:14,pr:70},grip:1}}),
 att:(q,c,x)=>[att(PUL(1,.25),dHandle(x.arms[1],PUL(1,.25)))],
 rules:[{t:'Codo apenas doblado',f:a=>a.elbR>=8&&a.elbR<=25},{t:'Sube solo hasta el hombro',f:a=>a.shR<=96},R_.espalda],mob:['hombro']}),
ft({id:'frontal',n:'Elevación frontal en polea',sub:'Polea baja · cuerda · el cable pasa entre las piernas',P:['delt_ant'],Sx:['pec_sup'],yaw:-90,B:[.25,0,-.13],pel:[0,.95,0],h:[.25,1.95],cam:[.1,1.1,-.13],camYaw:-2.3,
 keys:K3('Manos frente a los muslos','Sube al frente hasta el hombro','Baja lento'),
 legs:(q,c,x,F,B)=>stand(B,-90,.24,12),
 arms:q=>both(s=>({fk:{sf:lerp(28,88,q.u),sa:7,el:8,pr:85},grip:1})),
 att:(q,c,x)=>[att(PUL(1,.25),rope(x.arms,PUL(1,.25),.08))],
 rules:[{t:'Brazos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=15},{t:'Sube solo hasta el hombro',f:a=>Math.max(a.shL,a.shR)<=95},R_.espalda],mob:['hombro']}),
ft({id:'cruceinv',n:'Cruce invertido',sub:'Poleas medias · cables cruzados',P:['delt_post','esp_alta'],Sx:['trapecio'],yaw:180,B:[0,0,.42],pel:[0,.94,0],h:[1.4,1.4],base:{rp:6},cam:[0,1.25,.2],camYaw:3.1,
 keys:K3('Brazos cruzados al frente','Abre en cruz','Vuelve controlado'),
 legs:(q,c,x,F,B)=>stand(B,180,.15),
 arms:(q,c,x,F)=>both(s=>handle(arcG(c.S(s),add(mS(F.f,.85),mS(F.l,-s*.5)),add(mS(F.l,s),mS(F.f,.15)),q.u,.645),[0,-1,0],add([0,-.5,0],mS(F.f,-.6)))),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,1.4),stopper(r,PUL(r.s,1.4)))),
 rules:[{t:'Brazos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.espalda,R_.muneca],mob:['hombro']}),
ft({id:'presshombro',n:'Press de hombro de pie',sub:'Poleas bajas · agarres D',P:['delt_ant','delt_lat'],Sx:['triceps','trapecio'],yaw:0,B:[0,0,.15],pel:[0,.95,0],h:[.25,.25],
 keys:K3('Manos a la altura de los hombros','Empuja arriba','Baja controlado'),
 legs:(q,c,x,F,B)=>stand(B,0,.15),
 arms:(q,c)=>both(s=>handle(mixv(add(c.S(s),[s*.16,.14,.1]),add(c.S(s),[-s*.05,.6,.03]),q.u),[0,0,1],[s,-1,.2])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,.25),dHandle(r,PUL(r.s,.25)))),
 rules:[R_.muneca,{t:'Sin arquear la espalda',f:a=>a.lf>=-6}],mob:['hombro','codo']}),
ft({id:'yraise',n:'Elevación en Y',sub:'Poleas bajas · cables cruzados',P:['delt_lat','trapecio'],Sx:['esp_alta'],yaw:0,B:[0,0,-.42],pel:[0,.95,0],h:[.25,.25],
 keys:K3('Manos cruzadas frente a la cadera','Sube los brazos en Y','Baja lento'),
 legs:(q,c,x,F,B)=>stand(B,0,.15),
 arms:(q,c)=>both(s=>handle(arcG(c.S(s),[-s*.22,-.95,.25],[s*.55,.82,.15],q.u,.645),[0,0,1],[s*.3,-.5,-.5])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(-r.s,.25),stopper(r,PUL(-r.s,.25)))),
 rules:[{t:'Brazos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=25},R_.espalda,R_.info('Pulgares hacia arriba')],mob:['hombro']}),
ft({id:'rotext',n:'Rotación externa de hombro',sub:'Polea a la altura del codo · agarre D',P:['delt_post'],Sx:['esp_alta'],yaw:0,B:[.05,0,-.36],pel:[0,.95,0],h:[1.05,1.95],cam:[0,1.1,0],camYaw:-.25,
 keys:K3('Antebrazo cruzado por el abdomen','Gira el antebrazo hacia afuera','Vuelve lento'),
 legs:(q,c,x,F,B)=>stand(B,0,.14),
 arms:(q,c)=>{const S=c.S(-1),E=add(S,mS(nrm([0,-1,.08]),UA)),d=nrm(mixv([.95,0,.3],[-.55,0,.83],q.u)),G=add(E,mS(d,FA+HL));return {L:REST(1),R:handle(G,nrm(cross([0,1,0],d)),[0,-1,0])}},
 att:(q,c,x)=>[att(PUL(1,1.05),dHandle(x.arms[1],PUL(1,1.05)))],
 rules:[codoPegado(-1),R_.muneca,R_.info('Movimiento lento, sin dolor')],mob:['hombro']}),
ft({id:'curlcuerda',n:'Curl con cuerda',sub:'Polea baja · cuerda · agarre neutro',P:['biceps'],Sx:['antebrazo'],yaw:90,B:[.24,0,-.13],pel:[-.03,.955,0],h:[1.95,.22],cam:[.35,.95,-.13],camYaw:0.45,
 keys:K3('Brazos estirados','Sube sin mover los codos','Baja lento',1.2),
 legs:(q,c,x,F,B)=>stand(B,90,.13,6),
 arms:(q,c,x,F)=>both(s=>{const S=c.S(s),e=elbG(S,add([0,-1,0],mS(F.f,.16)),F.f,lerp(22,132,q.u));return handle(e.G,mS(F.l,-s),add([0,-1,0],mS(F.f,-.3)))}),
 att:(q,c,x)=>[att(PUL(1,.22),rope(x.arms,PUL(1,.22),.14))],
 rules:[codoPegado(1),codoPegado(-1),R_.muneca],mob:['codo']}),
ft({id:'curlw',n:'Curl con barra W en polea',sub:'Polea baja · barra W',P:['biceps'],Sx:['antebrazo'],yaw:90,B:[.24,0,-.13],pel:[-.03,.955,0],h:[1.95,.22],cam:[.35,.95,-.13],camYaw:0.45,
 keys:K3('Brazos estirados','Sube sin mover los codos','Baja lento',1.2),
 legs:(q,c,x,F,B)=>stand(B,90,.13,6),
 arms:(q,c,x,F)=>both(s=>{const S=c.S(s),e=elbG(S,add([0,-1,0],mS(F.f,.16)),F.f,lerp(22,135,q.u));return grip(e.G,F.l,nrm(add(e.flex,mS(F.l,-s*.25))),mS(F.f,-1))}),
 att:(q,c,x,F)=>{const B=bar(x.arms,PUL(1,.22),F.l,.28),m=B.m,a=F.l,k=[sub(m,mS(a,.28)),add(sub(m,mS(a,.12)),[0,.02,0]),add(m,[0,-.01,0]),add(add(m,mS(a,.12)),[0,.02,0]),add(m,mS(a,.28))];
   return [att(PUL(1,.22),{at:B.at,prims:[...k.slice(1).map((p,i)=>cap(k[i],p,.014,'la barra W',{grip:1,col:STEEL,metal:1,sup:['thigh']})),B.prims[1]]})]},
 rules:[codoPegado(1),codoPegado(-1),R_.info('Muñecas cómodas en el ángulo de la W')],mob:['codo']}),
ft({id:'bayes',n:'Curl bayesiano',sub:'Polea baja detrás · agarre D',P:['biceps'],Sx:['antebrazo'],yaw:-90,B:[.12,0,-.13],pel:[0,.95,0],h:[.25,1.95],base:{rp:6},cam:[.25,1,-.13],camYaw:-0.6,
 keys:K3('Brazo estirado detrás del cuerpo','Sube sin mover el codo','Baja lento',1.2),
 legs:(q,c,x,F,B)=>({L:footU(B,-90,.17,.13,0),R:footU(B,-90,-.16,-.12,0,15)}),
 arms:(q,c,x,F)=>{const e=elbG(c.S(1),add(add([0,-1,0],mS(F.f,-.42)),mS(F.l,.22)),F.f,lerp(14,125,q.u));x.E0=e.E;return {L:handle(e.G,e.flex,mS(F.f,-1)),R:REST(-1)}},
 att:(q,c,x)=>[att(PUL(1,.25),dHandle(x.arms[0],PUL(1,.25)))],
 rules:[{t:'Codo quieto detrás del cuerpo',f:(a,x)=>x.arms[0].E[0]>x.arms[0].S[0]+.02},R_.muneca],mob:['codo','hombro']}),
ft({id:'curlalto',n:'Curl alto (doble bíceps)',sub:'Poleas a la altura de los hombros · agarres D',P:['biceps'],Sx:['delt_lat'],yaw:0,B:[0,0,.15],pel:[0,.95,0],h:[1.5,1.5],cam:[0,1.3,.1],camYaw:-.15,
 keys:K3('Brazos en cruz','Lleva las manos a la cabeza','Estira lento',1.2),
 legs:(q,c,x,F,B)=>stand(B,0,.15),
 arms:(q,c)=>both(s=>{const e=elbG(c.S(s),[s*.9,.1,.25],[0,.94,.3],lerp(25,118,q.u));return handle(e.G,e.flex,[0,-1,-.2])}),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(r.s,1.5),dHandle(r,PUL(r.s,1.5)))),
 rules:[{t:'Codos a la altura de los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[1]-r.S[1])<=.08)},R_.muneca],mob:['codo','hombro']}),
ft({id:'tricepsv',n:'Tríceps con barra V',sub:'Polea alta · barra V',P:['triceps'],Sx:['antebrazo'],yaw:90,B:[.2,0,-.13],pel:[-.04,.95,0],h:[1.95,1.95],base:{rp:6,nf:-5},cam:[.35,1.15,-.13],camYaw:0.45,
 keys:K3('Codos pegados, manos al pecho','Estira los brazos hacia abajo','Sube sin mover los codos',1.1,1.6),
 legs:(q,c,x,F,B)=>stand(B,90,.14,8),
 arms:(q,c,x,F)=>both(s=>{const S=c.S(s),Ef=add(S,mS(nrm([.03,-1,s*-.02]),UA)),ud=nrm(sub(Ef,S)),ph=lerp(100,16,q.u)*D;let d=nrm(add(mS(ud,Math.cos(ph)),mS(F.f,Math.sin(ph))));d=nrm(add(d,mS(F.l,-s*.3)));return handle(add(Ef,mS(d,FA+HL)),mS(F.l,-s),add(mS(F.f,-1),mS(F.l,s*.3)))}),
 att:(q,c,x)=>[att(PUL(1,1.95),vbar(x.arms,PUL(1,1.95)))],
 rules:[{t:'Codos pegados al cuerpo',f:a=>Math.max(a.shL,a.shR)<=33},R_.muneca,R_.espalda],mob:['codo']}),
ft({id:'overhead',n:'Tríceps sobre la cabeza',sub:'Polea alta detrás · cuerda',P:['triceps'],Sx:['core'],yaw:-90,B:[.05,0,-.13],pel:[0,.93,0],h:[1.95,1.95],base:{rp:20},cam:[.1,1.3,-.13],camYaw:-0.6,
 keys:K3('Manos detrás de la cabeza','Estira los brazos al frente','Vuelve lento',1.1,1.6),
 legs:(q,c,x,F,B)=>({L:footU(B,-90,.26,.13,0),R:footU(B,-90,-.16,-.13,0,22)}),
 arms:(q,c,x,F)=>both(s=>{const ud=nrm(add(mS(F.f,.35),[0,.94,0])),e=elbG(c.S(s),ud,mS(F.f,-1),lerp(125,8,q.u));return handle(e.G,mS(F.l,-s),add(ud,mS(F.l,s*.3)))}),
 att:(q,c,x)=>[att(PUL(1,1.95),rope(x.arms,PUL(1,1.95),.17))],
 rules:[{t:'Codos arriba y quietos',f:(a,x)=>x.arms.every(r=>r.E[1]>r.S[1])},R_.muneca,R_.espalda],mob:['codo','hombro']}),
ft({id:'tricruz',n:'Tríceps cruzado',sub:'Poleas altas · cables cruzados',P:['triceps'],Sx:['delt_post'],yaw:0,B:[0,0,-.42],pel:[0,.95,0],h:[1.95,1.95],cam:[0,1.25,.1],camYaw:-.2,
 keys:K3('Manos frente al hombro contrario','Estira hacia abajo y afuera','Vuelve lento'),
 legs:(q,c,x,F,B)=>stand(B,0,.15),
 arms:(q,c)=>both(s=>handle(mixv(add(c.Sm(),[-s*.12,.02,.3]),add(c.S(s),[s*.26,-.5,.24]),q.u),[0,-1,0],[s,.5,-.2])),
 att:(q,c,x)=>x.arms.map(r=>att(PUL(-r.s,1.95),stopper(r,PUL(-r.s,1.95)))),
 rules:[R_.muneca,R_.espalda,R_.info('Codos altos y quietos')],mob:['codo']}),
ft({id:'patadatri',n:'Patada de tríceps en polea',sub:'Polea baja · agarre D',P:['triceps'],Sx:['delt_post'],yaw:90,B:[.05,0,-.13],pel:[-.04,.86,0],h:[.25,1.95],base:{rp:42},cam:[.25,.9,-.13],camYaw:-.3,
 keys:K3('Codo arriba, antebrazo colgando','Estira el brazo hacia atrás','Vuelve lento',1.1,1.6),
 legs:(q,c,x,F,B)=>({L:footU(B,90,-.14,.13,4),R:footU(B,90,.26,-.13,-4)}),
 arms:(q,c,x,F)=>{const ud=nrm(add(mS(c.thorax.y,-1),mS(F.l,.2))),e=elbG(c.S(1),ud,[0,-1,0],lerp(90,6,q.u));return {L:handle(e.G,mS(F.l,-1),add(ud,[0,.5,0])),R:{fk:{sf:55,sa:10,el:25,pr:70}}}},
 att:(q,c,x)=>[att(PUL(1,.25),dHandle(x.arms[0],PUL(1,.25)))],
 rules:[{t:'Brazo pegado al cuerpo',f:(a,x)=>x.arms[0].E[1]>x.arms[0].W[1]-.25},R_.espalda,R_.muneca],mob:['codo']}),
ft({id:'sentpolea',n:'Sentadilla en polea baja',sub:'Polea baja · cuerda al pecho',P:['cuad','gluteo'],Sx:['core','aductores'],yaw:90,B:[.1,0,-.13],pel:[0,.955,0],h:[.25,1.95],cam:[.3,.85,-.13],camYaw:-.45,
 keys:[{q:{pf:0,pu:0,rp:2,tf:0,c:.05},h:.4,lab:'De pie, cuerda al pecho'},{q:{pf:-.18,pu:-.46,rp:42,tf:4,c:1},d:1.8,h:.3,lab:'Baja con el tronco firme'},{q:{pf:0,pu:0,rp:2,tf:0,c:.05},d:1.4,lab:'Sube empujando el suelo'}],
 legs:(q,c,x,F,B)=>both(s=>footU(B,90,0,s*.21,s*28,0,add(F.f,mS(F.l,s*.8)))),
 arms:(q,c)=>both(s=>handle(L2W(c.thorax,[s*.09,.2,.18]),mS(c.thorax.x,-s),add([0,-1,0],mS(c.thorax.x,s*.3)))),
 att:(q,c,x)=>[att(PUL(1,.25),rope(x.arms,PUL(1,.25),.12))],
 rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.06)}],mob:['cadera','rodilla','tobillo']}),
ft({id:'rdlpolea',n:'Peso muerto rumano en polea',sub:'Polea baja · barra recta',P:['isquios','gluteo'],Sx:['lumbar','antebrazo'],yaw:90,B:[0,0,-.13],pel:[0,.95,0],h:[.25,1.95],cam:[.25,.8,-.13],camYaw:-.35,
 keys:[{q:{pu:0,rp:0,nf:0,c:.1},h:.4,lab:'De pie, barra en los muslos'},{q:{pu:-.135,rp:72,nf:-18,c:1},d:1.8,h:.3,lab:'Cadera atrás, espalda recta'},{q:{pu:0,rp:0,nf:0,c:.1},d:1.5,lab:'Sube apretando glúteos'}],
 adjust:(q,c,x,F)=>{const b=add(c.Sm(),[0,-.64,0]),mf=UF([0,0,-.13],90,[.05,0,0]);return mS(F.f,dot(sub(mf,b),F.f)+lerp(-.15,-.02,q.rp/72))},
 legs:(q,c,x,F,B)=>stand(B,90,.12,6),
 arms:(q,c,x,F)=>{const of=lerp(.15,.02,q.rp/72),b=add(add(c.Sm(),[0,-Math.sqrt(.652**2-of**2),0]),mS(F.f,of));x.bar=b;return both(s=>grip(add(b,mS(F.l,s*.21)),F.l,mS(F.f,-1),mS(F.f,-1)))},
 att:(q,c,x,F)=>[att(PUL(1,.25),bar(x.arms,PUL(1,.25),F.l,.3))],
 rules:[R_.espalda,{t:'Rodillas suaves',f:a=>Math.max(a.kneeL,a.kneeR)<=32},{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=25}],mob:['cadera','columna']}),
ft({id:'zancadapolea',n:'Zancada atrás con polea',sub:'Polea baja · agarre D en la mano contraria',P:['cuad','gluteo'],Sx:['core'],yaw:90,B:[.1,0,-.13],pel:[0,.955,0],h:[.25,1.95],cam:[.25,.75,-.13],camYaw:-.2,sup:['shin','thigh'],
 keys:[{q:{u:0,pf:0,pu:0,c:.05},h:.4,lab:'De pie, agarre en la mano derecha'},{q:{u:1,pf:-.34,pu:-.45,c:1},d:1.6,h:.3,lab:'Paso atrás, rodilla casi al suelo'},{q:{u:0,pf:0,pu:0,c:.05},d:1.4,lab:'Vuelve empujando con el pie de adelante'}],
 legs:(q,c,x,F,B)=>({L:footU(B,90,.08,.12,0,0,add(F.f,[0,.2,0])),R:footU(B,90,lerp(.02,-.68,q.u),-.12,0,lerp(0,64,q.u),add([0,-.5,0],F.f))}),
 arms:()=>({L:{fk:{sf:6,sa:26,el:80,pr:80}},R:{fk:{sf:4,sa:10,el:8,pr:70},grip:1}}),
 att:(q,c,x)=>[att(PUL(1,.25),dHandle(x.arms[1],PUL(1,.25)))],
 rules:[{t:'Rodilla de adelante sobre el tobillo',f:(a,x)=>Math.abs(x.legs[0].K[0]-x.legs[0].A[0])<=.14},{t:'Tronco alto',f:a=>Math.abs(a.lf)<=10}],mob:['cadera','rodilla','tobillo']}),
ft({id:'patadaglut',n:'Patada de glúteo con tobillera',sub:'Polea baja · tobillera · manos en la torre',P:['gluteo'],Sx:['isquios'],yaw:90,B:[.3,0,-.13],pel:[0,.95,0],h:[.22,1.95],base:{rp:22},cam:[.35,.85,-.13],camYaw:0.45,gripPost:1,sup:['hand'],
 keys:K3('Pierna abajo','Lleva la pierna atrás apretando el glúteo','Vuelve lento'),
 legs:(q,c,x,F,B)=>({L:{fk:{hf:lerp(8,-26,q.u),kn:lerp(16,10,q.u),ha:2,af:-12}},R:footU(B,90,.02,-.12,-4)}),
 arms:()=>({L:handle([.735,1.12,-.43],[1,0,0],[0,-1,-.3]),R:handle([.735,1.12,-.17],[1,0,0],[0,-1,.3])}),
 att:(q,c,x)=>[att(PUL(1,.22),strap(x.legs[0],PUL(1,.22)))],
 rules:[R_.espalda,R_.info('Cadera quieta, sin girar'),R_.info('Aprieta el glúteo arriba')],mob:['cadera']}),
ft({id:'aduccion',n:'Aducción de pie con tobillera',sub:'Polea baja · tobillera',P:['aductores'],Sx:['core'],yaw:0,B:[.1,0,-.13],pel:[-.0,.95,-.03],h:[.22,1.95],cam:[.1,.8,.1],camYaw:-.1,gripPost:1,sup:['hand'],
 keys:K3('Pierna abierta hacia la polea','Crúzala por delante','Vuelve lento'),
 legs:(q,c,x,F,B)=>({L:{fk:{ha:lerp(24,-10,q.u),hf:lerp(0,12,q.u),kn:5,af:-5}},R:footU(B,0,0,-.11,-6)}),
 arms:()=>({L:handle([.735,1.2,-.17],[1,0,0],[0,-1,0]),R:REST(-1)}),
 att:(q,c,x)=>[att(PUL(1,.22),strap(x.legs[0],PUL(1,.22)))],
 rules:[R_.espalda,R_.info('Tronco quieto')],mob:['cadera']}),
ft({id:'femoral',n:'Curl femoral de pie',sub:'Polea baja · tobillera · manos en la torre',P:['isquios'],Sx:['gemelos'],yaw:90,B:[.3,0,-.13],pel:[0,.95,0],h:[.22,1.95],base:{rp:14},cam:[.35,.8,-.13],camYaw:0.45,gripPost:1,sup:['hand'],
 keys:K3('Pierna estirada','Talón al glúteo, muslo quieto','Baja lento'),
 legs:(q,c,x,F,B)=>({L:{fk:{hf:6,kn:lerp(6,100,q.u),ha:2,af:-6}},R:footU(B,90,.02,-.12,-4)}),
 arms:()=>({L:handle([.735,1.12,-.43],[1,0,0],[0,-1,-.3]),R:handle([.735,1.12,-.17],[1,0,0],[0,-1,.3])}),
 att:(q,c,x)=>[att(PUL(1,.22),strap(x.legs[0],PUL(1,.22)))],
 rules:[R_.espalda,R_.info('El muslo no se mueve')],mob:['rodilla']}),
ft({id:'lenador',n:'Leñador de arriba hacia abajo',sub:'Polea alta · agarre D con las dos manos',P:['core'],Sx:['delt_ant','dorsal'],yaw:0,B:[.02,0,-.13],pel:[0,.95,0],h:[1.95,1.95],cam:[.1,1.05,.1],camYaw:-.25,
 keys:[{q:{u:0,tr:38,lr:10,rp:0,pu:0,c:.1},h:.3,lab:'Brazos hacia la polea, tronco girado'},{q:{u:1,tr:-40,lr:-10,rp:16,pu:-.08,c:1},d:1.2,h:.3,lab:'Baja cruzando hacia la otra rodilla'},{q:{u:0,tr:38,lr:10,rp:0,pu:0,c:.1},d:1.6,lab:'Vuelve controlado'}],
 legs:(q,c,x,F,B)=>({L:footU(B,0,0,.19,10,lerp(0,30,q.u)),R:footU(B,0,0,-.19,-10,lerp(25,0,q.u))}),
 arms:(q,c,x)=>{const H=add(c.Sm(),mS(nrm(mixv(nrm([.55,.48,.45]),nrm([-.4,-.7,.5]),q.u)),.575));x.H=H;const d=nrm(sub(H,c.Sm())),a=nrm(perp([0,1,0],d));return {L:handle(add(H,mS(a,.04)),[0,0,1],[.3,-1,0]),R:handle(sub(H,mS(a,.04)),[0,0,1],[-.3,-1,0])}},
 att:(q,c,x)=>[att(PUL(1,1.95),dHandle(x.arms[0],PUL(1,1.95)))],
 rules:[{t:'Un brazo largo, el otro acompaña',f:a=>Math.min(a.elbL,a.elbR)<=40&&Math.max(a.elbL,a.elbR)<=80},R_.espalda,R_.info('Gira desde el tronco y pivota el pie')],mob:['columna','hombro']}),
ft({id:'lenadorinv',n:'Leñador de abajo hacia arriba',sub:'Polea baja · agarre D con las dos manos',P:['core'],Sx:['delt_ant','gluteo'],yaw:0,B:[.02,0,-.13],pel:[0,.95,0],h:[.25,1.95],cam:[.1,1.05,.1],camYaw:-.25,
 keys:[{q:{u:0,tr:40,lr:10,rp:16,pu:-.08,c:.1},h:.3,lab:'Manos abajo junto a la polea'},{q:{u:1,tr:-38,lr:-10,rp:0,pu:0,c:1},d:1.2,h:.3,lab:'Sube cruzando sobre el otro hombro'},{q:{u:0,tr:40,lr:10,rp:16,pu:-.08,c:.1},d:1.6,lab:'Vuelve controlado'}],
 legs:(q,c,x,F,B)=>({L:footU(B,0,0,.19,10,lerp(0,30,q.u)),R:footU(B,0,0,-.19,-10,lerp(25,0,q.u))}),
 arms:(q,c,x)=>{const H=add(c.Sm(),mS(nrm(mixv(nrm([.4,-.7,.5]),nrm([-.55,.48,.45]),q.u)),.583));x.H=H;const d=nrm(sub(H,c.Sm())),a=nrm(perp([0,1,0],d));return {L:handle(add(H,mS(a,.04)),[0,0,1],[.3,-1,0]),R:handle(sub(H,mS(a,.04)),[0,0,1],[-.3,-1,0])}},
 att:(q,c,x)=>[att(PUL(1,.25),dHandle(x.arms[0],PUL(1,.25)))],
 rules:[{t:'Un brazo largo, el otro acompaña',f:a=>Math.min(a.elbL,a.elbR)<=40&&Math.max(a.elbL,a.elbR)<=80},R_.espalda,R_.info('Empuja con las piernas y gira el tronco')],mob:['columna','hombro']}),
ft({id:'pallof',n:'Press Pallof',sub:'Polea media al lado · agarre D',P:['core'],Sx:['delt_ant'],yaw:0,B:[.05,0,-.24],pel:[0,.95,0],h:[1.15,1.95],cam:[0,1.05,0],camYaw:-.3,
 keys:K3('Agarre pegado al pecho','Empuja al frente sin girar','Vuelve al pecho'),
 legs:(q,c,x,F,B)=>stand(B,0,.17),
 arms:(q,c,x)=>{const H=add(c.Sm(),mixv([0,-.14,.17],[0,-.11,.56],q.u));x.H=H;return {L:handle(add(H,[0,.035,0]),[-1,0,0],[.5,-1,0]),R:handle(sub(H,[0,.035,0]),[1,0,0],[-.5,-1,0])}},
 att:(q,c,x)=>[att(PUL(1,1.15),dHandle(x.arms[0],PUL(1,1.15)))],
 rules:[{t:'Manos al centro del pecho',f:(a,x)=>Math.abs(x.H[0]-x.c.Sm()[0])<=.05},R_.espalda,R_.info('El tronco no gira')],mob:['hombro','codo']}),
ft({id:'rotacion',n:'Rotación de tronco',sub:'Polea media al lado · agarre D',P:['core'],Sx:['delt_ant'],yaw:0,B:[.05,0,-.15],pel:[0,.95,0],h:[1.25,1.95],cam:[0,1.05,0],camYaw:-.3,
 keys:[{q:{tr:34,lr:8,c:.1},h:.3,lab:'Brazos estirados hacia la polea'},{q:{tr:-38,lr:-10,c:1},d:1.3,h:.3,lab:'Gira el tronco, no los brazos'},{q:{tr:34,lr:8,c:.1},d:1.6,lab:'Vuelve lento'}],
 legs:(q,c,x,F,B)=>stand(B,0,.18),
 arms:(q,c,x)=>{const H=L2W(c.thorax,[0,.15,.612]);x.H=H;return {L:handle(add(H,[0,.035,0]),[-1,0,0],[.5,-1,0]),R:handle(sub(H,[0,.035,0]),[1,0,0],[-.5,-1,0])}},
 att:(q,c,x)=>[att(PUL(1,1.25),dHandle(x.arms[0],PUL(1,1.25)))],
 rules:[{t:'Brazos frente al pecho',f:(a,x)=>Math.max(a.elbL,a.elbR)<=30},R_.espalda,R_.info('Las caderas miran al frente')],mob:['columna']}),
ft({id:'crunch',n:'Crunch arrodillado con cuerda',sub:'Polea alta · cuerda · rodillas en el suelo',P:['core'],Sx:['dorsal'],yaw:90,B:[-.06,0,-.13],pel:[0,.56,0],h:[1.95,1.95],cam:[.4,.8,-.13],camYaw:0.45,sup:['shin','thigh'],
 keys:[{q:{rp:22,lf:0,tf:0,nf:0,c:.1},h:.3,lab:'Cuerda junto a la cabeza'},{q:{rp:34,lf:28,tf:30,nf:18,c:1},d:1.3,h:.4,lab:'Enrolla la espalda hacia abajo'},{q:{rp:22,lf:0,tf:0,nf:0,c:.1},d:1.6,lab:'Sube lento'}],
 legs:(q,c,x,F,B)=>({L:tuckU(B,90,-.44,.1),R:tuckU(B,90,-.44,-.1)}),
 arms:(q,c)=>both(s=>handle(L2W(c.neck,[s*.1,.12,.07]),mS(c.neck.x,-s),add(c.thorax.z,[0,-.5,0]))),
 att:(q,c,x)=>{const g=x.arms.map(palmC),R=L2W(x.c.neck,[0,.33,.17]);return [att(PUL(1,1.95),{at:R,prims:g.map(G=>cap(R,G,.011,'la cuerda',{grip:1,soft:1,col:ROPE}))})]},
 rules:[{t:'Cadera quieta, se mueve la columna',f:a=>a.spine>=-2},R_.muneca,R_.info('Bota el aire al bajar')],mob:['columna']}),
{...EXS.find(e=>e.id==='dominada'),id:'dominadaft',grp:'m',n:'Dominadas en la máquina',sub:'Barra de dominadas de la máquina funcional',cam:[0,1.5,-.1],
 keys:[{q:{v:.612,zz:-.02,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Colgado, brazos estirados'},{q:{v:.03,zz:-.2,rp:-6,tf:-10,nf:-16,c:1},d:1.4,h:.4,lab:'Sube: codos a los bolsillos'},{q:{v:.612,zz:-.02,rp:0,tf:0,nf:0,c:.1},d:1.8,lab:'Baja controlado'}],
 adjust:(q,c)=>sub([0,2.22-q.v,.15+q.zz],c.Sm()),
 arms:()=>both(s=>grip([s*.4,2.22,.15],[1,0,0],[0,0,1],[s,-.2,.15])),
 eq:()=>[...trainer(1.95,1.95),cap([-.72,2.22,.15],[.72,2.22,.15],.016,'la barra',{grip:1,col:STEEL,metal:1}),box([.62,2.2,-.07],[.03,.02,.23],'el soporte de la barra',{col:PAINT}),box([-.62,2.2,-.07],[.03,.02,.23],'el soporte de la barra',{col:PAINT}),FLOOR()],
 rules:[{t:'Rango completo abajo',f:(a,x)=>x.q.c>.12?null:Math.max(a.elbL,a.elbR)<=25},{t:'Mentón sobre la barra',f:(a,x)=>x.q.c<.97?null:L2W(x.c.neck,[0,.07,.09])[1]>=2.22},R_.muneca]},
ft({id:'abduccion',n:'Abducción de pie con tobillera',sub:'Polea baja · tobillera en la pierna de afuera',P:['gluteo'],Sx:['core'],yaw:0,B:[.1,0,-.33],pel:[0,.95,0],h:[.22,1.95],cam:[.1,.8,0],camYaw:-.15,gripPost:1,sup:['hand'],
 keys:K3('Pierna cruzada por delante','Abre la pierna hacia afuera','Vuelve lento'),
 legs:(q,c,x,F,B)=>({L:footU(B,0,0,.11,6),R:{fk:{ha:lerp(-6,32,q.u),hf:lerp(8,2,q.u),kn:5,af:-5}}}),
 arms:()=>({L:handle([.735,1.2,-.17],[1,0,0],[0,-1,0]),R:REST(-1)}),
 att:(q,c,x)=>[att(PUL(1,.22),strap(x.legs[1],PUL(1,.22)))],
 rules:[R_.espalda,{t:'Abre hasta unos 30°, sin inclinarte',f:a=>a.hipAR<=36&&Math.abs(a.lf)<=8},R_.info('Punta del pie mirando al frente')],mob:['cadera']}),
ft({id:'pullthrough',n:'Pull-through con cuerda',sub:'Polea baja detrás · cuerda entre las piernas',P:['gluteo','isquios'],Sx:['lumbar','core'],yaw:-90,B:[.02,0,-.13],pel:[0,.95,0],h:[.25,1.95],cam:[0,.75,-.13],camYaw:-1.1,
 keys:[{q:{u:0,pf:0,pu:0,rp:4,nf:0,c:1},h:.4,lab:'De pie, cadera adelante, glúteos firmes'},{q:{u:1,pf:-.14,pu:-.06,rp:76,nf:-22,c:.3},d:1.6,h:.3,lab:'Cadera atrás, la cuerda pasa entre las piernas'},{q:{u:0,pf:0,pu:0,rp:4,nf:0,c:1},d:1.4,lab:'Empuja la cadera adelante'}],
 legs:(q,c,x,F,B)=>({L:footU(B,-90,0,.21,22,0,add(F.f,mS(F.l,.6))),R:footU(B,-90,0,-.21,-22,0,add(F.f,mS(F.l,-.6)))}),
 arms:(q,c,x,F,B)=>{const dir=nrm(add([0,-1,0],mS(F.f,lerp(.1,-.3,q.u))));return both(s=>handle(add(add(c.S(s),mS(dir,.62)),mS(F.l,-s*.15)),mS(F.l,-s),add(F.f,[0,-1,0])))},
 att:(q,c,x)=>[att(PUL(1,.25),rope(x.arms,PUL(1,.25),.17))],
 rules:[R_.espalda,{t:'Brazos largos, tira con la cadera',f:a=>Math.max(a.elbL,a.elbR)<=25},{t:'Rodillas suaves',f:a=>Math.max(a.kneeL,a.kneeR)<=45}],mob:['cadera','columna']})
];
EXS.push(...FT);

/* ================= MÁQUINAS GUIADAS: asiento, respaldo y palancas fijas ================= */
const PDc=PAD,FRc=PAINT;
/* asiento y respaldo de una máquina sentada (persona mirando a +z) */
function seatSet(o={}){const sy=o.sy??.425,bz=o.bz??-.27,P=[box([0,sy-.04,.0],[.2,.04,.22],'el asiento',{sup:['pelvis','thigh'],col:PDc}),cap([0,0,-.05],[0,sy-.08,-.05],.04,'el poste del asiento',{col:FRc})];
  if(!o.noBack)P.push(box([0,sy+.42,bz-.04],[.19,.36,.04],'el respaldo',{sup:['pelvis','lumbar','thorax','head'],col:PDc}),cap([0,sy+.1,bz-.1],[0,sy+.75,bz-.1],.03,'el soporte del respaldo',{col:FRc}));
  P.push(box([0,1.1,-.62],[.26,1.1,.1],'la torre de pesas',{col:FRc}),box([0,.4+(o.rise||0),-.62],[.1,.26,.06],'la pila de pesas',{col:PLATE}),box([0,.03,-.45],[.32,.03,.3],'la base',{sup:['foot'],col:FRc}));return P}
const SEATQ={pel:[0,.525,-.12],rp:-4};
const seatLegs=(kn=92,hf=88,af=0)=>both(s=>({fk:{hf,kn,ha:4,af}}));
const footRest=()=>({k:'box',c:[0,-5,0],h:[.01,.01,.01],name:'nada',hide:1});
const GM=[];
/* ---------- PIERNAS ---------- */
GM.push({id:'extCuadM',grp:'g',n:'Extensión de cuádriceps',sub:'Máquina · rodillo sobre los tobillos',P:['cuad'],Sx:[],cam:[0,.75,.15],dist:3.2,yaw:-1.05,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Rodillas a 90°, espalda apoyada'},{q:{u:1,c:1},d:1.1,h:.6,lab:'Estira y aprieta 1 segundo arriba'},{q:{u:0,c:.1},d:2.2,lab:'Baja en 3 segundos'}],
 legs:q=>both(s=>({fk:{hf:88,kn:lerp(90,10,q.u),ha:4,af:6}})),
 arms:(q,c)=>both(s=>grip([s*.27,.47,.02],[0,0,1],[0,1,0],[s,-.2,-.6])),
 eq:(q,c,x)=>{const r=mid(L2W(x.legs[0].sh,[0,-.37,.07]),L2W(x.legs[1].sh,[0,-.37,.07])),K=mid(x.legs[0].K,x.legs[1].K);x.roll=r;
   return [...seatSet({rise:.12*q.u}),cap(add(r,[-.25,0,0]),add(r,[.25,0,0]),.045,'el rodillo',{sup:['shin','foot'],col:PDc}),cap([.3,K[1],K[2]],[.3,r[1],r[2]],.02,'la palanca',{col:FRc}),disc([.3,K[1],K[2]],[1,0,0],.05,.02,'el eje',{col:STEEL,metal:1}),
     cap([.27,.47,-.06],[.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),cap([-.27,.47,-.06],[-.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),FLOOR()]},
 rules:[R_.info('Rodilla alineada con el eje de la máquina'),{t:'Arriba sin bloquear de golpe',f:a=>Math.min(a.kneeL,a.kneeR)>=6},R_.info('Espalda apoyada en el respaldo')],mob:['rodilla']});
GM.push({id:'femoralSent',grp:'g',n:'Curl femoral sentado',sub:'Máquina · rodillo detrás de los tobillos',P:['isquios'],Sx:['gemelos'],cam:[0,.75,.15],dist:3.2,yaw:-1.05,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Piernas estiradas, muslos sujetos'},{q:{u:1,c:1},d:1.1,h:.5,lab:'Lleva los talones abajo y atrás'},{q:{u:0,c:.1},d:2,lab:'Vuelve lento'}],
 legs:q=>both(s=>({fk:{hf:88,kn:lerp(12,96,q.u),ha:4,af:6}})),
 arms:()=>both(s=>grip([s*.27,.47,.02],[0,0,1],[0,1,0],[s,-.2,-.6])),
 eq:(q,c,x)=>{const r=mid(L2W(x.legs[0].sh,[0,-.37,-.075]),L2W(x.legs[1].sh,[0,-.37,-.075])),K=mid(x.legs[0].K,x.legs[1].K),th=mid(L2W(x.legs[0].th,[0,-.36,.12]),L2W(x.legs[1].th,[0,-.36,.12]));
   return [...seatSet({rise:.12*q.u}),cap(add(r,[-.25,0,0]),add(r,[.25,0,0]),.045,'el rodillo',{sup:['shin','foot'],col:PDc}),cap(add(th,[-.25,0,0]),add(th,[.25,0,0]),.045,'el cojín de los muslos',{sup:['thigh'],col:PDc}),
     cap([.3,K[1],K[2]],[.3,r[1],r[2]],.02,'la palanca',{col:FRc}),cap([.3,th[1],th[2]],[.3,.43,th[2]],.02,'el soporte del cojín',{col:FRc}),disc([.3,K[1],K[2]],[1,0,0],.05,.02,'el eje',{col:STEEL,metal:1}),
     cap([.27,.47,-.06],[.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),cap([-.27,.47,-.06],[-.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),FLOOR()]},
 rules:[R_.info('Rodilla alineada con el eje'),{t:'Rango completo',f:(a,x)=>x.q.u<.97?null:Math.max(a.kneeL,a.kneeR)>=90},R_.info('Muslos firmes bajo el cojín')],mob:['rodilla']});
{const d=nrm([0,.707,.707]);GM.push({id:'prensaM',grp:'g',n:'Prensa de piernas 45°',sub:'Máquina · plataforma sobre rieles fijos',P:['cuad','gluteo'],Sx:['isquios','aductores'],cam:[0,.85,.35],dist:3.6,yaw:-1.15,
 base:{pel:[0,.43,-.25],rp:-55,nf:20},keys:[{q:{L:.845,c:.15},h:.3,lab:'Piernas casi estiradas, sin bloquear'},{q:{L:.6,c:.5},d:1.8,h:.2,lab:'Baja hasta 90° de rodilla'},{q:{L:.845,c:1},d:1.2,h:.3,lab:'Empuja con todo el pie'}],
 legs:(q,c,x)=>{const H=mid(c.H(1),c.H(-1));return both(s=>{const f=nrm(perp([0,1,0],d)),A=add(add(add(H,mS(d,q.L)),[s*.14,0,0]),mS(f,.09)),u=mS(d,-1);return {ik:{A,f,u,pole:[s*.35,.6,-.2]}}})},
 arms:(q,c)=>both(s=>grip(L2W(c.pelvis,[s*.3,.02,.06]),c.pelvis.z,[0,1,0],[s,-.3,-.4])),
 eq:(q,c,x)=>{const H=mid(c.H(1),c.H(-1)),pc=add(add(add(H,mS(d,q.L)),mS(d,.075+.022)),mS(nrm(perp([0,1,0],d)),.09)),B0=add(H,mS(d,.35)),B1=add(H,mS(d,1.25));x.plate=pc;const P=[];
   for(const s of[1,-1]){P.push(cap(add(B0,[s*.38,-.1,0]),add(B1,[s*.38,-.1,0]),.03,'el riel',{col:STEEL,metal:1}),cap(add(B0,[s*.38,-.1,0]),[s*.38,0,B0[2]],.035,'la pata del riel',{col:FRc}),cap(add(B1,[s*.38,-.1,0]),[s*.38,0,B1[2]],.035,'la pata del riel',{col:FRc}));
     P.push(cap(L2W(c.pelvis,[s*.3,0,.06]),L2W(c.pelvis,[s*.3,0,-.12]),.015,'la manilla',{grip:1,col:STEEL,metal:1}))}
   P.push(disc(pc,d,.3,.022,'la plataforma',{sup:['foot'],col:STEEL,metal:1}),cap(add(pc,[-.38,-.1,0]),add(pc,[.38,-.1,0]),.025,'el carro',{col:FRc}),cap(L2W(c.pelvis,[0,-.15,-.26]),[0,0,-.75],.04,'el soporte del asiento',{col:FRc}));
   for(const s of[1,-1])P.push(cap(L2W(c.pelvis,[s*.09,-.18,-.2]),L2W(c.pelvis,[s*.09,.78,-.2]),.055,'el respaldo',{sup:['pelvis','lumbar','thorax','head'],col:PDc}));
   return [...P,FLOOR()]},
 rules:[{t:'Baja hasta 90° de rodilla',f:(a,x)=>x.q.L>.62?null:Math.min(a.kneeL,a.kneeR)>=85},{t:'Arriba sin bloquear las rodillas',f:a=>Math.min(a.kneeL,a.kneeR)>=6},R_.rodillas,R_.info('La espalda baja no se despega del respaldo')],mob:['rodilla','cadera']})}
/* ---------- TREN SUPERIOR ---------- */
function handleBar(G,ax=[1,0,0],name='la manilla'){return cap(sub(G,mS(ax,.07)),add(G,mS(ax,.07)),.016,name,{grip:1,col:STEEL,metal:1})}
GM.push({id:'pechoM',grp:'g',n:'Press de pecho en máquina',sub:'Máquina sentada · manillas a la altura del pecho',P:['pec_med'],Sx:['triceps','delt_ant'],cam:[0,1.0,.1],dist:3.4,yaw:-.8,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Manillas al lado del pecho'},{q:{u:1,c:1},d:1.1,h:.3,lab:'Empuja sin bloquear los codos'},{q:{u:0,c:.1},d:2,lab:'Vuelve en 3 segundos'}],
 legs:()=>seatLegs(),
 arms:(q,c,x)=>both(s=>{const G=[s*lerp(.29,.21,q.u),.98,lerp(.06,.46,q.u)];x['G'+L(s)]=G;return grip(G,[0,1,0],[-s,0,0],[s,-.6,-.4])}),
 eq:(q,c,x)=>{const P=[...seatSet({rise:.1*q.u}),footRest()];for(const s of[1,-1]){const G=x['G'+L(s)],o=add(G,[s*.09,0,0]);P.push(handleBar(G,[0,1,0]),cap(o,add(o,[s*.16,0,0]),.02,'la palanca',{col:FRc}),cap(add(o,[s*.16,0,0]),[s*.45,1.45,-.45],.025,'la palanca',{col:FRc}))}return [...P,FLOOR()]},
 sup:['foot'],rules:[R_.muneca,{t:'Manillas a la altura del pecho',f:(a,x)=>Math.abs(x.GL[1]-L2W(x.c.thorax,[0,.12,0])[1])<=.09},{t:'Sin bloquear los codos',f:a=>Math.min(a.elbL,a.elbR)>=5},R_.info('Espalda pegada al respaldo')],mob:['hombro','codo']});
GM.push({id:'hombroM',grp:'g',n:'Press de hombro en máquina',sub:'Máquina sentada · manillas a la altura de las orejas',P:['delt_ant','delt_lat'],Sx:['triceps','trapecio'],cam:[0,1.15,.1],dist:3.5,yaw:-.7,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Manillas a la altura de las orejas'},{q:{u:1,c:1},d:1.1,h:.3,lab:'Empuja arriba sin bloquear'},{q:{u:0,c:.1},d:2,lab:'Baja controlado'}],
 legs:()=>seatLegs(),
 arms:(q,c,x)=>both(s=>{const G=[s*lerp(.3,.17,q.u),lerp(1.16,1.6,q.u),lerp(.0,-.04,q.u)];x['G'+L(s)]=G;return grip(G,[0,0,1],[-s,0,0],[s,-1,.2])}),
 eq:(q,c,x)=>{const P=[...seatSet({rise:.1*q.u}),footRest()];for(const s of[1,-1]){const G=x['G'+L(s)],o=add(G,[s*.09,0,0]);P.push(handleBar(G,[0,0,1]),cap(o,add(o,[s*.12,0,0]),.02,'la palanca',{col:FRc}),cap(add(o,[s*.12,0,0]),[s*.48,.95,-.45],.025,'la palanca',{col:FRc}))}return [...P,FLOOR()]},
 sup:['foot'],rules:[R_.muneca,{t:'Sin bloquear los codos arriba',f:a=>Math.min(a.elbL,a.elbR)>=5},{t:'Espalda apoyada, sin arquear',f:a=>a.lf>=-6}],mob:['hombro','codo']});
GM.push({id:'pecDeckM',grp:'g',n:'Pec deck (mariposa)',sub:'Máquina sentada · brazos que giran en un eje',P:['pec_med'],Sx:['delt_ant'],cam:[0,1.05,.1],dist:3.6,yaw:-.45,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos abiertos, codos suaves'},{q:{u:1,c:1},d:1.2,h:.5,lab:'Junta las manos apretando el pecho'},{q:{u:0,c:.1},d:2,lab:'Abre lento hasta sentir estiramiento'}],
 legs:()=>seatLegs(),
 arms:(q,c,x)=>both(s=>{const dir=nrm(mixv(nrm([s*1,-.05,-.12]),nrm([s*.13,-.05,.95]),q.u)),G=add(c.S(s),mS(dir,.635));x['G'+L(s)]=G;return handle(G,nrm(mixv([0,0,1],[-s,0,0],q.u)),[s*.2,-.4,-1])}),
 eq:(q,c,x)=>{const P=[...seatSet({rise:.1*q.u}),footRest()];for(const s of[1,-1]){const G=x['G'+L(s)],top=[G[0],1.5,G[2]],pv=[s*.19,1.5,-.2];P.push(cap(add(G,[0,-.07,0]),add(G,[0,.07,0]),.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap(add(G,[0,.07,0]),top,.018,'el brazo de la máquina',{col:FRc}),cap(top,pv,.022,'el brazo de la máquina',{col:FRc}),disc(pv,[0,1,0],.05,.03,'el eje',{col:STEEL,metal:1}))}
   P.push(cap([.19,1.5,-.2],[.19,1.5,-.45],.03,'el soporte',{col:FRc}),cap([-.19,1.5,-.2],[-.19,1.5,-.45],.03,'el soporte',{col:FRc}));return [...P,FLOOR()]},
 sup:['foot'],rules:[{t:'Codos algo doblados y fijos',f:a=>Math.max(a.elbL,a.elbR)<=40},R_.muneca,R_.info('Espalda pegada al respaldo')],mob:['hombro']});
GM.push({id:'remoM',grp:'g',n:'Remo en máquina',sub:'Máquina sentada · pecho apoyado en el cojín',P:['dorsal','esp_alta'],Sx:['biceps','delt_post'],cam:[0,1.0,.1],dist:3.5,yaw:-.95,
 base:{pel:[0,.525,-.02],rp:-2},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos estirados, pecho en el cojín'},{q:{u:1,c:1},d:1.1,h:.5,lab:'Codos atrás, junta los omóplatos'},{q:{u:0,c:.1},d:1.8,lab:'Vuelve estirando'}],
 legs:()=>seatLegs(),
 arms:(q,c,x)=>both(s=>{const G=[s*.2,.93,lerp(.6,.17,q.u)];x['G'+L(s)]=G;return handle(G,[-s,0,0],mixv([s*.3,-1,0],[s*.04,-.25,-1],q.u))}),
 eq:(q,c,x)=>{const ch=L2W(c.thorax,[0,.12,.125]),P=[...seatSet({noBack:1,rise:.1*q.u}),footRest(),box([0,ch[1],ch[2]+.045],[.14,.13,.045],'el cojín del pecho',{sup:['thorax','lumbar'],col:PDc}),cap([0,ch[1]-.13,ch[2]+.08],[0,.05,ch[2]+.08],.03,'el soporte del cojín',{col:FRc})];
   for(const s of[1,-1]){const G=x['G'+L(s)];P.push(cap(add(G,[0,-.07,0]),add(G,[0,.07,0]),.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap(add(G,[0,-.07,0]),[s*.22,.35,.75],.022,'la palanca',{col:FRc}))}return [...P,FLOOR()]},
 sup:['foot'],rules:[{t:'Codos atrás al final',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[2]<r.S[2]-.03)},R_.muneca,R_.info('Pecho siempre en el cojín')],mob:['hombro','codo']});
GM.push({id:'jalonM',grp:'g',n:'Jalón al pecho',sub:'Máquina con polea alta · barra ancha',P:['dorsal'],Sx:['esp_alta','biceps'],cam:[0,1.25,.1],dist:3.9,yaw:-.7,
 base:{pel:[0,.525,-.05],rp:-12},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos arriba estirados'},{q:{u:1,c:1},d:1.1,h:.4,lab:'Barra a la clavícula, pecho arriba'},{q:{u:0,c:.1},d:2,lab:'Sube controlado'}],
 legs:()=>seatLegs(95,92),
 arms:(q,c,x)=>{const Sm=c.Sm(),C=mixv(add(Sm,[0,.6,.1]),add(L2W(c.thorax,[0,.26,.2]),[0,0,.04]),q.u);x.C=C;return both(s=>grip(add(C,[s*.38,0,0]),[1,0,0],[0,0,1],[s,-.3,-.1]))},
 eq:(q,c,x)=>{const top=[0,2.3,x.C[2]],at=add(x.C,[0,.05,0]),thp=L2W(x.legs[0].th,[-.095,-.25,.13]),P=[...seatSet({noBack:1,rise:.12*q.u}),footRest()];x.cab=[[top,at]];
   P.push(cap(add(x.C,[-.6,0,0]),add(x.C,[.6,0,0]),.015,'la barra',{grip:1,col:STEEL,metal:1}),cap(x.C,at,.006,'el gancho',{grip:1,soft:1,col:STEEL,metal:1}),cap(top,at,.004,'el cable',{cable:1,col:CABLE}),
     cap([-.25,thp[1]+.1,thp[2]],[.25,thp[1]+.1,thp[2]],.045,'el cojín de los muslos',{sup:['thigh'],col:PDc}),cap([0,2.3,x.C[2]],[0,2.3,-.62],.03,'el brazo de la polea',{col:FRc}),disc(top,[1,0,0],.05,.015,'la polea',{col:STEEL,metal:1}),
     box([0,1.25,-.62],[.12,1.1,.1],'la torre',{col:FRc}));return [...P,FLOOR()]},
 sup:['foot'],rules:[{t:'Barra a la altura de la clavícula',f:(a,x)=>x.q.u<.97?null:Math.abs(x.C[1]-L2W(x.c.thorax,[0,.26,0])[1])<=.08},R_.muneca,{t:'Pecho arriba, sin balancear',f:a=>a.lf<=8}],mob:['hombro','codo']});
/* ---------- CADERA (sentado) ---------- */
function hipMach(id,n,abd){return {id,grp:'g',n,sub:'Máquina sentada · cojines en las rodillas',P:[abd?'gluteo':'aductores'],Sx:[],cam:[0,.75,.25],dist:3.2,yaw:-.35,
 base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:abd?'Rodillas juntas':'Piernas abiertas, solo hasta donde controles'},{q:{u:1,c:1},d:1.1,h:.6,lab:abd?'Abre las rodillas y aprieta 1 segundo':'Cierra apretando el interior del muslo'},{q:{u:0,c:.1},d:1.8,lab:'Vuelve lento'}],
 legs:(q,c)=>both(s=>{const H=c.H(s),A=[s*.17,.075,H[2]+.42],ang=(abd?lerp(4,34,q.u):lerp(34,4,q.u))*D,pole=[s*Math.sin(ang),Math.cos(ang),.3];return {ik:{A,f:[s*.15,0,1],u:[0,1,0],pole}}}),
 arms:()=>both(s=>grip([s*.31,.5,-.13],[0,0,1],[0,1,0],[s,-.2,-.6])),
 eq:(q,c,x)=>{const P=[...seatSet({rise:.1*q.u}),cap([-.31,.5,-.2],[-.31,.5,-.06],.015,'la manilla',{grip:1,col:STEEL,metal:1}),cap([.31,.5,-.2],[.31,.5,-.06],.015,'la manilla',{grip:1,col:STEEL,metal:1})];
   for(const l of x.legs){const s=l.s,K=l.K,o=nrm([s*1,0,0]),side=abd?1:-1,pc=add(K,mS(o,side*(.085+.03)));P.push(cap(add(pc,[0,-.09,-.03]),add(pc,[0,.09,-.03]),.03,'el cojín',{sup:['thigh','shin'],col:PDc}),cap(add(pc,[0,-.09,-.03]),[s*.1,.36,.12],.02,'el brazo del cojín',{col:FRc}))}
   return [...P,FLOOR()]},
 sup:['foot'],rules:[R_.info('Espalda apoyada en el respaldo'),{t:abd?'Abre sin inclinarte':'Rango controlado',f:a=>Math.abs(a.lf)<=8}],mob:['cadera']}}
GM.push(hipMach('abductorM','Abductores en máquina',1),hipMach('aductorM','Aductores en máquina',0));
const NEWG={extCuad:'extCuadM',curlFemoralSentado:'femoralSent',prensa:'prensaM',pecho:'pechoM',pressMaqHombro:'hombroM',pecDeck:'pecDeckM',remoMaquina:'remoM',jalon:'jalonM',abductor:'abductorM',aductorMaq:'aductorM'};
EXS.push(...GM);

/* ================= BIBLIOTECA 3: variantes de barra, mancuernas, kettlebell y más máquinas ================= */
const BY=id=>EXS.find(e=>e.id===id);
const clone=(id,o)=>{const b=BY(id),r={...b,...o};for(const k of['_K','_S','_dur','_V','_init','_L0'])delete r[k];return r};
const LIB=[];
const UPV=[0,1,0];
/* mancuerna vertical sostenida con las dos manos (goblet) y kettlebell */
function dbV(c,ax){const a=nrm(ax);return [cap(sub(c,mS(a,.09)),add(c,mS(a,.09)),.016,'la mancuerna',{grip:1,col:STEEL,metal:1}),disc(add(c,mS(a,.12)),a,.062,.03,'la mancuerna',{grip:1,col:PLATE,sup:['thorax']}),disc(sub(c,mS(a,.12)),a,.062,.03,'la mancuerna',{grip:1,col:PLATE,sup:['thorax']})]}
function kb(h,up,o={}){const u=nrm(up),b=sub(h,mS(u,.13));return [cap(add(h,[-.06,0,0]),add(h,[.06,0,0]),.014,'la kettlebell',{grip:1,col:PLATE}),cap(add(h,[-.06,0,0]),sub(b,[.05,-.04,0]),.013,'la kettlebell',{grip:1,soft:1,col:PLATE}),cap(add(h,[.06,0,0]),add(b,[.05,.04,0]),.013,'la kettlebell',{grip:1,soft:1,col:PLATE}),cap(b,b,.095,'la kettlebell',{col:PLATE,sup:o.sup||[]})]}
const flatH=(x,z,yaw,heel,y0,pole)=>{const r=flat(x,z,yaw,heel,pole);r.ik.A=add(r.ik.A,[0,y0,0]);return r};
/* ---------- SENTADILLA ---------- */
LIB.push(clone('sentadilla',{id:'sentPausa',n:'Sentadilla con pausa',sub:'Barra en la espalda · pausa abajo',
  keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'De pie, abdomen firme'},{q:{pel:[0,.5,-.15],rp:42,tf:8,nf:-24,c:1},d:2,h:2,lab:'Pausa 2 s abajo sin relajarte'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.2,lab:'Sube con fuerza'}]}));
LIB.push(clone('sentadilla',{id:'sentCaja',n:'Sentadilla a cajón',sub:'Barra en la espalda · cajón detrás',
  keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'De pie frente al cajón'},{q:{pel:[0,.52,-.2],rp:40,tf:8,nf:-24,c:1},d:1.8,h:.4,lab:'Siéntate atrás tocando apenas el cajón'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.3,lab:'Sube sin rebotar'}],
  init:(c0,ex)=>{const x=solve(ex,{...ex._K[1]}),g=L2W(x.c.pelvis,[0,-.105,-.075]);const top=g[1]-.012;ex.box={c:[0,top/2,g[2]-.11],h:[.22,top/2,.12]}},
  eq:(q,c,x,ex)=>{const E=x.ex;return [...(E.box?[box(E.box.c,E.box.h,'el cajón',{sup:['pelvis','thigh'],col:PAD})]:[]),...barbell(x.bar,x.c.thorax.x,{sup:['thorax']}),FLOOR()]},
  rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Toca el cajón con los muslos paralelos',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.075)}]}));
LIB.push(clone('sentadilla',{id:'frontSq',n:'Sentadilla frontal',sub:'Barra sobre los hombros · agarre cruzado, codos arriba',
  keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'Barra sobre los hombros, codos altos'},{q:{pel:[0,.5,-.07],rp:24,tf:4,nf:-14,c:1},d:1.8,h:.3,lab:'Baja con el tronco vertical'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube con los codos arriba'}],
  legs:()=>both(s=>flat(s*.19,0,s*22,0)),
  eq:(q,c,x)=>[...[-1,1].flatMap(s=>[cap([s*.6,0,.4],[s*.6,2,.4],.03,'el rack',{col:PAINT}),box([s*.6,1.38,.33],[.03,.015,.06],'el gancho del rack',{col:STEEL,metal:1})]),...barbell(x.bar,x.c.thorax.x,{sup:['thorax','arm']}),FLOOR()],
  adjust:(q,c)=>{const b=L2W(c.thorax,[0,.245,.125]);return [0,0,.05-b[2]]},
  arms:(q,c,x)=>{x.bar=L2W(c.thorax,[0,.245,.125]);const a=c.thorax.x;return both(s=>handle(add(L2W(c.thorax,[-s*.15,.27,.17]),[0,.04,0]),mS(c.thorax.y,-1),add(add(c.thorax.z,[0,.3,0]),mS(a,s*.5))))},
  rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Codos altos, apuntando adelante',f:(a,x)=>x.arms.every(r=>r.E[1]>=r.S[1]-.17&&r.E[2]>=r.S[2]+.15)},{t:'Tronco más vertical',f:a=>a.spine<=20}]}));
LIB.push(clone('sentadilla',{id:'smithSq',n:'Sentadilla en Smith',sub:'Barra guiada en rieles fijos',
  adjust:(q,c)=>{const b=L2W(c.thorax,[0,.225,-.112]);return [0,0,-b[2]]},
  keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'Pies un poco adelante de la barra'},{q:{pel:[0,.52,-.1],rp:28,tf:4,nf:-16,c:1},d:1.8,h:.3,lab:'Baja con el tronco erguido'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube empujando el suelo'}],
  legs:()=>both(s=>flat(s*.19,.14,s*18,0,[s*.4,0,.92])),
  eq:(q,c,x)=>[...[-1,1].flatMap(s=>[cap([s*.62,0,0],[s*.62,2.15,0],.025,'el riel',{col:STEEL,metal:1}),box([s*.62,.03,0],[.06,.03,.25],'la base',{col:PAINT})]),box([0,2.17,0],[.66,.03,.05],'el marco',{col:PAINT}),...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()],
  rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Barra en línea recta (riel)',f:(a,x)=>Math.abs(x.bar[2])<=.01},{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.06)}]}));
/* sin peso / goblet / kettlebell / sumo */
function squatFree(id,n,sub,hold,P,extra){return {id,grp:'f',n,sub,P:P||['cuad','gluteo'],Sx:['aductores','core'],cam:[0,.8,0],dist:3.5,yaw:-.95,
  base:{},keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'De pie, pies al ancho de hombros'},{q:{pel:[0,.5,-.16],rp:38,tf:6,nf:-20,c:1},d:2.2,h:.3,lab:'Baja como si te sentaras'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube empujando con todo el pie'}],
  legs:()=>both(s=>flat(s*.18,.02,s*20,0,[s*.55,0,1])),sup:['foot'],
  rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.06)}],mob:['cadera','rodilla','tobillo'],...extra}}
LIB.push(squatFree('airSq','Sentadilla sin peso','Peso corporal · brazos al frente',0,null,{arms:q=>both(s=>({fk:{sf:lerp(15,85,clamp(q.c*1.1,0,1)),sa:10,el:10,pr:80}})),eq:()=>[FLOOR()]}));
LIB.push(squatFree('gobletDB','Sentadilla goblet','Mancuerna pegada al pecho',0,null,{
  arms:(q,c,x)=>{const g=L2W(c.thorax,[0,.1,.215]);x.g=g;return both(s=>handle(add(add(g,mS(c.thorax.x,s*.045)),mS(c.thorax.y,.13)),add(mS(c.thorax.y,1),mS(c.thorax.x,-s*.5)),[s*.4,-1,.2]))},
  eq:(q,c,x)=>[...dbV(x.g,x.c.thorax.y),FLOOR()],rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Mancuerna pegada al pecho',f:(a,x)=>len(sub(x.g,L2W(x.c.thorax,[0,.1,0])))<.25}]}));
LIB.push(squatFree('gobletKB','Sentadilla goblet con kettlebell','Kettlebell de los cuernos, pegada al pecho',0,null,{
  arms:(q,c,x)=>{const h=L2W(c.thorax,[0,.2,.21]);x.h=h;return both(s=>handle(add(h,mS(c.thorax.x,s*.055)),mS(c.thorax.x,-s),[s*.3,-1,.2]))},
  eq:(q,c,x)=>[...kb(x.h,x.c.thorax.y,{sup:['thorax']}),FLOOR()]}));
LIB.push(squatFree('sumoDB','Sentadilla sumo con mancuerna','Pies anchos · mancuerna colgando',0,['gluteo','aductores','cuad'],{rules:[R_.talones,R_.rodillas,R_.espalda,R_.info('Mancuerna colgando entre las piernas')],
  keys:[{q:{pel:[0,.94,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'Pies anchos, puntas afuera'},{q:{pel:[0,.6,.0],rp:18,tf:4,nf:-12,c:1},d:2,h:.3,lab:'Baja con el pecho arriba'},{q:{pel:[0,.94,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube apretando glúteos'}],
  legs:()=>both(s=>flat(s*.28,.02,s*18,0,[s*1,0,1])),
  arms:(q,c,x)=>{const g=add(c.Sm(),[0,-.6,.02]);x.g=g;return both(s=>handle(add(g,[s*.045,0,0]),[0,1,0],[s*.5,0,-.3]))},
  eq:(q,c,x)=>[...dbV(add(x.g,[0,-.13,0]),[0,1,0]),FLOOR()]}));
/* ---------- PESO MUERTO ---------- */
LIB.push(clone('muerto',{id:'sumoDL',n:'Peso muerto sumo',sub:'Pies muy abiertos · manos por dentro',
  base:{pel:[0,.62,-.1]},keys:[{q:{b:0,rp:24,tf:4,nf:-18,c:.15},h:.4,lab:'Pies anchos, manos por dentro de las piernas'},{q:{b:.45,rp:20,tf:2,nf:-12,c:.7},d:.9,lab:'Empuja el suelo hacia los lados'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:.9,h:.4,lab:'Arriba, glúteos firmes'},{q:{b:.45,rp:20,tf:2,nf:-12,c:.7},d:1,lab:'Baja con la espalda recta'},{q:{b:0,rp:24,tf:4,nf:-18,c:.15},d:.8}],
  legs:()=>both(s=>flat(s*.31,0,s*32,0)),
  arms:(q,c,x)=>both(s=>grip(add(x.bar,[s*.16,0,0]),[1,0,0],[0,0,-1],[s*.2,0,-1])),
  adjust:(q,c,x)=>{const bar=[0,lerp(.225,.795,q.b),.07+.03*clamp((q.b-.7)/.3,0,1)];x.bar=bar;const off=lerp(.03,-.1,q.b),drop=Math.sqrt((UA+FA-.002)**2-.03**2-off**2);const tgt=[0,bar[1]+HL+drop,bar[2]+PO+off];return sub(tgt,c.Sm())},
  P:['gluteo','aductores','cuad'],Sx:['isquios','lumbar','trapecio','antebrazo'],
  rules:[R_.espalda,R_.rodillas,{t:'Manos por dentro de las piernas',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0])>.2)},{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=25}]}));
LIB.push({id:'kbDL',grp:'f',n:'Peso muerto con kettlebell',sub:'Kettlebell entre los pies',P:['gluteo','isquios'],Sx:['lumbar','cuad','antebrazo'],cam:[0,.75,0],dist:3.3,yaw:-1.1,
  base:{pel:[0,.62,-.2]},keys:[{q:{b:0,rp:48,tf:4,nf:-20,c:.15},h:.4,lab:'Cadera atrás, pecho arriba'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:1.5,h:.4,lab:'Empuja el suelo y aprieta glúteos'},{q:{b:0,rp:48,tf:4,nf:-20,c:.15},d:1.6,lab:'Baja con la espalda neutra'}],
  adjust:(q,c,x)=>{const h=[0,lerp(.25,.74,q.b),.05];x.h=h;const off=lerp(.03,-.1,q.b),drop=Math.sqrt((UA+FA-.002)**2-.13**2-off**2);return sub([0,h[1]+HL+drop,h[2]+PO+off],c.Sm())},
  legs:()=>both(s=>flat(s*.2,0,s*18,0,[s*.6,0,1])),
  arms:(q,c,x)=>both(s=>grip(add(x.h,[s*.045,0,0]),[1,0,0],[0,0,-1],[s*.3,0,-1])),
  eq:(q,c,x)=>[...kb(x.h,[0,1,0],{sup:['shin','thigh']}),FLOOR()],sup:['foot'],
  rules:[R_.espalda,{t:'Kettlebell entre los pies',f:(a,x)=>Math.abs(x.h[0])<.02},{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=25}],mob:['cadera','rodilla','columna']});
LIB.push({id:'rdlDB',grp:'f',n:'Peso muerto rumano',sub:'Mancuernas pegadas a las piernas',P:['isquios','gluteo'],Sx:['lumbar','antebrazo'],cam:[0,.85,0],dist:3.3,yaw:-1.2,
  base:{},keys:[{q:{pel:[0,.955,0],rp:0,nf:0,c:.1},h:.3,lab:'De pie, rodillas apenas dobladas'},{q:{pel:[0,.925,-.14],rp:70,nf:-20,c:1},d:1.8,h:.3,lab:'Cadera atrás, pesas pegadas a las piernas'},{q:{pel:[0,.955,0],rp:0,nf:0,c:.1},d:1.4,lab:'Sube apretando glúteos'}],
  legs:()=>both(s=>flat(s*.12,.02,s*6,0,[s*.3,0,1])),
  arms:(q,c,x)=>both(s=>{const G=add(c.S(s),mS(nrm([-s*.05,-1,.22]),.652));return grip(G,[1,0,0],[0,0,-1],[s*.3,0,-1])}),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf).map(p=>({...p,sup:['thigh','shin']}))),FLOOR()],sup:['foot'],
  rules:[R_.espalda,{t:'Rodillas apenas dobladas',f:a=>Math.max(a.kneeL,a.kneeR)<=32},{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=20}],mob:['cadera','columna']});
/* ---------- PRESS DE BANCA ---------- */
LIB.push(clone('banca',{id:'pressCerr',n:'Press banca agarre cerrado',sub:'Manos al ancho de hombros',P:['triceps','pec_med'],Sx:['delt_ant'],
  arms:(q,c,x)=>{const c0=L2W(c.thorax,[0,.02,.13]),c1=add(c.Sm(),[0,.63,0]);x.bar=mixv(c0,c1,q.b);return both(s=>grip(add(x.bar,[s*.26,0,0]),[1,0,0],[0,0,1],[s*.15,-1,.45]))},
  rules:[R_.muneca,{t:'Codos pegados al bajar',f:(a,x)=>x.q.b>.15?null:Math.max(a.flareL,a.flareR)<=55},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)},R_.info('Empuja con los tríceps')]}));
LIB.push(clone('banca',{id:'smithBench',n:'Press banca en Smith',sub:'Barra guiada en rieles fijos',
  arms:(q,c,x)=>{const c0=L2W(c.thorax,[0,.1,.128]),c1=add(c0,[0,.45,0]);x.bar=mixv(c0,c1,q.b);return both(s=>grip(add(x.bar,[s*.41,0,0]),[1,0,0],[0,0,1],[s,-.8,.4]))},
  eq:(q,c,x)=>{const z=L2W(x.c.thorax,[0,.1,.128])[2];return [box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),
    ...[-1,1].flatMap(s=>[cap([s*.62,0,z],[s*.62,2.1,z],.025,'el riel',{col:STEEL,metal:1}),box([s*.62,.03,z],[.06,.03,.25],'la base',{col:PAINT})]),box([0,2.12,z],[.66,.03,.05],'el marco',{col:PAINT}),...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()]},
  rules:[R_.muneca,{t:'Barra en línea recta (riel)',f:()=>true},{t:'Baja a la mitad del pecho',f:(a,x)=>x.q.b>.03?null:Math.abs(x.bar[2]-L2W(x.c.thorax,[0,.1,0])[2])<.05},R_.info('Banco centrado bajo la barra')]}));
LIB.push(clone('banca',{id:'bancaDB',n:'Press de banca con mancuernas',sub:'Banco plano · una mancuerna en cada mano',
  keys:[{q:{b:0,c:.1},h:.35,lab:'Mancuernas al costado del pecho'},{q:{b:1,c:1},d:1.3,h:.35,lab:'Sube juntando las mancuernas'},{q:{b:0,c:.1},d:1.9,lab:'Baja controlado'}],
  arms:(q,c,x)=>both(s=>{const G=mixv(L2W(c.thorax,[s*.31,.04,.11]),add(c.S(s),[-s*.1,.61,0]),q.b);return handle(G,[0,0,1],[s,-.8,.4])}),
  eq:(q,c,x)=>[box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),...x.arms.flatMap(r=>dumbbell(r.hf).map(p=>({...p,sup:['thorax','arm']}))),FLOOR()],
  rules:[R_.muneca,{t:'Baja al costado del pecho',f:(a,x)=>x.q.b>.05?null:x.arms.every(r=>Math.abs(r.W[1]-L2W(x.c.thorax,[0,.12,.1])[1])<.12)},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}]}));
/* ---------- HOMBROS Y BRAZOS CON MANCUERNAS ---------- */
LIB.push({id:'hombroDB',grp:'f',n:'Press de hombro con mancuernas',sub:'Sentado con respaldo',P:['delt_ant','delt_lat'],Sx:['triceps','trapecio'],cam:[0,1.15,.1],dist:3.4,yaw:-.7,
  base:SEATQ,keys:[{q:{u:0,c:.1},h:.3,lab:'Mancuernas a la altura de las orejas'},{q:{u:1,c:1},d:1.1,h:.3,lab:'Empuja arriba sin arquear'},{q:{u:0,c:.1},d:2,lab:'Baja controlado'}],
  legs:()=>seatLegs(),arms:(q,c,x)=>both(s=>handle([s*lerp(.27,.16,q.u),lerp(1.2,1.62,q.u),lerp(.05,0,q.u)],[0,0,1],[s,-1,.35])),
  eq:(q,c,x)=>[...seatSet(),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[R_.muneca,{t:'Codos un poco adelante del cuerpo',f:(a,x)=>x.arms.every(r=>r.E[2]>=r.S[2]-.03)},{t:'Sin arquear la espalda',f:a=>a.lf>=-6}],mob:['hombro','codo']});
LIB.push({id:'elevLatDB',grp:'f',n:'Elevaciones laterales',sub:'Mancuernas de pie',P:['delt_lat'],Sx:['trapecio','delt_ant'],cam:[0,1.2,0],dist:3.3,yaw:-.35,
  base:{},keys:[{q:{sa:10,c:.1},h:.3,lab:'Brazos al costado'},{q:{sa:84,c:1},d:1.1,h:.3,lab:'Sube hasta la altura del hombro'},{q:{sa:10,c:.1},d:2.2,lab:'Baja en 3 segundos'}],
  legs:()=>both(s=>flat(s*.13,.02,s*8)),arms:q=>both(s=>({fk:{sa:q.sa,sf:8,el:14,pr:85},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Hasta la altura del hombro, no más',f:a=>Math.max(a.shL,a.shR)<=95},{t:'Codos algo doblados',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.info('No encojas los hombros')],mob:['hombro']});
LIB.push({id:'pajaroDB',grp:'f',n:'Pájaro con mancuernas',sub:'Tronco inclinado · deltoide posterior',P:['delt_post'],Sx:['esp_alta','trapecio'],cam:[0,1.0,0],dist:3.3,yaw:-.45,
  base:{pel:[0,.93,-.12],rp:55,tf:4,nf:-12},keys:[{q:{sa:6,c:.1},h:.3,lab:'Brazos colgando, espalda recta'},{q:{sa:78,c:1},d:1.1,h:.4,lab:'Abre los brazos como alas'},{q:{sa:6,c:.1},d:2,lab:'Baja lento, sin impulso'}],
  legs:()=>both(s=>flat(s*.13,.02,s*6,0,[s*.3,0,1])),arms:q=>both(s=>({fk:{sa:q.sa,sf:59,el:18,pr:80},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[R_.espalda,{t:'Codos algo doblados',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.info('Peso liviano, sin impulso')],mob:['hombro']});
LIB.push({id:'zancadaDB',grp:'f',n:'Zancada con mancuernas',sub:'Paso largo, tronco derecho',P:['cuad','gluteo'],Sx:['isquios','core'],cam:[0,.8,0],dist:3.5,yaw:-1.3,
  base:{},keys:[{q:{pel:[0,.8,0],c:.05},h:.3,lab:'Paso largo, tronco derecho'},{q:{pel:[0,.55,0],c:1},d:1.6,h:.3,lab:'La rodilla de atrás baja casi al suelo'},{q:{pel:[0,.8,0],c:.05},d:1.4,lab:'Empuja con el talón de adelante'}],
  legs:()=>({L:flat(.12,.44,4,0,[0,.3,1]),R:flat(-.12,-.42,-4,60,[0,-.4,1])}),
  arms:()=>both(s=>({fk:{sf:2,sa:10,el:6,pr:75},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla de adelante sobre el tobillo',f:(a,x)=>Math.abs(x.legs[0].K[2]-x.legs[0].A[2])<=.14},{t:'Tronco derecho',f:a=>Math.abs(a.lf)<=8},{t:'Rodilla de atrás casi al suelo',f:(a,x)=>x.q.c<.97?null:x.legs[1].K[1]<=.16}],mob:['cadera','rodilla','tobillo']});
LIB.push({id:'extCabDB',grp:'f',n:'Extensión de tríceps sobre la cabeza',sub:'Sentado · una mancuerna con las dos manos',P:['triceps'],Sx:['core'],cam:[0,1.25,0],dist:3.2,yaw:-1.2,
  base:SEATQ,keys:[{q:{u:0,c:1},h:.3,lab:'Brazos arriba, codos al techo'},{q:{u:1,c:.4},d:1.6,h:.2,lab:'Baja la mancuerna detrás de la cabeza'},{q:{u:0,c:1},d:1.1,lab:'Estira apretando los tríceps'}],
  legs:()=>seatLegs(),
  arms:(q,c,x)=>{const Sm=c.Sm(),E=add(Sm,[0,UA*.97,-.01]),ph=lerp(4,105,q.u)*D,dir=nrm([0,Math.cos(ph),-Math.sin(ph)]),g=add(E,mS(dir,FA+.02));x.g=g;x.dir=dir;
    return both(s=>handle(add(g,[s*.04,0,0]),dir,[s*.5,1,.3]))},
  eq:(q,c,x)=>[...seatSet(),...dbV(add(x.g,mS(x.dir,.11)),x.dir),FLOOR()],sup:['foot'],
  rules:[{t:'Codos apuntando al techo',f:(a,x)=>x.arms.every(r=>r.E[1]>=r.S[1]+.2)},{t:'Espalda apoyada',f:a=>a.lf>=-6}],mob:['codo','hombro']});
/* ---------- MÁQUINAS DE PANTORRILLA Y HACK ---------- */
LIB.push({id:'talonesPieM',grp:'g',n:'Elevación de talones de pie en máquina',sub:'Hombros bajo los cojines · punta en el escalón',P:['gemelos'],Sx:[],cam:[0,.9,0],dist:3.4,yaw:-1.25,
  base:{},keys:[{q:{hl:-14,c:.2},h:.6,lab:'Pausa abajo, talones bajo el escalón'},{q:{hl:30,c:1},d:1,h:.5,lab:'Sube en punta de pies'},{q:{hl:-14,c:.2},d:1.6,lab:'Baja lento, rango completo'}],
  adjust:(q,c,x)=>{const A=flatH(0,0,0,q.hl,.1).ik.A,H=mid(c.H(1),c.H(-1)),dz=H[2]-A[2],tgt=A[1]+Math.sqrt(.8685**2-dz*dz);return [0,tgt-H[1],0]},
  legs:q=>both(s=>flatH(s*.12,0,s*4,q.hl,.1,[0,.1,1])),
  arms:(q,c)=>both(s=>grip(L2W(c.thorax,[s*.25,.23,.13]),[0,1,0],[-s,0,0],[s*.4,-1,0])),
  eq:(q,c,x)=>{const P=[box([0,.05,.1],[.3,.05,.06],'el escalón',{sup:['foot'],col:PAINT}),box([0,1.1,-.45],[.26,1.1,.1],'la torre',{col:PAINT})];
    for(const s of[1,-1]){const p=L2W(x.c.thorax,[s*.11,.33,0]);P.push(cap(add(p,[0,0,-.1]),add(p,[0,0,.12]),.05,'el cojín de hombro',{sup:['thorax','arm','head'],col:PAD}),cap(add(p,[0,.02,-.1]),[s*.11,p[1]+.02,-.36],.025,'la palanca',{col:PAINT}),cap(L2W(x.c.thorax,[s*.25,.15,.13]),L2W(x.c.thorax,[s*.25,.31,.13]),.015,'la manilla',{grip:1,col:STEEL,metal:1}))}
    return [...P,FLOOR()]},sup:['foot'],
  rules:[{t:'Rodillas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=10},{t:'Rango completo',f:(a,x)=>x.q.c<.97?null:Math.min(a.ankL,a.ankR)<=-25}],mob:['tobillo']});
LIB.push({id:'talonesSentM',grp:'g',n:'Elevación de talones sentado',sub:'Rodillas a 90° · cojín sobre los muslos',P:['gemelos'],Sx:[],cam:[0,.7,.1],dist:3,yaw:-1.2,
  base:SEATQ,keys:[{q:{hl:-14,c:.2},h:.5,lab:'Talones abajo, estira'},{q:{hl:30,c:1},d:1,h:.8,lab:'Sube y pausa arriba'},{q:{hl:-14,c:.2},d:1.6,lab:'Baja lento'}],
  legs:(q,c)=>both(s=>{const H=c.H(s),r=flatH(s*.12,H[2]+.38,s*4,q.hl,.08,[0,1,.4]);return r}),
  arms:()=>both(s=>grip([s*.27,.47,.02],[0,0,1],[0,1,0],[s,-.2,-.6])),
  eq:(q,c,x)=>{const k=mid(x.legs[0].K,x.legs[1].K);return [...seatSet(),box([0,.04,k[2]+.04],[.3,.04,.06],'el escalón',{sup:['foot'],col:PAINT}),cap([-.25,k[1]+.07,k[2]-.06],[.25,k[1]+.07,k[2]-.06],.045,'el cojín de los muslos',{sup:['thigh'],col:PAD}),
    cap([.27,.47,-.06],[.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),cap([-.27,.47,-.06],[-.27,.47,.1],.015,'la manilla',{grip:1,col:STEEL,metal:1}),FLOOR()]},sup:['foot'],
  rules:[{t:'Rodillas a 90°',f:a=>Math.abs(a.kneeL-90)<=18},{t:'Rango completo, pausa arriba',f:(a,x)=>x.q.c<.97?null:Math.min(a.ankL,a.ankR)<=-25}],mob:['tobillo']});
{const d=nrm([0,.82,-.57]);LIB.push({id:'hackM',grp:'g',n:'Sentadilla hack en máquina',sub:'Espalda en el respaldo · carro sobre rieles fijos',P:['cuad'],Sx:['gluteo','aductores'],cam:[0,.95,.2],dist:3.7,yaw:-1.2,
  base:{rp:-22,nf:6},keys:[{q:{t:0,c:.1},h:.3,lab:'Espalda apoyada, rodillas sin bloquear'},{q:{t:.46,c:1},d:1.8,h:.3,lab:'Baja profundo con control'},{q:{t:0,c:.1},d:1.3,lab:'Sube empujando con todo el pie'}],
  pre:q=>{q.pel=add([0,.865,-.06],mS(d,-q.t))},
  legs:()=>both(s=>flatH(s*.16,.42,s*14,0,.04)),
  arms:(q,c)=>both(s=>grip(L2W(c.thorax,[s*.25,.2,.1]),[0,1,0],[-s,0,0],[s*.4,-1,.2])),
  eq:(q,c,x)=>{const P=[],bk=(u,v)=>L2W(c.pelvis,[u,v,-.2]);for(const s of[1,-1]){P.push(cap(bk(s*.09,-.1),bk(s*.09,.72),.055,'el respaldo',{sup:['pelvis','lumbar','thorax','head'],col:PAD}));
      const sh=L2W(c.thorax,[s*.11,.33,.02]);P.push(cap(add(sh,[0,0,-.1]),add(sh,[0,0,.1]),.05,'el cojín de hombro',{sup:['thorax','arm','head'],col:PAD}),cap(L2W(c.thorax,[s*.25,.12,.1]),L2W(c.thorax,[s*.25,.28,.1]),.015,'la manilla',{grip:1,col:STEEL,metal:1}));
      const r0=add([s*.33,.94,-.36],mS(d,-.75)),r1=add([s*.33,.94,-.36],mS(d,.55));P.push(cap(r0,r1,.03,'el riel',{col:STEEL,metal:1}),cap(r0,[s*.33,0,r0[2]],.035,'la pata',{col:PAINT}),cap(r1,[s*.33,0,r1[2]],.035,'la pata',{col:PAINT}))}
    P.push(box([0,.02,.3],[.36,.02,.26],'la plataforma',{sup:['foot'],col:PAINT}));return [...P,FLOOR()]},sup:['foot'],
  rules:[R_.talones,R_.rodillas,{t:'Baja profundo',f:(a,x)=>x.q.c<.97?null:Math.min(a.kneeL,a.kneeR)>=95},R_.info('Espalda completa apoyada')],mob:['rodilla','cadera','tobillo']})}
/* prensa: pies altos y a una pierna */
function prensaGen(id,n,sub,o){const d=nrm([0,.707,.707]),f=nrm(perp([0,1,0],d));return {id,grp:'g',n,sub,P:o.P||['cuad','gluteo'],Sx:['isquios','aductores'],cam:[0,.85,.35],dist:3.6,yaw:-1.15,
  base:{pel:[0,.43,-.25],rp:-55,nf:20},keys:[{q:{L:o.L1||.845,c:.15},h:.3,lab:'Piernas casi estiradas, sin bloquear'},{q:{L:o.L0||.6,c:.5},d:1.8,h:.2,lab:o.lab||'Baja hasta 90° de rodilla'},{q:{L:o.L1||.845,c:1},d:1.2,h:.3,lab:o.lab2||'Empuja con todo el pie'}],
  legs:(q,c,x)=>{const H=mid(c.H(1),c.H(-1)),leg=s=>{const A=add(add(add(H,mS(d,q.L)),[s*(o.w||.14),0,0]),mS(f,o.up||.09));return {ik:{A,f,u:mS(d,-1),pole:[s*.35,.6,-.2]}}};
    return o.one?{L:{fk:{hf:100,kn:105,ha:8,af:-10}},R:{ik:{...leg(-1).ik,A:add(leg(-1).ik.A,[.12,0,0])}}}:both(leg)},
  arms:(q,c)=>both(s=>grip(L2W(c.pelvis,[s*.3,.02,.06]),c.pelvis.z,[0,1,0],[s,-.3,-.4])),
  eq:(q,c,x)=>{const H=mid(c.H(1),c.H(-1)),pc=add(add(add(H,mS(d,q.L)),mS(d,.097)),mS(f,(o.up||.09)-(o.one?0:0))),B0=add(H,mS(d,.35)),B1=add(H,mS(d,1.25)),P=[];
    for(const s of[1,-1]){P.push(cap(add(B0,[s*.38,-.1,0]),add(B1,[s*.38,-.1,0]),.03,'el riel',{col:STEEL,metal:1}),cap(add(B0,[s*.38,-.1,0]),[s*.38,0,B0[2]],.035,'la pata del riel',{col:PAINT}),cap(add(B1,[s*.38,-.1,0]),[s*.38,0,B1[2]],.035,'la pata del riel',{col:PAINT}),
      cap(L2W(c.pelvis,[s*.3,0,.06]),L2W(c.pelvis,[s*.3,0,-.12]),.015,'la manilla',{grip:1,col:STEEL,metal:1}),cap(L2W(c.pelvis,[s*.09,-.18,-.2]),L2W(c.pelvis,[s*.09,.78,-.2]),.055,'el respaldo',{sup:['pelvis','lumbar','thorax','head'],col:PAD}))}
    P.push(disc(pc,d,.32,.022,'la plataforma',{sup:['foot'],col:STEEL,metal:1}),cap(add(add(pc,mS(d,.07)),[-.38,-.1,0]),add(add(pc,mS(d,.07)),[.38,-.1,0]),.025,'el carro',{col:PAINT}),cap(L2W(c.pelvis,[0,-.15,-.26]),[0,0,-.75],.04,'el soporte del asiento',{col:PAINT}));return [...P,FLOOR()]},
  rules:[{t:'Arriba sin bloquear las rodillas',f:a=>Math.min(a.kneeR,o.one?999:a.kneeL)>=6},R_.info(o.tip||'La espalda baja no se despega del respaldo'),...(o.one?[]:[R_.rodillas])],mob:['rodilla','cadera']}}
LIB.push(prensaGen('prensaAlta','Prensa con pies altos','Pies arriba y más anchos en la plataforma',{up:.2,w:.19,P:['gluteo','isquios','cuad'],lab:'Baja profundo sin despegar la espalda',lab2:'Empuja con los talones',L0:.67,L1:.83}));
LIB.push(prensaGen('prensaUna','Prensa a una pierna','Una pierna al centro de la plataforma',{one:1,w:.14,tip:'Corrige diferencias entre piernas'}));
const NEWL={sentadillaPausa:'sentPausa',sentadillaCaja:'sentCaja',frontSquat:'frontSq',sentadillaSmith:'smithSq',sentadilla:'airSq',sentadillaM:'airSq',goblet:'gobletDB',kbGoblet:'gobletKB',sumo:'sumoDB',pesoMuertoSumo:'sumoDL',kbDeadlift:'kbDL',rdl:'rdlDB',
  pressCerrado:'pressCerr',pressSmith:'smithBench',bancoDB:'bancaDB',hombro:'hombroDB',elevLat:'elevLatDB',pajaro:'pajaroDB',zancada:'zancadaDB',extCabeza:'extCabDB',talonesMaqPie:'talonesPieM',talonesSentado:'talonesSentM',hackSquat:'hackM',prensaPiesAltos:'prensaAlta',slLegPress:'prensaUna'};
EXS.push(...LIB);

/* ================= BIBLIOTECA 4: peso corporal (flexiones, planchas, puentes, remo invertido) ================= */
const CAL=[];
/* punta del pie (bola) en el marco del pie */
const TOE=[0,-.065,.15];
/* cuerpo en tabla: piernas rectas siguiendo la pelvis, puntas de pie fijas en T0 */
function plankLegs(q){return both(s=>({fk:{hf:q.hf||0,kn:q.kn||0,ha:3,af:q.af??8}}))}
function toeAdj(T0){return (q,c,x)=>{const ex=x.ex,L=solveLeg(1,ex.legs(q,c,x,ex).L,c),R=solveLeg(-1,ex.legs(q,c,x,ex).R,c),t=mid(L2W(L.ft,TOE),L2W(R.ft,TOE));return [0,T0[1]-t[1],T0[2]-t[2]]}}
/* manos planas apoyadas en G, dedos hacia adelante */
const palm=(G,s,pole,h=[0,0,1])=>({ik:{G,h,n:[0,-1,0],pole:pole||[s*.8,.2,-1],flat:1}});
/* flexiones: o.w ancho de manos, o.hy alto de las manos (banco), o.fy alto de los pies, rp arriba/abajo */
function pushup(o){const T0=[0,o.fy||0,-.95];return {id:o.id,grp:'c',n:o.n,sub:o.sub,P:o.P||['pec_med','triceps'],Sx:o.Sx||['delt_ant','core'],cam:[0,.35+(o.hy||0)*.5,-.2],dist:3.3,yaw:-1.25,
  base:{pel:[0,.5,0],rp:o.r0,lf:0,tf:0,nf:-12},
  keys:[{q:{rp:o.r0,c:.05,nf:-12},h:.4,lab:'Brazos estirados, cuerpo en línea'},{q:{rp:o.r1,c:1,nf:-6},d:1.6,h:.25,lab:o.lab1||'Baja con los codos a 45°'},{q:{rp:o.r0,c:.05,nf:-12},d:1.2,lab:'Empuja el suelo y sube en bloque'}],
  init:(c0,ex)=>{const x=solve(ex,{...ex._K[0]});ex.G=[1,-1].map(s=>{const S=x.c.S(s);return [s*o.w,(o.hy||0)+.012,S[2]+(o.dz??.03)]})},
  adjust:toeAdj(T0),legs:q=>plankLegs(q),
  arms:(q,c,x,ex)=>!ex.G?both(REST):({L:palm(ex.G[0],1,o.pole&&o.pole(1),o.h&&o.h(1)),R:palm(ex.G[1],-1,o.pole&&o.pole(-1),o.h&&o.h(-1))}),
  eq:(q,c,x,ex)=>[...(o.bench?[box([0,o.bench[1]/2,o.hy&&ex.G?ex.G[0][2]+.1:o.bench[0]],[.28,o.bench[1]/2,o.hy?.14:.2],'el banco',{sup:o.hy?['hand']:['foot','shin'],col:PAD})]:[]),FLOOR()],sup:['foot','hand'],
  rules:[{t:'Cuerpo en línea: cadera sin caer ni subir',f:a=>Math.abs(a.hipFL)<=12},{t:'Manos bajo los hombros',f:(a,x)=>x.c.q.c>.3?null:x.arms.every((r,i)=>Math.abs(r.S[2]-x.ex.G[i][2])<=.1)},
    o.rule||{t:'Codos cerca del cuerpo (máx. 60°)',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=60},...(o.extra||[])],mob:['codo','hombro','muneca']}}
CAL.push(pushup({id:'flexC0',n:'Flexiones',sub:'Peso corporal · manos al ancho de hombros',w:.24,r0:70.5,r1:86,dz:.08}));
CAL.push(pushup({id:'flexIncC',n:'Flexiones inclinadas',sub:'Manos en un banco · más fácil',w:.25,hy:.45,r0:55,r1:68,dz:.06,bench:[.42,.45],lab1:'Baja el pecho al borde del banco'}));
CAL.push(pushup({id:'flexDeclC',n:'Flexiones declinadas',sub:'Pies en un banco · más pecho alto y hombro',w:.25,fy:.45,r0:91,r1:101,dz:.08,bench:[-.95,.45],P:['pec_sup','triceps','delt_ant']}));
CAL.push(pushup({id:'flexCerrC',n:'Flexiones cerradas',sub:'Manos bajo los hombros · codos pegados',w:.16,r0:70.5,r1:85,dz:.08,P:['triceps','pec_med'],lab1:'Codos pegados al cuerpo',rule:{t:'Codos pegados al cuerpo (máx. 40°)',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=40},pole:s=>[s*.25,.2,-1]}));
CAL.push(pushup({id:'diamC',n:'Flexiones diamante',sub:'Manos juntas formando un diamante',w:.07,r0:70.5,r1:84,dz:.1,P:['triceps','pec_med'],lab1:'Baja el pecho hacia las manos',h:s=>nrm([-s*.6,0,1]),pole:s=>[s*.7,.1,-.7],rule:{t:'Codos hacia atrás, no al costado',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=70}}));
/* plancha sobre antebrazos: codos bajo los hombros */
CAL.push({id:'planchaC',grp:'c',n:'Plancha',sub:'Antebrazos en el suelo · cuerpo en línea',P:['core'],Sx:['gluteo','delt_ant','cuad'],cam:[0,.3,-.2],dist:3.2,yaw:-1.3,
  base:{pel:[0,.4,0],rp:83,nf:-8},keys:[{q:{rp:83,c:.6},h:1.2,lab:'Codos bajo los hombros, abdomen firme'},{q:{rp:83.4,c:1},d:1.5,h:1,lab:'Aprieta glúteos, respira corto'},{q:{rp:83,c:.6},d:1.5}],
  adjust:toeAdj([0,0,-.95]),legs:q=>plankLegs(q),
  arms:(q,c)=>both(s=>{const S=c.S(s);return palm([s*.13,.017,S[2]+FA+.07],s,[s*.15,-1,-.3])}),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm'],
  rules:[{t:'Cuerpo en línea: cadera sin caer ni subir',f:a=>Math.abs(a.hipFL)<=10},{t:'Codos bajo los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.08)},R_.info('No aguantes la respiración')],mob:['hombro','codo']});
/* puente de glúteo: hombros en el suelo, pies fijos */
CAL.push({id:'puenteC',grp:'c',n:'Puente de glúteo',sub:'Acostado · pies apoyados, sube la cadera',P:['gluteo'],Sx:['isquios','core'],cam:[0,.3,0],dist:3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:20},keys:[{q:{rp:-90,c:.1},h:.4,lab:'Pies apoyados, rodillas dobladas'},{q:{rp:-117,c:1},d:1.3,h:.8,lab:'Sube la cadera apretando glúteos'},{q:{rp:-90,c:.1},d:1.6,lab:'Baja vértebra a vértebra'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:()=>both(s=>flat(s*.14,.38,s*6,0,[s*.3,1,.3])),
  arms:(q,c)=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar'],
  rules:[{t:'Arriba: hombros, cadera y rodillas en línea',f:(a,x)=>x.q.c<.95?null:Math.abs(a.hipFL)<=15},{t:'Rodillas sobre los talones',f:(a,x)=>x.q.c<.95?null:x.legs.every(l=>Math.abs(l.K[2]-l.A[2])<=.16)},R_.info('Empuja con los talones')],mob:['cadera','rodilla']});
/* remo invertido: talones fijos, barra fija a la altura de la cadera */
function heelAdj(T0){return (q,c,x)=>{const ex=x.ex,ls=ex.legs(q,c,x,ex),L=solveLeg(1,ls.L,c),R=solveLeg(-1,ls.R,c),t=mid(L2W(L.ft,[0,-.07,-.03]),L2W(R.ft,[0,-.07,-.03]));return [0,T0[1]-t[1],T0[2]-t[2]]}}
CAL.push({id:'remoInvC',grp:'c',n:'Remo invertido',sub:'Bajo una barra fija · talones en el suelo',P:['dorsal','esp_alta'],Sx:['biceps','delt_post','core'],cam:[0,.55,.1],dist:3.4,yaw:-1.3,
  base:{pel:[0,.5,0],rp:-74,nf:8},keys:[{q:{rp:-74,c:.05},h:.4,lab:'Brazos estirados, cuerpo en tabla'},{q:{rp:-56,c:1},d:1.3,h:.4,lab:'Pecho a la barra, junta escápulas'},{q:{rp:-74,c:.05},d:1.6,lab:'Baja controlado'}],
  adjust:heelAdj([0,0,1.05]),legs:q=>both(s=>({fk:{hf:0,kn:0,ha:3,af:-8}})),
  arms:(q,c)=>both(s=>grip([s*.22,.95,.08],[1,0,0],[0,0,1],[s*.2,-1,0])),
  eq:()=>[cap([-.75,.95,.08],[.75,.95,.08],.016,'la barra',{grip:1,col:STEEL,metal:1}),...[-1,1].map(s=>cap([s*.75,0,.08],[s*.75,1.05,.08],.03,'el soporte',{col:PAINT})),FLOOR()],sup:['foot'],
  rules:[{t:'Cuerpo en línea, sin caer la cadera',f:a=>Math.abs(a.hipFL)<=12},{t:'Arriba: pecho cerca de la barra',f:(a,x)=>x.q.c<.95?null:x.c.Sm()[1]>=.95-.2},R_.muneca],mob:['codo','hombro']});
/* curl con barra */
CAL.push({...BY('curl'),id:'curlBarraC',n:'Curl con barra',sub:'Barra recta · agarre supino al ancho de hombros',_K:undefined,_S:undefined,_dur:undefined,_V:undefined,
  keys:[{q:{el:8,sf:8,c:.05},h:.3,lab:'Brazos estirados, barra frente a los muslos'},{q:{el:136,sf:14,c:1},d:1.2,h:.4,lab:'Sube sin mover los codos'},{q:{el:8,sf:8,c:.05},d:2,lab:'Baja lento'}],
  arms:q=>both(s=>({fk:{sf:q.sf,sa:6,el:q.el,pr:0},grip:1})),
  eq:(q,c,x)=>{const g=x.arms.map(r=>L2W(r.hf,[0,-.078,.02]));return [...barbell(mid(g[0],g[1]),nrm(sub(g[0],g[1])),{sup:['thigh']}),FLOOR()]}});
/* remo con barra */
CAL.push({id:'remoBarraC',grp:'f',n:'Remo con barra',sub:'Torso inclinado · barra a la parte baja del pecho',P:['dorsal','esp_alta'],Sx:['biceps','delt_post','lumbar','antebrazo'],cam:[0,.85,0],dist:3.4,yaw:-1.15,
  base:{pel:[0,.86,-.12],rp:48,tf:2,nf:-22},keys:[{q:{b:0,c:.1},h:.35,lab:'Bisagra de cadera, espalda neutra'},{q:{b:1,c:1},d:1,h:.35,lab:'Lleva la barra al ombligo, codos atrás'},{q:{b:0,c:.1},d:1.6,lab:'Baja con control'}],
  legs:()=>both(s=>flat(s*.13,.0,s*8,0,[s*.3,.1,1])),
  arms:(q,c,x)=>{const sm=c.Sm(),b0=[0,sm[1]-(UA+FA+HL)*.97+.02,sm[2]+.03],b1=L2W(c.thorax,[0,.0,.2]);x.bar=mixv(b0,b1,q.b);return both(s=>grip(add(x.bar,[s*.25,0,0]),[1,0,0],[0,0,-1],[s*.25,.6,-1]))},
  eq:(q,c,x)=>[...barbell(x.bar,[1,0,0],{sup:['thigh','thorax','lumbar']}),FLOOR()],sup:['foot'],
  rules:[R_.espalda,R_.muneca,{t:'Torso inclinado cerca de 45°',f:(a,x)=>x.q.rp>=35&&x.q.rp<=60},{t:'Codos hacia atrás, pegados',f:(a,x)=>x.q.c<.95?null:Math.max(a.flareL,a.flareR)<=55}],mob:['cadera','hombro','codo']});
const NEWC={flex:'flexC0',flexInc:'flexIncC',flexDecl:'flexDeclC',flexC:'flexCerrC',diamante:'diamC',plancha:'planchaC',puente:'puenteC',remoInvertido:'remoInvC',curlBarra:'curlBarraC',remoBarra:'remoBarraC'};
EXS.push(...CAL);
/* ================= BIBLIOTECA 5 (6-dic): figuras nuevas de los ejercicios más usados del catálogo ================= */
const NX=[];
/* ---- brazos y hombros con mancuernas ---- */
NX.push(clone('curl',{id:'curlMart',n:'Curl martillo',sub:'Mancuernas de pie · palmas mirándose',P:['biceps','antebrazo'],Sx:['delt_ant'],
  keys:[{q:{el:8,sf:0,c:.05},h:.3,lab:'Brazos estirados, palmas mirándose'},{q:{el:132,sf:12,c:1},d:1.2,h:.4,lab:'Sube con el pulgar arriba'},{q:{el:8,sf:0,c:.05},d:2,lab:'Baja lento'}],
  arms:q=>both(s=>({fk:{sf:q.sf,sa:12,el:q.el,pr:85},grip:1}))}));
NX.push({id:'elevFrontDB',grp:'f',n:'Elevación frontal',sub:'Mancuernas de pie · brazos al frente',P:['delt_ant'],Sx:['delt_lat','pec_sup'],cam:[0,1.2,0],dist:3.3,yaw:-1.1,
  base:{},keys:[{q:{sf:6,c:.1},h:.3,lab:'Brazos frente a los muslos'},{q:{sf:88,c:1},d:1.1,h:.3,lab:'Sube hasta la altura de los hombros'},{q:{sf:6,c:.1},d:2.2,lab:'Baja en 3 segundos'}],
  legs:()=>both(s=>flat(s*.13,.02,s*8)),arms:q=>both(s=>({fk:{sa:10,sf:q.sf,el:10,pr:60},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Hasta la altura del hombro, no más',f:a=>Math.max(a.shL,a.shR)<=95},{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=25},R_.info('Sin balancear el cuerpo')],mob:['hombro']});
NX.push(clone('hombroDB',{id:'arnoldDB',n:'Press Arnold',sub:'Sentado · las palmas giran al subir',Sx:['triceps','delt_lat','pec_sup'],
  keys:[{q:{u:0,c:.1},h:.3,lab:'Mancuernas frente a la cara, palmas hacia ti'},{q:{u:1,c:1},d:1.4,h:.3,lab:'Gira las palmas mientras empujas arriba'},{q:{u:0,c:.1},d:2,lab:'Baja girando de vuelta'}],
  arms:(q,c,x)=>both(s=>{const a=lerp(180,0,q.u)*D,n=nrm([s*Math.sin(a)*.0,0,Math.cos(a)]);return handle([s*lerp(.17,.16,q.u),lerp(1.22,1.62,q.u),lerp(.13,0,q.u)],Math.abs(Math.cos(a))<.2?[-s,0,0]:n,[s,-1,.35])})}));
NX.push({id:'patadaTriDB',grp:'f',n:'Patada de tríceps',sub:'Tronco inclinado · codo pegado atrás',P:['triceps'],Sx:['delt_post'],cam:[0,1.0,0],dist:3.2,yaw:-1.35,
  base:{pel:[0,.9,-.1],rp:55,tf:4,nf:-14},keys:[{q:{el:95,c:.1},h:.3,lab:'Codo pegado al cuerpo, antebrazo colgando'},{q:{el:5,c:1},d:1,h:.4,lab:'Estira el brazo hacia atrás'},{q:{el:95,c:.1},d:1.8,lab:'Vuelve sin mover el codo'}],
  legs:()=>both(s=>flat(s*.13,.02,s*6,0,[s*.3,0,1])),arms:q=>both(s=>({fk:{sa:10,sf:-25,el:q.el,pr:85},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[R_.espalda,{t:'Brazo pegado al tronco',f:(a,x)=>x.arms.every(r=>r.E[1]>=r.S[1]-.32)},R_.info('Solo se mueve el antebrazo')],mob:['codo']});
/* ---- jalón y dominadas: agarres ---- */
NX.push(clone('jalonM',{id:'jalonCerrM',n:'Jalón agarre cerrado',sub:'Máquina con polea alta · manilla V, palmas mirándose',P:['dorsal'],Sx:['biceps','esp_alta'],
  arms:(q,c,x)=>{const Sm=c.Sm(),C=mixv(add(Sm,[0,.6,.1]),add(L2W(c.thorax,[0,.26,.2]),[0,0,.04]),q.u);x.C=C;return both(s=>handle(add(C,[s*.07,0,0]),[-s,0,0],[s*.3,-.3,-.1]))},
  eq:(q,c,x,ex)=>BY('jalonM').eq(q,c,x,ex).map(p=>p.name==='la barra'?{...p,a:add(x.C,[-.07,0,-.07]),b:add(x.C,[.07,0,-.07]),r:.012,name:'la manilla V'}:p)}));
NX.push(clone('jalonM',{id:'jalonSupM',n:'Jalón agarre supino',sub:'Palmas hacia ti · más bíceps',P:['dorsal','biceps'],Sx:['esp_alta'],
  arms:(q,c,x)=>{const Sm=c.Sm(),C=mixv(add(Sm,[0,.6,.1]),add(L2W(c.thorax,[0,.26,.2]),[0,0,.04]),q.u);x.C=C;return both(s=>grip(add(C,[s*.2,0,0]),[1,0,0],[0,0,-1],[s*.1,-1,0]))}}));
/* ---- bisagra de cadera ---- */
NX.push(clone('sentadilla',{id:'buenosDias',n:'Buenos días con barra',sub:'Barra en la espalda · bisagra de cadera',P:['isquios','gluteo'],Sx:['lumbar','core'],yaw:-1.25,
  keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'De pie, rodillas apenas dobladas'},{q:{pel:[0,.93,-.12],rp:62,tf:2,nf:-22,c:1},d:1.8,h:.3,lab:'Cadera atrás, espalda neutra'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.4,lab:'Sube apretando glúteos'}],
  legs:()=>both(s=>flat(s*.15,.02,s*8,0,[s*.3,0,1])),adjust:undefined,
  rules:[R_.espalda,{t:'Rodillas apenas dobladas',f:a=>Math.max(a.kneeL,a.kneeR)<=30},R_.info('Peso liviano: es un ejercicio de técnica')],mob:['cadera','columna']}));
function swingKB(id,n,sub,top,P){return {id,grp:'f',n,sub,P:P||['gluteo','isquios'],Sx:['lumbar','core','delt_ant','antebrazo'],cam:[0,.9,0],dist:3.5,yaw:-1.3,
  base:{},keys:[{q:{pel:[0,.9,-.14],rp:62,nf:-20,b:0,c:.3},h:.2,lab:'Cadera atrás, kettlebell entre las piernas'},{q:{pel:[0,.955,0],rp:0,nf:0,b:1,c:1},d:.7,h:.3,lab:top},{q:{pel:[0,.9,-.14],rp:62,nf:-20,b:0,c:.3},d:.9,lab:'Deja caer y vuelve a cargar la cadera'}],
  legs:()=>both(s=>flat(s*.2,.02,s*16,0,[s*.5,0,1])),
  arms:(q,c,x)=>{const ph=lerp(-12,top.includes('cabeza')?170:88,q.b)*D,dir=[0,-Math.cos(ph),Math.sin(ph)],h=add(c.Sm(),mS(dir,.638));x.h=h;x.dir=dir;const n=nrm(cross([1,0,0],dir));return both(s=>grip(add(h,[s*.045,0,0]),[1,0,0],n,[s*.4,0,-1]))},
  eq:(q,c,x)=>[...kb(x.h,mS(x.dir,-1),{sup:['thigh']}),FLOOR()],sup:['foot'],
  rules:[R_.espalda,{t:'La fuerza sale de la cadera, brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=20},R_.info('Aprieta glúteos arriba')],mob:['cadera','hombro']}}
NX.push(swingKB('kbSwingR','Kettlebell swing ruso','Hasta la altura del pecho','Arriba: kettlebell a la altura del pecho'));
NX.push(swingKB('kbSwingA','Kettlebell swing americano','Hasta sobre la cabeza','Arriba: kettlebell sobre la cabeza',['gluteo','isquios','delt_ant']));
/* ---- suelo: abdomen y espalda ---- */
NX.push({id:'elevPiernasC',grp:'c',n:'Elevación de piernas acostado',sub:'Espalda baja pegada al suelo',P:['core','flexores'],Sx:['cuad'],cam:[0,.3,0],dist:3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys:[{q:{hf:8,c:.2},h:.3,lab:'Piernas estiradas, apenas sobre el suelo'},{q:{hf:85,c:1},d:1.3,h:.3,lab:'Sube las piernas hasta vertical'},{q:{hf:8,c:.2},d:2,lab:'Baja lento sin arquear la espalda'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:q=>both(s=>({fk:{hf:q.hf,kn:4,ha:3,af:20}})),
  arms:(q,c)=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Rodillas casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=15},R_.info('La espalda baja no se despega del suelo')],mob:['cadera']});
NX.push({id:'supermanC',grp:'c',n:'Superman',sub:'Boca abajo · brazos y piernas arriba',P:['lumbar','gluteo'],Sx:['esp_alta','delt_post','isquios'],cam:[0,.3,0],dist:3.1,yaw:-1.35,
  base:{pel:[0,.12,0],rp:90,nf:0},keys:[{q:{lf:0,tf:0,lg:0,c:.2},h:.3,lab:'Boca abajo, brazos estirados al frente'},{q:{lf:-12,tf:-8,lg:14,c:1},d:1.1,h:1,lab:'Despega brazos y piernas, mirada al suelo'},{q:{lf:0,tf:0,lg:0,c:.2},d:1.4,lab:'Baja con control'}],
  pre:q=>{q.nf=-q.tf*.6},
  adjust:(q,c,x)=>{const P=L2W(c.pelvis,[0,0,.1]);return [0,.105-P[1],0]},
  legs:q=>both(s=>({fk:{hf:-q.lg,kn:2,ha:4,af:-40}})),
  arms:q=>both(s=>({fk:{sf:165-q.tf,sa:12,el:6,pr:80}})),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[R_.info('Cuello largo: mira el suelo'),{t:'Arco suave, sin exagerar',f:a=>a.lf>=-20}],mob:['columna','hombro']});
NX.push({id:'crunchC',grp:'c',n:'Abdominal corto (curl-up)',sub:'Acostado · rodillas dobladas',P:['core'],Sx:['flexores'],cam:[0,.3,0],dist:3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys:[{q:{tf:0,c:.2},h:.3,lab:'Acostado, manos sobre el pecho'},{q:{tf:28,c:1},d:1,h:.6,lab:'Despega solo los hombros del suelo'},{q:{tf:0,c:.2},d:1.4,lab:'Baja lento'}],
  pre:q=>{q.nf=12+q.tf*.4},
  adjust:(q,c)=>{const P=L2W(c.pelvis,[0,0,-.1]);return [0,.11-P[1],0]},
  legs:()=>both(s=>flat(s*.14,.38,s*6,0,[s*.3,1,.3])),
  arms:q=>both(s=>({fk:{sf:28,sa:28,el:130,pr:70}})),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar'],
  rules:[{t:'Rodillas dobladas, pies apoyados',f:a=>Math.min(a.kneeL,a.kneeR)>=60},R_.info('Mentón separado del pecho')],mob:['columna']});
/* ---- cadera y piernas ---- */
NX.push({id:'hipThrustB',grp:'f',n:'Hip thrust con barra',sub:'Espalda alta en el banco · barra sobre la cadera',P:['gluteo'],Sx:['isquios','cuad','core'],cam:[0,.5,0],dist:3.3,yaw:-1.35,
  base:{pel:[0,.3,0],rp:-55,nf:20},keys:[{q:{rp:-55,u:0,c:.2},h:.3,lab:'Espalda alta en el banco, cadera abajo'},{q:{rp:-84,u:1,c:1},d:1.1,h:.8,lab:'Sube la cadera, aprieta glúteos arriba'},{q:{rp:-55,u:0,c:.2},d:1.5,lab:'Baja controlado'}],
  pre:q=>{q.nf=lerp(28,6,q.u)},
  adjust:(q,c)=>{const S=L2W(c.thorax,[0,.17,-.11]);return [0,.47-S[1],-.62-S[2]]},
  legs:()=>both(s=>flat(s*.17,.1,s*10,0,[s*.4,1,.4])),
  arms:(q,c,x)=>{x.bar=L2W(c.pelvis,[0,.02,.17]);return both(s=>grip(add(x.bar,[s*.3,0,0]),[1,0,0],mS(c.pelvis.z,-1),[s*.5,.5,0]))},
  eq:(q,c,x)=>[box([0,.21,-.78],[.5,.21,.18],'el banco',{sup:['thorax','arm','head','lumbar'],col:PAD}),...barbell(x.bar,[1,0,0],{sup:['pelvis','thigh','lumbar']}),FLOOR()],sup:['foot'],
  rules:[{t:'Arriba: cadera en línea con hombros y rodillas',f:(a,x)=>x.q.u<.97?null:Math.abs(a.hipFL)<=14},{t:'Rodillas sobre los talones arriba',f:(a,x)=>x.q.u<.97?null:x.legs.every(l=>Math.abs(l.K[2]-l.A[2])<=.16)},R_.info('Mentón al pecho, empuja con los talones')],mob:['cadera','rodilla']});
/* ---- pecho en banco inclinado ---- */
/* banco inclinado: respaldo que sigue la espalda (30°), asiento y patas */
function incBench(c){const b0=L2W(c.pelvis,[0,.06,-.19]),b1=L2W(c.thorax,[0,.36,-.15]),P=[];
  for(const s of[-1,1])P.push(cap(add(b0,[s*.07,0,0]),add(b1,[s*.07,0,0]),.045,'el respaldo',{sup:['pelvis','lumbar','thorax','head','arm'],col:PAD}));
  const H=mid(c.H(1),c.H(-1)),st=[0,H[1]-.105,H[2]-.1];P.push(box([0,st[1]-.03,st[2]],[.15,.03,.11],'el asiento',{sup:['pelvis','thigh'],col:PAD}),cap([0,0,st[2]],[0,st[1]-.06,st[2]],.035,'el banco',{col:PAINT}),cap([0,0,b1[2]],[0,b1[1]-.06,b1[2]],.03,'el banco',{col:PAINT}));return P}
NX.push(clone('bancaDB',{id:'pressIncDB',n:'Press inclinado con mancuernas',sub:'Banco a 30° · una mancuerna en cada mano',P:['pec_sup','delt_ant'],Sx:['triceps','pec_med'],
  base:{pel:[0,.602,0],rp:-60,lf:-6,tf:-3,nf:6},
  eq:(q,c,x)=>[...incBench(c),...x.arms.flatMap(r=>dumbbell(r.hf).map(p=>({...p,sup:['thorax','arm']}))),FLOOR()]}));
NX.push(clone('banca',{id:'pressIncB',n:'Press inclinado con barra',sub:'Banco a 30° · barra',P:['pec_sup','delt_ant'],Sx:['triceps','pec_med'],
  base:{pel:[0,.602,0],rp:-60,lf:-6,tf:-3,nf:6},
  eq:(q,c,x)=>[...incBench(c),...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()]}));
NX.push({id:'pulloverDB',grp:'f',n:'Pullover con mancuerna',sub:'Acostado en banco · brazos casi estirados',P:['dorsal','pec_med'],Sx:['triceps','core'],cam:[0,.75,-.25],dist:3.3,yaw:-1.25,
  base:{pel:[0,.602,0],rp:-90,lf:-6,tf:-3,nf:10},keys:[{q:{a:0,c:.1},h:.3,lab:'Mancuerna sobre el pecho, codos algo doblados'},{q:{a:1,c:1},d:1.6,h:.3,lab:'Lleva la mancuerna atrás de la cabeza'},{q:{a:0,c:.1},d:1.4,lab:'Vuelve tirando con el dorsal'}],
  legs:()=>both(s=>flat(s*.26,.43,s*10,0,[s*.4,.9,.6])),
  arms:(q,c,x)=>{const Sm=c.Sm(),ph=lerp(0,80,q.a)*D,dir=add(mS(c.thorax.z,Math.cos(ph)),mS(c.thorax.y,Math.sin(ph))),g=add(Sm,mS(dir,.62));x.g=g;x.dir=dir;return both(s=>handle(add(g,mS(c.thorax.x,s*.04)),mS(c.thorax.x,-s),[s*.6,-.4,.3]))},
  eq:(q,c,x)=>[box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),...dbV(add(x.g,mS(x.dir,.11)),x.dir),FLOOR()],sup:['foot'],
  rules:[{t:'Codos algo doblados y fijos',f:a=>Math.max(a.elbL,a.elbR)<=40},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}],mob:['hombro']});
NX.push(clone('bancaDB',{id:'aperturasDB',n:'Aperturas con mancuernas',sub:'Banco plano · brazos abiertos en arco',P:['pec_med'],Sx:['delt_ant','pec_sup'],
  keys:[{q:{b:1,c:.1},h:.3,lab:'Mancuernas arriba, codos algo doblados'},{q:{b:0,c:1},d:1.8,h:.3,lab:'Abre en arco hasta sentir el pecho'},{q:{b:1,c:.1},d:1.3,lab:'Cierra como abrazando un árbol'}],
  arms:(q,c,x)=>both(s=>({fk:{sf:90,sa:lerp(78,8,q.b),el:22,pr:0},grip:1})),
  rules:[{t:'Codos algo doblados',f:a=>Math.max(a.elbL,a.elbR)<=35},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}]}));
/* ---- más abdomen y tríceps ---- */
NX.push(clone('dominada',{id:'hlrDom',n:'Elevación de piernas colgado',sub:'Colgado de la barra · sube las piernas',P:['core','flexores'],Sx:['antebrazo','dorsal'],
  keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},h:.3,lab:'Colgado, piernas abajo'},{q:{v:.612,zz:.03,rp:-6,tf:-4,nf:-6,hf:92,kn:8,c:1},d:1.3,h:.4,lab:'Sube las piernas sin balancear'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},d:1.8,lab:'Baja lento'}],
  legs:q=>both(s=>({fk:{hf:q.hf,kn:q.kn,ha:4,af:20}})),
  rules:[R_.muneca,{t:'Piernas casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=20},R_.info('Sin balanceo: el abdomen hace el trabajo')],mob:['cadera','hombro']}));
function supLegs(id,n,sub,keys,legs,o={}){return {id,grp:'c',n,sub,P:o.P||['core'],Sx:o.Sx||['flexores'],cam:[0,.3,0],dist:3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys,adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},legs,
  arms:(q,c)=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:o.rules||[R_.info('La espalda baja no se despega del suelo')],mob:['cadera']}}
NX.push(supLegs('flutterC','Patadas alternadas (flutter kicks)','Acostado · piernas estiradas, patadas cortas',[{q:{a:0,c:.6},h:.1,lab:'Piernas estiradas, apenas sobre el suelo'},{q:{a:1,c:1},d:.4,lab:'Patada corta arriba y abajo'},{q:{a:-1,c:1},d:.4,lab:'Alterna sin tocar el suelo'},{q:{a:0,c:.6},d:.3}],
  q=>({L:{fk:{hf:22+q.a*12,kn:3,ha:3,af:20}},R:{fk:{hf:22-q.a*12,kn:3,ha:3,af:20}}})));
NX.push(supLegs('crunchInvC','Crunch inverso','Acostado · rodillas al pecho',[{q:{hf:55,c:.2},h:.3,lab:'Rodillas dobladas en 90°'},{q:{hf:118,c:1},d:1.1,h:.4,lab:'Lleva las rodillas al pecho'},{q:{hf:55,c:.2},d:1.6,lab:'Baja lento, sin tocar el suelo'}],
  q=>both(s=>({fk:{hf:q.hf,kn:95,ha:4,af:20}}))));
NX.push(supLegs('biciC','Abdominal bicicleta','Acostado · pedalea con las piernas',[{q:{a:0,c:.6},h:.1,lab:'Piernas arriba, rodillas dobladas'},{q:{a:1,c:1},d:.6,lab:'Una rodilla al pecho, la otra se estira'},{q:{a:-1,c:1},d:.7,lab:'Cambia de lado sin apuro'},{q:{a:0,c:.6},d:.4}],
  q=>({L:{fk:{hf:65+q.a*35,kn:70+q.a*45,ha:3,af:20}},R:{fk:{hf:65-q.a*35,kn:70-q.a*45,ha:3,af:20}}}),{Sx:['flexores','cuad']}));
NX.push(clone('banca',{id:'pressFrB',n:'Press francés',sub:'Acostado en banco · barra a la frente',P:['triceps'],Sx:['antebrazo'],
  keys:[{q:{el:6,c:.1},h:.3,lab:'Brazos estirados sobre el pecho'},{q:{el:100,c:1},d:1.6,h:.3,lab:'Baja la barra hacia la frente, codos fijos'},{q:{el:6,c:.1},d:1.2,lab:'Estira apretando los tríceps'}],
  arms:q=>both(s=>({fk:{sf:100,sa:6,el:q.el,pr:20},grip:1})),
  eq:(q,c,x)=>{const g=x.arms.map(r=>L2W(r.hf,[0,-.078,.02]));x.bar=mid(g[0],g[1]);return [box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),...barbell(x.bar,nrm(sub(g[0],g[1]))),FLOOR()]},
  rules:[{t:'Codos fijos apuntando al techo',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.12)},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}]}));
/* ===== BIBLIOTECA 6 · CLAUDE 1 (10-dic): brazos, hombros y piernas ===== */
NX.push(clone('banca',{id:'rompecDB',n:'Rompecráneos con mancuernas',sub:'Acostado en banco · mancuernas a los lados de la frente',P:['triceps'],Sx:['antebrazo'],
  keys:[{q:{el:6,c:.1},h:.3,lab:'Brazos estirados sobre el pecho, palmas mirándose'},{q:{el:105,c:1},d:1.6,h:.3,lab:'Baja las mancuernas hacia la frente, codos fijos'},{q:{el:6,c:.1},d:1.2,lab:'Estira apretando los tríceps'}],
  arms:q=>both(s=>({fk:{sf:100,sa:6,el:q.el,pr:80},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),box([0,.42,-.33],[.14,.035,.6],'el banco',{sup:['pelvis','lumbar','thorax','head'],col:PAD}),box([0,.19,-.82],[.04,.19,.04],'el banco',{col:PAINT}),box([0,.19,.16],[.04,.19,.04],'el banco',{col:PAINT}),FLOOR()],
  rules:[{t:'Codos fijos apuntando al techo',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.12)},{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}]}));
NX.push(clone('curl',{id:'curlInvZ',n:'Curl invertido',sub:'De pie · barra Z con las palmas hacia abajo',P:['antebrazo','biceps'],Sx:['delt_ant'],
  keys:[{q:{el:8,sf:8,c:.05},h:.3,lab:'Brazos estirados, barra frente a los muslos, palmas hacia abajo'},{q:{el:125,sf:14,c:1},d:1.2,h:.4,lab:'Sube sin mover los codos'},{q:{el:8,sf:8,c:.05},d:2,lab:'Baja lento'}],
  arms:q=>both(s=>({fk:{sf:q.sf,sa:6,el:q.el,pr:172},grip:1})),
  eq:(q,c,x)=>{const g=x.arms.map(r=>L2W(r.hf,[0,-.078,.02]));return [...barbell(mid(g[0],g[1]),nrm(sub(g[0],g[1])),{sup:['thigh']}),FLOOR()]},
  rules:[{t:'Codos pegados al cuerpo',f:a=>Math.max(a.shL,a.shR)<=22},R_.muneca,R_.info('Espalda quieta, sin balancear')]}));
NX.push(clone('bancaDB',{id:'curlIncDB',n:'Curl inclinado en banco',sub:'Banco a 45° · brazos colgando hacia atrás',P:['biceps'],Sx:['antebrazo','delt_ant'],
  base:{pel:[0,.602,0],rp:-60,lf:-6,tf:-3,nf:6},
  keys:[{q:{el:6,sf:-75,c:.05},h:.3,lab:'Brazos colgando hacia atrás, palmas al frente'},{q:{el:138,sf:-60,c:1},d:1.4,h:.4,lab:'Sube sin adelantar los codos'},{q:{el:6,sf:-75,c:.05},d:2,lab:'Baja lento hasta estirar'}],
  arms:q=>both(s=>({fk:{sf:q.sf,sa:20,el:q.el,pr:0},grip:1})),
  eq:(q,c,x)=>[...incBench(c),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],
  rules:[R_.muneca,R_.info('Codos quietos, bajo los hombros')]}));
NX.push(clone('muerto',{id:'trapBarM',n:'Peso muerto con barra hexagonal',sub:'Dentro de la barra · manos a los costados, palmas mirándose',P:['cuad','gluteo','isquios'],Sx:['lumbar','trapecio','antebrazo','core'],
  keys:[{q:{b:0,rp:40,tf:5,nf:-20,c:.15},h:.4,lab:'Dentro de la barra, pecho arriba, manos a los costados'},{q:{b:.45,rp:30,tf:3,nf:-14,c:.7},d:.9,lab:'Empuja el suelo con los pies'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:.9,h:.4,lab:'Arriba, glúteos firmes'},{q:{b:.45,rp:30,tf:3,nf:-14,c:.7},d:1,lab:'Baja con la cadera atrás'},{q:{b:0,rp:40,tf:5,nf:-20,c:.15},d:.8}],
  adjust:(q,c,x)=>{const bar=[0,lerp(.3,.8,q.b),.0];x.bar=bar;const off=lerp(.03,-.1,q.b),drop=Math.sqrt((UA+FA-.002)**2-.08**2-off**2);const tgt=[0,bar[1]+HL+drop,bar[2]+PO+off];return sub(tgt,c.Sm())},
  legs:()=>both(s=>flat(s*.12,.02,s*8,0,[s*.3,0,1])),
  arms:(q,c,x)=>both(s=>grip(add(x.bar,[s*.27,0,0]),[0,0,1],[-s,0,0],[s*.3,0,-1])),
  eq:(q,c,x)=>{const b=x.bar,pt=(u,w)=>add(b,[u,0,w]),ring=[[.27,.14],[.16,.34],[-.16,.34],[-.27,.14],[-.27,-.14],[-.16,-.34],[.16,-.34],[.27,-.14]],P=[];
    ring.forEach((a,i)=>{const n=ring[(i+1)%ring.length];P.push(cap(pt(a[0],a[1]),pt(n[0],n[1]),.016,i===3||i===7?'el mango':'la barra',{grip:i===3||i===7?1:0,col:STEEL,metal:1}))});
    for(const s of[-1,1]){P.push(cap(pt(s*.16,.34),pt(s*.5,.34),.025,'la barra',{col:STEEL,metal:1}));for(const o2 of[.34,.39])P.push(disc(pt(s*o2+s*.17,.34),[1,0,0],.225,.022,'un disco',{col:PLATE}))}return [...P,FLOOR()]},
  rules:[R_.espalda,{t:'Brazos largos: tira con las piernas, no con los bíceps',f:a=>Math.max(a.elbL,a.elbR)<=25},{t:'Hombros sobre las manos al empezar',f:(a,x)=>x.q.b>.05?null:x.c.Sm()[2]>=x.bar[2]-.12}]}));
const NEWX={curlMartillo:'curlMart',rCodCurlMartilloLento:'curlMart',elevFrontal:'elevFrontDB',pressArnold:'arnoldDB',patadaTriceps:'patadaTriDB',jalonCerrado:'jalonCerrM',jalonSupino:'jalonSupM',
  buenosDias:'buenosDias',kbSwing:'kbSwingR',kbSwingUno:'kbSwingR',kbSwingUS:'kbSwingA',elevPiernas:'elevPiernasC',superman:'supermanC',archHold:'supermanC',
  crunch:'crunchC',rLumMcGill:'crunchC',hipThrustBarra:'hipThrustB',pressInclinado:'pressIncDB',pressInclinadoBarra:'pressIncB',pulloverDB:'pulloverDB',aperturas:'aperturasDB',
  zancadaReversa:'zancadaDB',zancadaCaminando:'zancadaDB',hlr:'hlrDom',flutter:'flutterC',crunchInverso:'crunchInvC',bicicletaAbs:'biciC',pressFrances:'pressFrB'};
EXS.push(...NX);
/* ===== BIBLIOTECA 7 · CLAUDE 2 (10-dic): espalda, pecho y core ===== */
const NX2=[],PP=(k,d)=>(globalThis.__P&&globalThis.__P[k])||d;
/* --- pecho: variantes de flexiones --- */
NX2.push(pushup({id:'flexAbC',n:'Flexiones abiertas',sub:'Manos más abiertas que los hombros · más pecho',w:PP('aw',.34),r0:PP('a0',71),r1:PP('a1',84),dz:PP('adz',.08),P:['pec_med','delt_ant'],lab1:'Baja el pecho entre las manos',rule:{t:'Codos hacia afuera, no más de 85°',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=85},pole:s=>(p=>[s*p[0],p[1],p[2]])(PP('abPole',[.9,.3,-.8]))}));
/* flexiones con rodillas: rodillas fijas en el suelo, pies arriba */
function kneeAdj(K0){return (q,c,x)=>{const ex=x.ex,ls=ex.legs(q,c,x,ex),L=solveLeg(1,ls.L,c),R=solveLeg(-1,ls.R,c),t=mid(L.K,R.K);return [0,K0[1]-t[1],K0[2]-t[2]]}}
NX2.push({...pushup({id:'flexRodC',n:'Flexiones de rodillas',sub:'Rodillas en el suelo · más fácil',w:.24,r0:PP('rr0',62),r1:PP('rr1',78),dz:.06,lab1:'Baja el pecho con el cuerpo recto de rodillas a cabeza'}),
  adjust:kneeAdj([0,PP('ky',.05),-.5]),legs:q=>both(s=>({fk:{hf:0,kn:PP('kn',95),ha:3,af:20}})),sup:['hand','knee','shin']});
/* --- espalda: dominadas supina y abierta --- */
const domK=(v0,v1,z1)=>[{q:{v:v0,zz:.03,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Colgado, brazos estirados'},{q:{v:v1,zz:z1,rp:-6,tf:-10,nf:-16,c:1},d:1.4,h:.4,lab:'Sube hasta pasar el mentón'},{q:{v:v0,zz:.03,rp:0,tf:0,nf:0,c:.1},d:1.8,lab:'Baja controlado'}];
NX2.push(clone('dominada',{id:'chinupC',n:'Dominada supina (chin-up)',sub:'Palmas hacia ti · al ancho de hombros',P:['dorsal','biceps'],keys:domK(PP('cv0',.655),PP('cv1',.03),PP('cz1',-.15)),
  arms:()=>both(s=>grip([s*PP('cw',.18),2.25,0],[1,0,0],[0,0,-1],(p=>[s*p[0],p[1],p[2]])(PP('cpole',[.1,-.6,-1]))))}));
NX2.push(clone('dominada',{id:'widePullC',n:'Dominada abierta',sub:'Agarre prono bien abierto',P:['dorsal'],keys:domK(PP('wv0',.598),PP('wv1',.06),PP('wz1',-.15)),
  arms:()=>both(s=>grip([s*PP('ww',.45),2.25,0],[1,0,0],[0,0,1],(p=>[s*p[0],p[1],p[2]])(PP('wpole',[1,-.2,.15]))))}));
/* --- core --- */
NX2.push(clone('hlrDom',{id:'kneeRaiseC',n:'Elevación de rodillas colgado',sub:'Colgado de la barra · rodillas al pecho',
  keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},h:.3,lab:'Colgado, piernas abajo'},{q:{v:.612,zz:.03,rp:-6,tf:-4,nf:-6,hf:100,kn:100,c:1},d:1.2,h:.4,lab:'Sube las rodillas al pecho'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},d:1.6,lab:'Baja lento, sin balancear'}],
  rules:[R_.muneca,R_.info('Sin balanceo: el abdomen hace el trabajo')]}));
/* escaladores: el pie que queda apoyado fija la altura */
NX2.push({id:'escaladoresC',grp:'c',n:'Escaladores',sub:'Plancha alta · rodillas al pecho alternadas',P:['core'],Sx:['delt_ant','cuad','flexores'],cam:[0,.35,-.2],dist:3.3,yaw:-1.25,
  base:{pel:[0,.5,0],rp:70.5,nf:-12},keys:[{q:{a:0,rp:PP('erp',76),c:.4},h:.1,lab:'Plancha alta, manos bajo los hombros'},{q:{a:1,rp:PP('erp',76),c:1},d:.45,h:.05,lab:'Rodilla derecha al pecho'},{q:{a:0,rp:PP('erp',76),c:.4},d:.35},{q:{a:-1,rp:PP('erp',76),c:1},d:.45,h:.05,lab:'Rodilla izquierda al pecho'},{q:{a:0,rp:PP('erp',76),c:.4},d:.35}],
  init:(c0,ex)=>{const x=solve(ex,{...ex._K[0]});ex.G=[1,-1].map(s=>{const S=x.c.S(s);return [s*.24,.012,S[2]+.08]})},
  adjust:(q,c,x)=>{const ex=x.ex,ls=ex.legs(q,c,x,ex),L=solveLeg(1,ls.L,c),R=solveLeg(-1,ls.R,c),T=q.a>.05?L2W(L.ft,TOE):q.a<-.05?L2W(R.ft,TOE):mid(L2W(L.ft,TOE),L2W(R.ft,TOE));return [0,-T[1],-.95-T[2]]},
  legs:q=>({L:{fk:{hf:PP('ph',8)+Math.max(0,-q.a)*PP('ehf',75),kn:Math.max(0,-q.a)*PP('ekn',130),ha:3,af:8}},R:{fk:{hf:PP('ph',8)+Math.max(0,q.a)*PP('ehf',75),kn:Math.max(0,q.a)*PP('ekn',130),ha:3,af:8}}}),
  arms:(q,c,x,ex)=>!ex.G?both(REST):({L:palm(ex.G[0],1),R:palm(ex.G[1],-1)}),
  eq:()=>[FLOOR()],sup:['foot','hand'],
  rules:[{t:'Manos bajo los hombros',f:(a,x)=>x.arms.every((r,i)=>Math.abs(r.S[2]-x.ex.G[i][2])<=.12)},R_.info('Cadera baja, ritmo constante')],mob:['cadera','hombro','muneca']});

/* dead bug: brazos arriba con mancuernas, piernas 90/90 y una se estira */
NX2.push({...supLegs('deadBugC','Dead bug con peso','Acostado · brazos arriba con mancuernas, estira una pierna',
  [{q:{a:0,c:.4},h:.3,lab:'Brazos arriba, rodillas en 90°'},{q:{a:1,c:1},d:1.2,h:.3,lab:'Estira una pierna sin arquear la espalda'},{q:{a:0,c:.4},d:1},{q:{a:-1,c:1},d:1.2,h:.3,lab:'Ahora la otra'},{q:{a:0,c:.4},d:1}],
  q=>({L:{fk:{hf:lerp(90,PP('dh',22),Math.max(0,-q.a)),kn:lerp(90,4,Math.max(0,-q.a)),ha:4,af:20}},R:{fk:{hf:lerp(90,PP('dh',22),Math.max(0,q.a)),kn:lerp(90,4,Math.max(0,q.a)),ha:4,af:20}}}),
  {rules:[R_.info('La espalda baja pegada al suelo'),R_.info('Exhala al estirar la pierna')]}),
  arms:q=>both(s=>({fk:{sf:PP('dsf',88),sa:PP('dsa',10),el:6,pr:0},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()]});
/* hollow: lumbar al suelo, piernas y hombros despegados */
NX2.push({...supLegs('hollowC','Hollow body hold','Acostado · cuerpo en «banana», abdomen firme',
  [{q:{l:0,c:.5},h:.4,lab:'Piernas juntas y estiradas'},{q:{l:1,c:1},d:1.2,h:1.4,lab:'Despega piernas y hombros; lumbar al suelo'},{q:{l:0,c:.5},d:1.2,lab:'Baja y descansa'}],
  q=>both(s=>({fk:{hf:lerp(4,PP('hh',28),q.l),kn:3,ha:3,af:20}})),{rules:[R_.info('La espalda baja no se despega del suelo')]}),
  arms:(q,c)=>both(s=>({fk:{sf:lerp(10,PP('hsf',150),q.l),sa:8,el:6,pr:0}}))});
/* plancha con toque de hombro: una mano toca el hombro contrario */
NX2.push({...pushup({id:'planchaToqC',n:'Plancha con toque de hombro',sub:'Plancha alta · toca el hombro contrario sin girar la cadera',w:.26,r0:70.5,r1:70.5,dz:.08,P:['core'],Sx:['delt_ant','pec_med','triceps']}),
  keys:[{q:{rp:70.5,t:0,c:.4},h:.2,lab:'Plancha alta, pies algo separados'},{q:{rp:70.5,t:1,c:1},d:.6,h:.25,lab:'Mano derecha al hombro izquierdo'},{q:{rp:70.5,t:0,c:.4},d:.5},{q:{rp:70.5,t:-1,c:1},d:.6,h:.25,lab:'Mano izquierda al hombro derecho'},{q:{rp:70.5,t:0,c:.4},d:.5}],
  arms:(q,c,x,ex)=>{if(!ex.G)return both(REST);const tap=s=>({ik:{G:add(c.S(-s),PP('toff',[0,-.07,.02])),h:[0,0,1],n:[s*.3,-1,0],pole:[s,.3,-1]}});
    return {L:q.t<-.05?{ik:{...tap(1).ik,G:mixv(ex.G[0],tap(1).ik.G,-q.t)}}:palm(ex.G[0],1),R:q.t>.05?{ik:{...tap(-1).ik,G:mixv(ex.G[1],tap(-1).ik.G,q.t)}}:palm(ex.G[1],-1)}},
  rules:[{t:'Cuerpo en línea: cadera sin caer ni subir',f:a=>Math.abs(a.hipFL)<=12},R_.info('No gires la cadera')]});
/* rack pull: peso muerto desde los soportes, barra a la altura de la rodilla */
NX2.push(clone('muerto',{id:'rackPullC',n:'Rack pull',sub:'Barra desde los soportes, a la altura de la rodilla',P:['gluteo','lumbar','trapecio'],Sx:['isquios','dorsal','antebrazo'],
  keys:[{q:{b:PP('rb',.47),rp:48,tf:4,nf:-16,c:.2},h:.4,lab:'Barra en los soportes, bajo la rodilla'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:1,h:.4,lab:'Empuja la cadera adelante y bloquea'},{q:{b:PP('rb',.47),rp:48,tf:4,nf:-16,c:.2},d:1.3,lab:'Baja hasta los soportes con la espalda recta'}],
  eq:(q,c,x)=>[...barbell(x.bar,[1,0,0],{sup:['shin','thigh']}),...[-1,1].map(s=>box([s*.62,(lerp(.225,.795,PP('rb',.47))-.05)/2,.07],[.05,(lerp(.225,.795,PP('rb',.47))-.05)/2,.05],'el soporte',{col:PAINT})),FLOOR()],
  rules:[R_.espalda,{t:'Barra pegada a las piernas',f:(a,x)=>x.legs.every(l=>{const b=[l.K[0],x.bar[1],x.bar[2]],p=x.bar[1]<l.K[1]?segD(b,l.K,l.A):segD(b,l.H,l.K);return p<.12})},{t:'Brazos largos: tira con las piernas, no con los bíceps',f:a=>Math.max(a.elbL,a.elbR)<=25}]}));

/* fondos en paralelas: manos en las barras a la altura de la cadera, el cuerpo sube y baja */
const DY=PP('dy',1.3);
const FONDOS={id:'fondosC',grp:'f',n:'Fondos en paralelas',sub:'Paralelas · torso algo adelante',P:['triceps','pec_med'],Sx:['delt_ant','pec_sup'],cam:[0,1.25,0],dist:3.6,yaw:-1.1,
  base:{},keys:[{q:{v:PP('dv0',.55),zz:0,rp:PP('drp0',4),tf:0,nf:0,c:.1},h:.4,lab:'Arriba, brazos estirados'},{q:{v:PP('dv1',.22),zz:PP('dz1',.06),rp:PP('drp1',18),tf:-4,nf:-8,c:1},d:1.5,h:.3,lab:'Baja hasta codos en 90°'},{q:{v:PP('dv0',.55),zz:0,rp:PP('drp0',4),tf:0,nf:0,c:.1},d:1.3,lab:'Empuja y sube sin encoger los hombros'}],
  adjust:(q,c)=>sub([0,DY+q.v,q.zz],c.Sm()),legs:()=>both(s=>({fk:{hf:PP('dhf',18),kn:PP('dkn',70),ha:4}})),
  arms:()=>both(s=>grip([s*PP('dw',.25),DY,PP('dgz',.02)],[0,0,1],(p=>[s*p[0],p[1],p[2]])(PP('dn',[-.2,-1,0])),(p=>[s*p[0],p[1],p[2]])(PP('dpole',[1,0,0])))),
  eq:()=>[...[-1,1].flatMap(s=>[cap([s*PP('dw',.25),DY,-.5],[s*PP('dw',.25),DY,.5],.02,'la paralela',{grip:1,col:STEEL,metal:1}),cap([s*.25,0,-.45],[s*.25,DY,-.45],.03,'el poste',{col:PAINT}),cap([s*.25,0,.45],[s*.25,DY,.45],.03,'el poste',{col:PAINT})]),FLOOR()],
  rules:[{t:'Abajo: codos cerca de 90°',f:(a,x)=>x.q.c<.97?null:Math.min(a.elbL,a.elbR)>=PP('drule',75)},R_.muneca,R_.info('Hombros lejos de las orejas')],mob:['hombro','codo']};NX2.push(FONDOS);
/* press de suelo con mancuernas: los codos paran en el suelo */
NX2.push({id:'pressSueloC',grp:'c',n:'Press de suelo con mancuernas',sub:'Acostado en el suelo · los codos tocan y suben',P:['pec_med','triceps'],Sx:['delt_ant'],cam:[0,.35,0],dist:3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys:[{q:{b:1,c:.2},h:.3,lab:'Mancuernas arriba, sobre el pecho'},{q:{b:0,c:1},d:1.4,h:.3,lab:'Baja hasta que el codo toque el suelo'},{q:{b:1,c:.2},d:1.2,lab:'Empuja hacia arriba'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},legs:()=>both(s=>flat(s*.14,.38,s*6,0,[s*.3,1,.3])),
  arms:q=>both(s=>({fk:{sf:lerp(PP('psf0',30),90,q.b),sa:lerp(PP('psa0',52),8,q.b),el:lerp(PP('pel0',92),6,q.b),pr:0},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot','arm','fore','thorax','head','pelvis','lumbar'],
  rules:[{t:'Codos a 45° del cuerpo',f:(a,x)=>x.q.c<.9?null:Math.max(a.flareL,a.flareR)<=PP('prule',70)},R_.muneca],mob:['hombro','codo']});

/* ===== lote 2 ===== */
/* L-sit en paralelas: arriba con brazos estirados y piernas al frente */
const lsitK=(hf,kn,lab)=>[{q:{v:PP('dv0',.55),zz:0,rp:4,tf:0,nf:0,hf:10,kn:15,c:.1},h:.3,lab:'Arriba en las paralelas, brazos estirados'},{q:{v:PP('dv0',.55),zz:0,rp:PP('lrp',8),tf:-6,nf:-6,hf,kn,c:1},d:1,h:1.6,lab},{q:{v:PP('dv0',.55),zz:0,rp:4,tf:0,nf:0,hf:10,kn:15,c:.1},d:1}];
NX2.push(({...FONDOS,id:'lsitC',n:'L-sit',sub:'Paralelas · piernas estiradas al frente',P:['core','flexores'],Sx:['triceps','delt_ant'],keys:lsitK(PP('lhf',80),PP('lkn',4),'Piernas estiradas al frente y aguanta'),
  legs:q=>both(s=>({fk:{hf:q.hf,kn:q.kn,ha:3,af:30}})),rules:[R_.muneca,R_.info('Hombros abajo, lejos de las orejas')]}));
NX2.push(({...FONDOS,id:'lsitTuckC',n:'L-sit encogido',sub:'Paralelas · rodillas al pecho',P:['core','flexores'],Sx:['triceps','delt_ant'],keys:lsitK(PP('thf',95),PP('tkn',100),'Rodillas al pecho y aguanta'),
  legs:q=>both(s=>({fk:{hf:q.hf,kn:q.kn,ha:3,af:20}})),rules:[R_.muneca,R_.info('Hombros abajo, lejos de las orejas')]}));
/* rodillas a los codos colgado */
NX2.push(clone('hlrDom',{id:'k2eC',n:'Knees to elbows',sub:'Colgado · rodillas hasta los codos',
  keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},h:.3,lab:'Colgado, piernas abajo'},{q:{v:.612,zz:.03,rp:PP('krp',-14),tf:PP('ktf',-16),nf:-8,hf:PP('khf',125),kn:PP('kkn',105),c:1},d:1.2,h:.3,lab:'Rodillas arriba hasta los codos'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:4,kn:4,c:.1},d:1.5,lab:'Baja controlado'}],
  rules:[R_.muneca,R_.info('Encoge el abdomen y redondea la espalda arriba')]}));
/* paseo del granjero y de maleta: de pie, pasos cortos con peso a los lados */
const pasos=q=>({L:q.a<0?{fk:{hf:-q.a*PP('ghf',28),kn:-q.a*PP('gkn',48),ha:4,af:-q.a*8}}:flat(.13,.02,8,0,[.2,0,1]),R:q.a>0?{fk:{hf:q.a*PP('ghf',28),kn:q.a*PP('gkn',48),ha:4,af:q.a*8}}:flat(-.13,.02,-8,0,[-.2,0,1])});
const pasoK=lab=>[{q:{a:0,c:.4},h:.2,lab},{q:{a:1,c:1},d:.5,lab:'Pasos cortos'},{q:{a:0,c:.4},d:.4},{q:{a:-1,c:1},d:.5},{q:{a:0,c:.4},d:.4}];
NX2.push(clone('curl',{id:'granjeroC',n:'Paseo del granjero',sub:'Mancuernas pesadas a los lados · camina erguido',P:['antebrazo','trapecio','core'],Sx:['gluteo','cuad'],
  keys:pasoK('Pecho arriba, hombros atrás'),legs:pasos,arms:q=>both(s=>({fk:{sf:0,sa:PP('gsa',12),el:4,pr:0},grip:1})),
  rules:[R_.muneca,R_.info('No dejes que el peso te encorve')]}));
NX2.push(clone('curl',{id:'maletaC',n:'Paseo de maleta',sub:'Una mancuerna a un lado · el tronco no se inclina',P:['core','antebrazo'],Sx:['trapecio','gluteo'],
  keys:pasoK('Tronco derecho, no te inclines hacia el peso'),legs:pasos,arms:q=>({L:{fk:{sf:0,sa:PP('msa',10),el:12,pr:60}},R:{fk:{sf:0,sa:PP('gsa',12),el:4,pr:0},grip:1}}),
  eq:(q,c,x)=>[...dumbbell(x.arms[1].hf),FLOOR()],rules:[R_.muneca,R_.info('Aprieta el abdomen del lado contrario al peso')]}));
/* sentado en el suelo: los isquiones tocan el suelo */
const sitAdj=(q,c)=>[0,PP('sy',.03)-L2W(c.pelvis,[0,-.1,-.02])[1],0];
NX2.push({id:'russianC',grp:'c',n:'Giro ruso con balón',sub:'Sentado inclinado atrás · gira el tronco con el balón',P:['core'],Sx:['flexores'],cam:[0,.45,0],dist:2.8,yaw:-.8,
  base:{pel:[0,.15,0],rp:PP('rrp',-38),nf:10},keys:[{q:{tr:0,lr:0,c:.5},h:.2,lab:'Inclínate atrás con la espalda recta'},{q:{tr:PP('rtr',32),lr:8,c:1},d:.7,h:.15,lab:'Gira hacia un lado'},{q:{tr:0,lr:0,c:.5},d:.5},{q:{tr:-PP('rtr',32),lr:-8,c:1},d:.7,h:.15,lab:'Gira hacia el otro'},{q:{tr:0,lr:0,c:.5},d:.5}],
  adjust:sitAdj,legs:()=>both(s=>flat(s*.14,PP('rfz',.5),s*6,0,[s*.3,1,.3])),
  arms:(q,c,x)=>{const B=L2W(c.thorax,[0,PP('bh',.1),PP('bz',.36)]);x.ball=B;return both(s=>{const G=L2W(c.thorax,[s*PP('bw',.13),PP('bh',.1),PP('bz',.36)]);return {ik:{G,h:nrm(sub(L2W(c.thorax,[0,.1,.7]),L2W(c.thorax,[0,.1,.36]))),n:nrm(sub(B,G)),pole:[s,-.6,0]}}})},
  eq:(q,c,x)=>[cap(x.ball,x.ball,.1,'el balón',{col:PLATE}),FLOOR()],sup:['pelvis','foot','lumbar','thigh'],
  rules:[R_.info('Gira desde el tronco, no solo los brazos'),R_.info('Pecho arriba, espalda recta')],mob:['columna','cadera']});
NX2.push({id:'vsitC',grp:'c',n:'V-sit',sub:'Sentado · piernas y tronco forman una V',P:['core','flexores'],Sx:['cuad'],cam:[0,.45,0],dist:2.8,yaw:-1.2,
  base:{pel:[0,.15,0],rp:PP('vrp',-42),nf:8},keys:[{q:{l:0,c:.4},h:.3,lab:'Sentado, rodillas dobladas'},{q:{l:1,c:1},d:1.2,h:1.2,lab:'Estira las piernas arriba y aguanta'},{q:{l:0,c:.4},d:1}],
  adjust:sitAdj,legs:q=>both(s=>({fk:{hf:lerp(PP('v0hf',95),PP('vhf',100),q.l),kn:lerp(PP('v0kn',60),4,q.l),ha:3,af:25}})),
  arms:q=>both(s=>({fk:{sf:lerp(40,PP('vsf',75),q.l),sa:10,el:6,pr:0}})),
  eq:()=>[FLOOR()],sup:['pelvis','lumbar'],rules:[R_.info('Espalda recta, pecho arriba')],mob:['cadera']});
/* hiperextensiones a 45°: tobillos fijos bajo el rodillo, la cadera hace bisagra */
NX2.push({id:'hiperextC',grp:'f',n:'Hiperextensiones a 45°',sub:'Banco romano · bisagra de cadera',P:['lumbar','gluteo'],Sx:['isquios'],cam:[0,.85,0],dist:3.3,yaw:-1.25,
  base:{pel:[0,.95,0],nf:-10},keys:[{q:{d:0,rp:PP('hrp',45),c:.2},h:.3,lab:'Cuerpo en línea con las piernas'},{q:{d:1,rp:PP('hrp',45)+PP('hdel',62),c:1},d:1.5,h:.3,lab:'Baja doblando la cadera, espalda recta'},{q:{d:0,rp:PP('hrp',45),c:.2},d:1.3,lab:'Sube apretando glúteos'}],
  adjust:(q,c,x)=>{const ex=x.ex,ls=ex.legs(q,c,x,ex),L=solveLeg(1,ls.L,c),R=solveLeg(-1,ls.R,c),t=mid(L.A,R.A),A0=[0,PP('hay',.3),PP('haz',-.62)];return sub(A0,t)},
  legs:q=>both(s=>({fk:{hf:q.d*PP('hdel',62),kn:2,ha:2,af:PP('haf',25)}})),
  arms:()=>both(s=>({fk:{sf:PP('hsf',35),sa:25,el:PP('hel',125),pr:70}})),
  eq:(q,c,x)=>{const th=x.legs.map(l=>l.th),p1=mid(L2W(th[0],[0,-.1,PP('poz',.15)]),L2W(th[1],[0,-.1,PP('poz',.15)])),p2=mid(L2W(th[0],[0,-.33,PP('poz',.15)]),L2W(th[1],[0,-.33,PP('poz',.15)])),
    sh=x.legs.map(l=>l.sh),r=mid(L2W(sh[0],[0,-SN+.06,PP('roz',-.09)]),L2W(sh[1],[0,-SN+.06,PP('roz',-.09)]));
    return [cap(add(p1,[-.2,0,0]),add(p1,[.2,0,0]),.065,'el cojín',{col:PAD}),cap(add(p2,[-.2,0,0]),add(p2,[.2,0,0]),.065,'el cojín',{col:PAD}),cap(add(r,[-.18,0,0]),add(r,[.18,0,0]),.04,'el rodillo',{col:PAD}),
      cap([0,0,p2[2]],p2,.03,'el soporte',{col:PAINT}),cap([0,0,r[2]],r,.03,'el soporte',{col:PAINT}),FLOOR()]},sup:['thigh','shin','foot'],
  rules:[R_.espalda,R_.info('Arriba no pases de la línea del cuerpo')],mob:['cadera','columna']});
EXS.push(...NX2);

/* ================= cuerpo sólido: cápsulas continuas + músculos encima ================= */
const BASE={thigh:[.074,.052],shin:[.05,.034],arm:[.047,.037],fore:[.037,.027]};
const DIRS=(()=>{const d=[];for(let i=0;i<=6;i++){const th=i/6*Math.PI;const n=i===0||i===6?1:10;for(let j=0;j<n;j++){const ph=j/n*2*Math.PI;d.push([Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph)])}}return d})();
function bodyShapes(x,cur){const P=new Set(cur.P||[]),Sx=new Set(cur.Sx||[]),St=new Set(cur.St||[]),out=[],c=x.c;
  const tagOf=(mu,sd)=>!mu?'':(P.has(mu)||P.has(mu+':'+sd))?'P':(Sx.has(mu)||Sx.has(mu+':'+sd))?'S':(St.has(mu)||St.has(mu+':'+sd))?'T':'';
  const ell=(key,f,mir,side,skipBase)=>{PARTS[key].forEach(([mu,px,py,pz,sx,sy,sz],i)=>{if(skipBase&&!mu)return;if(key==='neck'&&i===0)return;const reps=(mir===0&&px!==0)?[1,-1]:[mir||1];for(const s of reps){const sd=mir?side:(px===0?'':(s>0?'L':'R')),tag=tagOf(mu,sd),k=tag==='P'?1+.1*x.q.c:tag==='S'?1+.04*x.q.c:1;
      out.push({k:'e',o:L2W(f,[s*px,py,pz]),x:f.x,y:f.y,z:f.z,s:[sx*k,sy,sz*k],mu,tag,g:GRP[key],side:sd})}})};
  const cap2=(a,b,r0,r1,g,side)=>out.push({k:'t',a,b,r0,r1,g,side,mu:null,tag:''});
  ell('pelvis',c.pelvis,0,'');ell('lumbar',c.lumbar,0,'');ell('thorax',c.thorax,0,'');ell('neck',c.neck,0,'');
  cap2(L2W(c.thorax,[0,.25,-.01]),L2W(c.neck,[0,.085,.005]),.052,.045,'head','');
  for(const r of x.arms){const sd=r.s>0?'L':'R';cap2(L2W(c.thorax,[r.s*.07,.22,-.015]),r.S,.06,.05,'thorax',sd);
    cap2(r.S,r.E,...BASE.arm,'arm',sd);cap2(r.E,r.W,...BASE.fore,'fore',sd);ell('arm',r.ua,r.s,sd,1);ell('fore',r.fo,r.s,sd,1);ell(r.grip?'handG':'handO',r.hf,r.s,sd)}
  for(const l of x.legs){const sd=l.s>0?'L':'R';cap2(l.H,l.K,...BASE.thigh,'thigh',sd);cap2(l.K,l.A,...BASE.shin,'shin',sd);ell('thigh',l.th,l.s,sd,1);ell('shin',l.sh,l.s,sd,1);ell('foot',l.ft,l.s,sd)}
  return out}
function shIn(e,p){if(e.k==='t'){const ab=sub(e.b,e.a),t=clamp(dot(sub(p,e.a),ab)/(dot(ab,ab)||1e-9),0,1);return lerp(e.r0,e.r1,t)-len(sub(p,add(e.a,mS(ab,t))))}
  const d=sub(p,e.o),q=[dot(d,e.x)/e.s[0],dot(d,e.y)/e.s[1],dot(d,e.z)/e.s[2]],r=len(q);if(r<1e-6)return Math.min(...e.s);const u=mS(q,1/r);return (1-r)*len([u[0]*e.s[0],u[1]*e.s[1],u[2]*e.s[2]])}
function shPts(e){if(e._p)return e._p;const o=[];
  if(e.k==='e'){for(const d of DIRS)o.push(add(e.o,add(add(mS(e.x,d[0]*e.s[0]),mS(e.y,d[1]*e.s[1])),mS(e.z,d[2]*e.s[2]))))}
  else{const ax=nrm(sub(e.b,e.a));let u=perp([0,1,0],ax);if(len(u)<.1)u=perp([1,0,0],ax);u=nrm(u);const w=cross(ax,u);
    for(let i=0;i<=4;i++){const t=i/4,c=mixv(e.a,e.b,t),r=lerp(e.r0,e.r1,t);for(let j=0;j<8;j++){const a=j/8*2*Math.PI;o.push(add(c,add(mS(u,Math.cos(a)*r),mS(w,Math.sin(a)*r))))}}
    o.push(sub(e.a,mS(ax,e.r0)),add(e.b,mS(ax,e.r1)))}
  return e._p=o}
const shBound=e=>e.k==='e'?[e.o,Math.max(...e.s)]:[mid(e.a,e.b),len(sub(e.b,e.a))/2+Math.max(e.r0,e.r1)];
/* ================= choques: el fierro no se atraviesa ================= */
function primIn(p,P){if(P.k==='box'){const d=sub(p,P.c);return Math.min(P.h[0]-Math.abs(d[0]),P.h[1]-Math.abs(d[1]),P.h[2]-Math.abs(d[2]))}
  if(P.k==='disc'){const d=sub(p,P.c),al=dot(d,P.ax),rad=len(perp(d,P.ax));return Math.min(P.t-Math.abs(al),P.R-rad)}
  return P.r-segD(p,P.a,P.b)}
function primPts(P){if(P._pts)return P._pts;const o=[];if(P.k==='cap'){for(let i=0;i<=10;i++)o.push([mixv(P.a,P.b,i/10),P.r])}
  else if(P.k==='disc'){let u=perp([0,1,0],P.ax);if(len(u)<.1)u=perp([1,0,0],P.ax);u=nrm(u);const w=cross(P.ax,u);for(const rr of[0,.5,1])for(let j=0;j<12;j++){const t=j/12*2*Math.PI,p=add(P.c,add(mS(u,Math.cos(t)*P.R*rr),mS(w,Math.sin(t)*P.R*rr)));for(const s of[-1,1])o.push([add(p,mS(P.ax,s*P.t)),0])}}
  else{for(const sx of[-1,-.5,0,.5,1])for(const sy of[-1,-.5,0,.5,1])for(const sz of[-1,-.5,0,.5,1]){if(Math.abs(sx)<1&&Math.abs(sy)<1&&Math.abs(sz)<1)continue;o.push([add(P.c,[sx*P.h[0],sy*P.h[1],sz*P.h[2]]),0])}}
  return P._pts=o}
function bound(P){if(P._b)return P._b;if(P.k==='cap')return P._b=[mid(P.a,P.b),len(sub(P.b,P.a))/2+P.r];if(P.k==='disc')return P._b=[P.c,Math.hypot(P.R,P.t)];return P._b=[P.c,len(P.h)]}
function collide(x,shapes,sup){const res=[];for(const P of x.prims){const [bc,br]=bound(P);
  for(const e of shapes){if(P.grip&&e.g==='hand')continue;if(P.cable&&(e.g==='hand'||e.g==='fore'||e.g==='arm'))continue;if(P.strap&&(e.g==='shin'||e.g==='foot'))continue;if(P.soft&&(e.g==='hand'||e.g==='fore'))continue;
    const [ec,er]=shBound(e);if(len(sub(ec,bc))>br+er)continue;
    let pen=-1;for(const p of shPts(e)){const v=primIn(p,P);if(v>pen)pen=v}
    for(const [p,r] of primPts(P)){const v=shIn(e,p)+r;if(v>pen)pen=v}
    const supp=(P.sup||[]).includes(e.g)||(P.name==='el suelo'&&sup.includes(e.g)),tol=supp?.03:P.cable?(e.g==='head'?.004:.015):.008;
    if(pen>tol)res.push({pen,name:P.name,part:GN[e.g]+(e.side==='L'?' izquierdo':e.side==='R'?' derecho':''),g:e.g})}}
  return res}
/* ================= verificación de todo el recorrido (72 posiciones) ================= */
function prep(ex){keysOf(ex);if(ex.init&&!ex._init){ex.init(chain({...ex._K[0]}),ex);ex._init=1}return ex}
function verify(ex){prep(ex);const N=72,out={hits:{},gap:0,rom:{},rules:ex.rules.map(()=>({ok:0,no:0}))};ex._L0=[];
  const pre=[];for(let i=0;i<N;i++){const x=solve(ex,qAt(ex,i/N*ex._dur).q);pre.push(x);(x.cab||[]).forEach((cb,j)=>{const l=len(sub(cb[1],cb[0]));ex._L0[j]=Math.min(ex._L0[j]??9,l)})}
  for(const x of pre){x.prims=ex.eq(x.q,x.c,x,ex);
    for(const h of collide(x,bodyShapes(x,ex),ex.sup||[])){const k=h.part+'|'+h.name;out.hits[k]=Math.max(out.hits[k]||0,h.pen)}
    out.gap=Math.max(out.gap,...x.legs.map(l=>l.gap),...x.arms.map(r=>r.gap));
    const a=x.a,chk=(n,v,r)=>{if(v<r[0]-2||v>r[1]+2)out.rom[n]=Math.round(v)};
    for(const s of['L','R']){chk('rodilla',a['knee'+s],ROM.rodilla);chk('codo',a['elb'+s],ROM.codo);chk('cadera',a['hipF'+s],ROM.caderaF);chk('hombro',a['sh'+s],ROM.hombro);chk('muñeca',a['wf'+s],ROM.munecaF);chk('tobillo',a['ank'+s],ROM.tobillo)}
    chk('lumbar',a.lf,ROM.lumbarF);chk('cuello (giro)',a.nr,ROM.cuelloR);chk('cuello (lado)',a.nl,ROM.cuelloL);chk('cuello',a.nf,ROM.cuelloF);
    ex.rules.forEach((r,i)=>{if(r.info)return;const v=r.f(a,x);if(v===true)out.rules[i].ok++;else if(v===false)out.rules[i].no++})}
  out.ok=!Object.keys(out.hits).length&&out.gap<=.012&&!Object.keys(out.rom).length&&out.rules.every(r=>r.no===0);
  return ex._V=out}

/* ================= movilidad: cuánto rango usa cada articulación ================= */
const MOB={
 rodilla:{n:'Rodilla',v:a=>Math.max(a.kneeL,a.kneeR),r:v=>v/ROM.rodilla[1],t:v=>`flexión ${Math.round(v)}° de ${ROM.rodilla[1]}°`},
 codo:{n:'Codo',v:a=>Math.max(a.elbL,a.elbR),r:v=>v/ROM.codo[1],t:v=>`flexión ${Math.round(v)}° de ${ROM.codo[1]}°`},
 hombro:{n:'Hombro',v:a=>Math.max(a.shL,a.shR),r:v=>v/180,t:v=>`brazo a ${Math.round(v)}° de 180°`},
 cadera:{n:'Cadera',v:a=>Math.abs(a.hipFL)>Math.abs(a.hipFR)?a.hipFL:a.hipFR,r:v=>v>=0?v/ROM.caderaF[1]:-v/-ROM.caderaF[0],t:v=>v>=0?`flexión ${Math.round(v)}° de ${ROM.caderaF[1]}°`:`extensión ${Math.round(-v)}° de 30°`},
 tobillo:{n:'Tobillo',v:a=>Math.max(a.ankL,a.ankR),r:v=>v>=0?v/ROM.tobillo[1]:-v/50,t:v=>v>=0?`rodilla adelante ${Math.round(v)}° de ${ROM.tobillo[1]}°`:`punta ${Math.round(-v)}° de 50°`},
 muneca:{n:'Muñeca',v:a=>Math.abs(a.wfL)>=Math.abs(a.wfR)?a.wfL:a.wfR,r:v=>v>=0?v/80:-v/88,t:v=>v>=0?`flexión ${Math.round(v)}° de 80°`:`extensión ${Math.round(-v)}° de 88°`},
 columna:{n:'Columna',v:a=>a.spine,r:v=>v>=0?v/90:-v/55,t:v=>v>=0?`redondeo ${Math.round(v)}° de 90°`:`extensión ${Math.round(-v)}° de 55°`},
 cuello:{n:'Cuello',v:a=>{const c=[[Math.abs(a.nr)/80,'giro',a.nr],[Math.abs(a.nl)/45,'inclinación',a.nl],[a.nf>=0?a.nf/50:-a.nf/60,a.nf>=0?'flexión':'extensión',a.nf]].sort((p,q)=>q[0]-p[0])[0];return c},r:v=>v[0],t:v=>`${v[1]} ${Math.round(Math.abs(v[2]))}°`}
};
const rcol=r=>r<.6?[.17,.83,.54]:r<.9?[1,.69,.13]:[1,.35,.35];
/* ================= textos para la interfaz ================= */
const esc3=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rulesHtml(cur,X){const a=X.a,V=cur._V;return cur.rules.map((r,i)=>{if(r.info)return `<li class="in"><i>•</i><span>${esc3(r.t)}</span><small>consejo</small></li>`;const v=r.f(a,X),vr=V&&V.rules[i],all=vr?(vr.no===0?'✓ todo el recorrido':`✗ falla en ${Math.round(vr.no/(vr.ok+vr.no)*100)}%`):'';
  return `<li class="${v===false?'no':'ok'}"><i>${v===false?'✗':v===null?'–':'✓'}</i><span>${esc3(r.t)}</span><small>${esc3(all)}</small></li>`}).join('')}
function mobHtml(cur,X){const a=X.a;return cur.mob.map(k=>{const m=MOB[k],v=m.v(a),r=clamp(m.r(v),0,1.2),c=rcol(r).map(x=>Math.round(x*255)).join(',');return `<div><b>${m.n}</b> <span>· ${esc3(m.t(v))}</span><div class="bar"><i style="width:${Math.min(100,r*100)}%;background:rgb(${c})"></i></div></div>`}).join('')}
function verHtml(V){const hits=Object.entries(V.hits).sort((a,b)=>b[1]-a[1]),rom=Object.entries(V.rom);let h='';
  h+=hits.length?`<div class="bad">✗ ${hits.slice(0,3).map(([k,p])=>{const [part,name]=k.split('|');return `${esc3(name)} toca ${esc3(part)} (${Math.round(p*100)} cm)`}).join('<br>')}</div>`:'<div><b>✓</b> Ningún fierro atraviesa el cuerpo en 72 posiciones</div>';
  h+=V.gap>.012?`<div class="bad">✗ Las manos o los pies se separan ${Math.round(V.gap*100)} cm de su apoyo</div>`:'<div><b>✓</b> Manos y pies firmes en la barra, la máquina o el suelo</div>';
  h+=rom.length?`<div class="bad">✗ Fuera de rango: ${rom.map(([k,v])=>esc3(k)+' '+v+'°').join(', ')}</div>`:'<div><b>✓</b> Todas las articulaciones dentro de su rango normal</div>';return h}
function legHtml(e){const li=(m,c,lab)=>`<div class="mu ${c}"><i></i>${esc3(MN[m.split(':')[0]]+(m.endsWith(':R')?' derecho':m.endsWith(':L')?' izquierdo':''))}<small>${lab}</small></div>`;
  return (e.P||[]).map(m=>li(m,'p','Principal')).join('')+(e.Sx||[]).map(m=>li(m,'s','Ayuda')).join('')+(e.St||[]).map(m=>li(m,'t','Se estira')).join('')}

/* ================= visor WebGL ================= */
function viewer(cv,hooks={}){const gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:!!hooks.keep});if(!gl)return null;
  const shd=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const pg=gl.createProgram();
  gl.attachShader(pg,shd(gl.VERTEX_SHADER,`#version 300 es
in vec3 p;in vec3 n;uniform mat4 M,VP;uniform vec3 tap;out vec3 vn,vw;
void main(){vec3 q=p,nn=n;if(tap.z>0.){float k=mix(tap.x,tap.y,(p.x+1.)*.5);q=vec3(p.x*tap.z,p.yz*k);if(abs(n.x)<.5)nn=normalize(vec3((tap.x-tap.y)/(2.*tap.z),n.yz));}
vec4 w=M*vec4(q,1.);vw=w.xyz;vn=normalize(transpose(inverse(mat3(M)))*nn);gl_Position=VP*w;}`));
  gl.attachShader(pg,shd(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec3 vn,vw;uniform vec3 col,eye,hot;uniform float glow,alpha,metal;out vec4 o;
void main(){vec3 N=normalize(vn),V=normalize(eye-vw);if(dot(N,V)<0.)N=-N;
 vec3 L=normalize(vec3(.45,.95,.6)),L2=normalize(vec3(-.6,.3,-.7));
 float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.)*.35,sp=pow(max(dot(reflect(-L,N),V),0.),mix(24.,60.,metal))*mix(.22,.9,metal);
 float rim=pow(1.-max(dot(N,V),0.),2.2);
 vec3 c=col*(.24+.72*d+d2)+sp+rim*vec3(.25,.35,.55)*.5;
 c+=hot*glow*(.55+.9*rim)+hot*glow*glow*.35;
 o=vec4(pow(c,vec3(.92)),alpha);}`));
  gl.bindAttribLocation(pg,0,'p');gl.bindAttribLocation(pg,1,'n');gl.linkProgram(pg);gl.useProgram(pg);
  const U=n=>gl.getUniformLocation(pg,n),uM=U('M'),uVP=U('VP'),uC=U('col'),uE=U('eye'),uH=U('hot'),uG=U('glow'),uA=U('alpha'),uMt=U('metal'),uT=U('tap');
  function mesh(pos,nor,idx){const v=gl.createVertexArray();gl.bindVertexArray(v);
    for(const [a,d] of [[0,pos],[1,nor]]){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0)}
    const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);return {v,n:idx.length}}
  const SPH=(()=>{const P=[],N=[],X=[],a=24,b=16;for(let i=0;i<=b;i++){const th=i/b*Math.PI;for(let j=0;j<=a;j++){const ph=j/a*2*Math.PI,x=Math.sin(th)*Math.cos(ph),y=Math.cos(th),z=Math.sin(th)*Math.sin(ph);P.push(x,y,z);N.push(x,y,z)}}
    for(let i=0;i<b;i++)for(let j=0;j<a;j++){const p=i*(a+1)+j,q=p+a+1;X.push(p,q,p+1,q,q+1,p+1)}return mesh(P,N,X)})();
  const CYL=(()=>{const P=[],N=[],X=[],a=22;for(let j=0;j<=a;j++){const t=j/a*2*Math.PI,y=Math.cos(t),z=Math.sin(t);P.push(-1,y,z,1,y,z);N.push(0,y,z,0,y,z)}
    for(let j=0;j<a;j++){const p=j*2;X.push(p,p+1,p+2,p+1,p+3,p+2)}
    for(const s of[-1,1]){const c=P.length/3;P.push(s,0,0);N.push(s,0,0);for(let j=0;j<=a;j++){const t=j/a*2*Math.PI;P.push(s,Math.cos(t),Math.sin(t));N.push(s,0,0)}for(let j=0;j<a;j++)X.push(c,c+1+j,c+2+j)}return mesh(P,N,X)})();
  const BOX=(()=>{const P=[],N=[],X=[];for(const n of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const u=n[0]?[0,1,0]:[1,0,0],w=cross(n,u),c=P.length/3;
    for(const [s,t] of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(n[0]+u[0]*s+w[0]*t,n[1]+u[1]*s+w[1]*t,n[2]+u[2]*s+w[2]*t);N.push(...n)}X.push(c,c+1,c+2,c,c+2,c+3)}return mesh(P,N,X)})();
  function draw(M,m,col,glow=0,hot=[0,0,0],alpha=1,metal=0,tap=[0,0,0]){gl.uniformMatrix4fv(uM,false,M);gl.uniform3fv(uC,col);gl.uniform1f(uG,glow);gl.uniform3fv(uH,hot);gl.uniform1f(uA,alpha);gl.uniform1f(uMt,metal);gl.uniform3fv(uT,tap);gl.bindVertexArray(m.v);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}
  function rot(a,b){const d=sub(b,a),l=len(d)||1e-6,x=mS(d,1/l);let y=Math.abs(x[1])<.9?[0,1,0]:[1,0,0];const z=nrm(cross(x,y));y=cross(z,x);const c=mid(a,b);return [toM({o:c,x,y,z}),l/2]}
  const segM=(a,b,r)=>{const [m,h]=rot(a,b);return mul(m,S(h,r,r))};
  const S_={cur:null,time:0,play:true,speed:1,yaw:-.75,pit:.18,back:false,xray:false,joints:true,drag:null,last:performance.now(),idle:0,uiT:0,X:null,on:false};
  function scene(V,now,w,h,pw,ph){const cur=V.cur,{q,lab}=qAt(cur,V.time),X=solve(cur,q);
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    const Y=V.yaw+(V.back?Math.PI:0),tg=cur.cam,dist=(cur.dist||3.4)*(V.zoom||hooks.zoom||1),pit=V.pit,eye=[tg[0]+Math.sin(Y)*Math.cos(pit)*dist,tg[1]+Math.sin(pit)*dist,tg[2]+Math.cos(Y)*Math.cos(pit)*dist];
    gl.uniformMatrix4fv(uVP,false,mul(persp(.62,w/h,.05,40),look(eye,tg)));gl.uniform3fv(uE,eye);
    draw(C(T(0,-.01,0),S(2.4,.01,2.4)),SPH,[.07,.085,.11]);
    const pv=X.c.pelvis.o;draw(C(T(pv[0],.003,pv[2]),S(.4,.004,.32)),SPH,[.03,.035,.045]);
    for(const P of X.prims){if(P.hide)continue;const col=P.col||STEEL,mt=P.metal?1:0;if(P.k==='box')draw(C(T(...P.c),S(...P.h)),BOX,col,0,[0,0,0],1,mt);else if(P.k==='disc')draw(segM(sub(P.c,mS(P.ax,P.t)),add(P.c,mS(P.ax,P.t)),P.R),CYL,col,0,[0,0,0],1,mt);else draw(segM(P.a,P.b,P.r),CYL,col,0,[0,0,0],1,mt)}
    const pulse=.82+.18*Math.sin(now/140),shapes=bodyShapes(X,cur),c=X.q.c;
    const skinDraw=(e,col,al)=>{if(e.k==='t'){const [m,hl]=rot(e.a,e.b);draw(m,CYL,col,0,[0,0,0],al,0,[e.r0,e.r1,hl]);draw(C(T(...e.a),S(e.r0,e.r0,e.r0)),SPH,col,0,[0,0,0],al);draw(C(T(...e.b),S(e.r1,e.r1,e.r1)),SPH,col,0,[0,0,0],al)}else draw(mul(toM(e),S(...e.s)),SPH,col,0,[0,0,0],al)};
    for(const e of shapes){if(e.mu){const t=e.tag,glow=t==='P'?(.35+.65*c)*pulse:t==='S'?(.18+.32*c):t==='T'?(.25+.75*c)*pulse:0;draw(mul(toM(e),S(...e.s)),SPH,t?[.3,.2,.2]:MUS,glow,t?HOT[t]:[0,0,0])}else if(!V.xray)skinDraw(e,e.col||SKIN,1)}
    if(V.xray){gl.depthMask(false);for(const e of shapes)if(!e.mu)skinDraw(e,[.3,.4,.55],.16);gl.depthMask(true)}
    if(V.joints){const a=X.a,jr=(n,s)=>{const m=MOB[n];if(n==='cuello'||!s)return m.r(m.v(a));const sd=s>0?'L':'R';return m.r({rodilla:a['knee'+sd],codo:a['elb'+sd],hombro:a['sh'+sd],cadera:a['hipF'+sd],tobillo:a['ank'+sd],muneca:a['wf'+sd]}[n])};
      gl.disable(gl.DEPTH_TEST);const dt2=(p,r)=>draw(C(T(...p),S(.021,.021,.021)),SPH,rcol(r),.5,rcol(r),.95);
      dt2(L2W(X.c.thorax,[0,.31,0]),jr('cuello'));dt2(X.c.lumbar.o,jr('columna'));dt2(X.c.thorax.o,jr('columna'));
      for(const r of X.arms){dt2(r.S,jr('hombro',r.s));dt2(r.E,jr('codo',r.s));dt2(r.W,jr('muneca',r.s))}
      for(const l of X.legs){dt2(l.H,jr('cadera',l.s));dt2(l.K,jr('rodilla',l.s));dt2(l.A,jr('tobillo',l.s))}gl.enable(gl.DEPTH_TEST)}
    return {lab,X}}
  function frame(now){if(!S_.on)return;const dt=Math.min(.05,(now-S_.last)/1000);S_.last=now;if(S_.play)S_.time+=dt*S_.speed;
    if(!S_.drag){S_.idle+=dt;if(S_.idle>3)S_.yaw+=dt*.15}
    const w=cv.clientWidth||1,h=cv.clientHeight||1,dpr=Math.min(2,devicePixelRatio||1),r=scene(S_,now,w,h,Math.round(w*dpr),Math.round(h*dpr));S_.X=r.X;
    if(now-S_.uiT>120){S_.uiT=now;hooks.frame&&hooks.frame(r.lab,r.X,S_.cur)}
    requestAnimationFrame(frame)}
  cv.addEventListener('pointerdown',e=>{S_.drag=[e.clientX,e.clientY,S_.yaw,S_.pit];S_.idle=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',e=>{const d=S_.drag;if(!d)return;S_.yaw=d[2]-(e.clientX-d[0])*.01;S_.pit=clamp(d[3]+(e.clientY-d[1])*.006,-.2,1.1)});
  const up=()=>{S_.drag=null;S_.idle=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  return {S:S_,pick(ex){prep(ex);if(!ex._V)verify(ex);S_.cur=ex;S_.time=0;S_.yaw=ex.yaw??-.75;S_.pit=.18;S_.idle=0},
    start(){if(S_.on)return;S_.on=true;S_.last=performance.now();requestAnimationFrame(frame)},stop(){S_.on=false},
    seek(t){prep(S_.cur);S_.time=t*S_.cur._dur;S_.play=false;S_.idle=-1e9},
    /* dibuja un ejercicio en este lienzo (para las tarjetas) y devuelve la fase */
    renderAt(V,w,h,pw,ph){prep(V.cur);return scene({pit:.18,back:false,xray:false,joints:false,...V},performance.now(),w,h,pw,ph).lab},canvas:cv}}


/* ===== figuras de YUNQUE Kine (kine/figuras3d.js) ===== */
/* Figuras 3D propias de YUNQUE Kine.
   Se insertan dentro del motor Y3D de app/js/maquinas.js al armar (kine/armar.py), así que
   usan sus mismos ayudantes (flat, flatH, palm, grip, box, cap, both, REST, FLOOR, L2W, solveLeg…).
   Cada figura tiene que pasar verify(): sin choques, sin estirones y dentro del rango de cada articulación,
   y además sus reglas de técnica tienen que cumplirse en todo el recorrido (las revisa armar.py).
   Técnica según los protocolos de referencia:
   · Alfredson H. et al. 1998 (excéntrico de Aquiles: baja solo con el pie afectado, sube con el sano; rodilla estirada y doblada).
   · Purdam C. et al. 2004 (sentadilla declinada a 25°: baja con la pierna afectada, sube con las dos, tronco erguido).
   · Rotación externa a 90°: brazo en el plano de la escápula (unos 30° adelante), codo a la altura del hombro y en 90°.
   · Arco corto: rollo bajo la rodilla, extensión completa con el pie hacia uno, el muslo no se despega. */
const BANDA=[.16,.62,.56],ESPUMA=[.2,.5,.47];
const ang=(u,v)=>Math.acos(clamp(dot(nrm(u),nrm(v)),-1,1))*DG;
const KINE3D=[
/* rod09 · arco corto de cuádriceps */
{id:'kArcoCorto',grp:'k',n:'Arco corto de cuádriceps',sub:'Acostado · rollo bajo la rodilla',P:['cuad:R'],Sx:[],cam:[0,.3,.1],dist:4.6,yaw:-1.25,
  base:{pel:[0,.12,0],rp:-90,nf:10},
  keys:[{q:{kn:33,af:-2,c:.15},h:.6,lab:'Rodilla sobre el rollo, talón apoyado'},
        {q:{kn:0,af:16,c:1},d:1.5,h:2,lab:'Estira entera la rodilla, pie hacia ti · 2 s'},
        {q:{kn:33,af:-2,c:.15},d:2.4,lab:'Baja lento sin despegar el muslo del rollo'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:(q,c)=>{const H=c.H(1);return {L:flat(.13,H[2]+.5,0,0,[.15,1,0]),R:{fk:{hf:13,kn:q.kn,ha:1,af:q.af}}}},
  arms:()=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),
  eq:(q,c,x)=>{const K=x.legs[1].K;return [cap([K[0]-.13,.078,K[2]],[K[0]+.13,.078,K[2]],.078,'el rollo',{sup:['thigh','shin'],col:ESPUMA}),FLOOR()]},
  sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Rodilla estirada entera arriba',f:(a,x)=>x.q.c<.97?null:a.kneeR<=2},
         {t:'Punta del pie hacia ti arriba',f:(a,x)=>x.q.c<.97?null:a.ankR>=12},
         {t:'El muslo no se mueve del rollo',f:a=>Math.abs(a.hipFR-13)<=1.5},
         {t:'La otra pierna doblada, pie apoyado',f:a=>a.kneeL>=70},
         R_.info('Aprieta el muslo arriba 2 s y baja en 2–3 s, sin dolor')],mob:['rodilla','tobillo']},

/* rod14 · sentadilla declinada a una pierna (Purdam): baja en 3 s con la afectada, apoya la otra y sube con las dos */
{id:'kDeclinada',grp:'k',n:'Sentadilla declinada',sub:'Tabla a 25° · baja con una pierna, sube con las dos',P:['cuad:R'],Sx:['gluteo:R'],cam:[0,.95,.05],dist:3.8,yaw:-1.3,
  base:{},keys:[{q:{d:0,lk:1,c:.25},h:.6,lab:'De pie en la pierna afectada, la otra en el aire'},
                {q:{d:1,lk:1,c:1},d:3,h:.3,lab:'Baja en 3 s hasta 60–70° de rodilla'},
                {q:{d:1,lk:0,c:.5},d:.7,lab:'Apoya la otra pierna en la tabla'},
                {q:{d:0,lk:0,c:.3},d:1.3,lab:'Sube con las dos piernas'},
                {q:{d:0,lk:1,c:.25},d:.7,lab:'Pasa el peso a la pierna afectada'}],
  pre:q=>{const d=q.d,al=lerp(1,30,d);q.kn=lerp(2,70,d);q.rp=lerp(1,8,d);q.hf=al+q.rp;q.af=q.kn-al-25;q.lf=lerp(0,3,d);q.tf=lerp(0,2,d);q.nf=-(q.rp+q.lf+q.tf)*.6;q.ha=-6*q.lk},
  adjust:(q,c)=>{const t=flatH(-.1,0,0,25,.08).ik.A,l=solveLeg(-1,{fk:{hf:q.hf,kn:q.kn,af:q.af,ha:q.ha}},c);return sub(t,l.A)},
  legs:(q,c)=>{const B=flatH(.1,0,0,25,.08,[0,.25,1]),H=c.H(1),up=4*q.lk*(1-q.lk),Lf=add(H,[0,-.5,-.42]);
    const A=add(mixv(B.ik.A,Lf,q.lk),[0,.12*up,-.05*up]),h=lerp(25,95,q.lk)*D,f=nrm([0,-Math.sin(h),Math.cos(h)]),u=nrm([0,Math.cos(h),Math.sin(h)]);
    return {L:{ik:{A,f,u,pole:[0,.2,1]}},R:{fk:{hf:q.hf,kn:q.kn,af:q.af,ha:q.ha}}}},
  arms:q=>both(s=>({fk:{sf:lerp(55,75,q.d),sa:10,el:14,pr:75}})),
  eq:()=>{const r=.034,a=25*D,dv=[0,-Math.sin(a),Math.cos(a)],nv=[0,Math.cos(a),Math.sin(a)],B=[0,.08,.13],P=[];
    for(let i=0;i<7;i++){const xi=-.27+i*.062,o=add([xi,0,0],sub(B,mS(nv,r)));P.push(cap(add(o,mS(dv,.11)),add(o,mS(dv,-.3)),r,'la tabla',{sup:['foot'],col:PAINT}))}
    for(const xe of[-.29,.15]){const f=add([xe,0,0],add(B,mS(dv,.11))),b=add([xe,0,0],add(B,mS(dv,-.3)));P.push(cap([xe,.02,f[2]],[xe,.02,b[2]],.02,'la base',{col:STEEL,metal:1}),cap([xe,.02,b[2]],[xe,b[1]-.03,b[2]],.02,'la base',{col:STEEL,metal:1}))}
    return [...P,FLOOR()]},
  sup:['foot'],
  rules:[{t:'Rodilla a 60–70° abajo',f:(a,x)=>x.q.c<.97?null:a.kneeR>=60&&a.kneeR<=72},
         {t:'Tronco casi vertical (15° o menos)',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=15},
         {t:'Rodilla sobre el pie, sin irse hacia adentro',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.045}},
         {t:'Cadera nivelada',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.015},
         {t:'Baja solo con la pierna afectada',f:(a,x)=>x.q.lk<.99?null:x.legs[0].A[1]>x.legs[1].A[1]+.15},
         R_.info('Molestia hasta 4/10 permitida si no empeora al día siguiente')],mob:['rodilla','tobillo']},

/* hom16 · rotación externa a 90° con banda */
{id:'kRotExt90',grp:'k',n:'Rotación externa a 90° con banda',sub:'Brazo 30° adelante · codo a la altura del hombro',P:['delt_post:R'],Sx:['esp_alta:R','trapecio:R'],cam:[-.35,1.12,.45],dist:3.9,yaw:.5,
  base:{pel:[0,.94,0]},keys:[{q:{u:0,c:.2},h:.5,lab:'Codo a la altura del hombro, antebrazo horizontal'},
                             {q:{u:1,c:1},d:2,h:.8,lab:'Gira hacia arriba hasta vertical · 2 s'},
                             {q:{u:0,c:.2},d:3,lab:'Baja en 3 s sin bajar el codo'}],
  legs:()=>({L:flat(.11,0,6,0,[0,0,1]),R:flat(-.11,0,-6,0,[0,0,1])}),
  arms:q=>({L:REST(1),R:{fk:{sa:90,sf:30,el:90,tw:lerp(0,90,q.u),pr:90},grip:1}}),
  eq:(q,c,x)=>{const r=x.arms[1],G=L2W(r.hf,[0,-.068,.014]),A=[-.72,1.02,1.25];
    return [cap(L2W(r.hf,[-.055,-.068,.014]),L2W(r.hf,[.055,-.068,.014]),.012,'la manilla',{grip:1,col:PAD}),cap([-.72,0,1.3],[-.72,1.9,1.3],.04,'el poste',{col:PAINT}),cap(A,[-.72,1.02,1.3],.02,'el ancla',{col:PAINT}),cap(G,A,.008,'la banda',{cable:1,col:BANDA}),FLOOR()]},
  sup:['foot'],
  rules:[{t:'Codo a la altura del hombro',f:(a,x)=>{const r=x.arms[1];return Math.abs(r.E[1]-r.S[1])<=.025}},
         {t:'Codo en 90°',f:a=>Math.abs(a.elbR-90)<=5},
         {t:'Brazo 30° adelante (plano de la escápula)',f:(a,x)=>{const r=x.arms[1],v=sub(r.E,r.S),h=Math.atan2(v[2],-v[0])*DG;return h>=22&&h<=38}},
         {t:'Gira hasta vertical, sin pasarse',f:(a,x)=>{const r=x.arms[1],v=nrm(sub(r.W,r.E));return Math.asin(clamp(v[1],-1,1))*DG<=92}},
         {t:'Tronco quieto y derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=3},
         R_.info('Hombro abajo y atrás, sin encogerlo hacia la oreja')],mob:['hombro']},

/* tob10 · excéntrico de Aquiles (Alfredson 1998): parte arriba sobre el pie afectado, baja en 3 s, sube con el sano */
...[[0,'kAlfredson','Rodilla estirada',.8695,32],[1,'kAlfredsonR','Rodilla doblada',.851,38]].map(([dob,id,vn,LL,HT])=>({
  id,grp:'k',n:'Excéntrico de Aquiles (Alfredson)',var:vn,sub:vn+' · baja en 3 s con el pie afectado',P:['gemelos:R'],Sx:[],cam:[0,1,.12],dist:3.9,yaw:-1.5,
  base:{},keys:[{q:{hl:HT,lk:1,c:.6},h:.5,lab:'Arriba, todo el peso en el pie afectado'},
                {q:{hl:-22,lk:1,c:1},d:3,h:.3,lab:'Baja el talón en 3 s, bajo el escalón'},
                {q:{hl:-22,lk:0,c:.3},d:.7,lab:'Apoya el pie sano'},
                {q:{hl:HT,lk:0,c:.2},d:1.2,lab:'Sube con el pie sano (el afectado no empuja)'},
                {q:{hl:HT,lk:1,c:.6},d:.7,lab:'Pasa el peso al pie afectado'}],
  adjust:(q,c)=>{const A=flatH(-.12,0,-4,q.hl,.1).ik.A,H=c.H(-1),z=A[2]+.035-(dob?.06:0),dx=H[0]-A[0],dz=z-A[2],tgt=A[1]+Math.sqrt(LL**2-dz*dz-dx*dx);return [-.05*q.lk-q.pel[0],tgt-H[1],z-H[2]]},
  legs:q=>{const L=flatH(.12,0,4,lerp(q.hl,40,q.lk),.1,[0,.1,1]);L.ik.A=add(L.ik.A,[0,.2*q.lk,-.15*q.lk]);return {L,R:flatH(-.12,0,-4,q.hl,.1,[0,.1,1])}},
  arms:()=>both(s=>grip([s*.22,1.2-(dob?.04:0),.45],[1,0,0],[0,-.2,1],[s*.6,-1,-.3])),
  eq:()=>[box([0,.05,.1],[.32,.05,.06],'el escalón',{sup:['foot'],col:PAINT}),cap([-.46,1.2-(dob?.04:0),.45],[.46,1.2-(dob?.04:0),.45],.018,'la baranda',{grip:1,col:STEEL,metal:1}),
    cap([-.46,0,.45],[-.46,1.2-(dob?.04:0),.45],.022,'el soporte',{col:STEEL,metal:1}),cap([.46,0,.45],[.46,1.2-(dob?.04:0),.45],.022,'el soporte',{col:STEEL,metal:1}),FLOOR()],
  sup:['foot'],
  rules:[dob?{t:'Rodilla doblada 20–30° todo el tiempo',f:a=>a.kneeR>=18&&a.kneeR<=32}:{t:'Rodilla estirada todo el tiempo',f:a=>a.kneeR<=5},
         {t:'Talón bajo el nivel del escalón abajo',f:(a,x)=>x.q.c<.97?null:a.ankR>=15},
         {t:'Arriba en punta completa',f:(a,x)=>x.q.hl<HT-.5?null:a.ankR<=(dob?-18:-25)},
         {t:'Baja solo con el pie afectado',f:(a,x)=>x.q.c<.9?null:x.legs[0].A[1]>x.legs[1].A[1]+.12},
         {t:'Cuerpo derecho, cadera sobre el pie',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=4&&Math.abs(x.c.pelvis.o[2]-x.legs[1].A[2])<=.1},
         R_.info('Molestia leve está permitida. 3 x 15 con rodilla estirada y 3 x 15 doblada, 2 veces al día')],mob:['tobillo','rodilla']})),
];

/* ===== Tanda 2 (12-dic): ejercicios que solo tenían fotos ===== */
const ESC=[.32,.33,.36];
/* hombro con banda, codo pegado al costado (hom07 externa / hom08 interna) */
const rotCostado=(id,n,sub,P,Sx,tw0,tw1,ax,labs)=>({id,grp:'k',n,sub,P,Sx,cam:[-.12,1.05,.25],dist:3.4,yaw:.35,
  base:{pel:[0,.94,0]},keys:[{q:{u:0,c:.2},h:.5,lab:labs[0]},{q:{u:1,c:1},d:2,h:.5,lab:labs[1]},{q:{u:0,c:.2},d:3,lab:labs[2]}],
  legs:()=>({L:flat(.11,0,6,0,[0,0,1]),R:flat(-.11,0,-6,0,[0,0,1])}),
  arms:q=>({L:REST(1),R:{fk:{sa:9,sf:0,el:90,tw:lerp(tw0,tw1,q.u),pr:90},grip:1}}),
  eq:(q,c,x)=>{const r=x.arms[1],G=L2W(r.hf,[0,-.068,.014]),A=[ax,r.E[1]+.02,.32],E=r.E;
    return [cap(L2W(r.hf,[-.055,-.068,.014]),L2W(r.hf,[.055,-.068,.014]),.012,'la manilla',{grip:1,col:PAD}),
      cap([E[0]+.065,E[1]+.045,E[2]-.07],[E[0]+.065,E[1]+.045,E[2]+.07],.03,'la toalla',{sup:['arm','fore','thorax','lumbar'],col:[.85,.85,.82]}),
      cap([ax,0,.38],[ax,1.9,.38],.035,'el marco',{col:PAINT}),cap(A,[ax,A[1],.38],.02,'el ancla',{col:PAINT}),cap(G,A,.008,'la banda',{cable:1,col:BANDA}),FLOOR()]},
  sup:['foot'],
  rules:[{t:'Codo pegado al costado (toalla)',f:a=>a.shR<=12},{t:'Codo en 90°',f:a=>Math.abs(a.elbR-90)<=6},
         {t:'Tronco sin girar',f:(a,x)=>Math.abs(Math.atan2(x.c.thorax.z[0],x.c.thorax.z[2])*DG)<=3},
         {t:'Muñeca recta',f:a=>Math.abs(a.wfR)<=15&&Math.abs(a.wdR)<=15},R_.info(labs[3])],mob:['hombro']});
KINE3D.push(
 rotCostado('kRotExtCostado','Rotación externa con banda','Codo al costado · banda anclada al otro lado',['delt_post:R'],['esp_alta:R'],-35,45,.95,
   ['Codo a 90° pegado al costado, mano frente al ombligo','Lleva la mano hacia afuera · 2 s','Vuelve lento · 3 s','Gira solo el antebrazo, como una puerta']),
 rotCostado('kRotIntCostado','Rotación interna con banda','Codo al costado · banda anclada del mismo lado',['pec_med:R'],['delt_ant:R'],42,-35,-.95,
   ['Codo a 90° pegado al costado, mano hacia afuera','Lleva la mano hacia el ombligo · 2 s','Vuelve lento · 3 s','Movimiento lento y controlado']),

/* hom12 · separación de banda: brazos estirados a la altura del hombro hasta que la banda toque el pecho */
{id:'kPullApart',grp:'k',n:'Separación de banda (pull apart)',sub:'Brazos estirados a la altura del hombro',P:['delt_post'],Sx:['esp_alta','trapecio'],cam:[0,1.25,.2],dist:3.5,yaw:.45,
  base:{pel:[0,.94,0]},keys:[{q:{u:0,c:.25},h:.4,lab:'Banda tomada con los brazos al frente'},{q:{u:1,c:1},d:1.6,h:.6,lab:'Abre los brazos hasta tocar el pecho · aprieta las escápulas'},{q:{u:0,c:.25},d:2.4,lab:'Vuelve lento'}],
  legs:()=>({L:flat(.11,0,6,0,[0,0,1]),R:flat(-.11,0,-6,0,[0,0,1])}),
  arms:q=>both(s=>({fk:{sa:90,sf:lerp(78,22,q.u),el:4,tw:0,pr:90},grip:1})),
  eq:(q,c,x)=>{const P=x.arms.map(r=>L2W(r.hf,[0,-.068,.014]));return [cap(P[0],P[1],.011,'la banda',{grip:1,col:BANDA}),FLOOR()]},
  sup:['foot'],
  rules:[{t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=10},{t:'Manos a la altura de los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.06)},
         {t:'Tronco quieto y derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=3},R_.info('Hombros abajo, sin encogerlos; no arquees la espalda')],mob:['hombro']},

/* lum01 · báscula pélvica: boca arriba, aplana la zona lumbar contra el suelo (movimiento pequeño) */
{id:'kBascula',grp:'k',n:'Báscula pélvica',sub:'Boca arriba · rodillas dobladas',P:['core'],Sx:['gluteo'],cam:[0,.3,.05],dist:3.4,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys:[{q:{t:0,c:.15},h:.6,lab:'Rodillas dobladas, espalda relajada'},{q:{t:1,c:1},d:1.4,h:1.5,lab:'Aplana la zona lumbar contra el suelo'},{q:{t:0,c:.15},d:1.6,lab:'Relaja y repite'}],
  pre:q=>{q.rp=-90-11*q.t;q.lf=10*q.t},
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:()=>both(s=>flat(s*.14,.36,s*6,0,[s*.3,1,.3])),
  arms:()=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar'],
  rules:[{t:'Rodillas dobladas, pies apoyados',f:a=>Math.min(a.kneeL,a.kneeR)>=70},{t:'Hombros y cabeza apoyados',f:(a,x)=>x.c.Sm()[1]<=.16},
         {t:'Glúteos en el suelo (no es un puente)',f:(a,x)=>x.c.pelvis.o[1]<=.18},R_.info('Movimiento pequeño y sin dolor; respira normal')],mob:['columna']},

/* lum02 · rodillas al pecho: las manos sobre las rodillas, mantén 30 s respirando */
{id:'kRodillasPecho',grp:'k',n:'Rodillas al pecho',sub:'Boca arriba · las manos llevan las rodillas',P:[],St:['lumbar','gluteo'],Sx:[],cam:[0,.35,.05],dist:3.4,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:12},keys:[{q:{k:0,c:0},h:.5,lab:'Boca arriba, manos sobre las rodillas'},{q:{k:1,c:.8},d:1.6,lab:'Lleva las rodillas al pecho con las manos'},
    {q:{k:1.08,c:1},d:1,h:.4,lab:'Mantén 30 s y respira'},{q:{k:1,c:.8},d:1,lab:'Mantén 30 s y respira'},{q:{k:0,c:0},d:1.8,lab:'Baja los pies de a uno'}],
  pre:q=>{const e=Math.max(0,q.k-1)/.08;q.rp=-90-14*Math.min(q.k,1)-5*e;q.lf=8*Math.min(q.k,1)},
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:q=>{const k=Math.min(q.k,1),e=Math.max(0,q.k-1)/.08;return both(s=>({fk:{hf:lerp(56,118,k)+4*e,kn:lerp(139,128,k),ha:lerp(3,8,k),af:lerp(-6,12,k)}}))},
  arms:(q,c,x)=>both(s=>{const l=x.legs[s>0?0:1],k=Math.min(q.k,1),w=clamp((k-.45)/.45,0,1),e=w*w*(3-2*w),Gs=L2W(l.sh,[0,-.075,.085]),G0=[s*.25,.017,.1],G=mixv(G0,Gs,e);
    return e<.5?palm(add(G,[0,.12*Math.sin(Math.PI*e),0]),s,[s,.3,0],[0,0,1]):handle(G,nrm(sub(l.A,l.K)),[s,-.3,-.4])}),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Rodillas bien al pecho',f:(a,x)=>x.q.k<.98?null:Math.min(a.hipFL,a.hipFR)>=110},{t:'Cabeza y hombros apoyados',f:(a,x)=>x.c.Sm()[1]<=.16},
         R_.info('Si el dolor baja hacia la pierna, suspende'),R_.info('Respira lento; suelta la espalda en cada exhalación')],mob:['cadera','columna']},

/* lum08 · bicho muerto: brazo y pierna contrarios, la zona lumbar no se despega del suelo */
{...supLegs('kDeadBug','Bicho muerto (dead bug)','Boca arriba · brazo y pierna contrarios',
  [{q:{a:0,c:.4},h:.4,lab:'Brazos al techo, rodillas en 90°'},{q:{a:1,c:1},d:1.6,h:.4,lab:'Estira la pierna y el brazo contrario'},{q:{a:0,c:.4},d:1.4,lab:'Vuelve al centro'},
   {q:{a:-1,c:1},d:1.6,h:.4,lab:'Ahora el otro lado'},{q:{a:0,c:.4},d:1.4,lab:'Vuelve al centro'}],
  q=>({L:{fk:{hf:lerp(90,20,Math.max(0,-q.a)),kn:lerp(90,3,Math.max(0,-q.a)),ha:4,af:12}},R:{fk:{hf:lerp(90,20,Math.max(0,q.a)),kn:lerp(90,3,Math.max(0,q.a)),ha:4,af:12}}}),
  {P:['core'],Sx:['flexores']}),
  arms:q=>({L:{fk:{sf:lerp(90,165,Math.max(0,q.a)),sa:8,el:6,pr:0}},R:{fk:{sf:lerp(90,165,Math.max(0,-q.a)),sa:8,el:6,pr:0}}}),
  rules:[{t:'Brazo y pierna contrarios',f:(a,x)=>Math.abs(x.q.a)<.97?null:(x.q.a>0?a.kneeR<=20&&a.shL>=140:a.kneeL<=20&&a.shR>=140)},
         {t:'La otra rodilla queda en 90°',f:(a,x)=>Math.abs(x.q.a)<.6?null:Math.abs((x.q.a>0?a.kneeL:a.kneeR)-90)<=8},
         {t:'Zona lumbar pegada al suelo',f:(a,x)=>Math.abs(a.lf)<=3&&x.c.pelvis.o[1]<=.16},R_.info('Exhala al estirar; si se arquea la espalda, acorta el recorrido')],mob:['cadera','hombro'],grp:'k'},

/* rod06 · sentadilla a la silla: cadera atrás hasta tocar apenas el asiento */
{id:'kSentSilla',grp:'k',n:'Sentadilla a la silla',sub:'Cadera atrás hasta tocar el asiento',P:['cuad'],Sx:['gluteo'],cam:[0,.75,-.1],dist:3.5,yaw:-1.05,
  base:{},keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,ar:0,c:.05},h:.4,lab:'De pie frente a la silla, pies al ancho de caderas'},
    {q:{pel:[0,.56,-.17],rp:34,tf:5,nf:-20,ar:1,c:1},d:2,h:.4,lab:'Cadera atrás hasta tocar apenas el asiento'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,ar:0,c:.05},d:1.5,lab:'Párate empujando el suelo'}],
  init:(c0,ex)=>{const x=solve(ex,{...ex._K[1]}),g=L2W(x.c.pelvis,[0,-.105,-.075]);ex.seat=g[1]-.024;ex.sz=g[2]-.1},
  legs:()=>both(s=>flat(s*.15,0,s*10,0,[s*.4,.1,1])),
  arms:q=>both(s=>({fk:{sf:lerp(8,82,q.ar),sa:8,el:lerp(10,6,q.ar),pr:lerp(60,80,q.ar)}})),
  eq:(q,c,x,ex)=>{const E=x.ex,y=E.seat,z=E.sz,W=.23,Dd=.22,P=[box([0,y-.02,z],[W,.02,Dd],'el asiento',{sup:['pelvis','thigh'],col:PAD})];
    for(const a of[-1,1])for(const b of[-1,1])P.push(cap([a*(W-.03),0,z+b*(Dd-.03)],[a*(W-.03),y-.04,z+b*(Dd-.03)],.018,'la pata de la silla',{col:STEEL,metal:1}));
    P.push(box([0,y+.25,z-Dd+.015],[W,.17,.015],'el respaldo',{col:PAD}),cap([-W+.03,y,z-Dd+.015],[-W+.03,y+.25,z-Dd+.015],.016,'el respaldo',{col:STEEL,metal:1}),cap([W-.03,y,z-Dd+.015],[W-.03,y+.25,z-Dd+.015],.016,'el respaldo',{col:STEEL,metal:1}),FLOOR());return P},
  sup:['foot'],
  rules:[R_.talones,R_.rodillas,{t:'Espalda neutra',f:a=>Math.abs(a.lf)<=10},{t:'Toca apenas el asiento, sin sentarse',f:(a,x)=>x.q.c<.97?null:L2W(x.c.pelvis,[0,-.105,-.075])[1]<=x.ex.seat+.035},
         R_.info('Rodillas alineadas con los pies, sin irse hacia adentro')],mob:['rodilla','cadera','tobillo']},

/* rod11 · subida a escalón: pie completo arriba, sube empujando con esa pierna y baja controlado */
{id:'kSubidaEscalon',grp:'k',n:'Subida a escalón',sub:'Escalón de 20 cm · sube con la pierna de adelante',P:['cuad:R'],Sx:['gluteo:R'],cam:[0,.9,.05],dist:3.7,yaw:-1.25,
  base:{},keys:[{q:{u:0,c:.3},h:.5,lab:'Pie completo sobre el escalón'},{q:{u:1,c:1},d:1.5,h:.4,lab:'Sube empujando con la pierna de adelante'},{q:{u:0,c:.6},d:2,lab:'Baja controlado, primero el pie de atrás'}],
  pre:q=>{const e=.5-.5*Math.cos(Math.PI*q.u);q.pel=[lerp(-.005,0,e),lerp(.955,1.163,e),lerp(-.01,.2,e)];q.rp=10*Math.sin(Math.PI*q.u);q.nf=-q.rp*.6},
  legs:q=>{const t=Math.min(1,q.u*1.12),e=.5-.5*Math.cos(Math.PI*t),F=flat(.1,-.12,6,lerp(0,22,Math.sin(Math.PI*t))),T=flatH(.1,.2,6,0,.2);
    const A=add(mixv(F.ik.A,T.ik.A,e),[0,.17*Math.sin(Math.PI*t),0]);return {L:{ik:{A,f:F.ik.f,u:F.ik.u,pole:[0,.1,1]}},R:flatH(-.1,.2,-6,0,.2,[0,.1,1])}},
  arms:q=>both(s=>({fk:{sf:lerp(4,14,q.u)*(s>0?1:-1)+6,sa:6,el:12,pr:70}})),
  eq:()=>[box([0,.1,.28],[.36,.1,.18],'el escalón',{sup:['foot'],col:ESC}),FLOOR()],
  sup:['foot'],
  rules:[{t:'Pie completo sobre el escalón',f:(a,x)=>x.legs[1].A[2]>=.15},{t:'Rodilla alineada con el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.045}},
         {t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=14},{t:'Arriba, rodilla estirada',f:(a,x)=>x.q.u<.995?null:a.kneeR<=8},R_.info('Empuja con el talón de adelante; no te impulses con el pie de atrás')],mob:['rodilla','cadera']},
);

/* ===== Tanda 3 (12-dic): tobillo, cadera, rodilla y lumbar ===== */
const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t,0,1));
const PARED=[.30,.32,.36];
/* mano plana contra una pared que mira hacia -z (el motor asume suelo: se compensa el punto) */
const wallPalm=(x,y,zw,s)=>({ik:{G:[x,y-.03,zw-.03],h:[0,1,0],n:[0,0,1],pole:[s*.8,-.6,-.2],flat:1}});
const pared=(zw,w=.9,h=1.9)=>box([0,h/2,zw+.04],[w,h/2,.04],'la pared',{sup:['hand'],col:PARED});
/* silla vista de atrás, con el respaldo hacia la persona (para apoyarse) */
const sillaAtras=(x,z,top=.88)=>{const W=.22,P=[box([x,.43,z+.2],[W,.025,.2],'el asiento',{col:PAD}),cap([x-W,top,z],[x+W,top,z],.02,'el respaldo',{grip:1,col:STEEL,metal:1})];
  for(const a of[-1,1]){P.push(cap([x+a*W,0,z],[x+a*W,top,z],.017,'el respaldo',{col:STEEL,metal:1}),cap([x+a*W,0,z+.38],[x+a*W,.41,z+.38],.017,'la pata de la silla',{col:STEEL,metal:1}))}return P};

/* tob04 / tob05 · estiramiento de gemelos y de sóleo en la pared */
const estPantorrilla=(id,n,sub,dob)=>{const ZW=dob?.48:.55,[zb,z0,z1,L,r0,r1]=dob?[-.30,-.12,-.06,.835,4,14]:[-.34,-.08,.04,.8695,5,24];return {id,grp:'k',n,sub,P:[],St:['gemelos:R'],Sx:[],cam:[0,.85,.05],dist:3.7,yaw:-1.35,
  base:{pel:[0,.93,z0]},keys:[{q:{u:0,c:0},h:.6,lab:'Manos en la pared, la pierna afectada atrás'},{q:{u:1,c:1},d:1.6,h:2.5,lab:dob?'Dobla la rodilla de atrás y acércate · mantén 30 s':'Inclínate hacia la pared · mantén 30 s'},{q:{u:0,c:0},d:1.4,lab:'Vuelve sin rebotar'}],
  pre:q=>{q.rp=lerp(r0,r1,ease(q.u));q.nf=-q.rp*.8},
  adjust:(q,c)=>{const A=flat(-.11,zb,-3,0).ik.A,H=c.H(-1),z=lerp(z0,z1,ease(q.u)),hz=H[2]+(z-q.pel[2]),dz=hz-A[2],dx=H[0]-A[0],t=A[1]+Math.sqrt(L*L-dz*dz-dx*dx);return [0,t-H[1],z-q.pel[2]]},
  legs:()=>({L:flat(.11,.16,6,0,[0,.1,1]),R:flat(-.11,zb,-3,0,[0,.1,1])}),
  arms:()=>both(s=>wallPalm(s*.24,1.5,ZW,s)),
  eq:()=>[pared(ZW),FLOOR()],sup:['foot'],
  rules:[dob?{t:'Rodilla de atrás doblada',f:a=>a.kneeR>=20&&a.kneeR<=40}:{t:'Rodilla de atrás estirada',f:a=>a.kneeR<=6},
         {t:'Talón de atrás apoyado, pie hacia adelante',f:(a,x)=>x.legs[1].ft.y[1]>.99},
         {t:'Se dobla el tobillo de atrás (se siente)',f:(a,x)=>x.q.c<.97?null:a.ankR>=(dob?18:12)},
         ...(dob?[]:[{t:'Cadera adelante, cuerpo en línea',f:a=>Math.abs(a.hipFR)<=12}]),R_.info('Tensión suave, sin rebotes ni dolor')],mob:['tobillo']}};

/* rod10 · curl de isquiotibiales de pie, manos en el respaldo de una silla */
KINE3D.push(
 estPantorrilla('kGemeloPared','Estiramiento de gemelos en pared','Pierna de atrás estirada, talón abajo',0),
 estPantorrilla('kSoleoPared','Estiramiento del sóleo','Igual que el de gemelos, con la rodilla de atrás doblada',1),

/* tob09 · elevación de talones: sube en 1 s, baja en 3 s, apoyado en la pared */
{id:'kTalones',grp:'k',n:'Elevación de talones',sub:'Apoyado en la pared · sube en 1 s, baja en 3 s',P:['gemelos'],Sx:[],cam:[0,.85,.1],dist:3.7,yaw:-1.35,
  base:{pel:[0,.955,.02]},keys:[{q:{hl:0,c:.2},h:.5,lab:'De pie, manos suaves en la pared'},{q:{hl:30,c:1},d:1,h:.5,lab:'Sube en puntas de pie · 1 s'},{q:{hl:0,c:.2},d:3,lab:'Baja lento · 3 s'}],
  adjust:(q,c)=>{const A=flat(.11,0,6,q.hl).ik.A,H=c.H(1),dz=H[2]-A[2],dx=H[0]-A[0],t=A[1]+Math.sqrt(.8685**2-dz*dz-dx*dx);return [0,t-H[1],0]},
  legs:q=>({L:flat(.11,0,6,q.hl,[0,.1,1]),R:flat(-.11,0,-6,q.hl,[0,.1,1])}),
  arms:()=>both(s=>wallPalm(s*.24,1.6,.45,s)),
  eq:()=>[pared(.45),FLOOR()],sup:['foot'],
  rules:[{t:'Rodillas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=8},{t:'Arriba en punta completa',f:(a,x)=>x.q.c<.97?null:Math.max(a.ankL,a.ankR)<=-25},
         {t:'Cuerpo derecho, las manos solo apoyan',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=4},R_.info('Peso sobre el dedo gordo; los tobillos no se abren hacia afuera')],mob:['tobillo']},

/* tob11 · equilibrio en una pierna, al lado de una silla */
(()=>{let SX=0,SZ=0;return {id:'kEquilibrio',grp:'k',n:'Equilibrio en una pierna',sub:'Al lado de un apoyo · mantén 30 s',P:['gemelos:R'],Sx:['gluteo:R','core'],cam:[-.15,.95,.1],dist:3.7,yaw:-.7,
  base:{},keys:[{q:{lk:0,sx:0,sz:0,c:.1},h:.5,lab:'De pie al lado de la silla'},{q:{lk:1,sx:0,sz:0,c:.6},d:1,lab:'Levanta el pie sano'},
    {q:{lk:1,sx:.012,sz:.008,c:.8},d:1.1,lab:'Mantén el equilibrio · 30 s'},{q:{lk:1,sx:-.01,sz:-.008,c:.8},d:1.2,lab:'Mantén el equilibrio · 30 s'},{q:{lk:1,sx:.008,sz:-.004,c:.8},d:1.1,lab:'Mantén el equilibrio · 30 s'},
    {q:{lk:1,sx:0,sz:0,c:.6},d:.8,lab:'Mantén el equilibrio · 30 s'},{q:{lk:0,sx:0,sz:0,c:.1},d:1,lab:'Baja el pie'}],
  init:(c0,ex)=>{SX=-.62;SZ=.02},
  adjust:(q,c)=>{const A=flat(-.1,0,-6,0).ik.A,H=c.H(-1),x=-.07*q.lk+q.sx,z=q.sz,hx=H[0]+(x-q.pel[0]),hz=H[2]+(z-q.pel[2]),dx=hx-A[0],dz=hz-A[2],t=A[1]+Math.sqrt(.862**2-dx*dx-dz*dz);return [x-q.pel[0],t-H[1],z-q.pel[2]]},
  legs:(q,c)=>{const B=flat(.1,0,6,0,[0,.1,1]),e=solveLeg(1,{fk:{hf:35,kn:65,ha:2,af:10}},c),k=ease(q.lk),A=add(mixv(B.ik.A,e.A,k),[0,.04*Math.sin(Math.PI*k),0]);
    return {L:{ik:{A,f:nrm(mixv(B.ik.f,e.ft.z,k)),u:nrm(mixv(B.ik.u,e.ft.y,k)),pole:[0,.2,1]}},R:flat(-.1,0,-6,0,[0,.1,1])}},
  arms:q=>({L:{fk:{sf:8,sa:lerp(8,22,q.lk),el:12,pr:70}},R:{fk:{sf:10,sa:lerp(8,26,q.lk),el:14,pr:70}}}),
  eq:(q,c,x)=>{const r=x.arms[1];return [...sillaAtras(SX,SZ,.86),FLOOR()]},sup:['foot'],
  rules:[{t:'Pelvis nivelada',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.02},{t:'Rodilla de apoyo un poco blanda',f:a=>a.kneeR>=2&&a.kneeR<=16},
         {t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Progresa con ojos cerrados o sobre un cojín')],mob:['tobillo','cadera']}})(),

/* cad01 · abducción de cadera acostado de lado (sobre el lado izquierdo, sube la pierna derecha) */
{id:'kAbdLado',grp:'k',n:'Abducción de cadera de lado',sub:'Pierna de abajo doblada · sube la de arriba estirada',P:['gluteo:R'],Sx:[],cam:[-.15,.3,.1],dist:4.2,yaw:-.35,
  base:{pel:[0,.222,0],rr:-90,nl:-8},keys:[{q:{u:0,c:.2},h:.5,lab:'De lado, la pierna de abajo doblada'},{q:{u:1,c:1},d:1.5,h:.6,lab:'Sube la pierna de arriba, pie mirando al frente'},{q:{u:0,c:.2},d:2.2,lab:'Baja lento'}],
  legs:q=>({L:{fk:{hf:42,kn:82,ha:0,af:8}},R:{fk:{hf:-6,kn:2,ha:lerp(-3,32,ease(q.u)),af:10}}}),
  arms:()=>({L:{fk:{sf:174,sa:14,el:18,pr:40}},R:palm([.4,.017,.3],-1,[-.2,.6,-1],[0,0,1])}),
  eq:()=>[FLOOR()],sup:['foot','shin','thigh','pelvis','lumbar','thorax','arm','fore','hand','head'],
  rules:[{t:'Pierna de arriba estirada',f:a=>a.kneeR<=5},{t:'Sube unos 30°, sin pasarse',f:(a,x)=>x.q.c<.97?(a.hipAR<=36):(a.hipAR>=26&&a.hipAR<=36)},
         {t:'Pie mirando al frente, no al techo',f:(a,x)=>Math.abs(x.legs[1].ft.z[1])<=.3},{t:'Pierna un poco atrás, no adelante',f:a=>a.hipFR<=2},
         {t:'Cadera apilada, sin rodar hacia atrás',f:(a,x)=>Math.abs(x.c.pelvis.z[1])<=.1},R_.info('Baja lento en 2–3 s')],mob:['cadera']},

/* cad10 · puente a una pierna: la pierna libre estirada en línea con el otro muslo, pelvis nivelada */
{id:'kPuenteUna',grp:'k',n:'Puente a una pierna',sub:'Boca arriba · sube con una pierna',P:['gluteo:R'],Sx:['isquios:R','core'],cam:[0,.35,0],dist:3.4,yaw:-1.35,
  base:{pel:[0,.12,0],rp:-90,nf:18},keys:[{q:{rp:-90,c:.1},h:.5,lab:'Una pierna doblada, la otra estirada'},{q:{rp:-113,c:1},d:1.4,h:.8,lab:'Sube la cadera con la pierna doblada'},{q:{rp:-90,c:.1},d:1.8,lab:'Baja lento'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:(q,c)=>{const R=flat(-.13,.38,-6,0,[-.3,1,.3]),l=solveLeg(-1,R,c),v=nrm(sub(l.K,l.H)),hf=Math.atan2(dot(v,c.pelvis.z),-dot(v,c.pelvis.y))*DG;return {L:{fk:{hf,kn:2,ha:2,af:12}},R}},
  arms:()=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1])),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Pelvis nivelada, no se cae hacia un lado',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.015},
         {t:'Pierna libre estirada y en línea con el otro muslo',f:a=>a.kneeL<=6&&Math.abs(a.hipFL-a.hipFR)<=6},
         {t:'Arriba: hombro, cadera y rodilla en línea',f:(a,x)=>x.q.c<.95?null:Math.abs(a.hipFR)<=15},R_.info('Empuja con el talón; baja lento')],mob:['cadera']},

/* cad14 · estocada con control: paso adelante, baja la rodilla de atrás, vuelve */
{id:'kEstocada',grp:'k',n:'Estocada con control',sub:'Paso adelante · rodilla alineada con el pie',P:['gluteo:R','cuad:R'],Sx:['aductores:R'],cam:[0,.85,.25],dist:3.9,yaw:-1.3,
  base:{},keys:[{q:{p:0,c:.1},h:.4,lab:'De pie'},{q:{p:1,c:.4},d:.9,lab:'Da un paso adelante'},{q:{p:2,c:1},d:1.4,h:.3,lab:'Baja la rodilla de atrás hacia el suelo'},{q:{p:3,c:.5},d:1.1,lab:'Sube empujando con la pierna de adelante'},{q:{p:4,c:.1},d:.9,lab:'Vuelve al inicio'}],
  pre:q=>{const p=q.p,st=p<=1?ease(p):p>=3?ease(4-p):1,dn=p<=1?0:p<=2?ease(p-1):p<=3?ease(3-p):0;q.st=st;q.dn=dn;
    q.pel=[0,lerp(lerp(.955,.872,st),.55,dn),lerp(0,.32,st)];q.rp=lerp(2,5,st);q.nf=-q.rp*.7;q.hlb=lerp(0,22,st)+lerp(0,30,dn)},
  legs:q=>{const F=flat(-.1,0,-4,0),T=flat(-.1,.72,-4,0),k=q.st,mid=q.p<=1||q.p>=3,A=add(mixv(F.ik.A,T.ik.A,k),[0,mid?.1*Math.sin(Math.PI*k):0,0]);
    return {L:flat(.1,0,4,q.hlb,[0,.1,1]),R:{ik:{A,f:T.ik.f,u:T.ik.u,pole:[0,.1,1]}}}},
  arms:()=>both(s=>REST(s)),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla de adelante alineada con el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.045}},
         {t:'Rodilla de adelante sobre el tobillo',f:(a,x)=>x.q.c<.97?null:ang(sub(x.legs[1].K,x.legs[1].A),[0,1,0])<=15},
         {t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=10},{t:'Rodilla de atrás cerca del suelo, sin golpear',f:(a,x)=>x.q.c<.97?null:x.legs[0].K[1]<=.22&&x.legs[0].K[1]>=.07},
         R_.info('Paso largo; empuja con el talón de adelante')],mob:['cadera','rodilla']},

/* rod13 · sentadilla búlgara: pie de atrás apoyado en la punta sobre un banco */
{id:'kBulgara',grp:'k',n:'Sentadilla búlgara',sub:'Empeine de atrás en un banco · baja la rodilla de atrás',P:['cuad:R','gluteo:R'],Sx:[],cam:[0,.75,0],dist:3.9,yaw:-1.3,
  base:{},keys:[{q:{u:0,c:.3},h:.4,lab:'Empeine de atrás sobre el banco, peso adelante'},{q:{u:1,c:1},d:2,h:.3,lab:'Baja la rodilla de atrás hacia el suelo'},{q:{u:0,c:.3},d:1.4,lab:'Sube empujando con la pierna de adelante'}],
  pre:q=>{const e=ease(q.u);q.pel=[-.02,lerp(.89,.56,e),lerp(.24,.1,e)];q.rp=lerp(12,20,e);q.nf=-q.rp*.7},
  legs:(q,c)=>{/* empeine apoyado en el banco: el pie gira sobre el empeine y el tobillo se queda dentro de su rango */
    const Dw=[.11,.46,-.40],P=[0,-1,.3],wr=v=>((v+180)%360+360)%360-180;let ps=190*D,f,u,A;
    for(let i=0;i<4;i++){f=[0,Math.sin(ps),Math.cos(ps)];u=[0,Math.cos(ps),-Math.sin(ps)];A=sub(Dw,add(mS(f,.09),mS(u,-.009)));
      const g=solveLeg(1,{ik:{A,f,u,pole:P}},c),us=nrm(sub(g.K,A)),b=Math.atan2(us[1],us[2]),ak=90-wr((b-190*D)*DG);ps=ak<-45?b-135*D:ak>5?b-85*D:190*D}
    return {L:{ik:{A,f,u,pole:P}},R:flat(-.11,.5,-4,0,[0,.1,1])}},
  arms:()=>both(s=>REST(s)),
  eq:()=>[box([0,.225,-.52],[.28,.225,.2],'el banco',{sup:['foot','shin'],col:PAD}),FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla de adelante alineada con el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.045}},
         {t:'La rodilla no pasa mucho la punta del pie',f:(a,x)=>x.legs[1].K[2]<=x.legs[1].A[2]+.18},
         {t:'Baja hasta el muslo casi paralelo',f:(a,x)=>x.q.c<.97?null:a.hipFR>=70},{t:'Tronco firme, inclinación leve',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=22},
         R_.info('El peso va en la pierna de adelante')],mob:['rodilla','cadera']},

/* rod10 · curl de isquiotibiales de pie, apoyado en una silla */
{id:'kCurlPie',grp:'k',n:'Curl de isquiotibiales de pie',sub:'Apoyado en una silla · talón al glúteo',P:['isquios:R'],Sx:['gemelos:R'],cam:[0,.8,.1],dist:3.6,yaw:-1.35,
  base:{pel:[.035,.955,0]},keys:[{q:{u:0,c:.2},h:.4,lab:'Manos en el respaldo, cadera quieta'},{q:{u:1,c:1},d:1.4,h:.5,lab:'Dobla la rodilla, talón al glúteo'},{q:{u:0,c:.2},d:3,lab:'Baja lento · 3 s'}],
  legs:q=>({L:flat(.1,0,6,0,[0,0,1]),R:{fk:{hf:2,kn:lerp(4,100,ease(q.u)),af:lerp(2,15,q.u),ha:0}}}),
  arms:()=>both(s=>grip([s*.14,.88,.3],[1,0,0],[0,-.3,1],[s*.6,-1,-.3])),
  eq:()=>[...sillaAtras(0,.3,.88),FLOOR()],sup:['foot'],
  rules:[{t:'Muslo vertical, cadera quieta',f:a=>Math.abs(a.hipFR)<=8},{t:'Talón hacia el glúteo arriba',f:(a,x)=>x.q.c<.97?null:a.kneeR>=90},
         {t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=6},R_.info('Baja lento en 3 s')],mob:['rodilla']},

/* rod16 · peso muerto a una pierna: bisagra de cadera, espalda recta, pierna libre en línea con el tronco */
{id:'kPesoMuertoUna',grp:'k',n:'Peso muerto a una pierna',sub:'Bisagra de cadera · espalda recta',P:['isquios:R','gluteo:R'],Sx:['lumbar'],cam:[0,.8,-.05],dist:3.9,yaw:-1.35,
  base:{},keys:[{q:{h:0,c:.2},h:.5,lab:'De pie en una pierna, rodilla suave'},{q:{h:1,c:1},d:2.2,h:.4,lab:'Inclina el tronco y lleva la otra pierna atrás'},{q:{h:0,c:.4},d:1.6,lab:'Vuelve arriba apretando el glúteo'}],
  pre:q=>{const e=ease(q.h),al=lerp(2,12,e);q.rp=lerp(2,72,e);q.kn=lerp(5,20,e);q.hf=q.rp+al;q.af=q.kn-al;q.nf=0},
  adjust:(q,c)=>{const t=flat(-.1,0,0,0).ik.A,l=solveLeg(-1,{fk:{hf:q.hf,kn:q.kn,af:q.af}},c);return sub(t,l.A)},
  legs:q=>({L:{fk:{hf:lerp(-4,-3,q.h),kn:lerp(28,4,ease(q.h)),ha:2,af:10}},R:{fk:{hf:q.hf,kn:q.kn,af:q.af}}}),
  arms:q=>both(s=>({fk:{sf:q.rp-3,sa:5,el:6,pr:70}})),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Espalda recta',f:a=>Math.abs(a.lf)<=4},{t:'Rodilla de apoyo un poco doblada',f:a=>a.kneeR>=3&&a.kneeR<=25},
         {t:'Pierna libre en línea con el tronco',f:(a,x)=>x.q.c<.97?null:a.kneeL<=8&&Math.abs(a.hipFL)<=10},
         {t:'Baja hasta el tronco casi horizontal',f:(a,x)=>x.q.c<.97?null:ang(x.c.thorax.y,[0,1,0])>=60},
         {t:'Cadera cuadrada, sin abrirse',f:(a,x)=>Math.abs(x.c.pelvis.x[1])<=.05},R_.info('Mira al suelo, cuello en línea con la espalda')],mob:['cadera']},

/* lum04 · postura del niño: de cuatro apoyos a sentarse en los talones, brazos adelante */
{id:'kNino',grp:'k',n:'Postura del niño',sub:'De rodillas, glúteos a los talones',P:[],St:['dorsal','lumbar'],Sx:[],cam:[0,.4,-.02],dist:3.5,yaw:-1.4,
  base:{pel:[0,.52,-.18],rp:80},keys:[{q:{w:0,c:0},h:.5,lab:'En cuatro apoyos'},{q:{w:1,c:1},d:2.2,h:2.5,lab:'Siéntate hacia los talones, brazos adelante · 30 s'},{q:{w:0,c:0},d:1.8,lab:'Vuelve a cuatro apoyos'}],
  init:(c0,ex)=>{ex.G=[1,-1].map(s=>{const S=c0.S(s);return [S[0],0,S[2]+.1]});ex.K=[1,-1].map(s=>{const H=c0.H(s);return [H[0],0,H[2]-.42]})},
  pre:q=>{const e=ease(q.w);q.pel=mixv([0,.52,-.18],[0,.41,-.47],e);q.rp=lerp(80,84,e);q.lf=lerp(0,26,e);q.tf=lerp(0,10,e);q.nf=lerp(0,18,e)},
  legs:(q,c,x,ex)=>({L:tuck(ex.K[0][0],ex.K[0][2]),R:tuck(ex.K[1][0],ex.K[1][2])}),
  arms:(q,c,x,ex)=>{const e=ease(q.w),G=i=>{const S=c.S(i?-1:1),y=S[1]-.03;return mixv(ex.G[i],[S[0],0,S[2]+Math.sqrt(Math.max(0,.615*.615-y*y))],e)};
    return {L:{ik:{G:G(0),h:[0,0,1],n:[0,-1,0],pole:[.3,.6,-1],flat:1}},R:{ik:{G:G(1),h:[0,0,1],n:[0,-1,0],pole:[-.3,.6,-1],flat:1}}}},
  eq:()=>[FLOOR()],sup:['foot','hand','shin','thigh','head'],
  rules:[{t:'Glúteos hacia los talones',f:(a,x)=>x.q.c<.97?null:x.c.pelvis.o[1]<=.43},{t:'Brazos estirados adelante',f:(a,x)=>x.q.c<.97?null:Math.max(a.elbL,a.elbR)<=25},
         {t:'Frente cerca del suelo',f:(a,x)=>x.q.c<.97?null:L2W(x.c.neck,[0,.17,.09])[1]<=.2},R_.info('Si molesta la rodilla, pon un cojín'),R_.info('Respira profundo y suelta la espalda')],mob:['columna','hombro']},
);

/* lum12 · plancha lateral sobre el antebrazo izquierdo: con rodillas (para partir) y completa */
[[1,'kPlanchaLatRod','Con rodillas'],[0,'kPlanchaLat','Completa']].map(([rod,id,vn])=>{let TH=12,LL0=20;const TGT=[.0,.35,0],
  legs=()=>both(s=>({fk:{hf:rod?-4:-3,kn:rod?92:2,ha:-6,af:10}})),
  place=q=>{let c=chain(q);q.pel=add(q.pel,sub(TGT,c.S(1)));return chain(q)},
  baja=(q,c)=>{const L=solveLeg(1,legs().L,c);return rod?L.K[1]:L.A[1]};
  return {id,grp:'k',n:'Plancha lateral',var:vn,sub:vn+' · apoyado en el antebrazo',P:['core'],Sx:['gluteo:L','lumbar'],cam:[-.2,.3,.1],dist:4.2,yaw:rod?.55:.05,
  base:{pel:[0,.2,0],rr:-90},keys:[{q:{l:0,c:.2},h:.5,lab:'De lado, codo bajo el hombro'},{q:{l:1,c:1},d:1.2,h:2.5,lab:'Sube la cadera en línea recta · mantén 20–30 s'},{q:{l:0,c:.2},d:1.4,lab:'Baja lento'}],
  init:(c0,ex)=>{const q0={...c0.q};let lo=0,hi=35;for(let i=0;i<30;i++){const m=(lo+hi)/2,c=place({...q0,rr:-90+m,ll:0,tl:0});if(baja(null,c)>(rod?.06:.05))hi=m;else lo=m}TH=(lo+hi)/2;
    lo=0;hi=45;for(let i=0;i<30;i++){const m=(lo+hi)/2,c=place({...q0,rr:-90,ll:m,tl:m*.6});if(c.pelvis.o[1]>.16)lo=m;else hi=m}LL0=(lo+hi)/2},
  pre:q=>{const e=ease(q.l);q.rr=-90+TH*e;q.ll=LL0*(1-e);q.tl=q.ll*.6;q.nl=-q.ll*.3},
  adjust:(q,c)=>sub(TGT,c.S(1)),
  legs,
  arms:(q,c)=>{const n=c.pelvis.x,h=nrm(perp(add(c.pelvis.z,mS(c.pelvis.y,-.6)),n)),G=L2W(c.pelvis,[-.165,.07,.02]);
    return {L:palm([TGT[0],.012,TGT[2]+.31],1,[0,-1,-.2],[0,0,1]),R:{ik:{G:sub(sub(G,[0,.03,0]),mS(n,.03)),h,n,pole:[0,.6,-1],flat:1}}}},
  eq:()=>[FLOOR()],sup:['foot','shin','thigh','pelvis','lumbar','thorax','arm','fore','hand','head'],
  rules:[{t:'Cadera arriba en línea recta',f:(a,x)=>x.q.c<.97?null:Math.abs(x.q.ll)<=1&&x.c.pelvis.o[1]>=.2},
         {t:'Codo bajo el hombro',f:(a,x)=>{const r=x.arms[0];return Math.abs(r.S[0]-r.E[0])<=.06&&Math.abs(r.S[2]-r.E[2])<=.06}},
         {t:'Cuerpo de frente, sin girar',f:(a,x)=>Math.abs(x.c.pelvis.z[1])<=.1},R_.info(rod?'Empieza así; cuando aguantes 30 s, pasa a la completa':'Pies uno sobre otro; respira'),R_.info('Mantén 20–30 s por lado')],mob:['columna']}}).forEach(f=>KINE3D.push(f));

/* ===== Tanda 4 (16-dic): hombro, cuello, cadera y muñeca ===== */
/* mano plana sobre una superficie del cuerpo o de un objeto: no = normal hacia afuera de la superficie */
const palmOn=(G,no,h,pole)=>({ik:{G:add(sub(G,[0,.03,0]),mS(no,.03)),h:nrm(perp(h,no)),n:mS(no,-1),pole,flat:1}});
/* silla de casa (asiento de 46 cm) y figura sentada derecha */
const sillaCasa=(o={})=>{const sy=o.sy??.46,z=o.z??-.1,W=.21,Dd=.21,P=[box([0,sy-.02,z],[W,.02,Dd],'el asiento',{sup:['pelvis','thigh','hand'],col:PAD})];
  for(const a of[-1,1])for(const b of[-1,1])P.push(cap([a*(W-.025),0,z+b*(Dd-.025)],[a*(W-.025),sy-.04,z+b*(Dd-.025)],.016,'la pata de la silla',{col:STEEL,metal:1}));
  if(!o.sinRespaldo)P.push(box([0,sy+.26,z-Dd+.012],[W,.18,.012],'el respaldo',{col:PAD}),...[-1,1].map(a=>cap([a*(W-.025),sy,z-Dd+.012],[a*(W-.025),sy+.44,z-Dd+.012],.014,'el respaldo',{col:STEEL,metal:1})));return P};
const SENT={pel:[0,.56,-.12],rp:2};
const piesSent=()=>both(s=>flat(s*.14,.32,s*7,0,[s*.25,.2,1]));
const manoMuslo=(c,s)=>palmOn(L2W(c.pelvis,[s*.13,-.02,.3]),[0,1,0],[0,-.3,1],[s*.6,-.3,-.6]);
/* mesa al lado derecho, con la altura justa para que el antebrazo quede apoyado */
const mesaLado=(top,zEdge)=>{const x0=-.62,x1=-.2,z0=zEdge-.42,P=[box([(x0+x1)/2,top-.015,(z0+zEdge)/2],[(x1-x0)/2,.015,(zEdge-z0)/2],'la mesa',{sup:['fore','arm','hand'],col:PAD})];
  for(const x of[x0+.03,x1-.09])for(const z of[z0+.03,zEdge-.03])P.push(cap([x,0,z],[x,top-.03,z],.016,'la pata de la mesa',{col:STEEL,metal:1}));return P};
const ladoIzq={pel:[0,.222,0],rr:-90,nl:-8};
/* trayecto de una mano hasta la cabeza con la muñeca neutra: primero sigue al antebrazo, al llegar toma la forma final */
const transito=(sd,c,M,T,C,w)=>{const t=ease(w),G=mixv(mixv(M.G,C,t),mixv(C,T.G,t),t),r0=solveArm(sd,{ik:{G,n:[0,1,0],pole:T.pole},grip:1},c),fd=nrm(sub(r0.W,r0.E)),k=clamp((w-.55)/.4,0,1),
  n0=nrm(perp(T.n,fd)),h=nrm(mixv(fd,T.h,k)),n=nrm(perp(mixv(n0,T.n,k),h));return {G,h,n,pole:T.pole,flat:1}};
const mezclaMano=(M,T,C,w,k0=.15)=>{const t=ease(w),G=mixv(mixv(M.G,C,t),mixv(C,T.G,t),t),k=clamp((w-k0)/(1-k0-.15),0,1);return {G,h:nrm(mixv(M.h,T.h,k)),n:nrm(mixv(M.n,T.n,k)),pole:nrm(mixv(M.pole,T.pole,k)),flat:1}};

KINE3D.push(
/* hom09 · rotación externa de lado con mancuerna */
{id:'kRotExtLado',grp:'k',n:'Rotación externa de lado',sub:'Acostado de lado · codo a 90° sobre el costado',P:['delt_post:R'],Sx:['esp_alta:R'],cam:[.25,.35,.1],dist:3.2,yaw:-.25,
  base:ladoIzq,keys:[{q:{u:0,c:.2},h:.5,lab:'De lado, codo a 90° apoyado en el costado'},{q:{u:1,c:1},d:2,h:.5,lab:'Sube la mano hacia el techo · 2 s'},{q:{u:0,c:.2},d:3,lab:'Baja lento · 3 s'}],
  legs:()=>({L:{fk:{hf:45,kn:85,ha:0,af:8}},R:{fk:{hf:45,kn:85,ha:-8,af:8}}}),
  arms:q=>({L:{fk:{sf:174,sa:14,el:18,pr:40}},R:{fk:{sa:4,sf:0,el:90,tw:lerp(-28,72,ease(q.u)),pr:90},grip:1}}),
  eq:(q,c,x)=>[...dumbbell(x.arms[1].hf),FLOOR()],sup:['foot','shin','thigh','pelvis','lumbar','thorax','arm','fore','hand','head'],
  rules:[{t:'Codo pegado al costado',f:a=>a.shR<=15},{t:'Codo en 90°',f:a=>Math.abs(a.elbR-90)<=6},
         {t:'Sube hasta vertical, sin pasarse',f:(a,x)=>{const r=x.arms[1],v=nrm(sub(r.W,r.E));return Math.asin(clamp(v[1],-1,1))*DG<=80}},
         {t:'Cuerpo de lado, sin rodar hacia atrás',f:(a,x)=>Math.abs(x.c.pelvis.z[1])<=.1},R_.info('Mancuerna liviana; baja en 3 s')],mob:['hombro']},

/* hom10 · scaption: brazos 30° adelante, pulgares arriba, hasta la altura del hombro */
{id:'kScaption',grp:'k',n:'Scaption',sub:'Brazos 30° adelante · pulgares arriba',P:['delt_lat'],Sx:['delt_ant','trapecio'],cam:[0,1.2,.25],dist:3.4,yaw:.55,
  base:{pel:[0,.95,0]},keys:[{q:{e:10,c:.15},h:.4,lab:'Brazos abajo, 30° hacia adelante'},{q:{e:88,c:1},d:2,h:.4,lab:'Sube hasta la altura de los hombros · 2 s'},{q:{e:10,c:.15},d:3,lab:'Baja lento · 3 s'}],
  legs:()=>({L:flat(.11,0,6,0,[0,0,1]),R:flat(-.11,0,-6,0,[0,0,1])}),
  arms:q=>{const e=q.e*D,sf=Math.asin(Math.sin(e)*.5)*DG,sa=Math.atan2(Math.sin(e)*Math.cos(30*D),Math.cos(e))*DG;return both(s=>({fk:{sa,sf,el:8,pr:0,tw:0},grip:1}))},
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Brazos 30° adelante (plano de la escápula)',f:(a,x)=>x.q.e<45?null:x.arms.every(r=>{const v=sub(r.E,r.S),h=Math.atan2(v[2],Math.abs(v[0]))*DG;return h>=22&&h<=38})},
         {t:'Hasta la altura del hombro, no más',f:(a,x)=>x.arms.every(r=>r.W[1]<=r.S[1]+.06)},{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=15},
         {t:'Tronco quieto y derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=3},R_.info('Pulgares hacia arriba; hombros abajo, sin encogerlos')],mob:['hombro']},

/* hom13 · flexión en pared plus: cuerpo recto, al final empuja un poco más (separa los omóplatos) */
(()=>{const ZW=.92,LL=.8695,hand=(s)=>wallPalm(s*.24,1.5,ZW,s);return {id:'kParedPlus',grp:'k',n:'Flexión en pared plus',sub:'Cuerpo recto · al final empuja un poco más',P:['pec_med'],Sx:['triceps','delt_ant'],cam:[0,1,.35],dist:3.7,yaw:-1.3,
  base:{},keys:[{q:{l:14.5,c:.3},h:.4,lab:'Manos en la pared, cuerpo recto'},{q:{l:27,c:1},d:1.6,h:.3,lab:'Baja el pecho hacia la pared'},{q:{l:14.5,c:.5},d:1.3,lab:'Empuja hasta estirar los brazos'},
    {q:{l:13.2,c:1},d:.6,h:.6,lab:'Plus: empuja un poco más separando los omóplatos'},{q:{l:14.5,c:.3},d:.6,lab:'Suelta y repite'}],
  pre:q=>{q.rp=q.l;q.nf=-q.l*.7},
  adjust:(q,c)=>{const H=mixv(c.H(1),c.H(-1),.5),l=q.l*D,T=[0,.075+LL*Math.cos(l),LL*Math.sin(l)];return sub(T,H)},
  legs:()=>({L:flat(.11,0,6,0,[0,.1,1]),R:flat(-.11,0,-6,0,[0,.1,1])}),
  arms:()=>both(hand),
  eq:()=>[pared(ZW),FLOOR()],sup:['foot'],
  rules:[{t:'Cuerpo en línea recta',f:a=>Math.abs(a.hipFL)<=6&&Math.abs(a.hipFR)<=6&&Math.abs(a.lf)<=3},{t:'Manos a la altura de los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.18)},
         {t:'Al final, brazos bien estirados (plus)',f:(a,x)=>x.q.l>13.4?null:Math.max(a.elbL,a.elbR)<=6},R_.info('Separa los omóplatos sin encorvar la espalda')],mob:['hombro','codo']}})(),

/* cer04 · estiramiento del trapecio superior: sentado, la mano toma la silla y la oreja va al hombro contrario */
{id:'kTrapecio',grp:'k',n:'Estiramiento del trapecio superior',sub:'Sentado · la mano derecha toma la silla',P:[],St:['trapecio:R','cuello'],Sx:[],cam:[0,1.05,.2],dist:2.9,yaw:.25,
  base:SENT,keys:[{q:{t:0,c:0},h:.5,lab:'Sentado derecho, toma la silla con la mano derecha'},{q:{t:1,c:1},d:1.8,h:2.5,lab:'Oreja izquierda hacia el hombro izquierdo · mantén 20–30 s'},{q:{t:0,c:0},d:1.6,lab:'Vuelve lento al centro'}],
  pre:q=>{q.nl=-38*ease(q.t);q.nf=4*ease(q.t);q.tl=-5*ease(q.t)},
  legs:()=>piesSent(),
  arms:(q,c)=>({L:manoMuslo(c,1),R:grip([-.225,.405,-.04],[0,0,1],[.7,-.7,0],[-1,0,-.3])}),
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot'],
  rules:[{t:'Oreja al hombro contrario, la cara al frente',f:(a,x)=>x.q.t<.97?null:x.q.nl<=-30&&Math.abs(x.q.nr||0)<=3},{t:'El brazo que toma la silla queda estirado',f:a=>a.elbR<=35},
         {t:'Espalda derecha (inclinación leve)',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=8},R_.info('Suave, sin dolor ni hormigueo')],mob:['cuello']},

/* cer06 · barbilla al pecho */
{id:'kBarbilla',grp:'k',n:'Barbilla al pecho',sub:'Sentado derecho · solo se mueve el cuello',P:[],St:['cuello','trapecio'],Sx:[],cam:[0,1.05,.15],dist:2.8,yaw:-1.1,
  base:SENT,keys:[{q:{t:0,c:0},h:.5,lab:'Sentado derecho'},{q:{t:1,c:1},d:1.6,h:2.5,lab:'Lleva el mentón al pecho · mantén respirando'},{q:{t:0,c:0},d:1.6,lab:'Sube lento'}],
  pre:q=>{q.nf=42*ease(q.t)},
  legs:()=>piesSent(),arms:(q,c)=>both(s=>manoMuslo(c,s)),
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot'],
  rules:[{t:'Mentón hacia el pecho',f:(a,x)=>x.q.t<.97?null:x.q.nf>=35},{t:'Espalda derecha, solo se mueve el cuello',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Respira lento; sin forzar')],mob:['cuello']},

/* cer07 · isométrico cervical frontal y posterior: la cabeza no se mueve */
{id:'kIsoFrente',grp:'k',n:'Isométrico cervical frontal y posterior',sub:'Sentado · empuja sin mover la cabeza',P:['cuello'],Sx:['trapecio'],cam:[0,1.05,.15],dist:2.9,yaw:-.85,
  base:SENT,keys:[{q:{f:0,b:0,c:0},h:.4,lab:'Sentado derecho'},{q:{f:1,b:0,c:.3},d:1,lab:'Mano en la frente'},{q:{f:1,b:0,c:1},d:.4,h:2.4,lab:'Empuja la frente contra la mano · 10 s'},
    {q:{f:0,b:1,c:.3},d:1.4,lab:'Manos en la nuca'},{q:{f:0,b:1,c:1},d:.4,h:2.4,lab:'Empuja la nuca hacia atrás · 10 s'},{q:{f:0,b:0,c:0},d:1.2,lab:'Suelta y descansa'}],
  legs:()=>piesSent(),
  arms:(q,c)=>{const N=c.neck,o={};for(const s of[1,-1]){const M=manoMuslo(c,s),w=s<0?q.f:0,v=q.b;let ik=M.ik;
      if(w>.001){const F=palmOn(L2W(N,[0,.175,.112]),N.z,N.x,[-.9,-.4,.2]).ik,C=L2W(N,[-.3,-.05,.42]);ik=mezclaMano(M.ik,F,C,w)}
      if(v>.001){const B=palmOn(L2W(N,[s*.05,.17,-.092]),mS(N.z,-1),add(mS(N.x,-s),mS(N.y,.6)),[s,.3,.8]).ik,C=L2W(N,[s*.45,.05,.25]);ik=mezclaMano(M.ik,B,C,v)}
      o[s>0?'L':'R']={ik}}return o},
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot'],
  rules:[{t:'La cabeza no se mueve',f:(a,x)=>Math.abs(x.q.nf)<=2&&Math.abs(x.q.nl)<=2},{t:'Espalda derecha',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Empuja suave, al 30–50 % de tu fuerza; respira')],mob:['cuello']},

/* cer08 · isométrico cervical lateral: mano en la sien, un lado y después el otro */
{id:'kIsoLado',grp:'k',n:'Isométrico cervical lateral',sub:'Sentado · mano en la sien, sin mover la cabeza',P:['cuello'],Sx:['trapecio'],cam:[0,1.05,.15],dist:2.9,yaw:.15,
  base:SENT,keys:[{q:{r:0,l:0,c:0},h:.4,lab:'Sentado derecho'},{q:{r:1,l:0,c:.3},d:1,lab:'Mano derecha en la sien'},{q:{r:1,l:0,c:1},d:.4,h:2.4,lab:'Empuja la cabeza contra la mano · 10 s'},
    {q:{r:0,l:0,c:0},d:1,lab:'Suelta'},{q:{r:0,l:1,c:.3},d:1,lab:'Ahora la mano izquierda'},{q:{r:0,l:1,c:1},d:.4,h:2.4,lab:'Empuja la cabeza contra la mano · 10 s'},{q:{r:0,l:0,c:0},d:1,lab:'Suelta y descansa'}],
  legs:()=>piesSent(),
  arms:(q,c)=>{const N=c.neck,o={};for(const s of[1,-1]){const M=manoMuslo(c,s),w=s>0?q.l:q.r;let ik=M.ik;
      if(w>.001){const T=palmOn(L2W(N,[s*.088,.16,.02]),mS(N.x,s),mS(N.z,-1),[s,.1,.5]).ik,C=L2W(N,[s*.42,-.08,.32]);ik=transito(s,c,M.ik,T,C,w)}
      o[s>0?'L':'R']={ik}}return o},
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot'],
  rules:[{t:'La cabeza no se mueve',f:(a,x)=>Math.abs(x.q.nf)<=2&&Math.abs(x.q.nl)<=2},{t:'Espalda derecha',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Empuja suave; 10 s por lado')],mob:['cuello']},

/* cad05 · estiramiento del piriforme (figura 4): tobillo derecho sobre la rodilla izquierda y tira del muslo */
{id:'kPiriforme',grp:'k',n:'Estiramiento del piriforme',sub:'Boca arriba · tobillo sobre la rodilla contraria',P:[],St:['gluteo:R'],Sx:[],cam:[0,.4,0],dist:3.2,yaw:-.95,
  base:{pel:[0,.12,0],rp:-90,nf:14},keys:[{q:{k:0,c:.3},h:.6,lab:'Tobillo derecho cruzado sobre la rodilla izquierda'},{q:{k:1,c:1},d:1.8,h:2.5,lab:'Tira del muslo izquierdo hacia el pecho · mantén 30 s'},{q:{k:0,c:.3},d:1.6,lab:'Suelta lento'}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]},
  legs:(q,c)=>{const k=ease(q.k),Lf={fk:{hf:lerp(56,92,k),kn:lerp(130,108,k),ha:lerp(2,4,k),af:lerp(-4,8,k)}},L=solveLeg(1,Lf,c),A=L2W(L.th,[-.075,-.36,.075]),f=nrm([0,1,-.3]),u=nrm(perp([-1,0,0],f));
    return {L:Lf,R:{ik:{A,f,u,pole:[-1,.3,.5]}}}},
  arms:(q,c,x)=>{const L=x.legs[0],k=ease(q.k),w=clamp((k-.45)/.45,0,1),o={};for(const s of[1,-1]){const Gs=L2W(L.th,[s*.05,-.205,-.075]),G0=[s*.25,.017,.1],G=mixv(G0,Gs,w*w*(3-2*w));
      o[s>0?'L':'R']=w<.5?palm(add(G,[0,.1*Math.sin(Math.PI*w),0]),s,[s,.3,0],[0,0,1]):handle(G,L.th.x,[s,-.2,-.4])}return o},
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Tobillo cruzado sobre la rodilla contraria',f:(a,x)=>Math.hypot(...sub(x.legs[1].A,x.legs[0].K))<=.16},{t:'Cabeza y hombros apoyados',f:(a,x)=>x.c.Sm()[1]<=.16},
         {t:'Tira del muslo hacia el pecho',f:(a,x)=>x.q.c<.97?null:a.hipFL>=85},R_.info('Mantén 30 s respirando; sin dolor en la rodilla')],mob:['cadera']},

/* cad08 · paso lateral con banda en los tobillos, en media sentadilla */
{id:'kPasoLateral',grp:'k',n:'Paso lateral con banda',sub:'Banda en los tobillos · media sentadilla',P:['gluteo'],Sx:['cuad'],cam:[0,.75,.1],dist:3.6,yaw:.2,
  base:{},keys:[{q:{p:0,c:.5},h:.3,lab:'Media sentadilla, banda en los tobillos'},{q:{p:1,c:1},d:.9,lab:'Paso a la derecha'},{q:{p:2,c:.8},d:.9,lab:'Acerca el otro pie, sin juntarlos'},
    {q:{p:3,c:1},d:.9,lab:'Paso a la izquierda'},{q:{p:4,c:.8},d:.9,lab:'Acerca el otro pie, sin juntarlos'}],
  pre:q=>{const p=q.p,seg=Math.min(3,Math.floor(p)),t=ease(p-seg),X=[[-.16,.16],[-.40,.16],[-.40,-.08],[-.40,.16],[-.16,.16]];
    const a=X[seg],b=X[seg+1],xr=lerp(a[0],b[0],t),xl=lerp(a[1],b[1],t),mv=(a[0]!==b[0])?'R':'L';q.xr=xr;q.xl=xl;q.lr=mv==='R'?Math.sin(Math.PI*t)*.045:0;q.ll2=mv==='L'?Math.sin(Math.PI*t)*.045:0;
    const ctr=(xr+xl)/2,sh=mv==='R'?.03:-.03;q.pel=[ctr+sh*Math.sin(Math.PI*t),.9,-.05];q.rp=14;q.nf=-10},
  legs:q=>({L:(()=>{const F=flat(q.xl,0,8,0,[.4,.1,1]);F.ik.A=add(F.ik.A,[0,q.ll2,0]);return F})(),R:(()=>{const F=flat(q.xr,0,-8,0,[-.4,.1,1]);F.ik.A=add(F.ik.A,[0,q.lr,0]);return F})()}),
  arms:()=>both(s=>({fk:{sf:38,sa:12,el:95,pr:75}})),
  eq:(q,c,x)=>{const[L,R]=x.legs;return [cap(L2W(L.ft,[0,.035,.06]),L2W(R.ft,[0,.035,.06]),.006,'la banda',{cable:1,sup:['foot','shin'],col:BANDA}),cap(L2W(L.ft,[0,.035,-.055]),L2W(R.ft,[0,.035,-.055]),.006,'la banda',{cable:1,sup:['foot','shin'],col:BANDA}),FLOOR()]},
  sup:['foot'],
  rules:[{t:'Rodillas sobre los pies, hacia afuera',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0]-l.A[0])<=.05)},{t:'Media sentadilla todo el tiempo',f:a=>Math.min(a.kneeL,a.kneeR)>=20&&Math.max(a.kneeL,a.kneeR)<=55},
         {t:'Los pies nunca se juntan',f:(a,x)=>Math.abs(x.legs[0].A[0]-x.legs[1].A[0])>=.26},{t:'Tronco quieto, sin balancearse',f:(a,x)=>Math.abs(x.c.thorax.x[1])<=.06},R_.info('Pasos cortos y controlados; la banda siempre tensa')],mob:['cadera','rodilla']},

/* mun04 · estiramiento de extensores de muñeca */
{id:'kEstExtMuneca',grp:'k',n:'Estiramiento de extensores de muñeca',sub:'Brazo estirado, palma abajo · la otra mano dobla la muñeca',P:[],St:['antebrazo:R'],Sx:[],cam:[-.1,1.25,.35],dist:2.6,yaw:-.8,
  base:{pel:[0,.95,0]},keys:[{q:{u:0,c:0},h:.5,lab:'Brazo estirado al frente, palma abajo'},{q:{u:1,c:1},d:1.6,h:2.5,lab:'Con la otra mano dobla la muñeca hacia abajo · mantén 20–30 s'},{q:{u:0,c:0},d:1.4,lab:'Suelta lento'}],
  legs:()=>({L:flat(.11,0,6,0,[0,0,1]),R:flat(-.11,0,-6,0,[0,0,1])}),
  arms:(q,c,x,ex)=>{const R={fk:{sf:56,sa:-60,el:4,pr:180,wf:lerp(5,62,ease(q.u))}},r=solveArm(-1,R,c),H=r.hf;return {R,L:palmOn(L2W(H,[0,-.035,-.03]),mS(H.z,-1),H.x,[.8,-.6,-.2])}},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Codo estirado',f:a=>a.elbR<=8},{t:'Palma hacia abajo',f:(a,x)=>x.arms[1].hf.z[1]<=-.1||x.q.u>.2},{t:'Muñeca doblada hacia abajo',f:(a,x)=>x.q.c<.97?null:a.wfR>=50},R_.info('Suave, sin dolor')],mob:['muneca','codo']},
);

/* mun06 / mun07 / mun08 · antebrazo apoyado en una mesa, sentado */
const munecaMesa=(id,n,sub,P,St,keys,wf,pr,extra={})=>{let TOP=.74,EDGE=.2;return {id,grp:'k',n,sub,P,St,Sx:[],cam:[-.25,.85,.2],dist:2.4,yaw:-.55,
  base:SENT,keys,
  init:(c0,ex)=>{const r=solveArm(-1,ex.arms({...c0.q,...ex._K[0]},c0).R,c0);TOP=Math.min(r.E[1],r.W[1])-.036;EDGE=r.W[2]-.035},
  legs:()=>piesSent(),
  arms:(q,c)=>{const R={fk:{sf:28,sa:12,el:62,pr:pr(q),wf:wf(q)},grip:1},o={R,L:manoMuslo(c,1)};if(extra.ayuda){const w=extra.ayuda(q);if(w>.001){const r=solveArm(-1,R,c),Gu=L2W(r.hf,[0,-.07,-.05]),U=palmOn(Gu,mS(r.hf.z,-1),r.hf.x,[1,-.5,-.3]).ik,M=o.L.ik;o.L={ik:w<.6?{...M,G:mixv(M.G,U.G,ease(w))}:{...U,G:mixv(M.G,U.G,ease(w))}}}}return o},
  eq:(q,c,x)=>[...sillaCasa(),...mesaLado(TOP,EDGE),...(extra.martillo?extra.martillo(x.arms[1].hf):dumbbell(x.arms[1].hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Antebrazo apoyado en la mesa',f:(a,x)=>{const r=x.arms[1];return Math.abs(r.E[1]-r.W[1])<=.03}},{t:'El codo no se mueve',f:a=>Math.abs(a.elbR-62)<=3},...(extra.rules||[])],mob:['muneca']}};
const martillo=hf=>{const G=L2W(hf,[0,-.07,.012]),a=hf.x,T=add(G,mS(a,.17));return [cap(sub(G,mS(a,.05)),T,.013,'el martillo',{grip:1,col:[.55,.38,.22]}),cap(sub(T,mS(hf.y,.05)),add(T,mS(hf.y,.06)),.02,'el martillo',{grip:1,col:STEEL,metal:1})]};
KINE3D.push(
 munecaMesa('kExcExtensores','Excéntrico de extensores de muñeca','Palma abajo · sube con ayuda, baja en 3–4 s',['antebrazo:R'],[],
  [{q:{w:1,c:.2},h:.4,lab:'Antebrazo en la mesa, mano afuera, palma abajo'},{q:{w:0,c:.25},d:1.2,h:.3,lab:'Sube la pesa con ayuda (o sin peso)'},{q:{w:1,c:1},d:3.5,lab:'Baja lento con la mano afectada · 3–4 s'}],q=>lerp(-48,52,q.w),()=>180,
  {rules:[{t:'Palma hacia abajo',f:(a,x)=>x.arms[1].hf.z[1]<=-.3||Math.abs(a.wfR)>30},R_.info('Para subir, ayúdate con la otra mano: lo que trata el codo es la bajada lenta')]}),
 munecaMesa('kCurlMunecaArriba','Curl de muñeca palma arriba','Antebrazo apoyado · sube doblando la muñeca',['antebrazo:R'],[],
  [{q:{w:0,c:.2},h:.4,lab:'Antebrazo en la mesa, palma arriba'},{q:{w:1,c:1},d:1.4,h:.4,lab:'Sube la pesa doblando la muñeca'},{q:{w:0,c:.2},d:3,lab:'Baja lento · 3 s'}],q=>lerp(-45,55,q.w),()=>0,
  {rules:[{t:'Palma hacia arriba',f:(a,x)=>x.arms[1].hf.z[1]>=.3||Math.abs(a.wfR)>30},R_.info('Solo se mueve la muñeca')]}),
 munecaMesa('kPronoSup','Pronación y supinación con martillo','Codo en 90° · gira la palma arriba y abajo',['antebrazo:R'],[],
  [{q:{r:90,c:.2},h:.4,lab:'Toma el martillo, pulgar arriba'},{q:{r:30,c:1},d:1.6,h:.3,lab:'Gira la palma hacia arriba, lento'},{q:{r:90,c:.3},d:1.3,lab:'Vuelve al centro'},
   {q:{r:150,c:1},d:1.6,h:.3,lab:'Gira la palma hacia abajo, lento'},{q:{r:90,c:.2},d:1.3,lab:'Vuelve al centro'}],()=>0,q=>q.r,
  {martillo,rules:[{t:'Solo gira el antebrazo',f:a=>Math.abs(a.wfR)<=3},R_.info('Mientras más largo tomas el mango, más cuesta')]}),
);

/* ===== Cuerpo más humano (solo en Kine) =====
   Cambia solo el dibujo: piel, cabeza con pelo, mandíbula y orejas, pies con talón y dedos, rótulas, tendón de Aquiles
   y dedos en la mano abierta. La revisión de choques (verify) sigue usando el cuerpo original del motor. */
const PIEL=[.56,.43,.36],PELO=[.07,.06,.06],OJO=[.05,.04,.04];
SKIN[0]=PIEL[0];SKIN[1]=PIEL[1];SKIN[2]=PIEL[2];MUS[0]=.6;MUS[1]=.46;MUS[2]=.39;
const bodyShapes0=bodyShapes,collide0=collide;
collide=function(x,sh,sup){return collide0(x,bodyShapes0(x,x.ex||{}),sup)};
bodyShapes=function(x,cur){const out=bodyShapes0(x,cur).filter(e=>!(e.g==='foot'&&!e.mu)),c=x.c;
  const el=(f,p,s,g,side,o={})=>out.push({k:'e',o:L2W(f,p),x:f.x,y:f.y,z:f.z,s,mu:null,tag:'',g,side,...o});
  const tb=(a,b,r0,r1,g,side,o={})=>out.push({k:'t',a,b,r0,r1,g,side,mu:null,tag:'',...o});
  /* cabeza: mandíbula, mentón, orejas, cejas y pelo */
  const N=c.neck;el(N,[0,.1,.035],[.055,.036,.05],'head','');el(N,[0,.079,.074],[.02,.016,.018],'head','');
  tb(L2W(c.thorax,[0,.2,-.015]),L2W(N,[0,.07,0]),.062,.052,'head','');
  for(const s of[1,-1]){el(N,[s*.084,.145,.0],[.011,.028,.019],'head','');el(N,[s*.031,.177,.093],[.02,.005,.008],'head','',{col:PELO});el(N,[s*.03,.155,.099],[.008,.006,.004],'head','',{col:OJO})}
  el(N,[0,.198,-.012],[.089,.072,.098],'head','',{col:PELO});el(N,[0,.15,-.05],[.084,.08,.06],'head','',{col:PELO});
  /* piernas: rótula, tendón de Aquiles y pie con talón, arco y dedos */
  for(const l of x.legs){const sd=l.s>0?'L':'R';el(l.sh,[0,.01,.05],[.027,.03,.015],'shin',sd);
    tb(L2W(l.sh,[0,-.27,-.04]),L2W(l.ft,[0,0,-.045]),.013,.011,'shin',sd);
    const F=l.ft;el(F,[0,-.045,-.03],[.034,.03,.042],'foot',sd);el(F,[l.s*.003,-.042,.045],[.042,.033,.07],'foot',sd);
    el(F,[l.s*.006,-.06,.118],[.046,.016,.042],'foot',sd);el(F,[l.s*.024,-.06,.15],[.019,.014,.02],'foot',sd);
    el(F,[0,0,0],[.03,.02,.025],'foot',sd)}
  /* mano abierta: cuatro dedos en vez de un bloque */
  for(const r of x.arms){if(r.grip)continue;const sd=r.s>0?'L':'R',H=r.hf;
    for(let i=out.length-1;i>=0;i--){const e=out[i];if(e.g==='hand'&&e.side===sd&&e.k==='e'&&e.s[1]>.03&&Math.abs(dot(sub(e.o,L2W(H,[0,-.115,0])),H.y))<.01){out.splice(i,1);break}}
    [-.027,-.009,.009,.027].forEach((dx,i)=>{const L=[.07,.08,.075,.06][i];tb(L2W(H,[r.s*dx,-.085,0]),L2W(H,[r.s*dx*1.15,-.085-L,0]),.0105,.0085,'hand',sd)})}
  return out};

EXS.push(...KINE3D);
return {NEWG,NEWL,NEWC,NEWX,EXS,MN,MOB,ROM,rcol,viewer,verify,prep,qAt,solve,bodyShapes,collide,chain,keysOf,esc3,rulesHtml,mobHtml,verHtml,legHtml}})();
