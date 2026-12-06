// ===== part 3 static checker =====
(function(G){
'use strict';
const {CErr}=G.__cpp;
const BUILTIN_FN=new Set('sqrt pow abs fabs ceil floor round trunc sin cos tan asin acos atan atan2 exp log log10 log2 fmod cbrt hypot sinh cosh tanh toupper tolower isdigit isalpha isupper islower isalnum isspace min max swap to_string stoi stod stol getline setprecision setw setfill exit'.split(' '));
const BUILTIN_ID=new Set(['cin','cout','cerr','endl','fixed','left','right','M_PI','M_E','INT_MAX','INT_MIN','string::npos','string::size_type']);
function check(prog){
  const fns=new Map();
  const scopes=[new Map()];
  const push=()=>scopes.push(new Map());
  const pop=()=>scopes.pop();
  function declare(name,info,line){
    const top=scopes[scopes.length-1];
    if(top.has(name))throw new CErr('CE',"redeclaration of '"+name+"'",line);
    top.set(name,info);
  }
  function lookup(name){for(let i=scopes.length-1;i>=0;i--){if(scopes[i].has(name))return scopes[i].get(name);}return null;}
  function ex(e){
    if(!e)return;
    switch(e.k){
      case 'num':case 'str':case 'chr':case 'bool':return;
      case 'id':if(!lookup(e.name)&&!BUILTIN_ID.has(e.name))throw new CErr('CE',"'"+e.name+"' was not declared in this scope",e.line);return;
      case 'bin':case 'logic':ex(e.l);ex(e.r);return;
      case 'un':case 'pre':case 'post':ex(e.e);if(e.k!=='un')constCheck(e.e,e.line);return;
      case 'asg':ex(e.l);ex(e.r);constCheck(e.l,e.line);return;
      case 'cond':ex(e.c);ex(e.a);ex(e.b);return;
      case 'idx':ex(e.e);ex(e.i);return;
      case 'cast':if(e.args)e.args.forEach(ex);else ex(e.e);return;
      case 'mcall':ex(e.obj);e.args.forEach(ex);return;
      case 'call':{
        e.args.forEach(ex);
        if(lookup(e.name)&&!fns.has(e.name))throw new CErr('CE',"'"+e.name+"' cannot be used as a function",e.line);
        if(fns.has(e.name)){const f=fns.get(e.name);
          if(f.params.length!==e.args.length)throw new CErr('CE',"wrong number of arguments to function '"+e.name+"' (expected "+f.params.length+", got "+e.args.length+")",e.line);
          f.params.forEach((pm,i)=>{if(pm.ty.ref&&!pm.ty.isConst&&!['id','idx'].includes(e.args[i].k))throw new CErr('CE',"cannot bind non-lvalue to reference parameter of '"+e.name+"'",e.line);});
          return;}
        if(!BUILTIN_FN.has(e.name))throw new CErr('CE',"'"+e.name+"' was not declared in this scope",e.line);
        return;}
      case 'list':e.items.forEach(ex);return;
    }
  }
  function constCheck(l,line){
    let b=l;while(b&&b.k==='idx')b=b.e;
    if(b&&b.k==='id'){const inf=lookup(b.name);if(inf&&inf.isConst&&!(inf.isArr))throw new CErr('CE',"assignment of read-only variable '"+b.name+"'",line);}
  }
  function st(s){
    switch(s.k){
      case 'decl':
        for(const it of s.items){
          it.dims.forEach(d=>d&&ex(d));
          if(it.init)ex(it.init);
          if(it.ctor)it.ctor.forEach(ex);
          declare(it.name,{isConst:s.ty.isConst,isArr:it.dims.length>0},it.line);
        }return;
      case 'expr':ex(s.e);return;
      case 'blk':push();s.body.forEach(st);pop();return;
      case 'if':ex(s.c);push();st(s.a);pop();if(s.b){push();st(s.b);pop();}return;
      case 'while':ex(s.c);push();st(s.body);pop();return;
      case 'do':push();st(s.body);pop();ex(s.c);return;
      case 'for':push();if(s.init)st(s.init);ex(s.c);ex(s.step);push();st(s.body);pop();pop();return;
      case 'ret':ex(s.e);return;
    }
  }
  let sawMain=false;
  // globals are checked before functions that follow them; we process in source order approximated:
  for(const g of prog.globals)st(g);
  for(const f of prog.funcs){
    if(fns.has(f.name)){
      const o=fns.get(f.name);
      if(o.params.length!==f.params.length)throw new CErr('CE',"conflicting declaration of '"+f.name+"'",f.line);
      if(o.body&&f.body)throw new CErr('CE',"redefinition of '"+f.name+"'",f.line);
      if(f.body){o.body=f.body;}
    }else fns.set(f.name,f);
    if(f.name==='main')sawMain=true;
    if(!f.body)continue;
    push();
    for(const pm of f.params){if(pm.name)declare(pm.name,{isConst:pm.ty.isConst,isArr:pm.isArr},f.line);}
    // function body: params and top-level locals share a scope
    for(const s of f.body.body)st(s);
    pop();
  }
  for(const f of fns.values())if(!f.body)throw new CErr('CE',"undefined reference to '"+f.name+"'",f.line);
  if(!sawMain)throw new CErr('CE',"undefined reference to 'main'",0);
}
G.__cpp.check=check;
})(typeof window!=='undefined'?window:globalThis);
