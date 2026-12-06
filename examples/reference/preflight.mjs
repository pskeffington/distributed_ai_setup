import {readFileSync,existsSync} from "node:fs";
import {resolve,relative,sep} from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../../",import.meta.url));
const read=p=>JSON.parse(readFileSync(resolve(root,p),"utf8"));
const exists=p=>{const full=resolve(root,p),rel=relative(root,full);return rel!==""&&rel!==".."&&!rel.startsWith(".."+sep)&&existsSync(full)};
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
 check("baseline remains blocked",!baseline.ready&&baseline.blocking.length===18);
 let r=copy(reg);r.gates.push(r.gates[0]);check("duplicate gate rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[0].requires=["G12"];check("dependency cycle rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[0].requires=["G99"];check("unknown dependency rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[3].state="ACCEPTED";check("premature acceptance rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates[1].evidence="missing-file";check("missing evidence rejected",!inspect(r,k3s,compose,exists).valid);
 r=copy(reg);r.gates.pop();check("missing final gate rejected",!inspect(r,k3s,compose,exists).valid);
 let k=copy(k3s);k.platforms.arm64.binary.sha256="wrong";check("malformed hash rejected",!inspect(reg,k,compose,exists).valid);
 check("unresolved digest explicitly reported",baseline.blocking.includes("unresolved OCI digest postgres"));
 check("unresolved workload explicitly reported",baseline.blocking.includes("unresolved K3s workload image"));
 return {results,baseline};
}
const reg=read("planning/build-readiness.json"),k3s=read("examples/k3s/versions.lock.json"),compose=read("examples/compose/versions.lock.json");
if(process.argv.includes("--self-test")){console.log(JSON.stringify(selfTest(reg,k3s,compose,exists),null,2));}else{const report=inspect(reg,k3s,compose,exists);console.log(JSON.stringify(report,null,2));process.exitCode=report.valid?2:1;}
