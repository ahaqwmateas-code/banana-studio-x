/* Banana Studio X — AI Agent, Jarvis, History, Settings, native bridge */
'use strict';

/* ---------- Native Android bridge (CORS-free HTTP) ---------- */
window.__nativePromises = {};
window.__nativeFetch = async function(url, opts={}){
  if(!window.AndroidBridge?.apiFetch)return fetch(url,opts);
  const id=uid();
  const headers={};
  if(opts.headers){
    if(opts.headers instanceof Headers)opts.headers.forEach((v,k)=>headers[k]=v);
    else Object.assign(headers,opts.headers);
  }
  return new Promise((resolve,reject)=>{
    window.__nativePromises[id]={resolve,reject};
    try{
      AndroidBridge.apiFetch(id,String(url),String(opts.method||'GET'),JSON.stringify(headers),opts.body==null?'':String(opts.body));
    }catch(e){delete window.__nativePromises[id];reject(e);}
  });
};
window.__nativeChunks={};
window.__nativeChunk=(id,idx,total,part)=>{
  const rec=window.__nativeChunks[id]||(window.__nativeChunks[id]={parts:[],total});
  rec.parts[idx]=part;
  let done=true;for(let i=0;i<total;i++)if(rec.parts[i]==null){done=false;break;}
  if(done){delete window.__nativeChunks[id];window.__nativeResolve(id,true,rec.parts.join(''));}
};
window.__nativeResolve=(id,ok,payload)=>{
  const p=window.__nativePromises[id];if(!p)return;delete window.__nativePromises[id];
  if(!ok){p.reject(new Error(payload||'Native request failed'));return;}
  let j;try{j=JSON.parse(payload);}catch{j={status:200,body:payload};}
  const status=j.status||200, text=String(j.body??'');
  const b64=j.base64||'';
  p.resolve({
    ok:status>=200&&status<300, status,
    text:async()=>text,
    json:async()=>JSON.parse(text),
    blob:async()=>{
      if(b64){const bin=atob(b64),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);return new Blob([arr],{type:'application/octet-stream'});}
      return new Blob([text],{type:'text/plain'});
    }
  });
};
function nativeToast(msg){try{AndroidBridge?.showToast?.(String(msg));}catch{}}
function nativeNotify(title,msg){try{AndroidBridge?.notify?.(String(title),String(msg));}catch{}}
function nativeSaveImage(dataUrl,name){try{AndroidBridge?.saveImage?.(String(dataUrl),String(name||'banana.png'));}catch{}}
function nativeShare(text){try{AndroidBridge?.shareText?.(String(text));}catch{}}
window.nativeNotify=nativeNotify;

/* ---------- History ---------- */
let historyFilter='all';
function renderHistory(){
  const el=$('#history-list');if(!el)return;
  const q=($('#history-search')?.value||'').toLowerCase();
  const list=S.history.filter(h=>(historyFilter==='all'||h.type===historyFilter)&&(!q||(h.prompt+' '+(h.provider||'')+' '+(h.title||'')).toLowerCase().includes(q)));
  $('#history-count').textContent=S.history.length;
  if(!list.length){el.innerHTML='<div class="empty">'+icoHTML('history')+'<div>No matching history</div></div>';return;}
  el.innerHTML=list.slice(0,80).map(h=>`<div class="list-item row" style="gap:10px">
    <div style="width:44px;height:44px;border-radius:8px;overflow:hidden;background:var(--panel);flex-shrink:0;display:grid;place-items:center">
      ${h.dataUrl?`<img src="${h.dataUrl}" style="width:100%;height:100%;object-fit:cover">`:icoHTML(h.type==='video'?'play':h.type==='agent'?'bot':'spark')}
    </div>
    <div style="flex:1;min-width:0"><div style="font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(h.prompt||h.title||h.type)}</div>
      <div class="tiny muted">${esc(h.type)} · ${esc(h.provider||'local')} · ${new Date(h.ts).toLocaleString()}</div></div>
    ${h.prompt?`<button class="btn sm" data-hr="${h.id}">Reuse</button>`:''}
    <button class="btn sm danger" data-hd="${h.id}">×</button></div>`).join('');
  el.querySelectorAll('[data-hr]').forEach(b=>b.onclick=()=>{const h=S.history.find(x=>x.id===b.dataset.hr);if(!h)return;
    $('#prompt').value=h.prompt||'';if(h.style){selectedStyle=h.style;initStudio();}if(h.ratio){selectedRatio=h.ratio;initStudio();}switchTab('studio');toast('Prompt restored');});
  el.querySelectorAll('[data-hd]').forEach(b=>b.onclick=()=>{S.history=S.history.filter(x=>x.id!==b.dataset.hd);save('history',S.history);renderHistory();});
}
window.renderHistory=renderHistory;

/* ---------- Notes & Reminders ---------- */
function saveNotes(){save('notes',S.notes);renderNotes();}
function renderNotes(){
  const el=$('#notes-list');if(!el)return;
  if(!S.notes.length){el.innerHTML='<div class="tiny muted">No notes yet. Add one above or ask the Agent to make a checklist.</div>';return;}
  el.innerHTML=S.notes.map(n=>`<div class="list-item row mt" style="margin-top:6px;gap:8px">
    <button class="btn sm" style="padding:3px 7px" data-nt="${n.id}">${n.done?'✓':''}</button>
    <span class="t" style="flex:1;${n.done?'text-decoration:line-through;color:var(--muted)':''}">${esc(n.text)}</span>
    <button class="btn sm danger" style="padding:3px 7px" data-nd="${n.id}">×</button></div>`).join('');
  el.querySelectorAll('[data-nt]').forEach(b=>b.onclick=()=>{const n=S.notes.find(x=>x.id===b.dataset.nt);n.done=!n.done;saveNotes();});
  el.querySelectorAll('[data-nd]').forEach(b=>b.onclick=()=>{S.notes=S.notes.filter(x=>x.id!==b.dataset.nd);saveNotes();});
}
function saveReminders(){save('reminders',S.reminders);renderReminders();}
function renderReminders(){
  const el=$('#rem-list');if(!el)return;
  if(!S.reminders.length){el.innerHTML='<div class="tiny muted">No active reminders.</div>';return;}
  el.innerHTML=S.reminders.map(r=>`<div class="list-item row" style="gap:8px;margin-top:6px">
    <span style="flex:1">${esc(r.text)} <span class="tiny muted">· ${new Date(r.at).toLocaleTimeString()}</span></span>
    <button class="btn sm danger" data-rd="${r.id}">×</button></div>`).join('');
  el.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{S.reminders=S.reminders.filter(x=>x.id!==b.dataset.rd);saveReminders();});
}
function addNote(text,done=false){const n={id:uid(),text:String(text).trim(),done,ts:Date.now()};if(!n.text)return null;S.notes.unshift(n);saveNotes();return n;}
function addReminder(text,minutes){const r={id:uid(),text:String(text).trim(),at:Date.now()+Math.max(1,+minutes||1)*60000};S.reminders.unshift(r);saveReminders();return r;}
function checkReminders(){
  const now=Date.now(),due=S.reminders.filter(r=>r.at<=now);
  if(!due.length)return;
  S.reminders=S.reminders.filter(r=>r.at>now);saveReminders();
  due.forEach(r=>{toast('⏰ '+r.text);nativeToast('⏰ '+r.text);nativeNotify('Banana Studio X · Reminder',r.text);});
}
setInterval(checkReminders,4000);

/* ---------- AI Agent tool executor ---------- */
const TOOLS={
  async generate_image(args){
    const prompt=args.prompt||$('#prompt').value||'cinematic artwork';
    const style=args.style||selectedStyle, ratio=args.ratio||selectedRatio;
    const [w,h]=dimsFor(ratio,+$('#custom-w').value,+$('#custom-h').value);
    const r=await generateImage({prompt,style,w,h,images:S.slots.filter(Boolean),index:args.index||0,onProgress:(p,t)=>setProgress(p,t)});
    S.result={...r,type:'image',prompt};S.triple=[];renderStage();
    $('#prompt').value=prompt;$('#prompt-count').textContent=prompt.length+' chars';
    addHistory({type:'image',prompt,provider:r.provider,model:r.model,style,ratio,mediaId:uid(),dataUrl:r.dataUrl});
    await DB.put(S.history[0].mediaId,{dataUrl:r.dataUrl,type:'image'});
    S.agentOutputs.push({dataUrl:r.dataUrl,provider:r.provider,prompt});
    renderAgentPreview();
    return 'Created image via '+r.provider;
  },
  async enhance_image(args){
    let src=args.dataUrl||S.result?.dataUrl;
    if(!src)throw new Error('No image to enhance — generate one first.');
    loadEnhance(src);
    S.enhance.undo.push({params:{...S.enhance.params},before:src,after:src});
    S.enhance.params=args.params||{...ENH_PRESETS.cinematic};
    syncEnhUI();await processEnhance();
    if(args.save!==false){S.result={...S.result,dataUrl:S.enhance.after};renderStage();}
    return S.enhance.after;
  },
  async save_gallery(args){
    const urls=args.urls||(S.triple.length>1?S.triple:S.result?[S.result.dataUrl]:[]);
    if(!urls.length)throw new Error('Nothing to save yet.');
    for(const u of urls)await addGallery({dataUrl:u,title:args.title||$('#prompt').value.slice(0,60)||'Agent Creation',prompt:$('#prompt').value,type:S.result?.type||'image',provider:S.result?.provider||'demo',style:selectedStyle,ratio:selectedRatio});
    return urls.length+' item(s) saved';
  },
  add_note(args){(args.items||[args.text||'']).filter(Boolean).forEach(t=>addNote(t));return 'Notes updated';},
  set_reminder(args){addReminder(args.text||'Reminder',args.minutes||1);return 'Reminder set';},
  export_data(args){
    const payload={exportedAt:new Date().toISOString(),settings:S.settings,notes:S.notes,reminders:S.reminders,gallery:S.gallery,history:S.history.slice(0,100),chat:S.chat};
    const url='data:application/json;base64,'+btoa(unescape(encodeURIComponent(JSON.stringify(payload,null,2))));
    download(url,`banana-studio-backup-${Date.now()}.json`);
    return 'Backup exported';
  },
  async enhance_prompt(args){
    const p=args.prompt||$('#prompt').value;
    if(!p)throw new Error('No prompt to enhance.');
    let out;
    try{out=await chatText([{role:'user',content:`Rewrite this image prompt to be vivid, detailed, and optically specific. Return only the prompt: ${p}`}],{system:'Expert AI art prompt engineer.'});}
    catch{out=p+', ultra detailed, dramatic lighting, sharp focus, 8k';}
    $('#prompt').value=out.trim();$('#prompt-count').textContent=out.length+' chars';
    return out.trim();
  },
  set_studio_prompt(args){$('#prompt').value=args.prompt||'';$('#prompt-count').textContent=$('#prompt').value.length+' chars';return 'Studio updated';},
  switch_tab(args){if(args.tab)switchTab(args.tab);return 'Opened '+args.tab;}
};

function stepEl(text,idx){
  const d=document.createElement('div');d.className='step';
  d.innerHTML=`<span class="num">${idx+1}</span><span>${esc(text)}</span>`;
  $('#agent-plan').appendChild(d);return d;
}
function renderAgentPreview(){
  const box=$('#agent-preview');if(!box)return;
  if(!S.agentOutputs?.length){box.innerHTML='';box.style.display='none';return;}
  box.style.display='block';
  box.innerHTML='<div class="tiny muted" style="margin-bottom:6px;font-weight:700">Agent Creations · tap to open in Studio</div><div class="agent-thumbs">'+
    S.agentOutputs.map((o,i)=>`<button class="agent-thumb" data-ap="${i}" title="${esc(o.provider)}"><img src="${o.dataUrl}" alt="agent output ${i+1}"><span>${esc(o.provider||'AI')}</span></button>`).join('')+'</div>';
  $$('[data-ap]',box).forEach(b=>b.onclick=()=>{const o=S.agentOutputs[+b.dataset.ap];if(!o)return;
    S.result={...o,type:'image',prompt:o.prompt};S.triple=[];renderStage();switchTab('studio');toast('Opened in Studio','good');});
}
function parseCount(text){
  const words={'one':1,'two':2,'three':3,'four':4,'five':5,'2':2,'3':3,'4':4,'5':5};
  const clean=text.replace(/\b\d+:\d+\b/g,'').replace(/^(please\s+)?(create|make|generate|draw|build)\s+/i,'');
  const m=/^(.{0,80}?)\b(images?|pictures?|posters?|photos?|variations?|versions?)\b/i.exec(clean);
  const nums=[...(m?m[1]:clean).matchAll(/\b(\d+|one|two|three|four|five)\b/gi)];
  return nums.length?(words[nums[nums.length-1][1].toLowerCase()]||1):1;
}
function cleanImagePrompt(goal){
  return goal
    .replace(/\b(and|then)\s+(enhance|improve|save|add|set|export|make a|write).*$/i,'')
    .replace(/\b\d+:\d+\b/g,'')
    .replace(/^(please\s+)?(create|make|generate|draw|build)\s+/i,'')
    .replace(/\b(\d+|one|two|three|four|five)\s+(?=(?:\w+\s+){0,4}?(?:images?|pictures?|posters?|photos?|variations?|versions?)\b)/gi,'')
    .replace(/\b(images?|pictures?|posters?|photos?|variations?|versions?)\b/gi,'')
    .replace(/\s*\b(in|of|with|for|at|on)\s*$/gi,'')
    .replace(/^\s*(cinematic|photorealistic|anime|watercolor|cyberpunk|fantasy|minimalist|monochrome|surrealism|portrait)\b\s*/i,'')
    .replace(/[\s,;:.]+$/g,'').trim()
    .replace(/\s+/g,' ').trim();
}
function parseStyle(text){
  const found=STYLES.find(s=>s!=='None'&&text.toLowerCase().includes(s.toLowerCase()));return found||selectedStyle;
}
function parseRatio(text){const m=/\b(1:1|16:9|9:16|4:3|3:4|3:2|2:3)\b/.exec(text);return m?m[1]:selectedRatio;}
function parseMinutes(text){const m=/in\s+(\d+)\s*(min|minute|minutes|m)\b/i.exec(text);return m?+m[1]:1;}

function localPlan(goal){
  const g=goal.toLowerCase(),steps=[];
  if(/improve the prompt|enhance the prompt|better prompt/.test(g))steps.push({label:'Enhance your prompt with AI',tool:'enhance_prompt',args:{prompt:goal.replace(/^.*?(?:for|of|about|with)\s+/i,'')||$('#prompt').value}});
  const wantImage=/generat|create|make|draw|image|picture|poster|photo|art|banner|cover|wallpaper|storyboard|visual/.test(g);
  const count=/3|three|4|four|2|two/.test(g)?parseCount(g):(wantImage?1:0);
  const style=parseStyle(g),ratio=parseRatio(g);
  let prompt='';
  if(wantImage){
    prompt=cleanImagePrompt(goal)||$('#prompt').value||'cinematic artwork';
    steps.push({label:`Set Studio prompt`,tool:'set_studio_prompt',args:{prompt}});
    for(let i=0;i<Math.max(1,count);i++)steps.push({label:`Generate ${style} image ${i+1} (${ratio})`,tool:'generate_image',args:{prompt,style,ratio,index:i}});
  }
  const wantEnhance=/enhanc|upscal|sharpen|polish|improve (it|them|the image)/.test(g);
  if(wantEnhance&&steps.some(s=>s.tool==='generate_image'))steps.push({label:'Enhance the first result (Auto preset)',tool:'enhance_image',args:{save:true}});
  const wantSave=/save|gallery|keep/.test(g);
  if(wantSave&&steps.some(s=>s.tool==='generate_image'))steps.push({label:'Save results to Gallery',tool:'save_gallery',args:{}});
  if(/checklist|to-?do|tasks?|steps?|notes?|plan|list/.test(g)){
    const topic=goal.replace(/^.*?(?:for|about|on)\s+/i,'').replace(/\band\s+save.*$/i,'').trim()||'my project';
    const items=[
      `Define the goal: ${topic}`,
      'Gather references and assets',
      'Create first draft / version',
      'Review and refine details',
      'Export final deliverables and publish'
    ];
    steps.push({label:'Create a 5-step checklist in Notes',tool:'add_note',args:{items}});
  }
  if(/remind/.test(g))steps.push({label:'Set a timed reminder',tool:'set_reminder',args:{text:goal.replace(/^.*?remind me\s*(?:to\s*)?/i,'').replace(/\bin\s+\d+\s*(min|minutes?|m)\b/gi,'').trim()||'Take a break',minutes:parseMinutes(g)}});
  if(/export|backup|download (all|my)/.test(g))steps.push({label:'Export all data as JSON backup',tool:'export_data',args:{}});
  if(!steps.length)steps.push({label:'Create a helpful note from your goal',tool:'add_note',args:{items:[goal]}});
  return steps;
}
async function llmPlan(goal){
  const tools=`generate_image(prompt,style,ratio), enhance_image(params), save_gallery, add_note(items:[]), set_reminder(text,minutes), export_data, enhance_prompt(prompt), set_studio_prompt(prompt), switch_tab(tab)`;
  const txt=await chatText([{role:'user',content:`Goal: ${goal}\nAvailable tools: ${tools}\nReturn ONLY a JSON array of steps, each {"label":"short text","tool":"name","args":{}}. Max 8 steps. No markdown.`}],{system:'You are an autonomous task planner. Output valid JSON only.'});
  const m=/\[[\s\S]*\]/.exec(txt||'');
  if(!m)throw new Error('LLM did not return a plan');
  const arr=JSON.parse(m[0]);
  return arr.filter(s=>s.tool&&TOOLS[s.tool]).slice(0,8).map(s=>({label:s.label||s.tool,tool:s.tool,args:s.args||{}}));
}

let agentRunning=false;
async function runAgent(){
  if(agentRunning)return;
  const goal=$('#agent-goal').value.trim();if(!goal)return toast('Describe what you need done','bad');
  agentRunning=true;$('#btn-agent-run').disabled=true;$('#btn-agent-stop').disabled=false;
  S.gen.cancel=false;S.agentOutputs=[];renderAgentPreview();
  $('#agent-plan').innerHTML='';$('#agent-result').textContent='Planning…';
  addHistory({type:'agent',title:'Agent: '+goal.slice(0,70),prompt:goal,provider:'agent'});
  let steps;
  const engine=$('#agent-engine .active')?.dataset.engine||'auto';
  try{
    steps=engine==='local'?localPlan(goal):await llmPlan(goal);
  }catch(e){
    if(engine==='llm')toast('LLM planner failed — using local planner','bad');
    steps=localPlan(goal);
  }
  const els=steps.map((s,i)=>stepEl(s.label,i));
  const results=[];
  try{
    for(let i=0;i<steps.length;i++){
      if(S.gen.cancel)throw new Error('Stopped by user');
      const s=steps[i],el=els[i];el.className='step run';
      try{
        const r=await TOOLS[s.tool](s.args||{});
        el.className='step done';el.querySelector('.num').textContent='✓';
        results.push(r);setTimeout(()=>setProgress(null),400);
        const done=els.filter(x=>x.classList.contains('done')).length;
        $('#agent-result').innerHTML=`<b>Running…</b> ${done}/${steps.length} steps · ${esc(String(r).slice(0,120))}`;
        await sleep(180);
      }catch(err){el.className='step fail';el.querySelector('.num').textContent='!';
        el.innerHTML+=` <span class="tiny" style="color:var(--bad)">(${esc(err.message)})</span>`;
        if(s.tool==='generate_image')throw err;}
    }
    renderAgentPreview();
    const outs=S.agentOutputs.length;
    $('#agent-result').innerHTML=`<b>✓ Mission complete:</b> ${steps.length} step(s) finished`+(outs?` · ${outs} image(s) ready below`:'')+`.`;
    toast('Agent mission complete','good');nativeToast('Agent mission complete');
  }catch(e){
    renderAgentPreview();
    $('#agent-result').textContent=(e.message==='Stopped by user'?'Stopped.':('Error: '+e.message))+(S.agentOutputs.length?' · '+S.agentOutputs.length+' image(s) created below':'');
    if(e.message!=='Stopped by user')toast(e.message,'bad');
  }finally{agentRunning=false;S.gen.cancel=false;$('#btn-agent-run').disabled=false;$('#btn-agent-stop').disabled=true;}
}
window.runAgent=runAgent;

/* ---------- Jarvis ---------- */
let orbRaf=null,orbParticles=[],orbListening=false,orbLongTimer=null;
function initOrb(){
  const cv=$('#orb-canvas'),g=cv.getContext('2d');
  orbParticles=Array.from({length:60},(_,i)=>({a:i/60*6.28,r:95+Math.random()*105,s:.6+Math.random()*1.8,v:.004+Math.random()*.012}));
  function draw(t){
    g.clearRect(0,0,440,440);
    g.save();g.translate(220,220);
    const glow=g.createRadialGradient(0,0,20,0,0,210);
    glow.addColorStop(0,orbListening?'rgba(34,211,238,.42)':'rgba(139,108,255,.36)');glow.addColorStop(.6,'rgba(109,74,255,.12)');glow.addColorStop(1,'transparent');
    g.fillStyle=glow;g.beginPath();g.arc(0,0,210,0,7);g.fill();
    for(const p of orbParticles){
      p.a+=p.v*(orbListening?3.2:1)*(orbModeSpeed());
      const rr=p.r+Math.sin(t/600+p.a*3)*8, x=Math.cos(p.a)*rr, y=Math.sin(p.a)*rr*.72;
      g.fillStyle=`rgba(${orbListening?'34,211,238':'167,139,250'},${.25+Math.sin(t/400+p.a)*.2+.3})`;
      g.beginPath();g.arc(x,y,p.s,0,7);g.fill();
    }
    for(let k=0;k<3;k++){
      g.strokeStyle=`rgba(${orbListening?'34,211,238':'139,108,255'},${.28-k*.07})`;g.lineWidth=1.2;
      g.beginPath();g.ellipse(0,0,120+k*28,62+k*18,t/5000*(k%2?-1:1)+k,0,7);g.stroke();
    }
    g.restore();orbRaf=requestAnimationFrame(draw);
  }
  draw(0);
  const box=$('#orb-box');
  box.addEventListener('pointerdown',()=>{orbLongTimer=setTimeout(showJarvisModes,650);});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>clearTimeout(orbLongTimer)));
  box.onclick=()=>toggleListen();
}
function orbModeSpeed(){return S.jarvisMode==='Fast'?2:S.jarvisMode==='Deep'?.6:1;}
function showJarvisModes(){
  modal('Jarvis Mode',`<div class="chips">${['Fast','Balanced','Deep'].map(m=>`<button class="chip ${S.jarvisMode===m?'active':''}" data-jm="${m}">${m}</button>`).join('')}</div>`,
    '<button class="btn sm" data-close>Close</button>');
  $$('[data-jm]',$('#modal-box')).forEach(b=>b.onclick=()=>{S.jarvisMode=b.dataset.jm;$('#jarvis-mode').textContent='Mode: '+S.jarvisMode;closeModal();toast('Jarvis mode: '+S.jarvisMode);});
}
function jarvisSay(text,add=true){
  if(add){S.chat.push({role:'ai',text,ts:Date.now()});if(S.chat.length>120)S.chat.shift();save('jarvis_chat',S.chat);renderJarvisLog();}
  if(!S.settings.tts)return;
  const clean=String(text||'').replace(/[*_`#]/g,'').slice(0,600);
  if(window.AndroidBridge?.speak){
    try{AndroidBridge.speak(clean);return;}catch{}
  }
  if('speechSynthesis' in window){
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(clean);
      const vs=speechSynthesis.getVoices();if(vs.length)u.voice=vs.find(v=>/en/i.test(v.lang))||vs[0];
      u.rate=S.jarvisMode==='Fast'?1.15:S.jarvisMode==='Deep'?.9:1;speechSynthesis.speak(u);}catch{}
  }
}
function jarvisUser(text){
  const t=String(text||'').trim();if(!t)return;
  S.chat.push({role:'user',text:t,ts:Date.now()});save('jarvis_chat',S.chat);renderJarvisLog();
  const g=t.toLowerCase();
  // real action routing
  if(/^(open|go to|show)\s+(settings|studio|gallery|enhance|history|agent|jarvis)/.test(g)){
    const tab=g.match(/(settings|studio|gallery|enhance|history|agent|jarvis)/)[1];switchTab(tab);return jarvisSay('Opening '+tab+'.');
  }
  if(/remind me/.test(g)){addReminder(t.replace(/^.*?remind me\s*(?:to\s*)?/i,''),parseMinutes(g));return jarvisSay('Reminder set. I will alert you in '+parseMinutes(g)+' minute(s).');}
  if(/checklist|to-?do|make a note|add note/.test(g)){$('#agent-goal').value=t;switchTab('agent');runAgent();return jarvisSay('Creating your checklist in the Agent tab.');}
  if(/generate|create|make (an?|some)?\s*(image|picture|photo|poster|art)/.test(g)){
    $('#prompt').value=t.replace(/^(please\s+)?(jarvis\s*,?\s*)?(generate|create|make)\s+(an?\s+)?(image|picture|photo|poster|art)\s*(of\s*)?/i,'');
    $('#prompt-count').textContent=$('#prompt').value.length+' chars';switchTab('studio');runGeneration();
    return jarvisSay('Starting generation in Studio.');
  }
  if(/clear chat/.test(g)){S.chat=[];save('jarvis_chat',S.chat);renderJarvisLog();return;}
  // live chat or smart local coordinator
  const persona=S.agents.filter(a=>a.on).map(a=>`${a.name}: ${a.role}`).join('; ');
  chatText([...S.chat.slice(-10).map(m=>({role:m.role,content:m.text}))],{system:`You are Jarvis, a concise, capable AI assistant inside Banana Studio X. Active agents: ${persona}. Mode: ${S.jarvisMode}. You can also ask the user to try generating images, making checklists, or setting reminders.`})
    .then(r=>jarvisSay(r||'I am listening.')).catch(()=>{
      const replies=[
        'I can generate images, build checklists, set reminders, enhance photos, and open any tab. What should we do?',
        'Free AI chat is temporarily busy — tap the orb to speak, or try again in a moment. Everything else works offline too.',
        'Try: "generate a neon city", "make a checklist for my trip", or "remind me in 5 minutes to stretch".'
      ];jarvisSay(replies[Math.floor(Math.random()*replies.length)]);
    });
}
function renderJarvisLog(){
  const el=$('#jarvis-log');if(!el)return;
  el.innerHTML=S.chat.slice(-50).map(m=>`<div class="msg ${m.role==='user'?'user':'ai'}">${esc(m.text)}</div>`).join('');
  el.scrollTop=el.scrollHeight;
}
function renderAgents(){
  $('#agents-list').innerHTML=S.agents.map(a=>`<div class="list-item row" style="justify-content:space-between;margin-top:6px">
    <div style="min-width:0"><b>${esc(a.name)}</b><div class="tiny muted">${esc(a.role)}</div></div>
    <label class="switch"><input type="checkbox" data-ag="${a.id}" ${a.on?'checked':''}></label></div>`).join('');
  $$('[data-ag]',$('#agents-list')).forEach(i=>i.onchange=()=>{const a=S.agents.find(x=>x.id===i.dataset.ag);a.on=i.checked;save('agents',S.agents);});
}
let recognition=null;
window.__nativeVoiceState=(st)=>{
  orbListening=st==='listening';
  $('#orb-box')?.classList.toggle('listening',orbListening);
  $('#orb-box')?.classList.toggle('speaking',st==='speaking');
  if($('#orb-core'))$('#orb-core').textContent=st==='listening'?'LISTENING':st==='speaking'?'SPEAKING':'JARVIS';
};
window.__nativeVoiceResult=(text)=>{window.__nativeVoiceState('idle');if(!text)return;
  $('#jarvis-input').value=text;jarvisUser(text);};
window.__nativeVoiceError=(msg)=>{window.__nativeVoiceState('idle');toast(msg||'Microphone unavailable','bad');};
function toggleListen(){
  if(window.AndroidBridge?.startVoice){
    if(orbListening){try{AndroidBridge.stopVoice();}catch{}}
    else{try{AndroidBridge.startVoice();}catch(e){toast('Could not start mic','bad');}}
    return;
  }
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Voice input needs the Android app — type below','bad');$('#jarvis-input').focus();return;}
  if(orbListening){recognition?.stop();return;}
  recognition=new SR();recognition.lang='en-US';recognition.interimResults=false;
  recognition.onstart=()=>{orbListening=true;$('#orb-box').classList.add('listening');$('#orb-core').textContent='LISTENING';};
  recognition.onend=()=>{orbListening=false;$('#orb-box').classList.remove('listening');$('#orb-core').textContent='JARVIS';};
  recognition.onerror=()=>toast('Mic unavailable','bad');
  recognition.onresult=e=>{const t=e.results[0][0].transcript;$('#jarvis-input').value=t;jarvisUser(t);};
  try{recognition.start();}catch{toast('Could not start mic','bad');}
}

/* ---------- Settings ---------- */
function renderProviderFields(){
  const p=S.settings.provider, s=S.settings;
  const f=(key,label,type='text',ph='',hint='')=>`<div class="field"><label class="label">${label}</label>
    <input type="${type}" data-set="${key}" value="${esc(s[key]||'')}" placeholder="${esc(ph)}">${hint?`<div class="tiny muted mt" style="margin-top:3px">${hint}</div>`:''}</div>`;
  let html='';
  if(p==='pollinations')html='<div class="hint-box"><b>No key, no signup, no credit card.</b> Uses your exact prompt (no hidden rewriting), tries OVHcloud SDXL (unified + dedicated) first, then Pollinations Free and AI Horde (anonymous, no key). Real AI images only — no fake offline art pretending to match your prompt. Free chat uses OVH Olala-v1.0-mini-7A1B. Enable <b>Auto Polish</b> in Studio to let free AI refine your prompt, or tap <b>AI Polish Prompt</b> manually. For 100+ high-quality images/day with no paid credit, choose <b>Cloudflare AI</b> below (free account, no card).</div>'+f('ovhChat','Free Chat / Polish Model','text',s.ovhChat);
  if(p==='ovh')html='<div class="hint-box"><b>OVHcloud AI Endpoints</b> — free public SDXL image + Olala-v1.0-mini-7A1B free chat, no key required. Anonymous quota is 2 req/min per model, so the app paces calls and falls back to the OVH dedicated SDXL route, Pollinations Free, and AI Horde when needed.</div>'+f('ovhKey','OVH API Key (optional)','password','','Only needed if you have an OVHcloud account for higher limits')+f('ovhImage','Image Model','text',s.ovhImage)+f('ovhChat','Chat Model','text',s.ovhChat);
  if(p==='arena')html='<div class="hint-box"><b>Arena.ai is the Agent Brain for ALL features</b> — Studio polish, Surprise Me, Agent planning, Jarvis chat, Improve This, and AI Enhance. Arena is text-only, so images render via the free OVH SDXL → Pollinations chain automatically (labelled "Arena.ai Brain + …" under every result).<br><br><b>Connect in 30 seconds:</b> 1) Open <b>platform.arena.ai</b> → <b>Keys</b> → Create key (free, no card). 2) Paste it below. 3) Tap <b>Test Arena</b>.</div>'
    +'<div class="row wrap mt"><button class="btn sm primary" id="btn-arena-open">Open platform.arena.ai ↗</button><button class="btn sm" id="btn-arena-models">Fetch Models</button><button class="btn sm" id="btn-arena-test">Test Arena</button></div><div class="tiny muted mt" id="arena-result"></div>'
    +f('arenaKey','Arena.ai API Key','password','','Paste your free key from platform.arena.ai — stored only in this app')
    +f('arenaChat','Arena Chat Model','text',s.arenaChat,'arena-auto picks the best model for you; or paste a direct model id from Fetch Models')
    +f('arenaBase','Arena Base URL','text',s.arenaBase||'https://api.arena.ai/v1')
    +'<label class="switch mt"><input type="checkbox" id="set-arena-brain" '+(s.arenaAgentMode!==false?'checked':'')+'> Arena powers ALL features (Studio, Agent, Jarvis, Enhance)</label>';
  if(p==='cloudflare')html='<div class="hint-box"><b>Free tier: 10,000 Neurons/day</b> (~170 FLUX.1 schnell images/day), <b>no credit card, no paid credit</b>. Create a free account at dash.cloudflare.com → Workers &amp; Pages → AI → Workers AI → "Use REST API" to copy Account ID and create a Token with Workers AI permission.</div><button class="btn sm mt" id="btn-cf-help">Open Cloudflare free dashboard ↗</button><div class="mt">'+f('cfAccount','Cloudflare Account ID','text')+f('cfToken','Workers AI API Token','password')+f('cfImage','Image Model','text',s.cfImage)+f('cfChat','Chat Model','text',s.cfChat)+'</div>';
  if(p==='demo')html='<div class="hint-box">Offline procedural artwork and demo video — works with no internet. Choose <b>Free AI (No Key)</b> for real AI images and Jarvis voice.</div>';
  if(p==='gemini')html=f('geminiKey','API Key','password','AIza…','Get a key at aistudio.google.com')+f('geminiImage','Image Model','text',s.geminiImage)+
    f('geminiVideo','Video Model (Veo)','text',s.geminiVideo)+f('geminiChat','Chat Model','text',s.geminiChat);
  if(p==='openai')html=f('openaiKey','API Key','password','sk-…')+f('openaiImage','Image Model','text',s.openaiImage)+f('openaiChat','Chat Model','text',s.openaiChat);
  if(p==='openrouter')html=f('openrouterKey','API Key','password','sk-or-…')+f('openrouterImage','Image Model (optional)','text','','Leave blank if your OpenRouter account has no image model')+f('openrouterChat','Chat Model','text',s.openrouterChat);
  if(p==='custom')html=f('customBase','Base URL','text','http://127.0.0.1:1234/v1')+f('customKey','API Key (optional)','password')+
    f('customImage','Image Model','text','', 'Leave blank to use Demo art')+f('customChat','Chat Model','text','');
  if(p==='opencode')html='<div class="hint-box">Text bridge: run <code>bash bridge.sh</code> in Termux inside the project folder, then set Base URL to <code>http://127.0.0.1:8787</code>. Free OVH chat is used when the bridge is offline; images use the free chain.</div>'+f('bridgeUrl','Local Bridge URL','text',s.bridgeUrl)+f('bridgeModel','OpenCode Model','text',s.bridgeModel);
  $('#provider-fields').innerHTML=html;
  $$('[data-set]',$('#provider-fields')).forEach(inp=>inp.oninput=()=>{S.settings[inp.dataset.set]=inp.value;saveSettings();updateStatus();});
  const cfHelp=$('#btn-cf-help');if(cfHelp)cfHelp.onclick=()=>{location.href='https://dash.cloudflare.com/?to=/:account/ai/workers-ai';};
  const arenaOpen=$('#btn-arena-open');if(arenaOpen)arenaOpen.onclick=()=>{location.href='https://platform.arena.ai/keys';};
  const arenaBrain=$('#set-arena-brain');if(arenaBrain)arenaBrain.onchange=e=>{S.settings.arenaAgentMode=e.target.checked;saveSettings();updateStatus();toast(S.settings.arenaAgentMode?'Arena Agent ON for all features':'Arena brain off — using free chat only');};
  const arenaModels=$('#btn-arena-models');if(arenaModels)arenaModels.onclick=async()=>{const out=$('#arena-result');out.textContent='Fetching models…';try{const ids=await arenaListModels();out.textContent='Found '+ids.length+' model(s): '+ids.slice(0,12).join(', ')+(ids.length>12?' …':'')+'. Tip: arena-auto is best for Agent/Jarvis.';}catch(e){out.textContent='Failed: '+e.message;}};
  const arenaTest=$('#btn-arena-test');if(arenaTest)arenaTest.onclick=async()=>{const out=$('#arena-result');out.textContent='Testing Arena chat…';try{const r=await arenaChatText([{role:'user',content:'Reply with exactly: ARENA OK'}]);out.textContent='Arena connected ✓ Reply: '+String(r).replace(/\s+/g,' ').slice(0,80);}catch(e){out.textContent='Arena failed: '+e.message;}};
}
function updateStorageStats(){
  const kb=Math.round(DB.size()/1024);
  $('#storage-stats').textContent=`${S.gallery.length} gallery image(s), ${S.history.length} history entries, ${Math.round(kb)} KB cached media in IndexedDB.`;
}

function bootAgent(){
  // Navigation & settings
  $('#set-provider').value=S.settings.provider;
  $('#set-provider').onchange=e=>{S.settings.provider=e.target.value;saveSettings();updateStatus();renderProviderFields();};
  $('#set-dark').onchange=e=>{S.settings.dark=e.target.checked;saveSettings();applyTheme();};
  $('#set-auto-theme').onchange=e=>{S.settings.autoTheme=e.target.checked;saveSettings();applyTheme();};
  $('#set-eye').onchange=e=>{S.settings.eye=e.target.checked;saveSettings();applyTheme();};
  $('#set-tts').onchange=e=>{S.settings.tts=e.target.checked;saveSettings();};
  $('#btn-test-conn').onclick=async()=>{
    $('#conn-result').textContent='Testing…';
    try{
      if(S.settings.provider==='demo'){$('#conn-result').textContent='Offline Demo is always ready (no internet needed).';return;}
      $('#conn-result').textContent='Testing real AI image (free, no key)…';
      if(arenaOn()){$('#conn-result').textContent='Testing Arena.ai brain…';
        try{const a=await arenaChatText([{role:'user',content:'Reply with the single word: OK'}]);$('#conn-result').textContent='Arena.ai Brain ✓ ('+(a||'').replace(/\s+/g,' ').slice(0,30)+') · rendering test image…';}
        catch(e){$('#conn-result').textContent='Arena.ai failed: '+e.message+' · trying free AI…';}}
      const img=await generateImage({prompt:'a tiny red cube on white background',style:'None',w:256,h:256});
      let chatLine='';
      try{const r=await chatText([{role:'user',content:'Reply with the single word: OK'}]);chatLine=' · Chat ✓ '+(r||'').replace(/\s+/g,' ').slice(0,40);}
      catch(e){chatLine=' · Chat: '+e.message.slice(0,60);}
      $('#conn-result').textContent='Connected ✓ Image from '+img.provider+chatLine;
    }catch(e){$('#conn-result').textContent='Failed: '+e.message;}
  };
  $('#btn-probe-img').onclick=async()=>{
    $('#conn-result').textContent='Checking each free AI image backend (may take up to 2 min)…';
    try{const lines=await probeFreeBackends();$('#conn-result').innerHTML=lines.map(esc).join('<br>');modal('Image Backend Check',lines.map(esc).join('<br>'));}
    catch(e){$('#conn-result').textContent='Check failed: '+e.message;}
  };
  $('#btn-self-test').onclick=async()=>{
    const lines=['Native bridge: '+(window.AndroidBridge?'ACTIVE':'browser fallback'),
      'Voice: '+(window.AndroidBridge?.startVoice?'Native Android mic + TTS':'Web Speech / typing'),
      'Storage: '+(window.indexedDB?'IndexedDB ready':'memory only'),
      'Provider: '+S.settings.provider];
    try{
      const u=await demoArt('self test','Cinematic',128,128,0);
      lines.push('Offline art engine: OK ('+Math.round(u.length/1024)+' KB)');
    }catch(e){lines.push('Offline art engine: FAILED — '+e.message);}
    if(S.settings.provider!=='demo'){
      S.ovhCooldownUntil=0;S.freeChatCooldownUntil=0;S.arenaCooldownUntil=0;
      lines.push('Arena.ai Brain: '+(arenaOn()?'CONNECTED ('+(S.settings.arenaChat||'arena-auto')+')':'not connected — free AI active'));
      try{const r=await generateImage({prompt:'a small test cube',style:'None',w:256,h:256});
        lines.push('Live image API: OK ('+r.provider+')');}
      catch(e){lines.push('Live image API: FAILED — '+e.message);}
      try{const t=await chatText([{role:'user',content:'Reply OK'}]);
        lines.push('Live chat/Agent: OK ('+(t||'').slice(0,30).replace(/\s+/g,' ')+')');}
      catch(e){lines.push('Live chat/Agent: FAILED — '+e.message);}
    }
    $('#conn-result').innerHTML=lines.map(esc).join('<br>');
    modal('Self-Test Results',lines.map(esc).join('<br>'));
  };
  $('#btn-export-config').onclick=()=>{
    const cfg={...S.settings,apiKeysIncluded:true};
    download('data:application/json;base64,'+btoa(unescape(encodeURIComponent(JSON.stringify(cfg,null,2)))),'banana-studio-config.json');
    toast('Config exported');
  };
  $('#btn-import-config').onclick=()=>$('#import-file').click();
  $('#import-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();
    fr.onload=()=>{try{const j=JSON.parse(fr.result);S.settings={...DEF_SETTINGS,...j};saveSettings();applyTheme();updateStatus();
      $('#set-provider').value=S.settings.provider;renderProviderFields();toast('Config imported','good');}catch{toast('Invalid JSON','bad');}};fr.readAsText(f);};
  $('#btn-clear-cache').onclick=async()=>{if(!confirm('Delete all cached/gallery images?'))return;await DB.clear();S.gallery=[];save('gallery',[]);renderGallery();updateStorageStats();toast('Cache cleared');};
  renderProviderFields();updateStorageStats();

  // History
  $('#history-search').addEventListener('input',renderHistory);
  $('#history-filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;historyFilter=b.dataset.filter;
    $$('#history-filters .chip').forEach(c=>c.classList.toggle('active',c===b));renderHistory();};
  $('#btn-history-clear').onclick=()=>{if(!confirm('Clear all history?'))return;S.history=[];save('history',[]);renderHistory();};
  $('#btn-history-export').onclick=()=>TOOLS.export_data({});
  renderHistory();

  // Notes, reminders, agent
  $('#btn-add-note').onclick=()=>{if(addNote($('#note-input').value)){$('#note-input').value='';}};
  $('#note-input').addEventListener('keydown',e=>{if(e.key==='Enter')$('#btn-add-note').click();});
  $('#btn-add-rem').onclick=()=>{if(addReminder($('#rem-text').value,$('#rem-min').value)){$('#rem-text').value='';toast('Reminder set','good');}};
  $('#btn-agent-run').onclick=runAgent;
  $('#btn-agent-stop').onclick=()=>{S.gen.cancel=true;S.gen.controllers.forEach(c=>{try{c.abort();}catch{}});S.gen.abort?.abort();};
  $('#agent-engine').onclick=e=>{const b=e.target.closest('[data-engine]');if(!b)return;$$('#agent-engine button').forEach(x=>x.classList.toggle('active',x===b));};
  $('#agent-templates').onclick=e=>{const b=e.target.closest('[data-goal]');if(!b)return;$('#agent-goal').value=b.dataset.goal;runAgent();};
  renderNotes();renderReminders();

  // Jarvis
  initOrb();renderAgents();renderJarvisLog();
  $('#btn-jarvis-send').onclick=()=>{const v=$('#jarvis-input').value;$('#jarvis-input').value='';jarvisUser(v);};
  $('#jarvis-input').addEventListener('keydown',e=>{if(e.key==='Enter')$('#btn-jarvis-send').click();});
  $('#btn-jarvis-mic').onclick=toggleListen;
  $('#btn-jarvis-voice').onclick=()=>{S.settings.tts=!S.settings.tts;saveSettings();$('#btn-jarvis-voice').textContent='Voice replies: '+(S.settings.tts?'On':'Off');};
  $('#btn-jarvis-voice').textContent='Voice replies: '+(S.settings.tts?'On':'Off');
  $('#btn-jarvis-stop').onclick=()=>{try{AndroidBridge?.stopSpeak?.();}catch{}try{speechSynthesis?.cancel();}catch{}window.__nativeVoiceState?.('idle');};
  $('#btn-jarvis-agents').onclick=()=>switchTab('jarvis');
  $('#jarvis-mode').onclick=showJarvisModes;
  $('#btn-jarvis-clear').onclick=()=>{S.chat=[];save('jarvis_chat',S.chat);renderJarvisLog();};
  $('#btn-add-agent').onclick=()=>{const n=$('#new-agent-name').value.trim(),r=$('#new-agent-role').value.trim();
    if(!n)return toast('Enter a name','bad');S.agents.push({id:uid(),name:n,role:r||'Custom assistant',on:true});save('agents',S.agents);
    $('#new-agent-name').value='';$('#new-agent-role').value='';renderAgents();toast('Agent added','good');};

  // AI Enhance via Arena brain: suggests best preset + sliders from prompt/style
  const arenaEnh=$('#btn-enh-arena');if(arenaEnh)arenaEnh.onclick=async()=>{
    if(!S.enhance.before)return toast('Load an image first','bad');
    if(!arenaOn())return toast('Connect Arena.ai in Settings first (or use manual sliders)','bad');
    toast('Arena is analysing…');
    try{
      const txt=await arenaChatText([
        {role:'system',content:'You are an image enhancement expert. Reply with ONLY JSON: {"preset":"auto|portrait|landscape|product|cinematic|action","bright":0,"contrast":0,"sat":0,"warm":0,"sharp":0,"vig":0,"scale":100}. Values: bright/contrast/sat/warm -50..60, sharp/vig 0..80, scale 100/150/200/300.'},
        {role:'user',content:'Suggest enhance settings for this image. Prompt: '+($('#prompt').value||S.result?.prompt||'general photo')+' Style: '+selectedStyle}
      ]);
      const m=/\{[\s\S]*\}/.exec(txt||'');
      if(!m)throw new Error('Arena did not return settings');
      const j=JSON.parse(m[0]);
      const preset=j.preset&&ENH_PRESETS[j.preset]?j.preset:'auto';
      S.enhance.params={...ENH_PRESETS[preset],bright:+j.bright||0,contrast:+j.contrast||0,sat:+j.sat||0,warm:+j.warm||0,sharp:+j.sharp||0,vig:+j.vig||0,scale:+j.scale||100};
      syncEnhUI();await processEnhance();
      toast('Arena enhance applied ('+preset+')','good');
    }catch(e){toast(e.message,'bad');}
  };
  // Optional PWA service worker registration
  if(!window.AndroidBridge&&'serviceWorker' in navigator&&location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
  // Native back button handling (Android)
  document.addEventListener('backbutton',e=>{e.preventDefault();if($('#modal-bg').classList.contains('open'))closeModal();else history.back();});
}

function bootFail(e){
  console.error('Boot error:',e);
  try{
    $('#conn-result').textContent='Startup error: '+(e?.message||e);
    toast('Startup error: '+(e?.message||e),'bad');
    modal('Startup Error','Something stopped the app from starting.<br><br><code>'+esc(e?.stack||e?.message||e)+'</code>');
  }catch{}
}
window.addEventListener?.('error',e=>{if(!e.message?.includes('ResizeObserver'))bootFail(e.error||e.message);});
function restoreNativePrefs(){
  if(!window.AndroidBridge?.prefGet)return;
  for(const k of ['settings','gallery','history','notes','reminders','agents','jarvis_chat']){
    try{
      if(localStorage.getItem('sx_'+k))continue;
      const v=AndroidBridge.prefGet(k);
      if(v)localStorage.setItem('sx_'+k,v);
    }catch{}
  }
}
restoreNativePrefs();
DB.init().then(()=>{
  try{bootCore();bootAgent();checkReminders();
    if(window.AndroidBridge?.showToast)nativeToast('Banana Studio X ready');
  }catch(e){bootFail(e);}
}).catch(bootFail);
