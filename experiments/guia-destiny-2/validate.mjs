import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {generate} from "./build.mjs";
const root=new URL("./",import.meta.url),pub=new URL("../../site/experimentos/guia-destiny-2/",root);
const read=(p,b=root)=>fs.readFileSync(new URL(p,b),"utf8");
const db=JSON.parse(read("content/knowledge.json"));assert.equal(db.schemaVersion,1);
for(const [p,expected] of Object.entries(generate(db,read("assets/guide-template.html"))))assert.equal(read(p),expected,"Regenerate "+p+" via sync.mjs");
const tables=["activities","encounters","steps","preparation","secrets","visuals","sources","equipment","reminders"];
const indexes={};for(const t of tables){assert.ok(Array.isArray(db[t]),t);indexes[t]=new Map(db[t].map(x=>[x.id,x]));assert.equal(indexes[t].size,db[t].length,"duplicate "+t);assert.ok(db[t].every(x=>typeof x.id==="string"&&x.id.length),t)}
const has=(t,id)=>assert.ok(indexes[t].has(id),"Unknown "+t+" "+id);
for(const e of db.encounters)has("activities",e.activityId);
for(const s of db.steps){has("activities",s.activityId);has("encounters",s.encounterId);assert.equal(indexes.encounters.get(s.encounterId).activityId,s.activityId);for(const k of ["title","objective","context","roles","look","success","tip"])assert.ok(typeof s[k]==="string"&&s[k].length,s.id+" "+k);assert.ok(s.actions.length);const tasks=[...s.actions,...(s.tracker||[])];assert.equal(new Set(tasks.map(x=>x.id)).size,tasks.length);assert.ok(tasks.every(x=>x.text&&x.legacyKey))}
for(const x of db.activityPreparation){has("activities",x.activityId);has("preparation",x.preparationId)}
for(const x of db.secrets){has("activities",x.activityId);if(x.stepId){has("steps",x.stepId);assert.equal(indexes.steps.get(x.stepId).activityId,x.activityId)}assert.ok(x.instructions&&x.title)}
for(const x of db.stepVisuals){has("steps",x.stepId);has("visuals",x.visualId)}
for(const x of [...db.equipment,...db.reminders]){has("activities",x.activityId);for(const id of x.stepIds||[]){has("steps",id);assert.equal(indexes.steps.get(id).activityId,x.activityId)}}
for(const x of [...db.activities,...db.steps,...db.secrets,...db.visuals])for(const id of [...(x.sourceIds||[]),...(x.preparationSourceIds||[])])has("sources",id);
for(const x of db.sources)assert.equal(new URL(x.url).protocol,"https:");
for(const v of [...db.visuals,...db.reminders])if(v.svg){assert.match(v.svg,/<svg\b/);assert.ok(!/<(?:script|foreignObject|image|use)\b|on\w+\s*=|(?:href|src)\s*=/i.test(v.svg),"unsafe SVG "+v.id);assert.match(v.svg,/aria-label=/)}
const baseline={"equilibrio":28,"huesped-vespertino":12,"profecia":12,"espira-de-la-vigia":14};
const actionCounts={"huesped-vespertino":71,"profecia":67,"espira-de-la-vigia":74};
for(const a of db.activities){const s=db.steps.filter(x=>x.activityId===a.id).sort((x,y)=>x.order-y.order);assert.ok(s.length);if(baseline[a.id])assert.ok(s.length>=baseline[a.id]);if(actionCounts[a.id])assert.ok(s.reduce((n,x)=>n+x.actions.length,0)>=actionCounts[a.id]);assert.equal(new Set(s.map(x=>x.legacyId)).size,s.length);assert.equal(new Set(s.map(x=>x.order)).size,s.length);assert.ok(db.activityPreparation.some(x=>x.activityId===a.id));assert.ok(db.secrets.some(x=>x.activityId===a.id));const html=read(a.path);assert.ok(html.includes('data-activity="'+a.id+'"'));assert.ok(html.includes("assets/guide.js")&&html.includes("assets/guide.css"));assert.ok(!html.includes("guide-data"));assert.equal(html,read(a.path,pub))}
assert.equal(indexes.steps.get("equilibrio:t3").order,10);assert.match(indexes.steps.get("equilibrio:t3").objective,/tres fusibles/i);
for(const p of ["content/knowledge.json","assets/guide.css","assets/guide.js","guias/index.html","guias/mazmorras/index.html"]){assert.equal(read(p),read(p,pub));assert.ok(!/691753\d{10,}/.test(read(p)));}
const engine=read("assets/guide.js");new vm.Script(engine);
const context={document:{getElementById:()=>null,currentScript:null},console:{error(){}}};const migrateCode=engine.slice(engine.indexOf("function migrate("),engine.indexOf("async function init()"));vm.createContext(context);vm.runInContext("const object=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};\n"+migrateCode+";this.migrate=migrate",context);
for(const a of db.activities){const s=db.steps.filter(x=>x.activityId===a.id).sort((x,y)=>x.order-y.order),p=db.activityPreparation.filter(x=>x.activityId===a.id),secrets=db.secrets.filter(x=>x.activityId===a.id),eq=a.legacyMode==="equilibrio",legacy=eq?{index:1,done:{[s[0].legacyId]:true},detailed:false}:{index:1,checked:[true],tasks:{[s[0].actions[0].legacyKey]:true},quick:true,digits:"3, 8, 1, 6"},field={[p[0].legacyKey]:true,[secrets[0].legacyKey]:true,[s[0].actions[0].legacyKey]:true},state=context.migrate(a,s,p,secrets,legacy,field);assert.equal(state.stepId,s[1].id);assert.equal(state.done[s[0].id],true);assert.equal(state.tasks[s[0].id+":"+s[0].actions[0].id],true);assert.equal(state.field[p[0].preparationId],true);assert.equal(state.field[secrets[0].id],true);assert.equal(state.quick,true);if(!eq)assert.equal(state.digits,"3, 8, 1, 6")}
const catalog=JSON.parse(fs.readFileSync(new URL("../../site/experiments.json",root),"utf8"));assert.equal(catalog.find(e=>e.slug==="guia-destiny-2").demo,"./experimentos/guia-destiny-2/guias/");
console.log(db.activities.length+" activities, "+db.steps.length+" steps, "+db.secrets.length+" secrets, "+db.visuals.length+" visuals, relational integrity, migration and publication parity OK.");

assert.ok(Array.isArray(db.hitoDirectory));
const hitoIds=new Set(db.activities.filter(a=>a.type==="hito").map(a=>a.id));for(const id of ["hora-cero","el-susurro","presagio","escudo-de-serafin","despersonalizacion","caida-del-kell","heliostato","bis","estrellas-errantes","vox-obscura","avalon","ofrenda"])assert.ok(hitoIds.has(id));
assert.equal(db.hitoDirectory.length,0);for(const p of db.hitoDirectory){has("sources",p.sourceId);assert.equal(new URL(p.referenceUrl).protocol,"https:");assert.equal(p.status,"pendiente-guia-propia")}
assert.equal(read("guias/hitos/index.html"),read("guias/hitos/index.html",pub));
assert.match(read("guias/index.html"),/Operaciones hito/);assert.match(read("guias/hitos/index.html"),/hora-cero\.html/);

assert.equal(hitoIds.size,12);for(const a of db.activities.filter(a=>a.type==='hito'))assert.ok(read('guias/hitos/index.html').includes(a.id+'.html'));const ofrenda=db.steps.filter(s=>s.activityId==='ofrenda');assert.ok(ofrenda.some(s=>s.legacyId==='soulfed-unlock')&&ofrenda.some(s=>s.legacyId==='seis')&&ofrenda.some(s=>s.legacyId==='cristales-final'));

// Catálogos: integridad, paridad, cobertura y ordenamiento.
const cd=db.catalog;assert.equal(cd.version,1);assert.equal(new Set(cd.entries.map(e=>e.id)).size,cd.entries.length);assert.equal(cd.entries.filter(e=>e.type==='mazmorra').length,11);assert.equal(cd.entries.filter(e=>e.type==='hito').length,12);assert.equal(cd.entries.filter(e=>e.activityId).length,db.activities.length);for(const e of cd.entries){assert.ok(['mazmorra','hito'].includes(e.type));if(e.activityId){has('activities',e.activityId);assert.equal(indexes.activities.get(e.activityId).type,e.type)}assert.ok(Number.isInteger(e.difficulty)&&e.difficulty>=1&&e.difficulty<=5);assert.ok(e.durationMin>0&&e.durationMax>=e.durationMin);assert.ok(e.recommendedGuardians>=1&&e.recommendedGuardians<=e.maxGuardians);assert.match(e.release,/^[0-9]{4}-(0[1-9]|1[0-2])$/);assert.ok(e.history&&e.reward&&e.challenge&&e.summary&&e.access);for(const id of e.sourceIds)has('sources',id)}
for(const p of ['assets/catalog.css','assets/catalog.js','guias/hitos/index.html','guias/mazmorras/index.html'])assert.equal(read(p),read(p,pub));
const cc={};vm.createContext(cc);vm.runInContext(read('assets/catalog.js')+';this.compare=compareCatalog;this.normalize=normalizeCatalog',cc);const aa={name:'A',difficulty:'1',duration:'60',steps:'0',guardians:'2',release:'2018-09',guide:'no'},bb={name:'B',difficulty:'3',duration:'30',steps:'8',guardians:'3',release:'2026-06',guide:'yes'};assert.ok(cc.compare(aa,bb,'difficulty','asc')<0);assert.ok(cc.compare(aa,bb,'duration','asc')>0);assert.ok(cc.compare(aa,bb,'release','desc')>0);assert.ok(cc.compare(aa,bb,'steps','asc')>0);assert.equal(cc.normalize('Profecía'),'profecia');
for(const p of ['guias/hitos/index.html','guias/mazmorras/index.html']){const html=read(p);assert.match(html,/catalog-table/);assert.match(html,/catalog-sort/);assert.match(html,/Viaje por la historia/);assert.match(html,/estimaciones para dúo/)}

const profiles=new Map(db.classBuildProfiles.map(p=>[p.id,p]));assert.equal(profiles.size,db.classBuildProfiles.length);for(const p of profiles.values()){assert.ok(p.exotic&&p.setup&&p.stats&&p.mods&&p.role);for(const id of p.sourceIds)has('sources',id)}for(const a of db.activities){const e=db.equipment.find(x=>x.activityId===a.id);assert.equal(e.classRecommendations.length,3);assert.deepEqual(e.classRecommendations.map(r=>r.class).sort(),['cazadora','hechicera','titan']);for(const r of e.classRecommendations){assert.equal(profiles.get(r.primaryId).class,r.class);assert.equal(profiles.get(r.alternateId).class,r.class);assert.ok(r.encounters)}}
