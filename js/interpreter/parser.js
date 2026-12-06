// ===== part 2 parser =====
(function(G){
'use strict';
const {CErr,TYPEWORDS,lex}=G.__cpp;
function parse(src){
  const T=lex(src);let p=0;
  const peek=(o=0)=>T[Math.min(p+o,T.length-1)];
  const isOp=(v,o=0)=>{const t=peek(o);return t.t==='op'&&t.v===v;};
  const isId=(v,o=0)=>{const t=peek(o);return t.t==='id'&&t.v===v;};
  function err(msg,tok){tok=tok||peek();throw new CErr('CE',msg,tok.line);}
  function expectOp(v){
    if(!isOp(v)){const t=peek();
      // report at previous token line for missing ';'
      const prev=T[Math.max(p-1,0)];
      err("expected '"+v+"' before '"+(t.t==='eof'?'end of file':t.v)+"'",(v===';'||v===')')&&prev?prev:t);}
    return T[p++];
  }
  function startsType(o=0){
    const t=peek(o);
    if(t.t!=='id')return false;
    if(t.v==='const')return true;
    return TYPEWORDS.has(t.v);
  }
  function parseType(){
    let isConst=false;
    while(isId('const')){p++;isConst=true;}
    const words=[];
    while(peek().t==='id'&&TYPEWORDS.has(peek().v)){words.push(peek().v);p++;}
    if(!words.length)err('expected a type');
    let base;
    const w=words.join(' ');
    if(words.includes('double'))base='double';
    else if(words.includes('float'))base='float';
    else if(words.includes('string'))base='string';
    else if(words.includes('char'))base='char';
    else if(words.includes('bool'))base='bool';
    else if(words.includes('void'))base='void';
    else if(words.includes('auto'))base='auto';
    else if(words.includes('long')||words.includes('size_t'))base='long';
    else base='int';
    while(isId('const')){p++;}
    let ref=false;
    if(isOp('&')){p++;ref=true;}
    return {base,ref,isConst};
  }
  // ---------- expressions ----------
  function parseExpr(){return parseAssign();}
  function parseAssign(){
    const l=parseCond();
    const t=peek();
    if(t.t==='op'&&['=','+=','-=','*=','/=','%='].includes(t.v)){
      p++;const r=parseAssign();
      return {k:'asg',op:t.v,l,r,line:t.line};
    }
    return l;
  }
  function parseCond(){
    const c=parseBin(0);
    if(isOp('?')){const q=T[p++];const a=parseAssign();expectOp(':');const b=parseCond();return {k:'cond',c,a,b,line:q.line};}
    return c;
  }
  const LEVELS=[['||'],['&&'],['==','!='],['<','>','<=','>='],['<<','>>'],['+','-'],['*','/','%']];
  function parseBin(lv){
    if(lv>=LEVELS.length)return parseUnary();
    let l=parseBin(lv+1);
    for(;;){
      const t=peek();
      if(t.t==='op'&&LEVELS[lv].includes(t.v)){
        p++;const r=parseBin(lv+1);
        l=(t.v==='&&'||t.v==='||')?{k:'logic',op:t.v,l,r,line:t.line}:{k:'bin',op:t.v,l,r,line:t.line};
      }else return l;
    }
  }
  function parseUnary(){
    const t=peek();
    if(t.t==='op'){
      if(t.v==='!'||t.v==='-'||t.v==='+'){p++;return {k:'un',op:t.v,e:parseUnary(),line:t.line};}
      if(t.v==='++'||t.v==='--'){p++;return {k:'pre',op:t.v,e:parseUnary(),line:t.line};}
      if(t.v==='('&&startsType(1)){
        // C-style cast
        p++;const ty=parseType();expectOp(')');
        return {k:'cast',ty,e:parseUnary(),line:t.line};
      }
    }
    return parsePostfix();
  }
  function parseArgs(){
    const a=[];expectOp('(');
    if(!isOp(')')){for(;;){a.push(parseAssign());if(isOp(',')){p++;continue;}break;}}
    expectOp(')');return a;
  }
  function parsePostfix(){
    let e=parsePrimary();
    for(;;){
      const t=peek();
      if(t.t!=='op')break;
      if(t.v==='['){p++;const i=parseExpr();expectOp(']');e={k:'idx',e,i,line:t.line};}
      else if(t.v==='.'){p++;const nm=peek();if(nm.t!=='id')err('expected member name');p++;
        if(isOp('(')){e={k:'mcall',obj:e,name:nm.v,args:parseArgs(),line:t.line};}
        else err("'"+nm.v+"' is not a data member");}
      else if(t.v==='++'||t.v==='--'){p++;e={k:'post',op:t.v,e,line:t.line};}
      else break;
    }
    return e;
  }
  function parsePrimary(){
    const t=peek();
    if(t.t==='num'){p++;return {k:'num',v:t.v,isF:t.isF,isFloat:t.isFloat,isLong:t.isLong,line:t.line};}
    if(t.t==='str'){p++;let s=t.v;while(peek().t==='str'){s+=peek().v;p++;}return {k:'str',v:s,line:t.line};}
    if(t.t==='chr'){p++;return {k:'chr',v:t.v,line:t.line};}
    if(t.t==='op'&&t.v==='('){p++;const e=parseExpr();expectOp(')');return e;}
    if(t.t==='id'){
      if(t.v==='true'||t.v==='false'){p++;return {k:'bool',v:t.v==='true',line:t.line};}
      if(TYPEWORDS.has(t.v)&&t.v!=='auto'&&t.v!=='void'){
        // functional cast or constructor: int(x), string("a")
        const ty=parseType();
        if(isOp('::')){p++;const m=peek();p++;return {k:'id',name:'string::'+m.v,line:t.line};}
        const args=parseArgs();
        return {k:'cast',ty,e:args[0],args,line:t.line};
      }
      p++;
      if(isOp('('))return {k:'call',name:t.v,args:parseArgs(),line:t.line};
      return {k:'id',name:t.v,line:t.line};
    }
    err("expected primary-expression before '"+(t.t==='eof'?'end of file':t.v)+"'");
  }
  // ---------- statements ----------
  function parseDecl(){
    const line=peek().line;
    const ty=parseType();
    const items=[];
    for(;;){
      let ref=ty.ref;
      if(isOp('&')){p++;ref=true;}
      const nm=peek();if(nm.t!=='id')err('expected unqualified-id before '+(nm.t==='eof'?'end of file':"'"+nm.v+"'"));
      p++;
      const it={name:nm.v,dims:[],init:null,ctor:null,ref,line:nm.line};
      while(isOp('[')){p++;if(isOp(']')){it.dims.push(null);}else it.dims.push(parseExpr());expectOp(']');}
      if(isOp('=')){p++;
        if(isOp('{')){p++;const arr=[];if(!isOp('}')){for(;;){arr.push(parseAssign());if(isOp(',')){p++;if(isOp('}'))break;continue;}break;}}expectOp('}');it.init={k:'list',items:arr};}
        else it.init=parseAssign();
      }else if(isOp('{')){p++;const arr=[];if(!isOp('}')){for(;;){arr.push(parseAssign());if(isOp(',')){p++;continue;}break;}}expectOp('}');it.init={k:'list',items:arr};}
      else if(isOp('(')){it.ctor=parseArgs();}
      items.push(it);
      if(isOp(',')){p++;continue;}
      break;
    }
    expectOp(';');
    return {k:'decl',ty,items,line};
  }
  function parseBlock(){
    const o=expectOp('{');const body=[];
    while(!isOp('}')){if(peek().t==='eof')err("expected '}' at end of input");body.push(parseStmt());}
    p++;return {k:'blk',body,line:o.line};
  }
  function parseStmt(){
    const t=peek();
    if(t.t==='op'){
      if(t.v==='{')return parseBlock();
      if(t.v===';'){p++;return {k:'blk',body:[],line:t.line};}
    }
    if(t.t==='id'){
      switch(t.v){
        case 'if':{p++;expectOp('(');const c=parseExpr();expectOp(')');const a=parseStmt();let b=null;if(isId('else')){p++;b=parseStmt();}return {k:'if',c,a,b,line:t.line};}
        case 'while':{p++;expectOp('(');const c=parseExpr();expectOp(')');const body=parseStmt();return {k:'while',c,body,line:t.line};}
        case 'do':{p++;const body=parseStmt();if(!isId('while'))err("expected 'while' before '"+peek().v+"'");p++;expectOp('(');const c=parseExpr();expectOp(')');expectOp(';');return {k:'do',body,c,line:t.line};}
        case 'for':{p++;expectOp('(');let init=null;
          if(isOp(';')){p++;}else if(startsType()){init=parseDecl();}else{const e=parseExpr();expectOp(';');init={k:'expr',e,line:t.line};}
          let c=null;if(!isOp(';'))c=parseExpr();expectOp(';');
          let step=null;if(!isOp(')'))step=parseExpr();expectOp(')');
          const body=parseStmt();return {k:'for',init,c,step,body,line:t.line};}
        case 'return':{p++;let e=null;if(!isOp(';'))e=parseExpr();expectOp(';');return {k:'ret',e,line:t.line};}
        case 'break':{p++;expectOp(';');return {k:'brk',line:t.line};}
        case 'continue':{p++;expectOp(';');return {k:'cont',line:t.line};}
        case 'else':err("expected primary-expression before 'else'");
        case 'switch':case 'goto':err("'"+t.v+"' is not supported in this grader");
      }
      if(startsType()&&!(TYPEWORDS.has(t.v)&&isOp('(',1)&&t.v!=='auto')){return parseDecl();}
    }
    const e=parseExpr();expectOp(';');
    return {k:'expr',e,line:t.line};
  }
  // ---------- program ----------
  const funcs=[],globals=[];
  while(peek().t!=='eof'){
    if(isId('using')){while(!isOp(';')){if(peek().t==='eof')err("expected ';'");p++;}p++;continue;}
    if(isOp(';')){p++;continue;}
    if(!startsType())err("expected declaration before '"+peek().v+"'");
    // function or global?
    const save=p;const line=peek().line;
    const ty=parseType();
    const nm=peek();
    if(nm.t!=='id')err("expected unqualified-id before '"+nm.v+"'");
    if(isOp('(',1)){
      p+=2;const params=[];
      if(isId('void')&&isOp(')',1)){p++;}
      else if(!isOp(')')){
        for(;;){
          const pt=parseType();let pn='';
          if(peek().t==='id'){pn=peek().v;p++;}
          let isArr=false;
          while(isOp('[')){p++;if(!isOp(']'))parseExpr();expectOp(']');isArr=true;}
          if(isOp('*')){}
          params.push({ty:pt,name:pn,isArr});
          if(isOp(',')){p++;continue;}break;
        }
      }
      expectOp(')');
      if(isOp(';')){p++;funcs.push({name:nm.v,ret:ty,params,body:null,line:nm.line});continue;}
      const body=parseBlock();
      funcs.push({name:nm.v,ret:ty,params,body,line:nm.line});
    }else{p=save;globals.push(parseDecl());}
  }
  return {funcs,globals};
}
G.__cpp.parse=parse;
})(typeof window!=='undefined'?window:globalThis);
