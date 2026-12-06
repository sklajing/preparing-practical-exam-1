// Runs C++ code through the interpreter: in a Web Worker if possible, otherwise on the main thread.
'use strict';
let worker=null,pending=new Map(),seq=0;
function runSync(code,inputs){
  return inputs.map(i=>{try{return window.__cpp.run(code,i);}catch(e){return {status:'RE',output:'',message:String(e),line:0};}});
}
function makeWorker(){
  const w=new Worker('js/worker.js');
  w.onmessage=e=>{const p=pending.get(e.data.id);if(p){clearTimeout(p.timer);pending.delete(e.data.id);p.res(e.data.res);}};
  w.onerror=ev=>{ // worker unavailable (e.g. file://) -> run the waiting jobs on the main thread
    if(ev&&ev.preventDefault)ev.preventDefault();
    const jobs=[...pending.values()];pending.clear();worker=null;
    jobs.forEach(p=>{clearTimeout(p.timer);p.res(runSync(p.code,p.n));});
  };
  return w;
}
function runBatch(code,inputs){
  return new Promise(res=>{
    let w=null;
    try{w=worker||(worker=makeWorker());}catch(e){w=null;worker=null;}
    if(!w){res(runSync(code,inputs));return;}
    const id=++seq;
    const timer=setTimeout(()=>{pending.delete(id);try{w.terminate();}catch(e){}worker=null;res(inputs.map(()=>({status:'TLE',output:'',message:'Time limit exceeded',line:0})));},30000);
    pending.set(id,{res,timer,n:inputs,code});
    w.postMessage({id,code,inputs});
  });
}
