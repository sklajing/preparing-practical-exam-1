// ===== part 4b evaluator (core) =====
(function(G){
'use strict';
const {CErr,parse,check}=G.__cpp;
const {V,isNum,coerce,defVal,fmtNum}=G.__cpp.rt;
const BRK={s:'brk'},CONT={s:'cont'};
function RE(msg,line){return new CErr('RE',msg,line);}
function run(src,input,opts){
  opts=opts||{};
  const maxSteps=opts.maxSteps||4000000;
  let prog;
  try{prog=parse(src);check(prog);}
  catch(e){if(e instanceof CErr)return {status:'CE',output:'',message:e.message,line:e.line};throw e;}
  const fmap=new Map();for(const f of prog.funcs){if(f.body||!fmap.has(f.name))fmap.set(f.name,f);}
  let out='',steps=0,depth=0;
  const ST={fixed:false,prec:6,width:0,fill:' ',left:false};
  let inp=input||'',ip=0,failbit=false;
  const cin={t:'stream',name:'cin'},cout={t:'stream',name:'cout'};
  const globals=new Map();
  function tick(line){if(++steps>maxSteps)throw new CErr('TLE','Time limit exceeded (infinite loop?)',line);}
  function emit(s){
    if(ST.width>s.length){const pad=ST.fill.repeat(ST.width-s.length);s=ST.left?s+pad:pad+s;}
    ST.width=0;out+=s;
    if(out.length>300000)throw RE('Output limit exceeded');
  }
  function toBool(v,line){
    if(v.t==='stream')return !failbit;
    if(v.t==='string')throw new CErr('CE',"could not convert std::string to bool",line);
    return v.v!==0;
  }
  function rank(a,b){
    if(a.t==='double'||b.t==='double')return 'double';
    if(a.t==='float'||b.t==='float')return 'float';
    if(a.t==='long'||b.t==='long')return 'long';
    return 'int';
  }
  function lookup(fr,name){
    for(let i=fr.length-1;i>=0;i--){const c=fr[i].get(name);if(c)return c;}
    const g=globals.get(name);if(g)return g;
    return null;
  }
  function strIdx(cell,i,line){
    const s=cell;
    if(i<0||i>s.v.length)throw RE("string index out of range: "+i,line);
    return {t:'char',get v(){return i<s.v.length?s.v.charCodeAt(i):0;},set v(x){if(i<s.v.length)s.v=s.v.slice(0,i)+String.fromCharCode(x&255)+s.v.slice(i+1);}};
  }
  function lval(e,fr){
    if(e.k==='id'){const c=lookup(fr,e.name);if(!c)throw new CErr('CE',"'"+e.name+"' was not declared",e.line);return c;}
    if(e.k==='idx'){
      const base=e.e.k==='id'||e.e.k==='idx'?lval(e.e,fr):ctx.ev(e.e,fr);
      const i=ctx.ev(e.i,fr);if(!isNum(i)||i.t==='double'||i.t==='float')throw new CErr('CE','array subscript is not an integer',e.line);
      if(base.t==='string')return strIdx(base,i.v,e.line);
      if(base.t!=='arr')throw new CErr('CE',"invalid types for array subscript",e.line);
      if(i.v<0||i.v>=base.a.length)throw RE('Array index out of range: '+i.v+' (size '+base.a.length+')',e.line);
      return base.a[i.v];
    }
    throw new CErr('CE','lvalue required as left operand of assignment',e.line);
  }
  function binop(op,a,b,line){
    if(a.t==='stream'||b.t==='stream')throw new CErr('CE',"invalid operands to binary expression",line);
    if(a.t==='string'||b.t==='string'||a.t==='manip'||b.t==='manip'){
      if(a.t==='arr'||b.t==='arr')throw new CErr('CE','invalid operands',line);
      let x=a.t==='char'?String.fromCharCode(a.v):a.v,y=b.t==='char'?String.fromCharCode(b.v):b.v;
      if(a.t==='manip'||b.t==='manip')throw new CErr('CE','invalid operands',line);
      if((a.t!=='string'&&a.t!=='char')||(b.t!=='string'&&b.t!=='char'))throw new CErr('CE',"no match for 'operator"+op+"' (operand types are '"+(a.t==='string'?'std::string':a.t)+"' and '"+(b.t==='string'?'std::string':b.t)+"')",line);
      switch(op){
        case '+':return V('string',x+y);
        case '==':return V('bool',x===y?1:0);case '!=':return V('bool',x!==y?1:0);
        case '<':return V('bool',x<y?1:0);case '>':return V('bool',x>y?1:0);
        case '<=':return V('bool',x<=y?1:0);case '>=':return V('bool',x>=y?1:0);
      }
      throw new CErr('CE',"no match for 'operator"+op+"' with std::string",line);
    }
    if(!isNum(a)||!isNum(b))throw new CErr('CE','invalid operands to binary expression',line);
    const x=a.v,y=b.v;
    switch(op){
      case '==':return V('bool',x===y?1:0);case '!=':return V('bool',x!==y?1:0);
      case '<':return V('bool',x<y?1:0);case '>':return V('bool',x>y?1:0);
      case '<=':return V('bool',x<=y?1:0);case '>=':return V('bool',x>=y?1:0);
    }
    const r=rank(a,b);
    switch(op){
      case '+':return fin(r,x+y);
      case '-':return fin(r,x-y);
      case '*':return r==='int'?V('int',Math.imul(x,y)):fin(r,x*y);
      case '/':
        if(r==='int'||r==='long'){if(y===0)throw RE('Floating point exception: integer division by zero',line);return fin(r,Math.trunc(x/y));}
        return fin(r,x/y);
      case '%':
        if(r==='double'||r==='float')throw new CErr('CE',"invalid operands of types to binary 'operator%'",line);
        if(y===0)throw RE('Floating point exception: modulo by zero',line);
        return fin(r,x%y);
      case '<<':if(r==='int'||r==='long')return V('int',x<<y);break;
      case '>>':if(r==='int'||r==='long')return V('int',x>>y);break;
    }
    throw new CErr('CE','unsupported operator '+op,line);
  }
  function fin(r,x){
    if(r==='int')return V('int',x|0);
    if(r==='float')return V('float',Math.fround(x));
    return V(r,x);
  }
  function streamOut(v,line){
    if(v.t==='manip'){v.f();return;}
    if(v.t==='arr'){
      if(v.et!=='char'||Array.isArray(v.a[0]))throw new CErr('CE','cannot print array',line);
      let o='';for(let i=0;i<v.a.length&&v.a[i].v!==0;i++)o+=String.fromCharCode(v.a[i].v&255); // c-string: print up to '\0'
      emit(o);return;
    }
    switch(v.t){
      case 'string':emit(v.v);break;
      case 'char':emit(String.fromCharCode(v.v&255));break;
      case 'bool':emit(v.v?'1':'0');break;
      case 'int':case 'long':emit(String(v.v));break;
      default:emit(fmtNum(v,ST));
    }
  }
  function readToken(){
    while(ip<inp.length&&/\s/.test(inp[ip]))ip++;
    if(ip>=inp.length)return null;
    let j=ip;while(j<inp.length&&!/\s/.test(inp[j]))j++;
    const t=inp.slice(ip,j);ip=j;return t;
  }
  function streamIn(cell,line){
    if(failbit)return;
    if(cell.t==='arr'){
      if(cell.et!=='char'||Array.isArray(cell.a[0]))throw new CErr('CE','cannot read into this type',line);
      const t=readToken();if(t===null){failbit=true;return;}
      if(t.length>=cell.a.length)throw RE('buffer overflow in char array',line);
      for(let i=0;i<t.length;i++)cell.a[i].v=t.charCodeAt(i)&255;
      cell.a[t.length].v=0;return;
    }
    if(cell.t==='char'){
      while(ip<inp.length&&/\s/.test(inp[ip]))ip++;
      if(ip>=inp.length){failbit=true;return;}
      cell.v=inp.charCodeAt(ip++);return;
    }
    if(cell.t==='string'){const t=readToken();if(t===null){failbit=true;return;}cell.v=t;return;}
    if(!isNum(cell))throw new CErr('CE','cannot read into this type',line);
    // numeric: parse the longest valid prefix like C++
    while(ip<inp.length&&/\s/.test(inp[ip]))ip++;
    if(ip>=inp.length){failbit=true;return;}
    const isInt=(cell.t==='int'||cell.t==='long'||cell.t==='bool');
    const re=isInt?/^[+-]?\d+/:/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/;
    const m=re.exec(inp.slice(ip));
    if(!m){failbit=true;cell.v=0;return;}
    ip+=m[0].length;
    cell.v=coerce(cell.t,V('double',parseFloat(m[0]))).v;
  }
  const ctx={fmap,globals,ST,cin,cout,lookup,strIdx,lval,binop,toBool,streamOut,streamIn,emit,tick,rank,fin,
    getIn:()=>({inp,get ip(){return ip;},set ip(x){ip=x;},get failbit(){return failbit;},set failbit(x){failbit=x;}}),
    getDepth:()=>depth,setDepth:d=>{depth=d;},ev:null,exec:null,callFn:null,setOut:s=>{out+=s;}};
  G.__cpp.ctx=ctx;
  G.__cpp.mkctx=ctx;
  const res=G.__cpp.finishRun(ctx,prog,()=>out);
  return res;
}
G.__cpp.run=run;
})(typeof window!=='undefined'?window:globalThis);
