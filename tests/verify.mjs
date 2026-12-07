import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {review} from '../src/main/resources/static/review.js';
const cases=[
 ['01-clean.pdf',[]],['02-repeat.pdf',['Possible duplicate of a previously reviewed invoice']],
 ['03-total.pdf',['Subtotal plus tax differs from total']],['04-date.pdf',['Due date requires a valid ISO date']],
 ['05-scan.png',[]],['06-cropped.png',['Invoice number missing or unreadable']]];
let history=[];
for(const [file,expected] of cases){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'check-'));
 try{
 fs.copyFileSync('samples/'+file,path.join(dir,'input'));
 const text=execFileSync('bash',['src/main/resources/bin/read.sh',dir],{encoding:'utf8'});
 const r=review(text,history);
 console.log(file,JSON.stringify(r));
 assert.deepEqual(r.issues,expected);
 assert.equal(r.vendor,'Alder Supply');assert.equal(r.items.length,2);
 assert.deepEqual(r.items.map(Object.values),[['Paper packs','2','12.50','25.00'],['Folders','3','2.00','6.00']]);
 assert.equal(r.number,file.startsWith('06')?'':'AS-'+(file.startsWith('02')?'01':file.slice(0,2)));
 assert.equal(r.issued,'2026-04-01');assert.equal(r.due,file.startsWith('04')?'05/06/26':'2026-05-01');
 assert.deepEqual(r.amounts,['31.00','6.20',file.startsWith('03')?'38.20':'37.20']);
 if(!r.issues.length)history.push(r.key);
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
