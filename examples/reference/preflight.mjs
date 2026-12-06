import {readFileSync,existsSync} from "node:fs";
import {resolve,relative,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
const root=fileURLToPath(new URL("../../",import.meta.url));
const hash=/^[a-f0-9]{64}$/;
const treeArg=process.argv.slice(2).find(arg=>arg.startsWith("--tree-inventory="));
const inventory=treeArg?JSON.parse(readFileSync(treeArg.slice("--tree-inventory=".length),"utf8")):null;
if(treeArg&&(!inventory||!hash.test(inventory.revision)||!hash.test(inventory.tree)||!inventory.entries||Array.isArray(inventory.entries)||typeof inventory.entries!=="object"||Object.values(inventory.entries).some(v=>typeof v!=="string"||!hash.test(v))))throw Error("invalid tree inventory");
const read=p=>{const b=readFileSync(resolve(root,p));if(inventory){const sha=createHash("sha256").update(`blob ${b.length}\0`).update(b).digest("hex");if(sha!==inventory.entries[p])throw Error("tree input hash mismatch: "+p)}return JSON.parse(b.toString("utf8"));};
const exists=p=>{const full=resolve(root,p),rel=relative(root,full);return rel!==""&&rel!==".."&&!rel.startsWith(".."+sep)&&(inventory?Object.hasOwn(inventory.entries,rel.split(sep).join("/")):existsSync(full))};
const evidenceMode=inventory?{mode:"connector-tree-inventory",revision:inventory.revision,tree:inventory.tree,limitation:"Inventory membership only; not a clean checkout or evidence-content validation"}:{mode:"local-filesystem"};
function inspect(reg,k3s,compose,exists){
 const issues=[],blocking=[],by=new Map();
 if(!reg||reg.schema!==1||!Array.isArray(reg.gates))return {valid:false,issues:["invalid register"],ready:false,blocking:[]};
 for(const g of reg.gates){
   if(!g||typeof g.id!=="string"||!/^G\d{2}$/.test(g.id)||by.has(g.id)){issues.push("invalid or duplicate gate");continue}
   by.set(g.id,g);
   if(!["PARTIAL","NOT_RUN","ACCEPTED"].includes(g.state)||!Array.isArray(g.requires)||typeof g.evidence!=="string"||!exists(g.evidence)||typeof g.blocker!=="string")issues.push("invalid gate "+g.id);
   if(g.state!=="ACCEPTED")blocking.push(g.id+": "+g.blocker);
 }
 const required=Array.from({length:13},(_,i)=>"G"+String(i).padStart(2,"0"));
 for(const id of required)if(!by.has(id))issues.push("missing required gate "+id);
 const visiting=new Set(),done=new Set();
 function visit(id){if(visiting.has(id)){issues.push("dependency cycle "+id);return}if(done.has(id))return;const g=by.get(id);if(!g){issues.push("unknown dependency "+id);return}visiting.add(id);for(const dep of Array.isArray(g.requires)?g.requires:[]){visit(dep);if(g.state==="ACCEPTED"&&by.get(dep)?.state!=="ACCEPTED")issues.push("accepted gate has unaccepted dependency "+id)}visiting.delete(id);done.add(id)}
 for(const id of by.keys())visit(id);
 for(const arch of ["amd64","arm64"])for(const asset of ["binary","images"]){if(!/^[a-f0-9]{64}$/.test(k3s?.platforms?.[arch]?.[asset]?.sha256??""))issues.push("invalid K3s recorded hash "+arch+" "+asset)}
 for(const name of ["postgres","nats"])if(!/^sha256:[a-f0-9]{64}$/.test(compose?.[name]?.digest??""))blocking.push("unresolved OCI digest "+name);
 for(const name of ["docker_engine","compose_plugin"])if(typeof compose?.[name]!=="string"||!compose[name].trim())blocking.push("unresolved version "+name);
 if(!/^[^\s@]+@sha256:[a-f0-9]{64}$/.test(k3s?.workload_image??""))blocking.push("unresolved K3s workload image");
 return {valid:issues.length===0,issues,blocking,ready:false,notice:"Static preflight only; even an accepted register is not proof of runtime security or permission to deploy."};
}

function selfTest(reg,k3s,compose,exists){
 const copy=x=>JSON.parse(JSON.stringify(x)),results=[];
 function check(name,ok){if(!ok)throw Error(name);results.push({name,status:"PASS"})}
 const baseline=inspect(reg,k3s,compose,exists);
 check("baseline structural validity",baseline.valid);
 check("baseline never authorizes deployment",!baseline.ready);
 const fixture=copy(reg);for(const g of fixture.gates)g.state="NOT_RUN";
 const unresolved=copy(compose);unresolved.postgres.digest=null;unresolved.nats.digest=null;unresolved.docker_engine=null;unresolved.compose_plugin=null;
 const unselected=copy(k3s);unselected.workload_image=null;
 const blocked=inspect(fixture,unselected,unresolved,exists);
 check("synthetic unresolved locks and gates reported",blocked.valid&&!blocked.ready&&blocked.blocking.length===fixture.gates.length+5);
 let r=copy(reg);r.gates.push(r.gates[0]);check("duplicate gate rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[0].requires=["G12"];check("dependency cycle rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[0].requires=["G99"];check("unknown dependency rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(fixture);r.gates.find(g=>g.id==="G03").state="ACCEPTED";check("premature acceptance rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[1].evidence="missing-file";check("missing evidence rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates.pop();check("missing final gate rejected",!inspect(r,k3s,compose,exists).valid);
 let k=copy(k3s);k.platforms.arm64.binary.sha256="wrong";check("malformed hash rejected",!inspect(reg,k,compose,exists).valid);
 check("unresolved digest explicitly reported",blocked.blocking.includes("unresolved OCI digest postgres"));
 check("unresolved workload explicitly reported",blocked.blocking.includes("unresolved K3s workload image"));
 const resolved=copy(unresolved);resolved.postgres.digest="sha256:"+"a".repeat(64);resolved.nats.digest="sha256:"+"b".repeat(64);resolved.docker_engine="synthetic";resolved.compose_plugin="synthetic";
 const selected=copy(unselected);selected.workload_image="fixture.invalid/test@sha256:"+"c".repeat(64);
 const after=inspect(fixture,selected,resolved,exists);
 check("synthetic resolved locks remove only lock blockers",after.valid&&!after.ready&&after.blocking.length===fixture.gates.length);
 return {results,baseline};
}
const reg=read("planning/build-readiness.json"),k3s=read("examples/k3s/versions.lock.json"),compose=read("examples/compose/versions.lock.json");
if(process.argv.includes("--self-test")){console.log(JSON.stringify({...selfTest(reg,k3s,compose,exists),evidenceMode},null,2));}else{const report=inspect(reg,k3s,compose,exists);console.log(JSON.stringify({...report,evidenceMode},null,2));process.exitCode=report.valid?2:1;}
