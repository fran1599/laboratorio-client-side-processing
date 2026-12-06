import fs from "node:fs";
const root=new URL("./",import.meta.url),pub=new URL("../../site/experimentos/guia-destiny-2/",root);
const db=JSON.parse(fs.readFileSync(new URL("content/knowledge.json",root),"utf8"));
const paths=["content/knowledge.json","assets/guide.css","assets/guide.js",...db.activities.map(x=>x.path),"guias/index.html","guias/mazmorras/index.html"];
for(const p of paths){const target=new URL(p,pub);fs.mkdirSync(new URL("./",target),{recursive:true});fs.copyFileSync(new URL(p,root),target)}
console.log("Sincronizados "+paths.length+" archivos.");
