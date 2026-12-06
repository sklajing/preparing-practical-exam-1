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
  A.save();buildTabs();gutter();renderLast();renderHist();
}
function renderLast(){
  const S=A.S,L=S.probs[S.cur].last,el=$('res');
  if(!L){el.innerHTML='';return;}
  el.innerHTML=L.verdict==='AC'?'<div class="verdict ok">✓ ถูกต้อง<small>ผ่านทุก test case</small></div>':'<div class="verdict bad">✗ ยังไม่ถูกต้อง<small>ตรวจโค้ดแล้วส่งใหม่ได้ (นับเป็นการส่งผิด)</small></div>';
}
function multNext(w){const m=(A.S.mult&&A.S.mult.length)?A.S.mult:[100,80,75,50];return m[Math.min(w+1,m.length-1)];}
function renderHist(){
  const S=A.S,P=S.probs[S.cur],st=A.probStat(S.cur);
  if(!P.sub.length){$('hist').innerHTML='ยังไม่เคยส่งข้อนี้';return;}
  $('hist').innerHTML='ส่งแล้ว '+st.tries+' ครั้ง · ส่งผิด '+st.wrong+' ครั้ง · ตัวคูณคะแนนตอนนี้ <b style="color:var(--ink)">'+st.mult+'%</b>'+
    (st.solved?'':' (ถ้าส่งผิดอีก จะเหลือ '+multNext(st.wrong)+'%)')+
    '<div style="margin-top:4px">'+P.sub.map((s,i)=>'<span>#'+(i+1)+' '+(s.verdict==='AC'?'✓':'✗')+'</span>').join('')+'</div>';
}
