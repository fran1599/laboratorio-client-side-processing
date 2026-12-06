import fs from "node:fs";
import {generate} from "./build.mjs";
const root=new URL("./",import.meta.url),pub=new URL("../../site/experimentos/guia-destiny-2/",root);
const db=JSON.parse(fs.readFileSync(new URL("content/knowledge.json",root),"utf8"));
const generated=generate(db,fs.readFileSync(new URL("assets/guide-template.html",root),"utf8"));
for(const [p,text] of Object.entries(generated)){const target=new URL(p,root);fs.mkdirSync(new URL("./",target),{recursive:true});fs.writeFileSync(target,text)}
const paths=["content/knowledge.json","assets/guide.css","assets/guide.js","assets/catalog.css","assets/catalog.js",...Object.keys(generated)];
for(const p of paths){const target=new URL(p,pub);fs.mkdirSync(new URL("./",target),{recursive:true});fs.copyFileSync(new URL(p,root),target)}
console.log("Generados "+Object.keys(generated).length+" HTML y sincronizados "+paths.length+" archivos.");
