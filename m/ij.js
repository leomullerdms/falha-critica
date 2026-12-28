// Falha Crítica · parte "Império de Jade" (m/ij.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== Império de Jade (início) =====
;(function(){
// Ficha de Tormenta RPG: Império de Jade, no modelo da ficha de Tormenta20.
// Regras resumidas com palavras próprias; dados compactados em ij.dat (gzip/base64), abertos na primeira vez.
// Fichas ficam em db com sis:'ij'. Controles: data-jx (ações) e data-jk (campos).
let jc=null,JT='geral',JARM='',JPK=null,JD=null,JLD=null,JERR='';
const JL={solo:false,mode:'reg',q:'',c:-1,cat:'',ch:'',g:''};
const AK=['for','des','con','int','sab','car'];
const AK7=[...AK,'hon'];
const AN={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma',hon:'Honra'};
const AB={for:'FOR',des:'DES',con:'CON',int:'INT',sab:'SAB',car:'CAR',hon:'HON'};
const CHN={for:'Braços',des:'Pernas',con:'Torso',int:'Mente',sab:'Espírito',car:'Emoções'};
const GR=['b','m','a','s','l'],GRN={b:'Básico',m:'Mediano',a:'Avançado',s:'Sublime',l:'Lendário'},GRC={b:1,m:3,a:6,s:10,l:15},GRD={b:15,m:18,a:22,s:25,l:28};
const CHG=['Fechado','Básico','Mediano','Avançado','Sublime','Lendário'];
const PB={8:-2,9:-1,10:0,11:1,12:2,13:3,14:4,15:6,16:8,17:11,18:14};
const JTABS=[['geral','Geral'],['per','Perícias'],['com','Combate'],['cls','Habilid.'],['jut','Jutsus'],['itn','Itens'],['pers','Notas'],['liv','Regras']];
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=n=>(n>=0?'+':'−')+Math.abs(n);
const md=v=>Math.floor((n0(v)-10)/2);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const jUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const jRnd=(f=20)=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%f}catch(e){return 1+Math.floor(Math.random()*f)}};
const ord=n=>n+'º';
const D=()=>JD;
// ---------- carregar os dados ----------
const jLoad=()=>{if(JD)return Promise.resolve(JD);if(JLD)return JLD;
 JLD=(async()=>{if(typeof DecompressionStream==='undefined')throw new Error('Este navegador é antigo demais. Atualize o navegador.');
  let b=typeof IJ_Z==='string'&&IJ_Z?IJ_Z:'';
  if(!b){const r=await fetch('ij.dat'+(window.IJ_V?'?v='+window.IJ_V:''));if(!r.ok)throw new Error('Não deu para baixar as regras. Confira a internet.');b=(await r.text()).trim()}
  const bin=Uint8Array.from(atob(b),ch=>ch.charCodeAt(0));
  JD=JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  JD.J={};JD.jut.forEach(j=>JD.J[j.n]=j);JD.T={};JD.tal.forEach(t=>JD.T[t.n]=t);
  return JD})();
 JLD.catch(e=>{JLD=null;JERR=e&&e.message||'erro'});return JLD};
window.ijLoad=jLoad;window.ijData=()=>JD;
const RAC=id=>JD&&JD.rac.find(x=>x.id===id)||null;
const CLS=id=>JD&&JD.cls.find(x=>x.id===id)||null;
const ARM=n=>(window.fcAtq&&fcAtq.row('ij',n))||(JD?(JD.arm.find(a=>a[0]===n)||JD.arm[0]):['Sem armadura','',0,0,99,0]);
const esc1=(e,lv)=>{if(!e)return '';let v='';Object.keys(e).map(Number).sort((a,b)=>a-b).forEach(l=>{if(lv>=l)v=e[l]});return v};
const dice=s=>{const m=String(s||'').replace(/\s/g,'').match(/\d*d\d+(?:[+-]\d+)?/i);return m?m[0]:''};
// dano da arma por inteiro: "1d8+1d6+2" (de "1d6/1d4" usa a primeira parte)
const wDice=s=>{const t=String(s||'').replace(/−/g,'-').replace(/\s/g,'').split('/')[0];return /^\d*d\d+([+-](\d*d\d+|\d+))*$/i.test(t)?t:dice(t)};
const jTn=(c,n)=>c.tal.filter(t=>t.n===n).length;
const jTor=c=>c.tal.filter(t=>JD&&JD.T[t.n]&&JD.T[t.n].c==='Tormenta').length;
// a escolha de um talento (perícia, tipo de armadura, jutsu ou habilidade), guardada em t.e
const jTe=(c,n)=>c.tal.filter(t=>t.n===n&&t.e).map(t=>t.e);
// ---------- ficha ----------
const jNovo=()=>{const c={id:jUid(),sis:'ij',v:2,hv:1,nome:'',jogador:'',campanha:'',raca:'hum',rb:['',''],cls:[{id:'samurai',nv:1}],a:{for:10,des:10,con:10,int:10,sab:10,car:10,hon:10},tal:[]};jClsT(c);return c};
// Talentos de graça: a classe do 1º nível dá os da lista (só ela) e o kaijin já nasce com dois da Tormenta. Ficam em c.tal com
// o:'cls' ou o:'rac', para trocar junto com a classe ou a raça. Ficha antiga (v:1) não muda sozinha: a aba Habilidades oferece.
const UA=['Usar Armaduras Leves','Usar Armaduras Médias','Usar Armaduras Pesadas'],US='Usar Armas Simples',UM='Usar Armas Marciais',UX='Usar Arma Exótica';
const JCT={bushi:[...UA,US,UM,'Fortitude Maior'],kensei:[UA[0],UA[1],US,UM,'Foco em Arma','Reflexos Rápidos'],monge:[US,UX,UX,UX,'Fortitude Maior','Reflexos Rápidos','Vontade de Ferro','Ataque Desarmado Aprimorado'],ninja:[US,UX,UX,UX,UX,'Reflexos Rápidos','Vontade de Ferro','Ataque Desarmado Aprimorado'],onimusha:[UA[0],UA[1],US,UM,'Fortitude Maior','Reflexos Rápidos','Rastrear'],samurai:[...UA,US,UM,'Fortitude Maior','Vontade de Ferro'],shinkan:[UA[0],US,'Vontade de Ferro'],shugenja:[US,'Fortitude Maior','Vontade de Ferro'],wujen:[US,'Vontade de Ferro'],yakuza:[UA[0],US,'Reflexos Rápidos']};
const JRT={kaijin:['Anatomia Insana','Carapaça']};
const jFree=(c,o,L)=>{c.tal=[...L.map(n=>({n,o})),...(c.tal||[]).filter(t=>t.o!==o)]};
const jClsT=c=>jFree(c,'cls',JCT[c.cls[0].id]||[]);
const jRacT=c=>jFree(c,'rac',JRT[c.raca]||[]);
// ficha antiga: o que a pessoa já tinha anotado vira o talento de graça, e só entra o que falta
const jFalta=c=>{const L=[];[['cls',JCT[c.cls[0].id]||[]],['rac',JRT[c.raca]||[]]].forEach(([o,N])=>{const tem={};c.tal.forEach(t=>{if(!t.o)tem[t.n]=(tem[t.n]||0)+1});N.forEach(n=>{if(tem[n])tem[n]--;else L.push([n,o])})});return L};
const jPorFalta=c=>{[['cls',JCT[c.cls[0].id]||[]],['rac',JRT[c.raca]||[]]].forEach(([o,N])=>N.forEach(n=>{const t=c.tal.find(x=>x.n===n&&!x.o);if(t)t.o=o;else c.tal.push({n,o})}));c.v=2};
const jFix=c=>{c.sis='ij';if(window.fcAtq)fcAtq.load(c);
 ['nome','jogador','campanha','xp','fam','dai','notas','apar','hist','idi','arm'].forEach(k=>{c[k]??=''});if(!c.arm)c.arm='Sem armadura';c.v=n0(c.v)||1;c.arx??='';if(!Array.isArray(c.ef))c.ef=[];
 if(!Array.isArray(c.rb))c.rb=['',''];
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'samurai',nv:1}];c.cls=c.cls.filter(x=>x&&x.id);if(!c.cls.length)c.cls=[{id:'samurai',nv:1}];c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,20)});
 c.a??={};AK7.forEach(k=>{c.a[k]=cl(n0(c.a[k]??10)||10,1,c.semlim?99:40)});
 c.hd=n0(c.hd);c.pk??={};c.ch??={};AK.forEach(k=>{c.ch[k]=cl(n0(c.ch[k]),0,5)});
 c.x??={};['pv','pm','ca','fort','ref','von','desl','atq','cd','lim','rd'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};c.r.pv??=null;c.r.pm??=null;c.r.tpv=nn(c.r.tpv);
 c.esc=cl(n0(c.esc),0,3);if(c.esc===3&&!c.hbs)c.esc=0;
 if(!Array.isArray(c.wp))c.wp=[{id:jUid(),n:'Ataque desarmado',dn:'1d3',cr:'x2',ty:'E',at:'for',o:0,dmo:0}];
 if(!Array.isArray(c.ju))c.ju=[];if(!Array.isArray(c.tal))c.tal=[];if(!Array.isArray(c.cond))c.cond=[];if(!Array.isArray(c.inv))c.inv=[];
 c.mo??={};['o','p'].forEach(k=>{c.mo[k]=nn(c.mo[k])});c.rf=c.rf?1:0;c.salv=c.salv?1:0;c.us??={};
 if(c.v<2&&!jFalta(c).length)jPorFalta(c);if(!c.hv&&c.cls[0].nv<2)c.hv=1;
 return c};
const lvOf=(c,id)=>{const x=c.cls.find(k=>k.id===id);return x?x.nv:0};
const tot=c=>c.cls.reduce((s,x)=>s+x.nv,0);
const tFx=c=>{const L=[];c.tal.forEach(t=>{const T=JD&&JD.T[t.n];if(T&&T.fx)T.fx.split(',').forEach(f=>L.push(f.trim()));if(t.n==='Foco em Perícia'&&t.e)L.push('per:'+t.e+':4')});return L};
const honFx=h=>h>=22?'Digníssimo':h>=16?'Honrado':h>=10?'Honesto':h>=6?'Desonrado':h>=1?'Sórdido':'Desumano';
// Coração Gelado (hanyô): o chacra das emoções fecha para sempre e o traço passa para outra habilidade, escolhida no talento
const jGel=c=>jTe(c,'Coração Gelado')[0]||'';
// grau automático de chacra dado por raça, classe e devoção
const autoCh=c=>{const A={};AK.forEach(k=>A[k]=0);const up=(k,g)=>{A[k]=Math.max(A[k],g)};const gl=l=>l>=15?5:l>=10?4:l>=6?3:l>=3?2:1;
 if(c.raca==='hanyo'){const g=jGel(c);if(!jTn(c,'Coração Gelado'))up('car',1);else if(g)up(g,1)}
 if(['Devoto de Lin-Wu','Devoto da Família Celestial','Devoto do Bushintau'].some(n=>jTn(c,n)))up('sab',1);
 const sh=lvOf(c,'shinkan'),su=lvOf(c,'shugenja'),wu=lvOf(c,'wujen');
 if(sh)up('sab',gl(sh));if(su)up('sab',gl(su));if(wu)up('int',gl(wu));if(lvOf(c,'samurai'))up('sab',1);
 return A};
// Condições (p. 250): o que cada uma tira. Efeitos diferentes somam; abalado/apavorado e fatigado/exausto são graus da mesma (vale a pior).
// a ataque, am corpo a corpo, ar à distância, d dano, ca, rf Reflexos, te todos os testes, fd perícias de For/Des, dx perícias de Des,
// pc Percepção, ii Iniciativa, ds deslocamento, dp desprevenido, in indefeso, lt lento, pa parado
const JCD={Abalado:{a:-2,te:-2,t:'−2 em ataques e em todos os testes'},Agarrado:{a:-2,dp:1,pa:1,t:'−2 em ataques, desprevenido e parado; só ataca com armas leves'},Apavorado:{a:-2,te:-2,t:'−2 em ataques e em todos os testes; deve fugir da fonte do medo'},Atordoado:{dp:1,t:'sem ações e desprevenido'},'Caído':{am:-4,ds:-6,t:'−4 em ataques corpo a corpo e −6m; quem ataca você tem +4 corpo a corpo e −4 à distância'},Cego:{dp:1,ca:-4,fd:-4,ds:-9,t:'desprevenido, mais −4 na CA, −4 em perícias de Força e Destreza, −9m e 50% de falha nos ataques'},Confuso:{t:'role 1d6 no começo do turno: 1 anda sem rumo, 2-3 não age, 4-5 ataca o mais próximo, 6 age normalmente'},Desprevenido:{dp:1,t:'−4 na CA e em Reflexos'},Enjoado:{t:'só uma ação padrão ou de movimento por rodada'},Enredado:{am:-2,ar:-4,ca:-2,rf:-2,dx:-2,ds:-6,t:'−2 em ataques corpo a corpo, CA, Reflexos e perícias de Destreza, −4 à distância e −6m'},Exausto:{a:-3,d:-3,ca:-3,rf:-3,fd:-3,ds:-9,t:'−3 em ataques, dano, CA, Reflexos e perícias de Força e Destreza, e −9m'},Fascinado:{pc:-4,pa:1,t:'parado, só observa, −4 em Percepção'},Fatigado:{a:-1,d:-1,ca:-1,rf:-1,fd:-1,t:'−1 em ataques, dano, CA, Reflexos e perícias de Força e Destreza; não corre nem faz investida'},Inconsciente:{in:1,pa:1,t:'indefeso e sem ações'},'Incorpóreo':{t:'só é afetado por jutsus, itens mágicos (50% de falha) e outros incorpóreos'},Indefeso:{in:1,t:'CA 5 e sem teste de Reflexos'},'Invisível':{t:'50% de falha nos ataques contra você; seus alvos ficam desprevenidos'},Lento:{a:-2,ca:-2,rf:-2,lt:1,t:'−2 em ataques, CA e Reflexos, 3m de deslocamento e uma ação por rodada'},'Nível negativo':{a:-1,te:-1,t:'−1 em ataques e em todos os testes, e perde 2 PV e 2 PM (cada nível)'},Ofuscado:{a:-1,t:'−1 em ataques'},Paralisado:{in:1,pa:1,t:'indefeso e parado; só ações mentais'},Pasmo:{t:'sem ações'},Sangrando:{t:'no começo do turno, teste de Constituição CD 15 ou perde 1d4 PV'},Surdo:{ii:-4,pc:-4,t:'−4 em Iniciativa e Percepção; jutsus com mantra pedem Vontade'},Surpreendido:{dp:1,t:'sem ações e desprevenido na primeira rodada'}};
function jCnd(c){const K={a:0,am:0,ar:0,d:0,ca:0,rf:0,te:0,fd:0,dx:0,pc:0,ii:0,ds:0,dp:0,in:0,lt:0,pa:0},S=new Set(c.cond);if(S.has('Apavorado'))S.delete('Abalado');if(S.has('Exausto'))S.delete('Fatigado');
 S.forEach(n=>{const o=JCD[n];if(!o)return;const q=n==='Nível negativo'?c.cond.filter(x=>x===n).length:1;Object.keys(o).forEach(k=>{if(k==='t')return;if(['dp','in','lt','pa'].includes(k))K[k]=1;else K[k]+=o[k]*q})});
 if(K.dp&&!K.in){K.ca-=4;K.rf-=4}return K}
function jCalc(c){const R={},S=RAC(c.raca),fx=tFx(c),E=(k,g)=>window.FCEF?FCEF.sum(c,k,g):0,K=R.k=jCnd(c);
 R.nv=Math.min(20,tot(c));R.half=Math.floor(R.nv/2);
 const C0=CLS(c.cls[0].id);
 R.rb={};AK7.forEach(k=>R.rb[k]=0);
 if(S){Object.entries(S.a||{}).forEach(([k,v])=>R.rb[k]+=v);if(S.esc){[...new Set(c.rb.filter(k=>AK.includes(k)))].slice(0,2).forEach(k=>R.rb[k]+=2)}R.rb.hon+=S.hon||0}
 if(C0)R.rb.hon+=C0.hon||0;
 // m0: modificadores permanentes (contam para PV e PM). a/m: com os efeitos ligados (Físico do Dragão etc.)
 R.a={};R.m0={};R.at={};AK.forEach(k=>{const v=Math.max(1,c.a[k]+R.rb[k]);R.m0[k]=md(v);R.at[k]=E('at.'+k);R.a[k]=Math.max(1,v+R.at[k])});
 // cada nível avançado na classe do 1º nível dá +1 de Honra (p. 81)
 R.honN=Math.max(0,c.cls[0].nv-1);R.honB=c.a.hon+R.rb.hon+R.honN;R.at.hon=E('at.hon');R.a.hon=Math.max(0,R.honB+c.hd+R.at.hon);
 R.m={};AK7.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m,M0=R.m0;M0.hon=md(Math.max(0,R.honB+c.hd));
 R.pts=AK7.reduce((s,k)=>s+(PB[c.a[k]]??(c.a[k]>18?14+(c.a[k]-18)*3:-2)),0);
 // chacras
 const au=autoCh(c);R.ch={};R.chAuto=au;AK.forEach(k=>R.ch[k]=Math.max(au[k],c.ch[k]));if(c.raca==='hanyo'&&jTn(c,'Coração Gelado'))R.ch.car=0;
 R.chMod=AK.reduce((s,k)=>s+(R.ch[k]?Math.max(0,M0[k]):0),0);
 // PV
 const mc=md(Math.max(1,c.a.con+R.rb.con+E('at.con',x=>x.pvc)));
 let pv=0,first=true;c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=0;i<x.nv;i++){pv+=(first?K.pv[0]:K.pv[1])+mc;first=false}});
 pv+=fx.filter(f=>f==='pv:nv').length*R.nv;
 R.pvMax=Math.max(1,pv+c.x.pv);
 // PM
 let pm=0;first=true;c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=0;i<x.nv;i++){pm+=first?K.pm[0]:K.pm[1];first=false}});
 R.pmb=[];c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.hab.forEach(h=>{if(h.pmb&&h.lv[0]<=x.nv){const v=h.pmb==='sabhon'?Math.max(M0.sab,M0.hon):M0[h.pmb];R.pmb.push([h.n,Math.max(0,v)])}})});
 pm+=R.chMod+R.pmb.reduce((s,x)=>s+x[1],0);
 pm+=fx.filter(f=>f==='pm:nv2').length*Math.floor(R.nv/2)+fx.filter(f=>f==='pm:1').length;
 R.pmMax=Math.max(0,pm+c.x.pm);
 R.lim=R.nv+AK.reduce((s,k)=>s+(R.ch[k]?Math.max(0,M[k]):0),0)+c.x.lim;
 R.cur={pv:c.r.pv==null?R.pvMax:cl(n0(c.r.pv),-R.pvMax*2,R.pvMax),pm:c.r.pm==null?R.pmMax:cl(n0(c.r.pm),0,R.pmMax)};
 // Resolução ligada (bushi): do 9º em diante continua de pé com 0 PV; do 16º em diante só morre no total negativo
 const bu=lvOf(c,'bushi'),reso=c.ef.some(x=>x.n==='Resolução');R.dead=-(bu>=16&&reso?R.pvMax:Math.floor(R.pvMax/2));R.depe=(bu>=9&&reso)||c.ef.some(x=>x.n==='Determinação Honrada');
 // em perigo (hanyô): metade dos PV ou menos, ou uma condição que tira CA
 R.salv=c.raca==='hanyo'&&(!!c.salv||R.cur.pv<=Math.floor(R.pvMax/2)||K.ca<0||!!K.in);
 // Perto da morte (bushi 10º): abaixo da metade dos PV, dobra quando sobram poucos
 {const g=bu>=17?20:10;R.pdm=bu>=10&&R.cur.pv<R.pvMax/2?(bu>=17?8:4)*(R.cur.pv<=g?2:1):0}
 // BBA
 // tamanho: Médio 0; cada categoria maior tira CA e ataque (−1, −2, −4, −8)
 R.tam=cl((S&&S.ca?0:1)+E('tam'),0,5);const tz=[1,0,-1,-2,-4,-8][R.tam];
 R.bba=c.cls.reduce((s,x)=>{const K=CLS(x.id);if(!K)return s;return s+(K.bba==='f'?x.nv:K.bba==='t'?Math.floor(3*x.nv/4):Math.floor(x.nv/2))},0);
 // armadura
 const A=ARM(c.arm),X=c.arx&&c.arx!==A[0]&&(A[1]==='Leve'||A[1]==='Média')?ARM(c.arx):null;R.arm=A;R.arx=X;const noArm=!A[1];
 const foc=n=>jTe(c,n).some(t=>t===A[1]||(X&&t===X[1]));
 const HS=window.fcAtq?fcAtq.sh(c,'ij'):null,escB=HS?n0(HS.def):c.esc===2?2:c.esc===1?1:0,escP=c.esc?Math.min(0,-(HS?Math.abs(n0(HS.pen)):c.esc)+(c.eop?1:0)):0,faM=!noArm&&foc('Foco em Armadura');
 const pa=x=>x?x[5]:0;R.pen=Math.min(0,pa(A)+pa(X)+(noArm?0:(c.aop?1:0)+(faM?1:0)))+escP+E('pen');
 R.dexM=Math.min(A[4],X?X[4]:99);
 R.ca5=[];const cab=(n,v)=>{if(v)R.ca5.push([n,v])};
 const mo=lvOf(c,'monge'),ni=lvOf(c,'ninja'),sh=lvOf(c,'shugenja');
 // reserva de força: o dobro do modificador de Honra (Bênção de Hikari conta a Honra 4 pontos maior)
 R.res=2*Math.max(0,jTn(c,'Bênção de Hikari')?md(R.a.hon+4):M.hon);
 R.refx=0;const livre=c.ef.some(x=>x.lv);
 if(K.in){cab('Indefeso (CA 5)',-5);cab('Tamanho',tz)}
 else{
 cab('Metade do nível',R.half);cab('Destreza',Math.min(M.des,R.dexM));cab(A[0],A[3]);if(X)cab(X[0],X[3]);cab(HS?HS.n:'Escudo',escB);if(faM)cab('Foco em Armadura',1);
 cab('Tamanho',tz);
 if(mo&&noArm&&!c.esc)cab('Sexto sentido',Math.max(1,M.sab)+Math.floor(mo/5));
 if(ni&&noArm&&!c.esc)cab('Esquiva engenhosa',Math.max(1,M.int)+Math.floor(ni/5));
 if(sh&&R.a.hon>=16)cab('Defesa da honra',Math.max(0,M.hon)+Math.floor(sh/5));
 fx.forEach(f=>{if(f==='ca:1')cab('Talento',1);if(f==='ca:con'&&noArm)cab('Casca Grossa',Math.max(0,M.con));if(f==='ca:torm')cab('Carapaça',1+Math.floor(Math.max(0,jTor(c)-1)/2))});
 cab('Efeitos ligados',E('ca'));cab('Condições',K.ca);cab('Outros',c.x.ca)}
 if(mo&&noArm&&!c.esc)R.refx+=Math.max(1,M.sab)+Math.floor(mo/5);if(ni&&noArm&&!c.esc)R.refx+=Math.max(1,M.int)+Math.floor(ni/5);if(sh&&R.a.hon>=16)R.refx+=Math.max(0,M.hon)+Math.floor(sh/5);
 R.ca=10+R.ca5.reduce((s,x)=>s+x[1],0);
 // redução de dano: fontes diferentes somam (p. 253)
 R.rd=[];const rdd=(n,v)=>{if(v>0)R.rd.push([n,v])};
 if([A,X].some(x=>x&&x[0]==='Suchiiru'))rdd('Suchiiru',1);if(!noArm&&foc('Especialização em Armadura'))rdd('Especialização em Armadura',2);
 if(jTn(c,'Corpo Aberrante'))rdd('Corpo Aberrante',2+Math.floor(Math.max(0,jTor(c)-1)/2));if(mo>=20)rdd('Autoperfeição',15);rdd('Efeitos ligados',E('rd'));rdd('Outros',c.x.rd);
 R.rdT=R.rd.reduce((s,x)=>s+x[1],0);R.re=E('re');
 // chance de ignorar o dano extra de críticos e furtivos: as fontes somam
 R.frt=(bu>=5?25*Math.min(4,1+Math.floor((bu-5)/5)):0)+(jTn(c,'Anatomia Insana')?25*(1+Math.floor(Math.max(0,jTor(c)-1)/2)):0);
 // resistências
 const sv=k=>fx.filter(f=>f===k+':2').length*2+fx.filter(f=>f===k+':1').length;
 const rs=((S&&S.sv)||0)+E('sv')+K.te;
 R.fort=R.half+M.con+rs+sv('fort')+E('fort')+c.x.fort;R.ref=R.half+M.des+rs+sv('ref')+R.refx+E('ref')+K.rf+c.x.ref;R.von=R.half+M.sab+rs+sv('von')+E('von')+c.x.von;R.noRef=!!K.in;
 // perícias
 const tre=jTe(c,'Treino em Perícia'),yak=lvOf(c,'yakuza');
 R.trMax=Math.max(1,(C0?C0.per:2)+M0.int)+(c.raca==='hum'?2:0)+jTn(c,'Treino em Perícia')-tre.length;R.trN=0;
 const csk=new Set();c.cls.forEach(x=>{const K=CLS(x.id);if(K)K.sk.forEach(s=>csk.add(s))});R.csk=csk;
 const pt={};fx.forEach(f=>{const m=f.match(/^per:(.+):(\d+)$/);if(m)pt[m[1]]=(pt[m[1]]||0)+ +m[2]});
 if(jTn(c,'Investigador'))['Obter Informação','Percepção'].forEach(n=>pt[n]=(pt[n]||0)+Math.max(0,M.int));
 if(jTn(c,'Detectar Mentiras')&&R.a.hon>=16)pt['Intuição']=(pt['Intuição']||0)+2*Math.max(0,M.hon);
 R.sk={};JD.per.forEach(([n,a,so,ap])=>{const s=c.pk[n]||{},tg=tre.includes(n),t=!!s.t||tg;if(s.t&&!tg)R.trN++;let at=a;
  if(n==='Atletismo'&&(c.raca==='henge'||(jTn(c,'Ágil')&&M.des>M.for)))at='des';if(n==='Intimidação'&&(c.raca==='kaijin'||(jTn(c,'Violência Velada')&&M.for>M.car)))at='for';
  const tt=t||(yak&&n==='Conhecimento'),fis=at==='for'||at==='des';
  let b=(tt?R.nv+3:R.half)+M[at]+n0(s.o)+(S&&S.per&&S.per[n]||0)+(pt[n]||0)+(ap||(c.ast&&fis)?R.pen:0)+E('pk')+E('p.'+n)+K.te+(fis?K.fd:0)+(at==='des'?K.dx:0)+(n==='Percepção'?K.pc:0)+(n==='Iniciativa'?K.ii:0);
  if(mo>=4&&noArm&&!c.esc&&(n==='Acrobacia'||n==='Atletismo'))b+=5*Math.min(4,1+Math.floor((mo-4)/5));
  if(ni&&(n==='Acrobacia'||n==='Furtividade'))b+=ni>=14?15:ni>=7?10:5;
  const ok=tt||!so||(c.raca==='vanara'&&n==='Conhecimento');
  R.sk[n]={a:at,t,tg,b,ok,cs:csk.has(n)}});
 // deslocamento: armadura média ou pesada tira 3m; as condições nunca deixam menos de 1,5m
 let ds=9;if(!livre&&[A,X].some(x=>x&&(x[1]==='Média'||x[1]==='Pesada')))ds-=3;
 if(bu>=2)ds+=3;if(mo>=3)ds+=3*Math.floor(mo/3);if(ni)ds+=ni>=14?9:ni>=7?6:3;
 ds+=fx.filter(f=>f==='desl:3').length*3+E('ds')+c.x.desl;if(!livre){if(K.ds)ds=Math.max(1.5,ds+K.ds);if(K.lt)ds=Math.min(ds,3)}R.desl=K.pa&&!livre?0:Math.max(0,ds);
 R.atkB=tz;
 R.ini=R.sk['Iniciativa'].b;
 R.xpNext=R.nv<20?JD.xp[R.nv]:null;
 R.cdx=c.x.cd;
 c._c={pvMax:R.pvMax,pmMax:R.pmMax,ca:R.ca,ini:R.ini,hon:R.a.hon,rn:S?S.n:'',cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),nv:R.nv,fort:R.fort,ref:R.ref,von:R.von,desl:R.desl};
 return R}
// custo de um jutsu para esta ficha: grau (Dominar Jutsu conta um grau a menos) + aprimoramentos − descontos.
// Com desconto de ninja, shugenja ou Poder Salvador o mínimo é 0 PM; sem ele, 1 PM
const jutBase=(c,j)=>{const g=GR.indexOf(j.g);return jTe(c,'Dominar Jutsu').includes(j.n)?(g>0?GRC[GR[g-1]]:0):GRC[j.g]||1};
const jutOff=(c,R,j)=>{let v=0;const ni=lvOf(c,'ninja');if(ni>=10&&/ninja/i.test(j.ds||''))v+=ni>=17?3:1;if(lvOf(c,'shugenja')>=20&&R.a.hon>=16)v+=Math.max(R.m.sab,R.m.hon,0);if(R.salv)v+=1;return v};
const jutTot=(c,R,j,up)=>{const o=jutOff(c,R,j);return Math.max(o?0:1,jutBase(c,j)+(up||0)-o)};
const jutCost=(c,R,j)=>jutTot(c,R,j,0);
// Bênçãos da Família Celestial: +2 na CD dos jutsus do atributo ou do descritor
const BNC={'Bênção de Doragami':j=>j.ch==='int','Bênção de Mizuha':j=>j.ch==='car','Bênção de Shunka\'Shuuto':j=>j.ch==='sab','Bênção de Wang-Ho':j=>j.ch==='des','Bênção de Hinotori':j=>/fogo/i.test(j.ds||''),'Bênção de Leen':j=>/trevas/i.test(j.ds||'')};
const jCdB=(c,j)=>Object.keys(BNC).reduce((s,n)=>s+(c.tal.some(t=>t.n===n)&&BNC[n](j)?2:0),0);
// CD da resistência, com as bênçãos e os talentos de aprimoramento usados
const jCD=(c,R,j,C)=>GRD[j.g]+R.cdx+jCdB(c,j)+((C&&C.tl['Jutsu Irresistível'])||0)+(C&&C.tl['Jutsu Honrado']?Math.max(0,R.m.hon):0);
// jutsus que a classe ou a devoção libera pelo nome: de qualquer chacra (no grau que você já executa) e sem violação de honra
const jNm=(c,j)=>{const n=norm(j.n),t=r=>r.test(n),l=id=>lvOf(c,id);
 return !!((l('kensei')>=3&&t(/\b(golpe|arma)s?\b/))||(l('monge')>=3&&t(/\bkata\b/))||(l('monge')>=4&&t(/\btoque\b/))||(l('samurai')>=2&&t(/\bkiai\b/))||(l('shinkan')&&t(/\b(espirito|espiritual|ancestrais)\b/))||(l('shugenja')&&t(/\b(celestial|ancestrais)\b/))||(l('wujen')&&t(/\bmandala\b/))||(t(/\blin wu\b/)&&(jTn(c,'Devoto de Lin-Wu')||l('samurai'))))};
const jutOk=(c,R,j)=>{const g=GR.indexOf(j.g)+1,mx=Math.max(...AK.map(k=>R.ch[k])),n=norm(j.n);if(R.ch[j.ch]>=g)return true;if(lvOf(c,'ninja')>=3&&/ninja/i.test(j.ds||''))return true;
 if(lvOf(c,'kensei')>=7&&/Arma de Dai.Gun/.test(j.n))return true;if(lvOf(c,'monge')>=7&&/Integridade Corporal/i.test(j.n))return true;if(lvOf(c,'samurai')>=7&&/Face Horripilante/i.test(j.n))return true;
 if(n==='mandala escudo'&&jTn(c,'Campo de Força'))return true;if(n==='invisibilidade ninja'&&jTn(c,'Camuflagem'))return true;
 if(mx<g)return false;if(jNm(c,j)||lvOf(c,'wujen')>=19)return true;
 if((jTn(c,'Bênção de Hinotori')&&/fogo/i.test(j.ds||''))||(jTn(c,'Bênção de Leen')&&/trevas/i.test(j.ds||'')))return true;
 return c.tal.some(t=>/^Bênção de /.test(t.n)&&n.includes(norm(t.n.slice(10))))};
// violação de honra ao executar (p. 166): ilusão e encantamento são leves (moderadas nos graus altos); trevas é pior
const jViK=(c,j)=>{if(jNm(c,j)||(lvOf(c,'samurai')>=7&&/Face Horripilante/i.test(j.n)))return '';const g=GR.indexOf(j.g),d=j.ds||'';if(/trevas/i.test(d))return g>2?'e':g>0?'s':'m';return /ilus|encantamento/i.test(d)?(g>2?'m':'l'):''};
// ---------- pedacinhos ----------
const jBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const jStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-jx="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-jx="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const jIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-jk="${p}"${o.n?' data-jn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const jTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-jk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const jSel=(p,v,opts,lb)=>`<select data-jk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const jChk=(p,on,lb)=>`<label class="fck"><input type="checkbox" data-jk="${p}" ${on?'checked':''}> ${lb}</label>`;
const jRoll=(b,n)=>`data-jx="roll" data-b="${b}" data-n="${esc(n)}"`;
const jTheme=on=>{const L=document.documentElement.classList;L.toggle('ij',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','fu','rn')}};
const jTxt=t=>{let h='';String(t||'').split('\n').forEach(l=>{if(!l.trim())return;if(l.startsWith('■ ')){h+=`<h5 class="zh5">${esc(l.slice(2))}</h5>`;return}if(l.startsWith('• ')){h+=`<p class="zli">• ${esc(l.slice(2))}</p>`;return}h+=`<p>${esc(l)}</p>`});return h};
const jDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||jTxt(t)}</div>${o.foot||''}</details>`;
const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo as regras…')}</p></div>`;
const NOTA=`<p class="zsrd">Tormenta RPG: Império de Jade pertence à Jambô Editora. Os textos desta ficha são resumos com palavras próprias para consulta na mesa; o livro tem as regras completas.</p>`;
// ---------- telas ----------
function ijHome(){SYS='ij';jTheme(true);jc=null;JL.solo=false;jPkClose();
 $('#ttl').textContent='Império de Jade';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');const n=$('#nav');n.hidden=true;n.classList.remove('ynav');
 const L=db.filter(x=>x.sis==='ij');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-jx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-jx="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Regras, jutsus e talentos</b><small>Honra, chacras, 250 jutsus e 203 talentos para consultar</small></span></button>`+(typeof bkBanner==='function'?bkBanner():'')+
  (L.length?L.map(c=>{jFix(c);const k=c._c||{};return `<div class="card" data-jx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${esc([k.rn,k.cn].filter(Boolean).join(' · '))||'Nível '+tot(c)}</div></div><button class="btn" data-jx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${JARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar seu herói de Tamu-ra.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',NOTA+(typeof bkFoot==='function'?bkFoot():''));
 jLoad().catch(()=>{})}
const jBody=(k,c,R)=>k==='geral'?jGeral(c,R):k==='per'?jPer(c,R):k==='com'?jCom(c,R):k==='jut'?jJut(c,R):k==='cls'?jCls(c,R)+jTal(c,R):k==='itn'?jItn(c,R):k==='pers'?jPers(c,R):jLiv();
function jRender(){const c=jc;if(!c&&!JL.solo)return;SYS='ij';jTheme(true);
 const n=$('#nav');
 if(JL.solo){$('#ttl').textContent='Regras';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=JTABS.map(([k,l])=>`<button data-jx="tab" data-k="${k}" class="${JT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 if(!JD){$('#app').innerHTML=JERR&&!JLD?`<div class="empty"><div class="big">Não deu para abrir as regras</div><p>${esc(JERR)}</p><button class="btn r" data-jx="retry">Tentar de novo</button></div>`:loading();
  jLoad().then(()=>{if(SYS==='ij'&&(jc||JL.solo))jRender()}).catch(()=>{if(SYS==='ij')jRender()});return}
 const y=window.scrollY;
 if(JL.solo){$('#app').innerHTML=jLiv();return}
 jFix(c);const R=jCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(JPK&&!JPK.form)jPkDraw();return}
 $('#app').innerHTML=jBody(JT,c,R);
 window.scrollTo(0,y);if(JPK&&!JPK.form)jPkDraw()}
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
function jGeral(c,R){const d=D(),S=RAC(c.raca);let h=window.mesaRow?mesaRow(c):'';
 const clsRows=c.cls.map((x,i)=>{const K=CLS(x.id);return `<div class="zcl"><div>${jSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${jStep('cls.'+i,x.nv,{dn:x.nv<=1,up:R.nv>=20,lb:'Nível de '+(K?K.n:'')})}${i>0?`<button type="button" class="fsx" data-jx="cdel" data-i="${i}" aria-label="Tirar classe">✕</button>`:''}</div>`}).join('');
 h+=jBox('Personagem',`${jIn('Nome','nome',c.nome)}<div class="g2">${jIn('Jogador','jogador',c.jogador)}${jIn('Família / clã','fam',c.fam,{ph:'Ex.: Família Tomoe'})}</div>
  <div><label>Raça</label>${jSel('raca',c.raca,d.rac.map(r=>[r.id,r.n]),'Raça')}</div>
  ${S&&S.esc?`<div class="g2">${[0,1].map(i=>`<div><label>+2 em</label>${jSel('rb.'+i,c.rb[i],[['','— escolha —'],...AK.map(k=>[k,AN[k],c.rb[1-i]===k])],'+2 em')}</div>`).join('')}</div>`:''}
  <div class="jclw"><label style="margin-top:8px">Classe e nível</label>${clsRows}
  ${R.nv<20?`<button type="button" class="btn" data-jx="cadd" style="margin-top:6px">+ Multiclasse</button>`:''}</div>
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>BBA ${sg(R.bba)}</small></div><div class="g2" style="flex:1;margin-left:12px">${jIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo</label><input value="${R.xpNext==null?'Máximo':R.xpNext.toLocaleString('pt-BR')+' XP'}" readonly tabindex="-1"></div></div></div>
  ${n0(c.xp)>=(R.xpNext||1e9)?`<p class="ytip"><b>Você já tem XP para o ${ord(R.nv+1)} nível.</b> Suba o nível da classe acima.</p>`:''}`);
 h+=jBox('Habilidades',`${slimSw?slimSw(c.semlim,'data-jx="slim"'):''}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${jRoll(R.m[k],'Teste de '+AN[k])} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]} ${R.a[k]}</b>${jStep('a.'+k,c.a[k],{dn:c.a[k]<=1,lb:AN[k]})}${R.rb[k]?`<small class="zrb">${sg(R.rb[k])} da raça</small>`:''}</div>`).join('')}</div>
  <p class="ytip">Compra por pontos: ${R.pts} de 24 gastos (8 custa −2, 10 custa 0, 14 custa 4, 16 custa 8, 18 custa 14). Ou role 4d6 sete vezes e descarte o menor dado. A cada nível você ganha +1 numa habilidade ou um talento.</p>`);
 const hf=honFx(R.a.hon);
 h+=jBox('Honra',`<div class="jhon"><button type="button" class="jhonv" ${jRoll(R.m.hon,'Teste de Honra')}><b>${R.a.hon}</b><small>${sg(R.m.hon)}</small></button><div><b class="jhonf">${hf}</b><small>Base ${c.a.hon}${R.rb.hon?' '+sg(R.rb.hon)+' raça e classe':''}${R.honN?' '+sg(R.honN)+' dos níveis':''}${c.hd?' '+sg(c.hd)+' na campanha':''}${R.at.hon?' '+sg(R.at.hon)+' de efeitos':''}</small>
  <div class="jhonr"><div><label>Base</label>${jStep('a.hon',c.a.hon,{dn:c.a.hon<=1,lb:'Honra base'})}</div><div><label>Ganho ou perda</label>${jStep('hd',c.hd,{lb:'Honra ganha ou perdida'})}</div></div></div></div>
  ${!c.hv&&R.honN?`<div class="zres"><div><b>A ficha agora soma a Honra dos níveis (+${R.honN})</b><small>Cada nível avançado na classe do 1º nível dá +1 de Honra. Você já tinha somado isso à mão?</small></div><div class="zresr"><button type="button" class="btn r" data-jx="hvs">Sim, tirar ${R.honN}</button><button type="button" class="btn" data-jx="hvn">Não</button></div></div>`:''}
  <div class="jviol"><span>Violação:</span>${[['l','Leve','1'],['m','Moderada','1d3'],['s','Severa','1d4+1'],['e','Extrema','2d4']].map(([k,l,dd])=>`<button type="button" class="btn" data-jx="viol" data-k="${k}" data-d="${dd}">${l} <small>−${dd}</small></button>`).join('')}</div>
  <div class="zres"><div><b>Reserva de força</b><small>${R.m.hon>0?`+${R.res} num teste ou na CA, PV de volta e outras ajudas, ${lvOf(c,'samurai')>=14&&R.a.hon>=16?'uma vez por cena':'uma vez por sessão'}${c.rf?'. Já usada':''}`:'pede modificador de Honra positivo'}</small></div><div class="zresr"><button type="button" class="btn${c.rf?'':' r'}" data-jx="rf"${R.m.hon<=0?' disabled':''}>${c.rf?'Recuperar':'Usar'}</button></div></div>
  <p class="ytip">Violações: com Honra 15 ou menos você não perde pelas leves; 9 ou menos, nem pelas moderadas; 5 ou menos, nem pelas severas. A ficha já faz essa conta.</p>
  ${(lvOf(c,'samurai')||lvOf(c,'shugenja'))&&R.a.hon<16?`<p class="ytip jwarn">Com Honra abaixo de 16, as habilidades de ${lvOf(c,'samurai')?'samurai':'shugenja'} não funcionam.</p>`:''}`);
 h+=fcEfeitosH(c,'data-jk');
 return h}
JCD.Flanqueado={t:'quem flanqueia você tem +2 nos ataques'};
const COND=Object.keys(JCD).sort((a,b)=>a.localeCompare(b,'pt'));
function jPer(c,R){
 return jBox('Perícias',`<p class="ytip">Toque no valor para rolar. T = treinada (nível + 3); sem treino você soma metade do nível. O campo da direita é para um bônus a mais. Treinadas: <b>${R.trN} de ${R.trMax}</b> (${CLS(c.cls[0].id)?CLS(c.cls[0].id).per:2} da classe + Int${c.raca==='hum'?' + 2 de humano':''}). Em negrito, perícias da sua classe.${R.pen?' Penalidade de armadura '+R.pen+' já descontada onde vale.':''}${R.k.te||R.k.fd||R.k.dx||R.k.pc||R.k.ii?' As condições da aba Combate já estão descontadas.':''}</p>`+
  D().per.map(([n,a,so,ap])=>{const s=R.sk[n];return `<div class="ysk"><button type="button" class="ysv2" ${s.ok?jRoll(s.b,n):'disabled'}>${s.ok?sg(s.b):'—'}</button><span class="ysn">${s.cs?'<b>':''}${esc(n)}${s.cs?'</b>':''}<small>${AB[s.a]}${so?' · só treinada':''}${ap?' · armadura':''}${s.tg?' · do talento Treino':''}</small></span><span class="ytg"><button type="button" class="ftg${s.t?' on':''}"${s.tg?' disabled':''} data-jx="tr" data-n="${esc(n)}" aria-pressed="${s.t}" aria-label="Treinado em ${esc(n)}">T</button></span><input class="jsko" data-jk="pk.${esc(n)}.o" data-jn="1" type="number" inputmode="numeric" value="${(c.pk[n]||{}).o||''}" placeholder="+0" aria-label="Bônus extra em ${esc(n)}"></div>`}).join(''))}
const critOf=s=>{const t=String(s||'');const m=t.match(/^(\d+)/),x=t.match(/x\s*(\d)/);return {mg:m?+m[1]:20,mu:x?+x[1]:2}};
const ancB=c=>{const s=lvOf(c,'samurai');return s?Math.min(10,Math.floor((s+1)/2)):0};
// talentos de arma que somam sozinhos. "Arma eleita" marca a arma de Foco em Arma, Especialização, Acerto Crítico Aprimorado, Mestre em Arma e Ataque Duplo
const WTAL=['Foco em Arma','Especialização em Arma','Acerto Crítico Aprimorado','Mestre em Arma','Ataque Duplo'];
const jNat=w=>/desarmad|mordida|garra|chifre|cauda|natural|pancada/i.test(w.n||'');
const jUn=w=>/desarmad/i.test(w.n||'');
// tipo da arma (w.k): l leve, u uma mão, d duas mãos, a arremesso, t disparo. Ficha antiga: descobre pelo nome na lista do livro
const WKN=[['l','Corpo a corpo leve'],['u','Corpo a corpo, uma mão'],['d','Corpo a corpo, duas mãos'],['a','Arremesso'],['t','Disparo (arco, besta…)']];
const WARR=/^(azagaia|chakram|granada|shuriken)$/;
const wList=w=>JD?JD.wp.find(x=>norm(x[0])===norm(w.n))||null:null;
const wKx=x=>x[2]==='Leve'?'l':x[2]==='Uma mão'?'u':x[2]==='Duas mãos'?'d':WARR.test(norm(x[0]))?'a':'t';
const wK=w=>{if(w.k)return w.k;const x=wList(w);return x?wKx(x):w.dist?'t':jNat(w)?'l':'u'};
const wMel=k=>k!=='a'&&k!=='t';
const wAc=(w,k)=>k==='l'||/katana|kusari/i.test(w.n||'');
// golpe desarmado: o maior dado entre talento, monge, kensei (arma eleita) e ninja
const dAvg=e=>{const m=/^(\d*)d(\d+)/i.exec(e||'');return m?(+m[1]||1)*(+m[2]+1)/2:0};
const uDie=(c,w)=>{let d=jTn(c,'Ataque Desarmado Aprimorado')?'1d4':'1d3';const up=(T,l)=>{let v='';T.forEach(([a,x])=>{if(l>=a)v=x});if(dAvg(v)>dAvg(d))d=v},MO=[[1,'1d6'],[4,'1d8'],[8,'1d10'],[12,'2d6'],[16,'2d8'],[20,'2d10']];
 up(MO,lvOf(c,'monge'));if(w.el)up(MO,lvOf(c,'kensei'));up([[3,'1d6'],[8,'1d8'],[13,'1d10'],[18,'2d6']],lvOf(c,'ninja'));return d};
// dano das armas por tamanho (p. 142): Médio, Grande, Enorme, Descomunal, Colossal; e a categoria acima no mesmo tamanho
const DTM=[['1d3','1d4','1d6','1d8','2d6'],['1d4','1d6','1d8','2d6','3d6'],['1d6','1d8','2d6','3d6','4d6'],['1d8','2d6','3d6','4d6','6d6'],['2d4','2d6','3d6','4d6','6d6'],['1d10','2d8','3d8','4d8','6d8'],['1d12','3d6','4d6','6d6','8d6'],['2d6','3d6','4d6','6d6','8d6'],['3d4','3d6','4d6','6d6','8d6'],['2d8','3d8','4d8','6d8','8d8'],['2d10','4d8','6d8','8d8','12d8']];
const DUP=['1d3','1d4','1d6','1d8','1d10','2d6','2d8','2d10'];
// separa o dano escrito na arma: dado principal, dados extras (não dobram no crítico) e soma fixa
function wDie(c,w){const t=wDice(w.dn),o={d:'',x:[],b:0};(t.match(/[+-]?[^+-]+/g)||[]).forEach(p=>{const m=/^([+-]?)(\d*d\d+)$/i.exec(p);if(m){if(!o.d)o.d=m[2];else o.x.push([m[2],''])}else o.b+=n0(p)});
 if(jUn(w)){const u=uDie(c,w);if(dAvg(u)>dAvg(o.d))o.d=u}
 const S=window.FCEF?FCEF.sum(c,'ud',x=>!x.w&&(jUn(w)||(x.nt&&jNat(w)))):0;if(S&&(jUn(w)||jNat(w))){const i=DUP.indexOf(o.d);if(i>=0)o.d=DUP[Math.min(DUP.length-1,i+S)]}
 const T=window.FCEF?FCEF.sum(c,'tam'):0;if(T>0){const r=DTM.find(x=>x[0]===o.d);if(r)o.d=r[Math.min(4,T)]}
 return o}
function wTal(c,R,w,k){const o={a:0,d:0,mg:0,mu:0,n:[]},h=n=>jTn(c,n)>0,M=R.m,tb=1+Math.floor(Math.max(0,jTor(c)-1)/2),mel=wMel(k),nj=lvOf(c,'ninja');
 // raio do shinkan e do wu-jen conta como jutsu, não como arma
 if(w.ray){if(R.pdm){o.a+=R.pdm;o.d+=R.pdm}return o}
 if(w.el){if(h('Foco em Arma')){const v=h('Foco em Arma Aprimorado')?2:1;o.a+=v;o.n.push('Foco em Arma +'+v)}
  if(h('Especialização em Arma')){const v=h('Especialização em Arma Aprimorada')?4:2;o.d+=v;o.n.push('Especialização +'+v+' dano')}
  if(h('Acerto Crítico Aprimorado')){o.mg+=2;o.n.push('Acerto Crítico Aprimorado: margem +2')}
  if(h('Mestre em Arma')){o.a++;o.d++;o.mg++;o.mu++;o.n.push('Mestre em Arma: +1 ataque, dano, margem e multiplicador')}}
 if(!mel&&h('Mira Mortal')){o.mg++;o.n.push('Mira Mortal: margem +1')}
 if(!mel&&h('Na Mosca')&&M.des>0){o.d+=M.des;o.n.push('Na Mosca +'+M.des+' dano')}
 if(mel&&h('Ataque Preciso')&&wAc(w,k)&&M.des>0){o.d+=M.des;o.n.push('Ataque Preciso +'+M.des+' dano')}
 if(mel&&h('Golpe com Duas Mãos')&&(k==='d'||(k==='u'&&w.d2))&&M.for>0){o.d+=M.for;o.n.push('Golpe com Duas Mãos: Força em dobro')}
 if(mel&&h('Visco Rubro')){o.a+=tb;o.n.push('Visco Rubro +'+tb)}
 if(mel&&jNat(w)&&h('Golpes da Tempestade')){o.d+=tb;o.n.push('Golpes da Tempestade +'+tb+' dano')}
 if(nj>=9){o.mu++;o.n.push('Letalidade: multiplicador +1'+(nj>=16?' e margem +1':''))}if(nj>=16)o.mg++;
 if(R.pdm){o.a+=R.pdm;o.d+=R.pdm;o.n.push('Perto da morte +'+R.pdm+' ataque e dano')}
 return o}
// conta de um ataque. thr: arma corpo a corpo arremessada (Destreza no ataque, Força no dano)
function wAtk(c,R,w,thr){const k=thr?'a':wK(w),mel=wMel(k),at=thr||w.at==='des'?'des':'for',T=wTal(c,R,w,k),K=R.k,ok=x=>!x.w||x.w===w.id,E=q=>window.FCEF?FCEF.sum(c,q,ok):0,D0=wDie(c,w),mag=n0(w.mag);
 const b=R.bba+R.m[at]+R.atkB+n0(w.o)+c.x.atq+T.a+Math.max(mag,w.op?1:0)+(w.st?-4:0)+(c.ast?R.pen:0)+K.a+(mel?K.am:K.ar)+E('a')+(mel?E('am'):0);
 const dmb=D0.b+(k==='t'?0:R.m.for)+mag+n0(w.dmo)+T.d+K.d+E('d')+(mel?E('dm'):0);
 const cr=critOf(w.cr),no=/^\s*[—–-]\s*$/.test(w.cr||'');
 const dx=[...D0.x,...c.ef.filter(x=>x.dx&&ok(x)&&(!x.dx[2]||(!w.ray&&(x.dx[2]==='m')===mel))).map(x=>[x.dx[0],x.dx[1]])];
 return {b,dmb,T,k,mel,dx,die:D0.d,mg:no?21:cl(cr.mg-T.mg-(c.raca==='vanara'?1:0)-E('mg')-(mel?0:E('mgd')),2,20),mu:no?1:cr.mu+T.mu+E('mu')}}
const wDm=W=>W.die?W.die+(W.dmb?sg(W.dmb).replace('−','-'):'')+W.dx.map(x=>'+'+x[0]+(x[1]?' '+x[1]:'')).join(''):'—';
const wCr=W=>W.mu<2?'sem crítico':(W.mg<20?W.mg+'/':'')+'x'+W.mu;
const xEx=e=>{const x=window.fcEx?fcEx(e):null;return x&&x.ok?x:{d:[],b:0,tot:0,sub:''}};
// uma jogada de ataque (p. 228): o crítico multiplica o dano inteiro da arma, com os bônus; dados extras entram uma vez só
function wOne(c,R,w,o={}){const W=wAtk(c,R,w,o.thr),b=W.b+n0(o.a),D2=[jRnd()];let pick=null;
 const nv=window.fcAdvN?fcAdvN(1):1;if(nv!==1){D2.push(jRnd());pick=D2.indexOf(nv>1?Math.max(...D2):Math.min(...D2))}
 const nat=D2[pick||0],tot=nat+b,mg=W.mg-n0(o.mg),cr=W.mu>1&&nat>1&&(nat>=mg||nat===20||!!o.cr),nt=[];let mu=W.mu+n0(o.mu),dmg=null;
 if(nv!==1)nt.push(nv>1?'Com vantagem':'Com desvantagem');
 if(nat===1)nt.push('1 natural: erra');else if(cr)nt.push(nat===20?'20 natural! Crítico!':'Crítico!');else if(nat===20)nt.push('20 natural: acerta');
 if(W.die){const x=xEx(W.die),bo=W.dmb+n0(o.d),base=Math.max(1,x.tot+bo),kv=w.el?lvOf(c,'kensei'):0,ex=[...W.dx,...(o.dx||[])].map(z=>[xEx(z[0]),z[1]]),xt=ex.reduce((s,z)=>s+z[0].tot,0);
  if(cr&&kv>=16&&(kv>=18||nat===20)){if(kv>=20){mu+=2;nt.push('Golpe mortal')}else{const n2=jRnd();nt.push('Golpe mortal: rolou '+(n2+b)+(n2===20?' (20 natural)':n2===1?' (1 natural)':'')+'; se acertar, dano '+(base*(mu+2)+xt))}}
  const m=cr?mu:1,ps=x.sub+(bo?(bo>0?' + ':' − ')+Math.abs(bo):'');
  dmg={t:'Dano'+(w.ty?' ('+w.ty+')':''),d:x.d.concat(...ex.map(z=>z[0].d)),b:bo,tot:base*m+xt,sub:(m>1?'('+ps+') × '+m:ps)+ex.map(z=>' + '+z[0].tot+(z[1]?' '+z[1]:'')).join(''),crit:cr,critTx:cr?'crítico ×'+m:'',note:''}}
 if(/^granada/i.test(w.n||'')&&dmg)nt.push('Todos a até 3 m: Reflexos CD '+tot+' reduz à metade');
 if(c.cond.includes('Cego'))nt.push('Cego: 50% de falha');
 return {t:(o.lb?o.lb+' · ':'')+(w.n||'Ataque')+(o.thr?' (arremesso)':''),d:D2.map(v=>({f:20,v})),pick,b,tot,sub:nat+(b?(b>0?' + ':' − ')+Math.abs(b):''),note:nt.concat(o.nt||[]).join(' · '),tone:cr?'crit':nat===1?'fail':'',dmg}}
// efeitos de um golpe só (Golpe Pesado, Golpe do Vento Distante…) somem depois do ataque
const wUse=(c,w,mel)=>window.FCEF?FCEF.end(c,x=>x.u1&&(!x.w||x.w===w.id)&&(!(x.dx&&x.dx[2])||(x.dx[2]==='m')===mel)):0;
function wGo(c,i,o={}){const R=jCalc(c),w=c.wp[i];if(!w)return;const r=wOne(c,R,w,o),mel=wMel(o.thr?'a':wK(w));
 if(w.el&&jTn(c,'Mestre em Arma')&&R.cur.pm>=jPc(R,4))r.rr={l:'Rolar de novo ('+jPc(R,4)+' PM)',fn:()=>{const R2=jCalc(c);if(R2.cur.pm<jPc(R2,4)){toast('PM insuficientes');return}spend(c,R2,4);save();if(jc===c)jRender();wGo(c,i,o)}};
 JLR={t:r.t,tot:r.tot};if(window.fcRoll)fcRoll(r);else toast(r.t+': '+r.tot);if(wUse(c,w,mel)){save();if(jc===c)jRender()}}
// ---------- golpes especiais ----------
// cada opção: chave, texto(x), quando aparece(x), PM (por unidade), o que muda(o,v,x), máximo(x) quando é quantidade
const MKW=/desarmad|\bbo\b|jitte|lajatang|leque|naginata|nunchaku|sansetsukon|\bsai\b|shuriken|tonfa|yari/i,NJW=/desarmad|fukiya|granada|hankyu|neko|ninja|shuriken/i;
const jFur=c=>{const l=lvOf(c,'yakuza');return l?1+Math.floor((l-1)/3):0};
const AOP=[
 ['raj',x=>'Rajada de golpes: +1 ataque'+(x.lv('monge')<11?', todos com −2':''),x=>x.lv('monge')&&x.k!=='t'&&MKW.test(x.w.n),0,(o,v,x)=>{o.n++;if(x.lv('monge')<11&&!x.v.rajp)o.a-=2}],
 ['rajp',x=>x.lv('monge')<11?'Rajada sem a penalidade':'Rajada: segundo ataque extra',x=>x.lv('monge')&&x.v.raj,1,(o,v,x)=>{if(x.lv('monge')>=11)o.n++}],
 ['dup',()=>'Ataque Duplo: +1 ataque com a arma eleita',x=>x.h('Ataque Duplo')&&x.w.el,2,o=>{o.n++}],
 ['gex',()=>'Golpe extra: +1 ataque cada',x=>x.lv('kensei')>=5&&x.w.el,2,(o,v)=>{o.n+=v},x=>Math.max(1,x.R.m.des)],
 ['tra',()=>'Tiro Rápido: +1 ataque (ação completa)',x=>!x.mel&&x.h('Tiro Rápido'),2,o=>{o.n++}],
 ['tmu',()=>'Tiro Múltiplo: +1 ataque (alvo a até 9 m)',x=>x.k==='t'&&x.h('Tiro Múltiplo'),2,o=>{o.n++}],
 ['vel',()=>'Velocidade Sobrenatural: +1 ataque',x=>x.c.ef.some(e=>e.n==='Velocidade Sobrenatural'),0,o=>{o.n++}],
 ['pod',()=>'Ataque Poderoso: −2 no ataque, +4 no dano',x=>x.mel&&x.h('Ataque Poderoso'),0,o=>{o.a-=2;o.d+=4}],
 ['podp',()=>'Ataque Poderoso: +2 no dano por PM',x=>x.mel&&x.v.pod&&x.h('Ataque Poderoso'),1,(o,v)=>{o.d+=2*v},x=>x.R.lim],
 ['esp',()=>'Especialização em Combate: −2 no ataque, +4 na CA até o próximo turno',x=>x.mel&&x.h('Especialização em Combate'),0,o=>{o.a-=2;o.ca.push(['Especialização em Combate',4])}],
 ['pma',x=>'Poder marcial: ataque (cada PM dá +'+(x.lv('kensei')>=12?4:2)+' para dividir)',x=>x.lv('kensei')>=2&&x.w.el,'pm',(o,v)=>{o.f.a+=v},x=>x.R.nv],
 ['pmd',()=>'Poder marcial: dano',x=>x.lv('kensei')>=2&&x.w.el,'pm',(o,v)=>{o.f.d+=v},x=>x.R.nv],
 ['gni',x=>'Golpe ninja: +4 no ataque e +'+x.lv('ninja')+' no dano; se acertar, recupera 2 PM',x=>x.lv('ninja')>=5&&NJW.test(x.w.n),1,(o,v,x)=>{o.f.a+=4;o.f.d+=x.lv('ninja');o.gni=1}],
 ['ato',()=>'Ataque Atordoante: Fortitude CD 15 ou atordoado',x=>jUn(x.w)&&x.h('Ataque Atordoante'),1,o=>{o.f.nt.push('Fortitude CD 15 ou atordoado 1 rodada')}],
 ['fur',x=>'Ataque furtivo: +'+jFur(x.c)+'d6 (alvo desprevenido ou flanqueado)',x=>jFur(x.c)>0,0,(o,v,x)=>{o.dx.push([jFur(x.c)+'d6','furtivo'])}],
 ['mon',x=>'Contra um monstro: +'+(x.lv('onimusha')>=19?8:x.lv('onimusha')>=13?4:2)+' no dano'+(x.lv('onimusha')>=20?', multiplicador +2':'')+(x.lv('onimusha')>=11?', ignora RD':''),x=>x.lv('onimusha')>=7,0,(o,v,x)=>{const l=x.lv('onimusha');o.d+=l>=19?8:l>=13?4:2;if(l>=20)o.mu+=2}],
 ['hsu',x=>'Alvo com Honra menor que a sua: +'+(x.h('Honra Suprema')?2:1)+' em ataque e dano',x=>x.c.raca==='ryuujin',0,(o,v,x)=>{const n=x.h('Honra Suprema')?2:1;o.a+=n;o.d+=n}],
 ['hs9',()=>'Honra suprema: alvo com Honra 9 ou menos (+4d6 de vácuo)',x=>x.lv('samurai')>=20&&x.R.a.hon>=16,0,o=>{o.dx.push(['4d6','vácuo'])}],
 ['hs5',()=>'Honra suprema: alvo com Honra 5 ou menos (todo acerto é crítico)',x=>x.lv('samurai')>=20&&x.R.a.hon>=16&&x.v.hs9,0,o=>{o.cr=1}],
 ['tce',()=>'Tiro Certeiro: alvo a até 9 m (+1 em ataque e dano)',x=>!x.mel&&x.h('Tiro Certeiro'),0,o=>{o.a++;o.d++}],
 ['mir',()=>'Mira Apurada: mirou com ação de movimento (+1 no ataque)',x=>!x.mel&&x.h('Mira Apurada'),0,o=>{o.a++}],
 ['cac',()=>'Alvo em combate corpo a corpo (−4 no ataque)',x=>!x.mel&&!x.h('Tiro Preciso'),0,o=>{o.a-=4}],
 ['fla',()=>'Flanqueando o alvo (+2 no ataque; violação de honra moderada)',x=>x.mel,0,o=>{o.a+=2}],
 ['inv',()=>'Investida (+2 no ataque, −2 na CA até o próximo turno)',x=>x.mel,0,o=>{o.a+=2;o.ca.push(['Investida',-2])}],
 ['cai',x=>'Alvo caído ('+(x.mel?'+4':'−4')+' no ataque)',()=>1,0,(o,v,x)=>{o.a+=x.mel?4:-4}],
 ['oa',()=>'Outro bônus no ataque',()=>1,0,(o,v)=>{o.a+=v},()=>20,()=>-20],
 ['od',()=>'Outro bônus no dano',()=>1,0,(o,v)=>{o.d+=v},()=>40,()=>-20]];
let ATK=null,JLR=null;
// usar com segurança: preço com o Poder Salvador do hanyô (em perigo, −1 PM, mínimo 0)
const jPc=(R,v)=>Math.max(0,v-(R.salv&&v>0?1:0));
const efAdd=(c,o)=>window.FCEF?FCEF.add(c,o):null;
function atkX(c,R){const w=c.wp[ATK.i],thr=ATK.thr,k=thr?'a':wK(w);return {c,R,w,k,mel:wMel(k),v:ATK.v,h:n=>jTn(c,n)>0,lv:id=>lvOf(c,id)}}
function atkSum(c,R,x){const V=ATK.v,o={n:1,a:0,d:0,mu:0,mg:0,cr:0,dx:[],ca:[],nt:[],f:{a:0,d:0,nt:[]}},P=[];if(ATK.pm)P.push(ATK.pm);
 AOP.forEach(([k,,see,pm,fn])=>{const v=n0(V[k]);if(!v)return;if(!see(x)){delete V[k];return}fn(o,v,x);if(typeof pm==='number'&&pm)P.push(pm*v)});
 const mk=n0(V.pma)+n0(V.pmd);if(mk)P.push(Math.ceil(mk/(x.lv('kensei')>=12?4:2)));
 const w2=x.mel&&x.h('Combater com Duas Armas')&&V.dua!=null&&V.dua!==''?c.wp[+V.dua]:null;if(w2){o.w2=w2;o.p2=x.h('Combater com Duas Armas Maior')?0:x.h('Combater com Duas Armas Aprimorado')?-2:-4;o.a+=o.p2;if(x.h('Bloqueio Ambidestro'))o.ca.push(['Bloqueio Ambidestro',2])}
 o.pm=P.reduce((s,v)=>s+jPc(R,v),0);o.over=P.some(v=>jPc(R,v)>R.lim);return o}
function atkOpen(c,i,o={}){if(!c.wp[i])return;ATK=Object.assign({i,v:{}},o);atkDraw(c)}
function atkDraw(c){const R=jCalc(c),w=c.wp[ATK.i];if(!w){ATK=null;jPkClose();return}const x=atkX(c,R),o=atkSum(c,R,x),W=wAtk(c,R,w,ATK.thr),V=ATK.v;
 const rows=AOP.filter(([k,,see])=>see(x)).map(([k,tx,,pm,,mx,mn])=>{const v=n0(V[k]),lb=(typeof pm==='number'&&pm?`<b>${pm} PM</b> `:'')+esc(tx(x));
  if(!mx)return `<div class="jcap"><div>${lb}</div><label class="fck"><input type="checkbox" data-cx="${k}"${v?' checked':''}> usar</label></div>`;
  const M=mx(x),m0=mn?mn(x):0;return `<div class="jcap"><div>${lb}</div><div class="st clst"><button type="button" data-cx="${k}" data-d="-1"${v<=m0?' disabled':''} aria-label="Menos">−</button><input value="${v>0&&mn?'+'+v:v}" readonly aria-label="Valor"><button type="button" data-cx="${k}" data-d="1"${v>=M?' disabled':''} aria-label="Mais">+</button></div></div>`}).join('');
 const ot=c.wp.map((y,j)=>[j,y]).filter(([j,y])=>j!==ATK.i&&wMel(wK(y))),dua=x.mel&&x.h('Combater com Duas Armas')&&ot.length?`<div class="jcap"><div>Combater com duas armas: ${x.h('Combater com Duas Armas Maior')?'sem penalidade':(x.h('Combater com Duas Armas Aprimorado')?'−2':'−4')+' nos ataques'}</div><select data-cx="dua" aria-label="Segunda arma"><option value="">Não</option>${ot.map(([j,y])=>`<option value="${j}"${String(V.dua)===String(j)?' selected':''}>${esc(y.n||'Ataque')}</option>`).join('')}</select></div>`:'';
 const L=[];for(let q=0;q<o.n;q++)L.push(sg(W.b+o.a+(q?0:o.f.a)));if(o.w2)L.push(sg(wAtk(c,R,o.w2).b+o.a));
 const dt=(w0,a,b)=>wDm(Object.assign({},w0,{dmb:w0.dmb+a,dx:[...w0.dx,...b]})),d1=dt(W,o.d+o.f.d,o.dx),dn=dt(W,o.d,o.dx);
 jPk({t:(ATK.t||'Golpe especial')+' · '+(w.n||'Ataque'),items:[],form:`${ATK.tx?`<p class="ytip">${esc(ATK.tx)}</p>`:''}${rows}${dua}
  <div class="jctot"><span>${L.length>1?L.length+' ataques: ':'Ataque '}<b>${L.join(', ')}</b></span><small>Dano ${esc(d1)}${o.n>1&&dn!==d1?' no primeiro, '+esc(dn)+' nos outros':''}${o.ca.length?' · CA '+o.ca.map(z=>sg(z[1])).join(' '):''}</small></div>
  <div class="jctot"><span>Custo <b>${o.pm} PM</b></span><small>Você tem ${R.cur.pm} PM${o.over?' <b class="jbad">Um dos gastos passa do limite de '+R.lim+' PM</b>':''}</small></div>
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jatk"${o.pm>R.cur.pm||o.over?' disabled':''}>Atacar</button></div>`});
 const bx=document.getElementById('ypk');
 bx.querySelectorAll('[data-cx]').forEach(b=>b.addEventListener(b.tagName==='BUTTON'?'click':'change',()=>{const k=b.dataset.cx;if(b.tagName==='SELECT')V[k]=b.value;else if(b.type==='checkbox')V[k]=b.checked?1:0;else V[k]=n0(V[k])+(+b.dataset.d);atkDraw(c)}));
 document.getElementById('jatk').addEventListener('click',()=>atkGo(c))}
function atkGo(c){const R=jCalc(c),x=atkX(c,R),o=atkSum(c,R,x),A=ATK,w=x.w;if(o.pm>R.cur.pm||o.over){atkDraw(c);return}
 if(o.pm)c.r.pm=R.cur.pm-o.pm;
 const L=[],one=(y,ex,lb)=>{const r=wOne(c,R,y,Object.assign({a:o.a,d:o.d,dx:o.dx,mu:o.mu,cr:o.cr,lb},ex));L.push(Object.assign(r,{_w:y,_o:{a:o.a,d:o.d,dx:o.dx,mu:o.mu,cr:o.cr,lb}}))},nn2=o.n+(o.w2?1:0);
 for(let q=0;q<o.n;q++){one(w,{thr:A.thr,a:o.a+(q?0:o.f.a),d:o.d+(q?0:o.f.d),nt:q?[]:o.f.nt},nn2>1?(q+1)+'º ataque':'');if(!q)wUse(c,w,x.mel)}
 if(o.w2)one(o.w2,{},nn2+'º ataque');
 o.ca.forEach(([n,v])=>efAdd(c,{n,a:'pw',r:1,fx:{ca:v}}));ATK=null;save();
 JLR={t:L[0].t,tot:L[0].tot};
 if(L.length===1&&!o.gni){jPkClose();jRender();fcRoll(L[0]);return}
 L.forEach(r=>fcRoll(r));const ov=document.getElementById('fcdice');if(ov)ov.remove();jRender();
 atkRes(c,L,o.gni?2:0)}
function atkRes(c,L,gni){const R=jCalc(c),me=jTn(c,'Mestre em Arma')&&R.cur.pm>=jPc(R,4);
 jPk({t:L.length>1?'Resultado dos ataques':'Resultado do ataque',items:[],form:L.map((r,i)=>`<div class="jcap"><div><b>${r.tot}</b> ${esc(r.t)} <small class="mut">${esc(r.sub)}</small>${r.note?`<br><small class="mut">${esc(r.note)}</small>`:''}${r.dmg?`<br>Dano <b>${r.dmg.tot}</b>${r.dmg.crit?' <small>('+esc(r.dmg.critTx)+')</small>':''} <small class="mut">${esc(r.dmg.sub)}</small>`:''}</div>${me&&r._w.el?`<button type="button" class="btn" data-rr="${i}">De novo (${jPc(R,4)} PM)</button>`:''}</div>`).join('')+`<div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px;flex-wrap:wrap">${gni?`<button type="button" class="btn r" id="jgni">O golpe ninja acertou: +${gni} PM</button>`:''}<button type="button" class="btn" data-zpx>Fechar</button></div>`});
 const bx=document.getElementById('ypk'),g=document.getElementById('jgni');if(g)g.addEventListener('click',()=>{const R2=jCalc(c);c.r.pm=Math.min(R2.pmMax,R2.cur.pm+gni);save();jPkClose();jRender();toast('+'+gni+' PM')});
 bx.querySelectorAll('[data-rr]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.rr,R2=jCalc(c);if(R2.cur.pm<jPc(R2,4)){toast('PM insuficientes');return}spend(c,R2,4);const o=L[i]._o,y=L[i]._w,r=wOne(c,jCalc(c),y,o);L[i]=Object.assign(r,{_w:y,_o:o});fcRoll(r);const ov=document.getElementById('fcdice');if(ov)ov.remove();save();jRender();atkRes(c,L,gni)}))}
const MED={monge:[5,11,17],kensei:[6,11,17],shinkan:[7,13,19]};
const jMed=c=>{let t=0;Object.keys(MED).forEach(k=>{const l=lvOf(c,k),L=MED[k];if(l>=L[0]){const m=l>=L[2]?30:l>=L[1]?60:120;t=t?Math.min(t,m):m}});return t};
// "Mais opções" abertas continuam abertas quando a ficha redesenha
const JO={};
document.addEventListener('toggle',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.jo;if(k)JO[k]=e.target.open?1:0},true);
// dano, descanso e ajustes, fora da aba (a janela é do ficha.js)
window.ijRec=c=>{const R=jCalc(c),med=jMed(c);return `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" style="flex:1 1 120px" data-jx="dano">Sofrer dano</button><button type="button" class="btn" style="flex:1 1 120px" data-jx="cura">Curar</button>${med?`<button type="button" class="btn" style="flex:1 1 120px" data-jx="med">Meditar (${med>=120?'2 horas':med>=60?'1 hora':'30 min'})</button>`:''}<button type="button" class="btn" style="flex:1 1 120px" data-jx="noite">Noite de descanso</button></div>
  ${c.raca==='hanyo'?`<div class="ywp-p" style="margin-top:8px">${jChk('salv',c.salv,'Em perigo por outro motivo (poder salvador)')}</div>`:''}
  <details class="ytoc" data-jo="rec"${JO.rec?' open':''}><summary>Ajustes</summary><div class="g2">${jIn('PV extra','x.pv',c.x.pv,{n:1})}${jIn('PM extra','x.pm',c.x.pm,{n:1})}</div>${jIn('Limite de PM extra','x.lim',c.x.lim,{n:1})}</details>
  <p class="ytip">PV: ${CLS(c.cls[0].id)?CLS(c.cls[0].id).pv.join(' no 1º nível, ')+' por nível seguinte':''} + Con por nível. PM da classe${R.chMod?' + '+R.chMod+' dos chacras':''}${R.pmb.length?' + '+R.pmb.map(x=>x[0]+' '+x[1]).join(', '):''}. Descansar 8 horas recupera ${R.nv} PV e todos os PM.</p>`};
function jCom(c,R){let h='';
 const low=R.cur.pv<=0,dead=R.cur.pv<=R.dead;
 if(low||R.pdm||R.salv)h+=jBox(dead?'Morto':low&&!R.depe?'Caído':'Em perigo',`${low?`<p class="ytip jwarn">${dead?'Morto: os PV chegaram a '+R.dead+' ou menos.':R.depe?'Com 0 PV ou menos, mas ainda de pé. Morre com '+R.dead+' PV.':'Inconsciente e sangrando. Morre com '+R.dead+' PV.'}</p>`:''}
  ${R.pdm?`<p class="ytip"><b>Perto da morte:</b> +${R.pdm} em ataque e dano, já somado.</p>`:''}${R.salv?'<p class="ytip"><b>Poder salvador:</b> em perigo, jutsus e poderes custam 1 PM a menos.</p>':''}`);
 h+=jBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" ${jRoll(R.ini,'Iniciativa')}><small>Iniciativa</small><b>${sg(R.ini)}</b></button>
  <button type="button" ${jRoll(R.fort,'Fortitude')}><small>Fortitude</small><b>${sg(R.fort)}</b></button>
  <button type="button" ${R.noRef?'disabled':jRoll(R.ref,'Reflexos')}><small>Reflexos</small><b>${R.noRef?'—':sg(R.ref)}</b></button>
  <button type="button" ${jRoll(R.von,'Vontade')}><small>Vontade</small><b>${sg(R.von)}</b></button>
  <div><small>Deslocamento</small><b>${String(R.desl).replace('.',',')} m</b></div>
  <div><small>BBA</small><b>${sg(R.bba)}</b></div>
  <div><small>Limite de PM</small><b>${R.lim}</b></div>
  ${R.rdT?`<div><small>Redução de dano</small><b>${R.rdT}</b></div>`:''}${R.re?`<div><small>Resist. a energia</small><b>${R.re}</b></div>`:''}${R.frt?`<div><small>Ignora crítico e furtivo</small><b>${R.frt>=100?'sempre':R.frt+'%'}</b></div>`:''}</div>
  ${R.rd.length>1?`<p class="ytip">Redução de dano: ${R.rd.map(x=>esc(x[0])+' '+x[1]).join(' + ')}.</p>`:''}${c.raca==='vanara'?'<p class="ytip">Mente sobre a matéria: em Fortitude, role também Vontade e fique com o melhor.</p>':''}
  <details class="ytoc" data-jo="jogo"${JO.jogo?' open':''}><summary>Ajustes</summary><div class="g4" style="grid-template-columns:repeat(4,minmax(0,1fr))">${jIn('CA','x.ca',c.x.ca,{n:1})}${jIn('Fortitude','x.fort',c.x.fort,{n:1})}${jIn('Reflexos','x.ref',c.x.ref,{n:1})}${jIn('Vontade','x.von',c.x.von,{n:1})}</div><div class="g3">${jIn('Deslocamento','x.desl',c.x.desl,{n:1})}${jIn('Ataque','x.atq',c.x.atq,{n:1})}${jIn('Redução de dano','x.rd',c.x.rd,{n:1})}</div></details>`);
 if(window.FCEF)h+=jBox('Efeitos em andamento',FCEF.html(c));
 const A=R.arm,X=R.arx,cima=A[1]==='Leve'||A[1]==='Média',an=x=>x&&D().armn[x[0]]?`<p class="ytip">${esc(D().armn[x[0]])}</p>`:'';
 h+=jBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${jSel('arm',c.arm,D().arm.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · +'+a[3]+(a[4]<99?' (Des máx. +'+a[4]+')':'')+(a[5]?' · pen. '+a[5]:''):'')]).concat(window.fcAtq?fcAtq.opts('ij','arm',c.arm):[]),'Armadura')}</div></div>
  ${cima?`<div style="margin-top:8px"><label>Por cima da armadura</label>${jSel('arx',X?X[0]:'',[['','Nada'],...['Char-aina','Carapaça kappa'].filter(n=>n!==A[0]).map(n=>{const a=ARM(n);return [n,n+(a[3]?' · +'+a[3]:'')+' · pen. '+a[5]]})],'Por cima da armadura')}</div>`:''}
  <div style="margin-top:8px"><label>Escudo</label>${jSel('esc',c.esc,[[0,'Sem escudo'],[1,'Escudo leve (+1, pen. −1)'],[2,'Escudo pesado (+2, pen. −2)'],...(c.esc===3&&window.fcAtq&&fcAtq.sh(c,'ij')?[[3,fcAtq.sh(c,'ij').n+' (homebrew)']]:[])],'Escudo')}</div>
  ${A[1]||c.esc?`<div class="ywp-p" style="margin-top:8px;flex-wrap:wrap;gap:6px 16px">${A[1]?jChk('aop',c.aop,'Armadura obra-prima'):''}${c.esc?jChk('eop',c.eop,'Escudo obra-prima'):''}${jChk('ast',c.ast,'Não sei usar esta armadura ou escudo')}</div>`:''}
  <div class="ykv jca">${R.ca5.map(([n,v])=>`<span><small>${esc(n)}</small><b>${sg(v)}</b></span>`).join('')}</div>
  ${an(A)}${an(X)}${c.ast?`<p class="ytip jwarn">Sem saber usar, a penalidade de ${R.pen} também vale nos ataques, em todas as perícias de Força e Destreza e em Identificar Magia para executar jutsus.</p>`:''}<p class="ytip">CA = 10 + tudo acima.${[A,X].some(x=>x&&(x[1]==='Média'||x[1]==='Pesada'))?' Esta armadura tira 3m de deslocamento.':''}${lvOf(c,'monge')||lvOf(c,'ninja')?' Sexto sentido e esquiva engenhosa só valem sem armadura e sem escudo.':''} Obra-prima diminui a penalidade em 1.</p>`);
 const kw=lvOf(c,'kensei')||WTAL.some(n=>jTn(c,n));
 const wrow=(w,i)=>{const W=wAtk(c,R,w),k=wK(w),x0=wList(w),thr=W.mel&&x0&&x0[6]?wAtk(c,R,w,1):null,NT=W.T.n.slice(),op=/^(katana|wakizashi|tanto|nodachi)$/i.test((w.n||'').trim())&&!w.op&&!n0(w.mag);
  if(jUn(w)&&wDie(c,w).d!==wDice(w.dn))NT.unshift('golpe desarmado '+W.die);
  return `<div class="ywp"><div class="ywh"><input data-jk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-jx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr" style="flex-wrap:wrap"><button type="button" class="btn r" data-jx="atk" data-i="${i}">Atacar ${sg(W.b)}</button>${thr?`<button type="button" class="btn" data-jx="arr" data-i="${i}">Arremessar ${sg(thr.b)}</button>`:''}<button type="button" class="btn" data-jx="esp" data-i="${i}">Especial…</button><span class="ywd">${esc(wDm(W))} <small>${esc(wCr(W))}${w.ty?' · '+esc(w.ty):''}${thr?' · '+esc(x0[6]):''}</small></span></div>
  <div class="g4" style="grid-template-columns:1.25fr 1fr 1fr .8fr"><div><label>Usa</label>${jSel('wp.'+i+'.at',w.at==='des'?'des':'for',[['for','Força'],['des','Destreza']],'Atributo')}</div><div><label>Dano</label><input data-jk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>Crítico</label><input data-jk="wp.${i}.cr" value="${esc(w.cr||'')}" placeholder="x2" aria-label="Crítico"></div><div><label>Bônus</label><input data-jk="wp.${i}.o" data-jn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div></div>
  ${kw?`<div class="ywp-p">${jChk('wp.'+i+'.el',!!w.el,'Arma eleita (talentos de arma)')}</div>`:''}
  <details class="ytoc" data-jo="w${esc(w.id)}"${JO['w'+w.id]?' open':''}><summary>Mais opções</summary><div class="g2"><div><label>Tipo</label>${jSel('wp.'+i+'.k',k,WKN,'Tipo da arma')}</div>${jIn('Bônus no dano','wp.'+i+'.dmo',w.dmo||'',{n:1,ph:'+0'})}</div>
   <div class="g2">${jIn('Bônus mágico','wp.'+i+'.mag',w.mag||'',{n:1,ph:'+0'})}<div class="ywp-p">${jChk('wp.'+i+'.op',!!w.op,'Obra-prima (+1 no ataque)')}</div></div>
   <div class="ywp-p" style="flex-wrap:wrap;gap:6px 16px">${jChk('wp.'+i+'.st',!!w.st,'Não sei usar esta arma (−4)')}${k==='u'?jChk('wp.'+i+'.d2',!!w.d2,'Uso com as duas mãos'):''}</div></details>
  ${NT.length?`<div class="mut ywpr">Já somado: ${esc(NT.join(' · '))}</div>`:''}${op?'<div class="mut ywpr">Esta arma só existe como obra-prima: marque em “Mais opções” para somar +1 no ataque, se você ainda não somou no Bônus.</div>':''}</div>`};
 const as=ancB(c),am=c.wp.filter(w=>/katana|wakizashi/i.test(w.n||'')).reduce((s,w)=>s+n0(w.mag),0);
 h+=jBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-jx="wadd">+ Arma da lista</button></div>${window.fcAtq?fcAtq.bar('ij'):''}
  <p class="ytip">Ataque = BBA ${sg(R.bba)} + Força (corpo a corpo) ou Destreza (arremesso, disparo ou Acuidade)${R.atkB?' '+sg(R.atkB)+' de tamanho':''}. No dano, corpo a corpo e arremesso somam Força; disparo não. No crítico, dados e bônus da arma multiplicam juntos; dados extras entram uma vez só.${as?` Espadas ancestrais: você tem +${as} para dividir entre a katana e a wakizashi, ou trocar por poderes de arma (use “Bônus mágico”${am?'; já usou +'+am:''}).`:''}</p>`);
 h+=jBox('Poderes de classe',jActs(c,R));
 h+=jBox('Condições',`${c.cond.map((n,i)=>`<div class="zres"><div><b>${esc(n)}</b>${JCD[n]?`<small>${esc(JCD[n].t)}</small>`:''}</div><div class="zresr"><button type="button" class="fsx" data-jx="cdl" data-i="${i}" aria-label="Remover ${esc(n)}">✕</button></div></div>`).join('')||'<p class="mut">Nenhuma condição.</p>'}<button type="button" class="btn" style="margin-top:8px" data-jx="condadd">+ Condição</button>${c.cond.length?'<p class="ytip">As penalidades já entram na CA, nos ataques, nas resistências, nas perícias e no deslocamento.</p>':''}`);
 return h}
// ---------- poderes ----------
const jHon=R=>Math.max(0,R.m.hon);
// liga um efeito; PV temporários entram na hora e vão embora com ele (de jutsus vale só o maior)
function efOn(c,o){const tp=n0(o.tp),z=Object.assign({},o);delete z.tp;const x=efAdd(c,z);if(tp){const mx=o.a==='mg'&&x?c.ef.filter(y=>y!==x&&y.a==='mg').reduce((m,y)=>Math.max(m,n0(y.tp)),0):0,v=Math.max(0,tp-mx);if(x&&v)x.tp=v;c.r.tpv=nn(c.r.tpv)+v}return x}
// gasta PM (com o Poder Salvador); devolve quanto gastou ou −1
function jPay(c,v){const R=jCalc(c),p=jPc(R,v);if(p>R.cur.pm){toast('PM insuficientes');return -1}if(p>R.lim){toast('Passa do seu limite de '+R.lim+' PM');return -1}c.r.pm=R.cur.pm-p;return p}
const jPmT=p=>p>0?p+' PM gastos':'sem custo';
// violação de honra (p. 85): perde menos quem já tem pouca Honra
const VIO={l:['leve','1',16],m:['moderada','1d3',10],s:['severa','1d4+1',6],e:['extrema','2d4',0]};
function jVio(c,k){const V=VIO[k],R=jCalc(c);if(R.a.hon<V[2]){toast('Com Honra '+R.a.hon+', uma violação '+V[0]+' não tira mais Honra');return}
 const x=xEx(V[1]),v=Math.max(1,x.tot||1);c.hd-=v;save();if(jc===c)jRender();const nh=jCalc(c).a.hon;
 const ok=jTn(c,'Bênção de Okoreeji')&&v>1&&R.cur.pm>=1,dig=k==='l'&&jTn(c,'Dignidade de Aço');
 fcRoll({t:'Violação de honra '+V[0],d:x.d,b:k==='l'?1:x.b,tot:v,sub:'−'+v+' de Honra',note:'Honra agora '+nh+' ('+honFx(nh)+')',tone:'fail',rr:dig?{l:'Dignidade de Aço: Diplomacia CD 15',fn:()=>{const b=jCalc(c).sk['Diplomacia'].b,n=jRnd();if(n+b>=15){c.hd+=v;save();if(jc===c)jRender()}fcRoll20('Dignidade de Aço (Diplomacia)',n,b,{note:n+b>=15?'Passou: a Honra voltou':'Não passou de CD 15'})}}:ok?{l:'Okoreeji: perder 1 a menos (1 PM)',fn:()=>{if(jPay(c,1)<0)return;c.hd+=1;save();if(jc===c)jRender();toast('Honra perdida: '+(v-1))}}:null})}
// refazer ou reforçar uma resistência
function svAsk(c,t,tx,bo,pay){const R=jCalc(c);jPk({t,items:[],form:`<p class="ytip">${esc(tx)}</p><div class="row" style="gap:8px;flex-wrap:wrap">${[['fort','Fortitude'],['ref','Reflexos'],['von','Vontade']].map(([k,l])=>`<button type="button" class="btn r rl" data-sv="${k}"${k==='ref'&&R.noRef?' disabled':''}>${l} ${sg(R[k]+bo)}</button>`).join('')}</div>`});
 document.getElementById('ypk').querySelectorAll('[data-sv]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.sv,l=b.textContent.replace(/ [+−]\d+$/,'');if(pay()===false)return;save();jPkClose();jRender();JLR=null;fcRoll20(t+': '+l,jRnd(),R[k]+bo)}))}
// escolha simples numa lista
const jOpt=(t,note,L,on)=>jPk({t,note,items:L.map(x=>({n:x[0],r:x[1]||'',t:x[2]||'',k:x[0],dis:x[3]||''})),on:k=>{jPkClose();on(k);if(jc)jRender()}});
const wFind=(c,f)=>{let i=c.wp.findIndex(w=>w.el&&f(w));if(i<0)i=c.wp.findIndex(f);return i};
const atkCom=(c,f,o,m)=>{const i=wFind(c,f);if(i<0){toast(m||'Nenhuma arma da lista de ataques serve para isso');return}atkOpen(c,i,o)};
const ELM=['ácido','eletricidade','fogo','frio','vento'];
const esc2=(ab,lv)=>n0(String(esc1(ab.esc,lv)).replace(/[^\d−-]/g,''));
const oriT=lv=>{const g=(b,...n)=>b*(1+n.filter(x=>lv>=x).length);return [['Aviso',`+${g(1,5,11,17)} em testes de resistência, pela cena`],['Conselho',`+${g(2,8,14,20)} em testes de perícia, pela cena`],['Coordenar',`+${g(1,8,14,20)} nas jogadas de ataque, pela cena`],['Expedição (aliado)',`+${g(3,11,17)}m de deslocamento, pela cena`,lv<5],['Expedição (você)',`+${g(3,11,17)}m de deslocamento, pela cena`,lv<5,{fx:{ds:g(3,11,17)}}],['Manobrar',`+${g(2,5,11,17)} em testes de manobra, pela cena`],['Precisão (aliado)',`+${g(1,8,14,20)}d6 de dano por 1 rodada`],['Precisão (você)',`+${g(1,8,14,20)}d6 de dano por 1 rodada`,false,{r:1,dx:[g(1,8,14,20)+'d6','precisão']}],['Resolução','refaz uma resistência contra um efeito contínuo com +4'],['Crítica Construtiva','+1 na margem de ameaça por 1 rodada',lv<11],['Crítica Destrutiva','+1 no multiplicador de crítico por 1 rodada',lv<17]]};
const EXT=[['Abalar','Vontade ou abalado pela cena'],['Apavorar','Vontade ou apavorado por 1 rodada'],['Ameaçar','inimigos com penalidade em resistências'],['Cabeça baixa','+2 em resistências para um aliado'],['Dedo-duro','+1d4 de dano contra um inimigo'],['Hora do pagamento','recupera PM em dobro (8º nível)'],['Lutar outro dia','+3m de deslocamento'],['Mão de alface','−4 em perícias de um inimigo'],['Pede desculpas','Vontade ou obedece como na Voz de Lin-Wu (alvo abalado)']];
// o que cada poder de classe faz além de gastar PM
const JAX={
 'Resolução':(c,R,lv,ab)=>{if(jPay(c,1)<0)return;const v=[2,5,10,15][lv>=19?3:lv>=13?2:lv>=7?1:0],t=n0(esc1(ab.tmp,lv));efOn(c,{n:'Resolução',a:'pw',fx:{rd:v},tp:t,x:lv>=9?'De pé com 0 PV ou menos':''});toast('Resolução: RD '+v+' e '+t+' PV temporários')},
 'Grito de kiai':(c,R,lv,ab)=>{const v=esc2(ab,lv);if(jPay(c,1)<0)return;efOn(c,{n:'Grito de kiai',a:'pw',r:1,fx:{a:v,d:v}});toast('Grito de kiai: +'+v+' em ataque e dano por 1 rodada')},
 'Defesa da honra: redução de dano':(c,R)=>{const v=jHon(R);if(jPay(c,1)<0)return;efOn(c,{n:'Defesa da honra',a:'pw',r:1,fx:{rd:v}});toast('Redução de dano '+v+' por 1 rodada')},
 'Fortaleza da honra':(c,R,lv,ab)=>{const v=esc2(ab,lv)*(R.a.hon>=16?2:1);if(jPay(c,6)<0)return;efOn(c,{n:'Fortaleza da honra',a:'pw',fx:{re:v},x:'Aliados a 9 m: '+v/2+' (dobro com Honra 16 ou mais)'});toast('Resistência a energia '+v+' até o fim da cena')},
 'Orientação':(c,R,lv)=>jOpt('Orientação','Escolha uma que você já aprendeu (você tem '+(1+(lv>=5?1+Math.floor((lv-5)/3):0))+'). Custa 1 PM.',oriT(lv).map(x=>[x[0],x[1],'',x[2]?'Nível maior':'']),k=>{const o=oriT(lv).find(x=>x[0]===k);if(k==='Resolução'){svAsk(c,'Orientação: Resolução','Se for para você, role aqui com +4. Para um aliado, ele rola com +4.',4,()=>jPay(c,1)>=0);return}if(jPay(c,1)<0)return;if(o[3])efOn(c,Object.assign({n:'Orientação: '+k.replace(' (você)',''),a:'pw'},o[3]));save();toast(k+': '+o[1])}),
 'Potência aberrante':(c,R)=>{const mx=Math.min(6,R.lim,R.cur.pm+(R.salv?1:0));if(mx<2){toast('PM insuficientes');return}let q=2,k='d',w=c.wp[0]?c.wp[0].id:'';const go=()=>{const b=q-1;jPk({t:'Potência aberrante',items:[],form:`<div class="oagl" role="group">${[['w','Arma'],['d','Armadura'],['c','Companheiro'],['t','Talentos']].map(([a,l])=>`<button type="button" data-q="${a}" class="${k===a?'on':''}">${l}</button>`).join('')}</div><p class="ytip">${k==='w'?'+'+b+' em ataque e dano com a arma simbionte.':k==='d'?'+'+b+' na CA e nas resistências.':k==='c'?'+'+b+' para o companheiro aberrante (some na ficha dele).':'Conta como +'+b+' talentos da Tormenta (some onde valer).'} Dura a cena.</p>${k==='w'?`<label>Arma simbionte</label><select data-qw>${c.wp.map(y=>`<option value="${esc(y.id)}"${y.id===w?' selected':''}>${esc(y.n)}</option>`).join('')}</select>`:''}<div class="jcap"><div>PM gastos</div><div class="st clst"><button type="button" data-qd="-1"${q<=2?' disabled':''} aria-label="Menos">−</button><input value="${q}" readonly aria-label="PM"><button type="button" data-qd="1"${q>=mx?' disabled':''} aria-label="Mais">+</button></div></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" data-qk>Usar</button></div>`});
   const bx=document.getElementById('ypk');bx.querySelectorAll('[data-q]').forEach(z=>z.addEventListener('click',()=>{k=z.dataset.q;go()}));bx.querySelectorAll('[data-qd]').forEach(z=>z.addEventListener('click',()=>{q=cl(q+(+z.dataset.qd),2,mx);go()}));const s=bx.querySelector('[data-qw]');if(s)s.addEventListener('change',()=>{w=s.value});
   bx.querySelector('[data-qk]').addEventListener('click',()=>{if(jPay(c,q)<0)return;efOn(c,Object.assign({n:'Potência aberrante',a:'pw'},k==='w'?{w,fx:{a:b,d:b}}:k==='d'?{fx:{ca:b,sv:b}}:{x:k==='c'?'+'+b+' para o companheiro':'+'+b+' talentos da Tormenta'}));save();jPkClose();jRender();toast('Potência aberrante: +'+b)})};go()},
 'Momento de Tormenta':(c)=>jConf(c,'Momento de Tormenta','Uma área de 9m ao seu redor fica tomada pela Tormenta até o fim da cena. A ficha rola o que cai agora e no começo de cada turno seu.',6,'s',()=>{efOn(c,{n:'Momento de Tormenta',a:'pw',tor:1,x:'A ficha rola o efeito no começo de cada turno'});const t=torR();save();fcRoll(t)}),
 'Canalizar energia':(c,R,lv,ab)=>canOpen(c,n0(esc1(ab.max,lv))||1),
 'Raio espiritual':(c,R,lv,ab)=>rayOpen(c,'Raio espiritual',esc1(ab.roll,lv),lv),
 'Raio elemental':(c,R,lv,ab)=>rayOpen(c,'Raio elemental',esc1(ab.roll,lv),lv),
 'Caos supremo':(c)=>{const x=xEx('3d4'),R=jCalc(c);if(x.tot>R.cur.pm){fcRoll({t:'Caos supremo',d:x.d,b:0,tot:x.tot,sub:x.sub,note:'PM insuficientes: nada foi gasto',tone:'fail'});return}c.r.pm=R.cur.pm-x.tot;save();fcRoll({t:'Caos supremo: PM gastos',d:x.d,b:0,tot:x.tot,sub:x.sub,note:'O dano do jutsu elemental não pode ser reduzido'})},
 'Rajada de golpes':c=>atkCom(c,c.wp.some(jUn)&&!c.wp.some(w=>w.el&&MKW.test(w.n))?jUn:w=>MKW.test(w.n)&&wK(w)!=='t',{v:{raj:1}}),
 'Golpe ninja':c=>atkCom(c,w=>NJW.test(w.n),{v:{gni:1}}),
 'Golpe extra':c=>atkCom(c,w=>w.el,{v:{gex:1}},'Marque a sua arma eleita na lista de ataques'),
 'Poder marcial':c=>atkCom(c,w=>w.el,{v:{pmd:2}},'Marque a sua arma eleita na lista de ataques'),
 'Bateu, levou':c=>atkCom(c,w=>wMel(wK(w)),{pm:1,t:'Bateu, levou'}),
 'Vingança':(c,R,lv)=>{atkCom(c,()=>true,{pm:1,t:'Vingança',v:{fur:1},tx:lv>=14?'Até o fim da cena, seus ataques contra o agressor são sempre furtivos: marque “Ataque furtivo” neles.':''})},
 'Vingança final':c=>{if(jPay(c,6)<0)return;efOn(c,{n:'Vingança final',a:'pw',dx:['4d6','vácuo'],x:'Só contra o agressor; o golpe pode matar (Fortitude CD 28)'});save();toast('+4d6 de vácuo contra o agressor até o fim da cena')},
 'Hoje não':(c)=>svAsk(c,'Hoje não','Refaça a resistência que você acabou de falhar. Custa 2 PM.',0,()=>jPay(c,2)>=0),
 'Demônio ninja':c=>{const p=jPay(c,2);if(p<0)return;save();toast('Demônio ninja: dano ignorado ('+jPmT(p)+')')},
 'Extorsão':(c,R,lv)=>jOpt('Extorsão','CD '+(15+lv)+' de Vontade quando houver teste. Custa 1 PM. Aceitar um benefício é violação de honra moderada para quem aceita.',EXT.map(x=>[x[0],x[1],'',x[0]==='Hora do pagamento'&&lv<8?'Nível 8':'']),k=>{if(jPay(c,1)<0)return;save();const o=EXT.find(x=>x[0]===k);toast(k+': '+o[1]+(/Vontade/.test(o[1])?' (CD '+(15+lv)+')':''))})};
// talentos com custo: os que ligam um bônus
const JTE={'Armadura Honrada':(c,R)=>({r:1,fx:{ca:jHon(R)}}),'Ataque Honrado':(c,R)=>({r:1,fx:{a:jHon(R)}}),'Dano Honrado':(c,R)=>({r:1,fx:{d:jHon(R)}}),'Auxílio de Mira':()=>({r:1,fx:{mgd:1}}),'Arma Elemental':c=>({r:1,dx:['1d6',jTe(c,'Arma Elemental')[0]||'elemental']}),'Determinação Honrada':()=>({s:1,c:1,x:'Consciente e agindo com 0 PV ou menos'}),'Asas Insetoides':c=>({s:1,c:1,x:'Voo de '+String(1.5*jTor(c)).replace('.',',')+' m'}),'Comandar':()=>({x:'Nakama que ouvirem: +1 em ataques e testes'}),'Ver a Vergonha':()=>({x:'Você vê e percebe quem tem Honra 9 ou menos, mesmo escondido ou invisível'})};
// os que abrem outra janela
const JTX={'Resistência Honrada':(c,R)=>svAsk(c,'Resistência Honrada','Some o modificador de Honra (+'+jHon(R)+') num teste de resistência. Custa 1 PM.',jHon(R),()=>jPay(c,1)>=0),
 'Recuperação Honrada':(c,R)=>{const p=jPay(c,3);if(p<0)return;const v=R.a.hon,n=Math.min(R.pvMax,R.cur.pv+v);c.r.pv=n;save();jRender();toast('Recuperação Honrada: +'+(n-R.cur.pv)+' PV')},
 'Terror de Lin-Wu':(c,R)=>{const p=jPay(c,1);if(p<0)return;save();jRender();toast('Criaturas de Honra 9 ou menos a até 9 m: Vontade CD '+(15+jHon(R))+' ou abaladas por 1 rodada')},
 'Ataque Poderoso':c=>atkCom(c,w=>wMel(wK(w)),{v:{pod:1,podp:1}}),'Ataque Duplo':c=>atkCom(c,w=>w.el,{v:{dup:1}},'Marque a arma do talento como arma eleita'),
 'Tiro Rápido':c=>atkCom(c,w=>!wMel(wK(w)),{v:{tra:1}}),'Tiro Múltiplo':c=>atkCom(c,w=>wK(w)==='t',{v:{tmu:1}}),'Ataque Atordoante':c=>atkCom(c,jUn,{v:{ato:1}}),
 'Trespassar':c=>atkCom(c,w=>wMel(wK(w)),{pm:1,t:'Trespassar'}),'Trespassar Aprimorado':c=>atkCom(c,w=>wMel(wK(w)),{pm:2,t:'Trespassar Aprimorado'}),'Reflexos de Combate':c=>atkCom(c,w=>wMel(wK(w)),{pm:1,t:'Reflexos de Combate'}),
 'Aparar':c=>jApa(c,'Aparar',w=>wMel(wK(w))&&wAc(w,wK(w))),'Desviar Objetos':c=>jApa(c,'Desviar Objetos',w=>wMel(wK(w))),
 'Liderança':c=>jOpt('Liderança','Os seguidores cumprem uma tarefa por você.',[['Tarefa simples','1 PM'],['Tarefa difícil','2 PM, como um sucesso automático de perícia']],k=>{const p=jPay(c,k==='Tarefa simples'?1:2);if(p<0)return;save();toast(k+' cumprida: '+jPmT(p))}),
 'Mestre em Arma':()=>toast('Depois de um ataque com a arma eleita, toque em “Rolar de novo (4 PM)”'),
 'Combate Montado':c=>{if(jPay(c,1)<0)return;save();jRender();fcRoll20('Combate Montado (Cavalgar)',jRnd(),jCalc(c).sk['Cavalgar'].b,{note:'Supere a jogada de ataque para evitar o golpe na montaria'})},
 'Canalização Seletiva':()=>toast('Marque na janela de Canalizar energia'),'Energia Apavorante':()=>toast('Marque na janela de Canalizar energia'),'Energia Fascinante':()=>toast('Marque na janela de Canalizar energia'),
 'Bênção de Okoreeji':()=>toast('Aparece na rolagem da violação de honra')};
// jogada de ataque como reação para evitar um golpe
function jApa(c,t,f){const i=wFind(c,f);if(i<0){toast('Nenhuma arma da lista de ataques serve para isso');return}if(jPay(c,1)<0)return;save();jRender();fcRoll20(t+' com '+(c.wp[i].n||'arma'),jRnd(),wAtk(c,jCalc(c),c.wp[i]).b,{note:'Supere a jogada do oponente para evitar o golpe'})}
// confirmação com custo e, se for o caso, o desconto da Honra
function jConf(c,t,tx,pm,vio,fn){const R=jCalc(c),p=jPc(R,pm);jPk({t,items:[],form:`<p class="ytip">${esc(tx)}</p>${vio?`<div class="ywp-p"><label class="fck"><input type="checkbox" id="jcfv"> Descontar a Honra (violação ${VIO[vio][0]}: −${VIO[vio][1]})</label></div>`:''}<div class="jctot"><span>Custo <b>${p} PM</b></span><small>Você tem ${R.cur.pm} PM</small></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jcfk"${p>R.cur.pm||pm>R.lim?' disabled':''}>Usar</button></div>`});
 document.getElementById('jcfk').addEventListener('click',()=>{const v=document.getElementById('jcfv'),q=v&&v.checked;if(jPay(c,pm)<0)return;save();jPkClose();fn();save();jRender();if(q)setTimeout(()=>jVio(c,vio),2600)})}
// o que cai no Momento de Tormenta
function torR(){const n=jRnd(6),x=xEx(n<3?'4d4':n<5?'1d6':'5d10');return {t:'Momento de Tormenta',d:[{f:6,v:n}],tot:n,b:0,sub:n<3?'chuva ácida':n<5?'neblina venenosa':'relâmpago',note:n<3?'Sem teste de resistência':n<5?'Fortitude CD 22 anula':'Reflexos CD 22 reduz à metade',dmg:{t:n<3?'Dano de ácido':n<5?'Dano de Constituição':'Dano de eletricidade',d:x.d,b:0,tot:x.tot,sub:x.sub}}}
// cura rolada: botão para somar nos próprios PV
const jCurB=(c,v)=>({l:'Curar você (+'+v+' PV)',fn:()=>{const R=jCalc(c);c.r.pv=Math.min(R.pvMax,R.cur.pv+v);save();if(jc===c)jRender();toast('+'+v+' PV')}});
// canalizar energia: luz ou trevas, com os talentos do Bushintau
function canOpen(c,mx0){let q=1,k='l',S={};const go=()=>{const R=jCalc(c),h=n=>jTn(c,n)>0,ex=(S.s?2:0)+(S.a||S.f?2:0),mx=Math.min(mx0,R.lim-ex);q=cl(q,1,Math.max(1,mx));const tot=q+ex,p=jPc(R,tot),cd=15+tot+(h('Canalizar Energia Aprimorado')?2:0);
  const tg=(a,l)=>`<div class="jcap"><div>${l}</div><label class="fck"><input type="checkbox" data-cq="${a}"${S[a]?' checked':''}> usar</label></div>`;
  jPk({t:'Canalizar energia',items:[],form:`<div class="oagl" role="group">${[['l','Luz'],['t','Trevas'],...(h('Canalizar o Vácuo')?[['v','Vácuo']]:[])].map(([a,l])=>`<button type="button" data-ck="${a}" class="${k===a?'on':''}">${l}</button>`).join('')}</div><p class="ytip">${k==='l'?'Cura criaturas vivas (você também) e fere shiryou e oni.':k==='t'?'Fere criaturas vivas e cura shiryou e oni. Violação de honra moderada.':'Você escolhe quem sofre dano e quem é curado.'} Todos a até 9 m; Vontade CD ${cd} reduz à metade. Você nunca se fere com ela.</p>
   <div class="jcap"><div>Dados (1 PM por d6, até ${mx0})</div><div class="st clst"><button type="button" data-cd="-1"${q<=1?' disabled':''} aria-label="Menos">−</button><input value="${q}d6" readonly aria-label="Dados"><button type="button" data-cd="1"${q>=mx?' disabled':''} aria-label="Mais">+</button></div></div>
   ${h('Canalização Seletiva')?tg('s','<b>2 PM</b> Canalização Seletiva: você escolhe quem é afetado'):''}${h('Energia Apavorante')?tg('a','<b>2 PM</b> Energia Apavorante: em vez de dano, apavorado pela cena'):''}${h('Energia Fascinante')?tg('f','<b>2 PM</b> Energia Fascinante: em vez de dano, fascinado pela cena'):''}
   ${k==='t'?'<div class="ywp-p"><label class="fck"><input type="checkbox" data-cq="h"'+(S.h?' checked':'')+'> Descontar a Honra (violação moderada: −1d3)</label></div>':''}
   <div class="jctot"><span>Custo <b>${p} PM</b></span><small>Você tem ${R.cur.pm} PM · limite ${R.lim}</small></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" data-cg${p>R.cur.pm||tot>R.lim?' disabled':''}>Canalizar</button></div>`});
  const bx=document.getElementById('ypk');bx.querySelectorAll('[data-ck]').forEach(z=>z.addEventListener('click',()=>{k=z.dataset.ck;go()}));bx.querySelectorAll('[data-cd]').forEach(z=>z.addEventListener('click',()=>{q+=+z.dataset.cd;go()}));bx.querySelectorAll('[data-cq]').forEach(z=>z.addEventListener('change',()=>{const a=z.dataset.cq;S[a]=z.checked?1:0;if(a==='a'&&S.a)S.f=0;if(a==='f'&&S.f)S.a=0;go()}));
  bx.querySelector('[data-cg]').addEventListener('click',()=>{if(jPay(c,tot)<0)return;save();jPkClose();jRender();const hv=k==='t'&&S.h;
   if(S.a||S.f){toast('Vontade CD '+cd+' ou '+(S.a?'apavorado':'fascinado')+' pela cena')}
   else{const x=xEx(q+'d6');fcRoll({t:'Canalizar energia ('+(k==='l'?'luz':k==='t'?'trevas':'vácuo')+')',d:x.d,b:0,tot:x.tot,sub:x.sub,note:jPmT(p)+' · Vontade CD '+cd+' reduz à metade',rr:k!=='t'?jCurB(c,x.tot):null})}
   if(hv)setTimeout(()=>jVio(c,'m'),2600)})};go()}
// raios do shinkan e do wu-jen: ataque de toque à distância com dano
function rayOpen(c,t,die,lv){const el=t==='Raio elemental';let k=el?'fogo':'i',q=1;const go=()=>{const R=jCalc(c),ib=el&&lv>=5?Math.max(0,R.m.int):0,bt=el&&jTn(c,'Wu-jen de Batalha')?Math.max(0,R.m.int):0,mx=el&&lv>=17?Math.max(1,R.m.int):1,w={id:'raio',ray:1,n:t,dn:die,cr:'x2',k:'t',at:'des',o:ib,dmo:bt,ty:el?k:k==='i'?'luz ou trevas':''},W=wAtk(c,R,w),pm=q-1,p=jPc(R,pm);
  jPk({t,items:[],form:`<p class="ytip">${el?'Escolha a energia. ':''}Alcance ${lv>=13?'30':'9'} m, ataque de toque à distância.${el?'':' Um aliado é atingido sem jogada e recupera os PV.'}${el?'':' Fora de combate custa 1 PM.'}</p><div class="oagl" role="group" style="flex-wrap:wrap">${(el?ELM.map(x=>[x,x]):[['i','Inimigo'],['a','Aliado']]).map(([a,l])=>`<button type="button" data-ck="${a}" class="${k===a?'on':''}">${esc(l)}</button>`).join('')}</div>
   ${mx>1?`<div class="jcap"><div>Raios (1 PM por raio a mais)</div><div class="st clst"><button type="button" data-cd="-1"${q<=1?' disabled':''} aria-label="Menos">−</button><input value="${q}" readonly aria-label="Raios"><button type="button" data-cd="1"${q>=mx?' disabled':''} aria-label="Mais">+</button></div></div>`:''}
   <div class="jctot"><span>${k==='a'?'Cura <b>'+die+'</b>':'Ataque <b>'+sg(W.b)+'</b>'}</span><small>${k==='a'?'':'Dano '+esc(wDm(W))}${pm?' · '+p+' PM':''}</small></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" data-cg${p>R.cur.pm?' disabled':''}>Disparar</button></div>`});
  const bx=document.getElementById('ypk');bx.querySelectorAll('[data-ck]').forEach(z=>z.addEventListener('click',()=>{k=z.dataset.ck;go()}));bx.querySelectorAll('[data-cd]').forEach(z=>z.addEventListener('click',()=>{q=cl(q+(+z.dataset.cd),1,mx);go()}));
  bx.querySelector('[data-cg]').addEventListener('click',()=>{if(pm&&jPay(c,pm)<0)return;save();if(k==='a'){jPkClose();jRender();const x=xEx(die);fcRoll({t:t+' (cura)',d:x.d,b:0,tot:x.tot,sub:x.sub,note:'PV recuperados'});return}
   const L=[];for(let i=0;i<q;i++)L.push(Object.assign(wOne(c,jCalc(c),w,{lb:q>1?(i+1)+'º raio':''}),{_w:w,_o:{}}));if(L.length===1){jPkClose();jRender();fcRoll(L[0]);return}L.forEach(r=>fcRoll(r));const ov=document.getElementById('fcdice');if(ov)ov.remove();jRender();atkRes(c,L,0)})};go()}
// reserva de força (p. 86): cada uso é uma destas ajudas
function resOpen(c){const R=jCalc(c),b=R.res,hh=R.a.hon+(jTn(c,'Bênção de Hikari')?4:0),pv=hh*(R.nv>=15?3:R.nv>=7?2:1),md1=b/2;
 const L=[JLR?['u',`Somar +${b} na última rolagem`,`${JLR.t}: ${JLR.tot} vira ${JLR.tot+b}`]:['u0',`Somar +${b} num teste`,'ataque, habilidade, resistência ou perícia; vale até depois de saber o resultado'],['c',`+${b} na CA`,'até o começo do seu próximo turno'],['s','Refazer uma resistência',`com +${b}, contra um efeito que ainda dura`],['p',`Recuperar ${pv} PV`,''],['h',`+${md1} numa habilidade`,'até o fim da cena'],['x','Ação a mais','uma ação padrão ou de movimento nesta rodada']];
 jPk({t:'Reserva de força',items:[],form:`<p class="ytip">Escolha uma ajuda. ${lvOf(c,'samurai')>=14&&R.a.hon>=16?'Vale uma vez por cena.':'Vale uma vez por sessão.'}</p>${L.map(([k,n,t])=>`<div class="zres"><div><b>${esc(n)}</b>${t?`<small>${esc(t)}</small>`:''}</div><div class="zresr">${k==='h'?`<select data-rh aria-label="Habilidade">${AK.map(a=>`<option value="${a}">${AN[a]}</option>`).join('')}</select>`:''}<button type="button" class="btn r" data-rk="${k}">Usar</button></div></div>`).join('')}`});
 const bx=document.getElementById('ypk');bx.querySelectorAll('[data-rk]').forEach(z=>z.addEventListener('click',()=>{const k=z.dataset.rk,done=m=>{c.rf=1;save();jPkClose();jRender();if(m)toast(m)};
  if(k==='s'){svAsk(c,'Reserva de força','Refaça a resistência com +'+b+'.',b,()=>{c.rf=1});return}
  if(k==='u'){const t=JLR.tot+b,n=JLR.t;JLR=null;done(n+': '+t+' com a reserva de força');return}
  if(k==='c'){efOn(c,{n:'Reserva de força',a:'pw',r:1,fx:{ca:b}});done('+'+b+' na CA até o próximo turno');return}
  if(k==='p'){const n=Math.min(R.pvMax,R.cur.pv+pv);c.r.pv=n;done('+'+(n-R.cur.pv)+' PV');return}
  if(k==='h'){const a=bx.querySelector('[data-rh]').value;efOn(c,{n:'Reserva de força: '+AN[a],a:'pw',fx:{['at.'+a]:md1}});done('+'+md1+' em '+AN[a]+' até o fim da cena');return}
  done(k==='x'?'Ação a mais nesta rodada':'Some +'+b+' no teste')}))}
// poderes de classe com custo em PM ou rolagem
function jActs(c,R){let h='';
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.hab.forEach((a,ai)=>{if(a.lv[0]>x.nv)return;if(a.pm==null&&!a.roll)return;
  const ev=esc1(a.esc,x.nv),pc=typeof a.pm==='number'?jPc(R,a.pm):0,cost=a.pm==='x'?(a.dado?'1 PM por '+a.dado+', até '+esc1(a.max,x.nv)+a.dado:a.bon?'1 PM dá +'+esc1(a.bon,x.nv):a.mn?a.mn+' a '+a.mx+' PM':'PM variável'):a.pm?pc+' PM':'';
  const rl=typeof a.roll==='object'?esc1(a.roll,x.nv):a.roll||'',need=(K.id==='samurai'||K.id==='shugenja')?16:a.n==='Hierarquia do kumi'?6:0,off=need&&R.a.hon<need;
  h+=`<div class="zres jact"><div><b>${esc(a.n)}</b><small>${esc([K.n,cost,ev,off?'pede Honra '+need+' ou mais':''].filter(Boolean).join(' · '))}</small></div><div class="zresr">${a.pm!=null||JAX[a.n]?`<button type="button" class="btn r" data-jx="act" data-c="${K.id}" data-a="${ai}"${off||(a.pm!=='x'&&pc>R.cur.pm)?' disabled':''}>${a.pm==null?'Rolar '+esc(rl):'Usar'}</button>`:''}${rl&&a.pm==null&&!JAX[a.n]?`<button type="button" class="btn" data-jx="actr" data-c="${K.id}" data-a="${ai}">Rolar ${esc(rl)}</button>`:''}</div></div>`})});
 return (h||'<p class="mut">Nenhum poder com custo neste nível.</p>')+`<p class="ytip">Usar desconta os PM sozinho. Limite de PM por uso: ${R.lim}. Você tem ${R.cur.pm} PM.</p>`}
// ---------- jutsus ----------
function jJut(c,R){const d=D();let h='';
 h+=jBox('Chacras',`<div class="jchs">${AK.map(k=>`<div class="jch${R.ch[k]?' on':''}"><small>${CHN[k]} · ${AB[k]}</small><b>${CHG[R.ch[k]]}</b>${jStep('ch.'+k,R.ch[k],{dn:R.ch[k]<=R.chAuto[k],up:R.ch[k]>=5,lb:'Chacra '+CHN[k]})}</div>`).join('')}</div>
  <p class="ytip">Cada chacra aberto soma o mod. da habilidade aos PM e ao limite (hoje +${R.chMod}). Abra com o talento Abrir Chacra e suba de grau com Chacra Mediano, Avançado, Sublime e Lendário.${R.chAuto&&AK.some(k=>R.chAuto[k])?' Abertos pela raça, classe ou devoção: '+AK.filter(k=>R.chAuto[k]).map(k=>CHN[k]+' ('+CHG[R.chAuto[k]].toLowerCase()+')').join(', ')+'.':''}</p>
  ${R.salv?'<p class="ytip"><b>Poder salvador:</b> em perigo, seus jutsus custam 1 PM a menos.</p>':''}<button type="button" class="btn r" data-jx="juadd" style="margin-top:10px;width:100%">+ Aprender jutsu</button>`);
 const L=c.ju.map(n=>d.J[n]).filter(Boolean);
 const card=j=>{const cost=jutCost(c,R,j),ok=jutOk(c,R,j);
  return `<div class="ytc"><div class="ytch"><span class="ytg2 jg-${j.g}">${GRN[j.g]}</span><b>${esc(j.n)}</b><button type="button" class="fsx" data-jx="judel" data-n="${esc(j.n)}" aria-label="Esquecer jutsu">✕</button></div>
   <div class="ytcm"><span><small>Chacra</small>${CHN[j.ch]}</span><span><small>Custo</small>${cost} PM</span><span><small>Execução</small>${esc(j.ex||'—')}</span><span><small>Alcance</small>${esc(j.al||'—')}</span>${j.rs?`<span><small>Resistência</small>${esc(j.rs)} CD ${jCD(c,R,j)}</span>`:''}${j.dm?`<span><small>${/^c:/.test(j.dm)?'Cura':/^r:/.test(j.dm)?'Rolagem':'Dano'}</small>${esc(j.dm.replace(/^[cr]:/,''))}</span>`:''}</div>
   <div class="row ytcb"><button type="button" class="btn r" data-jx="cast" data-n="${esc(j.n)}"${cost>R.cur.pm?' disabled':''}>Executar ${cost} PM</button>${ok?'':'<span class="mut jwarn2">Chacra fechado para este grau</span>'}</div>
   ${jDet('Descrição',j.t,{sub:[j.ds,j.av,j.du].filter(Boolean).join(' · '),html:jTxD(j)})}</div>`};
 GR.forEach(g=>{const G=L.filter(j=>j.g===g);if(G.length)h+=jBox('Jutsus '+GRN[g].toLowerCase()+'s',G.map(card).join(''))});
 if(!L.length)h+=jBox('Seus jutsus','<p class="mut">Nenhum jutsu ainda. Abra um chacra e adicione os jutsus que você aprendeu.</p>');
 return h}
// texto do jutsu com os dados tocáveis
const jTxD=j=>(jTxt(j.t)+(j.ap&&j.ap.length?'<h5 class="zh5">Aprimoramentos</h5>'+j.ap.map(a=>`<p><b>+${a.c} PM:</b> ${esc(a.t)}</p>`).join(''):'')).replace(/\d+d\d+(?:[+−-]\d+)?/g,m=>`<button type="button" class="jdx" data-jx="dx" data-e="${m}" data-n="${esc(j.n)}">${m}</button>`);
// dados de um jutsu: "c:" cura, "r:" outra rolagem; partes separadas por " + " ("2d6 perfuração + 2d6 frio")
const jPt=s=>String(s||'').split(' + ').map(x=>{const m=/^(?:(\d*)d(\d+))?([+-]?\d+)?\s*(.*)$/i.exec(x.trim());return m&&(m[2]||m[3])?{g:m[2]?[[+m[1]||1,+m[2]]]:[],k:n0(m[3]),t:m[4]||''}:null}).filter(Boolean);
// junta o dano com os aprimoramentos usados: primeiro as trocas ("=1d10"), depois as somas (na parte que o texto cita)
function jDm(c,R,j,C){let s=String(j.dm||''),k='',rep=false;const m=/^([cr]):/.exec(s);if(m){k=m[1];s=s.slice(2)}let P=jPt(s);
 const L=(j.ap||[]).map((a,i)=>[a,(C&&C.ap[i])||0]).filter(x=>x[1]&&(x[0].d||x[0].d2)).sort((x,y)=>(x[0].r?1:0)-(y[0].r?1:0));
 L.forEach(([a])=>{const e=String(a.d||'');if(e[0]!=='=')return;const z=jPt(e.slice(1))[0];if(!z)return;z.t=a.dt||(P[0]?P[0].t:'');P=[z];rep=true;if(a.k)k=a.k});
 L.forEach(([a,q])=>{let e=String(a.d||'');if(e[0]==='=')return;if(rep&&a.d2!=null)e=a.d2;const z=jPt(e)[0];if(!z)return;
  if(!P.length){if(a.r)return;z.t=a.dt||z.t;if(a.at)z.k+=R.m[a.at]||0;if(a.k)k=a.k;z.g.forEach(g=>g[0]*=q);P=[z];return}
  if(a.dt&&!a.r){z.t=a.dt;P.push(z);return}
  const tx=norm(a.t);let T=P.filter(p=>p.t&&tx.includes(norm(p.t.split(' ')[0])));if(!T.length)T=[P[0]];
  T.forEach(p=>{z.g.forEach(([n,f])=>{const v=Math.round(n*q/T.length),o=p.g.find(g=>g[1]===f);if(o)o[0]+=v;else p.g.push([v,f])});p.k+=z.k*q})});
 if(P.length&&!k&&jTn(c,'Wu-jen de Batalha')&&R.m.int>0)P[0].k+=R.m.int;
 if(P.length&&k==='c'&&jTn(c,'Bênção de Fuyuan')&&R.m.sab>0)P[0].k+=R.m.sab;
 return {k,P}}
const jPx=p=>p.g.map(g=>g[0]+'d'+g[1]).join('+')+(p.k?(p.g.length?sg(p.k).replace('−','-'):String(p.k)):'');
const jDx=X=>X.P.map(p=>jPx(p)+(p.t?' '+p.t:'')).join(' + ');
const tApr=c=>{const L=[];const seen={};c.tal.forEach(t=>{const T=JD.T[t.n];if(!T||!T.fx||seen[t.n])return;const m=T.fx.match(/^apr:(\d+)(?::(\w+))?(?::(\w+))?/);if(!m)return;seen[t.n]=1;const mx=m[2]==='9'?9:/^\d+$/.test(m[2]||'')?+m[2]:1;L.push({n:t.n,c:+m[1],mx,tag:m[2]==='max'||m[3]==='max'?'max':m[2]==='hon'?'hon':''})});return L};
// talentos de aprimoramento que servem para este jutsu
const jTpr=(c,R,j)=>tApr(c).filter(x=>!(x.tag==='hon'&&R.a.hon<16)).map(x=>x.n==='Jutsu Acelerado'?Object.assign({},x,{mx:/completa/.test(j.ex||'')?3:/padr/.test(j.ex||'')?2:/movimento/.test(j.ex||'')?1:0}):x).filter(x=>x.mx);
// ---------- jutsus que ligam bônus na ficha ----------
// op: escolhas na janela; f(q,C,c,R): o efeito, com q(i) = vezes do aprimoramento i; me: "vale para você também"
const wOpt=(c,mel)=>c.wp.filter(w=>mel==null||wMel(wK(w))===mel).map(w=>[w.id,w.n||'Ataque']);
const jDrg=L=>({op:(c,q)=>q(1)?[]:[['h0','Habilidade',L.map(k=>[k,AN[k]])],...(q(0)?[['h1','Segunda habilidade',L.map(k=>[k,AN[k]])]]:[])],f:(q,C)=>{const v=4+2*q(2),a=C.op.h0||L[0];let b=C.op.h1||L[1];if(b===a)b=L.find(k=>k!==a);const fx={};(q(1)?L:q(0)?[a,b]:[a]).forEach(k=>fx['at.'+k]=v);return {fx,x:'Aumenta o limite de PM, não os PV e PM'}}});
// arma com dado extra: em uma arma corpo a corpo ou em todas à distância
const jArm=(el,die,mel,x)=>({op:(c,q)=>mel(q)?[['w','Arma',wOpt(c,true)]]:[],f:(q,C,c)=>{const e=mel(q)?{dx:[die(q),el,'m']}:{dx:[die(q),el,'d']};if(mel(q)){const w=C.op.w||(wOpt(c,true)[0]||[])[0];if(w)e.w=w}const t=x&&x(q);if(t)e.x=t;return e}});
const JEF={
 'Casco da Tartaruga':{f:q=>({fx:{ca:2+q(0)},tp:q(1)?5*(2+q(0)):0})},
 'Contemplação':{f:q=>({fx:{sv:2+q(1)},r:q(0)?1:null})},
 'Coragem dos Ancestrais':{me:1,f:q=>({fx:{a:1+q(2),d:1+q(2)}})},
 'Corrida Ninja':{f:q=>({fx:{ds:9+3*q(0)}})},
 'Mandala-escudo':{f:q=>({r:1,fx:q(2)?{ca:4+q(0),rd:4+q(0)}:{ca:4+q(0)}})},
 'Mandala de Proteção':{f:q=>q(4)?null:{fx:{ca:2+q(2),sv:2+q(2)},x:q(0)?'':'Só dentro da mandala'}},
 'Mandala Elemental':{op:(c,q)=>q(2)?[]:[['e','Energia',ELM.map(x=>[x,x])]],f:(q,C)=>q(2)?{fx:{re:10+q(0)}}:{x:'Resistência '+(10+q(0))+' a '+(C.op.e||ELM[0])}},
 'Proteção dos Ancestrais':{me:1,f:q=>({fx:{ca:1+q(0),sv:1+q(0)}})},
 'Punhos de Ferro':{f:q=>({fx:{am:1+q(0),dm:1+q(0)},x:q(1)?'Corpo a corpo ignora até 10 de redução de dano':''})},
 'Auxílio dos Ancestrais':{me:1,f:q=>{const v=1+q(2);return {fx:{a:v,d:v,sv:v,pk:v},tp:q(0)?5+5*q(1):0,x:'Inimigos −'+v}}},
 'Escamas da Carpa':{f:q=>({fx:{rd:5+5*q(2),ca:2,fort:2},tr:1,x:'Imune a medo'})},
 'Físico do Dragão':jDrg(['for','des','con']),'Mente do Dragão':jDrg(['int','sab','car']),
 'Tamanho Gigante':{f:q=>{const v=q(3)||q(5)?8:q(1)||q(4)?4:2,k=q(2)?4:q(0)?2:0,fx={tam:q(5)?3:q(4)?2:1,'at.for':v};if(k)fx['at.con']=k;return {fx,pvc:1}}},
 'Truque das Cópias':{f:q=>({fx:{ca:6+2*q(0)},mn:{l:'Perdeu uma cópia',k:'ca',v:2}})},
 'Velocidade Sobrenatural':{f:q=>({fx:{a:2,ca:2,ref:2},r:q(1)?1:null,x:'Uma ação de movimento ou um ataque a mais por turno'})},
 'Mente Ausente':{f:()=>({fx:{a:2,d:2,von:2},x:'Imune a confusão'})},
 'Passos Leves':{f:q=>({fx:q(0)?{'p.Acrobacia':10}:{},x:'Rastrear você: CD +10'})},
 'Elasticidade':{f:q=>q(0)?null:{fx:{'p.Acrobacia':10,'p.Atletismo':10,'p.Ladinagem':10},x:'Alcance corpo a corpo +'+String(1.5*(1+q(2))).replace('.',',')+' m'}},
 'Resolução de Hikari':{f:q=>({fx:{a:4+q(0),d:4+q(0),sv:4+q(0)},tp:15})},
 'Carapaça do Besouro':{f:q=>({fx:{rd:10+q(0),re:10+q(0)},x:q(1)?'':'Até absorver 100 de dano'})},
 "Armadura de Dai'Gun":{f:q=>({fx:{ca:6,a:6,d:6,sv:6},tp:60,x:q(0)?'':'Sem usar outros jutsus'})},
 'Corpo de Terracota':{f:q=>q(0)||q(1)?null:{fx:{rd:8,pen:-5},x:'Resistência a fogo 20'}},
 'Perfeição do Dragão':{f:(q,C,c,R)=>{const v=4+2*q(1),fx={};AK.forEach(k=>fx['at.'+k]=v);if(q(0)&&R.a.hon>=16)fx['at.hon']=v;return {fx,x:'Aumenta o limite de PM, não os PV e PM'}}},
 'Aura Celestial':{me:1,f:q=>({fx:{ca:4+q(0),sv:4+q(0)}})},
 'Sétimo Sentido':{f:()=>({fx:{ca:8,ref:8},x:'Nunca surpreendido, flanqueado ou desprevenido'})},
 'Arma Gélida':jArm('frio',q=>q(1)?'1d10':'1d6',q=>!q(0),q=>q(2)?'Crítico: paralisado por 1 rodada':''),
 'Arma Incendiária':jArm('fogo',q=>q(1)?'1d10':'1d6',q=>!q(0),q=>q(2)?'Crítico: o inimigo cai':''),
 'Arma da Tempestade':jArm('eletricidade',q=>q(1)?'1d10':'1d6',q=>!!q(0),q=>q(2)?'Crítico: atordoado por 1d2 rodadas':''),
 'Arma dos Cinco Ventos':jArm('vento',()=>'1d10',q=>!q(0),()=>'Alcance 30 m; crítico: Fortitude ou efeito em 1d6'),
 'Arma do Vácuo':jArm('vácuo',()=>'4d8',q=>!q(1),()=>'Ignora redução de dano'),
 'Arma Ameaçadora':{op:c=>[['w','Arma',wOpt(c)]],f:(q,C,c)=>({w:C.op.w||(wOpt(c)[0]||[])[0],fx:q(1)?{mg:2+q(0),mu:1}:{mg:2+q(0)}})},
 'Aura Corrosiva':{f:q=>{const e=q(1)?'2d4':'1d4',o={tic:[e,'ácido','quem estiver a até 1,5 m'],x:e+' de ácido em quem estiver a até 1,5 m no começo do seu turno'};if(q(0))o.dx=[e,'ácido','m'];return o}},
 'Golpe Pesado':{f:q=>({u1:1,du:'Até o próximo ataque corpo a corpo',fx:q(1)?{mu:1}:{},dx:[(2+q(0))+'d6','','m']})},
 'Golpe do Vento Distante':{f:q=>({u1:1,du:'Até o próximo ataque',dx:[(1+q(0))+'d4','vento'],x:'Alcance ×'+(2+q(1))+' (corpo a corpo chega a 3 m)'})},
 'Golpe Desintegrador':{f:q=>q(1)?null:{u1:1,du:'Até o próximo ataque',dx:[(20+q(2))+'d6','desintegração'],x:'Ignora redução de dano; quem passa em Fortitude sofre só 5d6'}},
 "Arma de Dai'Gun":{f:q=>({fx:q(0)?{a:1+q(1)}:{},x:'Escolha corte, perfuração ou esmagamento a cada turno'})},
 'Regeneração de Sugora':{op:()=>[['k','Cura acelerada',[['5','5 por turno'],['20','20 por turno (o mestre define um dano que ela não cura)']]]],f:(q,C)=>({fx:{cur:n0(C.op.k)||5}})},
 'Garras do Tigre':{f:q=>({fx:{ud:1+q(2)},nt:q(1)?1:0})},
 'Punição dos Ancestrais':{f:q=>({x:'+'+(6+q(1))+' na CA contra criaturas de Honra acima ou abaixo da sua (escolha um lado)'})},
 'Contra-Ataque Relâmpago':{f:()=>({x:'Seu contra-ataque causa o dano normal mais 2d6 de eletricidade'})}};
// quanto o jutsu dura: null = instantâneo ou permanente
function jDur(j,C){const d=j.du||'',x2=1+((C.tl&&C.tl['Jutsu Estendido'])||0),m=/^(\d+)(?:d(\d+))?(?:\s*\+\s*(\d+))? rodadas?/.exec(d);if(m){let v=0;if(m[2])for(let i=0;i<+m[1]*x2;i++)v+=jRnd(+m[2]);else v=+m[1]*x2;return {r:v+(+m[3]||0)}}
 if(/concentra/.test(d))return {s:1,c:0,x:'Concentração'};if(/cena/.test(d))return /descarregar/.test(d)?{du:'Até o fim da cena ou descarregar'}:{};if(/^até descarregar/.test(d))return {du:'Até descarregar'};return null}
// painel de execução: aprimoramentos e talentos de aprimoramento, respeitando PM e limite
let CAST=null;
const jUp=(c,j)=>{let t=0;(j.ap||[]).forEach((a,i)=>{t+=a.c*(CAST.ap[i]||0)});tApr(c).forEach(x=>{t+=x.c*(CAST.tl[x.n]||0)});const qa=CAST.tl['Jutsu Acelerado']||0,ni=lvOf(c,'ninja');if(qa&&ni>=11&&/ninja/i.test(j.ds||''))t-=Math.min(3*qa,ni>=19?6:3);return t};
const jQ=i=>CAST.ap[i]||0;
const jSelf=j=>/^você/i.test(j.av||'')||/^pessoal$/i.test(j.al||'');
function castOpen(c,j){CAST={n:j.n,ap:{},tl:{},op:{},me:1,vio:0};castDraw(c)}
function castDraw(c){const j=D().J[CAST.n];if(!j){CAST=null;return}const R=jCalc(c),T=jutTot(c,R,j,jUp(c,j)),E=JEF[j.n],V=jViK(c,j),TP=jTpr(c,R,j),lim=R.lim;
 const row=(txt,k,q,mx,cst)=>`<div class="jcap"><div><b>+${cst} PM</b> ${esc(txt)}</div>${mx>1?`<div class="st clst"><button type="button" data-cx="${k}" data-d="-1"${q<=0?' disabled':''} aria-label="Menos">−</button><input value="${q}" readonly aria-label="Vezes"><button type="button" data-cx="${k}" data-d="1"${q>=mx?' disabled':''} aria-label="Mais">+</button></div>`:`<label class="fck"><input type="checkbox" data-cx="${k}" data-d="t"${q?' checked':''}> usar</label>`}</div>`;
 const X=jDm(c,R,j,CAST),mxd=CAST.tl['Jutsu Maximizado'],ops=E&&E.op?E.op(c,jQ).filter(o=>o[2].length):[],ef=E?E.f(jQ,CAST,c,R):null,fxT=ef&&ef.dx?'+'+ef.dx[0]+(ef.dx[1]?' de '+ef.dx[1]:'')+(ef.u1?' no próximo ataque':' nos ataques'):'';
 const apR=(j.ap||[]).some((a,i)=>jQ(i)&&/Reflexos|Fortitude|Vontade/.test(a.t));
 const form=`<p class="ytip">${GRN[j.g]} de ${CHN[j.ch]} · custo base ${jutCost(c,R,j)} PM${j.rs||apR?' · '+esc(j.rs||'Resistência')+' CD '+jCD(c,R,j,CAST):''}</p>
  ${ops.map(([k,l,L])=>`<div class="jcap"><div>${esc(l)}</div><select data-co="${k}" aria-label="${esc(l)}">${L.map(([v,n])=>`<option value="${esc(v)}"${String(CAST.op[k])===String(v)?' selected':''}>${esc(n)}</option>`).join('')}</select></div>`).join('')}
  ${E&&E.me?`<div class="ywp-p"><label class="fck"><input type="checkbox" data-cm${CAST.me?' checked':''}> Vale para você também (soma na sua ficha)</label></div>`:''}
  ${(j.ap||[]).map((a,i)=>row(a.t,'a'+i,CAST.ap[i]||0,a.r?20:1,a.c)).join('')}
  ${TP.map(x=>row(x.n+(x.tag==='max'?' (dados no máximo)':x.tag==='hon'?' (+Honra na CD)':''),'t'+x.n,CAST.tl[x.n]||0,x.mx,x.c)).join('')}
  ${!(j.ap||[]).length&&!TP.length?'<p class="mut">Este jutsu não tem aprimoramentos.</p>':''}
  ${V?`<div class="ywp-p"><label class="fck"><input type="checkbox" data-cv${CAST.vio?' checked':''}> Violação de honra ${VIO[V][0]}: descontar ${VIO[V][1]} de Honra</label></div>`:''}
  <div class="jctot"><span>Total <b>${T} PM</b></span><small>Você tem ${R.cur.pm} PM · limite ${lim}${T>lim?' <b class="jbad">acima do limite</b>':''}</small></div>
  ${fxT||X.P.length?`<p class="ytip"><b>${fxT||(X.k==='c'?'Cura ':X.k==='r'?'Rolagem ':'Dano ')+esc(jDx(X))+(mxd?', no máximo':'')}</b></p>`:''}
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jcok"${T>R.cur.pm||T>lim?' disabled':''}>Executar</button></div>`;
 jPk({t:j.n,items:[],form});
 const w=document.getElementById('ypk');
 w.querySelectorAll('[data-cx]').forEach(b=>b.addEventListener(b.type==='checkbox'?'change':'click',()=>{const k=b.dataset.cx;const isA=k[0]==='a',key=k.slice(1);const O=isA?CAST.ap:CAST.tl;
  if(b.dataset.d==='t')O[key]=b.checked?1:0;else O[key]=Math.max(0,(O[key]||0)+(+b.dataset.d));castDraw(c)}));
 w.querySelectorAll('[data-co]').forEach(b=>b.addEventListener('change',()=>{CAST.op[b.dataset.co]=b.value;castDraw(c)}));
 const cm=w.querySelector('[data-cm]'),cv=w.querySelector('[data-cv]');if(cm)cm.addEventListener('change',()=>{CAST.me=cm.checked?1:0});if(cv)cv.addEventListener('change',()=>{CAST.vio=cv.checked?1:0});
 const ok=document.getElementById('jcok');if(ok)ok.addEventListener('click',()=>castDo(c,j))}
function castDo(c,j){const R=jCalc(c),C=CAST,T=jutTot(c,R,j,jUp(c,j));if(T>R.cur.pm){toast('PM insuficientes');return}if(T>R.lim){toast('Acima do seu limite de '+R.lim+' PM');return}
 const X=jDm(c,R,j,C),E=JEF[j.n],V=C.vio?jViK(c,j):'',mx=C.tl['Jutsu Maximizado'],apR=(j.ap||[]).some((a,i)=>jQ(i)&&/Reflexos|Fortitude|Vontade/.test(a.t));
 c.r.pm=R.cur.pm-T;
 const nt=(T?T+' PM gastos':'sem custo')+(j.rs||apR?' · '+(j.rs||'Resistência')+' CD '+jCD(c,R,j,C):'');
 // rolagem: cada parte com o seu tipo
 let roll=null;const G=X.P.map(p=>{const e=jPx(p),x=mx?null:xEx(e),v=mx?p.g.reduce((s,g)=>s+g[0]*g[1],0)+p.k:x.tot;return {p,x,v,d:x?x.d:[],b:mx?v:x.b}}),tot=Math.max(0,G.reduce((s,g)=>s+g.v,0));
 let ef=E&&(!E.me||C.me)?E.f(jQ,C,c,R):null;const du=jDur(j,C),noR=ef&&(ef.dx||ef.u1||ef.tic)||j.n==='Contra-Ataque Relâmpago';
 if(G.length&&!noR){const many=G.length>1,r1=X.k==='r'&&!many;roll={t:j.n+(X.k==='c'?' (cura)':X.k==='r'?'':' (dano)'),d:[].concat(...G.map(g=>g.d)),b:G.reduce((s,g)=>s+g.b,0),tot,sub:mx?'máximo de '+jDx(X):many?G.map(g=>g.v+(g.p.t?' '+g.p.t:'')).join(' + '):((G[0].x.sub||String(tot))+(G[0].p.t&&!r1?' '+G[0].p.t:'')),note:(r1&&G[0].p.t?G[0].p.t+' · ':'')+nt}}
 // efeito na ficha
 if(ef||(du&&!(E&&!ef))){const o=Object.assign({n:j.n,a:'mg'},du||{},ef||{x:[j.av&&!jSelf(j)?j.av:'',du&&du.x||''].filter(Boolean).join(' · ')});if(o.r==null)delete o.r;if(o.r&&ef&&ef.r)o.r=ef.r*(1+(C.tl['Jutsu Estendido']||0));if(o.tr){o.tp=tot;delete o.tr}if(o.fx&&!Object.keys(o.fx).length)delete o.fx;if(!o.x)delete o.x;efOn(c,o)}
 // cura: nos seus PV na hora, quando é só sua; senão, um botão. Drenar Forças dá PV temporários iguais às trevas
 if(roll&&j.n==='Drenar Forças')roll.rr={l:'Ganhar '+tot+' PV temporários',fn:()=>{efOn(c,{n:j.n,a:'mg',tp:tot});save();if(jc===c)jRender();toast('+'+tot+' PV temporários')}};
 if(roll&&j.n==='Assimilação'){const v=Math.floor(tot/2);roll.rr={l:'Ganhar '+v+' PV temporários',fn:()=>{efOn(c,{n:j.n,a:'mg',tp:v});save();if(jc===c)jRender();toast('+'+v+' PV temporários')}}}
 if(X.k==='c'&&roll&&!/habilidade/.test(X.P[0].t)){if(jSelf(j)){const n=Math.min(R.pvMax,R.cur.pv+tot);c.r.pv=n;roll.note+=' · +'+(n-R.cur.pv)+' PV em você'}else roll.rr=jCurB(c,tot)}
 CAST=null;save();jPkClose();jRender();
 if(roll)fcRoll(roll);else toast(j.n+': '+nt);
 if(V)setTimeout(()=>jVio(c,V),roll?3200:900)}
// ---------- classe ----------
function jCls(c,R){let h='';
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;
  h+=jBox(K.n+' '+x.nv,`<p class="ytip">${esc(K.d)}</p><div class="ykv"><span><small>PV</small><b>${K.pv[0]} + ${K.pv[1]}/nível</b></span><span><small>PM</small><b>${K.pm[0]} + ${K.pm[1]}/nível</b></span><span><small>BBA</small><b>${K.bba==='f'?'Alto':K.bba==='t'?'Médio':'Baixo'}</b></span><span><small>Perícias</small><b>${K.per} + Int</b></span>${K.hon?`<span><small>Honra</small><b>${sg(K.hon)}</b></span>`:''}</div>
   ${K.hab.map(f=>{const ev=esc1(f.esc,x.nv);const has=f.lv[0]<=x.nv;return jDet(f.n,f.t+(ev&&has?'\nNo seu nível: '+ev+'.':''),{pre:`<span class="ylv${has?' on':''}">${f.lv[0]}º</span>`,sub:has?(ev||(f.lv.length>1?'níveis '+f.lv.join(', '):'')):'no '+f.lv[0]+'º nível'})}).join('')}
   ${jDet('Perícias de classe e talentos iniciais','Perícias: '+K.sk.join(', ')+'.\nTalentos: '+K.tal)}`,'zclsb')});
 const S=RAC(c.raca);
 if(S)h+=jBox('Raça: '+S.n,`<p class="ytip">${esc(S.d)}</p><div class="ykv">${Object.entries(S.a||{}).map(([k,v])=>`<span><small>${AN[k]}</small><b>${sg(v)}</b></span>`).join('')}${S.esc?'<span><small>Escolha</small><b>+2 em duas</b></span>':''}<span><small>Honra</small><b>${sg(S.hon||0)}</b></span></div>${S.tr.map(t=>jDet(t[0],t[1])).join('')}`);
 return h}
// ---------- talentos ----------
// talentos que pedem uma escolha (guardada em t.e); com ela feita, o bônus entra sozinho
const JCH={'Foco em Perícia':()=>D().per.map(p=>p[0]),'Perícia Aprimorada':()=>D().per.map(p=>p[0]),'Treino em Perícia':c=>D().per.map(p=>p[0]).filter(n=>!(c.pk[n]||{}).t),'Foco em Armadura':()=>['Leve','Média','Pesada'],'Especialização em Armadura':()=>['Leve','Média','Pesada'],'Dominar Jutsu':c=>c.ju,'Coração Gelado':()=>AK.filter(k=>k!=='car').map(k=>[k,AN[k]]),'Usar Arma Exótica':()=>D().wp.filter(w=>w[1]==='Exótica').map(w=>w[0]),'Arma Elemental':()=>ELM,'Cura Elemental Adicional':()=>ELM,'Resistência Aberrante':()=>[...ELM,'luz','trevas','vácuo']};
const jHq=T=>{const m=/Hon (\d+)/.exec(T&&T.rq||'');return m?+m[1]:0};
function jTal(c,R){const d=D();let h='';
 const fxTx=T=>{if(!T||!T.fx)return '';const m={'ca:1':'+1 CA','ca:con':'Con na CA','ca:torm':'CA','pv:nv':'+1 PV/nível','pm:nv2':'+1 PM a cada 2 níveis','pm:1':'+1 PM','desl:3':'+3m','fort:2':'+2 Fort','ref:2':'+2 Ref','von:2':'+2 Von','von:1':'+1 Von','chacra':'marque na aba Jutsus'};return T.fx.split(',').map(f=>m[f.trim()]||(/^per:/.test(f)?f.replace(/^per:(.+):(\d+)$/,'+$2 $1'):/^apr/.test(f)?'aparece ao executar jutsus':'')).filter(Boolean).join(', ')};
 const falta=c.v<2?jFalta(c):[];
 const sel=(t,i)=>{const f=JCH[t.n];if(!f)return '';const L=f(c).map(x=>Array.isArray(x)?x:[x,x]);if(t.e&&!L.some(x=>x[0]===t.e))L.unshift([t.e,t.e]);return `<div class="ywp-p" style="padding:0 0 8px"><label style="margin-right:8px">Escolha</label>${jSel('tal.'+i+'.e',t.e||'',[['','escolher'],...L],'Escolha de '+t.n)}</div>`};
 const auto={'Foco em Perícia':t=>'+4 em '+t.e,'Treino em Perícia':t=>t.e+' treinada','Foco em Armadura':()=>'+1 CA e penalidade 1 menor','Especialização em Armadura':()=>'redução de dano 2','Dominar Jutsu':()=>'um grau mais barato','Coração Gelado':t=>'chacra '+(CHN[t.e]||'')+' aberto','Perícia Aprimorada':()=>'botão “Rolar de novo”','Arma Elemental':t=>'+1d6 de '+t.e};
 const fix={'Foco em Arma':'na arma eleita','Foco em Arma Aprimorado':'na arma eleita','Especialização em Arma':'na arma eleita','Especialização em Arma Aprimorada':'na arma eleita','Acerto Crítico Aprimorado':'na arma eleita','Mestre em Arma':'na arma eleita','Investigador':'Int em Obter Informação e Percepção','Ágil':'Des em Atletismo','Violência Velada':'For em Intimidação','Detectar Mentiras':'2× Honra em Intuição','Corpo Aberrante':'redução de dano','Anatomia Insana':'chance de ignorar críticos','Na Mosca':'Des no dano','Ataque Preciso':'Des no dano','Golpe com Duas Mãos':'Força em dobro','Mira Mortal':'margem +1','Visco Rubro':'ataque','Golpes da Tempestade':'dano','Ataque Desarmado Aprimorado':'dano desarmado','Wu-jen de Batalha':'Int no dano dos jutsus','Bênção de Fuyuan':'Sab nas curas','Bênção de Hikari':'reserva de força','Vitalidade':''};
 const nota=t=>{const T=d.T[t.n];const a=fxTx(T)||(t.e&&auto[t.n]?auto[t.n](t):'')||fix[t.n]||(BNC[t.n]?'+2 na CD':'');return a?'automático: '+a:''};
 if(falta.length)h+=jBox('Talentos de graça',`<p class="ytip">A sua classe${JRT[c.raca]?' e a sua raça já começam':' já começa'} com estes talentos, que não estão na ficha: <b>${esc(falta.map(x=>x[0]).join(', '))}</b>. Se você somou o bônus deles à mão nos Ajustes, tire de lá ao adicionar.</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn r" data-jx="talcls">Adicionar</button><button type="button" class="btn" data-jx="talok">Não precisa</button></div>`);
 h+=jBox('Seus talentos',(c.tal.map((t,i)=>{const T=d.T[t.n];if(T)return jDet(T.n,T.t,{sub:[t.o==='cls'?'da classe':t.o==='rac'?'da raça':T.c,T.pm?T.pm+' PM':'',nota(t),jHq(T)>R.a.hon?'pede Honra '+jHq(T):''].filter(Boolean).join(' · '),html:jTxt(T.t)+(T.rq?`<p class="mut">Pré-requisitos: ${esc(T.rq)}</p>`:''),right:`<button type="button" class="fsx" data-jx="taldel" data-i="${i}" aria-label="Remover">✕</button>`})+sel(t,i);
  return `<div class="yinv"><input data-jk="tal.${i}.n" value="${esc(t.n)}" placeholder="Nome" aria-label="Talento"><input data-jk="tal.${i}.t" value="${esc(t.t||'')}" placeholder="O que faz" aria-label="Descrição"><button type="button" class="fsx" data-jx="taldel" data-i="${i}" aria-label="Remover">✕</button></div>`}).join('')||'<p class="mut">Nenhum talento ainda.</p>')+
  `<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn r" data-jx="featadd">+ Talento da lista</button><button type="button" class="btn" data-jx="taladd">+ Outro (escreva)</button></div><p class="ytip">Você ganha um talento (ou +1 numa habilidade) a cada nível, além dos talentos iniciais da classe${c.raca==='hum'?' e dos 2 extras de humano':c.raca==='kaijin'?' e de mais 2 da Tormenta por ser kaijin':''}. Talentos marcados como automáticos já entram nos cálculos da ficha.</p>`);
 const pw=c.tal.map(t=>d.T[t.n]).filter((T,i,L)=>T&&T.pm&&L.indexOf(T)===i);
 if(pw.length)h+=jBox('Talentos com custo',pw.map(T=>{const q=jHq(T),off=q>R.a.hon,p=/^\d+$/.test(String(T.pm).trim())?jPc(R,+T.pm):null;return `<div class="zres"><div><b>${esc(T.n)}</b><small>${p==null?esc(T.pm):p} PM${off?' · pede Honra '+q+' ou mais':''}</small></div><div class="zresr"><button type="button" class="btn r" data-jx="talpm" data-n="${esc(T.n)}"${off||(p!=null&&p>R.cur.pm)?' disabled':''}>Usar</button></div></div>`}).join('')+`<p class="ytip">Usar desconta os PM e liga o bônus sozinho, quando houver. Limite de ${R.lim} PM por uso.</p>`);
 return h}
function jItn(c,R){let h='';
 h+=jBox('Dinheiro',`<div class="g2">${jIn('Yen de ouro (¥o)','mo.o',c.mo.o||'',{n:1,ph:'0'})}${jIn('Yen de prata (¥p)','mo.p',c.mo.p||'',{n:1,ph:'0'})}</div>`);
 h+=jBox('Carga',fcKg.box(c,'jk',R.a.for*3,R.a.for*10<fcKg.tot(c)?'passou do máximo ('+R.a.for*10+' kg): não consegue se deslocar e fica exausto':'−2 em Acrobacia, Atletismo, Furtividade e Ladinagem e −3 m de deslocamento')+`<p class="ytip">Sem penalidade: Força × 3. Máximo: Força × 10 (${R.a.for*10} kg).</p>`);
 h+=jBox('Equipamento',`${fcKg.head(c)}${c.inv.map((x,i)=>`<div class="yinv ykg"><input data-jk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-jk="inv.${i}.q" data-jn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade">${fcKg.in("jk",i,x)}<button type="button" class="fsx" data-jx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-jx="invadd">+ Item</button>${lvOf(c,'bushi')?'<p class="ytip">Sucateiro: itens mundanos custam metade para você.</p>':''}`);
 return h}
function jPers(c,R){return fcNotasH(c,'data-jk',{ap:'apar',hi:'hist',ge:'notas'},jBox('Origem',`${jIn('Daimyo / senhor','dai',c.dai,{ph:'A quem você serve'})}${jTx('Idiomas','idi',c.idi,'Ningo e…',2)}`))}
// ---------- regras ----------
function jLiv(){const d=D();
 const tabs=`<div class="yseg" role="tablist">${[['reg','Regras'],['jut','Jutsus'],['tal','Talentos'],['cls','Classes']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${JL.mode===k}" class="${JL.mode===k?'on':''}" data-jx="lm" data-m="${k}">${l}</button>`).join('')}</div>`;
 const srch=`<div class="ysrch"><input type="search" id="jlq" value="${esc(JL.q)}" placeholder="Buscar" aria-label="Buscar" enterkeyhint="search"><button type="button" class="btn" data-jx="lq">Buscar</button></div>`;
 const q=norm(JL.q);
 if(JL.mode==='jut'){const L=d.jut.filter(j=>(!JL.ch||j.ch===JL.ch)&&(!JL.g||j.g===JL.g)&&(!q||norm(j.n+' '+(j.ds||'')).includes(q)));
  return `<div class="yliv">${srch}${tabs}<div class="g2" style="margin:6px 0"><div><label>Chacra</label><select id="jlch" aria-label="Chacra"><option value="">Todos</option>${AK.map(k=>`<option value="${k}"${JL.ch===k?' selected':''}>${CHN[k]} (${AB[k]})</option>`).join('')}</select></div><div><label>Grau</label><select id="jlg" aria-label="Grau"><option value="">Todos</option>${GR.map(g=>`<option value="${g}"${JL.g===g?' selected':''}>${GRN[g]}</option>`).join('')}</select></div></div><p class="mut">${L.length} jutsus</p>${L.slice(0,120).map(j=>jDet(j.n,j.t,{sub:GRN[j.g]+' · '+CHN[j.ch]+' · '+GRC[j.g]+' PM',html:jutHtml(j)})).join('')}</div>`}
 if(JL.mode==='tal'){const cats=[...new Set(d.tal.map(t=>t.c))];const L=d.tal.filter(t=>(!JL.cat||t.c===JL.cat)&&(!q||norm(t.n).includes(q)));
  return `<div class="yliv">${srch}${tabs}<div style="margin:6px 0"><label>Tipo</label><select id="jlcat" aria-label="Tipo"><option value="">Todos</option>${cats.map(k=>`<option${JL.cat===k?' selected':''}>${esc(k)}</option>`).join('')}</select></div>${L.map(t=>jDet(t.n,t.t,{sub:[t.c,t.rq?'Pré-req.: '+t.rq:'',t.pm?t.pm+' PM':''].filter(Boolean).join(' · ')})).join('')}</div>`}
 if(JL.mode==='cls')return `<div class="yliv">${srch}${tabs}${d.cls.map(K=>jDet(K.n,'',{sub:'PV '+K.pv.join('+')+' · PM '+K.pm.join('+'),html:jTxt(K.d)+K.hab.map(f=>`<p><b>${f.lv[0]}º · ${esc(f.n)}.</b> ${esc(f.t)}</p>`).join('')})).join('')}${d.rac.map(S=>jDet(S.n,'',{sub:'Raça',html:jTxt(S.d)+S.tr.map(t=>`<p><b>${esc(t[0])}.</b> ${esc(t[1])}</p>`).join('')})).join('')}</div>`;
 return `<div class="yliv">${srch}${tabs}${d.reg.filter(r=>!q||norm(r[0]+' '+r[1]).includes(q)).map(r=>jDet(r[0],r[1],{open:!!q})).join('')}${NOTA}</div>`}
const jutHtml=j=>`<div class="ytcm"><span><small>Execução</small>${esc(j.ex||'—')}</span><span><small>Alcance</small>${esc(j.al||'—')}</span><span><small>Alvo/área</small>${esc(j.av||'—')}</span><span><small>Duração</small>${esc(j.du||'—')}</span>${j.rs?`<span><small>Resistência</small>${esc(j.rs)} CD ${GRD[j.g]}</span>`:''}<span class="w"><small>Descritores</small>${esc(j.ds||'—')}</span></div>`+jTxD(j);
// ---------- seletor ----------
function jPk(o){JPK=Object.assign({q:'',cat:''},o);jPkDraw()}
function jPkClose(){JPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>{if(!JPK)w.remove()},180)}document.body.style.overflow=''}
const jPkItems=()=>{const q=norm(JPK.q);return JPK.items.filter(x=>(!JPK.cat||x.c===JPK.cat)&&(!q||norm(x.n+' '+(x.c||'')).includes(q))).slice(0,200)};
const jPkList=()=>{const L=jPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||jTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function jPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(w&&!w._ij){w.remove();w=null}
 if(!w){w=document.createElement('div');w.id='ypk';w._ij=1;document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!JPK)return;if(e.target===w){jPkClose();if(jc)jRender();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(JPK.on)JPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){jPkClose();if(jc)jRender()}});
  w.addEventListener('input',e=>{if(JPK&&e.target.id==='jpkq'){JPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=jPkList()}});
  w.addEventListener('change',e=>{if(JPK&&e.target.id==='jpkc'){JPK.cat=e.target.value;w.querySelector('.ypkl').innerHTML=jPkList()}})}
 const cats=JPK.cats||[...new Set(JPK.items.map(x=>x.c).filter(Boolean))];
 if(JPK.form)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(JPK.t)}"><div class="ypkh"><b>${esc(JPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${JPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(JPK.t)}"><div class="ypkh"><b>${esc(JPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="jpkq" type="search" placeholder="Buscar" value="${esc(JPK.q)}" aria-label="Buscar">${cats.length>1?`<select id="jpkc" aria-label="Filtro"><option value="">Todas</option>${cats.map(x=>`<option${JPK.cat===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>${JPK.note?`<p class="ytip" style="margin:0 12px 6px">${esc(JPK.note)}</p>`:''}<div class="ypkl">${jPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
// formulário de quantidade (dano, cura, PM variável)
function jAsk(t,lb,max,fn,o={}){jPk({t,items:[],form:`${o.tx?`<p class="ytip">${esc(o.tx)}</p>`:''}<div><label>${esc(lb)}</label><input id="jaskv" type="number" inputmode="numeric" value="${o.v??''}" min="0"${max?` max="${max}"`:''}></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jaskok">${esc(o.ok||'Confirmar')}</button></div>`});
 const i=document.getElementById('jaskv');setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{const v=nn(i.value);if(max&&v>max){toast('Máximo: '+max);return}jPkClose();fn(v)};
 document.getElementById('jaskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// ---------- ações ----------
const jSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
function jDmg(t,expr,note){if(window.fcEx){const x=fcEx(expr);if(x.ok){fcRoll({t,d:x.d,b:x.b,tot:Math.max(0,x.tot),sub:x.sub,note:note||''});return}}toast(t+': '+expr)}
const spend=(c,R,v)=>{c.r.pm=Math.max(0,R.cur.pm-jPc(R,v))};
// teste com d20; Perícia Aprimorada ganha o botão de rolar de novo
function jTst(c,n,b){const v=jRnd(),pa=c&&jTe(c,'Perícia Aprimorada').includes(n),x=pa?{rr:{l:'Rolar de novo (Perícia Aprimorada)',fn:()=>{const w=jRnd();JLR={t:n,tot:w+b};fcRoll20(n,w,b,{note:'Fica com o novo resultado'})}}}:undefined;JLR={t:n,tot:v+b};if(window.fcRoll20)fcRoll20(n,v,b,x);else toast(n+': '+(v+b))}
// sofrer dano: desconta redução ou resistência, PV temporários e oferece os poderes que ignoram o golpe
function dmgOpen(c){let k='f',v='';const go=()=>{const R=jCalc(c),rd=k==='f'?R.rdT:k==='e'?R.re:0,seg=R.rdT||R.re;
  jPk({t:'Sofrer dano',items:[],form:`<div><label>Quanto de dano?</label><input id="jaskv" type="number" inputmode="numeric" value="${esc(v)}" min="0"></div>${seg?`<div class="oagl" role="group">${[['f','Físico'+(R.rdT?' (−'+R.rdT+')':'')],['e','Energia'+(R.re?' (−'+R.re+')':'')],['d','Sem desconto']].map(([a,l])=>`<button type="button" data-ck="${a}" class="${k===a?'on':''}">${l}</button>`).join('')}</div>`:''}<div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jaskok">Aplicar</button></div>`});
  const i=document.getElementById('jaskv');setTimeout(()=>{try{i.focus()}catch(e){}},60);i.addEventListener('input',()=>{v=i.value});document.getElementById('ypk').querySelectorAll('[data-ck]').forEach(z=>z.addEventListener('click',()=>{k=z.dataset.ck;go()}));
  const ok=()=>{const t=nn(i.value),d=Math.max(0,t-rd);jPkClose();if(!d){toast(t?'Dano todo absorvido':'Nenhum dano');jRender();return}
   const res=c.r.tpv?Math.max(0,d-c.r.tpv):d,ig=[];if(R.cur.pv-res<=0&&R.cur.pv>0){if(jTn(c,'Duro de Matar')&&R.cur.pm>=jPc(R,4))ig.push(['Duro de Matar',4]);if(lvOf(c,'ninja')>=20&&R.cur.pm>=jPc(R,2))ig.push(['Demônio ninja',2])}
   const ap=()=>{const R2=jCalc(c);let left=d;if(c.r.tpv){const u=Math.min(c.r.tpv,left);c.r.tpv-=u;left-=u}c.r.pv=R2.cur.pv-left;save();jRender();toast('−'+left+' PV'+(d>left?' ('+(d-left)+' nos temporários)':'')+(rd&&t>d?' · '+(t-d)+' absorvidos':''))};
   if(!ig.length){ap();return}
   jPk({t:'Este dano derruba você',items:[],form:`<p class="ytip">São ${d} de dano e você tem ${R.cur.pv} PV.</p><div class="row" style="gap:8px;flex-wrap:wrap">${ig.map(([n,p],q)=>`<button type="button" class="btn r" data-ig="${q}">Ignorar com ${esc(n)} (${jPc(R,p)} PM)</button>`).join('')}<button type="button" class="btn" data-ig="x">Sofrer o dano</button></div>`});
   document.getElementById('ypk').querySelectorAll('[data-ig]').forEach(z=>z.addEventListener('click',()=>{const q=z.dataset.ig;jPkClose();if(q==='x'){ap();return}if(jPay(c,ig[+q][1])<0)return;save();jRender();toast(ig[+q][0]+': dano ignorado')}))};
  document.getElementById('jaskok').addEventListener('click',ok);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}})};go()}
const ijBack=()=>{if(JPK){jPkClose();if(jc)jRender();return}
 if(JL.solo){trans(()=>{JL.solo=false;ijHome()},-1);return}
 if(jc){trans(()=>{jc=null;ijHome()},-1)}else goHub()};
function jClick(e){if(typeof SYS==='undefined'||SYS!=='ij')return;const t=e.target.closest('[data-jx]');if(!t)return;const a=t.dataset.jx,d=t.dataset,c=jc;
 if(a==='new'){trans(()=>{jc=jFix(jNovo());db.unshift(jc);save();JT='geral';jRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-jx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;jc=jFix(f);JT='geral';JARM='';jRender()},1);return}
 if(a==='del'){e.stopPropagation();if(JARM===d.id){fcTrash(d.id);JARM='';save();ijHome()}else{JARM=d.id;ijHome();setTimeout(()=>{if(JARM===d.id&&!jc){JARM='';if(SYS==='ij'&&!jc&&!JL.solo)ijHome()}},3000)}return}
 if(a==='regras'){trans(()=>{JL.solo=true;JL.q='';jRender()},1);return}
 if(a==='retry'){JERR='';jRender();return}
 if(a==='lm'){JL.mode=d.m;jRender();return}
 if(a==='lq'){const i=document.getElementById('jlq');JL.q=i?i.value.trim():'';jRender();return}
 if(a==='dx'){e.preventDefault();jDmg(d.n,d.e.replace(/−/g,'-'));return}
 if(!c)return;
 if(a==='tab'){if(d.k===JT)return;const ks=JTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(JT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{JT=nt;JARM='';jRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=jCalc(c);
 if(a==='roll'){jTst(c,d.n,Math.round(+d.b)||0);return}
 if(a==='st'){const p=d.p;let dv=+d.d;
  if(p==='res.pv'){if(dv<0){const t=Math.min(-dv,c.r.tpv);c.r.tpv-=t;dv+=t}c.r.pv=cl(R.cur.pv+dv,-R.pvMax*2,R.pvMax)}
  else if(p==='res.pm')c.r.pm=cl(R.cur.pm+dv,0,R.pmMax);
  else if(p==='tpv')c.r.tpv=Math.max(0,c.r.tpv+dv);
  else if(p==='hd')c.hd+=dv;
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=20)return;x.nv=cl(x.nv+dv,1,20);if(c.cls.every(y=>y.nv===1)&&c.cls.length===1&&!c.hd)c.hv=1}
  else if(p.startsWith('a.')){const k=p.slice(2);c.a[k]=cl(c.a[k]+dv,1,c.semlim?99:40)}
  else if(p.startsWith('ch.')){const k=p.slice(3);c.ch[k]=cl(R.ch[k]+dv,0,5);if(c.ch[k]<=R.chAuto[k])c.ch[k]=0}
  save();jRender();return}
 if(a==='cadd'){const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1});save();jRender();return}
 if(a==='cdel'){c.cls.splice(+d.i,1);save();jRender();return}
 if(a==='slim'){c.semlim=c.semlim?0:1;save();jRender();return}
 if(a==='tr'){const s=c.pk[d.n]||(c.pk[d.n]={});s.t=s.t?0:1;save();jRender();return}
 if(a==='dano'){dmgOpen(c);return}
 if(a==='cura'){jAsk('Curar','Quantos PV?',0,v=>{c.r.pv=Math.min(R.pvMax,R.cur.pv+v);save();jRender();toast('+'+v+' PV')},{ok:'Curar'});return}
 if(a==='med'){c.r.pv=Math.min(R.pvMax,R.cur.pv+2*R.nv);c.r.pm=Math.min(R.pmMax,R.cur.pm+R.nv);save();jRender();toast('Meditação: +'+(2*R.nv)+' PV e +'+R.nv+' PM');return}
 if(a==='noite'){c.r.pv=Math.min(R.pvMax,R.cur.pv+R.nv);if(c.r.pv>=R.pvMax)c.r.pv=null;c.r.pm=null;c.r.tpv=0;c.us={};if(c.ef.length){if(window.FCEF)FCEF.end(c,()=>true);c.ef=[];c.efp=null}save();jRender();toast('Noite de descanso: +'+R.nv+' PV e todos os PM');return}
 if(a==='viol'){jVio(c,d.k);return}
 if(a==='rf'){if(R.m.hon<=0)return;if(c.rf){c.rf=0;save();jRender();toast('Reserva de força recuperada');return}resOpen(c);return}
 if(a==='hvs'||a==='hvn'){c.hv=1;if(a==='hvs')c.hd-=R.honN;save();jRender();toast(a==='hvs'?'Honra acertada: '+jCalc(c).a.hon:'Certo');return}
 if(a==='talcls'){jPorFalta(c);save();jRender();toast('Talentos adicionados');return}
 if(a==='talok'){c.v=2;save();jRender();return}
 if(a==='act'||a==='actr'){const K=CLS(d.c);const ab=K&&K.hab[+d.a];if(!ab)return;const lv=lvOf(c,K.id);
  const rl=typeof ab.roll==='object'?esc1(ab.roll,lv):ab.roll||'';
  if(a==='actr'){jDmg(ab.n,rl);return}
  if(JAX[ab.n]){JAX[ab.n](c,R,lv,ab);if(!JPK){save();jRender()}return}
  const fin=(v,extra)=>{spend(c,R,v);v=jPc(R,v);
   save();jRender();
   const ev=esc1(ab.esc,lv);
   if(extra){jDmg(ab.n,extra,v+' PM gastos');return}
   if(rl){jDmg(ab.n,rl,v+' PM gastos');return}
   toast(ab.n+': '+v+' PM gastos'+(ev?' · '+ev:''))};
  if(ab.pm==='x'){const mx=Math.min(R.lim,R.cur.pm);if(mx<=0){toast('PM insuficientes');return}
   if(ab.dado){const md2=esc1(ab.max,lv)||1;const m2=Math.min(mx,md2);jAsk(ab.n,'Quantos PM (cada um vale 1'+ab.dado+', máx. '+m2+')?',m2,v=>{if(!v)return;fin(v,v+ab.dado)},{tx:ab.t,v:Math.min(m2,1),ok:'Usar'});return}
   if(ab.bon){const b=esc1(ab.bon,lv);jAsk(ab.n,'Quantos PM (cada um dá +'+b+')?',mx,v=>{if(!v)return;fin(v);toast(ab.n+': +'+(v*b)+' para distribuir em ataque e dano')},{tx:ab.t,v:1,ok:'Usar'});return}
   if(ab.mn){const m2=Math.min(mx,ab.mx);if(m2<ab.mn){toast('PM insuficientes');return}jAsk(ab.n,'Quantos PM ('+ab.mn+' a '+ab.mx+')?',m2,v=>{if(v<ab.mn){toast('Mínimo: '+ab.mn+' PM');return}const cd=lv+(v>1?5:0);spend(c,R,v);save();jRender();toast(ab.n+': tarefa cumprida (até CD '+cd+') · '+jPmT(jPc(R,v)))},{tx:ab.t,v:ab.mn,ok:'Usar'});return}
   jAsk(ab.n,'Quantos PM?',mx,v=>{if(!v)return;fin(v)},{tx:ab.t,v:2,ok:'Usar'});return}
  if(jPc(R,ab.pm)>R.cur.pm){toast('PM insuficientes');return}
  fin(ab.pm||0);return}
 if(a==='talpm'){const T=D().T[d.n];if(!T)return;if(JTX[T.n]){JTX[T.n](c,R);return}
  if(JTE[T.n]){const p=jPay(c,n0(T.pm)||1);if(p<0)return;const o=JTE[T.n](c,R);efOn(c,Object.assign({n:T.n,a:'pw'},o));save();jRender();toast(T.n+': '+jPmT(p));return}
  const v=n0(T.pm);if(v>0&&/^\d+$/.test(String(T.pm).trim())){const p=jPay(c,v);if(p<0)return;save();jRender();toast(T.n+': '+jPmT(p));return}
  if(Math.min(R.lim,R.cur.pm)<=0){toast('PM insuficientes');return}
  jAsk(T.n,'Quantos PM?',Math.min(R.lim,R.cur.pm),v=>{if(!v)return;spend(c,R,v);save();jRender();toast(T.n+': '+v+' PM gastos')},{tx:T.t,v:1,ok:'Usar'});return}
 if(a==='atk'||a==='arr'){wGo(c,+d.i,a==='arr'?{thr:1}:{});return}
 if(a==='esp'){atkOpen(c,+d.i);return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();jRender();return}
 if(a==='wnew'){const id=jUid();c.wp.push({id,n:'Novo ataque',dn:'1d6',cr:'x2',ty:'',at:'for',k:'u',o:0});JO['w'+id]=1;save();jRender();return}
 if(a==='wadd'){jPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1]+' · '+w[2],r:w[4]+' · '+w[5]+(w[6]?' · '+w[6]:'')+' · '+w[3],t:'Dano '+w[4]+', crítico '+w[5]+(w[6]?', alcance '+w[6]:'')+', tipo '+w[7]+'. Preço '+w[3]+'.'+(JWN[w[0]]?' '+JWN[w[0]]:'')})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;const kk=wKx(w),W={id:jUid(),n:w[0],dn:w[4].split('/')[0],cr:w[5].split('/')[0],ty:w[7],k:kk,at:!wMel(kk)?'des':'for',o:0};
  if(wMel(kk)&&wAc(W,kk)&&jTn(c,'Acuidade com Arma')&&R.m.des>R.m.for)W.at='des';if(/^(Katana|Wakizashi|Tanto|Nodachi)$/.test(w[0]))W.op=1;
  const sab=n=>jTn(c,n)>0,cat=w[1],lw=w[0]==='Katana'&&sab('Lâmina de Lin-Wu'),sm=lvOf(c,'samurai')&&/^(Katana|Wakizashi)$/.test(w[0]);
  if(c.v>1&&!lw&&!sm&&((cat==='Simples'&&!sab('Usar Armas Simples'))||(cat==='Marcial'&&!sab('Usar Armas Marciais')&&!(sab("Bênção de Dai'Gun")&&sab('Usar Armas Simples')))||(cat==='Exótica'&&!jTe(c,'Usar Arma Exótica').includes(w[0])&&!(sab("Bênção de Dai'Gun")&&sab('Usar Armas Marciais')))))W.st=1;
  if(lvOf(c,'kensei')&&!c.wp.some(x=>x.el))W.el=1;c.wp.push(W);if(W.st)JO['w'+W.id]=1;save();jPkClose();jRender();toast(w[0]+(W.st?' adicionada com −4: você ainda não sabe usar esta arma':' adicionada'))}});return}
 if(a==='condadd'){jPk({t:'Condições',items:COND.map(n=>({n,t:JCD[n].t+'.',dis:n!=='Nível negativo'&&c.cond.includes(n)?'Já tem':''})),on:k=>{if(k==='Nível negativo'){c.cond.push(k);c.r.pv=R.cur.pv-2;c.r.pm=Math.max(0,R.cur.pm-2)}else if(!c.cond.includes(k))c.cond.push(k);save();jPkClose();jRender();if(k==='Nível negativo')toast('−2 PV e −2 PM')}});return}
 if(a==='cdl'){c.cond.splice(+d.i,1);save();jRender();return}
 if(a==='juadd'){const cats=GR.map(g=>GRN[g]);const okCh=AK.filter(k=>R.ch[k]);
  jPk({t:'Aprender jutsu',cats,note:okCh.length?'Seus chacras abertos: '+okCh.map(k=>CHN[k]+' até '+CHG[R.ch[k]].toLowerCase()).join(', ')+'. Os que você já pode executar aparecem primeiro.':'Nenhum chacra aberto ainda. Você pode anotar jutsus mesmo assim.',
   items:D().jut.map(j=>({k:j.n,n:j.n,c:GRN[j.g],r:CHN[j.ch]+' · '+GRC[j.g]+' PM'+(jutOk(c,R,j)?'':' · chacra fechado'),html:jutHtml(j),dis:c.ju.includes(j.n)?'Já tem':'',o:jutOk(c,R,j)?0:1})).sort((x,y)=>x.o-y.o),
   on:(k,b)=>{if(!c.ju.includes(k))c.ju.push(k);save();b.disabled=true;b.textContent='Aprendido';const it=JPK.items.find(x=>x.k===k);if(it)it.dis='Já tem';toast('Jutsu aprendido')}});return}
 if(a==='judel'){e.preventDefault();c.ju=c.ju.filter(x=>x!==d.n);save();jRender();return}
 if(a==='cast'){const j=D().J[d.n];if(!j)return;castOpen(c,j);return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();jRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();jRender();return}
 if(a==='taladd'){c.tal.push({n:'',t:''});save();jRender();return}
 if(a==='taldel'){e.preventDefault();c.tal.splice(+d.i,1);save();jRender();return}
 if(a==='featadd'){const rep=['Vitalidade','Poder Mágico','Abrir Chacra','Chacra Mediano','Chacra Avançado','Chacra Sublime','Chacra Lendário','Conhecimento de Jutsus','Dominar Jutsu','Foco em Arma','Foco em Armadura','Especialização em Armadura','Foco em Perícia','Perícia Aprimorada','Treino em Perícia','Usar Arma Exótica','Fortitude Maior','Reflexos Rápidos','Vontade de Ferro','Arma Implantada','Infinita Munição','Cura Elemental Adicional','Resistência Aberrante','Liderança','Terreno Familiar','Rapidez de Recarga'];
  jPk({t:'Talentos',items:D().tal.map(f=>({k:f.n,n:f.n,c:f.c,r:[f.rq?'Pré-req.: '+f.rq:'',f.pm?f.pm+' PM':''].filter(Boolean).join(' · '),t:f.t,dis:c.tal.some(x=>x.n===f.n)&&!rep.includes(f.n)?'Já tem':''})),on:k=>{c.tal.push({n:k});save();jPkClose();jRender();const T=D().T[k];toast(k+' adicionado'+(/^Devoto/.test(k)?'. Chacra do Espírito aberto':T&&T.fx==='chacra'?'. Marque o chacra na aba Jutsus':JCH[k]?'. Faça a escolha dele na lista':''))}});return}
}
document.addEventListener('click',jClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='ij')return;if(e.key==='Escape'&&JPK){jPkClose();if(jc)jRender();return}if(e.key==='Enter'&&e.target&&e.target.id==='jlq'){e.preventDefault();JL.q=e.target.value.trim();jRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.jk;if(!p||!jc||SYS!=='ij')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.jn)v=v===''?0:n0(v);jSet(jc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='ij')return;
 if(t.id==='jlch'){JL.ch=t.value;jRender();return}if(t.id==='jlg'){JL.g=t.value;jRender();return}if(t.id==='jlcat'){JL.cat=t.value;jRender();return}
 const p=t.dataset&&t.dataset.jk;if(!p||!jc)return;
 if(t.type==='checkbox'){jSet(jc,p,t.checked?1:0);const m=/^wp\.(\d+)\.el$/.exec(p);if(m&&t.checked&&lvOf(jc,'kensei'))jc.wp.forEach((w,i)=>{if(i!==+m[1])w.el=0});save();jRender();return}
 if(t.tagName==='SELECT'){let v=t.value;if(p==='esc')v=+v;jSet(jc,p,v);if(p==='raca'){jc.rb=['',''];if(jc.v>1)jRacT(jc)}if(p==='cls.0.id'&&jc.v>1)jClsT(jc);
  const m=/^wp\.(\d+)\.k$/.exec(p);if(m){const w=jc.wp[+m[1]];if(!wMel(v))w.at='des';w.dist=wMel(v)?0:1}save();jRender();return}
 if(t.dataset.jn||t.dataset.kg){save();jRender()}});
// notas de armas na lista
const JWN={"Kakko'dai":'Enquanto usa, −1 na CA.','Granada':'Atinge todos a até 3 m; Reflexos (CD igual ao ataque) reduz à metade.','Katana':'Sempre obra-prima. Vale para Acuidade com Arma.','Wakizashi':'Sempre obra-prima.','Tanto':'Sempre obra-prima.','Nodachi':'Sempre obra-prima.','Kusari-gama':'Vale para Acuidade com Arma.'};
if(window.FCEF)FCEF.reg('ij',{cur:()=>jc,draw:()=>{if(jc)jRender()},pm:'PM',uni:1,av:c=>jCalc(c).cur.pm,pay:(c,n)=>jPay(c,n)>=0,
 keys:[['a','Ataque','em ataques'],['d','Dano','no dano'],['ca','CA','na CA'],['sv','Resistências','em todas as resistências'],['pk','Perícias','em perícias'],['rd','Redução de dano','de redução de dano'],['ds','Deslocamento','m de deslocamento']],
 hid:[['am','','em ataques corpo a corpo'],['dm','','no dano corpo a corpo'],['fort','','em Fortitude'],['ref','','em Reflexos'],['von','','em Vontade'],['re','','de resistência a energia'],['mg','','na margem de ameaça'],['mu','','no multiplicador de crítico'],['mgd','','na margem das armas à distância'],['pen','','de penalidade de armadura'],['cur','','PV no começo do turno'],['ud','','categoria no dano desarmado'],['tam','','de tamanho'],...AK7.map(k=>['at.'+k,'','em '+AN[k]]),...['Acrobacia','Atletismo','Ladinagem'].map(n=>['p.'+n,'','em '+n])],
 gone:(c,x)=>{if(x.tp)c.r.tpv=Math.max(0,nn(c.r.tpv)-x.tp)},
 // começo da vez: cura acelerada, o que cai no Momento de Tormenta, auras e condições que pedem rolagem
 turn:c=>{const L=[],R=jCalc(c),cu=FCEF.sum(c,'cur');if(cu>0&&R.cur.pv<R.pvMax&&R.cur.pv>R.dead){const n=Math.min(R.pvMax,R.cur.pv+cu);L.push('Cura acelerada: +'+(n-R.cur.pv)+' PV');c.r.pv=n}
  c.ef.forEach(x=>{if(x.tor){const t=torR();L.push('Momento de Tormenta (rolou '+t.tot+'): '+t.sub+', '+t.dmg.tot+' de '+t.dmg.t.toLowerCase()+'. '+t.note+'.')}if(x.tic){const z=xEx(x.tic[0]);L.push(x.n+': '+z.tot+' de dano de '+x.tic[1]+' em '+x.tic[2]+' ('+x.tic[0]+')')}});
  if(c.cond.includes('Sangrando'))L.push('Sangrando: teste de Constituição CD 15 ou perca 1d4 PV.');
  if(c.cond.includes('Confuso')){const n=jRnd(6);L.push('Confuso (rolou '+n+'): '+(n===1?'anda sem rumo':n<4?'não age':n<6?'ataca a criatura mais próxima':'age normalmente')+'.')}
  return L.length?L:null}});
window.ijSum=c=>{c=jFix(c);let R=null;try{if(JD)R=jCalc(c)}catch(e){}const k=c._c||{};const pvM=R?R.pvMax:k.pvMax||0,pmM=R?R.pmMax:k.pmMax||0;
 const pv=c.r.pv==null?pvM:n0(c.r.pv),pm=c.r.pm==null?pmM:n0(c.r.pm);
 return {sis:'ij',n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[pv,pvM,c.r.tpv||0],pm:[pm,pmM,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Fort',sg(R?R.fort:k.fort||0)],['Ref',sg(R?R.ref:k.ref||0)],['Von',sg(R?R.von:k.von||0)],['Honra',String(R?R.a.hon:k.hon??10)],['Desl',String(R?R.desl:k.desl||9)+' m']]}};
window.ijRefresh=()=>{if(jc)jRender()};
window.ijPC={id:'ij',key:'fc_pcdock_ij',on:()=>typeof SYS!=='undefined'&&SYS==='ij'&&!!jc&&!JL.solo&&!!JD,tabs:()=>JTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>jc?jBody(k,jc,jCalc(jc)):''};
(()=>{const s=document.createElement('style');s.textContent='.jdx{background:none;border:0;border-bottom:1.5px dotted var(--red);color:var(--red);font:inherit;font-weight:700;padding:0 1px;cursor:pointer}';document.head.append(s)})();
window.ijHome=ijHome;window.ijBack=ijBack;window.ijSheetOpen=()=>!!jc||JL.solo;window.ijReset=()=>{jc=null;JL.solo=false;jPkClose();document.documentElement.classList.remove('ij');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.ijCur=()=>jc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).ij={cur:()=>typeof SYS!=='undefined'&&SYS==='ij'?jc:null,lv:c=>(c.cls||[]).reduce((s,x)=>s+n0(x.nv),0),render:()=>jRender(),atr:()=>AK.map(k=>[k,AN[k]]),
 mk:h=>({n:h.n,dn:h.dano||'1d6',cr:h.cr||'x2',ty:h.tdano||'',k:h.ka||'u',at:h.at||(h.ka==='a'||h.ka==='t'?'des':'for'),o:n0(h.batk),dmo:n0(h.bdan)}),
 row:h=>[h.n,{leve:'Leve',media:'Média',pesada:'Pesada'}[h.pt]||'Leve',0,n0(h.def),String(h.dmx??'').trim()===''?99:n0(h.dmx),-Math.abs(n0(h.pen))]};
window.ijView=(cp,keep)=>{jc=jFix(cp);if(!keep)JT='geral';JARM='';JL.solo=false;jRender()};
window.IJDBG={get c(){return jc},calc:c=>jCalc(c||jc),fix:jFix,load:jLoad,get D(){return JD}};
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.ijHud=c=>{if(!JD)return null;const R=jCalc(c),ok=()=>{save();jRender()},b=(l,k,v,m,t,p,r=p.slice(4))=>({l,k,v,m,t,ng:r==='pv',set:n=>{c.r[r]=n>=m?null:cl(n,r==='pv'?-m*2:0,m);ok()},sm:n=>{if(v>=m)c.r[r]=null;ficMx(n,()=>jCalc(c)[r+'Max'],c.x,r);ok()},tp:r==='pv'&&(n=>{c.r.tpv=n;ok()}),dn:n=>`data-jx="st" data-p="${p}" data-d="-${n}"`,up:n=>`data-jx="st" data-p="${p}" data-d="${n}"`});
 return {al:R.cur.pv>0?'':R.cur.pv<=R.dead?'Morto':R.depe?'De pé, perto da morte':'Inconsciente e sangrando',at:AK7.map(a=>[AB[a],a==='hon'?R.a[a]:sg(R.m[a]),a==='hon'?'':R.a[a],AN[a],a==='hon'?'':jRoll(R.m[a],'Teste de '+AN[a])]),
 rs:[b('Vida','pv',R.cur.pv,R.pvMax,c.r.tpv,'res.pv'),b('Magia','pm',R.cur.pm,R.pmMax,0,'res.pm')],
 st:[['CA',R.ca],['Iniciativa',sg(R.ini),jRoll(R.ini,'Iniciativa')],['Desloc.',String(R.desl).replace('.',',')+' m'],['Fortitude',sg(R.fort),jRoll(R.fort,'Fortitude')],['Reflexos',sg(R.ref),jRoll(R.ref,'Reflexos')],['Vontade',sg(R.von),jRoll(R.von,'Vontade')]]}};
})();
// ===== Império de Jade (fim) =====
;FCM.ok('ij');
