// Writes site/version.txt: a version number, then a checksum for each file.
// The Android app reads it to know when there is something new.
import {readFile,writeFile,readdir} from 'node:fs/promises';import {createHash} from 'node:crypto';
const dir=new URL('../site/',import.meta.url),skip=/^(version\.txt|sw\.js)$/;
const files=(await readdir(dir,{recursive:true,withFileTypes:true})).filter(f=>f.isFile()).map(f=>((f.parentPath||f.path)+'/'+f.name).replace(/\\/g,'/').split('/site/').pop().replace(/^\/+/,'')).filter(f=>!skip.test(f)).sort();
const out=['version '+Math.floor(Date.now()/1000)];
for(const f of files)out.push(createHash('sha256').update(await readFile(new URL(f,dir))).digest('hex')+' '+f);
await writeFile(new URL('version.txt',dir),out.join('\n')+'\n');console.log(out[0],files.length,'files');
