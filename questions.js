const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[r(0,a.length-1)],ln=Math.log,ex=Math.exp;
const cz=(x,d)=>x.toFixed(d).replace('.',',').replace('-','−');
const num=x=>Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const kc=x=>num(x)+'\u00a0Kč';
function build(text,c,wrong,fmt){
  const o=[c],seen=new Set([fmt(c)]);
  const add=w=>{if(o.length<4&&isFinite(w)&&w>0&&!seen.has(fmt(w))){seen.add(fmt(w));o.push(w)}};
  wrong.forEach(add);
  for(let k=1;o.length<4&&k<40;k++){add(c*(1+0.15*k));add(c/(1+0.15*k))}
  const a=o.map((w,i)=>({s:fmt(w),ok:i===0}));
  for(let i=3;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}
  return{text,opts:a.map(x=>x.s),ok:a.findIndex(x=>x.ok)};
}
const T=[
()=>{const s=pick(['kávu','čaj','polévku']),Tok=pick([15,20,25]),A=pick([40,50,60,70]),k=pick([.03,.04,.05,.06,.08]),t=pick([5,10,15,20]),e=ex(-k*t);
 return build(`Pro ${s} platí T(t) = ${Tok} + ${A}·e^{−${cz(k,2)}t}. Jaká bude teplota po ${t} minutách (t = ${t})?`,Tok+A*e,[A*e,(Tok+A)*e,Tok+A*(1-e),Tok+A*ex(k*t)],x=>cz(x,1)+' °C')},
()=>{const s=pick(['kávu','čaj','polévku']),Tok=pick([15,20,25]),A=pick([50,60,70]),k=pick([.03,.04,.05,.06]),d=Math.round(A*pick([.25,.35,.5,.6])),T=Tok+d;
 return build(`Pro ${s} platí T(t) = ${Tok} + ${A}·e^{−${cz(k,2)}t}. Za jak dlouho se ochladí na ${T} °C (T(t) = ${T})?`,ln(A/d)/k,[A/d/k,Math.abs(ln(A/T))/k,Math.log10(A/d)/k],x=>cz(x,1)+' min')},
()=>{const Tok=20,A=pick([60,70,80]),t=pick([10,15,20]),d=Math.round(A*pick([.3,.4,.5,.6])),T=Tok+d;
 return build(`Pro motor platí T(t) = ${Tok} + ${A}·e^{−kt}. Určete k, jestliže se za ${t} minut ochladí na ${T} °C (t = ${t}, T(t) = ${T}).`,ln(A/d)/t,[A/d/t,ln(A/d)*t,Math.abs(ln(A/T))/t],x=>cz(x,3))},
()=>{const Tok=pick([15,20,25]),k=pick([.05,.08,.1,.12]),t=pick([5,8,10]),d=pick([15,20,25,30]),T=Tok+d;
 return build(`Pro těleso v okolí ${Tok} °C platí T(t) = ${Tok} + (T₀ − ${Tok})·e^{−${cz(k,2)}t}. Jaká byla počáteční teplota T₀, jestliže po ${t} minutách má ${T} °C (t = ${t}, T(t) = ${T})?`,Tok+d*ex(k*t),[Tok+d*ex(-k*t),d*ex(k*t),T*ex(k*t),Tok+d/(k*t)],x=>cz(x,1)+' °C')},
()=>{const N=pick([100,200,500]),k=pick([.02,.03,.04,.05]),f=pick([2,3,4,5]);
 return build(`Pro počet bakterií platí N(t) = ${N}·e^{${cz(k,2)}t}. Za jak dlouho vzroste jejich počet na ${N*f} (N(t) = ${N*f})?`,ln(f)/k,[f/k,(f-1)/k,ln(f*N)/k,ln(f)*k],x=>cz(x,1)+' min')},
()=>{const K=pick([10,15,20,25,30,40,50])*1000,p=pick([2,3,4,5,6]),n=pick([5,6,7,8,9,10,12]),q=1+p/100;
 return build(`Pro vklad platí K(n) = ${num(K)}·${cz(q,2)}^{n}. Jaká bude částka po ${n} letech (n = ${n})?`,K*q**n,[K*p/100*n,K*(1+p/100*n),K*q**(n+1),K*q**(n-1)],kc)},
()=>{const p=pick([3,4,5,6,7,8]),q=1+p/100;
 return build(`Pro vklad platí K(n) = K₀·${cz(q,2)}^{n}. Za jak dlouho se vklad zdvojnásobí (K(n) = 2·K₀)?`,ln(2)/ln(q),[ln(2)/(p/100),100/p,2*ln(2)/ln(q),2/(p/100)],x=>cz(x,1)+' roku')},
()=>{const K0=pick([20,30,50,80])*1000,n=pick([8,10,12,15]),rt=pick([1.3,1.4,1.5,1.6,1.8,2]),K=K0*rt;
 return build(`Pro vklad platí K(${n}) = ${num(K0)}·(1 + p)^{${n}}. Jaká je roční úroková sazba p, jestliže po ${n} letech je na účtu ${num(K)} Kč (K(${n}) = ${num(K)})?`,(rt**(1/n)-1)*100,[(rt-1)/n*100,(rt-1)*100,rt**(1/n)*100],x=>cz(x,2)+' %')},
()=>{const K=pick([1,2,3,4,5])*10000,p=pick([4,5,6,8]),t=pick([3,4,5,6,8]);
 return build(`Pro vklad platí K(t) = ${num(K)}·(1 + ${cz(p/100,2)}/12)^{12t}. Jaká bude částka po ${t} letech (t = ${t})?`,K*(1+p/1200)**(12*t),[K*(1+p/100)**t,K*(1+p/100*t),K*(1+p/1200)**t,K*(1+p/1200)**(12*t+1)],kc)},
()=>{const V=pick([3,4,5,6,8])*100000,q=pick([.8,.85,.9]);
 return build(`Pro hodnotu auta platí V(t) = ${num(V)}·${cz(q,2)}^{t}. Za jak dlouho klesne hodnota na polovinu (V(t) = ${num(V/2)})?`,ln(.5)/ln(q),[.5/(1-q),ln(2)/(1-q),1/(1-q)],x=>cz(x,1)+' roku')}
];
module.exports={generate:()=>[0,1,5,2,6,3,8,4,9,7].map(i=>T[i]())};
