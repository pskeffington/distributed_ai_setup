function checkExample(){
 const events=[["a","A",1],["b","A",2],["c","B",1],["d","B",3],["e","B",4],["f","A",5],["g","C",1],["h","C",2]];
 const edges=[["a","b"],["c","d"],["b","d"],["d","e"],["e","f"],["b","f"],["g","h"]];
 const clocks=Object.fromEntries(events.map(([id,p,t])=>[id,t]));
 const reach=(a,b)=>{const seen=new Set([a]),todo=[a];while(todo.length){const x=todo.pop();for(const [u,v] of edges)if(u===x&&!seen.has(v)){seen.add(v);todo.push(v)}}return seen.has(b)};
 let pairs=0;for(const [a] of events)for(const [b] of events)if(a!==b&&reach(a,b)){if(!(clocks[a]<clocks[b]))throw Error("clock violation");pairs++;}
 if(reach("g","b")||reach("b","g")||!(clocks.g<clocks.b))throw Error("counterexample invalid");
 return {events:events.length,edges:edges.length,causalPairs:pairs,converseCounterexample:"g,b"};
}
console.log(JSON.stringify(checkExample()));
