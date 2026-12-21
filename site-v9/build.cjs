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
fs.writeFileSync(path.join(output,"index.html"),original);
if(fs.existsSync("robots.txt"))fs.copyFileSync("robots.txt",path.join(output,"robots.txt"));
console.log("Exact V9 source assembled, SHA-256 verified, bytes="+original.length);
