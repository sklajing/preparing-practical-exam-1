// Finish exam and show the final result screen.
'use strict';
/* ---------- finish / result ---------- */
function finish(auto){
  const S=A.S;if(!S||S.finished)return;
  S.finished=true;S.endTs=Date.now();saveCode();A.save();clearInterval(A.timerH);
  showResult(auto);
}
function summaryText(){
  const S=A.S,set=A.setOf(),tt=A.totals();
  const used=Math.min((S.endTs-S.startTs)/1000,S.limitMin>0?S.limitMin*60:1e9);
  let t='CPE102 Practical - '+set.name+'\nชื่อ: '+S.name+'\nเวลาที่ใช้: '+fmtT(used)+'\nคะแนน: '+tt.score+' / '+(A.POINTS*set.problems.length)+'   ผ่าน '+tt.solved+' ข้อ\n';
  set.problems.forEach((p,i)=>{const s=A.probStat(i);
    t+='ข้อ '+(i+1)+' '+p.title+': '+(s.solved?'ผ่าน':(s.tries?'ไม่ผ่าน (best '+Math.round(s.best*100)+'%)':'ไม่ได้ส่ง'))+' | คะแนนดิบ '+s.raw+' x '+s.mult+'% = '+s.score+' | ส่ง '+s.tries+' ครั้ง (ผิด '+s.wrong+')'+(s.solved?' | นาทีที่ '+Math.floor(s.solvedMin):'')+'\n';});
  return t;
}
function showResult(auto){
  const S=A.S,set=A.setOf(),tt=A.totals();
  const rows=set.problems.map((p,i)=>{const s=A.probStat(i);
    return '<tr><td>'+(i+1)+'. '+esc(p.title)+'</td><td>'+(s.solved?'<span style="color:var(--ok);font-weight:600">ผ่าน</span>':(s.tries?'<span style="color:var(--bad)">ไม่ผ่าน</span>':'<span style="color:var(--mute)">ไม่ได้ส่ง</span>'))+'</td><td class="n">'+s.tries+' ('+s.wrong+')</td><td class="n">'+s.raw+'</td><td class="n">'+s.mult+'%</td><td class="n"><b>'+s.score+'</b></td></tr>';}).join('');
  $('result').innerHTML='<div class="card"><div class="brand">ส่งข้อสอบแล้ว · '+esc(set.name)+'</div>'+
    (auto?'<div class="verdict warn" style="margin-top:8px">หมดเวลา ระบบส่งข้อสอบให้อัตโนมัติ</div>':'')+
    '<h1 style="margin-top:10px">'+esc(S.name)+'</h1>'+
    '<div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap"><span class="big-score">'+tt.score+'</span><span class="sub" style="margin:0">/ '+(A.POINTS*set.problems.length)+' คะแนน · ผ่าน '+tt.solved+' ข้อ</span></div>'+
    '<table class="rtable"><tr><th>ข้อ</th><th>ผล</th><th class="n">ส่ง (ผิด)</th><th class="n">คะแนนดิบ</th><th class="n">ตัวคูณ</th><th class="n">คะแนน</th></tr>'+rows+'</table>'+
    '<textarea class="copybox mono" id="sumTxt" readonly></textarea>'+
    '<div class="actions"><button class="btn pri" id="cpBtn">คัดลอกสรุปผล</button><button class="btn" id="newBtn">ทำชุดใหม่</button></div></div>';
  $('sumTxt').value=summaryText();
  $('cpBtn').onclick=()=>{const t=$('sumTxt');t.select();let ok=false;try{ok=navigator.clipboard&&navigator.clipboard.writeText(t.value)&&true;}catch(e){}
    try{if(!ok)ok=document.execCommand('copy');}catch(e){}toast(ok?'คัดลอกแล้ว':'เลือกข้อความแล้ว กด Ctrl+C');};
  $('newBtn').onclick=()=>{A.clearSave();A.S=null;location.reload();};
  show('result');
}
