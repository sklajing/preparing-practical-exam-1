// ===== Mini C++ interpreter (subset for CPE102) : part 1 lexer =====
(function(G){
'use strict';
class CErr extends Error{constructor(kind,msg,line){super(msg);this.kind=kind;this.line=line||0;}}
const TYPEWORDS=new Set(['int','double','float','char','bool','string','void','long','short','unsigned','signed','size_t','auto']);
function lex(src){
  const toks=[];let i=0,line=1;const n=src.length;
  const ops3=['<<=','>>='];
  const ops2=['<<','>>','<=','>=','==','!=','&&','||','++','--','+=','-=','*=','/=','%=','::','->'];
  while(i<n){
    const c=src[i];
    if(c==='\n'){line++;i++;continue;}
    if(/\s/.test(c)){i++;continue;}
    if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue;}
    if(c==='/'&&src[i+1]==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/')){if(src[i]==='\n')line++;i++;}i+=2;continue;}
    if(c==='#'){while(i<n&&src[i]!=='\n')i++;continue;}
    if(/[0-9]/.test(c)||(c==='.'&&/[0-9]/.test(src[i+1]||''))){
      let j=i;while(j<n&&/[0-9]/.test(src[j]))j++;
      let isF=false;
      if(src[j]==='.'){isF=true;j++;while(j<n&&/[0-9]/.test(src[j]))j++;}
      if(/[eE]/.test(src[j]||'')&&/[0-9+\-]/.test(src[j+1]||'')){isF=true;j+=2;while(j<n&&/[0-9]/.test(src[j]))j++;}
      const txt=src.slice(i,j);let suf='';
      while(j<n&&/[fFlLuU]/.test(src[j])){suf+=src[j];j++;}
      toks.push({t:'num',v:parseFloat(txt),isF:isF||/[fF]/.test(suf),isFloat:/[fF]/.test(suf),isLong:/[lL]/.test(suf)&&!isF,line});
      i=j;continue;
    }
    if(/[A-Za-z_]/.test(c)){
      let j=i;while(j<n&&/[A-Za-z0-9_]/.test(src[j]))j++;
      const w=src.slice(i,j);
      if(w==='std'&&src[j]===':'&&src[j+1]===':'){i=j+2;continue;}
      toks.push({t:'id',v:w,line});i=j;continue;
    }
    if(c==='"'||c==="'"){
      let j=i+1,s='';
      while(j<n&&src[j]!==c){
        if(src[j]==='\n')throw new CErr('CE','missing terminating '+c+' character',line);
        if(src[j]==='\\'){j++;const e=src[j];
          const m={n:'\n',t:'\t',r:'\r','0':'\0','\\':'\\',"'":"'",'"':'"'};
          s+=(e in m)?m[e]:e;j++;
        }else{s+=src[j];j++;}
      }
      if(j>=n)throw new CErr('CE','missing terminating '+c+' character',line);
      if(c==="'"){if(s.length!==1)throw new CErr('CE','invalid character literal',line);toks.push({t:'chr',v:s.charCodeAt(0),line});}
      else toks.push({t:'str',v:s,line});
      i=j+1;continue;
    }
    const t3=src.substr(i,3);
    if(ops3.includes(t3)){toks.push({t:'op',v:t3,line});i+=3;continue;}
    const t2=src.substr(i,2);
    if(ops2.includes(t2)){toks.push({t:'op',v:t2,line});i+=2;continue;}
    if('+-*/%=<>!&|^~?:;,.(){}[]'.includes(c)){toks.push({t:'op',v:c,line});i++;continue;}
    throw new CErr('CE',"stray '"+c+"' in program",line);
  }
  toks.push({t:'eof',v:'<eof>',line});
  return toks;
}
G.__cpp={CErr,TYPEWORDS,lex};
})(typeof window!=='undefined'?window:globalThis);
