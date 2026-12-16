const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(root+'/index.html','utf8');
let source=Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)).map(m=>m[1]).find(x=>x.includes('function glInit()')).replace("catch(e){document.body.insertAdjacentHTML('beforeend',","catch(e){console.error(e.stack);document.body.insertAdjacentHTML('beforeend',").replace('requestAnimationFrame(loop);loadModels();','requestAnimationFrame(loop);');
let seq=0,draws=0,framebuffer=null,buffer=null,badUniforms=0,checks=0,frames=0,errors=[],shaderPairs=[],buffers=new Map();
const noop=()=>{},enums={},depth=process.env.NO_DEPTH!=='1';
const gl=new Proxy({}, {get(_,k){
 if(k==='getExtension')return name=>name==='WEBGL_depth_texture'?(depth?{}:null):name.includes('anisotropic')?null:{};
 if(k==='getParameter')return p=>p===enums.FRAMEBUFFER_BINDING?framebuffer:p===enums.MAX_TEXTURE_SIZE?4096:4;
 if(k==='bindFramebuffer')return(_,f)=>framebuffer=f;
 if(k==='checkFramebufferStatus')return()=>{checks++;return gl.FRAMEBUFFER_COMPLETE;};
 if(k==='deleteBuffer')return b=>{if(b)buffers.delete(b.id)};
 if(k==='bindBuffer')return(_,b)=>buffer=b;
 if(k==='bufferData')return(_,data)=>{if(buffer&&data&&data.length)buffers.set(buffer.id,data)};
 if(k==='drawArrays'||k==='drawElements')return()=>draws++;
 if(k==='getUniformLocation')return(p,n)=>({n});
 if(k==='uniformMatrix4fv'||k==='uniform4fv'||k==='uniform3fv'||k==='uniform2fv')return(...args)=>{const a=args.at(-1);if(a&&typeof a.length==='number'&&Array.from(a).some(x=>!Number.isFinite(x)))badUniforms++};
 if(k==='createShader')return type=>({id:++seq,type});
 if(k==='shaderSource')return (sh,src)=>sh.src=src;
 if(k==='createProgram')return()=>({id:++seq,shaders:[],attrs:[]});
 if(k==='attachShader')return(p,sh)=>p.shaders.push(sh);
 if(k==='bindAttribLocation')return(p,i,n)=>p.attrs[i]=n;
 if(k==='linkProgram')return p=>shaderPairs.push({vs:p.shaders.find(sh=>sh.type===gl.VERTEX_SHADER)?.src,fs:p.shaders.find(sh=>sh.type===gl.FRAGMENT_SHADER)?.src,attrs:p.attrs});
 if(k==='getShaderParameter'||k==='getProgramParameter')return()=>true;
 if(k.startsWith('create'))return()=>({id:++seq});
 if(/^[A-Z_0-9]+$/.test(k))return enums[k]??(enums[k]=++seq);
 return noop;
}});
const ctx2={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:noop,drawImage:noop,fillRect:noop,clearRect:noop,createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:10})};
const ids=new Map();function el(id=''){
 const classes=new Set(id==='menu'?['show']:[]);
 return{id,style:{setProperty:noop},dataset:{},children:[],value:'',textContent:'',innerHTML:'',width:640,height:360,hidden:false,
 classList:{add:(...v)=>v.forEach(x=>classes.add(x)),remove:(...v)=>v.forEach(x=>classes.delete(x)),contains:x=>classes.has(x),toggle:(x,force)=>{const v=force===undefined?!classes.has(x):force;v?classes.add(x):classes.delete(x);return v}},
 appendChild(c){this.children.push(c);if(c.id)ids.set(c.id,c);return c},after(c){this.appendChild(c)},insertAdjacentElement(_,c){this.appendChild(c)},insertAdjacentHTML(_,h){if(h.includes('could not start WebGL'))errors.push(h)},remove:noop,click:noop,addEventListener:noop,removeEventListener:noop,querySelector:sel=>el(),querySelectorAll:()=>[],setAttribute:noop,getAttribute:()=>null,focus:noop,blur:noop,closest:()=>null,getBoundingClientRect:()=>({left:0,top:0,bottom:100,right:160,width:160,height:100}),
 getContext:type=>type==='2d'?ctx2:gl,toDataURL:()=>'',get parentNode(){return el()},get firstChild(){return this.children[0]||el()},get firstElementChild(){return this.children[0]||el()},get offsetWidth(){return 120},get offsetHeight(){return 100}};
}
for(const m of html.matchAll(/\bid="([^"]+)"/g))ids.set(m[1],el(m[1]));
const body=el('body'),document={getElementById:id=>ids.get(id)||null,createElement:tag=>el(),body,documentElement:el(),querySelectorAll:q=>q==='.scr'?[...ids.values()].filter(x=>['menu','chr','spin','res','set','modes','room14','career13'].includes(x.id)):q==='.scr.show'?[...ids.values()].filter(x=>x.classList.contains('show')):[],querySelector:()=>el(),addEventListener:noop,hidden:false};
let saved=new Map();const localStorage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
let time=1000;const context={document,console,localStorage,sessionStorage:localStorage,innerWidth:960,innerHeight:540,devicePixelRatio:1,navigator:{hardwareConcurrency:8,deviceMemory:8,language:'en',userAgent:'test',onLine:false,getGamepads:()=>[]},screen:{orientation:{angle:0}},location:{href:'http://localhost/',origin:'http://localhost',host:'localhost',search:'',hash:'',protocol:'http:'},
 performance:{now:()=>time+=16.667},requestAnimationFrame:()=>{frames++},cancelAnimationFrame:noop,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,addEventListener:noop,removeEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop}),Image:class{constructor(){this.width=1024;this.height=1024}set src(x){if(x.startsWith('blob:')||x.startsWith('models/'))queueMicrotask(()=>this.onload&&this.onload())}},Audio:class{play(){return Promise.resolve()}pause(){}},fetch:async(url)=>{if(!String(url).startsWith('models/'))return new Promise(()=>{});let b=fs.readFileSync(root+'/'+url);return{ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),json:async()=>JSON.parse(b.toString())}},URL,URLSearchParams,TextDecoder,TextEncoder,Blob,atob,btoa,WebSocket:class{constructor(){this.readyState=1;this.bufferedAmount=0}send(){}close(){}}};
context.window=context;context.self=context;const c=vm.createContext(context);
const run=code=>vm.runInContext(code,c,{timeout:30000});
(async()=>{
 run(source);assert(!errors.length,errors.join());assert(context.SR.G.T);console.log('BOOT OK',context.SR.LEVELS.length,'tracks');
 const rigs=await run(`(async()=>{const list=[];for(let i=0;i<11;i++){try{RIGS[i]=await loadRig(ASSETS+'char'+(i+1)+'.glb');await sr14TryMaterial(RIGS[i]);list.push([i,RIGS[i].height,RIGS[i].packed14]);}catch(e){list.push([i,e.message])}}return list})()`);assert(rigs.every(v=>v.length===3&&v[2]===true));console.log('All 11 GLB rigs + material maps loaded',rigs.map(q=>q[2]));
 await run("(async()=>{for(const name of ['board','deck_camo','deck_luxe','deck_bolt','deck_galaxy','car','crowd_a','crowd_b','crowd_c','bench','planter','building','tree','barrier','ramp','palm','watertower','acunit'])MODELS[name]=await loadGLB(ASSETS+name+'.glb',MDEF[name]);})()");
 function frame(){const prev=draws;run('render(.016);PP.end()');assert(draws>prev);assert(framebuffer===null);assert(!badUniforms,'non-finite uniform');return draws-prev}
 for(const dims of [[960,540],[390,844]]){context.innerWidth=dims[0];context.innerHeight=dims[1];for(const gfx of ['auto','cinematic','high','balanced','low','battery']){run(`SAVE.gfx='${gfx}';G.ql=({auto:1,cinematic:0,high:0,balanced:1,low:2,battery:3})[SAVE.gfx]`);console.log('menu',dims.join('x'),gfx,frame());}}
 run("SAVE.gfx='cinematic';G.ql=0;startPractice();G.state='race';G.T.O=[];G.T.C=[];G.sk[G.me].oi=0");frame();
 const race=run(`(()=>{const k=G.sk[G.me];G.T.O=[{t:'ramp',s:55,x:0,w:2.4}];Object.assign(k,{s:51.8,x:0,oi:0,v:15,h:0,vh:0,ramp:null,rampSlope:0});let max=0,launch=false;for(let i=0;i<35;i++){stepSk(k,{steer:0,jump:0,boost:0,trick:0},1/60);if(k.ramp)max=Math.max(max,k.h);if(!k.ramp&&k.vh>0&&k.h>1)launch=true;}return{max,launch}})()`);console.log('Original race ramp',race);assert(race.max>1&&race.launch);
 run('G.T.O=[];G.sk[G.me].ramp=null;G.sk[G.me].rampSlope=0;G.sk[G.me].oi=0');
 const rig=run(`(()=>{const k=G.sk[G.me],r=RIGS[0];for(let i=0;i<180;i++){k.v=2+i*.12;k.xv=Math.sin(i*.1)*4;k.steerRaw=Math.sin(i*.1);k.h=0;sr12BoardStep(k,.016,true);rigPose(r,skPose(k,.016));const p=sr12FootContact(r,k);if(!Number.isFinite(p.sole)||!r.U.every(Number.isFinite))throw Error('rig NaN');}return true})()`);assert(rig);console.log('180 contact/animation cycles passed');
 run("toMenu();startPlaza();SAVE.gfx='cinematic';G.ql=0");console.log('city render',frame());
 const city=run(`(()=>{const P=G.sk[0],a=G.plaza;let visited=[];for(const q of SR13ZONES){P.x=q.x;P.z=q.z;P.h=0;P.vh=0;P.v=0;sr13ZoneStep(a,P,1/60);visited.push(a.zone)}return{visited,solids:SR14SOLIDS.length,banks:SR14BANKS.length,markers:SR13WORLD_GATES.length,career:sr13Career().p.city14}})()`);console.log('City',city);assert(new Set(city.visited).size===9&&city.solids>0&&city.banks===13&&city.career===9);
 for(let i=0;i<9;i++){run(`G.sk[0].x=SR13ZONES[${i}].x;G.sk[0].z=SR13ZONES[${i}].z;G.plaza.zone=${i}`);console.log('district',i,frame())}
 const cross=run(`(()=>{const P=G.sk[0],a=G.plaza;Object.assign(P,{x:0,z:40,h:0,v:10,vh:0,floorY:0});a.yaw=0;for(let i=0;i<45;i++)plazaStep(1/60);return{z:P.z,zone:sr13Zone(P.x,P.z)}})()`);console.log('District crossing',cross);assert(cross.zone===4&&cross.z>42);
 const bank=run(`(()=>{const b=SR14BANKS[2],h=sr14BankAt(b[0],b[1]);return{h:h.h,s:h.slope,curve:b[6]}})()`);console.log('Curved bank sample',bank);assert(bank.curve&&bank.h>.5&&bank.s>0);
 const wall=run(`(()=>{const b=SR14SOLIDS[0],k=G.sk[0],a=G.plaza;Object.assign(k,{x:b.x,z:b.z-b.d/2-.8,h:0,v:12,vh:0,floorY:0});a.yaw=0;a.yawRate=0;for(let i=0;i<22;i++)plazaStep(1/60);return{z:k.z,bound:b.z-b.d/2,blocked:!sr14Solid(k.x,k.z,0),v:k.v}})()`);console.log('Solid collision',wall);assert(wall.blocked&&wall.z<wall.bound);
 const drive=run(`(()=>{const k=G.sk[0];SAVE.push14=true;k.v=0;k.bail=0;k.manual=0;inp.push=0;const idle=sr14PushDrive(k,true,false);inp.push=1;const thrust=sr14PushDrive(k,true,false);inp.push=0;SAVE.push14=false;return{idle,thrust}})()`);assert(drive.idle<0&&drive.thrust>0);console.log('Manual push',drive);
 const m=run(`(()=>{const clip=sr14ValidateMotion({version:1,clips:{ride:{n:2,fps:30,q:{Head:[0,0,0,1,0,.2,0,.98]}}}});SR14MOTION.clips=clip;const k=G.sk[0];k.h=0;k.v=18;for(let i=0;i<60;i++){const p=skPose(k,.016);rigPose(RIGS[0],p);if(!RIGS[0].U.every(Number.isFinite))throw Error('motion NaN');}SR14MOTION.clips=null;let rejected=false;try{sr14ValidateMotion({version:1,clips:{ride:{n:2,fps:30,q:{Head:[0,0,0,0,0,0,0,0]}}}})}catch{rejected=true}return rejected})()`);assert(m);console.log('Motion clip import/validation');
 // Local client-side interpolation with real shapes; server separately exercised with two actual WS clients.
 run("FR14.active=true;FR14.id='own';sr14Receive([['peer',12,13,0,0,9,.5,0,0,0,0,.2,1,0,10]])");assert(run('FR14.peers.size===1'));frame();run('sr14Disconnect()');assert(run('FR14.peers.size===0'));
 run("toMenu();startLevel(0,false);G.state='race'");frame();for(let i=0;i<120;i++)run('step(1/60)');assert(run('G.sk.every(k=>Number.isFinite(k.s)&&Number.isFinite(k.v))'));
 for(let i=0;i<11;i++){run(`startLevel(${i},false);G.state='race';step(1/60)`);frame();console.log('track',i,'OK')}
 for(const mode of ['elimination','battle','cup','crew','district']){run("toMenu();startArc('"+mode+"');G.state='race';step(1/60)");assert(run("G.arc.kind==='"+mode+"'"));frame();console.log('mode',mode,'OK')}
 run("toMenu();$('shop').classList.add('show');$('spB').style.display='';sr12GaragePreview(.016);");assert(run('!!SR12GARAGE.gl&&!SR12GARAGE.failed'));
 if(process.env.SR_SHADER_DUMP)fs.writeFileSync(process.env.SR_SHADER_DUMP,JSON.stringify(shaderPairs));console.log('PASS',draws,'draws',checks,'framebuffer checks; invalid uniforms',badUniforms,'shaders',shaderPairs.length);
})().catch(e=>{console.error(e.stack);process.exit(1)});
