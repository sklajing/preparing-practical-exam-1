// ===== part 4a runtime helpers =====
(function(G){
'use strict';
const {CErr}=G.__cpp;
const V=(t,v)=>({t,v});
const NUM=new Set(['int','long','double','float','char','bool']);
function isNum(x){return NUM.has(x.t);}
function coerce(ty,val,line){
  if(ty==='string'){
    if(val.t==='string')return V('string',val.v);
    if(val.t==='char')return V('string',String.fromCharCode(val.v));
    throw new CErr('CE',"cannot convert to 'std::string' from '"+val.t+"'",line);
  }
  if(!isNum(val)){throw new CErr('CE',"cannot convert '"+(val.t==='string'?'std::string':val.t)+"' to '"+ty+"' in assignment",line);}
  let x=val.v;
  switch(ty){
    case 'int':return V('int',Number.isFinite(x)?(Math.trunc(x)|0):0);
    case 'long':return V('long',Number.isFinite(x)?Math.trunc(x):0);
    case 'double':return V('double',x);
    case 'float':return V('float',Math.fround(x));
    case 'char':return V('char',((Math.trunc(x)|0)<<24)>>24);
    case 'bool':return V('bool',x!==0?1:0);
  }
  throw new CErr('CE','bad type '+ty,line);
}
function defVal(ty){return ty==='string'?V('string',''):V(ty,0);}
function trimZ(s){return s.indexOf('.')>=0?s.replace(/\.?0+$/,''):s;}
function fmtG(x,p){
  if(p===0)p=1;
  if(x===0)return (Object.is(x,-0)?'-0':'0');
  const e=x.toExponential(p-1);
  const m=/^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(e);
  const ex=parseInt(m[4],10);
  if(ex<-4||ex>=p){
    let mant=m[2]+(m[3]?'.'+m[3]:'');mant=trimZ(mant);
    const ae=Math.abs(ex);return m[1]+mant+'e'+(ex<0?'-':'+')+(ae<10?'0'+ae:ae);
  }
  return trimZ(x.toFixed(Math.max(0,p-1-ex)));
}
function fmtFixed(x,f){
  const a=Math.abs(x);const sc=a*Math.pow(10,f);
  if(f<=15&&sc<4503599627370496&&sc-Math.floor(sc)===0.5&&(Math.floor(sc)+0.5)/Math.pow(10,f)===a){
    let q=Math.floor(sc);if(q%2===1)q+=1;
    let s=(q/Math.pow(10,f)).toFixed(f);return (x<0?'-':'')+s;
  }
  return x.toFixed(f);
}
function fmtNum(v,st){
  const x=v.v;
  if(Number.isNaN(x))return '-nan';
  if(!Number.isFinite(x))return x<0?'-inf':'inf';
  if(st.fixed)return fmtFixed(x,st.prec);
  return fmtG(v.t==='float'?x:x,st.prec);
}
G.__cpp.rt={V,isNum,coerce,defVal,fmtG,fmtFixed,fmtNum};
})(typeof window!=='undefined'?window:globalThis);
