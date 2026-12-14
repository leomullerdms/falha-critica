// Falha Crítica para PC (Windows). Janela própria, sem navegador.
// O conteúdo vem do falhacritica.app.br (sempre atualizado) e fica guardado no PC; sem internet,
// o app abre a última versão guardada ou a cópia que veio no instalador (pasta www).
// A página roda em http://localhost, que o Firebase já aceita, então login e dados são os mesmos do site.
const {app,BrowserWindow,protocol,net,shell,Menu,ipcMain}=require('electron');
const login=require('./login.js');
// mesma configuração do Firebase do site
const FIREBASE={apiKey:"AIzaSyCLkGhTGPV0MkTUl175v1Hk7ClVHMSrbaY",authDomain:"falha-critica-2f785.firebaseapp.com",projectId:"falha-critica-2f785"};
const fs=require('fs'),path=require('path');
const {ajustar}=require('../nativo/ajustes.js');

const REMOTO=process.env.FC_REMOTO||'https://falhacritica.app.br';
const WWW=path.join(__dirname,'..','www');
const NATIVO=path.join(__dirname,'..','nativo','app-nativo.js');
const ICONE=path.join(__dirname,'..','recursos','icone.png');
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/'+process.versions.chrome+' Safari/537.36';
app.userAgentFallback=UA;
app.setName('Falha Crítica');
app.setPath('userData',path.join(app.getPath('appData'),'Falha Critica'));

const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.gif':'image/gif','.ico':'image/x-icon','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const mime=p=>MIME[path.extname(p).toLowerCase()]||'application/octet-stream';

let CACHE;
const seguro=p=>{const n=path.normalize(decodeURIComponent(p)).replace(/^([/\\])+/,'');return n.startsWith('..')?null:n};
async function remoto(rel,timeout){
 const ac=new AbortController(),t=setTimeout(()=>ac.abort(),timeout);
 try{const r=await net.fetch(REMOTO+'/'+rel.split(path.sep).join('/'),{signal:ac.signal,cache:'no-cache',bypassCustomProtocolHandlers:true});
  if(!r.ok)return r.status===404?{nf:true}:null;return {buf:Buffer.from(await r.arrayBuffer())}}
 catch(e){return null}finally{clearTimeout(t)}}
const ler=f=>{try{return fs.readFileSync(f)}catch(e){return null}};
async function servir(req){
 const u=new URL(req.url);
 if(u.hostname!=='localhost')return net.fetch(req,{bypassCustomProtocolHandlers:true});
 let rel=seguro(u.pathname==='/'?'/index.html':u.pathname);
 if(!rel)return new Response('',{status:400});
 if(rel==='app-nativo.js')return new Response(ler(NATIVO),{headers:{'content-type':mime(rel)}});
 const ix=rel==='index.html';
 // primeiro a internet (versão mais nova), depois o que ficou guardado, depois a cópia do instalador
 let buf=null;const r=await remoto(rel,ix?6000:15000);
 if(r&&r.buf){buf=r.buf;try{const f=path.join(CACHE,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,buf)}catch(e){}}
 if(!buf)buf=ler(path.join(CACHE,rel))||ler(path.join(WWW,rel));
 if(!buf)return new Response('',{status:404});
 if(ix)buf=Buffer.from(ajustar(buf.toString('utf8')));
 return new Response(buf,{headers:{'content-type':mime(rel),'cache-control':'no-cache'}})}

// janelas de login (Google/Firebase) abrem dentro do app; qualquer outro link abre no navegador do PC
const LOGIN=/^https:\/\/(accounts\.google\.com|[\w-]+\.firebaseapp\.com|apis\.google\.com)\//;
const interno=u=>u.startsWith('http://localhost/')||u==='http://localhost';
function janela(){
 const st=path.join(app.getPath('userData'),'janela.json');let b={width:1280,height:820};try{Object.assign(b,JSON.parse(fs.readFileSync(st,'utf8')))}catch(e){}
 const w=new BrowserWindow({...b,minWidth:360,minHeight:520,title:'Falha Crítica',icon:ICONE,backgroundColor:'#0a101c',autoHideMenuBar:true,show:false,
  webPreferences:{contextIsolation:true,sandbox:true,spellcheck:true,preload:path.join(__dirname,'preload.js')}});
 if(b.max)w.maximize();
 w.once('ready-to-show',()=>w.show());
 const salvar=()=>{try{fs.writeFileSync(st,JSON.stringify({...w.getNormalBounds(),max:w.isMaximized()}))}catch(e){}};
 w.on('close',salvar);
 w.webContents.setWindowOpenHandler(({url})=>{
  if(LOGIN.test(url)||url==='about:blank')return {action:'allow',overrideBrowserWindowOptions:{width:520,height:680,autoHideMenuBar:true,icon:ICONE,backgroundColor:'#ffffff'}};
  if(interno(url))return {action:'allow'};
  if(/^(https?|mailto):/.test(url))shell.openExternal(url);
  return {action:'deny'}});
 w.webContents.on('will-navigate',(e,url)=>{if(!interno(url)&&!LOGIN.test(url)){e.preventDefault();if(/^(https?|mailto):/.test(url))shell.openExternal(url)}});
 w.loadURL('http://localhost/');
 return w}

if(!app.requestSingleInstanceLock())app.quit();
else{
 app.on('second-instance',()=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}});
 app.whenReady().then(()=>{
  CACHE=path.join(app.getPath('userData'),'site');
  Menu.setApplicationMenu(null);
  protocol.handle('http',servir);
  ipcMain.handle('fc-login',async()=>{const t=await login.entrar(FIREBASE,u=>shell.openExternal(u));const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.show();w.focus()}return t});
  ipcMain.handle('fc-login-cancelar',()=>login.cancelar());
  janela();
  app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)janela()})});
 app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
}
