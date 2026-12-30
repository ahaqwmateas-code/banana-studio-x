/* Banana Studio X — core, storage, providers, studio, enhance, gallery */
'use strict';

const ICONS = {
  wand:'M15 4V2m0 20v-2m0-12a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM3 21l7-7M5 3l5 5',
  spark:'M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zm7 12l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z',
  sliders:'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  bot:'M12 2a7 7 0 0 0-7 7v3a7 7 0 0 0 14 0V9a7 7 0 0 0-7-7zM9 10h.01M15 10h.01M9 15h6M12 19v3M5 12H2m20 0h-3',
  orbit:'M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 2a10 4 0 0 1 0 20 10 4 0 0 1 0-20z',
  history:'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5M12 7v5l3 2',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H2a2 2 0 1 1 0-4h1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4V3a2 2 0 1 1 4 0v1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11h1a2 2 0 1 1 0 4h-1z',
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2m0 18v2M4.2 4.2l1.4 1.4m12.8 12.8l1.4 1.4M1 12h2m18 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  image:'M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
  download:'M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3',
  upload:'M12 16V4m0 0L8 8m4-4l4 4M4 17v3h16v-3',
  heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z',
  shuffle:'M16 3h5v5M4 20l5-5M21 3l-7 7M4 4l5 5m2 2l9 9m0-5v5h-5',
  play:'M5 3l14 9-14 9V3z',
  check:'M20 6L9 17l-5-5',
  bell:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  palette:'M12 2a10 10 0 1 0 0 20h1.5a2 2 0 0 0 1.4-3.4 2 2 0 0 1 1.4-3.4H18a4 4 0 0 0 4-4A10 10 0 0 0 12 2zM7.5 11a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z',
  mic:'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  volume:'M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14'
};
function icoHTML(n){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||ICONS.spark}</svg>`;}
function hydrateIcons(root=document){root.querySelectorAll('[data-ico]').forEach(el=>{el.innerHTML=icoHTML(el.dataset.ico);delete el.dataset.ico;});}
window.icoHTML=icoHTML; window.hydrateIcons=hydrateIcons;

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clone=o=>JSON.parse(JSON.stringify(o));
const load=(k,d)=>{try{const v=localStorage.getItem('sx_'+k);return v?JSON.parse(v):clone(d);}catch{return clone(d);}};
const save=(k,v)=>{
  const j=JSON.stringify(v);
  try{localStorage.setItem('sx_'+k,j);}catch(e){toast('Storage full — clear old images in Settings','bad');}
  try{window.AndroidBridge?.prefSet?.(k,j);}catch{}
};

function toast(msg,kind=''){
  const w=$('#toast-wrap'); const el=document.createElement('div');
  el.className='toast '+kind; el.textContent=msg; w.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transform='translateY(6px)';setTimeout(()=>el.remove(),250);},3800);
}
window.toast=toast;

function modal(title,bodyHTML,buttonsHTML=''){
  $('#modal-box').innerHTML=`<h3>${esc(title)}</h3><div>${bodyHTML}</div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:14px">${buttonsHTML||'<button class="btn sm" data-close>Close</button>'}</div>`;
  hydrateIcons($('#modal-box'));
  $('#modal-bg').classList.add('open');
  $$('[data-close]',$('#modal-box')).forEach(b=>b.onclick=closeModal);
}
function closeModal(){$('#modal-bg').classList.remove('open');}
$('#modal-bg').addEventListener('click',e=>{if(e.target.id==='modal-bg')closeModal();});
window.modal=modal; window.closeModal=closeModal;

/* ---------- IndexedDB media store ---------- */
const DB=(()=>{
  let db=null, ready;
  const mem=new Map();
  function open(){
    return new Promise(res=>{
      if(!window.indexedDB){db=null;return res();}
      const req=indexedDB.open('sx-studio',1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('media'))req.result.createObjectStore('media');};
      req.onsuccess=()=>{db=req.result;res();};
      req.onerror=()=>{db=null;res();};
    });
  }
  const init=()=>{ready=ready||open().then(()=>new Promise(res=>{
    if(!db)return res();
    const tx=db.transaction('media','readonly'), st=tx.objectStore('media');
    const cur=st.openCursor();
    cur.onsuccess=()=>{const c=cur.result;if(c){mem.set(c.key,c.value);c.continue();}else res();};
    cur.onerror=()=>res();
  }));return ready;};
  return {
    init,
    async put(id,val){mem.set(id,val);if(!db)return;return new Promise(res=>{const tx=db.transaction('media','readwrite');tx.objectStore('media').put(val,id);tx.oncomplete=()=>res();tx.onerror=()=>res();});},
    async get(id){if(mem.has(id))return mem.get(id);if(!db)return null;return new Promise(res=>{const tx=db.transaction('media','readonly');const r=tx.objectStore('media').get(id);r.onsuccess=()=>{if(r.result)mem.set(id,r.result);res(r.result||null);};r.onerror=()=>res(null);});},
    async del(id){mem.delete(id);if(!db)return;return new Promise(res=>{const tx=db.transaction('media','readwrite');tx.objectStore('media').delete(id);tx.oncomplete=()=>res();tx.onerror=()=>res();});},
    async clear(){mem.clear();if(!db)return;return new Promise(res=>{const tx=db.transaction('media','readwrite');tx.objectStore('media').clear();tx.oncomplete=()=>res();tx.onerror=()=>res();});},
    entries(){return [...mem.entries()];},
    size(){let n=0;for(const v of mem.values())n+=(v?.dataUrl?.length||0);return n;}
  };
})();
window.DB=DB;

/* ---------- Global state ---------- */
const DEFAULT_AGENTS=[
  {id:'a1',name:'Creative Director',role:'Crafts vivid image prompts and visual concepts',on:true},
  {id:'a2',name:'Prompt Engineer',role:'Improves and sharpens prompts for AI models',on:true},
  {id:'a3',name:'Copywriter',role:'Writes captions, titles, and short marketing text',on:true},
  {id:'a4',name:'Planner',role:'Builds checklists, schedules, and reminders',on:true},
  {id:'a5',name:'Researcher',role:'Summarizes and organizes information',on:false}
];
const S={
  settings:load('settings',{}),
  slots:[null,null], mode:'text', style:'Cinematic', ratio:'1:1', customStyle:'',
  result:null, triple:[], gen:{running:false,cancel:false,abort:null,controllers:new Set()},
  history:load('history',[]), gallery:load('gallery',[]), notes:load('notes',[]),
  reminders:load('reminders',[]), agents:load('agents',DEFAULT_AGENTS),
  chat:load('jarvis_chat',[]), jarvisMode:'Balanced', agentOutputs:[], ovhCooldownUntil:0, freeChatCooldownUntil:0, arenaCooldownUntil:0, ovhNext:{}, pollNextAt:0, promptCache:{},
  enhance:{before:null,after:null,params:{bright:0,contrast:0,sat:0,warm:0,sharp:0,vig:0,scale:100},undo:[],redo:[],split:50}
};
const DEF_SETTINGS={
  provider:'arena', dark:true, autoTheme:false, eye:false, tts:true, promptBoost:false,
  arenaAgentMode:true, arenaBase:'https://api.arena.ai/v1',
  ovhKey:'', ovhImage:'stable-diffusion-xl-base-v10', ovhChat:'Olala-v1.0-mini-7A1B', hordeKey:'0000000000',
  geminiKey:'', geminiImage:'gemini-2.5-flash-image', geminiVideo:'veo-3.0-generate-001', geminiChat:'gemini-2.5-flash',
  openaiKey:'', openaiImage:'gpt-image-1', openaiChat:'gpt-4o-mini',
  openrouterKey:'', openrouterImage:'', openrouterChat:'openai/gpt-4o-mini',
  customBase:'', customKey:'', customImage:'', customChat:'',
  arenaKey:'', arenaChat:'arena-auto',
  cfAccount:'', cfToken:'', cfImage:'@cf/black-forest-labs/flux-1-schnell', cfChat:'@cf/google/gemma-4-26b-a4b-it',
  bridgeUrl:'http://127.0.0.1:8787', bridgeModel:'opencode/big-pickle'
};
S.settings={...DEF_SETTINGS,...S.settings};
const saveSettings=()=>save('settings',S.settings);
window.S=S; window.saveSettings=saveSettings; window.DEF_SETTINGS=DEF_SETTINGS;

/* ---------- Utilities ---------- */
function setProgress(p,label){
  const w=$('#progress-wrap'); w.style.display=p==null?'none':'block';
  if(p==null)return;
  const v=Math.max(0,Math.min(100,Math.round(p)));
  $('#progress-bar').style.width=v+'%'; $('#progress-pct').textContent=v+'%';
  if(label)$('#progress-label').textContent=label;
}
window.setProgress=setProgress;

function download(dataUrl,name){
  if(window.AndroidBridge?.saveImage && /^data:image\//.test(dataUrl)){
    AndroidBridge.saveImage(dataUrl,String(name||'banana.png').replace(/\.[a-z0-9]+$/i,'.png'));
    toast('Saving to Pictures/BananaStudioX…');return;
  }
  if(window.AndroidBridge?.shareText && /^data:application\/json/.test(dataUrl)){
    try{AndroidBridge.shareText(decodeURIComponent(escape(atob(dataUrl.split(',')[1]))));toast('Sharing backup…');return;}catch{}
  }
  const a=document.createElement('a');a.href=dataUrl;a.download=name;document.body.appendChild(a);a.click();a.remove();
}
window.download=download;

function b64ToDataUrl(b64,mime='image/png'){return `data:${mime};base64,${b64.replace(/\s/g,'')}`;}
function dataUrlParts(u){const m=/^data:([^;]+);base64,(.+)$/.exec(u||'');return m?{mime:m[1],data:m[2]}:null;}
function loadImage(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});}
function dimsFor(ratio,cw,ch){
  const map={'1:1':[1024,1024],'16:9':[1344,768],'9:16':[768,1344],'4:3':[1152,864],'3:4':[864,1152],'3:2':[1248,832],'2:3':[832,1248]};
  if(ratio==='custom')return [Math.max(256,Math.min(2048,+cw||1024)),Math.max(256,Math.min(2048,+ch||1024))];
  return map[ratio]||[1024,1024];
}
function sizeOpenAI(w,h){
  const r=w/h;
  if(Math.abs(r-1)<.12)return '1024x1024';
  if(r>1)return '1536x1024';
  return '1024x1536';
}
function addHistory(item){
  const rec={id:uid(),ts:Date.now(),...item};
  S.history.unshift(rec); if(S.history.length>400)S.history.length=400;
  save('history',S.history); renderHistory(); return rec;
}
window.addHistory=addHistory;
async function addGallery(item){
  const id=item.id||uid(); const rec={id,ts:Date.now(),title:item.title||'Untitled',prompt:item.prompt||'',type:item.type||'image',provider:item.provider||'demo',style:item.style||'',ratio:item.ratio||'',category:item.category||'My Creations'};
  await DB.put(id,{dataUrl:item.dataUrl,type:rec.type});
  S.gallery.unshift(rec); if(S.gallery.length>300)S.gallery.length=300;
  save('gallery',S.gallery); renderGallery(); return rec;
}
window.addGallery=addGallery;

/* ---------- Theme ---------- */
function applyTheme(){
  const dark=S.settings.autoTheme ? (new Date().getHours()<6||new Date().getHours()>=18) : S.settings.dark;
  document.documentElement.classList.toggle('dark',dark);
  $('#btn-theme').innerHTML=icoHTML(dark?'sun':'moon');
  $('#eye-comfort').classList.toggle('on',!!S.settings.eye);
  $('#set-dark').checked=!!S.settings.dark;
  $('#set-auto-theme').checked=!!S.settings.autoTheme;
  $('#set-eye').checked=!!S.settings.eye;
  $('#set-tts').checked=!!S.settings.tts;
  $('meta[name=theme-color]').content=dark?'#070b14':'#f4f7fc';
}
window.applyTheme=applyTheme;
function updateStatus(){
  const p=S.settings.provider, map={demo:'Offline Demo',pollinations:'Free AI (No Key)',ovh:'OVHcloud Free',arena:'Arena.ai Agent',cloudflare:'Cloudflare AI',gemini:'Gemini',openai:'OpenAI',openrouter:'OpenRouter',custom:'Custom API',opencode:'OpenCode Bridge'};
  const arenaOn=!!(S.settings.arenaKey&&S.settings.arenaKey.trim());
  const arenaBrain=S.settings.arenaAgentMode!==false&&arenaOn;
  const arenaPending=(p==='arena'&&!arenaOn&&S.settings.arenaAgentMode!==false);
  $('#status-text').textContent=arenaBrain?'Arena.ai Agent ON':(arenaPending?'Free AI · Connect Arena':(map[p]||p));
  const dot=$('#status-dot');
  const ready = arenaBrain || p==='demo' || p==='opencode' || p==='pollinations' || p==='ovh' ||
    arenaPending || (p==='arena') || (p==='cloudflare'&&S.settings.cfAccount&&S.settings.cfToken) ||
    (p==='gemini'&&S.settings.geminiKey) || (p==='openai'&&S.settings.openaiKey) ||
    (p==='openrouter'&&S.settings.openrouterKey) || (p==='custom'&&S.settings.customBase);
  dot.className='dot'+(ready?'':' warn');
  $('#result-provider').textContent=arenaBrain?'Arena.ai Brain + Free Image AI':(arenaPending?'Free AI (No Key)':(map[p]||p));
  $('#agent-mode-pill').textContent=arenaBrain?'Arena.ai Agent (arena-auto)':(arenaPending?'Free AI · Arena optional':(p==='demo'?'Local Planner':'AI Planner + Local Fallback'));
  const hint=$('#studio-hint');
  if(hint){
    hint.innerHTML=arenaBrain
      ?'<b>Arena.ai Agent is ON — it powers every feature.</b> Arena writes/polishes prompts, plans Agent missions, and chats with Jarvis. Images render via the free OVH SDXL → Pollinations chain (Arena is text-only, so it drives the image AI). The exact prompt + backend are shown under every result.'
      :'<b>Connect Arena.ai for full Agent AI.</b> Go to <b>Settings → Arena.ai</b>, create a free key at <b>platform.arena.ai</b> (no card), paste it, and tap Test. Until then the app uses the free OVH/Pollinations chain + local planner so nothing is ever dead.';
  }
}
window.updateStatus=updateStatus;

/* ---------- Demo procedural art (offline) ---------- */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rngFrom(seed){let a=seed||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const PALETTES=[
  ['#0a1024','#1e3a8a','#38bdf8','#f472b6','#fde68a'],
  ['#180b24','#6d28d9','#c084fc','#22d3ee','#f9a8d4'],
  ['#071a18','#0f766e','#34d399','#a3e635','#fef08a'],
  ['#1f0a0a','#9f1239','#fb7185','#fb923c','#fed7aa'],
  ['#0b1220','#334155','#94a3b8','#60a5fa','#e2e8f0'],
  ['#140f08','#78350f','#f59e0b','#fcd34d','#fff7ed'],
  ['#060818','#312e81','#818cf8','#e879f9','#67e8f9'],
  ['#0d1b12','#166534','#4ade80','#facc15','#fef9c3']
];
function rr(g,x,y,w,h,r){if(g.roundRect){g.beginPath();g.roundRect(x,y,w,h,r);return;}r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function demoArt(prompt,style,w,h,idx=0){
  return new Promise((res,rej)=>{
    const c=document.createElement('canvas');c.width=Math.min(w,1200);c.height=Math.min(h,1200);
    const g=c.getContext('2d'); const W=c.width,H=c.height;
    const rnd=rngFrom(hashStr(prompt+'|'+style+'|'+idx));
    const pal=PALETTES[Math.floor(rnd()*PALETTES.length)];
    const p=(prompt+' '+style).toLowerCase();
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,pal[0]);bg.addColorStop(.55,pal[1]);bg.addColorStop(1,pal[0]);
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // nebula glows
    for(let i=0;i<7;i++){
      const x=rnd()*W,y=rnd()*H,r=(.18+rnd()*.45)*Math.max(W,H);
      const rg=g.createRadialGradient(x,y,0,x,y,r);
      rg.addColorStop(0,pal[2+Math.floor(rnd()*3)]+'88');rg.addColorStop(1,'transparent');
      g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();
    }
    // scene type
    const isCity=/city|cyber|urban|street|neon|building/.test(p);
    const isSpace=/space|galaxy|star|planet|cosmic|sci-?fi/.test(p);
    const isNature=/nature|mountain|forest|sunset|ocean|beach|landscape|flower/.test(p);
    const isPortrait=/portrait|face|person|woman|man|character/.test(p);
    const isProduct=/product|mug|bottle|watch|shoe|object|minimal/.test(p);
    if(isCity){
      const horizon=H*.68;
      g.fillStyle=pal[0]+'cc';g.fillRect(0,horizon,W,H-horizon);
      for(let x=0;x<W;){const bw=18+rnd()*55,bh=H*(.12+rnd()*.42);
        g.fillStyle=pal[1];g.fillRect(x,horizon-bh,bw,bh);
        for(let wy=horizon-bh+8;wy<horizon-6;wy+=12)for(let wx=x+5;wx<x+bw-5;wx+=10)
          if(rnd()>.45){g.fillStyle=rnd()>.5?pal[3]:pal[4];g.globalAlpha=.35+rnd()*.6;g.fillRect(wx,wy,4,6);}
        g.globalAlpha=1;x+=bw+3+rnd()*8;
      }
      const refl=g.createLinearGradient(0,horizon,0,H);refl.addColorStop(0,pal[2]+'55');refl.addColorStop(1,'transparent');
      g.fillStyle=refl;g.fillRect(0,horizon,W,H-horizon);
    } else if(isNature){
      const hy=H*.62;
      const sun=g.createRadialGradient(W*.68,hy-H*.18,0,W*.68,hy-H*.18,H*.22);
      sun.addColorStop(0,pal[4]);sun.addColorStop(.35,pal[3]+'aa');sun.addColorStop(1,'transparent');
      g.fillStyle=sun;g.fillRect(0,0,W,H);
      for(let layer=0;layer<3;layer++){
        g.beginPath();g.moveTo(0,H);
        for(let x=0;x<=W;x+=W/40){const y=hy+layer*H*.1-Math.abs(Math.sin(x/W*Math.PI*(2+layer)+rnd()*.3))*H*(.12+layer*.05);g.lineTo(x,y);}
        g.lineTo(W,H);g.closePath();g.fillStyle=[pal[1],pal[0],'#050810'][layer]+'dd';g.fill();
      }
    } else if(isSpace){
      for(let i=0;i<220;i++){g.fillStyle='#fff';g.globalAlpha=.2+rnd()*.8;g.beginPath();g.arc(rnd()*W,rnd()*H,rnd()*1.8,.1,7);g.fill();}
      g.globalAlpha=1;
      const px=W*(.35+rnd()*.3),py=H*(.35+rnd()*.25),pr=Math.min(W,H)*(.14+rnd()*.1);
      const pg=g.createRadialGradient(px-pr*.35,py-pr*.35,pr*.1,px,py,pr);
      pg.addColorStop(0,pal[4]);pg.addColorStop(.45,pal[2]);pg.addColorStop(1,pal[0]);
      g.fillStyle=pg;g.beginPath();g.arc(px,py,pr,0,7);g.fill();
      g.strokeStyle=pal[3]+'88';g.lineWidth=Math.max(2,pr*.12);g.beginPath();g.ellipse(px,py,pr*1.9,pr*.42,-.3,0,7);g.stroke();
    } else if(isPortrait){
      const cx=W*.5,cy=H*.44,r=Math.min(W,H)*.19;
      const halo=g.createRadialGradient(cx,cy,r*.2,cx,cy,r*2.6);halo.addColorStop(0,pal[3]+'99');halo.addColorStop(1,'transparent');
      g.fillStyle=halo;g.fillRect(0,0,W,H);
      g.fillStyle=pal[0]+'ee';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
      g.beginPath();g.ellipse(cx,cy+r*2.5,r*1.5,r*1.9,0,Math.PI,Math.PI*2);g.fill();
      g.strokeStyle=pal[4]+'88';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r*1.25,0,7);g.stroke();
    } else if(isProduct){
      const cx=W*.5,cy=H*.55,r=Math.min(W,H)*.25;
      g.fillStyle=pal[1]+'88';g.fillRect(0,H*.72,W,H*.28);
      const sh=g.createRadialGradient(cx,cy+r*.9,0,cx,cy+r*.9,r*1.5);sh.addColorStop(0,'#0008');sh.addColorStop(1,'transparent');
      g.fillStyle=sh;g.beginPath();g.ellipse(cx,cy+r*.95,r*1.3,r*.25,0,0,7);g.fill();
      const og=g.createLinearGradient(cx-r,cy-r,cx+r,cy+r);og.addColorStop(0,pal[4]);og.addColorStop(.5,pal[3]);og.addColorStop(1,pal[2]);
      g.fillStyle=og;rr(g,cx-r*.75,cy-r,r*1.5,r*2,r*.28);g.fill();
      g.fillStyle='#ffffff44';rr(g,cx-r*.5,cy-r*.78,r*.22,r*1.5,r*.1);g.fill();
    } else {
      // abstract geometric composition
      for(let i=0;i<16;i++){
        g.save();g.translate(rnd()*W,rnd()*H);g.rotate(rnd()*6.28);
        g.fillStyle=pal[2+Math.floor(rnd()*3)];g.globalAlpha=.08+rnd()*.24;
        const sz=30+rnd()*Math.min(W,H)*.4;
        if(rnd()>.5)g.fillRect(-sz/2,-sz/2,sz,sz*(.2+rnd()*.8));
        else{g.beginPath();g.arc(0,0,sz/2,0,7);g.fill();}
        g.restore();
      }
      g.globalAlpha=1;
    }
    // bokeh + grain + vignette
    for(let i=0;i<26;i++){g.fillStyle=pal[2+Math.floor(rnd()*3)];g.globalAlpha=.05+rnd()*.16;g.beginPath();g.arc(rnd()*W,rnd()*H,2+rnd()*16,0,7);g.fill();}
    g.globalAlpha=1;
    const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.75);
    vg.addColorStop(0,'transparent');vg.addColorStop(1,'#000a');g.fillStyle=vg;g.fillRect(0,0,W,H);
    if(idx>0){ // vary triple/batch visually
      g.fillStyle=['rgba(79,141,255,.08)','rgba(167,123,255,.08)','rgba(52,211,153,.08)'][idx%3];g.fillRect(0,0,W,H);
    }
    res(c.toDataURL('image/png'));
  });
}
window.demoArt=demoArt;

async function demoVideo(prompt,style,w,h,onProgress){
  const c=document.createElement('canvas');c.width=Math.min(w,640);c.height=Math.min(h,640);
  const g=c.getContext('2d');const rnd=rngFrom(hashStr(prompt+style));
  const stream=c.captureStream(24);
  const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
  const rec=new MediaRecorder(stream,{mimeType:mime});const chunks=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  const done=new Promise(r=>rec.onstop=()=>r(new Blob(chunks,{type:'video/webm'})));
  rec.start();const t0=performance.now();
  await new Promise(res=>{
    function frame(t){
      if(S.gen.cancel||t-t0>2600)return res();
      const k=(t-t0)/2600;onProgress?.(k*100,'Rendering demo video…');
      const base=PALETTES[Math.floor(rnd()*PALETTES.length)];
      const bg=g.createLinearGradient(0,0,c.width,c.height);bg.addColorStop(0,base[0]);bg.addColorStop(1,base[1]);g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
      for(let i=0;i<9;i++){
        const x=(.15+(i*.137)+k*.06)%1*c.width,y=(.25+Math.sin(k*6+i)*.18+.12*i)%1*c.height;
        const rr=(20+i*11)*(1+.2*Math.sin(k*8+i));
        const rg=g.createRadialGradient(x,y,0,x,y,rr);rg.addColorStop(0,base[2+i%3]+'aa');rg.addColorStop(1,'transparent');
        g.fillStyle=rg;g.beginPath();g.arc(x,y,rr,0,7);g.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  rec.stop();const blob=await done;
  return await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob);});
}

/* ---------- Provider adapters ---------- */
function arenaBase(){return (S.settings.arenaBase||'https://api.arena.ai/v1').replace(/\/$/,'');}
function arenaKey(){return (S.settings.arenaKey||'').trim();}
function arenaOn(){return S.settings.arenaAgentMode!==false&&!!arenaKey();}
async function reqJSON(url,opts={}){
  const ctl=new AbortController();
  S.gen.controllers.add(ctl); S.gen.abort=ctl;
  const timer=setTimeout(()=>ctl.abort(),opts.timeout||120000);
  try{
    if(S.gen.cancel)throw new Error('Cancelled');
    const r=await (window.__nativeFetch||fetch)(url,{...opts,signal:opts.signal||ctl.signal});
    const txt=await r.text();let j;try{j=JSON.parse(txt);}catch{j={raw:txt.slice(0,500)};}
    if(!r.ok){
      const msg=j?.error?.message||j?.message||j?.raw||`HTTP ${r.status}`;
      const err=new Error(msg); err.status=r.status; err.body=j; throw err;
    }
    return j;
  } finally {clearTimeout(timer); S.gen.controllers.delete(ctl); if(S.gen.abort===ctl)S.gen.abort=null;}
}
const STYLE_HINT={
  Cinematic:'cinematic lighting, anamorphic composition', Photorealistic:'photorealistic, natural lighting, 35mm photograph',
  Anime:'anime illustration, clean linework, cel shading', 'Oil Painting':'oil painting on canvas, visible brushstrokes',
  Watercolor:'delicate watercolor painting, soft washes', Cyberpunk:'cyberpunk aesthetic, neon glow, rain-slicked surfaces',
  Fantasy:'epic fantasy art, magical atmosphere', 'Sci-Fi':'sci-fi concept art, futuristic detail',
  '3D Render':'high-end 3D render, octane lighting', 'Pixel Art':'crisp pixel art, retro game palette',
  'Vintage Film':'vintage film photograph, subtle grain', 'Neon Noir':'neon noir, high contrast, moody shadows',
  Minimalist:'minimalist composition, clean negative space', Surrealism:'surrealist dreamlike composition',
  'Art Deco':'art deco design, geometric gold accents', 'Studio Lighting':'professional studio lighting, softbox highlights',
  'Product Shot':'studio product photography, crisp detail', Portrait:'portrait photography, shallow depth of field',
  'Dark Fantasy':'dark fantasy, dramatic chiaroscuro', 'Studio Ghibli':'hand-painted animated film background, warm light',
  'Comic Book':'comic book illustration, bold ink outlines', Isometric:'isometric 3D diorama, clean geometry',
  Abstract:'abstract geometric composition, bold color', 'Fashion Editorial':'high-fashion editorial photograph',
  'Intricate Details':'ornate intricate detail, sharp focus', Monochrome:'black and white monochrome, rich tonal range',
  'Golden Hour':'golden hour sunlight, warm rim light'
};
function fullPrompt(prompt,style,w,h){
  let p=(prompt||'').trim().replace(/\s+/g,' ');
  const hint=style&&style!=='None'?(STYLE_HINT[style]||style+', detailed'):'';
  if(hint)p+=(p?', ':'')+hint;
  return p.slice(0,900);
}
async function polishPrompt(fp,style){
  if(!S.settings.promptBoost)return fp;
  const key=fp+'|'+(style||'');
  if(S.promptCache[key])return S.promptCache[key];
  try{
    const txt=await brainChatText([
      {role:'system',content:'You are a literal image prompt editor. Preserve the exact subject, objects, count, colors, location and action. Never invent new subjects, text, or logos. Output only the rewritten prompt in one sentence, under 55 words.'},
      {role:'user',content:'Rewrite for an AI image generator: '+fp}
    ]);
    const out=String(txt||'').replace(/^["'`]|["'`]$/g,'').replace(/^(rewritten\s+)?prompt\s*:\s*/i,'').trim().split('\n')[0];
    if(out.length>20&&out.length<700){S.promptCache[key]=out;return out;}
  }catch(e){console.warn('Prompt boost skipped:',e?.message);}
  return fp;
}
function imagesToGeminiParts(slots){
  return slots.filter(Boolean).map(s=>{const q=dataUrlParts(s.dataUrl);return q?{inline_data:{mime_type:q.mime,data:q.data}}:null;}).filter(Boolean);
}
function sniffMime(b64){
  if(b64.startsWith('/9j/'))return 'image/jpeg';
  if(b64.startsWith('iVBOR'))return 'image/png';
  if(b64.startsWith('UklGR'))return 'image/webp';
  if(b64.startsWith('R0lGOD'))return 'image/gif';
  if(b64.startsWith('AAAAHGZ0eXB'))return 'video/mp4';
  return '';
}
async function reqBlob(url,opts={}){
  const ctl=new AbortController();S.gen.controllers.add(ctl);S.gen.abort=ctl;
  const timer=setTimeout(()=>ctl.abort(),opts.timeout||120000);
  try{
    if(S.gen.cancel)throw new Error('Cancelled');
    const r=await (window.__nativeFetch||fetch)(url,{...opts,signal:opts.signal||ctl.signal});
    if(!r.ok){let txt='';try{txt=await r.text();}catch{}
      let msg=txt;try{const j=JSON.parse(txt);msg=j?.error?.message||j?.message||j?.error?.code||txt;}catch{}
      const err=new Error(msg||`HTTP ${r.status}`); err.status=r.status; err.body=j; err.headers=r.headers; throw err;}
    const blob=await r.blob();
    let dataUrl=await new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=rej;f.readAsDataURL(blob);});
    const comma=dataUrl.indexOf(',');
    if(comma<0)throw new Error('Empty response from image service');
    const b64=dataUrl.slice(comma+1);
    // Native bridge labels binary blobs application/octet-stream — fix real MIME so WebView renders them
    const mime=sniffMime(b64);
    if(mime)return 'data:'+mime+';base64,'+b64;
    // A 200 response containing JSON is an API error, not an image
    try{
      const j=JSON.parse(atob(b64.slice(0,Math.min(b64.length,4000))));
      if(j.error||j.status>=400)throw new Error(j.error?.message||j.message||j.error?.code||'Image service error');
    }catch(e){if(e instanceof Error&&!/JSON|atob|InvalidCharacterError/i.test(e.message))throw e;}
    return dataUrl;
  } finally {clearTimeout(timer);S.gen.controllers.delete(ctl);if(S.gen.abort===ctl)S.gen.abort=null;}
}
const OVH_BASE='https://oai.endpoints.kepler.ai.cloud.ovh.net/v1';
async function ovhRequest(path,body,attempt=0){
  const s=S.settings, h={'Content-Type':'application/json'};
  if((s.ovhKey||'').trim())h.Authorization='Bearer '+s.ovhKey.trim();
  // Anonymous OVH free tier = 2 requests/min per IP per model; pace requests proactively.
  const model=body?.model||path, wait=(S.ovhNext[model]||0)-Date.now();
  if(wait>0){optsProgress?.(Math.min(45,25+Math.round(wait/1000)),'Free AI rate limit — waiting '+Math.ceil(wait/1000)+'s…');await sleep(wait);}
  S.ovhNext[model]=Date.now()+(s.ovhKey?1000:31500);
  try{
    return await reqJSON(OVH_BASE+path,{method:'POST',headers:h,body:JSON.stringify(body),timeout:60000});
  }catch(e){
    const msg=String(e?.message||e);
    if(attempt<1&&(/429|rate limit/i.test(msg)||e?.status===429)&&!S.gen.cancel){
      const ra=Number(e?.body?.retry_after||e?.body?.['Retry-After']||e?.headers?.get?.('Retry-After')||30);
      const delay=Math.min(45000,Math.max(12000,ra*1000));
      optsProgress?.(35,'Free AI busy — retrying in '+Math.ceil(delay/1000)+'s…');
      await sleep(delay);S.ovhNext[model]=Date.now()+31500;
      return await ovhRequest(path,body,attempt+1);
    }
    throw e;
  }
}
let optsProgress=null;
async function ovhImage(fp,w,h,idx=0){
  const s=S.settings;
  const j=await ovhRequest('/images/generations',{model:s.ovhImage||'stable-diffusion-xl-base-v10',prompt:fp,n:1,size:'1024x1024'});
  const d=j.data?.[0];
  const u=d?.b64_json?b64ToDataUrl(d.b64_json,'image/png'):d?.url;
  if(!u)throw new Error(j.message||j.error?.message||'OVHcloud returned no image');
  return {dataUrl:u,provider:'OVHcloud Free SDXL',model:s.ovhImage||'stable-diffusion-xl-base-v10'};
}
async function ovhDedicatedImage(fp,w,h,idx=0){
  const s=S.settings, hd={'Content-Type':'application/json',Accept:'application/octet-stream'};
  if((s.ovhKey||'').trim())hd.Authorization='Bearer '+s.ovhKey.trim();
  const url='https://stable-diffusion-xl.endpoints.kepler.ai.cloud.ovh.net/api/text2image';
  const wait=Math.max(0,(S.ovhNext['dedicated-sdxl']||0)-Date.now());
  if(wait>0){optsProgress?.(30,'OVH SDXL rate limit — waiting '+Math.ceil(wait/1000)+'s…');await sleep(wait);}
  S.ovhNext['dedicated-sdxl']=Date.now()+(s.ovhKey?1000:31500);
  try{
    const dataUrl=await reqBlob(url,{method:'POST',headers:hd,body:JSON.stringify({
      prompt:fp,negative_prompt:'blurry, low quality, distorted anatomy, extra objects, text, watermark, logo'
    }),timeout:90000});
    return {dataUrl,provider:'OVHcloud Dedicated SDXL',model:'stable-diffusion-xl-base-1.0'};
  }catch(e){
    if((e?.status===429||/429|rate limit/i.test(String(e?.message||e)))&&!S.gen.cancel){
      const delay=22000;optsProgress?.(35,'OVH SDXL busy — retrying in '+Math.ceil(delay/1000)+'s…');
      await sleep(delay);S.ovhNext['dedicated-sdxl']=Date.now()+31500;
      const dataUrl=await reqBlob(url,{method:'POST',headers:hd,body:JSON.stringify({prompt:fp}),timeout:90000});
      return {dataUrl,provider:'OVHcloud Dedicated SDXL',model:'stable-diffusion-xl-base-1.0'};
    }
    throw e;
  }
}
const HORDE_BASE='https://aihorde.net/api/v2';
function hordeHeaders(){
  return {'Content-Type':'application/json','apikey':(S.settings.hordeKey||'0000000000'),
    'Client-Agent':'BananaStudioX:2.0:android','User-Agent':'Mozilla/5.0 (Linux; Android) BananaStudioX/2.0'};
}
async function hordeImage(fp,w,h,idx=0,onProgress){
  // AI Horde anonymous tier allows up to 580x580; keep aspect ratio in multiples of 64
  const scale=Math.min(1,512/Math.max(w||512,h||512));
  const W=Math.max(128,Math.min(512,Math.round((w||512)*scale/64)*64));
  const H=Math.max(128,Math.min(512,Math.round((h||512)*scale/64)*64));
  const seed=String((hashStr(fp)+idx*7919+Math.floor(Math.random()*99999999))>>>0);
  const hdr=hordeHeaders();
  const j=await reqJSON(HORDE_BASE+'/generate/async',{method:'POST',headers:hdr,body:JSON.stringify({
    prompt:fp,params:{width:W,height:H,steps:22,cfg_scale:7,n:1,seed},nsfw:false,censor_nsfw:true,r2:false,slow_workers:false
  }),timeout:45000});
  const id=j?.id;
  if(!id)throw new Error(j?.message||j?.error||'AI Horde did not return a job id');
  const deadline=Date.now()+150000;
  try{
    let done=false;
    while(Date.now()<deadline){
      if(S.gen.cancel)throw new Error('Cancelled');
      const chk=await reqJSON(HORDE_BASE+'/generate/check/'+encodeURIComponent(id),{method:'GET',headers:hdr,timeout:30000});
      if(chk.done){done=true;break;}
      onProgress?.(35+Math.min(40,Math.round((chk.wait_time||30)*0.5)),'AI Horde: '+(chk.processing?40:Math.round(chk.queue_position||0))+' in queue, ~'+Math.round(chk.wait_time||30)+'s…');
      await sleep(4000);
    }
    if(!done)throw new Error('AI Horde queue timed out');
    const st=await reqJSON(HORDE_BASE+'/generate/status/'+encodeURIComponent(id),{method:'GET',headers:hdr,timeout:30000});
    const g=st?.generations?.[0];
    if(!g||g.censored)throw new Error('AI Horde result was censored or empty');
    const img=g.img;
    let dataUrl;
    if(/^data:image\//.test(img||''))dataUrl=img;
    else if(/^https?:\/\//.test(img||''))dataUrl=await reqBlob(img,{method:'GET',timeout:60000});
    else dataUrl=b64ToDataUrl(img,'image/webp');
    return {dataUrl,provider:'AI Horde Free',model:g.model||'stable diffusion'};
  }catch(e){
    if(S.gen.cancel||/censored|timed out/i.test(String(e?.message||e))){
      try{await reqJSON(HORDE_BASE+'/generate/status/'+encodeURIComponent(id),{method:'DELETE',headers:hdr,timeout:10000});}catch{}
    }
    throw e;
  }
}
async function pollinationsImage(fp,w,h,idx=0,onProgress){
  const W=Math.min(768,Math.max(256,Math.round(w||768))),H=Math.min(768,Math.max(256,Math.round(h||768)));
  const seed=(hashStr(fp)+idx*7919+Math.floor(Math.random()*9999999))>>>0;
  const url=`https://image.pollinations.ai/prompt/${encodeURIComponent(fp.slice(0,900))}?width=${W}&height=${H}&seed=${seed}&nologo=true`;
  let last;
  for(let attempt=0;attempt<2;attempt++){
    if(S.gen.cancel)throw new Error('Cancelled');
    const wait=(S.pollNextAt||0)-Date.now();
    if(wait>0){onProgress?.(55,'Pollinations rate limit — waiting '+Math.ceil(wait/1000)+'s…');await sleep(wait);}
    S.pollNextAt=Date.now()+47000;
    try{
      const dataUrl=await reqBlob(url,{method:'GET',timeout:90000});
      return {dataUrl,provider:'Pollinations Free',model:'sana'};
    }catch(e){
      last=e;if(S.gen.cancel)throw e;
      if(attempt<1){
        const ra=Number(e?.body?.['Retry-After']||e?.body?.retry_after||e?.headers?.get?.('Retry-After')||46);
        const delay=Math.min(50000,Math.max(20000,ra*1000));
        onProgress?.(55,'Pollinations busy — retrying in '+Math.ceil(delay/1000)+'s…');
        await sleep(delay);S.pollNextAt=Date.now()+47000;
      }
    }
  }
  throw new Error(`Pollinations Free: ${last?.message||'busy'}`);
}
async function cloudflareRun(model,body){
  const s=S.settings;
  if(!s.cfAccount||!s.cfToken)throw new Error('Cloudflare Account ID and API Token required in Settings (free at dash.cloudflare.com).');
  return await reqJSON(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(s.cfAccount.trim())}/ai/run/${encodeURIComponent(model)}`,
    {method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+s.cfToken.trim()},body:JSON.stringify(body)});
}

function contentOf(msg){
  if(!msg)return '';
  if(typeof msg.content==='string')return msg.content;
  if(Array.isArray(msg.content))return msg.content.map(x=>x.text||'').join('');
  return '';
}
async function freeChatText(body){
  if(Date.now()<S.freeChatCooldownUntil)throw new Error('Free chat cooling down — try again in a few seconds');
  try{
    const j=await ovhRequest('/chat/completions',{model:S.settings.ovhChat||'Olala-v1.0-mini-7A1B',messages:body,max_tokens:1200,temperature:.6});
    const m=j.choices?.[0]?.message;
    return contentOf(m)||'';
  }catch(e){
    if(/429|rate limit/i.test(String(e?.message||e)))S.freeChatCooldownUntil=Date.now()+20000;
    throw e;
  }
}
async function arenaChatText(body){
  if(!arenaKey())throw new Error('Arena.ai API key missing. Create a free key at platform.arena.ai (Keys page, no card), then paste it in Settings.');
  if(Date.now()<S.arenaCooldownUntil)throw new Error('Arena.ai rate limit — wait a few seconds and retry.');
  let last;
  for(let attempt=0;attempt<2;attempt++){
    try{
      const j=await reqJSON(arenaBase()+'/chat/completions',
        {method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+arenaKey()},
         body:JSON.stringify({model:S.settings.arenaChat||'arena-auto',messages:body,max_tokens:1200,temperature:.6}),timeout:90000});
      const txt=contentOf(j.choices?.[0]?.message)||j.choices?.[0]?.text||'';
      if(txt)return txt;
      throw new Error('Arena.ai returned empty reply');
    }catch(e){
      last=e;
      if(e?.status===429||/429|rate limit/i.test(String(e?.message||e))){S.arenaCooldownUntil=Date.now()+20000;if(attempt===0){await sleep(4000);continue;}}
      if(e?.status===401)throw new Error('Arena.ai rejected the key (401). Check the key in Settings → Arena.ai.');
      if(e?.status===403)throw new Error('Arena.ai blocked this model for your key (403). Try arena-auto or pick another model from Settings.');
      break;
    }
  }
  throw last||new Error('Arena.ai chat failed');
}
async function brainChatText(body){
  // Arena is the brain for ALL features when connected; otherwise free OVH chat.
  if(arenaOn()){
    try{return await arenaChatText(body);}
    catch(e){console.warn('Arena brain failed, falling back to free chat:',e?.message);}
  }
  return await freeChatText(body);
}
window.arenaChatText=arenaChatText; window.brainChatText=brainChatText;
async function arenaListModels(){
  if(!arenaKey())throw new Error('Paste your Arena.ai key first.');
  const j=await reqJSON(arenaBase()+'/models',{method:'GET',headers:{Authorization:'Bearer '+arenaKey()},timeout:30000});
  return (j.data||[]).map(m=>m.id).filter(Boolean);
}
window.arenaListModels=arenaListModels;
async function chatText(messages,opts={}){
  const s=S.settings, p=s.provider;
  const sys=opts.system||'You are a helpful, concise AI creative assistant.';
  const body=[{role:'system',content:sys},...messages];
  if(p==='demo'&&!arenaOn())throw new Error('Demo mode is offline. Choose Arena.ai or Free AI for live chat, or use the local Agent planner.');
  // Arena brain powers every feature when connected (Studio polish, Agent, Jarvis, Improve).
  if(arenaOn()){
    try{return await arenaChatText(body);}
    catch(e){
      if(p==='arena')throw e;
      try{return await freeChatText(body);}
      catch(e2){throw new Error('Arena.ai + free chat both busy ('+String(e?.message||e).slice(0,80)+'). Local Agent planner still works.');}
    }
  }
  if(p==='arena'){
    // No Arena key yet: keep everything alive with free OVH chat + local planner.
    try{return await freeChatText(body);}
    catch(e){throw new Error('Arena.ai key not connected and free chat is busy. Get a free key at platform.arena.ai (Keys, no card) and paste it in Settings → Arena.ai.');}
  }
  if(p==='pollinations'||p==='ovh'){
    try{return await freeChatText(body);}
    catch(e){throw new Error('Free AI chat temporarily unavailable ('+(e?.message||'rate limit')+'). Local Agent planner still works.');}
  }
  if(p==='opencode'){
    try{
      const last=[...messages].reverse().find(m=>m.role==='user')?.content||'';
      const j=await reqJSON(s.bridgeUrl.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({message:last,system:sys,model:s.bridgeModel,history:messages.filter(m=>m.role!=='system')})});
      return j.reply||j.text||'';
    }catch(e){try{return await freeChatText(body);}catch{throw new Error('OpenCode bridge offline and free chat busy. Start bridge.sh or connect Arena.ai.');}}
  }
  if(p==='cloudflare'){
    const j=await cloudflareRun(s.cfChat||'@cf/google/gemma-4-26b-a4b-it',{messages:body});
    return j.result?.choices?.[0]?.message?.content||j.result?.response||'';
  }
  if(p==='gemini'){
    if(!s.geminiKey)throw new Error('Gemini API key missing in Settings.');
    const contents=body.filter(m=>m.role!=='system').map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]}));
    const j=await reqJSON(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(s.geminiChat)}:generateContent?key=${encodeURIComponent(s.geminiKey)}`,
      {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:sys}]},contents})});
    return j.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'';
  }
  const cfg = p==='openai' ? {base:'https://api.openai.com/v1',key:s.openaiKey,model:s.openaiChat}
    : p==='openrouter' ? {base:'https://openrouter.ai/api/v1',key:s.openrouterKey,model:s.openrouterChat}
    : {base:(s.customBase||'').replace(/\/$/,'')+'/v1',key:s.customKey,model:s.customChat};
  if(!cfg.key&&p!=='custom')throw new Error(`${p} API key missing in Settings.`);
  if(!cfg.base||!cfg.model)throw new Error('Configure chat endpoint and model in Settings.');
  const h={'Content-Type':'application/json'};if(cfg.key)h.Authorization='Bearer '+cfg.key;
  if(p==='openrouter'){h['HTTP-Referer']=location.origin||'https://banana-studio-x.local';h['X-Title']='Banana Studio X';}
  const j=await reqJSON(cfg.base+'/chat/completions',{method:'POST',headers:h,body:JSON.stringify({model:cfg.model,messages:body,temperature:.7})});
  return contentOf(j.choices?.[0]?.message)||'';
}
window.chatText=chatText;

async function freeImageChain(fp,opts){
  const tries=[];
  const brain=arenaOn()?'Arena.ai Brain + ':'';
  const ovhOk=Date.now()>=S.ovhCooldownUntil;
  const chain=[...(ovhOk?['ovh','ovh_dedicated']:[]),'pollinations','horde'];
  for(const k of chain){
    if(S.gen.cancel)throw new Error('Cancelled');
    try{
      opts.onProgress?.(15+(chain.indexOf(k)/chain.length)*35,(brain?'Arena prompt ready · ':'')+'Rendering with '+k.replace('_',' ')+'…');
      let r;
      if(k==='ovh'){optsProgress=opts.onProgress;try{r=await ovhImage(fp,opts.w,opts.h,opts.index||0);}finally{optsProgress=null;}}
      else if(k==='ovh_dedicated'){optsProgress=opts.onProgress;try{r=await ovhDedicatedImage(fp,opts.w,opts.h,opts.index||0);}finally{optsProgress=null;}}
      else if(k==='pollinations')r=await pollinationsImage(fp,opts.w,opts.h,opts.index||0,opts.onProgress);
      else r=await hordeImage(fp,opts.w,opts.h,opts.index||0,opts.onProgress);
      return {...r,provider:brain+r.provider};
    }catch(e){
      const m=String(e?.message||e);
      if((k==='ovh'||k==='ovh_dedicated')&&/429|rate limit|quota/i.test(m))S.ovhCooldownUntil=Date.now()+45000;
      tries.push(k+': '+m.slice(0,100));
      console.warn('Image backend '+k+' failed:',e);
    }
  }
  throw new Error('No AI image backend succeeded ('+tries.join(' | ')+'). Retry or check your connection.');
}
window.probeFreeBackends=async function(){
  const fp='a small red ceramic mug on a white table, studio photo';
  const list=[['OVH SDXL',()=>ovhImage(fp,256,256,0)],['OVH Dedicated',()=>ovhDedicatedImage(fp,256,256,0)],
    ['Pollinations',()=>pollinationsImage(fp,256,256,0)],['AI Horde',()=>hordeImage(fp,256,256,0)]];
  const out=[];
  for(const [name,fn] of list){
    if(S.gen.cancel)break;
    try{const r=await fn();out.push(name+': OK ('+r.model+')');}
    catch(e){out.push(name+': '+String(e?.message||e).slice(0,90));}
  }
  return out;
};
async function generateImage(opts){
  const s=S.settings, p=s.provider;
  let fp=fullPrompt(opts.prompt,opts.style,opts.w,opts.h);
  if(p==='demo')return {dataUrl:await demoArt(fp,opts.style,opts.w,opts.h,opts.index||0),provider:'Offline Demo',model:'procedural',promptUsed:fp};
  if(p==='pollinations'||p==='ovh'||p==='arena'||p==='opencode'){
    fp=await polishPrompt(fp,opts.style);
    return {...(await freeImageChain(fp,opts)),promptUsed:fp};
  }
  try{
    if(p==='cloudflare'){
      const j=await cloudflareRun(s.cfImage||'@cf/black-forest-labs/flux-1-schnell',{prompt:fp,steps:4});
      const b=j.result?.image;
      if(!b)throw new Error(j.errors?.[0]?.message||'Cloudflare returned no image.');
      return {dataUrl:b64ToDataUrl(b,'image/jpeg'),provider:'Cloudflare AI',model:s.cfImage,promptUsed:fp};
    }
    if(p==='gemini'){
      if(!s.geminiKey)throw new Error('Gemini API key missing in Settings.');
      const parts=[{text:fp},...imagesToGeminiParts(opts.images||[])];
      const j=await reqJSON(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(s.geminiImage)}:generateContent?key=${encodeURIComponent(s.geminiKey)}`,
        {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['IMAGE','TEXT']}})});
      const partsOut=j.candidates?.[0]?.content?.parts||[];
      const img=partsOut.find(x=>x.inlineData||x.inline_data);
      if(!img)throw new Error(j.candidates?.[0]?.finishReason==='SAFETY'?'Blocked by safety filters. Try a different prompt.':'No image returned. Check the model name in Settings.');
      const q=img.inlineData||img.inline_data;
      return {dataUrl:b64ToDataUrl(q.data,q.mimeType||q.mime_type||'image/png'),provider:'Gemini',model:s.geminiImage,promptUsed:fp};
    }
    if(p==='openai'||p==='custom'||p==='openrouter'){
      const cfg=p==='openai'?{base:'https://api.openai.com/v1',key:s.openaiKey,model:s.openaiImage}
        :p==='openrouter'?{base:'https://openrouter.ai/api/v1',key:s.openrouterKey,model:s.openrouterImage}
        :{base:(s.customBase||'').replace(/\/$/,'')+'/v1',key:s.customKey,model:s.customImage};
      if(!cfg.model)throw new Error(`Set an image model for ${p} in Settings.`);
      const h={'Content-Type':'application/json'};if(cfg.key)h.Authorization='Bearer '+cfg.key;
      if(p==='openrouter'){h['HTTP-Referer']=location.origin||'https://banana-studio-x.local';h['X-Title']='Banana Studio X';}
      const payload={model:cfg.model,prompt:fp,size:sizeOpenAI(opts.w,opts.h),n:1,response_format:'b64_json'};
      if((opts.images||[]).length&&p!=='openrouter')payload.image=opts.images[0].dataUrl;
      const j=await reqJSON(cfg.base+'/images/generations',{method:'POST',headers:h,body:JSON.stringify(payload)});
      const d=j.data?.[0];
      if(!d)throw new Error('No image returned by provider.');
      return {dataUrl:d.b64_json?b64ToDataUrl(d.b64_json,'image/png'):d.url,provider:p,model:cfg.model,promptUsed:fp};
    }
    throw new Error('Unknown provider');
  }catch(e){
    if(S.gen.cancel)throw e;
    console.warn('Paid provider failed, falling back to free:',e);
    const r=await freeImageChain(fp,opts);
    return {...r,note:'Your '+p+' provider failed ('+String(e?.message||e).slice(0,100)+') — used '+r.provider+' instead.'};
  }
}
window.generateImage=generateImage;

async function generateVideo(opts){
  const s=S.settings,p=s.provider,fp=fullPrompt(opts.prompt,opts.style,opts.w,opts.h);
  if(p!=='gemini')return {dataUrl:await demoVideo(fp,opts.style,opts.w,opts.h,setProgress),provider:'Offline Demo Video',model:'procedural-video'};
  if(!s.geminiKey)throw new Error('Gemini API key missing in Settings.');
  const key=s.geminiKey,model=s.geminiVideo;
  const inst={prompt:fp,aspectRatio:opts.w>opts.h?'16:9':opts.h>opts.w?'9:16':'1:1',durationSeconds:4};
  if((opts.images||[])[0]){const q=dataUrlParts(opts.images[0].dataUrl);if(q)inst.image={bytesBase64Encoded:q.data,mimeType:q.mime};}
  let j=await reqJSON(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:predictLongRunning?key=${encodeURIComponent(key)}`,
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({instances:[inst]})});
  const op=j.name;if(!op)throw new Error(j.error?.message||'Veo did not start a video job.');
  for(let i=0;i<45;i++){
    if(S.gen.cancel){await (window.__nativeFetch||fetch)(`https://generativelanguage.googleapis.com/v1beta/${op}:cancel?key=${encodeURIComponent(key)}`,{method:'POST'}).catch(()=>{});throw new Error('Cancelled');}
    setProgress(10+i*2,'Rendering video with Veo…');await sleep(2200);
    j=await reqJSON(`https://generativelanguage.googleapis.com/v1beta/${op}?key=${encodeURIComponent(key)}`);
    if(j.done){
      const v=j.response?.videos?.[0];
      if(!v)throw new Error('Veo finished without a video.');
      let data=v.bytesBase64Encoded;
      if(!data&&v.uri){const u=v.uri+(v.uri.includes('?')?'&':'?')+'key='+encodeURIComponent(key);const r=await (window.__nativeFetch||fetch)(u);const blob=await r.blob();return {dataUrl:await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(blob);}),provider:'Gemini',model};}
      return {dataUrl:b64ToDataUrl(data,'video/mp4'),provider:'Gemini',model};
    }
  }
  throw new Error('Video render timed out — try again with a shorter prompt.');
}
window.generateVideo=generateVideo;

/* ---------- Studio ---------- */
const STYLES=['None','Cinematic','Photorealistic','Anime','Oil Painting','Watercolor','Cyberpunk','Fantasy','Sci-Fi','3D Render','Pixel Art','Vintage Film','Neon Noir','Minimalist','Surrealism','Art Deco','Studio Lighting','Product Shot','Portrait','Dark Fantasy','Studio Ghibli','Comic Book','Isometric','Abstract','Fashion Editorial','Intricate Details','Monochrome','Golden Hour'];
const RATIOS=['1:1','16:9','9:16','4:3','3:4','3:2','2:3','custom'];
let selectedRatio='1:1', selectedStyle='Cinematic';
const MODE_LABELS={text:'Text → Image',img2img:'Image → Image',mix:'Mix / Fusion',triple:'Triple Compare',batch:'Batch',video:'Text → Video'};

function initStudio(){
  $('#style-chips').innerHTML=STYLES.map(x=>`<button class="chip ${x===selectedStyle?'active':''}" data-style="${esc(x)}">${esc(x)}</button>`).join('');
  $('#ratio-chips').innerHTML=RATIOS.map(x=>`<button class="chip ${x===selectedRatio?'active':''}" data-ratio="${x}">${x==='custom'?'Custom':x}</button>`).join('');
  $('#style-chips').onclick=e=>{const b=e.target.closest('[data-style]');if(!b)return;selectedStyle=b.dataset.style;$('#custom-style').value='';
    $$('#style-chips .chip').forEach(c=>c.classList.toggle('active',c===b));};
  $('#ratio-chips').onclick=e=>{const b=e.target.closest('[data-ratio]');if(!b)return;selectedRatio=b.dataset.ratio;
    $$('#ratio-chips .chip').forEach(c=>c.classList.toggle('active',c===b));};
  $('#btn-add-style').onclick=()=>{const v=$('#custom-style').value.trim();if(!v)return;
    if(!STYLES.includes(v))STYLES.unshift(v);selectedStyle=v;$('#custom-style').value='';initStudio();toast('Custom style applied','good');};
  $('#gen-mode').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;S.mode=b.dataset.mode;
    $$('#gen-mode button').forEach(x=>x.classList.toggle('active',x===b));
    $('#mode-badge').textContent=MODE_LABELS[S.mode];
    $('#gen-label').textContent=S.mode==='video'?'Generate Video':S.mode==='triple'?'Generate 3 Variations':S.mode==='batch'?'Run Batch':'Generate';
    $('#batch-count').style.visibility=S.mode==='batch'?'visible':'hidden';};
  $('#prompt').addEventListener('input',()=>{$('#prompt-count').textContent=$('#prompt').value.length+' chars';});
  $('#batch-count').addEventListener('input',e=>{$('#batch-val').textContent=e.target.value;});
  $('#creativity').addEventListener('input',e=>{$('#creativity-val').textContent=e.target.value+'%';});
  $('#btn-clear-prompt').onclick=()=>{$('#prompt').value='';$('#prompt-count').textContent='0 chars';};
  $('#btn-random-prompt').onclick=async()=>{
    toast(arenaOn()?'Arena is inventing a prompt…':'Picking a curated prompt…');
    if(arenaOn()){
      try{
        const txt=await arenaChatText([
          {role:'system',content:'You invent vivid image prompts. Reply with ONLY the prompt, one sentence, max 45 words. No quotes, no preamble.'},
          {role:'user',content:'Invent a surprising, beautiful image prompt in style: '+selectedStyle}
        ]);
        const clean=String(txt||'').replace(/^[\"'`]+|[\"'`]+$/g,'').trim().split('\n')[0];
        if(clean.length>15){$('#prompt').value=clean;$('#prompt-count').textContent=clean.length+' chars';toast('Arena prompt ready','good');return;}
      }catch(e){console.warn('Surprise via Arena failed:',e?.message);}
    }
    const list=curatedPrompts.map(c=>c.prompt);$('#prompt').value=list[Math.floor(Math.random()*list.length)];$('#prompt-count').textContent=$('#prompt').value.length+' chars';
  };
  $('#set-prompt-boost').checked=!!S.settings.promptBoost;
  $('#set-prompt-boost').onchange=e=>{S.settings.promptBoost=e.target.checked;saveSettings();toast(S.settings.promptBoost?'Auto Polish ON':'Using your exact words');};
  $('#btn-ai-prompt').onclick=async()=>{
    const p=$('#prompt').value.trim();if(!p)return toast('Write a basic prompt first','bad');
    toast('Polishing prompt (free AI)…');
    try{
      const out=await chatText([{role:'user',content:`Rewrite this image prompt into one clear, literal, highly specific visual description. Keep the EXACT same subject, objects, count, colors, setting and action. Do NOT add extra subjects, text or logos. Output only the rewritten prompt, max 55 words.\n\n${p}`}],{system:'Literal image prompt editor. Preserve user intent exactly.'});
      const clean=String(out||'').replace(/^["'`]|["'`]$/g,'').replace(/^(rewritten\s+)?prompt\s*:\s*/i,'').trim().split('\n')[0];
      if(clean){$('#prompt').value=clean;$('#prompt-count').textContent=clean.length+' chars';toast('Prompt polished','good');}
    }catch(e){toast(e.message,'bad');}
  };
  // slots
  [0,1].forEach(i=>{
    const drop=$('#drop-'+(i+1)),file=$('#file-'+(i+1));
    drop.onclick=e=>{if(e.target.id==='clear-'+(i+1))return;file.click();};
    file.onchange=()=>readSlot(i,file.files[0]);
    drop.ondragover=e=>{e.preventDefault();drop.classList.add('over');};
    drop.ondragleave=()=>drop.classList.remove('over');
    drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');readSlot(i,e.dataTransfer.files[0]);};
    $('#clear-'+(i+1)).onclick=e=>{e.stopPropagation();setSlot(i,null);};
  });
  document.addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])].find(x=>x.type.startsWith('image/'));if(f&&$('#tab-studio').classList.contains('active'))readSlot(S.slots[0]?1:0,f);});
  $('#btn-generate').onclick=()=>runGeneration();
  $('#btn-stop').onclick=()=>{S.gen.cancel=true;S.gen.controllers.forEach(c=>{try{c.abort();}catch{}});S.gen.abort?.abort();toast('Stopping…');};
  // stage actions
  $('#btn-download').onclick=()=>{if(!S.result)return;
    if(S.triple.length>1)S.triple.forEach((u,i)=>download(u,`banana-${Date.now()}-${i+1}.${S.result.type==='video'?'webm':'png'}`));
    else download(S.result.dataUrl,`banana-${Date.now()}.${S.result.type==='video'?'webm':'png'}`);};
  $('#btn-to-enhance').onclick=()=>{if(!S.result||S.result.type!=='image')return toast('Enhancer works with images','bad');loadEnhance(S.result.dataUrl);switchTab('enhance');};
  $('#btn-save-gallery').onclick=async()=>{
    if(!S.result)return;
    const items=S.triple.length>1?S.triple:[S.result.dataUrl];
    for(const u of items)await addGallery({dataUrl:u,title:$('#prompt').value.slice(0,60)||'Creation',prompt:$('#prompt').value,type:S.result.type,provider:S.result.provider,style:selectedStyle,ratio:selectedRatio});
    toast(items.length+' saved to Gallery','good');
  };
  $('#btn-use-1').onclick=()=>{if(S.result?.type==='image'){setSlot(0,S.result.dataUrl);toast('Loaded into Slot 1');}};
  $('#btn-use-2').onclick=()=>{if(S.result?.type==='image'){setSlot(1,S.result.dataUrl);toast('Loaded into Slot 2');}};
  $('#btn-run-agent-on').onclick=async()=>{
    const cur=$('#prompt').value.trim()||S.result?.prompt||'';
    if(!cur)return toast('Generate or write a prompt first','bad');
    if(!arenaOn()){switchTab('agent');$('#agent-goal').value=`Improve this image with the enhancer and save it to my gallery: ${cur}`;toast('Connect Arena.ai in Settings for one-tap AI Improve — opened Agent instead');return;}
    toast('Arena is improving this…');
    try{
      const txt=await arenaChatText([
        {role:'system',content:'You are a prompt engineer. Reply with ONLY the improved image prompt, one sentence, max 55 words. Keep the same subject.'},
        {role:'user',content:'Improve this image prompt: '+cur}
      ]);
      const clean=String(txt||'').replace(/^[\"'`]+|[\"'`]+$/g,'').trim().split('\n')[0];
      if(clean.length>15){$('#prompt').value=clean;$('#prompt-count').textContent=clean.length+' chars';toast('Prompt improved by Arena — tap Generate','good');}
    }catch(e){toast(e.message,'bad');}
  };
}
function readSlot(i,file){
  if(!file||!file.type.startsWith('image/'))return;
  const fr=new FileReader();fr.onload=()=>setSlot(i,fr.result);fr.readAsDataURL(file);
}
function setSlot(i,dataUrl){
  S.slots[i]=dataUrl?{dataUrl}:null;
  $('#prev-'+(i+1)).src=dataUrl||'';$('#prev-'+(i+1)).style.display=dataUrl?'block':'none';
  $('#hint-'+(i+1)).style.display=dataUrl?'none':'flex';
  $('#clear-'+(i+1)).style.display=dataUrl?'grid':'none';
}
window.setSlot=setSlot;

function renderStage(){
  const st=$('#stage'),acts=$('#stage-actions'),meta=$('#result-meta');
  if(!S.result){st.innerHTML='<div class="placeholder">'+icoHTML('image')+'<div>Your creation will appear here</div></div>';acts.style.display='none';if(meta)meta.style.display='none';return;}
  acts.style.display='flex';
  if(meta){
    meta.style.display='block';
    meta.innerHTML='<span class="badge">'+esc(S.result.provider||'AI')+'</span><span class="prompt-used">'+esc(S.result.promptUsed||S.result.prompt||'')+'</span>';
  }
  const multi=S.triple.length>1;
  if(multi){
    st.innerHTML='<div class="triple">'+S.triple.map(u=>`<div class="cell">${S.result.type==='video'?`<video src="${u}" controls></video>`:`<img src="${u}" alt="variation">`}</div>`).join('')+'</div>';
  } else {
    st.innerHTML=S.result.type==='video'?`<video src="${S.result.dataUrl}" controls autoplay loop></video>`:`<img src="${S.result.dataUrl}" alt="generated">`;
  }
}
async function runGeneration(){
  if(S.gen.running)return;
  const prompt=$('#prompt').value.trim();
  if(!prompt&&S.mode!=='mix')return toast('Enter a prompt first','bad');
  if(S.mode==='img2img'&&!S.slots[0])return toast('Upload an image in Slot 1 for Image → Image','bad');
  if(S.mode==='mix'&&!S.slots[0])return toast('Upload at least one reference image for Mix mode','bad');
  S.gen.running=true;S.gen.cancel=false;$('#btn-generate').disabled=true;$('#btn-stop').disabled=false;
  const w=+$('#custom-w').value||1024,h=+$('#custom-h').value||1024;
  const [W,H]=dimsFor(selectedRatio,w,h);
  const opts={prompt:prompt||`Blend these reference images with ${selectedStyle} artistry`,style:selectedStyle,w:W,h:H,images:S.slots.filter(Boolean),onProgress:(p,t)=>setProgress(p,t)};
  try{
    setProgress(3,S.mode==='video'?'Starting video…':'Preparing…');
    let lastNote='';
    if(S.mode==='video'){
      const r=await generateVideo(opts);
      S.result={...r,type:'video',prompt:opts.prompt};S.triple=[];
    } else if(S.mode==='triple'||S.mode==='batch'){
      const n=S.mode==='triple'?3:Math.max(2,+$('#batch-count').value||2);
      const out=[];
      for(let i=0;i<n;i++){
        if(S.gen.cancel)throw new Error('Cancelled');
        setProgress((i/n)*100,`Creating ${i+1} of ${n}…`);
        const r=await generateImage({...opts,index:i});
        out.push(r.dataUrl);
        S.result={...r,type:'image',prompt:opts.prompt};S.triple=[...out];renderStage();
        if(r.note)lastNote=r.note;
      }
      setProgress(100,'Done');
    } else {
      const r=await generateImage({...opts,index:0});
      S.result={...r,type:'image',prompt:opts.prompt};S.triple=[];
      lastNote=r.note||'';
      setProgress(100,'Done');
    }
    renderStage();
    addHistory({type:S.mode==='video'?'video':'image',prompt:opts.prompt,provider:S.result.provider,model:S.result.model,style:selectedStyle,ratio:selectedRatio,mediaId:uid(),dataUrl:S.result.type==='image'?S.result.dataUrl:null});
    // store media for history thumbnail
    const last=S.history[0];await DB.put(last.mediaId,{dataUrl:S.result.type==='image'?S.result.dataUrl:null,type:S.result.type});
    toast(lastNote||('Creation ready · '+S.result.provider),'good');
  }catch(e){
    if(e.message!=='Cancelled'&&e.name!=='AbortError')toast(e.message||'Generation failed','bad');
    else toast('Stopped');
  }finally{
    S.gen.running=false;S.gen.cancel=false;$('#btn-generate').disabled=false;$('#btn-stop').disabled=true;
    setTimeout(()=>setProgress(null),600);
  }
}
window.runGeneration=runGeneration;

/* ---------- Enhance (Canvas local processing) ---------- */
const ENH_PRESETS={
  auto:{bright:6,contrast:14,sat:12,warm:0,sharp:28,vig:8,scale:100},
  portrait:{bright:8,contrast:8,sat:6,warm:6,sharp:22,vig:16,scale:100},
  landscape:{bright:4,contrast:18,sat:20,warm:-2,sharp:34,vig:6,scale:100},
  product:{bright:10,contrast:12,sat:8,warm:2,sharp:40,vig:4,scale:150},
  cinematic:{bright:-4,contrast:28,sat:-6,warm:6,sharp:18,vig:34,scale:100},
  action:{bright:6,contrast:32,sat:24,warm:0,sharp:52,vig:20,scale:100}
};
function syncEnhUI(){
  const e=S.enhance;
  for(const k of ['bright','contrast','sat','warm','sharp','vig','scale']){
    $('#e-'+k).value=e.params[k];
    $('#o-'+k).textContent=k==='scale'?e.params.scale/100+'×':e.params[k];
  }
  $('#compare').style.display=e.before?'block':'none';
  $('#enh-empty').style.display=e.before?'none':'block';
  $('#enh-actions').style.display=e.before?'flex':'none';
  if(e.before){$('#comp-before').src=e.before;$('#comp-after').src=e.after||e.before;updateSplit();}
}
function updateSplit(){const x=S.enhance.split;$('#comp-clip').style.clipPath=`inset(0 0 0 ${x}%)`;$('#comp-line').style.left=x+'%';$('#comp-handle').style.left=x+'%';}
async function processEnhance(){
  const e=S.enhance;if(!e.before)return;
  const img=await loadImage(e.before);
  const p=e.params,scale=p.scale/100;
  const W=Math.round(img.naturalWidth*scale),H=Math.round(img.naturalHeight*scale);
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,W,H);
  const d=g.getImageData(0,0,W,H),a=d.data;
  const br=p.bright*2.2, co=1+p.contrast/100, sa=1+p.sat/100, wa=p.warm/100;
  for(let i=0;i<a.length;i+=4){
    let r=a[i],gr=a[i+1],b=a[i+2];
    r+=br;gr+=br;b+=br;
    r=(r-128)*co+128;gr=(gr-128)*co+128;b=(b-128)*co+128;
    const lum=.299*r+.587*gr+.114*b;
    r=lum+(r-lum)*sa;gr=lum+(gr-lum)*sa;b=lum+(b-lum)*sa;
    r+=wa*24;b-=wa*24;
    a[i]=Math.max(0,Math.min(255,r));a[i+1]=Math.max(0,Math.min(255,gr));a[i+2]=Math.max(0,Math.min(255,b));
  }
  if(p.sharp>0){
    const src=new Uint8ClampedArray(a),amt=p.sharp/100,off=W*4;
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
      const i=(y*W+x)*4;
      for(let ch=0;ch<3;ch++){
        const blur=(src[i-4+ch]+src[i+4+ch]+src[i-off+ch]+src[i+off+ch])/4;
        a[i+ch]=Math.max(0,Math.min(255,src[i+ch]+(src[i+ch]-blur)*amt));
      }
    }
  }
  g.putImageData(d,0,0);
  if(p.vig>0){
    const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.72);
    vg.addColorStop(0,'transparent');vg.addColorStop(1,`rgba(0,0,0,${p.vig/130})`);
    g.fillStyle=vg;g.fillRect(0,0,W,H);
  }
  e.after=c.toDataURL('image/png');syncEnhUI();
}
function initEnhance(){
  ['bright','contrast','sat','warm','sharp','vig','scale'].forEach(k=>{
    $('#e-'+k).addEventListener('input',ev=>{
      S.enhance.undo.push({params:{...S.enhance.params},before:S.enhance.before,after:S.enhance.after});
      S.enhance.redo=[];S.enhance.params[k]=+ev.target.value;syncEnhUI();processEnhance();
    });
  });
  $('#enh-presets').onclick=e=>{const b=e.target.closest('[data-preset]');if(!b)return;
    $$('#enh-presets .chip').forEach(c=>c.classList.toggle('active',c===b));
    S.enhance.undo.push({params:{...S.enhance.params},before:S.enhance.before,after:S.enhance.after});
    S.enhance.params={...ENH_PRESETS[b.dataset.preset]};syncEnhUI();processEnhance();};
  $('#btn-enh-upload').onclick=()=>$('#enh-file').click();
  $('#enh-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>loadEnhance(fr.result);fr.readAsDataURL(f);};
  $('#btn-enh-from-studio').onclick=()=>{if(S.result?.type==='image')loadEnhance(S.result.dataUrl);else toast('Generate an image first','bad');};
  $('#btn-enh-undo').onclick=()=>{const p=S.enhance.undo.pop();if(!p)return;S.enhance.redo.push({params:{...S.enhance.params},before:S.enhance.before,after:S.enhance.after});S.enhance.params=p.params;S.enhance.after=p.after;syncEnhUI();};
  $('#btn-enh-redo').onclick=()=>{const p=S.enhance.redo.pop();if(!p)return;S.enhance.undo.push({params:{...S.enhance.params},before:S.enhance.before,after:S.enhance.after});S.enhance.params=p.params;S.enhance.after=p.after;syncEnhUI();};
  $('#btn-enh-reset').onclick=()=>{S.enhance.params={bright:0,contrast:0,sat:0,warm:0,sharp:0,vig:0,scale:100};syncEnhUI();processEnhance();};
  $('#btn-enh-export').onclick=()=>{if(S.enhance.after)download(S.enhance.after,`enhanced-${Date.now()}.png`);};
  const cmp=$('#compare');
  const move=e=>{const r=cmp.getBoundingClientRect(),x=e.touches?e.touches[0].clientX:e.clientX;S.enhance.split=Math.max(0,Math.min(100,(x-r.left)/r.width*100));updateSplit();};
  cmp.addEventListener('pointerdown',e=>{cmp.setPointerCapture(e.pointerId);move(e);});
  cmp.addEventListener('pointermove',e=>{if(e.buttons)move(e);});
  updateSplit();
}
window.loadEnhance=async function(dataUrl){
  S.enhance.before=dataUrl;S.enhance.after=dataUrl;S.enhance.undo=[];S.enhance.redo=[];
  S.enhance.params={bright:0,contrast:0,sat:0,warm:0,sharp:0,vig:0,scale:100};
  syncEnhUI();toast('Image loaded into Enhancer','good');
};

/* ---------- Gallery (curated prompts + user creations) ---------- */
const curatedPrompts=[
  {title:'Neon Rain City',cat:'Cinematic',style:'Cyberpunk',ratio:'16:9',prompt:'Rain-soaked cyberpunk street at midnight, glowing kanji signs, reflections on wet asphalt, volumetric fog, 35mm anamorphic lens'},
  {title:'Crystal Dragon',cat:'Fantasy',style:'Dark Fantasy',ratio:'3:4',prompt:'Majestic crystalline dragon soaring over ancient floating ruins at dusk, intricate scales, dramatic rim light, epic matte painting'},
  {title:'Orbital Station',cat:'Sci-Fi',style:'Sci-Fi',ratio:'16:9',prompt:'Colossal orbital space station above a blue planet, golden sunrise, tiny shuttles, ultra-detailed hard surface design'},
  {title:'Snowfall Cabin',cat:'Christmas Special',style:'Watercolor',ratio:'4:3',prompt:'Cozy wooden cabin in snowy pine forest, warm glowing windows, falling snow, twilight blue, storybook illustration'},
  {title:'Alpine Dawn',cat:'Nature',style:'Photorealistic',ratio:'16:9',prompt:'Golden sunrise over misty alpine peaks, alpine lake reflection, wildflowers in foreground, National Geographic photography'},
  {title:'Luxury Mug',cat:'Product & Art',style:'Product Shot',ratio:'1:1',prompt:'Matte black ceramic coffee mug on white marble, soft studio lighting, subtle steam, minimal luxury commercial photography'},
  {title:'Desert Mirage',cat:'Nature',style:'Oil Painting',ratio:'3:2',prompt:'Vast desert dunes at golden hour, lone traveler, long shadows, impasto brushwork, warm ochre palette'},
  {title:'Porcelain Fox',cat:'Fantasy',style:'3D Render',ratio:'1:1',prompt:'Elegant porcelain fox sculpture with gold kintsugi seams, studio rim light, macro detail, octane render'},
  {title:'Vintage Noir',cat:'Cinematic',style:'Neon Noir',ratio:'9:16',prompt:'Detective silhouette under a flickering streetlamp in foggy 1940s alley, high contrast monochrome with amber accent'},
  {title:'Botanical Glass',cat:'Product & Art',style:'Minimalist',ratio:'4:3',prompt:'Translucent glass vase with single white orchid, morning sunlight through window blinds, serene minimalist still life'}
];
window.curatedPrompts=curatedPrompts;

let galleryCat='All';
function renderCurated(){
  const cats=['All',...new Set(curatedPrompts.map(c=>c.cat))];
  $('#gallery-filters').innerHTML=cats.map(c=>`<button class="chip ${c===galleryCat?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  const list=curatedPrompts.filter(c=>galleryCat==='All'||c.cat===galleryCat);
  $('#curated-grid').innerHTML=list.map((c,i)=>`<div class="tile">
      <div class="thumb" data-preview="${c.title}|${c.style}|${c.prompt}">${icoHTML('spark')}</div>
      <div class="meta"><div class="title">${esc(c.title)}</div><div class="cat">${esc(c.cat)} · ${esc(c.ratio)}</div>
      <div class="acts"><button class="btn sm primary" data-apply="${i}" style="flex:1">Apply to Studio</button></div></div></div>`).join('');
  $('#curated-grid').querySelectorAll('[data-preview]').forEach((el,i)=>{
    const bits=el.dataset.preview.split('|');
    demoArt(bits[2], bits[1], 320,320,0).then(u=>el.innerHTML=`<img src="${u}" alt="${esc(list[i].title)}">`);
  });
  $('#curated-grid').onclick=e=>{
    const b=e.target.closest('[data-apply]');if(!b)return;
    const c=list[+b.dataset.apply];$('#prompt').value=c.prompt;$('#prompt-count').textContent=c.prompt.length+' chars';
    selectedStyle=c.style;selectedRatio=c.ratio;initStudio();switchTab('studio');toast('Applied "'+c.title+'"','good');
  };
  $('#gallery-filters').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;galleryCat=b.dataset.cat;renderCurated();};
}
async function renderGallery(){
  const q=($('#gallery-search')?.value||'').toLowerCase();
  const items=S.gallery.filter(g=>!q||(g.title+' '+g.prompt+' '+g.style).toLowerCase().includes(q));
  $('#gallery-count').textContent=S.gallery.length;
  $('#my-gallery-empty').style.display=items.length?'none':'block';
  const html=[];
  for(const g of items.slice(0,60)){
    const m=await DB.get(g.id);
    html.push(`<div class="tile"><div class="thumb">${m?.dataUrl?`<img src="${m.dataUrl}" alt="">`:icoHTML('image')}</div>
      <div class="meta"><div class="title" title="${esc(g.prompt)}">${esc(g.title)}</div>
      <div class="cat">${esc(g.provider)} · ${new Date(g.ts).toLocaleDateString()}</div>
      <div class="acts">
        ${m?.dataUrl?`<button class="btn sm" data-gdl="${g.id}" title="Download">${icoHTML('download')}</button>`:''}
        <button class="btn sm" data-guse="${g.id}">Use</button>
        <button class="btn sm danger" data-gdel="${g.id}" title="Delete">×</button>
      </div></div></div>`);
  }
  $('#my-gallery').innerHTML=html.join('');
  $('#my-gallery').querySelectorAll('[data-gdl]').forEach(b=>b.onclick=async()=>{const m=await DB.get(b.dataset.gdl);if(m?.dataUrl)download(m.dataUrl,`banana-${b.dataset.gdl}.png`);});
  $('#my-gallery').querySelectorAll('[data-guse]').forEach(b=>b.onclick=async()=>{const g=S.gallery.find(x=>x.id===b.dataset.guse),m=await DB.get(g.id);
    if(m?.dataUrl){$('#prompt').value=g.prompt;selectedStyle=g.style||'None';selectedRatio=g.ratio||'1:1';initStudio();setSlot(0,m.dataUrl);switchTab('studio');toast('Loaded into Studio','good');}});
  $('#my-gallery').querySelectorAll('[data-gdel]').forEach(b=>b.onclick=async()=>{await DB.del(b.dataset.gdel);S.gallery=S.gallery.filter(x=>x.id!==b.dataset.gdel);save('gallery',S.gallery);renderGallery();});
}
window.renderGallery=renderGallery;

/* ---------- Tab switching ---------- */
function switchTab(name){
  $$('.tab').forEach(t=>t.classList.toggle('active',t.id==='tab-'+name));
  $$('.nav-btn,.bnav').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));
  if(name==='gallery'){renderGallery();}
  if(name==='history')renderHistory();
  if(name==='agent'){renderNotes();renderReminders();}
  if(name==='settings'){renderProviderFields();updateStorageStats();}
  if(name==='jarvis'){renderAgents();renderJarvisLog();}
  window.scrollTo({top:0,behavior:'smooth'});
}
window.switchTab=switchTab;

function bootCore(){
  hydrateIcons();
  $$('.nav-btn,.bnav').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  $('#btn-theme').onclick=()=>{S.settings.dark=!S.settings.dark;S.settings.autoTheme=false;saveSettings();applyTheme();};
  $('#btn-eye').onclick=()=>{S.settings.eye=!S.settings.eye;saveSettings();applyTheme();toast(S.settings.eye?'Eye Comfort Shield on':'Eye Comfort Shield off');};
  $('#gallery-search').addEventListener('input',renderGallery);
  $('#btn-gallery-clear').onclick=async()=>{if(!confirm('Delete all saved gallery images?'))return;await DB.clear();S.gallery=[];save('gallery',S.gallery);renderGallery();toast('Gallery cleared');};
  applyTheme();updateStatus();initStudio();initEnhance();renderCurated();
}
window.bootCore=bootCore;
