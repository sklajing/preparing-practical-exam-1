// Submit button: run all test cases and record the verdict (only correct / incorrect is shown).
'use strict';
/* ---------- run / submit ---------- */
function setBusy(b){A.busy=b;$('subBtn').disabled=b;}
async function doSubmit(){
  const S=A.S;
  if(A.busy||S.finished)return;
  saveCode();setBusy(true);A.errLine=0;
  const p=A.setOf().problems[S.cur];
  $('res').innerHTML='<div class="verdict warn">กำลังตรวจ...</div>';
  const rs=await A.runBatch($('code').value,p.tests.map(t=>t.input));
  setBusy(false);
  const tests=rs.map((r,i)=>{
    const ok=r.status==='ok'&&A.norm(r.output)===A.norm(p.tests[i].expected);
    return {ok,status:r.status==='ok'?(ok?'AC':'WA'):r.status,out:r.output,msg:r.message||'',line:r.line||0};
  });
  const passed=tests.filter(t=>t.ok).length,total=tests.length;
  let verdict='WA';
  if(passed===total)verdict='AC';
  else if(tests.some(t=>t.status==='CE'))verdict='CE';
  else if(tests.some(t=>t.status==='TLE'))verdict='TLE';
  else if(tests.some(t=>t.status==='RE'))verdict='RE';
  const rec={min:A.nowMin(),passed:verdict==='CE'?0:passed,total,verdict:verdict==='AC'?'AC':'NO'};
  const P=S.probs[S.cur];P.sub.push(rec);
  P.last={verdict:verdict==='AC'?'AC':'NO'};
  if(S.detail){ // practice mode: keep per-test details of the latest submission
    P.last.tests=tests.map((t,i)=>({status:t.status,input:p.tests[i].input,expected:p.tests[i].expected,out:String(t.out).slice(0,600),msg:t.msg,line:t.line}));
    const bad=tests.find(t=>t.line&&(t.status==='CE'||t.status==='RE'));
    A.errLine=bad?bad.line:0;
  }
  A.save();buildTabs();gutter();renderLast();renderHist();
}
function renderLast(){
  const S=A.S,L=S.probs[S.cur].last,el=$('res');
  if(!L){el.innerHTML='';return;}
  el.innerHTML=(L.verdict==='AC'?'<div class="verdict ok">✓ ถูกต้อง<small>ผ่านทุก test case</small></div>':'<div class="verdict bad">✗ ยังไม่ถูกต้อง<small>ตรวจโค้ดแล้วส่งใหม่ได้ (นับเป็นการส่งผิด)</small></div>')+(S.detail&&L.tests?detailHtml(L.tests):'');
}
/* practice mode: show every test case with input, expected output and our output */
const STATUS_TH={AC:'ผ่าน',WA:'ผลลัพธ์ไม่ตรง',CE:'Compile Error (โค้ดคอมไพล์ไม่ผ่าน)',RE:'Runtime Error (โปรแกรมพังตอนรัน)',TLE:'Time Limit Exceeded (ทำงานนานเกินไป / วนไม่จบ)'};
function lineDiff(exp,out){ // highlight the lines of our output that differ from the expected output
  const E=A.norm(exp).split('\n'),O=A.norm(out).split('\n'),n=Math.max(E.length,O.length);
  let eh='',oh='';
  for(let i=0;i<n;i++){
    const e=E[i],o=O[i],same=e!==undefined&&o!==undefined&&e===o;
    eh+='<span class="dl'+(same?'':' dx')+'">'+(e===undefined?'':esc(e))+'</span>';
    oh+='<span class="dl'+(same?'':' dx')+'">'+(o===undefined?'<i>(ไม่มีบรรทัดนี้)</i>':esc(o))+'</span>';
  }
  return {eh,oh};
}
function detailHtml(tests){
  if(tests.every(t=>t.status==='CE')){ // same compile error for every test: show it once
    const t=tests[0];
    return '<div class="tcs"><div class="tc fail"><div class="tc-b"><div class="tc-l">'+esc(STATUS_TH.CE)+(t.line?' · บรรทัดที่ '+t.line:'')+'</div><pre class="io msg">'+esc(t.msg)+'</pre><div class="tc-l">แก้ให้คอมไพล์ผ่านก่อน แล้วจะเห็นผลทีละ test case</div></div></div></div>';
  }
  const ok=tests.filter(t=>t.status==='AC').length;
  let h='<div class="tcs"><div class="tcs-h">ผลทีละ test case: ผ่าน '+ok+' / '+tests.length+'</div>';
  tests.forEach((t,i)=>{
    const pass=t.status==='AC';
    h+='<details class="tc '+(pass?'pass':'fail')+'"'+(pass?'':' open')+'><summary>'+(pass?'✓':'✗')+' Test '+(i+1)+' · '+esc(STATUS_TH[t.status]||t.status)+'</summary>';
    h+='<div class="tc-b"><div class="tc-l">Input</div><pre class="io">'+esc(t.input)+'</pre>';
    if(t.status==='CE'||t.status==='RE'){
      h+='<div class="tc-l">ข้อความจากตัวตรวจ'+(t.line?' (บรรทัดที่ '+t.line+')':'')+'</div><pre class="io msg">'+esc(t.msg)+'</pre>';
      if(t.status==='RE'&&t.out)h+='<div class="tc-l">Output ก่อนพัง</div><pre class="io">'+esc(t.out)+'</pre>';
    }else if(t.status==='TLE'){
      h+='<div class="tc-l">โปรแกรมวนนานเกินกำหนด ลองตรวจเงื่อนไขของ while / for ว่าจะหยุดได้จริงไหม</div>';
    }else if(pass){
      h+='<div class="tc-l">Output</div><pre class="io">'+esc(t.out)+'</pre>';
    }else{
      const d=lineDiff(t.expected,t.out);
      h+='<div class="tc-2"><div><div class="tc-l">Output ที่ถูกต้อง</div><pre class="io dl-box">'+d.eh+'</pre></div><div><div class="tc-l">Output ของเรา</div><pre class="io dl-box">'+d.oh+'</pre></div></div>'+
        '<div class="tc-l">บรรทัดสีแดงคือบรรทัดที่ไม่ตรงกัน (ช่องว่างท้ายบรรทัดและบรรทัดว่างท้ายสุดไม่นับ)</div>';
    }
    h+='</div></details>';
  });
  return h+'</div>';
}
function multNext(w){const m=(A.S.mult&&A.S.mult.length)?A.S.mult:[100,80,75,50];return m[Math.min(w+1,m.length-1)];}
function renderHist(){
  const S=A.S,P=S.probs[S.cur],st=A.probStat(S.cur);
  if(!P.sub.length){$('hist').innerHTML='ยังไม่เคยส่งข้อนี้';return;}
  $('hist').innerHTML='ส่งแล้ว '+st.tries+' ครั้ง · ส่งผิด '+st.wrong+' ครั้ง · ตัวคูณคะแนนตอนนี้ <b style="color:var(--ink)">'+st.mult+'%</b>'+
    (st.solved?'':' (ถ้าส่งผิดอีก จะเหลือ '+multNext(st.wrong)+'%)')+
    '<div style="margin-top:4px">'+P.sub.map((s,i)=>'<span>#'+(i+1)+' '+(s.verdict==='AC'?'✓':'✗')+'</span>').join('')+'</div>';
}
