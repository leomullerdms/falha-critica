// Falha Crítica: troca a versão (?v=) das partes de m/ no index.html.
// Rode depois de mudar qualquer arquivo de m/:  node ferramentas/partes.js
// A versão é o começo do SHA-1 do arquivo. O site confere isso ao baixar a parte (FCM no index.html).
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const R=path.resolve(__dirname,'..'),IX=path.join(R,'index.html'),M=path.join(R,'m');
let ix=fs.readFileSync(IX,'utf8');
const re=/const FCM_V=\{[^}]*\};/;
if(!re.test(ix)){console.error('Não achei "const FCM_V={...};" no index.html');process.exit(1)}
const v={};
for(const f of fs.readdirSync(M).filter(f=>f.endsWith('.js')).sort()){
 const id=f.slice(0,-3),t=fs.readFileSync(path.join(M,f));
 if(!t.toString('utf8').includes("FCM.ok('"+id+"')")){console.error('m/'+f+' precisa terminar com FCM.ok(\''+id+'\');');process.exit(1)}
 v[id]=crypto.createHash('sha1').update(t).digest('hex').slice(0,10)}
const novo='const FCM_V='+JSON.stringify(v).replace(/"(\w+)":/g,'$1:').replace(/"/g,"'")+';';
const antigo=ix.match(re)[0];
if(antigo===novo){console.log('Versões já estão certas.');process.exit(0)}
fs.writeFileSync(IX,ix.replace(re,()=>novo));
console.log('index.html atualizado:',novo);
