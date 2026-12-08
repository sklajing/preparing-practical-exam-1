// Start screen and entering the exam (tabs, timer).
'use strict';
/* ---------- start ---------- */
function initStart(){
  const sel=$('setSel');
  sel.innerHTML='<option value="-1">สุ่มชุด</option>'+DATA.map((s,i)=>'<option value="'+i+'">'+esc(s.name)+'</option>').join('');
  const old=A.load();
  const rb=$('resumeBox');
  if(old&&!old.finished){
    rb.classList.remove('hidden');
    rb.innerHTML='พบการสอบที่ยังไม่เสร็จ ('+esc(DATA[old.setIdx].name)+' · '+esc(old.name)+') <button class="btn pri" id="resBtn" style="margin-left:8px">ทำต่อ</button>';
    $('resBtn').onclick=()=>{A.S=old;enter();};
  }
  $('goBtn').onclick=()=>{
    const name=$('name').value.trim()||'ไม่ระบุชื่อ';
    let si=parseInt(sel.value,10);if(si<0)si=Math.floor(Math.random()*DATA.length);
    const set=DATA[si];
    A.S={name,setIdx:si,startTs:Date.now(),limitMin:Math.max(0,parseFloat($('limit').value)||0),
      mult:parseMult($('mult').value),detail:$('detail').checked,
      finished:false,cur:0,probs:set.problems.map(p=>({code:p.starter,sub:[],last:null}))};
    A.save();enter();
  };
}
function parseMult(v){const a=String(v).split(/[\s,]+/).map(x=>parseFloat(x)).filter(x=>!isNaN(x)&&x>=0&&x<=100);return a.length?a:[100,80,75,50];}
function enter(){
  const S=A.S;
  show('exam');
  $('tSet').textContent=DATA[S.setIdx].name;$('tName').textContent=S.name;
  buildTabs();openProblem(S.cur,true);tick();
  clearInterval(A.timerH);A.timerH=setInterval(tick,1000);
}
function tick(){
  const S=A.S;if(!S||S.finished)return;
  const el=(Date.now()-S.startTs)/1000;const t=$('tTimer');
  if(S.limitMin>0){
    const rem=S.limitMin*60-el;t.textContent=fmtT(rem);t.classList.toggle('low',rem<300);
    if(rem<=0){finish(true);}
  }else{t.textContent=fmtT(el);t.classList.remove('low');}
}
