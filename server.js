const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {generate}=require('./questions');
const PW=process.env.TEACHER_PASSWORD||'ucitel',PORT=process.env.PORT||3000;
let G;
const fresh=(lim,pl)=>{G={phase:'lobby',qi:-1,limit:lim||120,qs:[],t0:0,players:pl||{}};Object.values(G.players).forEach(p=>{p.total=p.shown=p.gain=0;p.cur=null})};fresh();
const q=()=>G.qs[G.qi],P=()=>Object.values(G.players);
const rank=()=>P().sort((a,b)=>b.shown-a.shown||a.name.localeCompare(b.name,'cs'));
const send=(res,o)=>{res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(o))};
const body=req=>new Promise(r=>{let d='';req.on('data',c=>{d+=c;if(d.length>1e5)req.destroy()});req.on('end',()=>{try{r(JSON.parse(d||'{}'))}catch{r({})}})});
function startQ(){G.qi++;G.phase='question';G.t0=Date.now();P().forEach(p=>p.cur=null)}
function endQ(){P().forEach(p=>{p.gain=p.cur?p.cur.pts:0;p.total+=p.gain;p.shown=p.total});G.phase='reveal'}
function common(){const x=G.phase==='question'||G.phase==='reveal';return{phase:G.phase,qi:G.qi,n:G.qs.length||10,limit:G.limit,el:G.t0?(Date.now()-G.t0)/1000:0,np:P().length,q:x?{text:q().text,opts:q().opts}:null}}
http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://x'),pth=u.pathname;
  if(pth==='/'||pth==='/ucitel'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});return res.end(fs.readFileSync(path.join(__dirname,'public','index.html')))}
  const auth=req.headers['x-pw']===PW;
  if(pth==='/api/join'){const b=await body(req);let n=String(b.name||'').trim().slice(0,20);if(!n)return send(res,{err:1});
    const base=n;let i=1;while(P().some(p=>p.name===n))n=base+' '+(++i);
    const id=crypto.randomBytes(8).toString('hex');G.players[id]={name:n,total:0,shown:0,gain:0,cur:null};return send(res,{id})}
  if(pth==='/api/answer'){const b=await body(req),p=G.players[b.id],c=b.c;
    if(p&&G.phase==='question'&&!p.cur&&[0,1,2,3].includes(c)){const el=(Date.now()-G.t0)/1000,ok=c===q().ok;
      p.cur={c,pts:!ok?0:el<=G.limit?Math.round(1000*(1-el/G.limit/2)):500}}
    return send(res,{ok:1})}
  if(pth==='/api/state'){const p=G.players[u.searchParams.get('id')];if(!p)return send(res,{phase:'none'});
    const s=common(),r=rank();s.name=p.name;s.choice=p.cur?p.cur.c:null;s.score=p.shown;s.gain=p.gain;s.rank=r.indexOf(p)+1;
    s.top=r.slice(0,G.phase==='end'?10:5).map(x=>({name:x.name,score:x.shown}));if(G.phase==='reveal')s.ok=q().ok;return send(res,s)}
  if(pth==='/api/teacher'){if(!auth)return send(res,{err:1});const s=common();
    if(G.phase==='reveal')s.ok=q().ok;s.done=P().filter(p=>p.cur).length;s.cnt=[0,1,2,3].map(i=>P().filter(p=>p.cur&&p.cur.c===i).length);
    s.rank=rank().map(x=>({name:x.name,score:x.shown,done:!!x.cur}));return send(res,s)}
  if(pth==='/api/act'){if(!auth)return send(res,{err:1});const b=await body(req),a=b.a;
    if(a==='start'&&G.phase==='lobby'){G.limit=Math.max(10,+b.limit||120);G.qs=generate();startQ()}
    else if(a==='end'&&G.phase==='question')endQ();
    else if(a==='next'){if(G.phase==='question')endQ();if(G.qi+1<G.qs.length)startQ();else G.phase='end'}
    else if(a==='reset')fresh(G.limit,G.players);
    return send(res,{ok:1})}
  res.writeHead(404);res.end();
}).listen(PORT,()=>console.log('Běží na portu '+PORT));
