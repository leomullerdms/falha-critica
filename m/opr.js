// Falha Crítica · parte "OP RPG" (m/opr.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== OP RPG (início) =====
;(function(){
// Ficha do OP RPG (sistema de fã de One Piece, por Brendo Neves): Livro do Jogador 2.1 e Guia do Narrador 2.0.
// Dados e texto dos livros chegam compactados em OPR_Z (opr_data.js) ou no arquivo opr.dat (versão publicada), e só são abertos quando o sistema é usado.
// Fichas ficam em db com sis:'opr'. Controles: data-yx (ações) e data-yk (campos).
let yc=null,YT='geral',YARM='',YPK=null,YD=null,YLD=null,YERR='';
const YL={b:'lj',c:-1,s:-1,q:'',solo:false,hit:''};
const AK=['for','des','con','sab','pre','von'];
const AN={for:'Força',des:'Destreza',con:'Constituição',sab:'Sabedoria',pre:'Presença',von:'Vontade'};
const AB={for:'FOR',des:'DES',con:'CON',sab:'SAB',pre:'PRE',von:'VON'};
const SKL=[['Atletismo','for'],['Acrobacia','des'],['Furtividade','des'],['Prestidigitação','des'],['História','sab'],['Investigação','sab'],['Medicina','sab'],['Natureza','sab'],['Sobrevivência','sab'],['Atuação','pre'],['Enganação','pre'],['Intimidação','pre'],['Persuasão','pre'],['Provocação','pre'],['Haki','von'],['Intuição','von'],['Percepção','von'],['Sobrenatural','von'],['Sorte','von']];
const YTABS=[['geral','Geral'],['per','Perícias'],['com','Combate'],['est','Habilid.'],['tec','Técnicas'],['itn','Itens'],['pers','Notas'],['liv','Livros']];
const XP=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const GL=[1,3,6,9,12,16,20];
const ESTAG=['Desconhecidos','Notoriedade Local','Fama Regional','Renome na Grand Line','Fama Mundial'];
const IND={'Singularidades Suaves':1,'Singularidades Médias':3,'Singularidades Fortes':4,'Defeitos Suaves':1,'Defeitos Médios':3,'Defeitos Fortes':4};
const AKT=['','Paramecia','Logia','Zoan Comum','Zoan Ancestral','Zoan Mítica'];
// armas comuns (Cap. 8.4). mar: dano de arma marcial = desarmado um passo acima
const WP=[
 ['Desarmado','Corpo a corpo','desarm','Contundente',''],
 ['Adaga / Kunai','Cortante','1d4','Cortante ou Perfurante','Acuidade e Arremesso (6/15 m)'],
 ['Daito Katana','Cortante','1d6','Cortante','Acuidade e Versátil (1d8)'],
 ['Espada Montante','Cortante','2d6','Cortante','Alcance, Arma de Cerco, Duas Mãos e Pesada'],
 ['Katana','Cortante','1d6','Cortante','Acuidade'],
 ['Kogatana','Cortante','1d4','Cortante','Acuidade'],
 ['Machado','Cortante','1d6','Cortante','Arremesso (6/15 m)'],
 ['Machado Grande','Cortante','1d12','Cortante','Alcance, Duas Mãos e Pesada'],
 ['Nodachi','Cortante','1d8','Cortante','Alcance, Duas Mãos e Pesada'],
 ['Rapieira','Cortante','1d6','Cortante ou Perfurante','Acuidade'],
 ['Sabre','Cortante','1d6','Cortante',''],
 ['Shikomizue','Cortante','1d6','Cortante','Acuidade'],
 ['Bastão','Marcial','mar','Contundente','Alcance e Duas Mãos'],
 ['Kanabo / Tacape','Marcial','mar','Contundente ou Perfurante','Arma de Cerco, Duas Mãos e Pesada'],
 ['Luva de Ferro','Marcial','mar','Contundente ou Perfurante',''],
 ['Nunchaku','Marcial','mar','Contundente','Acuidade'],
 ['Par de Tonfas','Marcial','mar','Contundente','Duas Mãos'],
 ['Pistola','Fogo','1d8','Munição (esférica: Contundente)','Distância (9/15 m) e Munição'],
 ['Mosquete','Fogo','1d8','Munição (esférica: Contundente)','Distância (18/24 m), Munição e Duas Mãos'],
 ['Canhão / Bazuca','Fogo','3d10','Munição (bola de chumbo: Contundente)','Distância (21/30 m), Duas Mãos, Munição, Pesada e Recarga'],
 ['Escopeta','Fogo','3d8','Contundente (Salvaguarda de DES CD 16)','Cone de 3 m, Duas Mãos, Munição e Recarga · 10 munições por disparo'],
 ['Metralhadora','Fogo','4d6','Perfurante (Salvaguarda de DES CD 16)','Cone de 6 m, Duas Mãos, Munição e Recarga · 20 munições por disparo'],
 ['Arco / Estilingue','Especial','1d6','Munição (flecha: Perfurante)','Distância (18/24 m), Duas Mãos e Munição'],
 ['Chicote','Especial','1d6','Cortante','Acuidade e Alcance'],
 ['Dinamite','Especial','3d6','Fogo (Salvaguarda de DES CD 16)','Arremesso (7,5 m) · 1,5 m de raio'],
 ['Escudo de Ferro','Especial','1d4','Contundente','+1 na CR'],
 ['Foice','Especial','1d8','Cortante','Alcance e Duas Mãos'],
 ['Lança','Especial','1d10','Perfurante','Alcance, Duas Mãos e Arremesso (6/12 m)'],
 ['Mangual','Especial','1d10','Perfurante','Arma de Cerco e Pesada'],
 ['Martelo de Guerra','Especial','1d12','Contundente','Arma de Cerco, Duas Mãos e Pesada'],
 ['Naginata / Alabarda','Especial','1d10','Cortante','Alcance, Pesada e Versátil (1d12)'],
 ['Shuriken','Especial','1d4','Perfurante','Acuidade e Arremesso (6/12 m)'],
 ['Tridente','Especial','1d10','Perfurante','Alcance e Duas Mãos'],
 ['Zarabatana','Especial','1','Perfurante (dardo)','Distância (6/9 m) e Munição']];
const DSTEP=['1','1d4','1d6','1d8','1d10','1d12','2d6'];
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=n=>(n>=0?'+':'−')+Math.abs(n);
const md=v=>Math.floor((n0(v)-10)/2);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const yUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const D=()=>YD?YD.d:null;
const yRnd=(f=20)=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%f}catch(e){return 1+Math.floor(Math.random()*f)}};
// ---------- carregar os livros ----------
const yLoad=()=>{if(YD)return Promise.resolve(YD);if(YLD)return YLD;
 YLD=(async()=>{if(typeof DecompressionStream==='undefined')throw new Error('Este navegador é antigo demais para abrir o livro. Atualize o navegador.');
  let b=typeof OPR_Z==='string'&&OPR_Z?OPR_Z:'';
  if(!b){const r=await fetch('opr.dat'+(window.OPR_V?'?v='+window.OPR_V:''));if(!r.ok)throw new Error('Não deu para baixar o livro. Confira a internet.');b=(await r.text()).trim()}
  const bin=Uint8Array.from(atob(b),ch=>ch.charCodeAt(0));
  const txt=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  YD=JSON.parse(txt);
  // índice de busca dos livros
  YD.ix=[];['lj','gn'].forEach(b=>YD.c[b].forEach((c,ci)=>c.s.forEach((s,si)=>YD.ix.push({b,ci,si,n:s.n.trim(),cn:c.n,t:norm(s.n+' '+s.t)}))));
  return YD})();
 YLD.catch(e=>{YLD=null;YERR=e&&e.message||'erro'});return YLD};
window.oprLoad=yLoad;
// ---------- dados ----------
const ESP=id=>{const d=D();return d&&d.esp.find(x=>x.id===id)||null};
const EST=id=>{const d=D();return d&&d.est.find(x=>x.id===id)||null};
const byN=(L,n)=>(L||[]).find(x=>x.n===n)||null;
const attrOf=s=>{const t=norm(s);return AK.filter(k=>t.includes(norm(AN[k])))};
const pvBase=e=>{const m=String(e&&e.pv||'').match(/(\d+)/);return m?+m[1]:10};
const mDesl=s=>{const m=String(s||'').replace(',','.').match(/([\d.]+)\s*metros?/);return m?+m[1]:0};
const tCost=t=>{const m=String(t||'').match(/\n\|[^|\n]*\|\s*(\d+)\s*\|/);return m?+m[1]:0};
const hakiCost=t=>{const m=String(t||'').match(/Requisito:\s*(\d+)\s*PA/);return m?+m[1]:0};
const dice=s=>{const m=String(s||'').replace(/\s/g,'').match(/\d*d\d+(?:[+-]\d+)?/i);return m?m[0]:''};
// ---------- ficha ----------
const yNovo=()=>({id:yUid(),sis:'opr',v:1,nome:'',jogador:'',campanha:'',nv:1,xp:'',esp:'hum',var:'',mes:['',''],rara:'',est:'',set:0,ap:'',af:'',prof:'',ant:'',
 a:{for:10,des:10,con:10,sab:10,pre:10,von:10}});
const yFix=c=>{c.sis='opr';if(window.fcAtq)fcAtq.load(c);c.v=1;
 ['nome','jogador','campanha','xp','esp','var','rara','est','ap','af','prof','ant','alc','sonho','cam','trip','cargo','alt','peso','idade','cod','notas','apar','pers','bel'].forEach(k=>{c[k]??=''});
 c.nv=cl(n0(c.nv)||1,1,20);c.set=nn(c.set);if(!Array.isArray(c.mes))c.mes=['',''];
 c.a??={};AK.forEach(k=>{c.a[k]=cl(n0(c.a[k]??10)||10,1,30)});
 c.svx??={};c.svo??={};c.pk??={};SKL.forEach(([n])=>{const s=c.pk[n]||{};c.pk[n]={p:cl(n0(s.p),0,2),o:n0(s.o)}});
 c.hb??={};['ina','h1','h2','h3'].forEach(k=>{c.hb[k]??=''});if(!Array.isArray(c.hb.x))c.hb.x=[];
 c.cr??={};c.cr.m??='pad';c.cr.esc=!!c.cr.esc;c.cr.o=n0(c.cr.o);
 c.x??={};['pv','pp','ini','desl','pt'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};c.r.pv??=null;c.r.pp??=null;c.r.tpv=nn(c.r.tpv);c.r.dv=nn(c.r.dv);
 c.exa=cl(n0(c.exa),0,6);if(!Array.isArray(c.cond))c.cond=[];
 if(!Array.isArray(c.wp))c.wp=[{id:yUid(),n:'Desarmado',dn:'desarm',ty:'Contundente',pr:'',at:'for',p:true,o:0}];
 if(!Array.isArray(c.tec))c.tec=[];if(!Array.isArray(c.tsk))c.tsk=[];
 if(!Array.isArray(c.trn))c.trn=[];if(!Array.isArray(c.ind))c.ind=[];if(!Array.isArray(c.mae))c.mae=[];
 c.haki??={};c.haki.pa=nn(c.haki.pa);if(!Array.isArray(c.haki.t))c.haki.t=[];['obs','arm','rei'].forEach(k=>{c.haki[k]??=''});
 c.ak??={};['n','tipo','cat','fraq','asp','mp','tr','notas'].forEach(k=>{c.ak[k]??=''});
 if(!Array.isArray(c.inv))c.inv=[];
 if(!Array.isArray(c.feit))c.feit=[];
 return c};
const est=c=>EST(c.est);
const tset=c=>{const e=est(c);if(!e||!e.ts.length)return null;return e.ts[Math.min(c.set,e.ts.length-1)]};
const primOpts=c=>{const e=est(c);return e?attrOf(e.ap):[]};
const hasHB=(c,n)=>[c.hb.ina,c.hb.h1,c.hb.h2,c.hb.h3].concat(c.hb.x).includes(n);
function yCalc(c){const R={},E=est(c),S=ESP(c.esp),T=tset(c);
 R.m={};AK.forEach(k=>R.m[k]=md(c.a[k]));const M=R.m;
 R.pb=2+Math.floor((c.nv-1)/4);R.tier=ESTAG[Math.floor((c.nv-1)/4)];
 R.ex=c.exa*2;
 const po=primOpts(c);R.ap=po.includes(c.ap)?c.ap:(po[0]||'for');
 const sv=E?attrOf(E.sv):[];R.sv={};AK.forEach(k=>{const p=sv.includes(k)||!!c.svx[k];R.sv[k]={p,st:sv.includes(k),b:M[k]+(p?R.pb:0)+n0(c.svo[k])}});
 R.sk={};SKL.forEach(([n,a])=>{const s=c.pk[n];R.sk[n]={a,p:s.p,b:M[a]+(s.p===2?2*R.pb:s.p===1?R.pb:0)+s.o}});
 R.dv=E?E.dvn:8;
 let pvb=pvBase(S);if(c.esp==='mes'){const a=ESP(c.mes[0]),b=ESP(c.mes[1]);if(a&&b)pvb=Math.floor((pvBase(a)+pvBase(b))/2)}
 R.pvb=pvb;
 R.pvMax=Math.max(1,R.dv+pvb+M.con+(c.nv-1)*(Math.floor(R.dv/2)+1+M.con)+(hasHB(c,'Robusto')?3*c.nv:0)+c.x.pv);
 R.ppMax=Math.max(0,4*c.nv+c.x.pp);
 R.cur={pv:c.r.pv==null?R.pvMax:cl(n0(c.r.pv),-R.pvMax,R.pvMax),pp:c.r.pp==null?R.ppMax:cl(n0(c.r.pp),0,R.ppMax)};
 // CR
 const HA=window.fcAtq?fcAtq.ar(c):null,HS=window.fcAtq?fcAtq.sh(c,'opr'):null;R.ha=HA;R.hs=HS;
 const crm=c.cr.m==='cg'&&!HA&&hasHB(c,'Corpo de Guerreiro')?'cg':c.cr.m==='do'&&hasHB(c,'Defesa Ofensiva')?'do':'pad';R.crm=crm;
 let cr=10+M.des;
 if(crm==='cg')cr=10+Math.max(1,M[R.ap])+Math.min(M.con,c.nv===1?1:Math.floor(c.nv/2));
 if(crm==='do')cr=10+M[R.ap]+Math.floor(R.pb/2)+(c.nv>=13?2:c.nv>=5?1:0);
 R.cr=cr+(c.cr.esc?(HS?n0(HS.def):1):0)+(HA?n0(HA.def):0)+c.cr.o;
 R.ini=M.des+c.x.ini;
 let ds=mDesl(S&&S.desl);if(c.esp==='mes'){const a=ESP(c.mes[0]),b=ESP(c.mes[1]);ds=Math.max(mDesl(a&&a.desl),mDesl(b&&b.desl),9)}
 R.desl=Math.max(0,(ds||9)+c.x.desl-1.5*c.exa);R.nado=mDesl(S&&S.nado);
 R.grau=GL.filter(l=>l<=c.nv).length;
 // técnicas
 let tk=R.ap;if(T){const a=attrOf(T.cd.split('modificador de').pop());if(a.length)tk=a.includes(R.ap)?R.ap:a[0]}
 R.tk=tk;R.cd=8+R.pb+M[tk];R.ta=R.pb+M[tk];
 R.tec=[];if(T){T.tab.forEach(r=>{if(r.lv<=c.nv){const t=byN(T.tc,r.c)||T.tc.find(x=>norm(x.n)===norm(r.c));if(t&&!c.tsk.includes(t.n))R.tec.push(Object.assign({src:'est',lv:r.lv},t,{g:r.g}))}
  if(r.x&&r.xl&&r.xl<=c.nv){const t=byN(T.ta,r.x)||T.ta.find(x=>norm(x.n)===norm(r.x));if(t&&!c.tsk.includes(t.n))R.tec.push(Object.assign({src:'est',lv:r.xl,aux:true},t))}})}
 // desarmado
 const ud=hasHB(c,'Corpo de Guerreiro')?(c.nv>=16?4:c.nv>=11?3:c.nv>=6?2:1):0;R.desarm=DSTEP[ud];R.marcial=DSTEP[Math.min(6,ud+1)];
 // treinamento
 const d=D();
 R.ptRec=3*Math.floor(Math.min(c.nv,10)/2)+(S&&S.cult?Math.max(0,M.sab):0)+c.x.pt;
 R.ptGas=c.trn.reduce((s,n)=>{const t=d&&byN(d.trn,n);return s+(t?tCost(t.t):0)},0);
 R.paGas=c.haki.t.reduce((s,n)=>{const t=d&&byN(d.haki,n);return s+(t?hakiCost(t.t):0)},0);
 R.ind={s:0,d:0};c.ind.forEach(n=>{const t=d&&byN(d.ind,n);if(!t)return;const v=IND[t.c]||0;if(t.c.startsWith('Sing'))R.ind.s+=v;else R.ind.d+=v});
 R.indMax=5+(c.rara==='Clone'?3:0);
 R.hbMax=Math.min(3,c.nv);
 R.carga=10*c.a.for;
 R.xpNext=c.nv<20?XP[c.nv]:null;
 c._c={pvMax:R.pvMax,ppMax:R.ppMax,cr:R.cr,ini:R.ini,cd:R.cd,desl:R.desl,pb:R.pb,en:S?S.n:'',sn:E?E.n:''};
 return R}
// ---------- pedacinhos de interface ----------
const yBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const yStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-yx="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-yx="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const yIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-yk="${p}"${o.n?' data-yn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const yTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-yk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const ySel=(p,v,opts,lb)=>`<select data-yk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const yChk=(p,on,lb)=>`<label class="fck"><input type="checkbox" data-yk="${p}" ${on?'checked':''}> ${lb}</label>`;
const yRoll=(b,n)=>`data-yx="roll" data-b="${b}" data-n="${esc(n)}"`;
const yTheme=on=>{const L=document.documentElement.classList;L.toggle('opr',!!on);if(on){L.remove('hubm','cl','rup','op','fm')}};
// texto do livro → HTML: "## " subtítulo, "|" linha de tabela, "■ " subtítulo de característica, "**x**" negrito
const yTxt=(t,hl)=>{const L=String(t||'').split('\n');let h='',tb=[];
 const mk=s=>{let x=esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/&lt;([^&]{2,60})&gt;/g,'<b class="yvar">$1</b>');if(hl){const re=new RegExp('('+hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');x=x.replace(re,'<mark>$1</mark>')}return x};
 const ft=()=>{if(!tb.length)return;const w=Math.max(...tb.map(r=>r.length));h+=`<div class="ytbw"><table class="ytb">${tb.map((r,i)=>`<tr>${r.map((x,j)=>i===0&&tb.length>1?`<th>${mk(x)}</th>`:`<td${j===r.length-1&&r.length<w?` colspan="${w-r.length+1}"`:''}>${mk(x)}</td>`).join('')}</tr>`).join('')}</table></div>`;tb=[]};
 L.forEach(l=>{if(l.startsWith('|')){tb.push(l.slice(1).split(' | ').map(x=>x.trim()));return}ft();
  if(l.startsWith('## '))h+=`<h4 class="yh">${mk(l.slice(3))}</h4>`;
  else if(l.startsWith('■ '))h+=`<h5 class="yh5">${mk(l.slice(2))}</h5>`;
  else if(l.trim()){l=l.replace(/\s*\|\s*/g,' — ');const m=l.match(/^([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^:.]{1,46}):\s(.+)$/);h+=m?`<p><b>${mk(m[1])}:</b> ${mk(m[2])}</p>`:`<p>${mk(l)}</p>`}});
 ft();return h};
const yDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${yTxt(t)}</div>${o.foot||''}</details>`;
// ---------- telas ----------
const YAV=`<div class="yav" role="note"><b>Livro em desenvolvimento</b><span>O OP RPG ainda não tem versão final. Regras, números e textos podem mudar até o lançamento, e a ficha será atualizada junto.</span></div>`;

const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo o livro…')}</p></div>`;
function oprHome(){SYS='opr';yTheme(true);yc=null;YL.solo=false;yPkClose();
 $('#ttl').textContent='OP RPG';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');$('#nav').hidden=true;
 const L=db.filter(x=>x.sis==='opr');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-yx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-yx="livros"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Livros</b><small>Livro do Jogador e Guia do Narrador, com busca</small></span></button>${YAV}${bkBanner()}`+
  (L.length?L.map(c=>{yFix(c);const k=c._c||{};return `<div class="card" data-yx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}${c.alc?` <small class="yalc">“${esc(c.alc)}”</small>`:''}</div><div class="mut">${esc([k.en,k.sn].filter(Boolean).join(' · '))}${k.en||k.sn?' · ':''}Nível ${c.nv}</div></div><button class="btn" data-yx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${YARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar o seu pirata.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',`<p class="mut" style="margin:14px 4px 0;font-size:12.5px">Baseado no Livro do Jogador 2.1 e no Guia do Narrador 2.0 do OP RPG, sistema de fã criado por Brendo Neves.</p>`+bkFoot());
 yLoad().catch(()=>{})}
const yBody=(k,c,R)=>k==='geral'?yGeral(c,R):k==='per'?yPer(c,R):k==='com'?yCom(c,R):k==='est'?yEst(c,R)+yPers(c,R):k==='tec'?yTec(c,R):k==='itn'?yItn(c,R):k==='pers'?yNot(c,R):yLiv();
function yRender(){const c=yc;if(!c&&!YL.solo)return;SYS='opr';yTheme(true);
 const n=$('#nav');
 if(YL.solo){$('#ttl').textContent='Livros';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=YTABS.map(([k,l])=>`<button data-yx="tab" data-k="${k}" class="${YT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 if(!YD){$('#app').innerHTML=YERR&&!YLD?`<div class="empty"><div class="big">Não deu para abrir o livro</div><p>${esc(YERR)}</p><button class="btn r" data-yx="retry">Tentar de novo</button></div>`:loading();
  yLoad().then(()=>{if(SYS==='opr'&&(yc||YL.solo))yRender()}).catch(()=>{if(SYS==='opr')yRender()});return}
 const y=window.scrollY;
 if(YL.solo){$('#app').innerHTML=yLiv();return}
 yFix(c);const R=yCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(YPK)yPkDraw();return}
 $('#app').innerHTML=yBody(YT,c,R);
 window.scrollTo(0,y);if(YPK)yPkDraw()}
function yGeral(c,R){const d=D(),E=est(c),S=ESP(c.esp),T=tset(c);let h=(window.mesaRow?mesaRow(c):'')+YAV;
 const vars=S&&S.var?S.var:[];
 const po=primOpts(c);
 h+=yBox('Personagem',`${yIn('Nome','nome',c.nome)}<div class="g2">${yIn('Alcunha','alc',c.alc,{ph:'Ex.: “Mão de Ferro”'})}${yIn('Jogador','jogador',c.jogador)}</div>
  <div class="g2"><div><label>Espécie</label>${ySel('esp',c.esp,d.esp.map(e=>[e.id,e.n]),'Espécie')}</div>${vars.length?`<div><label>Variante</label>${ySel('var',c.var,[['','— escolha —'],...vars.map(v=>[v.n,v.n])],'Variante')}</div>`:`<div><label>Variação rara</label>${ySel('rara',c.rara,[['','Nenhuma'],...d.rare.map(r=>[r.n,r.n])],'Variação rara')}</div>`}</div>
  ${c.esp==='mes'?`<div class="g2"><div><label>Espécie de origem 1</label>${ySel('mes.0',c.mes[0],[['','— escolha —'],...d.esp.filter(e=>e.id!=='mes').map(e=>[e.id,e.n])])}</div><div><label>Espécie de origem 2</label>${ySel('mes.1',c.mes[1],[['','— escolha —'],...d.esp.filter(e=>e.id!=='mes').map(e=>[e.id,e.n])])}</div></div>`:''}
  ${vars.length?`<div class="g2"><div><label>Variação rara</label>${ySel('rara',c.rara,[['','Nenhuma'],...d.rare.map(r=>[r.n,r.n])],'Variação rara')}</div><div></div></div>`:''}
  <div class="g2"><div><label>Estilo de Combate</label>${ySel('est',c.est,[['','— escolha —'],...d.est.map(e=>[e.id,e.n])],'Estilo de Combate')}</div>${E&&E.ts.length>1?`<div><label>Caminho</label>${ySel('set',c.set,E.ts.map((t,i)=>[i,t.p||t.sub]),'Caminho')}</div>`:po.length>1?`<div><label>Atributo primário</label>${ySel('ap',R.ap,po.map(k=>[k,AN[k]]),'Atributo primário')}</div>`:`<div><label>Atributo primário</label><input value="${E?AN[R.ap]:''}" readonly tabindex="-1"></div>`}</div>
  ${E&&E.ts.length>1&&po.length>1?`<div class="g2"><div><label>Atributo primário</label>${ySel('ap',R.ap,po.map(k=>[k,AN[k]]),'Atributo primário')}</div><div></div></div>`:''}
  <div class="g2"><div><label>Profissão</label>${ySel('prof',c.prof,[['','Nenhuma'],...d.prof.map(p=>[p.n,p.n])],'Profissão')}</div><div><label>Antecedente</label>${ySel('ant',c.ant,[['','— escolha —'],...d.ant.map(p=>[p.n,p.n])],'Antecedente')}</div></div>
  <div class="cla"><div class="cla-n"><b>Nível ${c.nv}</b><small>Proficiência ${sg(R.pb)} · ${esc(R.tier)}</small></div>${yStep('nv',c.nv,{dn:c.nv<=1,up:c.nv>=20,lb:'Nível'})}</div>
  <div class="g2">${yIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo nível</label><input value="${R.xpNext==null?'Nível máximo':R.xpNext.toLocaleString('pt-BR')+' PE'}" readonly tabindex="-1"></div></div>`+
  (!E?`<p class="ytip">Escolha um Estilo de Combate para preencher Dado de Vida, salvaguardas, características e técnicas.</p>`:''));
 h+=yBox('Atributos',`<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${yRoll(R.m[k]-R.ex,'Teste de '+AN[k])} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]}</b>${yStep('a.'+k,c.a[k],{dn:c.a[k]<=1,up:c.a[k]>=30,lb:AN[k]})}<button type="button" class="ysv${R.sv[k].p?' on':''}" ${yRoll(R.sv[k].b-R.ex,'Salvaguarda de '+AN[k])}>Salv. ${sg(R.sv[k].b)}</button></div>`).join('')}</div>
  <p class="ytip">Distribuição padrão: 15, 14, 13, 12, 10, 8 (ou 4d6, somando os 3 maiores). Depois some o ajuste da espécie (+1 em dois ou +2 em um) e o do antecedente (+2 em um).${E?' Salvaguardas do estilo: '+esc(E.sv)+'.':''}</p>
  <div class="ysvx">${AK.map(k=>R.sv[k].st?'':yChk('svx.'+k,!!c.svx[k],'Salv. '+AB[k])).join('')}</div>`);
 h+=fcEfeitosH(c,'data-yk');
 return h}
function yPer(c,R){
 let h=yBox('Perícias',`<p class="ytip">Toque no valor para rolar. P = proficiente, E = especialista (proficiência dobrada).${est(c)?' Estilo: '+esc(est(c).per):''}</p>`+
  AK.filter(a=>SKL.some(s=>s[1]===a)).map(a=>`<div class="ypg"><div class="ypgh">${AN[a]}</div>${SKL.filter(s=>s[1]===a).map(([n])=>{const s=R.sk[n];return `<div class="ysk"><button type="button" class="ysv2" ${yRoll(s.b-R.ex,n)}>${sg(s.b)}</button><span class="ysn"><b>${n}</b></span><span class="ytg"><button type="button" class="ftg${s.p===1?' on':''}" data-yx="prof" data-n="${esc(n)}" data-v="1" aria-pressed="${s.p===1}" aria-label="Proficiente em ${n}">P</button><button type="button" class="ftg${s.p===2?' on':''}" data-yx="prof" data-n="${esc(n)}" data-v="2" aria-pressed="${s.p===2}" aria-label="Especialista em ${n}">E</button></span><input class="yso" data-yk="pk.${esc(n)}.o" data-yn="1" type="number" inputmode="numeric" value="${c.pk[n].o||''}" placeholder="+0" aria-label="Outros bônus em ${n}"></div>`}).join('')}</div>`).join(''));
 const P=D().prof.find(p=>p.n===c.prof);
 h+=yBox('Passivas',`<div class="ystat"><div><small>Percepção passiva</small><b>${10+R.sk['Percepção'].b}</b></div><div><small>Intuição passiva</small><b>${10+R.sk['Intuição'].b}</b></div><div><small>Investigação passiva</small><b>${10+R.sk['Investigação'].b}</b></div></div>`);
 return h}
// descanso, dado de vida e ajustes, fora da aba (a janela é do ficha.js)
window.oprRec=c=>{const R=yCalc(c);return `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-yx="dlong">Descanso longo</button><button type="button" class="btn" data-yx="rdv">Gastar dado de vida</button></div>
  <div class="mut" style="margin-top:6px">Dado de Vida <b>d${R.dv}</b> · ${c.nv-c.r.dv} de ${c.nv} disponíveis · PV base da espécie ${R.pvb}${hasHB(c,'Robusto')?' · Robusto +'+3*c.nv:''}</div>
  <div class="g3" style="margin-top:10px">${yIn('PV extra','x.pv',c.x.pv,{n:1})}${yIn('PP extra','x.pp',c.x.pp,{n:1})}${yIn('PT extra','x.pt',c.x.pt,{n:1})}</div>
  <p class="ytip">PV no 1º nível = d${R.dv} máximo + ${R.pvb} da espécie + CON. Nos níveis seguintes a ficha usa a média do dado (${Math.floor(R.dv/2)+1}) + CON; se você rolou, ajuste em “PV extra”.</p>`};
function yCom(c,R){let h='';
 const wrow=(w,i)=>{const base=w.dn==='desarm'?R.desarm:w.dn==='mar'?R.marcial:w.dn;const at=AK.includes(w.at)?w.at:'for';const b=R.m[at]+(w.p?R.pb:0)+n0(w.o);const dm=base+(R.m[at]?(R.m[at]>0?'+':'')+R.m[at]:'');
  return `<div class="ywp"><div class="ywh"><input data-yk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-yx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-yx="atk" data-i="${i}">Atacar ${sg(b-R.ex)}</button><span class="ywd">${esc(dm)} <small>${esc(w.ty||'')}</small></span></div>
  <div class="g4"><div><label>Atributo</label>${ySel('wp.'+i+'.at',at,AK.map(k=>[k,AB[k]]),'Atributo')}</div><div><label>Dano</label><input data-yk="wp.${i}.dn" value="${esc(w.dn==='desarm'?'desarmado':w.dn==='mar'?'marcial':w.dn)}" aria-label="Dado de dano"></div><div><label>Bônus</label><input data-yk="wp.${i}.o" data-yn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0"></div><div class="ywp-p">${yChk('wp.'+i+'.p',!!w.p,'Prof.')}</div></div>
  ${w.pr?`<div class="mut ywpr">${esc(w.pr)}</div>`:''}</div>`};
 const hc=hasHB(c,'Corpo de Guerreiro'),ho=hasHB(c,'Defesa Ofensiva');
 if(R.cur.pv<=0)h+=yBox('Caído',`<div class="ydown ${R.cur.pv<=-R.pvMax?'dead':''}"><b>${R.cur.pv<=-R.pvMax?'Morto':'Inconsciente'}</b><small>${R.cur.pv<=-R.pvMax?'Os PV negativos chegaram ao máximo de PV.':'Com 0 PV o personagem fica inconsciente. Dano extra vira PV negativo; ao chegar a −'+R.pvMax+' ele morre.'}</small></div>`);
 h+=yBox('Em jogo',`<div class="ystat">
  <div><small>CR</small><b>${R.cr}</b></div>
  <button type="button" ${yRoll(R.ini-R.ex,'Iniciativa')}><small>Iniciativa</small><b>${sg(R.ini)}</b></button>
  <div><small>Deslocamento</small><b>${String(R.desl).replace('.',',')} m</b></div>
  <div><small>Proficiência</small><b>${sg(R.pb)}</b></div>
  <div><small>CD das Técnicas</small><b>${R.cd}</b></div>
  <div><small>Grau máximo</small><b>${R.grau}º</b></div></div>
  <div class="yexa"><div><b>Exaustão ${c.exa}</b><small>${c.exa?(c.exa>=6?'Desmaio':'−'+R.ex+' em testes de d20 · −'+String(1.5*c.exa).replace('.',',')+' m de deslocamento'):'Sem exaustão'}</small></div>${yStep('exa',c.exa,{dn:c.exa<=0,up:c.exa>=6,lb:'Exaustão'})}</div>
  ${R.nado?`<p class="ytip">Nado ${String(R.nado).replace('.',',')} m · Carga ${R.carga} kg</p>`:`<p class="ytip">Carga ${R.carga} kg</p>`}`);
 h+=yBox('Defesa',`<div class="ycr"><b>${R.cr}</b><div><label>Cálculo</label>${ySel('cr.m',R.crm,[['pad','Padrão: 10 + DES'],['cg','Corpo de Guerreiro',!hc],['do','Defesa Ofensiva',!ho]],'Cálculo da CR')}</div></div>
  <div class="g2" style="margin-top:8px"><div class="ywp-p">${yChk('cr.esc',c.cr.esc,R.hs?esc(R.hs.n)+' ('+sg(n0(R.hs.def))+')':'Escudo (+1)')}</div>${yIn('Outros bônus','cr.o',c.cr.o,{n:1})}</div>${R.ha?`<p class="ytip">Armadura: <b>${esc(R.ha.n)}</b> (${sg(n0(R.ha.def))}, já somado).</p>`:''}
  <p class="ytip">${R.crm==='cg'?'Corpo de Guerreiro: 10 + '+AN[R.ap]+' (mín. +1) + CON, limitado à metade do nível. Só sem armadura.':R.crm==='do'?'Defesa Ofensiva: 10 + '+AN[R.ap]+' + metade da proficiência'+(c.nv>=5?' + Guarda Aprimorada':'')+'. Precisa empunhar a Arma Favorita.':'Escolha Corpo de Guerreiro ou Defesa Ofensiva nas Habilidades Básicas (aba Habilid.) para outro cálculo.'}</p>`);
 h+=yBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-yx="wadd">+ Arma da lista</button></div>${window.fcAtq?fcAtq.bar('opr'):''}
  <p class="ytip">Corpo a corpo usa FOR; à distância, DES. Acuidade deixa usar DES; com a Arma Favorita você pode trocar pelo atributo primário (${AN[R.ap]}). Desarmado: ${R.desarm}${hasHB(c,'Corpo de Guerreiro')?' (Corpo de Guerreiro)':''}; arma marcial: ${R.marcial}.${c.af?' Arma Favorita: '+esc(c.af)+'.':''}</p>`);
 h+=yBox('Condições',`<div class="ychips">${c.cond.map((n,i)=>`<button type="button" class="ychip" data-yx="cinfo" data-n="${esc(n)}">${esc(n)}<i data-yx="cdel" data-i="${i}" aria-label="Remover ${esc(n)}">✕</i></button>`).join('')||'<span class="mut">Nenhuma condição.</span>'}</div>
  <button type="button" class="btn" style="margin-top:8px" data-yx="cadd">+ Condição</button>`);
 h+=yBox('Testes de morte e descanso',`<p class="ytip">No OP RPG não há testes de morte: com 0 PV você fica inconsciente; dano extra acumula PV negativos até o seu máximo de PV. Descanso longo recupera todos os PV e PP, metade dos Dados de Vida e 1 nível de exaustão (com exaustão, recupera só metade dos PP).</p>`);
 return h}
function yEst(c,R){const d=D(),E=est(c),T=tset(c);if(!E)return yBox('Estilo de Combate','<p class="mut">Escolha um Estilo de Combate na aba Geral.</p>')+yHB(c,R);
 let h=yBox(E.n,`<div class="ykv"><span><small>Dado de Vida</small><b>d${E.dvn}</b></span><span><small>Atributo primário</small><b>${esc(E.ap)}</b></span><span><small>Salvaguardas</small><b>${esc(E.sv)}</b></span></div>
  <p><b>Armas:</b> ${esc(E.eq||'—')}</p><p><b>Perícias:</b> ${esc(E.per)}</p><p><b>Arma Favorita:</b> ${esc(E.af)}</p>${yIn('Sua Arma Favorita','af',c.af,{ph:'Ex.: pistola, “Corporal”'})}<p><b>Equipamento inicial:</b> ${esc(E.eqi||'—')}</p>`,'yest');
 h+=yHB(c,R);
 h+=yBox('Características de Combate',E.ft.filter(f=>f.n!=='Técnicas').map(f=>yDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=c.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=c.nv?'':'a partir do '+f.lv+'º nível'})).join(''));
 h+=yBox('Maestrias',`${c.mae.map((m,i)=>{const M=byN(d.mae,m.n);if(!M)return '';return `<div class="ymae"><div class="ymh"><b>${esc(M.n)}</b><button type="button" class="fsx" data-yx="mdel" data-i="${i}" aria-label="Remover maestria">✕</button></div><div class="mut">${esc(M.rq)}</div>${M.tr.map(t=>yDet(t.n,t.t,{pre:`<input type="checkbox" data-yx="mtr" data-i="${i}" data-n="${esc(t.n)}" ${m.tr.includes(t.n)?'checked':''} aria-label="Tenho ${esc(t.n)}">`})).join('')}</div>`}).join('')||'<p class="mut">Nenhuma maestria. Elas são aprendidas a partir do 4º nível, com os requisitos de cada uma.</p>'}
  <button type="button" class="btn" data-yx="madd">+ Maestria</button>`);
 return h}
function yHB(c,R){const d=D(),E=est(c);const ina=E?(E.hbi.match(/“([^”]+)”/g)||[]).map(x=>x.slice(1,-1)):[];
 const opt=(k,lbl,lock)=>{const v=c.hb[k];const H=byN(d.hb,v);return `<div class="yhb${lock?' off':''}"><div class="yhbh"><label>${lbl}</label>${lock?'<small>no '+lock+'º nível</small>':''}</div>${ySel('hb.'+k,v,[['','— escolha —'],...(k==='ina'?ina.map(n=>[n,n]):d.hb.map(h=>[h.n,h.n,h.n!==v&&hasHB(c,h.n)]))],lbl)}${H?yDet('Ver regra',H.t):''}</div>`};
 return yBox('Habilidades Básicas',`${E?opt('ina','Habilidade Básica Inata'):''}${opt('h1','1º nível',c.nv<1?1:0)}${opt('h2','2º nível',c.nv<2?2:0)}${opt('h3','3º nível',c.nv<3?3:0)}
  ${c.hb.x.map((n,i)=>`<div class="yhb"><div class="yhbh"><label>Extra (no lugar de um AVA)</label><button type="button" class="fsx" data-yx="hbxdel" data-i="${i}" aria-label="Remover">✕</button></div>${ySel('hb.x.'+i,n,[['','— escolha —'],...d.hb.map(h=>[h.n,h.n])])}</div>`).join('')}
  ${c.nv>=4&&c.hb.x.length<2?`<button type="button" class="btn" data-yx="hbxadd">+ HB no lugar de um AVA</button>`:''}
  <p class="ytip">Não dá para escolher a mesma HB duas vezes. Com o Narrador de acordo, um Aumento no Valor de Atributo pode virar uma HB (até 2 vezes).</p>`)}
function yTec(c,R){const T=tset(c);
 const card=(t,i,own)=>{const dn=dice(t.dn);const pc=n0(t.pp);
  return `<div class="ytc${t.aux?' aux':''}"><div class="ytch"><span class="ytg2">${t.aux?'Auxiliar':(t.g||'?')+'º grau'}</span><b>${esc(t.n)}</b><span class="ytpp">${pc} PP</span></div>
   <div class="ytcm">${t.al?`<span><small>Alcance</small>${esc(t.al)}</span>`:''}${t.du?`<span><small>Duração</small>${esc(t.du)}</span>`:''}${t.dn?`<span><small>Dano</small>${esc(t.dn)}</span>`:''}${t.rq?`<span class="w"><small>Requisito</small>${esc(t.rq)}</span>`:''}</div>
   <div class="row ytcb"><button type="button" class="btn r" data-yx="tuse" data-pp="${pc}" data-n="${esc(t.n)}">Usar (${pc} PP)</button>${/jogada de ataque/i.test(t.d||'')?`<button type="button" class="btn" data-yx="tatk" data-n="${esc(t.n)}" data-dn="${esc(dn)}">Ataque ${sg(R.ta-R.ex)}</button>`:''}${dn&&!/jogada de ataque/i.test(t.d||'')?`<button type="button" class="btn" data-yx="tdmg" data-n="${esc(t.n)}" data-dn="${esc(dn)}">Dano ${esc(dn)}</button>`:''}${/Salvaguarda/i.test(t.d||'')?`<span class="ytcd">CD ${R.cd}</span>`:''}</div>
   ${yDet('Descrição',t.d||'',{right:own?`<button type="button" class="fsx" data-yx="tdel" data-i="${i}" aria-label="Apagar técnica">✕</button>`:`<button type="button" class="fsx" data-yx="tskip" data-n="${esc(t.n)}" title="Trocar por uma técnica própria">Trocar</button>`})}
   ${t.ac!=null?`<div class="mut ytac">Ataque Combinado ${t.ac?'possível':'impossível'}</div>`:''}</div>`};
 let h=yBox('Técnicas',`<div class="ystat ystat4"><div><small>CD</small><b>${R.cd}</b></div><div><small>Ataque</small><b>${sg(R.ta)}</b></div><div><small>Grau máximo</small><b>${R.grau}º</b></div><div><small>PP</small><b>${R.cur.pp}/${R.ppMax}</b></div></div>
  <p class="ytip">${T?esc(T.cd)+' '+(T.p?'Conjunto: '+esc(T.p)+'. ':''):'Escolha um Estilo de Combate para receber as técnicas dele. '}Técnicas são usadas uma vez por turno (as de ação bônus são exceção). Sem PP, a sobrecarga deixa usar uma Técnica de Combate e dá exaustão igual ao grau.</p>
  <div class="rbar pm"><i style="width:${R.ppMax?R.cur.pp/R.ppMax*100:0}%"></i></div>`);
 const ce=R.tec.filter(t=>!t.aux),ae=R.tec.filter(t=>t.aux);
 const sk=c.tsk.length?`<p class="ytip">Trocadas por técnicas próprias: ${c.tsk.map(n=>`<button type="button" class="ychip" data-yx="tunskip" data-n="${esc(n)}">${esc(n)} ↺</button>`).join(' ')}</p>`:'';
 h+=yBox('Do Estilo',(ce.concat(ae).map(t=>card(t)).join('')||'<p class="mut">Nenhuma técnica ainda.</p>')+sk);
 const ak=c.tec.map((t,i)=>[t,i]).filter(([t])=>t.src==='akuma'),ow=c.tec.map((t,i)=>[t,i]).filter(([t])=>t.src!=='akuma');
 h+=yBox('Akuma no Mi e próprias',`${ak.map(([t,i])=>card(t,i,true)).join('')}${ow.map(([t,i])=>card(t,i,true)).join('')}${c.tec.length?'':'<p class="mut">Crie aqui técnicas da Akuma no Mi ou técnicas próprias de estilo (Cap. 6).</p>'}
  ${YPK&&YPK.k==='tnew'?'':`<button type="button" class="btn" data-yx="tnew">+ Criar técnica</button>`}`);
 return h}
function yPers(c,R){const d=D(),S=ESP(c.esp),V=S&&S.var?byN(S.var,c.var):null,P=byN(d.prof,c.prof),A=byN(d.ant,c.ant);let h='';
 if(S){h+=yBox('Espécie: '+S.n+(V?' · '+V.n:''),`<div class="ykv"><span><small>PV base</small><b>${pvBase(S)||'—'}</b></span><span><small>Deslocamento</small><b>${esc(String(S.desl||'').replace(/\.$/,''))}</b></span><span><small>Nado</small><b>${esc(String(S.nado||'—').replace(/\.$/,''))}</b></span><span><small>Preconceito</small><b>${esc(String(S.pre||'').replace(/\.$/,''))}</b></span></div>
  <p class="mut">${esc(S.aj||'')} · Tamanho: ${esc(S.tam||'')}</p>
  ${S.ben.map(b=>yDet(b.n,b.t,{sub:'Benefício'})).join('')}${(V?V.ben:[]).map(b=>yDet(b.n,b.t,{sub:'Variante'})).join('')}${S.dif.map(b=>yDet(b.n,b.t,{sub:'Dificuldade'})).join('')}
  ${S.cult?yDet('Traços Culturais',S.cult):''}${S.anc?yDet('Ancestralidade',S.anc):''}${(S.box||[]).filter(b=>!/Cobra/.test(b.n)||/Kuja/.test(c.var)).map(b=>yDet(b.n,b.t)).join('')}
  ${c.rara?(()=>{const r=byN(d.rare,c.rara);return r?r.tr.map(t=>yDet(t.n,t.t,{sub:'Variação rara: '+r.n})).join(''):''})():''}`)}
 h+=yBox('Profissão',P?yDet(P.n,P.t):'<p class="mut">Sem profissão. Escolha na aba Geral.</p>');
 h+=yBox('Antecedente',A?yDet(A.n,A.t):'<p class="mut">Escolha o antecedente na aba Geral.</p>');
 const ind=c.ind.map((n,i)=>{const t=byN(d.ind,n);return t?yDet(t.n,t.t,{sub:t.c.replace(/s /,' ').replace(/s$/,'').replace('Médio','Médio')+' · '+IND[t.c]+(IND[t.c]>1?' espaços':' espaço'),right:`<button type="button" class="fsx" data-yx="idel" data-i="${i}" aria-label="Remover">✕</button>`}):''}).join('');
 h+=yBox('Individualidades',`<div class="ykv"><span><small>Espaços de Singularidade</small><b class="${R.ind.s>R.indMax?'ybad':''}">${R.ind.s}/${R.indMax}</b></span><span><small>Espaços de Defeitos</small><b class="${R.ind.d<R.ind.s?'ybad':''}">${R.ind.d}</b></span></div>${ind||'<p class="mut">Nenhuma escolhida.</p>'}
  <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-yx="iadd" data-k="s">+ Singularidade</button><button type="button" class="btn" data-yx="iadd" data-k="d">+ Defeito</button></div>
  <p class="ytip">Suave ocupa 1 espaço, Média 3 e Forte 4. Para cada Singularidade, escolha um Defeito do mesmo nível.</p>
  <div style="margin-top:8px"><label>Código de Honra</label>${ySel('cod',c.cod,[['','Nenhum'],...d.cod.map(x=>[x.n,x.n])],'Código de Honra')}</div>${c.cod&&byN(d.cod,c.cod)?`<p class="ytip">${esc(byN(d.cod,c.cod).t)}</p>`:''}`);
 h+=yBox('Treinamentos',`<div class="ykv"><span><small>PT recebidos</small><b>${R.ptRec}</b></span><span><small>PT gastos</small><b class="${R.ptGas>R.ptRec?'ybad':''}">${R.ptGas}</b></span><span><small>Disponíveis</small><b>${R.ptRec-R.ptGas}</b></span></div>
  ${c.trn.map((n,i)=>{const t=byN(d.trn,n);return t?yDet(t.n,t.t,{sub:t.c+' · '+tCost(t.t)+' PT',right:`<button type="button" class="fsx" data-yx="trdel" data-i="${i}" aria-label="Remover">✕</button>`}):''}).join('')||'<p class="mut">Nenhum treinamento.</p>'}
  <button type="button" class="btn" data-yx="tradd">+ Treinamento</button>
  <p class="ytip">3 PT a cada nível par até o 10º${S&&S.cult?' + modificador de Sabedoria (traço cultural)':''}. Use “PT extra” na aba Geral para PT dados pelo Narrador ou pelo Código de Honra.</p>`);
 h+=yBox('Haki',`<div class="g2">${yIn('Pontos de Ambição (PA)','haki.pa',c.haki.pa,{n:1})}<div><label>PA gastos em talentos</label><input value="${R.paGas}" readonly tabindex="-1"></div></div>
  ${c.haki.t.map((n,i)=>{const t=byN(d.haki,n);return t?yDet(t.n,t.t,{sub:t.tp.replace('Haki d','D').replace(/^D[oa] /,'')+' · '+t.e,right:`<button type="button" class="fsx" data-yx="hkdel" data-i="${i}" aria-label="Remover">✕</button>`}):''}).join('')||'<p class="mut">Nenhum talento de Haki.</p>'}
  <button type="button" class="btn" data-yx="hkadd">+ Talento de Haki</button>
  <div class="g3" style="margin-top:8px">${yTx('Observação','haki.obs',c.haki.obs,'Estágio, anotações',2)}${yTx('Armamento','haki.arm',c.haki.arm,'Estágio, anotações',2)}${yTx('Rei','haki.rei',c.haki.rei,'Se tiver',2)}</div>`);
 h+=yBox('Akuma no Mi',`<div class="g2">${yIn('Nome da fruta','ak.n',c.ak.n,{ph:'Ex.: Fruta da Borracha'})}<div><label>Tipo</label>${ySel('ak.tipo',c.ak.tipo,AKT.map(x=>[x,x||'— nenhuma —']),'Tipo')}</div></div>
  ${c.ak.tipo?`<div class="g2">${yIn('Categoria','ak.cat',c.ak.cat,{ph:'C, B, A ou S'})}${yIn('Aspecto Inato','ak.asp',c.ak.asp)}</div>
  ${yTx('Manifestações de Poder','ak.mp',c.ak.mp,'',2)}${yTx(/Zoan/.test(c.ak.tipo)?'Traços e Points':'Traços','ak.tr',c.ak.tr,'',2)}${yTx('Fraquezas','ak.fraq',c.ak.fraq,'Mar, kairoseki…',2)}${yTx('Anotações','ak.notas',c.ak.notas,'',2)}
  <p class="ytip">As técnicas da fruta ficam na aba Técnicas (“Criar técnica” → origem Akuma no Mi). Regras completas no Capítulo 6 do Livro do Jogador.</p><button type="button" class="btn" data-yx="go" data-b="lj" data-c="Akuma no Mi">Abrir o Capítulo 6</button>`:''}`);
 return h}
function yItn(c,R){let h='';
 h+=yBox('Equipamento',`<div class="g2">${yIn('Bellys (฿)','bel',c.bel,{ph:'0'})}</div>${fcKg.box(c,'yk',R.carga,'fale com o mestre sobre a penalidade')}
  ${fcKg.head(c)}${c.inv.map((x,i)=>`<div class="yinv ykg"><input data-yk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-yk="inv.${i}.q" data-yn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade">${fcKg.in("yk",i,x)}<button type="button" class="fsx" data-yx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')}
  <button type="button" class="btn" data-yx="invadd">+ Item</button>`);
 return h}
function yNot(c,R){const d=D();let h='';
 h+=yBox('Detalhes',`<div class="g2">${yIn('Sonho','sonho',c.sonho,{ph:'Ex.: encontrar o All Blue'})}<div><label>Caminho</label>${ySel('cam',c.cam,[['','— escolha —'],...d.cam.map(x=>[x.n,x.n+' ('+x.s+')'])],'Caminho')}</div></div>
  ${c.cam&&byN(d.cam,c.cam)?`<p class="ytip">${esc(byN(d.cam,c.cam).t)}</p>`:''}
  <div class="g2">${yIn('Tripulação','trip',c.trip)}${yIn('Cargo','cargo',c.cargo,{ph:'Ex.: capitão, navegador'})}</div>
  <div class="g3">${yIn('Altura','alt',c.alt)}${yIn('Peso','peso',c.peso)}${yIn('Idade','idade',c.idade)}</div>
  ${yTx('Aparência e personalidade','pers',c.pers,'Como ele é, como fala, do que gosta…',3)}`);
 return fcNotasH(c,'data-yk',{ap:null,pe:null,ge:'notas'},h)}
// ---------- livros ----------
function yLiv(){const C=YD.c;
 const bk=`<div class="yseg" role="tablist">${[['lj','Livro do Jogador'],['gn','Guia do Narrador']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${YL.b===k}" class="${YL.b===k?'on':''}" data-yx="lb" data-b="${k}">${l}</button>`).join('')}</div>`;
 const srch=`<div class="ysrch"><input type="search" id="ylq" value="${esc(YL.q)}" placeholder="Buscar nos dois livros" aria-label="Buscar nos livros" enterkeyhint="search"><button type="button" class="btn" data-yx="lq">Buscar</button></div>`;
 if(YL.q&&YL.c<0){const q=norm(YL.q);const R=q.length<2?[]:YD.ix.filter(x=>x.t.includes(q)).slice(0,60);
  return `<div class="yliv">${srch}<p class="mut">${R.length?R.length+(R.length>=60?'+':'')+' seções com “'+esc(YL.q)+'”':'Nada encontrado para “'+esc(YL.q)+'”.'}</p>${R.map(x=>`<button type="button" class="ylr" data-yx="lo" data-b="${x.b}" data-c="${x.ci}" data-s="${x.si}"><small>${x.b==='lj'?'Jogador':'Narrador'} · ${esc(C[x.b][x.ci].n)}</small><b>${esc(x.n)}</b><span>${esc(snip(C[x.b][x.ci].s[x.si].t,YL.q))}</span></button>`).join('')}<button type="button" class="btn" data-yx="lqx">Limpar busca</button></div>`}
 if(YL.c<0)return `<div class="yliv">${YAV}${srch}${bk}${C[YL.b].map((c,i)=>`<button type="button" class="ylc" data-yx="lc" data-c="${i}"><b>${esc(c.n)}</b><small>${c.s.length} ${c.s.length>1?'seções':'seção'}</small></button>`).join('')}<p class="ytip">OP RPG é um sistema de fã criado por Brendo Neves (Discord OP RPG · oprpgd20). One Piece pertence a Eiichiro Oda, Shueisha e Toei Animation.</p></div>`;
 const ch=C[YL.b][YL.c];
 if(YL.s<0)return `<div class="yliv"><button type="button" class="ylback" data-yx="lup">‹ ${YL.b==='lj'?'Livro do Jogador':'Guia do Narrador'}</button><h3 class="ylt">${esc(ch.n)}</h3>${ch.s.map((s,i)=>`<button type="button" class="ylc${s.n.startsWith('   ')?' sub':''}" data-yx="ls" data-s="${i}"><b>${esc(s.n.trim())}</b></button>`).join('')}</div>`;
 const s=ch.s[YL.s],pv=ch.s[YL.s-1],nx=ch.s[YL.s+1];
 const hs=s.t.split('\n').filter(l=>l.startsWith('## ')).map(l=>l.slice(3));
 return `<div class="yliv"><button type="button" class="ylback" data-yx="lup">‹ ${esc(ch.n)}</button><h3 class="ylt">${esc(s.n.trim())}</h3>${hs.length>4?`<details class="ytoc"><summary>Nesta seção (${hs.length})</summary>${hs.map((x,i)=>`<button type="button" data-yx="lh" data-i="${i}">${esc(x)}</button>`).join('')}</details>`:''}<div class="ytx ylbody">${yTxt(s.t,YL.hit)}</div>
  <div class="row ylnav">${pv?`<button type="button" class="btn" data-yx="ls" data-s="${YL.s-1}">‹ ${esc(pv.n.trim())}</button>`:'<span></span>'}${nx?`<button type="button" class="btn" data-yx="ls" data-s="${YL.s+1}">${esc(nx.n.trim())} ›</button>`:''}</div></div>`}
const snip=(t,q)=>{const T=String(t).replace(/^## |\n## |\|/g,' ');const i=norm(T).indexOf(norm(q));if(i<0)return T.slice(0,120);const a=Math.max(0,i-50);return (a?'…':'')+T.slice(a,a+150).replace(/\s+/g,' ')+'…'};
// ---------- seletor (lista com busca) ----------
function yPk(o){YPK=Object.assign({q:'',cat:''},o);yPkDraw()}
function yPkClose(){YPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>w.remove(),180)}document.body.style.overflow=''}
const yPkItems=()=>{const q=norm(YPK.q);return YPK.items.filter(x=>(!YPK.cat||x.c===YPK.cat)&&(!q||norm(x.n+' '+(x.c||'')+' '+(x.t||'')).includes(q))).slice(0,150)};
const yPkList=()=>{const L=yPkItems();return L.length?L.map((x,i)=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${yTxt(x.t||'')}</div></details><button type="button" class="btn r" data-ypk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function yPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(!w){w=document.createElement('div');w.id='ypk';document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(e.target===w){yPkClose();return}const b=e.target.closest('[data-ypk]');if(b&&!b.disabled){const k=b.dataset.ypk,f=YPK&&YPK.on;if(f)f(k);return}if(e.target.closest('[data-ypx]'))yPkClose()});
  w.addEventListener('input',e=>{if(e.target.id==='ypkq'){YPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=yPkList()}});
  w.addEventListener('change',e=>{if(e.target.id==='ypkc'){YPK.cat=e.target.value;w.querySelector('.ypkl').innerHTML=yPkList()}})}
 const cats=[...new Set(YPK.items.map(x=>x.c).filter(Boolean))];
 if(YPK.form){w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(YPK.t)}"><div class="ypkh"><b>${esc(YPK.t)}</b><button type="button" data-ypx aria-label="Fechar">✕</button></div><div class="ypkb">${YPK.form}</div></div>`}
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(YPK.t)}"><div class="ypkh"><b>${esc(YPK.t)}</b><button type="button" data-ypx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="ypkq" type="search" placeholder="Buscar" value="${esc(YPK.q)}" aria-label="Buscar">${cats.length>1?`<select id="ypkc" aria-label="Categoria"><option value="">Todas</option>${cats.map(x=>`<option${YPK.cat===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div><div class="ypkl">${yPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
// ---------- ações ----------
const yGet=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const ySet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
function yDmg(t,expr){if(window.fcEx){const x=fcEx(expr);if(x.ok){fcRoll({t,d:x.d,b:x.b,tot:Math.max(0,x.tot),sub:x.sub});return}}toast(t+': '+expr)}
const oprBack=()=>{if(YPK){yPkClose();return}
 if(YL.solo){if(YL.s>=0){YL.s=-1;YL.hit='';yRender();return}if(YL.c>=0||YL.q){YL.c=-1;YL.q='';yRender();return}trans(()=>{YL.solo=false;oprHome()},-1);return}
 if(yc&&YT==='liv'&&(YL.s>=0||YL.c>=0||YL.q)){if(YL.s>=0){YL.s=-1;YL.hit=''}else{YL.c=-1;YL.q=''}yRender();return}
 if(yc){trans(()=>{yc=null;oprHome()},-1)}else goHub()};
function yClick(e){if(typeof SYS==='undefined'||SYS!=='opr')return;const t=e.target.closest('[data-yx]');if(!t)return;const a=t.dataset.yx,d=t.dataset,c=yc;
 if(a==='new'){trans(()=>{yc=yFix(yNovo());db.unshift(yc);save();YT='geral';yRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-yx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;yc=yFix(f);YT='geral';YARM='';yRender()},1);return}
 if(a==='del'){e.stopPropagation();if(YARM===d.id){fcTrash(d.id);YARM='';save();oprHome()}else{YARM=d.id;oprHome();setTimeout(()=>{if(YARM===d.id&&!yc){YARM='';if(SYS==='opr'&&!yc&&!YL.solo)oprHome()}},3000)}return}
 if(a==='livros'){trans(()=>{YL.solo=true;YL.c=-1;YL.s=-1;YL.q='';yRender()},1);return}
 if(a==='retry'){YERR='';yRender();return}
 // livros
 if(a==='lb'){YL.b=d.b;YL.c=-1;YL.s=-1;yRender();return}
 if(a==='lc'){YL.c=+d.c;YL.s=-1;yRender();window.scrollTo(0,0);return}
 if(a==='ls'){YL.s=+d.s;YL.hit='';yRender();window.scrollTo(0,0);return}
 if(a==='lup'){if(YL.s>=0){YL.s=-1;YL.hit=''}else{YL.c=-1}yRender();window.scrollTo(0,0);return}
 if(a==='lq'){const i=document.getElementById('ylq');YL.q=i?i.value.trim():'';YL.c=-1;YL.s=-1;yRender();return}
 if(a==='lqx'){YL.q='';YL.hit='';yRender();return}
 if(a==='lo'){YL.b=d.b;YL.c=+d.c;YL.s=+d.s;YL.hit=YL.q;yRender();setTimeout(()=>{const m=document.querySelector('.ylbody mark');if(m)m.scrollIntoView({block:'center'});else window.scrollTo(0,0)},30);return}
 if(a==='lh'){const h=document.querySelectorAll('.ylbody .yh')[+d.i];if(h)h.scrollIntoView({block:'start'});return}
 if(a==='go'){const C=YD.c[d.b];const ci=C.findIndex(x=>x.n.includes(d.c));YL.b=d.b;YL.c=ci;YL.s=-1;YL.q='';const nt='liv';trans(()=>{YT=nt;yRender();window.scrollTo(0,0)},1);return}
 if(!c)return;
 if(a==='tab'){if(d.k===YT)return;const ks=YTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(YT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{YT=nt;YARM='';yRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=yCalc(c);
 if(a==='roll'){const r=yRnd(),bn=Math.round(+d.b)||0;if(window.fcRoll20){fcRoll20(d.n,r,bn,c.exa?{note:'exaustão −'+2*c.exa+' incluída'}:undefined);return}toast(d.n+': d20 ('+r+') '+sg(bn)+' = '+(r+bn));return}
 if(a==='st'){const p=d.p;let dv=+d.d;
  if(p==='res.pv'){if(dv<0){const t=Math.min(-dv,c.r.tpv);c.r.tpv-=t;dv+=t}c.r.pv=cl(R.cur.pv+dv,-R.pvMax,R.pvMax)}
  else if(p==='res.pp'){c.r.pp=cl(R.cur.pp+dv,0,R.ppMax)}
  else if(p==='tpv'){c.r.tpv=Math.max(0,c.r.tpv+dv)}
  else if(p==='nv'){c.nv=cl(c.nv+dv,1,20);c.r.dv=Math.min(c.r.dv,c.nv)}
  else if(p==='exa'){c.exa=cl(c.exa+dv,0,6)}
  else if(p.startsWith('a.')){const k=p.slice(2);c.a[k]=cl(c.a[k]+dv,1,30)}
  save();yRender();return}
 if(a==='dlong'){c.r.pv=null;c.r.tpv=0;const half=Math.ceil(R.ppMax/2);c.r.pp=c.exa?Math.min(R.ppMax,R.cur.pp+half):null;c.r.dv=Math.max(0,c.r.dv-Math.max(1,Math.floor(c.nv/2)));if(c.exa)c.exa--;save();yRender();toast('Descanso longo: PV'+(c.r.pp==null?' e PP':'')+' recuperados');return}
 if(a==='rdv'){if(c.r.dv>=c.nv){toast('Sem Dados de Vida disponíveis');return}const r=yRnd(R.dv),cu=Math.max(0,r+R.m.con);c.r.dv++;c.r.pv=Math.min(R.pvMax,Math.max(0,R.cur.pv)+cu);save();yRender();if(window.fcRoll)fcRoll({t:'Dado de Vida',d:[{f:R.dv,v:r}],b:R.m.con,tot:cu,sub:r+(R.m.con?(R.m.con>0?' + ':' − ')+Math.abs(R.m.con):'')});else toast('Dado de Vida: +'+cu+' PV');return}
 if(a==='prof'){const s=c.pk[d.n];const v=+d.v;s.p=s.p===v?0:v;save();yRender();return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const at=AK.includes(w.at)?w.at:'for';const b=R.m[at]+(w.p?R.pb:0)+n0(w.o)-R.ex;const base=w.dn==='desarm'?R.desarm:w.dn==='mar'?R.marcial:w.dn;const ex=dice(base)||(/^\d+$/.test(String(base))?String(base):'');
  const dm=ex?ex+(R.m[at]?(R.m[at]>0?'+':'')+R.m[at]:''):'';if(window.fcAtk){fcAtk({t:w.n||'Ataque',n:1,b,mg:20,cm:'mult',mu:2,dmg:dm,dt:'Dano'+(w.ty?' ('+w.ty+')':'')});return}toast((w.n||'Ataque')+' '+sg(b));return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();yRender();return}
 if(a==='wnew'){c.wp.push({id:yUid(),n:'Novo ataque',dn:'1d6',ty:'',pr:'',at:'for',p:true,o:0});save();yRender();return}
 if(a==='wadd'){yPk({t:'Armas',items:WP.map(w=>({k:w[0],n:w[0],c:w[1],r:(w[2]==='mar'?'marcial':w[2]==='desarm'?'desarmado':w[2])+' '+w[3],t:(w[4]?'Propriedades: '+w[4]:'')+(w[2]==='mar'?'\nDano de arma marcial: dano desarmado aumentado em um passo.':'')})),on:k=>{const w=WP.find(x=>x[0]===k);if(!w)return;const dist=/Distância|Fogo/.test(w[4]+w[1])&&!/Arremesso/.test(w[4]);c.wp.push({id:yUid(),n:w[0],dn:w[2],ty:w[3],pr:w[4],at:/Acuidade/.test(w[4])&&R.m.des>R.m.for||dist?'des':'for',p:true,o:0});save();yPkClose();yRender();toast(w[0]+' adicionada')}});return}
 if(a==='cadd'){const L=D().cond;yPk({t:'Condições',items:L.map(x=>({n:x.n,t:x.t,dis:c.cond.includes(x.n)?'Já tem':''})),on:k=>{if(!c.cond.includes(k))c.cond.push(k);save();yPkClose();yRender()}});return}
 if(a==='cdel'){e.stopPropagation();c.cond.splice(+d.i,1);save();yRender();return}
 if(a==='cinfo'){if(e.target.closest('[data-yx="cdel"]'))return;const x=byN(D().cond,d.n);if(x)yPk({t:x.n,items:[],form:`<div class="ytx">${yTxt(x.t)}</div>`});return}
 if(a==='madd'){yPk({t:'Maestrias',items:D().mae.map(m=>({n:m.n,r:m.rq.replace(/\|/g,' '),t:m.rq+'\n'+m.tr.map(t=>'## '+t.n+'\n'+t.t).join('\n'),dis:c.mae.some(x=>x.n===m.n)?'Já tem':''})),on:k=>{c.mae.push({n:k,tr:[]});save();yPkClose();yRender()}});return}
 if(a==='mdel'){c.mae.splice(+d.i,1);save();yRender();return}
 if(a==='mtr'){const m=c.mae[+d.i];if(!m)return;const i=m.tr.indexOf(d.n);if(i<0)m.tr.push(d.n);else m.tr.splice(i,1);save();return}
 if(a==='hbxadd'){c.hb.x.push('');save();yRender();return}
 if(a==='hbxdel'){c.hb.x.splice(+d.i,1);save();yRender();return}
 if(a==='iadd'){const k=d.k;yPk({t:k==='s'?'Singularidades':'Defeitos',items:D().ind.filter(x=>x.c.startsWith(k==='s'?'Sing':'Def')).map(x=>({n:x.n,c:x.c,r:IND[x.c]+(IND[x.c]>1?' espaços':' espaço'),t:x.t,dis:c.ind.includes(x.n)?'Já tem':''})),on:n=>{if(!c.ind.includes(n))c.ind.push(n);save();yPkClose();yRender()}});return}
 if(a==='idel'){c.ind.splice(+d.i,1);save();yRender();return}
 if(a==='tradd'){yPk({t:'Treinamentos',items:D().trn.map(x=>({n:x.n,c:x.c,r:tCost(x.t)+' PT',t:x.t,dis:c.trn.includes(x.n)?'Já tem':''})),on:n=>{if(!c.trn.includes(n))c.trn.push(n);save();yPkClose();yRender()}});return}
 if(a==='trdel'){c.trn.splice(+d.i,1);save();yRender();return}
 if(a==='hkadd'){yPk({t:'Talentos de Haki',items:D().haki.map(x=>({n:x.n,c:x.tp,r:x.e+(hakiCost(x.t)?' · '+hakiCost(x.t)+' PA':''),t:x.t,dis:c.haki.t.includes(x.n)?'Já tem':''})),on:n=>{if(!c.haki.t.includes(n))c.haki.t.push(n);save();yPkClose();yRender()}});return}
 if(a==='hkdel'){c.haki.t.splice(+d.i,1);save();yRender();return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();yRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();yRender();return}
 if(a==='tuse'){const v=+d.pp||0;if(R.cur.pp<v){toast('PP insuficiente ('+R.cur.pp+' de '+v+')');return}c.r.pp=R.cur.pp-v;save();yRender();toast(d.n+': −'+v+' PP');return}
 if(a==='tatk'){if(window.fcAtk){fcAtk({t:d.n,n:1,b:R.ta-R.ex,mg:20,cm:'mult',mu:2,dmg:d.dn||'',dt:'Dano'});return}toast(d.n+' '+sg(R.ta));return}
 if(a==='tdmg'){yDmg(d.n,d.dn);return}
 if(a==='tskip'){e.preventDefault();if(!c.tsk.includes(d.n))c.tsk.push(d.n);save();yRender();toast(d.n+' saiu da lista. Crie a técnica própria no lugar dela.');return}
 if(a==='tunskip'){c.tsk=c.tsk.filter(x=>x!==d.n);save();yRender();return}
 if(a==='tdel'){e.preventDefault();c.tec.splice(+d.i,1);save();yRender();return}
 if(a==='tnew'){yPk({t:'Criar técnica',items:[],form:`<div class="g2"><div><label>Nome</label><input id="ytn" placeholder="Nome da técnica"></div><div><label>Origem</label><select id="yto"><option value="akuma">Akuma no Mi</option><option value="pro">Própria (estilo)</option></select></div></div>
  <div class="g3"><div><label>Tipo</label><select id="ytt"><option value="c">Combate</option><option value="a">Auxiliar</option></select></div><div><label>Grau</label><select id="ytg">${[1,2,3,4,5,6,7].map(g=>`<option${g>R.grau?' disabled':''}>${g}</option>`).join('')}</select></div><div><label>Custo (PP)</label><input id="ytp" type="number" inputmode="numeric" value="2"></div></div>
  <div class="g2"><div><label>Alcance</label><input id="yta" placeholder="Ex.: Até 9 metros, Linha"></div><div><label>Duração</label><input id="ytd" placeholder="Instantâneo"></div></div>
  <div class="g2"><div><label>Dano</label><input id="ytx" placeholder="Ex.: 2d6 de dano Contundente"></div><div><label>Requisito</label><input id="ytr" placeholder="Ação Poderosa"></div></div>
  <div><label>Descrição</label><textarea id="yte" rows="4" placeholder="O que a técnica faz. Escreva “jogada de ataque” ou “Salvaguarda” para ganhar os botões de rolagem."></textarea></div>
  <p class="ytip">Regras de criação no Capítulo 6 (6.4 a 6.8). Técnicas de Combate de estilo têm desconto de metade do grau em PP; Auxiliares, de 1 PP.</p>
  <div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="btn" data-ypx>Cancelar</button><button type="button" class="btn r" id="ytok">Criar</button></div>`});
  const w=document.getElementById('ypk');w.querySelector('#ytok').addEventListener('click',()=>{const v=id=>(w.querySelector(id).value||'').trim();const n=v('#ytn');if(!n){toast('Dê um nome à técnica');return}
   const aux=v('#ytt')==='a';c.tec.push({id:yUid(),src:v('#yto'),n,aux,g:aux?0:+v('#ytg'),pp:n0(v('#ytp')),al:v('#yta'),du:v('#ytd'),dn:v('#ytx'),rq:v('#ytr'),d:v('#yte')});save();yPkClose();yRender();toast('Técnica criada')});return}
}
document.addEventListener('click',yClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='opr')return;if(e.key==='Escape'&&YPK){yPkClose();return}if(e.key==='Enter'&&e.target&&e.target.id==='ylq'){e.preventDefault();YL.q=e.target.value.trim();YL.c=-1;YL.s=-1;yRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.yk;if(!p||!yc||SYS!=='opr')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.yn)v=v===''?0:n0(v);
 if(/^wp\.\d+\.dn$/.test(p)){const s=String(v).trim().toLowerCase();v=s==='desarmado'?'desarm':s==='marcial'?'mar':t.value}
 ySet(yc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target,p=t.dataset&&t.dataset.yk;if(!p||!yc||SYS!=='opr')return;
 if(t.type==='checkbox'){ySet(yc,p,t.checked);save();yRender();return}
 if(t.tagName==='SELECT'){let v=t.value;if(p==='set')v=+v;ySet(yc,p,v);
  if(p==='esp'){yc.var='';if(v!=='mes')yc.mes=['',''];}
  if(p==='est'){yc.set=0;yc.ap='';yc.hb.ina='';yc.tsk=[]}
  save();yRender();return}
 if(t.dataset.yn||t.dataset.kg){save();yRender()}});
window.oprSum=c=>{c=yFix(c);let R=null;try{if(YD)R=yCalc(c)}catch(e){}const k=c._c||{};const pvM=R?R.pvMax:k.pvMax||0,ppM=R?R.ppMax:k.ppMax||0;
 const pv=c.r.pv==null?pvM:n0(c.r.pv),pp=c.r.pp==null?ppM:n0(c.r.pp);
 return {sis:'opr',n:c.nome||'',jg:c.jogador||'',r:k.en||'',k:k.sn||'',nv:c.nv,pv:[pv,pvM,c.r.tpv||0],pm:[pp,ppM,0],df:R?R.cr:k.cr||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CR',String(R?R.cr:k.cr||10)],['Inic',sg(R?R.ini:k.ini||0)],['CD Téc',String(R?R.cd:k.cd||10)],['Prof',sg(R?R.pb:k.pb||2)],['Desl',String(R?R.desl:k.desl||9).replace('.',',')+' m'],['Exaustão',String(c.exa||0)]]}};
window.oprRefresh=()=>{if(yc)yRender()};
window.oprPC={id:'opr',key:'fc_pcdock_opr',on:()=>typeof SYS!=='undefined'&&SYS==='opr'&&!!yc&&!YL.solo&&!!YD,tabs:()=>YTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{est:'Habilidades'},
 body:k=>yc?yBody(k,yc,yCalc(yc)):''};
window.oprHome=oprHome;window.oprBack=oprBack;window.oprSheetOpen=()=>!!yc||YL.solo;window.oprReset=()=>{yc=null;YL.solo=false;yPkClose();const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.oprCur=()=>yc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).opr={cur:()=>typeof SYS!=='undefined'&&SYS==='opr'?yc:null,lv:c=>n0(c.nv),render:()=>yRender(),atr:()=>AK.map(k=>[k,AN[k]]),
 mk:h=>{const b=n0(h.bdan);return {n:h.n,dn:(h.dano||'1d6')+(b?(b>0?'+':'')+b:''),ty:h.tdano||'',pr:h.pr||'',at:h.at||(h.w==='dist'?'des':'for'),p:h.prof!=='0',o:n0(h.batk)}},row:h=>[h.n]};
window.oprView=(cp,keep)=>{yc=yFix(cp);if(!keep)YT='geral';YARM='';YL.solo=false;yRender()};
window.OPRDBG={get c(){return yc},calc:c=>yCalc(c||yc),fix:yFix,load:yLoad,get D(){return D()},L:YL};
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.oprHud=c=>{if(!YD)return null;const R=yCalc(c),ok=()=>{save();yRender()},b=(l,k,v,m,t,p,r=p.slice(4))=>({l,k,v,m,t,ng:r==='pv',set:n=>{c.r[r]=n>=m?null:cl(n,r==='pv'?-m:0,m);ok()},sm:n=>{if(v>=m)c.r[r]=null;ficMx(n,()=>yCalc(c)[r+'Max'],c.x,r);ok()},tp:r==='pv'&&(n=>{c.r.tpv=n;ok()}),dn:n=>`data-yx="st" data-p="${p}" data-d="-${n}"`,up:n=>`data-yx="st" data-p="${p}" data-d="${n}"`});
 return {al:R.cur.pv>0?'':R.cur.pv<=-R.pvMax?'Morto':'Inconsciente',at:AK.map(a=>[AB[a],sg(R.m[a]),R.a?R.a[a]:c.a[a],AN[a],yRoll(R.m[a]-R.ex,'Teste de '+AN[a])]),
 rs:[b('Vida','pv',R.cur.pv,R.pvMax,c.r.tpv,'res.pv'),b('Poder','pm',R.cur.pp,R.ppMax,0,'res.pp')],
 st:[['CR',R.cr],['Iniciativa',sg(R.ini),yRoll(R.ini,'Iniciativa')],['Desloc.',String(R.desl).replace('.',',')+' m'],['Profic.',sg(R.pb)],['CD técnica',R.cd]]}};
})();
// ===== OP RPG (fim) =====
;FCM.ok('opr');
