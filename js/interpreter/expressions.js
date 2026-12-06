// ===== part 4c evaluator (expressions) =====
(function(G){
'use strict';
const {CErr}=G.__cpp;
const {V,isNum,coerce,defVal,fmtFixed}=G.__cpp.rt;
const BRK={s:'brk'},CONT={s:'cont'};
const RE=(m,l)=>new CErr('RE',m,l);
const MATH1={sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,exp:Math.exp,log:Math.log,log10:Math.log10,log2:Math.log2,ceil:Math.ceil,floor:Math.floor,cbrt:Math.cbrt,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,fabs:Math.abs,trunc:Math.trunc,round:x=>Math.sign(x)*Math.round(Math.abs(x))};
G.__cpp.finishRun=function(ctx,prog,getOut){
  const {fmap,globals,ST,cin,cout,lookup,lval,binop,toBool,streamOut,streamIn,emit,tick,rank,fin}=ctx;
  const IO=ctx.getIn();
  const manip=f=>({t:'manip',f});
  const num=(v,line)=>{if(!isNum(v))throw new CErr('CE','expected a number',line);return v.v;};
  function ev(e,fr){
    switch(e.k){
      case 'num':if(e.isF)return V(e.isFloat?'float':'double',e.isFloat?Math.fround(e.v):e.v);
        return (e.isLong||e.v>2147483647)?V('long',e.v):V('int',e.v);
      case 'str':return V('string',e.v);
      case 'chr':return V('char',e.v);
      case 'bool':return V('bool',e.v?1:0);
      case 'id':{
        const c=lookup(fr,e.name);if(c)return c;
        switch(e.name){
          case 'endl':return manip(()=>emit('\n'));
          case 'fixed':return manip(()=>{ST.fixed=true;});
          case 'left':return manip(()=>{ST.left=true;});
          case 'right':return manip(()=>{ST.left=false;});
          case 'cin':return cin;case 'cout':case 'cerr':return cout;
          case 'M_PI':return V('double',Math.PI);case 'M_E':return V('double',Math.E);
          case 'INT_MAX':return V('int',2147483647);case 'INT_MIN':return V('int',-2147483648);
          case 'string::npos':return V('long',-1);
        }
        throw new CErr('CE',"'"+e.name+"' was not declared in this scope",e.line);}
      case 'logic':{const l=toBool(ev(e.l,fr),e.line);
        if(e.op==='&&')return V('bool',l&&toBool(ev(e.r,fr),e.line)?1:0);
        return V('bool',l||toBool(ev(e.r,fr),e.line)?1:0);}
      case 'bin':{
        const l=ev(e.l,fr);
        if(e.op==='<<'&&l===cout){streamOut(ev(e.r,fr),e.line);return l;}
        if(e.op==='>>'&&l===cin){streamIn(lval(e.r,fr),e.line);return l;}
        return binop(e.op,l,ev(e.r,fr),e.line);}
      case 'un':{const v=ev(e.e,fr);
        if(e.op==='!')return V('bool',toBool(v,e.line)?0:1);
        const x=num(v,e.line);const r=(v.t==='char'||v.t==='bool')?'int':v.t;
        return e.op==='-'?fin(r,-x):fin(r,x);}
      case 'pre':case 'post':{
        const c=lval(e.e,fr);if(!isNum(c))throw new CErr('CE','cannot increment this type',e.line);
        const old=V(c.t,c.v);c.v=coerce(c.t,V('double',c.v+(e.op==='++'?1:-1))).v;
        return e.k==='pre'?V(c.t,c.v):old;}
      case 'asg':{
        const c=lval(e.l,fr);if(c.t==='arr')throw new CErr('CE','invalid array assignment',e.line);
        let r=ev(e.r,fr);
        if(e.op!=='=')r=binop(e.op[0],V(c.t,c.v),r,e.line);
        c.v=coerce(c.t,r,e.line).v;return V(c.t,c.v);}
      case 'cond':return toBool(ev(e.c,fr),e.line)?ev(e.a,fr):ev(e.b,fr);
      case 'idx':return lval(e,fr);
      case 'cast':{
        const b=e.ty.base;
        if(b==='string'){
          const a=e.args||[e.e];
          if(!a[0])return V('string','');
          if(a.length===2){const n=num(ev(a[0],fr));const ch=ev(a[1],fr);return V('string',String.fromCharCode(ch.v).repeat(Math.max(0,n)));}
          return coerce('string',ev(a[0],fr),e.line);
        }
        if(!e.e)return defVal(b);
        return coerce(b,ev(e.e,fr),e.line);}
      case 'call':return call(e,fr);
      case 'mcall':return mcall(e,fr);
    }
    throw new CErr('CE','unsupported expression '+e.k,e.line);
  }
  ctx.ev=ev;
  function call(e,fr){
    const f=fmap.get(e.name);
    if(f&&f.body)return callUser(f,e.args,fr,e.line);
    return builtin(e,fr);
  }
  function callUser(f,args,fr,line){
    if(ctx.getDepth()>800)throw RE('Stack overflow (infinite recursion?)',line);
    const scope=new Map();
    f.params.forEach((pm,i)=>{
      const a=args[i];
      if(pm.isArr){const v=ev(a,fr);if(v.t!=='arr')throw new CErr('CE','argument must be an array',line);scope.set(pm.name,v);}
      else if(pm.ty.ref&&(a.k==='id'||a.k==='idx')){scope.set(pm.name,lval(a,fr));}
      else scope.set(pm.name,coerce(pm.ty.base,ev(a,fr),line));
    });
    ctx.setDepth(ctx.getDepth()+1);
    let sig;
    try{sig=execList(f.body.body,[scope]);}finally{ctx.setDepth(ctx.getDepth()-1);}
    const rb=f.ret.base;
    if(rb==='void')return V('void',0);
    if(sig&&sig.s==='ret'&&sig.v)return coerce(rb,sig.v,line);
    return defVal(rb);
  }
  function builtin(e,fr){
    const n=e.name,line=e.line,A=e.args;
    if(n==='swap'){const a=lval(A[0],fr),b=lval(A[1],fr);const t=a.v;a.v=b.v;b.v=t;return V('void',0);}
    if(n==='getline'){
      const s=lval(A[1],fr);
      if(IO.ip>=IO.inp.length){IO.failbit=true;return cin;}
      let j=IO.inp.indexOf('\n',IO.ip);let line_;
      if(j<0){line_=IO.inp.slice(IO.ip);IO.ip=IO.inp.length;}else{line_=IO.inp.slice(IO.ip,j);IO.ip=j+1;}
      s.v=line_.replace(/\r$/,'');return cin;}
    const a=A.map(x=>ev(x,fr));
    switch(n){
      case 'setprecision':{const p=num(a[0]);return manip(()=>{ST.prec=p;});}
      case 'setw':{const w=num(a[0]);return manip(()=>{ST.width=w;});}
      case 'setfill':{const c=String.fromCharCode(a[0].v);return manip(()=>{ST.fill=c;});}
      case 'exit':throw {exit:true};
      case 'abs':{const x=num(a[0]);if(a[0].t==='double'||a[0].t==='float')return V(a[0].t,Math.abs(x));return V(a[0].t==='long'?'long':'int',Math.abs(x));}
      case 'pow':return V('double',Math.pow(num(a[0]),num(a[1])));
      case 'atan2':return V('double',Math.atan2(num(a[0]),num(a[1])));
      case 'fmod':return V('double',num(a[0])%num(a[1]));
      case 'hypot':return V('double',Math.hypot(num(a[0]),num(a[1])));
      case 'min':case 'max':{
        if(a[0].t==='string'&&a[1].t==='string'){const lt=a[0].v<a[1].v;return n==='min'?(lt?a[0]:a[1]):(lt?a[1]:a[0]);}
        const r=rank(a[0],a[1]);const x=num(a[0]),y=num(a[1]);return fin(r,n==='min'?Math.min(x,y):Math.max(x,y));}
      case 'toupper':{const c=num(a[0]);return V('int',(c>=97&&c<=122)?c-32:c);}
      case 'tolower':{const c=num(a[0]);return V('int',(c>=65&&c<=90)?c+32:c);}
      case 'isdigit':{const c=num(a[0]);return V('int',(c>=48&&c<=57)?1:0);}
      case 'isupper':{const c=num(a[0]);return V('int',(c>=65&&c<=90)?1:0);}
      case 'islower':{const c=num(a[0]);return V('int',(c>=97&&c<=122)?1:0);}
      case 'isalpha':{const c=num(a[0]);return V('int',((c>=65&&c<=90)||(c>=97&&c<=122))?1:0);}
      case 'isalnum':{const c=num(a[0]);return V('int',((c>=65&&c<=90)||(c>=97&&c<=122)||(c>=48&&c<=57))?1:0);}
      case 'isspace':{const c=num(a[0]);return V('int',(c===32||(c>=9&&c<=13))?1:0);}
      case 'to_string':{const v=a[0];if(v.t==='double'||v.t==='float')return V('string',fmtFixed(v.v,6));return V('string',String(v.v));}
      case 'stoi':case 'stol':{const x=parseInt(a[0].v,10);if(Number.isNaN(x))throw RE('terminate: std::invalid_argument (stoi)',line);return V(n==='stoi'?'int':'long',x);}
      case 'stod':{const x=parseFloat(a[0].v);if(Number.isNaN(x))throw RE('terminate: std::invalid_argument (stod)',line);return V('double',x);}
    }
    if(MATH1[n]){return V('double',MATH1[n](num(a[0],line)));}
    throw new CErr('CE',"'"+n+"' was not declared in this scope",line);
  }
  function mcall(e,fr){
    const o=ev(e.obj,fr);const a=e.args.map(x=>ev(x,fr));const n=e.name,line=e.line;
    if(o===cin){
      if(n==='ignore'){
        if(!a.length){IO.ip++;return cin;}
        let k=a[0].v;const d=a.length>1?a[1].v:-1;
        while(k-->0&&IO.ip<IO.inp.length){const c=IO.inp.charCodeAt(IO.ip++);if(c===d)break;}
        return cin;}
      if(n==='get'){if(IO.ip>=IO.inp.length){IO.failbit=true;return V('int',-1);}return V('int',IO.inp.charCodeAt(IO.ip++));}
      if(n==='fail')return V('bool',IO.failbit?1:0);
      if(n==='eof')return V('bool',IO.ip>=IO.inp.length?1:0);
      if(n==='clear'){IO.failbit=false;return V('void',0);}
      throw new CErr('CE',"'istream' has no member named '"+n+"'",line);
    }
    if(o.t!=='string')throw new CErr('CE',"request for member '"+n+"' in non-class type",line);
    const s=o.v;
    const chOrStr=v=>v.t==='char'?String.fromCharCode(v.v):v.v;
    switch(n){
      case 'length':case 'size':return V('int',s.length);
      case 'empty':return V('bool',s.length===0?1:0);
      case 'at':{const i=a[0].v;if(i<0||i>=s.length)throw RE("terminate: std::out_of_range (basic_string::at)",line);return V('char',s.charCodeAt(i));}
      case 'front':return V('char',s.charCodeAt(0)||0);
      case 'back':return V('char',s.length?s.charCodeAt(s.length-1):0);
      case 'substr':{const pos=a.length?a[0].v:0;if(pos<0||pos>s.length)throw RE("terminate: std::out_of_range (basic_string::substr)",line);
        const len=a.length>1?a[1].v:s.length;return V('string',s.substr(pos,len));}
      case 'find':{const from=a.length>1?a[1].v:0;return V('int',s.indexOf(chOrStr(a[0]),from));}
      case 'rfind':return V('int',s.lastIndexOf(chOrStr(a[0])));
      case 'push_back':o.v=s+String.fromCharCode(a[0].v);return V('void',0);
      case 'pop_back':if(s.length)o.v=s.slice(0,-1);return V('void',0);
      case 'clear':o.v='';return V('void',0);
      case 'append':o.v=s+chOrStr(a[0]);return o;
      case 'erase':{const pos=a.length?a[0].v:0;const len=a.length>1?a[1].v:s.length-pos;o.v=s.slice(0,pos)+s.slice(pos+len);return o;}
      case 'insert':{const pos=a[0].v;o.v=s.slice(0,pos)+chOrStr(a[1])+s.slice(pos);return o;}
      case 'compare':{const t=a[0].v;return V('int',s<t?-1:(s>t?1:0));}
      case 'c_str':return V('string',s);
    }
    throw new CErr('CE',"'std::string' has no member named '"+n+"'",line);
  }
  // ---------- statements ----------
  function declare(s,fr){
    const scope=fr[fr.length-1];
    for(const it of s.items){
      let base=s.ty.base;
      if(it.dims.length){
        const init=it.init&&it.init.k==='list'?it.init.items.map(x=>ev(x,fr)):null;
        const sizes=it.dims.map((d,i)=>{
          if(d)return num(ev(d,fr),it.line);
          if(init)return init.length;
          if(it.init&&it.init.k==='str')return it.init.v.length+1;
          throw new CErr('CE','array size missing in declaration of '+it.name,it.line);});
        if(sizes.some(z=>z<0||z>5000000))throw RE('bad array size',it.line);
        const mk=l=>{const arr=[];for(let i=0;i<sizes[l];i++)arr.push(l+1<sizes.length?mk(l+1):defVal(base));return {t:'arr',et:base,a:arr};};
        const A=mk(0);
        if(init){if(init.length>sizes[0])throw new CErr('CE','too many initializers for array '+it.name,it.line);init.forEach((v,i)=>{A.a[i]=coerce(base,v,it.line);});}
        else if(it.init&&it.init.k==='str'){const str=it.init.v;for(let i=0;i<str.length;i++)A.a[i]=V('char',str.charCodeAt(i));}
        scope.set(it.name,A);continue;
      }
      let cell;
      if(it.ref){cell=lval(it.init,fr);}
      else if(it.init){
        const iv=it.init.k==='list'?ev(it.init.items[0],fr):ev(it.init,fr);
        if(base==='auto')base=iv.t==='char'||iv.t==='bool'?iv.t:iv.t;
        cell=coerce(base,iv,it.line);
      }else if(it.ctor){
        if(base==='string'){
          if(it.ctor.length===0)cell=V('string','');
          else if(it.ctor.length===2)cell=V('string',String.fromCharCode(ev(it.ctor[1],fr).v).repeat(Math.max(0,num(ev(it.ctor[0],fr)))));
          else cell=coerce('string',ev(it.ctor[0],fr),it.line);
        }else cell=it.ctor.length?coerce(base,ev(it.ctor[0],fr),it.line):defVal(base);
      }else{
        if(base==='void'||base==='auto')throw new CErr('CE',"variable or field '"+it.name+"' declared void",it.line);
        cell=defVal(base);
      }
      scope.set(it.name,cell);
    }
  }
  function execList(list,fr){
    for(const s of list){const r=exec(s,fr);if(r)return r;}
  }
  function exec(s,fr){
    tick(s.line);
    switch(s.k){
      case 'decl':declare(s,fr);return;
      case 'expr':ev(s.e,fr);return;
      case 'blk':{fr.push(new Map());try{return execList(s.body,fr);}finally{fr.pop();}}
      case 'if':{
        if(toBool(ev(s.c,fr),s.line)){fr.push(new Map());try{return exec(s.a,fr);}finally{fr.pop();}}
        else if(s.b){fr.push(new Map());try{return exec(s.b,fr);}finally{fr.pop();}}
        return;}
      case 'while':
        while(toBool(ev(s.c,fr),s.line)){
          tick(s.line);fr.push(new Map());let r;try{r=exec(s.body,fr);}finally{fr.pop();}
          if(r===BRK)break;if(r===CONT)continue;if(r)return r;}
        return;
      case 'do':
        do{tick(s.line);fr.push(new Map());let r;try{r=exec(s.body,fr);}finally{fr.pop();}
          if(r===BRK)break;if(r===CONT)continue;if(r)return r;}while(toBool(ev(s.c,fr),s.line));
        return;
      case 'for':{
        fr.push(new Map());
        try{
          if(s.init)exec(s.init,fr);
          while(!s.c||toBool(ev(s.c,fr),s.line)){
            tick(s.line);fr.push(new Map());let r;try{r=exec(s.body,fr);}finally{fr.pop();}
            if(r===BRK)break;
            if(r&&r!==CONT)return r;
            if(s.step)ev(s.step,fr);
          }
        }finally{fr.pop();}
        return;}
      case 'ret':return {s:'ret',v:s.e?ev(s.e,fr):null};
      case 'brk':return BRK;
      case 'cont':return CONT;
    }
    throw new CErr('CE','unsupported statement '+s.k,s.line);
  }
  // ---------- run ----------
  try{
    for(const g of prog.globals)declare(g,[globals]);
    const m=fmap.get('main');
    callUser(m,[],[globals],m.line);
    return {status:'ok',output:getOut()};
  }catch(e){
    if(e&&e.exit)return {status:'ok',output:getOut()};
    if(e instanceof CErr)return {status:e.kind,output:getOut(),message:e.message,line:e.line};
    if(e instanceof RangeError)return {status:'RE',output:getOut(),message:'Stack overflow (infinite recursion?)',line:0};
    throw e;
  }
};
})(typeof window!=='undefined'?window:globalThis);
