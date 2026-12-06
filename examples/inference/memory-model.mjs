function model({params,bits,layers,kvHeads,headDim,kvBytes,tokens,block,budget,reserve}) {
 for(const [k,v] of Object.entries({params,bits,layers,kvHeads,headDim,kvBytes,tokens,block,budget,reserve})) if(!Number.isSafeInteger(v)||v<0)throw Error("invalid "+k);
 if(!params||![4,8,16,32].includes(bits)||!layers||!kvHeads||!headDim||![1,2,4].includes(kvBytes)||!block||!tokens||reserve>budget)throw Error("invalid configuration");
 const mul=(...xs)=>{const n=xs.reduce((a,b)=>a*b,1);if(!Number.isSafeInteger(n))throw Error("overflow");return n};
 const weight=Math.ceil(mul(params,bits)/8),perToken=mul(2,layers,kvHeads,headDim,kvBytes),slots=mul(Math.ceil(tokens/block),block),cache=mul(perToken,slots);
 return {weight,perToken,slots,cache,fit:Math.max(0,Math.floor((budget-reserve-weight)/cache))};
}

function metrics({sent,first,last,count}) {
 if(![sent,first,last].every(Number.isFinite)||!(sent<=first&&first<=last)||!Number.isSafeInteger(count)||count<1||(count===1&&last!==first))throw Error("invalid trace");
 return {ttft:first-sent,e2e:last-sent,tpot:count>1?(last-first)/(count-1):null};
}

function check() {
 const GiB=2**30, cfg={params:8e9,bits:4,layers:32,kvHeads:8,headDim:128,kvBytes:2,tokens:4096,block:16,budget:24*GiB,reserve:2*GiB};
 let count=0;
 const eq=(actual,expected)=>{if(actual!==expected)throw Error(`${actual} != ${expected}`);count++};
 const m=model(cfg);eq(m.weight,4e9);eq(m.perToken,131072);eq(m.cache,GiB/2);eq(m.fit,36);
 eq(model({...cfg,bits:16}).fit,14);eq(model({...cfg,kvHeads:32}).perToken,524288);eq(model({...cfg,tokens:4097}).slots,4112);eq(model({...cfg,budget:2*GiB}).fit,0);
 eq(model({...cfg,tokens:1}).slots,16);eq(metrics({sent:0,first:100,last:180,count:5}).tpot,20);eq(metrics({sent:0,first:100,last:100,count:1}).tpot,null);
 for(const bad of [{...cfg,block:0},{...cfg,reserve:cfg.budget+1},{...cfg,params:1e20}]){let rejected=false;try{model(bad)}catch{rejected=true}eq(rejected,true)}
 return {checks:count,scenarios:[4,8,16].flatMap(bits=>[2048,4096,8192].map(tokens=>({bits,tokens,...model({...cfg,bits,tokens})})))};
}

console.log(JSON.stringify(check(),null,2));
