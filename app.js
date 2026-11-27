const $=(s,c)=>(c||document).querySelector(s), $$=(s,c)=>[...(c||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const STATE=JSON.parse($('#app-state').textContent);
const C=STATE.core, B=STATE.backlog;
let RO=false, dirty=false, tmr=null, ART=null, errMsg='';
/* Outside the Claude artifact runtime there is nothing to write back to, so this
   build renders as a read-only mirror rather than offering controls that cannot save. */
const STATIC = (typeof claude === 'undefined');
if (STATIC) RO = true;

/* ============ PERSISTENCE ============ */
(async()=>{ if(!STATIC){ try{ ART=await claude.use('artifact'); }catch(e){ ART=null; } } flag(); })();
function flag(){
  const el=$('#savechip'); if(!el) return;
  if(errMsg){ el.className='tchip ro'; el.textContent=errMsg; return; }
  if(STATIC){ el.className='tchip ro'; el.textContent='Read-only mirror — edit in the Claude War Room'; return; }
  el.className='tchip '+(RO?'ro':(dirty?'':'sv'));
  el.textContent = RO ? 'View only — ask Ankit for edit access'
    : (dirty ? 'Saving…' : 'Edits save for everyone on this link');
}
function touch(){ dirty=true; flag(); clearTimeout(tmr); tmr=setTimeout(persist,700); }
async function persist(){
  if(RO) return;
  if(!ART){ dirty=false; errMsg='Not saved \u2014 this view cannot write back'; flag(); return; }
  let shell;
  try{ shell=await (await fetch('shell.html')).text(); if(!shell.includes('__STATE_JSON__')) throw new Error('template'); }
  catch(e){ dirty=false; errMsg='Not saved \u2014 reload the page and try again'; flag(); return; }
  STATE.rev=(STATE.rev||1)+1;
  const json=JSON.stringify(STATE).replace(/</g,'\\u003c');
  const doc=shell.replace('__STATE_JSON__', ()=>json);
  try{ await ART.publish(doc); dirty=false; errMsg=''; flag(); }
  catch(err){
    const m=String(err&&err.message||err);
    if(/not_granted|not_writer/.test(m)){ RO=true; dirty=false; flag(); $$('.ab.edit,.ab.del').forEach(b=>b.remove()); }
    else { dirty=false; errMsg='Not saved \u2014 '+(/conflict/i.test(m)?'someone else edited first; reloading':'try again'); flag(); }
  }
}

/* ============ EVIDENCE ============ */
function evidence(ev, meta){
  if(!ev) return '';
  const live = ev.kind==='shot';
  const art = live ? `<img src="${esc(ev.src)}" alt="" loading="lazy">`
                   : (window.MOCKUPS && window.MOCKUPS[ev.arch] ? window.MOCKUPS[ev.arch]() : '');
  return `<div class="panel-ev"><div class="evwrap">
    <div class="evshot">${art}</div>
    <div><span class="evtag ${live?'live':'mock'}">${live?'Live product':'Proposed · mockup'}</span>
      <div class="evcap">${esc(ev.cap)}</div>
      ${meta?`<div class="evmeta">${meta}</div>`:''}
    </div></div></div>`;
}

/* ============ HERO / KPI / STATIC ============ */
$('#tcards').innerHTML=C.thesis.pillars.map(p=>
 `<div class="tcard"><div class="tnum">${esc(p.tag)}</div><h4>${esc(p.title)}</h4><p>${esc(p.line)}</p><div class="pf">${esc(p.proof)}</div></div>`).join('');
$('#kpis').innerHTML=C.kpis.map(k=>
 `<div class="kpi ${esc(k.tone)}"><div class="v">${esc(k.v)}</div><div class="l">${esc(k.l)}</div><div class="s">${esc(k.s)}</div></div>`).join('');

const FM=C.funnel_model.base;
function calc(a){const w=FM.web_share*FM.web_cvr/100,p=FM.app_share*a/100,tot=w+p,
  base=FM.web_share*FM.web_cvr/100+FM.app_share*FM.app_cvr/100;return{tot,lift:(tot/base-1)*100};}
const sl=$('#slider');
function renderLeak(v){const r=calc(v);
  sl.style.setProperty('--p',((v-3)/16*100)+'%');
  $('#sl').textContent=v+'%'; $('#appv').textContent=v+'%';
  $('#appbar').querySelector('i').style.width=v+'%';
  $('#appbar').classList.toggle('lifted',v>3);
  $('#appv').style.color=v>3?'var(--gold)':'var(--red)';
  $('#lift').textContent='+'+Math.round(r.lift)+'%';
  $('#tot').textContent=r.tot.toFixed(1)+' upgrades per 100 searches';
  $$('#scbtns .scbtn').forEach(b=>b.classList.toggle('on',+b.dataset.v===v));}
$('#scbtns').innerHTML=C.funnel_model.scenarios.map(s=>`<button class="scbtn" data-v="${s.app_cvr}">${esc(s.name)}</button>`).join('');
$$('#scbtns .scbtn').forEach(b=>b.onclick=()=>{sl.value=b.dataset.v;renderLeak(+b.dataset.v)});
sl.oninput=()=>renderLeak(+sl.value); renderLeak(3);

$('#mixcards').innerHTML=C.mix.groups.map(g=>{
  const rows=g.items.map(it=>`<div style="margin-bottom:10px">
    <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:5px">
      <span style="color:var(--tx2)">${esc(it.k)}</span><span class="mono" style="color:var(--gold);font-weight:600">${it.v}%</span></div>
    <div class="bar" style="height:6px"><i style="width:${it.v}%;background:linear-gradient(90deg,var(--indigo2),var(--indigo))"></i></div></div>`).join('');
  return `<div class="card"><div style="font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--tx3);font-weight:600;margin-bottom:14px">${esc(g.name)}</div>${rows}</div>`;}).join('');

$('#ftchart').innerHTML=C.demand.flighttime.map(f=>`
 <div style="display:grid;grid-template-columns:84px 1fr 1fr;gap:16px;align-items:center;padding:11px 0;border-top:1px solid var(--line)">
   <div style="font-size:12.5px;font-weight:600">${esc(f.k)}</div>
   <div><div style="font-size:10px;color:var(--tx3);margin-bottom:4px">VOLUME ${f.vol}%</div>
     <div class="bar" style="height:7px"><i style="width:${f.vol/43*100}%;background:linear-gradient(90deg,var(--indigo2),var(--indigo))"></i></div></div>
   <div><div style="font-size:10px;color:var(--tx3);margin-bottom:4px">LATE SALES ${f.late}%</div>
     <div class="bar" style="height:7px"><i style="width:${f.late/19*100}%;background:linear-gradient(90deg,var(--gold2),var(--gold))"></i></div></div>
 </div>`).join('');

/* ============ DEFECTS ============ */
let dFilter='All';
function drawD(){
  const live=C.defects.filter(d=>!d.del);
  const surfaces=['All',...new Set(live.map(d=>d.surface))];
  if(!$('#dchips').dataset.built || !surfaces.includes(dFilter)){
    if(!surfaces.includes(dFilter)) dFilter='All';
    $('#dchips').innerHTML=surfaces.map(s=>`<button class="chip ${s===dFilter?'on':''}" data-s="${esc(s)}">${esc(s)}</button>`).join('');
    $('#dchips').dataset.built='1';
    $$('#dchips .chip').forEach(c=>c.onclick=()=>{dFilter=c.dataset.s;$('#dchips').dataset.built='';drawD()});
  }
  const ord={Critical:0,High:1,Medium:2};
  const rows=live.filter(d=>dFilter==='All'||d.surface===dFilter).sort((a,b)=>ord[a.sev]-ord[b.sev]);
  $('#dcount').textContent=live.length;
  $('#dcrit').textContent=live.filter(d=>d.sev==='Critical').length;
  const dh=`<div class="thead dhead"><div>Surface</div><div>Defect</div><div>Stage</div><div>Severity</div><div></div></div>`;
  $('#dtable').innerHTML = dh + (rows.length? rows.map(d=>`
    <div class="item" data-id="${esc(d.id)}">
      <div class="ihead dhead">
        <div class="surf">${esc(d.surface)}</div>
        <div style="font-size:13.5px;line-height:1.4">${esc(d.defect)}</div>
        <div class="stage">${esc(d.stage)}</div>
        <div><span class="sev ${esc(d.sev)}">${esc(d.sev)}</span></div>
        <div class="acts">
          <button class="ab exp" data-k="d" data-id="${esc(d.id)}">Explain</button>
          ${RO?'':`<button class="ab edit" data-k="d" data-id="${esc(d.id)}">Edit</button>
          <button class="ab del" data-k="d" data-id="${esc(d.id)}">Delete</button>`}
        </div>
      </div>
      ${evidence(d.ev,`<b>Surface</b> ${esc(d.surface)} &nbsp;·&nbsp; <b>Stage</b> ${esc(d.stage)} &nbsp;·&nbsp; <b>Severity</b> ${esc(d.sev)}`)}
    </div>`).join('') : `<div class="del-note">No defects match this filter.</div>`);
  wire();
}

/* ============ PILLARS + BACKLOG ============ */
const bmap=Object.fromEntries(B.buckets.map(b=>[b.id,b]));
const liveI=()=>B.initiatives.filter(i=>!i.del);
const pOf=b=>{const p=B.pillars.find(p=>p.buckets.includes(b));return p?p.id:'';};
function drawPillars(){
  const cnt=id=>liveI().filter(i=>i.b===id).length;
  $('#pillgrid').innerHTML=B.pillars.map(p=>`
   <div class="pill p-${esc(p.id)}"><div class="pid">${esc(p.id)}</div><h3>${esc(p.name)}</h3><div class="tg">${esc(p.tag)}</div>
   ${p.buckets.map(b=>`<div class="bk"><span class="bn">${esc(bmap[b].name)}</span><span class="bc">${cnt(b)}</span></div>`).join('')}</div>`).join('');
  ['Now','Next','Later'].forEach(h=>{const el=$('#qn'+h); if(el) el.textContent=liveI().filter(i=>i.h===h).length;});
  const now=liveI().filter(i=>i.h==='Now');
  const el=$('#nowlow'); if(el) el.textContent=now.filter(i=>i.e==='L').length+' of '+now.length+' need no platform work';
  $$('.n-total').forEach(e=>e.textContent=liveI().length);
}
let fP='All', fH='All', q='';
$('#pchips').innerHTML=['All',...B.pillars.map(p=>p.id+' · '+p.name)].map((p,i)=>
 `<button class="chip ${i===0?'on':''}" data-p="${esc(p==='All'?'All':p.split(' · ')[0])}">${esc(p)}</button>`).join('');
$('#hchips').innerHTML=['All','Now','Next','Later'].map((h,i)=>
 `<button class="chip gold ${i===0?'on':''}" data-h="${h}">${h}</button>`).join('');
$$('#pchips .chip').forEach(c=>c.onclick=()=>{fP=c.dataset.p;$$('#pchips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');drawI()});
$$('#hchips .chip').forEach(c=>c.onclick=()=>{fH=c.dataset.h;$$('#hchips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');drawI()});
$('#srch').oninput=e=>{q=e.target.value.toLowerCase().trim();drawI()};
function drawI(){
  const ord={Now:0,Next:1,Later:2};
  const rows=liveI().filter(i=>{
    if(fP!=='All'&&pOf(i.b)!==fP) return false;
    if(fH!=='All'&&i.h!==fH) return false;
    if(q){const s=(i.t+' '+i.w+' '+i.o+' '+i.m+' '+(bmap[i.b]?bmap[i.b].name:'')).toLowerCase(); if(!s.includes(q)) return false;}
    return true;}).sort((a,b)=>ord[a.h]-ord[b.h]||a.b.localeCompare(b.b));
  $('#shown').textContent=rows.length; $('#total').textContent=liveI().length;
  const ih=`<div class="thead bhead"><div>ID</div><div>Initiative</div><div>Horizon</div><div>Impact</div><div>Effort</div><div></div></div>`;
  $('#ilist').innerHTML = ih + (rows.length? rows.map(i=>`
    <div class="item" data-id="i${i.id}">
      <div class="ihead bhead">
        <div><span class="bid">${esc(i.b)}</span></div>
        <div><div class="it">${esc(i.t)}</div><div class="iw">${esc(i.w)}</div>
          <div class="imeta"><b>${esc(i.o)}</b> &nbsp;·&nbsp; ${esc(i.m)}</div></div>
        <div><span class="hz ${esc(i.h)}">${esc(i.h)}</span></div>
        <div><span class="ie ${esc(i.i)}">${esc(i.i)}</span></div>
        <div><span class="ie ${esc(i.e)}">${esc(i.e)}</span></div>
        <div class="acts">
          <button class="ab exp" data-k="i" data-id="${i.id}">Explain</button>
          ${RO?'':`<button class="ab edit" data-k="i" data-id="${i.id}">Edit</button>
          <button class="ab del" data-k="i" data-id="${i.id}">Delete</button>`}
        </div>
      </div>
      ${evidence(i.ev,`<b>Bucket</b> ${esc(bmap[i.b]?bmap[i.b].name:i.b)} &nbsp;·&nbsp; <b>Owner</b> ${esc(i.o)} &nbsp;·&nbsp; <b>Measured by</b> ${esc(i.m)}`)}
    </div>`).join('') : `<div class="del-note">No initiatives match those filters.</div>`);
  drawPillars(); wire();
}

/* ============ WIRING ============ */
function wire(){
  $$('.ab.exp').forEach(b=>b.onclick=()=>{
    const it=b.closest('.item'); const open=it.classList.toggle('open');
    b.classList.toggle('on',open); b.textContent=open?'Hide':'Explain';});
  $$('.ab.edit').forEach(b=>b.onclick=()=>openEdit(b.dataset.k,b.dataset.id));
  $$('.ab.del').forEach(b=>b.onclick=()=>doDelete(b.dataset.k,b.dataset.id));
}
function doDelete(kind,id){
  const o = kind==='d' ? C.defects.find(x=>x.id===id) : B.initiatives.find(x=>String(x.id)===String(id));
  if(!o) return;
  const label = kind==='d' ? o.defect : o.t;
  openModal({title:'Delete this item?', sub:'It is removed from the plan and from everyone else’s view of this link.',
    body:`<div class="fld"><label>Item</label><div style="font-size:14px;color:var(--tx);line-height:1.5">${esc(label)}</div></div>`,
    danger:'Delete', onok:()=>{ o.del=true; if(kind==='d'){$('#dchips').dataset.built='';drawD();}else{drawI();} touch(); }});
}
function openEdit(kind,id){
  if(kind==='d'){
    const o=C.defects.find(x=>x.id===id); if(!o) return;
    openModal({title:'Edit defect', sub:esc(o.id)+' — journey audit',
      body:`<div class="fld"><label>Defect</label><textarea id="f_defect" rows="3">${esc(o.defect)}</textarea></div>
        <div class="frow">
          <div class="fld"><label>Surface</label><input id="f_surface" value="${esc(o.surface)}"></div>
          <div class="fld"><label>Stage</label><input id="f_stage" value="${esc(o.stage)}"></div>
          <div class="fld"><label>Severity</label><select id="f_sev">${['Critical','High','Medium'].map(s=>`<option ${s===o.sev?'selected':''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="fld"><label>Evidence caption</label><textarea id="f_cap" rows="2">${esc(o.ev?o.ev.cap:'')}</textarea></div>`,
      onok:()=>{ o.defect=$('#f_defect').value.trim()||o.defect; o.surface=$('#f_surface').value.trim()||o.surface;
        o.stage=$('#f_stage').value.trim()||o.stage; o.sev=$('#f_sev').value;
        if(o.ev) o.ev.cap=$('#f_cap').value.trim(); $('#dchips').dataset.built=''; drawD(); touch(); }});
  } else {
    const o=B.initiatives.find(x=>String(x.id)===String(id)); if(!o) return;
    const opts=(v,a)=>a.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('');
    openModal({title:'Edit initiative', sub:esc(bmap[o.b]?bmap[o.b].name:o.b),
      body:`<div class="fld"><label>Initiative</label><textarea id="f_t" rows="2">${esc(o.t)}</textarea></div>
        <div class="fld"><label>Why</label><textarea id="f_w" rows="2">${esc(o.w)}</textarea></div>
        <div class="frow">
          <div class="fld"><label>Horizon</label><select id="f_h">${opts(o.h,['Now','Next','Later'])}</select></div>
          <div class="fld"><label>Impact</label><select id="f_i">${opts(o.i,['H','M','L'])}</select></div>
          <div class="fld"><label>Effort</label><select id="f_e">${opts(o.e,['H','M','L'])}</select></div>
        </div>
        <div class="frow" style="grid-template-columns:1fr 1fr">
          <div class="fld"><label>Owner</label><input id="f_o" value="${esc(o.o)}"></div>
          <div class="fld"><label>Bucket</label><select id="f_b">${B.buckets.map(b=>`<option value="${esc(b.id)}" ${b.id===o.b?'selected':''}>${esc(b.id)} · ${esc(b.name)}</option>`).join('')}</select></div>
        </div>
        <div class="fld"><label>Success metric</label><input id="f_m" value="${esc(o.m)}"></div>
        <div class="fld"><label>Evidence caption</label><textarea id="f_cap" rows="2">${esc(o.ev?o.ev.cap:'')}</textarea></div>`,
      onok:()=>{ o.t=$('#f_t').value.trim()||o.t; o.w=$('#f_w').value.trim()||o.w; o.h=$('#f_h').value; o.i=$('#f_i').value;
        o.e=$('#f_e').value; o.o=$('#f_o').value.trim()||o.o; o.b=$('#f_b').value; o.m=$('#f_m').value.trim()||o.m;
        if(o.ev) o.ev.cap=$('#f_cap').value.trim(); drawI(); touch(); }});
  }
}
function openModal(cfg){
  const m=$('#modal');
  m.innerHTML=`<div class="msheet"><h3>${esc(cfg.title)}</h3><div class="mh">${cfg.sub||''}</div>${cfg.body}
    <div class="mact"><button class="btn" id="m_cancel">Cancel</button>
    <button class="btn ${cfg.danger?'dng':'pri'}" id="m_ok">${esc(cfg.danger||'Save changes')}</button></div></div>`;
  m.classList.add('on');
  const close=()=>{m.classList.remove('on');m.innerHTML='';document.removeEventListener('keydown',kd);};
  const kd=e=>{if(e.key==='Escape')close();};
  document.addEventListener('keydown',kd);
  $('#m_cancel').onclick=close;
  $('#m_ok').onclick=()=>{try{cfg.onok&&cfg.onok();}finally{close();}};
  m.onclick=e=>{if(e.target===m)close();};
}

/* ============ REST OF PAGE ============ */
$('#cogrid').innerHTML=B.cohorts.map(c=>`<div class="co">
  <div class="cn">${esc(c.name)}</div><div class="cs">${esc(c.share)}</div>
  <div class="ch">${esc('"'+c.hook+'"')}</div>
  <div class="cm"><span>${esc(c.channel)}</span><span>${esc(c.timing)}</span></div>
  <div class="cnote">${esc(c.note)}</div></div>`).join('');
$('#tl').innerHTML=B.nudge_calendar.map(n=>`
 <div class="tlrow ${n.t==='D-2'?'key':''}"><div class="tlt">${esc(n.t)}</div>
 <div class="tlc"><div class="sf">${esc(n.surface)}</div><div class="ms">${esc(n.msg)}</div><div class="wy">${esc(n.why)}</div></div></div>`).join('');
$('#btable').innerHTML=`<table><thead><tr><th>Airline</th><th>Product</th><th>Window</th><th>Invitation</th><th>Self-serve price check</th><th>Standout mechanic</th></tr></thead><tbody>`+
 C.benchmarks.map(b=>`<tr class="${b.us?'us':''}"><td class="air">${esc(b.airline)}</td><td>${esc(b.product)}</td><td>${esc(b.window)}</td>
  <td>${esc(b.invite)}</td><td>${esc(b.selfserve)}</td><td>${esc(b.standout)}</td></tr>`).join('')+`</tbody></table>`;
$('#btake').textContent=C.benchmark_takeaway;
$('#nstar').textContent=B.metric_tree.north_star;
$('#tree').innerHTML=B.metric_tree.drivers.map(d=>
 `<div class="tnode"><h5>${esc(d.name)}</h5><ul>${d.sub.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('');
$('#guards').innerHTML=B.metric_tree.guardrails.map(g=>
 `<span style="border:1px solid rgba(255,92,122,.3);background:rgba(255,92,122,.07);color:#FF8EA3;font-size:11.5px;padding:7px 13px;border-radius:100px">${esc(g)}</span>`).join('');
$('#rtable').innerHTML=`<div class="rk hd"><div>Risk</div><div>Mitigation</div><div>Owner</div></div>`+
 B.risks.map(r=>`<div class="rk"><div class="rr">${esc(r.r)}</div><div class="rm">${esc(r.m)}</div><div class="ro">${esc(r.o)}</div></div>`).join('');
$('#open').innerHTML=`<h4>Open items — confirm before we lock the roadmap</h4>`+
 B.open_items.map(o=>`<div class="oq"><b>${esc(o.q)}</b><span>${esc(o.n)}</span></div>`).join('');

drawD(); drawI();

/* ============ NAV + REVEAL ============ */
/* Content must never depend on an observer to become visible. The reveal is
   progressive: applied only when it can be undone, and undone unconditionally
   by a safety timer and on bfcache restore. */
function showAll(){ $$('.reveal').forEach(el=>el.classList.add('in')); }

try{
  if (typeof IntersectionObserver !== 'undefined'){
    const spy=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){$$('.navlinks a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}
    }),{rootMargin:'-45% 0px -50% 0px'});
    $$('section[id]').forEach(s=>spy.observe(s));
  }
}catch(e){ /* nav highlighting is decorative */ }

try{
  const reduce = typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof IntersectionObserver !== 'undefined' && !reduce){
    const targets=$$('section .wrap > *').slice(1);
    const rev=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target);}
    }),{threshold:.08});
    targets.forEach(el=>{el.classList.add('reveal');rev.observe(el);});
    setTimeout(showAll,1500);                        // callbacks stalled for any reason
    window.addEventListener('pageshow',showAll);      // restored from bfcache
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden) showAll(); });
  }
}catch(e){ showAll(); }
