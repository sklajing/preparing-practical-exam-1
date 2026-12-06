// Small UI helpers: toast, switching screens, time formatting, modal dialog.
'use strict';
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1800);}
function show(id){['start','exam','result'].forEach(x=>$(x).classList.toggle('hidden',x!==id));window.scrollTo(0,0);}
function fmtT(sec){sec=Math.max(0,Math.floor(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;const p=n=>String(n).padStart(2,'0');return (h?h+':':'')+p(m)+':'+p(s);}
function modal(html,btns){
  const m=$('modal');m.innerHTML='<div class="modal"><div class="card">'+html+'<div class="actions" style="margin-top:16px;justify-content:flex-end"></div></div></div>';
  const box=m.querySelector('.actions');
  btns.forEach(b=>{const e=document.createElement('button');e.className='btn'+(b.pri?' pri':'');e.textContent=b.t;e.onclick=()=>{m.innerHTML='';b.f&&b.f();};box.appendChild(e);});
}
