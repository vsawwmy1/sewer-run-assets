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
 run(source);assert(context.SR.G.T);await run("loadRig(ASSETS+'char1.glb').then(r=>RIGS[0]=r)");
 function frame(){let prev=draws;run('render(.016);PP.end()');assert(draws>prev&&!badUniforms)}
 run("SAVE.gfx='balanced';G.ql=1;startPlaza()");
 let bank=run(`(()=>{const b=SR14BANKS[2],a=G.plaza,P=G.sk[0];Object.assign(P,{x:b[0]-Math.sin(b[2])*(b[4]/2+.2),z:b[1]-Math.cos(b[2])*(b[4]/2+.2),v:16,h:0,vh:0,floorY:0});a.yaw=b[2];let max=0,launch=false;for(let i=0;i<80;i++){plazaStep(1/60);max=Math.max(max,P.floorY||0);if(P.h>.15&&P.vh>0)launch=true}return{max,launch,x:P.x,z:P.z,h:P.h}})()`);
 console.log('Curved bank physical ride',bank);assert(bank.max>1.6&&bank.launch);
 // replay restores live city state
 let rep=run(`(()=>{togglePause();let live=G.sk[0],pl=G.plaza;openReplay(false);replayFrame(.08);const ok=G.replayActive&&G.replayActive.plaza&&G.state==='replay';closeReplay();return ok&&G.sk[0]===live&&G.plaza===pl&&G.plaza.paused})()`);assert(rep);console.log('Free Ride replay restore passed');
 for(const f of ['startEndless','startEvent','startTutorial']){run("toMenu();"+f+"();G.state='race';step(1/60)");frame();console.log(f,'OK')}
 run("toMenu();startArc('workshop',{kind:'workshop',i:0,round:0,points:[0,0,0,0,0,0],rounds:[],cfg:{v:1,theme:0,seed:123,weather:'clear',hazards:'normal',sections:[[0,140,0,5],[0,180,30,10]]},solo:true});G.state='race';step(1/60)");frame();console.log('Workshop OK');

 // Actual fixed-tick rides of each timed line, with no position teleporting.
 for(const i of [0,3,8]){const r=run(`(()=>{SAVE.push14=false;sr15BeginSpot(${i});const a=G.plaza,p=G.sk[0],s=a.spot15;for(let j=0;j<2700&&!s.done;j++){const [x,z]=s.route[s.progress],delta=Math.atan2(Math.sin(Math.atan2(x-p.x,z-p.z)-a.yaw),Math.cos(Math.atan2(x-p.x,z-p.z)-a.yaw));inp.r=delta>.08?1:0;inp.l=delta<-.08?1:0;inp.carve=Math.abs(delta)>.42&&p.v>6?1:0;plazaStep(1/60)}return{done:s.done,progress:s.progress,target:SR15SPOTS[${i}].target,time:s.time,medal:sr15Record(${i})?.medal,position:[p.x,p.z]}})()`);console.log('Actual line',i,r);assert(r.done&&r.progress===r.target&&r.medal>0);}
 // All nine starts are safe and the challenge records are independent.
 for(let i=0;i<9;i++){let r=run(`(()=>{sr15BeginSpot(${i});let p=G.sk[0],a=G.plaza;return{zone:sr13Zone(p.x,p.z),solid:!!sr14Solid(p.x,p.z),ground:sr12PlazaGround(p.x,p.z)?.h||0,expected:SR15SPOTS[${i}].zone}})()`);assert(r.zone===r.expected&&!r.solid&&r.ground<.05,JSON.stringify(r));frame();}
 // Only clean skill-bank events in the correct district contribute; no gate bonuses.
 const skill=run(`(()=>{sr15BeginSpot(1);let p=G.sk[0],a=G.plaza,s=a.spot15;p.style=2000;sr15SpotStep(a,p,.1);if(s.progress!==0)return false;const px=p.x;p.x=80;sr15SpotBank(p,600,4,1,4);if(s.progress!==0)return false;p.x=px;sr15SpotBank(p,600,4,1,4);sr15SpotStep(a,p,.1);return s.done&&s.progress===520&&sr15Record(1).medal===3&&a.paused})()`);assert(skill);console.log('Skill scoring + district boundary + medal passed');
 const manuals=run(`(()=>{sr15BeginSpot(2);let p=G.sk[0],a=G.plaza,s=a.spot15;p.manualT=2.6;p.manualEarn=2.5;sr13ManualBank(p,true);sr15SpotStep(a,p,.1);return s.done&&s.progress===2.5&&sr15Record(2).medal===3})()`);assert(manuals);console.log('Manual bank integration passed');
 const fail=run(`(()=>{sr15BeginSpot(4);let a=G.plaza,p=G.sk[0],s=a.spot15;sr15SpotStep(a,p,56);return s.done&&s.progress===0&&!sr15Record(4)&&a.paused})()`);assert(fail);console.log('Timeout and no false medal passed');
 const cam=run(`(()=>{const b=SR14SOLIDS[0],a={camClear15:1},p={x:b.x,z:b.z-b.d/2-2,floorY:0,h:0},desired=[b.x,1.7,b.z+b.d/2+2],e=sr15CityCamera(a,p,desired,.016);return{clear:a.camClear15,eye:e,building:!!sr14Solid(e[0],e[2],e[1])}})()`);assert(cam.clear<.5&&!cam.building);console.log('Camera occlusion',cam);
 const perf=run(`(()=>{startPlaza();SAVE.gfx='auto';SAVE.fps15=60;G.ql=0;Object.assign(SR15PERF,{scale:1,active:false,slow:0,fast:0,window:0});for(let i=0;i<380;i++)sr15PerfTick(.042);let down={q:G.ql,scale:SR15PERF.scale};for(let i=0;i<1400;i++)sr15PerfTick(.016);let up={q:G.ql,scale:SR15PERF.scale};SAVE.gfx='high';sr15PerfTick(.016);return{down,up,fixed:SR15PERF.scale}})()`);assert(perf.down.q>0||perf.down.scale<1);assert(perf.fixed===1);console.log('Adaptive resolution',perf);
 const pose=run(`(()=>{let p=G.sk[0];p.h=0;p.steerRaw=0;skPose(p,.016);let q=JSON.stringify(p.an.motion14.pose);p.steerRaw=1;skPose(p,0);return q===JSON.stringify(p.an.motion14.pose)})()`);assert(pose);console.log('Zero-dt pose immutability passed');
 console.log('FOCUSED PASS',draws,'draws');
})().catch(e=>{console.error(e.stack);process.exit(1)});
