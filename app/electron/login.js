// Login com Google no app de PC.
// O Google não deixa entrar dentro de janelas de app, então o login acontece no navegador do PC:
// o app abre http://localhost:<porta>/ (endereço que o Firebase já aceita), a pessoa entra com o Google lá,
// e a página devolve o token para o app por esse mesmo endereço. O app então entra na mesma conta do Firebase.
const http=require('http'),crypto=require('crypto');
const PAGINA=(cfg,chave)=>`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Entrar no Falha Crítica</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a101c;color:#e9eef6;font:16px/1.45 system-ui,Segoe UI,sans-serif}
.c{max-width:420px;margin:20px;padding:28px;border:1px solid #2f3f5c;border-radius:18px;background:#121b2c;text-align:center}h1{font-size:21px;margin:0 0 8px}p{color:#8d9ab0;margin:0 0 18px}
button{width:100%;padding:13px;border:0;border-radius:12px;background:#fff;color:#1f2937;font-weight:700;font-size:15px;cursor:pointer}.ok{color:#34d399}.er{color:#f87171}</style></head>
<body><div class="c"><h1>Entrar no Falha Crítica</h1><p id="m">Entre com a sua conta Google para continuar no app.</p><button id="b">Entrar com Google</button></div>
<script type="module">
const B='https://www.gstatic.com/firebasejs/10.14.1/';
const [A,Au]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js')]);
const auth=Au.getAuth(A.initializeApp(${JSON.stringify(cfg)}));
const m=document.getElementById('m'),b=document.getElementById('b');
async function go(){b.disabled=true;m.className='';m.textContent='Abrindo o Google…';
 try{const p=new Au.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  const r=await Au.signInWithPopup(auth,p);const c=Au.GoogleAuthProvider.credentialFromResult(r);
  const x=await fetch('/token',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({k:${JSON.stringify(chave)},idToken:c&&c.idToken||null,accessToken:c&&c.accessToken||null})});
  try{await Au.signOut(auth)}catch(e){}
  if(!x.ok)throw new Error('O app não recebeu o login. Feche esta aba e tente de novo pelo app.');
  b.remove();m.className='ok';m.textContent='Pronto! Pode fechar esta aba e voltar para o app.';setTimeout(()=>{try{window.close()}catch(e){}},1500)}
 catch(e){b.disabled=false;m.className='er';m.textContent=e&&e.code==='auth/popup-closed-by-user'?'A janela do Google foi fechada. Toque em Entrar com Google de novo.':(e&&e.message)||'Não deu para entrar.'}}
b.onclick=go;go();
</script></body></html>`;
let atual=null;
function cancelar(){if(atual){const a=atual;atual=null;try{a.srv.close()}catch(e){}clearTimeout(a.t);a.rej(Object.assign(new Error('Login cancelado'),{code:'auth/popup-closed-by-user'}))}}
function entrar(cfg,abrir){
 cancelar();
 return new Promise((res,rej)=>{
  const chave=crypto.randomBytes(16).toString('hex');
  const srv=http.createServer((q,r)=>{
   if(q.method==='GET'&&(q.url==='/'||q.url.startsWith('/?'))){r.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});r.end(PAGINA(cfg,chave));return}
   if(q.method==='POST'&&q.url==='/token'){let s='';q.on('data',d=>{s+=d;if(s.length>200000)q.destroy()});q.on('end',()=>{
     let o=null;try{o=JSON.parse(s)}catch(e){}
     if(!o||o.k!==chave||!(o.idToken||o.accessToken)){r.writeHead(400);r.end();return}
     r.writeHead(200,{'content-type':'application/json'});r.end('{"ok":true}');
     const a=atual;atual=null;clearTimeout(a&&a.t);setTimeout(()=>{try{srv.close()}catch(e){}},500);
     res({idToken:o.idToken,accessToken:o.accessToken})});return}
   r.writeHead(404);r.end()});
  srv.listen(0,'127.0.0.1',()=>{
   atual={srv,rej,t:setTimeout(cancelar,10*60*1000)};
   abrir('http://localhost:'+srv.address().port+'/')});
  srv.on('error',e=>{atual=null;rej(e)});
 })}
module.exports={entrar,cancelar};
