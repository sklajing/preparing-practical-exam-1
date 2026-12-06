// Web Worker: runs the C++ interpreter off the main thread.
// (Only used when the page is served over http/https; opened from file:// the app falls back to running on the main thread.)
importScripts('interpreter/lexer.js', 'interpreter/parser.js', 'interpreter/checker.js', 'interpreter/runtime.js', 'interpreter/evaluator.js', 'interpreter/expressions.js');

onmessage=function(e){
  var d=e.data,out=[];
  for(var i=0;i<d.inputs.length;i++){
    try{out.push(__cpp.run(d.code,d.inputs[i]));}
    catch(err){out.push({status:'RE',output:'',message:'internal error: '+err.message,line:0});}
  }
  postMessage({id:d.id,res:out});
};
