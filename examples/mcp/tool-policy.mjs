function evaluate(principal,call,approval,now){
 const deny=reason=>({allowed:false,reason});
 if(!principal||principal.active!==true||!Number.isSafeInteger(principal.expires)||!Number.isSafeInteger(now)||now>=principal.expires||!Array.isArray(principal.scopes)||typeof principal.id!=="string"||typeof principal.tenant!=="string")return deny("identity");
 if(!call||typeof call!=="object"||Array.isArray(call)||Object.keys(call).sort().join(",")!=="args,tool")return deny("shape");
 const policy={job_status:"job:read",job_submit:"job:submit"};
 if(!Object.hasOwn(policy,call.tool)||!principal.scopes.includes(policy[call.tool]))return deny("scope");
 const a=call.args;
 if(!a||typeof a!=="object"||Array.isArray(a))return deny("arguments");
 if(call.tool==="job_status"){
   if(Object.keys(a).sort().join(",")!=="job_id"||typeof a.job_id!=="string"||!/^[a-f0-9]{32}$/.test(a.job_id))return deny("arguments");
   return {allowed:true,operation:"lookup_scoped",tenant:principal.tenant,job_id:a.job_id};
 }
 if(Object.keys(a).sort().join(",")!=="input_digest,operation"||a.operation!=="arithmetic_fixture"||typeof a.input_digest!=="string"||!/^[a-f0-9]{64}$/.test(a.input_digest))return deny("arguments");
 if(!approval||approval.used!==false||approval.principal!==principal.id||approval.tenant!==principal.tenant||approval.tool!==call.tool||approval.operation!==a.operation||approval.input_digest!==a.input_digest||!Number.isSafeInteger(approval.expires)||now>=approval.expires)return deny("approval");
 return {allowed:true,operation:"prepare_submission",tenant:principal.tenant,input_digest:a.input_digest};
}

function run(){
 const p={id:"actor-A",tenant:"tenant-A",active:true,expires:200,scopes:["job:read","job:submit"]};
 const status={tool:"job_status",args:{job_id:"a".repeat(32)}},submit={tool:"job_submit",args:{operation:"arithmetic_fixture",input_digest:"b".repeat(64)}};
 const ok={principal:p.id,tenant:p.tenant,tool:submit.tool,...submit.args,expires:150,used:false};
 const cases=[
 ["valid scoped lookup",p,status,null,100,true],
 ["valid approved submission",p,submit,ok,100,true],
 ["missing identity",null,status,null,100,false],
 ["expired identity",p,status,null,200,false],
 ["revoked identity",{...p,active:false},status,null,100,false],
 ["missing scope",{...p,scopes:[]},status,null,100,false],
 ["unlisted tool",p,{tool:"shell",args:{}},null,100,false],
 ["prototype tool name",p,{tool:"constructor",args:{}},null,100,false],
 ["unexpected tenant argument",p,{...status,args:{...status.args,tenant:"other"}},null,100,false],
 ["invalid job identifier",p,{...status,args:{job_id:"../secret"}},null,100,false],
 ["missing approval",p,submit,null,100,false],
 ["wrong tenant approval",p,submit,{...ok,tenant:"tenant-B"},100,false],
 ["changed input approval",p,{...submit,args:{...submit.args,input_digest:"c".repeat(64)}},ok,100,false],
 ["expired approval",p,submit,ok,150,false],
 ["used approval",p,submit,{...ok,used:true},100,false],
 ["wrong principal approval",p,submit,{...ok,principal:"actor-B"},100,false],
 ["arbitrary operation",p,{...submit,args:{...submit.args,operation:"shell"}},ok,100,false],
 ["caller supplied principal",p,{...submit,principal:"actor-B"},ok,100,false]
 ];
 const results=cases.map(([name,principal,call,approval,now,expected])=>{const actual=evaluate(principal,call,approval,now);if(actual.allowed!==expected)throw Error(name);if(actual.allowed&&actual.tenant!==principal.tenant)throw Error("tenant binding");return {name,expected,actual:actual.allowed,reason:actual.reason??actual.operation};});
 return {passed:results.length,results};
}
console.log(JSON.stringify(run(),null,2));
