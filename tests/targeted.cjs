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
 run(source);
 const identity=run(`(()=>{SAVE.sk=5;G.lvi=3;let a=Array.from({length:6},(_,i)=>rigOf(i));RIGS[2]={};RIGS[4]={};let b=Array.from({length:6},(_,i)=>rigOf(i));return a.join()===b.join()&&a[0]===5&&new Set(a).size===a.length})()`);assert(identity);console.log('Stable rider identity without loaded models passed');
 const skill=run(`(()=>{SAVE.sk=0;SAVE.sim13=false;SAVE.push14=true;sr15BeginSpot(1);let a=G.plaza,p=G.sk[0],s=a.spot15,tries=0;Object.assign(p,{x:0,z:0,v:0,h:0,vh:0,floorY:0});a.yaw=0;for(let i=0;i<1800&&!s.done;i++){if(p.h<=.001&&p.vh===0&&!p.bail&&i%60===0){inp.jumpP=1;tries++}if(p.h>.2&&p.vh>0&&!p.trick&&a.trickBuffer<=0)inp.trickP=1;plazaStep(1/60)}return{tries,progress:s.progress,tricks:p.tricks,done:s.done,time:s.time,medal:sr15Record(1)?.medal}})()`);console.log('Actual stationary ollie + trick chain',skill);assert(skill.progress>=520&&skill.done&&skill.medal>0);
 const r=run(`(()=>{const a={};const p={x:0,z:0,floorY:0,h:0};const eye=sr15CityCamera(a,p,[0,3,-7],1/60);return eye.every(Number.isFinite)})()`);assert(r);
 const audio=run(`(()=>{const values=[];const param={value:0,setTargetAtTime:v=>values.push(v),setValueAtTime:v=>values.push(v),exponentialRampToValueAtTime:v=>values.push(v)};const node={gain:param,frequency:param,playbackRate:param,connect(){},start(){},stop(){}};AC={currentTime:1,createBufferSource:()=>Object.assign({},node),createBiquadFilter:()=>Object.assign({},node),createGain:()=>Object.assign({},node)};master=node;LOOP.roll={g:node,filter:node,s:node};LOOP.wind={g:node,s:node};rollG=node;windG=node;startPlaza();const p=G.sk[0];p.v=10;p.h=0;p.pushWeight=1;p.pushCycle=.3;p.carving=true;SAVE.snd=true;sr15AudioTick(.016);let active=values.some(x=>x>0);G.plaza.paused=true;sr15AudioTick(.016);return active&&values.at(-1)===0&&values.every(Number.isFinite)})()`);assert(audio);console.log('Surface audio parameter + pause muting tested');
 const variety=run(`(()=>{sr15BeginSpot(5);const a=G.plaza,p=G.sk[0],s=a.spot15;sr15SpotBank(p,800,8,0,0,[1,1,1]);sr15SpotStep(a,p,.1);if(s.done)return false;sr15SpotBank(p,80,2,0,0,[2,3]);sr15SpotStep(a,p,.1);return s.done&&s.unique.length===3&&sr15Record(5).medal>0})()`);assert(variety);console.log('Advanced trick variety objective passed');
 console.log('TARGETED PASS');
})().catch(e=>{console.error(e.stack);process.exit(1)});
