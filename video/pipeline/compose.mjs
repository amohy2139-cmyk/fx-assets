// node src/compose.mjs --scale 0.5 --out renders/preview.mp4 [--from 0 --to 23]
import http from 'node:http';import {spawn} from 'node:child_process';import {once} from 'node:events';import {readFile,stat} from 'node:fs/promises';import path from 'node:path';import {createRequire} from 'node:module';
const req=createRequire(import.meta.url);const {chromium}=req('playwright');
const a=process.argv.slice(2),opt=(k,d)=>{const i=a.indexOf('--'+k);return i<0?d:a[i+1]};
const root=process.cwd(),V=opt('v','1'),B=JSON.parse(await readFile('plan/v'+V+'.json','utf8'));
const scale=+opt('scale',1),from=+opt('from',0),to=+opt('to',B.end),fps=30,out=opt('out','renders/preview.mp4'),audio=opt('audio','cache/mix'+V+'.wav');
const W=Math.round(1080*scale/2)*2,H=Math.round(1920*scale/2)*2,n=Math.round((to-from)*fps);
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.ttf':'font/ttf','.woff2':'font/woff2','.jpg':'image/jpeg'};
const srv=http.createServer(async(q,r)=>{try{const u=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.join(root,u);if(!f.startsWith(root))throw 0;const buf=await readFile(f);r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(buf);}catch{r.writeHead(404);r.end();}});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch();const pg=await br.newPage({viewport:{width:W,height:H}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text())});
await pg.goto(`http://127.0.0.1:${srv.address().port}/src/index.html?scale=${scale}&v=${V}`);await pg.waitForFunction(()=>window.__ready===true,{},{timeout:30000});
const args=['-y','-v','error','-ss',String(from),'-t',String(to-from),'-i','cache/base'+V+'.mp4','-f','image2pipe','-framerate',String(fps),'-i','pipe:0','-ss',String(from),'-t',String(to-from),'-i',audio,
 '-filter_complex',`[0:v]scale=${W}:${H},setsar=1[b];[1:v]format=rgba[o];[b][o]overlay=0:0:format=auto,format=yuv420p[v]`,'-map','[v]','-map','2:a','-c:v','libx264','-preset',scale<1?'veryfast':'medium','-crf',scale<1?'23':'17','-c:a','aac','-b:a','192k','-ar','48000','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart','-shortest',out];
const ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']});const done=new Promise((s,j)=>ff.on('close',c=>c===0?s():j(Error('ffmpeg '+c))));
for(let i=0;i<n;i++){await pg.evaluate(t=>window.renderFrame(t),from+i/fps);if(errs.length)throw Error(errs.join('\n'));const d=await pg.evaluate(()=>window.grab());if(!ff.stdin.write(Buffer.from(d.slice(d.indexOf(',')+1),'base64')))await once(ff.stdin,'drain');}
ff.stdin.end();await done;await br.close();srv.close();console.log('ok',n,'frames ->',out);
