// Entry point. Loaded last.
'use strict';
/* ---------- boot ---------- */
function boot(){
  initStart();initEditor();
  $('subBtn').onclick=doSubmit;
  $('finBtn').onclick=()=>{
    const left=A.setOf().problems.map((_,i)=>A.probStat(i)).filter(s=>!s.solved).length;
    modal('<b>ส่งข้อสอบ?</b><div class="hint">'+(left?'ยังมี '+left+' ข้อที่ยังไม่ผ่าน ':'')+'เมื่อส่งแล้วจะแก้ไขต่อไม่ได้</div>',[{t:'ยังไม่ส่ง'},{t:'ส่งข้อสอบ',pri:true,f:()=>finish(false)}]);
  };
  const old=A.load();
  if(old&&old.finished){A.S=old;showResult(false);}
}
boot();
