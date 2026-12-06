function aggregate(updates,round,base,minimum=2){
 if(!Number.isSafeInteger(round)||round<1||typeof base!=="string"||!base||!Number.isSafeInteger(minimum)||minimum<1||!Array.isArray(updates)||updates.length<minimum)throw Error("invalid round or quorum");
 const seen=new Set();let count=0,total=0;
 for(const u of updates){
  if(typeof u.client!=="string"||!u.client||seen.has(u.client)||u.round!==round||u.base!==base||!Number.isSafeInteger(u.n)||u.n<1||!Number.isFinite(u.w))throw Error("invalid update");
  seen.add(u.client);count+=u.n;total+=u.n*u.w;
  if(!Number.isSafeInteger(count)||!Number.isFinite(total))throw Error("overflow");
 }
 return total/count;
}

function local(w,client,steps,eta,mu=0){
 const initial=w;
 for(let i=0;i<steps;i++)w-=eta*(client.a*(w-client.target)+mu*(w-initial));
 return w;
}

function run(){
 const clients=[{id:"A",n:2,a:1,target:-2},{id:"B",n:8,a:4,target:3}];
 const optimum=clients.reduce((s,c)=>s+c.n*c.a*c.target,0)/clients.reduce((s,c)=>s+c.n*c.a,0);
 const loss=w=>clients.reduce((s,c)=>s+c.n*c.a*(w-c.target)**2/2,0)/10;
 const series=(steps,mu,drop=false)=>{let w=0;const rows=[{round:0,w,loss:loss(w)}];for(let round=1;round<=20;round++){let selected=drop?clients.slice(0,1):clients;const base="round-"+(round-1);w=aggregate(selected.map(c=>({client:c.id,n:c.n,w:local(w,c,steps,.1,mu),round,base})),round,base,drop?1:2);rows.push({round,w,loss:loss(w)});}return rows;};
 let assertions=0;
 const equal=(a,b)=>{if(Math.abs(a-b)>1e-10)throw Error(`${a} != ${b}`);assertions++};
 const yes=v=>{if(!v)throw Error("assertion failed");assertions++};
 const valid=[{client:"A",n:2,w:1,round:1,base:"v0"},{client:"B",n:8,w:3,round:1,base:"v0"}];
 equal(aggregate(valid,1,"v0"),2.6);equal(aggregate(valid.slice().reverse(),1,"v0"),2.6);
 equal(series(1,0)[1].w, .92);equal(optimum,92/34);
 equal(local(0,clients[0],1,.1,2),local(0,clients[0],1,.1,0));
 const a=series(1,0),b=series(5,0),c=series(5,2),d=series(5,0,true);
 yes(Math.abs(a[20].w-optimum)<.001);yes(Math.abs(b[20].w-optimum)>.1);yes(Math.abs(c[20].w-optimum)<Math.abs(b[20].w-optimum));yes(d[20].loss>a[20].loss);
 for(const bad of [[valid[0]], [valid[0],valid[0]], [valid[0],{...valid[1],round:0}], [valid[0],{...valid[1],base:"old"}], [valid[0],{...valid[1],n:0}], [valid[0],{...valid[1],w:Infinity}]]){let rejected=false;try{aggregate(bad,1,"v0")}catch{rejected=true}yes(rejected)}
 return {assertions,optimum,minimum_loss:loss(optimum),clients,scenarios:{one_step:a,five_steps:b,proximal_five_steps:c,drop_B:d}};
}
console.log(JSON.stringify(run(),null,2));
