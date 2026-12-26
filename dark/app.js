/* ============ 配置 ============ */
const BRAND = {"name":"照见实验室","en":"ZHAOJIAN LAB","product":"你适合什么工作","mark":"data:image/webp;base64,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"};
let DATA = window.QUIZ_DATA || null;

/* ============ 状态与容器缓存 ============ */
const K = { draft:'dt_v2_draft', history:'dt_v2_history' };
let HISTORY = [];
let S = { screen:'home', idx:0, answers:{}, report:null, busy:false };
let BUILD_VERSION = null;
let warnedStorage = false;

function readBuildVersion(launchOptions){
  const miniToolEnv = launchOptions && launchOptions.miniToolEnv;
  const value = miniToolEnv && miniToolEnv.buildVersion;
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
  const version = Number(value);
  return Number.isSafeInteger(version) ? version : null;
}
async function resolveBuildVersion(){
  if (BUILD_VERSION !== null) return BUILD_VERSION;
  const xhs = window.xhs;
  const syncBuildVersion = readBuildVersion(xhs && xhs.launchOptions);
  if (syncBuildVersion !== null) { BUILD_VERSION = syncBuildVersion; return BUILD_VERSION; }
  const miniTool = xhs && xhs.miniTool;
  if (!miniTool || typeof miniTool.getLaunchOptions !== 'function') return null;
  try {
    const launchOptions = await miniTool.getLaunchOptions();
    BUILD_VERSION = readBuildVersion(launchOptions);
    return BUILD_VERSION;
  } catch (error) { return null; }
}
function getClientVersion(buildVersion){
  return Number.isSafeInteger(buildVersion) && buildVersion > 0 ? Math.floor(buildVersion / 1000) : null;
}
function isClientVersionAtLeast(buildVersion, minimumClientVersion){
  const clientVersion = getClientVersion(buildVersion);
  return clientVersion !== null && clientVersion >= minimumClientVersion;
}
async function getMiniToolForClient(minimumClientVersion, methodNames){
  const buildVersion = await resolveBuildVersion();
  if (!isClientVersionAtLeast(buildVersion, minimumClientVersion)) return null;
  const miniTool = window.xhs && window.xhs.miniTool;
  if (!miniTool || !methodNames.every(function(name){ return typeof miniTool[name] === 'function'; })) return null;
  return miniTool;
}

function webStoreGet(key){ try { return window.localStorage ? window.localStorage.getItem(key) : null; } catch (e) { return null; } }
function webStoreSet(key, value){ try { if (!window.localStorage) return false; window.localStorage.setItem(key, String(value)); return true; } catch (e) { return false; } }
function webStoreRemove(key){ try { if (!window.localStorage) return false; window.localStorage.removeItem(key); return true; } catch (e) { return false; } }
async function storageGet(key){
  const miniTool = await getMiniToolForClient(9460, ['getStorage']);
  if (!miniTool) return webStoreGet(key);
  try {
    const res = await miniTool.getStorage({ key:key });
    const raw = res && res.data;
    return (typeof raw === 'string' && raw.length) ? raw : null;
  } catch (e) { return null; }
}
async function storageSet(key, value){
  const miniTool = await getMiniToolForClient(9460, ['setStorage']);
  if (!miniTool) return webStoreSet(key, value);
  try {
    const res = await miniTool.setStorage({ key:key, data:String(value) });
    return !!(res && res.errMsg === 'setStorage:ok');
  } catch (e) { return false; }
}
async function storageRemove(key){
  const miniTool = await getMiniToolForClient(9460, ['removeStorage']);
  if (!miniTool) return webStoreRemove(key);
  try {
    const res = await miniTool.removeStorage({ key:key });
    return !!(res && res.errMsg === 'removeStorage:ok');
  } catch (e) { return false; }
}

async function loadState(){
  const draft = await storageGet(K.draft);
  if (draft) {
    try {
      const d = JSON.parse(draft);
      if (d && d.answers) { S.answers = d.answers; S.idx = d.idx || 0; }
    } catch (e) {}
  }
  const hist = await storageGet(K.history);
  if (hist) {
    try { const arr = JSON.parse(hist); if (Array.isArray(arr)) HISTORY = arr; } catch (e) {}
  }
}
function saveDraft(){
  const payload = JSON.stringify({ answers:S.answers, idx:S.idx });
  storageSet(K.draft, payload).then(function(ok){
    if (!ok && !warnedStorage) { warnedStorage = true; toast('当前环境无法保存进度，请一次做完'); }
  });
}
function history(){ return HISTORY; }
function pushHistory(r){
  HISTORY = [r].concat(HISTORY).slice(0, 50);
  storageSet(K.history, JSON.stringify(HISTORY));
}

function supportsFlexGap(){
  const flex = document.createElement('div');
  flex.style.position = 'absolute';
  flex.style.visibility = 'hidden';
  flex.style.display = 'flex';
  flex.style.flexDirection = 'column';
  flex.style.rowGap = '1px';
  flex.appendChild(document.createElement('div'));
  flex.appendChild(document.createElement('div'));
  document.body.appendChild(flex);
  const supported = flex.scrollHeight === 1;
  if (flex.parentNode) flex.parentNode.removeChild(flex);
  return supported;
}

/* ============ 工具 ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t){ const e=$('#toast'); e.textContent=t; e.classList.add('show'); clearTimeout(e._t); e._t=setTimeout(()=>e.classList.remove('show'),2400); }
function closeModal(){ $('#modal').innerHTML=''; }
/* ============ 页头 ============ */
function header(){
  return '<header><div class="hd"><div class="brandbar"><img src="'+BRAND.mark+'" alt=""><span class="bt"><b>照见实验室</b><em>ZHAOJIAN LAB · DARK TETRAD</em></span></div>'+
    '<div class="links"><button class="hide-sm" type="button" data-action="show-history">历史测试</button>'+
    '</div></div></header>';
}

/* ============ 首页 ============ */
function home(){
  const d = DATA.dims.map(x=>'<div class="dim"><div class="en">'+esc(x.en)+'</div><h3>'+esc(x.name)+'</h3><div class="short">'+esc(x.short)+'</div><p class="desc">'+esc(x.desc)+'</p><div class="lens">'+esc(x.lens)+'</div></div>').join('');
  const refs = DATA.references.map(r=>'<div>· '+esc(r)+'</div>').join('');
  const q = DATA.questions.length, sc = DATA.questions.filter(x=>!x.validity).length, rev = DATA.questions.filter(x=>x.reverse).length;
  return header()+
  '<div class="hero"><div class="seal"><img src="'+BRAND.mark+'" alt="照见实验室"><span>照见实验室<br>ZHAOJIAN LAB</span></div><p class="eyebrow">Dark Tetrad · Self Reflection</p>'+
    '<h1>测测你的<br><em>暗黑人格</em></h1>'+
    '<p class="sub">'+esc(DATA.meta.subtitle)+'<br>'+q+' 道题、四个维度，约 8 分钟做完；答案和结果只存在这台设备上。</p>'+
    '<div class="hook">「如果有一枚戒指能让你隐身，你还会守规矩吗？」<br><span style="color:var(--ink2);font-size:14px">—— 柏拉图《理想国》卷二，盖吉斯之戒</span></div>'+
    '<button class="btn primary" type="button" data-action="start">开始测试 →</button>'+
    '<div class="stats"><div class="stat"><b>'+q+'</b><span>道自评题</span></div><div class="stat"><b>4</b><span>个独立维度</span></div><div class="stat"><b>8</b><span>分钟完成</span></div><div class="stat"><b>0</b><span>注册 / 上传</span></div></div>'+
  '</div>'+
  '<section><div class="sec-h"><p class="eyebrow">Four dimensions</p><h2>四个维度，各算各的分</h2><p>这四个特质在一般人群里是程度差异，不是「有或没有」。四个维度分别计分，谁也代表不了谁。</p></div><div class="grid2">'+d+'</div></section>'+
  '<section><div class="sec-h"><p class="eyebrow">How it works</p><h2>三步，8 分钟</h2></div><div class="flow">'+
    '<div class="step"><div class="n">01</div><h4>作答</h4><p>第一人称自评陈述，5 级符合度。含 '+rev+' 道反向题校正「一路同意」的偏差。</p></div>'+
    '<div class="step"><div class="n">02</div><h4>计算</h4><p>'+sc+' 道计分题按四个维度独立计分，另有 4 道效度题单独算「美化倾向」。</p></div>'+
    '<div class="step"><div class="n">03</div><h4>报告</h4><p>四维分数、最接近的一型、6 型接近度，以及这一型在日常里具体是什么样子。</p></div>'+
  '</div></section>'+
  '<section><div class="sec-h"><p class="eyebrow">Sample report</p><h2>测完你会拿到</h2><p>以下为示例数值，仅示意版式。</p></div><div class="sample">'+
    DATA.dims.map((x,i)=>'<div style="margin-bottom:14px"><div class="row"><span>'+esc(x.name)+' · '+esc(x.en.split(' ')[0])+'</span><b>'+[72,58,41,33][i]+'</b></div><div class="bar"><i style="width:'+[72,58,41,33][i]+'%"></i></div></div>').join('')+
    '<div class="row" style="margin-top:18px"><span>最接近的一型</span><b>君主型 DT-M</b></div>'+
    '<div class="row"><span>美化倾向（作答提示）</span><b>12 · 低</b></div>'+
  '</div></section>'+
  '<section><div class="sec-h"><p class="eyebrow">References</p><h2>框架与思想来源</h2><p>题目为参照下列研究框架与思想实验的原创改编，未复制任何量表条目。</p></div><div class="refs">'+refs+'</div>'+
    '<p class="note">'+esc(DATA.meta.disclaimer)+'</p></section>'+
  '<section><div class="sec-h"><p class="eyebrow">Q&amp;A</p><h2>常见问题</h2></div>'+
    qa('这个测试准吗？','四个维度参照 Dark Triad / Dark Tetrad 研究框架与相关哲学思想实验改编，每维正向、反向各 4 题。改编后的题目信效度仍在验证中，不继承原量表常模；各维度分数较为稳定，而「你是哪一型」这类标签会随作答波动，所以报告同时给出全部 6 型的接近度。')+
    qa('我的作答会被上传吗？','不会。题目、答案与报告全部在这里计算，进度与历史只存在本机。这个测试没有账号体系，也没有服务端答题记录。')+
    qa('分数高是不是说明我有问题？','不是。这四个特质在一般人群里呈连续分布，属于亚临床人格倾向，得分偏高只说明你更常这么做，不是障碍，更不构成任何精神疾病诊断。')+
    qa('中途退出怎么办？','进度会自动保存在本机，回来可以接着做。')+
    qa('需要注册或登录吗？','不需要。打开即可完整作答全部 '+DATA.questions.length+' 题，直接查看四维分数、最接近的一型与全部 6 型接近度，无需注册、无需登录。')+
  '</section>'+
  '<div class="foot">© 2026 照见实验室 ZHAOJIAN LAB · 原创改编测试 · 仅供自我探索</div>';
}

/* ============ 答题 ============ */
function cheer(i,n){
  const map = { [Math.round(n/4)]:['已完成 1/4','节奏很好','还剩一些题，按自己的速度来就好。'],
                [Math.round(n/2)]:['已完成 1/2','过半了','累了可以先退出，进度会帮你存着。'],
                [Math.round(3*n/4)]:['已完成 3/4','最后一段了','后面几题更贴近真实处境，慢慢选。'] };
  return map[i] || null;
}
function quiz(){
  const qs = DATA.questions, n = qs.length, q = qs[S.idx];
  const labels = DATA.meta.scale.labels;
  const opts = labels.map((l,i)=>{ const v=i+1; return '<button class="opt '+(S.answers[q.id]===v?'on':'')+'" type="button" data-action="pick" data-value="'+v+'"><span class="k">'+v+'</span><span>'+esc(l)+'</span></button>'; }).join('');
  const c = cheer(S.idx+1,n);
  const pct = ((S.idx)/n*100).toFixed(1);
  return header()+
   '<div class="quiz"><div class="qhead"><span class="idx">QUESTION '+String(q.id).padStart(2,'0')+'</span><span class="cnt">'+ (S.idx+1) +' / '+n+'</span></div>'+
   '<div class="progress"><i style="width:'+pct+'%"></i></div>'+
   '<div class="qnum">'+String(q.id).padStart(2,'0')+'</div>'+
   '<div class="qtext">'+esc(q.text)+'</div>'+
   '<div class="qlens">'+(q.lens?'◆ '+esc(q.lens):'')+'</div>'+
   '<div class="opts">'+opts+'</div>'+
   (c?'<div class="cheer">'+esc(c[0])+' · '+esc(c[1])+'<br><span style="color:var(--ink2)">'+esc(c[2])+'</span></div>':'')+
   '<div class="qnav"><button class="btn ghost sm" type="button" data-action="prev" '+(S.idx===0?'disabled':'')+'>← 上一题</button>'+
   '<span class="tip">选择后自动进入下一题，可用「上一题」修改</span>'+
   '<button class="btn ghost sm" type="button" data-action="next" '+(S.answers[q.id]?'':'disabled')+'>下一题 →</button></div></div>';
}
function pick(v){ const q=DATA.questions[S.idx]; S.answers[q.id]=v; saveDraft(); render(); setTimeout(()=>{ if(S.screen==='test' && S.answers[q.id]===v) next(); },260); }
function prev(){ if(S.idx>0){ S.idx--; saveDraft(); render(); } }
function next(){
  if(S.idx+1 >= DATA.questions.length){ finish(); return; }
  S.idx++; saveDraft(); render();
}
function start(){ S.screen='test'; S.idx=Math.min(S.idx,DATA.questions.length-1); render(); window.scrollTo(0,0); }
function goHome(){ S.screen='home'; render(); window.scrollTo(0,0); }

/* ============ 计算与报告 ============ */
function compute(){
  const scored = DATA.questions.filter(q=>!q.validity);
  const gilt = DATA.questions.filter(q=>q.validity);
  const raw = {}; DATA.dims.forEach(d=>raw[d.key]=0);
  scored.forEach(q=>{ const t=S.answers[q.id]||3; raw[q.group]+= q.reverse ? 6-t : t; });
  const scores = {}; DATA.dims.forEach(d=>scores[d.key]=Math.round((raw[d.key]-8)/32*100));
  const gsum = gilt.reduce((a,q)=>a+(S.answers[q.id]||3),0);
  const giltScore = Math.round((gsum-4)/16*100);
  const z={}; DATA.dims.forEach(d=>z[d.key]=(scores[d.key]-50)/50);
  const sims = DATA.personas.map(p=>{
    let s=0; DATA.dims.forEach(d=>{ const diff=z[d.key]-p.vector[d.key]; s+=diff*diff; });
    return { p, sim: 1/(1+Math.sqrt(s)) };
  }).sort((a,b)=>b.sim-a.sim);
  const total = sims.reduce((a,x)=>a+x.sim,0);
  sims.forEach(x=>x.pct=Math.round(x.sim/total*100));
  const concentration = Math.round(DATA.dims.reduce((a,d)=>a+scores[d.key],0)/4);
  return { scores, giltScore, sims, concentration, date:new Date().toLocaleString('zh-CN',{hour12:false}) };
}
function finish(){ S.screen='loading'; render(); window.scrollTo(0,0); }
function loading(){
  const steps=['正在校正 '+DATA.questions.filter(q=>q.reverse).length+' 道反向题','正在计算 4 个独立维度','正在比对 6 型结果','正在计算美化倾向','正在整理报告文字'];
  return header()+'<div class="loading"><div class="ring"></div><p class="eyebrow">Calculating</p><ul id="lst">'+steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div>';
}
function runLoading(){
  const li=document.querySelectorAll('#lst li'); let i=0;
  const t=setInterval(()=>{ if(li[i]) li[i].classList.add('done'); i++; if(i>=li.length){ clearInterval(t); setTimeout(()=>{ S.report=compute(); S.screen='report'; pushHistory({date:S.report.date,scores:S.report.scores,persona:S.report.sims[0].p.id,concentration:S.report.concentration,gilt:S.report.giltScore}); storageRemove(K.draft); render(); window.scrollTo(0,0); },420); } },260);
}
function dimLevel(d,s){
  s=Number(s)||0;
  const k=s>=62?'high':(s>=38?'mid':'low');
  return { key:k, label:k==='high'?'偏高':(k==='mid'?'中等':'偏低'), text:(d&&d.levels&&d.levels[k])||'' };
}
function dimReadText(d,s){
  const l=dimLevel(d,s);
  return l.text ? l.label+'：'+l.text : '';
}
function combo(r){
  const C=DATA.combos||{}, dims=DATA.dims||[];
  const p=r&&r.sims&&r.sims[0]&&r.sims[0].p;
  if(!p||!dims.length) return '';
  const arr=dims.map(d=>({d:d,s:Number(r.scores[d.key])||0})).sort((a,b)=>b.s-a.s);
  const top=arr[0], low=arr[arr.length-1];
  const fill=x=>{
    const s=String(x||'')
      .replace(/\{persona\}/g,p.name)
      .replace(/\{line\}/g,p.line)
      .replace(/\{topName\}/g,top.d.name)
      .replace(/\{topScore\}/g,top.s)
      .replace(/\{lowName\}/g,low.d.name)
      .replace(/\{lowScore\}/g,low.s);
    return s.indexOf('{lowNote}')>=0 ? s.replace(/\{lowNote\}/g,fill(C.lowNote||'')) : s;
  };
  if(top.s<38 && C.lowAll) return fill(C.lowAll);
  if(low.s>=62 && C.highAll) return fill(C.highAll);
  if(top.s-low.s<8 && C.flat) return fill(C.flat);
  return fill(C[top.d.key]||C.flat||'');
}
function report(r){
  const p=r.sims[0].p, dims=DATA.dims, cb=combo(r);
  const bars=dims.map(d=>{ const lv=dimLevel(d,r.scores[d.key]); return '<div class="barrow"><div class="t"><span>'+esc(d.name)+' · '+esc(d.en.split(' ')[0])+'</span><b>'+r.scores[d.key]+'</b></div><div class="track"><i style="width:'+r.scores[d.key]+'%"></i></div><div class="sub">'+esc(d.short)+'</div>'+(lv.text?'<div class="read"><span>'+esc(lv.label)+'</span>'+esc(lv.text)+'</div>':'')+'</div>'; }).join('');
  const match=r.sims.map((x,i)=>'<div class="m"><div class="t"><span>'+(i===0?'◆ ':'')+esc(x.p.name)+' <span style="color:var(--ink3)">'+esc(x.p.code)+'</span></span><b>'+x.pct+'%</b></div><div class="track"><i style="width:'+x.pct+'%;'+(i===0?'background:var(--gold)':'')+'"></i></div></div>').join('');
  const gilt=r.giltScore>=70?'<div class="gilt"><b style="color:var(--violet)">美化倾向偏高（'+r.giltScore+'）</b><br>像「我从来没……」「我从不曾……」这类题，你答得都很肯定。这不一定是刻意掩饰，更可能是此刻你更愿意按理想中的自己作答。读报告时可以留一点余量，不必把每个数字都当结论。</div>':'<div class="gilt">美化倾向 '+r.giltScore+' · 作答里没看到明显的美化痕迹。</div>';
  const giltTop=r.giltScore>=70?'<p class="note" style="border-left-color:var(--violet);margin-top:18px"><b style="color:var(--violet)">作答提示：美化倾向偏高（'+r.giltScore+'）</b><br>下面的结果和分数请留一点余量看，不必当成定论。</p>':'';
  return header()+'<div class="report">'+
   '<div class="rhero"><div class="lbl">照见实验室 / ZHAOJIAN LAB · 四维均分</div><div class="big">'+r.concentration+'<small>/100</small></div>'+
   '<p class="cap">这个数字是四个维度分数的平均值，只用来一眼看个大概。研究上一般不主张把几个维度加成一个「暗黑总分」，真正有信息量的是下面四个维度分别的分数。<br><span style="font-size:13px;color:var(--ink3)">0–100 是本测试内部计分，不是人群百分位；下面与各型的百分比是相对接近度，不是概率。</span></p></div>'+
   giltTop+
   '<div class="bars"><h3>四维图谱</h3>'+bars+'</div>'+
   '<div class="persona"><div class="code">'+esc(p.code)+' · 最接近的一型</div>'+
     '<h2>'+esc(p.name)+'</h2><div class="line">'+esc(p.line)+'</div>'+
     '<div class="phil">'+esc(p.philosophy)+'</div>'+
     '<div style="font-size:13px;color:var(--ink3);letter-spacing:.08em;margin-bottom:10px">几句实在话</div><div class="quotes">'+p.quotes.map(q=>'<p>'+esc(q)+'</p>').join('')+'</div>'+
     '<div style="font-size:13px;color:var(--ink3);letter-spacing:.08em">底色 · '+esc(p.dominant)+'</div></div>'+
   (cb?'<div class="combo"><h3>你的组合画像</h3><p>'+esc(cb)+'</p></div>':'')+
   '<div class="advice"><h3>给你的三条自省</h3><ol>'+p.advice.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol></div>'+
   '<div class="match" style="margin-top:38px"><h3>与全部 6 型的接近度</h3><p style="font-size:13px;color:var(--ink3);margin:-6px 0 18px">百分比是相对接近度，不是概率。</p>'+match+'</div>'+
   gilt+
   '<div class="actions"><button type="button" class="btn primary" data-action="open-poster">查看结果长图</button><button type="button" class="btn ghost" data-action="open-card">查看分享短卡</button><button type="button" class="btn ghost" data-action="show-summary">复制摘要</button><button type="button" class="btn ghost" data-action="retake">再测一次</button><button type="button" class="btn ghost" data-action="go-home">返回首页</button></div>'+
   '<p class="note" style="margin-top:34px">'+esc(DATA.meta.disclaimer)+'</p>'+
   '<p class="note">报告于 '+esc(r.date)+' 生成，仅保存在本机。类型是对当下作答模式的描述，不是固定人格；同一个人在不同阶段，可能落在不同类型。</p>'+
  '</div>';
}
function retake(){ S.answers={}; S.idx=0; S.report=null; storageRemove(K.draft); S.screen='test'; render(); window.scrollTo(0,0); }
function showSummaryModal(text){
  closePoster(); closeModal();
  $('#modal').innerHTML = '<div class="mask"><div class="modal psum-modal"><button type="button" class="x" data-action="close-modal" aria-label="关闭">×</button>'
    + '<h2>复制摘要</h2><p class="desc">浏览器未允许自动复制，请长按或拖动选中下方文字后手动复制。</p>'
    + '<div class="psum" id="summaryText" tabindex="0"></div>'
    + '<div class="pbtns" style="margin-top:14px"><button type="button" class="btn ghost" data-action="close-modal" style="flex:1">关闭</button></div>'
    + '</div></div>';
  const box = document.getElementById('summaryText');
  if (box) box.textContent = text;
}
window.__copySummary = function(txt){
  function fallback(){
    try{
      const ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly',''); ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      if (ta.setSelectionRange) { try { ta.setSelectionRange(0, txt.length); } catch (e) {} }
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) { toast('摘要已复制'); return true; }
    }catch(e){}
    return false;
  }
  function manual(){ showSummaryModal(txt); }
  try{
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(txt).then(function(){ toast('摘要已复制'); }, function(){ if (!fallback()) manual(); });
      return;
    }
  }catch(e){}
  if (!fallback()) manual();
};
function copyResult(){
  const r = S.report; if (!r) return;
  const p = r.sims[0].p;
  const txt = '测测你的暗黑人格 · ' + p.name + ' (' + p.code + ')\n四维均分 ' + r.concentration + '/100（本测试内部计分，非人群百分位）\n'
    + DATA.dims.map(d => d.name + ' ' + r.scores[d.key]).join(' · ') + '\n' + p.line
    + (r.giltScore >= 70 ? '\n作答提示：美化倾向偏高（' + r.giltScore + '），结果请留一点余量看。' : '');
  if (typeof window.__copySummary === 'function') { window.__copySummary(txt); }
}

/* ============ 弹窗 ============ */
function showHistory(){
  const h=history();
  const clearBtn=h.length?'<button type="button" class="btn ghost sm" data-action="ask-clear-history">清空</button>':'';
  const body=h.length?h.map((x,i)=>{ const p=DATA.personas.find(y=>y.id===x.persona)||DATA.personas[0]; return '<div class="item" data-action="view-history" data-index="'+i+'"><div class="d">'+esc(x.date)+' · 四维均分 '+x.concentration+'</div><div class="n">'+esc(p.name)+'</div></div>'; }).join(''):'<p style="color:var(--ink3);font-size:13px;text-align:center;padding:20px 0">还没有测试记录</p>';
  $('#modal').innerHTML='<div class="mask"><div class="modal hist"><button class="x" type="button" data-action="close-modal" aria-label="关闭">×</button><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px"><h2 style="margin:0">历史测试</h2>'+clearBtn+'</div><p class="desc">记录只保存在本机，最多 50 条。</p>'+body+'</div></div>';
}
function askClearHistory(){
  $('#modal').innerHTML='<div class="mask"><div class="modal"><button type="button" class="x" data-action="close-modal" aria-label="关闭">×</button><h2>清空历史记录</h2><p class="desc">会删除本机保存的全部测试记录，无法恢复。</p><div class="pbtns" style="margin-top:8px"><button type="button" class="btn ghost" data-action="close-modal">取消</button><button type="button" class="btn primary" data-action="confirm-clear-history">确认清空</button></div></div></div>';
}
function clearHistory(){ HISTORY=[]; storageRemove(K.history); closeModal(); toast('历史记录已清空'); }
function viewHistory(i){
  const x=history()[i]; if(!x)return;
  const r={scores:x.scores,giltScore:x.gilt||0,concentration:x.concentration,date:x.date,sims:[]};
  const z={}; DATA.dims.forEach(d=>z[d.key]=(x.scores[d.key]-50)/50);
  const sims=DATA.personas.map(p=>{let s=0;DATA.dims.forEach(d=>{const df=z[d.key]-p.vector[d.key];s+=df*df;});return{p,sim:1/(1+Math.sqrt(s))};}).sort((a,b)=>b.sim-a.sim);
  const tot=sims.reduce((a,v)=>a+v.sim,0); sims.forEach(v=>v.pct=Math.round(v.sim/tot*100)); r.sims=sims;
  const main=DATA.personas.find(p=>p.id===x.persona); if(main&&sims[0].p.id!==main.id){ const idx=sims.findIndex(v=>v.p.id===main.id); if(idx>0){ const m=sims.splice(idx,1)[0]; sims.unshift(m); } }
  closeModal(); S.report=r; S.screen='report'; render(); window.scrollTo(0,0);
}

/* ============ 渲染 ============ */
function render(){
  let html='';
  if(S.screen==='home') html=home();
  else if(S.screen==='test') html=quiz();
  else if(S.screen==='loading') html=loading();
  else if(S.screen==='report') html=report(S.report);
  $('#app').innerHTML=html;
  if(S.screen==='loading') runLoading();
}
function qa(q,a){ return '<div class="qa" data-action="toggle-qa" role="button" tabindex="0"><h4>'+esc(q)+'</h4><p>'+esc(a)+'</p></div>'; }

/* POSTER_JS_V1_START */
/* ================= 结果长图 · 通用绘制 / 弹窗 / 微信兼容 =================
   依赖（由各套内容片段提供）：paintPoster(ctx,r) -> 总高度、
   pName(r)；全局 S.report 为结果对象。
   #8A6A3E 由注入脚本替换为该套强调色。 */
const PC = {
  bg:"#F4F3EF", card:"#FBFAF6", ink:"#15171A", ink2:"#4C4E53",
  ink3:"#8C8B83", line:"#D7D4CA", line2:"#EAE8E1", accent:"#8A6A3E"
};
const F_SANS = '"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif';
async function ensureQuizFont(){
  try{
    if(document.fonts && document.fonts.load){
      const sample='照见实验室暗黑人格0123456789ABCDEFG';
      await Promise.all(['400 16px "Noto Sans SC"','600 16px "Noto Sans SC"','700 16px "Noto Sans SC"'].map(f=>document.fonts.load(f,sample)));
    }
    if(document.fonts && document.fonts.ready){ await document.fonts.ready; }
  }catch(e){}
}
const F_MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const PW = 760, PAD = 56, PRIGHT = PW - PAD, PCW = PW - PAD * 2;
const pf = (s,w,mono)=> (w||400) + ' ' + s + 'px ' + (mono?F_MONO:F_SANS);

function pWrap(ctx, text, maxW){
  const out=[]; let line='';
  const NO_START='，。、；：？！）」』】》”’…—·%,.;:?!)]}';
  const NO_END='（「『【《“‘([{';
  for(const ch of String(text==null?'':text)){
    if(ch==='\n'){ out.push(line); line=''; continue; }
    const t=line+ch;
    if(ctx.measureText(t).width>maxW && line){
      if(NO_START.indexOf(ch)>=0){ line=t; continue; }
      const last=line.charAt(line.length-1);
      if(NO_END.indexOf(last)>=0 && line.length>1){ out.push(line.slice(0,-1)); line=last+ch; }
      else { out.push(line); line=ch; }
    } else line=t;
  }
  if(line) out.push(line);
  return out;
}
function pPara(ctx, text, x, y, maxW, size, lh, color, weight){
  ctx.font=pf(size,weight); ctx.fillStyle=color||PC.ink;
  ctx.textBaseline='top'; ctx.textAlign='left';
  pWrap(ctx,text,maxW).forEach(l=>{ ctx.fillText(l,x,y); y+=lh; });
  return y;
}
function pHead(ctx, num, title, y){
  ctx.strokeStyle=PC.ink; ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(PAD,y); ctx.lineTo(PRIGHT,y); ctx.stroke();
  ctx.textBaseline='top'; ctx.textAlign='left';
  ctx.font=pf(11,400,true); ctx.fillStyle=PC.accent; ctx.fillText(num,PAD,y+13);
  ctx.font=pf(16,600); ctx.fillStyle=PC.ink; ctx.fillText(title,PAD+32,y+8);
  return y+46;
}
function pBar(ctx, label, val, x, y, w, color, sub, quote){
  ctx.textBaseline='top'; ctx.textAlign='left';
  ctx.font=pf(15,600); ctx.fillStyle=PC.ink; ctx.fillText(label,x,y);
  ctx.textAlign='right'; ctx.font=pf(14.5,600,true); ctx.fillStyle=PC.accent;
  ctx.fillText(String(val),x+w,y); ctx.textAlign='left';
  let ny=y+27;
  ctx.fillStyle=PC.line2; ctx.fillRect(x,ny,w,10);
  ctx.fillStyle=color||PC.accent;
  ctx.fillRect(x,ny,w*Math.max(0,Math.min(100,Number(val)||0))/100,10);
  ny+=24;
  if(quote){
    ctx.font=pf(16.5,600);
    const qh=Math.max(24,pWrap(ctx,quote,w-16).length*26-4);
    ctx.fillStyle=PC.accent; ctx.fillRect(x,ny+3,4,qh);
    ny=pPara(ctx,quote,x+16,ny,w-16,16.5,26,PC.ink,600)+8;
  }
  if(sub){ ny=pPara(ctx,sub,x,ny,w,12.5,21,PC.ink2); }
  return ny+18;
}
function pLine(ctx,y){ ctx.strokeStyle=PC.line; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(PAD,y); ctx.lineTo(PRIGHT,y); ctx.stroke(); }
function pFooter(ctx,y,subtitle){
  y += 44;
  ctx.textBaseline = 'top'; ctx.textAlign = 'left';
  ctx.font = pf(21,600); ctx.fillStyle = PC.ink; ctx.fillText("照见实验室",PAD,y+6);
  ctx.font = pf(9.5,400,true); ctx.fillStyle = PC.ink3;
  ctx.fillText("ZHAOJIAN LAB  ·  " + subtitle,PAD,y+40);
  ctx.font = pf(11,400); ctx.fillStyle = PC.ink2;
  ctx.fillText("结果长图 · 可保存后回看",PAD,y+66);
  ctx.font = pf(11.5,500); ctx.fillStyle = PC.accent;
  ctx.fillText("小红书搜「照见实验室」做同款测试 →",PAD,y+96);
  return y + 190;
}
function pPosterCanvas(painter,r){
  const scratch=document.createElement("canvas").getContext("2d");
  const h=Math.ceil(painter(scratch,r));
  const cv=document.createElement("canvas"), ratio=2;
  cv.width=PW*ratio; cv.height=Math.round(h*ratio);
  const ctx=cv.getContext("2d"); ctx.scale(ratio,ratio);
  ctx.fillStyle=PC.bg; ctx.fillRect(0,0,PW,h);
  painter(ctx,r);
  return cv;
}
function pBlob(cv){ return new Promise(res=>{ if(cv.toBlob) cv.toBlob(b=>res(b),"image/png"); else res(null); }); }

let POSTER = null;
function closePoster(){
  const m = document.getElementById('pmask'); if (m && m.parentNode) m.parentNode.removeChild(m);
  if (POSTER && POSTER.url && URL.revokeObjectURL) { if (window.URL && typeof URL.revokeObjectURL === 'function') { try { URL.revokeObjectURL(POSTER.url); } catch (e) {} } }
  POSTER = null;
}
function showPoster(p, isCard){
  const old = document.getElementById('pmask'); if (old && old.parentNode) old.parentNode.removeChild(old);
  const label = isCard ? '分享短卡' : '结果长图';
  const saveLabel = window.xhs ? '保存到相册' : '保存图片';
  const shareLabel = window.xhs ? '分享小工具' : '分享给朋友';
  const guide = isCard
    ? (window.xhs ? '3:4 分享短卡，点「保存到相册」保存，或点「分享小工具」。' : '3:4 分享短卡，适合发笔记封面；点「保存图片」保存。')
    : (window.xhs ? '长图较长，可上下滑动查看；点「保存到相册」保存。' : '长图较长，可上下滑动查看；点「保存图片」保存。');
  const mask = document.createElement('div'); mask.className = 'pmask'; mask.id = 'pmask';
  mask.innerHTML = '<div class="pbox" role="dialog" aria-modal="true" aria-label="' + label + '">'
    + '<div class="pscroll" style="' + (isCard ? 'background:#0E0E12;padding:12px;' : '') + '"><img src="' + p.url + '" alt="' + label + '" style="' + (isCard ? 'width:100%;max-width:354px;margin:0 auto;height:auto;display:block;' : '') + '"></div>'
    + '<div class="pfoot"><p class="ph">' + guide + '</p>'
    + '<div class="pbtns">'
    + '<button type="button" class="btn pbtn" id="psave" data-action="save-poster">' + saveLabel + '</button>'
    + '<button type="button" class="btn pbtn ghost" id="pshare" data-action="share-poster">' + shareLabel + '</button>'
    + '<button type="button" class="btn pbtn ghost" id="pclose" data-action="close-poster">关闭</button>'
    + '</div><p class="pstat" id="pstat"></p></div></div>';
  document.body.appendChild(mask);
}
async function savePoster(){
  const stat = document.getElementById('pstat');
  if (!POSTER || !POSTER.canvas) { if (stat) stat.textContent = '结果图尚未准备好，请重新打开。'; return; }
  const newMini = await getMiniToolForClient(9560, ['saveMediaToPhotosAlbum', 'writeTempFile']);
  const oldMini = newMini ? null : await getMiniToolForClient(9420, ['saveImageToPhotosAlbum']);
  const miniTool = newMini || oldMini;
  if (!miniTool) { try { const a = document.createElement('a'); a.href = POSTER.url; a.download = POSTER.name || '照见实验室-结果.png'; document.body.appendChild(a); a.click(); document.body.removeChild(a); if (stat) stat.textContent = '已开始下载；如未自动保存，请检查浏览器权限后重试。'; } catch (e) { if (stat) stat.textContent = '保存失败，请检查浏览器权限后重试。'; } return; }
  const btn = document.getElementById('psave');
  if (btn) { btn.disabled = true; btn.textContent = '正在保存…'; }
  if (stat) stat.textContent = '';
  try {
    const dataUrl = POSTER.canvas.toDataURL('image/png');
    let filePath = dataUrl;
    if (typeof miniTool.writeTempFile === 'function') {
      try { const temp = await miniTool.writeTempFile({ data:dataUrl }); if (temp && temp.filePath) filePath = temp.filePath; } catch (e) {}
    }
    if (newMini) {
      const res = await newMini.saveMediaToPhotosAlbum({ items:[{ type:'image', filePath:filePath }] });
      const one = res && res.results && res.results[0];
      if (one && one.errCode !== 0) {
        const itemErr = new Error(one.errMsg || 'saveMediaToPhotosAlbum:fail');
        itemErr.errCode = one.errCode; itemErr.errMsg = one.errMsg || '';
        throw itemErr;
      }
    } else {
      await oldMini.saveImageToPhotosAlbum({ filePath:filePath });
    }
    if (stat) stat.textContent = '已保存到相册。';
  } catch (err) {
    const raw = String((err && (err.errMsg || err.message)) || '');
    const code = err && err.errCode;
    if (raw.indexOf('未向平台申请') >= 0 || raw.indexOf('申请此能力') >= 0 || code === 10003) {
      if (stat) stat.textContent = '保存失败：当前小工具还没开通相册权限，请在发布配置中勾选「保存图片到相册」并提交更新后再试。';
    } else if (code === 20001) {
      if (stat) stat.textContent = '保存失败：你还没有允许访问相册，请在系统设置中开启相册权限后重试。';
    } else {
      if (stat) stat.textContent = '保存失败，请检查相册权限后重试。';
    }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = window.xhs ? '保存到相册' : '保存图片'; }
  }
}
async function sharePoster(){
  const stat = document.getElementById('pstat');
  const miniTool = await getMiniToolForClient(9530, ['share']);
  if (!miniTool) { if (navigator.share) { try { await navigator.share({ title:'测测你的暗黑人格', text:'照见实验室 · 暗黑人格测试', url:location.href }); if (stat) stat.textContent = '已打开系统分享。'; } catch (e) { if (stat) stat.textContent = '分享未完成，可保存结果图后手动分享。'; } } else if (stat) stat.textContent = '当前浏览器不支持直接分享，可保存结果图后发笔记。'; return; }
  const btn = document.getElementById('pshare');
  if (btn) { btn.disabled = true; btn.textContent = '正在唤起…'; }
  try {
    await miniTool.share({ type:'card' });
    if (stat) stat.textContent = '已打开分享面板。';
  } catch (err) {
    if (stat) stat.textContent = '分享未完成，可保存结果图后手动分享。';
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = window.xhs ? '分享小工具' : '分享给朋友'; }
  }
}
async function openPoster(btn){
  const r = S.report; if (!r) return;
  const prev = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.textContent = '正在生成长图…'; }
  let ok = false;
  try {
    const cv = pPosterCanvas(paintPoster, r);
    if (!cv) throw new Error('canvas');
    const blob = await pBlob(cv);
    if (!blob) throw new Error('blob');
    if (POSTER && POSTER.url && typeof URL.revokeObjectURL === 'function') { try { URL.revokeObjectURL(POSTER.url); } catch (e) {} }
    POSTER = { url:URL.createObjectURL(blob), name:pName(r), canvas:cv };
    showPoster(POSTER);
    ok = true;
  } catch (e) { ok = false; }
  if (btn) {
    btn.disabled = false;
    if (ok) btn.innerHTML = prev;
    else { btn.textContent = '生成失败，请重试'; setTimeout(function(){ btn.innerHTML = prev; }, 1600); }
  }
}

/* ================= 暗黑人格 · 结果长图内容 ================= */
function pName(r){
  return "照见实验室-" + String(r.sims[0].p.name).replace(/[\\/:*?"<>|\s]/g,"") + "-暗黑人格.png";
}
function paintPoster(ctx,r){
  const p=r.sims[0].p, dims=DATA.dims, cb=combo(r);
  ctx.textBaseline='top'; ctx.textAlign='left';
  let y=54;
  ctx.font=pf(11,400,true); ctx.fillStyle=PC.ink3;
  ctx.fillText("照见实验室 / ZHAOJIAN LAB",PAD,y);
  ctx.textAlign='right'; ctx.fillText("DARK PERSONALITY · REPORT",PRIGHT,y); ctx.textAlign='left';
  pLine(ctx,y+24); y+=52;
  ctx.font=pf(11,400,true); ctx.fillStyle=PC.accent;
  ctx.fillText("RESULT  ·  "+r.date+"  ·  36 题  ·  4 维  ·  6 型",PAD,y);
  y+=30;
  y=pPara(ctx,p.name,PAD,y,PCW,44,56,PC.ink,600);
  ctx.font=pf(14,400,true); ctx.fillStyle=PC.accent;
  ctx.fillText(p.code+"  ·  最接近的一型",PAD,y+2); y+=40;
  y=pPara(ctx,"四维均分 "+r.concentration+" / 100（本测试内部计分，非人群百分位）。这个数字只是四个维度分数的平均，真正有信息量的是下面四个维度分别的分数。",PAD,y,PCW,15,26,PC.ink2)+16;
  if(r.giltScore>=70){ y=pPara(ctx,"作答提示：美化倾向偏高（"+r.giltScore+"），结果请留一点余量看。",PAD,y,PCW,13.5,21,PC.accent)+14; }
  y=pPara(ctx,p.line,PAD,y,PCW,18,30,PC.ink)+22;

  y+=24; y=pHead(ctx,"01","四维图谱",y);
  dims.forEach(d=>{ const rd=dimReadText(d,r.scores[d.key]); y=pBar(ctx,d.name+" · "+d.en.split(' ')[0],r.scores[d.key],PAD,y,PCW,null,rd,d.short); });

  y+=18; y=pHead(ctx,"02","这一型在说什么",y);
  y=pPara(ctx,p.philosophy,PAD,y,PCW,14.5,26,PC.ink2)+22;
  ctx.font=pf(13,400,true); ctx.fillStyle=PC.accent; ctx.fillText("几句实在话",PAD,y); y+=28;
  (p.quotes||[]).forEach(q=>{ y=pPara(ctx,"— "+q,PAD,y,PCW,14.5,25,PC.ink)+10; });
  y+=16;
  ctx.font=pf(13,400,true); ctx.fillStyle=PC.accent; ctx.fillText("三条自省",PAD,y); y+=28;
  (p.advice||[]).forEach((a,i)=>{ y=pPara(ctx,(i+1)+". "+a,PAD,y,PCW,14.5,25,PC.ink)+10; });

  if(cb){ y+=16; y=pHead(ctx,"03","你的组合画像",y); y=pPara(ctx,cb,PAD,y,PCW,15,26,PC.ink2)+10; }

  y+=16; y=pHead(ctx,cb?"04":"03","与全部 6 型的接近度",y);
  r.sims.forEach(x=>{ y=pBar(ctx,x.p.name,x.pct,PAD,y,PCW,x.p===p?PC.accent:PC.ink3,null); });

  y+=16; y=pHead(ctx,cb?"05":"04","美化倾向",y);
  y=pPara(ctx, r.giltScore>=70
    ? "美化倾向偏高（"+r.giltScore+"）。像「我从来没……」这类题你答得都很肯定，未必是刻意掩饰，更可能是此刻更愿意按理想中的自己作答。读报告时留一点余量，不必把每个数字都当结论。"
    : "美化倾向 "+r.giltScore+" · 作答里没看到明显的美化痕迹。", PAD,y,PCW,14.5,26,PC.ink2)+20;

  ctx.font=pf(12,400); ctx.fillStyle=PC.ink3;
  y=pPara(ctx,DATA.meta.disclaimer,PAD,y,PCW,12,21,PC.ink3)+16;
  y=pPara(ctx,"报告于 "+r.date+" 生成，仅保存在本机。类型是对当下作答模式的描述，不是固定人格。",PAD,y,PCW,12,21,PC.ink3);
  return pFooter(ctx,y,"DARK PERSONALITY");
}
function pCardName(r){
  return "照见实验室-" + String(r.sims[0].p.name).replace(/[\\/:*?"<>|\s]/g,"") + "-分享短卡.png";
}
function paintCard(ctx,r){
  const W=540,H=720,P=44,CW=W-P*2;
  ctx.fillStyle='#0E0E12'; ctx.fillRect(0,0,W,H);
  const g=ctx.createRadialGradient(W*0.82,0,10,W*0.82,0,W*0.95);
  g.addColorStop(0,'rgba(211,177,132,.20)'); g.addColorStop(1,'rgba(211,177,132,0)');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,320);
  ctx.textBaseline='top'; ctx.textAlign='left';
  ctx.font=pf(10,600,true); ctx.fillStyle='#8A7355'; ctx.fillText('照见实验室 / ZHAOJIAN LAB',P,40);
  ctx.textAlign='right'; ctx.fillStyle='#6F6A78'; ctx.fillText('DARK PERSONALITY · 3:4',W-P,40); ctx.textAlign='left';
  ctx.strokeStyle='#2A2A36'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(P,64); ctx.lineTo(W-P,64); ctx.stroke();
  const p=r.sims[0].p;
  ctx.font=pf(11,600,true); ctx.fillStyle='#D3B184'; ctx.fillText(p.code+' · 最接近的一型',P,92);
  ctx.font=pf(60,600); ctx.fillStyle='#F0EAE3'; ctx.fillText(p.name,P,114);
  let y=pPara(ctx,p.line,P,194,CW,17,28,'#A9A3AD');
  y=Math.max(y+18,252);
  DATA.dims.forEach(d=>{
    ctx.font=pf(12,600); ctx.fillStyle='#F0EAE3'; ctx.fillText(d.name+' · '+d.en.split(' ')[0],P,y);
    ctx.textAlign='right'; ctx.font=pf(13,600,true); ctx.fillStyle='#D3B184'; ctx.fillText(String(r.scores[d.key]),W-P,y); ctx.textAlign='left';
    ctx.fillStyle='#22222D'; ctx.fillRect(P,y+22,CW,5);
    ctx.fillStyle='#D3B184'; ctx.fillRect(P,y+22,CW*Math.max(0,Math.min(100,Number(r.scores[d.key])||0))/100,5);
    y+=48;
  });
  y+=6;
  ctx.strokeStyle='#2A2A36'; ctx.beginPath(); ctx.moveTo(P,y); ctx.lineTo(W-P,y); ctx.stroke();
  y+=18;
  ctx.font=pf(10,600,true); ctx.fillStyle='#8A7355'; ctx.fillText('一句实在话',P,y); y+=24;
  y=pPara(ctx,(p.quotes&&p.quotes[0])||p.line,P,y,CW,14,24,'#F0EAE3');
  ctx.strokeStyle='#2A2A36'; ctx.beginPath(); ctx.moveTo(P,H-68); ctx.lineTo(W-P,H-68); ctx.stroke();
  ctx.font=pf(10.5,500); ctx.fillStyle='#A9A3AD'; ctx.fillText('小红书搜「照见实验室」做同款测试 →',P,H-46);
  ctx.textAlign='right'; ctx.font=pf(9.5,400,true); ctx.fillStyle='#6F6A78'; ctx.fillText('36 题 · 4 维 · 6 型',W-P,H-46);
  return H;
}
function pCardCanvas(r){
  const W=540,H=720,ratio=2;
  const cv=document.createElement('canvas'); cv.width=W*ratio; cv.height=H*ratio;
  const ctx=cv.getContext('2d'); ctx.scale(ratio,ratio);
  paintCard(ctx,r);
  return cv;
}
async function openCard(btn){
  const r=S.report; if(!r) return;
  const prev=btn?btn.innerHTML:'';
  if(btn){btn.disabled=true;btn.textContent='正在生成短卡…';}
  let ok=false;
  try{
    await ensureQuizFont();
    const cv=pCardCanvas(r);
    const blob=await pBlob(cv);
    if(!blob) throw new Error('blob');
    if(POSTER && POSTER.url && typeof URL.revokeObjectURL==='function'){try{URL.revokeObjectURL(POSTER.url);}catch(e){}}
    POSTER={url:URL.createObjectURL(blob),name:pCardName(r),canvas:cv,kind:'card'};
    showPoster(POSTER,true);
    ok=true;
  }catch(e){ok=false;}
  if(btn){
    btn.disabled=false;
    if(ok)btn.innerHTML=prev;
    else{btn.textContent='生成失败，请重试';setTimeout(function(){btn.innerHTML=prev;},1600);}
  }
}

/* POSTER_JS_V1_END */

/* ============ 启动与事件委托 ============ */
async function applyWindowInsets(){
  try {
    const miniTool = await getMiniToolForClient(9490, ['getWindowInfo']);
    if (!miniTool) return;
    const info = await miniTool.getWindowInfo();
    const safe = (info && info.safeArea) || {};
    const safeTop = (typeof safe.top === 'number' && safe.top > 0) ? safe.top : 0;
    const menu = (info && info.menuButtons) || {};
    function visible(r){ return !!(r && r.width > 0 && r.height > 0); }
    const capsule = visible(menu.capsule) ? menu.capsule : null;
    let pad = safeTop;
    if (capsule) {
      // 胶囊在右上角：页头与状态栏同高起排，品牌在左，右侧为胶囊留出空间
      if (typeof capsule.left === 'number' && typeof info.windowWidth === 'number' && info.windowWidth > capsule.left) {
        document.documentElement.style.setProperty('--capsule-right', Math.ceil(info.windowWidth - capsule.left + 8) + 'px');
      }
    } else {
      // 旧容器的独立按钮可能占左右两侧：页头内容整体下移到按钮下方
      [menu.back, menu.me, menu.share].filter(visible).forEach(function(r){ if (r.bottom > pad) pad = r.bottom; });
      if (pad > safeTop) pad += 8;
    }
    document.documentElement.style.setProperty('--safe-top', Math.round(pad) + 'px');
  } catch (e) {}
}

document.addEventListener('click', function(e){
  const target = e.target;
  if (!target || !target.closest) return;
  if (target.classList && target.classList.contains('mask')) { closeModal(); return; }
  if (target.classList && target.classList.contains('pmask')) { closePoster(); return; }
  const el = target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  if (action === 'show-history') showHistory();
  else if (action === 'start') start();
  else if (action === 'pick') pick(Number(el.getAttribute('data-value')));
  else if (action === 'prev') prev();
  else if (action === 'next') next();
  else if (action === 'toggle-qa') el.classList.toggle('open');
  else if (action === 'open-poster') openPoster(el);
  else if (action === 'open-card') openCard(el);
  else if (action === 'retake') retake();
  else if (action === 'go-home') goHome();
  else if (action === 'show-summary') copyResult();
  else if (action === 'view-history') viewHistory(Number(el.getAttribute('data-index')));
  else if (action === 'ask-clear-history') askClearHistory();
  else if (action === 'confirm-clear-history') clearHistory();
  else if (action === 'close-modal') closeModal();
  else if (action === 'close-poster') closePoster();
  else if (action === 'save-poster') savePoster();
  else if (action === 'share-poster') sharePoster();
});
document.addEventListener('keydown', function(e){
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const target = e.target;
  if (!target || !target.closest) return;
  const qa = target.closest('[data-action="toggle-qa"]');
  if (qa) { e.preventDefault(); qa.classList.toggle('open'); }
});

(async function(){
  if (!DATA) {
    $('#app').innerHTML = '<div class="boot"><h1>题目加载失败</h1><p>请刷新页面后重试。</p></div>';
    return;
  }
  if (supportsFlexGap()) document.documentElement.classList.add('supports-flex-gap');
  await Promise.all([applyWindowInsets(), loadState()]);
  if (S.answers && Object.keys(S.answers).length) S.screen = 'test';
  render();
})();
