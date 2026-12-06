// Code editor: line numbers, Tab key, auto-indent, reset button.
'use strict';
/* ---------- editor ---------- */
function gutter(){
  const n=$('code').value.split('\n').length;let h='';
  for(let i=1;i<=n;i++)h+=(i===A.errLine?'<span class="err">'+i+'</span>':i)+'\n';
  $('gut').innerHTML=h;$('gut').scrollTop=$('code').scrollTop;
}
function saveCode(){const S=A.S;if(!S)return;S.probs[S.cur].code=$('code').value;A.save();}
function initEditor(){
  const c=$('code');
  c.addEventListener('input',()=>{A.errLine=0;gutter();clearTimeout(A.saveT);A.saveT=setTimeout(saveCode,400);});
  c.addEventListener('scroll',()=>{$('gut').scrollTop=c.scrollTop;});
  c.addEventListener('keydown',e=>{
    if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();c.setRangeText('    ',c.selectionStart,c.selectionEnd,'end');c.dispatchEvent(new Event('input'));}
    else if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey){
      const v=c.value,pos=c.selectionStart;const ls=v.lastIndexOf('\n',pos-1)+1;const line=v.slice(ls,pos);
      let ind=/^\s*/.exec(line)[0];if(/\{\s*$/.test(line))ind+='    ';
      e.preventDefault();c.setRangeText('\n'+ind,c.selectionStart,c.selectionEnd,'end');c.dispatchEvent(new Event('input'));
    }
  });
  $('resetBtn').onclick=()=>{
    if(A.S.finished)return;
    modal('<b>คืนค่าโค้ดเริ่มต้น?</b><div class="hint">โค้ดที่คุณเขียนในข้อนี้จะหายไป</div>',[{t:'ยกเลิก'},{t:'คืนค่า',pri:true,f:()=>{const p=A.setOf().problems[A.S.cur];$('code').value=p.starter;A.errLine=0;gutter();saveCode();}}]);
  };
}
