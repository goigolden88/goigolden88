const fs=require('fs');const {chromium}=require('playwright');
const PHI=(1+Math.sqrt(5))/2,D=Math.PI/180,f=n=>n.toFixed(1);
const GOLD='#eeb02e',INK='#16202c',CLAY='#d97757',CREAM='#faf3e6';
// Лента вдоль золотой спирали: r = R·φ^(-t/90°), ширина пропорциональна радиусу. t — против часовой, внутрь.
function band(R,a0,turn,w,g=PHI){const o=[],i=[],c=[];const kk=Math.log(g)/(Math.PI/2);const n=Math.hypot(1,kk);
 for(let t=0;t<=turn+.01;t+=3){const r=R*Math.pow(g,-t/90),a=(a0+t)*D,h=r*w;
  // нормаль к логарифмической спирали: радиальное направление, повёрнутое на её постоянный угол
  const ur=[Math.cos(a),-Math.sin(a)],ut=[-Math.sin(a),-Math.cos(a)];const N=[(ur[0]+kk*ut[0])/n,(ur[1]+kk*ut[1])/n];
  const p=[r*ur[0],r*ur[1]];c.push(p);o.push([p[0]+h*N[0],p[1]+h*N[1]]);i.push([p[0]-h*N[0],p[1]-h*N[1]]);}
 return {o,i,R,a0,turn,w,g}}
function path(b){const rs=b.R*b.w,re=b.R*Math.pow(b.g,-b.turn/90)*b.w;const L=p=>p.map(q=>f(q[0])+' '+f(q[1])).join('L');
 const ir=[...b.i].reverse();return `M${L(b.o)}A${f(re)} ${f(re)} 0 0 0 ${f(ir[0][0])} ${f(ir[0][1])}L${L(ir)}A${f(rs)} ${f(rs)} 0 0 0 ${f(b.o[0][0])} ${f(b.o[0][1])}Z`}
function bbox(pts){const x=pts.map(p=>p[0]),y=pts.map(p=>p[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]}
// звезда: n клиновидных лучей
function burst(n,r0,r1,w0,w1,rot=0,lens=()=>1){let s='';for(let k=0;k<n;k++){const a=(rot+k*360/n),l=r1*lens(k);
 s+=`<path transform="rotate(${f(a)})" d="M${f(-w0)} ${f(-r0)}L${f(-w1)} ${f(-l)}A${f(w1)} ${f(w1)} 0 0 1 ${f(w1)} ${f(-l)}L${f(w0)} ${f(-r0)}Z"/>`}return s+`<circle r="${f(r0*1.25)}"/>`}
const wrap=(bg,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" role="img" aria-label="${label}">\n<rect width="1024" height="1024" fill="${bg}"/>\n${body}\n</svg>\n`;
function spiral(bg,col,star,{a0=40,turn=400,w=.2,size=640,n=8,sr=100,g=PHI,end=null}={}){
 const b=band(100,a0,turn,w,g),bb=bbox([...b.o,...b.i]);const k=size/Math.max(bb[2]-bb[0],bb[3]-bb[1]);
 const c=band(100*k,a0,turn,w,g);const cx=512-(bb[0]+bb[2])/2*k,cy=512-(bb[1]+bb[3])/2*k;
 return wrap(bg,'Золотая спираль — буква G, в её полюсе звезда',`<g transform="translate(${f(cx)} ${f(cy)})"><path d="${path(c)}" fill="${col}"/><g fill="${star}">${burst(n,sr*.2,sr*.88,sr*.1,sr*.15)}</g></g>`)}
const H=Math.sqrt(PHI); // ×φ за пол-оборота
const base={a0:46,turn:338,w:.17,size:690,sr:112,g:H,n:8};
const V={
 '1 · золото':spiral(GOLD,INK,'#a83a1c',base),
 '2 · тёмный':spiral(INK,GOLD,CLAY,base),
 '3 · терракота':spiral(CLAY,CREAM,INK,base),
};
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1500,height:1100}});let h='<body style="margin:0;font:600 18px Inter,sans-serif;background:#fff;display:grid;grid-template-columns:repeat(3,460px)">';let q=0;
for(const [n,s] of Object.entries(V)){fs.writeFileSync('v'+(++q)+'.svg',s);const u='data:image/svg+xml;base64,'+Buffer.from(s).toString('base64');const I=(z)=>`<img src="${u}" width=${z} height=${z} style="border-radius:50%;margin:8px">`;
h+=`<div style="padding:10px">${n}<br>${I(420)}<br>${I(40)}${I(20)}<div style="background:#0d1117">${I(420)}<br>${I(40)}${I(20)}</div></div>`}
await p.setContent(h);await p.screenshot({path:'sheet.png'});for(const k of [1,2,3]){const q=await br.newPage({viewport:{width:1024,height:1024}});await q.setContent('<body style="margin:0">'+fs.readFileSync('v'+k+'.svg','utf8'));await q.screenshot({path:'avatar-'+k+'.png'})}await br.close()})();
