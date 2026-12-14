// Falha Crítica: camada do app (PC e Android). Roda antes do site, dentro do app.
// O site é o mesmo do falhacritica.app.br; aqui só entra o que o app precisa a mais.
(function(){
if(window.FC_APP_OK)return;window.FC_APP_OK=1;
var cap=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform();
window.FC_APP=window.FC_APP||(cap?'android':'pc');
document.documentElement.classList.add('fc-app','fc-app-'+window.FC_APP);
// mesmos ajustes do index.html para a versão com código (página que o site monta na hora)
var AJ=null;
window.FC_AJUSTAR=function(t){
 if(!AJ){try{var x=new XMLHttpRequest();x.open('GET','/ajustes-app.json',false);x.send();AJ=JSON.parse(x.responseText).itens}catch(e){AJ=[]}}
 AJ.forEach(function(a){if(t.indexOf(a[0])<0)return;t=a[2]?t.split(a[0]).join(a[1]):t.replace(a[0],function(){return a[1]})});return t};
// o app não usa service worker (ele já guarda o site para usar sem internet)
try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){})}catch(e){}
// diagnóstico: guarda os últimos erros; se a sincronização travar, mostra um aviso com eles para copiar
var LOG=window.FC_LOG=[];
function lg(t){try{LOG.push(new Date().toISOString().slice(11,19)+' '+String(t).slice(0,400));if(LOG.length>40)LOG.shift()}catch(e){}}
['error','warn'].forEach(function(k){var o=console[k];console[k]=function(){try{lg(k+': '+Array.prototype.map.call(arguments,function(a){return a&&a.stack?a.message:typeof a==='object'?JSON.stringify(a):a}).join(' '))}catch(e){}return o.apply(console,arguments)}});
addEventListener('error',function(e){lg('erro: '+(e.message||'')+' '+(e.filename||'')+':'+(e.lineno||''))});
addEventListener('unhandledrejection',function(e){var r=e.reason;lg('promessa: '+(r&&(r.code||'')+' '+(r.message||r)))});
var desde=0;setInterval(function(){try{var el=document.getElementById('cldst');var trav=el&&/Sincronizando|Conectando/.test(el.textContent);
 if(!trav){desde=0;return}if(!desde){desde=Date.now();return}if(Date.now()-desde<30000||document.getElementById('fcdiag'))return;
 var d=document.createElement('div');d.id='fcdiag';
 var info=['app '+window.FC_APP+' '+(navigator.userAgent||'').slice(0,120),'url '+location.href,'codigo '+(localStorage.getItem('fc_xsys')?'sim':'nao'),'online '+navigator.onLine].concat(LOG).join('\n');
 d.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:99999;background:#1b2436;color:#e9eef6;border:1px solid #f59e0b;border-radius:14px;padding:12px;font:13px/1.35 system-ui;box-shadow:0 10px 30px rgba(0,0,0,.6)';
 d.innerHTML='<b style="color:#fbbf24">A sincronização está demorando.</b><div style="margin:6px 0 8px">Toque em Copiar e mande o texto para o suporte.</div><textarea readonly style="width:100%;height:90px;background:#0a101c;color:#cbd5e1;border:1px solid #2f3f5c;border-radius:8px;font:11px monospace"></textarea><div style="display:flex;gap:8px;margin-top:8px"><button type="button" data-d="c" style="flex:1;padding:10px;border:0;border-radius:10px;background:#10b981;color:#04281c;font-weight:800">Copiar</button><button type="button" data-d="x" style="padding:10px 14px;border:1px solid #2f3f5c;border-radius:10px;background:transparent;color:#e9eef6">Fechar</button></div>';
 d.querySelector('textarea').value=info;document.body.appendChild(d);
 d.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;if(b.dataset.d==='x'){d.remove();desde=Date.now()+600000}else{try{navigator.clipboard.writeText(info);b.textContent='Copiado!'}catch(x){d.querySelector('textarea').select()}}})}catch(e){}},5000);
// liga a conta e a nuvem (Firebase) também dentro do app
try{localStorage.setItem('fc_cloud_force','1')}catch(e){}
if(!cap&&window.fcDesktop){
 // PC: o login com Google abre no navegador do computador e volta para o app sozinho
 window.FC_NATIVE_LOGIN=async function(){
  var d=document.createElement('div');d.id='fclogin';
  d.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(3,7,15,.78);font:15px/1.45 system-ui,Segoe UI,sans-serif;color:#e9eef6';
  d.innerHTML='<div style="max-width:380px;margin:16px;padding:24px;border:1px solid #2f3f5c;border-radius:18px;background:#121b2c;text-align:center"><b style="font-size:18px">Continue no navegador</b><p style="color:#8d9ab0;margin:8px 0 18px">Abrimos o login do Google no seu navegador. Entre com a sua conta lá e o app continua sozinho.</p><button type="button" style="padding:11px 18px;border:1px solid #2f3f5c;border-radius:12px;background:transparent;color:#e9eef6;cursor:pointer">Cancelar</button></div>';
  d.querySelector('button').onclick=function(){window.fcDesktop.cancelarLogin()};
  document.body.appendChild(d);
  try{return await window.fcDesktop.login()}finally{d.remove()}};
}
if(cap){
 // Android: login com Google pela tela nativa do celular; o token entra no mesmo Firebase do site
 var FA=function(){return window.Capacitor.Plugins&&window.Capacitor.Plugins.FirebaseAuthentication};
 window.FC_NATIVE_LOGIN=async function(){
  var p=FA();if(!p)throw new Error('Login do app indisponível');
  var r=await p.signInWithGoogle({skipNativeAuth:true});
  var c=r&&r.credential;if(!c||!(c.idToken||c.accessToken))return null;
  return {idToken:c.idToken||null,accessToken:c.accessToken||null}};
 window.FC_NATIVE_LOGOUT=function(){var p=FA();if(p)p.signOut().catch(function(){})};
}
})();
// barras de rolagem discretas no tema escuro (no PC o Windows mostra barras claras)
(function(){try{var s=document.createElement('style');s.textContent='html.fc-app-pc ::-webkit-scrollbar{width:10px;height:10px}html.fc-app-pc ::-webkit-scrollbar-track{background:transparent}html.fc-app-pc ::-webkit-scrollbar-thumb{background:#2f3f5c;border-radius:8px;border:2px solid #0a101c}html.fc-app-pc ::-webkit-scrollbar-thumb:hover{background:#3d5075}';(document.head||document.documentElement).appendChild(s)}catch(e){}})();
