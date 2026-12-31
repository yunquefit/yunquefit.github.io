/* YUNQUE · motor 3D con todas las figuras (de app/js/maquinas.js). Archivo generado por kine/armar.py */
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
const SKIN=[.2,.24,.31],MUS=[.31,.37,.47],STEEL=[.62,.66,.72],PAINT=[.15,.16,.19],PAD=[.11,.11,.13],PLATE=[.19,.195,.22],CABLE=[.06,.06,.07],ROPE=[.72,.66,.52];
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
    for(const o2 of[.705,.755])P.push(disc(add(c,mS(A,s*o2)),A,.225,.022,'un disco',{col:PLATE}));P.push(disc(add(c,mS(A,s*.757)),A,.15,.022,'un disco',{col:[.13,.13,.15]}),disc(add(c,mS(A,s*.759)),A,.052,.022,'un disco',{col:STEEL,metal:1}))}return P}
function dumbbell(hf){const G=L2W(hf,[0,-.078,.02]),a=hf.x,P=[cap(sub(G,mS(a,.065)),add(G,mS(a,.065)),.015,'la mancuerna',{grip:1,col:STEEL,metal:1})];for(const s of[-1,1])P.push(disc(add(G,mS(a,s*.095)),a,.058,.028,'la mancuerna',{col:PLATE}),disc(add(G,mS(a,s*.097)),a,.03,.028,'la mancuerna',{col:STEEL,metal:1}));return P}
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
 arms:()=>both(s=>grip([s*.4,2.25,0],[1,0,0],[0,0,1],[s*.45,-1,PP('dz',-.35)])),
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
 arms:(q,c,x,F)=>{const S=c.S(1);return {L:handle(mixv(add(S,mS(nrm(add(mS(F.f,.95),[0,-.25,0])),.64)),add(S,add(add([0,-.27,0],mS(F.f,PP('ru',.17))),mS(F.l,.03))),q.u),mS(F.l,-1),add(add(mS(F.f,-1),[0,-1,0]),mS(F.l,.1))),R:REST(-1)}},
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
 arms:()=>both(s=>grip([s*.4,2.22,.15],[1,0,0],[0,0,1],[s*.45,-1,-.35])),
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
const pilaM=(z,rise=0)=>{const P=[];for(const s of[-1,1])P.push(cap([s*.2,0,z],[s*.2,2.2,z],.03,'la torre de pesas',{col:FRc}),cap([s*.07,.1,z],[s*.07,2.18,z],.008,'la guía',{col:STEEL,metal:1}));
  P.push(box([0,2.2,z],[.23,.03,.05],'la torre de pesas',{col:FRc}),box([0,.03,z],[.26,.03,.12],'la torre de pesas',{sup:['foot'],col:FRc}));
  for(let i=0;i<10;i++)P.push(box([0,.12+i*.052+(i>4?rise:0),z],[.13,.022,.05],'la pila de pesas',{col:PLATE}));
  P.push(cap([0,.64+rise,z],[0,2.18,z],.006,'el cable',{cable:1,col:CABLE}));return P};
function seatSet(o={}){const sy=o.sy??.425,bz=o.bz??-.27,P=[box([0,sy-.04,.0],[.2,.04,.22],'el asiento',{sup:['pelvis','thigh'],col:PDc}),cap([0,0,-.05],[0,sy-.08,-.05],.04,'el poste del asiento',{col:FRc})];
  if(!o.noBack)P.push(box([0,sy+.42,bz-.04],[.19,.36,.04],'el respaldo',{sup:['pelvis','lumbar','thorax','head'],col:PDc}),cap([0,sy+.1,bz-.1],[0,sy+.75,bz-.1],.03,'el soporte del respaldo',{col:FRc}));
  if(o.banco){P.push(box([0,.03,.0],[.2,.03,.05],'la base',{sup:['foot'],col:FRc}),box([0,.03,-.42],[.2,.03,.05],'la base',{sup:['foot'],col:FRc}),box([0,.05,-.2],[.03,.03,.22],'la base',{sup:['foot'],col:FRc}));return P}
  const z=o.zt??-.62;P.push(...pilaM(z,o.rise||0),box([0,.03,z/2-.03],[.04,.03,Math.abs(z)/2],'la base',{sup:['foot'],col:FRc}));return P}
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
GM.push({id:'remoM',grp:'g',n:'Remo en máquina',sub:'Máquina sentada · pecho apoyado en el cojín',P:['dorsal','esp_alta'],Sx:['biceps','delt_post'],cam:[0,1.0,.3],dist:4.1,yaw:-1.2,
 base:{pel:[0,.525,-.02],rp:-2},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos estirados, pecho en el cojín'},{q:{u:1,c:1},d:1.1,h:.5,lab:'Codos atrás, junta los omóplatos'},{q:{u:0,c:.1},d:1.8,lab:'Vuelve estirando'}],
 legs:()=>seatLegs(),
 arms:(q,c,x)=>both(s=>{const G=[s*.2,.93,lerp(.6,.17,q.u)];x['G'+L(s)]=G;return handle(G,[-s,0,0],mixv([s*.3,-1,0],[s*.04,-.25,-1],q.u))}),
 eq:(q,c,x)=>{const ch=L2W(c.thorax,[0,.12,.125]),P=[...seatSet({noBack:1,rise:.3*q.u,zt:1.05}),footRest(),cap([-.24,.35,.8],[.24,.35,.8],.03,'el eje de las palancas',{col:FRc}),cap([0,.35,.8],[0,.35,1.05],.03,'el soporte',{col:FRc}),box([0,ch[1],ch[2]+.045],[.14,.13,.045],'el cojín del pecho',{sup:['thorax','lumbar'],col:PDc}),cap([0,ch[1]-.13,ch[2]+.08],[0,.05,ch[2]+.08],.03,'el soporte del cojín',{col:FRc})];
   for(const s of[1,-1]){const G=x['G'+L(s)];P.push(cap(add(G,[0,-.07,0]),add(G,[0,.07,0]),.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap(add(G,[0,-.07,0]),[s*.22,.35,.8],.022,'la palanca',{col:FRc}))}return [...P,FLOOR()]},
 sup:['foot'],rules:[{t:'Codos atrás al final',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[2]<r.S[2]-.03)},R_.muneca,R_.info('Pecho siempre en el cojín')],mob:['hombro','codo']});
GM.push({id:'jalonM',grp:'g',n:'Jalón al pecho',sub:'Máquina con polea alta · barra ancha',P:['dorsal'],Sx:['esp_alta','biceps'],cam:[0,1.2,.2],dist:4.3,yaw:-1.05,
 base:{pel:[0,.525,-.05],rp:-12},keys:[{q:{u:0,c:.1},h:.3,lab:'Brazos arriba estirados'},{q:{u:1,c:1},d:1.1,h:.4,lab:'Barra a la clavícula, pecho arriba'},{q:{u:0,c:.1},d:2,lab:'Sube controlado'}],
 legs:()=>seatLegs(95,92),
 arms:(q,c,x)=>{const Sm=c.Sm(),C=mixv(add(Sm,[0,.6,.1]),add(L2W(c.thorax,[0,.26,.2]),[0,0,.04]),q.u);x.C=C;return both(s=>grip(add(C,[s*.38,0,0]),[1,0,0],[0,0,1],[s*.45,-1,PP('jz',-.45)]))},
 eq:(q,c,x)=>{const top=[0,2.3,x.C[2]],at=add(x.C,[0,.05,0]),thp=L2W(x.legs[0].th,[-.095,-.3,.115]),P=[...seatSet({noBack:1,rise:.45*q.u,zt:.92}),footRest()];x.cab=[[top,at]];
   P.push(cap(add(x.C,[-.6,0,0]),add(x.C,[.6,0,0]),.015,'la barra',{grip:1,col:STEEL,metal:1}),cap(x.C,at,.006,'el gancho',{grip:1,soft:1,col:STEEL,metal:1}),cap(top,at,.004,'el cable',{cable:1,col:CABLE}),
     ...[-1,1].map(s=>cap([s*.05,thp[1],thp[2]],[s*.24,thp[1],thp[2]],.05,'el cojín de los muslos',{sup:['thigh'],col:PDc})),cap([0,thp[1],thp[2]],[0,thp[1],.92],.022,'el soporte del cojín',{col:FRc}),cap([-.2,thp[1],.92],[.2,thp[1],.92],.022,'el soporte del cojín',{col:FRc}),cap([0,2.3,x.C[2]-.05],[0,2.3,.95],.03,'el brazo de la polea',{col:FRc}),disc(top,[1,0,0],.05,.015,'la polea',{col:STEEL,metal:1}),disc([0,2.3,.92],[1,0,0],.05,.035,'la polea',{col:STEEL,metal:1}));return [...P,FLOOR()]},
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
const KBC=[.33,.35,.41];
function kb(h,up,o={}){const u=nrm(up),b=sub(h,mS(u,.13));return [cap(add(h,[-.05,0,0]),add(h,[.05,0,0]),.016,'la kettlebell',{grip:1,col:STEEL,metal:1}),
  ...[-1,1].map(s=>cap(add(h,[s*.05,0,0]),sub(add(h,[s*.068,0,0]),mS(u,.085)),.015,'la kettlebell',{grip:1,soft:1,col:STEEL,metal:1})),cap(b,b,.095,'la kettlebell',{col:KBC,sup:o.sup||[]})]}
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
  eq:(q,c,x)=>[...seatSet({banco:1}),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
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
  eq:(q,c,x)=>[...seatSet({banco:1}),...dbV(add(x.g,mS(x.dir,.11)),x.dir),FLOOR()],sup:['foot'],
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
  arms:(q,c,x)=>{const Sm=c.Sm(),C=mixv(add(Sm,[0,.6,.1]),add(L2W(c.thorax,[0,.26,.2]),[0,0,.04]),q.u);x.C=C;return both(s=>handle(add(C,[s*.07,0,0]),[-s,0,0],[s*.25,-1,-.25]))},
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
  arms:()=>both(s=>grip([s*PP('ww',.45),2.25,0],[1,0,0],[0,0,1],(p=>[s*p[0],p[1],p[2]])(PP('wpole',[.6,-1,-.3]))))}));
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
/* ===== BIBLIOTECA 8 · CLAUDE 2 (23-dic): figuras de kinesiología, traídas de YUNQUE Kine (kine/figuras3d.js) ===== */
{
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
const martillo=hf=>{const G=L2W(hf,[0,-.07,.012]),a=mS(hf.x,-1),T=add(G,mS(a,.17));return [cap(sub(G,mS(a,.05)),T,.013,'el martillo',{grip:1,col:[.55,.38,.22]}),cap(sub(T,mS(hf.y,.05)),add(T,mS(hf.y,.06)),.02,'el martillo',{grip:1,col:STEEL,metal:1})]};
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
const PP=(k,d)=>{const P=globalThis.__P;return P&&P[k]!=null?P[k]:d};
/* ===== BIBLIOTECA 8 · tanda nueva (23-dic): de pie, estiramientos y cardio ===== */
const PIE={pel:[0,.94,0]};
const piesPie=(w=.11)=>({L:flat(w,0,6,0,[0,0,1]),R:flat(-w,0,-6,0,[0,0,1])});
const derecho=(t=4)=>({t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=t});
/* paso en el lugar: la pierna de apoyo plana, la otra sube (u de -1 a 1: izquierda / derecha) */
const pasoLugar=(q,hf,kn,af=10)=>{const uL=Math.max(0,-q.u),uR=Math.max(0,q.u);
  return {L:uL>.01?{fk:{hf:hf*uL,kn:kn*uL,ha:2,af:af*uL}}:flat(.1,0,6,0,[0,0,1]),R:uR>.01?{fk:{hf:hf*uR,kn:kn*uR,ha:2,af:af*uR}}:flat(-.1,0,-6,0,[0,0,1])}};
const braceo=(q,amp=35,el=90)=>({L:{fk:{sf:amp*q.u,sa:10,el,pr:70}},R:{fk:{sf:-amp*q.u,sa:10,el,pr:70}}});
const alterna=(lab0,labL,labR,d=.45)=>[{q:{u:0,c:.3},h:.2,lab:lab0},{q:{u:-1,c:1},d,lab:labL},{q:{u:0,c:.5},d},{q:{u:1,c:1},d,lab:labR},{q:{u:0,c:.5},d}];
KINE3D.push(
/* tricepsE · estiramiento de tríceps: codo arriba y la otra mano lo empuja hacia atrás */
{id:'eTriceps',grp:'v',n:'Estiramiento de tríceps',sub:'Codo arriba · la otra mano lo lleva atrás',P:[],St:['triceps:R','dorsal:R'],Sx:[],cam:[0,1.35,0],dist:2.9,yaw:.7,
  base:PIE,keys:[{q:{t:0,c:0},h:.4,lab:'De pie, brazos abajo'},{q:{t:1,c:1},d:1.6,h:2.5,lab:'Codo derecho arriba, la mano a la espalda · mantén 20–30 s'},{q:{t:0,c:0},d:1.4,lab:'Baja lento y cambia de lado'}],
  legs:()=>piesPie(),
  arms:(q,c)=>{const t=ease(q.t),R={fk:{sf:lerp(3,168,t),sa:lerp(8,4,t),el:lerp(10,150,t),tw:0,pr:70}},r=solveArm(-1,R,c),E=add(r.E,mS(c.thorax.z,.0)),
    G=mixv(L2W(c.pelvis,[.2,-.05,.05]),add(E,[.05,.03,.04]),t);return {L:t<.15?REST(1):handle(G,nrm([0,-1,-.4]),[1,-.3,-.6]),R}},
  eq:()=>[FLOOR()],sup:['foot','hand','arm'],
  rules:[{t:'Codo bien arriba, junto a la cabeza',f:(a,x)=>x.q.t<.97?null:a.shR>=150},{t:'Codo doblado al máximo',f:(a,x)=>x.q.t<.97?null:a.elbR>=135},derecho(6),R_.info('Tensión suave en la parte de atrás del brazo; sin arquear la espalda')],mob:['hombro','codo']},

/* hombroPostE · estiramiento de hombro posterior: brazo cruzado al frente, el otro antebrazo lo acerca */
{id:'eHombroPost',grp:'v',n:'Estiramiento de hombro posterior',sub:'Brazo cruzado al frente · el otro lo acerca',P:[],St:['delt_post:R','esp_alta:R'],Sx:[],cam:[0,1.3,.1],dist:2.9,yaw:.35,
  base:PIE,keys:[{q:{t:0,c:0},h:.4,lab:'De pie, brazos abajo'},{q:{t:1,c:1},d:1.6,h:2.5,lab:'Cruza el brazo derecho y acércalo con el otro · mantén 20–30 s'},{q:{t:0,c:0},d:1.4,lab:'Suelta y cambia de lado'}],
  legs:()=>piesPie(),
  arms:(q,c)=>{const t=ease(q.t),S=c.S(-1),G=mixv(add(S,[-.02,-.62,.08]),add(c.S(1),[.0,-.05,.47]),t),
    R=t<.08?REST(-1):{ik:{G,h:nrm(mixv([0,-1,0],[1,0,-.15],t)),n:nrm(mixv([1,0,0],[0,0,-1],t)),pole:[-.3,-1,-.2],flat:1}},r=solveArm(-1,R,c),M=mixv(r.E,r.W,.25),
    GL=mixv(L2W(c.pelvis,[.2,-.05,.05]),add(M,[0,-.01,.075]),t);return {L:t<.15?REST(1):handle(GL,nrm([-1,0,-.3]),[1,-.6,-.2]),R}},
  eq:()=>[FLOOR()],sup:['foot','hand','arm','fore'],
  rules:[{t:'Brazo cruzado a la altura del pecho',f:(a,x)=>{const r=x.arms[1];return x.q.t<.97?null:r.W[0]>.05&&Math.abs(r.E[1]-r.S[1])<=.12}},{t:'Codo estirado',f:(a,x)=>x.q.t<.97?null:a.elbR<=12},derecho(5),R_.info('Hombro abajo, sin encogerlo')],mob:['hombro']},

/* lateralE / dorsalE · inclinación lateral con los brazos arriba */
{id:'eLateral',grp:'v',n:'Estiramiento lateral de tronco',sub:'Brazos arriba · inclínate a un lado y al otro',P:[],St:['dorsal','core'],Sx:[],cam:[0,1.25,0],dist:3.3,yaw:.05,
  base:PIE,keys:[{q:{u:0,a:0,c:0},h:.3,lab:'De pie, pies al ancho de caderas'},{q:{u:0,a:1,c:.3},d:1.2,lab:'Sube los brazos y toma una muñeca'},{q:{u:1,a:1,c:1},d:1.5,h:2,lab:'Inclínate a la izquierda · mantén 15–20 s'},
    {q:{u:0,a:1,c:.3},d:1.2},{q:{u:-1,a:1,c:1},d:1.5,h:2,lab:'Ahora a la derecha'},{q:{u:0,a:1,c:.3},d:1.2},{q:{u:0,a:0,c:0},d:1.2,lab:'Baja los brazos'}],
  pre:q=>{q.ll=-11*q.u;q.tl=-13*q.u;q.nl=-6*q.u},
  legs:()=>piesPie(.13),
  arms:q=>{const a=ease(q.a);return both(s=>({fk:{sf:lerp(3,165,a),sa:lerp(8,-10,a),el:lerp(10,14,a),tw:0,pr:lerp(70,0,a)}}))},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Brazos bien arriba',f:(a,x)=>x.q.a<.97?null:Math.min(a.shL,a.shR)>=150},{t:'Cadera centrada, sin irse al lado',f:(a,x)=>Math.abs(x.c.pelvis.o[0])<=.03},
         {t:'Se inclina de lado, sin girar ni ir adelante',f:a=>Math.abs(a.lf)<=6},R_.info('Respira hacia el costado que se estira')],mob:['columna','hombro']},

/* abrazoDinamico · abrazos dinámicos: abre los brazos y abrázate, alternando el brazo de arriba */
{id:'eAbrazo',grp:'v',n:'Abrazos dinámicos',sub:'Abre los brazos y abrázate',P:[],St:['pec_med','esp_alta','delt_post'],Sx:[],cam:[0,1.3,.1],dist:3.2,yaw:.2,
  base:PIE,keys:[{q:{u:0,c:.3},h:.2,lab:'De pie, brazos abiertos a los lados'},{q:{u:1,c:1},d:.8,h:.3,lab:'Abrázate, manos a la espalda'},{q:{u:0,c:.5},d:.8,lab:'Abre bien los brazos, pecho al frente'},{q:{u:1,c:1},d:.8,h:.3,lab:'Abrázate otra vez'},{q:{u:0,c:.3},d:.8}],
  legs:()=>piesPie(),
  arms:q=>{const u=ease(q.u);return {L:{fk:{sf:lerp(10,84,u),sa:lerp(86,-26,u),el:lerp(8,96,u),tw:0,pr:lerp(0,50,u)}},R:{fk:{sf:lerp(10,96,u),sa:lerp(86,-12,u),el:lerp(8,80,u),tw:0,pr:lerp(0,50,u)}}}},
  eq:()=>[FLOOR()],sup:['foot','hand','arm','fore'],
  rules:[{t:'Abre con los brazos a la altura del pecho',f:(a,x)=>x.q.u>.03?null:x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.25)},derecho(5),R_.info('Ritmo suave; 10 a 15 veces')],mob:['hombro']},

/* espaldaAltaE · estiramiento de espalda alta: brazos al frente, redondea arriba */
{id:'eEspaldaAlta',grp:'v',n:'Estiramiento de espalda alta',sub:'Brazos al frente · redondea la espalda alta',P:[],St:['esp_alta','trapecio','delt_post'],Sx:[],cam:[0,1.25,.1],dist:3.1,yaw:-1.05,
  base:PIE,keys:[{q:{t:0,c:0},h:.4,lab:'De pie, brazos al frente'},{q:{t:1,c:1},d:1.6,h:2.5,lab:'Empuja las manos lejos y redondea la espalda alta · mantén 20 s'},{q:{t:0,c:0},d:1.4,lab:'Vuelve derecho'}],
  pre:q=>{const t=ease(q.t);q.tf=24*t;q.nf=18*t;q.lf=3*t;q.rp=2*t},
  legs:()=>piesPie(.13),
  arms:q=>{const t=ease(q.t);return both(s=>({fk:{sf:lerp(85,96,t),sa:lerp(2,-6,t),el:6,tw:0,pr:lerp(0,15,t)}}))},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Brazos estirados al frente',f:a=>Math.max(a.elbL,a.elbR)<=10},{t:'Se redondea la espalda alta, no la baja',f:(a,x)=>x.q.t<.97?null:x.q.tf>=18&&Math.abs(a.lf)<=6},R_.info('Separa los omóplatos y respira hacia la espalda')],mob:['columna','hombro']},

/* jumpingJacks · saltos de tijera */
{id:'cJacks',grp:'v',n:'Saltos de tijera',sub:'Piernas y brazos se abren a la vez',P:['gemelos','delt_lat'],Sx:['cuad','gluteo'],cam:[0,1.05,.05],dist:3.6,yaw:.08,
  base:PIE,keys:[{q:{u:0,c:.3},h:.15,lab:'Pies juntos, brazos abajo'},{q:{u:1,c:1},d:.45,h:.12,lab:'Salta abriendo piernas y brazos'},{q:{u:0,c:.3},d:.45,h:.12,lab:'Salta y cierra'}],
  pre:q=>{const j=Math.sin(Math.PI*clamp(q.u,0,1));q.pel=[0,.94+.05*j,0]},
  legs:q=>{const u=ease(q.u),j=.05*Math.sin(Math.PI*clamp(q.u,0,1)),f=(w,s)=>{const F=flat(s*w,0,s*lerp(6,14,u),j>0.004?12:0,[s*.3,0,1]);F.ik.A=add(F.ik.A,[0,j,0]);return F};return {L:f(lerp(.1,.3,u),1),R:f(lerp(.1,.3,u),-1)}},
  arms:q=>{const u=ease(q.u);return both(s=>({fk:{sa:lerp(10,165,u),sf:lerp(3,8,u),el:lerp(10,12,u),tw:0,pr:lerp(70,0,u)}}))},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Arriba, manos sobre la cabeza',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.W[1]>r.S[1]+.25)},{t:'Piernas bien abiertas',f:(a,x)=>x.q.u<.97?null:Math.abs(x.legs[0].A[0]-x.legs[1].A[0])>=.5},derecho(5),R_.info('Aterriza suave en la punta del pie')],mob:['hombro','cadera','tobillo']},

/* trotarLugar · trote en el lugar */
{id:'cTroteLugar',grp:'v',n:'Trote en el lugar',sub:'Rodillas suaves, brazos acompañan',P:['gemelos','cuad'],Sx:['flexores','gluteo'],cam:[0,1,.05],dist:3.5,yaw:-1.05,
  base:PIE,keys:alterna('De pie, codos a 90°','Sube la rodilla izquierda','Sube la derecha',.32),
  legs:q=>pasoLugar(q,45,75,-15),arms:q=>braceo(q,30,90),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[derecho(6),{t:'Codos en 90°',f:a=>Math.abs(a.elbL-90)<=8&&Math.abs(a.elbR-90)<=8},R_.info('Apoya la parte de adelante del pie; respira por la nariz')],mob:['cadera','rodilla','tobillo']},

/* skipping · rodillas arriba */
{id:'cSkipping',grp:'v',n:'Skipping (rodillas arriba)',sub:'Muslo hasta la cadera, rápido',P:['flexores','cuad'],Sx:['gemelos','core'],cam:[0,1,.05],dist:3.5,yaw:-1.05,
  base:PIE,keys:alterna('De pie, codos a 90°','Rodilla izquierda a la altura de la cadera','Ahora la derecha',.28),
  legs:q=>pasoLugar(q,88,95,-20),arms:q=>braceo(q,45,90),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[derecho(6),{t:'Muslo hasta la horizontal',f:(a,x)=>Math.abs(x.q.u)<.97?null:Math.max(a.hipFL,a.hipFR)>=80},R_.info('Tronco alto; no te tires hacia atrás')],mob:['cadera','rodilla']},

/* talonesGluteo · talones al glúteo */
{id:'cTalones',grp:'v',n:'Talones al glúteo',sub:'El talón busca el glúteo',P:['isquios'],Sx:['gemelos','cuad'],cam:[0,1,.05],dist:3.5,yaw:-1.05,
  base:PIE,keys:alterna('De pie, codos a 90°','Talón izquierdo al glúteo','Ahora el derecho',.3),
  legs:q=>pasoLugar(q,8,125,25),arms:q=>braceo(q,30,90),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[derecho(6),{t:'Rodilla apunta al suelo, el muslo no sube',f:a=>Math.max(a.hipFL,a.hipFR)<=15},{t:'Talón cerca del glúteo',f:(a,x)=>Math.abs(x.q.u)<.97?null:Math.max(a.kneeL,a.kneeR)>=115},R_.info('Suave y rítmico, en la punta del pie')],mob:['rodilla']},

/* sombraBoxeo · sombra de boxeo: guardia y golpes rectos alternados */
{id:'cBoxeo',grp:'v',n:'Sombra de boxeo',sub:'Guardia arriba · golpes rectos',P:['delt_ant','triceps'],Sx:['core','pec_med','gemelos'],cam:[0,1.25,.1],dist:3.3,yaw:-.7,
  base:{pel:[0,.92,0],ry:-14},keys:alterna('Guardia: manos junto a la cara','Recto con la izquierda','Recto con la derecha',.32),
  pre:q=>{q.lr=6*q.u;q.tr=8*q.u},
  legs:()=>({L:flat(.12,.16,10,0,[.3,0,1]),R:flat(-.1,-.16,-25,8,[-.3,0,1])}),
  arms:q=>{const g={sf:58,sa:16,el:128,tw:0,pr:70},p={sf:88,sa:6,el:4,tw:0,pr:80},m=(t)=>Object.fromEntries(Object.keys(g).map(k=>[k,lerp(g[k],p[k],t)]));
    return {L:{fk:m(ease(Math.max(0,-q.u)))},R:{fk:m(ease(Math.max(0,q.u)))}}},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'La otra mano queda en guardia',f:(a,x)=>Math.abs(x.q.u)<.97?null:(x.q.u>0?a.elbL:a.elbR)>=110},{t:'Brazo estirado al golpear',f:(a,x)=>Math.abs(x.q.u)<.97?null:(x.q.u>0?a.elbR:a.elbL)<=10},R_.info('Gira la cadera con el golpe; mentón abajo')],mob:['hombro','codo']},
);
/* ===== suelo: boca arriba, de lado, boca abajo y en cuatro apoyos ===== */
const SUP={pel:[0,.12,0],rp:-90,nf:12};
const supAdj=(q,c)=>{const S=c.Sm();return [0,.145-S[1],-.42-S[2]]};
const palmasSuelo=()=>both(s=>palm([s*.25,.017,.1],s,[s,.3,0],[0,0,1]));
const doblada=s=>flat(s*.14,.36,s*6,0,[s*.3,1,.3]);
const SUPSUP=['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'];
const pegado={t:'Cabeza, hombros y glúteos apoyados',f:(a,x)=>x.c.Sm()[1]<=.16&&x.c.pelvis.o[1]<=.18};
KINE3D.push(
/* transverso / respiración diafragmática: boca arriba, manos en el abdomen */
{id:'sTransverso',grp:'k',n:'Activación del transverso',sub:'Boca arriba · manos bajo el ombligo',P:['core'],Sx:[],cam:[0,.35,.05],dist:3.2,yaw:-1.35,
  base:SUP,keys:[{q:{b:0,c:.2},h:.6,lab:'Rodillas dobladas, manos en el abdomen'},{q:{b:1,c:.6},d:2,h:.5,lab:'Inhala: el abdomen sube bajo las manos'},{q:{b:0,c:1},d:2,h:2,lab:'Exhala y lleva el ombligo suave hacia adentro · mantén 10 s'},{q:{b:0,c:.2},d:1,lab:'Suelta y repite'}],
  pre:q=>{q.lf=-2*q.b;q.tf=-2*q.b},adjust:supAdj,
  legs:()=>both(doblada),
  arms:(q,c)=>both(s=>palmOn(L2W(c.pelvis,[s*.07,.13,.17+.01*q.b]),c.pelvis.z,[-s*.5,0,.85],[s*.9,-.2,-.3])),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'Rodillas dobladas, pies apoyados',f:a=>Math.min(a.kneeL,a.kneeR)>=70},pegado,{t:'La espalda no se arquea',f:a=>Math.abs(a.lf)<=4},R_.info('Respira normal mientras aprietas; la espalda no se mueve')],mob:['columna']},

/* elevación de pierna recta */
{id:'sPiernaRecta',grp:'k',n:'Elevación de pierna recta',sub:'Boca arriba · la otra rodilla doblada',P:['cuad:R','flexores:R'],Sx:['core'],cam:[0,.35,.15],dist:3.6,yaw:-1.3,
  base:SUP,keys:[{q:{u:0,c:.2},h:.5,lab:'Pierna estirada, muslo apretado'},{q:{u:1,c:1},d:1.5,h:.6,lab:'Sube la pierna recta hasta la otra rodilla'},{q:{u:0,c:.2},d:2.2,lab:'Baja lento sin soltar el muslo'}],
  adjust:supAdj,
  legs:q=>({L:doblada(1),R:{fk:{hf:lerp(1,45,ease(q.u)),kn:0,ha:2,af:12}}}),
  arms:()=>palmasSuelo(),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'Rodilla de la pierna que sube bien estirada',f:a=>a.kneeR<=3},{t:'Sube hasta la altura de la otra rodilla',f:(a,x)=>x.q.u<.97?null:a.hipFR>=40&&a.hipFR<=50},pegado,R_.info('Si la rodilla se dobla al subir, vuelve a la isometría de cuádriceps')],mob:['cadera']},

/* isometría de cuádriceps con toalla */
{id:'sIsoCuad',grp:'k',n:'Isometría de cuádriceps con toalla',sub:'Piernas estiradas · empuja la toalla con la rodilla',P:['cuad:R'],Sx:[],cam:[0,.3,.2],dist:3.4,yaw:-1.25,
  base:SUP,keys:[{q:{u:0,c:.2},h:.5,lab:'Toalla enrollada bajo la rodilla'},{q:{u:1,c:1},d:.8,h:2.5,lab:'Aprieta el muslo y empuja la toalla · 10 s'},{q:{u:0,c:.2},d:1,lab:'Suelta y repite'}],
  adjust:supAdj,
  legs:q=>({L:{fk:{hf:0,kn:1,ha:3,af:15}},R:{fk:{hf:lerp(5,2,q.u),kn:lerp(9,0,q.u),ha:3,af:lerp(12,20,q.u)}}}),
  arms:()=>palmasSuelo(),
  eq:(q,c,x)=>{const K=x.legs[1].K;return [cap([K[0]-.12,.045,K[2]],[K[0]+.12,.045,K[2]],.045,'la toalla',{sup:['thigh','shin'],col:[.85,.85,.82]}),FLOOR()]},sup:SUPSUP,
  rules:[{t:'Rodilla estirada al apretar',f:(a,x)=>x.q.u<.97?null:a.kneeR<=2},{t:'Punta del pie hacia ti',f:a=>a.ankR>=10},pegado,R_.info('Sin dolor o con dolor leve (3/10 o menos)')],mob:['rodilla']},

/* deslizamiento de talón */
{id:'sDeslizTalon',grp:'k',n:'Deslizamiento de talón',sub:'Boca arriba · el talón se desliza hacia el glúteo',P:['isquios:R'],Sx:['cuad:R'],cam:[0,.35,.2],dist:3.5,yaw:-1.3,
  base:SUP,keys:[{q:{u:0,c:.2},h:.5,lab:'Piernas estiradas'},{q:{u:1,c:1},d:2,h:.5,lab:'Desliza el talón hacia el glúteo'},{q:{u:0,c:.2},d:2,lab:'Vuelve a estirar lento'}],
  adjust:supAdj,
  legs:q=>{const u=ease(q.u),b=lerp(78,0,u)*D;return {L:{fk:{hf:0,kn:1,ha:3,af:15}},R:{ik:{A:[-.14,lerp(.13,.075,u),lerp(.925,.42,u)],f:[0,Math.sin(b),Math.cos(b)],u:[0,Math.cos(b),-Math.sin(b)],pole:[-.2,1,0]}}}},
  arms:()=>palmasSuelo(),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'El talón no se despega del suelo',f:(a,x)=>x.legs[1].A[1]<=.14},pegado,R_.info('Llega solo hasta una tensión tolerable')],mob:['rodilla','cadera']},

/* puente con marcha */
{id:'sPuenteMarcha',grp:'k',n:'Puente con marcha',sub:'Cadera arriba · levanta un pie y luego el otro',P:['gluteo'],Sx:['isquios','core'],cam:[0,.35,0],dist:3.4,yaw:-1.35,
  base:{...SUP,nf:18},keys:[{q:{up:0,u:0,c:.1},h:.4,lab:'Pies apoyados, rodillas dobladas'},{q:{up:1,u:0,c:.6},d:1.2,h:.3,lab:'Sube la cadera'},{q:{up:1,u:-1,c:1},d:.9,h:.4,lab:'Levanta el pie izquierdo sin que baje la cadera'},
    {q:{up:1,u:0,c:.6},d:.8},{q:{up:1,u:1,c:1},d:.9,h:.4,lab:'Ahora el derecho'},{q:{up:1,u:0,c:.6},d:.8},{q:{up:0,u:0,c:.1},d:1.2,lab:'Baja lento'}],
  pre:q=>{q.rp=-90-24*ease(q.up)},adjust:supAdj,
  legs:(q,c)=>{const base=s=>flat(s*.14,.38,s*6,0,[s*.3,1,.3]),lift=(s,u)=>{const F=base(s),l=solveLeg(s,F,c),v=nrm(sub(l.K,l.H)),hf=Math.atan2(dot(v,c.pelvis.z),-dot(v,c.pelvis.y))*DG,kn=Math.acos(clamp(dot(nrm(sub(l.H,l.K)),nrm(sub(l.A,l.K))),-1,1))*DG;
    return {fk:{hf:lerp(hf,92,u),kn:lerp(180-kn,90,u),ha:2,af:10}}};const uL=ease(Math.max(0,-q.u)),uR=ease(Math.max(0,q.u));return {L:uL>.02?lift(1,uL):base(1),R:uR>.02?lift(-1,uR):base(-1)}},
  arms:()=>palmasSuelo(),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'Pelvis nivelada al levantar el pie',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.02},{t:'Cadera arriba mientras marchas',f:(a,x)=>x.q.up<.97?null:x.c.pelvis.o[1]>=.3},R_.info('Aprieta los glúteos; la cadera no baja')],mob:['cadera']},

/* rotación lumbar acostado */
{id:'sRotLumbar',grp:'k',n:'Rotación lumbar acostado',sub:'Rodillas juntas caen a un lado y al otro',P:[],St:['lumbar','gluteo'],Sx:[],cam:[0,.45,.15],dist:3.3,yaw:-.1,
  base:SUP,keys:[{q:{u:0,c:.2},h:.4,lab:'Rodillas dobladas y juntas, brazos en cruz'},{q:{u:-1,c:1},d:1.6,h:1.2,lab:'Deja caer las rodillas a la izquierda'},{q:{u:0,c:.3},d:1.3},{q:{u:1,c:1},d:1.6,h:1.2,lab:'Ahora a la derecha'},{q:{u:0,c:.2},d:1.3}],
  pre:q=>{q.lr=-26*q.u},adjust:supAdj,
  legs:q=>both(s=>({fk:{hf:60,kn:110,ha:-3,af:5}})),
  arms:()=>both(s=>palm([s*.75,.017,-.4],s,[0,1,-.3],[s,0,0])),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'Hombros apoyados mientras caen las rodillas',f:(a,x)=>x.c.Sm()[1]<=.17},{t:'Rodillas juntas',f:(a,x)=>len(sub(x.legs[0].K,x.legs[1].K))<=.2},R_.info('Hasta donde no duela; respira lento')],mob:['columna','cadera']},
);
/* ángulos fk de una pierna o un brazo ya resueltos (para pasar sin saltos de apoyo a movimiento) */
const fkPierna=(l,c)=>{const v=nrm(sub(l.K,l.H));return {hf:Math.atan2(dot(v,c.pelvis.z),-dot(v,c.pelvis.y))*DG,kn:180-Math.acos(clamp(dot(nrm(sub(l.H,l.K)),nrm(sub(l.A,l.K))),-1,1))*DG}};
const fkBrazo=(r,c)=>{const v=nrm(sub(r.E,r.S));return {sf:Math.atan2(dot(v,c.thorax.z),-dot(v,c.thorax.y))*DG,el:180-Math.acos(clamp(dot(nrm(sub(r.S,r.E)),nrm(sub(r.W,r.E))),-1,1))*DG}};
const CUAD={pel:[0,.52,-.18],rp:80};
const cuadInit=(c0,ex)=>{ex.G=[1,-1].map(s=>{const S=c0.S(s);return [S[0],0,S[2]+.1]});ex.K=[1,-1].map(s=>{const H=c0.H(s);return [H[0],0,H[2]-.42]});
  ex.L0=[1,-1].map((s,i)=>fkPierna(solveLeg(s,tuck(ex.K[i][0],ex.K[i][2]),c0),c0));ex.A0=[1,-1].map((s,i)=>fkBrazo(solveArm(s,{ik:{G:ex.G[i],h:[0,0,1],n:[0,-1,0],pole:[0,0,-1],flat:1}},c0),c0))};
const manoCuad=(ex,i)=>({ik:{G:ex.G[i],h:[0,0,1],n:[0,-1,0],pole:[0,0,-1],flat:1}});
KINE3D.push(
/* frog pumps: plantas juntas, rodillas abiertas, sube la cadera */
{id:'sFrogPump',grp:'c',n:'Frog pumps',sub:'Plantas juntas, rodillas abiertas · sube la cadera',P:['gluteo'],Sx:['aductores','core'],cam:[0,.5,.35],dist:3.2,yaw:-.65,
  base:{...SUP,nf:18},keys:[{q:{up:0,c:.1},h:.3,lab:'Plantas juntas cerca del glúteo, rodillas abiertas'},{q:{up:1,c:1},d:.9,h:.4,lab:'Sube la cadera apretando glúteos'},{q:{up:0,c:.1},d:1.1,lab:'Baja controlado'}],
  pre:q=>{q.rp=-90-16*ease(q.up)},adjust:supAdj,
  legs:()=>both(s=>({ik:{A:[s*.075,.085,.35],f:nrm([s*.25,.1,1]),u:nrm([s,.35,-.1]),pole:[s,1,.2]}})),
  arms:()=>palmasSuelo(),
  eq:()=>[FLOOR()],sup:SUPSUP,
  rules:[{t:'Plantas juntas',f:(a,x)=>Math.abs(x.legs[0].A[0]-x.legs[1].A[0])<=.18},{t:'Rodillas abiertas',f:(a,x)=>Math.abs(x.legs[0].K[0]-x.legs[1].K[0])>=.45},R_.info('Empuja con el borde de los pies; la espalda no se arquea')],mob:['cadera']},

/* almeja: de lado, rodillas dobladas, abre la rodilla de arriba */
{id:'sAlmeja',grp:'k',n:'Almeja (clamshell)',sub:'De lado · rodillas dobladas, abre la de arriba',P:['gluteo:R'],Sx:[],cam:[-.15,.35,.15],dist:3.6,yaw:-.3,
  base:ladoIzq,keys:[{q:{u:0,c:.2},h:.5,lab:'De lado, rodillas dobladas y pies juntos'},{q:{u:1,c:1},d:1.4,h:.6,lab:'Abre la rodilla de arriba sin separar los pies'},{q:{u:0,c:.2},d:2,lab:'Cierra lento'}],
  legs:(q,c)=>{const u=ease(q.u),L={fk:{hf:45,kn:88,ha:0,af:8}},l=solveLeg(1,L,c),A=add(l.A,[0,.105,0]),a=lerp(-8,24,u)*D;return {L,R:{ik:{A,f:l.ft.z,u:l.ft.y,pole:[0,Math.sin(a),Math.cos(a)]}}}},
  arms:()=>({L:{fk:{sf:174,sa:14,el:18,pr:40}},R:palm([.38,.017,.22],-1,[-.2,.6,-1],[0,0,1])}),
  eq:(q,c,x)=>[FLOOR()],sup:['foot','shin','thigh','pelvis','lumbar','thorax','arm','fore','hand','head'],
  rules:[{t:'Pies juntos',f:(a,x)=>len(sub(x.legs[0].A,x.legs[1].A))<=.16},{t:'Cadera apilada, sin rodar hacia atrás',f:(a,x)=>Math.abs(x.c.pelvis.z[1])<=.1},R_.info('Movimiento corto y lento; la pelvis no se mueve')],mob:['cadera']},

/* cobra suave / extensión en prono: la cadera queda en el suelo */
{id:'pCobra',grp:'k',n:'Extensión en prono (cobra suave)',sub:'Boca abajo · la cadera no se despega',P:[],St:['core','flexores'],Sx:['lumbar'],cam:[0,.4,.1],dist:3.4,yaw:-1.35,
  base:{pel:[0,.12,0],rp:90,nf:0},keys:[{q:{u:0,c:.2},h:.5,lab:'Boca abajo, manos bajo los hombros'},{q:{u:1,c:1},d:1.8,h:1.5,lab:'Estira los brazos y sube el pecho · cadera en el suelo'},{q:{u:0,c:.2},d:1.8,lab:'Baja lento'}],
  pre:q=>{const u=ease(q.u);q.lf=-24*u;q.tf=-16*u;q.nf=8*u},
  adjust:(q,c)=>{const P=L2W(c.pelvis,[0,0,.1]);return [0,.105-P[1],0]},
  init:(c0,ex)=>{ex.G=[1,-1].map(s=>{const S=c0.S(s);return [S[0]+s*.06,0,S[2]+.12]})},
  legs:()=>both(s=>({fk:{hf:8,kn:2,ha:4,af:-40}})),
  arms:(q,c,x,ex)=>both(s=>({ik:{G:ex.G[s>0?0:1],h:[0,0,1],n:[0,-1,0],pole:[s,.2,-.6],flat:1}})),
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Cadera apoyada en el suelo',f:(a,x)=>L2W(x.c.pelvis,[0,0,.1])[1]<=.12},{t:'Hombros abajo, cuello largo',f:(a,x)=>x.q.nf>=0},R_.info('Si el dolor baja de la pierna hacia la espalda, es buena señal; si se va más lejos, suspende')],mob:['columna']},

/* bird dog: brazo y pierna contrarios en cuatro apoyos */
{id:'qBirdDog',grp:'k',n:'Bird dog (cuadrupedia)',sub:'Brazo y pierna contrarios · espalda quieta',P:['lumbar','gluteo'],Sx:['core','delt_ant'],cam:[0,.6,.1],dist:3.4,yaw:-1.3,
  base:CUAD,keys:[{q:{u:0,c:.2},h:.4,lab:'Cuatro apoyos, espalda como una mesa'},{q:{u:1,c:1},d:1.5,h:1.5,lab:'Estira el brazo derecho y la pierna izquierda · 3 s'},{q:{u:0,c:.3},d:1.4},
    {q:{u:-1,c:1},d:1.5,h:1.5,lab:'Ahora brazo izquierdo y pierna derecha'},{q:{u:0,c:.2},d:1.4}],
  init:cuadInit,
  legs:(q,c,x,ex)=>{const m=(i,s,u)=>{const t=tuck(ex.K[i][0],ex.K[i][2]);if(u<.01)return t;const H=c.H(s),B=[ex.K[i][0],H[1]-.02,H[2]-.8685],A=add(mixv(t.ik.A,B,u),[0,.12*Math.sin(Math.PI*u),0]),
    f=nrm(mixv(t.ik.f,[0,-.75,-1],u)),uu=nrm(perp(mixv(t.ik.u,[0,-1,.2],u),f));return {ik:{A,f,u:uu,pole:nrm(mixv([0,-1,0],[0,-1,0],u))}}};return {L:m(0,1,ease(Math.max(0,q.u))),R:m(1,-1,ease(Math.max(0,-q.u)))}},
  arms:(q,c,x,ex)=>{const m=(i,s,u)=>{const S=c.S(s),T=[ex.G[i][0],S[1]+.1,S[2]+.615],G=add(mixv(ex.G[i],T,u),[0,.15*Math.sin(Math.PI*u),0]);return {ik:{G,h:nrm(mixv([0,0,1],[0,.05,1],u)),n:[0,-1,0],pole:[s*.3,-1,-.3],flat:1}}};
    return {L:m(0,1,ease(Math.max(0,-q.u))),R:m(1,-1,ease(Math.max(0,q.u)))}},
  eq:()=>[FLOOR()],sup:['foot','hand','shin','thigh'],
  rules:[{t:'Brazo y pierna estirados en línea con el tronco',f:(a,x)=>Math.abs(x.q.u)<.97?null:(x.q.u>0?a.kneeL<=8&&a.shR>=160:a.kneeR<=8&&a.shL>=160)},{t:'Cadera nivelada, sin girar',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.03},R_.info('Mantén 3 s; no arquees la espalda')],mob:['cadera','hombro']},

/* balanceo en cuatro apoyos (muñecas) */
{id:'qBalanceo',grp:'k',n:'Balanceo en cuatro apoyos',sub:'Manos fijas · el cuerpo va adelante y atrás',P:[],St:['antebrazo'],Sx:[],cam:[0,.55,.1],dist:3.2,yaw:-1.2,
  base:CUAD,keys:[{q:{u:0,c:.2},h:.4,lab:'Cuatro apoyos, manos bajo los hombros'},{q:{u:1,c:1},d:1.5,h:.8,lab:'Lleva el peso adelante, sobre las manos'},{q:{u:-1,c:.6},d:2,h:.6,lab:'Ahora atrás, hacia los talones'},{q:{u:0,c:.2},d:1.2}],
  init:(c0,ex)=>{cuadInit(c0,ex)},
  pre:q=>{q.pel=[0,.52,-.18+(q.u>0?.06:.035)*q.u];q.rp=80+3*Math.max(0,-q.u)},
  legs:(q,c,x,ex)=>({L:tuck(ex.K[0][0],ex.K[0][2]),R:tuck(ex.K[1][0],ex.K[1][2])}),
  arms:(q,c,x,ex)=>({L:manoCuad(ex,0),R:manoCuad(ex,1)}),
  eq:()=>[FLOOR()],sup:['foot','hand','shin','thigh'],
  rules:[{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=40},R_.info('Hasta donde no duela; movimiento lento')],mob:['muneca']},

/* remo boca abajo sin peso (W) */
{id:'pRemoProno',grp:'k',n:'Remo boca abajo sin peso',sub:'Boca abajo · codos atrás formando una W',P:['esp_alta','delt_post'],Sx:['trapecio','lumbar'],cam:[0,.4,0],dist:3.3,yaw:-1.35,
  base:{pel:[0,.12,0],rp:90,nf:0},keys:[{q:{u:0,c:.2},h:.4,lab:'Boca abajo, frente apoyada, brazos a los lados'},{q:{u:1,c:1},d:1.3,h:1.5,lab:'Despega los brazos y junta los omóplatos · 3 s'},{q:{u:0,c:.2},d:1.4,lab:'Baja lento'}],
  pre:q=>{const u=ease(q.u);q.tf=-6*u;q.nf=-q.tf*.6},
  adjust:(q,c)=>{const P=L2W(c.pelvis,[0,0,.1]);return [0,.105-P[1],0]},
  legs:()=>both(s=>({fk:{hf:8,kn:2,ha:4,af:-40}})),
  arms:q=>{const u=ease(q.u);return both(s=>({fk:{sa:lerp(62,70,u),sf:lerp(2,-20,u),el:90,tw:60,pr:70}}))},
  eq:()=>[FLOOR()],sup:['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'],
  rules:[{t:'Codos doblados formando una W',f:a=>Math.min(a.elbL,a.elbR)>=70},{t:'Brazos despegados del suelo arriba',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[1]>=.08)},R_.info('Cuello largo, mirada al suelo; no arquees la espalda baja')],mob:['hombro']},
);
/* ===== de pie con pared, escalón o banda ===== */
const paredAtras=(zw,w=.9,h=1.9)=>box([0,h/2,zw-.04],[w,h/2,.04],'la pared',{sup:['pelvis','lumbar','thorax','head','arm','fore','hand'],col:PARED});
const paredLado=(xw,w=.9,h=1.9)=>box([xw+Math.sign(xw)*.04,h/2,0],[.04,h/2,w],'la pared',{sup:['arm','fore','hand'],col:PARED});
/* pie apoyado en el talón con la punta arriba (toe en grados) */
const talonPie=(x,z,yaw,toe,pole)=>{const y=yaw*D,t=toe*D,f0=[Math.sin(y),0,Math.cos(y)],f=nrm(add(mS(f0,Math.cos(t)),[0,Math.sin(t),0])),u=nrm(add([0,Math.cos(t),0],mS(f0,-Math.sin(t))));
  return {ik:{A:add(add([x,0,z],mS(f,.06)),mS(u,.075)),f,u,pole:pole||add(f0,[0,.2,0])}}};
const altPierna=(L,H,l=.8685)=>{const d=sub(H,L);return Math.sqrt(Math.max(0,l*l-d[0]*d[0]-d[2]*d[2]))};
KINE3D.push(
/* sentadilla isométrica en pared */
{id:'wWallSit',grp:'k',n:'Sentadilla isométrica en pared',sub:'Espalda en la pared · mantén',P:['cuad'],Sx:['gluteo'],cam:[0,.75,.3],dist:3.6,yaw:-1.3,
  base:{pel:[0,.94,-.12]},keys:[{q:{u:0,c:.1},h:.4,lab:'Espalda contra la pared, pies adelante'},{q:{u:1,c:1},d:1.6,h:3,lab:'Baja hasta un ángulo cómodo · mantén 30–45 s'},{q:{u:0,c:.1},d:1.4,lab:'Sube deslizando la espalda'}],
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.79,.55,u),lerp(-.15,-.13,u)];q.rp=lerp(2,4,u);q.nf=-q.rp},
  legs:()=>both(s=>flat(s*.14,.3,s*7,0,[s*.3,.1,1])),
  arms:q=>both(s=>({fk:{sf:3,sa:12,el:10,pr:70}})),
  eq:()=>[paredAtras(-.28),FLOOR()],sup:['foot','pelvis','lumbar','thorax','head','arm','fore','hand'],
  rules:[{t:'Rodillas sobre los tobillos, no por delante',f:(a,x)=>x.legs.every(l=>l.K[2]<=l.A[2]+.08)},{t:'Espalda apoyada en la pared',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=8},R_.info('El dolor debe bajar o quedarse igual mientras mantienes')],mob:['rodilla']},

/* elevación de puntas (tibial) con la espalda en la pared */
{id:'wTibial',grp:'k',n:'Elevación de puntas (tibial)',sub:'Espalda en la pared · sube las puntas de los pies',P:['gemelos'],Sx:[],cam:[0,.6,.2],dist:3.4,yaw:-1.3,
  base:{pel:[0,.9,-.06]},keys:[{q:{u:0,c:.2},h:.4,lab:'Espalda y glúteos en la pared, talones un paso adelante'},{q:{u:1,c:1},d:1,h:.6,lab:'Sube las puntas de los pies lo más alto posible'},{q:{u:0,c:.2},d:1.6,lab:'Baja lento'}],
  pre:q=>{q.rp=-5;q.nf=5},
  adjust:(q,c)=>{const t=lerp(0,30,ease(q.u)),A=talonPie(.11,.17,5,t).ik.A,H=c.H(1);return [0,A[1]+altPierna(A,H,.8697)-H[1],0]},
  legs:q=>{const t=lerp(0,30,ease(q.u));return {L:talonPie(.11,.17,5,t,[0,.1,1]),R:talonPie(-.11,.17,-5,t,[0,.1,1])}},
  arms:()=>both(s=>({fk:{sf:-2,sa:12,el:10,pr:70}})),
  eq:(q,c)=>{const z=L2W(c.thorax,[0,.15,-.12])[2];return [paredAtras(z),FLOOR()]},sup:['foot','pelvis','lumbar','thorax','head','arm','fore','hand'],
  rules:[{t:'Rodillas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=8},{t:'Puntas bien arriba',f:(a,x)=>x.q.u<.97?null:Math.min(a.ankL,a.ankR)>=12},R_.info('Talones fijos en el suelo')],mob:['tobillo']},

/* rodilla a la pared (dorsiflexión) */
{id:'wDorsi',grp:'k',n:'Rodilla a la pared (tobillo)',sub:'Pie cerca de la pared · la rodilla la toca',P:[],St:['gemelos:R'],Sx:[],cam:[0,.65,.15],dist:3.3,yaw:-1.25,
  base:{pel:[0,.9,-.2]},keys:[{q:{u:0,c:.2},h:.4,lab:'Pie de adelante a 10 cm de la pared'},{q:{u:1,c:1},d:1.4,h:.8,lab:'Lleva la rodilla a tocar la pared, talón abajo'},{q:{u:0,c:.2},d:1.4,lab:'Vuelve y repite'}],
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.86,.74,u),lerp(-.12,.1,u)];q.rp=lerp(3,5,u);q.nf=-q.rp},
  legs:(q,c)=>({L:flat(.12,-.5,6,38,[0,.1,1]),R:flat(-.11,.25,-4,0,[0,.1,1])}),
  arms:q=>both(s=>({fk:{sf:lerp(8,14,ease(q.u)),sa:12,el:lerp(15,25,ease(q.u)),pr:70}})),
  eq:()=>[pared(.5),FLOOR()],sup:['foot','shin'],
  rules:[{t:'Talón de adelante en el suelo',f:(a,x)=>x.legs[1].ft.y[1]>.99},{t:'La rodilla va hacia la pared, sobre el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.05}},{t:'Se dobla el tobillo',f:(a,x)=>x.q.u<.97?null:a.ankR>=25},R_.info('Si tocas fácil, aleja el pie 1 cm')],mob:['tobillo']},

/* isometría de rotación externa (marco de puerta o pared al costado) */
{id:'wIsoExt',grp:'k',n:'Isometría de rotación externa',sub:'Codo al costado · el dorso de la mano empuja la pared',P:['delt_post:R'],Sx:[],cam:[-.1,1.1,.2],dist:3,yaw:.25,
  base:{pel:[0,.94,0]},keys:[{q:{p:0,c:.2},h:.5,lab:'De lado a la pared, codo a 90° pegado al cuerpo'},{q:{p:1,c:1},d:.5,h:2.5,lab:'Empuja suave con el dorso de la mano · 10 s'},{q:{p:0,c:.2},d:.6,lab:'Suelta y repite'}],
  legs:()=>piesPie(),
  arms:q=>({L:REST(1),R:{fk:{sa:6,sf:0,el:90,tw:30,pr:90}}}),
  eq:(q,c,x)=>{const W=x.arms[1].W;return [paredLado(W[0]-.065),FLOOR()]},sup:['foot','hand','fore'],
  rules:[{t:'Codo pegado al costado',f:a=>a.shR<=12},{t:'Codo en 90°',f:a=>Math.abs(a.elbR-90)<=5},derecho(3),R_.info('Fuerza suave (30–50 %); sin dolor')],mob:['hombro']},

/* isometría de abducción: el codo empuja la pared hacia afuera */
{id:'wIsoAbd',grp:'k',n:'Isometría de abducción en pared',sub:'Codo doblado · empuja la pared hacia el lado',P:['delt_lat:R'],Sx:[],cam:[-.1,1.1,.2],dist:3,yaw:.25,
  base:{pel:[0,.94,0]},keys:[{q:{p:0,c:.2},h:.5,lab:'De lado a la pared, codo doblado junto al cuerpo'},{q:{p:1,c:1},d:.5,h:2.5,lab:'Empuja la pared con el codo hacia afuera · 10 s'},{q:{p:0,c:.2},d:.6,lab:'Suelta y repite'}],
  legs:()=>piesPie(),
  arms:q=>({L:REST(1),R:{fk:{sa:12,sf:0,el:90,tw:0,pr:90}}}),
  eq:(q,c,x)=>{const E=x.arms[1].E;return [paredLado(E[0]-.05),FLOOR()]},sup:['foot','arm','fore'],
  rules:[{t:'El brazo no se despega del cuerpo',f:a=>a.shR<=15},derecho(3),R_.info('Fuerza suave; el hombro no sube')],mob:['hombro']},

/* ángeles en la pared */
{id:'wAngeles',grp:'k',n:'Ángeles en la pared',sub:'Espalda y brazos en la pared · de W a Y',P:['esp_alta','trapecio'],Sx:['delt_post'],cam:[0,1.2,.2],dist:3.4,yaw:-.25,
  base:{pel:[0,.92,-.05]},keys:[{q:{u:0,c:.3},h:.4,lab:'Espalda en la pared, brazos en W'},{q:{u:1,c:1},d:1.8,h:.4,lab:'Desliza los brazos hacia arriba sin despegarlos'},{q:{u:0,c:.3},d:1.8,lab:'Baja a la W'}],
  pre:q=>{q.rp=-1;q.nf=1},
  legs:()=>both(s=>flat(s*.12,.12,s*7,0,[s*.3,.1,1])),
  arms:q=>{const u=ease(q.u);return both(s=>({fk:{sa:lerp(78,140,u),sf:lerp(-12,-12,u),el:lerp(95,30,u),tw:lerp(-75,-60,u),pr:80}}))},
  eq:(q,c)=>{const z=L2W(c.thorax,[0,.15,-.12])[2];return [paredAtras(z),FLOOR()]},sup:['foot','pelvis','lumbar','thorax','head','arm','fore','hand'],
  rules:[{t:'Brazos detrás, en el plano de la pared',f:(a,x)=>x.arms.every(r=>r.E[2]<=x.c.thorax.o[2]+.04)},derecho(4),R_.info('La zona lumbar no se despega; si cuesta, baja menos los brazos')],mob:['hombro']},
);
KINE3D.push(
/* zancada lateral / estiramiento de aductores de pie */
{id:'lZancadaLat',grp:'k',n:'Zancada lateral',sub:'Pies abiertos · baja hacia un lado, la otra pierna estirada',P:['gluteo','cuad'],Sx:['aductores'],cam:[0,.85,.2],dist:3.9,yaw:.12,
  base:{},keys:[{q:{u:0,c:.2},h:.4,lab:'Pies bien abiertos, puntas un poco afuera'},{q:{u:-1,c:1},d:1.6,h:.6,lab:'Baja hacia la derecha, cadera atrás · la izquierda estirada'},{q:{u:0,c:.4},d:1.3,lab:'Vuelve al centro'},
    {q:{u:1,c:1},d:1.6,h:.6,lab:'Ahora hacia la izquierda'},{q:{u:0,c:.2},d:1.3}],
  pre:q=>{const e=ease(Math.abs(q.u)),s=Math.sign(q.u);q.pel=[s*PP('X',.25)*e,lerp(PP('Y0',.86),PP('Y',.69),e),lerp(0,PP('Z',-.05),e)];q.rp=lerp(3,PP('RP',30),e);q.nf=-q.rp*.7;q.ll=s*PP('LL',0)*e},
  legs:()=>{const W=PP('W',.48),Y=PP('YW',15);return {L:flat(W,0,Y,0,[.5,.1,1]),R:flat(-W,0,-Y,0,[-.5,.1,1])}},
  arms:q=>{const e=ease(Math.abs(q.u));return both(s=>({fk:{sf:lerp(10,70,e),sa:10,el:lerp(15,80,e),pr:80}}))},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[R_.talones,{t:'La rodilla que se dobla sigue la punta del pie',f:(a,x)=>Math.abs(x.q.u)<.5?null:(()=>{const l=x.legs[x.q.u>0?0:1];return Math.abs(l.K[0]-l.A[0])<=.07})()},
    {t:'La otra pierna estirada',f:(a,x)=>Math.abs(x.q.u)<.97?null:(x.q.u>0?a.kneeR:a.kneeL)<=8},{t:'Espalda neutra',f:a=>Math.abs(a.lf)<=10},R_.info('Talones abajo; el peso va atrás, no a la punta')],mob:['cadera','rodilla']},

/* zancada cruzada (curtsy) */
{id:'lCruzada',grp:'k',n:'Zancada cruzada (curtsy)',sub:'El pie de atrás cruza en diagonal',P:['gluteo:L','cuad:L'],Sx:['aductores:L'],cam:[0,.85,.2],dist:3.9,yaw:-.85,
  base:{},keys:[{q:{u:0,c:.1},h:.4,lab:'De pie, pies al ancho de caderas'},{q:{u:1,c:1},d:1.8,h:.3,lab:'Lleva el pie derecho atrás y cruzado, baja'},{q:{u:0,c:.1},d:1.5,lab:'Vuelve empujando con la pierna de adelante'}],
  pre:q=>{const e=ease(q.u);q.pel=[lerp(0,PP('cX',0),e),lerp(.95,PP('cY',.64),e),lerp(0,PP('cZ',-.28),e)];q.rp=lerp(2,PP('cR',10),e);q.nf=-q.rp*.7;q.lr=lerp(0,PP('cLR',-8),e)},
  legs:q=>{const e=ease(q.u),F=flat(-.1,0,-4,0),T=flat(PP('bX',.18),PP('bZ',-.65),10,PP('bH',50)),A=add(mixv(F.ik.A,T.ik.A,e),[0,.08*Math.sin(Math.PI*e),0]);
    return {L:flat(.1,PP('fZ',.05),4,0,[.1,.1,1]),R:{ik:{A,f:nrm(mixv(F.ik.f,T.ik.f,e)),u:nrm(mixv(F.ik.u,T.ik.u,e)),pole:[0,-.1,1]}}}},
  arms:q=>{const e=ease(q.u);return both(s=>({fk:{sf:lerp(8,40,e),sa:10,el:lerp(10,70,e),pr:80}}))},
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla de adelante sobre el pie',f:(a,x)=>{const l=x.legs[0];return Math.abs(l.K[0]-l.A[0])<=.06}},{t:'Talón de adelante abajo',f:(a,x)=>x.legs[0].ft.y[1]>.99},{t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=14},R_.info('Cadera de frente; baja controlado')],mob:['cadera','rodilla']},

/* subida lateral al escalón */
{id:'lSubidaLat',grp:'k',n:'Subida lateral al escalón',sub:'De lado al escalón · sube con la pierna cercana',P:['gluteo:R','cuad:R'],Sx:[],cam:[0,.9,.2],dist:3.8,yaw:.15,
  base:{},keys:[{q:{u:0,c:.3},h:.4,lab:'Pie derecho sobre el escalón, de lado'},{q:{u:1,c:1},d:1.5,h:.4,lab:'Sube empujando con la pierna derecha'},{q:{u:0,c:.5},d:2,lab:'Baja controlado'}],
  pre:q=>{const e=ease(q.u);q.pel=[lerp(PP('sX0',-.16),PP('sX1',-.3),e),lerp(PP('sY0',.93),PP('sY1',1.12),e),0];q.rp=lerp(PP('sR',4),2,e);q.nf=-q.rp*.6;q.ll=lerp(PP('sL',0),0,e)},
  legs:q=>{const e=ease(q.u),F=flat(.06,0,6,0),A=add(F.ik.A,[lerp(0,-.1,e),.05*Math.sin(Math.PI*e)+lerp(0,.17,e),0]);return {L:{ik:{A,f:F.ik.f,u:F.ik.u,pole:[0,.1,1]}},R:flatH(-.34,0,-4,0,.15,[0,.1,1])}},
  arms:()=>both(s=>({fk:{sf:12,sa:10,el:15,pr:70}})),
  eq:()=>[box([-.36,.075,.06],[.18,.075,.2],'el escalón',{sup:['foot'],col:ESC}),FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla sobre el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.06}},{t:'Arriba, rodilla estirada',f:(a,x)=>x.q.u<.995?null:a.kneeR<=8},{t:'Pelvis nivelada',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.04},R_.info('No te impulses con el pie de abajo')],mob:['rodilla','cadera']},

/* bajada lenta desde escalón */
{id:'lBajada',grp:'k',n:'Bajada lenta desde escalón',sub:'De pie en el escalón · el talón libre toca el suelo adelante',P:['cuad:R'],Sx:['gluteo:R'],cam:[0,.9,.2],dist:3.8,yaw:-1.2,
  base:{},keys:[{q:{u:0,c:.3},h:.4,lab:'De pie sobre el escalón en la pierna derecha'},{q:{u:1,c:1},d:3,h:.2,lab:'Baja lento hasta tocar el suelo con el talón · 3 s'},{q:{u:0,c:.3},d:1.5,lab:'Vuelve a subir'}],
  pre:q=>{const e=ease(q.u);q.pel=[-.04,lerp(PP('dY0',1.15),PP('dY1',.86),e),lerp(-.02,PP('dZ',-.12),e)];q.rp=lerp(3,PP('dR',20),e);q.nf=-q.rp*.7},
  legs:q=>{const e=ease(q.u),T=talonPie(.1,PP('dTZ',.3),4,PP('dT',25)),A0=[.1,.32,.12],A=add(mixv(A0,T.ik.A,e),[0,.04*Math.sin(Math.PI*e),.03*Math.sin(Math.PI*e)]);return {L:{ik:{A,f:T.ik.f,u:T.ik.u,pole:[0,.1,1]}},R:flatH(-.1,0,-4,0,.2,[0,.1,1])}},
  arms:q=>both(s=>({fk:{sf:lerp(15,50,ease(q.u)),sa:10,el:20,pr:70}})),
  eq:()=>[box([0,.1,-.02],[.3,.1,.2],'el escalón',{sup:['foot'],col:ESC}),FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla de apoyo sobre el pie, sin irse adentro',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.05}},{t:'Pelvis nivelada',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.04},{t:'Baja hasta el suelo',f:(a,x)=>x.q.u<.97?null:x.legs[0].A[1]<=.16},R_.info('Bajada lenta, 3 s')],mob:['rodilla']},
);
KINE3D.push(
/* extensión de rodilla con banda (TKE) */
{id:'tTKE',grp:'k',n:'Extensión de rodilla con banda',sub:'Banda detrás de la rodilla · estírala entera',P:['cuad:R'],Sx:[],cam:[0,.7,.2],dist:3.4,yaw:-1.2,
  base:{},keys:[{q:{u:0,c:.3},h:.4,lab:'Banda detrás de la rodilla, rodilla un poco doblada'},{q:{u:1,c:1},d:1,h:2,lab:'Estira la rodilla entera contra la banda · 2 s'},{q:{u:0,c:.3},d:1.6,lab:'Suelta lento'}],
  pre:q=>{const e=ease(q.u);q.pel=[-.02,.9,lerp(.05,0,e)];q.rp=lerp(6,2,e);q.nf=-q.rp},
  adjust:(q,c)=>{const e=ease(q.u),A=flat(-.1,0,-4,0).ik.A,H=c.H(-1);return [0,A[1]+altPierna(A,H,lerp(.85,.8697,e))-H[1],0]},
  legs:()=>({L:flat(.12,-.22,6,25,[0,.1,1]),R:flat(-.1,0,-4,0,[0,.1,1])}),
  arms:()=>both(s=>({fk:{sf:10,sa:12,el:20,pr:70}})),
  eq:(q,c,x)=>{const K=x.legs[1].K,P=[-.19,K[1],.9];return [cap(add(K,[-.075,0,0]),P,.01,'la banda',{cable:1,sup:['shin','thigh'],col:BANDA}),cap([-.1,0,.92],[-.1,.9,.92],.03,'el poste',{col:PAINT}),FLOOR()]},sup:['foot','shin'],
  rules:[{t:'Rodilla estirada entera al final',f:(a,x)=>x.q.u<.97?null:a.kneeR<=5},{t:'Talón de adelante en el suelo',f:(a,x)=>x.legs[1].ft.y[1]>.99},R_.info('Aprieta el muslo arriba 2 s')],mob:['rodilla']},

/* sentadilla española con banda */
{id:'tEspanola',grp:'k',n:'Sentadilla española con banda',sub:'Banda detrás de las rodillas · tibias verticales',P:['cuad'],Sx:['gluteo'],cam:[0,.7,.2],dist:3.6,yaw:-1.25,
  base:{},keys:[{q:{u:0,c:.2},h:.4,lab:'Banda gruesa detrás de las rodillas, anclada adelante'},{q:{u:1,c:1},d:2,h:2,lab:'Siéntate atrás con las tibias verticales · mantén'},{q:{u:0,c:.2},d:1.6,lab:'Sube lento'}],
  pre:q=>{const e=ease(q.u);q.pel=[0,lerp(.9,PP('eY',.66),e),lerp(-.04,PP('eZ',-.48),e)];q.rp=lerp(3,PP('eR',12),e);q.nf=-q.rp*.8},
  legs:()=>both(s=>flat(s*.14,0,s*8,0,[s*.3,.1,1])),
  arms:q=>both(s=>({fk:{sf:lerp(10,80,ease(q.u)),sa:10,el:10,pr:80}})),
  eq:(q,c,x)=>{const K=x.legs.map((l,i)=>add(l.K,[(i?-1:1)*.075,0,0]));return [cap(K[0],[.24,K[0][1],1],.012,'la banda',{cable:1,sup:['shin','thigh'],col:BANDA}),cap(K[1],[-.24,K[1][1],1],.012,'la banda',{cable:1,sup:['shin','thigh'],col:BANDA}),cap([-.26,0,1.02],[-.26,.6,1.02],.03,'el ancla',{col:PAINT}),cap([.26,0,1.02],[.26,.6,1.02],.03,'el ancla',{col:PAINT}),FLOOR()]},sup:['foot','shin'],
  rules:[{t:'Tibias casi verticales abajo',f:(a,x)=>x.q.u<.97?null:x.legs.every(l=>ang(sub(l.K,l.A),[0,1,0])<=15)},R_.talones,{t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=18},R_.info('La banda sostiene las rodillas; carga el cuádriceps sin dolor')],mob:['rodilla']},

/* postura del jinete */
{id:'sJinete',grp:'c',n:'Postura del jinete (Ma Bu)',sub:'Pies muy abiertos · muslos casi paralelos',P:['cuad','aductores'],Sx:['gluteo'],cam:[0,.8,.1],dist:3.8,yaw:.1,
  base:{},keys:[{q:{u:0,c:.2},h:.4,lab:'Pies el doble del ancho de hombros'},{q:{u:1,c:1},d:1.8,h:3,lab:'Baja con la espalda recta · mantén'},{q:{u:0,c:.2},d:1.4,lab:'Sube'}],
  pre:q=>{const e=ease(q.u);q.pel=[0,lerp(.86,PP('jY',.66),e),lerp(0,PP('jZ',-.04),e)];q.rp=lerp(2,PP('jR',8),e);q.nf=-q.rp},
  legs:()=>({L:flat(PP('jW',.44),0,PP('jT',20),0,[.6,.1,1]),R:flat(-PP('jW',.44),0,-PP('jT',20),0,[-.6,.1,1])}),
  arms:q=>both(s=>({fk:{sf:lerp(10,85,ease(q.u)),sa:8,el:lerp(15,90,ease(q.u)),pr:80}})),
  eq:()=>[FLOOR()],sup:['foot'],
  rules:[R_.talones,{t:'Rodillas sobre los pies, hacia afuera',f:(a,x)=>x.q.u<.97?null:x.legs.every(l=>Math.abs(l.K[0]-l.A[0])<=.08)},{t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=12},R_.info('Rodillas hacia afuera, sobre los pies')],mob:['cadera','rodilla']},

/* extensión de rodilla sentado en silla */
{id:'cExtRodilla',grp:'k',n:'Extensión de rodilla sentado',sub:'Sentado en una silla · estira la rodilla',P:['cuad:R'],Sx:[],cam:[0,.7,.2],dist:3.2,yaw:-1.2,
  base:SENT,keys:[{q:{u:0,c:.2},h:.4,lab:'Sentado derecho, pies apoyados'},{q:{u:1,c:1},d:1.4,h:2,lab:'Estira la rodilla, pie hacia ti · 2 s'},{q:{u:0,c:.2},d:2,lab:'Baja lento'}],
  legs:q=>({L:piesSent().L,R:{fk:{hf:PP('xh',92),kn:lerp(88,2,ease(q.u)),ha:4,af:lerp(-5,15,ease(q.u))}}}),
  arms:(q,c)=>both(s=>manoMuslo(c,s)),
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot','pelvis','thigh','hand'],
  rules:[{t:'Rodilla estirada arriba',f:(a,x)=>x.q.u<.97?null:a.kneeR<=5},{t:'El muslo no se despega de la silla',f:a=>a.hipFR>=78},derecho(6),R_.info('Aprieta el muslo arriba y baja en 2–3 s')],mob:['rodilla']},

/* elevación de talones sentado */
{id:'cTalonSent',grp:'k',n:'Elevación de talones sentado',sub:'Sentado · peso sobre las rodillas',P:['gemelos'],Sx:[],cam:[0,.6,.2],dist:3.1,yaw:-1.2,
  base:SENT,keys:[{q:{u:0,c:.2},h:.4,lab:'Sentado, pies apoyados, peso sobre las rodillas'},{q:{u:1,c:1},d:1,h:.6,lab:'Sube los talones'},{q:{u:0,c:.2},d:2,lab:'Baja lento'}],
  legs:q=>both(s=>flat(s*.14,.32,s*7,lerp(0,PP('ch',40),ease(q.u)),[s*.25,.2,1])),
  arms:(q,c)=>both(s=>manoMuslo(c,s)),
  eq:()=>[...sillaCasa(),FLOOR()],sup:['foot','pelvis','thigh','hand'],
  rules:[{t:'Sube bien los talones',f:(a,x)=>x.q.u<.97?null:Math.max(a.ankL,a.ankR)<=-20},derecho(6),R_.info('Puedes poner una mochila sobre las rodillas')],mob:['tobillo']},

/* remo con banda de pie */
{id:'tRemoBanda',grp:'k',n:'Remo con banda',sub:'Banda anclada al frente · codos atrás',P:['esp_alta','dorsal'],Sx:['delt_post','biceps'],cam:[0,1.1,.2],dist:3.4,yaw:-1.05,
  base:PIE,keys:[{q:{u:0,c:.2},h:.4,lab:'Brazos al frente, banda tensa'},{q:{u:1,c:1},d:1.2,h:.8,lab:'Tira llevando los codos atrás · junta los omóplatos'},{q:{u:0,c:.2},d:1.8,lab:'Vuelve lento'}],
  legs:()=>piesPie(.13),
  arms:q=>{const u=ease(q.u);return both(s=>({fk:{sf:lerp(82,8,u),sa:lerp(4,14,u),el:lerp(4,108,u),tw:0,pr:lerp(0,0,u)},grip:1}))},
  eq:(q,c,x)=>{const P=[0,1.1,1.15];return [...x.arms.map(r=>cap(L2W(r.hf,[0,-.068,.014]),P,.008,'la banda',{cable:1,col:BANDA})),cap([0,0,1.18],[0,1.9,1.18],.035,'el marco',{col:PAINT}),FLOOR()]},sup:['foot'],
  rules:[{t:'Codos pegados, van atrás',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[2]<=x.c.thorax.o[2]+.06)},derecho(4),R_.info('Hombros abajo; no te tires hacia atrás')],mob:['hombro','codo']},
);
KINE3D.push(
/* halo con kettlebell: la pesa da la vuelta alrededor de la cabeza */
{id:'cHalo',grp:'c',n:'Halo con kettlebell',sub:'La pesa rodea la cabeza, cerca del cuello',P:['delt_lat','trapecio'],Sx:['core','triceps'],cam:[0,1.4,0],dist:3.1,yaw:-.6,
  base:PIE,keys:[{q:{a:0,c:.3},h:.3,lab:'Kettlebell invertida frente al pecho'},{q:{a:.5,c:1},d:1.2,lab:'Llévala por un lado de la cabeza'},{q:{a:1,c:1},d:1.2,lab:'Pasa por detrás de la nuca y vuelve por el otro lado'},{q:{a:0,c:.3},d:.01}],
  legs:()=>piesPie(.14),
  arms:(q,c)=>{const t=q.a*2*Math.PI,N=L2W(c.neck,[0,.1,0]),R=PP('hr',.22),G=add(N,[R*Math.sin(t),PP('hy',-.02)+.03*Math.cos(t),R*Math.cos(t)+.02]),a=nrm([Math.cos(t),0,-Math.sin(t)]);
    return both(s=>grip(add(G,mS(a,s*.045)),a,[0,1,0],[s*.6,-1,.2]))},
  eq:(q,c,x)=>{const G=mid(L2W(x.arms[0].hf,[0,-.078,.02]),L2W(x.arms[1].hf,[0,-.078,.02]));return [cap(add(G,[0,-.01,0]),add(G,[0,.1,0]),.018,'la kettlebell',{grip:1,col:STEEL,metal:1}),disc(add(G,[0,.2,0]),[0,1,0],.08,.12,'la kettlebell',{col:PLATE}),FLOOR()]},sup:['foot'],
  rules:[derecho(5),R_.info('Pesa liviana; mantén el abdomen firme y la cabeza quieta')],mob:['hombro']},
);

EXS.push(...KINE3D);
/* ===== BIBLIOTECA 9 · CLAUDE 2 (23-dic): técnica y máquinas corregidas mirando cada figura ===== */
{
const M9=(id,o)=>Object.assign(EXS.find(e=>e.id===id),o);
const giroH=(s,t)=>{const a=t*Math.PI;return {h:[s*Math.cos(a),0,Math.sin(a)],n:[-s*Math.sin(a),0,Math.cos(a)]}};
/* --- prensas a 45°: plataforma rectangular estriada, carro con discos y asiento --- */
for(const id of['prensaM','prensaAlta','prensaUna']){const b=EXS.find(e=>e.id===id),eq0=b.eq,d=nrm([0,.707,.707]),f=nrm(perp([0,1,0],d));
  M9(id,{cam:[0,.85,.12],dist:4.1,yaw:-1.2,eq:(q,c,x,ex)=>{const P=[];for(const p of eq0(q,c,x,ex)){if(p.name!=='la plataforma'){P.push(p);continue}
    const C0=p.c;for(let i=-6;i<=6;i++){const m=add(C0,mS(f,i*.045));P.push(cap(add(m,[-.29,0,0]),add(m,[.29,0,0]),.022,'la plataforma',{sup:['foot'],col:[.42,.45,.5],metal:1}))}
    const k=add(add(C0,mS(d,.07)),mS(f,-.02));P.push(cap(add(k,[-.62,0,0]),add(k,[.62,0,0]),.022,'el eje del carro',{col:STEEL,metal:1}));
    for(const s of[-1,1]){for(const u of[.45,.5,.55])P.push(disc(add(k,[s*u,0,0]),[1,0,0],.2,.021,'un disco',{col:PLATE}));P.push(disc(add(k,[s*.575,0,0]),[1,0,0],.05,.012,'el collar',{col:STEEL,metal:1}))}}
    for(const v of[-.02,-.1])P.push(cap(L2W(c.pelvis,[-.17,-.17,v]),L2W(c.pelvis,[.17,-.17,v]),.05,'el asiento',{sup:['pelvis','thigh'],col:PAD}));
    return P}})}
/* --- hack y sumo: rodillas en la línea del pie; quedan aprobadas --- */
M9('hackM',{legs:()=>both(s=>flatH(s*PP('hw',.16),PP('hz',.42),s*PP('hy',14),0,.04,[s*PP('hp',.3),0,1])),yaw:-1.25,cam:[0,.95,.1],dist:4,
  rules:[R_.talones,{t:'Rodillas en la línea del pie, no se van adentro',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0])>=Math.abs(l.A[0])-.05)},{t:'Baja profundo',f:(a,x)=>x.q.c<.97?null:Math.min(a.kneeL,a.kneeR)>=95},R_.info('Espalda completa apoyada; no bloquees las rodillas arriba')]});
M9('sumoDL',{rules:[R_.espalda,{t:'Rodillas abiertas, sobre los pies',f:(a,x)=>x.legs.every((l,i)=>(i?a.kneeR:a.kneeL)<50||Math.abs(l.K[0])>=Math.abs(l.A[0])-.03)},{t:'Barra pegada a las piernas',f:(a,x)=>Math.abs(x.bar[2]-x.legs[0].A[2])<=.2},{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=25}],
  keys:[{q:{b:0,rp:PP('r0',46),tf:4,nf:-18,c:.15},h:.4,lab:'Pies anchos, manos por dentro de las piernas'},{q:{b:.45,rp:PP('r1',36),tf:2,nf:-12,c:.7},d:.9,lab:'Empuja el suelo hacia los lados, la barra pegada'},{q:{b:1,rp:0,tf:0,nf:0,c:1},d:.9,h:.4,lab:'Arriba, glúteos firmes'},{q:{b:.45,rp:PP('r1',36),tf:2,nf:-12,c:.7},d:1,lab:'Baja con la espalda recta'},{q:{b:0,rp:PP('r0',46),tf:4,nf:-18,c:.15},d:.8}],
  legs:()=>both(s=>flat(s*PP('sw',.31),PP('sfz',-.04),s*PP('sa',36),0,[s*PP('sp',1),0,1])),yaw:-.7,
  adjust:(q,c,x)=>{const bar=[0,lerp(.225,PP('sb',.77),q.b),.07+PP('sz',.05)*clamp((q.b-.6)/.4,0,1)];x.bar=bar;const off=lerp(.03,PP('so',-.1),q.b),drop=Math.sqrt((UA+FA-.002)**2-.03**2-off**2);return sub([0,bar[1]+HL+drop,bar[2]+PO+off],c.Sm())}});
/* --- bicicleta: manos en la cabeza, el codo busca la rodilla contraria --- */
M9('biciC',{adjust:(q,c)=>{const P=L2W(c.pelvis,[0,0,-.1]);return [0,.11-P[1],0]},sub:'Manos en la cabeza · codo a la rodilla contraria',P:['core'],yaw:-1.05,
  pre:q=>{q.lf=7;q.tf=20;q.nf=12;q.tr=PP('bt',26)*q.a;q.lr=6*q.a},
  arms:(q,c)=>both(s=>({ik:{G:L2W(c.neck,[s*.115,.15,-.015]),h:nrm(add(mS(c.neck.z,-.7),mS(c.neck.x,-s*.5))),n:mS(c.neck.x,-s),pole:add(mS(c.thorax.x,s),mS(c.thorax.z,.25)),flat:1}})),
  rules:[{t:'Hombros despegados del suelo',f:(a,x)=>x.c.Sm()[1]>=.17},{t:'El codo va a la rodilla contraria',f:(a,x)=>Math.abs(x.q.a)<.97?null:(()=>{const u=x.q.a>0;return len(sub(x.legs[u?0:1].K,x.arms[u?1:0].E))<len(sub(x.legs[u?1:0].K,x.arms[u?0:1].E))})()},R_.info('No tires del cuello; gira desde el tronco')],
  keys:[{q:{a:0,c:.6},h:.1,lab:'Piernas arriba, manos en la cabeza'},{q:{a:1,c:1},d:.7,h:.15,lab:'Codo derecho a la rodilla izquierda, estira la otra pierna'},{q:{a:-1,c:1},d:.9,h:.15,lab:'Codo izquierdo a la rodilla derecha'},{q:{a:0,c:.6},d:.5}]});
/* --- abrazos: los brazos cruzan de verdad por delante --- */
M9('eAbrazo',{arms:(q,c)=>{const u=ease(q.u);return both(s=>{const S=c.S(s),O=c.S(-s),A=add(S,[s*.62,0,.02]),B=add(O,s>0?[-.05,-.03,.13]:[.05,-.13,.19]),G=add(mixv(A,B,u),[0,0,.42*Math.sin(Math.PI*u)]),w=giroH(s,u*.93);return {ik:{G,h:w.h,n:w.n,pole:[s*.3,-1,.2],flat:1}}})},
  rules:[{t:'Abre con los brazos a la altura del pecho',f:(a,x)=>x.q.u>.03?null:x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.1)},{t:'Las manos llegan al hombro contrario',f:(a,x)=>x.q.u<.97?null:x.arms[0].W[0]<0&&x.arms[1].W[0]>0},derecho(5),R_.info('Ritmo suave; alterna qué brazo va arriba')]});
M9('eLateral',{arms:q=>{const a=ease(q.a);return both(s=>({fk:{sf:lerp(3,PP('ls',172),a),sa:lerp(8,PP('la',14),a),el:lerp(10,PP('le',26),a),tw:lerp(0,PP('lt',0),a),pr:lerp(70,0,a)}}))}});
/* --- rotación lumbar: gira la pelvis con las rodillas, los hombros quedan en el suelo --- */
M9('sRotLumbar',{yaw:-.55,cam:[0,.35,.1],dist:3.3,base:{pel:[0,.12,0],ry:90,rr:-90,rp:-90,nf:12},adjust:(q,c)=>{const S=c.Sm();return [0,.145+.045*Math.abs(q.u)-S[1],-.42-S[2]]},
  pre:q=>{const t=PP('rt',42)*q.u;q.rp=-90+t;q.lr=-t*.5;q.tr=-t*.5},
  arms:(q,c)=>both(s=>palm([s*.72,.017,-.36],s,[0,1,-.4],[s,0,0])),
  legs:()=>both(s=>({fk:{hf:70,kn:100,ha:-3,af:5}})),
  rules:[{t:'Hombros apoyados mientras caen las rodillas',f:(a,x)=>Math.abs(x.c.S(1)[1]-x.c.S(-1)[1])<=.05},{t:'Rodillas juntas',f:(a,x)=>len(sub(x.legs[0].K,x.legs[1].K))<=.2},{t:'Las rodillas caen al lado',f:(a,x)=>Math.abs(x.q.u)<.97?null:Math.abs(x.legs[0].K[0]+x.legs[1].K[0])/2>=.2},R_.info('Hasta donde no duela; respira lento')]});
{const b=EXS.find(e=>e.id==='sPuenteMarcha'),l0=b.legs;M9('sPuenteMarcha',{legs:(q,c,x,ex)=>{const r=l0(q,c,x,ex);for(const k of['L','R'])if(r[k].fk){const u=ease(Math.abs(q.u));r[k].fk.hf-=26*u}return r}})}
/* --- isometrías de hombro: antebrazo al frente, dorso de la mano (o codo) contra el marco --- */
const marco=(x,z,d)=>box([x-.05,1,z],[.05,1,d],'el marco de la puerta',{sup:['arm','fore','hand'],col:PARED});
M9('wIsoExt',{yaw:.55,arms:()=>({L:REST(1),R:{fk:{sa:6,sf:0,el:90,tw:PP('iw',0),pr:PP('ip',0)}}}),eq:(q,c,x)=>{const H=L2W(x.arms[1].hf,[0,-.05,0]);return [marco(H[0]-.032,H[2],.07),FLOOR()]},
  rules:[{t:'Codo pegado al costado',f:a=>a.shR<=12},{t:'Codo en 90°, antebrazo al frente',f:(a,x)=>Math.abs(a.elbR-90)<=5&&x.arms[1].W[2]>.2},derecho(3),R_.info('Fuerza suave (30–50 %); sin dolor')]});
M9('wIsoAbd',{yaw:.55,arms:()=>({L:REST(1),R:{fk:{sa:10,sf:0,el:90,tw:PP('iw',0),pr:PP('ip',0)}}}),eq:(q,c,x)=>{const E=x.arms[1].E;return [marco(E[0]-.05,E[2]-.03,.22),FLOOR()]}});
/* --- ángeles: de W a Y con las manos hacia arriba --- */
M9('wAngeles',{arms:q=>{const u=ease(q.u);return both(s=>({fk:{sa:lerp(PP('a0',68),PP('a1',138),u),sf:PP('as',-4),el:lerp(PP('e0',105),PP('e1',38),u),tw:lerp(PP('t0',88),PP('t1',80),u),pr:PP('ap',0)}}))},
  rules:[{t:'Manos hacia arriba, forma de W a Y',f:(a,x)=>x.arms.every(r=>r.W[1]>r.E[1]+.1)},{t:'Brazos en el plano de la pared',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.08&&Math.abs(r.W[2]-r.S[2])<=.13)},derecho(4),R_.info('La zona lumbar no se despega; si cuesta, sube menos')]});
/* --- tibial: espalda y glúteos en la pared, talones adelante, suben las puntas --- */
MN.tibial='Tibial anterior';PARTS.shin.push(['tibial',.012,-.14,.026,.022,.12,.022]);
{const TP=(s,q)=>talonPie(s*.11,.24,s*5,lerp(0,32,ease(q.u)),[0,.1,1]);
M9('wTibial',{P:['tibial'],cam:[0,.75,.05],dist:3.9,yaw:-1.35,base:{pel:[0,.9,-.06]},pre:q=>{q.rp=0;q.nf=0},
  adjust:(q,c)=>{const A=TP(1,q).ik.A,H=c.H(1);return [0,A[1]+altPierna(A,H,.8697)-H[1],0]},legs:q=>({L:TP(1,q),R:TP(-1,q)}),
  eq:(q,c)=>[paredAtras(Math.min(L2W(c.thorax,[0,.1,-.12])[2],L2W(c.pelvis,[0,0,-.14])[2]),.55),FLOOR()]})}
/* --- rodilla a la pared: la cámara mira desde el costado abierto --- */
M9('wDorsi',{yaw:-1.75,dist:3.5});
/* --- halo: kettlebell invertida de verdad --- */
M9('cHalo',{eq:(q,c,x)=>{const G=mid(L2W(x.arms[0].hf,[0,-.078,.02]),L2W(x.arms[1].hf,[0,-.078,.02]));return [...kb(G,[0,-1,0]),FLOOR()]}});
/* --- remo con banda: antebrazo horizontal, codo atrás junto a las costillas --- */
M9('tRemoBanda',{arms:q=>{const u=ease(q.u);return both(s=>({fk:{sf:lerp(80,PP('ms',-30),u),sa:lerp(4,8,u),el:lerp(4,PP('me',116),u),tw:0,pr:0},grip:1}))},
  rules:[{t:'Codos atrás, pegados al cuerpo',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[2]<=r.S[2]-.1)},{t:'Antebrazo en línea con la banda',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>Math.abs(r.E[1]-r.W[1])<=.06)},derecho(4),R_.info('Hombros abajo; no te tires hacia atrás')]});
EXS.push(
/* --- remo sentado en polea baja, manilla V --- */
{id:'remoPoleaS',grp:'g',n:'Remo sentado en polea',sub:'Polea baja · manilla V al abdomen',P:['dorsal','esp_alta'],Sx:['biceps','delt_post','trapecio'],cam:[0,.75,.45],dist:4.2,yaw:-1.25,
 base:{pel:[0,.525,-.1]},keys:[{q:{u:0,c:.15},h:.3,lab:'Brazos estirados, espalda recta, rodillas suaves'},{q:{u:1,c:1},d:1.1,h:.6,lab:'Manilla al abdomen, junta los omóplatos'},{q:{u:0,c:.15},d:2,lab:'Vuelve lento sin redondear la espalda'}],
 pre:q=>{q.rp=lerp(8,-5,ease(q.u));q.nf=-q.rp},
 legs:()=>both(s=>({ik:{A:[s*.13,.36,PP('qz',.62)],f:nrm([s*.12,.94,.34]),u:nrm([0,.34,-.94]),pole:[s*.12,1,0]}})),
 arms:(q,c,x)=>{const u=ease(q.u),C=mixv([0,PP('qy',.86),PP('q0',.52)],add(L2W(c.lumbar,[0,.16,.2]),[0,0,0]),u);x.C=C;return both(s=>handle(add(C,[s*.055,0,0]),[-s,0,0],[s*.12,-1,-.7]))},
 eq:(q,c,x)=>{const P=[box([0,.385,-.12],[.17,.04,.3],'el asiento',{sup:['pelvis','thigh'],col:PAD}),cap([0,0,-.3],[0,.35,-.3],.035,'el poste del asiento',{col:PAINT}),box([0,.05,.42],[.04,.05,.78],'la base',{col:PAINT}),box([0,.03,-.34],[.24,.03,.05],'la base',{col:PAINT}),...pilaM(1.25,.4*q.u)];
   const n=nrm([0,-.34,.94]),t=nrm([0,.94,.34]);for(const s of[-1,1]){const m=add(add([s*.13,.36,PP('qz',.62)],mS(n,.1)),mS(t,.05));for(let i=-3;i<=3;i++){const k=add(m,mS(t,i*.042));P.push(cap(add(k,[-.075,0,0]),add(k,[.075,0,0]),.021,'el apoyapiés',{sup:['foot'],col:[.42,.45,.5],metal:1}))}P.push(cap(m,[s*.05,.1,.8],.02,'el soporte',{col:PAINT}))}
   const g=add(x.C,[0,0,.09]),pl=[0,.6,1.13];for(const s of[-1,1])P.push(cap(add(x.C,[s*.055,-.065,0]),add(x.C,[s*.055,.065,0]),.015,'la manilla V',{grip:1,col:STEEL,metal:1}),cap(add(x.C,[s*.055,.065,0]),g,.008,'la manilla V',{grip:1,soft:1,col:STEEL,metal:1}),cap(add(x.C,[s*.055,-.065,0]),g,.008,'la manilla V',{grip:1,soft:1,col:STEEL,metal:1}));
   P.push(cap(g,pl,.005,'el cable',{cable:1,col:STEEL}),disc([0,.6,1.15],[1,0,0],.05,.02,'la polea',{col:STEEL,metal:1}));return [...P,FLOOR()]},sup:['foot'],
 rules:[R_.espalda,{t:'Tronco casi quieto (máx. 10–15°)',f:a=>Math.abs(a.spine)<=15},{t:'Codos atrás, pegados al cuerpo',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[2]<=r.S[2]-.08&&Math.abs(r.E[0])<=.32)},{t:'Rodillas suaves, sin bloquear',f:a=>Math.min(a.kneeL,a.kneeR)>=10},R_.muneca],mob:['hombro','codo']},
/* --- remo a una mano con mancuerna, rodilla y mano en el banco --- */
{id:'remoDB1',grp:'f',n:'Remo a una mano con mancuerna',sub:'Rodilla y mano en el banco · codo a la cadera',P:['dorsal:R','esp_alta:R'],Sx:['delt_post:R','biceps:R','core'],cam:[0,.7,.2],dist:3.6,yaw:-1.2,
 base:{pel:[0,PP('dy',.93),-.1],rp:PP('dr',80),nf:-14},keys:[{q:{u:0,c:.15},h:.3,lab:'Espalda plana, brazo colgando estirado'},{q:{u:1,c:1},d:1.1,h:.5,lab:'Codo hacia la cadera, mancuerna al costado'},{q:{u:0,c:.15},d:1.8,lab:'Baja lento hasta estirar'}],
 legs:(q,c)=>{const t=tuck(.13,-.52);return {L:{ik:{...t.ik,A:add(t.ik.A,[0,.455,0])}},R:flat(-.27,-.16,-8,0,[-.1,0,1])}},
 arms:(q,c)=>{const u=ease(q.u),S=c.S(-1),B=c.S(1);return {L:{ik:{G:[.15,.455,B[2]+.02],h:[0,0,1],n:[0,-1,0],pole:[.5,0,-1],flat:1}},
   R:handle(mixv(add(S,[-.02,-.63,.04]),add(S,[-.03,PP('dh',-.22),PP('dk',-.28)]),u),[1,0,0],[-.12,.7,-1])}},
 eq:(q,c,x)=>[box([.12,.42,.12],[.15,.035,.6],'el banco',{sup:['shin','foot','thigh','hand'],col:PAD}),box([.12,.19,-.38],[.04,.19,.04],'el banco',{col:PAINT}),box([.12,.19,.62],[.04,.19,.04],'el banco',{col:PAINT}),box([.12,.02,-.38],[.2,.02,.04],'el banco',{col:PAINT}),box([.12,.02,.62],[.2,.02,.04],'el banco',{col:PAINT}),...dumbbell(x.arms[1].hf),FLOOR()],sup:['foot'],
 rules:[R_.espalda,{t:'Espalda paralela al suelo, sin girar',f:(a,x)=>Math.abs(x.c.S(1)[1]-x.c.S(-1)[1])<=.04},{t:'El codo sube pegado al cuerpo',f:(a,x)=>x.q.u<.97?null:x.arms[1].E[1]>=x.arms[1].S[1]-.03&&Math.abs(x.arms[1].E[0]-x.arms[1].S[0])<=.12},{t:'Muñeca neutra (máx. 20°)',f:a=>Math.abs(a.wfR)<=20&&Math.abs(a.wdR)<=28}],mob:['hombro','codo']}
);
}
/* ===== BIBLIOTECA 10 · CLAUDE 2 (24-dic): 100 ejercicios más, primero los de gimnasio ===== */
{
const N10=[],kU=(a,b,d,t1=1.2,h1=.4,t2=1.8)=>[{q:{u:0,c:.15},h:.35,lab:a},{q:{u:1,c:1},d:t1,h:h1,lab:b},{q:{u:0,c:.15},d:t2,lab:d}];
const pal=r=>L2W(r.hf,[0,-.078,.02]);
const bbM=(x,o={})=>{const g=x.arms.map(pal);return barbell(mid(g[0],g[1]),nrm(sub(g[0],g[1])),o)};
/* barra corta (Z) con discos chicos */
const bbS=(x,o={})=>{const g=x.arms.map(pal),m=mid(g[0],g[1]),a=nrm(sub(g[0],g[1])),P=[cap(add(m,mS(a,-.42)),add(m,mS(a,.42)),.014,'la barra',{grip:1,sup:o.sup||[],col:STEEL,metal:1})];
  for(const s of[-1,1]){P.push(cap(add(m,mS(a,s*.42)),add(m,mS(a,s*.58)),.022,'la barra',{col:STEEL,metal:1}),disc(add(m,mS(a,s*.425)),a,.036,.01,'el collar',{col:STEEL,metal:1}));for(const u of[.455,.49])P.push(disc(add(m,mS(a,s*u)),a,.125,.016,'un disco',{col:PLATE}));P.push(disc(add(m,mS(a,s*.51)),a,.045,.01,'un disco',{col:STEEL,metal:1}))}return P};
const deg=(a,b,u)=>lerp(a,b,ease(u));
/* kettlebell que sigue a la mano: d = hacia dónde cae la pesa */
const kbH=(r,d,sup=['fore','arm'],R=.13)=>{const h=pal(r),a=r.hf.x,v=nrm(perp(nrm(d),a)),b=add(h,mS(v,R));return [cap(add(h,mS(a,-.05)),add(h,mS(a,.05)),.016,'la kettlebell',{grip:1,col:STEEL,metal:1}),
  ...[-1,1].map(s=>cap(add(h,mS(a,s*.05)),add(add(h,mS(a,s*.068)),mS(v,R-.045)),.015,'la kettlebell',{grip:1,soft:1,sup,col:STEEL,metal:1})),cap(b,b,.095,'la kettlebell',{col:KBC,sup:[...sup,'hand']})]};
/* subir o bajar los hombros (encogimiento): solo con brazos por ik */
const hombrosA=(c,d)=>{if(c._e)return;c._e=1;const o=c.S;c.S=s=>add(o(s),typeof d==='function'?d(s):d)};
const plano=(z0,z1,y=.455,w=.14)=>[box([0,y-.035,(z0+z1)/2],[w,.035,(z1-z0)/2],'el banco',{sup:['pelvis','thigh','hand','lumbar','thorax'],col:PAD}),box([0,(y-.07)/2,z0+.1],[.04,(y-.07)/2,.04],'el banco',{col:PAINT}),box([0,(y-.07)/2,z1-.1],[.04,(y-.07)/2,.04],'el banco',{col:PAINT})];

/* ---------- colgado de la barra ---------- */
const BARRA=(P=[])=>[cap([-1,2.25,0],[1,2.25,0],.016,'la barra',{grip:1,col:STEEL,metal:1}),cap([-1,0,0],[-1,2.4,0],.035,'el poste',{col:PAINT}),cap([1,0,0],[1,2.4,0],.035,'el poste',{col:PAINT}),...P,FLOOR()];
const rab={t:'Rango completo abajo',f:(a,x)=>x.q.c>.12?null:Math.max(a.elbL,a.elbR)<=25},men={t:'Mentón sobre la barra',f:(a,x)=>x.q.c<.97?null:L2W(x.c.neck,[0,.07,.09])[1]>=2.25};
N10.push(clone('dominada',{id:'domNeutra',n:'Dominada con agarre neutro',sub:'Manillas paralelas · palmas enfrentadas',P:['dorsal','biceps'],Sx:['esp_alta','delt_post','antebrazo'],
  arms:()=>both(s=>grip([s*.22,2.25,.02],[0,0,1],[-s,0,0],[s*.25,-1,PP('nz',.15)])),
  keys:[{q:{v:.646,zz:-.0,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Colgado, brazos estirados'},{q:{v:PP('nv',.07),zz:PP('nq',-.16),rp:-6,tf:-8,nf:-14,c:1},d:1.4,h:.4,lab:'Sube hasta pasar el mentón, codos abajo'},{q:{v:.646,zz:-.0,rp:0,tf:0,nf:0,c:.1},d:1.8,lab:'Baja completo'}],
  eq:()=>BARRA([-1,1].flatMap(s=>[cap([s*.22,2.25,-.12],[s*.22,2.25,.14],.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap([s*.22,2.25,-.12],[s*.22,2.36,-.12],.014,'la manilla',{col:STEEL,metal:1}),cap([s*.22,2.25,.14],[s*.22,2.36,.14],.014,'la manilla',{col:STEEL,metal:1}),cap([s*.22,2.36,-.12],[s*.22,2.36,.14],.014,'la manilla',{col:STEEL,metal:1})])).filter(p=>!(p.name==='la barra')).concat([cap([-1,2.38,0],[1,2.38,0],.02,'la viga',{col:PAINT})])}));
N10.push(clone('dominada',{id:'domIso',n:'Dominada isométrica arriba',sub:'Mentón sobre la barra · aguanta',keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},h:.3,lab:'Colgado, brazos estirados'},{q:{v:.03,zz:-.15,rp:-6,tf:-10,nf:-16,c:1},d:1.2,h:3,lab:'Arriba: mantén sin apoyar el mentón'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},d:2.2,lab:'Baja lento'}]}));
N10.push(clone('dominada',{id:'domPecho',n:'Dominada al pecho',sub:'Barra fija · el pecho toca la barra',P:['dorsal','esp_alta'],keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Colgado, brazos estirados'},{q:{v:PP('cv',-.07),zz:PP('cz',-.17),rp:PP('cr',-16),tf:PP('ct',-12),nf:-14,c:1},d:1.1,h:.3,lab:'Tirón fuerte: saca el pecho y toca la barra'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,c:.1},d:1.8,lab:'Baja controlado'}],
  rules:[rab,{t:'La barra llega al pecho',f:(a,x)=>x.q.c<.97?null:L2W(x.c.thorax,[0,.2,.1])[1]>=2.22},R_.muneca]}));
N10.push(clone('dominada',{id:'domL',n:'Dominada en L-sit',sub:'Barra fija · piernas estiradas al frente',P:['dorsal','core'],Sx:['biceps','flexores','esp_alta','antebrazo'],dist:4.1,yaw:-.9,legs:()=>both(s=>({fk:{hf:PP('lh',84),kn:4,ha:2,af:25}})),
  rules:[rab,men,{t:'Piernas estiradas en L',f:a=>Math.min(a.hipFL,a.hipFR)>=75&&Math.max(a.kneeL,a.kneeR)<=10},R_.muneca]}));
N10.push(clone('dominada',{id:'domToalla',n:'Dominada con toalla',sub:'Toallas sobre la barra · agarre de fuerza',P:['dorsal','antebrazo'],Sx:['biceps','esp_alta','delt_post'],
  arms:()=>both(s=>handle([s*.17,PP('ty',2.03),.02],[-s,0,0],[s*.35,-1,.1])),
  keys:[{q:{v:.866,zz:.0,rp:0,tf:0,nf:0,c:.1},h:.4,lab:'Agarra fuerte una toalla en cada mano'},{q:{v:PP('tv',.33),zz:PP('tz',-.15),rp:-4,tf:-8,nf:-12,c:1},d:1.5,h:.4,lab:'Sube llevando los codos a las costillas'},{q:{v:.866,zz:.0,rp:0,tf:0,nf:0,c:.1},d:1.9,lab:'Baja sin soltar la presión'}],
  eq:()=>BARRA([-1,1].flatMap(s=>[cap([s*.17,2.25,.018],[s*.17,1.86,.02],.02,'la toalla',{grip:1,cable:1,col:[.75,.73,.68]}),cap([s*.17,2.25,-.018],[s*.17,1.9,-.004],.02,'la toalla',{grip:1,cable:1,col:[.68,.66,.6]}),cap([s*.17-.03,2.268,0],[s*.17+.03,2.268,0],.022,'la toalla',{col:[.75,.73,.68]})])),
  rules:[rab,{t:'Manos a la altura del pecho arriba',f:(a,x)=>x.q.c<.97?null:Math.min(a.elbL,a.elbR)>=100},R_.info('Aprieta la toalla todo el tiempo')]}));
N10.push(clone('dominada',{id:'colgarseB',n:'Colgarse de la barra',sub:'Agarre firme · hombros activos',P:['antebrazo'],Sx:['dorsal','trapecio'],arms:()=>both(s=>grip([s*.23,2.25,0],[1,0,0],[0,0,1],[s*.45,-1,-.35])),
  keys:[{q:{v:.647,zz:.01,rp:0,tf:0,nf:0,c:.5},h:1.4,lab:'Colgado, brazos estirados'},{q:{v:.638,zz:.01,rp:-2,tf:-2,nf:-2,c:1},d:1,h:2.4,lab:'Baja los hombros, respira y aguanta'},{q:{v:.647,zz:.01,rp:0,tf:0,nf:0,c:.5},d:1}],legs:()=>both(s=>({fk:{hf:6,kn:14,ha:3,af:25}})),
  rules:[{t:'Brazos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.muneca,R_.info('No te sueltes de golpe: baja con los pies')]}));
N10.push(clone('dominada',{id:'domEscap',n:'Dominadas escapulares',sub:'Colgado · solo se mueven los omóplatos',P:['esp_alta','trapecio'],Sx:['dorsal','antebrazo'],
  keys:kU('Colgado, hombros sueltos junto a las orejas','Baja y junta los omóplatos, codos estirados','Suelta lento',.9,.6,1.1),
  adjust:(q,c)=>sub([0,2.25-lerp(.68,.618,ease(q.u)),lerp(.03,-.03,ease(q.u))],c.Sm()),pre:q=>{const u=ease(q.u);q.rp=-7*u;q.tf=-6*u;q.nf=-6*u},
  legs:(q,c)=>{hombrosA(c,s=>mS(c.thorax.y,lerp(.045,-.015,ease(q.u))));return both(s=>({fk:{hf:10,kn:35,ha:3,af:15}}))},
  arms:()=>both(s=>grip([s*.3,2.25,0],[1,0,0],[0,0,1],[s*.45,-1,-.35])),
  rules:[{t:'Codos estirados todo el tiempo',f:a=>Math.max(a.elbL,a.elbR)<=22},R_.muneca,R_.info('Movimiento corto: el cuerpo sube apenas unos centímetros')]}));
N10.push(clone('hlrDom',{id:'pieBarra',n:'Toes to bar',sub:'Colgado · los pies llegan a la barra',P:['core','flexores'],Sx:['dorsal','antebrazo'],dist:4.2,yaw:-1.2,
  keys:[{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:2,kn:3,c:.1},h:.3,lab:'Colgado, cuerpo largo'},{q:{v:.575,zz:PP('bz',-.24),rp:PP('br',-46),tf:PP('bt',14),lf:PP('bl',22),nf:8,hf:PP('bh',118),kn:4,c:1},d:1.1,h:.3,lab:'Enrolla la pelvis y toca la barra con los pies'},{q:{v:.612,zz:.03,rp:0,tf:0,nf:0,hf:2,kn:3,c:.1},d:1.7,lab:'Baja controlado, sin balancearte'}],
  legs:q=>both(s=>({fk:{hf:q.hf,kn:q.kn,ha:-1,af:20}})),eq:()=>BARRA().map(p=>p.name==='la barra'?{...p,sup:['foot','shin']}:p),
  rules:[R_.muneca,{t:'Los pies llegan a la barra',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>len(sub(L2W(l.ft,TOE),[l.K[0],2.25,0]))<=.23)},{t:'Piernas casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=15}]}));

/* ---------- espalda con pecho apoyado ---------- */
const PA={pel:[0,.8,-.3],rp:52,nf:-10};
const piesPA=()=>both(s=>flat(s*.17,-.92,s*4,32,[s*.1,.1,1]));
const bancoPA=(c)=>{const P=[],b0=L2W(c.pelvis,[0,.12,.165]),b1=L2W(c.thorax,[0,.17,.165]);for(const s of[-1,1])P.push(cap(add(b0,[s*.065,0,0]),add(b1,[s*.065,0,0]),.045,'el banco inclinado',{sup:['pelvis','lumbar','thorax','arm','head'],col:PAD}));
  const m=mid(b0,b1);P.push(cap([0,.05,m[2]+.02],add(m,[0,-.05,.02]),.035,'el soporte',{col:PAINT}),box([0,.03,m[2]+.1],[.03,.03,.5],'la base',{col:PAINT}),box([0,.03,m[2]-.36],[.22,.03,.03],'la base',{col:PAINT}),box([0,.03,m[2]+.58],[.22,.03,.03],'la base',{col:PAINT}),
   box([0,L2W(c.pelvis,[0,-.04,.2])[1]-.07,L2W(c.pelvis,[0,-.04,.2])[2]+.02],[.12,.03,.09],'el asiento',{sup:['thigh','pelvis'],col:PAD}));return P};
const PAo={grp:'f',cam:[0,.75,-.1],dist:3.7,yaw:-1.15,base:PA,legs:piesPA,sup:['foot'],mob:['hombro','codo']};
N10.push({...PAo,id:'remoPechoA',n:'Remo con pecho apoyado',sub:'Banco inclinado · mancuernas a las costillas',P:['esp_alta','dorsal'],Sx:['delt_post','biceps','trapecio'],
  keys:kU('Pecho en el banco, brazos colgando','Codos arriba y atrás, junta los omóplatos','Baja lento hasta estirar',1.1,.5,1.8),
  arms:(q,c)=>both(s=>{const S=c.S(s);return handle(mixv(add(S,[s*.02,-.64,.02]),add(S,[s*.1,PP('ay',-.27),PP('az',-.16)]),ease(q.u)),nrm([-s,0,-.25]),[s*.55,.4,-1])}),
  eq:(q,c,x)=>[...bancoPA(c),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],
  rules:[{t:'Codos sobre la línea de la espalda',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.E[1]>=r.S[1]-.04)},R_.muneca,R_.info('El pecho no se despega del banco')]});
N10.push({...PAo,id:'elevYB',n:'Elevación en Y boca abajo',sub:'Pecho en banco inclinado · mancuernas livianas',P:['trapecio','esp_alta'],Sx:['delt_post','delt_lat'],
  keys:kU('Brazos colgando, pesos livianos','Sube los brazos formando una Y, pulgares arriba','Baja lento',1.3,.6,1.9),
  arms:q=>both(s=>({fk:{sf:deg(52,PP('ys',150),q.u),sa:deg(4,PP('ya',-32),q.u),el:6,pr:deg(60,PP('yp',90),q.u)},grip:1})),
  eq:(q,c,x)=>[...bancoPA(c),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],
  rules:[{t:'Brazos en línea con el cuerpo arriba',f:(a,x)=>x.q.u<.97?null:Math.min(a.shL,a.shR)>=130},{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=20},R_.info('Peso muy liviano; sin encoger el cuello')]});
N10.push({...PAo,id:'ytwB',n:'Y-T-W en banco',sub:'Pecho apoyado · tres letras sin peso',P:['esp_alta','trapecio'],Sx:['delt_post'],
  keys:[{q:{y:0,t:0,w:0,c:.2},h:.3,lab:'Brazos colgando, hombros abajo'},{q:{y:1,t:0,w:0,c:1},d:1.1,h:.6,lab:'Y: brazos arriba en diagonal'},{q:{y:0,t:0,w:0,c:.2},d:1},{q:{y:0,t:1,w:0,c:1},d:1.1,h:.6,lab:'T: brazos abiertos a los lados'},{q:{y:0,t:0,w:0,c:.2},d:1},{q:{y:0,t:0,w:1,c:1},d:1.1,h:.6,lab:'W: codos doblados, manos junto a los hombros'},{q:{y:0,t:0,w:0,c:.2},d:1}],
  arms:q=>both(s=>{const y=ease(q.y),t=ease(q.t),w=ease(q.w),m=(a,b,cc,d)=>a+(b-a)*y+(cc-a)*t+(d-a)*w;return {fk:{sf:m(52,150,0,PP('ws',-14)),sa:m(4,-32,88,PP('wa',58)),el:m(6,6,6,PP('we',100)),tw:m(0,0,0,PP('wt',72)),pr:m(60,90,0,0)}}}),
  eq:(q,c)=>[...bancoPA(c),FLOOR()],
  rules:[{t:'T: brazos a los lados, a la altura del hombro',f:(a,x)=>x.q.t<.97?null:Math.min(a.shL,a.shR)>=80},R_.info('Lento y sin peso: se siente entre los omóplatos')]});
N10.push({...PAo,id:'curlAra',n:'Curl araña',sub:'Pecho en banco inclinado · codos quietos',P:['biceps'],Sx:['antebrazo'],
  keys:kU('Brazos colgando rectos','Sube apretando el bíceps, codos quietos','Baja lento hasta estirar',1.1,.5,2),
  arms:q=>both(s=>({fk:{sf:52,sa:4,el:deg(6,PP('ae',128),q.u),pr:0},grip:1})),
  eq:(q,c,x)=>[...bancoPA(c),...bbS(x,{sup:['arm','fore']}),FLOOR()],
  rules:[{t:'Codos fijos apuntando al suelo',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.05)},R_.muneca,R_.info('Sin balanceo: el pecho no se despega')]});

/* ---------- remos ---------- */
N10.push(clone('remoBarraC',{id:'remoTB',n:'Remo en T',sub:'Barra anclada atrás · manilla V al pecho bajo',P:['dorsal','esp_alta'],Sx:['biceps','delt_post','lumbar'],cam:[0,.75,-.15],dist:4.1,yaw:-1.05,
  base:{pel:[0,.86,-.2],rp:48,tf:2,nf:-22},legs:()=>both(s=>flat(s*.25,-.1,s*12,0,[s*.4,.1,1])),
  arms:(q,c,x)=>{const sm=c.Sm(),b0=[0,sm[1]-.645,sm[2]+.02],b1=L2W(c.thorax,[0,-.03,.21]);x.g=mixv(b0,b1,ease(q.b));return both(s=>handle(add(x.g,[s*.06,0,0]),[-s,0,0],[s*.3,.5,-1]))},
  eq:(q,c,x)=>{const P0=[0,.06,-1.45],G=add(x.g,[0,-.035,0]),d=nrm(sub(G,P0)),e=add(P0,mS(d,2.14)),P=[cap(P0,add(P0,mS(d,1.82)),.014,'la barra T',{col:STEEL,metal:1,sup:['hand']}),cap(add(P0,mS(d,1.82)),e,.025,'la barra T',{col:STEEL,metal:1}),box([0,.03,-1.5],[.14,.03,.12],'el anclaje',{col:PAINT}),disc(P0,[1,0,0],.05,.05,'el anclaje',{col:STEEL,metal:1})];
    for(const s of[-1,1])P.push(cap(add(x.g,[s*.06,0,-.07]),add(x.g,[s*.06,0,.07]),.015,'la manilla V',{grip:1,col:STEEL,metal:1}),cap(add(x.g,[s*.06,0,.07]),add(G,[0,-.01,.09]),.01,'la manilla V',{grip:1,soft:1,col:STEEL,metal:1}));
    for(const u of[1.94,1.985])P.push(disc(add(P0,mS(d,u)),d,.18,.021,'un disco',{col:PLATE}));P.push(disc(add(P0,mS(d,2.025)),d,.05,.02,'el collar',{col:STEEL,metal:1}));return [...P,FLOOR()]},
  rules:[R_.espalda,{t:'Codos pegados, pasan la espalda',f:(a,x)=>x.q.b<.97?null:x.arms.every(r=>Math.abs(r.E[0])<=.36)},{t:'Rodillas algo dobladas',f:a=>Math.min(a.kneeL,a.kneeR)>=10}]}));
N10.push(clone('remoDB1',{id:'remoKB',n:'Remo con kettlebell',sub:'Rodilla y mano en el banco · codo a la cadera',eq:(q,c,x,ex)=>BY('remoDB1').eq(q,c,x,ex).filter(p=>p.name!=='la mancuerna').concat(kbH(x.arms[1],[0,-1,0],['thorax']))}));
const MEAD={L:flat(.12,.2,4,0,[.1,.1,1]),R:flat(-.14,-.52,-10,14,[-.1,.1,1])};
/* mano abierta sobre el muslo, cerca de la rodilla */
const enMuslo=(leg,s,c,k=.72,pole)=>{const l=solveLeg(s,leg,c),t=nrm(sub(l.K,l.H)),n=nrm(perp([0,1,0],t));return palmOn(add(mixv(l.H,l.K,k),mS(n,.068)),n,t,pole||[s*.9,.1,-.5])};
N10.push({id:'remoMead',grp:'f',n:'Remo Meadows',sub:'Barra anclada al lado · codo alto y atrás',P:['dorsal:R','esp_alta:R'],Sx:['delt_post:R','biceps:R','lumbar'],cam:[-.15,.75,.05],dist:3.9,yaw:-.85,
  base:{pel:[0,.8,-.2],rp:58,nf:-20},keys:kU('Tronco casi horizontal, brazo largo','Codo alto y atrás, sin girar el tronco','Baja lento y estira la espalda',1,.4,1.8),
  legs:()=>MEAD,
  arms:(q,c,x)=>{const S=c.S(-1);x.g=mixv(add(S,[-.03,-.63,.03]),add(S,[-.1,PP('my',-.24),PP('mz',-.2)]),ease(q.u));return {L:enMuslo(MEAD.L,1,c,PP('mk',.8)),R:grip(x.g,[1,0,0],[0,0,-1],[-.5,.8,-1])}},
  eq:(q,c,x)=>{const g=x.g,P0=[g[0]-1.9,.06,.15],d=nrm(sub(g,P0)),e=add(g,mS(d,.06)),P=[cap(P0,add(g,mS(d,-.36)),.014,'la barra',{col:STEEL,metal:1}),cap(add(g,mS(d,-.36)),e,.022,'la barra',{grip:1,col:STEEL,metal:1}),box([P0[0]-.04,.03,.15],[.12,.03,.14],'el anclaje',{col:PAINT}),disc(P0,[0,0,1],.05,.05,'el anclaje',{col:STEEL,metal:1})];
    for(const u of[.24,.285])P.push(disc(add(g,mS(d,-u)),d,.18,.02,'un disco',{col:PLATE}));return [...P,FLOOR()]},sup:['foot'],
  rules:[R_.espalda,{t:'El codo sube a la altura de la espalda',f:(a,x)=>x.q.u<.97?null:x.arms[1].E[1]>=x.arms[1].S[1]-.05},R_.info('La otra mano descansa en el muslo de adelante')],mob:['hombro','codo']});
/* ---------- encogimientos ---------- */
const encoge=(o)=>({grp:'f',P:['trapecio'],Sx:['antebrazo','esp_alta'],cam:[0,1.15,0],dist:3.2,yaw:-.55,base:PIE,keys:kU('Brazos estirados, hombros abajo','Sube los hombros recto hacia las orejas','Baja lento, sin girar los hombros',.8,1,1.3),
  legs:(q,c)=>{hombrosA(c,s=>[-s*.012*ease(q.u),lerp(-.012,.055,ease(q.u)),0]);return piesPie(.13)},sup:['foot'],
  rules:[{t:'Codos estirados: no es un remo',f:a=>Math.max(a.elbL,a.elbR)<=22},derecho(4),R_.info('Recto arriba y abajo, sin hacer círculos')],mob:['hombro'],...o});
N10.push(encoge({id:'encogeDB',n:'Encogimientos con mancuernas',sub:'De pie · hombros a las orejas',arms:(q,c)=>both(s=>handle(add(c.S(s),[s*.1,-.635,.02]),[-s,0,0],[s*.3,0,-1])),eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()]}));
N10.push(encoge({id:'encogeBB',n:'Encogimientos con barra',sub:'De pie · barra frente a los muslos',arms:(q,c)=>both(s=>grip(add(c.S(s),[s*.06,-.634,PP('ez',.135)]),[1,0,0],[0,0,-1],[s*.3,0,-1])),eq:(q,c,x)=>[...bbM(x,{sup:['thigh']}),FLOOR()]}));
N10.push(encoge({id:'retraeE',grp:'k',n:'Retracción escapular',sub:'De pie · junta los omóplatos atrás y abajo',P:['esp_alta','trapecio'],Sx:[],yaw:2.4,keys:kU('Brazos al costado, relajado','Junta los omóplatos atrás y abajo','Suelta y repite',.9,2.2,1),
  legs:(q,c)=>{const u=ease(q.u);hombrosA(c,s=>[-s*.03*u,-.02*u,lerp(.025,-.05,u)]);return piesPie(.12)},pre:q=>{q.tf=-5*ease(q.u)},
  arms:(q,c)=>both(s=>({ik:{G:add(c.S(s),[s*.08,-.62,.03]),h:[0,-1,0],n:[-s,0,0],pole:[s*.3,0,-1]}})),eq:()=>[FLOOR()],rules:[derecho(8),R_.info('Hombros lejos de las orejas; no saques las costillas')]}));

/* ---------- brazos ---------- */
const scott=(x,c)=>{const P=[],A=x.arms;for(let i=0;i<5;i++){const m=mid(L2W(A[0].ua,[0,-.185-.04*i,-.082]),L2W(A[1].ua,[0,-.185-.04*i,-.082]));P.push(cap([-.24,m[1],m[2]],[.24,m[1],m[2]],.032,'el cojín Scott',{sup:['arm','fore','thorax','lumbar'],col:PAD}))}
  const m=mid(L2W(A[0].ua,[0,-.28,-.15]),L2W(A[1].ua,[0,-.28,-.15]));P.push(cap([0,.03,m[2]+.06],[0,m[1]-.03,m[2]+.06],.02,'el poste del cojín',{sup:['thigh'],col:PAINT}),box([0,.03,.05],[.035,.03,.5],'la base',{sup:['foot'],col:PAINT}),box([0,.03,m[2]+.12],[.26,.03,.04],'la base',{sup:['foot'],col:PAINT}));return P};
const SCO={grp:'f',cam:[0,.95,.15],dist:3.3,yaw:-1.15,base:{pel:[0,.525,-.1],rp:PP('sr',14),nf:-4},legs:()=>both(s=>({fk:{hf:PP('sh',106),kn:92,ha:20,af:0}})),sup:['foot'],mob:['codo']};
N10.push({...SCO,id:'curlScott',n:'Curl en banco Scott',sub:'Brazos apoyados en el cojín inclinado',P:['biceps'],Sx:['antebrazo'],keys:kU('Brazos apoyados, casi estirados','Sube sin despegar los brazos del cojín','Baja lento, sin bloquear el codo',1.1,.4,2.2),
  arms:q=>both(s=>({fk:{sf:PP('sf',70),sa:0,el:deg(12,PP('se',122),q.u),pr:0},grip:1})),
  eq:(q,c,x)=>[...seatSet({noBack:1,banco:1}).filter(p=>p.name!=='la base'),...scott(x,c),...bbS(x,{sup:['arm','fore']}),FLOOR()],
  rules:[{t:'Abajo no bloquees el codo',f:a=>Math.min(a.elbL,a.elbR)>=8},R_.muneca,R_.info('Axilas arriba del cojín, espalda recta')]});
N10.push({...SCO,id:'curlScottM',grp:'g',n:'Curl en máquina Scott',sub:'Máquina · palanca con eje en el codo',P:['biceps'],Sx:['antebrazo'],keys:kU('Codos en línea con el eje de la máquina','Sube sin despegar los brazos','Baja hasta casi estirar',1.1,.5,2.2),dist:3.7,
  arms:q=>both(s=>({fk:{sf:PP('sf',70),sa:0,el:deg(14,PP('se',122),q.u),pr:0},grip:1})),
  eq:(q,c,x)=>{const E=mid(x.arms[0].E,x.arms[1].E),g=x.arms.map(pal),a=[1,0,0],m=mid(g[0],g[1]);return [...seatSet({noBack:1,banco:1}).filter(p=>p.name!=='la base'),...scott(x,c),...pilaM(1.05,.3*q.u),box([0,.03,.55],[.04,.03,.5],'la base',{sup:['foot'],col:PAINT}),
    cap(add(m,mS(a,-.34)),add(m,mS(a,.34)),.015,'la manilla',{grip:1,col:STEEL,metal:1}),...[-1,1].flatMap(s=>[cap([s*.34,m[1],m[2]],[s*.34,E[1],E[2]],.02,'la palanca',{col:PAINT}),disc([s*.34,E[1],E[2]],[1,0,0],.055,.02,'el eje',{col:STEEL,metal:1}),cap([s*.34,E[1],E[2]],[s*.2,E[1]-.1,1.02],.025,'el soporte',{col:PAINT})]),FLOOR()]},
  rules:[{t:'Codos en el eje de la máquina',f:()=>true},{t:'Abajo no bloquees el codo',f:a=>Math.min(a.elbL,a.elbR)>=8},R_.muneca]});
const CONC={L:flat(.36,.2,28,0,[.8,.2,1]),R:flat(-.42,.2,-32,0,[-.9,.2,1])};
N10.push({id:'curlConc',grp:'f',n:'Curl concentrado',sub:'Sentado · codo contra el muslo',P:['biceps:R'],Sx:['antebrazo:R'],cam:[0,.65,.1],dist:3,yaw:-.45,
  base:{pel:[0,.555,-.12],rp:PP('cr',44),nf:0},keys:kU('Codo apoyado por dentro del muslo','Sube la mancuerna hacia el hombro','Baja hasta estirar',1.1,.5,2),
  legs:()=>CONC,
  arms:(q,c)=>({L:enMuslo(CONC.L,1,c,PP('ck',.9),[.9,.4,-.6]),R:{fk:{sf:PP('cs',42),sa:PP('ca',4),el:deg(8,PP('ce',124),q.u),tw:PP('ct',12),pr:0},grip:1}}),
  eq:(q,c,x)=>[...plano(-.55,.0),...dumbbell(x.arms[1].hf).map(p=>({...p,sup:['thigh','shin']})),FLOOR()],sup:['foot'],
  rules:[{t:'El codo no se mueve del muslo',f:(a,x)=>Math.abs(x.arms[1].E[1]-x.arms[1].S[1]+.3)<=.06},{t:'Muñeca neutra',f:a=>Math.abs(a.wfR)<=20},R_.info('Gira la palma hacia ti al subir')],mob:['codo']});
N10.push(clone('curl',{id:'curlZott',n:'Curl Zottman',sub:'Sube palmas arriba · baja palmas abajo',P:['biceps','antebrazo'],Sx:[],
  keys:[{q:{el:8,sf:0,pr:0,c:.05},h:.3,lab:'Brazos estirados, palmas al frente'},{q:{el:132,sf:10,pr:0,c:1},d:1.1,h:.2,lab:'Sube con las palmas hacia ti'},{q:{el:128,sf:10,pr:165,c:1},d:.6,h:.2,lab:'Arriba gira las palmas hacia abajo'},{q:{el:8,sf:0,pr:165,c:.4},d:2,h:.1,lab:'Baja lento así, trabaja el antebrazo'},{q:{el:8,sf:0,pr:0,c:.05},d:.5}],
  arms:q=>both(s=>({fk:{sf:q.sf,sa:14,el:q.el,pr:q.pr},grip:1}))}));
N10.push(clone('curlBarraC',{id:'curl21s',n:'Curl 21',sub:'7 abajo, 7 arriba y 7 completas',
  keys:[{q:{el:8,sf:8,c:.1},h:.3,lab:'Parte abajo'},{q:{el:85,sf:10,c:.8},d:.8,h:.1,lab:'7 de abajo a la mitad'},{q:{el:8,sf:8,c:.1},d:.9},{q:{el:85,sf:10,c:.8},d:.8,h:.1,lab:'Ahora de la mitad…'},{q:{el:136,sf:14,c:1},d:.7,h:.1,lab:'…hasta arriba, 7 veces'},{q:{el:85,sf:10,c:.8},d:.7},{q:{el:136,sf:14,c:1},d:.7,h:.1},{q:{el:8,sf:8,c:.1},d:1.6,lab:'Y 7 completas'}]}));
N10.push(clone('curl',{id:'curlBanda',n:'Curl con banda',sub:'Banda bajo los pies · codos pegados',
  eq:(q,c,x)=>[...x.arms.flatMap(r=>[cap(pal(r),[r.s*.13,.015,.11],.008,'la banda',{cable:1,strap:1,col:BANDA}),cap(L2W(r.hf,[-.05,-.078,.02]),L2W(r.hf,[.05,-.078,.02]),.014,'la banda',{grip:1,col:BANDA})]),cap([-.13,.012,.11],[.13,.012,.11],.012,'la banda',{strap:1,sup:['foot'],col:BANDA}),FLOOR()]}));
/* tríceps */
N10.push({id:'fondosBanco',grp:'c',n:'Fondos en banco',sub:'Manos en el borde · espalda cerca del banco',P:['triceps'],Sx:['delt_ant','pec_med'],cam:[0,.55,.2],dist:3.4,yaw:-1.2,base:{pel:[0,.62,.02]},
  keys:kU('Manos en el borde, brazos estirados','Baja hasta codos en 90°, codos hacia atrás','Empuja y sube',1.4,.2,1.1).map((k,i)=>({...k,q:{...k.q}})),
  adjust:(q,c)=>{const S=c.Sm();return [0,.462+deg(PP('f0',.545),PP('f1',.36),q.u)-S[1],PP('fz',.0)-S[2]]},pre:q=>{q.rp=deg(-2,PP('fr',4),q.u)},
  legs:()=>both(s=>({ik:{A:[s*.1,.075,PP('fa',.74)],f:nrm([0,.35,.94]),u:nrm([0,.94,-.35]),pole:[s*.2,1,.1]}})),
  arms:()=>both(s=>({ik:{G:[s*.24,.462,-.145],h:nrm([0,-.5,.87]),n:nrm([0,-.87,-.5]),pole:[s*.25,0,-1],flat:1}})),
  eq:()=>[box([0,.42,-.33],[.5,.035,.17],'el banco',{sup:['hand','fore'],col:PAD}),...[-1,1].map(s=>box([s*.4,.19,-.33],[.04,.19,.12],'el banco',{col:PAINT})),FLOOR()],sup:['foot'],
  rules:[{t:'Abajo: codos cerca de 90°',f:(a,x)=>x.q.u<.97?null:Math.min(a.elbL,a.elbR)>=75&&Math.max(a.elbL,a.elbR)<=110},{t:'Codos hacia atrás, no se abren',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[0])<=.36)},R_.info('Hombros lejos de las orejas; no bajes si molestan')],mob:['hombro','codo']});
N10.push(clone('fondosC',{id:'fondosAsis',grp:'g',n:'Fondos asistidos en máquina',sub:'Rodillas en el apoyo · el contrapeso ayuda',dist:4,
  legs:()=>both(s=>({fk:{hf:PP('ah',14),kn:PP('ak',104),ha:1,af:-20}})),
  eq:(q,c,x)=>{const K=mid(x.legs[0].K,x.legs[1].K);return [...BY('fondosC').eq(q,c,x),box([0,K[1]-.09,K[2]-.12],[.17,.035,.17],'el apoyo de rodillas',{sup:['shin','thigh','foot'],col:PAD}),cap([0,K[1]-.13,K[2]-.12],[0,K[1]-.13,-.8],.03,'la palanca',{col:PAINT}),...pilaM(-.95,.35*q.c)]},
  rules:[{t:'Abajo: codos cerca de 90°',f:(a,x)=>x.q.c<.97?null:Math.min(a.elbL,a.elbR)>=75},R_.muneca,R_.info('Más peso en la máquina = más ayuda')]}));
N10.push(ft({id:'triUna',n:'Extensión de tríceps a una mano',sub:'Polea alta · codo fijo al costado',P:['triceps:L'],Sx:['antebrazo:L'],yaw:90,B:[.2,0,-.13-.05],pel:[-.04,.95,0],h:[1.95,1.95],base:{rp:6,nf:-5},cam:[.35,1.15,-.13],camYaw:.45,
 keys:K3('Codo pegado, mano al pecho','Estira el brazo completo hacia abajo','Sube sin mover el codo',1.1,1.6),
 legs:(q,c,x,F,B)=>stand(B,90,.14,8),
 arms:(q,c,x,F)=>{const S=c.S(1),Ef=add(S,mS(nrm([.03,-1,-.03]),UA)),ud=nrm(sub(Ef,S)),ph=lerp(110,10,q.u)*D,d=nrm(add(mS(ud,Math.cos(ph)),mS(F.f,Math.sin(ph))));return {L:grip(add(Ef,mS(d,FA+HL)),F.l,mS(F.f,-1),mS(F.f,-1)),R:REST(-1)}},
 att:(q,c,x)=>[att(PUL(1,1.95),dHandle(x.arms[0],PUL(1,1.95)))],
 rules:[{t:'Codo pegado al cuerpo',f:a=>a.shL<=33},R_.espalda,R_.info('El hombro no se mueve')],mob:['codo']}));
/* antebrazo */
const MUN=(o)=>({grp:'f',P:['antebrazo'],Sx:[],cam:[0,.7,.2],dist:2.7,yaw:-1.1,base:{pel:[0,.525,-.12],rp:PP('mr',36),nf:-8},legs:()=>both(s=>({fk:{hf:PP('mh',124),kn:92,ha:8,af:0}})),
  arms:(q,c)=>both(s=>{const W=[s*.17,PP('wy',.61),PP('wz',.42)],a=deg(o.a0,o.a1,q.u)*D,h=[0,Math.sin(a),Math.cos(a)],n=mS([0,Math.cos(a),-Math.sin(a)],o.up?1:-1);return {ik:{G:add(add(W,mS(h,HL)),mS(n,PO)),h,n,pole:[s*.1,-1,-.4]},grip:1}}),
  eq:(q,c,x)=>[...plano(-.55,.08,.42,.17),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Antebrazo quieto, apoyado en el muslo',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[1]-r.W[1])<=.08)},R_.info('Peso liviano y recorrido completo')],mob:['muneca'],...o});
N10.push(MUN({id:'munExt',n:'Curl de muñeca invertido',sub:'Antebrazo en el muslo · palma hacia abajo',a0:-52,a1:44,keys:kU('Mano caída, palma hacia abajo','Sube el dorso de la mano','Baja lento',.9,.4,1.5)}));
N10.push(MUN({id:'munFlex',n:'Curl de muñeca',sub:'Antebrazo en el muslo · palma hacia arriba',up:1,a0:-50,a1:52,keys:kU('Mano caída, palma hacia arriba','Enrolla la mano hacia ti','Baja lento',.9,.4,1.5)}));
N10.push({id:'rodMuneca',grp:'f',n:'Rodillo de muñeca',sub:'Brazos al frente · enrolla la cuerda',P:['antebrazo'],Sx:['delt_ant'],cam:[0,1.05,.25],dist:3.3,yaw:-.75,base:PIE,
  keys:[{q:{y:0,a:0,c:.4},h:.2,lab:'Brazos al frente, peso abajo'},{q:{y:.17,a:1,c:1},d:.6},{q:{y:.33,a:-1,c:1},d:.6,lab:'Enrolla girando una muñeca y luego la otra'},{q:{y:.5,a:1,c:1},d:.6},{q:{y:.67,a:-1,c:1},d:.6},{q:{y:.83,a:1,c:1},d:.6},{q:{y:1,a:0,c:1},d:.6,h:.3,lab:'Peso arriba'},{q:{y:0,a:0,c:.4},d:3,lab:'Desenrolla lento, frenando'}],
  legs:()=>piesPie(.13),arms:q=>both(s=>({fk:{sf:84,sa:0,el:8,pr:180,wf:s*q.a*24},grip:1})),
  eq:(q,c,x)=>{const g=x.arms.map(pal),m=mid(g[0],g[1]),w=[m[0],lerp(.2,m[1]-.2,q.y),m[2]];return [cap(add(m,[-.3,0,0]),add(m,[.3,0,0]),.02,'el rodillo',{grip:1,col:PAINT}),cap(add(m,[-.05,0,0]),add(m,[.05,0,0]),.022+.012*q.y,'la cuerda',{col:ROPE}),cap(m,w,.006,'la cuerda',{cable:1,col:ROPE}),disc(w,[0,1,0],.1,.03,'el disco',{col:PLATE}),FLOOR()]},sup:['foot'],
  rules:[{t:'Brazos a la altura de los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.12)},derecho(4),R_.info('Muñeca completa en cada giro')],mob:['muneca']});
N10.push(clone('granjeroC',{id:'pinza',n:'Pinch grip con discos',sub:'Discos en pinza · solo con los dedos',P:['antebrazo'],Sx:['trapecio'],cam:[0,.95,0],keys:[{q:{a:0,c:.5},h:1,lab:'Toma dos discos lisos con los dedos'},{q:{a:0,c:1},d:1,h:2.5,lab:'Aguanta sin que se resbalen'},{q:{a:0,c:.5},d:1}],
  legs:()=>piesPie(.13),arms:()=>both(s=>({fk:{sf:0,sa:16,el:4,pr:90},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>{const G=L2W(r.hf,[0,-.06,.03]),C0=add(G,[0,-.17,0]);return [-1,1].flatMap(k=>[disc(add(C0,[k*.014,0,0]),[1,0,0],.17,.012,'un disco',{grip:1,soft:1,col:PLATE}),disc(add(C0,[k*.027,0,0]),[1,0,0],.04,.004,'un disco',{col:STEEL,metal:1})])}),FLOOR()],
  rules:[derecho(4),R_.info('Pulgar por un lado, los otros dedos por el otro')]}));
/* ---------- pecho ---------- */
/* aperturas: arco real en el plano del pecho, codo semi doblado y fijo (la versión anterior casi no abría) */
const abreArco=(q,c)=>both(s=>{const t=lerp(PP('v0',82),PP('v1',14),q.b)*D,k=18*D,X=mS(c.thorax.x,s),Z=c.thorax.z,dr=a=>add(mS(X,Math.sin(a)),mS(Z,Math.cos(a))),E=add(c.S(s),mS(dr(t),UA)),f=dr(t-k),n=add(mS(X,-Math.cos(t-k)),mS(Z,Math.sin(t-k)));return {ik:{G:add(add(E,mS(f,FA+HL)),mS(n,PO)),h:f,n,pole:mS(n,-1)},grip:1}});
const arcoOK={t:'Abre los brazos casi hasta la altura del pecho',f:(a,x)=>x.q.b>.03?null:x.arms.every(r=>Math.abs(r.W[0])>=.5)};
Object.assign(EXS.find(e=>e.id==='aperturasDB'),{arms:abreArco,_K:undefined,yaw:-.75,rules:[{t:'Codos algo doblados',f:a=>Math.max(a.elbL,a.elbR)<=35},arcoOK,{t:'Pies firmes en el suelo',f:(a,x)=>x.legs.every(l=>l.gap<.01)}]});
const cl10=(id,o)=>({...N10.find(e=>e.id===id),...o});
const declive=c=>{const b0=L2W(c.pelvis,[0,-.02,-.19]),b1=L2W(c.thorax,[0,.5,-.15]),P=[];for(const s of[-1,1])P.push(cap(add(b0,[s*.07,0,0]),add(b1,[s*.07,0,0]),.045,'el banco declinado',{sup:['pelvis','lumbar','thorax','head','arm'],col:PAD}));
  P.push(cap([0,0,b0[2]],add(b0,[0,-.05,0]),.035,'la pata',{col:PAINT}),cap([0,0,b1[2]+.1],add(mixv(b1,b0,.12),[0,-.05,0]),.035,'la pata',{col:PAINT}));return P};
N10.push(clone('banca',{id:'pressDecl',n:'Press declinado con barra',sub:'Banco declinado · pies trabados',P:['pec_med'],Sx:['triceps','delt_ant'],cam:[0,.75,-.2],dist:3.6,yaw:-1.2,
  base:{pel:[0,.72,.02],rp:PP('dr',-106),lf:-4,tf:-2,nf:6},legs:()=>both(s=>({fk:{hf:PP('dh',42),kn:PP('dk',88),ha:5,af:10}})),
  arms:(q,c,x)=>{const c0=L2W(c.thorax,[0,.06,.13]),c1=add(c.Sm(),[0,.612,.05]);x.bar=mixv(c0,c1,q.b);return both(s=>grip(add(x.bar,[s*.41,0,0]),[1,0,0],[0,0,1],[s,-.8,.4]))},
  eq:(q,c,x)=>{const K=mid(x.legs[0].K,x.legs[1].K),sh=x.legs.map(l=>l.sh),a=mid(L2W(sh[0],[0,-.13,-.095]),L2W(sh[1],[0,-.13,-.095])),b=mid(L2W(sh[0],[0,-.33,.085]),L2W(sh[1],[0,-.33,.085])),P=[...declive(c)];
    for(const p of[a,b])P.push(cap(add(p,[-.2,0,0]),add(p,[.2,0,0]),.045,'el rodillo',{sup:['shin','thigh','foot'],col:PAD}));P.push(cap([0,0,a[2]-.02],a,.03,'la pata',{col:PAINT}),cap(a,b,.02,'la palanca',{col:PAINT}));
    return [...P,...[-1,1].flatMap(s=>[cap([s*.56,0,-.62],[s*.56,1.2,-.62],.03,'el rack',{col:PAINT}),box([s*.56,1.0,-.56],[.03,.015,.06],'el gancho del rack',{col:STEEL,metal:1})]),...barbell(x.bar,[1,0,0],{sup:['thorax']}),FLOOR()]},
  rules:[R_.muneca,{t:'La barra baja a la parte baja del pecho',f:(a,x)=>x.q.b>.03?null:Math.abs(x.bar[2]-L2W(x.c.thorax,[0,.06,0])[2])<.08},R_.info('Pies bien trabados antes de sacar la barra')]}));
N10.push(clone('aperturasDB',{id:'apertInc',n:'Aperturas inclinadas',sub:'Banco a 30° · codos semi doblados',P:['pec_sup'],Sx:['delt_ant','pec_med'],base:{pel:[0,.602,0],rp:-60,lf:-6,tf:-3,nf:6},
  eq:(q,c,x)=>[...incBench(c),...x.arms.flatMap(r=>dumbbell(r.hf).map(p=>({...p,sup:['thorax','arm']}))),FLOOR()]}));
N10.push(clone('pechoM',{id:'pechoIncM',n:'Press inclinado en máquina',sub:'Manillas a la altura de la clavícula · empuja en diagonal',P:['pec_sup'],Sx:['delt_ant','triceps'],
  arms:(q,c,x)=>both(s=>{const G=[s*lerp(.28,.2,q.u),lerp(PP('p0',1.06),PP('p1',1.36),q.u),lerp(PP('q0',.09),PP('q1',.36),q.u)];x['G'+L(s)]=G;return grip(G,[0,.94,-.34],[-s,0,0],[s,-.8,-.3])}),
  eq:(q,c,x)=>{const P=[...seatSet({rise:.1*q.u}),footRest()];for(const s of[1,-1]){const G=x['G'+L(s)],a=[0,.94,-.34],o=add(G,[s*.09,0,0]);P.push(cap(sub(G,mS(a,.07)),add(G,mS(a,.07)),.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap(G,o,.016,'la manilla',{grip:1,soft:1,col:STEEL,metal:1}),cap(o,add(o,[s*.14,0,0]),.02,'la palanca',{col:FRc}),cap(add(o,[s*.14,0,0]),[s*.45,.95,-.45],.025,'la palanca',{col:FRc}))}return [...P,FLOOR()]},
  rules:[R_.muneca,{t:'Empuja hacia arriba y adelante',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.W[1]>r.S[1]+.1&&r.W[2]>r.S[2]+.2)},{t:'Sin bloquear los codos',f:a=>Math.min(a.elbL,a.elbR)>=5},R_.info('Espalda pegada al respaldo')]}));
const TRX=(x,A)=>[...x.arms.flatMap(r=>{const G=pal(r),a=r.hf.x,P=A(r.s),d=nrm(sub(P,G)),k=add(G,mS(d,.13));return [cap(add(G,mS(a,-.06)),add(G,mS(a,.06)),.016,'la manija',{grip:1,col:PAINT}),cap(add(G,mS(a,-.06)),k,.006,'la correa',{grip:1,soft:1,col:TX}),cap(add(G,mS(a,.06)),k,.006,'la correa',{grip:1,soft:1,col:TX}),cap(k,P,.009,'la correa',{cable:1,col:TX})]})],TX=[.85,.66,.08];
const portico=(z,h=2.4)=>[cap([-.8,h,z],[.8,h,z],.03,'el pórtico',{col:PAINT}),cap([-.8,0,z],[-.8,h,z],.035,'el poste',{col:PAINT}),cap([.8,0,z],[.8,h,z],.035,'el poste',{col:PAINT})];
const tabla={t:'Cuerpo recto, la cadera no se hunde',f:a=>Math.abs(a.hipFL)<=12&&Math.abs(a.lf)<=8};
N10.push({id:'trxPecho',grp:'c',n:'Press de pecho en TRX',sub:'De espaldas al anclaje · cuerpo en tabla',P:['pec_med','triceps'],Sx:['delt_ant','core'],cam:[0,.95,.1],dist:4.4,yaw:-1.2,base:{pel:[0,.8,0],nf:-10},
  keys:kU('Brazos estirados, cuerpo inclinado y recto','Baja el pecho entre las manijas','Empuja y vuelve en bloque',1.5,.2,1.2),pre:q=>{q.rp=deg(PP('t0',36),PP('t1',57),q.u)},
  adjust:toeAdj([0,0,-.75]),legs:q=>plankLegs(q),
  arms:(q,c,x)=>both(s=>grip(mixv(L2W(c.thorax,[s*.2,.12,.63]),L2W(c.thorax,[s*.33,.08,.2]),ease(q.u)),[1,0,0],[0,-.6,.8],[s,.2,-.8])),
  eq:(q,c,x)=>[...TRX(x,s=>[s*.24,2.4,-.55]),...portico(-.55),FLOOR()],sup:['foot'],
  rules:[tabla,{t:'Abajo: codos cerca de 90°',f:(a,x)=>x.q.u<.97?null:Math.min(a.elbL,a.elbR)>=70},R_.info('Más vertical = más fácil')],mob:['hombro','codo']});
N10.push({id:'trxCaida',grp:'c',n:'Caída al frente en TRX',sub:'Brazos estirados · el cuerpo baja en bloque',P:['core'],Sx:['dorsal','delt_ant'],cam:[0,.95,.2],dist:4.5,yaw:-1.2,base:{pel:[0,.8,0],nf:-6},
  keys:kU('Inclinado, manos frente a la cadera','Lleva los brazos adelante y arriba, abdomen duro','Vuelve sin arquear la espalda',1.7,.3,1.5),pre:q=>{q.rp=deg(PP('t0',22),PP('t1',46),q.u)},
  adjust:toeAdj([0,0,-.75]),legs:q=>plankLegs(q),arms:q=>both(s=>({fk:{sf:deg(PP('s0',52),PP('s1',150),q.u),sa:2,el:4,pr:180},grip:1})),
  eq:(q,c,x)=>[...TRX(x,s=>[s*.2,2.4,-.25]),...portico(-.25),FLOOR()],sup:['foot'],
  rules:[tabla,{t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=15},R_.info('Llega solo hasta donde el abdomen aguanta')],mob:['hombro']});
N10.push({id:'trxBiceps',grp:'c',n:'Curl de bíceps en TRX',sub:'Inclinado atrás · manos a la frente',P:['biceps'],Sx:['antebrazo','core'],cam:[0,1,.1],dist:4.3,yaw:-1.2,base:{pel:[0,.85,0],nf:8},
  keys:kU('Inclinado atrás, brazos estirados al frente','Dobla los codos y lleva las manos a la frente','Baja lento con el cuerpo recto',1.3,.4,1.9),pre:q=>{q.rp=deg(PP('t0',-40),PP('t1',-17),q.u)},
  adjust:heelAdj([0,0,.35]),legs:()=>both(s=>({fk:{hf:0,kn:0,ha:3,af:-6}})),
  arms:(q,c,x)=>{const S=c.Sm(),P=[0,2.4,PP('pz',1.15)],d=nrm(sub(P,S)),u=ease(q.u);return both(s=>{const E=add(c.S(s),mS(nrm(add(d,[0,PP('eb',0),0])),UA)),el=lerp(4,PP('te',118),u)*D,w=nrm(perp([0,1,-.4],d)),f=add(mS(d,Math.cos(el)),mS(w,Math.sin(el)));return {ik:{G:add(E,mS(f,FA+HL)),a:[1,0,0],n:mS(w,1),pole:mS(w,-1)},grip:1}})},
  eq:(q,c,x)=>[...TRX(x,s=>[s*.19,2.4,1.15]),...portico(1.15),FLOOR()],sup:['foot'],
  rules:[tabla,{t:'Codos altos, no bajan',f:(a,x)=>x.arms.every(r=>r.E[1]>=r.S[1]-.05)},R_.info('Más inclinado = más difícil')],mob:['codo']});
const PIE1={pel:[0,.935,-.02],rp:3};
N10.push({id:'bandaPecho',grp:'f',n:'Press de pecho con banda',sub:'Banda anclada atrás · altura del pecho',P:['pec_med'],Sx:['triceps','delt_ant'],cam:[0,1.15,0],dist:3.7,yaw:-.95,base:PIE1,keys:kU('Manos al lado del pecho, codos abajo','Empuja al frente y junta las manos','Vuelve lento',1.1,.4,1.8),
  legs:()=>({L:flat(.12,.17,6,0,[.1,0,1]),R:flat(-.12,-.24,-10,14,[-.1,0,1])}),
  arms:(q,c)=>both(s=>grip(mixv(L2W(c.thorax,[s*PP('bx',.24),PP('by',.08),PP('bz',.18)]),L2W(c.thorax,[s*.08,.19,.625]),ease(q.u)),[1,0,0],[0,-1,0],[s*PP('b1',.4),PP('b2',-.4),-.9])),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>{const G=pal(r),A=[r.s*.5,1.3,-1.1];return [cap(G,A,.008,'la banda',{cable:1,col:BANDA}),cap(L2W(r.hf,[-.05,-.078,.02]),L2W(r.hf,[.05,-.078,.02]),.014,'la banda',{grip:1,col:BANDA})]}),cap([-.55,1.3,-1.1],[.55,1.3,-1.1],.02,'el anclaje',{col:STEEL,metal:1}),...[-1,1].map(s=>cap([s*.55,0,-1.1],[s*.55,2,-1.1],.035,'el poste',{col:PAINT})),FLOOR()],sup:['foot'],
  rules:[R_.muneca,{t:'Manos a la altura del pecho',f:(a,x)=>x.arms.every(r=>Math.abs(r.W[1]-L2W(x.c.thorax,[0,.16,0])[1])<=.1)},derecho(8)],mob:['hombro','codo']});
N10.push({id:'svend',grp:'f',n:'Press Svend con disco',sub:'Aprieta el disco entre las palmas',P:['pec_med'],Sx:['delt_ant','triceps'],cam:[0,1.25,.1],dist:3,yaw:-.8,base:PIE,keys:kU('Disco entre las palmas, frente al pecho','Empuja al frente sin dejar de apretar','Vuelve lento, siempre apretando',1.2,.6,1.8),
  legs:()=>piesPie(.13),
  arms:(q,c,x)=>{x.d=mixv(L2W(c.thorax,[0,.13,PP('d0',.31)]),L2W(c.thorax,[0,.17,PP('d1',.6)]),ease(q.u));return both(s=>({ik:{G:add(x.d,[s*.022,0,-.0]),h:nrm([0,.25,1]),n:[-s,0,0],pole:[s,-.55,-.2],flat:1}}))},
  eq:(q,c,x)=>[disc(add(x.d,[0,.02,.085]),[1,0,0],.11,.016,'el disco',{grip:1,col:PLATE}),disc(add(x.d,[0,.02,.085]),[1,0,0],.03,.019,'el disco',{grip:1,col:STEEL,metal:1}),FLOOR()],sup:['foot'],
  rules:[derecho(4),{t:'Disco a la altura del pecho',f:(a,x)=>Math.abs(x.d[1]-L2W(x.c.thorax,[0,.15,0])[1])<=.06},R_.info('Hombros abajo; peso liviano')],mob:['hombro','codo']});
N10.push({...pushup({id:'flexEscap',n:'Flexiones escapulares',sub:'Plancha alta · solo se mueven los omóplatos',w:.22,r0:70.5,r1:70.5,dz:.08,P:['esp_alta'],Sx:['core','pec_med']}),
  keys:kU('Plancha alta, codos estirados','Empuja el suelo y separa los omóplatos','Deja que se junten, sin doblar los codos',.9,.7,.9),pre:q=>{const u=ease(q.u);q.rp=lerp(PP('e0',72),PP('e1',66.8),u);q.tf=9*u-4*(1-u)},
  arms:(q,c,x,ex)=>{if(!ex.G)return both(REST);const u=ease(q.u);hombrosA(c,s=>mS(c.thorax.z,lerp(-.035,.05,u)));return {L:palm(ex.G[0],1),R:palm(ex.G[1],-1)}},
  rules:[{t:'Codos estirados',f:a=>Math.max(a.elbL,a.elbR)<=25},{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},R_.info('Movimiento corto: trabaja el serrato')]});
/* flexiones con variante */
N10.push({...pushup({id:'flexAnillas',n:'Flexiones en anillas',sub:'Anillas cerca del suelo · más inestable',w:.25,hy:.18,r0:62.5,r1:77,dz:.07,P:['pec_med','triceps'],Sx:['core','delt_ant']}),cam:[0,.7,-.1],dist:4.2,yaw:-1.05,
  arms:(q,c,x,ex)=>!ex.G?both(REST):both(s=>handle(add(ex.G[s>0?0:1],[0,PP('ry',.02),0]),[-s,0,0],[s*.6,.2,-1])),
  eq:(q,c,x,ex)=>[...x.arms.flatMap(r=>{const G=pal(r),O=add(G,[0,.115,0]),P=[];for(let i=0;i<12;i++){const a=i/12*2*Math.PI,b=(i+1)/12*2*Math.PI;P.push(cap(add(O,[0,-.115*Math.cos(a),.115*Math.sin(a)]),add(O,[0,-.115*Math.cos(b),.115*Math.sin(b)]),.013,'la anilla',{grip:1,soft:1,cable:1,col:[.7,.52,.32]}))}P.push(cap(add(O,[0,.12,0]),[O[0]+r.s*.05,2.2,O[2]],.008,'la correa',{cable:1,col:TX}));return P}),FLOOR()],
  rules:[{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},{t:'Codos cerca del cuerpo (máx. 60°)',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=60},R_.info('Anillas pegadas a los costados')]});
N10.push({...pushup({id:'flexArq',n:'Flexiones arqueras',sub:'Baja hacia un brazo · el otro queda estirado',w:PP('aw',.42),r0:PP('r0',75),r1:83,dz:.05,P:['pec_med','triceps'],Sx:['delt_ant','core']}),yaw:-.6,cam:[0,.35,.1],
  keys:[{q:{a:0,c:.2},h:.3,lab:'Manos muy abiertas, brazos estirados'},{q:{a:1,c:1},d:1.4,h:.3,lab:'Baja hacia la mano izquierda, la otra estirada'},{q:{a:0,c:.2},d:1.1,lab:'Empuja al centro'},{q:{a:-1,c:1},d:1.4,h:.3,lab:'Ahora hacia la derecha'},{q:{a:0,c:.2},d:1.1}],
  pre:q=>{q.rp=lerp(PP('r0',75),PP('r1',83),Math.abs(q.a))},base:{pel:[0,.5,0],rp:75,nf:-12},
  adjust:(q,c,x)=>{const d=toeAdj([0,0,-.95])(q,c,x);return [q.a*PP('ax',.3)-q.pel[0],d[1],d[2]]},
  legs:q=>both(s=>({fk:{hf:0,kn:0,ha:12-s*q.a*7,af:8}})),
  arms:(q,c,x,ex)=>!ex.G?both(REST):({L:palm(ex.G[0],1,[.5,.3,-1],nrm([.6,0,.8])),R:palm(ex.G[1],-1,[-.5,.3,-1],nrm([-.6,0,.8]))}),
  rules:[{t:'Un brazo dobla, el otro queda estirado',f:(a,x)=>Math.abs(x.q.a)<.995?null:(x.q.a>0?a.elbR<=25&&a.elbL>=60:a.elbL<=25&&a.elbR>=60)},{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12}]});
N10.push({...pushup({id:'picaF',n:'Flexiones pica',sub:'Cadera alta en V invertida · empuja con los hombros',w:.24,r0:70,r1:80,P:['delt_ant','triceps'],Sx:['pec_sup','trapecio']}),cam:[0,.5,0],yaw:-1.25,
  base:{pel:[0,.8,-.1],nf:-4},keys:kU('Cadera alta, cuerpo en V invertida','Baja la cabeza por delante de las manos','Empuja y vuelve a la V',1.5,.2,1.2),
  init:(c0,ex)=>{ex.G=[1,-1].map(s=>[s*.25,.012,PP('pg',.65)])},
  pre:q=>{q.rp=deg(PP('i0',140),PP('i1',146),q.u);q.hf=deg(PP('h0',110),PP('h1',108),q.u)},adjust:toeAdj([0,0,-.42]),legs:q=>both(s=>({fk:{hf:q.hf,kn:3,ha:3,af:PP('pa',18)}})),
  arms:(q,c,x,ex)=>!ex.G?both(REST):({L:palm(ex.G[0],1,[.6,.1,-.7]),R:palm(ex.G[1],-1,[-.6,.1,-.7])}),
  rules:[{t:'Cadera alta todo el tiempo',f:(a,x)=>x.c.pelvis.o[1]>x.c.Sm()[1]+.1},{t:'La cabeza baja cerca del suelo',f:(a,x)=>x.q.u<.97?null:L2W(x.c.neck,[0,.25,0])[1]<=.2},R_.info('Codos en diagonal, no abiertos')]});
N10.push(cl10('picaF',{id:'picaAlta',n:'Flexiones pica con pies elevados',sub:'Pies en un banco · camino al pino',init:(c0,ex)=>{ex.G=[1,-1].map(s=>[s*.25,.012,PP('pg2',.5)])},
  pre:q=>{q.rp=deg(PP('j0',170),PP('j1',170),q.u);q.hf=deg(PP('k0',108),PP('k1',99),q.u)},adjust:toeAdj([0,.45,-.42]),
  eq:()=>[box([0,.225,-.5],[.3,.225,.16],'el cajón',{sup:['foot','shin'],col:[.36,.27,.18]}),FLOOR()]}));

/* ---------- hombros ---------- */
N10.push({id:'elevLatM',grp:'g',n:'Elevación lateral en máquina',sub:'Cojines en los codos · eje en el hombro',P:['delt_lat'],Sx:['trapecio'],cam:[0,1.05,0],dist:3.7,yaw:-.55,base:SEATQ,keys:kU('Codos a 90° contra los cojines','Sube con los codos hasta la horizontal','Baja lento',1.1,.4,2),
  legs:()=>seatLegs(),arms:q=>both(s=>({fk:{sa:deg(12,84,q.u),sf:4,el:88,pr:80}})),
  eq:(q,c,x)=>[...seatSet({rise:.2*q.u}),...x.arms.flatMap(r=>{const p=add(L2W(r.ua,[0,-.24,0]),mS(r.ua.x,r.s*.085)),O=[r.S[0]+r.s*.0,r.S[1],-.4],e=add(L2W(r.ua,[0,-.24,0]),[0,0,0]),b=[p[0],p[1],-.4];return [cap(add(p,mS(r.ua.z,-.07)),add(p,mS(r.ua.z,.1)),.04,'el cojín',{sup:['arm','fore'],col:PDc}),cap(add(p,mS(r.ua.z,-.07)),b,.02,'la palanca',{col:FRc}),cap(b,O,.025,'la palanca',{col:FRc}),disc(O,[0,0,1],.06,.025,'el eje',{col:STEEL,metal:1}),cap(O,[r.s*.19,O[1],-.6],.03,'el soporte',{col:FRc})]}),FLOOR()],sup:['foot'],
  rules:[{t:'Hasta la altura del hombro, no más',f:a=>Math.max(a.shL,a.shR)<=95},{t:'Codos en 90°',f:a=>Math.min(a.elbL,a.elbR)>=80},R_.info('Hombro alineado con el eje de la máquina')],mob:['hombro']});
N10.push({id:'pajaroM',grp:'g',n:'Pájaro en máquina',sub:'Pecho contra el respaldo · abre hacia atrás',P:['delt_post','esp_alta'],Sx:['trapecio'],cam:[0,1.05,.25],dist:4.2,yaw:-2.35,base:{pel:[0,.525,-.02],rp:0},keys:kU('Brazos al frente, manillas juntas','Abre los brazos hacia atrás','Vuelve lento',1.2,.6,2),
  legs:()=>seatLegs(),
  arms:(q,c,x)=>both(s=>{const dir=nrm(mixv(nrm([s*.1,-.04,.95]),nrm([s*1,-.04,-.08]),ease(q.u))),d2=nrm(add(dir,mS([s*.5,0,.5],.6*Math.sin(Math.PI*ease(q.u))))),G=add(c.S(s),mS(d2,.63));x['G'+L(s)]=G;return handle(G,nrm(mixv([-s,0,0],[0,0,1],ease(q.u))),[s*.2,-.4,-1])}),
  eq:(q,c,x)=>{const ch=L2W(c.thorax,[0,.05,.125]),P=[...seatSet({noBack:1,rise:.2*q.u,zt:1.15}),box([0,ch[1],ch[2]+.045],[.14,.24,.045],'el respaldo',{sup:['thorax','lumbar'],col:PDc}),cap([0,ch[1]-.24,ch[2]+.09],[0,.05,ch[2]+.09],.035,'el soporte',{col:FRc}),box([0,1.62,.62],[.24,.03,.5],'el brazo superior',{col:FRc})];
    for(const s of[1,-1]){const G=x['G'+L(s)],top=[G[0],1.55,G[2]],pv=[s*.19,1.55,.02];P.push(cap(add(G,[0,-.07,0]),add(G,[0,.07,0]),.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap(add(G,[0,.07,0]),top,.018,'el brazo de la máquina',{col:FRc}),cap(top,pv,.022,'el brazo de la máquina',{col:FRc}),disc(pv,[0,1,0],.05,.04,'el eje',{col:STEEL,metal:1}))}return [...P,FLOOR()]},sup:['foot'],
  rules:[{t:'Brazos a la altura de los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.W[1]-r.S[1])<=.08)},{t:'Codos algo doblados y fijos',f:a=>Math.max(a.elbL,a.elbR)<=40},R_.info('El pecho no se despega')],mob:['hombro']});
N10.push({id:'remoMent',grp:'f',n:'Remo al mentón agarre ancho',sub:'Barra · codos hasta la altura del hombro',P:['delt_lat','trapecio'],Sx:['biceps','delt_post'],cam:[0,1.15,0],dist:3.5,yaw:-.5,base:PIE,keys:kU('Barra frente a los muslos, agarre ancho','Sube con los codos hasta el pecho','Baja lento',1.1,.3,1.8),
  legs:()=>piesPie(.13),arms:(q,c)=>{const S=c.Sm();return both(s=>grip(mixv([s*.33,S[1]-.625,.14],[s*.31,S[1]+PP('ry',-.2),PP('rz',.19)],ease(q.u)),[1,0,0],[0,0,-1],[s,PP('rp',.25),-.15]))},
  eq:(q,c,x)=>[...bbM(x,{sup:['thigh','thorax']}),FLOOR()],sup:['foot'],
  rules:[{t:'Codos a la altura del hombro, no más',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>Math.abs(r.E[1]-r.S[1])<=.09)},derecho(4),R_.info('Si molesta el hombro, sube menos')],mob:['hombro','codo']});
N10.push({id:'rotCub',grp:'f',n:'Rotación cubana',sub:'Codos a la altura de los hombros · gira las manos arriba',P:['delt_post'],Sx:['esp_alta','delt_lat'],cam:[0,1.25,0],dist:3.2,yaw:-.5,base:PIE,keys:kU('Codos a los lados, manos colgando','Gira las manos hacia arriba, codos quietos','Vuelve lento',1.4,.5,1.8),
  legs:()=>piesPie(.13),arms:q=>both(s=>({fk:{sa:86,sf:6,el:90,tw:deg(PP('w0',-62),PP('w1',84),q.u),pr:PP('wp',0)},grip:1})),
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],sup:['foot'],
  rules:[{t:'Codos quietos a la altura del hombro',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[1]-r.S[1])<=.06)},{t:'Arriba: manos sobre los codos',f:(a,x)=>x.q.u<.97?null:x.arms.every(r=>r.W[1]>r.E[1]+.2)},R_.info('Peso muy liviano: manguito rotador')],mob:['hombro']});
N10.push({id:'pressZs',grp:'f',n:'Press Z',sub:'Sentado en el suelo · piernas estiradas',P:['delt_ant','delt_lat'],Sx:['triceps','core','trapecio'],cam:[0,.7,.1],dist:3.7,yaw:-.95,base:{pel:[0,.14,0],rp:2},keys:kU('Sentado, barra sobre las clavículas','Empuja arriba sin echarte atrás','Baja controlado',1.2,.3,1.6),
  adjust:sitAdj,pre:q=>{q.nf=-20*Math.sin(Math.PI*clamp(q.u*1.6,0,1))},legs:()=>both(s=>({fk:{hf:PP('zh',89),kn:3,ha:PP('za',16),af:0}})),
  arms:(q,c)=>{const S=c.Sm(),u=ease(q.u);return both(s=>grip(add(add(S,mixv([0,.075,.15],[0,.585,.02],u)),[s*.27,0,.05*Math.sin(Math.PI*u)]),[1,0,0],[0,0,1],[s*.4,-1,.6]))},
  eq:(q,c,x)=>[...bbM(x,{sup:['thorax']}),FLOOR()],sup:['pelvis','thigh','shin','foot','lumbar'],
  rules:[R_.muneca,{t:'Tronco vertical, sin respaldo',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=8},R_.info('Si no puedes sentarte recto, siéntate sobre un disco')],mob:['hombro','codo']});
/* press con kettlebell y landmine */
const rackKB=(c,s)=>L2W(c.thorax,[s*.13,.2,PP('kr',.21)]);
const manoKB=(c,s,u,G1)=>{const G0=rackKB(c,s),t=lerp(-18,84,u)*D,a=[s*Math.sin(t),0,Math.cos(t)];return {ik:{G:add(mixv(G0,G1||add(c.S(s),[s*.01,.648,.0]),u),[s*.05*Math.sin(Math.PI*u),0,.03*Math.sin(Math.PI*u)]),a,n:[-s*Math.cos(t),0,Math.sin(t)],pole:nrm(mixv([s*.35,-1,.25],[s*.7,-.6,.4],u))},grip:1}};
const pesoKB=(r,u)=>{const f=nrm(sub(r.E,r.W)),t=lerp(-18,84,u)*D,o=nrm(perp([r.s*Math.cos(t),0,-Math.sin(t)],f));return kbH(r,add(mS(o,.96),mS(f,.28)),['fore','arm','hand','thorax'],.165)};
N10.push({id:'pressKB',grp:'f',n:'Press de hombro con kettlebell',sub:'Una mano · desde el rack hasta arriba',P:['delt_ant:R','delt_lat:R'],Sx:['triceps:R','core'],cam:[0,1.25,0],dist:3.6,yaw:-.35,base:PIE,keys:kU('Kettlebell en el rack, muñeca recta','Empuja arriba, abdomen y glúteos firmes','Baja controlado al rack',1.2,.5,1.7),
  legs:()=>piesPie(.14),arms:(q,c)=>({L:{fk:{sa:28,sf:0,el:20,pr:60}},R:manoKB(c,-1,ease(q.u))}),eq:(q,c,x)=>[...pesoKB(x.arms[1],ease(q.u)),FLOOR()],sup:['foot'],
  rules:[{t:'Arriba: brazo estirado junto a la oreja',f:(a,x)=>x.q.u<.97?null:a.elbR<=15},{t:'Muñeca recta',f:a=>Math.abs(a.wfR)<=30},derecho(4)],mob:['hombro','codo']});
const landEq=(g,P0,sup=[])=>{const d=nrm(sub(g,P0)),L=len(sub(g,P0));return [cap(P0,add(P0,mS(d,L-.42)),.014,'la barra',{col:STEEL,metal:1}),cap(add(P0,mS(d,L-.42)),add(g,mS(d,.05)),.022,'la barra',{grip:1,soft:1,col:STEEL,metal:1,sup}),box([P0[0],.03,P0[2]+.05],[.14,.03,.12],'el anclaje',{col:PAINT}),disc(P0,[1,0,0],.05,.05,'el anclaje',{col:STEEL,metal:1}),...[.33,.37].map(u=>disc(add(P0,mS(d,L-u)),d,.15,.018,'un disco',{col:PLATE}))]};
const LMP=[-.1,.06,2.05];
const lmPress=o=>({grp:'f',P:['delt_ant:R','pec_sup:R'],Sx:['triceps:R','core'],cam:[0,1,.5],dist:4.2,yaw:-1.15,sup:['foot'],mob:['hombro','codo'],
  eq:(q,c,x)=>[...landEq(x.g,LMP,['thorax','arm']),FLOOR()],...o});
N10.push(lmPress({id:'pressLand',n:'Press landmine a una mano',sub:'Barra anclada al suelo · empuja arriba y adelante',base:{pel:[0,.925,-.05],rp:6},keys:kU('Punta de la barra junto al hombro','Empuja arriba y adelante','Baja controlado al hombro',1.1,.4,1.6),
  legs:()=>({L:flat(.12,.16,6,0,[.1,0,1]),R:flat(-.13,-.26,-10,12,[-.1,0,1])}),
  arms:(q,c,x)=>{const S=c.S(-1);x.g=mixv(add(S,[.02,PP('g0',-.06),PP('gz',.2)]),add(S,[.05,PP('g1',.33),PP('g2',.54)]),ease(q.u));return {L:{fk:{sa:26,sf:0,el:24,pr:60}},R:grip(x.g,nrm(sub(LMP,x.g)),[1,.1,0],[-.35,-1,-.2])}},
  rules:[{t:'Tronco firme, sin arquear',f:a=>a.lf>=-6},{t:'Termina con el brazo casi estirado',f:(a,x)=>x.q.u<.97?null:a.elbR<=25},R_.info('Bueno si el press sobre la cabeza molesta')]}));
N10.push(lmPress({id:'landPunch',n:'Landmine punch press',sub:'En guardia · empuja como un golpe recto',P:['delt_ant:R','pec_sup:R','core'],Sx:['triceps:R','gluteo:R'],base:{pel:[0,.9,-.05],rp:8},keys:kU('Guardia: barra junto al hombro de atrás','Gira pie, cadera y hombro, y empuja','Vuelve a la guardia',.55,.35,1.1),
  pre:q=>{const u=ease(q.u);q.ry=lerp(-24,8,u);q.tr=lerp(-12,16,u);q.lr=lerp(-4,6,u);q.nr=lerp(30,-22,u)},
  legs:q=>({L:flat(.13,.2,-6,0,[.15,0,1]),R:flat(-.15,-.34,lerp(-42,-4,ease(q.u)),lerp(8,30,ease(q.u)),[-.2,0,1])}),
  arms:(q,c,x)=>{const S=c.S(-1);x.g=mixv(add(S,mS(nrm([.15,-.1,.95]),PP('gp',.22))),add(S,[.04,.24,.59]),ease(q.u));return {L:{fk:{sf:78,sa:34,el:128,pr:70}},R:grip(x.g,nrm(sub(LMP,x.g)),[1,.1,0],[-.5,-1,-.3])}},
  rules:[{t:'La cadera gira con el golpe',f:(a,x)=>x.q.u<.97?null:x.q.ry>=5},{t:'La otra mano queda en guardia',f:a=>a.elbL>=110},R_.info('La fuerza nace en el pie de atrás')]}));
N10.push({id:'camOH',grp:'f',n:'Caminata con peso sobre la cabeza',sub:'Kettlebell arriba · brazo bloqueado',P:['delt_lat:R','core'],Sx:['trapecio','triceps:R'],cam:[0,1.2,0],dist:3.9,yaw:-.6,base:PIE,keys:pasoK('Brazo estirado junto a la oreja, costillas abajo'),legs:pasos,
  arms:(q,c)=>({L:{fk:{sa:16,sf:0,el:14,pr:60}},R:manoKB(c,-1,1)}),eq:(q,c,x)=>[...pesoKB(x.arms[1],1),FLOOR()],sup:['foot'],
  rules:[{t:'Brazo bloqueado arriba',f:a=>a.elbR<=15&&a.shR>=160},derecho(5),R_.info('Pasos cortos; el tronco no se inclina')],mob:['hombro']});

/* ---------- core ---------- */
N10.push({id:'abdM',grp:'g',n:'Abdominales en máquina',sub:'Máquina · enrolla el tronco contra el rodillo',P:['core'],Sx:['flexores'],cam:[0,.95,.05],dist:3.7,yaw:-1.2,base:SEATQ,keys:kU('Espalda en el respaldo, manos en las manillas','Enrolla el tronco: costillas hacia la cadera','Vuelve lento',1.2,.5,1.9),
  pre:q=>{const u=ease(q.u);q.rp=lerp(-4,4,u);q.lf=lerp(0,PP('al',24),u);q.tf=lerp(0,PP('at',26),u);q.nf=lerp(0,10,u)},legs:q=>both(s=>({fk:{hf:deg(88,96,q.u),kn:92,ha:5,af:0}})),
  arms:(q,c)=>both(s=>grip(L2W(c.thorax,[s*.2,PP('ab',.24),PP('ac',.2)]),c.thorax.x,mS(c.thorax.z,1),[s*.4,-1,.3])),
  eq:(q,c,x)=>{const g=x.arms.map(pal),m=mid(g[0],g[1]),O=[.5,.72,-.12];return [...seatSet({rise:.25*q.u}).map(p=>p.name==='el respaldo'?{...p,c:[0,.68,p.c[2]],h:[.19,.2,.04]}:p),cap(L2W(c.thorax,[-.13,.13,.17]),L2W(c.thorax,[.13,.13,.17]),.045,'el rodillo',{sup:['thorax','fore','arm','hand'],col:PDc}),cap(add(g[0],[.08,0,0]),add(g[1],[-.08,0,0]),.014,'la manilla',{grip:1,sup:['thorax','head'],col:STEEL,metal:1}),
    ...[-1,1].flatMap(s=>[cap(add(g[s>0?0:1],[s*.08,0,0]),[s*.5,m[1],m[2]],.016,'la manilla',{grip:1,col:STEEL,metal:1}),cap([s*.5,m[1],m[2]],[s*.5,O[1],O[2]],.022,'la palanca',{col:FRc}),disc([s*.5,O[1],O[2]],[1,0,0],.055,.02,'el eje',{col:STEEL,metal:1}),cap([s*.5,O[1],O[2]],[s*.5,O[1],-.5],.025,'el soporte',{col:FRc})]),FLOOR()]},sup:['foot'],
  rules:[{t:'La espalda se enrolla, no solo se inclina',f:(a,x)=>x.q.u<.97?null:a.lf+a.tf>=35},R_.info('No tires con los brazos')],mob:['columna']});
/* de rodillas: rueda abdominal */
N10.push({id:'ruedaA',grp:'c',n:'Rueda abdominal',sub:'De rodillas · sale y vuelve con el abdomen',P:['core'],Sx:['dorsal','delt_ant'],cam:[0,.4,.25],dist:3.6,yaw:-1.25,base:{pel:[0,.5,0],nf:-4},keys:kU('De rodillas, rueda bajo los hombros','Sal despacio, cadera y espalda en bloque','Vuelve apretando el abdomen',1.8,.3,1.6),
  pre:q=>{const u=ease(q.u);q.rp=lerp(PP('r0',62),PP('r1',72),u);q.lf=lerp(12,0,u);q.tf=lerp(10,0,u);q.hf=lerp(PP('h0',58),PP('h1',14),u)},
  adjust:(q,c,x)=>{const K=mid(solveLeg(1,x.ex.legs(q,c,x).L,c).K,solveLeg(-1,x.ex.legs(q,c,x).R,c).K);return [0,.058-K[1],-.35-K[2]]},
  legs:q=>{const th=q.hf-q.rp;return both(s=>({fk:{hf:q.hf,kn:90+th,ha:2,af:-50}}))},
  arms:(q,c,x)=>{const S=c.Sm(),y=.09,r=.645,dz=Math.sqrt(Math.max(.0001,r*r-(S[1]-y)**2));x.w=[0,y,S[2]+(S[1]-y>r?.02:dz)];return both(s=>grip(add(x.w,[s*.1,0,0]),[1,0,0],[0,-1,.2],[s*.4,.2,-1]))},
  eq:(q,c,x)=>[disc(x.w,[1,0,0],.09,.02,'la rueda',{grip:1,col:PLATE}),disc(x.w,[1,0,0],.05,.024,'la rueda',{grip:1,col:BANDA}),cap(add(x.w,[-.16,0,0]),add(x.w,[.16,0,0]),.013,'el eje de la rueda',{grip:1,col:STEEL,metal:1}),FLOOR()],sup:['shin','thigh','foot'],
  rules:[{t:'La espalda baja no se hunde',f:a=>a.lf>=-2},{t:'Brazos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=30},R_.info('Sal solo hasta donde controles')],mob:['hombro']});
N10.push({...pushup({id:'remoReneg',n:'Remo renegado',sub:'Plancha sobre mancuernas · rema sin girar la cadera',w:.21,hy:.06,r0:68.5,r1:68.5,dz:.05,P:['dorsal','core'],Sx:['esp_alta','biceps','triceps']}),yaw:-1.05,
  keys:[{q:{t:0,c:.4},h:.3,lab:'Plancha alta sobre las mancuernas, pies anchos'},{q:{t:1,c:1},d:.9,h:.3,lab:'Codo derecho a la cadera'},{q:{t:0,c:.4},d:.9},{q:{t:-1,c:1},d:.9,h:.3,lab:'Ahora el izquierdo'},{q:{t:0,c:.4},d:.9}],base:{pel:[0,.5,0],rp:68.5,nf:-14},
  legs:()=>both(s=>({fk:{hf:0,kn:0,ha:13,af:8}})),
  arms:(q,c,x,ex)=>{if(!ex.G)return both(REST);const m=(s,i)=>{const u=ease(Math.max(0,s>0?-q.t:q.t)),G0=[ex.G[i][0],.06,ex.G[i][2]],G1=add(c.S(s),[s*.04,PP('ry',-.24),PP('rz',-.27)]);return handle(mixv(G0,G1,u),[-s,0,0],[s*.3,lerp(.1,1,u),-1])};return {L:m(1,0),R:m(-1,1)}},
  eq:(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],
  rules:[{t:'La cadera no gira',f:(a,x)=>Math.abs(x.c.H(1)[1]-x.c.H(-1)[1])<=.02},{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},{t:'El codo pasa la espalda',f:(a,x)=>Math.abs(x.q.t)<.97?null:(()=>{const r=x.arms[x.q.t>0?1:0];return r.E[1]>=r.S[1]-.08})()}]});
/* planchas laterales: apoyado en el lado izquierdo */
const LAT=o=>({grp:'c',P:['core'],Sx:['gluteo','delt_lat'],cam:[-.02,.33,0],dist:3.9,yaw:.12,base:{pel:[0,.3,0],nl:0},mob:['cadera'],sup:['foot','fore','arm','hand','shin'],eq:()=>[FLOOR()],
  adjust:(q,c)=>{const S=c.S(1),H=c.H(1);return [-S[0]+PP('lx',.5),(q.sy??.335)-S[1],-S[2]]},
  arms:(q,c)=>{const S=c.S(1);return {L:{ik:{G:[S[0]+.0,.017,S[2]+FA+.05],h:[0,0,1],n:[0,-1,0],pole:[0,-1,-.3],flat:1}},R:o.brazo?o.brazo(q,c):{fk:{sa:8,sf:0,el:4,pr:70}}}},...o});
/* pierna estirada (o rodilla doblada) con el pie a la altura y */
const pieL=(c,s,y,z=0)=>{const H=c.H(s),dx=Math.sqrt(.869**2-(H[1]-y)**2-z*z),A=[H[0]-dx,y,H[2]+z];return {ik:{A,f:[0,0,1],u:nrm(sub(H,A)),pole:[0,0,1]}}};
const rodL=(c,s,y)=>{const H=c.H(s),dx=Math.sqrt(.44**2-(H[1]-y)**2),K=[H[0]-dx,y,H[2]+.0],A=add(K,[0,0,-.43]);return {ik:{A,f:nrm(sub(K,H)),u:[0,0,1],pole:[-.2,0,1]}}};
N10.push(LAT({id:'planchaLD',n:'Plancha lateral con elevación de cadera',sub:'Sobre el antebrazo · la cadera baja y sube',keys:kU('Plancha lateral, cuerpo recto','Baja la cadera casi al suelo','Sube apretando el costado',1.2,.1,1),
  pre:q=>{const u=ease(q.u);q.rr=lerp(PP('w0',-78),PP('w1',-65),u);q.ll=lerp(0,PP('wl',0),u);q.tl=lerp(0,PP('wt',0),u)},
  legs:(q,c)=>({L:pieL(c,1,.05),R:pieL(c,-1,.14)}),
  rules:[{t:'Codo bajo el hombro',f:(a,x)=>Math.hypot(x.arms[0].E[0]-x.arms[0].S[0],x.arms[0].E[2]-x.arms[0].S[2])<=.1},{t:'La cadera baja casi al suelo',f:(a,x)=>x.q.u<.97?null:x.c.H(1)[1]<=.23},R_.info('Pies juntos, uno sobre el otro')]}));
N10.push(LAT({id:'planchaLAb',n:'Plancha lateral con abducción',sub:'Plancha lateral · sube la pierna de arriba',P:['gluteo:R','core'],Sx:['delt_lat'],keys:kU('Plancha lateral, cuerpo recto','Sube la pierna de arriba estirada','Baja sin perder la línea',1,.5,1.2),
  pre:q=>{q.rr=PP('w0',-78)},legs:(q,c)=>({L:pieL(c,1,.05),R:pieL(c,-1,deg(.14,.66,q.u))}),
  rules:[{t:'Codo bajo el hombro',f:(a,x)=>Math.hypot(x.arms[0].E[0]-x.arms[0].S[0],x.arms[0].E[2]-x.arms[0].S[2])<=.1},{t:'Pierna de arriba estirada',f:a=>a.kneeR<=8},R_.info('La cadera no cae mientras sube la pierna')]}));
const bancoLat=(X,top=.42)=>[box([X,top-.035,0],[.16,.035,.4],'el banco',{sup:['shin','foot','thigh'],col:PAD}),box([X,(top-.07)/2,-.3],[.05,(top-.07)/2,.04],'el banco',{col:PAINT}),box([X,(top-.07)/2,.3],[.05,(top-.07)/2,.04],'el banco',{col:PAINT})];
const COP=(corta)=>LAT({id:corta?'copenCorta':'copen',n:corta?'Plancha Copenhague corta':'Plancha Copenhague',sub:corta?'Rodilla de arriba en el banco · sube la cadera':'Pierna de arriba en el banco · cuerpo recto',P:['aductores:R','core'],Sx:['gluteo'],
  init:(c0,ex)=>{const p=solve(ex,{...ex._K[1]}).pb;ex.bx=p[0];ex.by=p[1]-(corta?.055:.045)},
  keys:kU('Cadera abajo, pierna de arriba en el banco','Sube la cadera y aprieta el aductor','Baja lento',1,1.6,1.2),
  pre:q=>{const u=ease(q.u);q.rr=lerp(PP(corta?'c0':'d0',corta?-78:-70),PP(corta?'c1':'d1',-88),u);q.ll=0},
  legs:(q,c)=>corta?{R:rodL(c,-1,.475),L:rodL(c,1,deg(PP('l0',.12),PP('l1',.24),q.u))}:{R:pieL(c,-1,.465),L:pieL(c,1,deg(PP('l0',.09),PP('l1',.24),q.u))},
  eq:(q,c,x)=>{const p=corta?x.legs[1].K:mixv(x.legs[1].K,x.legs[1].A,.75);x.pb=p;return [...bancoLat((x.ex.bx??0)+(corta?PP('bc',-.12):PP('bd',-.03)),(x.ex.by??.42)),FLOOR()]},
  rules:[{t:'Codo bajo el hombro',f:(a,x)=>Math.hypot(x.arms[0].E[0]-x.arms[0].S[0],x.arms[0].E[2]-x.arms[0].S[2])<=.12},R_.info('Cuerpo recto de hombro a rodilla')]});
N10.push(COP(0),COP(1));
/* gateo de oso */
const tuckO=(x,z,y0)=>flatH(x,z,0,PP('oh',64),y0,[0,-1,.3]);
N10.push({id:'osoG',grp:'c',n:'Gateo de oso',sub:'Rodillas a 2 cm del suelo · mano y pie contrario',P:['core','cuad'],Sx:['delt_ant','triceps'],cam:[0,.35,.05],dist:3.3,yaw:-1.05,base:{pel:[0,.555,-.2],rp:PP('or',84),nf:-20},
  keys:[{q:{a:0,c:.6},h:.4,lab:'Rodillas apenas sobre el suelo, espalda plana'},{q:{a:1,c:1},d:.6,lab:'Avanza mano izquierda y pie derecho'},{q:{a:0,c:.6},d:.6},{q:{a:-1,c:1},d:.6,lab:'Cambia: mano derecha y pie izquierdo'},{q:{a:0,c:.6},d:.6}],
  legs:q=>({L:tuckO(.12,PP('oz',-.8)+.13*Math.max(0,-q.a),.05*Math.max(0,Math.sin(Math.PI*Math.max(0,-q.a)))),R:tuckO(-.12,PP('oz',-.8)+.13*Math.max(0,q.a),.05*Math.max(0,Math.sin(Math.PI*Math.max(0,q.a))))}),
  arms:(q,c)=>both(s=>{const u=Math.max(0,s*q.a);return palm([s*.2,.012+.06*Math.sin(Math.PI*u),PP('og',.3)+.14*u],s)}),eq:()=>[FLOOR()],sup:['foot','hand'],
  rules:[{t:'Rodillas cerca del suelo, sin tocarlo',f:(a,x)=>x.legs.every(l=>l.K[1]>=.07&&l.K[1]<=.24)},R_.espalda,R_.info('La cadera no se balancea')],mob:['cadera','hombro']});
/* fitball */
const bola=(o,r=.3)=>cap(o,o,r,'el balón',{sup:['foot','shin','fore','arm','hand','lumbar','thorax','pelvis','thigh'],col:[.16,.42,.55]});
N10.push({id:'fitPl',grp:'c',n:'Plancha con pies en fitball',sub:'Antebrazos en el suelo · pies sobre el balón',P:['core'],Sx:['gluteo','delt_ant'],cam:[0,.4,0],dist:3.9,yaw:-1.3,base:{pel:[0,.5,0],rp:PP('fr',100),nf:-12},
  keys:[{q:{c:.6,m:0},h:.6,lab:'Pies sobre el balón, cuerpo recto'},{q:{c:1,m:1},d:1.4,h:.6,lab:'Aprieta glúteos y abdomen, respira corto'},{q:{c:.6,m:0},d:1.4}],
  adjust:(q,c)=>{const S=c.Sm();return [0,.33-S[1],.42-S[2]+.012*q.m]},legs:()=>both(s=>({fk:{hf:0,kn:0,ha:1,af:-30}})),
  arms:(q,c)=>both(s=>palm([s*.15,.017,.42+FA+.05],s,[s*.15,-1,-.3])),
  eq:(q,c,x)=>{const m=mid(mixv(x.legs[0].K,x.legs[0].A,.85),mixv(x.legs[1].K,x.legs[1].A,.85));const rb=(m[1]-.035)/2;return [bola([0,rb,m[2]],rb),FLOOR()]},sup:['fore','hand','arm'],
  rules:[tabla,{t:'Codos bajo los hombros',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[2]-r.S[2])<=.1)}],mob:['hombro']});
N10.push({id:'fitOlla',grp:'c',n:'Plancha en fitball (remover la olla)',sub:'Antebrazos en el balón · círculos con los codos',P:['core'],Sx:['delt_ant','dorsal'],cam:[0,.6,-.1],dist:3.7,yaw:-1.15,base:{pel:[0,.6,0],rp:PP('gr',53),nf:-14},
  keys:[{q:{a:0,c:.7},h:.2,lab:'Antebrazos en el balón, cuerpo recto'},{q:{a:1,c:1},d:2.6,lab:'Dibuja círculos con los codos, la cadera quieta'},{q:{a:2,c:1},d:2.6,lab:'Sigue lento, sin hundir la zona lumbar'},{q:{a:0,c:.7},d:.01}],
  adjust:toeAdj([0,0,-1.0]),legs:()=>both(s=>({fk:{hf:0,kn:0,ha:9,af:8}})),
  arms:(q,c,x)=>{const t=q.a*2*Math.PI,S=c.Sm();x.o=[.045*Math.sin(t),0,.045*Math.cos(t)];return both(s=>palm(add([s*.1,PP('gh',.635),S[2]+PP('gz',.3)],x.o),s,[s*.25,-1,-.1],nrm([-s*.25,0,1])))},
  eq:(q,c,x)=>{const E=mid(mid(x.arms[0].E,x.arms[0].W),mid(x.arms[1].E,x.arms[1].W));return [bola([E[0],.3,E[2]],.3),FLOOR()]},sup:['foot'],
  rules:[tabla,R_.info('Círculos chicos; si se hunde la espalda, abre más los pies')],mob:['hombro']});
N10.push({id:'fitAbd',grp:'c',n:'Abdominal en fitball',sub:'Zona lumbar en el balón · sube el pecho',P:['core'],Sx:[],cam:[0,.6,0],dist:3.4,yaw:-1.2,base:{pel:[0,.708,.16],nf:10},keys:kU('Espalda sobre el balón, estira el abdomen','Sube el pecho sin tirar del cuello','Baja abrazando el balón',1.2,.4,1.8),
  pre:q=>{const u=ease(q.u);q.rp=lerp(PP('a0',-84),PP('a1',-83),u);q.lf=lerp(PP('l0',-14),PP('l1',4),u);q.tf=lerp(PP('m0',-12),PP('m1',16),u);q.nf=lerp(4,16,u)},
  legs:()=>both(s=>flat(s*.2,PP('fz',.42),s*8,0,[s*.3,1,.3])),
  arms:(q,c)=>both(s=>({ik:{G:L2W(c.neck,[s*.115,.15,-.015]),h:nrm(add(mS(c.neck.z,-.7),mS(c.neck.x,-s*.5))),n:mS(c.neck.x,-s),pole:add(mS(c.thorax.x,s),mS(c.thorax.z,.25)),flat:1}})),
  eq:(q,c)=>[bola([0,.3,PP('bz',-.03)],.3),FLOOR()],sup:['foot'],
  rules:[{t:'Rodillas en 90°, pies firmes',f:a=>Math.min(a.kneeL,a.kneeR)>=70&&Math.max(a.kneeL,a.kneeR)<=110},R_.info('Mira al techo; las manos no tiran del cuello')],mob:['columna']});
/* balón medicinal, cuerdas, saco, molino */
const balonM=(C0,r=.13,sup=['hand','fore','arm','thorax'])=>[cap(C0,C0,r,'el balón medicinal',{grip:1,sup,col:[.3,.16,.12]}),disc(C0,[0,0,1],r*1.004,.008,'el balón medicinal',{grip:1,sup,col:[.62,.6,.55]})];
const manosB=(C0,r,pole,h=[0,.35,1])=>both(s=>({ik:{G:add(C0,[s*r,0,0]),h:nrm(h),n:[-s,0,0],pole:pole(s),flat:1}}));
N10.push({id:'slamB',grp:'f',n:'Slam con balón medicinal',sub:'Arriba en puntas · lánzalo al suelo con todo',P:['core','dorsal'],Sx:['triceps','gluteo','delt_ant'],cam:[0,1,.1],dist:4.1,yaw:-1.1,
  base:{},keys:[{q:{pel:[0,.98,0],rp:0,tf:0,nf:-8,hl:16,b:[0,2.0,.06],p:0,c:.4},h:.2,lab:'Balón arriba, en puntas de pies'},{q:{pel:[0,.93,-.05],rp:16,nf:-10,hl:6,b:[0,1.72,.5],p:.5,c:.8},d:.25},{q:{pel:[0,.78,-.18],rp:48,nf:-14,hl:0,b:[0,.66,.5],p:1,c:1},d:.3,lab:'Lánzalo con todo al suelo, doblando la cadera'},{q:{pel:[0,PP('sy',.53),PP('sz',-.22)],rp:PP('sr',48),tf:PP('st',18),nf:-18,hl:0,b:[0,.17,.33],p:1,c:.8},d:.25,h:.25,lab:'Agáchate y recógelo con la espalda recta'},{q:{pel:[0,.9,-.06],rp:16,tf:0,nf:-6,hl:0,b:[0,1.1,.34],p:.6,c:.5},d:.7,lab:'Súbelo pegado al cuerpo'},{q:{pel:[0,.95,0],rp:2,nf:-10,hl:6,b:[0,1.72,.42],p:.4,c:.4},d:.45},{q:{pel:[0,.98,0],rp:0,tf:0,nf:-8,hl:16,b:[0,2.0,.06],p:0,c:.4},d:.6}],
  legs:q=>both(s=>flat(s*.17,.02,s*12,q.hl,[s*.4,0,1])),arms:q=>manosB(add(q.b,[0,0,0]),.14,s=>[s*.8,lerp(-.3,-.2,q.p),lerp(.5,-.6,q.p)],mixv([0,1,.15],[0,-.6,.8],q.p)),
  eq:q=>[...balonM(q.b),FLOOR()],sup:['foot'],rules:[{t:'Espalda recta al recoger',f:a=>Math.abs(a.lf)<=10},R_.info('Usa un balón que no rebote')],mob:['hombro','cadera']});
N10.push({id:'cuerdasB',grp:'v',n:'Cuerdas de batalla',sub:'Semisentadilla · olas alternadas',P:['delt_ant','core'],Sx:['antebrazo','biceps','cuad'],cam:[0,.75,.7],dist:4.7,yaw:-.95,base:{pel:[0,.76,-.14],rp:26,nf:-14},
  keys:[{q:{a:0,f:0,c:.5},h:.1,lab:'Semisentadilla, pecho arriba'},{q:{a:1,f:.25,c:1},d:.22,lab:'Olas alternadas desde los hombros'},{q:{a:-1,f:.75,c:1},d:.4},{q:{a:1,f:1.25,c:1},d:.4},{q:{a:-1,f:1.75,c:1},d:.4,lab:'Rápido y parejo'},{q:{a:0,f:2,c:.5},d:.22}],
  legs:()=>both(s=>flat(s*.21,0,s*16,0,[s*.5,0,1])),arms:(q,c)=>both(s=>handle(add(c.S(s),[s*.02,-.32+.17*s*q.a,.36]),[-s,0,0],[s*.5,-1,-.5])),
  eq:(q,c,x)=>{const P=[],A=[0,.06,2.6];x.arms.forEach(r=>{const G=pal(r);let a=G;for(let i=1;i<=14;i++){const t=i/14,b=add(mixv(G,[r.s*.05,.05,2.6],t),[0,.17*Math.sin(Math.PI*(3.2*t-2*q.f*1)+(r.s>0?0:Math.PI))*Math.sin(Math.PI*Math.min(1,t*1.15))*(1-t*.5),0]);b[1]=Math.max(.025,b[1]);P.push(cap(a,b,.019,'la cuerda',{grip:1,soft:1,cable:1,col:ROPE}));a=b}P.push(cap(L2W(r.hf,[0,-.078,-.03]),L2W(r.hf,[0,-.078,.07]),.022,'la cuerda',{grip:1,col:PLATE}))});return [...P,box(A,[.12,.06,.1],'el anclaje',{col:PAINT}),FLOOR()]},sup:['foot'],
  rules:[R_.espalda,R_.talones,R_.info('Las olas nacen en los hombros; no aguantes la respiración')],mob:['hombro','codo']});
N10.push({id:'osoSaco',grp:'f',n:'Bear hug carry (saco)',sub:'Abraza el saco contra el pecho · camina erguido',P:['core','esp_alta'],Sx:['biceps','gluteo','cuad'],cam:[0,1.05,.05],dist:3.6,yaw:-.9,base:{...PIE,rp:-3},keys:pasoK('Saco apretado contra el pecho, espalda recta'),legs:pasos,
  arms:(q,c)=>both(s=>({ik:{G:L2W(c.thorax,[-s*.05,s>0?.02:-.06,PP('sg',.405)]),h:nrm([-s,0,.15]),n:[0,0,-1],pole:[s*1,-.5,-.1],flat:1}})),
  eq:(q,c)=>[cap(L2W(c.thorax,[0,-.24,PP('sz',.235)]),L2W(c.thorax,[0,.16,PP('sz',.235)]),.12,'el saco',{sup:['arm','fore','hand','thorax','lumbar'],col:[.33,.28,.19]}),FLOOR()],sup:['foot'],
  rules:[derecho(6),R_.info('Respira corto; no redondees la espalda')],mob:['codo']});
N10.push({id:'molinoKB',grp:'f',n:'Molino con kettlebell',sub:'Brazo arriba bloqueado · la otra mano baja por la pierna',P:['core','gluteo:R'],Sx:['delt_lat:R','isquios'],cam:[0,.95,0],dist:4,yaw:-.1,base:{},keys:kU('Kettlebell arriba, mira la pesa','Cadera hacia el lado de la pesa y baja la otra mano','Sube controlado',2,.4,1.8),
  pre:q=>{const u=ease(q.u);q.pel=[lerp(0,PP('mx',-.06),u),lerp(.945,PP('my',.88),u),lerp(0,PP('mz',-.12),u)];q.rp=lerp(0,PP('mr',40),u);q.rr=lerp(0,PP('mq',-52),u);q.tr=lerp(0,PP('mt',-30),u);q.lr=lerp(0,-10,u);q.nr=lerp(-10,PP('mn',-60),u);q.nf=-10},
  legs:()=>({L:flat(.2,.06,PP('ml',44),0,[.6,0,1]),R:flat(-.17,-.04,PP('mk',38),0,[.1,0,1])}),
  arms:(q,c)=>{const S=c.S(-1),l=solveLeg(1,flat(.2,.06,PP('ml',44),0,[.6,0,1]),c),u=ease(q.u),H=add(mixv(l.K,l.A,PP('ms',-.12)),[.02,0,.08]);return {R:{ik:{G:add(S,[-.02,.643,0]),a:[1,0,.1],n:[0,0,1],pole:[-1,-.2,.2]},grip:1},L:{ik:{G:mixv(add(c.S(1),[.12,-.6,.05]),H,u),h:[0,-1,0],n:nrm(mixv([-1,0,0],[-.3,0,-1],u)),pole:[1,.2,-.4]}}}},
  eq:(q,c,x)=>[...pesoKB(x.arms[1],1),FLOOR()],sup:['foot'],
  rules:[{t:'Brazo de la pesa siempre vertical',f:(a,x)=>ang(sub(x.arms[1].W,x.arms[1].S),[0,1,0])<=8},{t:'Pierna de la pesa estirada',f:a=>a.kneeR<=25},R_.info('Mira la pesa todo el tiempo; peso liviano')],mob:['cadera','hombro']});
/* ---------- barra olímpica: la barra manda y el cuerpo la sigue ----------
   by = altura de la barra · oy,oz = barra respecto a los hombros · th = giro de la mano (0 cuelga, 180 arriba, 205 en el rack) */
const KA={pf:[.3,0,-1],pt:[1,.25,-.25],pr:[.3,-1,.2],po:[.6,-.7,.3]};
const OL=w=>{const h=w>.35?-.598:-.642,o=w>.35?.592:.64,e=w>.35?0:.0;return {
  suelo:{by:.225,oy:h,oz:-.056,rp:w>.35?54:52,tf:w>.35?14:6,nf:-24,th:0,po:KA.pf,hl:0,ft:.12,fy:6},
  rodilla:{bz:.078,by:w>.35?.54:.52,oy:h,oz:-.03,rp:w>.35?58:55,tf:4,nf:-18,th:0,po:KA.pf,hl:0,ft:.12,fy:6},
  cadera:{by:w>.35?.78:.735,oy:h+.004,oz:.05,rp:13,tf:0,nf:-6,th:0,po:KA.pf,hl:0,ft:.12,fy:6},
  extiende:{by:w>.35?1.06:1.0,oy:w>.35?-.41:-.47,oz:.13,rp:-4,tf:0,nf:0,th:8,po:KA.pt,hl:34,ft:.12,fy:6},
  gira:{by:w>.35?1.5:1.26,oy:w>.35?.12:-.12,oz:.19,rp:2,tf:0,nf:-8,th:w>.35?112:72,po:[1,.05,0],hl:8,ft:.15,fy:10},
  rackCuarto:{by:1.278,oy:.024,oz:.135,rp:12,tf:0,nf:-8,th:240,po:KA.pr,hl:0,ft:.18,fy:16},
  rackAbajo:{by:.911,oy:-.012,oz:.135,rp:24,tf:4,nf:-14,th:228,po:KA.pr,hl:0,ft:.19,fy:22},
  rackPie:{by:1.468,oy:.047,oz:.13,rp:2,tf:0,nf:0,th:240,po:KA.pr,hl:0,ft:.17,fy:14},
  flexion:{by:1.381,oy:.047,oz:.13,rp:2,tf:0,nf:0,th:240,po:KA.pr,hl:0,ft:.17,fy:14},
  cara:w>.35?{by:1.74,oy:.34,oz:.15,rp:-1,tf:0,nf:-18,th:150,po:[1,-.4,.1],hl:8,ft:.15,fy:10}:{by:1.76,oy:.29,oz:.14,rp:-2,tf:0,nf:-18,th:180,po:[.6,-1,.1],hl:30,ft:.17,fy:14},
  arribaPie:{by:1.42+o,oy:o,oz:e,rp:2,tf:0,nf:0,th:180,po:KA.po,hl:0,ft:.17,fy:14,bz:.03},
  arribaCuarto:{by:1.28+o,oy:o-.004,oz:-.03,rp:14,tf:2,nf:-8,th:180,po:KA.po,hl:0,ft:.18,fy:16,bz:.05},
  arribaAbajo:{by:.862+o,oy:o-.006,oz:-.05,rp:32,tf:2,nf:-22,th:180,po:KA.po,hl:0,ft:.2,fy:24,bz:.05}}};
const okK=(P,list)=>list.map(([k,d,h,lab,c,x])=>({q:{bz:.06,...P[k],lz:0,rz:0,rh:0,...(x||{}),c:c??.6},d,h,lab:lab||''}));
const oly=(o)=>({grp:'f',cam:[0,1.05,0],dist:4.5,yaw:-1.0,base:{},sup:['foot'],mob:['cadera','rodilla','hombro'],
  adjust:(q,c)=>{const S=c.Sm();return [0,q.by-q.oy-S[1],q.bz-q.oz-S[2]]},
  legs:q=>({L:flat(q.ft,q.lz,q.fy,q.hl,[.35,.1,1]),R:flat(-q.ft,q.rz,-q.fy,Math.max(q.hl,q.rh),[-.35,.1,1])}),
  arms:(q,c,x)=>{const S=c.Sm(),t=q.th*D;x.bar=add(S,[0,q.oy,q.oz]);return both(s=>({ik:{G:add(x.bar,[s*o.w,0,0]),h:[0,-Math.cos(t),Math.sin(t)],n:[0,-Math.sin(t),-Math.cos(t)],pole:[s*q.po[0],q.po[1],q.po[2]]},grip:1}))},
  eq:(q,c,x)=>[...barbell(x.bar,[1,0,0],{sup:['thorax','thigh','shin','arm','fore','pelvis','lumbar']}),FLOOR()],
  rules:[R_.espalda,{t:'Barra siempre cerca del cuerpo',f:(a,x)=>Math.abs(x.bar[2]-.06)<=.08},...(o.reglas||[])],...o});
const C27=OL(.27),S42=OL(.44),codosAltos=R_.info('Codos rápidos y altos al recibir');
const bajaC=[['gira',.6,0,'Baja con control',.4],['cadera',.5,.1],['rodilla',.5],['suelo',.5]],bajaS=[['cara',.4,0,'Baja con control',.4,{hl:0,ft:.17,fy:14}],['gira',.7,0,'Baja con control',.4],['cadera',.5,.1],['rodilla',.5],['suelo',.5]];
N10.push(oly({id:'powClean',w:.27,n:'Power clean (cargada de potencia)',sub:'Del suelo a los hombros · recibe en cuarto de sentadilla',P:['gluteo','isquios','trapecio'],Sx:['cuad','gemelos','lumbar','delt_ant'],
  keys:okK(C27,[['suelo',0,.35,'Espalda firme, hombros sobre la barra',.2],['rodilla',.7,0,'Empuja el suelo, barra pegada'],['cadera',.3,0,'La barra llega al muslo'],['extiende',.2,0,'Extensión explosiva: tobillo, rodilla y cadera',1],['gira',.18,0],['rackCuarto',.2,.25,'Recibe en los hombros con codos altos',.9],['rackPie',.5,.35,'Ponte de pie'],...bajaC]),reglas:[codosAltos]}));
N10.push(oly({id:'hangPC',w:.27,n:'Hang power clean',sub:'Desde sobre la rodilla · recibe en los hombros',P:['gluteo','trapecio','isquios'],Sx:['cuad','gemelos','delt_ant'],
  keys:okK(C27,[['cadera',0,.3,'De pie, barra en los muslos',.2],['rodilla',.6,.05,'Cadera atrás: barra sobre la rodilla'],['cadera',.3,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0],['rackCuarto',.2,.25,'Recibe con codos altos',.9],['rackPie',.5,.3,'Ponte de pie'],['gira',.6,0,'Baja con control',.4],['cadera',.5]]),reglas:[codosAltos]}));
N10.push(oly({id:'sqClean',w:.27,n:'Cargada completa (squat clean)',sub:'Recibe en sentadilla frontal profunda',P:['cuad','gluteo','trapecio'],Sx:['isquios','gemelos','core','delt_ant'],
  keys:okK(C27,[['suelo',0,.35,'Espalda firme, hombros sobre la barra',.2],['rodilla',.7,0,'Empuja el suelo, barra pegada'],['cadera',.3,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0,'Métete bajo la barra'],['rackAbajo',.4,.3,'Recibe abajo, codos arriba',1],['rackPie',1,.35,'Sube con el pecho alto'],...bajaC]),reglas:[codosAltos]}));
N10.push(oly({id:'powSnatch',w:.44,n:'Power snatch',sub:'Agarre ancho · del suelo a sobre la cabeza',P:['gluteo','isquios','trapecio'],Sx:['delt_lat','cuad','gemelos','lumbar'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['suelo',0,.35,'Agarre ancho, espalda firme',.2],['rodilla',.7,0,'Barra pegada al cuerpo'],['cadera',.3,0],['extiende',.2,0,'Triple extensión',1],['gira',.18,0],['cara',.1,0],['arribaCuarto',.25,.25,'Recibe arriba, rodillas apenas flexionadas',.9],['arribaPie',.5,.35,'Ponte de pie, brazos bloqueados'],...bajaS]),reglas:[R_.info('La barra sube pegada al cuerpo')]}));
N10.push(oly({id:'hangPS',w:.44,n:'Hang power snatch',sub:'Desde sobre las rodillas · recibe arriba',P:['gluteo','trapecio','delt_lat'],Sx:['isquios','cuad','gemelos'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['cadera',0,.3,'De pie, agarre ancho',.2],['rodilla',.6,.05,'Barra sobre las rodillas'],['cadera',.3,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0],['cara',.1,0],['arribaCuarto',.25,.25,'Recibe arriba',.9],['arribaPie',.5,.3,'Ponte de pie'],['cara',.4,0,null,.4,{hl:0,ft:.17,fy:14}],['gira',.5,0,'Baja con control',.4],['cadera',.5]]),reglas:[R_.info('La barra sube pegada al cuerpo')]}));
N10.push(oly({id:'sqSnatch',w:.44,n:'Arranque completo (squat snatch)',sub:'Recibe en sentadilla profunda con brazos bloqueados',P:['gluteo','cuad','trapecio'],Sx:['delt_lat','isquios','core','gemelos'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['suelo',0,.35,'Agarre ancho, espalda firme',.2],['rodilla',.7,0],['cadera',.3,0],['extiende',.2,0,'Triple extensión',1],['gira',.18,0,'Métete bajo la barra'],['cara',.1,0],['arribaAbajo',.45,.35,'Recibe abajo, brazos bloqueados',1],['arribaPie',1.1,.35,'Sube con la barra estable'],...bajaS]),reglas:[R_.talones,R_.info('Solo con técnica dominada y supervisión')]}));
N10.push(oly({id:'musSnatch',w:.44,n:'Muscle snatch',sub:'Sin volver a flexionar las rodillas',P:['trapecio','delt_lat'],Sx:['gluteo','isquios','delt_post','triceps'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['suelo',0,.35,'Agarre ancho, espalda firme',.2],['rodilla',.7,0],['cadera',.3,0],['extiende',.2,0,'Extiende y tira con codos altos',1],['gira',.35,0,'Gira los codos, piernas estiradas',1,{by:1.545,hl:0,ft:.12,fy:6}],['cara',.25,0,null,1,{hl:0,ft:.12,fy:6}],['arribaPie',.45,.4,'Empuja hasta bloquear arriba',.8,{ft:.12,fy:6}],['cara',.4,0,null,.4,{hl:0,ft:.12,fy:6}],['gira',.5,0,'Baja con control',.4,{by:1.545,hl:0,ft:.12,fy:6}],['cadera',.5,.1],['rodilla',.5],['suelo',.5]]),reglas:[R_.info('Peso liviano: es técnica y hombro')]}));
N10.push(oly({id:'pushPr',w:.27,n:'Push press',sub:'Flexión corta de rodillas y empuje',P:['delt_ant','cuad'],Sx:['triceps','gluteo','gemelos','trapecio'],cam:[0,1.2,0],
  keys:okK(C27,[['rackPie',0,.35,'Barra en los hombros',.2],['flexion',.45,0,'Flexión corta, tronco vertical',.6],['cara',.35,0,'Empuja con las piernas y sigue con los brazos',1],['arribaPie',.3,.4,'Brazos bloqueados arriba',.9],['cara',.7,0,'Baja con control',.4,{hl:0,by:1.7}],['rackPie',.5]]),reglas:[{t:'Tronco vertical en la flexión',f:a=>true}]}));
N10.push(oly({id:'pushJk',w:.27,n:'Push jerk',sub:'Impulsa y métete bajo la barra',P:['delt_ant','cuad','triceps'],Sx:['gluteo','gemelos','core'],cam:[0,1.2,0],
  keys:okK(C27,[['rackPie',0,.35,'Barra en los hombros',.2],['flexion',.45,0,'Flexión corta, tronco vertical',.6],['cara',.28,0,'Impulsa con las piernas',1],['arribaCuarto',.22,.3,'Recibe con rodillas flexionadas y brazos bloqueados',1],['arribaPie',.5,.35,'Ponte de pie'],['cara',.7,0,'Baja con control',.4,{hl:0,by:1.7}],['rackPie',.5]])}));
N10.push(oly({id:'splitJk',w:.27,n:'Split jerk (envión en tijera)',sub:'Un pie adelante y otro atrás',P:['delt_ant','cuad','triceps'],Sx:['gluteo','gemelos','core'],cam:[0,1.15,0],dist:4.7,yaw:-1.2,
  keys:okK(C27,[['rackPie',0,.35,'Barra en los hombros',.2],['flexion',.45,0,'Flexión corta, tronco vertical',.6],['cara',.28,0,'Impulsa con las piernas',1],['arribaPie',.25,.4,'Recibe en tijera, brazos bloqueados',1,{by:1.25+.64,lz:.36,rz:-.52,rh:34,ft:.14,fy:3}],['arribaPie',.5,0,'Primero vuelve el pie de adelante',.8,{by:1.36+.64,rz:-.3,rh:24}],['arribaPie',.45,.35,'Junta los pies con la barra arriba'],['cara',.7,0,'Baja con control',.4,{hl:0,by:1.7}],['rackPie',.5]])}));
N10.push(oly({id:'envion',w:.27,n:'Clean & jerk (envión)',sub:'Cargada a los hombros y luego arriba',P:['gluteo','cuad','delt_ant'],Sx:['trapecio','isquios','triceps','gemelos'],cam:[0,1.15,0],dist:4.8,
  keys:okK(C27,[['suelo',0,.35,'Espalda firme, hombros sobre la barra',.2],['rodilla',.7,0],['cadera',.3,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0],['rackCuarto',.2,.2,'Recibe en los hombros',.9],['rackPie',.5,.4,'De pie: respira'],['flexion',.4,0,'Flexión corta'],['cara',.28,0,'Impulsa',1],['arribaCuarto',.22,.25,'Recibe arriba',1],['arribaPie',.5,.4,'Brazos y piernas bloqueados'],['cara',.6,0,'Baja con control',.4,{hl:0,by:1.7}],['rackPie',.4],...bajaC])}));
N10.push(oly({id:'thrus',w:.27,n:'Thruster',sub:'Sentadilla frontal y press en un solo movimiento',P:['cuad','gluteo','delt_ant'],Sx:['triceps','core','gemelos'],cam:[0,1.05,0],
  keys:okK(C27,[['rackPie',0,.3,'Barra en los hombros, codos altos',.2],['rackAbajo',1,.1,'Sentadilla profunda, pecho alto',1],['rackPie',.65,0,'Sube con fuerza',1],['cara',.25,0,'Usa el impulso para empujar',1],['arribaPie',.3,.3,'Brazos bloqueados arriba',.9],['cara',.4,0,'Baja directo a la siguiente',.4,{hl:0,by:1.7}],['rackPie',.35]]),reglas:[R_.talones]}));
N10.push(oly({id:'sentOH',w:.44,n:'Sentadilla overhead',sub:'Barra bloqueada sobre la cabeza · agarre ancho',P:['cuad','gluteo','delt_lat'],Sx:['core','trapecio','aductores'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['arribaPie',0,.4,'Barra bloqueada, axilas al frente',.2],['arribaAbajo',1.8,.35,'Baja con el pecho arriba, la barra sobre el pie',1],['arribaPie',1.4,0,'Sube sin que la barra se vaya adelante',.2]]),reglas:[R_.talones,R_.rodillas,{t:'Brazos bloqueados',f:a=>Math.max(a.elbL,a.elbR)<=20}]}));

/* ---------- piernas ---------- */
N10.push(clone('frontSq',{id:'zerch',n:'Sentadilla Zercher',sub:'Barra en el pliegue de los codos',P:['cuad','gluteo'],Sx:['core','esp_alta','biceps'],
  adjust:(q,c)=>{const b=L2W(c.thorax,[0,-.06,PP('zb',.2)]);return [0,0,.05-b[2]]},
  arms:()=>both(s=>({fk:{sf:PP('zs',26),sa:2,el:PP('ze',112),tw:PP('zt',24),pr:60}})),
  eq:(q,c,x)=>{const f=x.arms.map(r=>add(mixv(r.E,r.W,.17),mS(c.thorax.y,.052)));return [...barbell(x.bar=mid(f[0],f[1]),c.thorax.x,{sup:['thorax','arm','fore','lumbar','thigh','pelvis']}),FLOOR()]},
  rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Barra pegada al cuerpo',f:(a,x)=>Math.abs(x.bar[2]-L2W(x.c.thorax,[0,-.06,.2])[2])<=.1}]}));
const KSQ={grp:'f',cam:[0,.95,0],dist:3.9,yaw:-.75,base:{},legs:()=>both(s=>flat(s*.19,0,s*22,0,[s*.55,0,1])),sup:['foot'],mob:['cadera','rodilla'],rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.995?null:x.legs.every(l=>l.H[1]<=l.K[1]+.06)}]};
const deP={pel:[0,.955,0],rp:2,tf:0,nf:0},abajo={pel:[0,.465,-.15],rp:PP('kq',32),tf:4,nf:-16};
N10.push({...KSQ,id:'sentKB2',n:'Sentadilla frontal con dos kettlebells',sub:'Kettlebells en el rack · codos adentro',P:['cuad','gluteo'],Sx:['core','esp_alta'],
  keys:[{q:{...deP,c:.05},h:.4,lab:'Kettlebells en el rack, pecho alto'},{q:{...abajo,c:1},d:1.8,h:.3,lab:'Baja con el tronco vertical'},{q:{...deP,c:.05},d:1.4,lab:'Sube con los codos adentro'}],
  arms:(q,c)=>both(s=>manoKB(c,s,0)),eq:(q,c,x)=>[...x.arms.flatMap(r=>pesoKB(r,0)),FLOOR()]});
N10.push({...KSQ,id:'thrusKB',n:'Thruster con kettlebell',sub:'Sentadilla y press en un solo movimiento',P:['cuad','gluteo','delt_ant'],Sx:['triceps','core'],cam:[0,1.05,0],dist:4.2,
  keys:[{q:{...deP,u:0,c:.05},h:.3,lab:'Kettlebells en el rack'},{q:{...abajo,u:0,c:1},d:1.2,h:.1,lab:'Sentadilla completa'},{q:{...deP,u:0,c:.8},d:.7,lab:'Sube con fuerza'},{q:{...deP,u:1,c:.9},d:.5,h:.35,lab:'Usa el impulso y empuja arriba'},{q:{...deP,u:0,c:.05},d:.9,lab:'Baja al rack'}],
  arms:(q,c)=>both(s=>manoKB(c,s,q.u)),eq:(q,c,x)=>[...x.arms.flatMap(r=>pesoKB(r,q.u)),FLOOR()]});
/* a una pierna: apoyo en la derecha */
const PST=(o,y1)=>({grp:'c',P:['cuad:R','gluteo:R'],Sx:['core','flexores:L'],cam:[0,.75,.1],dist:3.7,yaw:-1.05,base:{},sup:['foot'],mob:['cadera','rodilla','tobillo'],
  keys:kU('De pie en una pierna, la otra al frente','Baja controlado, pierna libre estirada','Sube empujando con todo el pie',1.9,.3,1.5),
  pre:q=>{const u=ease(q.u);q.pel=[lerp(.05,.04,u),lerp(.945,y1,u),lerp(0,PP('pz',-.235),u)];q.rp=lerp(2,PP('pr',36),u);q.tf=lerp(0,8,u);q.nf=-.6*q.rp},
  legs:q=>({L:{fk:{hf:lerp(32,PP('ph',115)-0,ease(q.u)),kn:lerp(12,PP('pk',8),ease(q.u)),ha:2,af:12}},R:flat(-.06,-.02,-4,0,[-.15,.1,1])}),
  arms:q=>both(s=>({fk:{sf:deg(30,PP('ps',118),q.u),sa:4,el:8,pr:80}})),eq:()=>[FLOOR()],
  rules:[{t:'Talón en el suelo',f:a=>a.ankR<=ROM.tobillo[1]+2},{t:'Pierna libre sin tocar el suelo',f:(a,x)=>x.legs[0].A[1]>=.05},R_.info('La rodilla sigue la punta del pie')],...o});
N10.push(PST({id:'pistolS',n:'Sentadilla a una pierna (pistol)',sub:'La otra pierna estirada al frente'},PP('py',.44)));
N10.push(PST({id:'pistolC',n:'Pistol a cajón',sub:'Siéntate en el cajón con una pierna',eq:()=>[box([0,.2,PP('cz',-.42)],[.25,.2,.2],'el cajón',{sup:['pelvis','thigh'],col:[.36,.27,.18]}),FLOOR()],
  pre:q=>{const u=ease(q.u);q.pel=[lerp(.05,.04,u),lerp(.945,PP('cy',.515),u),lerp(0,PP('cq',-.28),u)];q.rp=lerp(2,PP('cr',44),u);q.tf=lerp(0,4,u);q.nf=-.6*q.rp}},.5));
N10.push(PST({id:'pistolT',n:'Sentadilla a una pierna con TRX',sub:'Las manijas solo ayudan al equilibrio',cam:[0,.95,.3],dist:4.6,
  arms:(q,c)=>{const S=c.Sm();return both(s=>grip([s*.2,PP('ty',1.12)+(S[1]-1.4)*PP('tk',.25),PP('tz',.42)],[1,0,0],[0,-1,-.2],[s*.4,-1,-.3]))},
  eq:(q,c,x)=>[...TRX(x,s=>[s*.17,2.4,1.1]),...portico(1.1),FLOOR()]},PP('tq',.45)));
N10.push({id:'cosaca',grp:'c',n:'Sentadilla cosaca',sub:'Piernas muy abiertas · baja hacia un lado',P:['aductores','cuad','gluteo'],Sx:['isquios'],cam:[0,.7,0],dist:4,yaw:-.12,base:{},
  keys:[{q:{a:0,c:.2},h:.3,lab:'Piernas muy abiertas'},{q:{a:1,c:1},d:1.6,h:.4,lab:'Baja hacia la izquierda, la otra pierna estirada'},{q:{a:0,c:.2},d:1.3,lab:'Vuelve al centro'},{q:{a:-1,c:1},d:1.6,h:.4,lab:'Ahora hacia la derecha'},{q:{a:0,c:.2},d:1.3}],
  pre:q=>{const u=Math.abs(q.a);q.pel=[PP('kx',.28)*q.a,lerp(.72,PP('ky',.42),u),lerp(-.02,PP('kz',-.14),u)];q.rp=lerp(8,PP('kr',30),u);q.nf=-.6*q.rp},
  legs:q=>({L:flat(.6,0,lerp(24,38,Math.max(0,q.a))-20*Math.max(0,-q.a),0,[.9,0,1]),R:flat(-.6,0,-(lerp(24,38,Math.max(0,-q.a))-20*Math.max(0,q.a)),0,[-.9,0,1])}),
  arms:(q,c)=>both(s=>handle(L2W(c.thorax,[s*.035,.12,.3]),mS(c.thorax.x,-s),[s,-.6,.2])),eq:()=>[FLOOR()],sup:['foot'],
  rules:[{t:'Una pierna estirada',f:(a,x)=>Math.abs(x.q.a)<.97?null:(x.q.a>0?a.kneeR:a.kneeL)<=25},R_.talones,R_.info('El talón de la pierna que baja no se levanta')],mob:['cadera','rodilla','tobillo']});
const bandaCuerpo=(c,x,y=.24,z=-.06)=>[1,-1].flatMap(s=>{const p=L2W(c.thorax,[s*.13,.275,0]),f=[s*.17,.012,.1];return [cap(add(p,mS(c.thorax.z,.11)),f,.011,'la banda',{cable:1,strap:1,sup:['thorax','thigh','lumbar','pelvis','shin'],col:BANDA})]}).concat([cap(L2W(c.thorax,[-.12,.275,-.085]),L2W(c.thorax,[.12,.275,-.085]),.011,'la banda',{cable:1,sup:['thorax','head'],col:BANDA}),...[1,-1].map(s=>cap(L2W(c.thorax,[s*.12,.275,-.085]),L2W(c.thorax,[s*.13,.275,.11]),.011,'la banda',{cable:1,sup:['thorax','head'],col:BANDA})),cap([-.17,.012,.1],[.17,.012,.1],.012,'la banda',{strap:1,sup:['foot'],col:BANDA})]);
const manoBanda=(c,s)=>grip(L2W(c.thorax,[s*.13,.13,.17]),c.thorax.y,mS(c.thorax.z,-1),[s*.7,-1,-.1]);
N10.push(clone('sentadilla',{id:'sentBanda',n:'Sentadilla con banda',sub:'Banda bajo los pies y sobre los hombros',yaw:-.75,keys:[{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},h:.4,lab:'Banda bajo los pies y sobre los hombros'},{q:{pel:[0,.48,-.16],rp:36,tf:6,nf:-20,c:1},d:1.8,h:.3,lab:'Baja como en una sentadilla normal'},{q:{pel:[0,.955,0],rp:2,tf:0,nf:0,c:.05},d:1.3,lab:'Sube empujando contra la banda'}],
  adjust:undefined,arms:(q,c)=>both(s=>manoBanda(c,s)),eq:(q,c,x)=>[...bandaCuerpo(c,x),FLOOR()],rules:[R_.talones,R_.rodillas,R_.espalda,{t:'Muslos paralelos o más abajo',f:(a,x)=>x.q.c<.97?null:x.legs.every(l=>l.H[1]<=l.K[1]+.05)}]}));
N10.push(clone('buenosDias',{id:'bdBanda',n:'Buenos días con banda',sub:'Banda bajo los pies y tras el cuello',arms:(q,c)=>both(s=>manoBanda(c,s)),eq:(q,c,x)=>[...bandaCuerpo(c,x),FLOOR()],
  rules:[R_.espalda,{t:'Rodillas apenas dobladas',f:a=>Math.max(a.kneeL,a.kneeR)<=30},R_.info('Cadera atrás; la banda tira más arriba')]}));
/* saltos: fy = altura de los pies, hl = talón */
const SAL=o=>({grp:'v',P:['cuad','gluteo'],Sx:['gemelos','isquios'],cam:[0,.95,0],dist:4.3,yaw:-1,base:{},sup:['foot'],mob:['cadera','rodilla','tobillo'],
  legs:q=>both(s=>{const r=flat(s*(o.ft||.15),q.fz||0,s*12,q.hl,[s*.4,.1,1]);r.ik.A=add(r.ik.A,[0,q.fh,0]);return r}),arms:q=>both(s=>({fk:{sf:q.sf,sa:8,el:q.el,pr:70}})),eq:()=>[FLOOR()],
  rules:[{t:'Rodillas en la línea del pie al aterrizar',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0]-l.A[0])<=.16)},R_.info('Aterriza suave, en silencio')],...o});
const Z={fz:0,fh:0,hl:0,nf:0};
N10.push(SAL({id:'saltoSent',n:'Sentadilla con salto',sub:'Baja y salta explosivo',keys:[{q:{...Z,pel:[0,.95,0],rp:2,sf:4,el:12,c:.2},h:.25,lab:'De pie, pies al ancho de hombros'},{q:{...Z,pel:[0,.56,-.16],rp:40,nf:-20,sf:-20,el:14,c:1},d:.8,h:.05,lab:'Baja a la sentadilla'},{q:{...Z,pel:[0,1.02,0],rp:0,hl:40,sf:60,el:30,c:1},d:.22,lab:'Salta explosivo'},{q:{...Z,pel:[0,1.24,0],rp:0,hl:46,fh:.22,sf:80,el:35,c:.6},d:.24},{q:{...Z,pel:[0,1.0,0],rp:4,hl:36,sf:30,el:25,c:.6},d:.24,lab:'Aterriza con la punta y luego el talón'},{q:{...Z,pel:[0,.66,-.12],rp:34,nf:-18,sf:-10,el:14,c:1},d:.3,h:.1,lab:'Amortigua doblando cadera y rodillas'},{q:{...Z,pel:[0,.95,0],rp:2,sf:4,el:12,c:.2},d:.7}]}));
N10.push(SAL({id:'saltoVert',n:'Salto vertical',sub:'Media sentadilla y salta lo más alto posible',P:['gemelos','cuad','gluteo'],Sx:['core'],keys:[{q:{...Z,pel:[0,.95,0],rp:2,sf:150,el:14,c:.2},h:.25,lab:'Brazos arriba'},{q:{...Z,pel:[0,.68,-.14],rp:38,nf:-16,sf:-38,el:10,c:1},d:.4,lab:'Baja rápido y lleva los brazos atrás'},{q:{...Z,pel:[0,1.03,0],rp:0,hl:42,sf:140,el:12,c:1},d:.22,lab:'Explota: brazos arriba'},{q:{...Z,pel:[0,1.36,0],rp:-2,hl:42,fh:.33,sf:172,el:4,c:.7},d:.28,lab:'Lo más alto posible'},{q:{...Z,pel:[0,1.0,0],rp:4,hl:36,sf:110,el:15,c:.6},d:.28},{q:{...Z,pel:[0,.7,-.12],rp:32,nf:-16,sf:20,el:20,c:1},d:.3,h:.1,lab:'Aterriza suave'},{q:{...Z,pel:[0,.95,0],rp:2,sf:150,el:14,c:.2},d:.8}]}));
N10.push(SAL({id:'saltoCaj',n:'Salto al cajón',sub:'Aterriza con todo el pie arriba del cajón',cam:[0,1.05,.35],dist:4.9,yaw:-1.35,eq:()=>[box([0,.25,.9],[.35,.25,.25],'el cajón',{sup:['foot'],col:[.36,.27,.18]}),FLOOR()],
  keys:[{q:{...Z,pel:[0,.95,0],rp:2,sf:10,el:12,c:.2},h:.3,lab:'A un paso del cajón'},{q:{...Z,pel:[0,.68,-.12],rp:40,nf:-16,sf:-40,el:10,c:1},d:.45,lab:'Cadera atrás, brazos atrás'},{q:{...Z,pel:[0,1.04,.08],rp:8,hl:44,sf:95,el:20,c:1},d:.22,lab:'Salta con los brazos'},{q:{...Z,pel:[0,1.35,.36],rp:26,nf:-10,hl:16,fh:.66,fz:.3,sf:95,el:30,c:.7},d:.28,lab:'Rodillas arriba'},{q:{...Z,pel:[0,1.17,.55],rp:44,nf:-18,fh:.5,fz:.7,sf:70,el:25,c:1},d:.24,h:.15,lab:'Aterriza suave, con todo el pie'},{q:{...Z,pel:[0,1.45,.72],rp:2,fh:.5,fz:.7,sf:5,el:10,c:.4},d:.6,h:.5,lab:'Ponte de pie arriba'},{q:{...Z,pel:[0,1.28,.3],rp:12,fh:.55,fz:.24,hl:30,sf:20,el:20,c:.2},d:.5,lab:'Baja caminando, no saltando'},{q:{...Z,pel:[0,.95,0],rp:2,sf:10,el:12,c:.2},d:.5}],
  rules:[{t:'Aterriza con la cadera sobre las rodillas o más',f:()=>true},R_.info('Bájate caminando para cuidar el tendón de Aquiles')]}));
N10.push(SAL({id:'zanSalto',n:'Zancada con salto',sub:'Salta y cambia de pierna en el aire',cam:[0,.9,0],yaw:-1.2,
  keys:[{q:{a:1,j:0,c:1},h:.15,lab:'Parte en zancada'},{q:{a:.7,j:.6,c:1},d:.22,lab:'Salta explosivo'},{q:{a:0,j:1,c:.6},d:.18,lab:'Cambia de pierna en el aire'},{q:{a:-.7,j:.6,c:.7},d:.18},{q:{a:-1,j:0,c:1},d:.3,h:.25,lab:'Aterriza suave y controla la rodilla'},{q:{a:-.7,j:.6,c:1},d:.22},{q:{a:0,j:1,c:.6},d:.18},{q:{a:.7,j:.6,c:.7},d:.18},{q:{a:1,j:0,c:1},d:.3,h:.1}],
  pre:q=>{q.pel=[0,lerp(PP('zy',.56),1.13,q.j),0];q.rp=lerp(10,3,q.j)},
  legs:q=>{const f=(s,a)=>{const z=a>0?.30*a+.0:.52*a,h=a>0?lerp(0,0,a):lerp(18,60,-a)+0,y=.17*clamp(q.j*1.6-.6,0,1)+(1-Math.abs(a))*.08*q.j;return flatH(s*.11,z,s*3,lerp(h,38,q.j),y,[s*.1,-.1,1])};return {L:f(1,q.a),R:f(-1,-q.a)}},
  arms:q=>({L:{fk:{sf:-35*q.a,sa:8,el:85,pr:70}},R:{fk:{sf:35*q.a,sa:8,el:85,pr:70}}}),
  rules:[{t:'La rodilla de atrás no golpea el suelo',f:(a,x)=>x.legs.every(l=>l.K[1]>=.075)},{t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=14}]}));
N10.push({id:'sissyS',grp:'c',n:'Sentadilla sissy',sub:'En puntas · rodillas adelante, cuerpo en línea',P:['cuad'],Sx:['core','gemelos'],cam:[0,.75,.1],dist:3.7,yaw:-1.3,base:{pel:[0,.95,0]},keys:kU('En puntas de pie, cuerpo recto','Rodillas adelante y cuerpo atrás en línea recta','Sube apretando los cuádriceps',1.9,.2,1.4),
  pre:q=>{const u=ease(q.u);q.rp=PP('sr',-42)*u;q.nf=14*u},adjust:toeAdj([0,0,.12]),
  legs:q=>{const u=ease(q.u),k=PP('sk',98)*u+2;return both(s=>({fk:{hf:0,kn:k,ha:3,af:lerp(-32,PP('sa',0),u)}}))},
  arms:(q,c)=>({L:{fk:{sf:60,sa:-8,el:115,tw:-20,pr:60}},R:grip([-.36,1.08,.12],[0,1,0],[1,0,0],[-1,-.6,-.4])}),
  eq:()=>[cap([-.36,0,.12],[-.36,1.6,.12],.022,'el poste',{grip:1,col:PAINT}),box([-.36,.02,.12],[.16,.02,.16],'el poste',{col:PAINT}),FLOOR()],sup:['foot'],
  rules:[{t:'Hombros, cadera y rodillas en línea',f:a=>Math.abs(a.hipFL)<=6},{t:'Talones siempre arriba',f:(a,x)=>x.legs.every(l=>l.A[1]>=.1)},R_.info('Afírmate con una mano; progresa de a poco')],mob:['rodilla','tobillo']});
const rodAdj=(y,z)=>(q,c,x)=>{const K=solveLeg(1,x.ex.legs(q,c,x).L,c).K;return [0,y-K[1],z-K[2]]};
const colcho=(z,l=.3)=>box([0,.02,z],[.3,.02,l],'la colchoneta',{sup:['shin','thigh','foot'],col:[.13,.2,.26]});
N10.push({id:'nordi',grp:'c',n:'Curl nórdico',sub:'Tobillos sujetos · déjate caer lento',P:['isquios'],Sx:['gluteo','gemelos','core'],cam:[0,.6,.1],dist:3.7,yaw:-1.3,base:{pel:[0,.5,0]},keys:kU('De rodillas, tobillos sujetos, cuerpo recto','Cae lo más lento posible, sin doblar la cadera','Frena con las manos y vuelve',2.8,.2,1.4),
  pre:q=>{q.rp=deg(2,PP('nr',58),q.u);q.nf=-.2*q.rp},adjust:rodAdj(.105,-.1),legs:q=>both(s=>({fk:{hf:0,kn:90-q.rp,ha:2,af:-40}})),
  arms:q=>both(s=>({fk:{sf:deg(20,82,q.u),sa:14,el:deg(110,62,q.u),pr:170,wf:deg(0,-55,q.u)}})),
  eq:(q,c,x)=>{const a=mid(x.legs[0].A,x.legs[1].A);return [colcho(-.28,.36),cap([-.24,.21,a[2]+.03],[.24,.21,a[2]+.03],.05,'el rodillo',{sup:['shin','foot'],col:PAD}),...[-1,1].map(s=>cap([s*.27,0,a[2]+.03],[s*.27,.21,a[2]+.03],.025,'el soporte',{col:PAINT})),FLOOR()]},sup:['shin','thigh','foot'],
  rules:[{t:'Cuerpo recto de rodilla a hombro',f:a=>Math.abs(a.hipFL)<=8},R_.info('La fase de bajada es la que protege los isquios')],mob:['rodilla']});
N10.push({id:'nordInv',grp:'c',n:'Nórdico inverso',sub:'De rodillas · cuerpo recto hacia atrás',P:['cuad'],Sx:['core','flexores'],cam:[0,.6,-.15],dist:3.6,yaw:-1.3,base:{pel:[0,.5,0]},keys:kU('De rodillas, cuerpo recto','Inclínate atrás sin doblar la cadera','Vuelve apretando los cuádriceps',2.2,.3,1.6),
  pre:q=>{q.rp=deg(0,PP('ir',-42),q.u);q.nf=-.3*q.rp},adjust:rodAdj(.105,.05),legs:q=>both(s=>({fk:{hf:0,kn:90-q.rp,ha:3,af:-48}})),
  arms:(q,c)=>both(s=>({ik:{G:L2W(c.thorax,[-s*.08,s>0?.12:.06,s>0?.17:.185]),h:nrm(add(mS(c.thorax.x,-s),mS(c.thorax.y,.2))),n:mS(c.thorax.z,-1),pole:[s,-1,.1],flat:1}})),
  eq:()=>[colcho(-.14,.36),FLOOR()],sup:['shin','thigh','foot'],
  rules:[{t:'Cuerpo recto de rodilla a hombro',f:a=>Math.abs(a.hipFL)<=6},R_.info('Fortalece el tendón rotuliano: avanza lento')],mob:['rodilla']});
N10.push({id:'patGlut',grp:'c',n:'Patada de glúteo',sub:'En cuatro apoyos · talón hacia el techo',P:['gluteo:R'],Sx:['isquios:R','core'],cam:[0,.45,0],dist:3.2,yaw:-1.35,base:CUAD,init:cuadInit,keys:kU('En cuatro apoyos, abdomen firme','Empuja el talón hacia el techo','Baja sin arquear la espalda',1,.6,1.3),
  legs:(q,c,x)=>({L:BY('qBirdDog').legs({...q,u:0,a:0},c,x,x.ex).L,R:{fk:{hf:deg(80,PP('gh',-8),q.u),kn:90,ha:1,af:deg(-45,5,q.u)}}}),arms:(q,c,x)=>x.ex.G?{L:manoCuad(x.ex,0),R:manoCuad(x.ex,1)}:both(REST),
  eq:()=>[FLOOR()],sup:['foot','shin','hand','thigh'],rules:[R_.espalda,{t:'Rodilla en 90° todo el tiempo',f:a=>a.kneeR>=80},{t:'Muslo en línea con el tronco arriba',f:(a,x)=>x.q.u<.97?null:a.hipFR<=0}],mob:['cadera']});
/* hip thrust: a una pierna y en máquina */
N10.push(clone('hipThrustB',{id:'htUna',grp:'c',n:'Hip thrust a una pierna',sub:'Espalda en el banco · la otra pierna al aire',P:['gluteo:L'],Sx:['isquios:L','core'],
  legs:q=>({L:flat(.1,.1,4,0,[.1,1,.4]),R:{fk:{hf:lerp(PP('u0',58),PP('u1',22),ease(q.u)),kn:PP('uk',12),ha:0,af:5}}}),
  arms:(q,c)=>both(s=>({ik:{G:L2W(c.thorax,[-s*.08,s>0?.12:.06,s>0?.17:.185]),h:nrm(add(mS(c.thorax.x,-s),mS(c.thorax.y,.2))),n:mS(c.thorax.z,-1),pole:[s,-.7,0],flat:1}})),
  eq:()=>[box([0,.21,-.78],[.5,.21,.18],'el banco',{sup:['thorax','arm','head','lumbar','hand','fore'],col:PAD}),FLOOR()],
  rules:[{t:'Arriba: cadera en línea con hombro y rodilla',f:(a,x)=>x.q.u<.97?null:Math.abs(a.hipFL)<=16},{t:'Pelvis nivelada',f:(a,x)=>Math.abs(x.c.H(1)[1]-x.c.H(-1)[1])<=.02},R_.info('Empuja con el talón')]}));
N10.push(clone('hipThrustB',{id:'htMaq',grp:'g',n:'Hip thrust en máquina',sub:'Rodillo acolchado sobre la cadera',dist:3.7,
  arms:(q,c,x)=>{x.bar=L2W(c.pelvis,[0,PP('hb',.06),PP('hc',.18)]);return both(s=>grip(add(x.bar,[s*.3,0,0]),[1,0,0],mS(c.pelvis.z,-1),[s*.5,.5,0]))},
  eq:(q,c,x)=>{const O=[0,.2,-1.0],P=[box([0,.21,-.78],[.42,.21,.18],'el respaldo',{sup:['thorax','arm','head','lumbar'],col:PAD}),cap(add(x.bar,[-.2,0,0]),add(x.bar,[.2,0,0]),.045,'el rodillo',{sup:['pelvis','thigh','lumbar','hand'],col:PAD}),cap(add(x.bar,[-.5,0,0]),add(x.bar,[.5,0,0]),.016,'el eje del rodillo',{grip:1,col:STEEL,metal:1}),box([0,.03,.25],[.32,.03,.25],'la plataforma',{sup:['foot'],col:PAINT})];
    for(const s of[-1,1]){P.push(cap(add(x.bar,[s*.5,0,0]),[s*.5,.3,.62],.025,'la palanca',{col:PAINT}),disc([s*.5,.3,.62],[1,0,0],.06,.03,'el eje',{col:STEEL,metal:1}),cap([s*.5,0,.62],[s*.5,.3,.62],.03,'el soporte',{col:PAINT}),cap([s*.5,.03,.62],[s*.5,.03,-.95],.03,'la base',{col:PAINT}));const m=mixv(add(x.bar,[s*.5,0,0]),[s*.5,.3,.62],.3);for(const u of[.06,.105])P.push(disc(add(m,[s*u,0,0]),[1,0,0],.16,.02,'un disco',{col:PLATE}))}
    return [...P,FLOOR()]},legs:()=>both(s=>flatH(s*.17,.1,s*10,0,.06,[s*.4,1,.4]))}));
{const d=nrm([0,.707,.707]),f0=nrm(perp([0,1,0],d)),b=BY('prensaM');
N10.push({...b,id:'gemPrensa',_K:undefined,_S:undefined,_dur:undefined,_V:undefined,n:'Elevación de talones en prensa',sub:'Punta de los pies en el borde · rodillas casi estiradas',P:['gemelos'],Sx:[],
  keys:[{q:{t:-12,c:.2},h:.5,lab:'Baja los talones: siente el estiramiento'},{q:{t:PP('gt',50),c:1},d:1,h:.7,lab:'Empuja con la punta de los pies'},{q:{t:-12,c:.2},d:1.7,lab:'Vuelve lento, rango completo'}],
  pre:q=>{q.L=PP('ga',.838)-.043+.075*Math.cos(q.t*D)+(.13+PP('gl',.06))*Math.sin(q.t*D)},
  legs:(q,c)=>{const H=mid(c.H(1),c.H(-1)),t=q.t*D,f=add(mS(f0,Math.cos(t)),mS(d,Math.sin(t))),u=add(mS(d,-Math.cos(t)),mS(f0,Math.sin(t)));return both(s=>({ik:{A:add(add(add(H,mS(d,PP('ga',.838))),mS(f0,PP('gb',-.19)-.13*(Math.cos(t)-1))),[s*.12,0,0]),f,u,pole:[s*.2,.6,-.2]}}))},
  rules:[{t:'Rodillas casi estiradas y quietas',f:a=>Math.max(a.kneeL,a.kneeR)<=26},{t:'Rango completo',f:(a,x)=>x.q.c<.97?null:Math.min(a.ankL,a.ankR)<=-25},R_.info('No sueltes los seguros de la prensa')],mob:['tobillo']})}
N10.push({id:'gemUna',grp:'f',n:'Talón a una pierna pesado',sub:'Punta en el escalón · mancuerna en la mano',P:['gemelos:R'],Sx:[],cam:[0,.85,0],dist:3.6,yaw:-1.05,base:{},keys:[{q:{hl:-14,c:.2},h:.6,lab:'Talón bajo el escalón'},{q:{hl:32,c:1},d:1,h:.8,lab:'Sube y haz una pausa arriba'},{q:{hl:-14,c:.2},d:1.9,lab:'Baja lento'}],
  adjust:(q,c)=>{const A=flatH(-.07,0,0,q.hl,.1).ik.A,H=c.H(-1);return [0,A[1]+Math.sqrt(.868**2-(H[2]-A[2])**2-(H[0]-A[0])**2)-H[1],0]},
  legs:q=>({L:{fk:{hf:6,kn:72,ha:2,af:-10}},R:flatH(-.07,0,-3,q.hl,.1,[0,.1,1])}),
  arms:(q,c)=>({L:grip([.34,1.12,.2],[0,1,0],[-1,0,0],[1,-1,-.3]),R:{fk:{sf:0,sa:12,el:5,pr:70},grip:1}}),
  eq:(q,c,x)=>[box([0,.05,.1],[.34,.05,.07],'el escalón',{sup:['foot'],col:PAINT}),cap([.34,0,.2],[.34,1.7,.2],.022,'el poste',{grip:1,col:PAINT}),...dumbbell(x.arms[1].hf),FLOOR()],sup:['foot'],
  rules:[{t:'Rodilla estirada',f:a=>a.kneeR<=10},{t:'Sube completo',f:(a,x)=>x.q.c<.97?null:a.ankR<=-25},R_.info('La mano solo ayuda al equilibrio')],mob:['tobillo']});
N10.push({id:'abdMini',grp:'f',n:'Abducción de pie con banda',sub:'Mini banda en los tobillos · afírmate de algo',P:['gluteo:R'],Sx:[],cam:[0,.85,0],dist:3.7,yaw:-.12,base:{pel:[0,.935,0]},keys:kU('De pie, banda en los tobillos','Lleva la pierna al costado sin inclinarte','Vuelve lento, sin perder la tensión',1,.5,1.7),
  legs:q=>({L:flat(.09,0,4,0,[0,0,1]),R:{fk:{hf:-3,kn:3,ha:deg(3,30,q.u),af:4}}}),arms:(q,c)=>({L:grip([.46,1.12,.12],[0,1,0],[-1,0,0],[1,-1,-.3]),R:{fk:{sf:0,sa:22,el:60,tw:-40,pr:60}}}),
  eq:(q,c,x)=>{const a=add(x.legs[0].A,[0,.07,0]),b=add(x.legs[1].A,[0,.07,0]),P=[];for(const z of[-.045,.055])P.push(cap(add(a,[.03,0,z]),add(b,[-.03,0,z]),.012,'la mini banda',{strap:1,col:BANDA}));P.push(cap(add(a,[.04,0,-.045]),add(a,[.04,0,.055]),.012,'la mini banda',{strap:1,col:BANDA}),cap(add(b,[-.04,0,-.045]),add(b,[-.04,0,.055]),.012,'la mini banda',{strap:1,col:BANDA}));return [...P,cap([.46,0,.12],[.46,1.8,.12],.025,'el poste',{grip:1,col:PAINT}),box([.46,.02,.12],[.16,.02,.16],'el poste',{sup:['foot'],col:PAINT}),FLOOR()]},sup:['foot'],
  rules:[{t:'El tronco no se inclina',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=4},{t:'Pierna estirada',f:a=>a.kneeR<=8}],mob:['cadera']});
/* wall ball y trineo */
N10.push({id:'wallB',grp:'f',n:'Wall ball',sub:'Sentadilla y lanza el balón a la diana',P:['cuad','gluteo','delt_ant'],Sx:['triceps','core','gemelos'],cam:[0,1.35,.25],dist:5.3,yaw:-1.1,base:{},
  keys:[{q:{pel:[0,.95,0],rp:2,nf:-6,hl:0,p:0,b:[0,1.3,.27],c:.2},h:.2,lab:'Balón al pecho, a medio metro de la pared'},{q:{pel:[0,.475,-.15],rp:32,nf:-20,hl:0,p:0,b:[0,.91,.4],c:1},d:.9,h:.05,lab:'Sentadilla completa, pecho alto'},{q:{pel:[0,1.0,0],rp:0,nf:-24,hl:30,p:1,b:[0,1.95,.28],c:1},d:.55,lab:'Sube y lanza en un solo movimiento'},{q:{pel:[0,.96,0],rp:0,nf:-34,hl:6,p:1,b:[0,2.75,.68],c:.5},d:.35,h:.05,lab:'El balón toca la diana'},{q:{pel:[0,.95,0],rp:0,nf:-12,hl:0,p:1,b:[0,1.93,.28],c:.4},d:.38,lab:'Recíbelo con los brazos arriba'},{q:{pel:[0,.93,0],rp:2,nf:-14,hl:0,p:.5,b:[0,1.55,.4],c:.3},d:.2},{q:{pel:[0,.95,0],rp:2,nf:-6,hl:0,p:0,b:[0,1.3,.27],c:.2},d:.25}],
  legs:q=>both(s=>flat(s*.19,0,s*20,q.hl,[s*.5,0,1])),arms:q=>manosB(q.b[1]>2?[0,1.95,.25]:q.b,.145,s=>[s*.7,-1,.3],mixv([0,.8,.6],[0,1,.1],q.p)),
  eq:q=>[...balonM(q.b,.13),box([0,1.6,.9],[.8,1.6,.05],'la pared',{col:PARED}),disc([0,2.75,.845],[0,0,1],.17,.006,'la diana',{col:[.75,.16,.1]}),disc([0,2.75,.838],[0,0,1],.07,.004,'la diana',{col:[.9,.88,.84]}),FLOOR()],sup:['foot'],
  rules:[R_.talones,{t:'Sentadilla bajo el paralelo',f:(a,x)=>x.q.pel[1]>.505?null:x.legs.every(l=>l.H[1]<=l.K[1]+.06)},R_.info('Usa la fuerza de las piernas, no solo los brazos')],mob:['cadera','rodilla','hombro']});
N10.push({id:'trineo',grp:'f',n:'Empuje de trineo',sub:'Brazos estirados · pasos cortos y potentes',P:['cuad','gluteo','gemelos'],Sx:['core','delt_ant','triceps'],cam:[0,.7,.3],dist:4.6,yaw:-1.2,base:{pel:[0,PP('ty',.72),PP('tz',-.38)],rp:PP('tr',60),nf:-30},
  keys:[{q:{a:1,c:.8},h:.05,lab:'Cuerpo inclinado, espalda firme'},{q:{a:-1,c:1},d:.55,h:.05,lab:'Pasos cortos con la punta del pie'},{q:{a:1,c:1},d:.55}],
  legs:q=>{const f=(s,a)=>{const lift=.09*Math.max(0,1-a*a)*(q.dir||1);return flatH(s*.1,lerp(PP('t0',-1.12),PP('t1',-.56),(a+1)/2),s*3,lerp(38,21,(a+1)/2)+30*Math.max(0,1-a*a),a>-.98&&a<.98?lift*.6:0,[s*.1,-.1,1])};return {L:f(1,q.a),R:f(-1,-q.a)}},
  arms:(q,c)=>both(s=>grip([s*.24,PP('th',.82),PP('tk',.62)],[0,1,0],[0,0,1],[s*.6,-.6,-.2])),
  eq:(q)=>{const P=[];for(const s of[-1,1])P.push(cap([s*.24,.12,.62],[s*.24,1.1,.62],.022,'el poste del trineo',{grip:1,col:STEEL,metal:1}),box([s*.24,.05,.9],[.035,.05,.5],'el patín',{col:PAINT}));P.push(box([0,.12,.9],[.28,.025,.3],'el trineo',{col:PAINT}),cap([0,.1,.97],[0,.55,.97],.025,'el eje',{col:STEEL,metal:1}));for(const i of[0,1,2,3])P.push(disc([0,.17+i*.05,.97],[0,1,0],.21,.022,'un disco',{col:PLATE}));return [...P,FLOOR()]},sup:['foot'],
  rules:[R_.espalda,{t:'Brazos firmes',f:a=>Math.max(a.elbL,a.elbR)<=45},R_.info('Empuja con la parte de adelante del pie')],mob:['cadera','rodilla']});
EXS.push(...N10);
/* ===== BIBLIOTECA 11 · lote 6 (29-dic): los 179 que faltaban — barra y paralelas, pinos, planchas, burpees, cardio, saltos, cuerda, kettlebell, core, rodillo, estiramientos y kinesiología ===== */
/* ===== BIBLIOTECA 11 · CLAUDE 2 (29-dic): los 179 ejercicios que faltaban ===== */
{
const N11=[],MAD=[.36,.27,.18];
const lado=(q,k,s,d=0)=>q[k+(s>0?'L':'R')]??q[k]??d;
/* piernas y brazos por ángulos: q.hf, q.kn… o por lado con L / R */
const pLib=q=>both(s=>({fk:{hf:lado(q,'hf',s),kn:lado(q,'kn',s),ha:lado(q,'ha',s,2),hr:lado(q,'hr',s),af:lado(q,'af',s)}}));
const bLib=(q,g)=>both(s=>({fk:{sf:lado(q,'sf',s),sa:lado(q,'sa',s,8),el:lado(q,'el',s,10),tw:lado(q,'tw',s),pr:lado(q,'pr',s,70),wf:lado(q,'wf',s)},...(g?{grip:1}:{})}));
/* orienta la pelvis con una matriz cualquiera */
const giraA=(q,M)=>{const b=Math.asin(clamp(-M[9],-1,1));q.rp=b*DG;q.ry=Math.atan2(M[8],M[10])*DG;q.rr=Math.atan2(M[1],M[5])*DG};
/* saca la suavización de cada tramo: para movimientos que giran sin parar */
const parejo=f=>{const n=Math.floor(f+1e-9),x=clamp(f-n,0,1);return n+Math.acos(clamp(1-2*x,-1,1))/Math.PI};
const cajon=(c,h,sup=['foot'])=>box(c,h,'el cajón',{sup,col:MAD});
const brazoRecto={t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=22};
/* ---------- barra y anillas: el cuerpo cuelga (th = inclinación de los brazos) o va a un punto (sy, sz) ---------- */
const HB=2.25,RB=w=>Math.sqrt(.645**2-(w-.19)**2);
const manoB=(q,x,y=HB,z=0)=>{const h=q.hh==null?null:q.hh*D;return h==null?0:{ik:{G:[x,y,z],h:[0,Math.cos(h),Math.sin(h)],a:[1,0,0],n:[0,-Math.sin(h),Math.cos(h)],pole:q.po},grip:1}};
const COLG=o=>{const w=o.w??.25,H=o.H??HB;return {grp:'c',cam:[0,1.35,0],dist:4.8,yaw:-1.25,legs:pLib,sup:[],mob:['hombro','codo'],eq:()=>BARRA(),
  adjust:(q,c)=>{const t=q.th*D,R=RB(w);return sub(add([0,H,0],mixv([0,-R*Math.cos(t),-R*Math.sin(t)],[q.sx||0,q.sy,q.sz],q.p)),c.Sm())},
  arms:q=>both(s=>grip([s*w,H,0],[1,0,0],[0,0,1],[s*.45,-1,-.35])),...o,
  base:{th:0,p:0,sy:-.1,sz:-.15,sx:0,rp:0,lf:0,tf:0,nf:0,hf:4,kn:6,af:-20,...(o.base||{})}}};
/* anillas */
const ANI=(x,H=HB,top=3.15)=>{const P=[];x.arms.forEach(r=>{const G=pal(r),a=nrm(perp(r.hf.x,[0,1,0])),C=add(G,[0,.105,0]);let p=null;for(let i=0;i<=12;i++){const t=i/12*2*Math.PI,k=add(C,add(mS(a,Math.sin(t)*.105),[0,-Math.cos(t)*.105,0]));if(p)P.push(cap(p,k,.015,'la anilla',{grip:1,soft:1,cable:1,col:ROPE}));p=k}
  P.push(cap(add(C,[0,.105,0]),[G[0],top,G[2]],.011,'la correa',{cable:1,col:PAD}))});
  return [...P,cap([-.9,top,0],[.9,top,0],.03,'la viga',{col:PAINT}),...[-1,1].map(s=>cap([s*.9,0,0],[s*.9,top,0],.035,'el poste',{col:PAINT})),FLOOR()]};
const horizontal={t:'Cuerpo horizontal',f:(a,x)=>x.q.c<.995?null:Math.abs(x.c.pelvis.y[1])<=.2};
/* front lever */
const FL=(id,n,sub,q1,o={})=>COLG({id,n,sub,P:['dorsal','core'],Sx:['esp_alta','antebrazo','delt_post'],cam:[0,1.4,.1],dist:4.7,yaw:-1.35,
  keys:[{q:{c:.1},h:.3,lab:'Colgado, escápulas abajo'},{q:{th:14,rp:-50,hf:96,kn:112,nf:8,c:.6},d:1,lab:'Sube con las rodillas al pecho'},{q:{th:36,rp:-88,nf:10,...q1,c:1},d:1.1,h:2.4,lab:o.lab||'Espalda paralela al suelo · aguanta'},...(o.mas||[]),{q:{th:14,rp:-50,lf:0,tf:0,hf:96,kn:112,...(o.fin||{}),nf:8,c:.6},d:1},{q:{th:0,rp:0,hf:4,kn:6,nf:0,...(o.fin0||{}),c:.1},d:1,lab:'Baja con control'}],
  rules:[brazoRecto,horizontal,o.rule||R_.info('Escápulas abajo y atrás todo el tiempo')],mob:['hombro','cadera'],...(o.x||{})});
N11.push(FL('flTuck','Front lever tuck','Rodillas al pecho · espalda paralela al suelo',{th:26,hf:122,kn:130,lf:14,tf:6},{fin:{lf:0,tf:0}}));
N11.push(FL('flAdv','Front lever tuck avanzado','Cadera extendida a 90° · espalda plana',{th:31,hf:88,kn:92},{lab:'Muslos verticales, espalda plana · aguanta',rule:{t:'Muslos a 90° del tronco',f:(a,x)=>x.q.c<.97?null:a.hipFL<=95}}));
N11.push(FL('flUna','Front lever a una pierna','Una pierna estirada, la otra recogida',{hfL:0,knL:0,hfR:92,knR:95},{x:{base:{hfL:4,knL:6,hfR:4,knR:6}},lab:'Pierna izquierda estirada',mas:[{q:{hfL:92,knL:95,hfR:0,knR:0,c:1},d:1.1,h:1.4,lab:'Cambia: estira la derecha'}],fin:{hfL:96,knL:112,hfR:96,knR:112},fin0:{hfL:4,knL:6,hfR:4,knR:6}}));
N11.push(FL('flStrad','Front lever straddle','Piernas estiradas y abiertas',{th:37,hf:0,kn:0,ha:36},{x:{base:{ha:2},yaw:-1.0},fin:{ha:2},rule:{t:'Piernas estiradas',f:(a,x)=>x.q.c<.97?null:Math.max(a.kneeL,a.kneeR)<=5}}));
N11.push(FL('flFull','Front lever completo','Cuerpo recto y horizontal bajo la barra',{th:39,hf:0,kn:0,ha:-1},{x:{base:{ha:2}},fin:{ha:2},rule:{t:'Cuerpo recto de hombro a pie',f:(a,x)=>x.q.c<.995?null:Math.abs(a.hipFL)<=4&&a.kneeL<=4}}));
/* back lever y skin the cat, en anillas */
const BL=(id,n,sub,q1,o={})=>COLG({id,n,sub,w:.22,P:['delt_ant','biceps','core'],Sx:['dorsal','pec_med','gluteo'],cam:[0,1.55,0],dist:5,yaw:-1.3,
  arms:q=>both(s=>handle([s*.22,HB,0],[-s,0,0],[s*.5,-.3,-.8])),eq:(q,c,x)=>ANI(x),
  keys:[{q:{c:.1},h:.3,lab:'Colgado de las anillas'},{q:{th:18,rp:-85,hf:120,kn:130,c:.5},d:1,lab:'Rodillas al pecho y gira atrás'},{q:{th:0,rp:-180,hf:118,kn:125,nf:12,c:.6},d:.9,lab:'Pasa los pies entre los brazos'},{q:{nf:0,...q1,c:1},d:1.2,h:o.h||2.2,lab:o.lab||'Boca abajo, brazos estirados · aguanta'},{q:{th:0,rp:-180,hf:118,kn:125,ha:2,lf:0,nf:12,c:.6},d:1.1,lab:'Vuelve por el mismo camino'},{q:{th:18,rp:-85,hf:120,kn:130,nf:0,c:.5},d:.9},{q:{th:0,rp:0,hf:4,kn:6,c:.1},d:1}],
  rules:[brazoRecto,o.rule||horizontal,R_.info(o.info||'Avanza lento: exige mucho al tendón del bíceps')],mob:['hombro','cadera'],...(o.x||{}),base:{ha:2}});
N11.push(BL('skinCat','Skin the cat','Pasa las piernas entre los brazos y baja atrás',{th:-32,rp:-292,hf:22,kn:28},{lab:'Baja las piernas atrás hasta un rango cómodo',h:.8,info:'Rango cómodo, sin dolor en el hombro',rule:{t:'Los brazos no se doblan al girar',f:a=>a.elbL<=22}}));
N11.push(BL('blTuck','Back lever tuck','Boca abajo · rodillas al pecho',{th:-28,rp:-270,hf:112,kn:125}));
N11.push(BL('blStrad','Back lever straddle','Boca abajo · piernas abiertas y estiradas',{th:-40,rp:-272,hf:0,kn:0,ha:36}));
N11.push(BL('blFull','Back lever completo','Boca abajo · cuerpo recto y horizontal',{th:-42,rp:-272,hf:-2,kn:0,ha:-1}));
/* dominadas con impulso y transición */
const menton={t:'Mentón sobre la barra',f:(a,x)=>x.q.c<.99?null:L2W(x.c.neck,[0,.07,.09])[1]>=HB};
N11.push(COLG({id:'kippingB',n:'Dominada kipping',sub:'Arco y hueco para impulsarte',P:['dorsal','core'],Sx:['biceps','gluteo','antebrazo'],
  keys:[{q:{th:-12,rp:12,lf:-10,tf:-8,hf:-22,kn:20,nf:-6,c:.3},h:.05,lab:'Arco: pecho adelante, piernas atrás'},{q:{th:14,rp:-22,lf:8,tf:4,hf:34,kn:4,nf:6,c:.7},d:.55,lab:'Hueco: empuja la barra, piernas adelante'},{q:{p:1,sy:-.09,sz:-.2,rp:-8,lf:-4,tf:-8,hf:4,kn:14,nf:-12,c:1},d:.5,h:.08,lab:'Extiende la cadera y tira'},{q:{p:0,th:10,rp:-12,lf:4,tf:0,hf:18,kn:6,nf:0,c:.5},d:.55,lab:'Empújate atrás y baja'},{q:{th:-12,rp:12,lf:-10,tf:-8,hf:-22,kn:20,nf:-6,c:.3},d:.5}],
  rules:[menton,R_.info('Solo si ya dominas 5 dominadas estrictas')]}));
N11.push(COLG({id:'butterflyB',n:'Dominada butterfly',sub:'Círculo continuo, sin pausa',P:['dorsal','core'],Sx:['biceps','gluteo','antebrazo'],
  keys:[{q:{p:0,th:-13,rp:10,lf:-10,tf:-10,hf:-20,kn:26,nf:-10,c:.4},h:0,lab:'Pecho pasa bajo la barra'},{q:{p:.45,sy:-.12,sz:-.34,th:8,rp:-26,lf:6,tf:0,hf:40,kn:8,nf:0,c:.8},d:.32,lab:'Patea adelante y tira'},{q:{p:1,sy:-.07,sz:-.2,rp:-14,lf:-2,tf:-8,hf:8,kn:18,nf:-14,c:1},d:.32,lab:'Mentón arriba, sin parar'},{q:{p:.95,sy:-.33,sz:-.17,rp:-2,lf:-6,tf:-10,hf:-4,kn:22,nf:-16,c:.8},d:.16},{q:{p:.55,sy:-.45,sz:.05,th:-13,rp:8,lf:-8,tf:-10,hf:-16,kn:26,nf:-12,c:.6},d:.2,lab:'Cae adelante de la barra'},{q:{p:0,th:-13,rp:10,lf:-10,tf:-10,hf:-20,kn:26,nf:-10,c:.4},d:.32}],
  rules:[menton,R_.info('Técnica avanzada: domina primero el kipping')]}));
const MUpole={hang:[.45,-1,-.35],tr:[.35,.35,-1],sop:[.3,0,-1]};
const MU=(o)=>COLG({P:['dorsal','triceps','pec_med'],Sx:['biceps','core','antebrazo','delt_ant'],cam:[0,1.65,0],dist:5.3,yaw:-1.35,
  arms:q=>both(s=>manoB({hh:q.hh,po:[s*q.po[0],q.po[1],q.po[2]]},s*.25)),...o,base:{hh:0,po:MUpole.hang,...(o.base||{})}});
const muApoyo={p:1,sy:.628,sz:.01,hh:128,po:MUpole.sop,rp:14,lf:0,tf:0,hf:10,kn:3,nf:-10},muFondo={p:1,sy:.27,sz:.02,hh:122,po:MUpole.sop,rp:PP('mfr',42),lf:4,tf:4,hf:26,kn:6,nf:-20},muPaso={p:1,sy:.05,sz:PP('mpz',-.27),hh:72,po:MUpole.tr,rp:PP('mpr',30),lf:4,tf:6,hf:28,kn:12,nf:-10},muAlto={p:1,sy:-.2,sz:-.33,hh:34,po:MUpole.hang,rp:-12,lf:0,tf:0,hf:18,kn:10,nf:0};
const muRules=[{t:'Termina en apoyo, brazos estirados',f:(a,x)=>x.q.c<.996?null:Math.max(a.elbL,a.elbR)<=30},R_.info('Tira hacia la cadera, no hacia el cuello')];
N11.push(MU({id:'muBarra',n:'Bar muscle-up',sub:'Tirón explosivo a la cadera y giro sobre la barra',
  keys:[{q:{c:.2},h:.2,lab:'Colgado, brazos estirados'},{q:{th:-12,rp:10,lf:-8,tf:-8,hf:-18,kn:16,hh:-10,c:.4},d:.5,lab:'Arco para impulsarte'},{q:{th:18,rp:-30,lf:6,tf:2,hf:44,kn:6,hh:18,c:.7},d:.5,lab:'Hueco: empuja la barra hacia abajo'},{q:{...muAlto,c:.9},d:.4,lab:'Tira explosivo hacia la cadera'},{q:{...muPaso,c:.9},d:.35,lab:'Pasa el pecho sobre la barra'},{q:{...muFondo,c:.8},d:.35},{q:{...muApoyo,c:1},d:.7,h:.5,lab:'Empuja hasta el apoyo'},{q:{...muFondo,c:.5},d:.8,lab:'Baja con control'},{q:{...muPaso,c:.5},d:.5},{q:{...muAlto,c:.4},d:.5},{q:{p:0,th:0,rp:0,lf:0,tf:0,hf:4,kn:6,nf:0,hh:0,po:MUpole.hang,c:.2},d:.6}],rules:muRules}));
N11.push(MU({id:'muNeg',n:'Muscle-up negativo',sub:'Parte arriba y baja lento por la transición',
  keys:[{q:{...muApoyo,c:1},h:.6,lab:'Parte arriba, en apoyo'},{q:{...muFondo,c:.8},d:1.6,lab:'Baja al fondo, barra al pecho'},{q:{...muPaso,c:.95},d:1.4,lab:'Pasa lento por la transición'},{q:{...muAlto,c:.9},d:1.3},{q:{p:0,th:0,rp:0,lf:0,tf:0,hf:4,kn:6,nf:0,hh:0,po:MUpole.hang,c:.3},d:1.5,h:.4,lab:'Termina colgado. Sube con un cajón'},{q:{...muAlto,c:.2},d:.8},{q:{...muPaso,c:.2},d:.6},{q:{...muFondo,c:.2},d:.5},{q:{...muApoyo,c:.98},d:.7}],rules:[muRules[0],R_.info('Vuelve arriba con un cajón, no con la barra')]}));
/* dominadas a un lado: commando, arquera, typewriter y a un brazo con ayuda */
N11.push(COLG({id:'commandoB',n:'Dominada commando',sub:'De lado a la barra · una mano delante de la otra',P:['dorsal','biceps'],Sx:['esp_alta','core','antebrazo'],yaw:-.75,
  arms:()=>({L:grip([0,HB,.2],[0,0,1],[-1,0,0],[.5,-1,.1]),R:grip([0,HB,-.06],[0,0,1],[1,0,0],[-.5,-1,-.1])}),
  adjust:(q,c)=>sub(mixv([0,HB-.605,.06],[q.sx,HB+q.sy,.02],q.p),c.Sm()),base:{sx:.15,sy:-.15,hf:12,kn:35,af:-10},
  keys:[{q:{p:0,c:.1},h:.35,lab:'De lado a la barra, brazos estirados'},{q:{p:1,sx:.15,nl:-6,c:1},d:1.2,h:.35,lab:'Sube: la cabeza pasa por un lado'},{q:{p:0,nl:0,c:.1},d:1.5,lab:'Baja completo'},{q:{p:0,sx:-.15,c:.1},d:.2},{q:{p:1,nl:6,c:1},d:1.2,h:.35,lab:'La siguiente, por el otro lado'},{q:{p:0,nl:0,c:.1},d:1.5},{q:{p:0,sx:.15,c:.1},d:.2}],
  eq:()=>[cap([0,HB,-.95],[0,HB,.95],.016,'la barra',{grip:1,col:STEEL,metal:1}),cap([0,0,-.95],[0,2.4,-.95],.035,'el poste',{col:PAINT}),cap([0,0,.95],[0,2.4,.95],.035,'el poste',{col:PAINT}),FLOOR()],
  rules:[{t:'Arriba: el hombro llega a la barra',f:(a,x)=>x.q.p<.99?null:x.c.Sm()[1]>=HB-.17},R_.info('Alterna el lado de la cabeza en cada repetición')]}));
const DARQ=(o)=>COLG({w:.46,P:['dorsal','biceps'],Sx:['esp_alta','core','antebrazo'],yaw:-.35,arms:()=>both(s=>grip([s*.46,HB,0],[1,0,0],[0,0,1],[s*.35,-1,-.45])),
  base:{sy:-.1,sz:-.205,hf:6,kn:20,nf:-6},adjust:(q,c)=>sub(mixv([0,HB-.585,.0],[q.sx,HB+q.sy,q.sz],q.p),c.Sm()),...o});
N11.push(DARQ({id:'domArq',n:'Dominada arquera',sub:'Sube hacia una mano · el otro brazo estirado',
  keys:[{q:{p:0,sx:.3,c:.1},h:.35,lab:'Agarre muy ancho, colgado'},{q:{p:1,c:1},d:1.3,h:.35,lab:'Sube hacia la mano izquierda, la otra estirada'},{q:{p:0,c:.1},d:1.6,lab:'Baja al centro'},{q:{p:0,sx:-.3,c:.1},d:.1},{q:{p:1,c:1},d:1.3,h:.35,lab:'Ahora hacia la derecha'},{q:{p:0,c:.1},d:1.6},{q:{p:0,sx:.3,c:.1},d:.1}],
  rules:[{t:'El brazo contrario queda casi estirado',f:(a,x)=>x.q.p<.99?null:Math.min(a.elbL,a.elbR)<=35},menton]}));
N11.push(DARQ({id:'domType',n:'Dominada typewriter',sub:'Arriba · desplázate de una mano a la otra',
  keys:[{q:{p:0,sx:0,c:.1},h:.3,lab:'Agarre muy ancho'},{q:{p:1,sx:0,c:.8},d:1.1,h:.1,lab:'Sube al centro'},{q:{p:1,sx:.27,c:1},d:.8,h:.2,lab:'Desplázate a la izquierda'},{q:{p:1,sx:-.27,c:1},d:1.4,h:.2,lab:'Ahora a la derecha, sin bajar'},{q:{p:1,sx:0,c:.8},d:.8},{q:{p:0,sx:0,c:.1},d:1.4,lab:'Baja controlado'}],
  rules:[{t:'El mentón no baja de la barra al desplazarte',f:(a,x)=>x.q.p<.99?null:L2W(x.c.neck,[0,.07,.09])[1]>=HB},R_.info('Hombros a la altura de la barra todo el recorrido')]}));
N11.push(COLG({id:'domUno',n:'Dominada a un brazo asistida',sub:'Una mano en la barra · la otra en una banda',P:['dorsal:R','biceps:R'],Sx:['esp_alta','core','antebrazo'],yaw:-.5,
  arms:(q,c)=>({R:grip([-.12,HB,0],[1,0,0],[0,0,1],[-.4,-1,-.35]),L:handle(mixv([.32,1.98,.08],[.27,1.72,.1],q.p),[-1,0,0],[.5,-1,-.2])}),
  adjust:(q,c)=>sub(mixv([.05,HB-.625,0],[.02,HB-.12,-.17],q.p),c.Sm()),base:{rr:3,hf:8,kn:18},
  keys:[{q:{p:0,c:.1},h:.35,lab:'Una mano en la barra, la otra en la banda'},{q:{p:1,nf:-10,c:1},d:1.5,h:.35,lab:'Tira con el brazo de la barra; la banda solo ayuda'},{q:{p:0,nf:0,c:.1},d:2,lab:'Baja lo más lento que puedas'}],
  eq:(q,c,x)=>{const G=pal(x.arms[0]);return BARRA([cap([.3,HB,0],G,.013,'la banda',{cable:1,grip:1,col:BANDA}),cap(add(G,[0,0,-.05]),add(G,[0,0,.05]),.014,'la banda',{grip:1,col:BANDA})])},
  rules:[menton,R_.info('Usa cada semana una banda más suave')]}));
/* australiana arquera: cuerpo recto bajo una barra baja */
N11.push(clone('remoInvC',{id:'ausArq',n:'Dominada australiana arquera',sub:'Bajo la barra · tira hacia una mano',yaw:-.75,cam:[0,.6,.1],dist:3.8,
  keys:[{q:{rp:-73,sx:0,c:.05},h:.35,lab:'Cuerpo recto bajo la barra'},{q:{rp:-57,sx:.2,c:1},d:1.3,h:.35,lab:'Tira hacia la mano izquierda, la otra estirada'},{q:{rp:-73,sx:0,c:.05},d:1.5,lab:'Baja con el cuerpo en tabla'},{q:{rp:-57,sx:-.2,c:1},d:1.3,h:.35,lab:'Ahora hacia la derecha'},{q:{rp:-73,sx:0,c:.05},d:1.5}],base:{pel:[0,.5,0],rp:-73,nf:8,sx:0},
  adjust:(q,c,x)=>{const d=heelAdj([0,0,1.05])(q,c,x);return [q.sx-q.pel[0],d[1],d[2]]},
  arms:()=>both(s=>grip([s*.36,.95,.08],[1,0,0],[0,0,1],[s*.3,-1,0])),
  rules:[{t:'Cuerpo en línea, sin caer la cadera',f:a=>Math.abs(a.hipFL)<=12},{t:'El brazo contrario queda más estirado',f:(a,x)=>x.q.c<.97?null:Math.abs(a.elbL-a.elbR)>=30},R_.info('Alterna los lados')]}));
/* muscle-up en anillas */
const RMU=q=>both(s=>handle([s*lerp(.2,q.hw,q.p),HB-.35,lerp(0,.02,q.p)],[-s,0,0],[s*q.po[0],q.po[1],q.po[2]]));
N11.push(COLG({id:'muAnillas',n:'Ring muscle-up',sub:'Agarre falso en las anillas · transición y fondo',w:.2,H:HB-.35,P:['dorsal','triceps','pec_med'],Sx:['biceps','core','antebrazo','delt_ant'],cam:[0,1.5,0],dist:5.3,yaw:-1.0,
  arms:RMU,eq:(q,c,x)=>ANI(x,HB,3.0),base:{hw:.23,po:MUpole.hang,kn:70,hf:0,sx:0,af:-30},
  keys:[{q:{c:.2},h:.3,lab:'Agarre falso, brazos estirados'},{q:{p:1,hw:.24,sy:-.2,sz:-.25,rp:-16,hf:28,kn:60,c:.9},d:1,lab:'Tira con las anillas al pecho'},{q:{p:1,hw:.31,sy:.03,sz:-.15,rp:24,po:MUpole.tr,hf:40,kn:60,nf:-10,c:1},d:.6,lab:'Gira las muñecas y pasa el pecho adelante'},{q:{p:1,hw:.29,sy:.27,sz:.08,rp:26,po:MUpole.sop,hf:28,kn:60,nf:-16,c:.9},d:.5,lab:'Quedas en el fondo'},{q:{p:1,hw:.23,sy:.638,sz:.02,rp:3,hf:6,kn:40,nf:-4,c:1},d:.9,h:.6,lab:'Empuja hasta estirar los brazos'},{q:{p:1,hw:.29,sy:.27,sz:.08,rp:26,hf:28,kn:60,nf:-16,c:.5},d:.8,lab:'Baja con control'},{q:{p:1,hw:.31,sy:.03,sz:-.15,rp:24,po:MUpole.tr,hf:40,nf:-10,c:.5},d:.5},{q:{p:1,hw:.24,sy:-.2,sz:-.25,rp:-16,po:MUpole.hang,hf:28,nf:0,c:.4},d:.5},{q:{p:0,rp:0,hf:0,kn:70,c:.2},d:.9}],
  rules:[{t:'Arriba: brazos estirados',f:(a,x)=>x.q.sy<.636||x.q.p<.99?null:Math.max(a.elbL,a.elbR)<=25},R_.info('Anillas siempre pegadas al cuerpo')]}));
/* fondos en barra recta: la barra delante o detrás */
const barraBaja=(y)=>[cap([-.8,y,0],[.8,y,0],.018,'la barra',{grip:1,col:STEEL,metal:1}),...[-1,1].map(s=>cap([s*.8,0,0],[s*.8,y+.05,0],.03,'el poste',{col:PAINT})),...[-1,1].map(s=>box([s*.8,.02,0],[.04,.02,.35],'la base',{col:PAINT})),FLOOR()];
N11.push(COLG({id:'fondoBarra',n:'Fondos en barra recta',sub:'Barra delante de la cadera · pecho hacia ella',H:1.15,P:['triceps','pec_med'],Sx:['delt_ant','core'],cam:[0,1.15,0],dist:3.9,yaw:-1.2,
  arms:q=>both(s=>manoB({hh:q.hh,po:[s*.3,0,-1]},s*.29,1.15)),eq:()=>barraBaja(1.15),w:.29,base:{p:1,hh:128,sy:.628,sz:.01,rp:14,hf:10,kn:3,nf:-10},
  keys:[{q:{c:.1},h:.35,lab:'En apoyo, brazos estirados'},{q:{sy:.27,sz:.02,hh:122,rp:PP('fbr',42),lf:4,tf:4,hf:26,kn:6,nf:-20,c:1},d:1.5,h:.2,lab:'Baja el pecho hacia la barra, cuerpo inclinado'},{q:{sy:.628,sz:.01,hh:128,rp:14,lf:0,tf:0,hf:10,kn:3,nf:-10,c:.1},d:1.2,lab:'Empuja hasta estirar'}],
  rules:[{t:'Abajo: codos cerca de 90°',f:(a,x)=>x.q.c<.99?null:Math.min(a.elbL,a.elbR)>=75},{t:'Codos hacia atrás',f:(a,x)=>x.arms.every(r=>Math.abs(r.E[0])<=.46)},R_.info('Clave para el muscle-up')]}));
N11.push(COLG({id:'fondoCorea',n:'Korean dips',sub:'Barra detrás del cuerpo · baja lento',H:1.15,P:['delt_ant','triceps'],Sx:['pec_med','dorsal','biceps'],cam:[0,1.15,.05],dist:3.9,yaw:-1.2,
  arms:()=>both(s=>grip([s*.26,1.15,0],[1,0,0],[0,0,-1],[s*.35,.1,-1])),eq:()=>barraBaja(1.15),base:{p:1,sy:.585,sz:.17,rp:-2,hf:6,kn:4,nf:-2},
  keys:[{q:{c:.1},h:.35,lab:'Barra detrás de la cadera, brazos estirados'},{q:{sy:.31,sz:.24,rp:8,hf:26,kn:8,nf:-8,c:1},d:1.8,h:.2,lab:'Baja lento, codos atrás'},{q:{sy:.585,sz:.17,rp:-2,hf:6,kn:4,nf:-2,c:.1},d:1.3,lab:'Empuja y vuelve'}],
  rules:[{t:'Cuerpo por delante de la barra',f:(a,x)=>x.c.pelvis.o[2]>=.08},R_.info('Exigente con el hombro: progresa lento')]}));
/* limpiaparabrisas: tronco inclinado y piernas de lado a lado */
N11.push(COLG({id:'wipersB',n:'Limpiaparabrisas (windshield wipers)',sub:'Colgado · piernas arriba, de lado a lado',P:['core'],Sx:['dorsal','flexores','antebrazo'],cam:[0,1.55,.1],dist:4.7,yaw:-.45,
  base:{w:0,hf:4,kn:4,b:0},pre:q=>{const f=-q.w;giraA(q,C(RX(-q.b),RY(f)));q.lr=-f*.4;q.tr=-f*.6;q.haL=q.w*.28+2;q.haR=-q.w*.28+2},
  keys:[{q:{c:.1},h:.3,lab:'Colgado, brazos estirados'},{q:{th:24,b:62,hf:112,kn:6,c:.8},d:1.2,h:.2,lab:'Sube las piernas hasta la barra'},{q:{w:52,c:1},d:.9,h:.15,lab:'Gíralas hacia un lado'},{q:{w:-52,c:1},d:1.5,h:.15,lab:'Pasa al otro lado, sin impulso'},{q:{w:0,c:.8},d:.9,lab:'Vuelve al centro'},{q:{th:0,b:0,hf:4,kn:4,c:.1},d:1.3,lab:'Baja con control'}],
  rules:[brazoRecto,{t:'Piernas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=10},R_.info('Si cuesta, dobla las rodillas o hazlo en el suelo')]}));
/* ---------- apoyo de manos: pino, planche y flexiones especiales ----------
   (sy, sz) = hombros respecto a las manos · rp 90 = boca abajo, 180 = cabeza abajo */
const MAN=o=>({grp:'c',cam:[0,.95,0],dist:4.8,yaw:-1.2,legs:pLib,sup:['hand','foot'],mob:['hombro','codo','muneca'],eq:(q,c,x,ex)=>[...(o.fierros?o.fierros(q,c,x,ex):[]),FLOOR()],
  adjust:(q,c)=>sub([q.sx,q.sy,q.sz],c.Sm()),arms:q=>both(s=>palm([s*(o.w??.23),.012,0],s,[s*q.po[0],q.po[1],q.po[2]],nrm([s*q.hx,0,1]))),...o,
  base:{sx:0,sy:.615,sz:-.06,rp:180,hf:0,kn:0,af:-45,ha:0,hx:0,lf:0,tf:0,nf:-10,po:[.8,0,-.7],...(o.base||{})}});
const recta={t:'Cuerpo recto, sin arquear la espalda',f:a=>Math.abs(a.lf)<=8&&Math.abs(a.hipFL)<=12};
const punta=l=>L2W(l.ft,[0,-.04,.165]),talon=l=>L2W(l.ft,[0,-.03,-.075]);
/* pared detrás (talones, +z) o al frente (puntas, −z): se ubica sola donde llega el pie */
const pinoPared=(k,i=0)=>({init:(c0,ex)=>{const x=solve(ex,{...ex._K[i]});ex.zw=k>0?talon(x.legs[0])[2]+.006:punta(x.legs[0])[2]-.006},
  fierros:(q,c,x,ex)=>(x.ex.zw==null)?[]:[box([0,1.1,x.ex.zw+k*.04],[.9,1.1,.04],'la pared',{sup:['foot','hand'],col:PARED})]});
N11.push(MAN({id:'pinoPar',n:'Pino contra la pared',sub:'Pecho mirando a la pared · empuja el suelo',P:['delt_ant','trapecio'],Sx:['core','triceps','antebrazo'],...pinoPared(-1),base:{rp:175},
  keys:[{q:{sy:.61,c:.5},h:.6,lab:'Manos cerca de la pared, puntas apoyadas'},{q:{sy:.62,c:1},d:1.2,h:2,lab:'Empuja el suelo: hombros a las orejas y aguanta'},{q:{sy:.61,c:.5},d:1.2}],
  rules:[brazoRecto,recta,R_.info('Abdomen y glúteos firmes; mira entre las manos')]}));
N11.push(MAN({id:'pinoTalon',n:'Toe pulls y heel pulls',sub:'En el pino de pared, despega los pies',P:['delt_ant','antebrazo'],Sx:['core','trapecio'],...pinoPared(-1),base:{rp:175},
  keys:[{q:{c:.5},h:.5,lab:'Puntas apoyadas en la pared'},{q:{rp:180,sz:-.065,hf:-2,c:1},d:1,h:1.4,lab:'Aprieta los dedos de las manos y despega los pies'},{q:{rp:175,sz:-.06,hf:0,c:.5},d:1,h:.2,lab:'Vuelve suave a la pared'}],
  rules:[brazoRecto,recta,{t:'Los pies se despegan de la pared',f:(a,x)=>x.q.c<.99?null:punta(x.legs[0])[2]>x.ex.zw+.05},R_.info('El equilibrio se corrige con los dedos')]}));
const patada={rp:135,sy:.61,sz:-.06,hfL:122,knL:6,afL:0,hfR:8,knR:4,afR:-40,ha:2,nf:-20},arribaP={rp:180,sy:.615,sz:-.06,hfL:0,knL:0,afL:-45,hfR:0,knR:0,afR:-45,ha:0,nf:-12};
N11.push(MAN({id:'pinoLibre',n:'Pino libre',sub:'Sin pared · corrige con los dedos',P:['delt_ant','trapecio'],Sx:['core','antebrazo','triceps'],base:{...patada},
  keys:[{q:{c:.4},h:.35,lab:'Manos al suelo, una pierna arriba'},{q:{rp:160,hfL:70,hfR:-8,afL:-30,c:.8},d:.6,lab:'Sube con impulso suave'},{q:{...arribaP,c:1},d:.7,h:.7,lab:'Junta las piernas y aprieta todo'},{q:{rp:178.4,sz:-.052,c:1},d:.6},{q:{rp:181,sz:-.068,c:1},d:.7,lab:'Corrige con los dedos de las manos'},{q:{rp:180,sz:-.06,c:1},d:.5,h:.6},{q:{rp:160,hfL:70,hfR:-8,afL:-30,c:.6},d:.7,lab:'Baja una pierna primero'},{q:{...patada,c:.4},d:.7}],
  rules:[brazoRecto,{t:'Arriba: cuerpo en una línea',f:(a,x)=>x.q.c<.995?null:Math.abs(a.hipFL)<=6&&Math.abs(a.hipFR)<=6},R_.info('Aprende antes a salir girando')]}));
const pikeP={rp:140,hx:.4,sy:.616,sz:-.05,hf:126,kn:0,af:-38,ha:26,nf:-16};
N11.push(MAN({id:'pinoPress',n:'Press a pino',sub:'Sube sin salto · piernas abiertas',P:['delt_ant','core'],Sx:['trapecio','flexores','triceps'],yaw:-.95,base:{...pikeP},
  keys:[{q:{c:.4},h:.4,lab:'Manos al suelo, piernas abiertas'},{q:{rp:158,sz:-.045,sy:.622,hf:112,ha:36,af:-45,c:.9},d:1.2,lab:'Inclina los hombros hasta que floten los pies'},{q:{rp:172,sz:-.04,sy:.616,hf:62,ha:44,c:1},d:1,lab:'Abre las piernas y sube la cadera'},{q:{rp:180,sz:-.06,sy:.615,hf:0,ha:0,nf:-10,c:1},d:1.1,h:.9,lab:'Junta las piernas arriba'},{q:{rp:172,sz:-.04,sy:.616,hf:62,ha:44,c:.8},d:1.1,lab:'Baja por el mismo camino'},{q:{rp:158,sz:-.045,sy:.622,hf:112,ha:36,c:.7},d:1},{q:{...pikeP,c:.4},d:1}],
  rules:[brazoRecto,{t:'Piernas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=5},R_.info('Requiere compresión y flexibilidad de isquios')]}));
/* flexiones en pino */
const cojin=(z=.07)=>box([0,.025,z],[.17,.025,.14],'el cojín',{sup:['head'],col:PAD});
const cabeza={t:'La cabeza llega suave al cojín',f:(a,x)=>x.q.sy>.425?null:L2W(x.c.neck,[0,.255,.0])[1]<=.085};
const HS0={sy:.612,sz:-.06,rp:190,nf:-10},HS1={sy:PP('hsd',.42),sz:PP('hsz',.03),rp:187,nf:4};
const conCojin=k=>{const p=pinoPared(k);return {init:p.init,fierros:(q,c,x,ex)=>[...p.fierros(q,c,x,ex),cojin()]}};
N11.push(MAN({id:'hspuPar',n:'Flexión en pino contra la pared',sub:'Talones en la pared · baja la cabeza al cojín',w:.27,P:['delt_ant','triceps'],Sx:['trapecio','delt_lat','core'],...conCojin(1),yaw:-1.95,base:{...HS0,af:0},
  keys:[{q:{c:.1},h:.35,lab:'Pino con talones apoyados'},{q:{...HS1,c:1},d:1.7,h:.2,lab:'Baja la cabeza lento al cojín'},{q:{...HS0,c:.1},d:1.2,lab:'Empuja hasta bloquear los codos'}],
  rules:[cabeza,{t:'Arriba: brazos estirados',f:(a,x)=>x.q.sy<.608?null:Math.max(a.elbL,a.elbR)<=22},R_.info('Codos a 45°, no abiertos al costado')]}));
N11.push(MAN({id:'hspuKipP',n:'HSPU kipping',sub:'Dobla las rodillas y extiende con fuerza',w:.27,P:['delt_ant','triceps','gluteo'],Sx:['trapecio','core','cuad'],...conCojin(1),yaw:-1.95,base:{...HS0,af:0},
  keys:[{q:{c:.1},h:.25,lab:'Pino con talones apoyados'},{q:{...HS1,c:.6},d:1.1,h:.1,lab:'Baja la cabeza al cojín'},{q:{rp:178,hf:98,kn:118,c:.8},d:.6,h:.1,lab:'Rodillas al pecho, espalda en la pared'},{q:{rp:187,hf:4,kn:4,c:1},d:.28,lab:'Patea fuerte hacia arriba'},{q:{...HS0,hf:0,kn:0,c:.9},d:.4,h:.2,lab:'Y empuja con los brazos'}],
  rules:[cabeza,R_.info('Solo si ya dominas la versión estricta')]}));
N11.push(MAN({id:'hspuLib',n:'HSPU libre',sub:'Sin pared · baja controlado',w:.27,P:['delt_ant','triceps'],Sx:['trapecio','core','antebrazo'],base:{sy:.612,sz:-.06,rp:180},
  keys:[{q:{c:.2},h:.5,lab:'Pino libre, cuerpo apretado'},{q:{sy:.38,sz:.08,rp:187,nf:2,c:1},d:1.9,h:.15,lab:'Baja inclinando los hombros adelante'},{q:{sy:.612,sz:-.06,rp:180,nf:-10,c:.2},d:1.5,lab:'Empuja sin perder el equilibrio'}],
  rules:[recta,{t:'Baja al menos hasta 90° de codo',f:(a,x)=>x.q.c<.99?null:Math.min(a.elbL,a.elbR)>=80},R_.info('Nivel muy avanzado')]}));
N11.push(MAN({id:'pinoCamina',n:'Caminata en pino',sub:'Pasos cortos con las manos',P:['delt_ant','trapecio'],Sx:['core','triceps','antebrazo'],yaw:-1.0,base:{f:0,rp:184,hf:-6,kn:12,sy:.613,sz:-.07},
  keys:[{q:{f:0,c:1},lab:'Hombros activos, cuerpo apretado'},{q:{f:1,c:1},d:1.5,lab:'Pasos cortos, el peso pasa de mano en mano'},{q:{f:2,c:1},d:1.5}],
  pre:q=>{const p=parejo(q.f)*2*Math.PI;q.sx=.045*Math.sin(p);q.rr=-3*Math.sin(p)},
  arms:q=>both(s=>{const p=(((parejo(q.f)+(s>0?0:.5))%1)+1)%1,ap=p<.6;/* apoyada 60 %, luego vuela adelante */const z=ap?lerp(.11,-.01,p/.6):lerp(-.01,.11,ease((p-.6)/.4)),y=ap?0:.07*Math.sin(Math.PI*(p-.6)/.4);return palm([s*.21,.012+y,z],s,[s*.8,0,-.6])}),
  rules:[{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=80},R_.info('Mira el suelo un poco adelante de las manos')]}));
/* wall walk: los pies suben por la pared mientras las manos se acercan */
const WWz=-1.47;
N11.push(MAN({id:'wallWalkP',n:'Wall walk',sub:'De boca abajo al pino · pecho a la pared',P:['delt_ant','core'],Sx:['trapecio','triceps','pec_med'],cam:[0,.85,-.65],dist:4.9,yaw:-1.1,
  base:{hL:.1,hR:.1,f:0,sy:.155,rp:90,af:0,sz:.06,nf:-20},
  keys:[{q:{c:.2},h:.3,lab:'Boca abajo, pies junto a la pared'},{q:{sy:.606,rp:72,af:10,sz:-.05,c:.6},d:.9,h:.1,lab:'Empuja a plancha'},{q:{f:1,sy:.61,sz:-.06,hL:-.02,hR:.02,af:-20,c:.9},d:.9,lab:'Pies a la pared'},{q:{hL:-.4,hR:-.3,c:1},d:1,lab:'Camina con pies y manos'},{q:{hL:-.7,hR:-.8,c:1},d:1},{q:{hL:-1.13,hR:-1.13,sy:.614,nf:-8,c:1},d:1,h:.5,lab:'Pecho a la pared'},{q:{hL:-.7,hR:-.8,sy:.61,nf:-20,c:.8},d:1,lab:'Vuelve con control'},{q:{hL:-.3,hR:-.2,c:.7},d:1},{q:{hL:0,hR:.02,c:.7},d:.8},{q:{f:0,sy:.606,rp:72,af:10,sz:-.05,hL:.1,hR:.1,c:.5},d:.8},{q:{sy:.155,rp:90,af:0,sz:.06,c:.2},d:.8}],
  pre:q=>{const h=(q.hL+q.hR)/2;q._z=h+q.sz;const D0=clamp((q._z-WWz-PP('wwk',.118))/1.47,.05,1),fi=Math.acos(D0)*DG;q.rp=lerp(q.rp,90+fi,q.f)},
  adjust:(q,c)=>sub([0,q.sy,q._z],c.Sm()),
  arms:q=>both(s=>palm([s*.25,.012,s>0?q.hL:q.hR],s,[s*.8,.2,-1])),
  eq:()=>[box([0,1.1,WWz-.04],[.9,1.1,.04],'la pared',{sup:['foot'],col:PARED}),FLOOR()],sup:['hand','foot','thorax','pelvis','lumbar','thigh','shin','arm','fore'],
  rules:[{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=10},R_.info('Llega solo hasta donde controles la bajada')]}));
/* ---------- planche: en paralelas bajas la muñeca va recta ---------- */
const PL0=.16,paral=()=>[-1,1].flatMap(s=>[cap([s*.23,PL0,-.2],[s*.23,PL0,.2],.017,'la paralela',{grip:1,col:STEEL,metal:1}),...[-1,1].flatMap(k=>[cap([s*.23,0,k*.17],[s*.23,PL0,k*.17],.014,'la paralela',{col:PAINT}),cap([s*.23-.09,.012,k*.17],[s*.23+.09,.012,k*.17],.012,'la paralela',{col:PAINT})])]);
const hz=(z,r=.643)=>({sz:z,sy:PL0+Math.sqrt(r*r-.0016-z*z)});
const PLA=(id,n,sub,q1,o={})=>MAN({id,n,sub,P:['delt_ant','core'],Sx:['pec_sup','triceps','esp_alta'],cam:[0,.55,-.05],dist:4,yaw:-1.2,fierros:paral,mob:['hombro','cadera'],pre:q=>{q.sy=hz(q.sz).sy},
  arms:q=>both(s=>grip([s*.23,PL0,0],[0,0,1],[-s,0,0],[s*.2,0,-1])),base:{...hz(.02),rp:52,hf:128,kn:128,af:25,ha:3,nf:-20,...(o.base||{})},
  keys:[{q:{c:.2},h:.35,lab:'Manos en las paralelas, pies en el suelo'},{q:{...hz(.16),rp:74,hf:118,kn:120,af:-20,c:.7},d:1,lab:'Inclínate adelante hasta que floten los pies'},{q:{nf:-14,af:-40,...q1,c:1},d:1.2,h:2.2,lab:o.lab||'Brazos bloqueados · aguanta'},{q:{...hz(.16),rp:74,hf:118,kn:120,af:-20,ha:3,lf:0,tf:0,c:.7},d:1.1},{q:{...hz(.02),rp:52,hf:128,kn:128,af:25,nf:-20,c:.2},d:1,lab:'Vuelve con control'}],
  rules:[brazoRecto,{t:'Cadera a la altura de los hombros',f:(a,x)=>x.q.c<.995?null:Math.abs(x.c.pelvis.o[1]-x.c.Sm()[1])<=.14},o.rule||R_.info('Redondea la espalda alta: escápulas separadas')]});
N11.push(PLA('plTuck','Planche tuck','Rodillas al pecho · pies en el aire',{...hz(.24),rp:86,hf:124,kn:132,lf:14,tf:12}));
N11.push(PLA('plAdv','Planche tuck avanzado','Cadera extendida · espalda plana',{...hz(.31),rp:90,hf:88,kn:104,lf:0,tf:4}));
N11.push(PLA('plStrad','Planche straddle','Piernas abiertas y estiradas',{...hz(.38),rp:89,hf:0,kn:0,ha:36},{rule:{t:'Piernas estiradas',f:(a,x)=>x.q.c<.995?null:Math.max(a.kneeL,a.kneeR)<=5}}));
N11.push(PLA('plFull','Planche completa','Cuerpo recto y horizontal sobre las manos',{...hz(.42),rp:89,hf:0,kn:0,ha:0},{rule:{t:'Cuerpo recto de hombro a pie',f:(a,x)=>x.q.c<.995?null:Math.abs(a.hipFL)<=4&&a.kneeL<=4}}));
N11.push(MAN({id:'hspu90P',n:'HSPU a 90°',sub:'Del pino a la planche con codos a 90°',P:['delt_ant','triceps'],Sx:['core','pec_sup','trapecio'],cam:[0,.95,0],dist:4.6,fierros:paral,mob:['hombro','codo'],
  arms:q=>both(s=>grip([s*.23,PL0,0],[0,0,1],[-s,0,0],[s*.15,.1,-1])),base:{sy:PL0+.64,sz:0,rp:180},
  keys:[{q:{c:.3},h:.5,lab:'Pino en paralelas'},{q:{sy:PL0+.52,sz:.2,rp:140,nf:-16,c:.8},d:1.2,lab:'Inclina los hombros adelante y baja'},{q:{sy:PL0+.36,sz:.3,rp:92,nf:-20,c:1},d:1.2,h:.4,lab:'Codos a 90°, cuerpo horizontal'},{q:{sy:PL0+.52,sz:.2,rp:140,nf:-16,c:.9},d:1.1,lab:'Empuja de vuelta al pino'},{q:{sy:PL0+.64,sz:0,rp:180,nf:-10,c:.3},d:1.1}],
  rules:[recta,{t:'Abajo: codos a 90°',f:(a,x)=>x.q.c<.995?null:Math.abs(a.elbL-90)<=15},R_.info('Élite: requiere planche y pino sólidos')]}));
/* frog stand y planche lean: palmas en el suelo */
N11.push(MAN({id:'plRana',n:'Frog stand',sub:'Rodillas sobre los codos · pies en el aire',P:['delt_ant','triceps','core'],Sx:['antebrazo','pec_med'],cam:[0,.4,-.05],dist:3.2,yaw:-.9,
  base:{sy:.6,sz:-.06,rp:74,hf:108,kn:131,ha:14,hr:-10,af:28,nf:-24,hx:.25,po:[.9,.1,-.8]},
  keys:[{q:{c:.3},h:.4,lab:'En cuclillas, manos en el suelo'},{q:{sy:PP('ry',.46),sz:PP('rz',.05),rp:PP('rr',60),lf:30,tf:20,hf:PP('rh',130),kn:PP('rk',143),ha:PP('ra',30),af:25,c:1},d:1.4,h:2,lab:'Apoya las rodillas en los codos e inclínate'},{q:{sy:.6,sz:-.06,rp:74,lf:0,tf:0,hf:108,kn:131,ha:14,af:28,c:.3},d:1.3,lab:'Vuelve suave'}],
  rules:[{t:'Pies despegados del suelo',f:(a,x)=>x.q.c<.995?null:x.legs.every(l=>punta(l)[1]>=.05)},R_.info('Mira adelante, no a los pies; pon un cojín delante')],sup:['hand','foot','arm']}));
const manoFuera=s=>nrm([s*1,0,-.12]);
N11.push({...pushup({id:'plInclina',n:'Planche lean',sub:'Desde flexión, hombros por delante de las manos',w:.27,pole:s=>[s*.05,.2,-1],r0:73,r1:73,dz:-.07,P:['delt_ant','core'],Sx:['pec_sup','triceps','antebrazo'],h:manoFuera}),yaw:-1.2,
  base:{pel:[0,.5,0],rp:PP('i0',70.5),lf:0,tf:0,nf:-14,af:26},keys:[{q:{c:.3},h:.4,lab:'Plancha alta, manos giradas afuera'},{q:{af:-30,rp:PP('i1',71),tf:PP('it',4),c:1},d:1.4,h:2,lab:'Lleva los hombros adelante, brazos bloqueados'},{q:{af:26,rp:PP('i0',70.5),tf:0,c:.3},d:1.2,lab:'Vuelve'}],
  rules:[{t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=28},{t:'Hombros por delante de las manos',f:(a,x)=>x.q.c<.99?null:x.arms.every((r,i)=>r.S[2]-x.ex.G[i][2]>=.12)},R_.info('Escápulas separadas, glúteos apretados')]});
N11.push(pushup({id:'flexPseudo',n:'Flexiones pseudo planche',sub:'Manos junto a la cadera · cuerpo adelante',w:.29,r0:73.5,r1:86.5,dz:-.2,P:['delt_ant','triceps','pec_sup'],Sx:['core','pec_med'],lab1:'Baja sin perder la inclinación',h:manoFuera,pole:s=>[s*.04,.2,-1],rule:{t:'Codos hacia atrás',f:(a,x)=>x.q.c<.5?null:Math.max(a.flareL,a.flareR)<=60}}));
{const e=N11[N11.length-1];e.rules=[e.rules[0],{t:'Hombros por delante de las manos',f:(a,x)=>x.arms.every((r,i)=>r.S[2]-x.ex.G[i][2]>=.08)},e.rules[2]]}
N11.push(clone('flexArq',{id:'flexType',n:'Flexiones typewriter',sub:'Abajo · desplázate de un brazo al otro',
  keys:[{q:{a:0,b:0,c:.2},h:.3,lab:'Manos muy abiertas'},{q:{a:.0,b:1,c:.8},d:1.1,lab:'Baja al centro'},{q:{a:1,b:1,c:1},d:.8,h:.15,lab:'Desplázate a la izquierda'},{q:{a:-1,b:1,c:1},d:1.5,h:.15,lab:'Ahora a la derecha, sin subir'},{q:{a:0,b:1,c:.8},d:.8},{q:{a:0,b:0,c:.2},d:1,lab:'Sube al centro'}],
  pre:q=>{q.rp=lerp(75,85,q.b)},rules:[{t:'Pecho cerca del suelo al desplazarte',f:(a,x)=>x.q.b<.99?null:x.c.Sm()[1]<=.34},{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},R_.info('Un brazo se estira mientras el otro se dobla')]}));
N11.push({...pushup({id:'flexAplauso',n:'Flexiones con aplauso',sub:'Empuja explosivo y aplaude en el aire',w:.25,r0:70.5,r1:86,dz:.08,P:['pec_med','triceps'],Sx:['delt_ant','core']}),
  base:{pel:[0,.5,0],rp:70.5,nf:-12,t:0},keys:[{q:{c:.1},h:.2,lab:'Plancha alta'},{q:{rp:86,nf:-6,c:.9},d:.9,lab:'Baja con control'},{q:{rp:71,nf:-12,c:1},d:.3,lab:'Empuja explosivo'},{q:{rp:61,t:1,c:1},d:.2,h:.04,lab:'Aplaude en el aire'},{q:{rp:71,t:0,c:.8},d:.2},{q:{rp:80,c:.8},d:.28,lab:'Aterriza con codos suaves'},{q:{rp:70.5,c:.1},d:.6}],
  arms:(q,c,x,ex)=>!ex.G?both(REST):both(s=>{const i=s>0?0:1,S=c.Sm(),t=ease(q.t);return {ik:{G:mixv(ex.G[i],[s*.014,S[1]-.33,S[2]+.22],t),h:nrm(mixv([0,0,1],[0,-.3,1],t)),n:nrm(mixv([0,-1,0],[-s,-.05,0],t)),pole:[s*.9,.1,lerp(-1,-.5,t)],flat:1}}}),
  rules:[{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},R_.info('Parte de rodillas si todavía no despegas')]});
/* flexiones hindúes: V invertida → pecho rasante → pecho arriba */
N11.push({id:'flexHin',grp:'c',n:'Flexiones hindúes',sub:'De la V al pecho arriba, rozando el suelo',P:['pec_med','delt_ant','triceps'],Sx:['core','lumbar'],St:['isquios'],cam:[0,.5,-.2],dist:3.5,yaw:-1.3,
  base:{pel:[0,.845,-.375],rp:130,lf:0,tf:0,nf:0,hl:42},keys:[{q:{c:.3},h:.4,lab:'Cadera arriba, forma una V'},{q:{pel:[0,.55,-.2],rp:115,nf:-20,hl:58,c:.8},d:.8,lab:'Baja el pecho entre las manos'},{q:{pel:[0,.27,.03],rp:93,nf:-30,hl:74,c:1},d:.6,lab:'Pasa rozando el suelo'},{q:{pel:[0,.19,.08],rp:48,lf:-20,tf:-14,nf:-14,hl:82,c:1},d:.8,h:.5,lab:'Termina con el pecho arriba'},{q:{pel:[0,.5,-.12],rp:90,lf:0,tf:0,nf:-10,hl:64,c:.5},d:.8,lab:'Empuja la cadera atrás y vuelve'},{q:{pel:[0,.845,-.375],rp:130,nf:0,hl:42,c:.3},d:.8}],
  legs:q=>both(s=>flat(s*.13,-.98,0,q.hl,[0,-.2,1])),arms:()=>both(s=>palm([s*.24,.012,.345],s,[s*.7,.1,-1])),eq:()=>[FLOOR()],sup:['hand','foot'],
  rules:[{t:'Piernas casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=66},R_.info('Un solo movimiento fluido, como una ola')],mob:['hombro','columna']});
/* ---------- figuras libres: pies y manos con posición propia en cada momento ----------
   PF = pie apoyado · PT = rodilla en el suelo · MQ = mano plana · todo se interpola */
const PF=(k,x,z,o={})=>{const l=flat(x,z,o.yaw||0,o.hl||0,o.pole||[Math.sign(x||1)*.3,.1,1]).ik;return {['A'+k]:add(l.A,[0,o.y||0,0]),['D'+k]:l.f,['U'+k]:l.u,['K'+k]:l.pole}};
const PV=(k,A,f,u,pole)=>({['A'+k]:A,['D'+k]:f,['U'+k]:u,['K'+k]:pole});
/* m = 1: la mano sigue la línea del antebrazo (en el aire); 0: apoyada como se indica */
const MQ=(k,G,h=[0,0,1],n=[0,-1,0],pole,m=0)=>({['m'+k]:m,['G'+k]:G,['H'+k]:h,['N'+k]:n,['Q'+k]:pole||[(k==='L'?1:-1)*.7,.1,-1]});
const PFs=(x,z,o={})=>({...PF('L',x,z,{...o,yaw:o.yaw}),...PF('R',-x,z,{...o,yaw:-(o.yaw||0)})});
const MQs=(x,y,z,h,n,p,m)=>({...MQ('L',[x,y,z],h,n&&[-n[0],n[1],n[2]],p,m),...MQ('R',[-x,y,z],h&&[-h[0],h[1],h[2]],n,p&&[-p[0],p[1],p[2]],m)});
const pies=q=>both(s=>{const k=L(s),f=nrm(q['D'+k]);return {ik:{A:q['A'+k],f,u:nrm(perp(q['U'+k],f)),pole:q['K'+k]}}});
const manos=(q,c)=>both(s=>{const k=L(s),sp=h=>({ik:{G:q['G'+k],h,n:nrm(perp(q['N'+k],h)),pole:q['Q'+k],flat:1}});let h=nrm(q['H'+k]);const m=c?q['m'+k]||0:0;if(m>.001)for(let i=0;i<3;i++){const r=solveArm(s,sp(h),c);h=nrm(mixv(nrm(q['H'+k]),nrm(sub(r.W,r.E)),m))}return sp(h)});
const TODO=['foot','hand','fore','arm','thorax','head','pelvis','lumbar','thigh','shin'];
const LIB2=o=>({grp:'c',cam:[0,.8,.1],dist:4.4,yaw:-1.15,legs:pies,arms:manos,eq:()=>[FLOOR()],sup:TODO,mob:['cadera','rodilla'],...o,base:{pel:[0,.94,0],rp:0,rr:0,ry:0,lf:0,tf:0,tr:0,lr:0,ll:0,tl:0,nf:0,nr:0,nl:0,...(o.base||{})}});
const ABAJO=[0,-1,0],caida=(y=.8,z=.03)=>MQs(.25,y,z,ABAJO,[1,0,0],[.4,0,-1],1);/* brazos colgando, palmas adentro */
/* burpee: de pie → cuclillas → plancha → pecho al suelo → salto */
const bPie={pel:[0,.94,0],rp:2,lf:0,tf:0,nf:0,...PFs(.13,0,{yaw:8}),...caida()},
 bCuc={pel:[0,.309,-.137],rp:9,lf:27,tf:28,nf:-24,...PFs(.17,0,{yaw:14,hl:26}),...MQs(.25,.012,.29)},
 bPla={pel:[0,.462,-.165],rp:72,lf:0,tf:0,nf:-14,...PFs(.13,-1.16,{hl:78,pole:[0,-1,.4]}),...MQs(.25,.012,.29)},
 bPec={pel:[0,.165,-.12],rp:88,nf:-22,...PFs(.13,-1.16,{hl:84,pole:[0,-1,.4]}),...MQs(.27,.012,.25,[0,0,1],[0,-1,0],[.6,.7,-1])},
 bVue=z=>({pel:[0,.46,-.2],rp:62,lf:6,tf:6,nf:-16,...PFs(.15,-.64,{hl:74,y:.05}),...MQs(.25,.012,.29)}),bMed={pel:[0,.433,-.208],rp:36,lf:24,tf:22,nf:-18,...PFs(.16,-.3,{hl:42}),...MQs(.25,.012,.29)},bImp={pel:[0,.74,-.1],rp:26,lf:4,tf:4,nf:-10,...PFs(.15,0,{yaw:10,hl:14}),...MQs(.32,.82,.42,[0,.3,1],[0,-1,.2],[.8,-.2,-1],1)},
 bSal={pel:[0,1.12,0],rp:-2,lf:0,tf:0,nf:-8,...PFs(.12,0,{hl:44,y:.15}),...MQs(.03,2.09,.06,[0,1,0],[1,0,0],[.9,.1,-.1],1)},
 bCae={pel:[0,.86,-.05],rp:18,nf:-8,...PFs(.13,0,{yaw:8,hl:6}),...MQs(.3,1.3,.4,[0,.2,1],[0,-1,0],[.5,-1,-.5],1)};
const kB=(lista)=>lista.map(([p,d,h,lab,c])=>({q:{...p,c:c??.6},d,h,lab:lab||''}));
N11.push(LIB2({id:'burpeeC',grp:'v',n:'Burpee',sub:'Pecho al suelo · arriba, salta y aplaude',P:['cuad','pec_med','core'],Sx:['triceps','gluteo','gemelos','delt_ant'],cam:[0,.85,-.05],dist:4.9,base:bPie,
  keys:kB([[bPie,0,.15,'De pie, pies al ancho de caderas',.2],[bCuc,.4,.05,'Manos al suelo'],[bMed,.09],[bVue(),.09],[bPla,.18,.05,'Lleva los pies atrás'],[bPec,.35,.1,'Pecho al suelo',1],[bPla,.35,0,'Empuja'],[bVue(),.12],[bMed,.1],[bCuc,.12,.05,'Pies a las manos'],[bImp,.22],[bSal,.3,.03,'Salta y aplaude arriba',1],[bCae,.22],[bPie,.3]]),
  rules:[{t:'El pecho llega al suelo',f:(a,x)=>x.q.c<.99||x.q.pel[1]>.3?null:x.c.Sm()[1]<=.25},{t:'Salta: los pies se despegan',f:(a,x)=>x.q.pel[1]<1.1?null:x.legs.every(l=>l.A[1]>=.2)},R_.info('Ritmo constante: no te detengas')]}));
const cjA={pel:[0,1.42,.72],rp:32,nf:-14,...PFs(.15,.85,{y:.66,hl:14}),...MQs(.26,1.62,1.2,[0,.1,1],[0,-1,0],[.5,-1,-.4],1)},cjB={pel:[0,1.17,.9],rp:42,nf:-18,...PFs(.16,1.02,{y:.5,yaw:10}),...MQs(.24,1.2,1.4,[0,-.1,1],[0,-1,0],[.5,-1,-.4],1)},
 cjC={pel:[0,1.44,1.04],rp:2,nf:0,...PFs(.14,1.02,{y:.5,yaw:8}),...caida(1.3,1.07)},cjC2={pel:[0,1.38,.86],rp:10,nf:-6,...PF('L',.14,1.02,{y:.5}),...PF('R',-.13,.45,{y:.62,hl:30}),...caida(1.24,.98)},cjD={pel:[0,.985,.6],rp:20,nf:-14,...PF('L',.13,1.02,{y:.5}),...PF('R',-.13,.4,{y:.0,hl:24}),...caida(.9,.82)},cjE={pel:[0,.92,.36],rp:6,nf:-4,...PF('L',.13,.5,{y:.5,hl:20}),...PF('R',-.13,.4,{}),...caida(.8,.42)},cjF={pel:[0,.92,.2],rp:4,nf:-2,...PF('L',.13,.1,{y:.03,hl:20}),...PF('R',-.13,.4,{hl:14}),...caida(.79,.24)};
N11.push(LIB2({id:'burpeeCaj',grp:'v',n:'Burpee al cajón',sub:'Burpee frente al cajón · salta arriba',P:['cuad','gluteo','pec_med'],Sx:['core','triceps','gemelos','delt_ant'],cam:[0,1,.3],dist:5.6,yaw:-1.25,base:bPie,
  eq:()=>[cajon([0,.25,1.3],[.4,.25,.32]),FLOOR()],
  keys:kB([[bPie,0,.15,'De pie frente al cajón',.2],[bCuc,.4,.05,'Manos al suelo'],[bMed,.09],[bVue(),.09],[bPla,.18,.05,'Pies atrás'],[bPec,.35,.1,'Pecho al suelo',1],[bPla,.35,0,'Empuja'],[bVue(),.12],[bMed,.1],[bCuc,.12,.05,'Pies a las manos'],[bImp,.22],[{lf:0,tf:0,pel:[0,1.0,.12],rp:14,nf:-6,...PFs(.13,0,{hl:46}),...MQs(.28,1.5,.55,[0,.4,1],[0,-1,.4],[.5,-1,-.4],1)},.24,0,'Salta arriba del cajón',1],[cjA,.24,0,'',.8],[cjB,.2,.12,'Aterriza suave, todo el pie',1],[cjC,.5,.3,'Ponte de pie arriba',.4],[cjC2,.4,0,'Baja caminando'],[cjD,.5,.05],[cjE,.4],[cjF,.35],[bPie,.4]]),
  rules:[{t:'El pecho llega al suelo',f:(a,x)=>x.q.c<.99||x.q.pel[1]>.3?null:x.c.Sm()[1]<=.25},{t:'Todo el pie arriba del cajón',f:(a,x)=>x.q.c>.45||x.q.pel[1]<1.43?null:x.legs.every(l=>l.A[1]>=.54)},R_.info('Bájate caminando, no saltando')]}));
/* con mancuernas: manos cerradas, mancuerna a lo largo */
const MD=(x,y,z,p)=>({GL:[x,y,z],GR:[-x,y,z],QL:p||[.5,0,-1],QR:p?[-p[0],p[1],p[2]]:[-.5,0,-1]});
const manosD=q=>both(s=>grip(q['G'+L(s)],[0,0,1],[-s,0,0],q['Q'+L(s)]));
const dCuc={pel:[0,.374,-.14],rp:27,lf:10,tf:21,nf:-24,...PFs(.32,.12,{yaw:18}),...MD(.16,.06,.29)},dPla={pel:[0,.5,-.12],rp:70,lf:0,tf:0,nf:-14,...PFs(.2,-1.1,{hl:76,pole:[0,-1,.4]}),...MD(.2,.06,.33)},dVue={pel:[0,.48,-.2],rp:58,lf:4,tf:4,nf:-16,...PFs(.26,-.57,{hl:70,y:.05}),...MD(.19,.06,.32)},dPec={pel:[0,.18,-.06],rp:86,lf:0,tf:0,nf:-22,...PFs(.2,-1.1,{hl:84,pole:[0,-1,.4]}),...MD(.34,.06,.3,[.6,.6,-1])},
 dArr={pel:[0,.915,.03],rp:0,lf:0,tf:0,nf:-4,...PFs(.32,.12,{yaw:18}),...MD(.2,2.025,.05,[.6,-.6,.3])},dMed={pel:[0,.91,0],rp:6,lf:0,tf:0,nf:-10,...PFs(.32,.12,{yaw:18}),...MD(.26,1.2,.36,[1,.4,-.4])},dMus={pel:[0,.82,-.12],rp:34,lf:2,tf:2,nf:-22,...PFs(.32,.12,{yaw:18}),...MD(.17,.64,.43,[.5,0,-1])},dHom={pel:[0,.915,.03],rp:0,lf:0,tf:0,nf:0,...PFs(.32,.12,{yaw:18}),...MD(.21,1.44,.29,[.4,-1,.2])};
const DBS=(q,c,x)=>[...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()];
N11.push(LIB2({id:'devilP',grp:'f',n:'Devil press',sub:'Burpee con mancuernas y arriba en un tirón',P:['gluteo','delt_ant','core'],Sx:['isquios','triceps','pec_med','trapecio'],cam:[0,.95,-.05],dist:5,arms:manosD,eq:DBS,base:dCuc,
  keys:kB([[dCuc,0,.15,'Mancuernas en el suelo, espalda recta',.3],[dVue,.2],[dPla,.22,.05,'Pies atrás'],[dPec,.45,.1,'Pecho entre las mancuernas',.9],[dPla,.4,0,'Empuja'],[dVue,.2],[dCuc,.2,.08,'Pies por fuera de las manos',.6],[dMus,.35,0,'Cadera explosiva',1],[dMed,.22,0,'Pesas pegadas al cuerpo',1],[dArr,.28,.35,'Las dos arriba, brazos estirados',.9],[dHom,.45,0,'Baja con control'],[dMus,.45],[dCuc,.3]]),
  rules:[{t:'Arriba: brazos estirados',f:(a,x)=>x.q.GL[1]<2.02?null:Math.max(a.elbL,a.elbR)<=22},R_.espalda,R_.info('Muy exigente: cuida la espalda baja')]}));
const rem=(s)=>({...dPla,...(s>0?{GL:[.24,.44,-.02],QL:[.3,1,-1]}:{GR:[-.24,.44,-.02],QR:[-.3,1,-1]})});
N11.push(LIB2({id:'manMak',grp:'f',n:'Man maker',sub:'Flexión, dos remos, cargada y press',P:['dorsal','delt_ant','pec_med'],Sx:['core','triceps','gluteo','biceps','cuad'],cam:[0,.95,-.05],dist:5,arms:manosD,eq:DBS,base:dPla,
  keys:kB([[dPla,0,.15,'Plancha sobre las mancuernas',.4],[dPec,.6,.05,'Flexión',.9],[dPla,.5,.1],[rem(1),.5,.12,'Remo con la izquierda',1],[dPla,.45,.05],[rem(-1),.5,.12,'Remo con la derecha',1],[dPla,.45],[dVue,.2],[dCuc,.2,.1,'Pies adelante',.6],[dMus,.4,0,'Cargada a los hombros',.9],[dHom,.45,.1,'',.7],[dArr,.45,.3,'Press arriba',1],[dHom,.45,0,'Baja con control'],[dMus,.45],[dCuc,.3],[dVue,.2],[dPla,.22]]),
  rules:[{t:'Arriba: brazos estirados',f:(a,x)=>x.q.GL[1]<2.02?null:Math.max(a.elbL,a.elbR)<=22},{t:'El codo sube a la espalda en el remo',f:(a,x)=>x.q.c<.99||x.q.pel[1]>.6?null:Math.max(x.arms[0].E[1]-x.arms[0].S[1],x.arms[1].E[1]-x.arms[1].S[1])>=-.1},R_.info('La cadera no gira al remar')]}));
/* gusano */
const gz=(l,r,p)=>({...p,...MQ('L',[.2,.012,l]),...MQ('R',[-.2,.012,r])}),gP=(y,z,rp,hl,nf=0)=>({pel:[0,y,z],rp,nf,...PFs(.1,0,{hl,pole:[0,.1,1]})});
const gMed={...gP(.93,-.06,60,0),lf:8,tf:6,...MQs(.22,.5,.44,ABAJO,[1,0,0],[.4,0,-1],1)},gu=[[gz(.32,.32,{...gP(.9,-.1,105,0),lf:18,tf:14}),'Inclínate y apoya las manos'],[gz(.57,.51,{...gP(.862,.04,104,10),lf:14,tf:12}),'Camina con las manos'],[gz(.87,.97,{...gP(.852,.42,120,40),lf:0,tf:0}),''],[gz(1.32,1.16,{...gP(.71,.76,104,58,-8),lf:0,tf:0}),''],[gz(1.49,1.49,{...gP(.462,.975,72,78,-14),lf:0,tf:0}),'Llega a la plancha']];
N11.push(LIB2({id:'gusano',grp:'v',n:'Gusano (inchworm)',sub:'Camina con las manos hasta la plancha',P:['core','delt_ant'],Sx:['pec_med','triceps'],St:['isquios','gemelos'],cam:[0,.7,.6],dist:4.7,yaw:-1.25,base:{...bPie,...PFs(.1,0,{pole:[0,.1,1]})},
  keys:kB([[{...bPie,...PFs(.1,0,{pole:[0,.1,1]}),lf:0,tf:0},0,.2,'De pie',.2],[gMed,.6],[gu[0][0],.6,.1,gu[0][1]],[gu[1][0],.5,0,gu[1][1]],[gu[2][0],.5],[gu[3][0],.5],[gu[4][0],.5,.4,gu[4][1],1],[gu[3][0],.5,0,'Vuelve caminando'],[gu[2][0],.5],[gu[1][0],.5],[gu[0][0],.5,.1],[gMed,.6],[{...bPie,...PFs(.1,0,{pole:[0,.1,1]}),lf:0,tf:0},.6,0,'Sube vértebra a vértebra',.2]]),
  rules:[{t:'Rodillas casi estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=62},R_.info('Dobla un poco las rodillas si te tiran los isquios')],mob:['cadera','hombro']}));
/* levantada turca: la pesa siempre arriba del hombro */
const tgR=(q,c)=>grip(add(c.S(-1),[0,.645,0]),[1,0,0],[0,0,1],[-.5,0,-1]);
const T1={pel:[0,.125,0],rp:-90,nf:12,nr:-10,...PF('R',-.17,.4,{pole:[-.2,1,.2]}),...PV('L',[.27,.075,.86],[.2,1,.1],[0,.1,-1],[0,1,0]),...MQ('L',[.62,.012,-.2],[1,0,.3],[0,-1,0],[0,.4,-1])},
 T2={...T1,pel:[.02,.165,0],rp:-52,rr:-24,tr:12,lf:10,nf:0,...MQ('L',[.56,.012,-.06],[.4,0,1],[0,-1,0],[.2,-1,-.5])},
 T3={...T2,rp:-22,rr:-20,tr:8,lf:0,...MQ('L',[.62,.012,-.24],[.9,0,-.4],[0,-1,0],[0,.1,-1])},
 T4={...T3,pel:[.05,.3,.04],rp:-26,rr:-28,tl:-10},
 T4b={...T4,pel:[.06,.43,-.02],rp:4,rr:-32,ll:-8,tl:-14,...PV('L',[.24,.12,.22],[0,-.3,1],[0,1,.3],[.3,.3,1]),...MQ('L',[.6,.012,-.12],[1,0,0],[0,-1,0],[.3,0,-1])},
 T5={...T4b,pel:[.05,.515,-.02],rp:26,rr:-30,ll:-14,tl:-24,tr:0,...PV('L',[.2,.13,-.4],[0,-1,-.3],[0,-.3,1],[.1,-1,.6]),...MQ('L',[.54,.012,.08],[1,0,.2],[0,-1,0],[.3,0,-1])},
 T6={...T5,pel:[0,.535,.02],rp:0,rr:0,ll:0,tl:0,nr:0,nf:-6,...PV('L',[.13,.13,-.38],[0,-1,-.3],[0,-.3,1],[0,-1,.6]),...MQ('L',[.36,.9,.05],ABAJO,[-1,0,0],[.6,0,-1],1)},
 T6b={...T6,pel:[0,.76,.24],rp:12,nf:-14,...PF('L',.13,-.12,{hl:52,y:.03}),...MQ('L',[.36,.78,.3],ABAJO,[-1,0,0],[.6,0,-1],1)},
 T7={...T6,pel:[0,.94,.4],...PF('L',.13,.4,{yaw:6}),...PF('R',-.17,.4,{yaw:6}),...MQ('L',[.33,.81,.44],ABAJO,[-1,0,0],[.6,0,-1],1)};
const tg=[[T1,0,.4,'Acostado, pesa arriba, rodilla derecha doblada'],[T2,1,.25,'Sube al codo izquierdo, mira la pesa'],[T3,.8,.25,'Estira el brazo: apoya la mano'],[T4,.7,.25,'Levanta la cadera'],[T4b,.6,0,'Pasa la pierna atrás'],[T5,.6,.25,'Rodilla al suelo'],[T6,.9,.25,'Tronco derecho'],[T6b,.6,0,'Empuja con la pierna de adelante'],[T7,.6,.5,'Ponte de pie. La pesa siempre arriba',1]];
N11.push(LIB2({id:'tguK',grp:'f',n:'Turkish get-up',sub:'Del suelo a de pie con la pesa arriba',P:['core','delt_ant:R','gluteo'],Sx:['triceps:R','cuad','trapecio','delt_lat'],cam:[.05,1,0],dist:5.2,yaw:-.5,base:T1,
  arms:(q,c)=>({L:manos({...q,GR:[0,0,0],HR:[0,0,1],NR:[0,-1,0],QR:[0,0,-1]}).L,R:tgR(q,c)}),
  eq:(q,c,x)=>[...kbH(x.arms[1],[0,-.15,-1],['fore','arm','hand']),FLOOR()],
  keys:kB([...tg,...tg.slice(0,-1).reverse().map(([p,d])=>[p,.55,.05,'Baja por los mismos pasos'])]),
  rules:[{t:'El brazo de la pesa siempre vertical',f:(a,x)=>ang(sub(x.arms[1].W,x.arms[1].S),[0,1,0])<=8},{t:'Codo de la pesa bloqueado',f:a=>a.elbR<=20},R_.info('Aprende sin peso: un zapato sobre el puño sirve')],mob:['hombro','cadera']}));
/* ---------- correr y máquinas de cardio: ciclo parejo, el pie más bajo siempre toca el suelo ---------- */
const TAB=(T,f)=>{f=((f%1)+1)%1;let i=0;while(i<T.length-2&&f>=T[i+1][0])i++;const a=T[i],b=T[i+1],u=ease((f-a[0])/(b[0]-a[0]));return [1,2,3].map(k=>lerp(a[k],b[k],u))};
const TROTE=[[0,30,16,6],[.15,12,38,18],[.36,-14,16,-24],[.5,2,84,-10],[.66,36,104,4],[.82,52,72,6],[.93,42,26,4],[1,30,16,6]];
const PASO=[[0,27,6,2],[.12,18,16,-2],[.32,4,8,9],[.52,-13,10,12],[.62,-4,42,-18],[.75,18,62,2],[.89,30,28,3],[1,27,6,2]];
const ATRAS=[[0,-6,52,-16],[.2,14,50,4],[.45,34,44,2],[.6,46,40,4],[.75,40,78,2],[.9,8,72,-12],[1,-6,52,-16]];
const suelaMin=(l,k=0)=>Math.min(...[[0,-.075,.15],[0,-.075,-.055],[.03,-.075,.1],[-.03,-.075,.1]].map(p=>{const w=L2W(l.ft,p);return w[1]-w[2]*k}));
const CORRE=o=>{const T=o.T||TROTE,A=o.amp||1,k=o.pend||0;return {grp:'v',cam:[0,1,.05],dist:4.4,yaw:-1.15,sup:['foot'],mob:['cadera','rodilla','tobillo'],
  legs:q=>both(s=>{const [h,n,a]=TAB(T,parejo(q.f)+(s>0?0:.5));return {fk:{hf:h*A+(q.rp||0)+(o.dh||0),kn:Math.min(n*(o.ak||A),138),ha:o.ha??1,af:a+(k?Math.atan(k)*DG:0)}}}),
  adjust:(q,c,x)=>{const ls=x.ex.legs(q,c,x),y=Math.min(suelaMin(solveLeg(1,ls.L,c),k),suelaMin(solveLeg(-1,ls.R,c),k)),p=(parejo(q.f)*2)%1,v=o.vuelo?o.vuelo*Math.max(0,Math.sin(Math.PI*(p-.72)/.28))*(p>.72?1:0):0;return [0,v+(o.y0||0)-y,0]},
  arms:q=>both(s=>{const w=-Math.cos((parejo(q.f)+(s>0?0:.5)+.02)*2*Math.PI);return {fk:{sf:(o.bz||4)+(o.br||32)*w,sa:9,el:(o.el||88)+(o.eb||0)*w,tw:-8,pr:60}}}),
  pre:q=>{const w=Math.cos(parejo(q.f)*2*Math.PI);q.ry=-5*w;q.tr=9*w;q.nr=-4*w},
  keys:o.labs.map((l,i)=>i?{q:{f:i,c:1},d:o.d,lab:l}:{q:{f:0,c:1},lab:l}),eq:(q,c,x)=>[...(o.maq?o.maq(q,c,x):pista(q,o)),FLOOR()],...o,base:{pel:[0,.95,0],rp:o.rp??7,nf:-(o.rp??7)*.5,f:0}}};
/* marcas del suelo que pasan hacia atrás: se nota que avanza */
const pista=(q,o={})=>{const L=o.zancada||1.5,P=[];for(let i=-2;i<4;i++){const z=((i-parejo(q.f)*(o.dir||1)*2)%6+6)%6*L/2-L*1.5;if(Math.abs(z)<2.3)for(const s of[-1,1])P.push(cap([s*.42,.004,z-.16],[s*.42,.004,z+.16],.006,'la marca',{sup:['foot'],col:[.5,.55,.62]}))}return P};
const rTr=[{t:'Tronco firme, apenas inclinado',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=22},{t:'Codos cerca de 90°',f:a=>Math.min(a.elbL,a.elbR)>=60&&Math.max(a.elbL,a.elbR)<=125}];
N11.push(CORRE({id:'corre',n:'Carrera',sub:'Paso corto y rápido',P:['cuad','isquios','gemelos'],Sx:['gluteo','flexores','core'],vuelo:.035,d:.72,labs:['Tronco firme, mira al frente','Paso corto y rápido','Cae con el pie bajo la cadera'],rules:[...rTr,R_.info('Unos 170 a 180 pasos por minuto cuidan las rodillas')]}));
N11.push(CORRE({id:'troteS',n:'Trote suave',sub:'Relajado · brazos sueltos a 90°',P:['gemelos','cuad'],Sx:['gluteo','isquios'],amp:.72,ak:.8,rp:5,br:20,el:84,vuelo:.018,d:.86,zancada:1,labs:['Paso corto y relajado','Brazos sueltos, hombros abajo','Debes poder conversar'],rules:[...rTr,R_.info('Si no puedes hablar, baja el ritmo')]}));
N11.push(CORRE({id:'sprintC',n:'Sprint corto',sub:'Rodilla alta · braceo potente',P:['isquios','gluteo','cuad'],Sx:['gemelos','flexores','core'],amp:1.32,ak:1.12,rp:14,br:55,eb:18,vuelo:.05,d:.5,zancada:2.1,dist:4.7,labs:['Calienta bien antes','Rodilla alta y braceo potente','10 a 30 m a máxima velocidad'],rules:[{t:'Rodilla bien alta adelante',f:()=>true},R_.info('Descansa completo entre series')]}));
/* cinta: tubos paralelos forman la banda, con pendiente opcional */
const CINTA=(k=0,vel=1)=>q=>{const y0=.2,P=[],f=(z,x,d=0)=>[x,y0+z*k-d,z];for(let i=-5;i<=5;i++)P.push(cap(f(-.78,i*.05,.036),f(.74,i*.05,.036),.036,'la banda',{sup:['foot'],col:[.1,.1,.12]}));
  for(let i=0;i<6;i++){const z=.72-(((i/6+parejo(q.f)*vel*.5)%1)*1.48);P.push(cap(f(z,-.24,-.002),f(z,.24,-.002),.004,'la banda',{sup:['foot'],col:[.42,.45,.5]}))}
  for(const s of[-1,1])P.push(cap(f(-.85,s*.33,.03),f(.85,s*.33,.03),.045,'la cinta',{col:PAINT}),cap([s*.36,.0,.72],[s*.36,1.12+.7*k,.86],.03,'el poste',{col:PAINT}),cap([s*.36,1.02+.7*k,.84],[s*.36,.98,.3],.02,'la baranda',{col:STEEL,metal:1}));
  P.push(box([0,1.16+.7*k,.9],[.38,.13,.03],'la consola',{col:PAINT}),box([0,1.18+.7*k,.868],[.22,.07,.004],'la pantalla',{col:[.1,.45,.6]}),box([0,.1,.84],[.34,.1,.12],'el motor',{col:PAINT}));return P};
N11.push(CORRE({id:'cintaTr',n:'Trote en cinta',sub:'7 a 9 km/h · sin afirmarte',P:['gemelos','cuad'],Sx:['gluteo','isquios'],amp:.8,ak:.85,rp:5,br:22,vuelo:.02,y0:.2,d:.8,maq:CINTA(0,1),cam:[0,1.1,.15],dist:4.9,labs:['Empieza caminando 1 minuto','Sube a 7 u 8 km/h','Mira al frente, sin afirmarte'],rules:[...rTr,R_.info('Engancha la llave de seguridad a tu ropa')]}));
N11.push(CORRE({id:'cintaInc',n:'Caminata inclinada en cinta',sub:'Inclinación 8 a 12 % · 4,5 a 6 km/h',T:PASO,P:['gluteo','gemelos'],Sx:['isquios','cuad','core'],pend:.11,dh:4,rp:8,br:20,el:70,bz:6,y0:.2,d:1.05,maq:CINTA(.11,.8),cam:[0,1.1,.15],dist:4.9,labs:['Tronco un poco adelante','Pasos largos, empuja con el talón','No te afirmes de las barandas'],rules:[rTr[0],{t:'Siempre un pie en la cinta',f:(a,x)=>Math.min(...x.legs.map(l=>suelaMin(l,.11)))<=.21},R_.info('Quema grasa sin castigar rodillas ni espalda')]}));
/* bicicletas: pedales en círculo */
const PC=[0,.4,.2],PR=.165,pedal=(f,s)=>{const t=(f+(s>0?0:.5))*2*Math.PI;return [s*.14,PC[1]+PR*Math.cos(t),PC[2]+PR*Math.sin(t)]};
const BICI=o=>({grp:'v',cam:[0,.95,.15],dist:4.2,yaw:-1.15,sup:[],mob:['rodilla','cadera'],base:{pel:[0,1.1,-.2],rp:o.rp??16,nf:-10,f:0},
  legs:q=>both(s=>{const p=pedal(parejo(q.f),s),t=(parejo(q.f)+(s>0?0:.5))*2*Math.PI,a=(8-14*Math.cos(t-.6))*D;return {ik:{A:add(p,[0,.092+.1*Math.sin(-a)*-1*.0,-.1]),f:[0,-Math.sin(a)*.6,1],u:nrm(perp([0,1,0],nrm([0,-Math.sin(a)*.6,1]))),pole:[s*.12,.5,1]}}}),
  keys:[0,1,2].map(i=>i?{q:{f:i,c:1},d:o.d||.95,lab:o.labs[i]}:{q:{f:0,c:1},lab:o.labs[0]}),
  eq:(q,c,x)=>{const P=[],f=parejo(q.f);P.push(box([0,.945,-.31],[.085,.03,.07],'el asiento',{sup:['pelvis','thigh'],col:PAD}),cap([0,.95,-.27],[0,.95,-.1],.02,'el asiento',{sup:['pelvis','thigh'],col:PAD}),cap([0,.92,-.24],[0,.12,-.1],.025,'el tubo del asiento',{sup:['thigh'],col:PAINT}),cap([0,.12,-.1],[0,.4,.2],.03,'el cuadro',{col:PAINT}),cap([0,.4,.2],[0,.5,.62],.03,'el cuadro',{col:PAINT}),
      cap([0,.5,.62],[0,1.2,.5],.028,'el cuadro',{col:PAINT}),disc([0,.45,.75],[1,0,0],.3,.03,o.fan?'el ventilador':'el volante',{col:o.fan?[.2,.22,.26]:PLATE}),disc([0,.45,.75],[1,0,0],.07,.045,'el eje',{col:STEEL,metal:1}),box([0,.03,.75],[.28,.03,.05],'la base',{col:PAINT}),box([0,.03,-.35],[.28,.03,.05],'la base',{col:PAINT}),cap([0,.05,-.35],[0,.05,.75],.03,'la base',{col:PAINT}),box([0,1.27,.5],[.1,.07,.02],'la pantalla',{col:[.1,.45,.6]}));
    if(o.fan)for(let i=0;i<8;i++){const t=(i/8+f*1.5)*2*Math.PI,d=[0,Math.cos(t),Math.sin(t)];P.push(cap(add([.034,.45,.75],mS(d,.08)),add([.034,.45,.75],mS(d,.27)),.012,'el ventilador',{col:[.5,.54,.6]}),cap(add([-.034,.45,.75],mS(d,.08)),add([-.034,.45,.75],mS(d,.27)),.012,'el ventilador',{col:[.5,.54,.6]}))}
    for(const s of[-1,1]){const p=pedal(f,s);P.push(cap([s*.06,PC[1],PC[2]],[s*.06,p[1],p[2]],.013,'la biela',{sup:['foot'],col:STEEL,metal:1}),box([s*.14,p[1],p[2]],[.05,.012,.045],'el pedal',{sup:['foot'],col:PAD}))}
    return [...P,...o.manubrio(q,x),FLOOR()]},...o});
N11.push(BICI({id:'biciEst',n:'Bicicleta estática',sub:'Ritmo suave · debes poder conversar',P:['cuad'],Sx:['gluteo','isquios','gemelos'],rp:18,arms:()=>both(s=>grip([s*.2,1.16,.42],[s*.3,0,1],[-s,-.4,0],[s*.6,-1,-.2])),labs:['Rodilla casi estirada abajo','Ritmo suave y parejo','Sube de a poco hasta entrar en calor'],
  manubrio:()=>[-1,1].map(s=>cap([s*.18,1.16,.36],[s*.225,1.16,.51],.015,'el manubrio',{grip:1,col:STEEL,metal:1})).concat([cap([-.225,1.16,.51],[.225,1.16,.51],.015,'el manubrio',{grip:1,col:STEEL,metal:1})]),
  rules:[{t:'Abajo la rodilla queda un poco doblada',f:a=>Math.min(a.kneeL,a.kneeR)>=12},R_.info('El asiento va a la altura de tu cadera')]}));
const mAir=(f,s)=>{const w=Math.sin((f+(s>0?.5:0))*2*Math.PI);return [s*.22,1.24-.02*w*w,.31+.13*w]};
N11.push(BICI({id:'airBike',n:'Assault / Echo bike',sub:'Empuja y tira con brazos y piernas',P:['cuad','gluteo'],Sx:['pec_med','esp_alta','triceps','biceps','isquios'],rp:14,d:.7,fan:1,arms:q=>both(s=>handle(mAir(parejo(q.f),s),[-s,0,0],[s*.6,-1,-.4])),labs:['Agarra las manillas','Empuja con un brazo y tira con el otro','Mientras más rápido, más frena el aire'],
  manubrio:(q)=>[-1,1].flatMap(s=>{const g=mAir(parejo(q.f),s);return [cap(add(g,[0,-.07,.015]),add(g,[0,.07,-.015]),.017,'la manilla',{grip:1,col:PAD}),cap(add(g,[0,-.07,.015]),[s*.22,.5,.5],.016,'la palanca',{grip:1,soft:1,col:STEEL,metal:1}),cap([s*.22,.5,.5],[s*.05,.45,.6],.014,'la palanca',{col:STEEL,metal:1})]}),
  rules:[{t:'Abajo la rodilla queda un poco doblada',f:a=>Math.min(a.kneeL,a.kneeR)>=12},R_.info('Cuenta calorías o watts, no kilómetros')]}));
/* elíptica: pedales en óvalo y manillas que acompañan */
const elP=(f,s)=>{const t=(f+(s>0?0:.5))*2*Math.PI;return [s*.13,.27+.09*Math.sin(t),-.02+.23*Math.cos(t)]},elM=(f,s)=>{const w=Math.cos((f+(s>0?.5:0))*2*Math.PI);return [s*.25,1.28,.4+.14*w]};
N11.push({id:'eliptic',grp:'v',n:'Elíptica',sub:'Espalda recta · empuja y tira',P:['cuad','gluteo'],Sx:['isquios','esp_alta','pec_med','triceps'],cam:[0,1.05,.15],dist:4.6,yaw:-1.15,sup:[],mob:['cadera','rodilla'],base:{pel:[0,1.17,-.02],rp:4,nf:-2,f:0},
  keys:[{q:{f:0,c:1},lab:'Espalda recta, mirada al frente'},{q:{f:1,c:1},d:1.15,lab:'Pasos completos'},{q:{f:2,c:1},d:1.15,lab:'Empuja y tira de las manillas'}],
  legs:q=>both(s=>{const p=elP(parejo(q.f),s),h=(1-(p[2]+.02)/.23)/2;return {ik:{A:add(p,[0,.092+.03*h,-.03]),f:[0,-.2*h,1],u:nrm(perp([0,1,0],nrm([0,-.2*h,1]))),pole:[s*.1,.1,1]}}}),
  arms:q=>both(s=>handle(elM(parejo(q.f),s),[-s,0,0],[s*.5,-1,-.4])),
  eq:q=>{const P=[],f=parejo(q.f);for(const s of[-1,1]){const p=elP(f,s),g=elM(f,s);P.push(box([p[0],p[1]-.003,p[2]+.02],[.07,.018,.17],'el pedal',{sup:['foot'],col:PAD}),cap([p[0]+s*.0,p[1]-.03,p[2]+.18],[s*.13,.42,.78],.018,'el brazo del pedal',{sup:['foot'],col:STEEL,metal:1}),cap([p[0],p[1]-.03,p[2]-.14],[s*.13,.09,-.5],.018,'el riel',{sup:['foot'],col:STEEL,metal:1}),
      cap(add(g,[0,-.08,.01]),add(g,[0,.08,-.01]),.018,'la manilla',{grip:1,col:PAD}),cap(add(g,[0,-.08,.01]),[s*.25,.62,.62],.018,'la palanca',{grip:1,soft:1,col:STEEL,metal:1}),box([s*.2,.03,-.5],[.05,.03,.05],'la base',{col:PAINT}))}
    P.push(disc([0,.45,.85],[1,0,0],.3,.07,'el volante',{col:PLATE}),disc([0,.45,.85],[1,0,0],.08,.085,'el eje',{col:STEEL,metal:1}),cap([-.25,.62,.62],[.25,.62,.62],.02,'el eje',{col:PAINT}),cap([0,.1,.7],[0,1.3,.66],.03,'la columna',{col:PAINT}),box([0,1.36,.66],[.13,.09,.02],'la pantalla',{col:[.1,.45,.6]}),box([0,.03,.8],[.3,.03,.1],'la base',{col:PAINT}));return [...P,FLOOR()]},
  rules:[{t:'Espalda recta',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=10},{t:'Los pies no se despegan del pedal',f:(a,x)=>Math.max(...x.legs.map(l=>l.gap))<=.012},R_.info('Ritmo en que puedas hablar con frases cortas')]});
/* escaladora: los peldaños bajan y uno sube en el lugar */
const ESv=.2,ESh=.26,esF=(f,s)=>{const p=(((f+(s>0?0:.5))%1)+1)%1;if(p<.7)return [1-2*p,0,8*clamp((p-.5)/.2,0,1)];const u=(p-.7)/.3;return [lerp(-.4,1,ease(u)),.19*Math.sin(Math.PI*u),20*Math.sin(Math.PI*u)+8*(1-u)]},esP=s=>[.42+ESv*s,-.06+ESh*s];
N11.push({id:'escalad',grp:'v',n:'Escaladora',sub:'Peldaño completo · tronco erguido',P:['gluteo','cuad'],Sx:['gemelos','isquios','core'],cam:[0,1.15,.05],dist:4.9,yaw:-1.05,sup:[],mob:['cadera','rodilla'],base:{pel:[0,1.292,.0],rp:9,nf:-6,f:0},
  keys:[{q:{f:0,c:1},lab:'Pisa el peldaño completo'},{q:{f:1,c:1},d:1.5,lab:'Empuja con el talón'},{q:{f:2,c:1},d:1.5,lab:'Sin colgarte de las barandas'}],
  legs:q=>both(s=>{const [k,lift,hl]=esF(parejo(q.f),s),p=esP(k);return flatH(s*.1,p[1]-.03,0,hl,p[0]+lift,[s*.12,.2,1])}),
  arms:q=>both(s=>{const w=Math.cos((parejo(q.f)+(s>0?.5:0)-.05)*2*Math.PI);return {fk:{sf:12+24*w,sa:10,el:72,tw:-8,pr:60}}}),
  eq:q=>{const P=[],f=parejo(q.f),n0=((2*f)%1);for(let j=-1;j<=4;j++){const k=j-n0,p=esP(k);P.push(box([0,p[0]-.055,p[1]+.05],[.3,.055,ESh/2+.02],'el peldaño',{sup:['foot'],col:[.24,.26,.3]}),box([0,p[0]-.012,p[1]+.05-ESh/2-.012],[.3,.012,.01],'el peldaño',{sup:['foot'],col:[.75,.55,.12]}))}
    for(const s of[-1,1])P.push(box([s*.36,.32,.25],[.04,.32,.55],'el costado',{col:PAINT}),cap([s*.36,.6,.75],[s*.36,1.75,.75],.03,'el poste',{col:PAINT}),cap([s*.36,1.62,.75],[s*.36,1.42,-.15],.02,'la baranda',{col:STEEL,metal:1}),cap([s*.36,1.42,-.15],[s*.36,.6,-.2],.02,'la baranda',{col:STEEL,metal:1}));
    P.push(box([0,1.85,.78],[.3,.13,.03],'la consola',{col:PAINT}),box([0,1.86,.748],[.18,.07,.004],'la pantalla',{col:[.1,.45,.6]}));return [...P,FLOOR()]},
  rules:[{t:'Tronco erguido',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=15},R_.info('Ritmo constante; baja un nivel si te cuelgas')]});
/* remo ergómetro y skierg */
const rwP=[0,.3,.62];
N11.push({id:'remoErg',grp:'v',n:'Remo ergómetro',sub:'Piernas, cadera y brazos · vuelve al revés',P:['dorsal','cuad','esp_alta'],Sx:['gluteo','isquios','biceps','lumbar'],cam:[0,.6,.25],dist:4.5,yaw:-1.25,sup:[],mob:['rodilla','cadera','codo'],base:{pel:[0,.47,.11],rp:3,lf:9,tf:12,nf:-6,g:[0,.8,.86]},
  keys:[{q:{c:.4},h:.15,lab:'Canillas verticales, brazos estirados'},{q:{pel:[0,.47,-.2],rp:6,lf:6,tf:8,g:[0,.82,.54],c:1},d:.5,lab:'Empuja con las piernas'},{q:{pel:[0,.47,-.25],rp:-14,lf:2,tf:0,g:[0,.84,.26],c:1},d:.25,lab:'Abre la cadera'},{q:{pel:[0,.47,-.25],rp:-20,nf:4,g:[0,.82,-.14],c:1},d:.25,h:.1,lab:'Termina con los brazos al pecho bajo'},{q:{pel:[0,.47,-.25],rp:-12,nf:0,g:[0,.83,.24],c:.5},d:.35,lab:'Vuelve al revés: brazos'},{q:{pel:[0,.47,-.22],rp:8,lf:6,tf:6,nf:-6,g:[0,.8,.52],c:.4},d:.4,lab:'Cadera'},{q:{pel:[0,.47,.11],rp:3,lf:9,tf:12,nf:-6,g:[0,.8,.86],c:.4},d:.75,lab:'Y rodillas'}],
  legs:()=>both(s=>({ik:{A:[s*.1,rwP[1],rwP[2]],f:nrm([0,.62,.78]),u:nrm([0,.78,-.62]),pole:[s*.12,1,.1]}})),
  arms:q=>both(s=>grip([s*.17,q.g[1],q.g[2]],[1,0,0],[0,-.3,-1],[s*.35,-1,-.25])),
  eq:(q,c)=>{const z=c.pelvis.o[2],P=[box([0,.335,z],[.13,.025,.13],'el carro',{sup:['pelvis','thigh'],col:PAD}),cap([0,.26,-.75],[0,.26,.5],.035,'el riel',{col:STEEL,metal:1}),cap([0,0,-.7],[0,.24,-.7],.03,'la pata',{col:PAINT}),box([0,.02,-.7],[.2,.02,.04],'la pata',{col:PAINT}),disc([0,.45,1.15],[1,0,0],.3,.09,'el volante',{col:PLATE}),disc([0,.45,1.15],[1,0,0],.1,.1,'el eje',{col:STEEL,metal:1}),box([0,.05,1.1],[.25,.05,.2],'la base',{col:PAINT}),cap([0,.26,.5],[0,.3,.95],.03,'el riel',{col:PAINT}),
      cap([-.28,q.g[1],q.g[2]],[.28,q.g[1],q.g[2]],.015,'la manilla',{grip:1,col:PAD}),cap(q.g,[0,.72,1.02],.005,'la cadena',{cable:1,col:STEEL}),cap([0,.7,1.1],[0,1.05,.95],.018,'el soporte',{col:PAINT}),box([0,1.1,.93],[.1,.07,.015],'la pantalla',{col:[.1,.45,.6]})];
    for(const s of[-1,1])P.push(cap([s*.1,.175,.645],[s*.1,.31,.812],.035,'el apoyapiés',{sup:['foot'],col:PAINT}));return [...P,FLOOR()]},
  rules:[{t:'Espalda firme, sin redondear',f:a=>Math.abs(a.lf)<=10},{t:'Los brazos tiran al final',f:(a,x)=>x.q.g[2]<.4?null:Math.max(a.elbL,a.elbR)<=60},R_.info('Ritmo de 20 a 28 remadas por minuto')]});
N11.push({id:'skiE',grp:'v',n:'SkiErg',sub:'Tira hacia abajo doblando la cadera',P:['dorsal','core','triceps'],Sx:['gluteo','esp_alta','isquios'],cam:[0,1.1,.2],dist:4.8,yaw:-1.15,sup:['foot'],mob:['cadera','hombro'],base:{pel:[0,.95,-.05],rp:2,nf:-4,g:[.15,1.93,.3]},
  keys:[{q:{c:.4},h:.15,lab:'De pie, brazos arriba'},{q:{pel:[0,.93,-.1],rp:22,nf:-10,g:[.17,1.38,.5],c:1},d:.35,lab:'Tira doblando la cadera'},{q:{pel:[0,.86,-.16],rp:46,tf:8,nf:-10,g:[.2,.74,.18],c:1},d:.35,h:.08,lab:'Manos hasta los muslos'},{q:{pel:[0,.92,-.1],rp:22,tf:2,nf:-8,g:[.18,1.3,.52],c:.4},d:.5,lab:'Vuelve arriba relajado'},{q:{pel:[0,.95,-.05],rp:2,tf:0,nf:-4,g:[.15,1.93,.3],c:.4},d:.45}],
  legs:()=>both(s=>flat(s*.14,-.04,s*6,0,[s*.25,.1,1])),arms:q=>both(s=>handle([s*q.g[0],q.g[1],q.g[2]],[-s,0,0],[s*.7,-.5,-.6])),
  eq:(q,c,x)=>{const P=[box([0,1.1,.95],[.12,1.1,.06],'la torre',{col:PAINT}),disc([0,1.75,.86],[0,0,1],.24,.05,'el volante',{col:PLATE}),disc([0,1.75,.8],[0,0,1],.07,.03,'el eje',{col:STEEL,metal:1}),box([0,2.24,.8],[.2,.03,.2],'el brazo de poleas',{col:PAINT}),box([0,1.36,.875],[.1,.07,.015],'la pantalla',{col:[.1,.45,.6]}),box([0,.02,.55],[.35,.02,.55],'la plataforma',{sup:['foot'],col:PAINT})];
    x.arms.forEach(r=>{const G=pal(r);P.push(cap(add(G,mS(r.hf.x,-.05)),add(G,mS(r.hf.x,.05)),.015,'la manilla',{grip:1,col:PAD}),cap(G,[r.s*.15,2.2,.66],.005,'la cuerda',{cable:1,soft:1,col:ROPE}))});return [...P,FLOOR()]},
  rules:[{t:'Dobla la cadera, no solo los brazos',f:(a,x)=>x.q.g[1]>.8?null:Math.min(a.hipFL,a.hipFR)>=40},R_.info('Brazos casi estirados al final del tirón')]});
/* ---------- saltos ---------- */
const SAL2=o=>SAL({legs:q=>both(s=>{const k=L(s),hl=q['hl'+k]??q.hl,r=flat((q.fx||0)+s*(o.ft??.13),(q['fz'+k]??q.fz)||0,s*(o.yaw2??8),hl,[s*.3,.1,1]);r.ik.A=add(r.ik.A,[0,(q['fh'+k]??q.fh)||0,0]);return r}),...o});
const Z2={fz:0,fh:0,fx:0,hl:0,nf:0};
N11.push(SAL2({id:'pogoS',n:'Saltos pogo',sub:'Cortos y rígidos de tobillo',P:['gemelos'],Sx:['cuad','core'],ft:.09,dist:3.9,
  keys:[{q:{...Z2,pel:[0,.945,0],rp:2,sf:2,el:70,hl:8,c:.6},h:.02,lab:'Rodillas casi rectas, tobillos firmes'},{q:{...Z2,pel:[0,1.01,0],rp:1,sf:12,el:72,hl:36,c:1},d:.13},{q:{...Z2,pel:[0,1.125,0],rp:1,sf:20,el:74,hl:38,fh:.11,c:.7},d:.17,lab:'Rebota como un resorte'},{q:{...Z2,pel:[0,1.01,0],rp:1,sf:12,el:72,hl:36,c:.8},d:.17},{q:{...Z2,pel:[0,.945,0],rp:2,sf:2,el:70,hl:8,c:.6},d:.11}],
  rules:[{t:'Rodillas casi rectas: salta el tobillo',f:a=>Math.max(a.kneeL,a.kneeR)<=35},R_.info('Mínimo contacto con el suelo, en la punta del pie')]}));
N11.push(SAL2({id:'saltoLat',n:'Saltos laterales sobre una línea',sub:'Pies juntos · de un lado al otro',P:['gemelos','cuad'],Sx:['gluteo','core'],ft:.07,dist:4,yaw:-.35,
  keys:[[-1,0],[0,1],[1,0],[0,1],[-1,0]].map(([k,j],i)=>({q:{...Z2,fx:.2*k,pel:[.13*k,lerp(.89,1.04,j),lerp(-.05,-.02,j)],rp:lerp(12,6,j),rr:-4*k,nf:-6,sf:lerp(6,16,j),el:72,hl:lerp(12,34,j),fh:.13*j,c:lerp(1,.7,j)},d:i?.2:0,h:j?0:.04,lab:j?'':['Pies juntos al lado de la línea','','Salta al otro lado, rápido','',''][i]})),
  eq:()=>[box([0,.004,0],[.02,.004,.6],'la línea',{sup:['foot'],col:[.85,.62,.12]}),FLOOR()],rules:[{t:'Pies siempre juntos',f:(a,x)=>Math.abs(x.legs[0].A[0]-x.legs[1].A[0])<=.2},R_.info('Contactos cortos, rodillas suaves')]}));
/* vallas: el cuerpo salta en el lugar y las vallas pasan por debajo */
N11.push(SAL2({id:'vallas',n:'Saltos de valla',sub:'Pies juntos · salta y rebota',P:['gemelos','cuad','gluteo'],Sx:['isquios','core'],ft:.09,dist:4.8,yaw:-1.05,cam:[0,.95,.1],
  keys:[{q:{...Z2,v:0,pel:[0,.8,-.1],rp:24,nf:-14,sf:-24,el:40,hl:10,c:1},h:0,lab:'Rebota al tocar el suelo'},{q:{...Z2,v:.18,pel:[0,1.0,.02],rp:8,nf:-4,sf:40,el:50,hl:44,fz:-.08,c:1},d:.16},{q:{...Z2,v:.5,pel:[0,1.24,.05],rp:22,nf:-10,sf:80,el:50,hl:14,fh:.6,fz:.12,c:.8},d:.24,lab:'Rodillas arriba sobre la valla'},{q:{...Z2,v:.84,pel:[0,1.0,0],rp:14,nf:-8,sf:24,el:46,hl:26,fz:.05,c:.7},d:.24},{q:{...Z2,v:1,pel:[0,.8,-.1],rp:24,nf:-14,sf:-24,el:40,hl:10,c:1},d:.16}],
  eq:q=>[...[-1,0,1,2].flatMap(i=>{const z=(i+.5-q.v)*1.25;return [cap([-.4,.34,z],[.4,.34,z],.014,'la valla',{col:[.85,.45,.1]}),...[-1,1].flatMap(s=>[cap([s*.4,0,z],[s*.4,.34,z],.013,'la valla',{col:PAINT}),cap([s*.4,.012,z],[s*.4,.012,z-.22],.012,'la valla',{col:PAINT})])]}),FLOOR()],
  rules:[{t:'Pies juntos en todo momento',f:(a,x)=>Math.abs(x.legs[0].A[2]-x.legs[1].A[2])<=.03},R_.info('Contacto corto con el suelo; baja la valla si te cansas')]}));
const vuelve=(z1,z0)=>[{q:{...Z2,pel:[0,.95,z1-.02],rp:2,sf:4,el:14,fz:z1,c:.3},d:.5,h:.15,lab:'Estabiliza'},{q:{...Z2,pel:[0,.925,lerp(z1,z0,.5)],rp:0,sf:6,el:20,fzL:lerp(z1,z0,.68),fzR:lerp(z1,z0,.32),hlL:4,hlR:16,c:.2},d:.6,lab:'Vuelve caminando'},{q:{...Z2,pel:[0,.95,z0],rp:2,sf:6,el:14,fz:z0,fzL:z0,fzR:z0,hlL:0,hlR:0,c:.2},d:.6}];
const llano=o=>o.map(k=>({...k,q:{fzL:k.q.fzL??k.q.fz,fzR:k.q.fzR??k.q.fz,hlL:k.q.hlL??k.q.hl,hlR:k.q.hlR??k.q.hl,fhL:k.q.fhL??k.q.fh,fhR:k.q.fhR??k.q.fh,...k.q}}));
N11.push(SAL2({id:'saltoLargo',n:'Salto largo',sub:'Cadera atrás y salta lejos',P:['gluteo','cuad'],Sx:['isquios','gemelos','core'],dist:5.6,yaw:-1.3,cam:[0,.85,0],
  keys:llano([{q:{...Z2,pel:[0,.95,-.8],rp:2,sf:6,el:14,fz:-.8,c:.2},h:.2,lab:'Pies al ancho de caderas'},{q:{...Z2,pel:[0,.68,-.95],rp:44,nf:-18,sf:-42,el:10,fz:-.8,c:1},d:.45,lab:'Cadera y brazos atrás'},{q:{...Z2,pel:[0,.93,-.5],rp:30,nf:-16,sf:110,el:16,fz:-.8,hl:46,c:1},d:.24,lab:'Salta lejos con los brazos'},{q:{...Z2,pel:[0,1.12,.05],rp:22,nf:-10,sf:120,el:16,fz:-.12,fh:.42,hl:26,c:.8},d:.24},{q:{...Z2,pel:[0,.84,.55],rp:36,nf:-14,sf:70,el:20,fz:.78,fh:.03,hl:-12,c:.8},d:.22},{q:{...Z2,pel:[0,.6,.62],rp:42,nf:-20,sf:50,el:20,fz:.8,c:1},d:.18,h:.12,lab:'Aterriza amortiguando'},...vuelve(.8,-.8)]),
  rules:[{t:'Aterriza con las rodillas dobladas',f:()=>true},R_.info('Cae con todo el pie y sin que las rodillas se junten')]}));
N11.push(SAL2({id:'saltoProf',n:'Salto de profundidad',sub:'Déjate caer del cajón y rebota',P:['gemelos','cuad','gluteo'],Sx:['core','isquios'],dist:5.4,yaw:-1.35,cam:[0,1.1,-.1],eq:()=>[cajon([0,.2,-.62],[.32,.2,.26]),FLOOR()],
  keys:llano([{q:{...Z2,pel:[0,1.35,-.62],rp:2,sf:6,el:14,fz:-.68,fh:.4,c:.2},h:.3,lab:'De pie en el cajón'},{q:{...Z2,pel:[0,1.33,-.42],rp:4,nf:-8,sf:14,el:20,fzL:-.2,fhL:.42,hlL:-6,fzR:-.66,fhR:.4,hlR:14,c:.4},d:.45,lab:'Da un paso: déjate caer, no saltes'},{q:{...Z2,pel:[0,1.25,-.2],rp:4,nf:-8,sf:4,el:20,fzL:-.06,fhL:.34,hlL:10,fzR:-.24,fhR:.44,hlR:20,c:.5},d:.2},{q:{...Z2,pel:[0,1.12,.02],rp:4,nf:-8,sf:-10,el:20,fz:.04,fzL:.04,fzR:.02,fhL:.16,fhR:.18,hlL:24,hlR:24,c:.6},d:.14},{q:{...Z2,pel:[0,.74,-.02],rp:32,nf:-14,sf:-36,el:16,fz:.08,fzL:.08,fzR:.08,fhL:0,fhR:0,hlL:6,hlR:6,c:1},d:.2,lab:'Apenas toques, explota hacia arriba'},{q:{...Z2,pel:[0,1.03,.06],rp:0,sf:140,el:14,fz:.08,fzL:.08,fzR:.08,hl:42,hlL:42,hlR:42,c:1},d:.17},{q:{...Z2,pel:[0,1.38,.08],rp:-2,sf:170,el:6,fz:.08,fzL:.08,fzR:.08,fhL:.35,fhR:.35,hlL:42,hlR:42,c:.7},d:.28,lab:'Lo más alto posible'},{q:{...Z2,pel:[0,1.0,.08],rp:4,sf:60,el:20,fzL:.08,fzR:.08,fhL:0,fhR:0,hlL:34,hlR:34,c:.6},d:.27},{q:{...Z2,pel:[0,.72,-.02],rp:30,nf:-14,sf:20,el:20,fzL:.08,fzR:.08,hlL:0,hlR:0,c:1},d:.2,h:.12,lab:'Aterriza suave'},{q:{...Z2,pel:[0,.95,.06],rp:2,sf:4,el:14,fzL:.08,fzR:.08,hlL:0,hlR:0,c:.3},d:.5},{q:{...Z2,pel:[0,1.02,-.06],rp:10,sf:14,el:20,fzL:.06,fzR:.5,fhR:.5,hlL:0,hlR:0,c:.2},d:.01}].slice(0,-1)),
  rules:[{t:'Rodillas en la línea del pie',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0]-l.A[0])<=.16)},R_.info('Pocas repeticiones, máxima calidad. Sube al cajón caminando')]}));
N11.push(SAL2({id:'aterriza',grp:'k',n:'Aterrizaje de salto suave',sub:'Salto pequeño · cae sin ruido',P:['cuad','gluteo'],Sx:['gemelos'],dist:4,
  keys:[{q:{...Z2,pel:[0,.95,0],rp:2,sf:4,el:14,c:.2},h:.25,lab:'Pies al ancho de caderas'},{q:{...Z2,pel:[0,.82,-.08],rp:20,nf:-10,sf:-16,el:14,c:.8},d:.5},{q:{...Z2,pel:[0,1.02,0],rp:2,hl:38,sf:30,el:20,c:1},d:.22,lab:'Salto pequeño en el lugar'},{q:{...Z2,pel:[0,1.1,0],rp:2,hl:40,fh:.09,sf:36,el:22,c:.6},d:.18},{q:{...Z2,pel:[0,.99,0],rp:4,hl:32,sf:36,el:22,c:.6},d:.18,lab:'Cae en las puntas…'},{q:{...Z2,pel:[0,.68,-.14],rp:34,nf:-16,sf:62,el:16,c:1},d:.5,h:.9,lab:'…y baja a media sentadilla, sin ruido'},{q:{...Z2,pel:[0,.95,0],rp:2,sf:4,el:14,c:.2},d:.8}],
  rules:[{t:'Rodillas sobre los pies, sin juntarse',f:(a,x)=>x.legs.every(l=>l.s*(l.K[0]-l.A[0])>=-.03)},R_.info('Solo si caminar y trotar ya no duelen')]}));
/* a un pie */
const PATI=(k,j)=>({pel:[.3*k,lerp(.74,.98,j),lerp(-.08,0,j)],rp:lerp(30,12,j),rr:-6*k,nf:-14,c:lerp(1,.6,j)});
N11.push(SAL({id:'patinador',n:'Saltos laterales de patinador',sub:'Salta de lado a un pie y frena',P:['gluteo','cuad'],Sx:['aductores','gemelos','core'],dist:4.9,yaw:-.25,cam:[0,.85,0],
  keys:[{q:{k:1,j:0,...PATI(1,0)},h:.35,lab:'En el pie izquierdo, cadera atrás'},{q:{k:0,j:1,...PATI(0,1)},d:.32,lab:'Empuja y salta de lado'},{q:{k:-1,j:0,...PATI(-1,0)},d:.32,h:.4,lab:'Cae en el derecho y frena estable'},{q:{k:0,j:1,...PATI(0,1)},d:.32},{q:{k:1,j:0,...PATI(1,0)},d:.32,h:.05}],
  legs:q=>{const u=(q.k+1)/2,P=(s,on)=>{const plant=flat(s*.42,0,s*6,lerp(34,0,on),[s*.2,.1,1]).ik,lib={A:[-s*.36,.26,-.34],f:nrm([-s*.3,-.7,.6]),u:nrm([0,.6,.7]),pole:[s*.3,-.2,1]},t=ease(clamp(on*1.6-.3,0,1));return {ik:{A:add(mixv(lib.A,plant.A,t),[0,.16*4*t*(1-t)*.5,0]),f:nrm(mixv(lib.f,plant.f,t)),u:nrm(mixv(lib.u,plant.u,t)),pole:mixv(lib.pole,plant.pole,t)}}};return {L:P(1,u),R:P(-1,1-u)}},
  arms:q=>both(s=>({fk:{sf:10-42*q.k*s,sa:12,el:60,pr:70}})),
  rules:[{t:'Rodilla en línea con el pie al frenar',f:(a,x)=>Math.abs(x.q.k)<.99?null:Math.abs(x.legs[x.q.k>0?0:1].K[0]-x.legs[x.q.k>0?0:1].A[0])<=.14},R_.info('Clave para los cambios de dirección')]}));
N11.push(SAL2({id:'cajonUno',n:'Salto al cajón a una pierna',sub:'Cajón bajo · mismo pie',P:['cuad:R','gluteo:R','gemelos:R'],Sx:['core','isquios:R'],dist:4.8,yaw:-1.3,cam:[0,.95,.3],ft:.05,eq:()=>[cajon([0,.13,.8],[.32,.13,.25]),FLOOR()],
  legs:q=>({R:(()=>{const r=flat(-.05,q.fz||0,-4,q.hl,[-.1,.1,1]);r.ik.A=add(r.ik.A,[0,q.fh,0]);return r})(),L:{fk:{hf:q.lh,kn:q.lk,ha:3,af:-8}}}),
  keys:[{q:{...Z2,pel:[-.02,.93,0],rp:4,sf:8,el:60,lh:30,lk:70,c:.3},h:.35,lab:'De pie en una pierna, cajón bajo'},{q:{...Z2,pel:[-.02,.76,-.1],rp:28,nf:-14,sf:-24,el:40,lh:36,lk:80,c:1},d:.45,lab:'Baja un poco y carga'},{q:{...Z2,pel:[-.02,1.0,.1],rp:8,hl:42,sf:50,el:50,lh:62,lk:80,c:1},d:.22,lab:'Despega con el mismo pie'},{q:{...Z2,pel:[-.02,1.2,.36],rp:12,hl:14,fh:.42,fz:.34,sf:70,el:50,lh:62,lk:84,c:.7},d:.22},{q:{...Z2,pel:[-.02,.98,.62],rp:28,nf:-14,fh:.26,fz:.7,sf:40,el:50,lh:40,lk:80,c:1},d:.22,h:.2,lab:'Aterriza suave en el mismo pie'},{q:{...Z2,pel:[-.02,1.19,.7],rp:3,fh:.26,fz:.7,sf:8,el:50,lh:30,lk:70,c:.4},d:.5,h:.3,lab:'Estabiliza y ponte derecho'},{q:{...Z2,pel:[-.02,1.12,.36],rp:8,fh:.34,fz:.32,hl:20,sf:14,el:50,lh:40,lk:80,c:.2},d:.35,lab:'Baja con cuidado'},{q:{...Z2,pel:[-.02,.93,0],rp:4,sf:8,el:60,lh:30,lk:70,c:.3},d:.35}],
  rules:[{t:'Rodilla sobre el pie, sin irse adentro',f:(a,x)=>Math.abs(x.legs[1].K[0]-x.legs[1].A[0])<=.1},R_.info('Cambia de pierna en cada serie')]}));
N11.push(clone('kBulgara',{id:'bulSalto',grp:'v',n:'Búlgara con salto',sub:'Pie de atrás en el banco · despega el de adelante',P:['cuad:R','gluteo:R'],Sx:['gemelos:R','isquios:R','core'],
  keys:[{q:{u:.35,j:0,c:.3},h:.25,lab:'Posición búlgara, peso adelante'},{q:{u:1,j:0,c:1},d:.9,h:.05,lab:'Baja controlado'},{q:{u:0,j:.5,c:1},d:.3,lab:'Empuja explosivo'},{q:{u:-.05,j:1,c:.8},d:.16,lab:'El pie de adelante despega'},{q:{u:0,j:.5,c:.7},d:.16},{q:{u:.55,j:0,c:1},d:.25,lab:'Aterriza suave'},{q:{u:.35,j:0,c:.3},d:.4}],
  pre:q=>{const e=clamp(ease(clamp(q.u,0,1)),0,1),J=Math.max(0,q.j-.5)*2;q.pel=[-.02,lerp(.89,.56,e)+.1*J,lerp(.24,.1,e)];q.rp=lerp(10,20,e);q.nf=-q.rp*.7;q.J=J},
  legs:(q,c,x)=>{const b=BY('kBulgara').legs(q,c,x);const r=flat(-.11,.5,-4,34*clamp(q.j*2,0,1),[0,.1,1]);r.ik.A=add(r.ik.A,[0,.1*q.J,0]);return {L:b.L,R:r}},
  arms:q=>both(s=>({fk:{sf:lerp(-22,46,clamp(q.j*1.4,0,1)),sa:10,el:46,pr:70}})),
  rules:[{t:'Rodilla de adelante alineada con el pie',f:(a,x)=>Math.abs(x.legs[1].K[0]-x.legs[1].A[0])<=.08},R_.info('Aterriza suave y repite sin perder el equilibrio')]}));
N11.push(clone('trapBarM',{id:'trapSalto',grp:'v',n:'Salto con barra hexagonal',sub:'Carga liviana · salta explosivo',P:['cuad','gluteo','gemelos'],Sx:['isquios','trapecio','core'],dist:4.3,
  keys:[{q:{b:1,j:0,h:0,rp:0,tf:0,nf:0,c:.3},h:.25,lab:'De pie dentro de la barra, carga liviana'},{q:{b:.5,j:0,h:0,rp:28,tf:3,nf:-14,c:1},d:.6,lab:'Baja un cuarto, espalda firme'},{q:{b:1,j:.06,h:1,rp:0,tf:0,nf:0,c:1},d:.25,lab:'Salta explosivo'},{q:{b:1,j:.2,h:1,rp:0,c:.8},d:.18},{q:{b:1,j:.05,h:.9,rp:2,c:.7},d:.18},{q:{b:.62,j:0,h:0,rp:22,tf:2,nf:-10,c:1},d:.25,h:.1,lab:'Aterriza suave'},{q:{b:1,j:0,h:0,rp:0,tf:0,nf:0,c:.3},d:.5}],
  adjust:(q,c,x)=>{const y=lerp(.3,.8,q.b)+q.j,bar=[0,y,.0];x.bar=bar;const off=lerp(.03,-.1,q.b),drop=Math.sqrt((UA+FA-.002)**2-.08**2-off**2);return sub([0,bar[1]+HL+drop,bar[2]+PO+off],c.Sm())},
  legs:q=>both(s=>{const r=flat(s*.12,.02,s*8,40*q.h,[s*.3,0,1]);r.ik.A=add(r.ik.A,[0,Math.max(0,q.j-.04),0]);return r}),
  rules:[R_.espalda,{t:'Brazos largos',f:a=>Math.max(a.elbL,a.elbR)<=25},R_.info('Usa 20 a 30 % de tu peso muerto')]}));
/* ---------- cuerda ---------- */
const CUERDA=(x,th,H=.955)=>{const g=x.arms.map(pal),m=mid(g[0],g[1]),w=len(sub(g[0],g[1]))/2+.05,P=[],R=m[1]-.012;let p=null;for(let i=0;i<=22;i++){const a=-1+i/11,r=R*Math.pow(Math.max(0,1-Math.pow(Math.abs(a),3.2)),.62),k=add(m,[-a*w,-Math.cos(th)*r*(Math.cos(th)<0?1.13:1),-Math.sin(th)*r]);if(p)P.push(cap(p,k,.007,'la cuerda',{grip:1,soft:1,cable:1,sup:['foot'],col:[.95,.5,.12]}));p=k}
  x.arms.forEach(r=>P.push(cap(L2W(r.hf,[-.03,-.078,.02]),L2W(r.hf,[.09,-.078,.02]),.014,'el mango',{grip:1,soft:1,col:PAD})));return P};
const CDA=o=>({grp:'v',P:['gemelos'],Sx:['cuad','antebrazo','core'],cam:[0,1.02,0],dist:4.6,yaw:-.75,sup:['foot'],mob:['tobillo','rodilla'],
  legs:q=>both(s=>{const j=o.alt(parejo(q.f)),r=flat(s*.075,0,s*5,lerp(12,40,clamp(j/.05,0,1)),[s*.15,.1,1]);r.ik.A=add(r.ik.A,[0,j,0]);return r}),
  pre:q=>{const j=o.alt(parejo(q.f));q.pel=[0,.915+.055*clamp(j/.05,0,1)+j,-.01]},
  arms:(q,c)=>both(s=>{const w=(parejo(q.f)*(o.vueltas||1))*2*Math.PI;return handle(add(L2W(c.pelvis,[s*.3,-.04,.13]),[0,.018*Math.cos(w),.018*Math.sin(w)]),nrm([-s*.3,-.9,.2]),[s*.4,-.2,-1])}),
  keys:[0,1,2].map(i=>i?{q:{f:i*o.rep,c:1},d:o.d*o.rep,lab:o.labs[i]}:{q:{f:0,c:1},lab:o.labs[0]}),eq:(q,c,x)=>[...CUERDA(x,o.giro(parejo(q.f))),FLOOR()],
  rules:[{t:'Codos pegados al cuerpo',f:a=>Math.max(a.shL,a.shR)<=45},derecho(8),R_.info(o.info)],...o,base:{pel:[0,.95,0],rp:3,nf:-2,f:0}});
N11.push(CDA({id:'cuerdaS',n:'Saltos simples de cuerda',sub:'Saltos bajos en la punta de los pies',rep:3,d:.5,alt:f=>{const p=(f%1);return Math.max(0,.07*Math.cos((p<.5?p:p-1)*2*Math.PI*1.0)-.018)},giro:f=>f*2*Math.PI,labs:['Codos pegados','Giran las muñecas, no los brazos','Saltos bajos y relajados'],info:'La cuerda llega a tus axilas si la pisas al medio'}));
N11.push(CDA({id:'cuerdaD',n:'Double unders',sub:'La cuerda pasa 2 veces por salto',rep:3,d:.72,vueltas:2,P:['gemelos','antebrazo'],Sx:['cuad','core','delt_lat'],alt:f=>{const p=(f%1),u=(p-.18)/.64;return u>0&&u<1?.2*4*u*(1-u):0},giro:f=>{const n=Math.floor(f+1e-9),p=f-n;return (n*2+(p<.32?-.5*(.32-p)/.32:p<.68?(p-.32)/.36:1+.5*(p-.68)/.32))*2*Math.PI},labs:['Salta un poco más alto','Muñecas muy rápidas','Cuerpo recto, sin patear atrás'],info:'Domina antes 50 saltos simples seguidos'}));
/* ---------- kettlebell y mancuerna a una mano ---------- */
const KU=o=>({grp:'f',cam:[0,1.05,.05],dist:4.6,yaw:-.95,sup:['foot'],mob:['cadera','hombro'],base:{kd:[0,-1,0],po:[-.5,.1,-1],...(o.b0||{})},legs:()=>both(s=>flat(s*.25,.02,s*20,0,[s*.7,0,1])),
  arms:(q,c)=>({R:grip(q.g,nrm(q.ax||[1,0,0]),q.n,q.po),L:{fk:{sf:q.lf2??0,sa:q.la??26,el:18,pr:60}}}),
  eq:(q,c,x)=>[...(o.db?dumbbell(x.arms[1].hf):kbH(x.arms[1],q.kd,['fore','arm','hand','thorax','thigh','pelvis'])),FLOOR()],...o});
const kS0={pel:[0,.87,-.17],rp:58,tr:0,nf:-22,g:[0,.62,-.1],kd:[0,-.45,-.9],n:[0,.4,-1],po:[-.5,.2,-1],ax:[1,0,.0],lf2:-30,la:22,c:.5},kS1={pel:[0,.95,0],rp:0,tr:0,nf:-2,g:[-.1,1.02,.42],kd:[0,-.35,1],n:[0,-1,.1],po:[-.6,.5,-1],ax:[1,0,0],lf2:-14,la:28,c:1},kDe={pel:[0,.945,0],rp:2,tr:0,nf:0,g:[-.07,.8,.2],kd:[0,-1,0],n:[0,0,-1],po:[-.4,0,-1],ax:[1,0,0],lf2:0,la:16,c:.2};
N11.push(KU({id:'kbCarga',n:'Cargada con kettlebell',sub:'Del balanceo al rack · sin golpear la muñeca',P:['gluteo','isquios','trapecio'],Sx:['biceps:R','core','antebrazo:R'],dist:4.3,b0:kDe,
  keys:kB([[kDe,0,.25,'De pie, kettlebell colgando'],[kS0,.6,.05,'Balanceo corto entre las piernas'],[{...kS1,g:[-.06,1.0,.37],po:[-.5,-.2,-1]},.35,0,'Extiende la cadera, pesa pegada',1],[{...kS1,g:[-.2,1.24,.24],kd:[-.5,.3,1],n:[.3,-.8,-.3],po:[-.4,-1,.1],ax:[.8,0,.5],c:1},.18],[{...kS1,g:[-.16,1.36,.2],kd:[-1,-.35,.15],n:[1,-.2,-.2],po:[-.35,-1,.3],ax:[.35,.1,1],la:22,c:.9},.18,.6,'Queda suave en el antebrazo, codo pegado'],[{...kS1,g:[-.18,1.16,.3],kd:[-.3,-.4,1],n:[.2,-1,-.1],po:[-.5,-.4,-.6],ax:[.9,0,.3],c:.5},.3,0,'Baja con control'],[{...kS1,g:[-.1,.85,.3],po:[-.5,.2,-1],c:.4},.25],[kS0,.35]]).concat([{q:{...kDe,c:.2},d:.6}]),
  rules:[R_.espalda,{t:'En el rack: codo abajo, junto al cuerpo',f:(a,x)=>x.q.g[1]<1.35?null:x.arms[1].E[1]<=x.arms[1].S[1]-.2},R_.info('Mano relajada para que la pesa gire')]}));
const arribaK={...kS1,g:[-.21,2.055,-.01],kd:[-.12,-.25,-1],n:[0,0,1],po:[-.7,-.3,.3],ax:[1,0,0],la:26,c:.9};
N11.push(KU({id:'kbArranque',n:'Arranque con kettlebell',sub:'Balanceo y arriba en un tirón',P:['gluteo','isquios','delt_ant:R'],Sx:['trapecio','core','antebrazo:R','triceps:R'],b0:kDe,
  keys:kB([[kDe,0,.25,'De pie, kettlebell colgando'],[kS0,.6,.05,'Balanceo entre las piernas'],[kS1,.38,0,'Cadera explosiva',1],[{...kS1,g:[-.19,1.5,.36],kd:[0,.55,.85],n:[0,-.7,.7],po:[-1,.2,-.4]},.2,0,'Codo atrás, pesa cerca',1],[{...arribaK,g:[-.2,1.86,.16],kd:[0,1,-.1],n:[0,-.3,1]},.16],[arribaK,.16,.6,'Brazo estirado, la pesa atrás de la muñeca'],[{...arribaK,g:[-.2,1.84,.2],kd:[0,1,.3],n:[0,-.4,1],c:.5},.25,0,'Deja caer cerca del cuerpo'],[{...kS1,g:[-.18,1.45,.4],kd:[0,.3,1],n:[0,-.8,.6],po:[-1,.2,-.4],c:.5},.18],[{...kS1,c:.5},.2],[kS0,.38],[kDe,.6]]),
  rules:[R_.espalda,{t:'Arriba: brazo estirado',f:(a,x)=>x.q.g[1]<2.053?null:a.elbR<=32},R_.info('Mano relajada para que la pesa no golpee')]}));
const dbA=[1,0,0],dS={pel:[0,.49,-.17],rp:38,tf:10,tr:-6,nf:-24,g:[-.04,.215,.2],n:[0,0,-1],po:[-.4,.1,-1],lf2:20,la:26,c:.3};
N11.push(KU({id:'dbArranque',n:'Snatch con mancuerna alterno',sub:'Del suelo a arriba en un tirón · cambia de mano',P:['gluteo','isquios','delt_ant:R'],Sx:['cuad','trapecio','core','triceps:R'],db:1,cam:[0,1,.05],b0:{ax:dbA,...dS},
  legs:q=>both(s=>flat(s*.23,.02,s*20,q.hl||0,[s*.6,0,1])),
  keys:kB([[{...dS,hl:0},0,.25,'Mancuerna entre los pies, espalda recta'],[{...dS,pel:[0,.8,-.14],rp:38,g:[-.08,.62,.24],hl:0},.4,0,'Empuja el suelo'],[{pel:[0,.97,0],rp:0,tf:0,tr:0,nf:-4,g:[-.14,1.05,.24],n:[0,-.2,-1],po:[-1,.4,-.5],hl:26,la:30},.25,0,'Cadera explosiva',1],[{pel:[0,.95,0],g:[-.17,1.5,.26],n:[0,-1,.2],po:[-1,.1,-.2],hl:14},.16,0,'Codo alto, pesa cerca',1],[{pel:[0,.93,0],g:[-.2,2.036,.0],n:[0,0,1],po:[-.7,-.4,.2],hl:0},.24,.45,'Brazo estirado arriba',.9],[{g:[-.2,1.44,.3],n:[0,-.6,1],po:[-.5,-1,.1],c:.4},.5,0,'Baja al hombro'],[{pel:[0,.86,-.1],rp:28,nf:-18,g:[-.1,.75,.26],n:[0,0,-1],po:[-.4,.1,-1]},.45],[{...dS,hl:0},.35,.1,'Toca el suelo y cambia de mano']]),
  rules:[R_.espalda,{t:'Arriba: brazo estirado',f:(a,x)=>x.q.g[1]<2.034?null:a.elbR<=28},R_.info('Un solo tirón: las piernas hacen la fuerza')]}));
/* sumo deadlift high pull con kettlebell */
N11.push({id:'sdhpK',grp:'f',n:'Sumo deadlift high pull',sub:'Pies anchos · tira hasta el mentón, codos altos',P:['gluteo','trapecio','isquios'],Sx:['cuad','delt_lat','aductores','biceps'],cam:[0,.95,.05],dist:4.1,yaw:-.7,sup:['foot'],mob:['cadera','hombro'],
  base:{pel:[0,.55,-.2],rp:46,nf:-22,g:.3,go:.2,co:0},keys:[{q:{c:.2},h:.3,lab:'Pies anchos, espalda firme'},{q:{pel:[0,.905,-.01],rp:6,nf:-4,g:.84,go:.2,co:.15,c:1},d:.55,lab:'La cadera va primero'},{q:{pel:[0,.915,.0],rp:-2,nf:0,g:1.33,go:.21,co:1,c:1},d:.3,h:.15,lab:'Codos altos, pesa al mentón'},{q:{pel:[0,.905,-.01],rp:6,nf:-4,g:.84,go:.2,co:.15,c:.5},d:.4,lab:'Primero bajan los brazos'},{q:{pel:[0,.55,-.2],rp:46,nf:-22,g:.3,go:.2,co:0,c:.2},d:.6,lab:'Luego la cadera'}],
  legs:q=>both(s=>flat(s*.36,-.02,s*40,0,[s*lerp(1.0,2.4,clamp((q.pel[1]-.55)/.3,0,1)),0,1])),arms:q=>both(s=>grip([s*.055,q.g,q.go],[1,0,0],[0,0,-1],[s,lerp(-.1,.9,q.co),lerp(-1,.1,q.co)])),
  eq:q=>[...kb([0,q.g,q.go],[0,1,0],{sup:['thigh','thorax','head']}),FLOOR()],
  rules:[R_.espalda,R_.rodillas,{t:'Codos más altos que las manos arriba',f:(a,x)=>x.q.g<1.32?null:x.arms.every(r=>r.E[1]>=r.W[1])},R_.info('Si el hombro molesta, llega solo hasta el pecho')]});
/* ---------- barra olímpica: variantes que faltaban ---------- */
N11.push(oly({id:'hangSqSn',w:.44,n:'Hang squat snatch',sub:'Desde la cadera · recibe en sentadilla profunda',P:['gluteo','cuad','trapecio'],Sx:['delt_lat','isquios','core','gemelos'],cam:[0,1.15,0],dist:4.9,
  keys:okK(S42,[['cadera',0,.3,'De pie, agarre ancho',.2],['rodilla',.6,.05,'Barra sobre las rodillas'],['cadera',.3,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0,'Métete bajo la barra'],['cara',.1,0],['arribaAbajo',.45,.35,'Recibe abajo, brazos bloqueados',1],['arribaPie',1.1,.35,'Sube con la barra estable'],['cara',.4,0,null,.4,{hl:0,ft:.17,fy:14}],['gira',.5,0,'Baja con control',.4],['cadera',.5]]),reglas:[R_.talones,R_.info('Solo con técnica dominada y supervisión')]}));
const S42e={...S42,espalda:{by:1.472,oy:.047,oz:-.135,rp:6,tf:0,nf:-6,th:190,po:[.7,-1,-.5],hl:0,ft:.17,fy:14},dip:{by:1.385,oy:.047,oz:-.135,rp:6,tf:0,nf:-6,th:190,po:[.7,-1,-.5],hl:0,ft:.17,fy:14}};
N11.push(oly({id:'snBalance',w:.44,n:'Snatch balance',sub:'Barra en la espalda · métete rápido abajo',P:['cuad','gluteo','delt_lat'],Sx:['triceps','core','trapecio'],cam:[0,1.15,0],dist:4.9,
  adjust:(q,c)=>{const S=c.Sm();return [0,q.by-q.oy-S[1],q.bz-q.oz-S[2]]},
  keys:okK(S42e,[['espalda',0,.35,'Barra en la espalda, agarre ancho',.2,{bz:-.02}],['dip',.45,0,'Flexión corta',.6,{bz:-.02}],['espalda',.2,0,'Impulsa apenas la barra',1,{hl:24,by:1.53,bz:-.01}],['arribaAbajo',.45,.4,'Métete rápido abajo, brazos bloqueados',1],['arribaPie',1.1,.4,'Sube con la barra estable'],['espalda',.8,.1,'Baja la barra a la espalda',.3,{bz:-.02}]]),
  rules:[R_.espalda,R_.talones,{t:'Abajo: brazos bloqueados',f:(a,x)=>x.q.c<.998||x.q.by>1.457?null:Math.max(a.elbL,a.elbR)<=22},R_.info('Empieza con la barra vacía o un palo')]}));
N11.push(oly({id:'clusterB',w:.27,n:'Cluster',sub:'Cargada en sentadilla y thruster sin pausa',P:['cuad','gluteo','delt_ant'],Sx:['trapecio','triceps','isquios','core'],cam:[0,1.1,0],dist:4.8,
  keys:okK(C27,[['suelo',0,.3,'Espalda firme, hombros sobre la barra',.2],['rodilla',.6,0,'Barra pegada'],['cadera',.28,0],['extiende',.2,0,'Extensión explosiva',1],['gira',.18,0,'Métete bajo la barra'],['rackAbajo',.4,.15,'Recibe en sentadilla profunda',1],['rackPie',.75,0,'Sube con fuerza…',1],['cara',.22,0,'…y sigue empujando',1],['arribaPie',.3,.35,'Brazos bloqueados arriba',.9],['cara',.4,0,'Baja con control',.4,{hl:0,by:1.7}],['rackPie',.35],...bajaC]),reglas:[codosAltos]}));
/* saco: del suelo al hombro */
const SACO=(C,ax=[1,0,0])=>[cap(add(C,mS(ax,-.24)),add(C,mS(ax,.24)),.125,'el saco',{sup:['hand','fore','arm','thorax','thigh','lumbar','pelvis','head','shin'],col:[.33,.28,.19]}),...[-1,1].map(s=>cap(add(C,mS(ax,s*.3)),add(C,mS(ax,s*.345)),.03,'el saco',{sup:['hand','fore','arm','thorax'],col:[.27,.23,.15]}))];
const sPole=(s,p)=>[s*p[0],p[1],p[2]];
N11.push({id:'sacoCarga',grp:'f',n:'Sandbag clean',sub:'Del suelo al pecho · cadera explosiva',P:['gluteo','isquios','esp_alta'],Sx:['biceps','cuad','trapecio','core'],cam:[0,.95,.05],dist:4.3,yaw:-1.0,sup:['foot'],mob:['cadera','rodilla'],
  base:{},keys:[{q:{pel:[0,.465,-.21],rp:38,lf:8,tf:18,nf:-24,b:[0,.13,.34],r:0,p:[.6,.2,-1],hl:0,c:.3},h:.3,lab:'Manos bajo el saco, espalda firme'},{q:{pel:[0,.72,-.18],rp:46,lf:6,nf:-20,b:[0,.52,.32],r:0,tf:2,p:[.6,0,-1],c:.8},d:.6,lab:'Levántalo pegado al cuerpo'},{q:{pel:[0,.97,.04],rp:-6,lf:0,nf:-4,tf:0,b:[0,1.0,.27],r:0,p:[.8,-.2,-1],hl:26,c:1},d:.35,lab:'Extiende la cadera con fuerza'},{q:{pel:[0,.88,-.04],rp:4,nf:-4,b:[0,1.27,.33],r:1,p:[.7,-1,.0],hl:0,c:1},d:.3,lab:'Mete los codos debajo'},{q:{pel:[0,.945,.02],rp:-5,nf:0,b:[0,1.33,.25],r:1,p:[.7,-1,.0],c:.8},d:.4,h:.4,lab:'Abrázalo contra el pecho'},{q:{pel:[0,.9,-.03],rp:8,nf:-6,b:[0,1.0,.3],r:0,p:[.8,-.2,-1],c:.4},d:.5,lab:'Bájalo por el muslo'},{q:{pel:[0,.72,-.18],rp:46,lf:6,nf:-20,b:[0,.52,.32],r:0,tf:2,p:[.6,0,-1],c:.4},d:.5},{q:{pel:[0,.465,-.21],rp:38,lf:8,tf:18,nf:-24,b:[0,.13,.34],r:0,p:[.6,.2,-1],c:.3},d:.45}],
  legs:q=>both(s=>flat(s*.24,.02,s*18,q.hl,[s*.6,0,1])),
  arms:q=>both(s=>{const t=ease(q.r);return {ik:{G:add(q.b,[s*lerp(.405,.13,t*t),lerp(.03,-.205,Math.sqrt(t)),lerp(.02,.1,t)-.035*Math.sin(Math.PI*t)]),h:nrm(mixv([0,-1,.1],[-s*.5,.12,.9],t)),n:nrm(mixv([-s,0,0],[0,1,-.1],t)),pole:sPole(s,q.p),flat:1}}}),
  eq:q=>[...SACO(q.b),FLOOR()],rules:[{t:'Espalda firme al levantar',f:a=>Math.abs(a.lf)<=10},R_.info('El saco sube rozando el cuerpo, nunca lejos')]});
/* trineo hacia atrás */
N11.push(CORRE({id:'trineoAtras',grp:'f',n:'Arrastre de trineo hacia atrás',sub:'Brazos estirados · pasos cortos',T:ATRAS,P:['cuad'],Sx:['gluteo','gemelos','esp_alta','antebrazo'],rp:-10,d:1.1,dir:-1,zancada:.8,dist:5.9,yaw:-1.15,cam:[0,.85,.75],labs:['Manijas con los brazos estirados','Pasos cortos hacia atrás','Rodillas siempre dobladas'],
  arms:(q,c)=>both(s=>handle(add(c.S(s),[-s*.01,-.2,.616]),[-s,0,0],[s*.4,-1,-.2])),
  maq:(q)=>[...pista(q,{dir:-1,zancada:.8})],eq:(q,c,x)=>{const P=[...pista(q,{dir:-1,zancada:.8})],A=[0,.18,1.75];x.arms.forEach(r=>{const G=pal(r);P.push(cap(add(G,[0,-.05,0]),add(G,[0,.05,0]),.015,'la manija',{grip:1,col:PAD}),cap(G,A,.009,'la correa',{cable:1,grip:1,soft:1,col:TX}))});for(const s of[-1,1])P.push(box([s*.24,.05,2.15],[.035,.05,.45],'el patín',{col:PAINT}));P.push(box([0,.12,2.15],[.28,.025,.3],'el trineo',{col:PAINT}),cap([0,.1,2.2],[0,.5,2.2],.025,'el eje',{col:STEEL,metal:1}));for(const i of[0,1,2])P.push(disc([0,.17+i*.05,2.2],[0,1,0],.21,.022,'un disco',{col:PLATE}));return [...P,FLOOR()]},
  rules:[{t:'Rodillas siempre dobladas',f:a=>Math.min(a.kneeL,a.kneeR)>=20},{t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=25},R_.info('Amable con la rodilla: buen ejercicio para volver')]}));
/* ---------- banco, poste, máquina GHD y suelo ---------- */
N11.push({id:'dragonF',grp:'c',n:'Bandera del dragón',sub:'Apoyado en los hombros · cuerpo como tabla',P:['core'],Sx:['dorsal','flexores','gluteo'],cam:[0,.85,.2],dist:4.4,yaw:-1.3,sup:['foot'],mob:['hombro','cadera'],
  base:{pel:[0,1,0],rp:-162,lf:0,tf:22,nf:42,hf:4,kn:2,af:-35},keys:[{q:{c:.5},h:.3,lab:'Hombros en el banco, cuerpo arriba'},{q:{rp:-99,tf:0,nf:8,hf:0,c:1},d:2.6,h:.3,lab:'Baja lento sin doblar la cadera'},{q:{rp:-162,tf:22,nf:42,hf:4,c:.5},d:1.6,lab:'Sube con el cuerpo recto'}],
  adjust:(q,c)=>sub([0,.612,0],c.Sm()),legs:q=>pLib({...q,ha:1}),
  arms:()=>both(s=>({ik:{G:[s*.168,.44,-.34],h:nrm([0,-.25,-1]),n:[-s,0,0],pole:[s*.6,1,.1],flat:1}})),
  eq:()=>[...plano(-.5,.95).map(p=>({...p,sup:TODO})),FLOOR()],
  rules:[{t:'Cuerpo recto: la cadera no se dobla',f:a=>Math.abs(a.hipFL)<=8},R_.info('Si se arquea la espalda, dobla una rodilla')]});
const PX=.5,POSTE=y0=>[cap([PX,0,0],[PX,2.6,0],.024,'el poste',{grip:1,col:STEEL,metal:1}),box([PX,.02,0],[.25,.02,.25],'la base',{sup:['foot'],col:PAINT}),FLOOR()];
const HF=(id,n,sb,q1,o={})=>({id,grp:'c',n,sub:sb,P:['core','dorsal'],Sx:['delt_lat','triceps','antebrazo','gluteo'],cam:[-.15,1.3,0],dist:4.8,yaw:.12,sup:[],mob:['hombro','cadera'],
  base:{t:32,d:.262,hf:35,kn:70,ha:0,af:-20,nl:0,nr:0,y0:1.42},keys:[{q:{c:.3},h:.4,lab:'Agarre firme: brazo de abajo empuja, el de arriba tira'},{q:{...q1,c:1},d:1.4,h:2.3,lab:o.lab||'Cuerpo horizontal de lado · aguanta'},{q:{t:32,d:.262,hf:35,kn:70,ha:0,c:.3},d:1.3,lab:'Baja con control'}],
  pre:q=>{q.rr=-q.t;q.nl=0},adjust:(q,c)=>sub([PX-q.d,q.y0,0],c.Sm()),legs:pLib,
  arms:q=>({L:grip([PX,q.y0-.6,0],[0,1,0],[0,0,1],[0,-.3,-1]),R:grip([PX,q.y0+.575,0],[0,1,0],[0,0,1],[-.4,1,-.6])}),eq:()=>POSTE(),
  rules:[o.rule||{t:'Cuerpo horizontal',f:(a,x)=>x.q.c<.995?null:Math.abs(x.c.pelvis.y[1])<=.12},{t:'Brazo de arriba estirado',f:(a,x)=>x.q.c<.995?null:a.elbR<=25},R_.info('Empuja con el brazo de abajo todo el tiempo')]});
N11.push(HF('bandVert','Bandera vertical','Cuerpo sostenido de lado en el poste',{t:40,d:.285,hf:0,kn:0},{lab:'Cuerpo estirado, pies en el aire · aguanta',rule:{t:'Pies en el aire',f:(a,x)=>x.q.c<.995?null:Math.min(...x.legs.map(l=>l.A[1]))>=.12}}));
N11.push(HF('bandTuck','Bandera humana tuck','Cuerpo horizontal · rodillas dobladas',{t:90,d:.492,hf:100,kn:115}));
N11.push(HF('bandStrad','Bandera humana straddle','Cuerpo horizontal · piernas abiertas',{t:90,d:.492,hf:0,kn:0,ha:36}));
N11.push(HF('bandFull','Bandera humana completa','Cuerpo totalmente horizontal y recto',{t:90,d:.492,hf:0,kn:0,ha:-1}));
N11.push({id:'ghdS',grp:'g',n:'GHD sit-up',sub:'Pies sujetos · rango completo con control',P:['core','flexores'],Sx:['cuad'],cam:[0,.95,.1],dist:4.7,yaw:-1.3,sup:[],mob:['cadera','columna'],
  base:{pel:[0,1.0,0],rp:18,lf:4,tf:8,nf:4,sf:88},keys:[{q:{c:.4},h:.25,lab:'Sentado, pies firmes entre los rodillos'},{q:{rp:-94,lf:-10,tf:-10,nf:-8,sf:168,c:.8},d:1.5,h:.12,lab:'Baja atrás hasta la horizontal, sin caer'},{q:{rp:18,lf:4,tf:8,nf:4,sf:88,c:1},d:.9,lab:'Estira las rodillas fuerte y sube'}],
  legs:()=>both(s=>({ik:{A:[s*.11,.965,.79],f:nrm([0,1,.15]),u:nrm([0,.15,-1]),pole:[s*.1,1,0]}})),arms:q=>bLib({sf:q.sf,sa:4,el:8,pr:10}),
  eq:()=>{const P=[];for(const s of[-1,1])P.push(cap([s*.13,.845,.12],[s*.13,.845,.3],.07,'el cojín',{sup:['thigh','pelvis'],col:PAD}));P.push(cap([-.26,1.065,.735],[.26,1.065,.735],.035,'el rodillo',{sup:['foot','shin'],col:PAD}),cap([-.26,.87,.71],[.26,.87,.71],.04,'el rodillo',{sup:['foot','shin'],col:PAD}),box([0,1.0,.875],[.2,.12,.012],'la placa',{sup:['foot'],col:PAINT}),cap([0,.77,.21],[0,.1,.21],.035,'el soporte',{col:PAINT}),cap([0,.86,.71],[0,.1,.78],.035,'el soporte',{col:PAINT}),cap([0,.05,-.25],[0,.05,1],.035,'la base',{col:PAINT}),box([0,.03,-.25],[.3,.03,.04],'la base',{col:PAINT}),box([0,.03,1],[.3,.03,.04],'la base',{col:PAINT}));return [...P,FLOOR()]},
  rules:[{t:'La cadera queda sobre el cojín',f:()=>true},R_.info('Empieza con pocas: genera mucha agujeta')]});
N11.push({id:'pikeC',grp:'c',n:'Compresión en pike',sub:'Sentado · levanta los talones del suelo',P:['flexores','core'],Sx:['cuad'],cam:[0,.4,.25],dist:3.4,yaw:-1.2,sup:TODO,mob:['cadera'],base:{pel:[0,.105,-.1],rp:24,lf:10,tf:8,nf:-10},
  keys:kU('Piernas estiradas, manos junto a las rodillas','Levanta los talones apretando el abdomen','Baja sin soltar',.7,.9,1),legs:q=>both(s=>({fk:{hf:lerp(115,124,ease(q.u)),kn:1,ha:2,af:-25}})),
  arms:()=>both(s=>palm([s*.2,.012,.33],s,[s*.6,.2,-1])),eq:()=>[FLOOR()],
  rules:[{t:'Rodillas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=4},{t:'Talones en el aire',f:(a,x)=>x.q.u<.97?null:x.legs.every(l=>talon(l)[1]>=.1)},R_.info('Mientras más adelante las manos, más difícil')]});
N11.push({id:'mannaP',grp:'c',n:'Progresión de Manna',sub:'De V-sit hacia manna · cadera alta, piernas arriba',P:['core','triceps','flexores'],Sx:['delt_post','cuad','esp_alta'],cam:[0,.6,.1],dist:3.7,yaw:-1.25,sup:TODO,mob:['cadera','hombro'],
  base:{sy:.61,sz:-.02,rp:4,hf:92,nf:0,hz:.0},keys:[{q:{c:.3},h:.4,lab:'Sentado, manos junto a la cadera'},{q:{sy:.625,sz:-.06,rp:-18,hf:112,nf:4,c:.8},d:1.1,h:.4,lab:'Sube a V-sit'},{q:{sy:PP('msy',.615),sz:PP('msz',-.16),rp:PP('mrp',-46),hf:126,nf:14,c:1},d:1.4,h:1.5,lab:'Empuja la cadera adelante y arriba'},{q:{sy:.625,sz:-.06,rp:-18,hf:112,nf:4,c:.7},d:1.2},{q:{sy:.61,sz:-.02,rp:4,hf:92,nf:0,c:.3},d:1,lab:'Baja con control'}],
  adjust:(q,c)=>sub([0,q.sy,q.sz],c.Sm()),legs:q=>pLib({hf:q.hf,kn:1,ha:1,af:-30}),arms:()=>both(s=>palm([s*.24,.012,.0],s,[s*.1,0,-1],nrm([s*1,0,.5]))),eq:()=>[FLOOR()],
  rules:[{t:'Brazos estirados al sostener',f:(a,x)=>x.q.c<.79?null:Math.max(a.elbL,a.elbR)<=15},{t:'Piernas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=4},R_.info('Habilidad élite: trabaja antes L-sit y V-sit')]});
N11.push({id:'cangrejoC',grp:'c',n:'Caminata de cangrejo',sub:'Manos atrás · cadera alta todo el tiempo',P:['triceps','gluteo'],Sx:['delt_post','core','isquios'],cam:[0,.4,.05],dist:3.6,yaw:-1.05,sup:['hand','foot'],mob:['hombro','cadera'],base:{pel:[0,.44,0],rp:-66,nf:16,a:0},
  keys:[{q:{a:0,c:.6},h:.2,lab:'Manos atrás, cadera arriba'},{q:{a:1,c:1},d:.55,lab:'Avanza mano y pie contrarios'},{q:{a:0,c:.6},d:.45},{q:{a:-1,c:1},d:.55,lab:'Cambia de lado'},{q:{a:0,c:.6},d:.45}],
  legs:q=>both(s=>{const u=Math.max(0,s*q.a),r=flat(s*.15,.36+.1*u,s*6,0,[s*.2,1,.4]);r.ik.A=add(r.ik.A,[0,.09*Math.sin(Math.PI*Math.min(1,u))+.05*u,0]);return r}),
  arms:(q,c)=>{const o={};for(const s of[1,-1]){const k=L(s),u=Math.max(0,-s*q.a);Object.assign(o,MQ(k,[s*.25,.012+.1*Math.sin(Math.PI*Math.min(1,u)*.5),-.47+.08*u],nrm([s*.8,0,-1]),[0,-1,0],[s*.3,.2,-1],clamp(u*3,0,1)))}return manos(o,c)},eq:()=>[FLOOR()],
  rules:[{t:'Cadera alta',f:(a,x)=>x.c.pelvis.o[1]>=.4},R_.info('Mira al frente y no hundas los hombros')]});
N11.push({id:'puenteR',grp:'c',n:'Puente completo (rueda)',sub:'Manos junto a las orejas · arquea todo el cuerpo',P:['gluteo','lumbar','delt_ant'],Sx:['triceps','isquios'],St:['flexores','core'],cam:[0,.5,-.1],dist:4,yaw:-1.3,sup:TODO,mob:['columna','hombro'],
  base:{pel:[0,.12,.04],rp:-90,lf:0,tf:0,nf:8,hl:0},keys:[{q:{c:.2},h:.4,lab:'Manos junto a las orejas, pies cerca'},{q:{pel:[0,.5,.0],rp:-88,lf:-14,tf:-14,nf:-12,hl:0,c:.7},d:1.1,lab:'Empuja con piernas y brazos'},{q:{pel:[0,PP('pry',.75),PP('prz',-.02)],rp:PP('prp',-80),lf:-28,tf:-26,nf:-24,hl:0,c:1},d:1.1,h:1.3,lab:'Arquea todo el cuerpo y respira'},{q:{pel:[0,.5,.0],rp:-88,lf:-14,tf:-14,nf:-12,hl:0,c:.6},d:1.1,lab:'Mentón al pecho y baja lento'},{q:{pel:[0,.12,.04],rp:-90,lf:0,tf:0,nf:8,hl:0,c:.2},d:1.1}],
  legs:q=>both(s=>flat(s*.17,.36,s*8,q.hl,[s*.3,1,.6])),arms:()=>both(s=>palm([s*.21,.012,PP('prh',-.52)],s,[s*.4,1,-.6],[0,0,1])),eq:()=>[FLOOR()],
  rules:[{t:'Arriba: brazos casi estirados',f:(a,x)=>x.q.c<.995?null:Math.max(a.elbL,a.elbR)<=50},R_.info('No lo hagas si te duele la espalda baja o el hombro')]});
/* ---------- piernas ---------- */
N11.push({id:'camaronS',grp:'c',n:'Sentadilla camarón',sub:'Toma el pie de atrás · baja la rodilla al suelo',P:['cuad:R','gluteo:R'],Sx:['core','isquios:R'],cam:[0,.75,0],dist:3.8,yaw:-1.15,sup:['foot','shin'],mob:['rodilla','cadera','tobillo'],base:{},
  keys:kU('En una pierna, toma el pie de atrás','Baja hasta tocar el suelo con la rodilla','Sube empujando con todo el pie',1.9,.25,1.5),
  pre:q=>{const u=ease(q.u);q.pel=[.04,lerp(.94,PP('cy',.507),u),lerp(0,PP('cz',-.16),u)];q.rp=lerp(6,PP('crp',18),u);q.nf=-.6*q.rp;q.tr=lerp(12,PP('ctr',26),u);q.tl=lerp(0,PP('ctl',-20),u);q.lr=lerp(0,8,u);q.kL={hf:lerp(-3,PP('chf',34),u),kn:lerp(142,PP('ckn',145),u),ha:1,af:-46}},
  legs:(q,c)=>{hombrosA(c,s=>s>0?[0,-.03,-.06]:[0,0,0]);return {L:{fk:q.kL},R:flat(-.05,.02,-4,0,[-.12,.1,1])}},
  arms:(q,c)=>{const l=solveLeg(1,{fk:q.kL},c),G=L2W(l.ft,[.02,.03,.1]);return {L:handle(G,nrm(sub(l.ft.o,G)),[1,.2,-.8]),R:{fk:{sf:lerp(30,95,ease(q.u)),sa:4,el:10,pr:60}}}},eq:()=>[FLOOR()],
  rules:[{t:'La rodilla llega casi al suelo',f:(a,x)=>x.q.u<.97?null:x.legs[0].K[1]<=.13},R_.info('El talón de apoyo no se levanta')]});
const BOSU=(y,arriba)=>arriba?[cap([0,-.1,0],[0,-.1,0],.32,'el bosu',{sup:['foot'],col:[.16,.42,.55]}),disc([0,.015,0],[0,1,0],.33,.015,'el bosu',{sup:['foot'],col:PAINT})]:[disc([0,.215,0],[0,1,0],.33,.018,'el bosu',{sup:['foot'],col:PAINT}),cap([0,.3,0],[0,.3,0],.29,'el bosu',{sup:['foot','shin'],hide:1,col:PAINT})].slice(0,1).concat([0,1,2,3,4].map(i=>{const y=.03+i*.04,r=Math.sqrt(Math.max(0,.31**2-(.32-y)**2*1.05));return disc([0,y,0],[0,1,0],Math.max(.1,r),.021,'el bosu',{sup:['foot'],col:[.16,.42,.55]})}));
N11.push({id:'bosuSq',grp:'f',n:'Sentadilla sobre bosu',sub:'Sobre la parte plana · baja lento',P:['cuad','gluteo'],Sx:['core','gemelos','aductores'],cam:[0,.95,0],dist:4.1,yaw:-.85,sup:['foot'],mob:['rodilla','cadera','tobillo'],base:{pel:[0,1.17,0],rp:4,nf:-4,sf:40,w:0},
  keys:[{q:{c:.3},h:.4,lab:'Pies parejos, abdomen firme'},{q:{pel:[0,.92,-.17],rp:33,nf:-16,sf:88,w:0,c:1},d:1.9,h:.4,lab:'Baja lento manteniendo el equilibrio'},{q:{pel:[0,1.17,0],rp:4,nf:-4,sf:40,w:1,c:.3},d:1.5,lab:'Sube sin apuro'}],
  pre:q=>{q.rr=2.2*Math.sin(q.w*6.28+q.pel[1]*9)},legs:()=>both(s=>{const r=flat(s*.15,-.05,s*12,0,[s*.4,0,1]);r.ik.A=add(r.ik.A,[0,.233,0]);return r}),arms:q=>bLib({sf:q.sf,sa:16,el:14,pr:70}),eq:()=>[...BOSU(0,0),FLOOR()],
  rules:[R_.talones,R_.rodillas,R_.info('Es para control y estabilidad, no para mover peso')]});
N11.push({id:'bosuUno',grp:'k',n:'Equilibrio sobre bosu',sub:'Un pie al centro de la cúpula',P:['gluteo:R','gemelos:R'],Sx:['cuad:R','core'],cam:[0,1,0],dist:4.1,yaw:-.6,sup:['foot'],mob:['tobillo','rodilla'],base:{pel:[-.04,1.13,-.02],rp:4,nf:-4,w:0},
  keys:[{q:{w:0,c:.6},h:.3,lab:'Pie al centro, rodilla un poco doblada'},{q:{w:1,c:1},d:2.2,lab:'Mirada al frente, corrige con el tobillo'},{q:{w:2,c:1},d:2.2,lab:'Aguanta 30 segundos y cambia'}],
  pre:q=>{const t=q.w*2*Math.PI;q.rr=3*Math.sin(t);q.pel=[-.04+.012*Math.sin(t),1.13,-.02+.01*Math.cos(t)]},legs:q=>({R:(()=>{const r=flat(-.03,-.05,-4,0,[-.1,.1,1]);r.ik.A=add(r.ik.A,[0,.218,0]);return r})(),L:{fk:{hf:36,kn:70,ha:4,af:-5}}}),arms:q=>both(s=>({fk:{sf:10,sa:46+7*Math.sin(q.w*6.283)*s,el:24,pr:40}})),eq:()=>[...BOSU(0,1),FLOOR()],
  rules:[{t:'Rodilla de apoyo un poco doblada',f:a=>a.kneeR>=8&&a.kneeR<=45},R_.info('Hazlo cerca de una pared por si pierdes el equilibrio')]});
N11.push({id:'jeffer',grp:'k',n:'Jefferson curl',sub:'Sobre un cajón · enrolla vértebra a vértebra',P:['lumbar','isquios'],Sx:['esp_alta'],St:['isquios','lumbar'],cam:[0,1,.05],dist:4.4,yaw:-1.3,sup:['foot'],mob:['columna','cadera'],base:{pel:[0,1.262,0],rp:0,lf:0,tf:0,nf:0},
  keys:[{q:{c:.2},h:.4,lab:'De pie en el cajón, peso muy liviano'},{q:{pel:[0,1.26,-.03],rp:8,lf:20,tf:30,nf:42,c:.6},d:1.6,lab:'Mentón al pecho y enrolla de a poco'},{q:{pel:[0,1.25,-.1],rp:PP('jr',62),lf:42,tf:34,nf:30,c:1},d:2.2,h:.8,lab:'Baja con las rodillas estiradas'},{q:{pel:[0,1.26,-.03],rp:8,lf:20,tf:30,nf:42,c:.6},d:2.2,lab:'Sube desde la cadera'},{q:{pel:[0,1.262,0],rp:0,lf:0,tf:0,nf:0,c:.2},d:1.5,lab:'La cabeza llega al final'}],
  legs:()=>both(s=>{const r=flat(s*.1,-.03,s*4,0,[0,.1,1]);r.ik.A=add(r.ik.A,[0,.3,0]);return r}),arms:(q,c)=>both(s=>{const S=c.S(s);return handle([s*.15,S[1]-.622,Math.max(S[2]+.02,.205)],[-s,0,0],[s*.3,0,-1])}),
  eq:(q,c,x)=>[cajon([0,.15,-.1],[.3,.15,.22]),...x.arms.flatMap(r=>dumbbell(r.hf)),FLOOR()],
  rules:[{t:'Rodillas estiradas',f:a=>Math.max(a.kneeL,a.kneeR)<=25},R_.info('Parte sin peso. No lo hagas con hernia o dolor lumbar')]});
N11.push({id:'fitPared',grp:'k',n:'Sentadilla con fitball en la pared',sub:'Balón entre la espalda baja y la pared',P:['cuad'],Sx:['gluteo'],cam:[0,.95,-.1],dist:4.2,yaw:-1.2,sup:['foot'],mob:['rodilla','cadera'],base:{},keys:kU('Balón en la espalda baja, pies adelante','Baja hasta 90° dejando que ruede','Sube empujando con los talones',1.7,.4,1.4),
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.895,.52,u),0];q.rp=lerp(-3,0,u)},legs:()=>both(s=>flat(s*.16,.34,s*10,0,[s*.3,.1,1])),arms:q=>bLib({sf:lerp(20,80,ease(q.u)),sa:4,el:10,pr:80}),
  eq:q=>{const y=lerp(1.02,.77,ease(q.u));return [bola([0,y,-.4],.29),{...paredAtras(-.69),sup:[]},FLOOR()]},
  rules:[{t:'Abajo: rodillas cerca de 90°',f:(a,x)=>x.q.u<.97?null:a.kneeL>=80&&a.kneeL<=105},{t:'Rodillas sobre los talones',f:(a,x)=>x.q.u<.97?null:x.legs.every(l=>Math.abs(l.K[2]-l.A[2])<=.1)},R_.info('Ideal para aprender o volver de una lesión')]});
/* curl femoral: talones en el balón o en el TRX */
const FEM=o=>({grp:'c',P:['isquios'],Sx:['gluteo','core'],cam:[0,.5,.2],dist:4,yaw:-1.3,sup:TODO,mob:['rodilla','cadera'],base:{pel:[0,.12,0],rp:-90,nf:18},adjust:supAdj,arms:()=>palmasSuelo(),
  keys:[{q:{e:0,u:0,c:.2},h:.3,lab:o.l0},{q:{e:1,u:0,c:.6},d:1,h:.2,lab:'Sube la cadera'},{q:{e:1,u:1,c:1},d:1.2,h:.35,lab:o.l1},{q:{e:1,u:0,c:.6},d:1.7,lab:'Vuelve lento estirando las piernas'},{q:{e:1,u:1,c:1},d:1.2,h:.35},{q:{e:1,u:0,c:.6},d:1.6},{q:{e:0,u:0,c:.2},d:1,lab:'Baja la cadera'}],
  pre:q=>{q.rp=lerp(-90,lerp(o.r0,o.r1,ease(q.u)),ease(q.e))},rules:[{t:'La cadera no baja al doblar las rodillas',f:(a,x)=>x.q.e<.99?null:x.c.pelvis.o[1]>=.2},{t:'Rodillas bien dobladas al final',f:(a,x)=>x.q.u<.97?null:a.kneeL>=80},R_.info('Si se acalambran los isquios, descansa y estira')],...o});
N11.push(FEM({id:'femBalon',n:'Curl femoral con fitball',sub:'Talones sobre el balón · cadera arriba',r0:-109,r1:-124,l0:'Boca arriba, talones sobre el balón',l1:'Trae el balón con los talones',
  legs:q=>both(s=>{const u=ease(q.u),e=ease(q.e),t=lerp(75,30,u)*D,A=[s*.09,lerp(lerp(.555,.6,e),.635,u),lerp(lerp(.76,.84,e),.44,u)];return {ik:{A,f:[0,Math.sin(t),Math.cos(t)],u:[0,Math.cos(t),-Math.sin(t)],pole:[s*.1,1,-.1]}}}),
  eq:q=>[bola([0,.28,lerp(lerp(.93,.9,ease(q.e)),.43,ease(q.u))],.28),FLOOR()]}));
N11.push(FEM({id:'femTRX',n:'Curl femoral en TRX',sub:'Talones en los estribos · cadera arriba',r0:-100,r1:-114,l0:'Boca arriba, talones en los estribos',l1:'Trae los talones hacia los glúteos',dist:4.7,cam:[0,.75,.3],
  legs:q=>both(s=>{const u=ease(q.u),e=ease(q.e),t=lerp(78,40,u)*D,A=[s*.09,lerp(.36,.42,u),lerp(lerp(.9,.88,e),.46,u)];return {ik:{A,f:[0,Math.sin(t),Math.cos(t)],u:[0,Math.cos(t),-Math.sin(t)],pole:[s*.1,1,-.1]}}}),
  eq:(q,c,x)=>[...x.legs.flatMap(l=>{const H=L2W(l.ft,[0,-.05,-.05]),K=add(H,[0,.16,.02]);return [cap(add(H,[-.05,0,0]),add(H,[.05,0,0]),.014,'el estribo',{strap:1,col:PAINT}),cap(add(H,[-.05,0,0]),K,.006,'la correa',{strap:1,cable:1,col:TX}),cap(add(H,[.05,0,0]),K,.006,'la correa',{strap:1,cable:1,col:TX}),cap(K,[l.s*.09,2.4,.95],.009,'la correa',{cable:1,strap:1,col:TX})]}),...portico(.95),FLOOR()]}));
/* ---------- balón medicinal contra la pared ---------- */
const paredF=(z)=>box([0,1.2,z+.05],[1.1,1.2,.05],'la pared',{col:PARED});
const MB=o=>({grp:'f',cam:[0,1,.3],dist:4.8,yaw:-1.05,sup:['foot'],mob:['hombro','cadera'],eq:q=>[...balonM(q.b,o.r||.12),...(o.muro?[o.muro]:[]),FLOOR()],
  arms:(q,c)=>{const f=(q.ry+q.lr+q.tr)*D,ax=[Math.cos(f),0,-Math.sin(f)],r=(o.r||.12)+.015,h0=[Math.sin(f)*.6,q.up??0,Math.cos(f)*.6];return manos({mL:q.m,mR:q.m,GL:add(q.h,mS(ax,r)),GR:add(q.h,mS(ax,-r)),HL:h0,HR:h0,NL:mS(ax,-1),NR:ax,QL:add(mS(ax,.8),[0,-1,0]),QR:add(mS(ax,-.8),[0,-1,0])},c)},...o,base:{ry:0,lr:0,tr:0,m:1,...(o.base||{})}});
N11.push(MB({id:'mbPecho',n:'Pase de pecho con balón medicinal',sub:'De frente a la pared · lanza y recibe',P:['pec_med','triceps'],Sx:['delt_ant','core'],muro:paredF(1.75),cam:[0,1.05,.5],dist:5.4,legs:()=>({L:flat(.14,.18,4,0,[.2,.1,1]),R:flat(-.14,-.2,-10,10,[-.2,.1,1])}),
  keys:[[{pel:[0,.9,-.06],rp:2,nf:-2,b:[0,1.24,.28],h:[0,1.24,.28],c:.4},0,.3,'Balón pegado al pecho, codos abiertos'],[{pel:[0,.9,.03],rp:10,nf:-8,b:[0,1.3,.72],h:[0,1.3,.72],c:1},.24,0,'Lánzalo estirando los brazos de golpe'],[{b:[0,1.3,1.62],c:.6},.24,.03,'Rebota en la pared'],[{pel:[0,.9,.0],rp:6,b:[0,1.28,.7],h:[0,1.28,.68],c:.5},.3,0,'Recíbelo amortiguando'],[{pel:[0,.9,-.06],rp:2,nf:-2,b:[0,1.24,.28],h:[0,1.24,.28],c:.4},.35]].map(([q,d,h,lab])=>({q,d,h,lab:lab||''})),base:{pel:[0,.9,-.06],rp:2,nf:-2,b:[0,1.24,.28],h:[0,1.24,.28]},
  rules:[derecho(14),{t:'Brazos casi estirados al soltar',f:(a,x)=>x.q.c<.99?null:Math.max(a.elbL,a.elbR)<=40},R_.info('A 2 o 3 metros de una pared firme')]}));
const LRk=[[{pel:[-.08,.84,0],rp:10,ry:-24,lr:-8,tr:-22,nr:20,nf:-6,b:[-.36,.98,.27],h:[-.36,.98,.27],m:.8,c:.6},0,.3,'De lado a la pared, balón junto a la cadera'],[{pel:[.08,.88,.02],rp:6,ry:34,lr:8,tr:16,nr:0,nf:-4,b:[.56,1.2,.26],h:[.56,1.2,.26],m:1,c:1},.3,0,'Gira la cadera y lanza explosivo'],[{b:[1.42,1.24,.26],c:.6},.2,.03,'Rebota en la pared'],[{pel:[.04,.87,.01],ry:26,lr:6,tr:14,b:[.56,1.12,.26],h:[.55,1.12,.27],m:1,c:.5},.26,0,'Recibe controlado'],[{pel:[0,.86,0],rp:8,ry:2,lr:0,tr:0,nr:6,b:[.08,1.05,.42],h:[.08,1.05,.42],m:1,c:.5},.3],[{pel:[-.08,.84,0],rp:10,ry:-24,lr:-8,tr:-22,nr:20,nf:-6,b:[-.36,.98,.27],h:[-.36,.98,.27],m:.8,c:.6},.35]].map(([q,d,h,lab])=>({q,d,h,lab:lab||''}));
N11.push(MB({id:'mbRot',n:'Lanzamiento rotacional a la pared',sub:'De lado · gira la cadera y lanza',P:['core'],Sx:['gluteo','delt_ant','pec_med'],muro:box([1.6,1.2,0],[.05,1.2,1.1],'la pared',{col:PARED}),cam:[.25,1,0],dist:5,yaw:-.35,keys:LRk,base:LRk[0].q,
  legs:q=>({L:flat(.28,.02,lerp(8,24,clamp((q.ry+24)/58,0,1)),0,[.5,0,1]),R:flat(-.28,.0,lerp(-14,26,clamp((q.ry+24)/58,0,1)),lerp(0,26,clamp((q.ry+24)/58,0,1)),[-.3,0,1])}),
  rules:[{t:'La fuerza sale de la cadera',f:()=>true},R_.info('Gira el pie de atrás junto con la cadera. Trabaja los dos lados')]}));
const ZG=[[{pel:[0,.94,0],rp:2,b:[0,1.2,.3],h:[0,1.2,.3],zl:0,zr:0,hr:0,hh:0,c:.3},0,.25,'De pie, balón al pecho'],[{pel:[0,.6,.3],rp:4,b:[0,.94,.72],h:[0,.94,.72],zl:.68,zr:0,hr:46,c:.9},1,.1,'Paso largo adelante'],[{ry:4,lr:14,tr:30,nr:10,b:[.5,.94,.6],h:[.5,.94,.6],c:1},.7,.35,'Gira el tronco hacia la pierna de adelante'],[{ry:0,lr:0,tr:0,nr:0,b:[0,.94,.72],h:[0,.94,.72],c:.8},.7,0,'Vuelve al centro'],[{pel:[0,.94,0],rp:2,b:[0,1.2,.3],h:[0,1.2,.3],zl:0,hr:0,c:.3},.9,0,'Empuja con el talón para subir']].map(([q,d,h,lab])=>({q,d,h,lab}));
N11.push(MB({id:'mbZancada',n:'Zancada con giro y balón',sub:'Baja y gira hacia la pierna de adelante',P:['cuad','gluteo','core'],Sx:['isquios','delt_ant'],yaw:-.75,cam:[0,.85,.2],keys:ZG,base:{...ZG[0].q,nr:0},
  legs:q=>({L:(()=>{const u=q.zl/.68,r=flat(.12,q.zl,4,0,[.1,.1,1]);r.ik.A=add(r.ik.A,[0,.1*Math.sin(Math.PI*clamp(u,0,1)),0]);return r})(),R:flat(-.12,q.zr-.05,-4,q.hr,[-.1,-.1,1])}),
  rules:[{t:'Rodilla de adelante sobre el pie',f:(a,x)=>x.q.c<.99?null:Math.abs(x.legs[0].K[2]-x.legs[0].A[2])<=.16},R_.info('El tronco gira; la cadera sigue al frente')]}));
const TH=[[{pel:[0,.6,-.24],rp:52,lf:4,nf:-16,b:[0,.32,.12],h:[0,.32,.12],hl:0,c:.5},0,.2,'Balón entre las piernas, cadera atrás'],[{pel:[0,.92,-.02],rp:8,lf:0,nf:-4,b:[0,1.0,.56],h:[0,1.0,.56],hl:12,c:1},.32,0,'Extiende todo el cuerpo'],[{pel:[0,1.01,.03],rp:-12,lf:-6,tf:-6,nf:-14,b:[0,2.0,.04],h:[0,2.0,.04],hl:38,c:1},.22,0,'Lánzalo arriba y atrás'],[{pel:[0,1.0,.03],rp:-14,b:[0,2.75,-.75],h:[0,2.0,-.04],hl:34,c:.7},.2],[{pel:[0,.95,0],rp:0,lf:0,tf:0,nf:0,b:[.1,1.5,-1.9],h:[0,1.7,.4],hl:4,c:.4},.26],[{pel:[0,.94,0],rp:2,b:[.2,.12,-2.2],h:[0,1.0,.46],hl:0,c:.3},.22,.2,'Pocas repeticiones, máxima velocidad'],[{b:[.95,.12,-.9],c:.3},.5,0,'Recoge el balón'],[{pel:[0,.8,-.14],rp:30,nf:-10,b:[.62,.12,.5],h:[0,.7,.4],c:.3},.45],[{pel:[0,.49,-.22],rp:40,lf:8,tf:14,nf:-20,b:[0,.135,.35],h:[0,.145,.34],c:.4},.4],[{pel:[0,.6,-.24],rp:52,lf:4,tf:0,nf:-16,b:[0,.32,.12],h:[0,.32,.12],hl:0,c:.5},.4]].map(([q,d,h,lab])=>({q,d,h,lab:lab||''}));
N11.push(MB({id:'mbAtras',n:'Lanzamiento sobre la cabeza con balón',sub:'De entre las piernas hacia arriba y atrás',P:['gluteo','isquios','lumbar'],Sx:['delt_ant','cuad','gemelos','trapecio'],cam:[0,1.15,-.35],dist:6.2,yaw:-1.15,keys:TH,base:{...TH[0].q,tf:0},legs:q=>both(s=>flat(s*.24,.02,s*14,q.hl,[s*.5,.1,1])),
  rules:[{t:'Espalda firme al partir',f:a=>Math.abs(a.lf)<=10},R_.info('Hazlo en un espacio abierto y sin gente atrás')]}));
const PP0=[[{pel:[-.05,.9,-.02],rp:8,nf:-6,b:[0,1.2,.34],h:[0,1.2,.34],c:.5},0,.25,'En un pie, rodilla un poco doblada'],[{pel:[-.05,.9,.0],rp:10,b:[0,1.32,.66],h:[0,1.32,.64],c:1},.25,0,'Lanza la pelota a la pared'],[{b:[0,1.36,1.42],c:.6},.24],[{pel:[-.045,.9,-.01],b:[0,1.22,.64],h:[0,1.22,.62],c:.7},.28,0,'Recíbela sin apoyar el otro pie'],[{pel:[-.05,.9,-.02],rp:8,nf:-6,b:[0,1.2,.34],h:[0,1.2,.34],c:.5},.35]].map(([q,d,h,lab])=>({q,d,h,lab:lab||''}));
N11.push(MB({id:'propPelota',grp:'k',n:'Equilibrio en un pie lanzando pelota',sub:'Un pie · lanza y recibe contra la pared',P:['gluteo:R','gemelos:R'],Sx:['cuad:R','core'],r:.075,muro:paredF(1.5),cam:[0,1,.4],dist:5,keys:PP0,base:PP0[0].q,legs:()=>({R:flat(-.05,.02,-4,0,[-.1,.1,1]),L:{fk:{hf:28,kn:72,ha:3,af:-5}}}),
  rules:[{t:'Rodilla de apoyo semi doblada',f:a=>a.kneeR>=10&&a.kneeR<=45},R_.info('Mira la pelota, no el pie')]}));
/* ---------- rodillo de espuma ---------- */
const DIR=(f,v)=>nrm(sub(L2W(f,v),f.o));
const nuca=(c,s,ab=.1)=>({ik:{G:L2W(c.neck,[s*.05,.12,-.1]),h:DIR(c.neck,[-s,.35,-.1]),n:DIR(c.neck,[0,0,1]),pole:DIR(c.thorax,[s,.15,ab]),flat:1}});
const cintura=(c,s)=>({ik:{G:L2W(c.pelvis,[s*.165,.085,.035]),h:DIR(c.pelvis,[-s*.45,-.75,.5]),n:DIR(c.pelvis,[-s,-.35,.05]),pole:DIR(c.thorax,[s,0,-.55]),flat:1}});
const RODI=(C,ax=[1,0,0],h=.24)=>cap(add(C,mS(ax,-h)),add(C,mS(ax,h)),.072,'el rodillo',{sup:TODO,col:[.15,.42,.5]});
const ROLL=o=>({grp:'v',P:[],Sx:[],cam:[0,.35,o.cz||0],dist:3.9,yaw:-1.2,sup:TODO,mob:o.mob||['cadera'],keys:[{q:{u:0,c:0},h:.4,lab:o.labs[0]},{q:{u:1,c:0},d:2.6,h:.7,lab:o.labs[1]},{q:{u:0,c:0},d:2.6,h:.4,lab:o.labs[2]}],...o});
const RYo=.074;
/* sentado con las manos atrás: calcula la inclinación para que los brazos queden estirados */
const atras=(py,pz,gz,L0=.607)=>{let a=5,b=75;const f=t=>Math.hypot(py+.47*Math.cos(t*D)-.03,pz-.47*Math.sin(t*D)-gz,.04)-L0;for(let i=0;i<22;i++){const m=(a+b)/2;f(m)>0?a=m:b=m}return a};
const manosAtras=gz=>both(s=>palm([s*.215,.015,gz],s,[s*.1,.2,-1],nrm([s*.6,0,-.8])));
N11.push(ROLL({cz:-.35,id:'rodCuad',n:'Rodillo en cuádriceps',sub:'Boca abajo · de la cadera a la rodilla',St:['cuad'],labs:['Boca abajo, rodillo bajo los muslos','Rueda lento hasta sobre la rodilla','En un punto sensible quédate 20–30 s'],base:{pel:[0,.235,0],rp:84,lf:-6,tf:-8,nf:-18},
  pre:q=>{const u=ease(q.u),dz=lerp(-.15,.15,u);q.dz=dz;const sy=.03+Math.sqrt(.3**2-dz*dz)+.012;q.pel=[0,.235,dz-.46];q.rp=90-Math.asin((sy-.235)/.47)*DG+9},
  legs:()=>both(s=>({fk:{hf:PP('rqh',-3),kn:9,ha:3,af:-34}})),arms:(q,c)=>both(s=>palm([s*.16,.017,PP('rqg',.37)],s,[s*.2,-1,-.3])),
  eq:q=>[RODI([0,RYo,PP('rqz',-.66)+q.dz*.5]),FLOOR()],rules:[R_.info('Nunca ruedes sobre la rodilla'),R_.info('Respira: molesto está bien, dolor punzante no')]}));
N11.push(ROLL({cz:.2,id:'rodIsq',n:'Rodillo en isquios',sub:'Sentado · del glúteo a sobre la rodilla',St:['isquios'],labs:['Rodillo bajo los muslos, manos atrás','Levanta la cadera y rueda hacia la rodilla','Vuelve lento hacia el glúteo'],base:{pel:[0,.25,0],rp:-40,nf:14},
  pre:q=>{const u=ease(q.u);q.dz=lerp(.14,-.14,u);q.pel=[0,.235,q.dz];q.rp=-atras(.235,q.dz,-.5)},legs:q=>both(s=>({fk:{hf:90+q.rp+1,kn:3,ha:2,af:-8}})),arms:()=>manosAtras(-.5),
  eq:q=>[RODI([0,RYo,.24+q.dz*.5]),FLOOR()],rules:[{t:'La cadera no toca el suelo',f:(a,x)=>x.c.pelvis.o[1]>=.18},R_.info('Cruza una pierna sobre la otra para más presión')]}));
N11.push(ROLL({id:'rodGem',n:'Rodillo en gemelos',sub:'Sentado · del tobillo a la rodilla',St:['gemelos'],cam:[0,.35,.15],labs:['Rodillo bajo la pantorrilla, manos atrás','Levanta la cadera y rueda hacia la rodilla','Vuelve lento hacia el tobillo'],base:{pel:[0,.23,0],rp:-40,nf:14},
  pre:q=>{const u=ease(q.u);q.dz=lerp(-.12,.14,u);q.pel=[0,.222,q.dz];q.rp=-atras(.222,q.dz,-.5)},legs:q=>({R:{fk:{hf:90+q.rp+.4,kn:3,ha:-4,af:-8}},L:{fk:{hf:90+q.rp+10,kn:4,ha:-7,af:-12}}}),arms:()=>manosAtras(-.5),
  eq:q=>[RODI([0,RYo,PP('rgz',.62)+q.dz*.5]),FLOOR()],rules:[{t:'La cadera no toca el suelo',f:(a,x)=>x.c.pelvis.o[1]>=.18},R_.info('Una pierna sobre la otra da más presión')]}));
const ESP=o=>ROLL({St:['esp_alta'],cam:[0,.35,-.1],mob:['columna'],base:{pel:[0,.26,0],rp:-90,lf:0,tf:0,nf:12},legs:()=>both(s=>flat(s*.15,.42,s*6,0,[s*.3,1,.3])),arms:(q,c)=>both(s=>nuca(c,s,.6)),...o});
N11.push(ESP({id:'rodEsp',n:'Rodillo en espalda alta',sub:'Cadera arriba · solo la espalda alta',labs:['Rodillo bajo las escápulas, manos en la nuca','Levanta la cadera y rueda hacia arriba','Vuelve, sin llegar a la zona lumbar'],
  pre:q=>{q.dz=lerp(-.09,.09,ease(q.u));q.pel=[0,PP('rey',.265),q.dz]},eq:q=>[RODI([0,RYo,PP('rez',-.33)+q.dz*.5]),FLOOR()],rules:[{t:'Rueda solo por la espalda alta',f:(a,x)=>x.c.pelvis.o[2]-(PP('rez',-.33)+x.q.dz*.5)>=.24},R_.info('Nunca sobre la zona lumbar')]}));
N11.push(ESP({id:'toracRod',grp:'k',n:'Extensión torácica en rodillo',sub:'Glúteos en el suelo · extiende sobre el rodillo',labs:['Rodillo bajo la espalda alta, manos en la nuca','Extiende sobre el rodillo, abre el pecho','Vuelve sin hundir la zona lumbar'],St:['esp_alta','pec_med'],
  pre:q=>{const u=ease(q.u);q.pel=[0,.13,0];q.rp=PP('trp',-66);q.lf=lerp(8,2,u);q.tf=lerp(14,-22,u);q.nf=lerp(20,-4,u)},eq:()=>[RODI([0,RYo,PP('tz',-.34)]),FLOOR()],rules:[{t:'La zona lumbar no se arquea',f:a=>a.lf>=-4},R_.info('Mueve el rodillo un poco y repite en otra vértebra')]}));
const AD_F=s=>({f:nrm([s*.85,0,-.5]),u:nrm([s*.5,0,.85])});
N11.push(ROLL({id:'rodAd',n:'Rodillo en aductores',sub:'Cara interna del muslo · de la ingle a la rodilla',St:['aductores:L'],yaw:2.3,cam:[.1,.3,-.1],dist:3.6,labs:['Boca abajo, cara interna del muslo en el rodillo','Rueda suave hacia la rodilla','Vuelve hacia la ingle, sin apuro'],base:{pel:[0,.225,0],rp:86,lf:-4,tf:-6,nf:-18},
  pre:q=>{q.dx=lerp(.07,-.07,ease(q.u));q.pel=[q.dx,.225,-.46]},legs:q=>({R:{fk:{hf:-6,kn:4,ha:4,af:-38}},L:{ik:{A:[q.dx+PP('aax',.47),PP('aay',.13),PP('aaz',-1.03)],...AD_F(1),pole:[1,.15,.5]}}}),
  arms:()=>both(s=>palm([s*.16,.017,.36],s,[s*.2,-1,-.3])),eq:q=>[RODI([PP('adx',.29)+q.dx*.5,RYo,PP('adz',-.57)],nrm([.42,0,1]),.17),FLOOR()],rules:[R_.info('Presión suave: es una zona sensible'),R_.info('No ruedes sobre la rodilla')]}));
N11.push(ROLL({id:'rodLat',n:'Rodillo en lateral del muslo',sub:'De lado · de la cadera a sobre la rodilla',St:['gluteo:L','cuad:L'],yaw:-.12,cam:[0,.35,0],dist:3.9,labs:['De lado, antebrazo y pie de adelante apoyan','Rueda hacia sobre la rodilla','Vuelve hacia la cadera'],base:{pel:[0,.33,0],rr:-68,nl:10},
  pre:q=>{q.dx=lerp(-.08,.1,ease(q.u))},adjust:(q,c)=>{const S=c.S(1);return [q.dx+.45-S[0],PP('rly',.325)-S[1],-S[2]]},
  legs:(q,c)=>({L:pieL(c,1,PP('rlf',.2)),R:flat(PP('rrx',-.28)+0,PP('rrz',.3),20,0,[.1,1,.5])}),arms:(q,c)=>({L:{ik:{G:[.46,.017,FA+.05],h:[0,0,1],n:[0,-1,0],pole:[0,-1,-.3],flat:1}},R:cintura(c,-1)}),
  eq:q=>[RODI([PP('rlx',-.27)+q.dx*.5,RYo,0],[0,0,1],.2),FLOOR()],rules:[R_.info('Si duele mucho, carga más el pie de adelante')]}));
N11.push(ROLL({id:'rodGlu',n:'Rodillo en glúteo',sub:'Tobillo sobre la rodilla contraria',St:['gluteo:L'],yaw:-.95,cam:[0,.4,.05],labs:['Sentado en el rodillo, cruza un tobillo','Inclínate al glúteo cruzado y rueda','Pausa en los puntos tensos'],base:{pel:[0,.25,0],rp:-34,rr:-1,nf:12},
  pre:q=>{q.dz=lerp(-.05,.07,ease(q.u));q.pel=[.02,PP('gly',.283),q.dz];q.rp=-atras(PP('gly',.283),q.dz,-.47,.604)},legs:(q,c)=>{const R=flat(-.12,.44,-4,0,[-.1,1,.3]),l=solveLeg(-1,R,c);return {R,L:cruza(l.K,1)}},arms:()=>manosAtras(-.47),
  eq:q=>[RODI([0,RYo,PP('glz',.0)+q.dz*.5]),FLOOR()],rules:[R_.info('Rueda lento y respira'),R_.info('Haz lo mismo con el otro lado')]}));
/* tobillo de s cruzado sobre la rodilla contraria (K) */
function cruza(K,s,dy=.1,ab=1){return {ik:{A:add(K,[s*.03,dy,-.045]),f:nrm([-s*.55,.05,.85]),u:nrm([s*.85,.1,.55]),pole:[s*ab,-.05,.05]}}}
N11.push(ROLL({id:'rodDor',n:'Rodillo en dorsal',sub:'De lado · bajo la axila, brazo estirado',St:['dorsal:L'],yaw:-.15,cam:[.15,.3,0],dist:3.8,mob:['hombro'],labs:['De lado, rodillo bajo la axila','Rueda hasta la mitad de las costillas','Vuelve hacia la axila'],base:{pel:[0,.222,0],rr:PP('drr',-76),nl:-6},
  pre:q=>{q.dx=lerp(-.06,.07,ease(q.u));q.pel=[q.dx-.1,.222,0]},legs:(q,c)=>{const L={fk:{hf:38,kn:70,ha:PP('dha',-17),af:-10}},l=solveLeg(1,L,c);return {L,R:{ik:{A:add(l.A,[-.03,.11,.0]),f:l.ft.z,u:l.ft.y,pole:[0,.05,1]}}}},
  arms:q=>({L:{fk:{sf:174,sa:10,el:8,pr:40}},R:palm([.3,.017,.37],-1,[-.2,1,-.6],[0,0,1])}),eq:q=>[RODI([PP('dox',.3)+q.dx*.5-.1,RYo,0],[0,0,1],.17),FLOOR()],rules:[R_.info('Buen paso antes de dominadas y press')]}));
/* ---------- calentamiento de pie ---------- */
const parado=()=>both(s=>flat(s*.16,0,s*8,0,[s*.2,.1,1]));
N11.push({id:'circCadera',grp:'v',n:'Rotación de cadera',sub:'Manos en la cintura · círculos amplios',P:['core'],Sx:['gluteo'],cam:[0,1,0],dist:3.9,yaw:-.7,sup:['foot','hand'],mob:['cadera'],base:{pel:[0,.93,0],rp:0,rr:0,w:0},
  keys:[{q:{w:0,c:.4},lab:'Manos en la cintura, pies al ancho de hombros'},{q:{w:1,c:.4},d:2.4,lab:'Círculos amplios con la cadera'},{q:{w:0,c:.4},d:2.4,lab:'Ahora hacia el otro lado'}],
  pre:q=>{const t=q.w*2*Math.PI,x=.085*Math.sin(t),z=.075*Math.cos(t);q.pel=[x,.925,z];q.rp=-z/.5*DG;q.rr=x/.5*DG;q.nf=z*70;q.nl=0},legs:parado,arms:(q,c)=>both(s=>cintura(c,s)),eq:()=>[FLOOR()],
  rules:[{t:'Los hombros casi no se mueven',f:(a,x)=>Math.hypot(x.c.Sm()[0],x.c.Sm()[2])<=.07},R_.info('Rodillas sueltas, sin dolor')]});
const manoPared=(x,y,z,s=-1)=>({ik:{G:[x,y,z],h:[0,1,0],n:[Math.sign(x),0,0],pole:[s*.3,-1,-.5],flat:1}});
N11.push({id:'balPierna',grp:'v',n:'Balanceo de pierna',sub:'Afírmate de la pared · adelante y atrás',P:['flexores:L','gluteo:L'],Sx:['isquios:L'],cam:[0,.95,0],dist:4,yaw:1.05,sup:['foot'],mob:['cadera'],base:{pel:[-.02,.95,0],rp:0,a:-20},
  keys:[{q:{a:-24,c:.6},lab:'Mano en la pared, tronco quieto'},{q:{a:58,c:.8},d:.85,lab:'Pierna adelante, sin forzar'},{q:{a:-24,c:.6},d:.85,lab:'Y atrás, suelta'}],
  pre:q=>{q.rp=q.a<0?-q.a*.14:-q.a*.05;q.nf=-q.rp},legs:q=>({R:flat(-.09,0,-4,0,[-.1,.1,1]),L:{fk:{hf:q.a,kn:6+26*Math.exp(-((q.a-2)**2)/420),ha:3,af:-6}}}),arms:q=>({R:manoPared(-.52,1.36,.12),L:{fk:{sf:-q.a*.35,sa:16,el:14,pr:60}}}),eq:()=>[paredLado(-.52),FLOOR()],
  rules:[derecho(9),R_.info('Diez a quince por lado')]});
N11.push({id:'paloHombro',grp:'v',n:'Rotación de hombros con palo',sub:'Agarre ancho · de adelante hacia atrás',P:['delt_ant','delt_post'],Sx:['trapecio'],St:['pec_med'],cam:[0,1.25,0],dist:3.9,yaw:-.85,sup:['foot'],mob:['hombro'],base:{pel:[0,.95,0],t:-62},
  keys:[{q:{t:-62,c:.3},h:.25,lab:'Agarre ancho, brazos estirados'},{q:{t:90,c:.7},d:1.5,lab:'Pasa el palo sobre la cabeza'},{q:{t:PP('plt',214),c:.7},d:1.4,h:.25,lab:'Hasta atrás, sin doblar los codos'},{q:{t:90,c:.7},d:1.4},{q:{t:-62,c:.3},d:1.5,lab:'Vuelve por el mismo camino'}],
  legs:parado,arms:(q,c)=>{const S=c.Sm(),w=PP('plw',.52),r=Math.sqrt(.662**2-(w-.17)**2),t=q.t*D;q.bar=[0,S[1]+r*Math.sin(t),S[2]+r*Math.cos(t)];return both(s=>handle([s*w,q.bar[1],q.bar[2]],[-s,0,0],[s*.3,-Math.cos(t)*0-1,-.3]))},
  eq:(q,c,x)=>{const m=mid(pal(x.arms[0]),pal(x.arms[1]));return [cap([-.72,m[1],m[2]],[.72,m[1],m[2]],.013,'el palo',{grip:1,col:[.62,.45,.26]}),FLOOR()]},
  rules:[{t:'Brazos estirados',f:a=>Math.max(a.elbL,a.elbR)<=24},derecho(6),R_.info('Si cuesta, abre más el agarre')]});
N11.push({id:'abreCadera',grp:'v',n:'Abrir y cerrar la cadera',sub:'Rodilla arriba y afuera, en círculo',P:['flexores:L','gluteo:L'],Sx:['aductores:L','core'],cam:[0,.95,0],dist:3.9,yaw:-.5,sup:['foot','hand'],mob:['cadera'],base:{pel:[-.03,.955,0],h:12,b:3,k:22},
  keys:[{q:{h:12,b:3,k:22,c:.2},h:.2,lab:'De pie, manos en la cintura'},{q:{h:92,b:2,k:95,c:.8},d:.8,lab:'Levanta la rodilla al frente'},{q:{h:66,b:58,k:95,c:1},d:.8,lab:'Ábrela hacia el costado'},{q:{h:14,b:8,k:34,c:.4},d:.7,lab:'Baja y repite'},{q:{h:66,b:58,k:95,c:1},d:.8,lab:'Ahora el círculo al revés'},{q:{h:92,b:2,k:95,c:.8},d:.8},{q:{h:12,b:3,k:22,c:.2},d:.7}],
  legs:q=>({R:flat(-.08,0,-4,0,[-.1,.1,1]),L:{fk:{hf:q.h,ha:q.b,kn:q.k,af:-10}}}),arms:(q,c)=>both(s=>cintura(c,s)),eq:()=>[FLOOR()],rules:[derecho(5),R_.info('La cadera de apoyo queda firme')]});
const RT=[[{tr:0,ry:0,e:0},.0,.4,'En cuatro apoyos, mano en la nuca'],[{tr:-24,lr:-4,nr:-14,rp:90,e:1},1.2,.2,'Lleva el codo hacia la mano de apoyo'],[{tr:42,lr:6,nr:26,rp:80,e:1},1.7,.6,'Gira el codo hacia el techo, síguelo con la mirada'],[{tr:0,lr:0,nr:0,rp:80,e:0},1.2]].map(([q,d,h,lab])=>({q:{lr:0,nr:0,c:.7,...q},d,h,lab}));
N11.push({id:'giroCuad',grp:'v',n:'Rotación torácica en cuadrupedia',sub:'Mano en la nuca · codo hacia el techo',P:['esp_alta'],Sx:['core'],St:['pec_med:L'],cam:[0,.5,.05],dist:3.4,yaw:-.7,sup:TODO,mob:['columna'],base:{...CUAD,tr:0,lr:0,nr:0,nf:0},keys:RT,init:cuadInit,legs:(q,c,x,ex)=>({L:tuck(ex.K[0][0],ex.K[0][2]),R:tuck(ex.K[1][0],ex.K[1][2])}),
  arms:(q,c,x,ex)=>({R:manoCuad(ex,1),L:nuca(c,1,.35)}),eq:()=>[FLOOR()],rules:[{t:'La cadera no gira',f:(a,x)=>Math.abs(x.c.pelvis.x[1])<=.05},R_.info('Sin dolor; gana rango de a poco')]});
/* ---------- elevación lateral en banco inclinado ---------- */
N11.push({id:'elevLatIncl',grp:'f',n:'Elevación lateral inclinada',sub:'De lado en banco inclinado · sube a la horizontal',P:['delt_lat:R'],Sx:['trapecio:R'],cam:[0,.95,0],dist:3.9,yaw:.1,sup:TODO,mob:['hombro'],base:{pel:[-.05,.74,0],rr:-40,nl:12},keys:kU('De lado en el banco, brazo colgando','Sube hasta la horizontal','Baja lento, tensión constante',1.1,.25,1.8),
  legs:()=>({L:flat(-.24,.12,4,0,[.0,.1,1]),R:flat(-.5,-.08,-10,0,[-.2,.1,1])}),
  arms:(q,c)=>{const S=c.S(-1),t=lerp(PP('ei0',-78),0,ease(q.u))*D,v=[-Math.cos(t),Math.sin(t),lerp(PP('eiz',.5),.12,ease(q.u)**1.5)],G=add(S,mS(nrm(v),.645));return {R:handle(G,[0,0,1],[-.2,.2,-1]),L:{ik:{G:add(c.S(1),[.3,PP('ely',-.32),.1]),h:nrm([.3,-1,.1]),n:[-1,-.2,0],pole:[1,.5,0],flat:1}}}},
  eq:(q,c,x)=>{const a=50*D,X=[-Math.cos(a)*0+Math.sin(40*D),Math.cos(40*D),0],n=[-Math.cos(40*D),Math.sin(40*D),0],B=add(L2W(c.thorax,[.0,-.05,0]),mS(n,-PP('eib',.2))),P=[];for(let i=-2;i<=2;i++){const C=add(B,mS(X,i*.12-.06));P.push(cap(add(C,[0,0,-.1]),add(C,[0,0,.1]),.032,'el banco',{sup:TODO,col:PAD}))}const e=add(B,mS(X,-.42)),t=add(B,mS(X,.1));P.push(cap(add(t,mS(n,-.05)),[t[0]+.02,.03,0],.024,'el soporte',{col:PAINT}),box([.25,.025,0],[.42,.025,.04],'la base',{sup:['foot'],col:PAINT}),box([.6,.025,0],[.03,.025,.24],'la base',{col:PAINT}));return [...P,...dumbbell(x.arms[1].hf),FLOOR()]},
  rules:[{t:'Codo casi estirado',f:a=>a.elbR<=27},R_.info('Peso liviano: aquí el hombro trabaja desde el inicio')]});
/* ---------- estiramientos ---------- */
const EST=o=>({grp:'v',P:[],Sx:[],sup:TODO,mob:['cadera'],cam:[0,.8,.1],dist:3.9,yaw:-1.1,eq:()=>[FLOOR()],...o});
const kE=(a,b,c='Vuelve lento y cambia de lado',d=1.8,h=2.4)=>[{q:{u:0,c:0},h:.5,lab:a},{q:{u:1,c:1},d,h,lab:b},{q:{u:0,c:0},d:1.5,lab:c}];
const caja=(C,h,n)=>box(C,h,n,{sup:TODO,col:PAD});
const talonA=(x,y,z)=>({A:[x,y+.045,z],f:nrm([Math.sign(x)*.1,1,.2]),u:nrm([0,.2,-1]),pole:[Math.sign(x)*.1,1,.2]});
N11.push(EST({id:'isqBanco',n:'Estiramiento de isquiotibiales',sub:'Talón en un banco bajo · espalda recta',St:['isquios:L','gemelos:L'],keys:kE('Talón sobre un banco bajo, rodilla estirada','Inclínate desde la cadera, espalda recta · 30 s'),base:{pel:[0,.935,0]},yaw:-1.2,cam:[0,.8,.25],
  pre:q=>{const u=ease(q.u);q.pel=[0,.93,lerp(.02,-.02,u)];q.rp=lerp(6,46,u);q.lf=lerp(0,4,u);q.nf=-lerp(0,14,u)},legs:q=>({L:{ik:talonA(.1,.4,lerp(.722,.705,ease(q.u)))},R:flat(-.1,.02,-6,0,[-.1,.1,1])}),
  arms:(q,c)=>both(s=>{const l=solveLeg(1,{ik:talonA(.1,.4,lerp(.722,.705,ease(q.u)))},c),t=nrm(sub(l.K,l.H)),n=nrm(perp([0,1,0],t)),k=lerp(.45,1.3,ease(q.u)),P=k<1?mixv(l.H,l.K,k):mixv(l.K,l.A,k-1);return {ik:{G:add(P,[s*.068,lerp(.068,.03,ease(q.u)),0]),h:nrm([-s*.15,t[1],t[2]]),n:nrm([-s*.75,-.9,-.3]),pole:[s*.9,.2,-.6],flat:1}}}),
  eq:()=>[caja([.1,.2,.78],[.2,.2,.16],'el banco'),FLOOR()],rules:[{t:'Espalda recta',f:a=>Math.abs(a.lf)<=8},R_.info('Siente el tirón atrás del muslo, no en la rodilla')]}));
N11.push(EST({id:'pechoPuerta',n:'Estiramiento de pecho',sub:'Antebrazo en el marco de la puerta',St:['pec_med:L','delt_ant:L'],mob:['hombro'],keys:kE('Antebrazo en el marco, codo a la altura del hombro','Avanza y gira al lado contrario · 30 s'),yaw:.75,cam:[.15,1.1,0],base:{pel:[0,.93,-.1]},
  pre:q=>{const u=ease(q.u);q.pel=[lerp(0,-.03,u),.925,lerp(-.12,-.02,u)];q.ry=lerp(0,-20,u);q.tr=lerp(0,-12,u);q.nr=lerp(0,-10,u);q.rp=2},
  legs:q=>{const u=ease(q.u);return {L:flat(.12,-.22,8,lerp(0,24,u),[.1,.1,1]),R:(()=>{const r=flat(-.1,.14,-6,0,[-.1,.1,1]);return r})()}},
  arms:()=>({L:wallPalm(.55,1.73,.02,1),R:{fk:{sf:4,sa:10,el:16,pr:60}}}),eq:()=>[box([.58,1.05,.08],[.09,1.05,.05],'el marco de la puerta',{sup:TODO,col:PARED}),box([-.58,1.05,.08],[.09,1.05,.05],'el marco',{col:PARED}),box([0,2.16,.08],[.67,.06,.05],'el marco',{col:PARED}),FLOOR()],
  rules:[{t:'Codo cerca de la altura del hombro',f:(a,x)=>Math.abs(x.arms[0].E[1]-x.arms[0].S[1])<=.12},R_.info('Sin dolor en el hombro: baja un poco el codo si molesta')]}));
const MU0={pel:[0,.388,-.03],rp:17,lf:30,tf:35,nf:-24,tr:0,lr:0,nr:0,...PF('L',.16,.46,{yaw:4,pole:[.2,.3,1]}),...PF('R',-.12,-.88,{hl:74,yaw:-2,pole:[-.05,-.4,1]}),...MQ('R',[-.17,.012,.378],[0,0,1],[0,-1,0],[-.6,.2,-1]),...MQ('L',[.075,.012,.385],[0,0,1],[0,-1,0],[.2,.6,-1])};
const MUv=MQ('L',[.66,.6,.3],[1,-.1,.1],[0,-.5,1],[.2,-.4,-1]);
N11.push(LIB2({id:'mundial',grp:'v',n:'El mejor estiramiento del mundo',sub:'Zancada larga · codo abajo y giro',P:[],St:['flexores:R','isquios:L','esp_alta','pec_med:L'],cam:[0,.55,0],dist:4.3,yaw:-1.05,mob:['cadera','columna'],base:{...MU0},
  keys:kB([[MU0,0,.4,'Zancada larga, manos junto al pie'],[{pel:[0,.38,-.02],rp:16,lf:38,tf:42,tr:-8,...MQ('L',[.03,.03,.55],[-.1,0,1],[0,-1,0],[.1,-1,-.2])},1.4,.8,'Baja el codo hacia el tobillo de adelante'],[{pel:[0,.388,-.02],rp:17,lf:31,tf:33,tr:16,lr:4,nr:10,...MUv},.8],[{pel:[0,.392,-.02],rp:17,lf:28,tf:28,tr:44,lr:8,nr:24,...MQ('L',[.34,1.3,.2],[.1,1,0],[.8,0,.5],[.4,-.2,-1])},.9,1.2,'Gira el tronco y abre el brazo al techo'],[{pel:[0,.388,-.02],rp:17,lf:31,tf:33,tr:16,lr:4,nr:10,...MUv},.8],[MU0,.7,.1,'Vuelve y repite']].map(k=>[{lr:0,nr:0,...k[0]},...k.slice(1),])).map(k=>({...k,q:{...k.q,c:k.q.c??0}})),
  rules:[{t:'Rodilla de adelante sobre el pie',f:(a,x)=>Math.abs(x.legs[0].K[0]-x.legs[0].A[0])<=.14},R_.info('La rodilla de atrás no toca el suelo')]}));
const PAL_L=o=>({ik:{A:[PP('pax',-.13),.062,PP('paz',.27)],f:nrm([-.8,0,.6]),u:nrm([.6,.05,.8]),pole:[1,-.1,.5]}});
N11.push(EST({id:'palomaP',n:'Postura de la paloma',sub:'Pierna de adelante doblada · inclina el tronco',St:['gluteo:L','flexores:R'],cam:[0,.35,.05],dist:3.6,yaw:-.95,keys:kE('Pierna adelante doblada, la de atrás estirada','Inclina el tronco sobre la pierna · 30 s'),base:{pel:[0,.17,0],rp:52,lf:-26,tf:-22,nf:0},
  pre:q=>{const u=ease(q.u);q.rp=lerp(PP('pr0',50),PP('pr1',52),u);q.lf=lerp(-26,24,u);q.tf=lerp(-22,24,u);q.nf=lerp(2,8,u);q.pel=[0,PP('py',.17),0]},
  legs:(q,c)=>({L:PAL_L(),R:(()=>{const H=c.H(-1),dy=H[1]-.13,A=[H[0]-.01,.13,H[2]-Math.sqrt(.858**2-dy*dy)];return {ik:{A,f:nrm([0,-.64,-.77]),u:nrm([0,-.77,.64]),pole:[0,-1,.05]}}})()}),
  arms:(q,c)=>both(s=>palm([s*lerp(.2,.17,ease(q.u)),.013,lerp(.36,.82,ease(q.u))],s,[s*.6,lerp(.2,.4,ease(q.u)),-1])),rules:[{t:'Cadera cuadrada al frente',f:(a,x)=>Math.abs(x.c.pelvis.x[1])<=.05},R_.info('Si molesta la rodilla, acerca el talón a la cadera')]}));
N11.push(EST({id:'mariposa',n:'Mariposa (aductores)',sub:'Plantas juntas · pecho adelante',St:['aductores'],cam:[0,.35,.12],dist:3.1,yaw:-.7,keys:kE('Sentado, plantas de los pies juntas','Pecho adelante, baja las rodillas suave · 30 s','Vuelve lento'),base:{pel:[0,.115,-.05]},
  pre:q=>{const u=ease(q.u);q.pel=[0,.115,-.06];q.rp=lerp(4,34,u);q.lf=lerp(0,6,u);q.nf=lerp(0,-8,u)},legs:q=>both(s=>({ik:{A:[s*.055,.055,.3],f:nrm([s*.1,0,1]),u:nrm([s,.1,0]),pole:[s,lerp(.34,.12,ease(q.u)),.1]}})),
  arms:q=>both(s=>({ik:{G:[s*.05,.13,.4],h:nrm([-s*.5,-.55,.7]),n:nrm([-s*.1,-1,-.35]),pole:[s*1,.1,-.5],flat:1}})),rules:[{t:'Espalda recta',f:a=>Math.abs(a.lf)<=10},R_.info('Las rodillas bajan solas, sin rebotes')]}));
const HI=[[{a:0,rp:80,tr:0,lr:0,pz:0},0,.4,'En cuatro apoyos'],[{a:1,rp:PP('hrp',99),tr:PP('htr',44),lr:8,pz:-.06},1.8,1.8,'Pasa el brazo por debajo, hombro al suelo'],[{a:0,rp:84,tr:4,lr:0,pz:0},1.2],[{a:-1,rp:80,tr:-46,lr:-8,pz:0},1.3,1,'Abre ese brazo hacia el techo'],[{a:0,rp:80,tr:0,lr:0,pz:0},1.3,0,'Vuelve y repite']].map(([q,d,h,lab])=>({q:{...q,c:q.a?1:0},d,h,lab:lab||''}));
N11.push(EST({id:'hiloAguja',n:'Hilo en la aguja',sub:'En cuatro apoyos · gira la espalda alta',St:['esp_alta','delt_post:R'],mob:['columna'],cam:[0,.45,.1],dist:3.4,yaw:-.6,keys:HI,base:{...CUAD,tr:0,lr:0,nr:0,a:0,pz:0},init:cuadInit,
  pre:q=>{q.pel=[0,.52,-.18+q.pz];q.nr=q.a<0?q.a*20:0;q.nf=q.a>0?-6*q.a:0},legs:(q,c,x,ex)=>({L:tuck(ex.K[0][0],ex.K[0][2]),R:tuck(ex.K[1][0],ex.K[1][2])}),
  arms:(q,c,x,ex)=>{const S=c.S(-1),g=ex.G[1],u=Math.max(0,q.a),v=Math.max(0,-q.a),T1=[PP('hx',.36),.045,PP('hz',.24)],T2=add(S,[-.12,.585,.02]);
    const G=u>0?add(mixv(g,T1,u),[0,.1*Math.sin(Math.PI*u),0]):add(mixv(g,T2,v),[-.28*Math.sin(Math.PI*v),0,.05*Math.sin(Math.PI*v)]);
    return {L:{ik:{G:add(ex.G[0],[0,0,0]),h:[0,0,1],n:[0,-1,0],pole:[1,.4,-.5],flat:1}},R:u>0?{ik:{G,h:nrm(mixv([0,0,1],[1,-.05,-.1],u)),n:nrm(mixv([0,-1,0],[0,.6,-.8],Math.min(1,u*1.2))),pole:[-1,.5,-.3],flat:1}}:{ik:{...manos({mL:1,mR:Math.min(1,v*4),GL:G,GR:G,HL:[0,0,1],HR:[0,0,1],NL:[0,-1,0],NR:nrm(mixv([0,-1,0],[-.3,0,-1],Math.min(1,v*1.5))),QL:[0,0,-1],QR:[-.6,-.2,-1]},c).R.ik}}}},
  rules:[{t:'La cadera queda sobre las rodillas',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[2]-l.H[2])<=.16)},R_.info('Respira y gira desde la espalda alta')]}));
const N9=[[{f:1},0,.6,'Sentado, rodillas a 90° hacia un lado'],[{f:-1},1.8,.6,'Gira las rodillas al otro lado'],[{f:1},1.8,0,'Vuelve lento, tronco erguido']].map(([q,d,h,lab])=>({q:{...q,c:.4},d,h,lab}));
N11.push(EST({id:'giro9090',grp:'k',n:'Rotaciones 90/90 de cadera',sub:'Sentado · rodillas de un lado al otro',P:['gluteo'],Sx:['aductores'],cam:[0,.35,.15],dist:3.4,yaw:-.55,keys:N9,base:{pel:[0,.115,0],rp:-22,nf:12,f:1},
  pre:q=>{const w=Math.sin(q.f*Math.PI/2);q.w=w;q.ry=5*w;q.nr=-5*w},
  legs:q=>both(s=>{const a=q.w*PP('n9',78)*D,b=a*.9;return {ik:{A:[s*.26,lerp(.075,.05,Math.abs(q.w)),.44],f:nrm([s*.15,0,1]),u:nrm([Math.sin(b),Math.cos(b),0]),pole:[Math.sin(a),Math.cos(a),-.1]}}}),
  arms:()=>both(s=>palm([s*.24,.013,-.42],s,[s*.1,.2,-1],nrm([s*.6,0,-.8]))),rules:[{t:'Los glúteos no se despegan',f:(a,x)=>x.c.pelvis.o[1]<=.14},R_.info('Cuando puedas, hazlo sin apoyar las manos')]}));
N11.push(EST({id:'ranaS',n:'Rana (aductores)',sub:'Rodillas abiertas · cadera atrás despacio',St:['aductores'],cam:[0,.35,0],dist:3.6,yaw:-.75,keys:kE('Antebrazos en el suelo, rodillas bien abiertas','Lleva la cadera atrás despacio · 30 s','Vuelve adelante'),base:{pel:[0,.35,-.12],rp:93,nf:-14},
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.34,.31,u),lerp(-.1,-.3,u)];q.rp=lerp(92,PP('rnr',88),u);q.nf=lerp(-16,-12,u)},legs:q=>both(s=>({ik:{A:[s*PP('rnx',.44),.06,-.62],...AD_F(s),pole:[s,-.35,PP('rnp',.5)]}})),
  arms:(q,c)=>both(s=>palm([s*.17,.017,PP('rng',.66)],s,[s*.2,-1,-.3])),rules:[{t:'Pies alineados con las rodillas',f:(a,x)=>x.legs.every(l=>Math.abs(l.K[0]-l.A[0])<=.1)},R_.info('Pon algo blando bajo las rodillas')]}));
N11.push(EST({id:'isqSentado',n:'Estiramiento de isquios sentado',sub:'Una pierna estirada · inclínate desde la cadera',St:['isquios:L','lumbar'],cam:[0,.4,.25],dist:3.4,yaw:-1,keys:kE('Sentado, una pierna estirada','Inclínate con la espalda recta · 30 s'),base:{pel:[0,.115,-.1]},
  pre:q=>{const u=ease(q.u);q.pel=[0,.115,-.1];q.rp=lerp(2,33,u);q.lf=lerp(0,14,u);q.tf=lerp(0,14,u);q.nf=lerp(0,-8,u);q.ry=lerp(0,4,u)},
  legs:q=>({L:{ik:talonA(.11,.012,lerp(.766,.751,ease(q.u)))},R:{ik:{A:[-.0,.055,.27],f:nrm([.15,0,1]),u:nrm([-1,.1,.1]),pole:[-1,.16,.1]}}}),
  arms:q=>both(s=>{const u=ease(q.u);return {ik:{G:[.11+s*lerp(.075,.06,u),lerp(.13,.1,u),lerp(.32,.7,u)],h:nrm([-s*.12,-.25,1]),n:nrm([-s*.8,-.6,0]),pole:[s*.8,.5,-.6],flat:1}}}),rules:[{t:'Rodilla estirada',f:a=>a.kneeL<=14},R_.info('Respira lento; no rebotes')]}));
N11.push(EST({id:'pirifSilla',grp:'k',n:'Estiramiento de piriforme sentado',sub:'Tobillo sobre la rodilla · inclina el tronco',St:['gluteo:L'],cam:[0,.75,.05],dist:3.6,yaw:-.8,keys:kE('Sentado, tobillo sobre la rodilla contraria','Inclínate con la espalda recta · 30 s'),base:SENT,
  pre:q=>{const u=ease(q.u);q.rp=lerp(2,20,u);q.lf=lerp(0,5,u);q.tf=lerp(0,8,u);q.nf=-lerp(0,10,u)},legs:(q,c)=>{const R=piesSent().R,l=solveLeg(-1,R,c);return {R,L:cruza(l.K,1,.105,1)}},
  arms:(q,c)=>{const R=piesSent().R,lR=solveLeg(-1,R,c),l=solveLeg(1,cruza(lR.K,1,.105,1),c),m=mixv(l.K,l.A,.12);return {L:palmOn(add(m,[0,.066,0]),[0,1,0],[-.3,-.1,1],[1,.3,-.7]),R:palmOn(add(mixv(l.K,l.A,.86),[0,.06,-.005]),[0,1,0],[.4,-.1,.9],[-1,.3,-.7])}},
  eq:()=>[...sillaCasa(),FLOOR()],rules:[{t:'Espalda recta',f:a=>Math.abs(a.lf)<=6},R_.info('Perfecto en las pausas del trabajo')]}));
N11.push(EST({id:'psoasPie',n:'Estiramiento de psoas de pie',sub:'Paso largo atrás · cadera adelante',St:['flexores:R','cuad:R'],Sx:['gluteo:R'],cam:[0,.85,0],dist:4.2,yaw:-1.15,keys:kE('Paso largo atrás, pierna de atrás estirada','Aprieta el glúteo y lleva la cadera adelante · 30 s'),base:{pel:[0,.86,-.1]},
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.86,.8,u),lerp(-.1,.1,u)];q.rp=lerp(2,-6,u);q.nf=lerp(0,4,u)},legs:q=>({L:flat(.11,.3,4,0,[.1,.1,1]),R:flat(-.11,-.44,-4,lerp(20,40,ease(q.u)),[-.05,-.1,1])}),arms:(q,c)=>both(s=>cintura(c,s)),
  rules:[{t:'Rodilla de adelante no pasa la punta',f:(a,x)=>x.legs[0].K[2]-x.legs[0].A[2]<=.16},{t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=8},R_.info('No arquees la zona lumbar')]}));
N11.push(EST({id:'pechoPiso',n:'Estiramiento de pecho en el suelo',sub:'Boca abajo · gira el cuerpo al lado contrario',St:['pec_med:L','delt_ant:L'],mob:['hombro'],cam:[.05,.3,0],dist:3.7,yaw:-.7,keys:kE('Boca abajo, un brazo estirado al costado','Gira el cuerpo al lado contrario · 30 s'),base:{pel:[0,.115,-.2],rp:90,ry:0,rr:0,nr:0},
  pre:q=>{const u=ease(q.u),t=PP('pst',52)*u;q.t=t;giraA(q,ROLA(t));q.nr=-14+14*u;q.nf=-4},
  adjust:(q,c)=>{const S=c.S(1);return [.16-S[0],lerp(.115,.105,q.t/52)-S[1],.27-S[2]]},
  legs:(q,c)=>({L:{fk:{hf:0,kn:3,ha:3,af:-40}},R:(()=>{const u=q.t/52,H=c.H(-1);if(u<.02)return {fk:{hf:0,kn:3,ha:3,af:-40}};return {fk:{hf:lerp(0,6,u),kn:lerp(3,34,u),ha:lerp(3,-6,u),af:lerp(-40,-24,u)}}})()}),
  arms:(q,c)=>({L:palm([.785,.017,.27],1,[.2,1,-.3],[1,0,.05]),R:palm([lerp(-.36,-.3,q.t/52),.015,lerp(.24,.2,q.t/52)],-1,[-.4,1,-.6],[0,0,1])}),rules:[{t:'Brazo estirado al costado',f:a=>a.elbL<=16},R_.info('Respira lento, sin hormigueo en la mano')]}));
/* orientación boca abajo (cabeza hacia +z) girada t grados levantando el lado derecho */
function ROLA(t){const c=Math.cos(t*D),s=Math.sin(t*D);return [c,-s,0,0,0,0,1,0,-s,-c,0,0,0,0,0,1]}
N11.push(EST({id:'cuadLado',n:'Estiramiento de cuádriceps acostado',sub:'De lado · lleva el pie al glúteo',St:['cuad:R','flexores:R'],cam:[-.1,.3,0],dist:3.8,yaw:Math.PI-.35,keys:kE('De lado, toma el pie de arriba','Llévalo al glúteo, cadera adelante · 30 s'),base:{...ladoIzq,lf:-4,tf:-6},
  pre:q=>{const u=ease(q.u);q.lg={hf:lerp(-2,-12,u),kn:lerp(139,143,u),ha:2,af:-44}},legs:(q,c)=>(hombrosA(c,s=>s<0?[-.01,-.01,-.05]:[0,0,0]),{L:{fk:{hf:24,kn:34,ha:0,af:-10}},R:{fk:q.lg}}),
  arms:(q,c)=>{const l=solveLeg(-1,{fk:q.lg},c),G=L2W(l.ft,[-.0,.03,.06]);return {L:{fk:{sf:174,sa:14,el:18,pr:40}},R:handle(G,nrm(sub(l.ft.o,G)),[-.2,1,-.6])}},rules:[{t:'Rodillas juntas, sin abrir la de arriba',f:(a,x)=>Math.abs(x.legs[1].K[1]-x.legs[1].H[1])<=.08},R_.info('Aprieta el glúteo para no arquear la espalda')]}));
/* ---------- kinesiología: pelota, toalla, banda y mesa ---------- */
const PEL=(C,r=.034)=>cap(C,C,r,'la pelota',{sup:TODO,grip:1,soft:1,col:[.78,.86,.2]});
const KIN=o=>({grp:'k',P:[],Sx:[],sup:TODO,mob:['tobillo'],cam:[0,.75,.05],dist:3.4,yaw:-1,...o});
const vaiven=(a,b,c,d=1.4)=>[{q:{u:0,c:.3},h:.3,lab:a},{q:{u:1,c:1},d,h:.3,lab:b},{q:{u:0,c:.3},d,lab:c}];
const manosMuslo=(q,c)=>both(s=>manoMuslo(c,s));
const pieAlto=(x,z,yaw,hl,y0,pole)=>flatH(x,z,yaw,hl,y0,pole||[Math.sign(x)*.25,.2,1]);
N11.push(KIN({id:'pelPie',n:'Pelota de tenis bajo el pie',sub:'Sentado · del talón a la base de los dedos',St:['gemelos:R'],cam:[-.05,.55,.15],dist:2.8,yaw:-1.15,base:SENT,keys:vaiven('Pie descalzo sobre la pelota','Rueda hacia el talón, presión moderada','Rueda hacia la base de los dedos',1.6),
  legs:q=>({L:piesSent().L,R:pieAlto(-.14,lerp(.22,.36,ease(q.u)),-5,0,.066)}),arms:manosMuslo,eq:q=>[...sillaCasa(),PEL([-.14,.034,lerp(.29,.36,ease(q.u))]),FLOOR()],rules:[{t:'El talón no se apoya',f:(a,x)=>x.legs[1].A[1]>=.12},R_.info('Molesto está bien; dolor punzante no')]}));
N11.push(KIN({id:'pelTrap',n:'Pelota de tenis en trapecio',sub:'Espalda a la pared · dobla y estira las rodillas',St:['trapecio:L'],Sx:['cuad'],mob:['hombro'],cam:[0,1.05,-.05],dist:3.9,yaw:-1.1,base:{pel:[0,.92,0]},keys:vaiven('Pelota entre la pared y el trapecio','Dobla las rodillas: la pelota rueda','Estíralas y vuelve',1.7),
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.93,.79,u),0];q.rp=-7;q.nf=5;q.nl=0},legs:()=>both(s=>flat(s*.13,.2,s*7,0,[s*.2,.1,1])),arms:()=>both(s=>({fk:{sf:4,sa:9,el:12,pr:70}})),
  eq:(q,c)=>{const u=ease(q.u),P=L2W(c.thorax,[PP('ptx',.095),lerp(.2,.265,u),PP('ptz',-.125)]);return [PEL(P),{...paredAtras(PP('ptw',-.215)),sup:[]},FLOOR()]},rules:[{t:'Rodillas dobladas solo un poco',f:a=>a.kneeL<=75},R_.info('Nunca sobre la columna')]}));
N11.push(KIN({id:'pelGlu',n:'Pelota en glúteo (piriforme)',sub:'Sentado en el suelo · pelota bajo el glúteo',St:['gluteo:L'],mob:['cadera'],cam:[0,.35,.05],dist:3.3,yaw:-.8,base:{pel:[0,.17,0],rp:-24,nf:10},keys:vaiven('Pelota bajo el glúteo, manos atrás','Busca el punto tenso y respira','Muévete muy poco y repite',1.6),
  pre:q=>{const u=ease(q.u);q.pel=[lerp(.0,.03,u),PP('pgy',.183),lerp(-.02,.015,u)];q.rp=-atras(PP('pgy',.183),q.pel[2],-.45,.605);q.rr=lerp(-3,-6,u)},legs:()=>({L:flat(.17,.4,6,0,[.4,1,.3]),R:flat(-.14,.42,-6,0,[-.2,1,.3])}),arms:()=>manosAtras(-.45),
  eq:(q,c)=>[PEL([.095+q.pel[0]*.5,.034,PP('pgz',-.01)+q.pel[2]*.5]),FLOOR()],rules:[R_.info('Alivia la tensión que a veces imita una ciática')]}));
N11.push(KIN({id:'pelPec',n:'Pelota en pectoral',sub:'De frente a la pared · mueve el brazo',St:['pec_med:L'],mob:['hombro'],cam:[.1,1.15,.1],dist:3.4,yaw:1.85,base:{pel:[0,.93,0]},keys:vaiven('Pelota bajo la clavícula, contra la pared','Sube el brazo por la pared','Bájalo sin soltar la pelota',1.8),
  pre:q=>{q.rp=4;q.nr=-34;q.nf=0},legs:()=>({L:flat(.11,-.06,6,0,[.1,.1,1]),R:flat(-.11,-.22,-6,8,[-.1,.1,1])}),
  arms:q=>{const u=ease(q.u);return {L:{ik:{G:[lerp(.62,.42,u),lerp(1.12,1.84,u)-.03,PP('ppw',.212)-.03],h:nrm([lerp(.9,.15,u),lerp(-.1,1,u),0]),n:[0,0,1],pole:[.9,-.6,-.5],flat:1}},R:wallPalm(-.27,1.3,PP('ppw',.212),-1)}},
  eq:(q,c)=>{const S=c.S(1);return [PEL([.115,S[1]-.075,PP('ppw',.212)-.036]),{...pared(PP('ppw',.212)),sup:TODO},FLOOR()]},rules:[R_.info('Presión suave, lejos del hueso del hombro')]}));
N11.push(KIN({...munecaMesa('pelAnteb','Pelota en antebrazo','Antebrazo sobre la mesa · rueda del codo a la muñeca',[],['antebrazo:R'],vaiven('Antebrazo sobre la mesa, pelota debajo','Rueda del codo hacia la muñeca','Vuelve hacia el codo',1.8),()=>0,()=>180),grp:'k',cam:[-.25,.85,.2],dist:2.5,yaw:-.75,sup:TODO,mob:['muneca'],init:(c0,ex)=>{},
  arms:(q,c)=>{const S=c.S(-1),u=ease(q.u),z=lerp(.36,.22,u);return {R:{ik:{G:[S[0]-.04,.845,z],h:[0,0,1],n:[0,-1,0],pole:[-.4,-.7,-1],flat:1}},L:manoMuslo(c,1)}},
  eq:(q,c,x)=>{const r=x.arms[1],u=ease(q.u),P=mixv(r.E,r.W,lerp(.36,.72,u)),top=.76;return [...sillaCasa(),...mesaLado(top,.52),PEL([P[0],top+.034,P[2]]),FLOOR()]},rules:[{t:'Antebrazo sobre la pelota',f:(a,x)=>x.arms[1].W[1]>=.8},R_.info('Abre y cierra la mano mientras rueda')]}));
N11.push(KIN({id:'pelAprieta',n:'Apretar pelota',sub:'Codo a 90° · aprieta 5 s y suelta lento',P:['antebrazo:R'],mob:['codo'],cam:[-.1,1.15,.1],dist:2.9,yaw:-.75,base:PIE,keys:[{q:{u:0,c:.1},h:.5,lab:'Codo a 90°, pegado al cuerpo'},{q:{u:1,c:1},d:.5,h:2.4,lab:'Aprieta la pelota · 5 segundos'},{q:{u:0,c:.1},d:1.2,h:.5,lab:'Suelta lento'}],
  legs:()=>piesPie(.12),arms:q=>({R:{fk:{sf:4,sa:5,el:90,pr:20},grip:1},L:{fk:{sf:3,sa:8,el:10,pr:70}}}),eq:(q,c,x)=>{const e=ease(q.u),G=L2W(x.arms[1].hf,[0,-.075,lerp(.04,.034,e)]);return [cap(add(G,mS(x.arms[1].hf.x,-.008*e)),add(G,mS(x.arms[1].hf.x,.008*e)),lerp(.034,.029,e),'la pelota',{grip:1,soft:1,sup:TODO,col:[.78,.86,.2]}),FLOOR()]},
  rules:[{t:'Codo a 90° pegado al cuerpo',f:a=>Math.abs(a.elbR-90)<=5&&a.shR<=15},R_.info('Sin dolor: mejora el agarre y protege codo y muñeca')]}));
N11.push(KIN({id:'toallaP',n:'Arrugar toalla con los dedos',sub:'Sentado · talón quieto, trabajan los dedos',P:['gemelos:R'],cam:[-.05,.5,.2],dist:2.7,yaw:-1.0,base:SENT,keys:[{q:{u:0,k:0,c:.2},h:.3,lab:'Pie descalzo sobre la toalla'},{q:{u:0,k:1,c:.4},d:.5,lab:'Estira los dedos'},{q:{u:.5,k:0,c:1},d:.7,h:.2,lab:'Arrúgala hacia ti con los dedos'},{q:{u:.5,k:1,c:.4},d:.5},{q:{u:1,k:0,c:1},d:.7,h:.5,lab:'Talón quieto en el suelo'},{q:{u:0,k:0,c:.2},d:1.4,lab:'Estira la toalla y repite'}],
  legs:q=>{const t=12*ease(q.k)*D,r=pieAlto(-.14,.3,-4,0,.008);const f0=[r.ik.f[0],0,r.ik.f[2]],f=nrm(add(mS(f0,Math.cos(t)),[0,Math.sin(t),0])),u=nrm(add([0,Math.cos(t),0],mS(f0,-Math.sin(t))));r.ik.A=[r.ik.A[0],r.ik.A[1]+.004*q.k,r.ik.A[2]];return {L:piesSent().L,R:{ik:{...r.ik,f,u}}}},arms:manosMuslo,
  eq:q=>{const u=ease(clamp(q.u,0,1)),z1=lerp(.86,.62,u),P=[box([-.14,.004,(.2+z1)/2],[.13,.004,(z1-.2)/2],'la toalla',{sup:['foot'],col:[.8,.78,.72]})];for(let i=0;i<3;i++){const r=.004+.012*u;P.push(cap([-.26,r,.5+i*.035],[-.02,r,.5+i*.035],r,'la toalla',{sup:['foot'],soft:1,col:[.8,.78,.72]}))}return [...sillaCasa(),...P,FLOOR()]},
  rules:[{t:'Talón quieto',f:(a,x)=>Math.abs(talon(x.legs[1])[2]-.25)<=.12},R_.info('Fortalece el arco del pie')]}));
N11.push(KIN({id:'dobleMenton',n:'Retracción cervical (doble mentón)',sub:'Sentado · la cabeza va atrás sin bajar',P:['cuello'],mob:['cuello'],cam:[0,1.12,.02],dist:2.4,yaw:-1.45,base:SENT,keys:[{q:{u:0,c:.1},h:.5,lab:'Sentado, mirada al frente'},{q:{u:1,c:1},d:1.1,h:2.2,lab:'Lleva el mentón atrás, haz papada · 5 s'},{q:{u:0,c:.1},d:1.1,lab:'Suelta y repite'}],
  pre:q=>{const u=ease(q.u);q.lf=lerp(4,0,u);q.tf=lerp(15,-3,u);q.rp=0;q.nf=-(q.lf+q.tf)+lerp(0,3,u)},legs:piesSent,arms:manosMuslo,eq:()=>[...sillaCasa(),FLOOR()],rules:[{t:'La mirada sigue al frente',f:(a,x)=>Math.abs(x.c.neck.z[1])<=.09},R_.info('Como si alguien empujara tu mentón hacia atrás')]}));
const mesaF=(top,z0,z1,x0=-.5,x1=.5)=>{const P=[box([(x0+x1)/2,top-.015,(z0+z1)/2],[(x1-x0)/2,.015,(z1-z0)/2],'la mesa',{sup:TODO,col:PAD})];for(const x of[x0+.04,x1-.04])for(const z of[z0+.04,z1-.04])P.push(cap([x,0,z],[x,top-.03,z],.018,'la pata de la mesa',{col:STEEL,metal:1}));return P};
N11.push(KIN({id:'pendCod',n:'Péndulo de Codman',sub:'Brazo colgando · círculos pequeños',P:[],St:['delt_ant:R','delt_lat:R'],mob:['hombro'],cam:[0,.85,.15],dist:3.9,yaw:-.95,base:{pel:[0,.9,-.16],rp:58,nf:-6,w:0},keys:[{q:{w:0,c:.3},lab:'Mano sana en la mesa, brazo relajado'},{q:{w:1,c:1},d:2,lab:'Círculos pequeños: el cuerpo mueve el brazo'},{q:{w:2,c:.3},d:2,lab:'Deja que cuelgue, sin fuerza'}],
  pre:q=>{const t=q.w*2*Math.PI;q.pel=[.018*Math.sin(t),.9,-.16+.016*Math.cos(t)]},legs:()=>({L:flat(.14,.1,6,0,[.1,.1,1]),R:flat(-.14,-.2,-8,0,[-.1,.1,1])}),
  arms:(q,c)=>{const t=q.w*2*Math.PI,S=c.S(-1);return {L:palm([.32,PP('pct',.77),.42],1,[1,.2,-.5],[0,0,1]),R:{ik:{G:add(S,[.09*Math.sin(t+.5),-.645,.08*Math.cos(t+.5)]),h:nrm([.09*Math.sin(t+.5),-.62,.08*Math.cos(t+.5)]),n:[1,0,.2],pole:[-.4,0,-1]}}}},
  eq:()=>[...mesaF(.755,.28,.72,.12,.75),FLOOR()],rules:[{t:'Brazo colgando y relajado',f:a=>a.elbR<=25},R_.info('Un minuto suave, sin dolor')]}));
N11.push(KIN({id:'durmiente',n:'Estiramiento del durmiente',sub:'De lado · baja el antebrazo con la otra mano',St:['delt_post:L'],mob:['hombro'],cam:[.0,.3,.1],dist:3.5,yaw:-.45,base:{...ladoIzq,nl:-4},keys:[{q:{u:0,c:0},h:.5,lab:'De lado, codo a 90° al frente'},{q:{u:1,c:1},d:1.8,h:2.4,lab:'Baja suave el antebrazo hacia el suelo · 30 s'},{q:{u:0,c:0},d:1.6,lab:'Suelta lento'}],
  legs:(q,c)=>{hombrosA(c,s=>s>0?[0,.018,0]:[0,0,0]);const L={fk:{hf:42,kn:78,ha:0,af:4}},l=solveLeg(1,L,c);return {L,R:{ik:{A:add(l.A,[0,.105,0]),f:l.ft.z,u:l.ft.y,pole:[0,-.05,1]}}}},
  arms:(q,c)=>{const u=ease(q.u),S=c.S(1),a=lerp(82,24,u)*D,E=[S[0]+.02,.1,S[2]+Math.sqrt(Math.max(0,.3**2-(S[1]-.1)**2))],d=[-Math.cos(a),Math.sin(a),.04],W=add(E,mS(d,.28)),n=nrm([-Math.sin(a),-Math.cos(a),0]),h=nrm(d),G=add(add(W,mS(h,HL)),mS(n,PO));
    return {L:{ik:{G,h,n,pole:nrm(sub(E,mixv(S,W,.5)))}},R:palmOn(add(add(W,mS(d,-.03)),mS(n,-.05)),mS(n,-1),[0,-.1,1],[-.6,.8,-.2])}},
  eq:()=>[FLOOR()],rules:[{t:'Codo cerca de 90°',f:a=>Math.abs(a.elbL-90)<=14},R_.info('Sin dolor: mejora la rotación interna')]}));
/* tobillo con banda: el talón queda fijo y gira la punta del pie */
const TOBANDA=(id,n,sub,sg,labs)=>KIN({id,n,sub,P:['gemelos:R'],cam:[-.05,.45,.2],dist:2.7,yaw:-.45,base:SENT,keys:[{q:{u:0,c:.2},h:.3,lab:labs[0]},{q:{u:1,c:1},d:1.1,h:.6,lab:labs[1]},{q:{u:0,c:.2},d:1.8,lab:'Vuelve lento'}],
  legs:q=>{const u=lerp(-.45,1,ease(q.u)),y=(-4+sg*-20*u)*D,r=sg*18*u*D,f=nrm([Math.sin(y),.1,Math.cos(y)]),u0=nrm([Math.sin(r),Math.cos(r),0]);return {L:flat(.2,.24,12,0,[.3,.2,1]),R:{ik:{A:[-.13,.092,.4],f,u:nrm(perp(u0,f)),pole:[-.13,.2,1]}}}},arms:manosMuslo,
  eq:(q,c,x)=>{const l=x.legs[1],B=L2W(l.ft,[0,-.045,.12]),P=[sg*.62-.13,.09,.5],s1=L2W(l.ft,[-.06,-.078,.12]),s2=L2W(l.ft,[.06,-.078,.12]),t1=L2W(l.ft,[-.055,.022,.11]),t2=L2W(l.ft,[.055,.022,.11]),b=(a,d)=>cap(a,d,.008,'la banda',{cable:1,soft:1,sup:['foot'],col:BANDA});return [...sillaCasa(),b(s1,s2),b(t1,t2),b(s1,t1),b(s2,t2),b(sg>0?s2:s1,P),cap([P[0]+sg*.02,0,.5],[P[0]+sg*.02,.3,.5],.02,'el poste',{col:PAINT}),FLOOR()]},
  rules:[{t:'La rodilla no gira',f:(a,x)=>Math.abs(x.legs[1].K[0]+.12)<=.05},R_.info('Movimiento lento, sin dolor')]});
N11.push(TOBANDA('evers','Eversión de tobillo con banda','Banda anclada hacia adentro · planta hacia afuera',1,['Banda en el antepié, talón apoyado','Lleva el pie hacia afuera']));
N11.push(TOBANDA('invers','Inversión de tobillo con banda','Banda anclada hacia afuera · planta hacia adentro',-1,['Banda en el antepié, talón apoyado','Gira la planta hacia adentro']));
N11.push(KIN({id:'alfab',n:'Alfabeto con el tobillo',sub:'Pie en el aire · dibuja las letras',P:['gemelos:R'],cam:[-.05,.6,.2],dist:2.8,yaw:-.95,base:SENT,keys:[{q:{w:0,c:.5},lab:'Sentado, pie en el aire'},{q:{w:1,c:.8},d:2.6,lab:'Dibuja las letras con la punta del pie'},{q:{w:2,c:.5},d:2.6,lab:'Movimiento amplio y lento'}],
  legs:(q,c)=>{const t=q.w*2*Math.PI,p=26*Math.cos(t)-12,y=20*Math.sin(t*2)*.6+10*Math.sin(t),R={fk:{hf:93,kn:44,ha:3,af:0}},l=solveLeg(-1,R,c);let f=l.ft.z,u=l.ft.y,x=l.ft.x;f=nrm(add(add(mS(f,Math.cos(p*D)),mS(u,Math.sin(p*D))),mS(x,Math.sin(y*D))));u=nrm(perp(add(u,mS(x,-.3*Math.sin(y*D))),f));return {L:piesSent().L,R:{ik:{A:l.A,f,u,pole:l.th.z}}}},arms:manosMuslo,eq:()=>[...sillaCasa(),FLOOR()],
  rules:[{t:'La pierna queda quieta',f:a=>Math.abs(a.kneeR-44)<=3},R_.info('Una vez el abecedario completo')]}));
N11.push(KIN({id:'extHomB',n:'Extensión de hombro con banda',sub:'Banda al frente · brazos estirados a la cadera',P:['dorsal','delt_post'],Sx:['triceps','esp_alta'],mob:['hombro'],cam:[0,1.1,.25],dist:3.7,yaw:-1.05,base:PIE,keys:vaiven('Brazos estirados al frente, banda tensa','Lleva las manos hasta la cadera','Vuelve lento',1.2),legs:()=>piesPie(.13),
  arms:q=>both(()=>({fk:{sf:lerp(72,-8,ease(q.u)),sa:5,el:5,pr:70},grip:1})),eq:(q,c,x)=>[...x.arms.map(r=>cap(L2W(r.hf,[0,-.068,.014]),[0,1.42,1.15],.008,'la banda',{cable:1,col:BANDA})),cap([0,0,1.18],[0,1.9,1.18],.035,'el marco',{col:PAINT}),FLOOR()],
  rules:[{t:'Codos estirados',f:a=>Math.max(a.elbL,a.elbR)<=10},derecho(4),R_.info('Junta las escápulas al final')]}));
N11.push(KIN({id:'barraFlex',n:'Torsión con barra flexible',sub:'Gira y suelta lento con la mano afectada',P:['antebrazo:R'],Sx:['antebrazo:L'],mob:['muneca'],cam:[0,1.2,.15],dist:2.7,yaw:-.45,base:PIE,keys:[{q:{a:0,b:0,c:.2},h:.3,lab:'Toma la barra con las dos manos'},{q:{a:1,b:-1,c:.6},d:1,h:.3,lab:'Tuerce con la mano sana'},{q:{a:1,b:1,c:1},d:3.4,h:.3,lab:'Suelta lento con la afectada · 4 s'},{q:{a:0,b:0,c:.2},d:1,lab:'Vuelve al centro'}],legs:()=>piesPie(.12),
  arms:q=>{const g=(s,t)=>{const a=lerp(0,34,t)*D;return {ik:{G:[s*.12,1.14,.42],h:nrm([-s*.05,Math.sin(a),Math.cos(a)]),n:nrm([0,-Math.cos(a),Math.sin(a)]),pole:[s*.7,-1,-.5]},grip:1}};return {L:g(1,q.a),R:g(-1,-q.b)}},
  eq:(q,c,x)=>{const P=[],g=x.arms.map(pal),d=nrm(sub(g[0],g[1])),m=mid(g[0],g[1]);for(let i=0;i<6;i++){const a=add(m,mS(d,-.24+i*.08)),b=add(m,mS(d,-.24+(i+1)*.08));P.push(cap(a,b,.019,'la barra flexible',{grip:1,soft:1,col:i%2?[.75,.25,.2]:[.6,.18,.16]}))}return [...P,FLOOR()]},
  rules:[{t:'Codos quietos',f:a=>Math.abs(a.elbR-a.elbL)<=16},R_.info('Si no hay barra flexible, usa una toalla enrollada')]}));
N11.push(KIN({id:'pareDesliza',n:'Deslizamiento en la pared',sub:'Antebrazos en la pared · desliza hacia arriba',P:['trapecio','delt_ant'],Sx:['esp_alta'],mob:['hombro'],cam:[0,1.2,.1],dist:3.7,yaw:-1.95,base:{pel:[0,.94,0]},keys:[{q:{u:0,k:0,c:.3},h:.3,lab:'Antebrazos en la pared frente a ti'},{q:{u:1,k:0,c:1},d:1.6,h:.1,lab:'Desliza los brazos hacia arriba'},{q:{u:1,k:1,c:1},d:.6,h:.6,lab:'Separa un poco las manos al final'},{q:{u:1,k:0,c:.8},d:.6},{q:{u:0,k:0,c:.3},d:1.6,lab:'Baja lento'}],
  pre:q=>{q.rp=3},legs:()=>({L:flat(.12,.08,6,0,[.1,.1,1]),R:flat(-.12,-.14,-6,4,[-.1,.1,1])}),arms:q=>{const u=ease(q.u),zw=PP('pdw',.345);return both(s=>{const w=wallPalm(s*lerp(.2,.23,u),lerp(1.66,1.955,u),zw-.03*ease(q.k),s);w.ik.pole=[s*.25,-1,lerp(.1,.35,u)];return w})},eq:()=>[{...pared(PP('pdw',.345),.9,2.3),sup:TODO},FLOOR()],
  rules:[derecho(6),R_.info('Hombros lejos de las orejas')]}));
N11.push(KIN({id:'neuroCiat',n:'Deslizamiento neural del ciático',sub:'Sentado · la rodilla se estira mientras miras arriba',P:['cuad:R'],St:['isquios:R'],mob:['rodilla','cuello'],cam:[0,.8,.15],dist:3.4,yaw:-1.2,base:SENT,keys:vaiven('Rodilla doblada, mira hacia abajo','Estira la rodilla mientras miras arriba','Dobla la rodilla mientras miras abajo',1.3),
  pre:q=>{const u=ease(q.u);q.nf=lerp(32,-24,u);q.tf=lerp(12,0,u);q.lf=lerp(8,0,u)},legs:q=>({L:piesSent().L,R:{fk:{hf:92,kn:lerp(92,10,ease(q.u)),ha:4,af:lerp(-8,12,ease(q.u))}}}),arms:manosMuslo,eq:()=>[...sillaCasa(),FLOOR()],rules:[R_.info('Suave y continuo: nunca aguantes el tirón'),R_.info('Si hay hormigueo fuerte, detente')]}));
const DIAG=[[{g:[.27,.74,.33],rp:32,ry:16,tr:20,lr:6,nr:-6,pel:[.03,.82,-.08],c:.3},0,.3,'Banda anclada abajo, a un lado'],[{g:[-.36,1.5,.34],rp:2,ry:-14,tr:-18,lr:-6,nr:6,pel:[-.03,.92,0],c:1},1.1,.35,'Tira en diagonal hacia arriba girando el tronco'],[{g:[.27,.74,.33],rp:32,ry:16,tr:20,lr:6,nr:-6,pel:[.03,.82,-.08],c:.3},1.7,0,'Vuelve lento']].map(([q,d,h,lab])=>({q,d,h,lab}));
N11.push(KIN({id:'tironDiag',n:'Tirón diagonal con banda',sub:'De abajo a un lado hacia arriba al otro',P:['core','delt_post'],Sx:['gluteo','esp_alta'],mob:['hombro','cadera'],cam:[.1,1,.1],dist:4.4,yaw:-.55,base:{...DIAG[0].q},keys:DIAG,legs:()=>both(s=>flat(s*.2,.0,s*12,0,[s*.4,.1,1])),
  arms:q=>both(s=>handle(add(q.g,[s*.02,s*.045,0]),nrm([-s,0,.1]),[s*.9,-.5,-.6])),eq:(q,c,x)=>{const m=mid(pal(x.arms[0]),pal(x.arms[1])),P=[1.15,.14,.25];return [cap(add(m,[-.0,-.09,0]),add(m,[0,.09,0]),.013,'el agarre',{grip:1,soft:1,col:PAD}),cap(m,P,.008,'la banda',{cable:1,soft:1,sup:TODO,col:BANDA}),cap([1.18,0,.25],[1.18,.7,.25],.03,'el poste',{col:PAINT}),FLOOR()]},
  rules:[R_.espalda,R_.info('Gira con las piernas, no solo con los brazos')]}));
N11.push(KIN({id:'bisagraPalo',n:'Bisagra de cadera con palo',sub:'El palo toca cabeza, espalda alta y sacro',P:['gluteo','isquios'],Sx:['lumbar'],mob:['cadera'],cam:[0,.95,0],dist:3.9,yaw:-1.35,base:{pel:[0,.95,0]},keys:vaiven('Palo en la espalda: cabeza, espalda y sacro','Lleva la cadera atrás, sin perder contacto','Vuelve apretando los glúteos',1.6),
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.95,.89,u),lerp(0,-.17,u)];q.rp=lerp(2,64,u);q.nf=0},legs:()=>both(s=>flat(s*.13,.02,s*7,0,[s*.15,.1,1])),
  arms:(q,c)=>({R:{ik:{G:L2W(c.neck,[-.035,.02,PP('bpz',-.125)]),h:DIR(c.thorax,[.9,.1,-.35]),n:DIR(c.thorax,[.2,0,1]),pole:DIR(c.thorax,[-1,.5,-.2])},grip:1},L:{ik:{G:L2W(c.lumbar,[.035,.0,PP('bpl',-.13)]),h:DIR(c.thorax,[-.9,-.1,-.3]),n:DIR(c.thorax,[-.2,0,-1]),pole:DIR(c.thorax,[1,-.1,-.7])},grip:1}}),
  eq:(q,c)=>{const z=PP('bps',-.142);return [cap(L2W(c.pelvis,[0,-.14,z]),L2W(c.neck,[0,.34,z]),.013,'el palo',{grip:1,sup:TODO,col:[.62,.45,.26]}),FLOOR()]},rules:[{t:'Espalda recta: el palo no se despega',f:a=>Math.abs(a.lf)<=2&&Math.abs(a.tf)<=2&&Math.abs(a.nf)<=2},{t:'Rodillas apenas dobladas',f:a=>a.kneeL<=40},R_.info('Es la base del peso muerto')]}));
N11.push(KIN({id:'talonPared',n:'Deslizamiento de talón en pared',sub:'Acostado · el pie baja por la pared',P:[],St:['cuad:R'],Sx:['isquios:R'],mob:['rodilla'],cam:[0,.4,.05],dist:3.5,yaw:-1.95,base:SUP,keys:[{q:{u:0,c:.2},h:.4,lab:'Acostado, pies apoyados en la pared'},{q:{u:1,c:1},d:2.4,h:.8,lab:'Deja que el pie baje doblando la rodilla'},{q:{u:0,c:.3},d:2,lab:'Sube, con ayuda de la otra pierna si duele'}],adjust:supAdj,
  legs:(q,c)=>{const zw=c.pelvis.o[2]+PP('tpw',.36),P=(s,y)=>({ik:{A:[s*.11,y,zw-.075],f:[0,1,0],u:[0,0,-1],pole:[s*.15,1,-.4]}});return {L:P(1,PP('tpa',.9)),R:P(-1,lerp(PP('tpa',.9),PP('tpb',.52),ease(q.u)))}},arms:palmasSuelo,
  eq:(q,c)=>[{...pared(c.pelvis.o[2]+PP('tpw',.36),.8,1.5),sup:TODO},FLOOR()],rules:[{t:'La cadera no se despega',f:(a,x)=>x.c.pelvis.o[1]<=.16},R_.info('Hasta donde sea cómodo, sin forzar')]}));
N11.push(clone('kParedPlus',{id:'escapPared',n:'Flexiones escapulares en pared',sub:'Brazos estirados · junta y separa los omóplatos',P:['esp_alta'],Sx:['trapecio','pec_med'],keys:[{q:{l:13.6,k:0,c:.3},h:.4,lab:'Manos en la pared, brazos estirados'},{q:{l:14.6,k:-1,c:1},d:1,h:.5,lab:'Junta los omóplatos sin doblar los codos'},{q:{l:11.7,k:1,c:1},d:1.2,h:.5,lab:'Sepáralos empujando la pared'},{q:{l:13.6,k:0,c:.3},d:.8}],
  legs:(q,c)=>{hombrosA(c,s=>L2W(c.thorax,[-s*.012*Math.abs(q.k),0,PP('eps',.034)*q.k]).map((v,i)=>v-c.thorax.o[i]));return {L:flat(.11,0,6,0,[0,.1,1]),R:flat(-.11,0,-6,0,[0,.1,1])}},
  rules:[{t:'Codos estirados todo el tiempo',f:a=>Math.max(a.elbL,a.elbR)<=16},{t:'Cuerpo en línea recta',f:a=>Math.abs(a.hipFL)<=6},R_.info('Movimiento corto y controlado')]}));
N11.push(KIN({id:'mesaDesliza',n:'Deslizamiento de brazo en mesa',sub:'Mano sobre una toalla · inclina el tronco',P:[],St:['dorsal:R','delt_ant:R'],mob:['hombro'],cam:[0,.95,.2],dist:3.6,yaw:-1.1,base:SENT,keys:vaiven('Sentado, mano sobre una toalla en la mesa','Desliza la mano adelante inclinando el tronco','Vuelve lento',1.8),
  pre:q=>{const u=ease(q.u);q.rp=lerp(4,32,u);q.nf=-lerp(2,16,u)},legs:piesSent,arms:(q,c)=>({R:palm([-.2,PP('mdy',.79),lerp(.4,.73,ease(q.u))],-1,[-.8,-.5,-.6]),L:palm([.13,PP('mdy',.79)-.005,.4],1,[.8,-.5,-.6])}),
  eq:(q,c,x)=>{const z=lerp(.4,.73,ease(q.u));return [...sillaCasa(),...mesaF(.765,.27,1.02,-.55,.3),box([-.2,.77,z],[.09,.005,.12],'la toalla',{sup:TODO,col:[.8,.78,.72]}),FLOOR()]},rules:[{t:'Espalda larga',f:a=>Math.abs(a.lf)<=6},R_.info('Llega hasta donde no duela')]}));
N11.push(KIN({id:'bastonFlex',n:'Elevación asistida con bastón',sub:'Acostado · el brazo sano ayuda al otro',P:['delt_ant:L'],St:['dorsal:R'],mob:['hombro'],cam:[0,.45,-.2],dist:3.6,yaw:-1.05,base:SUP,adjust:supAdj,keys:[{q:{t:34,c:.2},h:.4,lab:'Acostado, toma el palo con ambas manos'},{q:{t:162,c:1},d:2.4,h:.8,lab:'El brazo sano lleva al otro hacia arriba'},{q:{t:34,c:.2},d:2.4,lab:'Baja lento, hasta donde no duela'}],
  legs:()=>both(doblada),arms:(q,c)=>{const S=c.Sm(),t=q.t*D,B=add(S,[0,(.652)*Math.sin(t),.652*Math.cos(t)]);q.b=B;const d=[0,Math.sin(t),Math.cos(t)],n=[0,-Math.cos(t),Math.sin(t)];return both(s=>grip([s*.22,B[1],B[2]],[1,0,0],n,[s*.6,.2,1]))},eq:(q,c,x)=>{const m=mid(pal(x.arms[0]),pal(x.arms[1]));return [cap([-.42,m[1],m[2]],[.42,m[1],m[2]],.013,'el palo',{grip:1,sup:TODO,col:[.62,.45,.26]}),FLOOR()]},
  rules:[{t:'Codos casi estirados',f:a=>Math.max(a.elbL,a.elbR)<=26},R_.info('Hasta donde no duela')]}));
N11.push(KIN({...munecaMesa('isoMuneca','Isométrico de muñeca hacia arriba','Palma abajo · la otra mano frena',['antebrazo:R'],[],[{q:{w:0,m:.0,c:.1},h:.3,lab:'Antebrazo en la mesa, palma abajo'},{q:{w:0,m:1,c:.2},d:.9,h:.2,lab:'Pon la otra mano encima'},{q:{w:0,m:1,c:1},d:.4,h:2.4,lab:'Intenta subir la muñeca: nada se mueve · 10 s'},{q:{w:0,m:1,c:.2},d:.5},{q:{w:0,m:0,c:.1},d:.9,lab:'Suelta y descansa'}],()=>0,()=>180,{ayuda:q=>q.m,rules:[{t:'La muñeca no se mueve',f:a=>Math.abs(a.wfR)<=4},R_.info('Fuerza moderada, sin dolor')]}),
  legs:(q,c)=>{hombrosA(c,s=>s>0?[-.02,-.01,.045]:[0,0,0]);return piesSent()},arms:(q,c)=>{const R={fk:{sf:28,sa:PP('isa',4),tw:PP('itw',-24),el:62,pr:180,wf:0},grip:1},r=solveArm(-1,R,c),U=palmOn(L2W(r.hf,[0,-.07,-.05]),mS(r.hf.z,-1),r.hf.x,[1,-.5,-.3]).ik,M=manoMuslo(c,1).ik,t=ease(q.m),G=add(mixv(M.G,U.G,t),[0,.1*Math.sin(Math.PI*t),0]);return {R,L:{ik:{...(q.m<.6?M:U),G}}}},eq:(q,c,x)=>{const r=x.arms[1],top=Math.min(r.E[1],r.W[1])-.036;return [...sillaCasa(),...mesaF(top,.14,r.W[2]-.035,-.62,.04),FLOOR()]}}));
const mango=(id,n,sub,keys,wf,pr,wd,eqx,rules)=>{const b=munecaMesa(id,n,sub,['antebrazo:R'],[],keys,wf,pr);return KIN({...b,arms:(q,c)=>{const o=b.arms(q,c);o.R.fk.wd=wd(q);return o},eq:(q,c,x)=>{const r=x.arms[1],top=Math.min(r.E[1],r.W[1])-.036;return [...sillaCasa(),...mesaLado(top,r.W[2]-.035),...eqx(r.hf,q),FLOOR()]},rules:[b.rules[0],...rules],mob:['muneca'],cam:[-.25,.85,.2],dist:2.4,yaw:-.7,sup:TODO})};
N11.push(mango('desvRad','Desviación con martillo','Pulgar arriba · sube y baja la cabeza del martillo',[{q:{u:0,c:.3},h:.3,lab:'Antebrazo de lado, pulgar arriba'},{q:{u:1,c:1},d:1.2,h:.3,lab:'Sube la cabeza del martillo'},{q:{u:0,c:.3},d:1.8,lab:'Baja lento: solo mueve la muñeca'}],()=>0,()=>90,q=>lerp(PP('w0',-18),PP('w1',18),ease(q.u)),hf=>martillo(hf),[{t:'El codo no se mueve',f:a=>Math.abs(a.elbR-62)<=3},R_.info('Toma el mango más corto si pesa mucho')]));
N11.push(mango('dedosBanda','Abrir dedos contra banda','Elástico alrededor de los dedos',[{q:{u:0,c:.2},h:.4,lab:'Elástico alrededor de los dedos'},{q:{u:1,c:1},d:.8,h:.8,lab:'Abre la mano contra el elástico'},{q:{u:0,c:.2},d:1.4,lab:'Vuelve lento'}],q=>lerp(8,-8,ease(q.u)),()=>90,()=>0,(hf,q)=>{const P=[],e=ease(q.u),rx=lerp(.045,.062,e),rz=lerp(.036,.058,e);let p=null;for(let i=0;i<=14;i++){const t=i/14*2*Math.PI,k=L2W(hf,[rx*Math.cos(t),-.1-.02*e,.022+rz*Math.sin(t)]);if(p)P.push(cap(p,k,.0055,'el elástico',{grip:1,soft:1,sup:TODO,col:[.85,.3,.2]}));p=k}return P},[R_.info('Equilibra el agarre: ayuda en el codo de tenista')]));
N11.push(KIN({id:'triBanda',n:'Extensión de tríceps con banda',sub:'Codos pegados · estira hacia abajo',P:['triceps'],mob:['codo'],cam:[0,1.15,.15],dist:3.4,yaw:-1.05,base:PIE,keys:vaiven('Codos pegados al cuerpo','Estira los brazos hacia abajo','Vuelve controlado',1.1),legs:()=>piesPie(.13),pre:q=>{q.rp=4;q.nf=-4},
  arms:q=>both(()=>({fk:{sf:8,sa:5,el:lerp(112,6,ease(q.u)),pr:75},grip:1})),eq:(q,c,x)=>[...x.arms.map(r=>cap(L2W(r.hf,[0,-.068,.014]),[0,2.05,.62],.008,'la banda',{cable:1,sup:TODO,soft:1,col:BANDA})),cap([-.5,2.07,.64],[.5,2.07,.64],.02,'el marco',{col:PAINT}),cap([.5,0,.64],[.5,2.07,.64],.03,'el marco',{col:PAINT}),cap([-.5,0,.64],[-.5,2.07,.64],.03,'el marco',{col:PAINT}),FLOOR()],
  rules:[{t:'Codos quietos junto al cuerpo',f:a=>Math.max(a.shL,a.shR)<=16},derecho(6),R_.info('Hombros abajo')]}));
N11.push(KIN({id:'arrozM',n:'Mano en cubo de arroz',sub:'Abre, cierra y gira la mano dentro',P:['antebrazo:R'],mob:['muneca'],cam:[-.1,.75,.15],dist:3,yaw:-.85,base:SENT,keys:[{q:{r:20,y:0,c:.4},h:.2,lab:'Mete la mano en el arroz'},{q:{r:100,y:.6,c:1},d:1,lab:'Gira y abre la mano dentro'},{q:{r:150,y:1,c:1},d:.8,lab:'Cierra el puño apretando el arroz'},{q:{r:60,y:.4,c:1},d:1},{q:{r:20,y:0,c:.4},d:.9,lab:'Sigue hasta sentir el antebrazo'}],pre:q=>{q.rp=14;q.nf=6;q.rr=2},
  legs:()=>({L:piesSent().L,R:flat(-.13,.34,-4,0,[-.2,.2,1])}),arms:(q,c)=>({L:manoMuslo(c,1),R:(()=>{const t=q.r*D,G=[-.4,PP('azy',.475)-.045*q.y,.24];return {ik:{G,h:nrm([-.12,-1,.05]),n:nrm([Math.sin(t),0,-Math.cos(t)*.9]),pole:[-1,.2,-.6],flat:1}}})()}),
  eq:()=>{const P=[],C=[-.42,.0,.24],R=.125;for(let i=0;i<14;i++){const a=i/14*2*Math.PI,p=[C[0]+R*Math.cos(a),.34,C[2]+R*Math.sin(a)],b=[C[0]+R*Math.cos(a),.54,C[2]+R*Math.sin(a)];P.push(cap(p,b,.02,'el cubo',{sup:TODO,soft:1,col:[.72,.76,.8]}))}P.push(cap([C[0],.5,C[2]],[C[0],.505,C[2]],.001,'el arroz',{sup:TODO,soft:1,grip:1}),disc([C[0],.495,C[2]],[0,1,0],R,.006,'el arroz',{sup:TODO,grip:1,soft:1,col:[.93,.9,.8]}));P.push(box([-.42,.165,.24],[.17,.165,.17],'el piso del cubo',{col:PAD}));return [...sillaCasa(),...P,FLOOR()]},
  rules:[{t:'La mano trabaja dentro del cubo',f:(a,x)=>pal(x.arms[1])[1]<=.52},R_.info('Uno a dos minutos por mano')]}));
N11.push(clone('remoReneg',{id:'planchaPunos',grp:'k',n:'Plancha sobre mancuernas',sub:'Muñeca recta · sin doblarla hacia atrás',P:['core'],Sx:['delt_ant','triceps','pec_med'],keys:[{q:{t:0,c:.5},h:.8,lab:'Manos en las mancuernas, muñeca recta'},{q:{t:0,c:1},d:1.2,h:2,lab:'Mantén la plancha, abdomen firme'},{q:{t:0,c:.5},d:1.2,lab:'Respira: así no duele la muñeca'}],
  rules:[{t:'Cuerpo en línea',f:a=>Math.abs(a.hipFL)<=12},{t:'Muñecas rectas',f:a=>Math.max(Math.abs(a.wfL),Math.abs(a.wfR))<=14},R_.info('También puedes apoyar los puños cerrados')]}));
N11.push(KIN({id:'pieCorto',n:'Pie corto (arco activo)',sub:'Acerca la base del dedo gordo al talón',P:['gemelos:R'],cam:[-.05,.4,.2],dist:2.4,yaw:-1.2,base:SENT,keys:[{q:{u:0,c:.1},h:.4,lab:'Pie apoyado y relajado'},{q:{u:1,c:1},d:.9,h:2.2,lab:'Sube el arco sin encoger los dedos · 5 s'},{q:{u:0,c:.1},d:.9,lab:'Relaja y repite'}],
  legs:q=>{const e=ease(q.u),r=flat(-.14,.32-.018*e,-7,0,[-.25,.2,1]);r.ik.A=add(r.ik.A,[0,.006*e,0]);r.ik.f=nrm(add(r.ik.f,[0,-.045*e,0]));r.ik.u=nrm(perp([-.07*e,1,0],r.ik.f));return {L:piesSent().L,R:r}},arms:manosMuslo,eq:()=>[...sillaCasa(),FLOOR()],rules:[{t:'Talón y dedos siguen apoyados',f:(a,x)=>x.legs[1].A[1]<=.09},R_.info('Es un movimiento muy pequeño: se siente en la planta')]}));
const HOR=[[{t:[.12,.16,.1],pel:[-.05,.93,-.01],rp:4,c:.3},0,.2,'En un pie, el otro en el aire'],[{t:[.06,.085,.46],pel:[-.05,.77,-.1],rp:30,c:1},.8,.15,'Toca adelante, sin apoyar'],[{t:[.12,.16,.1],pel:[-.05,.92,-.01],rp:4,c:.4},.6],[{t:[.5,.085,.05],pel:[-.08,.8,-.09],rp:24,rr:3,c:1},.8,.15,'Toca al lado'],[{t:[.12,.16,.05],pel:[-.05,.92,-.01],rp:6,c:.4},.6],[{t:[.1,.15,-.54],pel:[-.05,.82,-.05],rp:34,nf:-16,c:1},.8,.15,'Toca atrás'],[{t:[.12,.16,.1],pel:[-.05,.93,-.01],rp:4,c:.3},.7]].map(([q,d,h,lab])=>({q:{nf:-4,rr:0,...q},d,h,lab:lab||''}));
N11.push(KIN({id:'relojPie',n:'Reloj en un pie',sub:'Toca con el otro pie las horas en el suelo',P:['gluteo:R','cuad:R'],Sx:['gemelos:R','core'],mob:['tobillo','rodilla'],cam:[0,.85,0],dist:4.1,yaw:-.7,base:{...HOR[0].q},keys:HOR,
  legs:q=>({R:flat(-.06,.02,-4,0,[-.12,.1,1]),L:{ik:{A:q.t,f:nrm([.1,q.t[2]<-.2?-.75:-.12,1]),u:nrm(perp([0,1,0],nrm([.1,q.t[2]<-.2?-.75:-.12,1]))),pole:[.3,.1,1]}}}),arms:(q,c)=>both(s=>cintura(c,s)),
  eq:()=>[...[[.07,.6],[.52,.17],[.1,-.55],[.38,.45],[.4,-.28]].map(([x,z])=>disc([x,.004,z],[0,1,0],.045,.004,'la marca',{sup:['foot'],col:[.85,.62,.12]})),FLOOR()],rules:[{t:'Rodilla de apoyo en línea con el pie',f:(a,x)=>Math.abs(x.legs[1].K[0]-x.legs[1].A[0])<=.12},R_.info('No apoyes el peso en el pie que toca')]}));
N11.push(KIN({id:'fasciaP',n:'Estiramiento de fascia plantar',sub:'Pie sobre la otra rodilla · tira los dedos atrás',St:['gemelos:L'],cam:[0,.8,.05],dist:3.1,yaw:-.7,base:SENT,keys:[{q:{u:0,c:0},h:.5,lab:'Sentado, pie sobre la otra rodilla'},{q:{u:1,c:1},d:1.2,h:2.4,lab:'Tira los dedos hacia atrás · 20–30 s'},{q:{u:0,c:0},d:1.2,lab:'Suelta y repite'}],pre:q=>{q.rp=10;q.nf=16},
  legs:(q,c)=>{const R=piesSent().R,l=solveLeg(-1,R,c),L=cruza(l.K,1,.105,1),e=ease(q.u),K=solveLeg(1,L,c),sh=nrm(sub(K.K,K.A)),z=nrm(perp([0,.12,1],sh)),a=lerp(28,-16,e)*D;L.ik.f=nrm(add(mS(z,Math.cos(a)),mS(sh,-Math.sin(a))));L.ik.u=nrm(add(mS(sh,Math.cos(a)),mS(z,Math.sin(a))));return {R,L}},
  arms:(q,c,x,ex)=>{const Ls=x&&x.legs?x.legs[0]:null,l=Ls||solveLeg(1,cruza(solveLeg(-1,piesSent().R,c).K,1,.105,1),c),T=L2W(l.ft,[0,-.055,.12]),n=mS(l.ft.y,-1);return {R:palmOn(add(T,mS(n,.012)),n,nrm(add(l.ft.x,[0,.2,0])),[-1,-.2,-.3]),L:palmOn(add(mixv(l.K,l.A,.3),[0,.062,0]),[0,1,0],[-.5,-.1,.8],[1,.3,-.7])}},
  eq:()=>[...sillaCasa(),FLOOR()],rules:[R_.info('Siente el tirón en la planta del pie'),R_.info('Ideal antes del primer paso del día')]}));
const lazo=(x,k=.86)=>{const a=x.legs.map(l=>L2W(l.th,[0,-TH*k,0])),R=.078,P=[],b=(p,q)=>cap(p,q,.012,'la banda',{sup:['thigh','shin'],soft:1,cable:1,col:BANDA}),n=x.legs[0].th.z;P.push(b(add(a[0],mS(n,R)),add(a[1],mS(n,R))),b(add(a[0],mS(n,-R)),add(a[1],mS(n,-R))));for(const [p,s] of[[a[0],1],[a[1],-1]])P.push(b(add(p,mS(n,R)),add(p,[s*R,0,0])),b(add(p,[s*R,0,0]),add(p,mS(n,-R))));return P};
N11.push(clone('puenteC',{id:'puenteBanda',grp:'k',n:'Puente con banda en rodillas',sub:'Empuja las rodillas hacia afuera',Sx:['isquios','core'],keys:[{q:{rp:-90,c:.1},h:.4,lab:'Banda sobre las rodillas, pies apoyados'},{q:{rp:-115,c:1},d:1.3,h:1.6,lab:'Sube empujando las rodillas afuera · 2 s'},{q:{rp:-90,c:.1},d:1.6,lab:'Baja lento, banda tensa'}],
  legs:()=>both(s=>flat(s*.17,.38,s*10,0,[s*.55,1,.3])),eq:(q,c,x)=>[...lazo(x),FLOOR()],rules:[{t:'Rodillas separadas, contra la banda',f:(a,x)=>x.legs[0].K[0]-x.legs[1].K[0]>=.34},R_.info('Aprieta los glúteos arriba')]}));
N11.push(KIN({id:'toracSilla',n:'Extensión de espalda alta en silla',sub:'Manos tras la cabeza · arquea sobre el respaldo',P:['esp_alta'],St:['pec_med'],mob:['columna'],cam:[0,.95,-.05],dist:3.2,yaw:-1.3,base:{...SENT,pel:[0,.56,-.13]},keys:vaiven('Manos detrás de la cabeza','Arquea la espalda alta sobre el respaldo','Vuelve lento',1.5),
  pre:q=>{const u=ease(q.u);q.rp=-3;q.lf=lerp(5,3,u);q.tf=lerp(12,-24,u);q.nf=lerp(8,-8,u)},legs:piesSent,arms:(q,c)=>both(s=>nuca(c,s,.5)),eq:()=>[...sillaCasa(),FLOOR()].map(p=>p.n==='el respaldo'||p.name==='el respaldo'?{...p,sup:TODO}:p),rules:[{t:'La zona lumbar no se arquea',f:a=>a.lf>=-2},R_.info('Mira un poco hacia arriba, sin colgar la cabeza')]}));
N11.push(KIN({id:'libroAb',n:'Rotación torácica (libro abierto)',sub:'De lado · abre el brazo de arriba',P:['esp_alta'],St:['pec_med:R'],mob:['columna'],cam:[.1,.35,.1],dist:3.5,yaw:-.35,base:{...ladoIzq,tr:0,lr:0,nr:0},keys:vaiven('De lado, brazos juntos al frente','Abre el brazo de arriba y síguelo con la mirada','Cierra lento',2),
  pre:q=>{const u=ease(q.u);q.tr=-58*u;q.lr=-14*u;q.nr=-30*u},legs:(q,c)=>{const L={fk:{hf:84,kn:88,ha:0,af:0}},l=solveLeg(1,L,c);return {L,R:{ik:{A:add(l.A,[0,.105,0]),f:l.ft.z,u:l.ft.y,pole:[1,0,.3]}}}},
  arms:(q,c)=>{const u=ease(q.u),S=c.S(-1),t=lerp(PP('lb0',-6),PP('lb1',172),u)*D,d=[0,Math.sin(t),Math.cos(t)],n=[0,-Math.cos(t),Math.sin(t)];return {L:palm([c.S(1)[0]+.02,.015,c.S(1)[2]+.58],1,[.2,.3,-1],[0,0,1]),R:{ik:{G:add(add(S,mS(d,.585)),[.02,0,0]),h:d,n,pole:[-1,.1,0],flat:1}}}},
  eq:()=>[FLOOR()],rules:[{t:'Rodillas pegadas al suelo',f:(a,x)=>x.legs[0].K[1]<=.16},R_.info('Bota el aire al abrir')]}));
N11.push(KIN({id:'talonEsc',grp:'v',n:'Estiramiento de tobillo en escalón',sub:'Talón fuera del escalón · déjalo caer',St:['gemelos'],mob:['tobillo'],cam:[0,1,.1],dist:3.9,yaw:-1.35,base:{},keys:[{q:{h:0,k:0,c:0},h:.4,lab:'Punta en el escalón, talón afuera'},{q:{h:-24,k:0,c:1},d:1.5,h:2,lab:'Deja caer el talón, rodilla estirada · 30 s'},{q:{h:-16,k:1,c:1},d:1.2,h:2,lab:'Ahora con la rodilla un poco doblada'},{q:{h:0,k:0,c:0},d:1.4,lab:'Vuelve y repite'}],
  adjust:(q,c)=>{const LL=lerp(.8685,.842,q.k),A=flatH(-.12,0,-4,q.h,.1).ik.A,H=c.H(-1),z=A[2]+.03+.05*q.k,dx=H[0]-A[0],dz=z-A[2];return [-q.pel[0],A[1]+Math.sqrt(LL**2-dz*dz-dx*dx)-H[1],z-H[2]]},legs:q=>both(s=>flatH(s*.12,0,s*4,q.h,.1,[0,.1,1])),
  arms:()=>both(s=>grip([s*.22,1.2,.45],[1,0,0],[0,-.2,1],[s*.6,-1,-.3])),eq:()=>[box([0,.05,.1],[.32,.05,.06],'el escalón',{sup:['foot'],col:PAINT}),cap([-.46,1.2,.45],[.46,1.2,.45],.018,'la baranda',{grip:1,col:STEEL,metal:1}),cap([-.46,0,.45],[-.46,1.2,.45],.022,'el soporte',{col:STEEL,metal:1}),cap([.46,0,.45],[.46,1.2,.45],.022,'el soporte',{col:STEEL,metal:1}),FLOOR()],
  rules:[{t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Afírmate de la baranda; baja suave')]}));
/* ---------- las que faltaban para el área Kine ---------- */
N11.push(KIN({id:'extPasiva',n:'Extensión pasiva con talón apoyado',sub:'Talón sobre una toalla · la rodilla baja sola',St:['isquios:R','gemelos:R'],mob:['rodilla'],cam:[0,.35,.25],dist:3.3,yaw:-1.2,base:{pel:[0,.115,-.1],rp:-30,nf:18},keys:[{q:{u:0,c:0},h:.4,lab:'Sentado, talón sobre una toalla enrollada'},{q:{u:1,c:1},d:2.4,h:2.6,lab:'Relaja el muslo: la rodilla baja por su peso'},{q:{u:0,c:0},d:1.4,lab:'Descansa y repite'}],
  legs:q=>({R:{ik:{...talonA(-.1,.0875,lerp(.752,.7765,ease(q.u)))}},L:flat(.16,.4,6,0,[.3,1,.3])}),arms:()=>manosAtras(-.64),eq:()=>[cap([-.26,.045,.79],[.06,.045,.79],.045,'la toalla enrollada',{sup:TODO,col:[.8,.78,.72]}),FLOOR()],
  rules:[{t:'La rodilla termina estirada',f:(a,x)=>x.q.u<.97?null:a.kneeR<=10},R_.info('No empujes: deja que el peso haga el trabajo')]}));
N11.push(KIN({id:'miniSent',n:'Mini sentadilla',sub:'Dobla un poco las rodillas y vuelve',P:['cuad','gluteo'],mob:['rodilla','cadera'],cam:[0,.95,0],dist:3.9,yaw:-1,base:{},keys:kU('De pie, pies al ancho de caderas','Dobla un poco las rodillas, cadera atrás','Estira apretando los glúteos',1.3,.5,1.2),
  pre:q=>{const u=ease(q.u);q.pel=[0,lerp(.95,.84,u),lerp(0,-.09,u)];q.rp=lerp(2,20,u);q.nf=-q.rp*.6},legs:()=>both(s=>flat(s*.14,.02,s*8,0,[s*.3,.1,1])),arms:q=>bLib({sf:lerp(14,56,ease(q.u)),sa:8,el:14,pr:70}),eq:()=>[FLOOR()],
  rules:[{t:'Corto: menos de 60° de rodilla',f:a=>a.kneeL<=60},R_.talones,R_.info('Rodillas en la línea del pie, sin dolor')]}));
N11.push(KIN({id:'rotExtBaston',n:'Rotación externa asistida con bastón',sub:'Codo pegado · el brazo sano empuja el bastón',P:[],St:['pec_med:R','delt_ant:R'],mob:['hombro'],cam:[-.05,1.12,.1],dist:3,yaw:-.3,base:PIE,keys:vaiven('Codo a 90° pegado al costado, bastón entre las manos','Con el otro brazo empuja la mano hacia afuera','Vuelve lento',1.8),legs:()=>piesPie(.12),
  arms:(q,c)=>{const R={fk:{sf:2,sa:7,el:90,tw:lerp(8,-46,ease(q.u)),pr:8},grip:1},r=solveArm(-1,R,c),G=pal(r);return {R,L:handle([G[0]+PP('rbl',.42),G[1]+.01,G[2]+lerp(0,.02,ease(q.u))],[0,-1,.2],[.8,-1,-.4])}},
  eq:(q,c,x)=>{const a=pal(x.arms[0]),b=pal(x.arms[1]),d=nrm(sub(a,b));return [cap(add(b,mS(d,-.07)),add(a,mS(d,.16)),.012,'el bastón',{grip:1,soft:1,sup:TODO,col:[.62,.45,.26]}),FLOOR()]},rules:[{t:'Codo pegado al costado',f:a=>a.shR<=15},{t:'Codo en 90°',f:a=>Math.abs(a.elbR-90)<=6},derecho(4),R_.info('Hasta donde no duela')]}));
N11.push(clone('lSubidaLat',{id:'bajadaLat',n:'Bajada lateral de escalón',sub:'De lado sobre el escalón · baja el talón al suelo',P:['cuad:R','gluteo:R'],keys:[{q:{u:1,c:.3},h:.4,lab:'De pie de lado sobre el escalón'},{q:{u:0,c:1},d:2.6,h:.15,lab:'Baja lento hasta tocar el suelo con el pie libre'},{q:{u:1,c:.8},d:1.5,lab:'Vuelve a subir con la misma pierna'}],
  rules:[{t:'Rodilla sobre el pie',f:(a,x)=>{const l=x.legs[1];return Math.abs(l.K[0]-l.A[0])<=.06}},{t:'Pelvis nivelada',f:(a,x)=>Math.abs(x.legs[0].H[1]-x.legs[1].H[1])<=.04},R_.info('Apenas toca el suelo: no te apoyes abajo')]}));
N11.push(clone('kNino',{id:'caderaAtras',n:'Movilidad de cadera en cuatro apoyos',sub:'Lleva la cadera hacia los talones y vuelve',St:['gluteo','lumbar'],keys:[{q:{w:0,c:0},h:.4,lab:'En cuatro apoyos'},{q:{w:.75,c:1},d:1.6,h:.4,lab:'Lleva la cadera atrás, hacia los talones'},{q:{w:0,c:0},d:1.5,lab:'Vuelve a cuatro apoyos'}],rules:[R_.info('Muévete solo hasta donde esté cómodo'),R_.info('Espalda larga, sin apuro')]}));
N11.push(KIN({id:'giraCuello',n:'Rotación cervical activa',sub:'Sentado derecho · gira la cabeza a cada lado',P:['cuello'],mob:['cuello'],cam:[0,1.12,.02],dist:2.4,yaw:-.35,base:SENT,keys:[{q:{g:0,c:.2},h:.3,lab:'Sentado derecho, mira al frente'},{q:{g:1,c:1},d:1.6,h:.6,lab:'Gira la cabeza lento a un lado'},{q:{g:0,c:.2},d:1.3,lab:'Vuelve al centro'},{q:{g:-1,c:1},d:1.6,h:.6,lab:'Y gira al otro lado'},{q:{g:0,c:.2},d:1.3}],
  pre:q=>{q.nr=64*q.g},legs:piesSent,arms:manosMuslo,eq:()=>[...sillaCasa(),FLOOR()],rules:[{t:'Los hombros no giran',f:(a,x)=>Math.abs(x.q.tr||0)<=1},derecho(5),R_.info('Sin forzar ni marearte')]}));
N11.push(KIN({id:'elevEscap',n:'Estiramiento del elevador de la escápula',sub:'Gira 45° y lleva la nariz a la axila',P:[],St:['cuello','trapecio:L'],mob:['cuello'],cam:[0,1.12,.02],dist:2.4,yaw:-.45,base:SENT,keys:[{q:{u:0,m:0,c:0},h:.3,lab:'Sentado derecho'},{q:{u:.55,m:0,c:.4},d:1.2,lab:'Gira la cabeza 45° y mira hacia la axila'},{q:{u:.6,m:1,c:.6},d:1,lab:'Mano en la nuca, sin tirar'},{q:{u:1,m:1,c:1},d:1,h:2.4,lab:'Ayuda suave con la mano · 30 s'},{q:{u:0,m:0,c:0},d:1.6,lab:'Vuelve lento'}],
  pre:q=>{const u=q.u;q.nr=-42*Math.min(1,u*1.8);q.nf=36*u},legs:piesSent,arms:(q,c)=>{const M=manoMuslo(c,-1),T=palmOn(L2W(c.neck,[-.02,.235,-.085]),DIR(c.neck,[-.1,.62,-.8]),DIR(c.neck,[.8,.28,.24]),DIR(c.thorax,[-1,PP('eep',.05),.35])).ik,C=add(c.S(-1),[-.22,-.02,.34]);return {L:manoMuslo(c,1),R:q.m>.001?{ik:transito(-1,c,M.ik,T,C,q.m)}:M}},
  eq:()=>[...sillaCasa(),FLOOR()],rules:[{t:'Tronco derecho',f:(a,x)=>ang(x.c.thorax.y,[0,1,0])<=5},R_.info('Siente el tirón entre el cuello y el omóplato')]}));
N11.push(KIN({id:'bombeoTob',n:'Bombeo de tobillo',sub:'Pierna en alto · punta hacia ti y lejos',P:['gemelos:R'],mob:['tobillo'],cam:[0,.4,.25],dist:3.5,yaw:-1.2,base:SUP,adjust:supAdj,keys:[{q:{a:0,c:.2},h:.2,lab:'Acostado, pierna en alto'},{q:{a:24,c:.7},d:.8,h:.2,lab:'Lleva la punta hacia ti'},{q:{a:-36,c:1},d:1,h:.2,lab:'Y luego lejos, a ritmo constante'},{q:{a:0,c:.2},d:.6}],
  legs:(q,c)=>{const H=c.H(-1),A=[H[0],.36,H[2]+Math.sqrt(.868**2-(.36-H[1])**2)],up=nrm(sub(H,A)),t=q.a*D,f0=nrm(perp([0,1,0],up));return {L:doblada(1),R:{ik:{A,f:nrm(add(mS(f0,Math.cos(t)),mS(up,Math.sin(t)))),u:nrm(add(mS(up,Math.cos(t)),mS(f0,-Math.sin(t)))),pole:[0,1,.1]}}}},arms:palmasSuelo,
  eq:(q,c,x)=>{const l=x.legs[1],p=mixv(l.K,l.A,.62);return [box([p[0],(p[1]-.098)/2,p[2]],[.17,(p[1]-.098)/2,.17],'el cojín',{sup:TODO,col:[.45,.5,.6]}),FLOOR()]},rules:[{t:'La rodilla queda estirada',f:a=>a.kneeR<=12},R_.info('Baja la hinchazón: 20 veces cada hora si está inflamado')]}));
N11.push(KIN({id:'isoTob',n:'Isométricos de tobillo',sub:'El pie empuja la pared y nada se mueve',P:['gemelos:R'],mob:['tobillo'],cam:[-.05,.55,.15],dist:2.9,yaw:.62,base:SENT,keys:[{q:{c:.1},h:.5,lab:'Borde del pie contra la pared'},{q:{c:1},d:.6,h:2.6,lab:'Empuja hacia afuera · 10 s, nada se mueve'},{q:{c:.1},d:.6,h:.5,lab:'Suelta. Repite adentro, arriba y abajo'}],
  legs:()=>({L:piesSent().L,R:flat(-.14,.33,-2,0,[-.1,.2,1])}),arms:manosMuslo,eq:()=>[...sillaCasa(),box([PP('itx',-.225),.16,.42],[.03,.16,.2],'la pared',{sup:TODO,col:PARED}),FLOOR()],rules:[{t:'La rodilla no se mueve',f:(a,x)=>Math.abs(x.legs[1].K[0]+.13)<=.05},R_.info('Empuja a la mitad de tu fuerza, sin dolor')]}));
N11.push(SAL2({id:'saltoUnPie',grp:'k',n:'Saltos sobre un pie',sub:'En el lugar · aterriza suave',P:['gemelos:R','cuad:R'],Sx:['gluteo:R','core'],ft:.05,dist:4,yaw:-1,
  legs:q=>({R:(()=>{const r=flat(-.06,0,-4,q.hl,[-.1,.1,1]);r.ik.A=add(r.ik.A,[0,q.fh,0]);return r})(),L:{fk:{hf:q.lh,kn:q.lk,ha:3,af:-8}}}),
  keys:[{q:{...Z2,pel:[-.03,.92,-.01],rp:6,sf:6,el:62,lh:24,lk:66,c:.4},h:.3,lab:'En un pie, rodilla un poco doblada'},{q:{...Z2,pel:[-.03,.8,-.08],rp:22,nf:-12,sf:-14,el:46,lh:26,lk:74,c:1},d:.4,lab:'Carga suave'},{q:{...Z2,pel:[-.03,1.0,0],rp:6,hl:38,sf:36,el:56,lh:44,lk:76,c:1},d:.2,lab:'Salta en el lugar'},{q:{...Z2,pel:[-.03,1.09,0],rp:5,hl:38,fh:.1,sf:40,el:56,lh:46,lk:78,c:.7},d:.17},{q:{...Z2,pel:[-.03,.99,0],rp:7,hl:32,sf:34,el:54,lh:40,lk:76,c:.8},d:.17},{q:{...Z2,pel:[-.03,.8,-.08],rp:22,nf:-12,sf:16,el:46,lh:28,lk:74,c:1},d:.26,h:.4,lab:'Aterriza suave y quédate estable'},{q:{...Z2,pel:[-.03,.92,-.01],rp:6,sf:6,el:62,lh:24,lk:66,c:.4},d:.5}],
  rules:[{t:'Rodilla en línea con el pie',f:(a,x)=>Math.abs(x.legs[1].K[0]-x.legs[1].A[0])<=.1},R_.info('Cuando domines este, avanza hacia adelante y a los lados')]}));
N11.push(KIN({id:'aprietaBalon',n:'Isométrico de aductores con balón',sub:'Boca arriba · aprieta el balón entre las rodillas',P:['aductores'],Sx:['core'],mob:['cadera'],cam:[0,.35,.1],dist:3.2,yaw:-.75,base:SUP,adjust:supAdj,keys:[{q:{u:0,c:.15},h:.5,lab:'Balón entre las rodillas, pies apoyados'},{q:{u:1,c:1},d:.7,h:2.6,lab:'Apriétalo · 10 segundos'},{q:{u:0,c:.15},d:.9,lab:'Suelta sin que se caiga'}],
  legs:q=>both(s=>flat(s*.13,.36,s*3,0,[s*lerp(.05,.0,ease(q.u)),1,.3])),arms:palmasSuelo,eq:(q,c,x)=>{const a=x.legs[0].K,b=x.legs[1].K,m=mid(a,b),r=Math.max(.05,(a[0]-b[0])/2-.052);return [cap([m[0],m[1]-.015,m[2]-.02],[m[0],m[1]-.015,m[2]-.02],r,'el balón',{sup:TODO,col:[.75,.32,.24]}),FLOOR()]},
  rules:[{t:'La cadera no se levanta',f:(a,x)=>x.c.pelvis.o[1]<=.16},R_.info('Respira: no aguantes el aire')]}));
N11.push(KIN({id:'nervMediano',n:'Deslizamiento del nervio mediano',sub:'Brazo al lado · extiende la muñeca y ladea la cabeza',P:[],St:['antebrazo:R','cuello'],mob:['hombro','codo','muneca'],cam:[-.12,1.2,0],dist:3.1,yaw:-.25,base:PIE,keys:vaiven('Brazo al lado, codo doblado, palma arriba','Estira el codo y la muñeca, ladea la cabeza al otro lado','Vuelve suave, sin aguantar',1.5),legs:()=>piesPie(.12),pre:q=>{q.nl=lerp(8,-20,ease(q.u))},
  arms:q=>{const u=ease(q.u);return {L:REST(1),R:{fk:{sf:0,sa:lerp(62,82,u),el:lerp(82,8,u),tw:PP('nmt',88),pr:0,wf:lerp(20,-52,u)}}}},eq:()=>[FLOOR()],rules:[derecho(5),R_.info('Es un vaivén: si hormiguea, hazlo más corto')]}));
N11.push(KIN({id:'siSuave',n:'Flexión craneocervical acostado',sub:'Boca arriba · un «sí» muy pequeño',P:['cuello'],mob:['cuello'],cam:[0,.35,-.35],dist:2.5,yaw:-1.35,base:SUP,adjust:supAdj,keys:[{q:{u:0,c:.15},h:.5,lab:'Boca arriba, toalla bajo la nuca'},{q:{u:1,c:1},d:1.2,h:2.4,lab:'Asiente suave: mentón hacia la garganta · 10 s'},{q:{u:0,c:.15},d:1.2,lab:'Suelta lento'}],
  pre:q=>{q.nf=lerp(4,17,ease(q.u))},legs:()=>both(doblada),arms:palmasSuelo,eq:(q,c)=>{const P=c.neck.o;return [cap([-.13,.035,P[2]-.035],[.13,.035,P[2]-.035],.035,'la toalla',{sup:TODO,soft:1,col:[.8,.78,.72]}),FLOOR()]},rules:[{t:'La cabeza no se levanta',f:(a,x)=>x.q.nf<=20},R_.info('Movimiento pequeño: los músculos de adelante no se ponen duros')]}));
EXS.push(...N11);
}
}
}
{
/* ===== Cuerpo más humano (viene de YUNQUE Kine; vale para todas las figuras) =====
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
}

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

/* encuadre: lo que se ve en el cuadro cuadrado con que se armó cada figura tiene que verse también en la ficha (más angosta) y en la tarjeta
   (más baja); si algo se sale en algún momento, centra y aleja la cámara lo justo. Los acercamientos a propósito (cuello, muñeca) se respetan. */
function encuadre(ex,asp,zoom){const k=asp.toFixed(2)+'|'+zoom,base=(ex.dist||3.4)*zoom;ex._en=ex._en||{};if(ex._en[k])return ex._en[k];
  if(!ex._pt){ex._pt=[];for(let i=0;i<36;i++){const x=solve(ex,qAt(ex,i/36*ex._dur).q);ex._pt.push(L2W(x.c.neck,[0,.27,.02]),x.c.pelvis.o,...x.arms.flatMap(r=>[r.S,r.E,L2W(r.hf,[0,-.175,0])]),...x.legs.flatMap(l=>[l.K,l.A,L2W(l.ft,[0,-.05,.18]),L2W(l.ft,[0,-.05,-.075])]))}}
  const Y0=ex.yaw??-.75,pit=.18,tv=Math.tan(.31)*.94,th=Math.tan(.31)*asp*.94,P=[],PV=[];
  for(const Y of [Y0]){const z=[Math.sin(Y)*Math.cos(pit),Math.sin(pit),Math.cos(Y)*Math.cos(pit)],x=nrm([z[2],0,-z[0]]),y=cross(z,x);for(const p of ex._pt){const v=sub(p,ex.cam),a=dot(v,x),b=dot(v,y),c=dot(v,z),m=((ex.dist||3.4)-c)*Math.tan(.31)*1.3;if(Math.abs(a)<=m&&Math.abs(b)<=m){P.push([a,b,c]);PV.push(p)}}}ex._pv=PV;
  const lado=(ox,s)=>P.reduce((m,p)=>Math.max(m,s*(p[0]-ox)/th+p[2]),0),alto=(oy,s)=>P.reduce((m,p)=>Math.max(m,s*(p[1]-oy)/tv+p[2]),0),centro=f=>{let a=-1.5,b=1.5;for(let i=0;i<22;i++){const m=(a+b)/2;f(m,1)>f(m,-1)?a=m:b=m}return (a+b)/2};
  let ox=0,oy=0;if(Math.max(lado(0,1),lado(0,-1))>base)ox=centro(lado);if(Math.max(alto(0,1),alto(0,-1))>base)oy=centro(alto);
  return ex._en[k]={ox,oy,dist:Math.max(base,lado(ox,1),lado(ox,-1),alto(oy,1),alto(oy,-1))}}

/* al girar con el dedo: distancia para que el cuerpo entero siga dentro del cuadro desde este ángulo (crece hasta 1,6 veces) */
function alejar(ex,en,tg,Y,pit,asp,mg){const P=ex._pv;if(!P||!P.length)return en.dist;const tv=Math.tan(.31)*.94,tA=mg?tv*(1-2*mg[0]):tv,tB=mg?tv*(1-2*mg[1]):tv,th=Math.tan(.31)*asp*.94,sp=Math.sin(pit),cp=Math.cos(pit),sy=Math.sin(Y),cy=Math.cos(Y);let D=en.dist;
  for(const p of P){const u=p[0]-tg[0],v=p[1]-tg[1],w=p[2]-tg[2],a=u*cy-w*sy,b=-u*sy*sp+v*cp-w*cy*sp,c=u*sy*cp+v*sp+w*cy*cp;D=Math.max(D,Math.abs(a)/th+c,b>0?b/tA+c:-b/tB+c)}
  return Math.min(D,en.dist*1.6)}
/* la cámara nunca baja del piso: el ángulo más bajo la deja a 22 cm del suelo (y a no más de 11° por debajo del centro) */
/* una pared que queda entre la cámara y la persona no se dibuja (1 = entera) */
function veloPared(P,eye,X){if(P.k!=='box'||P.name!=='la pared')return 1;const i=P.h.indexOf(Math.min(...P.h)),E=P.ej||[[1,0,0],[0,1,0],[0,0,1]],pe=sub(eye,P.c),d=dot(pe,E[i]);let al=1;
  for(const p of [X.c.pelvis.o,X.c.neck.o,X.c.thorax.o,...X.legs.flatMap(l=>[l.K,l.A])]){const pp=sub(p,P.c),e=dot(pp,E[i]);if(d*e>=0)continue;const t=d/(d-e);let f=-9;for(const j of [0,1,2])if(j!==i)f=Math.max(f,Math.abs(lerp(dot(pe,E[j]),dot(pp,E[j]),t))-P.h[j]);al=Math.min(al,lerp(.14,1,clamp(f/.3,0,1)))}
  return lerp(1,al,clamp(Math.abs(d)/.3,0,1))}
const PISO_CAM=.22,pisoPit=(ty,dist)=>Math.max(-.2,Math.asin(clamp((PISO_CAM-ty)/dist,-1,1)));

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
    const Y=V.yaw+(V.back?Math.PI:0),en=encuadre(cur,w/h,V.zoom||hooks.zoom||1),y0=cur.yaw??-.75,tg=[cur.cam[0]+Math.cos(y0)*en.ox,cur.cam[1]+en.oy,cur.cam[2]-Math.sin(y0)*en.ox],dist=alejar(cur,en,tg,Y,Math.max(V.pit,pisoPit(tg[1],en.dist)),w/h),pit=Math.max(V.pit,V._pm=pisoPit(tg[1],dist)),eye=[tg[0]+Math.sin(Y)*Math.cos(pit)*dist,tg[1]+Math.sin(pit)*dist,tg[2]+Math.cos(Y)*Math.cos(pit)*dist];
    gl.uniformMatrix4fv(uVP,false,mul(persp(.62,w/h,.05,40),look(eye,tg)));gl.uniform3fv(uE,eye);
    draw(C(T(0,-.01,0),S(2.4,.01,2.4)),SPH,[.07,.085,.11]);
    const pv=X.c.pelvis.o;draw(C(T(pv[0],.003,pv[2]),S(.4,.004,.32)),SPH,[.03,.035,.045]);
    for(const P of X.prims){if(P.hide||veloPared(P,eye,X)<.5)continue;const col=P.col||STEEL,mt=P.metal?1:0;if(P.k==='box')draw(C(T(...P.c),S(...P.h)),BOX,col,0,[0,0,0],1,mt);else if(P.k==='disc')draw(segM(sub(P.c,mS(P.ax,P.t)),add(P.c,mS(P.ax,P.t)),P.R),CYL,col,0,[0,0,0],1,mt);else if(len(sub(P.b,P.a))<1e-4)draw(C(T(...P.a),S(P.r,P.r,P.r)),SPH,col,0,[0,0,0],1,mt);else draw(segM(P.a,P.b,P.r),CYL,col,0,[0,0,0],1,mt)}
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
  cv.addEventListener('pointermove',e=>{const d=S_.drag;if(!d)return;S_.yaw=d[2]-(e.clientX-d[0])*.01;const pm=S_._pm??-.2,pt=d[3]+(e.clientY-d[1])*.006;S_.pit=clamp(pt,pm,1.1);if(pt<pm||pt>1.1){d[1]=e.clientY;d[3]=S_.pit}});
  const up=()=>{S_.drag=null;S_.idle=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  return {S:S_,pick(ex){prep(ex);if(!ex._V)verify(ex);S_.cur=ex;S_.time=0;S_.yaw=ex.yaw??-.75;S_.pit=.18;S_.idle=0},
    start(){if(S_.on)return;S_.on=true;S_.last=performance.now();requestAnimationFrame(frame)},stop(){S_.on=false},
    seek(t){prep(S_.cur);S_.time=t*S_.cur._dur;S_.play=false;S_.idle=-1e9},
    /* dibuja un ejercicio en este lienzo (para las tarjetas) y devuelve la fase */
    renderAt(V,w,h,pw,ph){prep(V.cur);return scene({pit:.18,back:false,xray:false,joints:false,...V},performance.now(),w,h,pw,ph).lab},canvas:cv}}

return {NEWG,NEWL,NEWC,NEWX,EXS,MN,MOB,ROM,rcol,viewer,verify,prep,qAt,solve,bodyShapes,collide,chain,keysOf,esc3,rulesHtml,mobHtml,verHtml,legHtml}})();
