// Copia o site (pasta de cima) para app/www, que vai dentro do app como cópia para usar sem internet.
// O index.html recebe os ajustes do app (nativo/ajustes.json) e entra o app-nativo.js.
const fs=require('fs'),path=require('path');
const {ajustar}=require('../nativo/ajustes.js');
const SITE=path.resolve(__dirname,'..','..'),WWW=path.resolve(__dirname,'..','www');
const FORA=new Set(['.git','.github','app','baixar','apps-script','CNAME','robots.txt','sitemap.xml','node_modules']);
const fora=n=>FORA.has(n)||/^google.*\.html$/.test(n)||/\.rules$/.test(n);
fs.rmSync(WWW,{recursive:true,force:true});fs.mkdirSync(WWW,{recursive:true});
for(const n of fs.readdirSync(SITE)){if(fora(n))continue;fs.cpSync(path.join(SITE,n),path.join(WWW,n),{recursive:true})}
const ix=path.join(WWW,'index.html');
fs.writeFileSync(ix,ajustar(fs.readFileSync(ix,'utf8'),{exigir:true}));
fs.copyFileSync(path.resolve(__dirname,'..','nativo','app-nativo.js'),path.join(WWW,'app-nativo.js'));
fs.copyFileSync(path.resolve(__dirname,'..','nativo','ajustes.json'),path.join(WWW,'ajustes-app.json'));
console.log('Site copiado para app/www');
