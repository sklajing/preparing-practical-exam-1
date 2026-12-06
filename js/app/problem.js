// Show a problem, and draw its flowchart with Mermaid.
'use strict';
let mmLoad=null,fcN=0;
/* ---------- problems ---------- */
function buildTabs(){
  const S=A.S,ps=A.setOf().problems;
  $('tabs').innerHTML=ps.map((p,i)=>{
    const st=A.probStat(i);const cls=st.solved?'ok':(st.tries?'bad':'');
    return '<button class="tab'+(i===S.cur?' on':'')+'" data-i="'+i+'"><span class="dot '+cls+'"></span>ข้อ '+(i+1)+'</button>';
  }).join('');
  $('tabs').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{saveCode();openProblem(+b.dataset.i);});
}
function sampleOf(p){return p.tests[0];}
function openProblem(i,first){
  const S=A.S,p=A.setOf().problems[i];
  S.cur=i;A.errLine=0;
  buildTabs();
  const sm=sampleOf(p);
  $('pbox').innerHTML=
    '<div class="chips"><span class="chip kind">'+A.KIND[p.kind]+'</span>'+(p.tags||[]).map(t=>'<span class="chip">'+esc(t)+'</span>').join('')+'<span class="chip">'+A.POINTS+' คะแนน</span></div>'+
    '<h2>ข้อ '+(i+1)+'. '+esc(p.title)+'</h2><div class="pbody">'+p.body+'</div>'+
    (p.flow?'<div class="flowbox" id="flowbox"><div class="flowcap">กำลังโหลด flowchart...</div></div><div class="flowcap">ทำตามชื่อตัวแปรและข้อความ output ใน flowchart ให้ตรงทุกตัวอักษร</div>':'')+
    '<div class="sample"><div><b>ตัวอย่าง Input</b><pre class="io">'+esc(sm.input)+'</pre></div><div><b>ตัวอย่าง Output</b><pre class="io">'+esc(sm.expected)+'</pre></div></div>';
  if(p.flow)renderFlow($('flowbox'),p.flow);
  $('code').value=S.probs[i].code;
  gutter();renderLast();renderHist();
  $('code').readOnly=!!S.finished;
}
function loadMermaid(){
  if(window.mermaid)return Promise.resolve();
  if(!mmLoad)mmLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js';s.onload=ok;s.onerror=()=>{mmLoad=null;no(new Error('load'));};document.head.appendChild(s);});
  return mmLoad;
}
async function renderFlow(el,src){
  try{
    await loadMermaid();
    window.mermaid.initialize({startOnLoad:false,theme:'neutral',securityLevel:'strict',flowchart:{htmlLabels:true,useMaxWidth:true,curve:'basis'}});
    const r=await window.mermaid.render('fc'+(++fcN),fixLabels(src));
    el.innerHTML=r.svg;
  }catch(e){
    el.innerHTML='<div class="flowcap">โหลดภาพ flowchart ไม่สำเร็จ (ต้องต่อเน็ต) ใช้โครงข้อความด้านล่างแทน</div><pre class="io">'+esc(textFlow(src))+'</pre>';
  }
}
function fixLabels(src){return src.replace(/"([^"]*)"/g,function(m,t){return '"'+t.replace(/<br\/>/g,'\u0001').replace(/</g,'#lt;').replace(/>/g,'#gt;').replace(/\u0001/g,'<br/>')+'"';});}
function textFlow(src){return src.replace(/<br\/>/g,' / ');}
