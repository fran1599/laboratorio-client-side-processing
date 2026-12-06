import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const source=fs.readFileSync(new URL("./index.html",import.meta.url),"utf8");
const publicCopy=fs.readFileSync(new URL("../../site/experimentos/guia-destiny-2/index.html",import.meta.url),"utf8");
assert.equal(publicCopy,source,"Published demo must match the experiment source");
const content=source.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/);
assert.ok(content,"Guide JSON payload is missing");
const data=JSON.parse(content[1]);
assert.equal(data.stages.length,6);
assert.equal(data.steps.length,28);
assert.equal(new Set(data.steps.map(x=>x.id)).size,data.steps.length,"Step IDs must be unique");
for(const s of data.steps){assert.ok(data.stages[s.stage],"Unknown stage");for(const k of ["title","action","detail","check","tip"]){assert.ok(typeof s[k]==="string"&&s[k].length>10,k+" missing for "+s.id)}}
const inline=[...source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
assert.equal(inline.length,2,"Unexpected script elements");
new vm.Script(inline[1][1],{filename:"guia-destiny-2.js"});
for(const id of ["stageSelect","tocOpen","modeBtn","stepDone","prevBtn","nextBtn","shareBtn","resetBtn","progressTrack"]){assert.ok(source.includes('id="'+id+'"'),"Missing control "+id)}
assert.ok(!/<script\s+src=/.test(source),"Unexpected remote scripts");
assert.ok(!/<link[^>]+href=["']https?:/i.test(source),"Unexpected external stylesheet");
assert.ok(!/\bfetch\s*\(/.test(inline[1][1]),"Unexpected automatic network request");
const step11=data.steps[10];
assert.equal(step11.id,"t3","Step 11 must remain the hangar fuse puzzle");
assert.match(step11.action,/tres fusibles/i,"Step 11 must describe the 3 fuses");
assert.ok(source.includes('id="visualReference"'),"Contextual visual panel is missing");
assert.ok(source.includes('id="fuseIllustration"'),"Original fuse diagram is missing");
assert.ok(source.includes("renderVisual(item)"),"Visual resources are not rendered");
assert.ok(source.includes("thepsychdr.com/destiny/dungeons/equilibrium"),"Schematic map link missing");
assert.ok(source.includes("shacknews.com/article/147168"),"Screenshot source link missing");
assert.ok(source.includes('equilibrio-guia-v01'),"Old progress key must remain stable");
console.log("Guía Equilibrio: schema, files and JavaScript syntax OK.");

for(const rel of ["guias/index.html","guias/mazmorras/index.html","guias/mazmorras/huesped-vespertino.html"]){
 const a=fs.readFileSync(new URL("./"+rel,import.meta.url),"utf8");
 const b=fs.readFileSync(new URL("../../site/experimentos/guia-destiny-2/"+rel,import.meta.url),"utf8");
 assert.equal(a,b,rel+" public copy");
 assert.ok(!/691753\d{10,}/.test(a),"Private inventory must not be published");
 for(const match of a.matchAll(/href="([^"#:]+)"/g)){if(match[1].startsWith("http"))continue;const target=new URL(match[1],new URL("../../site/experimentos/guia-destiny-2/"+rel,import.meta.url));assert.ok(fs.existsSync(target),rel+" missing "+match[1]);}
 if(rel.endsWith("huesped-vespertino.html")){const scripts=[...a.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,2);const steps=JSON.parse(scripts[0][1]);assert.equal(steps.length,12);assert.ok(steps.every(s=>s.length===5&&s.every(t=>typeof t==="string"&&t.length)));new vm.Script(scripts[1][1]);assert.ok(a.includes("hv-guide-v1"));}
}
const catalog=JSON.parse(fs.readFileSync(new URL("../../site/experiments.json",import.meta.url),"utf8"));assert.equal(catalog.find(e=>e.slug==="guia-destiny-2").demo,"./experimentos/guia-destiny-2/guias/");
console.log("Catálogo Destiny y Huésped vespertino: estructura y sintaxis OK.");

const hv=fs.readFileSync(new URL("./guias/mazmorras/huesped-vespertino.html",import.meta.url),"utf8");
const hvScripts=[...hv.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
const detailMatch=hvScripts[1][1].match(/detail=(\[[\s\S]*?\]),links=/);
assert.ok(detailMatch,"Detailed steps missing");
const details=JSON.parse(detailMatch[1]);
assert.equal(details.length,12);
for(const d of details){for(const k of ["context","roles","look","source"])assert.ok(typeof d[k]==="string"&&d[k].length>0,k+" missing");assert.ok(d.actions.length>=5&&d.actions.every(x=>typeof x==="string"&&x.length>10),"Incomplete actions");}
for(const id of ["quick","context","roles","actions","tracker","look","source","detailsPanel"])assert.ok(hv.includes('id="'+id+'"'),"Missing "+id);
assert.ok(hv.includes("key='hv-guide-v1'"),"Existing progress key changed");
console.log("Huésped vespertino: 12 detailed stages, controls and compatibility OK.");

const prophecyRel="guias/mazmorras/profecia.html";
const prophecy=fs.readFileSync(new URL("./"+prophecyRel,import.meta.url),"utf8");
assert.equal(prophecy,fs.readFileSync(new URL("../../site/experimentos/guia-destiny-2/"+prophecyRel,import.meta.url),"utf8"));
const ps=[...prophecy.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
assert.equal(ps.length,2);new vm.Script(ps[1][1]);
const prows=JSON.parse(ps[0][1]),pdetails=JSON.parse(ps[1][1].match(/detail=(\[[\s\S]*?\]),links=/)[1]);
assert.equal(prows.length,12);assert.equal(pdetails.length,12);assert.equal(pdetails.reduce((n,d)=>n+d.actions.length,0),67);
for(const d of pdetails){assert.ok(d.context&&d.roles&&d.look&&d.source);assert.ok(d.actions.length>=5);}
assert.ok(prophecy.includes("key='profecia-guia-v1'"));assert.ok(!prophecy.includes("hv-guide-v1"));assert.ok(!prophecy.includes("q('digits')"));
for(const id of ["quick","context","roles","actions","tracker","look","source","detailsPanel","moteRule"])assert.ok(prophecy.includes('id="'+id+'"'));
assert.ok(fs.readFileSync(new URL("./guias/mazmorras/index.html",import.meta.url),"utf8").includes('href="profecia.html"'));
console.log("Profecía: 12 stages, 67 actions, independent progress and index OK.");

const spireRel="guias/mazmorras/espira-de-la-vigia.html";
const spire=fs.readFileSync(new URL("./"+spireRel,import.meta.url),"utf8");
assert.equal(spire,fs.readFileSync(new URL("../../site/experimentos/guia-destiny-2/"+spireRel,import.meta.url),"utf8"));
const ss=[...spire.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
assert.equal(ss.length,2);new vm.Script(ss[1][1]);
const srows=JSON.parse(ss[0][1]),sdetails=JSON.parse(ss[1][1].match(/detail=(\[[\s\S]*?\]),links=/)[1]);
assert.equal(srows.length,14);assert.equal(sdetails.length,14);assert.equal(sdetails.reduce((n,d)=>n+d.actions.length,0),74);
for(const d of sdetails){assert.ok(d.context&&d.roles&&d.look&&d.source);assert.ok(d.actions.length>=5);}
assert.ok(spire.includes("key='espira-vigia-guia-v1'"));assert.ok(!spire.includes("hv-guide-v1"));assert.ok(!spire.includes("q('digits')"));assert.ok(!/691753\d{10,}/.test(spire));
for(const id of ["quick","context","roles","actions","tracker","look","source","detailsPanel","circuitRule"])assert.ok(spire.includes('id="'+id+'"'));
const dungeonIndex=fs.readFileSync(new URL("./guias/mazmorras/index.html",import.meta.url),"utf8");assert.ok(dungeonIndex.includes('href="espira-de-la-vigia.html"')&&dungeonIndex.includes('href="profecia.html"'));
console.log("Espira de la vigía: 14 stages, 74 actions, independent progress and index OK.");


for (const rel of ["index.html","guias/mazmorras/huesped-vespertino.html","guias/mazmorras/profecia.html","guias/mazmorras/espira-de-la-vigia.html"]) {
 const html=fs.readFileSync(new URL("./"+rel,import.meta.url),"utf8");
 const published=fs.readFileSync(new URL("../../site/experimentos/guia-destiny-2/"+rel,import.meta.url),"utf8");
 assert.equal(html,published,rel+" source/public mismatch");
 for (const id of ["beforeRun","secretsIndex","fieldSecret","fieldVisual"]) assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1,rel+" missing/duplicate "+id);
 const payload=JSON.parse(html.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1]);
 const validSteps=Array.isArray(payload)?payload.map((_,i)=>String(i+1)):payload.steps.map(x=>x.id);
 const secretSteps=[...html.matchAll(/data-secret-step="([^"]+)"/g)].map(m=>m[1]);
 assert.ok(secretSteps.length>=2,rel+" missing secrets");
 assert.ok(secretSteps.every(x=>validSteps.includes(x)),rel+" invalid contextual secret step");
 assert.ok(html.includes("fieldRender(")&&html.includes("data-field-check")&&html.includes("destiny-field-v2:"),rel+" field controls");
 assert.ok(!/<img[^>]+src=["']https?:/i.test(html),rel+" remote image not permitted");
 assert.ok(!/691753\d{10,}/.test(html),rel+" private inventory");
}
console.log("Four field guides: preparation, contextual secrets, progress and source/public parity OK.");
