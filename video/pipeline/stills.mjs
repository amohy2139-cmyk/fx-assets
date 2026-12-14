// node src/stills.mjs V t1,t2,... -> cache/stills_V.jpg (base frame + overlay at each t, contact sheet)
import http from 'node:http';import {execFileSync} from 'node:child_process';import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const [V,ts]=process.argv.slice(2);const T=ts.split(',').map(Number);const root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.ttf':'font/ttf'};
const srv=http.createServer(async(q,r)=>{try{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));const b=await readFile(f);r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(b);}catch{r.writeHead(404);r.end();}});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch();const pg=await br.newPage({viewport:{width:540,height:960}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/src/index.html?scale=0.5&v=${V}`);await pg.waitForFunction(()=>window.__ready===true,{},{timeout:30000});
const files=[];
for(const [i,t] of T.entries()){await pg.evaluate(t=>window.renderFrame(t),t);const d=await pg.evaluate(()=>window.grab());const o=`cache/ov_${i}.png`;await writeFile(o,Buffer.from(d.split(',')[1],'base64'));
 const f=`cache/st_${i}.png`;execFileSync('ffmpeg',['-y','-v','error','-ss',String(t),'-i',`cache/base${V}.mp4`,'-i',o,'-frames:v','1','-filter_complex','[0:v]scale=540:960[b];[b][1:v]overlay,drawtext=text=\''+t+'\':x=10:y=10:fontsize=28:fontcolor=yellow:box=1:boxcolor=black',f]);files.push(f);}
const cols=Math.min(6,files.length);execFileSync('ffmpeg',['-y','-v','error',...files.flatMap(f=>['-i',f]),'-filter_complex',files.map((_,i)=>`[${i}:v]`).join('')+`xstack=inputs=${files.length}:layout=`+files.map((_,i)=>`${(i%cols)*540}_${Math.floor(i/cols)*960}`).join('|')+':fill=black',`cache/stills_${V}.jpg`]);
console.log('errors',JSON.stringify(errs));await br.close();srv.close();
