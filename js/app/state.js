// Shared state, saving to localStorage, and score calculation (penalty multipliers).
'use strict';
const DATA=window.SETS; // problem sets, defined in js/data/set*.js
const POINTS=20, KEY='cpe102-practical-v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KIND={flow:'เขียนตาม Flowchart',fix:'แก้โค้ดที่ผิด',fill:'เติมโค้ด',write:'เขียนโปรแกรม'};
const norm=s=>String(s).replace(/\r/g,'').split('\n').map(l=>l.replace(/\s+$/,'')).join('\n').replace(/\n+$/,'');
/* ---------- state ---------- */
let S=null,timerH=null,busy=false,errLine=0,saveT=null;
function save(){try{if(S)localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function load(){try{const s=localStorage.getItem(KEY);return s?JSON.parse(s):null;}catch(e){return null;}}
function clearSave(){try{localStorage.removeItem(KEY);}catch(e){}}
function nowMin(){return (Date.now()-S.startTs)/60000;}
function setOf(){return DATA[S.setIdx];}
/* ---------- scoring ---------- */
const DEF_MULT=[100,80,75,50];
function multOf(wrong){const m=(S.mult&&S.mult.length)?S.mult:DEF_MULT;return m[Math.min(wrong,m.length-1)];}
function probStat(pi){
  const P=S.probs[pi],tot=setOf().problems[pi].tests.length;
  let wrong=0,solved=false,solvedMin=0,best=0;
  for(const s of P.sub){
    if(s.total)best=Math.max(best,s.passed/s.total);
    if(solved)continue;
    if(s.verdict==='AC'){solved=true;solvedMin=s.min;}
    else wrong++;
  }
  const raw=POINTS*best,mult=multOf(wrong);
  const score=Math.round(raw*mult/100*10)/10;
  return {wrong,solved,solvedMin,best,raw:Math.round(raw*10)/10,mult,score,tries:P.sub.length,tot};
}
function totals(){
  let sc=0,solved=0;
  setOf().problems.forEach((_,i)=>{const t=probStat(i);sc+=t.score;if(t.solved)solved++;});
  return {score:Math.round(sc*10)/10,solved};
}
// "A" bundles the shared state so other files can read and change it.
const A={DATA,$,esc,KIND,norm,runBatch,POINTS,get S(){return S;},set S(v){S=v;},save,load,clearSave,nowMin,setOf,probStat,totals,
  get busy(){return busy;},set busy(v){busy=v;},get errLine(){return errLine;},set errLine(v){errLine=v;},
  get timerH(){return timerH;},set timerH(v){timerH=v;},get saveT(){return saveT;},set saveT(v){saveT=v;}};
