import {readFileSync} from "node:fs";
const policy=JSON.parse(readFileSync(new URL("../../security/access-policy.json",import.meta.url),"utf8"));
function authorize(policy,p,r,now){
 const no=reason=>({allow:false,reason});
 if(!p||p.verified!==true||p.active!==true||p.grantActive!==true||!Number.isSafeInteger(now)||!Number.isSafeInteger(p.expires)||now>=p.expires||p.policyVersion!==policy.version)return no("identity_or_grant");
 if(!r||r.policyAvailable!==true||r.networkAllowed!==true||r.auditAvailable!==true)return no("enforcement_unavailable");
 if(typeof p.id!=="string"||!p.id||typeof p.tenant!=="string"||!p.tenant||typeof r.tenant!=="string"||r.tenant!==p.tenant)return no("tenant");
 if(!Object.hasOwn(policy.roles,p.role))return no("role");
 const role=policy.roles[p.role];
 if(p.kind!==role.kind||!role.actions.includes(r.action))return no("action");
 if(p.kind==="human"&&policy.privileged_roles.includes(p.role)&&p.phishingResistant!==true)return no("strong_auth");
 if(role.scope==="own"&&r.owner!==p.id)return no("owner");
 if(role.scope==="platform"&&r.resourceType!=="platform")return no("resource");
 if(role.scope==="assignment"){
   if(typeof p.assignment!=="string"||!p.assignment||r.assignment!==p.assignment||p.assignmentCurrent!==true)return no("assignment");
   if(["job.renew","artifact.fetch","artifact.stage","job.commit"].includes(r.action)&&(!Number.isSafeInteger(p.fence)||p.fence<1||p.fence!==r.fence||!Number.isSafeInteger(p.leaseUntil)||now>=p.leaseUntil))return no("lease");
 }
 if(policy.approval_required.includes(r.action)&&r.approvalValid!==true)return no("approval");
 if(r.action==="grant.approve"&&(typeof r.proposer!=="string"||!r.proposer||r.proposer===p.id||r.target===p.id))return no("separation");
 return {allow:true,reason:"scoped_intent"};
}

function test(policy){
 const u={id:"u1",tenant:"t1",kind:"human",role:"requester",verified:true,active:true,grantActive:true,expires:200,policyVersion:policy.version};
 const r={tenant:"t1",owner:"u1",action:"job.read",networkAllowed:true,policyAvailable:true,auditAvailable:true};
 const w={...u,id:"w1",kind:"workload",role:"worker",assignment:"j1",assignmentCurrent:true,fence:2,leaseUntil:160};
 const wr={...r,action:"job.commit",assignment:"j1",fence:2};
 const a={...u,id:"a1",role:"security_reviewer",phishingResistant:true};
 const ar={...r,action:"grant.approve",approvalValid:true,proposer:"a2",target:"u2"};
 const cases=[
 ["own job read",u,r,true],["other owner",u,{...r,owner:"u2"},false],["cross tenant",u,{...r,tenant:"t2"},false],["unknown role",{...u,role:"constructor"},r,false],["unverified",{...u,verified:false},r,false],["revoked",{...u,active:false},r,false],["revoked grant",{...u,grantActive:false},r,false],["expired",{...u,expires:100},r,false],["old policy",{...u,policyVersion:"0"},r,false],["policy outage",u,{...r,policyAvailable:false},false],["audit outage",u,{...r,auditAvailable:false},false],["network denied",u,{...r,networkAllowed:false},false],["submit without approval",u,{...r,action:"job.submit"},false],["submit approved",u,{...r,action:"job.submit",approvalValid:true},true],["worker commit",w,wr,true],["worker stale fence",w,{...wr,fence:1},false],["worker expired lease",{...w,leaseUntil:100},wr,false],["worker wrong assignment",w,{...wr,assignment:"j2"},false],["worker revoked assignment",{...w,assignmentCurrent:false},wr,false],["worker direct storage",w,{...wr,action:"object.read"},false],["worker grant escalation",w,{...wr,action:"grant.propose"},false],["agent platform access",{...u,kind:"workload",role:"agent"},{...r,action:"platform.change",approvalValid:true},false],["admin strong auth missing",{...a,phishingResistant:false},ar,false],["independent approval",a,ar,true],["self approval",a,{...ar,proposer:a.id},false],["self grant",a,{...ar,target:a.id},false],["kind mismatch",{...u,kind:"workload"},r,false]
 ];
 return cases.map(([name,p,r,expected])=>{const actual=authorize(policy,p,r,100);if(actual.allow!==expected)throw Error(name);return {name,expected,...actual}});
}

console.log(JSON.stringify(test(policy),null,2));
