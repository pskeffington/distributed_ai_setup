function simulate(){
 const checks=[];
 const check=(name,ok)=>{if(!ok)throw Error(name);checks.push({name,status:"PASS"});};
 let s={epoch:1,fence:0,phase:"queued",owner:null,expires:0,commits:0,authority:true,policy:true,admission:true,reachable:{A:true,B:true},revoked:[]};
 function claim(site,now){if(!s.authority||!s.policy||!s.admission||!s.reachable[site]||s.revoked.includes(site)||s.phase!=="queued")return null;s.fence++;s.owner=site;s.expires=now+10;s.phase="running";return {epoch:s.epoch,fence:s.fence,site};}
 function commit(t,now){if(!t||!s.authority||!s.policy||!s.admission||!s.reachable[t.site]||s.revoked.includes(t.site)||s.phase!=="running"||t.epoch!==s.epoch||t.fence!==s.fence||t.site!==s.owner||now>=s.expires)return false;s.phase="committed";s.commits++;return true;}
 function expire(now){if(!s.authority||s.phase!=="running"||now<s.expires)return false;s.phase="queued";s.owner=null;return true;}
 const a=claim("A",0);check("initial claim",a?.fence===1);check("concurrent claim denied",claim("B",1)===null);
 s.reachable.A=false;check("partitioned commit denied",!commit(a,2));check("premature requeue denied",!expire(9));check("expired claim requeued",expire(10));
 const b=claim("B",10);check("new fence issued",b?.fence===2);s.reachable.A=true;check("late old worker denied",!commit(a,11));s.policy=false;check("policy outage denies commit",!commit(b,11));s.policy=true;check("current attempt commits",commit(b,12));check("duplicate commit denied",!commit(b,13));check("one terminal commit in intact ledger",s.commits===1);
 // Separate restore scenario: a snapshot predates a running attempt; the external
 // fencing and reconciliation gates are inputs, not implemented infrastructure.
 s={epoch:1,fence:0,phase:"queued",owner:null,expires:0,commits:0,authority:true,policy:true,admission:true,reachable:{A:true,B:true},revoked:[]};
 const lost=claim("A",0);const snapshot={...s,phase:"queued",fence:0,owner:null,expires:0,reachable:{...s.reachable},revoked:[]};
 s.authority=false;s.admission=false;check("authority outage denies claim",claim("B",2)===null);check("authority outage denies commit",!commit(lost,2));
 function restore(g){if(!g.oldWriterFenced||!g.cutVerified||!g.revocationsReconciled||!g.ambiguousEffectsResolved||!Number.isSafeInteger(g.newEpoch)||g.newEpoch<=s.epoch)return false;s={...snapshot,epoch:g.newEpoch,authority:true,admission:false,revoked:g.revoked.slice()};return true;}
 const good={oldWriterFenced:true,cutVerified:true,revocationsReconciled:true,ambiguousEffectsResolved:true,newEpoch:2,revoked:["A"]};
 for(const flag of ["oldWriterFenced","cutVerified","revocationsReconciled","ambiguousEffectsResolved"])check("restore rejects missing "+flag,!restore({...good,[flag]:false}));
 check("restore rejects reused epoch",!restore({...good,newEpoch:1}));check("isolated restore permitted",restore(good));check("admission closed during restore",claim("B",20)===null);
 function reopen(verified){if(!verified||!s.authority||!s.policy)return false;s.admission=true;return true;}
 check("unverified reopen denied",!reopen(false));check("reviewed reopen",reopen(true));check("revoked worker cannot claim",claim("A",20)===null);
 const fresh=claim("B",20);check("fence number reused only in new epoch",fresh?.fence===lost.fence&&fresh.epoch===2);check("pre-restore attempt rejected",!commit(lost,21));check("current recovery attempt accepted",commit(fresh,21));
 return {checks,scope:"Sequential in-memory state transitions; external fencing, epoch allocation, verified recovery cut and reconciliation are assumed inputs; no distributed runtime."};
}

console.log(JSON.stringify(simulate(),null,2));
