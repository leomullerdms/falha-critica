// Falha Crítica: camada do app (PC e Android). Roda antes do site, dentro do app.
// O site é o mesmo do falhacritica.app.br; aqui só entra o que o app precisa a mais.
(function(){
var cap=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform();
window.FC_APP=window.FC_APP||(cap?'android':'pc');
document.documentElement.classList.add('fc-app','fc-app-'+window.FC_APP);
// liga a conta e a nuvem (Firebase) também dentro do app
try{localStorage.setItem('fc_cloud_force','1')}catch(e){}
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
