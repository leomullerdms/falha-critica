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
const ARM=n=>JD?(JD.arm.find(a=>a[0]===n)||JD.arm[0]):['Sem armadura','',0,0,99,0];
const esc1=(e,lv)=>{if(!e)return '';let v='';Object.keys(e).map(Number).sort((a,b)=>a-b).forEach(l=>{if(lv>=l)v=e[l]});return v};
const dice=s=>{const m=String(s||'').replace(/\s/g,'').match(/\d*d\d+(?:[+-]\d+)?/i);return m?m[0]:''};
// ---------- ficha ----------
const jNovo=()=>({id:jUid(),sis:'ij',v:1,nome:'',jogador:'',campanha:'',raca:'hum',rb:['',''],cls:[{id:'samurai',nv:1}],a:{for:10,des:10,con:10,int:10,sab:10,car:10,hon:10}});
const jFix=c=>{c.sis='ij';
 ['nome','jogador','campanha','xp','fam','dai','notas','apar','hist','idi','arm'].forEach(k=>{c[k]??=''});if(!c.arm)c.arm='Sem armadura';
 if(!Array.isArray(c.rb))c.rb=['',''];
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'samurai',nv:1}];c.cls=c.cls.filter(x=>x&&x.id);if(!c.cls.length)c.cls=[{id:'samurai',nv:1}];c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,20)});
 c.a??={};AK7.forEach(k=>{c.a[k]=cl(n0(c.a[k]??10)||10,1,c.semlim?99:40)});
 c.hd=n0(c.hd);c.pk??={};c.ch??={};AK.forEach(k=>{c.ch[k]=cl(n0(c.ch[k]),0,5)});
 c.x??={};['pv','pm','ca','fort','ref','von','desl','atq','cd','lim'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};c.r.pv??=null;c.r.pm??=null;c.r.tpv=nn(c.r.tpv);
 c.esc=cl(n0(c.esc),0,2);
 if(!Array.isArray(c.wp))c.wp=[{id:jUid(),n:'Ataque desarmado',dn:'1d3',cr:'x2',ty:'E',at:'for',o:0,dmo:0}];
 if(!Array.isArray(c.ju))c.ju=[];if(!Array.isArray(c.tal))c.tal=[];if(!Array.isArray(c.cond))c.cond=[];if(!Array.isArray(c.inv))c.inv=[];
 c.mo??={};['o','p'].forEach(k=>{c.mo[k]=nn(c.mo[k])});c.rf=c.rf?1:0;c.salv=c.salv?1:0;c.us??={};
 return c};
const lvOf=(c,id)=>{const x=c.cls.find(k=>k.id===id);return x?x.nv:0};
const tot=c=>c.cls.reduce((s,x)=>s+x.nv,0);
const tCount=(c,n)=>c.tal.filter(t=>t.n===n).length;
const tFx=c=>{const L=[];c.tal.forEach(t=>{const T=JD&&JD.T[t.n];if(T&&T.fx)T.fx.split(',').forEach(f=>L.push(f.trim()))});return L};
const honFx=h=>h>=22?'Digníssimo':h>=16?'Honrado':h>=10?'Honesto':h>=6?'Desonrado':h>=1?'Sórdido':'Desumano';
// grau automático de chacra dado por raça e classe
const autoCh=c=>{const A={};AK.forEach(k=>A[k]=0);const up=(k,g)=>{A[k]=Math.max(A[k],g)};const gl=l=>l>=15?5:l>=10?4:l>=6?3:l>=3?2:1;
 if(c.raca==='hanyo')up('car',1);
 const sh=lvOf(c,'shinkan'),su=lvOf(c,'shugenja'),wu=lvOf(c,'wujen');
 if(sh)up('sab',gl(sh));if(su)up('sab',gl(su));if(wu)up('int',gl(wu));if(lvOf(c,'samurai'))up('sab',1);
 return A};
function jCalc(c){const R={},S=RAC(c.raca),fx=tFx(c);
 R.nv=Math.min(20,tot(c));R.half=Math.floor(R.nv/2);
 const C0=CLS(c.cls[0].id);
 R.rb={};AK7.forEach(k=>R.rb[k]=0);
 if(S){Object.entries(S.a||{}).forEach(([k,v])=>R.rb[k]+=v);if(S.esc){[...new Set(c.rb.filter(k=>AK.includes(k)))].slice(0,2).forEach(k=>R.rb[k]+=2)}R.rb.hon+=S.hon||0}
 if(C0)R.rb.hon+=C0.hon||0;
 R.a={};AK.forEach(k=>R.a[k]=Math.max(1,c.a[k]+R.rb[k]));
 R.honB=c.a.hon+R.rb.hon;R.a.hon=Math.max(0,R.honB+c.hd);
 R.m={};AK7.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m;
 R.pts=AK7.reduce((s,k)=>s+(PB[c.a[k]]??(c.a[k]>18?14+(c.a[k]-18)*3:-2)),0);
 // chacras
 const au=autoCh(c);R.ch={};R.chAuto=au;AK.forEach(k=>R.ch[k]=Math.max(au[k],c.ch[k]));
 R.chMod=AK.reduce((s,k)=>s+(R.ch[k]?Math.max(0,M[k]):0),0);
 // PV
 let pv=0,first=true;c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=0;i<x.nv;i++){pv+=(first?K.pv[0]:K.pv[1])+M.con;first=false}});
 pv+=fx.filter(f=>f==='pv:nv').length*R.nv;
 R.pvMax=Math.max(1,pv+c.x.pv);
 // PM
 let pm=0;first=true;c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=0;i<x.nv;i++){pm+=first?K.pm[0]:K.pm[1];first=false}});
 R.pmb=[];c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.hab.forEach(h=>{if(h.pmb&&h.lv[0]<=x.nv){const v=h.pmb==='sabhon'?Math.max(M.sab,M.hon):M[h.pmb];R.pmb.push([h.n,Math.max(0,v)])}})});
 pm+=R.chMod+R.pmb.reduce((s,x)=>s+x[1],0);
 pm+=fx.filter(f=>f==='pm:nv2').length*Math.floor(R.nv/2)+fx.filter(f=>f==='pm:1').length;
 R.pmMax=Math.max(0,pm+c.x.pm);
 R.lim=R.nv+R.chMod+c.x.lim;
 R.cur={pv:c.r.pv==null?R.pvMax:cl(n0(c.r.pv),-Math.floor(R.pvMax/2)-(lvOf(c,'bushi')>=16?R.pvMax:0),R.pvMax),pm:c.r.pm==null?R.pmMax:cl(n0(c.r.pm),0,R.pmMax)};
 // BBA
 R.bba=c.cls.reduce((s,x)=>{const K=CLS(x.id);if(!K)return s;return s+(K.bba==='f'?x.nv:K.bba==='t'?Math.floor(3*x.nv/4):Math.floor(x.nv/2))},0);
 // armadura
 const A=ARM(c.arm);R.arm=A;const noArm=!A[1];
 const escB=c.esc===2?2:c.esc===1?1:0,escP=c.esc===2?-2:c.esc===1?-1:0;R.pen=A[5]+escP;
 R.ca5=[];const cab=(n,v)=>{if(v)R.ca5.push([n,v])};
 cab('Metade do nível',R.half);cab('Destreza',Math.min(M.des,A[4]));cab(A[0],A[3]);cab('Escudo',escB);
 if(S&&S.ca)cab('Tamanho Pequeno',S.ca);
 const mo=lvOf(c,'monge'),ni=lvOf(c,'ninja'),sh=lvOf(c,'shugenja');
 R.refx=0;
 if(mo&&noArm&&!c.esc){const v=Math.max(1,M.sab)+Math.floor(mo/5);cab('Sexto sentido',v);R.refx+=v}
 if(ni&&noArm&&!c.esc){const v=Math.max(1,M.int)+Math.floor(ni/5);cab('Esquiva engenhosa',v);R.refx+=v}
 if(sh){const v=Math.max(0,M.hon)+Math.floor(sh/5);cab('Defesa da honra',v);R.refx+=v}
 fx.forEach(f=>{if(f==='ca:1')cab('Talento',1);if(f==='ca:con'&&noArm)cab('Casca Grossa',Math.max(0,M.con));if(f==='ca:torm'){const n=c.tal.filter(t=>JD.T[t.n]&&JD.T[t.n].c==='Tormenta').length-1;cab('Carapaça',1+Math.floor(Math.max(0,n)/2))}});
 cab('Outros',c.x.ca);
 R.ca=10+R.ca5.reduce((s,x)=>s+x[1],0);
 // resistências
 const sv=k=>fx.filter(f=>f===k+':2').length*2+fx.filter(f=>f===k+':1').length;
 const rs=(S&&S.sv)||0;
 R.fort=R.half+M.con+rs+sv('fort')+c.x.fort;R.ref=R.half+M.des+rs+sv('ref')+R.refx+c.x.ref;R.von=R.half+M.sab+rs+sv('von')+c.x.von;
 // perícias
 R.trMax=(C0?C0.per:2)+M.int+(c.raca==='hum'?2:0);R.trN=0;
 const csk=new Set();c.cls.forEach(x=>{const K=CLS(x.id);if(K)K.sk.forEach(s=>csk.add(s))});R.csk=csk;
 const pt={};fx.forEach(f=>{const m=f.match(/^per:(.+):(\d+)$/);if(m)pt[m[1]]=(pt[m[1]]||0)+ +m[2]});
 R.sk={};JD.per.forEach(([n,a,so,ap])=>{const s=c.pk[n]||{};const t=!!s.t;if(t)R.trN++;let at=a;if(c.raca==='henge'&&n==='Atletismo')at='des';if(c.raca==='kaijin'&&n==='Intimidação')at='for';
  let b=(t?R.nv+3:R.half)+M[at]+n0(s.o)+(S&&S.per&&S.per[n]||0)+(pt[n]||0)+(ap?R.pen:0);
  if(mo>=4&&noArm&&(n==='Acrobacia'||n==='Atletismo'))b+=5*Math.min(4,1+Math.floor((mo-4)/5));
  if(ni&&(n==='Acrobacia'||n==='Furtividade'))b+=ni>=14?15:ni>=7?10:5;
  const ok=t||!so||(c.raca==='vanara'&&n==='Conhecimento')||(lvOf(c,'yakuza')&&n==='Conhecimento');
  R.sk[n]={a:at,t,b,ok,cs:csk.has(n)}});
 // deslocamento
 let ds=9;if(A[1]==='Média'||A[1]==='Pesada')ds-=3;
 if(lvOf(c,'bushi')>=2)ds+=3;if(mo>=3&&noArm&&!c.esc)ds+=3*Math.floor(mo/3);if(ni)ds+=ni>=14?9:ni>=7?6:3;
 ds+=fx.filter(f=>f==='desl:3').length*3+c.x.desl;R.desl=Math.max(0,ds);
 R.atkB=(S&&S.atk)||0;
 R.ini=R.sk['Iniciativa'].b;
 R.xpNext=R.nv<20?JD.xp[R.nv]:null;
 R.cdx=c.x.cd;
 c._c={pvMax:R.pvMax,pmMax:R.pmMax,ca:R.ca,ini:R.ini,hon:R.a.hon,rn:S?S.n:'',cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),nv:R.nv,fort:R.fort,ref:R.ref,von:R.von,desl:R.desl};
 return R}
// custo de um jutsu para esta ficha
const jutCost=(c,R,j)=>{let v=GRC[j.g]||1;const ni=lvOf(c,'ninja');if(ni>=10&&/ninja/i.test(j.ds||''))v-=ni>=17?3:1;
 if(lvOf(c,'shugenja')>=20)v-=Math.max(R.m.sab,R.m.hon,0);if(c.raca==='hanyo'&&c.salv)v-=1;return Math.max(c.raca==='hanyo'&&c.salv?0:1,v)};
// Bênçãos da Família Celestial: +2 na CD dos jutsus do atributo ou do descritor
const BNC={'Bênção de Doragami':j=>j.ch==='int','Bênção de Mizuha':j=>j.ch==='car','Bênção de Shunka\'Shuuto':j=>j.ch==='sab','Bênção de Wang-Ho':j=>j.ch==='des','Bênção de Hinotori':j=>/fogo/i.test(j.ds||''),'Bênção de Leen':j=>/trevas/i.test(j.ds||'')};
const jCdB=(c,j)=>Object.keys(BNC).reduce((s,n)=>s+(c.tal.some(t=>t.n===n)&&BNC[n](j)?2:0),0);
const jutOk=(c,R,j)=>{const g=GR.indexOf(j.g)+1;if(R.ch[j.ch]>=g)return true;if(lvOf(c,'ninja')>=3&&/ninja/i.test(j.ds||''))return true;
 if(lvOf(c,'kensei')>=7&&/Dai.Gun/.test(j.n))return true;if(lvOf(c,'monge')>=7&&/Integridade Corporal/i.test(j.n))return true;if(lvOf(c,'samurai')>=7&&/Face Horripilante/i.test(j.n))return true;if(/Lin-Wu/.test(j.n)&&tCount(c,'Devoto de Lin-Wu')+(lvOf(c,'samurai')?1:0)&&R.ch.sab>=g)return true;return false};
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
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(JPK)jPkDraw();return}
 $('#app').innerHTML=jBody(JT,c,R);
 window.scrollTo(0,y);if(JPK)jPkDraw()}
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
function jGeral(c,R){const d=D(),S=RAC(c.raca);let h=window.mesaRow?mesaRow(c):'';
 const clsRows=c.cls.map((x,i)=>{const K=CLS(x.id);return `<div class="zcl"><div>${jSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${jStep('cls.'+i,x.nv,{dn:x.nv<=1,up:R.nv>=20,lb:'Nível de '+(K?K.n:'')})}${i>0?`<button type="button" class="fsx" data-jx="cdel" data-i="${i}" aria-label="Tirar classe">✕</button>`:''}</div>`}).join('');
 h+=jBox('Personagem',`${jIn('Nome','nome',c.nome)}<div class="g2">${jIn('Jogador','jogador',c.jogador)}${jIn('Família / clã','fam',c.fam,{ph:'Ex.: Família Tomoe'})}</div>
  <div><label>Raça</label>${jSel('raca',c.raca,d.rac.map(r=>[r.id,r.n]),'Raça')}</div>
  ${S&&S.esc?`<div class="g2">${[0,1].map(i=>`<div><label>+2 em</label>${jSel('rb.'+i,c.rb[i],[['','— escolha —'],...AK.map(k=>[k,AN[k],c.rb[1-i]===k])],'+2 em')}</div>`).join('')}</div>`:''}
  <label style="margin-top:8px">Classe e nível</label>${clsRows}
  ${R.nv<20?`<button type="button" class="btn" data-jx="cadd" style="margin-top:6px">+ Multiclasse</button>`:''}
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>BBA ${sg(R.bba)}</small></div><div class="g2" style="flex:1;margin-left:12px">${jIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo</label><input value="${R.xpNext==null?'Máximo':R.xpNext.toLocaleString('pt-BR')+' XP'}" readonly tabindex="-1"></div></div></div>
  ${n0(c.xp)>=(R.xpNext||1e9)?`<p class="ytip"><b>Você já tem XP para o ${ord(R.nv+1)} nível.</b> Suba o nível da classe acima.</p>`:''}`);
 h+=jBox('Habilidades',`${slimSw?slimSw(c.semlim,'data-jx="slim"'):''}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${jRoll(R.m[k],'Teste de '+AN[k])} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]} ${R.a[k]}</b>${jStep('a.'+k,c.a[k],{dn:c.a[k]<=1,lb:AN[k]})}${R.rb[k]?`<small class="zrb">${sg(R.rb[k])} da raça</small>`:''}</div>`).join('')}</div>
  <p class="ytip">Compra por pontos: ${R.pts} de 24 gastos (8 custa −2, 10 custa 0, 14 custa 4, 16 custa 8, 18 custa 14). Ou role 4d6 sete vezes e descarte o menor dado. A cada nível você ganha +1 numa habilidade ou um talento.</p>`);
 const hf=honFx(R.a.hon);
 h+=jBox('Honra',`<div class="jhon"><button type="button" class="jhonv" ${jRoll(R.m.hon,'Teste de Honra')}><b>${R.a.hon}</b><small>${sg(R.m.hon)}</small></button><div><b class="jhonf">${hf}</b><small>Base ${c.a.hon}${R.rb.hon?' '+sg(R.rb.hon)+' raça e classe':''}${c.hd?' '+sg(c.hd)+' na campanha':''}</small>
  <div class="jhonr"><div><label>Base</label>${jStep('a.hon',c.a.hon,{dn:c.a.hon<=1,lb:'Honra base'})}</div><div><label>Ganho ou perda</label>${jStep('hd',c.hd,{lb:'Honra ganha ou perdida'})}</div></div></div></div>
  <div class="jviol"><span>Violação:</span>${[['l','Leve','1'],['m','Moderada','1d3'],['s','Severa','1d4+1'],['e','Extrema','2d4']].map(([k,l,dd])=>`<button type="button" class="btn" data-jx="viol" data-k="${k}" data-d="${dd}">${l} <small>−${dd}</small></button>`).join('')}</div>
  <div class="zres"><div><b>Reserva de força</b><small>+${2*Math.max(0,R.m.hon)} em um teste (dobro do mod. de Honra), ${lvOf(c,'samurai')>=14&&R.a.hon>=16?'uma vez por cena':'uma vez por sessão'}</small></div><div class="zresr"><button type="button" class="zpip${c.rf?'':' on'}" data-jx="rf" aria-label="Reserva de força"${R.m.hon<=0?' disabled':''}></button></div></div>
  ${(lvOf(c,'samurai')||lvOf(c,'shugenja'))&&R.a.hon<16?`<p class="ytip jwarn">Com Honra abaixo de 16, as habilidades de ${lvOf(c,'samurai')?'samurai':'shugenja'} não funcionam.</p>`:''}`);
 h+=fcEfeitosH(c,'data-jk');
 return h}
const COND=['Abalado','Agarrado','Alquebrado','Apavorado','Atordoado','Caído','Cego','Confuso','Desprevenido','Enjoado','Enredado','Exausto','Fascinado','Fatigado','Flanqueado','Inconsciente','Indefeso','Lento','Paralisado','Pasmo','Sangrando','Surdo','Surpreendido'];
function jPer(c,R){
 return jBox('Perícias',`<p class="ytip">Toque no valor para rolar. T = treinada (nível + 3); sem treino você soma metade do nível. Treinadas: <b>${R.trN} de ${R.trMax}</b> (${CLS(c.cls[0].id)?CLS(c.cls[0].id).per:2} da classe + Int${c.raca==='hum'?' + 2 de humano':''}). Em negrito, perícias da sua classe.${R.pen?' Penalidade de armadura '+R.pen+' já descontada onde vale.':''}</p>`+
  D().per.map(([n,a,so,ap])=>{const s=R.sk[n];return `<div class="ysk"><button type="button" class="ysv2" ${s.ok?jRoll(s.b,n):'disabled'}>${s.ok?sg(s.b):'—'}</button><span class="ysn">${s.cs?'<b>':''}${esc(n)}${s.cs?'</b>':''}<small>${AB[s.a]}${so?' · só treinada':''}${ap?' · armadura':''}</small></span><span class="ytg"><button type="button" class="ftg${s.t?' on':''}" data-jx="tr" data-n="${esc(n)}" aria-pressed="${s.t}" aria-label="Treinado em ${esc(n)}">T</button></span><input class="jsko" data-jk="pk.${esc(n)}.o" data-jn="1" type="number" inputmode="numeric" value="${(c.pk[n]||{}).o||''}" placeholder="+0" aria-label="Bônus extra em ${esc(n)}"></div>`}).join(''))}
const critOf=s=>{const t=String(s||'');const m=t.match(/^(\d+)/),x=t.match(/x\s*(\d)/);return {mg:m?+m[1]:20,mu:x?+x[1]:2}};
const ancB=c=>{const s=lvOf(c,'samurai');return s?Math.min(10,Math.floor((s+1)/2)):0};
// talentos de arma que somam sozinhos. "Arma eleita" marca a arma de Foco em Arma, Especialização, Acerto Crítico Aprimorado e Mestre em Arma
const WTAL=['Foco em Arma','Especialização em Arma','Acerto Crítico Aprimorado','Mestre em Arma'];
const jTn=(c,n)=>c.tal.filter(t=>t.n===n).length;
const jTorN=c=>c.tal.filter(t=>JD&&JD.T[t.n]&&JD.T[t.n].c==='Tormenta').length;
const jNat=w=>/desarmad|mordida|garra|chifre|cauda|natural|pancada/i.test(w.n||'');
function wTal(c,w){const o={a:0,d:0,mg:0,mu:0,n:[]},h=n=>jTn(c,n)>0,tor=jTorN(c),tb=1+Math.floor(Math.max(0,tor-1)/2);
 if(w.el){if(h('Foco em Arma')){const v=h('Foco em Arma Aprimorado')?2:1;o.a+=v;o.n.push('Foco em Arma +'+v)}
  if(h('Especialização em Arma')){const v=h('Especialização em Arma Aprimorada')?4:2;o.d+=v;o.n.push('Especialização +'+v+' dano')}
  if(h('Acerto Crítico Aprimorado')){o.mg+=2;o.n.push('Acerto Crítico Aprimorado: margem +2')}
  if(h('Mestre em Arma')){o.a++;o.d++;o.mg++;o.mu++;o.n.push('Mestre em Arma: +1 ataque, dano, margem e multiplicador')}}
 if(w.dist&&h('Mira Mortal')){o.mg++;o.n.push('Mira Mortal: margem +1')}
 if(!w.dist&&h('Visco Rubro')){o.a+=tb;o.n.push('Visco Rubro +'+tb)}
 if(!w.dist&&jNat(w)&&h('Golpes da Tempestade')){o.d+=tb;o.n.push('Golpes da Tempestade +'+tb+' dano')}
 return o}
function wAtk(c,R,w){const at=w.at==='des'?'des':'for';const T=wTal(c,w);const b=R.bba+R.m[at]+R.atkB+n0(w.o)+c.x.atq+T.a;const dmb=(w.at==='des'&&!w.dist?0:w.dist?0:R.m.for)+n0(w.dmo)+T.d;return {b,dmb,T}}
function jCom(c,R){let h='';
 const pvLow=R.cur.pv<=0;
 h+=jBox('Recursos',`<div class="rres"><div><label>Pontos de Vida <b>máx ${R.pvMax}</b></label>${jStep('res.pv',R.cur.pv,{up:R.cur.pv>=R.pvMax,lb:'Pontos de Vida'})}${bar(R.cur.pv,R.pvMax,'pv')}<div class="ftmp"><span>Temporários</span>${jStep('tpv',c.r.tpv,{dn:c.r.tpv<=0,lb:'PV temporários'})}</div></div>
  <div><label>Pontos de Magia <b>máx ${R.pmMax}</b></label>${jStep('res.pm',R.cur.pm,{dn:R.cur.pm<=0,up:R.cur.pm>=R.pmMax,lb:'Pontos de Magia'})}${bar(R.cur.pm,R.pmMax,'pm')}<div class="ftmp"><span>Limite de PM</span><b class="jlim">${R.lim}</b></div></div></div>
  ${pvLow?`<p class="ytip jwarn">${R.cur.pv<=-Math.floor(R.pvMax/2)?'Morto: os PV chegaram a menos da metade do total.':'Inconsciente e sangrando. Morre com '+(-Math.floor(R.pvMax/2))+' PV.'}</p>`:''}
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-jx="dano">Sofrer dano</button><button type="button" class="btn" data-jx="cura">Curar</button><button type="button" class="btn" data-jx="noite">Noite de descanso</button></div>
  <details class="ytoc"><summary>Ajustes</summary><div class="g2">${jIn('PV extra','x.pv',c.x.pv,{n:1})}${jIn('PM extra','x.pm',c.x.pm,{n:1})}</div>${jIn('Limite de PM extra','x.lim',c.x.lim,{n:1})}</details>
  <p class="ytip">PV: ${CLS(c.cls[0].id)?CLS(c.cls[0].id).pv.join(' no 1º nível, ')+' por nível seguinte':''} + Con por nível. PM da classe${R.chMod?' + '+R.chMod+' dos chacras':''}${R.pmb.length?' + '+R.pmb.map(x=>x[0]+' '+x[1]).join(', '):''}. Descansar 8 horas recupera ${R.nv} PV e todos os PM.</p>`);
 h+=jBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" ${jRoll(R.ini,'Iniciativa')}><small>Iniciativa</small><b>${sg(R.ini)}</b></button>
  <button type="button" ${jRoll(R.fort,'Fortitude')}><small>Fortitude</small><b>${sg(R.fort)}</b></button>
  <button type="button" ${jRoll(R.ref,'Reflexos')}><small>Reflexos</small><b>${sg(R.ref)}</b></button>
  <button type="button" ${jRoll(R.von,'Vontade')}><small>Vontade</small><b>${sg(R.von)}</b></button>
  <div><small>Deslocamento</small><b>${R.desl} m</b></div>
  <div><small>BBA</small><b>${sg(R.bba)}</b></div>
  <div><small>Limite de PM</small><b>${R.lim}</b></div></div>
  <details class="ytoc"><summary>Ajustes</summary><div class="g4">${jIn('CA','x.ca',c.x.ca,{n:1})}${jIn('Fortitude','x.fort',c.x.fort,{n:1})}${jIn('Reflexos','x.ref',c.x.ref,{n:1})}${jIn('Vontade','x.von',c.x.von,{n:1})}</div><div class="g2">${jIn('Deslocamento','x.desl',c.x.desl,{n:1})}${jIn('Ataque','x.atq',c.x.atq,{n:1})}</div></details>`);
 const A=R.arm;
 h+=jBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${jSel('arm',c.arm,D().arm.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · +'+a[3]+(a[4]<99?' (Des máx. +'+a[4]+')':'')+(a[5]?' · pen. '+a[5]:''):'')]),'Armadura')}</div></div>
  <div style="margin-top:8px"><label>Escudo</label>${jSel('esc',c.esc,[[0,'Sem escudo'],[1,'Escudo leve (+1, pen. −1)'],[2,'Escudo pesado (+2, pen. −2)']],'Escudo')}</div>
  <div class="ykv jca">${R.ca5.map(([n,v])=>`<span><small>${esc(n)}</small><b>${sg(v)}</b></span>`).join('')}</div>
  ${D().armn[A[0]]?`<p class="ytip">${esc(D().armn[A[0]])}</p>`:''}<p class="ytip">CA = 10 + tudo acima.${A[1]==='Média'||A[1]==='Pesada'?' Esta armadura tira 3m de deslocamento.':''}${lvOf(c,'monge')||lvOf(c,'ninja')?' Sexto sentido e esquiva engenhosa só valem sem armadura e sem escudo.':''}</p>`);
 const hasWT=WTAL.some(n=>jTn(c,n));
 const wrow=(w,i)=>{const {b,dmb,T}=wAtk(c,R,w);const dm=dice(w.dn)?dice(w.dn)+(dmb?sg(dmb).replace('−','-'):''):'—';const cr0=critOf(w.cr),crE=(T.mg||T.mu||c.raca==='vanara')?((cr0.mg-T.mg-(c.raca==='vanara'?1:0))<20?(cr0.mg-T.mg-(c.raca==='vanara'?1:0))+'/':'')+'x'+(cr0.mu+T.mu):'';
  return `<div class="ywp"><div class="ywh"><input data-jk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-jx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-jx="atk" data-i="${i}">Atacar ${sg(b)}</button><span class="ywd">${esc(dm)} <small>${esc(crE||w.cr||'x2')}${w.ty?' · '+esc(w.ty):''}</small></span></div>
  <div class="g4"><div><label>Usa</label>${jSel('wp.'+i+'.at',w.at==='des'?'des':'for',[['for','Força'],['des','Destreza']],'Atributo')}</div><div><label>Dano</label><input data-jk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>Crítico</label><input data-jk="wp.${i}.cr" value="${esc(w.cr||'')}" placeholder="x2" aria-label="Crítico"></div><div><label>Bônus</label><input data-jk="wp.${i}.o" data-jn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div></div>
  <div class="g2"><div class="ywp-p">${jChk('wp.'+i+'.dist',!!w.dist,'À distância (sem For no dano)')}</div>${jIn('Bônus no dano','wp.'+i+'.dmo',w.dmo||'',{n:1,ph:'+0'})}</div>${hasWT?`<div class="ywp-p">${jChk('wp.'+i+'.el',!!w.el,'Arma eleita (talentos de arma)')}</div>`:''}${T.n.length?`<div class="mut ywpr">Já somado: ${esc(T.n.join(' · '))}</div>`:''}</div>`};
 const as=ancB(c);
 h+=jBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-jx="wadd">+ Arma da lista</button><button type="button" class="btn" data-jx="wnew">+ Ataque livre</button></div>
  <p class="ytip">Ataque = BBA ${sg(R.bba)} + Força (corpo a corpo) ou Destreza (distância ou Acuidade)${R.atkB?' + '+R.atkB+' de tamanho':''}. Crítico: “19” é margem 19-20; “x3” é o multiplicador.${as?' Espadas ancestrais: some +'+as+' no bônus de ataque e dano da katana e da wakizashi.':''}</p>`);
 // habilidades com custo
 h+=jBox('Poderes de classe',jActs(c,R));
 h+=jBox('Condições',`<div class="ychips">${c.cond.map((n,i)=>`<span class="ychip">${esc(n)}<i data-jx="cdl" data-i="${i}" aria-label="Remover ${esc(n)}">✕</i></span>`).join('')||'<span class="mut">Nenhuma condição.</span>'}</div><button type="button" class="btn" style="margin-top:8px" data-jx="condadd">+ Condição</button>`);
 return h}
// poderes de classe com custo em PM ou rolagem
function jActs(c,R){let h='';
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.hab.forEach((a,ai)=>{if(a.lv[0]>x.nv)return;if(a.pm==null&&!a.roll)return;
  const ev=esc1(a.esc,x.nv),cost=a.pm==='x'?(a.dado?'1 PM por '+a.dado+', até '+esc1(a.max,x.nv)+a.dado:a.bon?'+'+esc1(a.bon,x.nv)+' por PM':'PM variável'):a.pm?a.pm+' PM':'';
  const rl=typeof a.roll==='object'?esc1(a.roll,x.nv):a.roll||'';
  h+=`<div class="zres jact"><div><b>${esc(a.n)}</b><small>${esc([K.n,cost,ev].filter(Boolean).join(' · '))}</small></div><div class="zresr">${a.pm!=null?`<button type="button" class="btn r" data-jx="act" data-c="${K.id}" data-a="${ai}"${a.pm!=='x'&&a.pm>R.cur.pm?' disabled':''}>Usar</button>`:''}${rl&&a.pm==null?`<button type="button" class="btn" data-jx="actr" data-c="${K.id}" data-a="${ai}">Rolar ${esc(rl)}</button>`:''}</div></div>`})});
 return (h||'<p class="mut">Nenhum poder com custo neste nível.</p>')+`<p class="ytip">Usar desconta os PM sozinho. Limite de PM por uso: ${R.lim}. Você tem ${R.cur.pm} PM.</p>`}
// ---------- jutsus ----------
function jJut(c,R){const d=D();let h='';
 h+=jBox('Chacras',`<div class="jchs">${AK.map(k=>`<div class="jch${R.ch[k]?' on':''}"><small>${CHN[k]} · ${AB[k]}</small><b>${CHG[R.ch[k]]}</b>${jStep('ch.'+k,R.ch[k],{dn:R.ch[k]<=R.chAuto[k],up:R.ch[k]>=5,lb:'Chacra '+CHN[k]})}</div>`).join('')}</div>
  <p class="ytip">Cada chacra aberto soma o mod. da habilidade aos PM e ao limite (hoje +${R.chMod}). Abra com o talento Abrir Chacra e suba de grau com Chacra Mediano, Avançado, Sublime e Lendário.${R.chAuto&&AK.some(k=>R.chAuto[k])?' Abertos pela raça ou classe: '+AK.filter(k=>R.chAuto[k]).map(k=>CHN[k]+' ('+CHG[R.chAuto[k]].toLowerCase()+')').join(', ')+'.':''}</p>
  ${c.raca==='hanyo'?`<div class="ywp-p">${jChk('salv',c.salv,'Poder salvador: em perigo, jutsus custam −1 PM')}</div>`:''}<button type="button" class="btn r" data-jx="juadd" style="margin-top:10px;width:100%">+ Aprender jutsu</button>`);
 const L=c.ju.map(n=>d.J[n]).filter(Boolean);
 const card=j=>{const cost=jutCost(c,R,j),ok=jutOk(c,R,j);
  return `<div class="ytc"><div class="ytch"><span class="ytg2 jg-${j.g}">${GRN[j.g]}</span><b>${esc(j.n)}</b><button type="button" class="fsx" data-jx="judel" data-n="${esc(j.n)}" aria-label="Esquecer jutsu">✕</button></div>
   <div class="ytcm"><span><small>Chacra</small>${CHN[j.ch]}</span><span><small>Custo</small>${cost} PM</span><span><small>Execução</small>${esc(j.ex||'—')}</span><span><small>Alcance</small>${esc(j.al||'—')}</span>${j.rs?`<span><small>Resistência</small>${esc(j.rs)} CD ${GRD[j.g]+R.cdx+jCdB(c,j)}</span>`:''}${j.dm?`<span><small>${/^c:/.test(j.dm)?'Cura':'Dano'}</small>${esc(j.dm.replace(/^c:/,''))}</span>`:''}</div>
   <div class="row ytcb"><button type="button" class="btn r" data-jx="cast" data-n="${esc(j.n)}"${cost>R.cur.pm?' disabled':''}>Executar ${cost} PM</button>${ok?'':'<span class="mut jwarn2">Chacra fechado para este grau</span>'}</div>
   ${jDet('Descrição',j.t,{sub:[j.ds,j.av,j.du].filter(Boolean).join(' · '),html:jTxt(j.t)+(j.ap&&j.ap.length?'<h5 class="zh5">Aprimoramentos</h5>'+j.ap.map(a=>`<p><b>+${a.c} PM:</b> ${esc(a.t)}</p>`).join(''):'')})}</div>`};
 GR.forEach(g=>{const G=L.filter(j=>j.g===g);if(G.length)h+=jBox('Jutsus '+GRN[g].toLowerCase()+'s',G.map(card).join(''))});
 if(!L.length)h+=jBox('Seus jutsus','<p class="mut">Nenhum jutsu ainda. Abra um chacra e adicione os jutsus que você aprendeu.</p>');
 return h}
// painel de execução: aprimoramentos e talentos de aprimoramento, respeitando PM e limite
let CAST=null;
function castOpen(c,R,j){CAST={n:j.n,ap:{},tl:{}};castDraw(c,R)}
function castTot(c,R,j){let t=jutCost(c,R,j),dd=0;(j.ap||[]).forEach((a,i)=>{const q=CAST.ap[i]||0;t+=a.c*q});
 tApr(c).forEach(x=>{const q=CAST.tl[x.n]||0;t+=x.c*q});
 const qa=CAST.tl['Jutsu Acelerado']||0;if(lvOf(c,'ninja')>=11&&qa)t-=Math.min(3*qa,lvOf(c,'ninja')>=19?6:3);
 return t}
const tApr=c=>{const L=[];const seen={};c.tal.forEach(t=>{const T=JD.T[t.n];if(!T||!T.fx||seen[t.n])return;const m=T.fx.match(/^apr:(\d+)(?::(\w+))?(?::(\w+))?/);if(!m)return;seen[t.n]=1;const mx=m[2]==='9'?9:/^\d+$/.test(m[2]||'')?+m[2]:1;L.push({n:t.n,c:+m[1],mx,tag:m[2]==='max'||m[3]==='max'?'max':m[2]==='hon'?'hon':''})});return L};
function castDraw(c,R){const j=D().J[CAST.n];if(!j){CAST=null;return}const T=castTot(c,R,j);
 const lim=R.lim;
 const row=(lb,txt,k,q,mx,cst)=>`<div class="jcap"><div><b>+${cst} PM</b> ${esc(txt)}</div>${mx>1?`<div class="st clst"><button type="button" data-cx="${k}" data-d="-1"${q<=0?' disabled':''} aria-label="Menos">−</button><input value="${q}" readonly aria-label="Vezes"><button type="button" data-cx="${k}" data-d="1"${q>=mx?' disabled':''} aria-label="Mais">+</button></div>`:`<label class="fck"><input type="checkbox" data-cx="${k}" data-d="t"${q?' checked':''}> usar</label>`}</div>`;
 const base=jutCost(c,R,j);
 const ex=T-base;
 const form=`<p class="ytip">${GRN[j.g]} de ${CHN[j.ch]} · custo base ${base} PM${j.rs?' · '+esc(j.rs)+' CD '+(GRD[j.g]+R.cdx+jCdB(c,j)+(CAST.tl['Jutsu Irresistível']||0)+(CAST.tl['Jutsu Honrado']?Math.max(0,R.m.hon):0)):''}</p>
  ${(j.ap||[]).map((a,i)=>row('',a.t,'a'+i,CAST.ap[i]||0,a.r?9:1,a.c)).join('')}
  ${tApr(c).map(x=>row('',x.n+(x.tag==='max'?' (dano no máximo)':x.tag==='hon'?' (+Honra na CD)':''),'t'+x.n,CAST.tl[x.n]||0,x.mx,x.c)).join('')}
  ${!(j.ap||[]).length&&!tApr(c).length?'<p class="mut">Este jutsu não tem aprimoramentos.</p>':''}
  <div class="jctot"><span>Total <b>${T} PM</b></span><small>Você tem ${R.cur.pm} PM · limite ${lim}${T>lim?' <b class="jbad">— acima do limite</b>':''}</small></div>
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="jcok"${T>R.cur.pm||T>lim?' disabled':''}>Executar</button></div>`;
 jPk({t:j.n,items:[],form});
 const w=document.getElementById('ypk');
 w.querySelectorAll('[data-cx]').forEach(b=>b.addEventListener(b.type==='checkbox'?'change':'click',()=>{const k=b.dataset.cx;const isA=k[0]==='a',key=k.slice(1);const O=isA?CAST.ap:CAST.tl;
  if(b.dataset.d==='t')O[key]=b.checked?1:0;else O[key]=Math.max(0,(O[key]||0)+(+b.dataset.d));castDraw(c,R)}));
 const ok=document.getElementById('jcok');if(ok)ok.addEventListener('click',()=>castDo(c,j))}
function castDo(c,j){const R=jCalc(c);const T=castTot(c,R,j);if(T>R.cur.pm){toast('PM insuficientes');return}
 c.r.pm=R.cur.pm-T;save();jPkClose();jRender();
 let dm=j.dm||'';const cura=/^c:/.test(dm);dm=dm.replace(/^c:/,'');let ex=dice(dm);
 if(ex){(j.ap||[]).forEach((a,i)=>{const q=CAST.ap[i]||0;if(q&&a.d){const m=String(a.d).match(/^(\d*)d(\d+)/);const e=ex.match(/^(\d*)d(\d+)(.*)$/);if(m&&e&&m[2]===e[2])ex=((+e[1]||1)+(+m[1]||1)*q)+'d'+e[2]+(e[3]||'')}});
  if(CAST.tl['Jutsu Maximizado']){const e=ex.match(/^(\d*)d(\d+)([+-]\d+)?$/);if(e){const v=(+e[1]||1)*(+e[2])+(+e[3]||0);if(window.fcRoll)fcRoll({t:j.n+(cura?' (cura)':''),d:[],b:v,tot:v,sub:'máximo de '+ex,note:T+' PM gastos'});else toast(j.n+': '+v);CAST=null;return}}
  if(window.fcEx){const x=fcEx(ex);if(x.ok){fcRoll({t:j.n+(cura?' (cura)':''),d:x.d,b:x.b,tot:Math.max(0,x.tot),sub:x.sub,note:T+' PM gastos'+(j.rs?' · '+j.rs+' CD '+(GRD[j.g]+R.cdx+jCdB(c,j)+(CAST.tl['Jutsu Irresistível']||0)+(CAST.tl['Jutsu Honrado']?Math.max(0,R.m.hon):0)):'')});CAST=null;return}}}
 toast(j.n+': '+T+' PM gastos'+(j.rs?' · '+j.rs+' CD '+(GRD[j.g]+R.cdx+jCdB(c,j)+(CAST.tl['Jutsu Irresistível']||0)):''));CAST=null}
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
function jTal(c,R){const d=D();let h='';
 const fxTx=T=>{if(!T||!T.fx)return '';const m={'ca:1':'+1 CA','ca:con':'Con na CA','ca:torm':'CA','pv:nv':'+1 PV/nível','pm:nv2':'+1 PM a cada 2 níveis','pm:1':'+1 PM','desl:3':'+3m','fort:2':'+2 Fort','ref:2':'+2 Ref','von:2':'+2 Von','von:1':'+1 Von','chacra':'marque na aba Jutsus'};return T.fx.split(',').map(f=>m[f.trim()]||(/^per:/.test(f)?f.replace(/^per:(.+):(\d+)$/,'+$2 $1'):/^apr/.test(f)?'aparece ao executar jutsus':'')).filter(Boolean).join(', ')};
 h+=jBox('Seus talentos',(c.tal.map((t,i)=>{const T=d.T[t.n];if(T)return jDet(T.n,T.t,{sub:[T.c,T.pm?T.pm+' PM':'',fxTx(T)?'automático: '+fxTx(T):''].filter(Boolean).join(' · '),html:jTxt(T.t)+(T.rq?`<p class="mut">Pré-requisitos: ${esc(T.rq)}</p>`:''),right:`<button type="button" class="fsx" data-jx="taldel" data-i="${i}" aria-label="Remover">✕</button>`});
  return `<div class="yinv"><input data-jk="tal.${i}.n" value="${esc(t.n)}" placeholder="Nome" aria-label="Talento"><input data-jk="tal.${i}.t" value="${esc(t.t||'')}" placeholder="O que faz" aria-label="Descrição"><button type="button" class="fsx" data-jx="taldel" data-i="${i}" aria-label="Remover">✕</button></div>`}).join('')||'<p class="mut">Nenhum talento ainda.</p>')+
  `<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn r" data-jx="featadd">+ Talento da lista</button><button type="button" class="btn" data-jx="taladd">+ Outro (escreva)</button></div><p class="ytip">Você ganha um talento (ou +1 numa habilidade) a cada nível, além dos talentos iniciais da classe${c.raca==='hum'?' e dos 2 extras de humano':''}. Talentos marcados como automáticos já entram nos cálculos da ficha.</p>`);
 const pw=c.tal.map(t=>d.T[t.n]).filter(T=>T&&T.pm);
 if(pw.length)h+=jBox('Talentos com custo',pw.map(T=>`<div class="zres"><div><b>${esc(T.n)}</b><small>${esc(T.pm)} PM</small></div><div class="zresr"><button type="button" class="btn r" data-jx="talpm" data-n="${esc(T.n)}">Usar</button></div></div>`).join('')+`<p class="ytip">Custo “x” ou variável: você escolhe quantos PM, até o limite de ${R.lim}.</p>`);
 return h}
function jItn(c,R){let h='';
 h+=jBox('Dinheiro',`<div class="g2">${jIn('Yen de ouro (¥o)','mo.o',c.mo.o||'',{n:1,ph:'0'})}${jIn('Yen de prata (¥p)','mo.p',c.mo.p||'',{n:1,ph:'0'})}</div>`);
 h+=jBox('Equipamento',`${c.inv.map((x,i)=>`<div class="yinv"><input data-jk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-jk="inv.${i}.q" data-jn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-jx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-jx="invadd">+ Item</button>${lvOf(c,'bushi')?'<p class="ytip">Sucateiro: itens mundanos custam metade para você.</p>':''}`);
 return h}
function jPers(c,R){return fcNotasH(c,'data-jk',{ap:'apar',hi:'hist',ge:'notas'},jBox('Origem',`${jIn('Daimyo / senhor','dai',c.dai,{ph:'A quem você serve'})}${jTx('Idiomas','idi',c.idi,'Tamuraniano e…',2)}`))}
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
const jutHtml=j=>`<div class="ytcm"><span><small>Execução</small>${esc(j.ex||'—')}</span><span><small>Alcance</small>${esc(j.al||'—')}</span><span><small>Alvo/área</small>${esc(j.av||'—')}</span><span><small>Duração</small>${esc(j.du||'—')}</span>${j.rs?`<span><small>Resistência</small>${esc(j.rs)} CD ${GRD[j.g]}</span>`:''}<span class="w"><small>Descritores</small>${esc(j.ds||'—')}</span></div>`+jTxt(j.t)+(j.ap&&j.ap.length?'<h5 class="zh5">Aprimoramentos</h5>'+j.ap.map(a=>`<p><b>+${a.c} PM:</b> ${esc(a.t)}</p>`).join(''):'');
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
const spend=(c,R,v)=>{c.r.pm=Math.max(0,R.cur.pm-v)};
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
 if(!c)return;
 if(a==='tab'){if(d.k===JT)return;const ks=JTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(JT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{JT=nt;JARM='';jRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=jCalc(c);
 if(a==='roll'){const r=jRnd(),bn=Math.round(+d.b)||0;if(window.fcRoll20){fcRoll20(d.n,r,bn);return}toast(d.n+': '+(r+bn));return}
 if(a==='st'){const p=d.p,dv=+d.d;
  if(p==='res.pv'){c.r.pv=cl(R.cur.pv+dv,-R.pvMax*2,R.pvMax)}
  else if(p==='res.pm')c.r.pm=cl(R.cur.pm+dv,0,R.pmMax);
  else if(p==='tpv')c.r.tpv=Math.max(0,c.r.tpv+dv);
  else if(p==='hd')c.hd+=dv;
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=20)return;x.nv=cl(x.nv+dv,1,20)}
  else if(p.startsWith('a.')){const k=p.slice(2);c.a[k]=cl(c.a[k]+dv,1,c.semlim?99:40)}
  else if(p.startsWith('ch.')){const k=p.slice(3);c.ch[k]=cl(R.ch[k]+dv,0,5);if(c.ch[k]<=R.chAuto[k])c.ch[k]=0}
  save();jRender();return}
 if(a==='cadd'){const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1});save();jRender();return}
 if(a==='cdel'){c.cls.splice(+d.i,1);save();jRender();return}
 if(a==='slim'){c.semlim=c.semlim?0:1;save();jRender();return}
 if(a==='tr'){const s=c.pk[d.n]||(c.pk[d.n]={});s.t=s.t?0:1;save();jRender();return}
 if(a==='dano'){jAsk('Sofrer dano','Quanto de dano?',0,v=>{let left=v;if(c.r.tpv){const u=Math.min(c.r.tpv,left);c.r.tpv-=u;left-=u}c.r.pv=R.cur.pv-left;save();jRender();toast('−'+v+' PV'+(v>left?' ('+(v-left)+' nos temporários)':''))},{ok:'Aplicar'});return}
 if(a==='cura'){jAsk('Curar','Quantos PV?',0,v=>{c.r.pv=Math.min(R.pvMax,R.cur.pv+v);save();jRender();toast('+'+v+' PV')},{ok:'Curar'});return}
 if(a==='noite'){c.r.pv=Math.min(R.pvMax,R.cur.pv+R.nv);if(c.r.pv>=R.pvMax)c.r.pv=null;c.r.pm=null;c.r.tpv=0;c.us={};save();jRender();toast('Noite de descanso: +'+R.nv+' PV e todos os PM');return}
 if(a==='viol'){const k=d.k;let v=1,dd=[];if(k==='m'){v=jRnd(3);dd=[{f:3,v}]}else if(k==='s'){const r=jRnd(4);v=r+1;dd=[{f:4,v:r}]}else if(k==='e'){const r1=jRnd(4),r2=jRnd(4);v=r1+r2;dd=[{f:4,v:r1},{f:4,v:r2}]}
  c.hd-=v;save();jRender();const nh=jCalc(c).a.hon;if(window.fcRoll)fcRoll({t:'Violação de honra',d:dd,b:k==='s'?1:k==='l'?1:0,tot:v,sub:'−'+v+' de Honra',note:'Honra agora '+nh+' ('+honFx(nh)+')',tone:'fail'});else toast('−'+v+' Honra');return}
 if(a==='rf'){if(R.m.hon<=0)return;c.rf=c.rf?0:1;save();jRender();if(c.rf)toast('Reserva de força: +'+(2*R.m.hon)+' no teste');return}
 if(a==='act'||a==='actr'){const K=CLS(d.c);const ab=K&&K.hab[+d.a];if(!ab)return;const lv=lvOf(c,K.id);
  const rl=typeof ab.roll==='object'?esc1(ab.roll,lv):ab.roll||'';
  if(a==='actr'){jDmg(ab.n,rl);return}
  const fin=(v,extra)=>{spend(c,R,v);
   if(ab.tmp){const tv=esc1(ab.tmp,lv);c.r.tpv=Math.max(c.r.tpv,n0(tv))}
   save();jRender();
   const ev=esc1(ab.esc,lv);
   if(extra){jDmg(ab.n,extra,v+' PM gastos');return}
   if(rl){jDmg(ab.n,rl,v+' PM gastos');return}
   toast(ab.n+': '+v+' PM gastos'+(ev?' · '+ev:''))};
  if(ab.pm==='x'){const mx=Math.min(R.lim,R.cur.pm);if(mx<=0){toast('PM insuficientes');return}
   if(ab.dado){const md2=esc1(ab.max,lv)||1;const m2=Math.min(mx,md2);jAsk(ab.n,'Quantos PM (cada um vale 1'+ab.dado+', máx. '+m2+')?',m2,v=>{if(!v)return;fin(v,v+ab.dado)},{tx:ab.t,v:Math.min(m2,1),ok:'Usar'});return}
   if(ab.bon){const b=esc1(ab.bon,lv);jAsk(ab.n,'Quantos PM (cada um dá +'+b+')?',mx,v=>{if(!v)return;fin(v);toast(ab.n+': +'+(v*b)+' para distribuir em ataque e dano')},{tx:ab.t,v:1,ok:'Usar'});return}
   jAsk(ab.n,'Quantos PM?',mx,v=>{if(!v)return;fin(v)},{tx:ab.t,v:2,ok:'Usar'});return}
  if(ab.pm>R.cur.pm){toast('PM insuficientes');return}
  fin(ab.pm||0);return}
 if(a==='talpm'){const T=D().T[d.n];if(!T)return;const v=n0(T.pm);if(v>0&&/^\d+$/.test(T.pm.trim())){if(v>R.cur.pm){toast('PM insuficientes');return}spend(c,R,v);save();jRender();toast(T.n+': '+v+' PM gastos');return}
  if(Math.min(R.lim,R.cur.pm)<=0){toast('PM insuficientes');return}
  jAsk(T.n,'Quantos PM?',Math.min(R.lim,R.cur.pm),v=>{if(!v)return;spend(c,R,v);save();jRender();toast(T.n+': '+v+' PM gastos')},{tx:T.t,v:1,ok:'Usar'});return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const {b,dmb,T}=wAtk(c,R,w);const cr=critOf(w.cr);let mg=cr.mg-T.mg;if(c.raca==='vanara')mg--;const ex=dice(w.dn);const dm=ex?ex+(dmb?(dmb>0?'+':'')+dmb:''):'';
  if(window.fcAtk){fcAtk({t:w.n||'Ataque',n:1,b,mg,cm:'mult',mu:cr.mu+T.mu,dmg:dm,dt:'Dano'+(w.ty?' ('+w.ty+')':'')});return}toast((w.n||'Ataque')+' '+sg(b));return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();jRender();return}
 if(a==='wnew'){c.wp.push({id:jUid(),n:'Novo ataque',dn:'1d6',cr:'x2',ty:'',at:'for',o:0});save();jRender();return}
 if(a==='wadd'){jPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1]+' · '+w[2],r:w[4]+' · '+w[5]+(w[6]?' · '+w[6]:'')+' · '+w[3],t:'Dano '+w[4]+', crítico '+w[5]+(w[6]?', alcance '+w[6]:'')+', tipo '+w[7]+'. Preço '+w[3]+'.'})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;const dist=w[2]==='Distância';c.wp.push({id:jUid(),n:w[0],dn:w[4].split('/')[0],cr:w[5].split('/')[0],ty:w[7],at:dist?'des':'for',dist:dist?1:0,o:0});save();jPkClose();jRender();toast(w[0]+' adicionada')}});return}
 if(a==='condadd'){jPk({t:'Condições',items:COND.map(n=>({n,dis:c.cond.includes(n)?'Já tem':''})),on:k=>{if(!c.cond.includes(k))c.cond.push(k);save();jPkClose();jRender()}});return}
 if(a==='cdl'){c.cond.splice(+d.i,1);save();jRender();return}
 if(a==='juadd'){const cats=GR.map(g=>GRN[g]);const okCh=AK.filter(k=>R.ch[k]);
  jPk({t:'Aprender jutsu',cats,note:okCh.length?'Seus chacras abertos: '+okCh.map(k=>CHN[k]+' até '+CHG[R.ch[k]].toLowerCase()).join(', ')+'. Os que você já pode executar aparecem primeiro.':'Nenhum chacra aberto ainda. Você pode anotar jutsus mesmo assim.',
   items:D().jut.map(j=>({k:j.n,n:j.n,c:GRN[j.g],r:CHN[j.ch]+' · '+GRC[j.g]+' PM'+(jutOk(c,R,j)?'':' · chacra fechado'),html:jutHtml(j),dis:c.ju.includes(j.n)?'Já tem':'',o:jutOk(c,R,j)?0:1})).sort((x,y)=>x.o-y.o),
   on:(k,b)=>{if(!c.ju.includes(k))c.ju.push(k);save();b.disabled=true;b.textContent='Aprendido';const it=JPK.items.find(x=>x.k===k);if(it)it.dis='Já tem';toast('Jutsu aprendido')}});return}
 if(a==='judel'){e.preventDefault();c.ju=c.ju.filter(x=>x!==d.n);save();jRender();return}
 if(a==='cast'){const j=D().J[d.n];if(!j)return;castOpen(c,R,j);return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();jRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();jRender();return}
 if(a==='taladd'){c.tal.push({n:'',t:''});save();jRender();return}
 if(a==='taldel'){e.preventDefault();c.tal.splice(+d.i,1);save();jRender();return}
 if(a==='featadd'){const rep=['Vitalidade','Poder Mágico','Abrir Chacra','Foco em Arma','Foco em Perícia','Perícia Aprimorada'];
  jPk({t:'Talentos',items:D().tal.map(f=>({k:f.n,n:f.n,c:f.c,r:[f.rq?'Pré-req.: '+f.rq:'',f.pm?f.pm+' PM':''].filter(Boolean).join(' · '),t:f.t,dis:c.tal.some(x=>x.n===f.n)&&!rep.includes(f.n)?'Já tem':''})),on:k=>{c.tal.push({n:k});save();jPkClose();jRender();const T=D().T[k];toast(k+' adicionado'+(T&&T.fx==='chacra'?'. Marque o chacra na aba Jutsus':''))}});return}
}
document.addEventListener('click',jClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='ij')return;if(e.key==='Escape'&&JPK){jPkClose();if(jc)jRender();return}if(e.key==='Enter'&&e.target&&e.target.id==='jlq'){e.preventDefault();JL.q=e.target.value.trim();jRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.jk;if(!p||!jc||SYS!=='ij')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.jn)v=v===''?0:n0(v);jSet(jc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='ij')return;
 if(t.id==='jlch'){JL.ch=t.value;jRender();return}if(t.id==='jlg'){JL.g=t.value;jRender();return}if(t.id==='jlcat'){JL.cat=t.value;jRender();return}
 const p=t.dataset&&t.dataset.jk;if(!p||!jc)return;
 if(t.type==='checkbox'){jSet(jc,p,t.checked?1:0);save();jRender();return}
 if(t.tagName==='SELECT'){let v=t.value;if(p==='esc')v=+v;jSet(jc,p,v);if(p==='raca')jc.rb=['',''];save();jRender();return}
 if(t.dataset.jn){save();jRender()}});
window.ijSum=c=>{c=jFix(c);let R=null;try{if(JD)R=jCalc(c)}catch(e){}const k=c._c||{};const pvM=R?R.pvMax:k.pvMax||0,pmM=R?R.pmMax:k.pmMax||0;
 const pv=c.r.pv==null?pvM:n0(c.r.pv),pm=c.r.pm==null?pmM:n0(c.r.pm);
 return {sis:'ij',n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[pv,pvM,c.r.tpv||0],pm:[pm,pmM,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Fort',sg(R?R.fort:k.fort||0)],['Ref',sg(R?R.ref:k.ref||0)],['Von',sg(R?R.von:k.von||0)],['Honra',String(R?R.a.hon:k.hon??10)],['Desl',String(R?R.desl:k.desl||9)+' m']]}};
window.ijRefresh=()=>{if(jc)jRender()};
window.ijPC={id:'ij',key:'fc_pcdock_ij',on:()=>typeof SYS!=='undefined'&&SYS==='ij'&&!!jc&&!JL.solo&&!!JD,tabs:()=>JTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>jc?jBody(k,jc,jCalc(jc)):''};
window.ijHome=ijHome;window.ijBack=ijBack;window.ijSheetOpen=()=>!!jc||JL.solo;window.ijReset=()=>{jc=null;JL.solo=false;jPkClose();document.documentElement.classList.remove('ij');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.ijCur=()=>jc;
window.ijView=(cp,keep)=>{jc=jFix(cp);if(!keep)JT='geral';JARM='';JL.solo=false;jRender()};
window.IJDBG={get c(){return jc},calc:c=>jCalc(c||jc),fix:jFix,load:jLoad,get D(){return JD}};
})();
// ===== Império de Jade (fim) =====
;FCM.ok('ij');
