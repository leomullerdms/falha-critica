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
 // Android: atualizar o app por dentro dele. O site diz qual é a versão mais nova (baixar/versao-android.json);
 // se for maior que a instalada, aparece um aviso que baixa o APK do site e abre o instalador do Android.
 var AT=function(){try{return window.Capacitor.registerPlugin('Atualizador')}catch(e){return null}};
 window.FC_ATUALIZAR=function(forcar){
  var p=AT();if(!p||document.getElementById('fcatu'))return Promise.resolve(null);
  return p.verificar().then(function(v){
   if(!v||!v.temNova)return v;
   var pulo=+(localStorage.getItem('fc_atu_depois_'+v.novoCode)||0);
   if(!forcar&&pulo&&Date.now()-pulo<86400000)return v; // tocou em "Depois": lembra de novo no dia seguinte
   aviso(p,v);return v}).catch(function(){return null})};
 function aviso(p,v){
  var d=document.createElement('div');d.id='fcatu';
  d.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:99998;max-width:460px;margin:0 auto;background:#121b2c;color:#e9eef6;border:1px solid #2f3f5c;border-radius:16px;padding:14px 14px 12px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.65);animation:fcatuin .35s ease-out';
  var mb=v.tamanho?' · '+Math.round(v.tamanho/1048576)+' MB':'';
  d.innerHTML='<style>@keyframes fcatuin{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}#fcatu button{font:inherit;cursor:pointer}</style>'
   +'<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:none;width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#10b981,#0ea5e9);display:flex;align-items:center;justify-content:center;font-size:22px;color:#04281c">&#8681;</div>'
   +'<div style="flex:1;min-width:0"><b style="font-size:15.5px">Nova versão do app</b><div data-a="t" style="color:#8d9ab0;font-size:13px;margin-top:2px"></div></div></div>'
   +'<div data-a="n" style="margin:10px 0 0;font-size:13.5px;color:#cbd5e1"></div>'
   +'<div data-a="b" style="display:none;margin-top:12px;height:8px;border-radius:6px;background:#0a101c;overflow:hidden"><div data-a="bp" style="height:100%;width:0;background:linear-gradient(90deg,#10b981,#34d399);transition:width .2s"></div></div>'
   +'<div data-a="m" style="display:none;margin-top:8px;font-size:13px;color:#cbd5e1"></div>'
   +'<div data-a="k" style="display:flex;gap:8px;margin-top:12px"><button type="button" data-d="a" style="flex:1;padding:11px;border:0;border-radius:11px;background:#10b981;color:#04281c;font-weight:800">Atualizar</button><button type="button" data-d="x" style="padding:11px 16px;border:1px solid #2f3f5c;border-radius:11px;background:transparent;color:#e9eef6">Depois</button></div>';
  var q=function(k){return d.querySelector('[data-a="'+k+'"]')};
  q('t').textContent='Versão '+(v.novoNome||v.novoCode)+mb+' · você tem a '+(v.versionName||v.versionCode);
  if(v.novidades)q('n').textContent=v.novidades;else q('n').remove();
  document.body.appendChild(d);
  var hs=[];var limpar=function(){hs.forEach(function(h){try{h.remove()}catch(e){}});hs=[]};
  var msg=function(t,cor){var m=q('m');m.style.display='block';m.style.color=cor||'#cbd5e1';m.textContent=t};
  d.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b||b.disabled)return;
   if(b.dataset.d==='x'){try{localStorage.setItem('fc_atu_depois_'+v.novoCode,Date.now())}catch(x){}limpar();d.remove();return}
   if(b.dataset.d==='i'){p.instalar().catch(function(){b.dataset.d='a';b.click()});return}
   b.disabled=true;b.style.opacity='.6';b.textContent='Baixando…';q('b').style.display='block';msg('Baixando a atualização. Pode continuar usando o app.');
   Promise.all([p.addListener('progresso',function(r){q('bp').style.width=r.pct+'%';b.textContent='Baixando… '+r.pct+'%'}),
    p.addListener('permissao',function(){msg('O Android vai pedir para permitir instalar apps do Falha Crítica. Ative a opção e volte para o app.','#fbbf24')})]).then(function(x){hs=x});
   p.atualizar().then(function(){limpar();q('bp').style.width='100%';b.textContent='Instalar';b.dataset.d='i';b.disabled=false;b.style.opacity='1';
     msg('Confirme no instalador do Android. O app reabre já atualizado. Se fechou sem instalar, toque em Instalar.','#34d399')})
    .catch(function(err){limpar();b.disabled=false;b.style.opacity='1';b.textContent='Tentar de novo';
     var perm=err&&(err.code==='PERMISSAO'||err.message==='permissao');
     msg(perm?'Sem a permissão de instalar apps do Falha Crítica o Android não deixa atualizar. Toque em Tentar de novo e ative a opção.':'Não deu certo ('+((err&&err.message)||'erro')+'). Confira a internet e tente de novo.','#f87171')})});
 }
 var iniciar=function(){setTimeout(function(){window.FC_ATUALIZAR()},4000)};
 if(document.readyState==='complete')iniciar();else addEventListener('load',iniciar);
 // ao voltar para o app (ficou em segundo plano), confere de novo, no máximo a cada 6 horas
 var ult=Date.now();document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-ult>21600000){ult=Date.now();window.FC_ATUALIZAR()}});
}
})();
// barras de rolagem discretas no tema escuro (no PC o Windows mostra barras claras)
(function(){try{var s=document.createElement('style');s.textContent='html.fc-app-pc ::-webkit-scrollbar{width:10px;height:10px}html.fc-app-pc ::-webkit-scrollbar-track{background:transparent}html.fc-app-pc ::-webkit-scrollbar-thumb{background:#2f3f5c;border-radius:8px;border:2px solid #0a101c}html.fc-app-pc ::-webkit-scrollbar-thumb:hover{background:#3d5075}';(document.head||document.documentElement).appendChild(s)}catch(e){}})();
