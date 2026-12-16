/** Skate Rivals 14 - standalone static server and private Free Ride relay.
 * Run: node server.mjs. No external packages or account required.
 * The room relay is intentionally ephemeral, not a competitive authority.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes,createHash} from 'node:crypto';
const ROOT=path.dirname(fileURLToPath(import.meta.url)),PORT=Number(process.env.PORT||8080),HOST=process.env.HOST||'127.0.0.1';
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.svg':'image/svg+xml','.bin':'application/octet-stream'};
const server=http.createServer((req,res)=>{
 let name;
 try {name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(name==='/')name='/index.html';}catch{res.writeHead(400).end();return;}
 if(name==='/health'){res.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify({ok:true,rooms:rooms.size,clients:clients.size}));return;}
 if(!['GET','HEAD'].includes(req.method)||!(name.startsWith('/models/')||['/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png','/favicon.ico','/motion-import-guide.json'].includes(name))||name.includes('..')||name.includes('\\')||name.includes('\0')){res.writeHead(404).end('Not found');return;}
 const f=path.resolve(ROOT,'.'+name);if(!f.startsWith(ROOT+path.sep)){res.writeHead(403).end();return;}
 fs.stat(f,(err,st)=>{if(err||!st.isFile()){res.writeHead(404).end('Not found');return;}
  res.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream','content-length':st.size,'x-content-type-options':'nosniff','cache-control':name.startsWith('/models/')?'public,max-age=3600':'no-cache'});
  if(req.method==='HEAD')res.end();else {const stream=fs.createReadStream(f);stream.on('error',()=>res.destroy());stream.pipe(res);}
 });
});
const rooms=new Map(),clients=new Set(),MAX_ROOM=8,MAX_CLIENTS=128,MAX_ROOMS=64;
const code=()=>randomBytes(5).toString('hex').slice(0,6).toUpperCase();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function frame(op,data){data=Buffer.isBuffer(data)?data:Buffer.from(data);const n=data.length;if(n>65535)throw Error('large response');const h=Buffer.alloc(n<126?2:4);h[0]=0x80|op;if(n<126)h[1]=n;else{h[1]=126;h.writeUInt16BE(n,2)}return Buffer.concat([h,data]);}
function send(c,msg){if(c.closed||c.s.destroyed)return;try{if(c.s.writableLength>65536){c.s.destroy();return}c.s.write(frame(1,JSON.stringify(msg)));}catch{c.s.destroy();}}
function leave(c){if(c.room){const r=rooms.get(c.room);if(r){r.members.delete(c);if(!r.members.size)rooms.delete(c.room);}c.room=null;}c.state=null;}
function close(c,status=1000){if(c.closed)return;c.closed=true;leave(c);clients.delete(c);const b=Buffer.alloc(2);b.writeUInt16BE(status);try{c.s.end(frame(8,b));}catch{c.s.destroy();}}
function validated(a){
 // x,z, board surface height, air height, velocity, yaw, trick, phase, bail,
 // manual pitch, steer, character index, board index, wheel distance.
 if(!Array.isArray(a)||a.length!==14||a.some(v=>typeof v!=='number'||!Number.isFinite(v)))return null;
 return [clamp(a[0],-123,123),clamp(a[1],-123,123),clamp(a[2],0,4),clamp(a[3],0,15),clamp(a[4],0,35),Math.atan2(Math.sin(a[5]),Math.cos(a[5])),clamp(Math.trunc(a[6]),0,32),clamp(a[7],0,1),clamp(a[8],0,1.2),clamp(a[9],-.24,.24),clamp(a[10],-1,1),clamp(Math.trunc(a[11]),0,10),clamp(Math.trunc(a[12]),0,30),clamp(a[13],0,1e7)];
}
function message(c,data){
 const now=Date.now();if(now-c.rateAt>1000){c.rateAt=now;c.rate=0}if(++c.rate>35){close(c,1008);return}let m;
 try{m=JSON.parse(data.toString('utf8'));}catch{close(c,1007);return}if(!m||typeof m!=='object'||Array.isArray(m))return;
 if(m.t==='create'||m.t==='join'){
  if(c.room)return;let key;
  if(m.t==='create'){if(rooms.size>=MAX_ROOMS){send(c,{t:'error',error:'Server busy'});return;}do{key=code()}while(rooms.has(key));rooms.set(key,{members:new Set(),created:now});}
  else {key=String(m.room||'').toUpperCase();if(!/^[A-F0-9]{6}$/.test(key)||!rooms.has(key)){send(c,{t:'error',error:'Room not found'});return;}}
  const room=rooms.get(key);if(room.members.size>=MAX_ROOM){send(c,{t:'error',error:'Room full'});return;}
  c.room=key;room.members.add(c);c.state=null;c.updated=now;send(c,{t:'welcome',room:key,id:c.id});
 }else if(m.t==='state'&&c.room){
  const a=validated(m.a);if(!a)return;
  // Relay only plausible, finite snapshots. No score or player-name payloads are accepted.
  if(c.state){const age=Math.max(.06,(now-c.updated)/1000),max=6+age*65,d=Math.hypot(a[0]-c.state[0],a[1]-c.state[1]);if(d>max)return;}
  c.state=a;c.updated=now;
 }else if(m.t==='leave'){leave(c);send(c,{t:'left'});}
}
function parse(c,chunk){
 if(c.closed)return;c.last=Date.now();if(c.buf.length+chunk.length>16384){close(c,1009);return;}c.buf=Buffer.concat([c.buf,chunk]);
 while(c.buf.length>=2){
  const b=c.buf,op=b[0]&15,fin=b[0]&128,masked=b[1]&128;let len=b[1]&127,off=2;
  if(!fin||!masked||(b[0]&0x70)||![1,8,9,10].includes(op)){close(c,1002);return;}
  if(len===126){if(b.length<4)return;len=b.readUInt16BE(2);off=4;}else if(len===127){close(c,1009);return;}
  if(len>1024||(op>=8&&len>125)){close(c,1009);return;}
  if(b.length<off+4+len)return;const key=b.subarray(off,off+4),d=Buffer.from(b.subarray(off+4,off+4+len));for(let i=0;i<len;i++)d[i]^=key[i%4];c.buf=b.subarray(off+4+len);
  if(op===8){close(c);return;}if(op===9){c.s.write(frame(10,d));continue;}if(op===10)continue;message(c,d);if(c.closed)return;
 }
}
server.on('upgrade',(req,s,head)=>{
 let originOK=false;try{originOK=new URL(req.headers.origin).host===req.headers.host;}catch{}
 const key=req.headers['sec-websocket-key'];
 if(req.url!=='/free-ride'||req.headers.upgrade?.toLowerCase()!=='websocket'||req.headers['sec-websocket-version']!=='13'||!key||!originOK||clients.size>=MAX_CLIENTS){s.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');return;}
 const accept=createHash('sha1').update(key+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
 s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+accept+'\r\n\r\n');
 const c={s,id:randomBytes(8).toString('hex'),room:null,state:null,closed:false,buf:Buffer.alloc(0),last:Date.now(),updated:0,rateAt:Date.now(),rate:0};clients.add(c);s.setNoDelay(true);
 s.on('data',b=>parse(c,b));s.on('error',()=>{leave(c);clients.delete(c);c.closed=true;});s.on('close',()=>{leave(c);clients.delete(c);c.closed=true;});if(head.length)parse(c,head);
});
const tick=setInterval(()=>{
 const now=Date.now();for(const c of clients){if(now-c.last>30000)close(c,1001);}
 for(const [id,r] of rooms){const riders=[];for(const c of r.members)if(c.state&&now-c.updated<3000)riders.push([c.id,...c.state]);for(const c of r.members)send(c,{t:'riders',room:id,r:riders,n:r.members.size});}
},67);tick.unref();
server.listen(PORT,HOST,()=>console.log('Skate Rivals 14 — http://'+HOST+':'+PORT+' (private room relay ready)'));
