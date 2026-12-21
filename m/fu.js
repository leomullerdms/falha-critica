// Falha Crítica · parte "Fabula Ultima" (m/fu.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== Fabula Ultima (início) =====
;(function(){
// Ficha de Fabula Ultima no modelo da ficha de Tormenta20, com cálculos e gastos automáticos.
// Regras resumidas com palavras próprias; dados compactados em fu.dat (gzip/base64), abertos na primeira vez.
// Fichas ficam em db com sis:'fu'. Controles: data-ux (ações) e data-uk (campos).
let uc=null,UT='geral',UARM='',UPK=null,UD=null,ULD=null,UERR='';
const UL={solo:false,mode:'reg',q:''};
const AK=['dex','ins','mig','wlp'];
const AN={dex:'Destreza',ins:'Astúcia',mig:'Vigor',wlp:'Vontade'};
const AB={dex:'DES',ins:'AST',mig:'VIG',wlp:'VON'};
const DIE=[6,8,10,12];
const PAIRS=[['dex','ins'],['dex','mig'],['ins','wlp'],['mig','wlp'],['ins','ins'],['dex','wlp'],['mig','mig'],['wlp','wlp']];
const EMO=[['','—'],['adm','Admiração'],['inf','Inferioridade']],EMO2=[['','—'],['lea','Lealdade'],['des','Desconfiança']],EMO3=[['','—'],['afe','Afeto'],['odi','Ódio']];
const UTABS=[['geral','Geral'],['com','Combate'],['cls','Habilid.'],['mag','Feitiços'],['laco','Laços'],['itn','Itens'],['pers','Notas'],['liv','Regras']];
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=n=>(n>=0?'+':'−')+Math.abs(n);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const uUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const uRnd=(f=20)=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%f}catch(e){return 1+Math.floor(Math.random()*f)}};
const D=()=>UD;
const uLoad=()=>{if(UD)return Promise.resolve(UD);if(ULD)return ULD;
 ULD=(async()=>{if(typeof DecompressionStream==='undefined')throw new Error('Este navegador é antigo demais. Atualize o navegador.');
  let b=typeof FU_Z==='string'&&FU_Z?FU_Z:'';
  if(!b){const r=await fetch('fu.dat'+(window.FU_V?'?v='+window.FU_V:''));if(!r.ok)throw new Error('Não deu para baixar as regras. Confira a internet.');b=(await r.text()).trim()}
  const bin=Uint8Array.from(atob(b),ch=>ch.charCodeAt(0));
  UD=JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  UD.SP={};UD.sp.forEach(s=>UD.SP[s.n]=s);
  return UD})();
 ULD.catch(e=>{ULD=null;UERR=e&&e.message||'erro'});return ULD};
window.fuLoad=uLoad;window.fuData=()=>UD;
const CLS=id=>UD&&UD.cls.find(x=>x.id===id)||null;
const SPN={ele:'Elementalista',ent:'Entropista',esp:'Espiritista',qui:'Quimerista'};
// ---------- ficha ----------
const uNovo=()=>({id:uUid(),sis:'fu',v:1,nome:'',jogador:'',a:{dex:8,ins:8,mig:8,wlp:8},cls:[{id:'mar',nv:3,sk:{}},{id:'gua',nv:2,sk:{}}],fp:3});
const uFix=c=>{c.sis='fu';
 ['nome','jogador','ident','tema','orig','notas','apar','pron','arcOn'].forEach(k=>{c[k]??=''});
 c.a??={};AK.forEach(k=>{c.a[k]=DIE.includes(+c.a[k])?+c.a[k]:8});
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'mar',nv:5,sk:{}}];c.cls=c.cls.filter(x=>x&&x.id);c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,10);if(!x.sk||typeof x.sk!=='object')x.sk={}});
 c.x??={};['hp','mp','ip','def','mdef','ini','pre','mag'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};['hp','mp','ip'].forEach(k=>{if(c.r[k]!==null&&c.r[k]!==undefined)c.r[k]=n0(c.r[k]);else c.r[k]=null});
 c.fp=nn(c.fp??3);c.xp=nn(c.xp);c.zen=nn(c.zen??0);c.sorte=n0(c.sorte)||7;
 ['st','her','sp','arc','inv','lacos','wp'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});
 if(!c.wp.length)c.wp=[{id:uUid(),n:'Golpe desarmado',cat:'Briga',a1:'dex',a2:'mig',b:0,dm:0,tp:'físico',d:0,eq:1}];
 c.arm??='Sem armadura';c.esc??='Sem escudo';
 return c};
const lvl=c=>c.cls.reduce((s,x)=>s+x.nv,0);
const SL=(c,n)=>c.cls.reduce((s,x)=>s+(n0(x.sk[n])),0);
const has=(c,n)=>SL(c,n)>0;
const hasH=(c,n)=>c.her.includes(n);
function uCalc(c){const R={},d=UD;
 R.nv=lvl(c);
 // atributos atuais: cada status tira um tamanho de dado (mínimo d6)
 R.cur={};AK.forEach(k=>{let v=c.a[k];d.st.forEach(([n,ks])=>{if(c.st.includes(n)&&ks.includes(k))v-=2});R.cur[k]=Math.max(6,v)});
 if(c.arcOn==='Arcano do Grimório')R.cur.ins=Math.min(12,R.cur.ins+2);
 let fhp=0,fmp=0,fip=0;R.mart=[];R.rit=0;R.proj=0;
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;const f=K.fb||{};fhp+=f.hp||0;fmp+=f.mp||0;fip+=f.ip||0;if(f.mart)R.mart.push(f.mart);if(f.rit)R.rit=1;if(f.proj)R.proj=1});
 const h40=R.nv>=40;
 R.hpMax=Math.max(1,R.nv+5*c.a.mig+fhp+3*SL(c,'Fortaleza')+(hasH(c,'PV Extra')?(h40?20:10):0)+c.x.hp);
 R.mpMax=Math.max(0,R.nv+5*c.a.wlp+fmp+3*SL(c,'Focado')+(hasH(c,'PM Extra')?(h40?20:10):0)+c.x.mp);
 R.ipMax=Math.max(0,6+fip+(hasH(c,'PI Extra')?4:0)+c.x.ip);
 R.crise=Math.floor(R.hpMax/2);
 R.hp=c.r.hp==null?R.hpMax:cl(c.r.hp,0,R.hpMax);R.mp=c.r.mp==null?R.mpMax:cl(c.r.mp,0,R.mpMax);R.ip=c.r.ip==null?R.ipMax:cl(c.r.ip,0,R.ipMax);
 R.inCrise=R.hp<=R.crise&&R.hp>0;
 const A=d.ar.find(a=>a[0]===c.arm)||d.ar[0],S=d.sh.find(a=>a[0]===c.esc)||d.sh[0];R.A=A;R.S=S;
 R.def=(A[5]?A[2]:R.cur.dex+A[2])+S[2]+c.x.def;
 R.esq=!A[5]&&S[0]==='Sem escudo'?SL(c,'Esquiva'):0;R.def+=R.esq;
 if(c.arcOn==='Arcano da Roda')R.def++;
 R.mdef=R.cur.ins+A[3]+S[3]+c.x.mdef+(c.arcOn==='Arcano do Portal'?1:0);
 R.ini=A[4]+S[4]+c.x.ini;
 R.mdr=(A[5]||S[0]!=='Sem escudo')?SL(c,'Maestria Defensiva'):0;
 // feitiços: quantos podem ser aprendidos por lista
 R.spMax={};c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.sk.forEach(s=>{if(s.sp){const v=n0(x.sk[s.n]);if(v)R.spMax[s.sp]=(R.spMax[s.sp]||0)+(s.sp==='qui'?v+2:v)}})});
 if(hasH(c,'Feitiços Extras'))R.spMax.extra=2;
 R.arcW=c.wp.some(w=>w.eq&&w.cat==='Arcana');
 R.xpNext=10;
 c._c={hpMax:R.hpMax,mpMax:R.mpMax,ipMax:R.ipMax,def:R.def,mdef:R.mdef,ini:R.ini,nv:R.nv,cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),ident:c.ident};
 return R}
// ---------- rolagem de teste (dois dados) ----------
function uCheck(c,R,t,a1,a2,b,o={}){const f1=R.cur[a1],f2=R.cur[a2];const v1=uRnd(f1),v2=uRnd(f2);const hr=Math.max(v1,v2);const tot=v1+v2+b;
 const crit=v1===v2&&(v1>=6||o.frenesi)&&!(v1===1&&v2===1),fum=v1===1&&v2===1;
 let dmg=null;if(o.dm!=null){const dv=(o.hr0?0:hr)+o.dm;dmg={t:'Dano'+(o.tp?' ('+o.tp+')':''),d:[],b:dv,tot:dv,sub:(o.hr0?'HR 0':'HR '+hr)+' + '+o.dm,crit:false,note:o.dnote||''}}
 const note=fum?'Falha crítica! Ganhe 1 Ponto de Fabula.':crit?'Sucesso crítico! Oportunidade.':(o.note||'');
 if(window.fcRoll)fcRoll({t,d:[{f:f1,v:v1},{f:f2,v:v2}],b,tot,sub:v1+' + '+v2+(b?(b>0?' + ':' − ')+Math.abs(b):'')+' · HR '+hr,note,tone:crit?'crit':fum?'fail':'',dmg,sys:'fu'});else toast(t+': '+tot);
 if(fum){c.fp++;save();uRender()}
 return {tot,hr,crit,fum}}
// ---------- pedacinhos ----------
const uBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const uStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-ux="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-ux="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const uIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-uk="${p}"${o.n?' data-un="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const uTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-uk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const uSel=(p,v,opts,lb)=>`<select data-uk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const uTheme=on=>{const L=document.documentElement.classList;L.toggle('fu',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','rn')}};
const uTxt=t=>{let h='';String(t||'').split('\n').forEach(l=>{if(!l.trim())return;if(l.startsWith('■ ')){h+=`<h5 class="zh5">${esc(l.slice(2))}</h5>`;return}if(l.startsWith('• ')){h+=`<p class="zli">• ${esc(l.slice(2))}</p>`;return}h+=`<p>${esc(l)}</p>`});return h};
const uDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||uTxt(t)}</div>${o.foot||''}</details>`;
const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo as regras…')}</p></div>`;
const NOTA=`<p class="zsrd">Fabula Ultima é um jogo de Emanuele Galletto, publicado pela Need Games. Os textos desta ficha são resumos com palavras próprias para consulta na mesa; o livro tem as regras completas.</p>`;
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
const dieB=(k,R,c)=>`<span class="udie${R.cur[k]<c.a[k]?' down':''}">d${R.cur[k]}</span>`;
// ---------- telas ----------
function fuHome(){SYS='fu';uTheme(true);uc=null;UL.solo=false;uPkClose();
 $('#ttl').textContent='Fabula Ultima';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');const n=$('#nav');n.hidden=true;n.classList.remove('ynav');
 const L=db.filter(x=>x.sis==='fu');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-ux="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-ux="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Regras, classes e feitiços</b><small>15 classes, 40 feitiços, Arcanos e Habilidades Heroicas</small></span></button>`+(typeof bkBanner==='function'?bkBanner():'')+
  (L.length?L.map(c=>{uFix(c);const k=c._c||{};return `<div class="card" data-ux="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${esc([c.ident,k.cn].filter(Boolean).join(' · '))||'Nível '+lvl(c)}</div></div><button class="btn" data-ux="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${UARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar seu herói.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',NOTA+(typeof bkFoot==='function'?bkFoot():''));
 uLoad().catch(()=>{})}
const uBody=(k,c,R)=>k==='geral'?uGeral(c,R):k==='cls'?uCls(c,R):k==='com'?uCom(c,R):k==='mag'?uMag(c,R):k==='laco'?uLaco(c,R):k==='itn'?uItn(c,R):k==='pers'?uPers(c,R):uLiv();
function uRender(){const c=uc;if(!c&&!UL.solo)return;SYS='fu';uTheme(true);
 const n=$('#nav');
 if(UL.solo){$('#ttl').textContent='Regras';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=UTABS.map(([k,l])=>`<button data-ux="tab" data-k="${k}" class="${UT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 if(!UD){$('#app').innerHTML=UERR&&!ULD?`<div class="empty"><div class="big">Não deu para abrir as regras</div><p>${esc(UERR)}</p><button class="btn r" data-ux="retry">Tentar de novo</button></div>`:loading();
  uLoad().then(()=>{if(SYS==='fu'&&(uc||UL.solo))uRender()}).catch(()=>{if(SYS==='fu')uRender()});return}
 const y=window.scrollY;
 if(UL.solo){$('#app').innerHTML=uLiv();return}
 uFix(c);const R=uCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(UPK)uPkDraw();return}
 $('#app').innerHTML=uBody(UT,c,R);
 window.scrollTo(0,y);if(UPK)uPkDraw()}
function uGeral(c,R){const d=D();let h=window.mesaRow?mesaRow(c):'';
 h+=uBox('Personagem',`${uIn('Nome','nome',c.nome)}<div class="g2">${uIn('Jogador','jogador',c.jogador)}${uIn('Pronomes','pron',c.pron,{ph:'ela/dela, ele/dele…'})}</div>
  ${uIn('Identidade','ident',c.ident,{ph:'Ex.: Cavaleira exilada do reino de cristal'})}<div class="g2">${uIn('Tema','tema',c.tema,{ph:'Ex.: Esperança, Vingança'})}${uIn('Origem','orig',c.orig,{ph:'De onde você vem'})}</div>
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>${esc(c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' · '))}</small></div><div class="g2" style="flex:1;margin-left:12px">${uIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Subir nível</label><button type="button" class="btn${c.xp>=10?' r':''}" data-ux="lvup"${c.xp>=10&&R.nv<50?'':' disabled'}>Gastar 10 XP</button></div></div></div>
  <p class="ytip">Com 10 XP você sobe um nível (no máximo um por sessão): escolha a classe na aba Habilid.</p>`);
 h+=uBox('Atributos',`<div class="uatt">${AK.map(k=>`<div class="uac"><small>${AN[k]}</small>${dieB(k,R,c)}<div class="useg">${DIE.map(v=>`<button type="button" class="${c.a[k]===v?'on':''}" data-ux="die" data-k="${k}" data-v="${v}" aria-label="${AN[k]} d${v}">d${v}</button>`).join('')}</div></div>`).join('')}</div>
  <p class="ytip">Perfis: Faz-tudo d8/d8/d8/d8, Mediano d10/d8/d8/d6, Especialista d10/d10/d6/d6. Os números grandes já contam os status.</p>
  <label style="margin-top:6px">Teste rápido</label><div class="upairs">${PAIRS.map(([a,b])=>`<button type="button" class="btn" data-ux="chk" data-a="${a}" data-b="${b}">${AB[a]} + ${AB[b]}</button>`).join('')}</div>`);
 h+=fcEfeitosH(c,'data-uk');
 return h}
function uCls(c,R){const d=D();let h='';
 c.cls.forEach((x,i)=>{const K=CLS(x.id);if(!K)return;const used=Object.values(x.sk).reduce((s,v)=>s+n0(v),0);
  h+=uBox(K.n+' '+x.nv,`<div class="zcl"><div>${uSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${uStep('cls.'+i,x.nv,{dn:x.nv<=1,up:x.nv>=10||R.nv>=50,lb:'Nível de '+K.n})}<button type="button" class="fsx" data-ux="cdel" data-i="${i}" aria-label="Tirar classe">✕</button></div>
   <p class="ytip">${esc(K.d)}</p><p class="ytip"><b>Benefícios gratuitos:</b> ${[K.fb.hp?'+'+K.fb.hp+' PV':'',K.fb.mp?'+'+K.fb.mp+' PM':'',K.fb.ip?'+'+K.fb.ip+' PI':'',K.fb.mart?'usa '+K.fb.mart:'',K.fb.rit?'faz Rituais de Ritualismo':'',K.fb.proj?'pode iniciar Projetos':''].filter(Boolean).join(', ')} (já somados).</p>
   <div class="usk-h${used!==x.nv?' bad':''}">Habilidades: <b>${used} de ${x.nv}</b> níveis usados${used!==x.nv?(used<x.nv?' · escolha mais '+(x.nv-used):' · tire '+(used-x.nv)):''}</div>
   ${K.sk.map(s=>{const v=n0(x.sk[s.n]);return `<div class="usk${v?' on':''}"><div class="uskt">${uDet(s.n,s.t,{sub:s.mx>1?'até '+s.mx+'×'+(v?' · SL '+v:''):(v?'adquirida':'')})}</div>${s.mx>1?`<div class="st clst"><button type="button" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="-1"${v<=0?' disabled':''} aria-label="Menos ${esc(s.n)}">−</button><input value="${v}" readonly aria-label="SL"><button type="button" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="1"${v>=s.mx?' disabled':''} aria-label="Mais ${esc(s.n)}">+</button></div>`:`<button type="button" class="ftg${v?' on':''}" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="${v?-1:1}" aria-pressed="${!!v}">${v?'✓':'+'}</button>`}</div>`}).join('')}
   ${x.nv>=10?`<p class="ytip"><b>Classe dominada!</b> Escolha uma Habilidade Heroica abaixo.</p>`:''}`,'zclsb')});
 const nm=c.cls.filter(x=>x.nv<10).length;
 h+=`<div class="row" style="margin:6px 2px 14px;gap:8px">${nm<3&&R.nv<50?'<button type="button" class="btn r" data-ux="cadd">+ Nova classe</button>':'<span class="mut">Você só pode ter três classes não dominadas.</span>'}</div>`;
 h+=uBox('Habilidades Heroicas',`${c.her.map((n,i)=>{const H=d.her.find(x=>x[0]===n);return uDet(n,H?H[2]:'',{sub:H&&H[1]?'Exige '+H[1]:'',right:`<button type="button" class="fsx" data-ux="herdel" data-i="${i}" aria-label="Remover">✕</button>`})}).join('')||'<p class="mut">Nenhuma ainda. Você ganha uma ao dominar uma classe (nível 10 nela).</p>'}<button type="button" class="btn" data-ux="heradd" style="margin-top:8px">+ Habilidade Heroica</button>`);
 if(has(c,'Vincular e Invocar'))h+=uArc(c,R);
 return h}
function uArc(c,R){const d=D();const cost=Math.max(0,40-(R.inCrise?5*SL(c,'Arcano de Emergência'):0));
 return uBox('Arcanos',`${c.arc.map((n,i)=>{const A=d.arc.find(x=>x[0]===n);const on=c.arcOn===n;return `<div class="uarc${on?' on':''}">${uDet(n,'',{sub:A?'Domínios: '+A[1]:'',html:A?`<p><b>Fusão:</b> ${esc(A[2])}</p><p><b>Dispensa:</b> ${esc(A[3])}</p>`:''})}<div class="row" style="gap:6px">${on?`<button type="button" class="btn r" data-ux="arcoff" data-n="${esc(n)}">Dispensar</button>`:`<button type="button" class="btn" data-ux="arcon" data-n="${esc(n)}"${c.arcOn||R.mp<cost?' disabled':''}>Invocar ${cost} PM</button>`}<button type="button" class="fsx" data-ux="arcdel" data-i="${i}" aria-label="Desvincular">✕</button></div></div>`}).join('')||'<p class="mut">Nenhum Arcano vinculado.</p>'}
  <button type="button" class="btn" data-ux="arcadd" style="margin-top:8px">+ Vincular Arcano</button><p class="ytip">Invocar custa 40 PM${SL(c,'Arcano de Emergência')?' (−'+5*SL(c,'Arcano de Emergência')+' em Crise)':''}${has(c,'Regeneração Arcana')?' e cura '+5*SL(c,'Regeneração Arcana')+' PV':''}. A fusão dura até o fim da cena.</p>`)}
function uCom(c,R){const d=D();let h='';
 const crise=R.inCrise?'<span class="ucrise">Em Crise</span>':'';
 h+=uBox('Recursos',`<div class="rres"><div><label>Pontos de Vida <b>máx ${R.hpMax}</b> ${crise}</label>${uStep('r.hp',R.hp,{dn:R.hp<=0,up:R.hp>=R.hpMax,lb:'PV'})}${bar(R.hp,R.hpMax,'pv')}<small class="mut">Crise: ${R.crise} PV ou menos</small></div>
  <div><label>Pontos de Mente <b>máx ${R.mpMax}</b></label>${uStep('r.mp',R.mp,{dn:R.mp<=0,up:R.mp>=R.mpMax,lb:'PM'})}${bar(R.mp,R.mpMax,'pm')}</div>
  <div><label>Pontos de Inventário <b>máx ${R.ipMax}</b></label>${uStep('r.ip',R.ip,{dn:R.ip<=0,up:R.ip>=R.ipMax,lb:'PI'})}${bar(R.ip,R.ipMax,'pe')}</div>
  <div><label>Pontos de Fabula</label>${uStep('fp',c.fp,{dn:c.fp<=0,lb:'Pontos de Fabula'})}<button type="button" class="btn" data-ux="fpuse" style="margin-top:6px"${c.fp?'':' disabled'}>Gastar 1 ponto</button></div></div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-ux="dano">Sofrer dano</button><button type="button" class="btn" data-ux="cura">Curar</button><button type="button" class="btn" data-ux="desc">Descansar</button></div>
  <details class="ytoc"><summary>Ajustes</summary><div class="g4">${uIn('PV extra','x.hp',c.x.hp,{n:1})}${uIn('PM extra','x.mp',c.x.mp,{n:1})}${uIn('PI extra','x.ip',c.x.ip,{n:1})}${uIn('Iniciativa','x.ini',c.x.ini,{n:1})}</div></details>
  <p class="ytip">PV = nível + 5 × Vigor base + benefícios. PM = nível + 5 × Vontade base + benefícios. ${R.mdr?'Maestria Defensiva: todo dano recebido diminui '+R.mdr+' (já aplicado em “Sofrer dano”). ':''}Descansar recupera tudo e tira os status.</p>`);
 h+=uBox('Defesa',`<div class="ystat"><div><small>Defesa</small><b>${R.def}</b></div><div><small>Defesa Mágica</small><b>${R.mdef}</b></div><div><small>Iniciativa</small><b>${sg(R.ini)}</b></div><div><small>Crise</small><b>${R.crise}</b></div></div>
  <p class="ytip">${esc(R.A[0])}${R.A[5]?' (marcial: Defesa fixa '+R.A[2]+')':''} · ${esc(R.S[0])}${R.esq?' · Esquiva +'+R.esq:''}${c.arcOn?' · fundido com '+esc(c.arcOn):''}.</p>`);
 h+=uBox('Armadura e escudo',`<div class="ycr"><b>${R.def}</b><div><label>Armadura</label>${uSel('arm',c.arm,d.ar.map(a=>[a[0],a[0]+(a[5]?' · marcial · Def '+a[2]:a[2]?' · Def +'+a[2]:'')+(a[3]?' · DM +'+a[3]:'')+(a[4]?' · Ini '+a[4]:'')]),'Armadura')}</div></div>
  <div style="margin-top:8px"><label>Escudo</label>${uSel('esc',c.esc,d.sh.map(a=>[a[0],a[0]+(a[2]?' · Def +'+a[2]:'')+(a[3]?' · DM +'+a[3]:'')+(a[4]?' · marcial':'')]),'Escudo')}</div>`);
 // armas
 const wrow=(w,i)=>{const b=n0(w.b)+(w.dist?SL(c,'Maestria à Distância'):SL(c,'Maestria Corpo a Corpo'))+c.x.pre;const dmx=n0(w.dm)+(R.inCrise?2*SL(c,'Adrenalina'):0)+(c.arcOn==='Arcano da Espada'?5:0);
  return `<div class="ywp"><div class="ywh"><input data-uk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-ux="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-ux="atk" data-i="${i}">Atacar</button><span class="ywd">【${AB[w.a1]} + ${AB[w.a2]}】${b?sg(b):''} · HR + ${dmx} <small>${esc(w.tp||'físico')}${w.cat?' · '+esc(w.cat):''}</small></span></div>
  <div class="g4"><div><label>Atributo 1</label>${uSel('wp.'+i+'.a1',w.a1,AK.map(k=>[k,AB[k]]),'Atributo 1')}</div><div><label>Atributo 2</label>${uSel('wp.'+i+'.a2',w.a2,AK.map(k=>[k,AB[k]]),'Atributo 2')}</div><div><label>Precisão</label><input data-uk="wp.${i}.b" data-un="1" type="number" inputmode="numeric" value="${w.b||''}" placeholder="+0" aria-label="Bônus de precisão"></div><div><label>Dano HR +</label><input data-uk="wp.${i}.dm" data-un="1" type="number" inputmode="numeric" value="${w.dm||0}" aria-label="Dano"></div></div>
  <div class="g2"><div><label>Tipo de dano</label>${uSel('wp.'+i+'.tp',w.tp||'físico',['físico','ar','raio','sombrio','terra','fogo','gelo','luz','veneno'],'Tipo')}</div><div class="ywp-p"><label class="fck"><input type="checkbox" data-uk="wp.${i}.eq" ${w.eq?'checked':''}> Equipada</label></div></div></div>`};
 h+=uBox('Ataques',`${c.wp.map(wrow).join('')}<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-ux="wadd">+ Arma da lista</button><button type="button" class="btn" data-ux="wnew">+ Arma própria</button></div>
  <p class="ytip">O Teste de Precisão rola os dois atributos da arma; o dano é o maior dado (HR) + o valor da arma. Crítico com dois dados iguais (6 ou mais)${has(c,'Frenesi')?'; com Frenesi, qualquer par vale em briga, adaga, mangual e arremesso':''}.${R.mart.length?' Você pode usar '+R.mart.join('; ')+'.':''}${R.inCrise&&SL(c,'Adrenalina')?' Adrenalina: +'+2*SL(c,'Adrenalina')+' de dano (já somado).':''}</p>`);
 // ações de habilidades
 let acts='';c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.sk.forEach(s=>{const v=n0(x.sk[s.n]);if(!v||!s.act)return;const a=s.act;
  const lab=a.mp?a.mp+' PM':a.fp?a.fp+' Ponto de Fabula':a.k==='var'?'até '+(a.mx*v)+' PM':a.rec?'recupera '+Object.entries(a.rec).map(([k,m])=>m*v+' '+(k==='hp'?'PV':k==='mp'?'PM':'PI')).join(' e '):a.k==='sombra'?'rola o VIG e perde PV':a.k==='alq'?'mistura de alquimia':a.k==='resistir'?'cura ao Defender':a.k==='arc'?'veja Arcanos na aba Habilid.':'';
  if(a.k==='arc')return;
  acts+=`<div class="zres"><div><b>${esc(s.n)}${s.mx>1?' <small class="ysl">SL '+v+'</small>':''}</b><small>${esc(K.n)} · ${esc(lab)}</small></div><div class="zresr"><button type="button" class="btn r" data-ux="act" data-c="${K.id}" data-n="${esc(s.n)}">Usar</button></div></div>`})});
 h+=uBox('Habilidades em jogo',acts||'<p class="mut">Nenhuma habilidade com custo ou rolagem.</p>');
 h+=uBox('Itens do inventário',`${d.ipi.map(([n,ip,t,k])=>`<div class="zres"><div><b>${esc(n)}</b><small>${ip} PI · ${esc(t)}</small></div><div class="zresr"><button type="button" class="btn" data-ux="ipi" data-n="${esc(n)}"${R.ip<ip?' disabled':''}>Usar</button></div></div>`).join('')}<p class="ytip">Você tem ${R.ip} de ${R.ipMax} PI. Recarregar na cidade custa 10 zenit por ponto.</p>`);
 h+=uBox('Efeitos de status',`<div class="ychips">${d.st.map(([n,ks,t])=>`<button type="button" class="ychip ust${c.st.includes(n)?' on':''}" data-ux="st1" data-n="${esc(n)}" aria-pressed="${c.st.includes(n)}" title="${esc(t)}">${esc(n)} <small>${ks.map(k=>AB[k]).join('/')}</small></button>`).join('')}</div><p class="ytip">Toque para ligar ou desligar. Cada status reduz o dado em um tamanho (mínimo d6), e Defesa e Defesa Mágica mudam juntas.</p>`);
 return h}
// ---------- feitiços ----------
function uMag(c,R){const d=D();let h='';
 const lists=Object.keys(R.spMax).filter(k=>k!=='extra');
 if(!lists.length&&!R.spMax.extra&&!c.sp.length)return uBox('Feitiços','<p class="mut">Você ainda não aprende feitiços. Elementalista, Entropista e Espiritista aprendem com Magia Elemental, Entrópica e Espiritual; o Quimerista com Imitar Feitiço.</p><button type="button" class="btn" data-ux="spadd">+ Feitiço mesmo assim</button>');
 const cnt=k=>c.sp.filter(n=>{const s=d.SP[n];return s&&s.cl===k}).length;
 h+=uBox('Magia',`<div class="ykv">${lists.map(k=>`<span><small>${SPN[k]}</small><b>${cnt(k)} de ${R.spMax[k]}</b></span>`).join('')}${R.spMax.extra?'<span><small>Feitiços Extras</small><b>+2</b></span>':''}<span><small>PM</small><b>${R.mp}/${R.mpMax}</b></span></div>
  <p class="ytip">Feitiços ofensivos (✦) fazem Teste de Magia com AST + VON contra a Defesa Mágica do alvo${SL(c,'Artilharia Mágica')?'; Artilharia Mágica dá +'+2*SL(c,'Artilharia Mágica')+(R.arcW?' (arma arcana equipada)':' quando houver arma arcana equipada'):''}. Custos “× T” multiplicam pelo número de alvos.</p>
  <div class="g2">${uIn('Bônus no Teste de Magia','x.mag',c.x.mag,{n:1})}<div></div></div>`);
 const card=s=>`<div class="ytc"><div class="ytch"><span class="ytg2">${SPN[s.cl]||''}</span><b>${s.of?'✦ ':''}${esc(s.n)}</b><button type="button" class="fsx" data-ux="spdel" data-n="${esc(s.n)}" aria-label="Esquecer">✕</button></div>
  <div class="ytcm"><span><small>PM</small>${s.mp}${s.xt?' × T':''}</span><span><small>Alvo</small>${esc(s.al)}</span><span><small>Duração</small>${esc(s.du)}</span>${s.dm?`<span><small>${/^cura/.test(s.dm)?'Cura':'Dano'}</small>${esc(s.dm.replace(/^cura/,''))} ${esc(s.tp||'')}</span>`:''}</div>
  <div class="row ytcb">${s.xt?[1,2,3].map(t=>`<button type="button" class="btn r zcb" data-ux="cast" data-n="${esc(s.n)}" data-t="${t}"${R.mp<s.mp*t&&!has(c,'Vismagus')?' disabled':''}>${t} alvo${t>1?'s':''} · ${s.mp*t}</button>`).join(''):`<button type="button" class="btn r" data-ux="cast" data-n="${esc(s.n)}" data-t="1"${R.mp<s.mp&&!has(c,'Vismagus')?' disabled':''}>Lançar · ${s.mp} PM</button>`}</div>
  ${uDet('Descrição',s.t+(s.op?'\nOportunidade: '+s.op:''))}</div>`;
 const L=c.sp.map(n=>d.SP[n]).filter(Boolean);
 Object.keys(SPN).forEach(k=>{const G=L.filter(s=>s.cl===k);if(G.length)h+=uBox('Feitiços de '+SPN[k],G.map(card).join(''))});
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-ux="spadd">+ Aprender feitiço</button></div>`;
 return h}
function uLaco(c,R){let h='';
 const str=l=>(l.e||[]).filter(Boolean).length;
 h+=uBox('Laços',`${c.lacos.map((l,i)=>`<div class="ulaco"><div class="ywh"><input data-uk="lacos.${i}.n" value="${esc(l.n||'')}" placeholder="Com quem ou com o quê" aria-label="Laço"><span class="ulstr" title="Força do Laço">${str(l)}</span><button type="button" class="fsx" data-ux="ldel" data-i="${i}" aria-label="Remover Laço">✕</button></div>
  <div class="g3u">${[EMO,EMO2,EMO3].map((E,j)=>`<div>${uSel('lacos.'+i+'.e.'+j,(l.e||[])[j]||'',E,'Emoção')}</div>`).join('')}</div></div>`).join('')||'<p class="mut">Nenhum Laço ainda.</p>'}
  ${c.lacos.length<6?'<button type="button" class="btn" data-ux="ladd" style="margin-top:8px">+ Laço</button>':''}<p class="ytip">Até seis Laços. A força (1 a 3) é o número de emoções e pode ser somada a um teste ao invocar o Laço com 1 Ponto de Fabula.</p>`);
 h+=uBox('Traços',`<div class="ykv"><span><small>Identidade</small><b>${esc(c.ident||'—')}</b></span><span><small>Tema</small><b>${esc(c.tema||'—')}</b></span><span><small>Origem</small><b>${esc(c.orig||'—')}</b></span></div><p class="ytip">Invocar um Traço custa 1 Ponto de Fabula: role de novo um ou os dois dados. Você tem ${c.fp}.</p><button type="button" class="btn" data-ux="fpuse"${c.fp?'':' disabled'}>Invocar (gastar 1 ponto)</button>${has(c,'Sete da Sorte')?`<div class="zres"><div><b>Número da sorte</b><small>Sete da Sorte: troque um dado por ele uma vez por cena</small></div><div class="zresr">${uStep('sorte',c.sorte,{lb:'Número da sorte'})}</div></div>`:''}`);
 return h}
function uItn(c,R){let h='';
 h+=uBox('Dinheiro',`<div class="g2">${uIn('Zenit','zen',c.zen||'',{n:1,ph:'0'})}<div></div></div><p class="ytip">Personagem novo começa com 500 zenit para equipamento.</p>`);
 h+=uBox('Equipamento',`${c.inv.map((x,i)=>`<div class="yinv"><input data-uk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-uk="inv.${i}.q" data-un="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-ux="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-ux="invadd">+ Item</button>`);
 return h}
function uPers(c,R){return fcNotasH(c,'data-uk',{ap:'apar',ge:'notas'})}
function uLiv(){const d=D();
 const tabs=`<div class="yseg" role="tablist">${[['reg','Regras'],['cls','Classes'],['sp','Feitiços'],['her','Heroicas'],['arc','Arcanos']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${UL.mode===k}" class="${UL.mode===k?'on':''}" data-ux="lm" data-m="${k}">${l}</button>`).join('')}</div>`;
 if(UL.mode==='cls')return `<div class="yliv">${tabs}${d.cls.map(K=>uDet(K.n,'',{sub:[K.fb.hp?'+'+K.fb.hp+' PV':'',K.fb.mp?'+'+K.fb.mp+' PM':'',K.fb.ip?'+'+K.fb.ip+' PI':''].filter(Boolean).join(' · '),html:uTxt(K.d)+K.sk.map(s=>`<p><b>${esc(s.n)}${s.mx>1?' (até '+s.mx+'×)':''}.</b> ${esc(s.t)}</p>`).join('')})).join('')}</div>`;
 if(UL.mode==='sp')return `<div class="yliv">${tabs}${Object.keys(SPN).filter(k=>k!=='qui').map(k=>`<h4 class="zsubh">${SPN[k]}</h4>`+d.sp.filter(s=>s.cl===k).map(s=>uDet((s.of?'✦ ':'')+s.n,s.t+(s.op?'\nOportunidade: '+s.op:''),{sub:s.mp+(s.xt?' × T':'')+' PM · '+s.al+' · '+s.du})).join('')).join('')}</div>`;
 if(UL.mode==='her')return `<div class="yliv">${tabs}${d.her.map(H=>uDet(H[0],H[2],{sub:H[1]?'Exige dominar '+H[1]:'Para todos'})).join('')}</div>`;
 if(UL.mode==='arc')return `<div class="yliv">${tabs}${d.arc.map(A=>uDet(A[0],'',{sub:'Domínios: '+A[1],html:`<p><b>Fusão:</b> ${esc(A[2])}</p><p><b>Dispensa:</b> ${esc(A[3])}</p>`})).join('')}</div>`;
 return `<div class="yliv">${tabs}${d.reg.map(r=>uDet(r[0],r[1])).join('')}${NOTA}</div>`}
// ---------- seletor ----------
function uPk(o){UPK=Object.assign({q:'',cat:''},o);uPkDraw()}
function uPkClose(){UPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>{if(!UPK)w.remove()},180)}document.body.style.overflow=''}
const uPkItems=()=>{const q=norm(UPK.q);return UPK.items.filter(x=>(!UPK.cat||x.c===UPK.cat)&&(!q||norm(x.n+' '+(x.c||'')).includes(q))).slice(0,200)};
const uPkList=()=>{const L=uPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||uTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function uPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(w&&!w._fu){w.remove();w=null}
 if(!w){w=document.createElement('div');w.id='ypk';w._fu=1;document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!UPK)return;if(e.target===w){uPkClose();if(uc)uRender();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(UPK.on)UPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){uPkClose();if(uc)uRender()}});
  w.addEventListener('input',e=>{if(UPK&&e.target.id==='upkq'){UPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=uPkList()}});
  w.addEventListener('change',e=>{if(UPK&&e.target.id==='upkc'){UPK.cat=e.target.value;w.querySelector('.ypkl').innerHTML=uPkList()}})}
 const cats=UPK.cats||[...new Set(UPK.items.map(x=>x.c).filter(Boolean))];
 if(UPK.form)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(UPK.t)}"><div class="ypkh"><b>${esc(UPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${UPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(UPK.t)}"><div class="ypkh"><b>${esc(UPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="upkq" type="search" placeholder="Buscar" value="${esc(UPK.q)}" aria-label="Buscar">${cats.length>1?`<select id="upkc" aria-label="Filtro"><option value="">Todas</option>${cats.map(x=>`<option${UPK.cat===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>${UPK.note?`<p class="ytip" style="margin:0 12px 6px">${esc(UPK.note)}</p>`:''}<div class="ypkl">${uPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
function uAsk(t,lb,max,fn,o={}){uPk({t,items:[],form:`${o.tx?`<p class="ytip">${esc(o.tx)}</p>`:''}<div><label>${esc(lb)}</label><input id="uaskv" type="number" inputmode="numeric" value="${o.v??''}" min="0"${max?` max="${max}"`:''}${o.st?` step="${o.st}"`:''}></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="uaskok">${esc(o.ok||'Confirmar')}</button></div>`});
 const i=document.getElementById('uaskv');setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{const v=nn(i.value);if(max&&v>max){toast('Máximo: '+max);return}uPkClose();fn(v)};
 document.getElementById('uaskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// ---------- ações ----------
const uSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
const setR=(c,R,k,v)=>{const mx=k==='hp'?R.hpMax:k==='mp'?R.mpMax:R.ipMax;c.r[k]=cl(v,0,mx);if(c.r[k]===mx)c.r[k]=null};
const fuBack=()=>{if(UPK){uPkClose();if(uc)uRender();return}
 if(UL.solo){trans(()=>{UL.solo=false;fuHome()},-1);return}
 if(uc){trans(()=>{uc=null;fuHome()},-1)}else goHub()};
const indom=(c,R)=>{const v=SL(c,'Espírito Indomável');if(!v)return;uPk({t:'Espírito Indomável',items:[],form:`<p class="ytip">Você gastou um Ponto de Fabula. Escolha um bônus:</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn r" data-ind="hp">+${5*v} PV</button><button type="button" class="btn r" data-ind="mp">+${5*v} PM</button><button type="button" class="btn" data-zpx>Tirar um status (toque nele)</button></div>`});
 document.querySelectorAll('[data-ind]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.ind;const R2=uCalc(c);setR(c,R2,k,R2[k]+5*v);save();uPkClose();uRender();toast('+'+5*v+(k==='hp'?' PV':' PM'))}))};
function uClick(e){if(typeof SYS==='undefined'||SYS!=='fu')return;const t=e.target.closest('[data-ux]');if(!t)return;const a=t.dataset.ux,d=t.dataset,c=uc;
 if(a==='new'){trans(()=>{uc=uFix(uNovo());db.unshift(uc);save();UT='geral';uRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-ux="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;uc=uFix(f);UT='geral';UARM='';uRender()},1);return}
 if(a==='del'){e.stopPropagation();if(UARM===d.id){fcTrash(d.id);UARM='';save();fuHome()}else{UARM=d.id;fuHome();setTimeout(()=>{if(UARM===d.id&&!uc){UARM='';if(SYS==='fu'&&!uc&&!UL.solo)fuHome()}},3000)}return}
 if(a==='regras'){trans(()=>{UL.solo=true;uRender()},1);return}
 if(a==='retry'){UERR='';uRender();return}
 if(a==='lm'){UL.mode=d.m;uRender();return}
 if(!c)return;
 if(a==='tab'){if(d.k===UT)return;const ks=UTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(UT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{UT=nt;UARM='';uRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=uCalc(c);
 if(a==='st'){const p=d.p,dv=+d.d;
  if(p==='r.hp'||p==='r.mp'||p==='r.ip'){const k=p.slice(2);setR(c,R,k,R[k]+dv)}
  else if(p==='fp')c.fp=Math.max(0,c.fp+dv);
  else if(p==='sorte')c.sorte=cl(c.sorte+dv,1,20);
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=50)return;x.nv=cl(x.nv+dv,1,10)}
  save();uRender();return}
 if(a==='die'){c.a[d.k]=+d.v;save();uRender();return}
 if(a==='chk'){uCheck(c,R,'Teste de '+AB[d.a]+' + '+AB[d.b],d.a,d.b,0);return}
 if(a==='st1'){const i=c.st.indexOf(d.n);if(i<0)c.st.push(d.n);else c.st.splice(i,1);save();uRender();return}
 if(a==='lvup'){if(c.xp<10||R.nv>=50)return;c.xp-=10;UT='cls';save();if(window.pcWinOn&&pcWinOn()&&window.pcOpenPanel)pcOpenPanel('cls');else uRender();window.scrollTo(0,0);toast('Escolha a classe que sobe de nível (+1 PV e +1 PM já entram).');return}
 if(a==='fpuse'){if(!c.fp)return;c.fp--;save();uRender();toast('1 Ponto de Fabula gasto: role de novo ou some a força do Laço');if(SL(c,'Espírito Indomável'))indom(c,R);return}
 if(a==='dano'){uAsk('Sofrer dano','Quanto de dano?',0,v=>{const real=Math.max(0,v-R.mdr);setR(c,R,'hp',R.hp-real);save();uRender();const R2=uCalc(c);toast('−'+real+' PV'+(R.mdr&&v?' (Maestria Defensiva −'+Math.min(v,R.mdr)+')':'')+(R2.inCrise&&!R.inCrise?' · Você entrou em Crise!':'')+(R2.hp<=0?' · 0 PV: renda-se ou caia':''));if(SL(c,'Absorver PM')&&real)toast('Absorver PM: toque em Usar na aba Combate para recuperar '+2*SL(c,'Absorver PM')+' PM')},{ok:'Aplicar'});return}
 if(a==='cura'){uAsk('Curar','Quantos PV?',0,v=>{setR(c,R,'hp',R.hp+v+(c.arcOn==='Arcano do Carvalho'?5:0));save();uRender()},{ok:'Curar'});return}
 if(a==='desc'){c.r.hp=null;c.r.mp=null;c.st=[];c.arcOn='';save();uRender();toast('Descanso: PV e PM cheios, status removidos');return}
 if(a==='sk'){const x=c.cls[+d.i];const K=CLS(x.id);const s=K&&K.sk.find(z=>z.n===d.n);if(!s)return;const v=cl(n0(x.sk[d.n])+(+d.d),0,s.mx);if(v)x.sk[d.n]=v;else delete x.sk[d.n];save();uRender();return}
 if(a==='cadd'){const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1,sk:{}});save();uRender();return}
 if(a==='cdel'){if(c.cls.length<=1){toast('A ficha precisa de pelo menos uma classe');return}c.cls.splice(+d.i,1);save();uRender();return}
 if(a==='heradd'){const mast=c.cls.filter(x=>x.nv>=10).map(x=>(CLS(x.id)||{}).n);uPk({t:'Habilidades Heroicas',note:mast.length?'Classes dominadas: '+mast.join(', ')+'.':'Você ainda não dominou nenhuma classe (nível 10). Pode anotar mesmo assim.',items:D().her.map(H=>({k:H[0],n:H[0],c:H[1]?'Exige classe':'Para todos',r:H[1]||'',t:H[2],dis:c.her.includes(H[0])?'Já tem':''})),on:k=>{if(!c.her.includes(k))c.her.push(k);const H=D().her.find(x=>x[0]===k);if(H&&/^sp:/.test(H[3])){const n=H[3].slice(3);if(!c.sp.includes(n))c.sp.push(n)}save();uPkClose();uRender();toast(k+' adicionada')}});return}
 if(a==='herdel'){c.her.splice(+d.i,1);save();uRender();return}
 if(a==='arcadd'){uPk({t:'Vincular Arcano',items:D().arc.map(A=>({k:A[0],n:A[0],r:A[1],html:`<p><b>Fusão:</b> ${esc(A[2])}</p><p><b>Dispensa:</b> ${esc(A[3])}</p>`,dis:c.arc.includes(A[0])?'Já tem':''})),on:k=>{if(!c.arc.includes(k))c.arc.push(k);save();uPkClose();uRender()}});return}
 if(a==='arcdel'){const n=c.arc[+d.i];if(c.arcOn===n)c.arcOn='';c.arc.splice(+d.i,1);save();uRender();return}
 if(a==='arcon'){const cost=Math.max(0,40-(R.inCrise?5*SL(c,'Arcano de Emergência'):0));if(R.mp<cost){toast('PM insuficientes');return}setR(c,R,'mp',R.mp-cost);const rg=5*SL(c,'Regeneração Arcana');if(rg)setR(c,R,'hp',R.hp+rg);c.arcOn=d.n;save();uRender();toast(d.n+' invocado: −'+cost+' PM'+(rg?', +'+rg+' PV':''));return}
 if(a==='arcoff'){const A=D().arc.find(x=>x[0]===d.n);c.arcOn='';save();uRender();if(A)uPk({t:'Dispensa: '+d.n,items:[],form:`<p>${esc(A[3])}</p>${/30 de dano|30 de fogo|30 de gelo|30 de raio|30 de dano sombrio|30 de dano de luz/.test(A[3])?`<p class="ytip">Dano: ${30+(R.nv>=40?20:R.nv>=20?10:0)} (inclui o bônus de nível).</p>`:''}<div class="row" style="justify-content:flex-end"><button type="button" class="btn r" data-zpx>Ok</button></div>`});return}
 if(a==='act'){const K=CLS(d.c);const s=K&&K.sk.find(z=>z.n===d.n);if(!s)return;const v=SL(c,s.n),A=s.act;
  if(A.fp){if(c.fp<A.fp){toast('Sem Pontos de Fabula');return}c.fp-=A.fp;save();uRender();toast(s.n+': 1 Ponto de Fabula gasto');if(SL(c,'Espírito Indomável'))indom(c,R);return}
  if(A.rec){Object.entries(A.rec).forEach(([k,m])=>setR(c,uCalc(c),k,uCalc(c)[k]+m*v));save();uRender();toast(s.n+': '+Object.entries(A.rec).map(([k,m])=>'+'+m*v+' '+(k==='hp'?'PV':k==='mp'?'PM':'PI')).join(', '));return}
  if(A.k==='var'){const mx=Math.min(A.mx*v,R.mp);if(mx<=0){toast('PM insuficientes');return}uAsk(s.n,'Quantos PM (de '+A.st+' em '+A.st+', até '+(A.mx*v)+')?',mx,x=>{if(!x)return;setR(c,R,'mp',R.mp-x);save();uRender();toast(s.n+': −'+x+' PM'+(A.st>1?' ('+Math.floor(x/A.st)+' efeito'+(Math.floor(x/A.st)>1?'s':'')+')':''))},{tx:s.t,v:A.st,st:A.st,ok:'Usar'});return}
  if(A.k==='sombra'){const f=R.cur.mig,r=uRnd(f);if(r>=R.hp){setR(c,R,'hp',R.hp-r);save();uRender();if(window.fcRoll)fcRoll({t:s.n,d:[{f,v:r}],b:0,tot:r,sub:'−'+r+' PV',note:'Seus PV chegaram a 0: sem ataque.',tone:'fail',sys:'fu'});return}
   setR(c,R,'hp',R.hp-r);save();uRender();const w=c.wp.find(x=>x.eq)||c.wp[0];const R2=uCalc(c);
   if(w){uCheck(c,R2,s.n+' ('+(w.n||'arma')+')',w.a1,w.a2,n0(w.b)+SL(c,'Maestria Corpo a Corpo')+c.x.pre,{dm:n0(w.dm)+v+r,tp:'sombrio',note:'Perdeu '+r+' PV no d'+f+'; dano extra '+(v+r)})}return}
  if(A.k==='alq'){uPk({t:'Mistura de alquimia',items:[],form:`<p class="ytip">Role d20s e escolha um para o alvo e outro para o efeito.</p><div class="row" style="gap:8px;flex-wrap:wrap">${[['Básica',3,2],['Avançada',4,3],['Superior',5,4]].map(([n,ip,k])=>`<button type="button" class="btn r" data-alq="${ip}" data-k="${k}"${R.ip<ip?' disabled':''}>${n} · ${ip} PI</button>`).join('')}</div>`});
   document.querySelectorAll('[data-alq]').forEach(b=>b.addEventListener('click',()=>{const ip=+b.dataset.alq,k=+b.dataset.k;setR(c,uCalc(c),'ip',uCalc(c).ip-ip);save();uPkClose();uRender();const dd=Array.from({length:k},()=>({f:20,v:uRnd(20)}));if(window.fcRoll)fcRoll({t:'Mistura de alquimia',d:dd,b:0,tot:0,sub:dd.map(x=>x.v).join(' · '),note:'Escolha um dado para o alvo e outro para o efeito. −'+ip+' PI',sys:'fu'})}));return}
  if(A.k==='resistir'){const mx=Math.max(0,...c.lacos.map(l=>(l.e||[]).filter(Boolean).length));const cu=v*mx;setR(c,R,'hp',R.hp+cu);save();uRender();toast(s.n+': +'+cu+' PV (SL '+v+' × Laço '+mx+')');return}
  if(A.mp){if(R.mp<A.mp){toast('PM insuficientes');return}setR(c,R,'mp',R.mp-A.mp);save();uRender();
   if(A.chk){const [x,y]=A.chk.split('+');uCheck(c,uCalc(c),s.n,x,y,(A.bsl?v:0),{note:'−'+A.mp+' PM'});return}
   if(A.heal){toast(s.n+': −'+A.mp+' PM · o aliado recupera '+A.heal*v+' PV');return}
   toast(s.n+': −'+A.mp+' PM');return}
  if(A.chk){const [x,y]=A.chk.split('+');uCheck(c,R,s.n,x,y,A.bsl?v:0);return}
  return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const b=n0(w.b)+(w.dist?SL(c,'Maestria à Distância'):SL(c,'Maestria Corpo a Corpo'))+c.x.pre;const dm=n0(w.dm)+(R.inCrise?2*SL(c,'Adrenalina'):0)+(c.arcOn==='Arcano da Espada'?5:0);
  const fr=has(c,'Frenesi')&&['Briga','Adaga','Mangual','Arremesso'].includes(w.cat);
  uCheck(c,R,w.n||'Ataque',w.a1,w.a2,b,{dm,tp:c.arcOn==='Arcano da Espada'?'sem tipo':w.tp||'físico',frenesi:fr,note:'Compare com a Defesa do alvo'});return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();uRender();return}
 if(a==='wnew'){c.wp.push({id:uUid(),n:'Nova arma',cat:'',a1:'dex',a2:'mig',b:0,dm:4,tp:'físico',eq:1});save();uRender();return}
 if(a==='wadd'){uPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1],r:'【'+AB[w[3]]+' + '+AB[w[4]]+'】'+(w[5]?' +'+w[5]:'')+' · HR + '+w[6]+(w[9]?' · marcial':''),t:(w[7]===2?'Duas mãos':'Uma mão')+', '+(w[8]==='d'?'à distância':'corpo a corpo')+'. Preço '+w[2]+' z.'})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;c.wp.push({id:uUid(),n:w[0],cat:w[1],a1:w[3],a2:w[4],b:w[5],dm:w[6],tp:'físico',dist:w[8]==='d'?1:0,eq:1});save();uPkClose();uRender();toast(w[0]+' adicionada')}});return}
 if(a==='ipi'){const it=D().ipi.find(x=>x[0]===d.n);if(!it)return;if(R.ip<it[1]){toast('PI insuficientes');return}setR(c,R,'ip',R.ip-it[1]);
  const k=it[3];let msg=it[0]+': −'+it[1]+' PI';
  if(k==='mp50'||k==='hp50'){const K=k==='mp50'?'mp':'hp';const sf=K==='hp'?5*SL(c,'Fórmula Secreta'):5*SL(c,'Fórmula Secreta');const R2=uCalc(c);setR(c,R2,K,R2[K]+50+sf);msg+=' · +'+(50+sf)+(K==='hp'?' PV':' PM')+' (em você)'}
  if(k==='st'&&c.st.length){uPk({t:'Tônico: qual status?',items:c.st.map(n=>({n})),on:n=>{c.st=c.st.filter(x=>x!==n);save();uPkClose();uRender();toast(n+' removido')}})}
  if(k==='dm10')msg+=' · '+(10+SL(c,'Fórmula Secreta'))+' de dano no alvo';
  save();uRender();toast(msg);return}
 if(a==='cast'){const s=D().SP[d.n];if(!s)return;const tg=+d.t||1;const cost=s.mp*(s.xt?tg:1);
  if(R.mp<cost){if(!has(c,'Vismagus')){toast('PM insuficientes');return}if(R.hp<=cost*2){toast('Vismagus: PV insuficientes');return}setR(c,R,'hp',R.hp-cost*2);toast('Vismagus: pagou '+cost*2+' PV')}else setR(c,R,'mp',R.mp-cost);
  save();uRender();const R2=uCalc(c);
  if(s.of){const b=c.x.mag+(R.arcW?2*SL(c,'Artilharia Mágica'):0);const dm=/^HR\+(\d+)$/.exec(s.dm||'');const ad=(R.inCrise?2*SL(c,'Adrenalina'):0);
   uCheck(c,R2,s.n,'ins','wlp',b,{dm:dm?+dm[1]+ad:null,tp:s.tp,note:'Compare com a Defesa Mágica · −'+cost+' PM',dnote:s.op?'Oportunidade: '+s.op:''});return}
  if(/^cura/.test(s.dm||'')){const v=R.nv>=40?60:R.nv>=20?50:40;toast(s.n+': −'+cost+' PM · cada alvo recupera '+v+' PV');return}
  if(s.dm&&/^\d+$/.test(s.dm)){toast(s.n+': −'+cost+' PM · '+s.dm+' de dano');return}
  if(s.n==='Aposta'){const n=Math.max(1,Math.floor(cost/10));const f=R2.cur.wlp;const dd=Array.from({length:n},()=>({f,v:uRnd(f)}));const best=Math.max(...dd.map(x=>x.v));if(window.fcRoll)fcRoll({t:'Aposta',d:dd,b:0,tot:best,sub:'fica com '+best,note:best===1?'Você perde metade dos PV e PM':best<=3?'Todos envenenados':best<=6?'Todos lentos':best<=8?'Até três criaturas recuperam 50 PV e os status':'30 de dano (role o tipo no d6)',sys:'fu'});return}
  toast(s.n+': −'+cost+' PM');return}
 if(a==='spadd'){const L=Object.keys(R.spMax);const mine=L.filter(k=>SPN[k]);const lim=k=>c.sp.filter(n=>{const s=D().SP[n];return s&&s.cl===k}).length>=(R.spMax[k]||0);
  uPk({t:'Aprender feitiço',cats:Object.values(SPN).filter((v,i)=>Object.keys(SPN)[i]!=='qui'),note:mine.length?'Você aprende: '+mine.map(k=>SPN[k]+' ('+(R.spMax[k]||0)+')').join(', ')+'. Feitiços supremos vêm das Habilidades Heroicas.':'',
   items:D().sp.filter(s=>s.cl!=='qui').map(s=>({k:s.n,n:(s.of?'✦ ':'')+s.n,c:SPN[s.cl],r:s.mp+(s.xt?' × T':'')+' PM',t:s.t+(s.op?'\nOportunidade: '+s.op:''),dis:c.sp.includes(s.n)?'Já tem':''})),
   on:(k,b)=>{if(!c.sp.includes(k))c.sp.push(k);save();b.disabled=true;b.textContent='Aprendido';const it=UPK.items.find(x=>x.k===k);if(it)it.dis='Já tem';const s=D().SP[k];if(s&&lim(s.cl)&&!R.spMax.extra)toast('Atenção: passou do limite de '+SPN[s.cl]);else toast('Feitiço aprendido')}});return}
 if(a==='spdel'){c.sp=c.sp.filter(x=>x!==d.n);save();uRender();return}
 if(a==='ladd'){c.lacos.push({n:'',e:['','','']});save();uRender();return}
 if(a==='ldel'){c.lacos.splice(+d.i,1);save();uRender();return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();uRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();uRender();return}
}
document.addEventListener('click',uClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='fu')return;if(e.key==='Escape'&&UPK){uPkClose();if(uc)uRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.uk;if(!p||!uc||SYS!=='fu')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.un)v=v===''?0:n0(v);uSet(uc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='fu')return;
 const p=t.dataset&&t.dataset.uk;if(!p||!uc)return;
 if(t.type==='checkbox'){uSet(uc,p,t.checked?1:0);save();uRender();return}
 if(t.tagName==='SELECT'){uSet(uc,p,t.value);if(/^cls\.\d+\.id$/.test(p)){uc.cls[+p.split('.')[1]].sk={}}save();uRender();return}
 if(t.dataset.un){save();uRender()}});
window.fuSum=c=>{c=uFix(c);let R=null;try{if(UD)R=uCalc(c)}catch(e){}const k=c._c||{};const hM=R?R.hpMax:k.hpMax||0,mM=R?R.mpMax:k.mpMax||0;
 const hp=c.r.hp==null?hM:n0(c.r.hp),mp=c.r.mp==null?mM:n0(c.r.mp);
 return {sis:'fu',n:c.nome||'',jg:c.jogador||'',r:c.ident||'',k:k.cn||'',nv:R?R.nv:k.nv||lvl(c),pv:[hp,hM,0],pm:[mp,mM,0],df:R?R.def:k.def||8,cd:(c.st||[]).map(n=>[n,'-']),gx:[['Def',String(R?R.def:k.def||8)],['DM',String(R?R.mdef:k.mdef||8)],['Inic',sg(R?R.ini:k.ini||0)],['PI',(c.r.ip==null?(R?R.ipMax:k.ipMax||6):c.r.ip)+'/'+(R?R.ipMax:k.ipMax||6)],['Fabula',String(c.fp||0)]]}};
window.fuRefresh=()=>{if(uc)uRender()};
window.fuPC={id:'fu',key:'fc_pcdock_fu',on:()=>typeof SYS!=='undefined'&&SYS==='fu'&&!!uc&&!UL.solo&&!!UD,tabs:()=>UTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>uc?uBody(k,uc,uCalc(uc)):''};
window.fuHome=fuHome;window.fuBack=fuBack;window.fuSheetOpen=()=>!!uc||UL.solo;window.fuReset=()=>{uc=null;UL.solo=false;uPkClose();document.documentElement.classList.remove('fu');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.fuCur=()=>uc;
window.fuView=(cp,keep)=>{uc=uFix(cp);if(!keep)UT='geral';UARM='';UL.solo=false;uRender()};
window.FUDBG={get c(){return uc},calc:c=>uCalc(c||uc),fix:uFix,load:uLoad,get D(){return UD}};
})();
// ===== Fabula Ultima (fim) =====
;FCM.ok('fu');
