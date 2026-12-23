"use strict";
const fs=require("node:fs");
const path=require("node:path");
const crypto=require("node:crypto");
const ROOT=__dirname;
const parts=Array.from({length:23},(_,i)=>fs.readFileSync(path.join(ROOT,"parts",String(i).padStart(2,"0")+".txt")));
const original=Buffer.concat(parts);
const actual=crypto.createHash("sha256").update(original).digest("hex");
const expected="00b3a4a62c72cc7ea7bc456d890a4fddf417df971bcdb8d8bf58f2c264a83a4c";
if(actual!==expected||original.length!==8873185){
 throw new Error("V9 HTML checksum mismatch; refusing to publish altered source: "+actual+" ("+original.length+" bytes)");
}
const output=path.join(process.cwd(),"dist");
fs.mkdirSync(output,{recursive:true});
// Keep the user's original V9 checksum and original bytes immutable.
// Inject only the approved reversible styling and motion files into the build output.
const originalHtml=original.toString("utf8");
const css=fs.readFileSync(path.join(ROOT,"brand-refresh.css"),"utf8");
const motion=fs.readFileSync(path.join(ROOT,"soft-motion.js"),"utf8");
if(!originalHtml.includes("</head>")||!originalHtml.includes("</body>"))throw new Error("V9 HTML insertion points missing");
const refreshed=originalHtml.replace("</head>",'<style data-ira-refresh="2026-12-23">\n'+css+'\n</style></head>')
 .replace("</body>",'<script data-ira-motion="2026-12-23">\n'+motion+'\n</script></body>');
fs.writeFileSync(path.join(output,"index.html"),refreshed,"utf8");
if(fs.existsSync("robots.txt"))fs.copyFileSync("robots.txt",path.join(output,"robots.txt"));
console.log("Exact V9 source assembled, SHA-256 verified, bytes="+original.length);
