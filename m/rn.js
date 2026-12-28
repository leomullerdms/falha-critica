// Falha Crítica · parte "Runarcana" (m/rn.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
;(function(){
// Ficha de Runarcana (RPG de fã em Runeterra, base d20) no modelo da ficha de Tormenta20, com cálculos e gastos automáticos.
// Regras resumidas com palavras próprias; dados compactados em rn.dat (gzip/base64), abertos na primeira vez.
// Cada classe, origem, runa e feitiço aponta para a página da wiki oficial com o texto completo.
// Fichas ficam em db com sis:'rn'. Controles: data-rnx (ações) e data-rnk (campos).
let nc=null,NT='geral',NARM='',NPK=null,ND=null,NLD=null,NERR='';
const NL={solo:false,mode:'reg',q:''};
const WIKI='https://wiki.runarcana.org/pt-br/';
const AK=['for','des','con','int','sab','car'];
const AN={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
const AB={for:'FOR',des:'DES',con:'CON',int:'INT',sab:'SAB',car:'CAR'};
const SKL=[['Acrobacia','des'],['Arcanismo','int'],['Atletismo','for'],['Atuação','car'],['Enganação','car'],['Furtividade','des'],['História','int'],['Intimidação','car'],['Intuição','sab'],['Investigação','int'],['Lidar com Animais','sab'],['Medicina','sab'],['Natureza','int'],['Percepção','sab'],['Persuasão','car'],['Prestidigitação','des'],['Religião','int'],['Sobrevivência','sab'],['Tecnologia','int']];
const NTABS=[['geral','Geral'],['per','Perícias'],['com','Combate'],['cls','Habilid.'],['run','Runas'],['mag','Magias'],['itn','Itens'],['pers','Notas'],['liv','Regras']];
const XP=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const RUNLV=[1,8,15],MSLV=[3,5,10,12,17,19];
const PCOST={2:24,3:23,4:22,5:21,6:20,7:19,8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=n=>(n>=0?'+':'−')+Math.abs(n);
const md=v=>Math.floor((n0(v)-10)/2);
const ord=n=>n+'º';
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const slug=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const nUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const nRnd=(f=20)=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%f}catch(e){return 1+Math.floor(Math.random()*f)}};
// ---------- PV a cada nível: média fixa ou rolada no site (com registro para o mestre) ----------
// Igual em m/dnd.js, m/rn.js e m/fm.js (a primeira parte que abrir define window.FCHP).
// Cada nível guarda {f: faces, v: valor, w: quando, m: 1 se a ficha estava ligada a uma mesa, o: rolagens refeitas, kd: as duas do Clã Kamo, h: selo}.
// L = lista de níveis da ficha: {k: id da classe, n: nome, i: nível na classe, f: faces, avg: média, first: 1º nível do personagem, fx: valor fixo do 1º nível}.
window.FCHP=window.FCHP||(()=>{
 const E=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const hs=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
 const seal=(k,i,r)=>hs('fc-pv|'+k+'|'+i+'|'+r.f+'|'+r.v+'|'+r.w+'|'+(r.m?1:0)+'|'+(r.kd||[]).join(',')+'|'+(r.o||[]).map(x=>x.v+':'+x.w).join(','));
 const fix=c=>{c.hpm=c.hpm==='rol'?'rol':'';if(!c.hpr||typeof c.hpr!=='object'||Array.isArray(c.hpr))c.hpr={};return c};
 const rec=(c,l)=>{const r=c.hpr&&c.hpr[l.k]&&c.hpr[l.k][l.i];return r&&+r.v>0&&+r.f===l.f?r:null};
 const ok=(l,r)=>r.h===seal(l.k,l.i,r);
 const calc=(c,L)=>{fix(c);const rol=c.hpm==='rol';let tot=0,pend=0,done=0;
  L.forEach(l=>{if(l.first){tot+=l.fx!=null?l.fx:l.f;return}const r=rol&&rec(c,l);if(r){tot+=+r.v;done++}else{tot+=l.avg;if(rol)pend++}});
  return {tot,pend,done,rol}};
 const when=w=>{try{return new Date(w).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const lab=l=>E(l.n)+' '+l.i+'º';
 const mesa=c=>{try{const k=window.GMX&&GMX.lkOf&&GMX.lkOf(c.id);return !!(k&&k.code)}catch(e){return false}};
 const box=(c,L,X,o={})=>{fix(c);const rol=c.hpm==='rol',S=calc(c,L),con=+o.con||0,cs=con?(con>0?' + ':' − ')+Math.abs(con)+' CON':'';
  const pend=L.filter(l=>!l.first&&!rec(c,l)),saved=L.filter(l=>!l.first&&rec(c,l)).length,nx=pend[0],nAll=Math.min(pend.length,o.kamo?5:10);
  let h=`<div class="fchp"><label>PV a cada nível depois do 1º</label><div class="yseg" role="group" aria-label="PV a cada nível"><button type="button" ${X}="hpm" data-v="" class="${rol?'':'on'}" aria-pressed="${!rol}">Média fixa</button><button type="button" ${X}="hpm" data-v="rol" class="${rol?'on':''}" aria-pressed="${rol}">Rolar no site</button></div>`;
  if(rol){h+=pend.length?`<p class="fchp-st fchp-w">Falta${pend.length>1?'m':''} <b>${pend.length}</b> ${pend.length>1?'níveis':'nível'} para rolar. Até rolar, ${pend.length>1?'eles contam':'ele conta'} a média.</p>
   <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn r" ${X}="hpr">🎲 Rolar ${lab(nx)} nível (d${nx.f})</button>${pend.length>1?`<button type="button" class="btn" ${X}="hpa">Rolar ${nAll===pend.length?'todos os '+pend.length:'os próximos '+nAll}</button>`:''}</div>`
   :`<p class="fchp-st fchp-ok">✓ Todos os níveis foram rolados aqui no site.</p>`;
   h+=`<p class="ytip">O site rola o dado, soma o modificador de Constituição sozinho e guarda cada resultado com dia e hora. Não dá para trocar o número: refazer fica marcado no registro. Com a ficha ligada à mesa, a rolagem também chega na hora para o mestre, em Rolagens.${o.kamo?' Clã Kamo: se o dado sair abaixo da média, o site rola de novo e fica com o maior.':''}</p>`}
  else if(saved)h+=`<p class="ytip">Há ${saved} rolagem${saved>1?'ns':''} guardada${saved>1?'s':''} no registro. Volte para “Rolar no site” para usar.</p>`;
  if(rol||saved){const rows=L.map(l=>{
    if(l.first)return `<li><span>${lab(l)} nível</span><span><b>${l.fx!=null?l.fx:l.f}</b> <small>${l.fx!=null?'valor do 1º nível':'máximo do d'+l.f}</small></span></li>`;
    const r=rec(c,l);if(!r)return `<li class="fchp-p"><span>${lab(l)} nível</span><span>${rol?'<small>falta rolar ·</small> ':''}<b>${l.avg}</b> <small>${rol?'média por enquanto':'média'}</small></span></li>`;
    const bad=!ok(l,r);
    return `<li${bad?' class="fchp-bad"':''}><span>${lab(l)} nível</span><span>🎲 <b>${r.v}</b> <small>no d${r.f}${r.kd?' (Clã Kamo: '+r.kd.join(' e ')+')':''}</small></span>
     ${rol?`<button type="button" class="fchp-x" ${X}="hpx" data-k="${E(l.k)}" data-i="${l.i}">Refazer</button>`:''}
     <small class="fchp-m">${when(r.w)} · ${r.m?'ficha ligada à mesa':'sem mesa ligada'}${r.o&&r.o.length?' · refeita '+r.o.length+'× (antes: '+r.o.map(x=>x.v).join(', ')+')':''}${bad?' · ⚠ número mudado fora do site':''}</small></li>`}).join('');
   h+=`<details class="ytoc fchp-log"${o.open?' open':''}><summary>Registro dos PV por nível (${S.done+1} de ${L.length} ${rol?'rolados ou fixos':'guardados'})</summary><ul>${rows}</ul><p class="ytip">Cada nível soma também${cs||' o modificador de CON'} nos PV máximos.</p></details>`}
  return h+'</div>'};
 const one=(c,l,o)=>{const f=l.f,a=o.rnd(f);let v=a,kd=null;if(o.kamo&&a<l.avg){const b=o.rnd(f);v=Math.max(a,b);kd=[a,b]}
  const r={f,v,w:Date.now(),m:mesa(c)?1:0};if(kd)r.kd=kd;return {r,a,kd}};
 const put=(c,l,r)=>{c.hpr[l.k]=c.hpr[l.k]||{};r.h=seal(l.k,l.i,r);c.hpr[l.k][l.i]=r};
 // a = ação; el = botão tocado; o = {rnd, con, sys, kamo}. Devolve true quando tratou (a parte salva e redesenha).
 const act=(c,a,el,L,o)=>{fix(c);const con=+o.con||0,bs=n=>n?(n>0?' + ':' − ')+Math.abs(n):'';
  if(a==='hpm'){c.hpm=el.dataset.v==='rol'?'rol':'';return true}
  if(c.hpm!=='rol')return false;
  const pend=L.filter(l=>!l.first&&!rec(c,l));
  if(a==='hpr'){const l=pend[0];if(!l)return true;const {r,a:d1,kd}=one(c,l,o);put(c,l,r);
   if(window.fcRoll)fcRoll({t:'PV do '+l.n+' '+l.i+'º nível',d:kd?[{f:l.f,v:kd[0]},{f:l.f,v:kd[1]}]:[{f:l.f,v:d1}],pick:kd?(kd[1]>kd[0]?1:0):null,b:con,tot:r.v+con,sub:r.v+bs(con),note:'+'+(r.v+con)+' PV máximos'+(kd?' · Clã Kamo: ficou com o maior':''),sys:o.sys});
   else if(window.toast)toast('PV do nível: '+r.v+bs(con));return true}
  if(a==='hpa'){const P=pend.slice(0,o.kamo?5:10);if(!P.length)return true;let s=0;const d=[];
   P.forEach(l=>{const {r}=one(c,l,o);put(c,l,r);s+=r.v;d.push({f:l.f,v:r.v})});
   const nm=P[0].n===P[P.length-1].n?P[0].n+' '+P[0].i+'º'+(P.length>1?' ao '+P[P.length-1].i+'º':''):P.length+' níveis';
   if(window.fcRoll)fcRoll({t:'PV · '+nm+' nível',d,b:con*P.length,tot:s+con*P.length,sub:d.map(x=>x.v).join(' + ')+bs(con*P.length),note:'+'+(s+con*P.length)+' PV máximos'+(o.kamo?' · Clã Kamo já aplicado':''),sys:o.sys});return true}
  if(a==='hpx'){const l=L.find(x=>x.k===el.dataset.k&&x.i===+el.dataset.i),r0=l&&rec(c,l);if(!r0)return true;
   if(el.dataset.arm!=='1'){el.dataset.arm='1';el.textContent='Tem certeza? Toque de novo';el.classList.add('on');setTimeout(()=>{if(el.isConnected){el.dataset.arm='';el.textContent='Refazer';el.classList.remove('on')}},4000);return 'wait'}
   const {r,a:d1,kd}=one(c,l,o);r.o=(r0.o||[]).concat([{v:r0.v,w:r0.w}]).slice(-20);put(c,l,r);
   if(window.fcRoll)fcRoll({t:'PV do '+l.n+' '+l.i+'º nível (refeita)',d:kd?[{f:l.f,v:kd[0]},{f:l.f,v:kd[1]}]:[{f:l.f,v:d1}],pick:kd?(kd[1]>kd[0]?1:0):null,b:con,tot:r.v+con,sub:r.v+bs(con),note:'Antes: '+r0.v+' · fica marcado no registro',sys:o.sys});return true}
  return false};
 const st=document.createElement('style');
 st.textContent=`.fchp{margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)}.fchp .yseg{margin:6px 0 8px}
.fchp-st{margin:4px 0 8px;font-size:14px}.fchp-w{color:var(--red)}.fchp-ok{color:#2e9d5b;font-weight:700}
.fchp-log{margin-top:10px}.fchp-log ul{list-style:none;margin:6px 0 0;padding:0}
.fchp-log li{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;padding:7px 0;border-bottom:1px dotted var(--line);font-size:14px}
.fchp-log li>span:first-child{flex:1;min-width:120px;font-weight:700}.fchp-log li small{color:var(--mut)}
.fchp-log li.fchp-p{opacity:.7}.fchp-log li.fchp-bad{background:rgba(200,40,40,.08)}.fchp-log li.fchp-bad .fchp-m{color:var(--bad,#c0392b)}
.fchp-m{flex-basis:100%;font-size:12px}
.ytoc .fchp-x,.fchp-x{display:inline-block;width:auto;border:1px solid var(--line);border-radius:6px;background:none;padding:3px 8px;font:600 12px var(--text);color:var(--mut);cursor:pointer;margin-left:auto}
.ytoc .fchp-x.on,.fchp-x.on{color:var(--red);border-color:var(--red)}`;
 document.head.append(st);
 return {fix,calc,box,act,rec}})();
const D=()=>ND;
const nLoad=()=>{if(ND)return Promise.resolve(ND);if(NLD)return NLD;
 NLD=(async()=>{if(typeof DecompressionStream==='undefined')throw new Error('Este navegador é antigo demais. Atualize o navegador.');
  let b=typeof RN_Z==='string'&&RN_Z?RN_Z:'';
  if(!b){const r=await fetch('rn.dat'+(window.RN_V?'?v='+window.RN_V:'')).catch(()=>({}));if(!r.ok)throw new Error('Não deu para baixar as regras. Confira a internet.');b=(await r.text()).trim()}
  const bin=Uint8Array.from(atob(b),ch=>ch.charCodeAt(0));
  ND=JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  ND.SP={};ND.sp.forEach(s=>{s={n:s[0],lv:s[1],my:s[2],cl:s[3],or:s[4]};ND.SP[s.n]=s});ND.spl=Object.values(ND.SP);
  ND.RU={};ND.run.forEach(r=>ND.RU[r[0]]=r);
  ND.HZ={};(ND.her||[]).forEach(h=>ND.HZ[h[0]]=h);ND.pas??=[];ND.orx??={};ND.rgx??={};
  return ND})();
 NLD.catch(e=>{NLD=null;NERR=e&&e.message||'erro'});return NLD};
window.rnLoad=nLoad;window.rnData=()=>ND;
const CLS=id=>ND&&ND.cls.find(x=>x.id===id)||null;
const ORG=id=>ND&&ND.org.find(x=>x.id===id)||null;
const lnk=(p,t)=>`<a class="nlk" href="${WIKI+p}" target="_blank" rel="noopener">${t||'Ler na wiki do Runarcana'} ↗</a>`;
// ---------- ficha ----------
const nNovo=()=>({id:nUid(),sis:'rn',v:1,nome:'',jogador:'',org:'hum',cls:[{id:'com',nv:1,sub:''}],a:{for:8,des:8,con:8,int:8,sab:8,car:8},ob:['',''],pulso:'',runas:[{n:'',m:['','']}],fxv:1});
const nFix=c=>{c.sis='rn';if(window.fcAtq)fcAtq.load(c);
 ['nome','jogador','campanha','xp','org','orv','reg','pas','her','pe','idi','prof','notas','apar','pulso','svc','tend'].forEach(k=>{c[k]??=''});
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'com',nv:1,sub:''}];c.cls=c.cls.filter(x=>x&&x.id);if(!c.cls.length)c.cls=[{id:'com',nv:1,sub:''}];c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,20);x.sub??=''});
 c.a??={};AK.forEach(k=>{c.a[k]=cl(n0(c.a[k]??8)||8,1,c.semlim?99:30)});c.ax??={};AK.forEach(k=>{c.ax[k]=n0(c.ax[k])});
 if(!Array.isArray(c.ob))c.ob=['',''];c.ob=c.ob.slice(0,2).map(k=>AK.includes(k)?k:'');while(c.ob.length<2)c.ob.push('');
 c.svx??={};c.pk??={};SKL.forEach(([n])=>{const s=c.pk[n]||{};c.pk[n]={p:cl(n0(s.p),0,2),o:n0(s.o)}});
 c.x??={};['pv','ca','ini','desl','cd','atq','mana','ki','rd'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};['pv','mana','ki'].forEach(k=>{if(c.r[k]!==null&&c.r[k]!==undefined)c.r[k]=n0(c.r[k]);else c.r[k]=null});c.r.tpv=nn(c.r.tpv);c.r.dv=nn(c.r.dv);c.r.dvc=nn(c.r.dvc);
 c.ds??={};c.ds.s=cl(n0(c.ds.s),0,3);c.ds.f=cl(n0(c.ds.f),0,3);
 c.exa=cl(n0(c.exa),0,11);c.insp=!!c.insp;c.furia=!!c.furia;c.lg=cl(n0(c.lg),0,2);c.pr=nn(c.pr);
 if(!Array.isArray(c.cond))c.cond=[];
 c.arm??='Sem armadura';c.esc??='Sem escudo';if(c.esc===true)c.esc='Escudo Leve';if(c.esc===false)c.esc='Sem escudo';
 if(!Array.isArray(c.wp))c.wp=[{id:nUid(),n:'Desarmado',dn:'1',ty:'contundente',cr:'x2',at:'for',p:true,o:0}];
 if(!Array.isArray(c.sp))c.sp=[];if(!c.spc||typeof c.spc!=='object'||Array.isArray(c.spc))c.spc={};c.ru??={};if(!Array.isArray(c.rx))c.rx=[];
 if(!Array.isArray(c.runas))c.runas=[];c.runas=c.runas.slice(0,3).map(r=>({n:String(r&&r.n||''),m:Array.isArray(r&&r.m)?[String(r.m[0]||''),String(r.m[1]||'')]:['','']}));
 c.am??=(String(c.her||'').trim()||String(c.prof||'').trim()||String(c.idi||'').trim())?'man':'auto';if(c.am!=='man')c.am='auto';
 c.au??={};['cp','op','pc'].forEach(k=>{if(!Array.isArray(c.au[k]))c.au[k]=[]});['rl','rk'].forEach(k=>{c.au[k]=String(c.au[k]||'')});if(!Array.isArray(c.au.ra))c.au.ra=['',''];while(c.au.ra.length<2)c.au.ra.push('');
 if(!Array.isArray(c.hz))c.hz=[];c.hz=c.hz.filter(h=>h&&h.n).map(h=>({n:String(h.n),c:Array.isArray(h.c)?h.c.map(String):[],q:String(h.q||'')}));
 ['op','lig','lam'].forEach(k=>{if(!c[k]||typeof c[k]!=='object'||Array.isArray(c[k]))c[k]={}});
 if(!Array.isArray(c.inv))c.inv=[];c.mo??={};['pc','pp','po','pl'].forEach(k=>{c.mo[k]=nn(c.mo[k])});
 return c};
// níveis para os PV: o 1º nível do personagem é o máximo do dado; os outros, média ou rolados (FCHP)
const hpL=c=>{const L=[];c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=1;i<=x.nv;i++)L.push({k:x.id,n:K.n,i,f:K.dv,avg:Math.floor(K.dv/2)+1,first:!L.length})});return L};
const lvOf=(c,id)=>c.cls.filter(k=>k.id===id).reduce((s,x)=>s+x.nv,0);
const tot=c=>c.cls.reduce((s,x)=>s+x.nv,0);
const at=(L,n)=>L?L[cl(n,1,20)-1]:0;
// nível na classe da subclasse, se a ficha tem essa subclasse (0 se não tem)
const lvSub=(c,sub)=>c.cls.reduce((s,x)=>s+(x.sub===sub?x.nv:0),0);
// subclasses que conjuram: a tabela é a mesma nas quatro (Mana, truques, magias conhecidas e nível máximo por nível da classe)
const SUBMAG={'Anima das Cicatrizes Rúnicas':'con','Trilha do Ravasz':'sab','Enclave do Arqueiro Rúnico':'sab','Cabala do Espião':'int'};
const SUBTAB={mana:[0,0,4,6,8,9,10,13,14,15,16,17,20,21,22,23,24,25,28,30],msp:[0,0,1,1,1,1,1,2,2,2,2,2,3,3,3,3,3,3,4,4],tr:[2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],kn:[0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13]};
// ---------- escala de dano e tipo de arma ----------
// Escala da wiki: 1, 1d2, 1d3, 1d4, 1d6, 1d8, 1d10, 1d12, 1d12+1d4, 1d12+1d6… (com vários dados, 6d6 vira 6d8 e 6d12 vira 6d12+1d4)
const FS=[1,2,3,4,6,8,10,12];
const dUp=(e,n)=>{const m=String(e||'').trim().match(/^(?:(\d*)d(\d+)|1(?!\d|d))(.*)$/i);if(!m||!n)return e;
 const q=+(m[1]||1);let i=FS.indexOf(m[2]?+m[2]:1),r=m[3];if(i<0)return e;
 if(i===7){let x;while((x=r.match(/^\+(\d*)d(\d+)/))&&+(x[1]||1)===1&&FS.indexOf(+x[2])>=3){i+=FS.indexOf(+x[2])-2;r=r.slice(x[0].length);if(+x[2]!==12)break}}
 i=Math.max(0,i+n);let s=i?q+'d'+FS[Math.min(7,i)]:String(q);
 for(i-=7;i>0;i-=5)s+='+1d'+FS[Math.min(7,2+i)];
 return s+r};
// multiplica a quantidade de dados: 3 × 2d6 = 6d6
const nVezes=(e,n)=>String(e).split('+').map(x=>x.replace(/^(\d*)d/,(m,q)=>(+(q||1))*n+'d')).join('+');
const dAvg=e=>String(e||'').split('+').reduce((s,x)=>{const m=x.trim().match(/^(\d*)d(\d+)$/i);return s+(m?(+(m[1]||1))*(+m[2]+1)/2:+x||0)},0);
const dMax=L=>L.filter(Boolean).reduce((a,b)=>dAvg(b)>dAvg(a)?b:a,'');
const NATW=/^(chifres?|garras?|mordida|cauda|presas?|ferr[aã]o|chicote de espinhos)(?![a-zà-ú])/i;
const BODW=new Set(['Adaga','Azagaia','Chicote','Espada Curta','Foice','Lança','Han Kote','Katana','Nodachi','Nunchaku','Sai','Shuriken','Tonfa','Adaga com Corrente','Foice com Corrente','Martelo Meteoro']);
const ASSW=/^(adaga|chakran? pequeno|chakram pequeno|dardo|espada curta|katar)(?![a-zà-ú])/i;
const HASTE=/^(lança|lança longa|alabarda|glaive|naginata|pique|tridente|partisan|bordão)(?![a-zà-ú])/i;
// o que a arma é: linha da lista, desarmado, natural, de fogo (curta, média, longa, canhão, lança-chamas), duas mãos…
const nWf=w=>{const b=w.bs||w.n,X=ND.wp.find(x=>x[0]===b)||null,p=String(w.pr||(X&&X[5])||''),t=X?X[1]:'',is=r=>r.test(p),
  W={X,b,p,t,di:nDist(w),un:/^(ataque |golpes? )?desarmad|^soco(?![a-zà-ú])/i.test(w.n)||b==='Desarmado',fg:/fogo/i.test(t),
   leve:is(/leve/i),pes:is(/pesada/i),duas:is(/duas mãos/i),vers:is(/versátil/i),acu:is(/acuidade/i),arr:is(/arremesso/i),man:is(/manopla/i),simp:/simples/i.test(t),marc:/marcial/i.test(t),arco:/^arco/i.test(b),besta:/^(besta|balestra)/i.test(b)};
 W.nat=!W.un&&(!!w.nk||NATW.test(w.n));W.m2=W.duas||(W.vers&&!!w.m2);
 if(W.fg){W.lch=is(/cone \d/i);W.can=is(/explosivo/i);W.med=is(/dispersão/i);W.cur=W.leve&&!W.lch;W.lon=W.duas&&!W.lch&&!W.can&&!W.med;W.bai=/^baioneta/i.test(p)}
 W.bod=W.un||BODW.has(b)||(W.simp&&!W.di&&!W.duas&&!W.pes);
 const v=W.vers&&p.match(/versátil \(([\dd+]+)/i);W.vd=v?v[1]:'';const im=p.match(/imprópria\s*[-−–](\d+)/i);W.im=im?+im[1]:0;
 return W};
// quantos dos níveis da lista já foram alcançados
const nx=(x,...l)=>l.filter(v=>x>=v).length;
// ---------- tamanho ----------
// nome, CA, Furtividade para se esconder, RD
const TAM={miu:['Miúdo',2,4,0],peq:['Pequeno',1,2,0],med:['Médio',0,0,0],gra:['Grande',-1,-1,1],eno:['Enorme',-2,-2,2]};
const TAMK=Object.keys(TAM);
const tamPad=c=>TAMK[(c.org==='yor'?1:2)+(c.hz.filter(h=>h.n==='Variante Colosso').length>1?1:0)];
const tamOf=c=>TAM[c.op.tam]?c.op.tam:tamPad(c);
// ---------- atributos do 20º nível ----------
// subclasse, atributos, bônus, limite, escolha (sem escolha marcada, vale o maior)
const AT20=[['Armestre',['for','des'],2,22,'arm20'],['Guardião',['con'],2,22],['Anima do Berserker',['for','con'],2,24],['Anima das Cicatrizes Rúnicas',['con'],4,24],['Anima do Lutador',['for'],4,24],['Trilha do Atrnach',['des','sab'],4,24,'atr20'],['Doutrina da Via Shinobi',['for','des','sab'],2,24]];
// ---------- tipos de dano ----------
const TDF=['contundente','cortante','perfurante'],TDFM=['esmagador','lacerante','incisivo'];
const TDE=['ácido','elétrico','energético','gélido','ígneo','radiante','sombrio','trovejante','venenoso'],TDEM=['antimônico','plásmico','rúnico','glacial','incinerante','luminar','noctífero','vibracional','letífero','lunar'];
const TDS=['necrótico','psíquico'],TDV=['disruptivo','gravitacional','cronal'];
const TDM={esmagador:'contundente',lacerante:'cortante',incisivo:'perfurante','antimônico':'ácido','plásmico':'elétrico','rúnico':'energético',glacial:'gélido',incinerante:'ígneo',luminar:'radiante',lunar:'radiante','noctífero':'sombrio',vibracional:'trovejante','letífero':'venenoso'};
const tdG=t=>TDF.includes(t)||TDFM.includes(t)||t==='fis'?'fis':TDS.includes(t)||t==='esp'?'esp':TDV.includes(t)||t==='ver'?'ver':'ele';
// exceções das armaduras: a RD conta pela metade nesses tipos
const ARMEX={'Gibão de Peles':'ácido','Segunda Pele Vastinata':'ácido','Peitoral Vastinata':'ácido','Camisão de Malha':'elétrico','Lórica de Escamas':'elétrico','Couraça Peitoral':'elétrico','Placas Parcial':'elétrico','Cota de Anéis':'elétrico','Cota de Malha':'elétrico'};
const ARMMET=/malha|escamas|couraça|placas|anéis|talas|peitoral/i;
// ---------- estilos de luta ----------
const EST=[['arr','Arremessar','com bod'],['arq','Arquearia','com bod cac'],['dma','Arma de Duas Mãos','com bod'],['gra','Armas Grandes','com'],['dar','Duas Armas','com bod cac'],['esc','Combate de Escudo','com'],['des','Combate Desarmado','com'],['def','Defesa','com cac'],['due','Duelismo','com bod cac'],['pha','Phalanx','com'],['pro','Proteção','com'],['dsa','Defesa sem Armadura','com'],['yaa','YAAAAAR!','com']];
// ---------- o que a ficha soma sozinha ----------
// No modo automático, nFx junta os bônus de classe, subclasse, origem, herança, estilo de luta, runa e tamanho.
//  v = soma por campo · log = de onde veio cada número (lista em Combate) · op = escolhas (aba Habilid.) · tg = efeitos de liga e desliga (Combate)
//  w = contas dos ataques, recebem (A = conta, W = o que a arma é, w = arma da ficha) · mk = marcas de uma arma (Astra, Arma Vinculada…) · nat = ataques prontos
//  rd = reduções de dano {v, src, t: tipos ou 'fis' 'ele' 'esp' 'ver'} · vat = de onde vem vantagem (v) ou desvantagem (d) em cada teste
// No modo manual nada disso entra: só os usos, as CDs e o número de ataques continuam aparecendo.
const FXL={pv:'PV máximos',ca:'Classe de Armadura',ini:'Iniciativa',desl:'Deslocamento',mana:'Mana máxima',ki:'Ki máximo',lon:'Mana no descanso longo',pp:'Percepção passiva',cd:'CD de magia',atm:'Ataque mágico',rcd:'CD das Runas'};
function nFx(c,R){
 const on=c.am==='auto',M=R.m,p=R.pb,h=Math.floor(p/2),nv=R.nv,A=R.A,S=R.S,AU=R.au;
 const F={on,v:{},log:[],op:[],tg:[],w:[],wa:[],mk:[],nat:[],cab:[],da:[],min:[],rd:[],vat:{},res:{},ska:{},sp:[],cura:[],cast:{},med:0,falta:[],imu:'',resA:''};
 const L=id=>lvOf(c,id),Sb=s=>lvSub(c,s),m1=k=>Math.max(1,M[k]),hz=n=>on&&c.hz.some(x=>x.n===n);
 const nu=A[0]==='Sem armadura',se=S[0]==='Sem escudo',lev=A[1]==='Leve',pes=A[1]==='Pesada',solto=nu||lev; // solto = sem armadura média nem pesada
 const add=(k,v,src,sempre)=>{if((on||sempre)&&v){F.v[k]=(F.v[k]||0)+v;F.log.push([k,v,src])}};
 // escolha que muda números: guarda em c.op[k]; o = {jogo: muda no meio do combate, req: avisa enquanto não escolher}
 const ch=(k,lb,opts,dica,o={})=>{if(!on)return '';const v=String(c.op[k]||''),ok=opts.some(x=>(Array.isArray(x)?x[0]:x)===v);F.op.push(Object.assign({k,lb,opts,dica:dica||'',v:ok?v:''},o));if(!ok&&o.req!==0)F.falta.push(lb);return ok?v:''};
 // efeito de liga e desliga: guarda em c.lig[k]; o = {uso, ki, brav, tpv, prox: desliga depois do próximo ataque, dano: desliga ao sofrer dano, pad: já começa ligado}
 const tg=(k,lb,sub,o={})=>{if(!on)return false;const lig=c.lig[k]===undefined?!!o.pad:!!c.lig[k];F.tg.push(Object.assign({k,lb,sub:sub||'',on:lig},o));return lig};
 const W=f=>{if(on)F.w.push(f)},WA=f=>{if(on)F.wa.push(f)}; // WA = troca de atributo, conta antes das outras
 const mk=(k,lb,f,o)=>{if(on)F.mk.push(Object.assign({k,lb,f},o||{}))};
 const nat=(k,n,dn,ty,cr,at,src,o)=>{if(on)F.nat.push(Object.assign({k,n,dn,ty,cr,at,src},o||{}))};
 const rd=(v,src,t)=>{if(on&&v>0)F.rd.push({v,src,t})};
 const vat=(k,s,src)=>{(F.vat[k]=F.vat[k]||{v:[],d:[]})[s].push(src)};
 const res=(t,src)=>{if(on)[].concat(t).forEach(x=>{(F.res[x]=F.res[x]||[]).push(src)})};
 // perícia: proficiência, ou especialização para quem já tem (so = só proficiência)
 const up=(n,src,so)=>{if(!on||!AU||!SKN.includes(n))return;const x=AU.sk[n]||(AU.sk[n]={p:0,src:[]});x.p=so?Math.max(1,x.p):x.p>=1?2:1;x.src.push(src)};
 // bônus fixo em uma perícia
 const skb=(n,v,src)=>{if(!on||!v)return;const x=AU.sk[n]||(AU.sk[n]={p:0,src:[]});x.b=(x.b||0)+v;x.src.push(src+' '+sg(v))};
 // soma por nível: f(proficiência daquele nível de personagem, nível na classe)
 const porNv=(id,f)=>R.hpL.reduce((s,l,j)=>s+(!id||l.k===id?f(2+Math.floor(j/4),l.i):0),0);
 const meio=(k)=>Math.floor(M[k]/2);
 let x;
 // tamanho
 R.tam=tamOf(c);{const T=TAM[R.tam];add('ca',T[1],'Tamanho '+T[0]);skb('Furtividade',T[2],'Tamanho '+T[0]);rd(T[3],'Tamanho '+T[0],['fis','ele','esp'])}
 // escudo de torre e armaduras barulhentas valem nos dois modos
 if(S[0]==='Escudo de Torre')['des','sv:des'].forEach(k=>vat(k,'d','Escudo de Torre'));
 if(A[6])vat('Furtividade','d',A[0]);
 // ----- escolhas do 20º nível e das técnicas -----
 if(L('com'))ch('tec','Atributo das Técnicas de Combate',[['for','Força'],['des','Destreza']],'Vale para a CD. Pela regra, depois de escolher não muda mais.',{req:0,vazio:'O maior dos dois'});
 if(Sb('Armestre')>=20)ch('arm20','+2 do 20º nível (Armestre)',[['for','Força'],['des','Destreza']],'',{req:0,vazio:'O maior dos dois'});
 if(Sb('Trilha do Atrnach')>=20)ch('atr20','+4 do 20º nível (Atrnach)',[['des','Destreza'],['sab','Sabedoria']],'',{req:0,vazio:'O maior dos dois'});
 // ----- estilo de luta -----
 const LE=[['com',L('com')],['bod',L('bod')>=2?L('bod'):0],['cac',L('cac')>=3?L('cac'):0]],EO=EST.filter(e=>LE.some(([k,l])=>l&&e[2].includes(k)));
 const es=EO.length?ch('est','Estilo de luta ativo',EO.map(e=>[e[0],e[1]]),'Só um vale por vez. Dá para trocar durante o combate.',{jogo:1}):'';
 if(es){const e=EST.find(y=>y[0]===es),q=Math.max(...LE.filter(([k,l])=>l&&e[2].includes(k)).map(([k,l])=>1+nx(l,es==='arr'&&k==='com'?9:8,16))),n='Estilo '+e[1];
  if(es==='arr'){WA((A,W)=>{if(W.arr)A.pode(['for','des'],n)});W((A,W)=>{if(W.arr)A.add(n,{a:q,d:q})})}
  if(es==='arq')W((A,W)=>{if(W.di&&(W.simp||W.marc))A.add(n,{a:h})});
  if(es==='dma')W((A,W)=>{if(!W.m2)return;if(A.ad==='for'&&M.for>0)A.xm=2;A.add(n+(A.xm===2?' (FOR em dobro)':''),{a:q,d:q})});
  if(es==='gra')W((A,W)=>{if(!W.di&&W.m2){A.add(n,{a:q,d:q});A.obs.push('role de novo os dados de dano 1 e 2')}});
  if(es==='des')W((A,W)=>{if(W.un){A.dado('1d4',n);A.add(n,{a:q})}});
  if(es==='due')W((A,W)=>{if(!W.di&&!W.m2&&!W.un&&!W.nat&&!W.man)A.add(n,{a:q,d:2*q})});
  if(es==='def'&&!nu){add('ca',1,n);rd(h,n,['fis','ele','ver'])}
  if(es==='dsa'&&nu&&se)F.cab.push([10+M.des+M.con,n+': 10 + DES + CON',1]);
  if(es==='pha'&&!se&&tg('pha','Abrir mão do escudo','Phalanx: '+sg(q)+' no ataque com arma de haste e sem a CA do escudo até o fim do turno')){add('ca',-S[1],n);W((A,W)=>{if(HASTE.test(W.b))A.add(n,{a:q})})}}
 // escudo usado como arma (Guardião ou estilo Combate de Escudo)
 {const g=Sb('Guardião'),i=['Broquel','Escudo Leve','Escudo Pesado','Escudo de Torre'].indexOf(S[0]);if(i>=0&&(g||es==='esc'))nat('escudo','Golpe de escudo',g?dUp(['1d4','1d6','1d8','1d10'][i],es==='esc'?1:0):i<2?'1d4':'1d6','contundente','x2','for',g?'Guardião':'Combate de Escudo')}
 // ----- Combatente -----
 if((x=Sb('Armestre'))){const e={a:h,cat:1+nx(x,7,18,20),mg:nx(x,7,18,20),mu:nx(x,18,20)};mk('vin','Arma Vinculada',W=>!W.di&&!W.un&&!W.nat);W((A,W,w)=>{if(w.vin)A.add('Arma Vinculada',e)});
  if(x>=3&&tg('vin1','Primeiro ataque no inimigo','Armestre: +1'+R.pd[0]+' de dano com a Arma Vinculada',{prox:1}))W((A,W,w)=>{if(w.vin)A.add('Primeiro ataque',{ex:'1'+R.pd[0]})})}
 if(Sb('Belator')&&tg('troca','Trocou de arma','Ataques Versáteis: soma metade do atributo no acerto e no dano do ataque com a arma nova'))W(A=>{const k=Math.max(0,Math.floor(M[A.at]/2));A.add('Ataques Versáteis',{a:k,d:k})});
 if((x=Sb('Guardião'))){add('ini',5,'Guardião');if(x>=20)F.g20=1}
 if((x=Sb('Strategos'))>=14&&tg('desp','Desprezo','+'+Math.max(1,1+M.car)+' na CA até o fim do seu próximo turno'))add('ca',1+M.car,'Desprezo');
 if(x>=20&&tg('perf','Perfeição em Combate','10 minutos: +2 na CA, +10 pés, 1d10 de dano, vantagem nos ataques e 25 PV temporários',{uso:'perf',tpv:25})){add('ca',2,'Perfeição em Combate');add('desl',10,'Perfeição em Combate');['for','con'].forEach(k=>vat('sv:'+k,'v','Perfeição em Combate'));W((A,W,w)=>{if(w.p){A.add('Perfeição em Combate',{ex:'1d10'});A.vat.push('Perfeição em Combate')}})}
 // ----- Bruto -----
 if((x=L('bru'))){if(nu)F.cab.push([10+M.des+M.con,'Bruto: 10 + DES + CON',1]);if(x>=7&&on)vat('ini','v','Instinto Selvagem');
  const k=nx(x,5,9,13,17);if(k)W((A,W)=>{if(!W.di)A.add('Crítico Brutal',{cc:k})});
  if(c.furia&&!pes){res(TDF,'Fúria');if(on)['for','sv:for'].forEach(k=>vat(k,'v','Fúria'))}
  if((x=Sb('Anima do Berserker'))){add('pv',porNv('bru',P=>P),'Berserker');if(x>=10)W((A,W)=>{if(!W.di)A.add('Berserker',{cat:c.furia&&!pes?2:1})})}
  if((x=Sb('Anima do Lutador'))){up('Atletismo','Anima do Lutador');const f=c.furia&&!pes?1:0,b=nx(x,6,12,18),e={a:b,d:b,cat:f,mg:nx(x,10,16),mu:nx(x,20)};W((A,W)=>{if(W.un||W.nat){A.dado(['1d4','1d6','1d8','1d10','1d12'][nx(x,5,10,16,20)],'Lutador');A.add('Lutador',e)}})}
  if((x=Sb('Anima das Cicatrizes Rúnicas'))>=6&&c.furia&&!pes&&R.fd)F.sp.push({id:'bru',t:'Em Fúria, soma '+R.fd+' ao dano',d:R.fd})}
 // ----- Atirador -----
 if((x=L('ati'))){if(on)F.ska.Tecnologia='sab';const e14=x>=14?1:0;mk('ast','Astra',W=>W.fg);
  const fg=c.wp.some(w=>nWf(w).fg),aki=Sb('Trilha do Desperado')&&c.op.dsp==='aki';
  W((A,W,w)=>{if(w.ast)A.add('Astra',{a:e14,d:p,cat:e14});else if(aki&&w.as2)A.add('2ª Astra',{a:e14,d:h,cat:e14})});
  if((x=Sb('Trilha do Atrnach'))){const s=ch('atr','Estilo de assinatura do Atrnach',[['med','Armas Médias'],['bai','Baioneta']]);
   if(fg&&M.sab>2)F.med=M.sab;if(x>=3)add('pv',at(CLS('ati').res[0][2],L('ati')),'Atrnach: Bravura máxima');
   if(s==='med'){if(x>=6)W((A,W,w)=>{if(w.ast&&W.med)A.add('Armas Médias',{d:p})});if(tg('perto','Alvo a até 5 pés','Dispersão: +'+h+' de dano com armas médias'))W((A,W)=>{if(W.med)A.add('Alvo a até 5 pés',{d:h})})}
   if(x>=10&&tg('tudo','Tudo ou Nada','−2 na CA até o começo do seu próximo turno'))add('ca',-2,'Tudo ou Nada')}
  if((x=Sb('Trilha do Desperado'))){const s=ch('dsp','Estilo de assinatura do Desperado',[['cur','Armas Curtas'],['aki','Akimbo']]);if(s==='aki')mk('as2','2ª Astra',W=>W.fg);
   if(nu&&se)F.cab.push([10+M.des+M.sab,'Desperado: 10 + DES + SAB',1]);
   if(nu&&tg('disp','Disparada do Desperado','+'+h+' na CA e +10 pés até o começo do seu próximo turno')){add('ca',h,'Disparada');add('desl',10,'Disparada')}
   if(x>=3&&solto)add('desl',10,'Desperado');if(x>=6)add('ini',p,'Desperado');if(x>=17&&on)vat('ini','v','Desperado');
   if(s==='cur')W((A,W)=>{if(W.cur)A.add('Armas Curtas',{a:h,d:h})})}
  if((x=Sb('Trilha do Ravasz'))){const s=ch('rav','Estilo de assinatura do Ravasz',[['lev','Armas Leves'],['med','Armas Médias'],['lon','Armas Longas'],['can','Canhões']]);
   if(s==='lev')F.cast.ati={cd:Math.max(0,M.des),src:'Armas Leves'};if(s==='can')F.sp.push({id:'ati',t:'Canhões: +'+(p+M.sab)+' no dano das magias',b:p+M.sab})}
  if((x=Sb('Trilha do Vanator'))){const s=ch('van','Estilo de assinatura do Vanator',[['lon','Armas Longas'],['can','Canhões']]);
   if(s==='lon')W((A,W)=>{if(W.lon)A.add('Armas Longas (alcance normal)',{a:h})});
   if(s==='can'&&x>=20&&tg('van20','Primeiro acerto da rodada','Canhões: +'+x+' de dano, uma vez por rodada',{prox:1}))W((A,W)=>{if(W.can)A.add('Canhões',{d:x})});
   if(x>=3&&tg('mira','Na Mira','+2 no acerto e no dano contra o alvo marcado',{brav:1}))W((A,W)=>{if(W.fg)A.add('Na Mira',{a:2,d:2})});
   if(x>=6){up('Investigação','Trilha do Vanator');up('Percepção','Trilha do Vanator')}}}
 // ----- Bodisatva -----
 if((x=L('bod'))){const livre=nu&&se,md=at(CLS('bod').ma,x),gl=Sb('Doutrina do Mosteiro de Shojin')>=3;
  const bw=(W,w)=>W.bod||w.hak||w.foc||(gl&&/^(glaive|naginata)/i.test(W.b));F.bw=bw;
  if(livre)WA((A,W,w)=>{if(bw(W,w)&&!W.nat){A.pode(['for','des'],'Bodisatva');A.dado(md,'Dado Marcial')}});
  if(x>=2&&livre)add('desl',10+5*nx(x,6,10,14,18),'Movimento sem Armadura',1);
  if(x>=4&&M.sab>1&&tg('intui','Intuição de Combate','+'+meio('sab')+' no acerto por '+p+' rodadas',{uso:'intui'}))W(A=>A.add('Intuição de Combate',{a:meio('sab')}));
  if((x=Sb('Doutrina da Dança das Lâminas'))){const mx=[1,2,4,6,8][nx(x,6,11,17,20)],a=on?cl(nn(c.lam.a),0,mx):0,d=on?cl(nn(c.lam.d),0,mx-a):0;if(on)R.lam={a,d,max:mx};
   add('ca',Math.floor(d/2),'Lâminas em defesa');add('ki',-Math.max(0,a+d-1),'Lâminas em uso');
   nat('navori','Lâminas Navori',dMax(['1d4',md]),'cortante','x2',M.sab>M.des?'sab':'des','Dança das Lâminas');
   WA((A,W,w)=>{if(/navori/i.test(w.n))A.pode(['sab','des'],'Dança das Lâminas',1)});W((A,W,w)=>{if(!/navori/i.test(w.n))return;if(a>1)A.add(a+' lâminas em ataque',{a:Math.floor(a/2),d:a-1});if(x>=20&&a>=4)A.add('Graça Navori',{cat:1,mg:2,mu:2})})}
  if((x=Sb('Doutrina do Mosteiro de Shojin'))){if(nu)add('ca',1,'Shojin');const s=x>=17?ch('sho','Assinatura do Dragão (Shojin)',[['garra','Garra do Dragão'],['cauda','Cauda do Dragão']]):'';
   const k=1+nx(x,15)+(s==='garra'?1:0),g=nx(x,3),u=nx(x,6,18);W((A,W,w)=>{if(W.un)A.add('Shojin',{cat:k,mg:g,mu:u});else if(bw(W,w)&&(g||u))A.add('Shojin',{mg:g,mu:u})})}
  if((x=Sb('Doutrina da Técnica Hakensai'))){const s=ch('hak','Elemento Hakensai',[['agua','Água'],['terra','Terra'],['fogo','Fogo'],['ar','Ar'],['gelo','Gelo'],['raio','Raio']]);mk('hak','Arma Elemental',W=>!W.di&&!W.un&&!W.nat&&!W.pes);
   if(s==='terra'&&nu&&tg('rocha','Camada de rocha','+'+h+' na CA. Some quando você sofre dano; refaça com uma ação bônus',{pad:1,dano:1}))add('ca',h,'Hakensai da Terra');
   if(s==='ar'&&tg('vento','Escudo de vento','+1 na CA e RD '+p+'. Some quando você sofre dano; volta depois de andar 30 pés',{pad:1,dano:1})){add('ca',1,'Hakensai do Ar');rd(p,'Hakensai do Ar',['fis','ele'])}
   if(s==='raio'){if(L('bod')>=2&&livre)add('desl',5*p,'Hakensai do Raio');if(x>=3)add('ini',M.sab,'Hakensai do Raio')}
   if(x>=3&&tg('esqr','Esquiva Rápida','+1 na CA depois de atacar com a Arma Elemental, até o começo do próximo turno'))add('ca',1,'Esquiva Rápida');
   if(x>=15&&s){const t={agua:'letífero',terra:'vibracional',fogo:'incinerante',ar:'antimônico',gelo:'glacial',raio:'plásmico'}[s];res([t,TDM[t]],'Hakensai')}}
  if((x=Sb('Doutrina da Via Shinobi'))){mk('foc','Foco Neiyar',W=>W.bod&&!W.un,{max:1+nx(x,9,15)});const e={cat:1,mg:nx(x,6),mu:nx(x,15)};W((A,W,w)=>{if(w.foc)A.add('Foco Neiyar',e)})}}
 // ----- Caçador -----
 if((x=L('cac'))){if(on)vat('ini','v','Explorador Natural');
  const f20=Sb('Enclave do Mestre da Caça')>=20;
  if(tg('fav','Alvo é Inimigo Favorito','+'+(p+h)+' no dano das armas'+(f20?', vantagem, crítico e dado melhores, dano dobrado':'')))W((A,W)=>{A.add('Inimigo Favorito',{d:p+h});if(f20){A.add('Aniquilador',{cat:1,mg:1});A.vat.push('Aniquilador');A.obs.push('dano final dobrado')}});
  if(x>=2&&tg('presa','Presa marcada','Consciência Primitiva: +1d6 no dano contra o alvo marcado, por 1 hora',{uso:'consc'}))W(A=>A.add('Presa marcada',{ex:'1d6'}));
  if(x>=14&&tg('templ','Tempestade de Lâminas','Trunfo: +2 na CA',{uso:'trunfo'}))add('ca',2,'Tempestade de Lâminas');
  if((x=Sb('Enclave do Amigo das Feras'))>=7){const s=ch('feras','Combate Cruel (Amigo das Feras)',[['nat','Armadura Natural'],['fera','Fera de Guerra'],['selv','Ataques Selvagens'],['ten','Tenacidade']]);
   if(s==='nat'&&solto&&se)add('ca',1,'Armadura Natural');if(s==='ten')W((A,W)=>{if(W.simp||W.marc||W.nat)A.add('Tenacidade',{d:2})});
   if(s==='selv'&&tg('selv','Atacando junto do companheiro','+2 no acerto'))W(A=>A.add('Ataques Selvagens',{a:2}))}
  if((x=Sb('Enclave do Arqueiro Rúnico'))){if(x>=3){const s=ch('arqp','Perícia do Arqueiro Rúnico',['Arcanismo','Natureza']);if(s)up(s,'Arqueiro Rúnico')}
   mk('run','Arco Rúnico',W=>W.arco);const l20=x>=20?Math.floor(L('cac')/2):0;if(x>=3)W((A,W,w)=>{if(w.run)A.add('Arco Rúnico',{a:1,d:1+l20,ex:x>=17?'1d8':''})});
   if(x>=11){const s=ch('imp','Impulso Rúnico',[['esc','Escudo Rúnico'],['ati','Atirador Rúnico']],'',{req:0});if(s!=='ati'&&tg('escr','Escudo Rúnico','+2 na CA por 1 minuto'))add('ca',2,'Escudo Rúnico');if(s!=='esc'&&tg('atir','Atirador Rúnico','Vantagem e +1d8 rúnico com o Arco Rúnico',{uso:'atirr'}))W((A,W,w)=>{if(w.run){A.add('Atirador Rúnico',{ex:'1d8'});A.vat.push('Atirador Rúnico')}})}}
  if((x=Sb('Enclave do Mestre da Caça'))){
   if(x>=7){const s=ch('tat','Táticas (Mestre da Caça)',[['multi','Defesa Contra Ataques Múltiplos'],['vigia','Precisão do Vigia'],['aco','Vontade de Aço']]);if(s==='vigia'&&M.sab>0&&tg('vigia','Favorito a mais de 20 pés','Precisão do Vigia: +'+2*M.sab+' no dano',{}))W(A=>A.add('Precisão do Vigia',{d:2*M.sab}))}
   if(x>=9){const t=nx(x,9,14,17),V=[['forte','Armas Fortalecidas'],['visc','Ataque Visceral'],['veloz','Defesa Veloz']],s=[1,2,3].slice(0,t).map(i=>ch('var'+i,'Variar Ataques'+(t>1?' ('+i+'ª)':''),V));
    if(s.includes('forte'))W((A,W)=>{if(!W.un&&!W.nat)A.add('Armas Fortalecidas',{mg:1})});if(s.includes('veloz')&&!pes&&se)F.da.push([p,'Defesa Veloz'])}
   if(x>=17){W(A=>A.add('Leve como o Vento',{mg:1}));if(solto&&se)add('desl',5*Math.max(0,M.des,M.sab),'Leve como o Vento')}}}
 // ----- Mercurial -----
 if((x=L('mer'))){
  if((x=Sb('Cabala do Ás Rúnico'))){nat('munr','Munição Rúnica','1d6','energético','x2',M.des>=M.for?'des':'for','Ás Rúnico',{di:true,pr:'Acuidade, arremesso ('+(x>=5?'60/120':'20/60')+' pés)'});const e={cat:nx(x,5,20),mg:nx(x,20),mu:nx(x,20)};if(x>=5)W((A,W,w)=>{if(w.nk==='munr')A.add('Ás Rúnico',e)})}
  if((x=Sb('Cabala do Assassino'))>=13)W((A,W)=>{if(ASSW.test(W.b))A.add('Arma Assassina',{cat:1,mg:1,mu:1})});
  if(Sb('Cabala do Espião')>=3)up('Investigação','Cabala do Espião');
  if((x=Sb('Cabala do Explorador'))>=3){up('Prestidigitação','Cabala do Explorador');const e={d:Math.max(0,M.int)*(x>=11?2:1),mg:1,mu:nx(x,11)};W((A,W)=>{if(W.besta||W.fg)A.add('Explorador',e)});if(x>=11)F.tal=1;if(x>=13)res('venenoso','Explorador')}}
 // ----- Xamã -----
 if((x=L('xam'))){if(x>=2)W((A,W)=>{if(!W.di)A.add('Aliados Espirituais',{d:h})});
  const pr=Sb('Caminho do Propagador'),ca=Sb('Caminho do Canalizador');
  if(x>=2){const s=ch('post','Postura ativa',[['perm','Permanência'],['agil','Agilidade'],['dom','Domínio'],['impa','Impacto'],['fero','Ferocidade'],['enge','Engenhosidade']],'Entrar em uma postura custa 1 Ki. Você conhece '+(1+nx(x,6,15,17))+'.',{jogo:1,req:0,vazio:'Nenhuma'});
   if(s==='perm')add('ca',pr>=6?3:2,'Postura da Permanência');if(s==='agil')add('desl',5*h,'Postura da Agilidade');if(s==='dom')up('Intimidação','Postura do Domínio',1);
   if(s==='enge'){up('Atletismo','Postura da Engenhosidade',ca>=6?0:1);if(ca>=6&&AU&&AU.sk.Atletismo)AU.sk.Atletismo.p=2;if(ca>=6||pr>=6)rd(h,'Postura da Engenhosidade',['fis','ele'])}
   if(s==='impa'){const t=ch('impt','Resistência da postura do Impacto',TDF,'',{jogo:1});if(t)res(t,'Postura do Impacto')}
   if(s&&tg('pers','Efeito persistente da postura',{perm:'Resistência a dano elemental por 1 minuto',agil:'Proficiência em salvaguarda de Destreza por 1 minuto',impa:'+10 pés de deslocamento por 1 minuto'}[s]||'Dura 1 minuto')){if(s==='perm')res(TDE,'Postura da Permanência');if(s==='impa')add('desl',10,'Postura do Impacto');if(s==='agil')F.svDes='Postura da Agilidade'}}
  if((x=ca)){if(nu)F.cab.push([10+M.des+M.sab,'Canalizador: 10 + DES + SAB',1]);add('pv',porNv('xam',P=>Math.floor(P/2)),'Canalizador');
   const et=x>=12&&tg('etera','Força Etérea','+'+h+' no dano desarmado por 1 minuto',{ki:5});WA((A,W)=>{if(W.un){A.dado('1d4','Canalizador');A.podeAtq('sab','Canalizador')}});W((A,W)=>{if(W.un)A.add('Canalizador',{d:(x>=3?Math.max(0,M.sab):0)+(et?h:0),mg:nx(x,15),mu:nx(x,15)})})}
  if((x=Sb('Caminho do Invocador'))){if(nu&&tg('armarc','Armadura Arcana','CA 13 + DES sem armadura, por 8 horas. Para você é de graça'))F.cab.push([13+M.des,'Armadura Arcana: 13 + DES']);
   if(x>=3){add('ki',M.sab,'Invocador');const n=nx(x,6,8,10,12,14,16,18);F.cast.xam={tr:1,kn:n,msp:n?n+2:0,prep:M.sab+x}}}
  if(Sb('Caminho do Metamorfo')){up('Lidar com Animais','Metamorfo',1);up('Sobrevivência','Metamorfo',1)}
  if((x=pr)){const s=ch('aura','Tipo da Aura Etérea',[['des','Destruição'],['pro','Proteção'],['cur','Cura']],'',{jogo:1,req:0,vazio:'Nenhum'});if(tg('aura','Aura Etérea','1 minuto: meia cobertura (+2 na CA e em salvaguardas de DES)'+(s==='des'?', +'+h+' no dano corpo a corpo':s==='pro'?', RD '+p+' contra dano físico e espiritual':''),{uso:'aura',ki:1})){add('ca',2,'Aura Etérea');F.svb={k:'des',v:2,src:'Aura Etérea'};if(s==='des')W((A,W)=>{if(!W.di)A.add('Aura da Destruição',{d:h})});if(s==='pro')rd(p,'Aura da Proteção',['fis','esp'])}}}
 // ----- Acólito -----
 if((x=L('aco'))){if(on)F.ska['Religião']='sab';
  if(x>=2){const s=ch('chs','Chamado Sagrado',['Protetor','Estudioso','Obreiro']);if(s==='Estudioso'){const O=['Arcanismo','História','Natureza','Persuasão','Religião'],a=ch('es1','1ª perícia do Estudioso',O),b=ch('es2','2ª perícia do Estudioso',O.filter(n=>n!==a));[a,b].filter(Boolean).forEach(n=>{up(n,'Estudioso',1);if(M.sab>0)skb(n,M.sab,'Estudioso')})}}
  if((x=Sb('Rito Espiritual'))){const s=ch('cul','Culto do Rito Espiritual',[['anc','Ancestrais'],['mas','Máscaras'],['nag','Nagacáburos']]);if(s)mk('ido','Ídolo do culto',s==='anc'?W=>!W.di&&!W.un&&!W.nat:s==='mas'?W=>W.arco:W=>!W.un&&!W.nat);
   if(x>=2){if(s==='anc'&&M.sab>0)W((A,W,w)=>{if(w.ido)A.add('Ancestrais',{d:M.sab})});if(s==='nag'&&!pes&&M.sab>0)F.da.push([M.sab,'Nagacáburos'])}}
  if(Sb('Rito das Estrelas'))up('Medicina','Rito das Estrelas');
  if((x=Sb('Rito da Natureza'))){up('Natureza','Rito da Natureza');if(x>=2)F.min.push([16+nx(x,5,11,17),'Rito da Natureza'])}
  if((x=Sb('Rito da Forja'))){if(x>=5){if(ARMMET.test(A[0])&&M.sab>1)F.da.push([meio('sab'),'Forja Viva']);res('ígneo','Forja Viva')}if(x>=17){mk('forj','Feita por você',W=>!W.un&&!W.nat);W((A,W,w)=>{if(w.forj)A.add('A Voz da Fornalha',{cat:1,mg:1,mu:1})})}}
  if((x=Sb('Rito da Tempestade'))){add('desl',5*p,'Rito da Tempestade');if(x>=2)res('elétrico','Rito da Tempestade');if(x>=8&&tg('eletro','Aura Eletrostática','+'+p+' na CA enquanto mantiver a concentração'))add('ca',p,'Aura Eletrostática')}
  if((x=Sb('Rito da Sepultura'))>=2)res('necrótico','Rito da Sepultura')}
 // ----- Arcanista -----
 if((x=L('arc'))){const lv=x,s=ch('desp1','Despertar Arcano',['Celestial','Elemental','Espiritual']),C=F.cast.arc={};
  if(s==='Celestial')add('mana',lv,'Despertar Celestial');
  if(s==='Elemental'){const e=ch('dele','Elemento do Despertar',['Água','Flora','Fogo','Gelo','Magma','Tempestade','Terra','Vento']);if(e){F.elem=e;const t={Fogo:['ígneo'],Gelo:['gélido'],Magma:['ígneo'],Tempestade:['elétrico'],Terra:['contundente']}[e];if(lv>=2){if(t)rd(lv,'Despertar Elemental ('+e+')',t);else F.rdo=[lv,'Dano do seu elemento ('+e+')']}}}
  if(lv>=2){const a=ch('assi','Assinatura Arcana',AK.filter(k=>k!=='int').map(k=>[k,AN[k]]));if(a){const m=m1(a),b=lv>=12?m:Math.max(1,Math.floor(M[a]/2));add('lon',m,'Assinatura Arcana');C.at=b;C.atsrc='Assinatura Arcana';if(lv>=7){const k=lv>=17?2*m:m;F.sp.push({id:'arc',t:'Assinatura Arcana: +'+k+' no dano ou na cura',b:k});F.cura.push([k,'Assinatura Arcana (magias)'])}}}
  const f=ch('foco','Foco de conjuração ativo',[['caj','Cajado'],['cri','Cristal'],['has','Haste'],['var','Varinha'],['orb','Orbe'],['gri','Grimório'],['cor','Arma cortante'],['con','Arma contundente'],['per','Arma perfurante'],['fam','Familiar'],['ele','Elementos']],'',{req:0});
  const hl=Math.max(1,Math.floor(lv/2));if(f==='cri')add('lon',Math.max(2,Math.floor(lv/2)),'Cristal');if(f==='caj')F.sp.push({id:'arc',t:'Cajado: +'+hl+' no dano',b:hl});if(f==='has')F.sp.push({id:'arc',t:'Haste: +'+hl+' na cura',b:0});
  if(f==='var'){C.at=(C.at||0)+h;C.atsrc=[C.atsrc,'Varinha'].filter(Boolean).join(', ');F.sp.push({id:'arc',t:'Varinha: +'+h+' no dano das magias com ataque',b:0})}if(f==='gri')F.gri=1;
  if(f==='cor'&&tg('fcor','Foco cortante','+'+h+' na CD da próxima magia',{uso:'foco'}))C.cd=h;if(f==='fam'&&tg('ffam','Familiar','+'+Math.max(1,meio('sab'))+' na CD da próxima magia',{uso:'foco'}))C.cd=Math.max(1,meio('sab'));
  if((x=Sb('Glifo Escarlate')))add('pv',x*Math.max(0,meio('int')),'Glifo Escarlate');
  if(Sb('Glifo de Zhonya')&&on)vat('ini','v','Glifo de Zhonya');
  if((x=Sb('Glifo da Efígie')))up('Natureza','Glifo da Efígie');
  if((x=Sb('Glifo das Cinzas')))F.alm=+ch('alm','Almas na Relíquia da Morte',[['0','Nenhuma'],['1','1 a 24'],['2','25 a 74'],['3','75 ou mais']],'As magias de Necromancia ganham bônus no ataque e na CD.',{jogo:1,req:0})||0;
  if((x=Sb('Glifo Ígneo'))>=18&&tg('egide','Escudo da Égide ativo','Devorador: +'+h+' na CA'))add('ca',h,'Glifo Ígneo');
  if(Sb('Glifo Púrpura')){const O=[['verg','“…”: Furtividade +5 com vantagem'],['marm','“A marmota ta falando”: repete uma jogada'],['tul','“Aquela tulipa… se mexeu?”: CAR na Percepção passiva'],['ped','“Essa pedra nunca faz NAAADA!”: +15 pés'],['haha','“Hahahaha, kkkk, loool, jajaja”'],['oleo','“Meus óleos…”: visão no escuro'],['ceus','“Ó céus, ó vida”'],['verde','“Prefiro verde… ou laranja!”'],['gosto','“Que gosto tem isso?”: resistência a veneno'],['roxo','“Tem um gosto meio roxo”: vantagem em Percepção'],['zzz','“ZZzZzZzz…zzz”: descanso curto em um minuto']],a=ch('pur1','1ª perturbação (Glifo Púrpura)',O),b=ch('pur2','2ª perturbação (Glifo Púrpura)',O.filter(o=>o[0]!==a));
   [a,b].forEach(k=>{if(k==='verg'){skb('Furtividade',5,'Glifo Púrpura');vat('Furtividade','v','Glifo Púrpura')}if(k==='tul')add('pp',Math.max(0,M.car),'Glifo Púrpura');if(k==='ped')add('desl',15,'Glifo Púrpura');if(k==='gosto')res('venenoso','Glifo Púrpura');if(k==='roxo')vat('Percepção','v','Glifo Púrpura')})}}
 // ----- origens -----
 const o=c.org,v=c.orv;
 const DSA=()=>F.cab.some(y=>y[2]); // já tem Defesa sem Armadura de outra fonte
 if(o==='min'){add('pv',porNv('',P=>Math.floor(P/2)),'Constituição Poderosa');nat('chi','Chifres','1d6','perfurante','19 x3','for','Minotauro',{pd:1});
  if(v==='Aelus'&&on)vat('ini','v','Minotauro Aelus');if(v==='Alnuk')rd(h,'Armadura Muscular',['fis','ele','ver']);if(v==='Auroque'&&nu)add('ca',1,'Minotauro Auroque')}
 if(o==='ant'){
  if(v==='Arbóreo'){if(nu)F.cab.push([10+M.des+M.con,'Pele de Árvore: 10 + DES + CON',1]);const f=ch('fib','Fibra do Arbóreo',['Nenhuma','Carvalho','Cedro','Cerejeira','Ébano','Ferrobrasa','Frutífero','Olmo','Petricita','Salgueiro','Sequoia']);
   if(f==='Sequoia')W((A,W)=>{if(W.un||W.nat)A.add('Sequoia',{d:h})});if(f==='Ferrobrasa'&&M.con>0)W((A,W)=>{if(W.un)A.add('Ferrobrasa (ígneo)',{d:M.con})})}
  if(v==='Floral')nat('esp','Chicote de Espinhos','1d4','cortante','x2',M.des>M.for?'des':'for','Floral',{pd:1,sm:1,pr:'Acuidade. O dano não soma o atributo'})}
 if(o==='con'){const O=[['nul','Nulo: +1 na CA'],['lev','Leve: CA 13 + DES'],['med','Médio: CA 16 + DES (máx. 2), RD 1'],...(v==='Ligeiro'?[]:[['pes','Pesado: CA 19, RD 2']])],s=ch('prot','Proteção Ajustável',O,'Troque em um descanso longo. O Médio e o Pesado pedem proficiência com esse tipo de armadura. Quem tem Defesa sem Armadura fica sempre no Nulo.');
  if(nu){const d0=DSA();if(!d0&&s==='lev')F.cab.push([13+M.des,'Proteção Leve: 13 + DES']);else if(!d0&&s==='med'){F.cab.push([16+Math.min(2,M.des),'Proteção Média: 16 + DES (máx. 2)']);rd(1,'Proteção Média',['fis','ele'])}else if(!d0&&s==='pes'){F.cab.push([19,'Proteção Pesada: 19']);rd(2,'Proteção Pesada',['fis','ele'])}else if(s)add('ca',1,'Proteção Nula')}
  res('venenoso','Construto');
  if(v==='Brutal'){const t=ch('conr','Resistência do Construto Brutal',['ácido','elétrico','energético','ígneo','gélido','necrótico','psíquico','radiante']);if(t)res(t,'Construto Brutal')}}
 if(o==='yor'){if(v==='Aquático'){add('ca',p,'Escorregadio (Yordle Aquático)');res('contundente','Yordle Aquático')}if(v==='Felpudo'&&!c.wp.some(w=>nWf(w).pes))add('desl',10,'Yordle Felpudo (sem arma pesada)')}
 if(o==='tro'){nat('mor','Mordida',nv>=6?'1d8':'1d6','perfurante','x2','for','Troll',{pd:1});if(v==='Troll da Areia')up('Furtividade','Troll da Areia',1);if(v==='Troll da Selva')res('venenoso','Troll da Selva')}
 if(o==='vas'){const d={'Oovi-Kat':5,Fauhwoon:5,Kiilash:5,Marai:-5}[v];if(d)add('desl',d,'Vastaya '+v);
  if(v==='Shimon')W((A,W)=>{if(W.un)A.add('Shimon',{cat:1})});if(v==='Shimon'){const s=ch('shp','Perícia do Shimon',SKN);if(s)up(s,'Shimon')}
  if(v==='Fauhwoon'){nat('chi','Chifres','1d8','contundente','x2','for','Fauhwoon');if(tg('prots','Protetores','Próximo ataque: dado uma categoria maior e +'+p+' de dano',{prox:1}))W(A=>A.add('Protetores',{cat:1,d:p}))}
  if(v==='Kiilash'){nat('gar','Garras','1d6','cortante','x2',M.des>M.for?'des':'for','Kiilash',{pd:1,pr:'Acuidade'});nat('mor','Mordida','2d4','perfurante','x2','for','Kiilash',{pd:1})}}
 if(o==='chi'){if(v==='Nocti'){up('Tecnologia','Nocti');const s=ch('noc','Perícia do Nocti',['Acrobacia','Prestidigitação','Furtividade']);if(s)up(s,'Nocti')}
  if(v==='Fulgor')W((A,W)=>{if(W.di||W.acu)A.add('Fulgor',{a:h})})}
 if(o==='dra'){const D={'Elemental Glacial':['gélido',[['chi','Chifres','1d4','perfurante','for'],['gar','Garras','1d6','cortante','fd'],['mor','Mordida','1d4','perfurante','for']]],'Elemental Infernal':['ígneo',[['chi','Chifres','1d6','perfurante','for'],['cau','Cauda','1d4','contundente','for'],['gar','Garras','1d4','cortante','des']]],'Elemental da Montanha':['trovejante',[['cau','Cauda','1d6','contundente','for'],['gar','Garras','1d4','cortante','fd'],['mor','Mordida','1d4','perfurante','for']]],'Elemental das Nuvens':['elétrico',[['chi','Chifres','1d6','perfurante','for'],['cau','Cauda','1d4','contundente','fd'],['mor','Mordida','1d4','perfurante','for']]],'Elemental do Oceano':['ácido',[['cau','Cauda','1d4','contundente','fd'],['gar','Garras','1d4','cortante','for'],['mor','Mordida','1d6','perfurante','for']]]}[v];
  if(D){F.sopro=D[0];res(D[0],'Meio-Dragão');D[1].forEach(a=>nat(a[0],a[1],a[2],a[3],'x2',a[4]==='fd'?(M.des>M.for?'des':'for'):a[4],'Meio-Dragão'))}}
 if(o==='run'){const s=ch('runa','Traço Armadura Natural',[['nao','Não tenho'],...AK.filter(k=>k!=='des').map(k=>[k,'10 + DES + '+AB[k]])],'',{req:0});if(AK.includes(s)&&nu)F.cab.push([10+M.des+M[s],'Armadura Natural: 10 + DES + '+AB[s]]);
  const r=ch('runr','Traço Resistência Natural',[['nao','Não tenho'],...TDF,...TDE,...TDS],'',{req:0});if(r&&r!=='nao')res(nv>=12&&Object.keys(TDM).some(k=>TDM[k]===r)?[r,...Object.keys(TDM).filter(k=>TDM[k]===r)]:r,'Runinata');
  [['cau','Cauda','1d4','contundente'],['gar','Garras','1d4','cortante'],['pre','Presas','1d4','perfurante'],['fer','Ferrão','1d4','perfurante'],['chi','Chifres','1d6','perfurante']].forEach(a=>nat(a[0],a[1],a[2],a[3],'x2','for','Runinata'))}
 // ----- heranças -----
 const HQ=n=>c.hz.filter(y=>y.n===n).map(y=>norm(y.q)).filter(Boolean);
 if(on&&c.hz.length){
  if(AU.pvh)add('pv',porNv('',P=>Math.floor(P/2)),(c.hz.find(y=>{const H=HZ(y.n);return H&&H[5].pv})||{n:'Herança'}).n);
  if(AU.desl)add('desl',AU.desl,'Heranças');if(AU.pp)add('pp',AU.pp,'Heranças');
  if(hz('Conjurador Natural'))add('ki',p,'Conjurador Natural');
  if(hz('Guerreiro Primal')&&nu&&!DSA())F.cab.push([10+m1('con'),'Guerreiro Primal: 10 + CON']);
  if(hz('Guerreiro Primal')&&tg('primal','Alvo ainda sem dano na rodada','Guerreiro Primal: +1d4+'+p+' no dano corpo a corpo',{prox:1}))W((A,W)=>{if(!W.di)A.add('Guerreiro Primal',{ex:'1d4',d:p})});
  if(hz('Variante Colosso'))W((A,W)=>{if(!W.di)A.add('Variante Colosso',{d:1})});
  if(hz('Variante Glacinata'))rd(p,'Variante Glacinata',['gélido']);
  if(hz('Adaptação Selvagem'))rd(p,'Adaptação Selvagem',['ácido','ígneo']);
  if(hz('Hiperatividade Rúnica')&&solto)rd(1,'Hiperatividade Rúnica',['fis','ele','ver']);
  if(hz('Cura Ottrani'))F.cura.push([p,'Cura Ottrani']);
  if(hz('Disciplina é Força')){const q=HQ('Disciplina é Força');W((A,W,w)=>{const n=norm(W.b),n2=norm(w.n);if(q.some(y=>n===y||n2===y||n2.startsWith(y+' ')))A.add('Disciplina é Força',{d:p})})}
  if(hz('Fúria de Warmog'))W((A,W)=>{if(!W.di&&W.m2)A.add('Fúria de Warmog',{d:p,mg:1})});
  if(hz('Brutalizador'))W((A,W,w)=>{if(W.un||/^chifre/i.test(w.n))A.add('Brutalizador',{cat:1,mg:1})});
  if(hz('Madeira de Lei')){res('contundente','Madeira de Lei');W((A,W)=>{if(W.un||W.nat)A.add('Madeira de Lei',{cat:1})})}
  if(hz('Estilo do Mar'))W((A,W)=>{if(/^(lança|tridente)(?![a-zà-ú-])/i.test(W.b)&&!/^lança (de fogo|chamas|granadas)/i.test(W.b))A.add('Estilo do Mar',{mg:1,mu:1})});
  if(hz('Graça do Felino'))W((A,W)=>{if(W.nat)A.add('Graça do Felino',{cat:1})});
  if(hz('Mestre de Vinhas'))W((A,W,w)=>{if(/^chicote de espinhos/i.test(w.n))A.add('Mestre de Vinhas',{a:1,cat:1})});
  if(hz('Rocha Bruta'))W((A,W)=>{if(W.un||W.nat)A.add('Rocha Bruta',{ex:nv>=18?'1d10':nv>=12?'1d8':nv>=6?'1d6':'1d4'})});
  if(hz('Sangue Arcano'))F.sp.push({id:'',t:'Sangue Arcano: +'+2*p+' no dano contra um alvo, ou +'+p+' contra vários',b:2*p});
  if(hz('Floricorvus')){const s=ch('flo','Floricorvus',[['atq','Ataque mágico'],['cd','CD de magia']]);if(s==='atq'){add('atm',h,'Floricorvus');F.mgm=1}if(s==='cd')add('cd',h,'Floricorvus');F.sp.push({id:'',t:'Floricorvus: +'+p+' nos efeitos (dano ou cura)',b:p})}
  if(hz('Resiliência Adaptativa')){const s=ch('resi','Resiliência Adaptativa',[['vel','Velocidade: metade da DES nos PV no lugar da CON'],['rig','Rigidez: metade da CON na CA no lugar da DES']]);if(s==='vel')F.cpv=meio('des');if(s==='rig')F.dca=meio('con')}
  [['Detectar Fraquezas','int','fqi'],['Perceber Fraquezas','sab','fqs']].forEach(([n,k,q])=>{if(!hz(n)||meio(k)<1)return;const s=ch(q,n,[['dano','+'+meio(k)+' no dano dos ataques'],['atq',AN[k]+' (metade) no lugar da FOR no ataque']]);if(s==='dano')W(A=>A.add(n,{d:meio(k)}));if(s==='atq')W((A,W)=>{if(A.at==='for'&&meio(k)>M.for)A.add(n,{a:meio(k)-M.for})})});
  if(c.hz.some(y=>y.n==='Variante Meio-Vastaya'&&/shimon/i.test(y.q)))W((A,W)=>{if(W.un)A.add('Meio-Vastaya Shimon',{cat:1})})}
 // ----- runas e Pulso -----
 R.ru.forEach(I=>{if(!I.X)return;const n=I.n,k='run'+I.i,ef=(c.runas[I.i].m||[]).filter(y=>y==='ef').length,u={uso:k};
  if(n==='Bênção do Vigia'){add('pv',nv*(I.syn?2:1),n);if(tg('vigia_a','Bênção do Vigia ativa','2 rodadas: RD '+(p+ef)+', até contra dano verdadeiro, e você recebe metade do dano do aliado',u))rd(p+ef,n,['fis','ele','ver'])}
  if(n==='Fôlego de Guerra'){rd(h,n,['fis','ele','ver']);if(I.syn)add('pv',nv,n);if(tg('folg','Fôlego de Guerra ativo','1 minuto: PV máximos e atuais + 2 × Pulso, +4 na CA, RD 5 no lugar da RD da Runa, +1 ataque e tira 1d4 de Exaustão',{...u,folg:1})){add('ca',4,n);if(c.lig.folgv)add('pv',nn(c.lig.folgv),n+' (Pulso)');F.rd=F.rd.filter(y=>y.src!==n);rd(Math.max(5,h),n,['fis','ele','ver']);F.atk1=1}}
  if(n==='Força Adamantina'){add('mana',nv,n);if(tg('adam','Força Adamantina ativa','2 rodadas parado: +'+h+' na CD, magias 1 nível acima e com dado maior, RD '+p+'. No fim, 2 de Exaustão',{...u,exa:2})){add('cd',h,n);rd(p,n,['fis','ele','ver'])}}
  if(n==='Escudo'&&tg('escrun','Runa Escudo ativa',(p+(I.syn?h:0))+' rodadas: +'+h+' na CA ou na salvaguarda, +10 pés e resistência ao tipo de dano que você recebeu',u)){F.resA='Runa Escudo';add('ca',h,'Runa Escudo');add('desl',10,'Runa Escudo');if(ef)rd(2,'Runa Escudo',['fis','ele','ver'])}
  if(n==='Temerário'){const q=h*(1+(I.syn?1:0)+ef);if(tg('teme','Temerário ativo','Até o seu próximo turno: imune a dano (menos o verdadeiro), +10 pés e +'+q+' no dano. No fim, 1 de Exaustão',{...u,exa:1})){F.imu=n;add('desl',10,n);W(A=>A.add(n,{d:q}))}}
  // dado de Pulso (a Maestria sobe a categoria em algumas), dado base e o que a Sinergia soma
  const PD=R.pd[1],PM=dUp(PD,ef),PB='1'+R.pd[0],S=I.syn?1:0,PH=S*(p+h),cc=W=>!W.di,dist=W=>W.di,rod=2+ef+' rodadas';I.cd=8+p+R.half;
  const el=(k2,L)=>ch(k2,'Elemento da Runa '+n,L||TDE);
  // liga: soma nos ataques que passam em q; prox = só no próximo ataque
  const la=(k2,sub,q,o,x)=>{const on=tg(k2,n,sub,{...u,...(x||{})});if(on)W((A,W,w)=>{if(q(W))A.add(n,o)});return on};
  // rolagem ao ativar: e = dados, t = o que é, sv = salvaguarda do alvo, o = {cu: cura, tpv: vira PV temporários, per: rola de novo a cada rodada}
  const ro=(e,t,sv,o)=>{if(on)I.rl=Object.assign({e,t,sv:sv||''},o||{})};
  if(n==='Armamento Aprimorado'){const s=el('elarm');if(la('rarm',rod+': +'+h+' no acerto e +'+h+R.pd[0]+(S?'+'+p:'')+' de dano'+(s?' '+s:'')+' com arma corpo a corpo',W=>cc(W)&&!W.un&&!W.nat,{a:h,d:S*p,ex:h+R.pd[0]})&&S&&s)res(s,n)}
  if(n==='Ataque Elemental'){const s=el('elata');if(la('rele','Próximo ataque: +'+soma(PM,PH)+' de dano'+(s?' '+s:'')+', e resistência a esse dano até o seu próximo turno',()=>1,{d:PH,ex:PM},{prox:1})&&s)res(s,n)}
  if(n==='Atropelar')la('ratr','Depois de andar metade do deslocamento em linha reta, o próximo ataque corpo a corpo causa +'+soma(PM,PH)+'. O alvo faz salvaguarda de FOR ou cai',cc,{d:PH,ex:PM},{prox:1}),I.sv='FOR';
  if(n==='Bênção do Ancião Carmesim')la('ranc','Até o fim do próximo turno: +'+PD+' necrótico corpo a corpo com arma marcial, e você ganha esse dano em PV temporários'+(S?'. A cada 5 de dano necrótico, recupera 1 PV':''),W=>cc(W)&&W.marc,{ex:PD});
  if(n==='Disparo Energizado')la('rdis','Próximo ataque à distância: +'+soma(PM,PH)+' de dano',dist,{d:PH,ex:PM},{prox:1});
  if(n==='Disparos Vorazes'){const s=el('elvor');la('rvor',rod+': +'+h+' no acerto e +'+PB+' de dano'+(s?' '+s:'')+' à distância. Quem está a '+(S?10:5)+' pés do alvo sofre metade'+(S?' +'+p:''),dist,{a:h,ex:PB});I.sv='DES'}
  if(n==='Energizar Ataque')la('rene',(S?h+1+' turnos':'Até o começo do próximo turno')+': +'+soma(PM,S*h)+' de dano corpo a corpo',cc,{d:S*h,ex:PM});
  if(n==='Roubar Vida')la('rrou','Próximo ataque corpo a corpo: +'+soma(PM,PH)+' necrótico, e você recupera metade disso'+(S?' +'+h:'')+' em PV',cc,{d:PH,ex:PM},{prox:1});
  if(n==='Lança Luminar'){I.cd+=2*ef;I.sv='CON';la('rlan','Próximo ataque com arma à distância: +'+soma(nVezes(PD,3),S*p)+' radiante. Na falha o alvo fica Cego e você sofre 1d8 verdadeiro',dist,{d:S*p,ex:nVezes(PD,3)},{prox:1})}
  if(n==='Trunfo do Crepúsculo')la('rtru',3+ef+' rodadas: aura de 15 pés e Invisibilidade. Um ataque causa +'+soma(PD,2*S*p)+' rúnico',()=>1,{d:2*S*p,ex:PD},{prox:1});
  if(n==='Selo da Lua Minguante'){I.sv='CON';if(tg('rsel','Alvo com o Selo',rod+': vantagem nos ataques contra ele'+(S?' e multiplicador de crítico +1':'')+'. Ele causa metade do dano',u))W(A=>{A.vat.push(n);if(S)A.add(n,{mu:1})})}
  if(n==='Pesadelo Vivo'){I.sv='SAB';if(S&&tg('rpes','Alvo amedrontado','Pesadelo Vivo: +'+p+' no dano contra ele'))W(A=>A.add(n,{d:p}))}
  if(n==='Enlace Virente'){I.sv='DES';if(S&&tg('renl','Alvo preso no Enlace Virente','+'+PB+' no dano contra ele'))W(A=>A.add(n,{ex:PB}))}
  if(n==='Barreira Rúnica')ro(soma(PM,S*(2*p+h)),'PV temporários por 1 minuto, com resistência a dano simples','',{tpv:1});
  if(n==='Cura')ro(soma(PM,S*h),'PV de cura','',{cu:1});
  if(n==='Bênção Estelar')ro(nVezes(PD,h),'PV de cura para cada um','',{cu:1});
  if(n==='Restauração Estelar'){ro(soma(nVezes(PD,2),2*S*p),'PV de cura. Tira também 1d4 de Exaustão e uma condição','',{cu:1});rd(p,n,['necrótico'])}
  if(n==='Partícula de Medo'){I.cd+=S*h;ro(soma(PM,PH),'psíquico e Amedrontado na falha','SAB')}
  if(n==='Cegar')ro(soma(PM,PH),'psíquico e Cego na falha','CON');
  if(n==='Sangrar')ro(soma(PB,PH),'necrótico na falha, e metade disso'+(S*h+ef?' +'+(S*h+ef):'')+' em Sangramento','CON');
  if(n==='Desidratação'){I.cd+=2*ef;ro('1d4','de Exaustão no alvo, na falha','CON')}
  if(n==='Elegia'){ro(PD,'necrótico e 1 de Exaustão na falha','CON',{per:1});if(S)res('necrótico',n)}
  if(n==='Peçonha da Terra'){ro(PD,'venenoso e Intoxicado na falha','CON',{per:1});W((A,W,w)=>{if(/venenoso|letífero/i.test(w.ty||''))A.add(n,{cat:1})})}
  if(n==='Relâmpago Perfurante')ro(PD,'elétrico e Incapacitado na falha','DES');
  if(n==='Encorajar')ro(soma(PB,S*h+ef),'somado ao teste do aliado');
  if(n==='Incitar')I.sv='CAR';if(n==='Vulnerabilizar a Elemento')I.sv='CON';
  if(n==='Aura Elemental'){const s=el('aurael'),l=tg('raur','Aura Elemental ativa',rod+': RD '+p+' contra o elemento, e quem está a 5 pés sofre o dano da Runa',u);if(s)rd(l?p:h,n,[s]);ro(soma(PD,S*p),(s||'do elemento')+' (metade se passar)','CON',{per:1})}
  if(n==='Ribombar Lancinante'){I.cd+=2*ef;ro(PD,'trovejante e Atordoado na falha','CON')}
  if(n==='Ribombar Lancinante'&&I.syn)W((A,W,w)=>{if((W.simp||W.marc)&&!W.man&&/contundente/i.test(w.ty||''))A.add(n,{cat:1})})});
 // tipos do Pulso: usa as escolhas novas; sem elas, lê o que estava escrito no campo antigo (c.pe)
 {const tx=norm(c.pe),tem=L=>L.filter(t=>tx.split(' ').includes(norm(t))),mag=nv>=11;
  if(on&&c.pulso==='esm'){const f=ch('pf','Dano físico reduzido (Pulso Esmeralda)',mag?[...TDF,...TDFM]:TDF,'',{aba:'run'})||tem(TDF)[0]||'',E=[1,2,3].slice(0,1+nx(nv,9,17)).map(i=>ch('pe'+i,'Dano elemental reduzido'+(nv>=9?' ('+i+'º)':''),mag?[...TDE,...TDEM]:TDE,'',{aba:'run'})||tem(TDE)[i-1]||'');
   F.esm=[f,...E].filter(Boolean);if(c.pr)rd(c.pr,'Pulso Esmeralda',F.esm)}
  if(on&&c.pulso==='rub'){const s=ch('pr1','Tipo de dano amplificado (Pulso Rubi)',mag?[...TDF,...TDFM,...TDE,...TDEM,...TDS]:[...TDF,...TDE,...TDS],'',{aba:'run'})||tem([...TDF,...TDE,...TDS])[0]||'';F.rub=s;
   if(c.pr&&tg('rubi','Pulso Rubi no próximo ataque','+'+c.pr+' no dano'+(s?' '+s:'')+', uma vez por turno (multiplica no crítico)',{prox:1}))W(A=>{A.fx+=c.pr;A.src.push('Pulso Rubi: +'+c.pr)})}
  if(on&&c.pulso==='ame')F.ame=ch('pa','O que o Pulso Ametista recupera',[['pv','Vida'],['mana','Mana'],['ki','Ki']],'',{aba:'run'})||(/vida/.test(tx)?'pv':/mana/.test(tx)?'mana':/ki/.test(tx)?'ki':'')}
 return F}
// ---------- usos e CDs das habilidades ----------
// cada linha: [nível em que começa, chave, nome, usos, descanso, texto, {roll, heal, cu}] · cu = é cura (soma Pulso Diamante e Cura Ottrani)
function nUsos(c,R){const M=R.m,p=R.pb,h=Math.floor(p/2),F=R.fx,L=id=>lvOf(c,id),S=s=>lvSub(c,s),m1=k=>Math.max(1,M[k]),h1=k=>Math.max(1,Math.floor(M[k]/2)),cd=k=>8+p+M[k];
 const U=(x,T)=>{if(x)T.forEach(t=>{if(x>=t[0]&&t[3]>0)R.res.push(Object.assign({k:t[1],n:t[2],max:t[3],rec:t[4],sub:t[5]||''},t[6]||{}))})};
 const CD=(n,v,a)=>R.cds.push([n,v,a]);R.cds=[];let x;
 if((x=L('com'))){const e=c.op.tec,k=(e==='for'||e==='des')&&F.on?e:M.des>M.for?'des':'for',mt=F.on&&c.hz.some(y=>y.n==='Mestre Tático')?2:0,d=cd(k)+mt;CD('Técnicas de Combate',d,AB[k]);
  U(x,[[1,'tec','Técnicas de Combate',p,'pleno','CD '+d]]);
  U(S('Honra do Armestre')||S('Armestre'),[[7,'vinc','Vínculo Mortal',p,'pleno','Arma Vinculada conta como mágica por '+p+' rodadas']]);
  U(S('Belator'),[[1,'maes','Maestria Flexível',2*p,'longo','Maestria com a arma por '+p+' rodadas'],[7,'mut','Combate Mutável',p,'pleno','Usa uma técnica que você não conhece']]);
  U(S('Strategos'),[[1,'estr','Estratégia',Math.max(0,M.int+M.car),'pleno',(S('Strategos')>=18?'+2d6':'+1d4')+' em ataques e salvaguardas dos aliados'],[20,'perf','Perfeição em Combate',1,'longo','10 minutos']]);if(S('Strategos')>=14)CD('Desprezo',cd('car'),'CAR')}
 if((x=L('bru'))){if(x>=3)CD('Ira',cd('for'),'FOR');U(x,[[3,'ira','Ira',m1('con'),'longo','CD '+cd('for')]]);
  U(S('Anima das Cicatrizes Rúnicas'),[[6,'cicobj','Objetos imbuídos com magia',m1('sab'),'pleno'],[10,'cicabs','Absorver magia',nx(x,10,15,20),'pleno','Salvaguarda de CON, CD 12 + nível da magia'],[14,'cicsob','Runa de Sobrecarga',h1('con'),'pleno'],[18,'cicgue','Runa de Guerra',h1('con'),'pleno']]);
  U(S('Anima do Lutador'),[[18,'marcha','Marcha de Ataque',h,'pleno']])}
 if((x=L('ati'))){if(x>=2)CD('Truques de Tiro',cd('des'),'DES');U(x,[[18,'costas','Costas Quentes',h1('sab'),'longo']]);
  U(S('Trilha do Atrnach'),[[1,'encar','Encarando o Perigo',p,'curto'],[10,'tudo','Tudo ou Nada',m1('sab'),'longo','3 de Bravura: o acerto vira crítico'],[13,'raspao','De Raspão',h,'longo'],[17,'perigo','Eu Sou o Perigo',1,'longo','Vantagem contra a morte']]);
  U(S('Trilha do Ravasz'),[[6,'munenc','Munições encantadas a mais',Math.max(0,M.sab),'longo'],[17,'marcar','Marca Rúnica',1,'longo']]);
  U(S('Trilha do Vanator'),[[10,'vancon','Mestre das Condições',p,'longo']])}
 if((x=L('bod'))){CD('Ki (Sutras)',cd('sab')-R.ex,'SAB');U(x,[[4,'intui','Intuição de Combate',Math.max(0,M.sab),'pleno','+'+Math.max(0,Math.floor(M.sab/2))+' no acerto por '+p+' rodadas']]);
  U(S('Doutrina da Dança das Lâminas'),[[15,'vang','Lâmina da Vanguarda',Math.max(0,M.sab),'pleno','8d6 cortante, CD '+(cd('sab')-R.ex),{roll:'8d6'}]]);
  U(S('Doutrina da Via Shinobi'),[[1,'neio','Neio',p,'pleno','+'+Math.max(0,x>=9?M.sab:Math.floor(M.sab/2))+' em uma jogada'],[15,'plen','Plenitude Corporal',h,'pleno','Resistência ao dano recebido']])}
 if((x=L('cac'))){U(x,[[2,'consc','Consciência Primitiva',m1('sab'),'pleno','Marca a presa: +1d6 de dano por 1 hora'],[14,'trunfo','Trunfo',h1('sab'),'longo','CD '+cd('sab')]]);if(x>=14)CD('Trunfo',cd('sab'),'SAB');
  const a=S('Enclave do Arqueiro Rúnico'),d=cd('sab')+(a>=20?M.sab:0);if(a>=3)CD('Disparo Rúnico',d,'SAB');U(a,[[3,'dispr','Disparo Rúnico',2+2*nx(a,7,10,15,18),'longo','CD '+d],[11,'atirr','Impulso Rúnico: Atirador Rúnico',1,'pleno'],[13,'egidr','Égide Rúnica',1,'longo','Refaz a salvaguarda contra uma magia']]);
  U(S('Enclave do Mestre da Caça'),[[13,'cacap','Caça Aprimorada',h,'pleno']])}
 if((x=L('mer'))){U(x,[[18,'golpe','Golpe de Sorte',h1('int'),'longo']]);
  {const a=S('Cabala do Ás Rúnico'),d=['1d6','1d8','1d10','1d12'][nx(a,5,11,17)];U(a,[[1,'cargar','Carga Rúnica',4+nx(a,4,7,10,13,16,19),'longo','Dado '+d.slice(1),{roll:d}]])}
  U(S('Cabala do Assassino'),[[7,'invis','Espreitar: Invisibilidade',m1('int'),'pleno'],[7,'shunpo','Espreitar: Shunpo',m1('int'),'pleno'],[11,'invest','Ataque de Investida',m1('des'),'pleno']]);if(S('Cabala do Assassino')>=9)CD('Ciclone de Adagas',cd('des'),'DES');
  U(S('Cabala do Espião'),[[7,'maginv','Magia Invisível',h,'pleno'],[9,'fraq','Criar Fraqueza (inimigo)',m1('int'),'pleno'],[9,'fraqa','Criar Fraqueza (aliado)',m1('car'),'pleno'],[11,'engan','Enganar',h1('int'),'pleno','Modificar Memória']]);
  U(S('Cabala do Explorador'),[[3,'encarm','Encontrar Armadilhas',1,'pleno'],[7,'detmag','Detectar Magia',Math.max(0,S('Cabala do Explorador')>=13?M.int:Math.floor(M.int/2)),'pleno'],[13,'ident','Identificar',m1('int'),'pleno'],[20,'expvid','Experiência de Vida',p,'pleno']])}
 if((x=L('xam'))){U(x,[[13,'feral','Unidade Feral',Math.max(0,Math.floor(M.sab/2)),'pleno']]);
  U(S('Caminho do Canalizador'),[[18,'poss','Possessão Protetora',1,'pleno']]);U(S('Caminho do Invocador'),[[9,'linhas','Linhas Espectrais',h,'pleno']]);
  U(S('Caminho do Metamorfo'),[[1,'forma','Forma Selvagem',x>=20?99:p,'pleno',(10+x)+' PV temporários',{tpv:10+x}],[13,'formah','Forma Híbrida',1,'longo'],[17,'formas','Forma Superior',1,'pleno'],[18,'aumred','Aumentar/Reduzir',p,'pleno'],[20,'metam','Metamorfose',m1('sab'),'pleno']]);
  U(S('Caminho do Propagador'),[[1,'aura','Aura Etérea',x>=20?99:p,'pleno','1 Ki, 1 minuto']])}
 if((x=L('aco'))){const d=(R.cast.find(k=>k.id==='aco')||{cd:cd('sab')}).cd,n=S;if(x>=2)CD('Liturgia',d,'SAB');
  U(x,[[2,'litur','Liturgia',p,'pleno','CD '+d],[2,'liturob','Liturgia do Obreiro',F.on&&c.op.chs==='Obreiro'?1:0,'longo','1 uso a mais por descanso longo'],[10,'interv','Intervenção Quintessencial',1,'pleno']]);
  U(n('Rito Espiritual'),[[1,'bencesp','Bênção do Espírito',Math.max(1,x+m1('sab')),'pleno'],[6,'golpet','Golpe Etéreo',m1('sab'),'longo'],[11,'recep','Receptáculo Etéreo',Math.max(1,p+M.sab),'pleno'],[14,'testesp','Teste de Espírito',m1('sab'),'pleno'],[17,'salto','Salto de Fé',1,'pleno'],[20,'restflu','Restaurar o Fluxo',m1('sab'),'pleno','Restauração menor e maior']]);
  {const e=n('Rito das Estrelas'),q=3+nx(e,9,13,17);U(e,[[1,'toque','Toque curativo',2*p,'longo','1d6+'+p+' PV',{roll:'1d6+'+p,cu:1}],[5,'chamest','Chamado Estelar',m1('sab'),'pleno',q+'d8+'+p,{roll:q+'d8+'+p}],[8,'revit','Revitalizar',m1('sab'),'pleno'],[11,'infus','Infusão Astral',h,'longo'],[14,'silen','Silêncio',m1('sab'),'pleno'],[20,'restvid','Restaurar a Vida',1,'pleno'],[20,'regen','Regeneração',m1('sab'),'pleno']])}
  {const e=n('Rito da Forja'),q=2+nx(e,10,14,18)+'d6',f=4+nx(e,16,20)+'d6';U(e,[[1,'dadiva','Dádiva da Forja',p,'longo'],[6,'almaf','Alma da Forja',m1('con'),'pleno',q,{roll:q}],[11,'fole','Fôlego do Fole',m1('con'),'pleno',f+' ígneo',{roll:f}],[14,'toquef','Toque da Forja',p,'pleno'],[20,'chamf','Chamado do Deus da Forja',1,'longo']])}
  {const e=n('Rito das Marés'),q=2+nx(e,6,10,14,18)+'d6';U(e,[[1,'mareo','Maré Oscilante',m1('sab'),'pleno'],[2,'domflu','Domar o Fluxo',m1('sab'),'pleno','Reduz '+m1('sab')*(e>=10?2:1)+' do dano'],[5,'vazan','Vazante e Fluxo',m1('sab'),'pleno',q,{roll:q,cu:1}],[6,'conjmar','Conjurador das Marés',m1('sab'),'pleno','Criar ou destruir água'],[8,'aurapr','Aura Protetora',h1('sab'),'pleno'],[11,'prisao','Prisão Aquática',m1('sab'),'pleno','4d8',{roll:'4d8'}],[14,'criamar','Cria do Mar',m1('sab'),'pleno','6d10',{roll:'6d10'}],[17,'tsuna','Tsunami',1,'pleno'],[20,'gronda','Grande Onda',m1('sab'),'longo','Jato d’água']])}
  U(n('Rito da Natureza'),[[5,'raizes','Encantador de Raízes',m1('sab'),'pleno','Para cada magia da característica'],[8,'virente','Crescimento Virente',Math.max(1,Math.floor(x/2)),'pleno'],[11,'floresc','Florescimento Fatal',h,'pleno'],[14,'protnat','Proteção da Natureza',1,'pleno'],[17,'retrib','Retribuir Bênção',h1('sab'),'pleno']]);
  {const e=n('Rito da Sepultura'),q=2+nx(e,10,14,18)+'d8';U(e,[[5,'repouso','Repouso Tranquilo',m1('sab'),'pleno'],[6,'extrema','Extrema-Unção',p,'pleno',q,{roll:q}],[8,'prociss','Procissão Sombria',m1('sab'),'pleno'],[14,'donzela','Donzela das Lamentações',h1('sab'),'pleno'],[17,'investd','Investidura dos Mortos',h,'pleno'],[20,'necrop','Animar Mortos e Revivificar',m1('sab'),'pleno']])}
  U(n('Rito da Tempestade'),[[1,'prottem','Proteção da Tempestade',m1('sab'),'pleno','2d8+'+2*x+' PV temporários',{roll:'2d8+'+2*x,rtpv:1}],[11,'afinid','Afinidade da Tempestade',p,'longo'],[14,'ventos','Ventos de Guerra',Math.max(0,M.sab),'pleno','Lufada de vento'],[20,'contven','Controlar os Ventos',Math.max(0,M.sab),'pleno']])}
 if((x=L('arc'))){const f=F.on?c.op.foco:'',a20=(k,n,r)=>[20,'arc20',n,m1(k||'int'),r||'pleno','Duas magias sem gastar Mana'];
  if(['cor','con','per','fam','ele'].includes(f))U(x,[[1,'foco','Foco de conjuração',h,'pleno',{cor:'+'+h+' na CD da magia',con:'Alvo pode ficar Enfraquecido',per:'Ignora meia cobertura',fam:'+'+h1('sab')+' na CD da magia',ele:'Rola de novo '+h+' dado(s) de dano'}[f]]]);
  U(S('Glifo das Cinzas'),[a20('','Arcano das Cinzas')]);U(S('Glifo da Efígie'),[a20('','Arcano da Invocação')]);U(S('Glifo Elementalista'),[[1,'domele','Domar Elementos',p,'pleno','+1 de Mana na magia'],a20('','Arcano Elemental')]);
  U(S('Glifo Escarlate'),[[14,'arcvit','Arcanum Vitæ',m1('con'),'pleno'],a20('','Arcano Carmesim')]);U(S('Glifo Ígneo'),[a20('','Arcano das Chamas')]);
  U(S('Glifo do Magus'),[[8,'ctrlmana','Controle de Mana',h1('int'),'pleno'],[14,'varia','Variação Arcana',h1('int'),'pleno','Para cada opção'],[18,'trancar','Trançar Arcano',1,'pleno'],a20('','Arcano do Magistrado')]);
  {const P=F.on?[c.op.pur1,c.op.pur2]:[];U(S('Glifo Púrpura'),[[1,'marmota','A marmota ta falando',P.includes('marm')?h:0,'pleno','Repete uma jogada'],[1,'cochilo','Descanso curto em um minuto',P.includes('zzz')?1:0,'longo'],[14,'transmog','Transmogular!',h1('int'),'pleno'],a20('','Arcano Púrpura')])}
  U(S('Glifo da Tecelã'),[[14,'muro','Muro da Tecelã',m1('sab'),'pleno'],[18,'sismo','Controle Sísmico',1,'pleno'],a20('','Arcano da Terra')]);
  U(S('Glifo Vítreo'),[[1,'jmente','Janela da Mente',1,'pleno'],[1,'jmente1','Janela da Mente: refazer um 1',1,'pleno'],[8,'persist','Persistência',m1('car'),'pleno'],[14,'jalma','Janela da Alma',m1('car'),'pleno','Para cada opção'],[18,'espmen','Especialização Mental',m1('car'),'pleno'],a20('','Arcano da Mente')]);
  U(S('Glifo de Zhonya'),[[1,'tempoe','Tempo Engarrafado',m1('int'),'pleno'],[8,'prottmp','Proteção do Tempo',h1('int'),'pleno'],a20('','Arcano do Tempo','longo')])}
 // origem
 const nv=R.nv,o=c.org,v=c.orv,G=['1d4','1d6','2d4','2d6','3d4'][cl(p-2,0,4)],O=T=>U(nv,T);
 if(o==='min')O([[1,'reativ','Reativos',v==='Aelus'?h:0,'pleno'],[1,'palavr','Palavras dos Alnuk',v==='Alnuk'?p:0,'longo'],[1,'urro','Urro do Auroque',v==='Auroque'?m1('con'):0,'longo','CD '+(10+p+M.con)]]);
 if(o==='con')O([[1,'ultra','Ultrapassar os limites',v==='Brutal'?h:0,'longo','40 pés por 3 turnos'],[1,'geoloc','Geolocalização',v==='Emissário'?p:0,'longo'],[1,'cinet','Energia Cinética',v==='Ligeiro'?h:0,'longo']]);
 if(o==='yor'){O([[1,'glam','Glamour',h,'pleno','Dado '+G,{roll:G}]]);if(v==='Feérico')CD('Essência Feérica',cd('car'),'CAR')}
 if(o==='tro')O([[1,'cacada','Em Caçada',v==='Troll do Gelo'?p:0,'pleno','+15 pés de deslocamento']]);
 if(o==='chi')O([[1,'energia','Energia Chireana',h,'longo'],[1,'geoloc','Geolocalização',v==='Fulgor'?p:0,'longo']]);
 if(o==='ant'){O([[1,'cedro','Fibra de Cedro: criar muda',F.on&&v==='Arbóreo'&&c.op.fib==='Cedro'?1:0,'longo'],[1,'cerej','Fibra de Cerejeira: névoa',F.on&&v==='Arbóreo'&&c.op.fib==='Cerejeira'?1:0,'longo']]);if(v==='Floral')CD('Floral',cd('con'),'CON')}
 if(o==='dra'){const d=p+'d6';if(nv>=2)CD('Arma de Sopro',cd('con'),'CON');O([[2,'sopro','Arma de Sopro',p,'pleno',d+(F.sopro?' '+F.sopro:'')+', CD '+cd('con'),{roll:d}],[8,'drac','Forma Dracônica',h,'pleno']])}
 if(o==='vas'){const s=x=>v===x;if(s('Oovi-Kat'))CD('Clone',cd('car'),'CAR');if(s('Marai'))CD('Sonar',cd('con'),'CON');const so='1d4+'+(p+M.con),re=p+Math.max(0,Math.floor(M.sab/2));
  O([[1,'clone','Clone',s('Oovi-Kat')?p:0,'pleno','CD '+cd('car')],[1,'sonar','Sonar',s('Marai')?p:0,'pleno',so+', CD '+cd('con'),{roll:so}],[1,'semlim','Sem Limites',s('Shimon')?p:0,'pleno'],[1,'simia','Fúria Símia',s('Shimon')?2*p:0,'pleno'],[1,'autosac','Autosacrifício',s('Ottrani')?Math.max(1,Math.floor(nv/2)):0,'pleno'],[1,'resgate','Resgate',s('Ottrani')?p:0,'pleno',re+' PV',{roll:String(re),cu:1}],[1,'plumad','Plumadagas',s('Lhotlan')?3+p:0,'pleno'],[1,'fogove','Fogo Vesani',s('Vesani')?p:0,'longo'],[1,'devorar','Devorar',s('Vesani')?h:0,'longo']])}
 // heranças e runas
 if(F.on){const T=n=>c.hz.some(y=>y.n===n)?1:0;
  O([[1,'bioen','Energia (Bioenergia)',T('Bioenergia')*p,'longo'],[1,'hiper','Hiperatividade Rúnica',T('Hiperatividade Rúnica')*h,'pleno'],[1,'rocha','Rocha Bruta',T('Rocha Bruta')*p,'pleno','CD '+cd('con')],[1,'anfib','Constituição Anfíbia',T('Constituição Anfíbia')*h,'pleno',R.pd[1]+'+'+nv+' PV',{roll:R.pd[1]+'+'+nv,heal:1,cu:1}],[1,'fottr','Força Ottrani',T('Força Ottrani')*p,'pleno','Dano contundente: +1 categoria, margem e multiplicador']]);
  if(T('Rocha Bruta'))CD('Rocha Bruta',cd('con'),'CON');if(R.ru.some(I=>I.X&&I.n==='Selo da Lua Minguante'))O([[1,'selo','Segredo Lunar',h,'pleno','Uso a mais para outra Runa']])}}
function nCalc(c){const R={},d=ND;
 R.nv=Math.min(20,tot(c));R.pb=2+Math.floor((R.nv-1)/4);
 R.ob={};AK.forEach(k=>R.ob[k]=0);if(c.ob[0])R.ob[c.ob[0]]+=2;if(c.ob[1]&&c.ob[1]!==c.ob[0])R.ob[c.ob[1]]+=1;
 R.a={};AK.forEach(k=>{R.a[k]=c.a[k]+R.ob[k]+c.ax[k]});
 // aumento de atributo do 20º nível de algumas subclasses (só no automático)
 R.fa={};if(c.am==='auto')AT20.forEach(([s,ks,v,mx,op])=>{if(lvSub(c,s)<20)return;const L=op?[ks.includes(c.op[op])?c.op[op]:ks.reduce((a,b)=>R.a[b]>R.a[a]?b:a)]:ks;L.forEach(k=>{const n=c.semlim?R.a[k]+v:Math.max(R.a[k],Math.min(mx,R.a[k]+v));if(n>R.a[k]){R.fa[k]=(R.fa[k]||0)+n-R.a[k];R.a[k]=n}})});
 R.m={};AK.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m;
 R.ex=c.exa;
 const C0=CLS(c.cls[0].id);R.C0=C0;
 const svs=C0?[...C0.sv,...(C0.svc&&C0.svc.includes(c.svc)?[c.svc]:[])]:[];if(lvOf(c,'mer')>=15)svs.push('sab');
 const AU=R.au=c.am==='auto'?nAuto(c,R):null;if(AU)AU.sv.forEach(k=>{if(!svs.includes(k))svs.push(k)});
 R.A=(window.fcAtq&&fcAtq.row('rn',c.arm))||d.arm.find(x=>x[0]===c.arm)||d.arm[0];R.S=(window.fcAtq&&fcAtq.row('rn',c.esc))||d.esc.find(x=>x[0]===c.esc)||d.esc[0];R.hpL=hpL(c);
 // runas
 R.half=Math.max(1,Math.floor(R.nv/2));R.pd=d.pd[R.pb]||d.pd[2];
 R.nRun=RUNLV.filter(l=>R.nv>=l).length;R.nMs=MSLV.filter(l=>R.nv>=l).length;
 R.msUsed=c.runas.slice(0,R.nRun).reduce((s,r)=>s+r.m.filter(Boolean).length,0);
 R.ru=c.runas.slice(0,R.nRun).map((r,i)=>{const X=d.RU[r.n];const max=Math.max(1,Math.floor(R.pb/2))+r.m.filter(m=>m==='uso').length;return {i,n:r.n,X,max,syn:!!(X&&c.pulso&&X[2].includes((d.pulso.find(p=>p[0]===c.pulso)||[])[1]||'?'))}});
 // bônus de classe, origem, herança, runa…
 const F=R.fx=nFx(c,R),V=k=>F.v[k]||0;R.vat=F.vat;if(F.svDes&&!svs.includes('des'))svs.push('des');
 R.rcd=8+R.pb+R.half;R.ratk=R.pb+R.half-R.ex;
 R.sv={};AK.forEach(k=>{const st=svs.includes(k),p=st||!!c.svx[k];R.sv[k]={p,st,b:M[k]+(p?R.pb:0)+(F.svb&&F.svb.k===k?F.svb.v:0)-R.ex}});
 R.sk={};SKL.forEach(([n,a0])=>{const a=F.ska[n]||a0,s=c.pk[n],A=AU&&AU.sk[n],ap=A?A.p:0,p=Math.max(s.p,ap);R.sk[n]={a,p,ap,src:A?A.src:[],b:M[a]+(p===2?2*R.pb:p===1?R.pb:0)+s.o+(A&&A.b||0)-R.ex}});
 // PV: dado máximo no 1º nível, média nos seguintes
 let pv=0;R.dvs={};
 c.cls.forEach(x=>{const K=CLS(x.id);if(K)R.dvs[K.dv]=(R.dvs[K.dv]||0)+x.nv});
 // Dados de Vida gastos, separados por tipo de dado (fichas antigas só tinham o total: contam do maior para o menor)
 {const u=c.r.dvf&&typeof c.r.dvf==='object'?c.r.dvf:null,nw={};let q=c.r.dv,s=0;
  Object.keys(R.dvs).sort((x,y)=>y-x).forEach(f=>{const g=u?cl(nn(u[f]),0,R.dvs[f]):Math.min(q,R.dvs[f]);if(!u)q-=g;if(g)nw[f]=g;s+=g});c.r.dvf=nw;c.r.dv=s}
 R.hp=FCHP.calc(c,R.hpL);R.cpv=F.cpv!=null?F.cpv:M.con;pv=R.hp.tot+R.cpv*R.hpL.length+V('pv');
 R.pvMax=Math.max(1,pv+c.x.pv);R.pv=c.r.pv==null?R.pvMax:cl(c.r.pv,0,R.pvMax);
 // CA: a melhor conta sem armadura, ou a da armadura (Couraça Peitoral e Placas Parcial aceitam FOR ou DES)
 const A=R.A,S=R.S,dx=F.dca!=null?F.dca:M.des,df=F.dca!=null?'metade da CON':'DES';let ca;
 if(A[0]==='Sem armadura'){const b=[[10+dx,'Sem armadura: 10 + '+df],...F.cab].reduce((x,y)=>y[0]>x[0]?y:x);ca=b[0];R.caD=b[1]}
 else{const lim=A[3]===99?99:A[3]?Math.max(A[3],F.med||0):0,m=/^(Couraça Peitoral|Placas Parcial)$/.test(A[0])?Math.max(dx,M.for):dx;ca=A[2]+(lim?Math.min(lim,m):0);R.caD=A[0]+': '+A[2]+(lim?' + '+(m!==dx?'FOR':df)+(lim<99?' (máx. '+lim+')':''):'')}
 // Defesa Aprimorada não soma com outra: fica só a maior
 if(F.on&&F.da.length){const x=F.da.reduce((a,b)=>b[0]>a[0]?b:a);F.v.ca=V('ca')+x[0];F.log.push(['ca',x[0],x[1]+' (Defesa Aprimorada)'])}
 R.pes=A[1]==='Pesada';R.ca=ca+S[1]+c.x.ca+V('ca');
 if(F.on)F.min.forEach(([v,s])=>{if(R.ca<v){R.ca=v;R.caD=s+': no mínimo '+v}});
 // RD: geral (dano físico e elemental), contra dano mágico e contra tipos específicos
 R.rda=n0(String(A[4]).split('/')[0]);R.rdm=n0((String(A[4]).match(/\/(\d+)/)||[])[1]);
 R.rdg=R.rda+c.x.rd+F.rd.filter(x=>x.t.includes('fis')&&x.t.includes('ele')).reduce((s,x)=>s+x.v,0);
 R.rd=R.rdg?String(R.rdg)+(R.rdm>R.rda?' ('+(R.rdg+R.rdm-R.rda)+' contra dano mágico)':''):'';
 // força mínima da armadura e do escudo; os dois escudos grandes tiram 5 pés
 const sPes=S[0]==='Escudo Pesado'||S[0]==='Escudo de Torre';R.sPes=sPes;R.forOk=!(A[5]&&R.a.for<A[5])&&!(sPes&&R.a.for<13);
 R.ini=M.des+c.x.ini+V('ini')-R.ex;
 R.desl=Math.max(0,30+V('desl')-(R.forOk?0:10)-(sPes?5:0)+c.x.desl);
 R.pp=10+R.sk['Percepção'].b+R.ex+V('pp');
 // magia
 R.cast=[];R.manaMax=0;R.kiMax=0;R.msp=0;
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;
  if(K.mana){R.manaMax+=at(K.mana,x.nv);R.msp=Math.max(R.msp,at(K.msp,x.nv))}
  if(K.ki){R.kiMax+=at(K.ki,x.nv);R.msp=Math.max(R.msp,at(K.msp,x.nv))}
  const X=F.cast[K.id]||{};if(X.msp)R.msp=Math.max(R.msp,X.msp);
  // o Arcanista prepara metade do nível (mínimo 1) + INT; Acólito, SAB + nível; Xamã, SAB + metade do nível
  if(K.cast)R.cast.push({id:K.id,n:K.n,ab:K.cast,cd:8+R.pb+M[K.cast]+c.x.cd+V('cd')+(X.cd||0)-R.ex,at:R.pb+M[K.cast]+c.x.atq+V('atm')+(X.at||0)-R.ex,tr:at(K.tr,x.nv)+(X.tr||0),kn:K.kn?at(K.kn,x.nv)+(X.kn||0):0,prep:X.prep?Math.max(1,X.prep):K.id==='arc'?Math.max(1,Math.max(1,Math.floor(x.nv/2))+M.int):K.prep===1?Math.max(1,M[K.cast]+x.nv):K.prep===2?Math.max(1,M[K.cast]+Math.floor(x.nv/2)):0,res:K.ki?'Ki':'Mana',msp:Math.max(at(K.msp,x.nv),X.msp||0),lon:K.ki?0:Math.max(0,Math.max(1,Math.floor(x.nv/2))+M[K.cast])});
  const sm=SUBMAG[x.sub];if(sm&&!K.cast){const ms=at(SUBTAB.msp,x.nv);R.manaMax+=at(SUBTAB.mana,x.nv);R.msp=Math.max(R.msp,ms);
   R.cast.push({id:K.id,n:x.sub.replace(/^\S+ d[aeo]s? /,''),ab:sm,cd:8+R.pb+M[sm]+c.x.cd+V('cd')+(X.cd||0)-R.ex,at:R.pb+M[sm]+c.x.atq+V('atm')+(X.at||0)-R.ex,tr:at(SUBTAB.tr,x.nv),kn:at(SUBTAB.kn,x.nv),prep:0,res:'Mana',msp:ms,lon:ms?Math.max(0,M[sm]):0})}});
 R.manaMax+=c.x.mana+V('mana');R.manaL=R.cast.reduce((s,k)=>s+k.lon,0)+V('lon');
 // recursos de classe
 R.res=[];let x;
 const bodK=lvOf(c,'bod');if(bodK)R.kiMax+=at(CLS('bod').res[0][2],bodK);
 R.kiMax+=c.x.ki+V('ki');if(AU){if(AU.ki.af)R.kiMax+=Math.floor(R.nv/5);if(AU.ki.fl)R.kiMax+=lvOf(c,'bod');if(AU.ki.cu)R.kiMax+=R.kiMax>0?1:2}
 R.kiMax=Math.max(0,R.kiMax);
 R.mana=c.r.mana==null?R.manaMax:cl(c.r.mana,0,R.manaMax);R.ki=c.r.ki==null?R.kiMax:cl(c.r.ki,0,R.kiMax);
 if((x=lvOf(c,'com'))){R.res.push({k:'folego',n:'Retomar o Fôlego',max:1+nx(lvSub(c,'Guardião'),7,20),rec:'longo',sub:'1d10 + '+(M.con+x)+' PV',roll:'1d10+'+(M.con+x),heal:1,cu:1});R.res.push(x>=2&&{k:'surto',n:'Surto de Ação',max:x>=17?3:x>=10?2:1,rec:'longo'});if(x>=9)R.res.push({k:'indo',n:'Indomável',max:x>=17?3:x>=13?2:1,rec:'pleno'})}
 if((x=lvOf(c,'arc'))>=2)R.res.push({k:'arcana',n:'Pontos de Arcana',max:x,rec:'longo',sub:'Metamagia'});
 if((x=lvOf(c,'ati'))>=2)R.res.push({k:'brav',n:'Bravura',max:at(CLS('ati').res[0][2],x),rec:'curto',sub:'Bravata e Ardis'});
 if((x=lvOf(c,'bru'))){const K=CLS('bru');R.fd=at(K.fd,x);R.res.push({k:'furia',n:'Fúria',max:at(K.fu,x),rec:'pleno',sub:'+'+R.fd+' de dano'})}
 if((x=lvOf(c,'mer')))R.furt=Math.ceil(x/2)+'d6';
 if((x=lvOf(c,'bod'))){const K=CLS('bod');R.marc=at(K.ma,x);R.vel=at(K.vel,x)}
 R.res=R.res.filter(Boolean);nUsos(c,R);
 c.rx.forEach((r,i)=>R.res.push({k:'x'+i,n:r.n||'Recurso',max:nn(r.max),rec:r.rec||'longo',own:i}));
 // ataques por ação: vale a classe que dá mais (elas não somam entre si)
 {const L=id=>lvOf(c,id),s=n=>lvSub(c,n);R.atks=1+Math.max(nx(L('com'),5,11,18),nx(L('ati'),5)+nx(s('Trilha do Desperado'),13)+(c.op.dsp==='cur'?nx(s('Trilha do Desperado'),20):0),nx(L('bru'),5)+nx(s('Anima do Lutador'),10),
  nx(L('bod'),5)+nx(s('Doutrina da Arte do Wuju'),6)+nx(s('Doutrina do Mosteiro de Shojin'),11,20)+nx(s('Doutrina da Dança das Lâminas'),17),nx(s('Enclave do Arqueiro Rúnico'),7,13),nx(s('Enclave do Mestre da Caça'),5),nx(s('Cabala do Ás Rúnico'),7,18),nx(s('Caminho do Canalizador'),9,13))+(F.atk1||0)}
 R.xpNext=R.nv<20?XP[R.nv]:null;
 const O=ORG(c.org);
 c._c={pvMax:R.pvMax,ca:R.ca,ini:R.ini,pp:R.pp,pb:R.pb,nv:R.nv,rn:O?O.n+(c.orv?' ('+c.orv+')':''):'',cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),manaMax:R.manaMax,kiMax:R.kiMax,rcd:R.rcd,cd:R.cast[0]?R.cast[0].cd:0};
 return R}
// ---------- pedacinhos ----------
const nBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const nStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-rnx="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-rnx="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const nIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-rnk="${p}"${o.n?' data-rnn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const nTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-rnk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const nSel=(p,v,opts,lb)=>`<select data-rnk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const nChk=(p,on,lb)=>`<label class="fck"><input type="checkbox" data-rnk="${p}" ${on?'checked':''}> ${lb}</label>`;
// vt = testes em que a ficha pode conhecer vantagem ou desvantagem (R.vat), separados por |
const nRoll=(b,n,vt)=>`data-rnx="roll" data-b="${b}" data-n="${esc(n)}"${vt?` data-vt="${esc(vt)}"`:''}`;
const nTheme=on=>{const L=document.documentElement.classList;L.toggle('rn',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','fu')}};
const nTxt=t=>{let h='';String(t||'').split('\n').forEach(l=>{if(!l.trim())return;if(l.startsWith('■ ')){h+=`<h5 class="zh5">${esc(l.slice(2))}</h5>`;return}if(l.startsWith('• ')){h+=`<p class="zli">• ${esc(l.slice(2))}</p>`;return}h+=`<p>${esc(l)}</p>`});return h};
const nDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}${o.da||''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||nTxt(t)}</div>${o.foot||''}</details>`;
const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo as regras…')}</p></div>`;
const NOTA=`<p class="zsrd">Runarcana é um RPG gratuito feito por fãs, de Arddhu e colaboradores (<a href="https://runarcana.org" target="_blank" rel="noopener">runarcana.org</a>), criado sob a política “Legal Jibber Jabber” da Riot Games usando material da Riot Games. A Riot Games não endossa nem patrocina este projeto. Os textos desta ficha são resumos com palavras próprias; a wiki do Runarcana tem as regras completas.</p>`;
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
const pips=(k,left,max,lb)=>max<=8?Array.from({length:max},(_,i)=>`<button type="button" class="zpip${i<left?' on':''}" data-rnx="ru" data-k="${k}" data-v="${i}" aria-label="${esc(lb)} ${i+1}"></button>`).join(''):`<div class="st clst"><button type="button" data-rnx="rus" data-k="${k}" data-d="1" aria-label="Gastar"${left<=0?' disabled':''}>−</button><input value="${left}/${max}" readonly inputmode="none" aria-label="Restante"><button type="button" data-rnx="rus" data-k="${k}" data-d="-1" aria-label="Recuperar"${left>=max?' disabled':''}>+</button></div>`;
const left=(c,k,max)=>Math.max(0,max-nn(c.ru[k]));
// ---------- escolhas, efeitos e resumo do que a ficha soma ----------
const nOp=o=>`<div><label>${esc(o.lb)}</label>${nSel('op.'+o.k,o.v,[['',o.vazio||'— escolha —'],...o.opts],o.lb)}${o.dica?`<p class="ytip" style="margin:4px 0 8px">${esc(o.dica)}</p>`:''}</div>`;
const nOps=L=>`<div class="nops">${L.map(nOp).join('')}</div>`;
// vantagem ou desvantagem que a ficha conhece para um teste: 'vantagem', 'desvantagem' ou ''
const nVt=(R,k)=>{const T=k.split('|').map(x=>R.vat[x]).filter(Boolean),v=T.some(x=>x.v.length),d=T.some(x=>x.d.length);return v&&d?'':v?'vantagem':d?'desvantagem':''};
const nFalta=(c,R)=>{const L=R.fx.op.filter(o=>!o.v&&o.req!==0);if(!L.length)return '';const a=L.filter(o=>o.aba!=='run'),b=L.filter(o=>o.aba==='run'),t=x=>esc(x.map(o=>o.lb).join(', '));
 return `<p class="ytip zhzw">Falta escolher${a.length?' na aba <b>Habilid.</b>: '+t(a)+'.':''}${b.length?(a.length?' E':'')+' na aba <b>Runas</b>: '+t(b)+'.':''}</p>`};
const nLog=(c,R)=>{const F=R.fx;if(!F.on)return '';const G={};F.log.forEach(([k,v,s])=>(G[k]=G[k]||[]).push(s+' '+sg(v)));
 const L=[['Classe de Armadura',[R.caD,...(R.S[1]?[R.S[0]+' '+sg(R.S[1])]:[]),...(G.ca||[])]]];Object.keys(FXL).forEach(k=>{if(k!=='ca'&&G[k])L.push([FXL[k],G[k]])});
 if(R.cpv!==R.m.con)L.push(['PV por nível',['metade da DES ('+sg(R.cpv)+') no lugar da CON']]);
 AK.forEach(k=>{if(R.fa[k])L.push([AN[k],['20º nível '+sg(R.fa[k])]])});
 if(F.rd.length)L.push(['Redução de dano',F.rd.map(x=>x.src+' '+x.v+(x.t.includes('fis')&&x.t.includes('ele')?(x.t.includes('ver')?' (até verdadeiro)':''):' ('+x.t.map(t=>({fis:'físico',ele:'elemental',esp:'espiritual',ver:'verdadeiro'}[t]||t)).join(', ')+')'))]);
 const rs=Object.keys(F.res);if(rs.length)L.push(['Resistência',rs.map(t=>t+' ('+F.res[t].join(', ')+')')]);
 const NM=Object.assign({ini:'Iniciativa',des:'testes de DES',for:'testes de FOR'},...AK.map(k=>({['sv:'+k]:'salvaguarda de '+AB[k]})));
 [['v','Vantagem'],['d','Desvantagem']].forEach(([q,n])=>{const x=Object.keys(F.vat).filter(k=>F.vat[k][q].length);if(x.length)L.push([n,x.map(k=>(NM[k]||k)+' ('+F.vat[k][q].join(', ')+')')])});
 return `<details class="ytoc nlog"><summary>O que a ficha já somou</summary>${L.map(([n,x])=>`<p><b>${esc(n)}:</b> ${esc(x.join(' · '))}</p>`).join('')}</details>`};
// fichas de antes desta conta podem ter o mesmo bônus posto à mão: avisa uma vez
const nMao=c=>['pv','ca','ini','desl','cd','atq','mana','ki','rd'].some(k=>c.x[k])||c.wp.some(w=>n0(w.o)||n0(w.dmo))||(tot(c)>=20&&AK.some(k=>c.ax[k]>2));
const nNovas=(c,R)=>{if(c.fxv||!R.fx.on||!(R.fx.log.length||R.fx.w.length||R.fx.rd.length))return '';if(!nMao(c)){c.fxv=1;return ''}
 return nBox('A ficha agora soma mais coisas',`<p class="ytip" style="margin-top:0">Os bônus de classe, subclasse, origem, heranças e runas entram sozinhos nas contas. Se você já tinha posto algum deles à mão (PV extra, bônus na CA, bônus de uma arma…), tire para não contar duas vezes.</p>${nLog(c,R)}<button type="button" class="btn r" data-rnx="fxok">Entendi</button>`)};
function nJogo(c,R){const F=R.fx;if(!F.on)return '';const jg=F.op.filter(o=>o.jogo),L=R.lam;let h=nFalta(c,R);
 if(jg.length)h+=nOps(jg);
 if(L)h+=`<div class="zres"><div><b>Lâminas Navori</b><small>Até ${L.max}. Cada duas em ataque dão +1 no acerto, cada duas em defesa dão +1 na CA. Cada lâmina além da primeira segura 1 Ki</small></div></div><div class="g2"><div><label>Em ataque</label>${nStep('lam.a',L.a,{dn:L.a<=0,up:L.a+L.d>=L.max,lb:'Lâminas em ataque'})}</div><div><label>Em defesa</label>${nStep('lam.d',L.d,{dn:L.d<=0,up:L.a+L.d>=L.max,lb:'Lâminas em defesa'})}</div></div>`;
 h+=F.tg.map(t=>`<div class="zres${t.on?' nlig':''}"><div><b>${esc(t.lb)}</b><small>${esc(t.sub)}${t.ki&&!/Ki/.test(t.sub)?' · '+t.ki+' Ki':''}${t.brav?' · '+t.brav+' de Bravura':''}</small></div><div class="zresr"><button type="button" class="btn${t.on?' r':''}" data-rnx="lig" data-k="${esc(t.k)}" aria-pressed="${t.on}">${t.on?'Ligado':'Ligar'}</button></div></div>`).join('');
 return h?nBox('Efeitos e escolhas em jogo',h+(F.tg.length?'<p class="ytip">Ligue quando o efeito estiver valendo: a ficha soma sozinha. O descanso longo e o pleno desligam todos.</p>':'')):''}
(()=>{if(document.getElementById('rnfxcss'))return;const st=document.createElement('style');st.id='rnfxcss';st.textContent='html.rn .nops{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:4px 10px;margin-bottom:6px}html.rn .ywp .g4{grid-template-columns:repeat(4,minmax(0,1fr))}html.rn .nlog p{margin:4px 0;font-size:13.5px;line-height:1.45}html.rn .zres.nlig b{color:var(--red)}html.rn .nmk{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}html.rn .nmk .chip{padding:4px 9px;font-size:13.5px}html.rn .ywd small.nob{color:var(--red)}html.rn .ndmg .fck{margin-top:7px}html.rn .ndmg .nprev{margin:10px 0 0;font-weight:700}';document.head.append(st)})();
// ---------- telas ----------
function rnHome(){SYS='rn';nTheme(true);nc=null;NL.solo=false;nPkClose();
 $('#ttl').textContent='Runarcana';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');const n=$('#nav');n.hidden=true;n.classList.remove('ynav');
 const L=db.filter(x=>x.sis==='rn');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-rnx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-rnx="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="M16 3.5 27 10v12l-11 6.5L5 22V10z"/><path d="M16 9v14M11.5 12.5 16 16l4.5-3.5M12 20l4-4 4 4"/></g></svg></span><span><b>Regras, classes, runas e feitiços</b><small>9 classes, 10 origens, 34 runas e 558 feitiços</small></span></button>`+(typeof bkBanner==='function'?bkBanner():'')+
  (L.length?L.map(c=>{nFix(c);const k=c._c||{};return `<div class="card" data-rnx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${esc([k.rn,k.cn].filter(Boolean).join(' · '))||'Nível '+tot(c)}</div></div><button class="btn" data-rnx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${NARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar seu aventureiro.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',NOTA+(typeof bkFoot==='function'?bkFoot():''));
 nLoad().catch(()=>{})}
const nBody=(k,c,R)=>k==='geral'?nGeral(c,R):k==='per'?nPer(c,R):k==='com'?nCom(c,R):k==='run'?nRun(c,R):k==='mag'?nMag(c,R):k==='cls'?nCls(c,R):k==='itn'?nItn(c,R):k==='pers'?nPers(c,R):nLiv();
function nRender(){const c=nc;if(!c&&!NL.solo)return;SYS='rn';nTheme(true);
 const n=$('#nav');
 if(NL.solo){$('#ttl').textContent='Regras';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=NTABS.map(([k,l])=>`<button data-rnx="tab" data-k="${k}" class="${NT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 if(!ND){$('#app').innerHTML=NERR&&!NLD?`<div class="empty"><div class="big">Não deu para abrir as regras</div><p>${esc(NERR)}</p><button class="btn r" data-rnx="retry">Tentar de novo</button></div>`:loading();
  nLoad().then(()=>{if(SYS==='rn'&&(nc||NL.solo))nRender()}).catch(()=>{if(SYS==='rn')nRender()});return}
 const y=window.scrollY;
 if(NL.solo){$('#app').innerHTML=nLiv();return}
 nFix(c);const R=nCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(NPK)nPkDraw();return}
 $('#app').innerHTML=nBody(NT,c,R);
 window.scrollTo(0,y);if(NPK)nPkDraw()}
function nGeral(c,R){const d=D(),O=ORG(c.org);let h=window.mesaRow?mesaRow(c):'';
 const clsRows=c.cls.map((x,i)=>{const K=CLS(x.id);return `<div class="zcl"><div>${nSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${nStep('cls.'+i,x.nv,{dn:x.nv<=1,up:R.nv>=20,lb:'Nível de '+(K?K.n:'')})}${i>0?`<button type="button" class="fsx" data-rnx="cdel" data-i="${i}" aria-label="Tirar classe">✕</button>`:''}</div>${K?`<div>${nSel('cls.'+i+'.sub',x.sub,[['','— '+K.sub[0]+' —'],...K.sub[1].map(s=>[s[0],s[0]])],K.sub[0])}</div>`:''}`}).join('');
 h+=nBox('Personagem',`${nIn('Nome','nome',c.nome)}<div class="g2">${nIn('Jogador','jogador',c.jogador)}${nIn('Passado','pas',c.pas,{ph:'Ex.: Soldado, Erudito'})}</div>
  <div class="g2"><div><label>Origem</label>${nSel('org',c.org,d.org.map(o=>[o.id,o.n]),'Origem')}</div><div><label>Região</label>${nSel('reg',c.reg,[['','— escolha —'],...d.reg.map(r=>[r,r])],'Região')}</div></div>
  ${O&&O.vo.length?`<div><label>${esc(O.vt)}</label>${nSel('orv',c.orv,[['','— escolha —'],...O.vo.map(v=>[v,v])],O.vt)}</div>`:''}
  <div class="g2"><div><label>+2 em</label>${nSel('ob.0',c.ob[0],[['','— escolha —'],...AK.map(k=>[k,AN[k],k===c.ob[1]])],'+2 da origem')}</div><div><label>+1 em</label>${nSel('ob.1',c.ob[1],[['','— escolha —'],...AK.map(k=>[k,AN[k],k===c.ob[0]])],'+1 da origem')}</div></div>
  <div class="g2"><div><label>Tamanho</label>${nSel('op.tam',tamOf(c),TAMK.map(k=>[k,TAM[k][0]]),'Tamanho')}</div><div class="ytip" style="align-self:end;margin:0 0 6px">${(()=>{const T=TAM[tamOf(c)];return T[1]?sg(T[1])+' na CA e '+sg(T[2])+' em Furtividade'+(T[3]?', RD '+T[3]:'')+(R.fx.on?'':' (some à mão no modo manual)')+(T[1]>0&&!(c.org==='yor'&&c.orv==='Felpudo')?'. Armas pesadas atacam com desvantagem':''):'Médio não muda a CA'})()}.</div></div>
  ${O?`<p class="ytip">${esc(O.n)}: ${O.her} ponto${O.her===1?'':'s'} de Herança de Origem (+1 nos níveis 5, 9, 13 e 17)${O.nt?'. '+esc(O.nt.replace(/\.$/,'')):''}.${c.am==='auto'?' Escolha as Heranças e as perícias na aba <b>Perícias</b>.':''} ${lnk('personagens/origens/'+O.sl+'/index.html','Origem completa')}</p>`:''}
  <label style="margin-top:8px">Classe e nível</label>${clsRows}
  ${R.nv<20?`<button type="button" class="btn" data-rnx="cadd" style="margin-top:6px">+ Multiclasse</button>`:''}
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>Proficiência ${sg(R.pb)}</small></div><div class="g2" style="flex:1;margin-left:12px">${nIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo</label><input value="${R.xpNext==null?'Máximo':R.xpNext.toLocaleString('pt-BR')+' XP'}" readonly tabindex="-1"></div></div></div>`);
 h+=nBox('Atributos',`${window.slimSw?slimSw(c.semlim,'data-rnx="slim"'):''}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${nRoll(R.m[k]-R.ex,'Teste de '+AN[k],k)} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]} ${R.a[k]}</b>${nStep('a.'+k,c.a[k],{dn:c.a[k]<=1,up:c.a[k]>=(c.semlim?99:30),lb:AN[k]})}${R.ob[k]||c.ax[k]||R.fa[k]?`<small class="zrb">${[R.ob[k]?'+'+R.ob[k]+' origem':'',c.ax[k]?sg(c.ax[k])+' aprimor.':'',R.fa[k]?sg(R.fa[k])+' 20º nível':''].filter(Boolean).join(' · ')}</small>`:''}<button type="button" class="ysv${R.sv[k].p?' on':''}" ${nRoll(R.sv[k].b,'Salvaguarda de '+AN[k],'sv:'+k)}>Salvag. ${sg(R.sv[k].b)}</button></div>`).join('')}</div>
  ${(()=>{const pts=AK.reduce((s,k)=>s+(PCOST[c.a[k]]??99),0);const ok=AK.every(k=>c.a[k]>=8&&c.a[k]<=15);return `<p class="ytip">${ok&&!c.semlim?`Compra de pontos: <b>${pts} de 27</b> gastos${pts>27?' (passou do limite)':''}. `:''}Valores antes da origem; os bônus de +2/+1 entram sozinhos. Salvaguardas da classe: ${R.C0?[...R.C0.sv].map(k=>AN[k]).join(' e '):'—'}${R.C0&&R.C0.svc?' e mais uma entre '+R.C0.svc.map(k=>AN[k]).join(' ou '):''}.${c.exa?' Exaustão: −'+R.ex+' nos testes, já descontado.':''}</p>`})()}
  ${R.C0&&R.C0.svc?`<div class="g2"><div><label>Salvaguarda à escolha</label>${nSel('svc',c.svc,[['','— escolha —'],...R.C0.svc.map(k=>[k,AN[k]])],'Salvaguarda à escolha')}</div><div></div></div>`:''}
  <details class="ytoc"><summary>Aprimoramentos e outras salvaguardas</summary><div class="g3u">${AK.map(k=>nIn(AB[k]+' aprimor.','ax.'+k,c.ax[k]||'',{n:1,ph:'+0'})).join('')}</div><div class="ysvx">${AK.map(k=>R.sv[k].st?'':nChk('svx.'+k,!!c.svx[k],'Salvag. '+AB[k])).join('')}</div></details>`);
 h+=fcEfeitosH(c,'data-rnk');
 return h}
// ---------- heranças e proficiências (automático ou manual) ----------
// Automático: perícias da classe, origem, região, passado e heranças entram sozinhas nas perícias;
// as heranças são escolhidas de uma lista e aplicam o que dá para calcular (perícias, salvaguarda, Ki, PV, deslocamento, Percepção passiva).
// Manual: só os campos de texto e os botões P/E, como antes. A ficha guarda: c.am ('auto'|'man'), c.au (escolhas), c.hz (heranças).
const SKN=SKL.map(s=>s[0]);const NHZO=new Set();
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.hzo!=null){if(t.open)NHZO.add(t.dataset.hzo);else NHZO.delete(t.dataset.hzo)}},true);
const HZ=n=>ND&&ND.HZ[n]||null;
const HZG={g:'Gerais',o:'Da sua origem',r:'Da sua região'};
const nPas=c=>ND&&ND.pas.find(p=>norm(p[0])===norm(c.pas))||null;
const nOrx=c=>ND&&ND.orx[c.org]||[1,'',0,''];
const nRgx=c=>c.reg&&c.org!=='run'&&ND&&ND.rgx[c.reg]||null;
function nAuto(c,R){const A={sk:{},sv:[],pp:0,ki:{},desl:0,pvh:0,lg:[],lgN:0,prof:[],warn:[]};
 const get=n=>A.sk[n]||(A.sk[n]={p:0,src:[]});
 const base=(n,src)=>{if(!SKN.includes(n))return;const x=get(n);if(x.p>=1&&x.src.length&&!x.src.includes(src))A.warn.push(n+' veio de '+x.src[0]+' e de '+src+': troque uma delas');if(x.p<1)x.p=1;x.src.push(src)};
 // np = a herança só dá proficiência: quem já é proficiente não ganha especialização
 const up=(n,src,esp,np)=>{if(!SKN.includes(n))return;const x=get(n);const had=Math.max(x.p,c.pk[n].p);if(np){x.src.push(had>=1&&src==='Patrulheiro'?src+' (vantagem)':src);x.p=Math.max(x.p,1);return}x.p=Math.min(2,esp?2:had>=1?2:1);x.src.push(src)};
 const K=R.C0;
 if(K){c.au.cp.filter(n=>K.pk[1].includes(n)).slice(0,K.pk[0]).forEach(n=>base(n,'Classe'));if(K.pk[2])base(K.pk[2],'Classe')}
 const OX=nOrx(c);if(OX[2])c.au.op.slice(0,OX[2]).forEach(n=>base(n,'Origem'));if(OX[1])A.lg.push(OX[1]);
 const RX=nRgx(c);if(RX){if(RX[0])A.lg.push(RX[0]);if(c.au.rl&&RX[1].includes(c.au.rl))A.lg.push(c.au.rl);if(c.au.rk&&(!RX[2]||RX[2].includes(c.au.rk)))base(c.au.rk,'Região');c.au.ra.forEach(x=>{if(String(x).trim())A.prof.push(String(x).trim())})}
 const P=nPas(c);if(P){P[1].forEach(n=>base(n,'Passado'));if(P[2])c.au.pc.filter(n=>!P[2][1]||P[2][1].includes(n)).slice(0,P[2][0]).forEach(n=>base(n,'Passado'));if(P[3])A.prof.push('Ofício: '+P[3]);A.lgN+=P[4];if(P[5])A.prof.push(P[5])}
 const pts={oMax:(ORG(c.org)||{her:0}).her+[5,9,13,17].filter(l=>R.nv>=l).length,rMax:OX[0],o:0,r:0,g:0};
 c.hz.forEach(h=>{const H=HZ(h.n);if(!H){pts.g++;return}const fx=H[5];pts[H[1]]++;
  (fx.sk||[]).forEach(n=>up(n,h.n,fx.esp,fx.np));
  if(fx.ch)h.c.filter(n=>!fx.ch[1]||fx.ch[1].includes(n)).slice(0,fx.ch[0]).forEach(n=>up(n,h.n,0,fx.np));
  if(fx.sv&&!A.sv.includes(fx.sv))A.sv.push(fx.sv);
  if(fx.pp)A.pp+=fx.pp==='h'?Math.floor(R.pb/2):fx.pp;
  if(fx.ki)A.ki[fx.ki]=1;if(fx.desl)A.desl+=fx.desl;if(fx.pv)A.pvh=1;
  if(fx.lg)A.lgN+=fx.lg;if(fx.lgf)A.lg.push(fx.lgf);
  if(fx.prof)A.prof.push(fx.prof);if(fx.q&&h.q.trim())A.prof.push(h.n+': '+h.q.trim())});
 const rl=Math.max(0,pts.rMax-pts.r);pts.gr=Math.min(rl,pts.g);pts.go=pts.g-pts.gr;pts.oUsed=pts.o+pts.go;pts.rUsed=pts.r+pts.gr;A.pts=pts;
 return A}
// pré-requisito de classe que dá para conferir
const hzPreOk=(c,pre)=>{if(!ND||!pre)return true;const K=ND.cls.find(k=>norm(pre)===norm(k.n));return K?lvOf(c,K.id)>0:true};
const chips=(path,sel,opts,max)=>`<div class="chips">${opts.map(n=>{const on=sel.includes(n);return `<button type="button" class="chip${on?' on':''}" data-rnx="auch" data-p="${path}" data-n="${esc(n)}" data-m="${max}" aria-pressed="${on}">${esc(n)}</button>`}).join('')}</div>`;
function nProfAuto(c,R){const A=R.au,K=R.C0,d=D();let h='';
 h+=`<h4 class="zsubh">Classe${K?' · '+esc(K.n):''}</h4>`;
 if(K){const sel=c.au.cp.filter(n=>K.pk[1].includes(n));h+=`<p class="ytip">Armaduras: ${esc(K.arm)}. Armas: ${esc(K.wp)}. Ofício: ${esc(K.of)}.${K.pk[2]?' Perícia: '+esc(K.pk[2])+'.':''}${c.cls.length>1?' Classes de multiclasse dão menos proficiências; anote em "Outras proficiências".':''}</p><label>Perícias da classe: escolha ${K.pk[0]} <b>(${Math.min(sel.length,K.pk[0])} de ${K.pk[0]})</b></label>${chips('cp',sel,K.pk[1],K.pk[0])}`}
 const O=ORG(c.org),OX=nOrx(c);
 h+=`<h4 class="zsubh">Origem${O?' · '+esc(O.n):''}</h4>`;
 if(OX[2])h+=`<label>${esc(OX[3])}</label>${nSel('au.op.0',c.au.op[0]||'',[['','— escolha uma perícia —'],...SKN.map(n=>[n,n])],'Perícia da origem')}`;
 h+=`<p class="ytip">${OX[1]?'Idioma: '+esc(OX[1])+'. ':''}${O&&O.nt?esc(O.nt):''}</p>`;
 const RX=nRgx(c);
 h+=`<h4 class="zsubh">Região${c.reg?' · '+esc(c.reg):''}</h4>`;
 if(!c.reg)h+=`<p class="ytip">Escolha a Região na aba Geral para ver o idioma, a perícia e as atividades dela.</p>`;
 else if(c.org==='run')h+=`<p class="ytip">Runinatas não recebem as proficiências da região (a não ser com o traço Oriundo). Anote em "Outras proficiências".</p>`;
 else if(RX&&!RX[0]&&!RX[1].length)h+=`<p class="ytip">Esta região não dá proficiências na criação.</p>`;
 else if(RX){h+=`<div class="g2"><div><label>Idioma</label>${RX[1].length?nSel('au.rl',c.au.rl,[['',(RX[0]?RX[0]+' e mais um':'— escolha —')],...RX[1].map(x=>[x,(RX[0]?RX[0]+' e ':'')+x])],'Idioma da região'):`<input value="${esc(RX[0])}" readonly tabindex="-1">`}</div><div><label>Perícia</label>${nSel('au.rk',c.au.rk,[['','— escolha —'],...(RX[2]||SKN).map(n=>[n,n])],'Perícia da região')}</div></div>
  <label>Atividade: escolha duas</label><p class="ytip" style="margin-top:0">${esc(RX[3])}.</p><div class="g2">${nIn('','au.ra.0',c.au.ra[0],{ph:'1ª escolha'})}${nIn('','au.ra.1',c.au.ra[1],{ph:'2ª escolha'})}</div>`}
 const P=nPas(c);
 h+=`<h4 class="zsubh">Passado</h4><div>${nSel('pas',P?P[0]:c.pas,[[c.pas&&!P?c.pas:'',c.pas&&!P?c.pas+' (escrito à mão)':'— escolha —'],...d.pas.map(x=>[x[0],x[0]])],'Passado')}</div>`;
 if(P){const parts=[];if(P[1].length)parts.push('Perícias: '+P[1].join(' e '));if(P[3])parts.push('Ofício: '+P[3]);if(P[4])parts.push(P[4]+(P[4]>1?' idiomas':' idioma')+' à escolha');if(P[5])parts.push(P[5]);h+=`<p class="ytip">${esc(parts.join('. '))}.</p>`;
  if(P[2]){const opts=P[2][1]||SKN;const sel=c.au.pc.filter(n=>opts.includes(n));h+=`<label>Perícia${P[2][0]>1?'s':''} do passado: escolha ${P[2][0]} <b>(${Math.min(sel.length,P[2][0])} de ${P[2][0]})</b></label>${chips('pc',sel,opts,P[2][0])}`}}
 else h+=`<p class="ytip">${lnk('personagens/detalhamento/passados/index.html','Passados na wiki')}</p>`;
 h+=`<h4 class="zsubh">Idiomas e outras proficiências</h4><p class="ytip"><b>Idiomas:</b> ${A.lg.length?esc(A.lg.join(', ')):'—'}${A.lgN?` e mais <b>${A.lgN}</b> à sua escolha (escreva abaixo)`:''}.${A.prof.length?'<br><b>Proficiências:</b> '+esc(A.prof.join('; '))+'.':''}</p>`;
 if(A.warn.length)h+=`<p class="ytip zhzw">⚠ ${esc(A.warn.join('. '))}.</p>`;
 h+=nTx('Outros idiomas','idi',c.idi,'Os idiomas que você escolheu',2)+nTx('Outras proficiências','prof',c.prof,'Armas, ofícios e ferramentas que faltaram acima',2);
 return h}
function nHzBox(c,R){const A=R.au,p=A.pts;
 const ptx=`Origem: <b>${p.oUsed} de ${p.oMax}</b>${p.rMax?` · Região: <b>${p.rUsed} de ${p.rMax}</b>`:''}`;
 const over=p.oUsed>p.oMax||p.rUsed>p.rMax;
 let h=`<p class="ytip">Pontos de Herança gastos: ${ptx}${over?' <b class="zhzw">(passou do limite)</b>':''}. A Origem dá +1 ponto nos níveis 5, 9, 13 e 17; os de Região são só na criação. Heranças gerais usam qualquer ponto.</p>`;
 h+=c.hz.map((x,i)=>{const H=HZ(x.n);if(!H)return nDet(x.n,'',{sub:'Herança que não está na lista',right:`<button type="button" class="fsx" data-rnx="hzdel" data-i="${i}" aria-label="Tirar herança">✕</button>`,html:''});const fx=H[5];
  let body=`<p>${esc(H[4])}</p>`;
  if(H[3])body+=`<p class="mut"><b>Pré-requisito:</b> ${esc(H[3])}${hzPreOk(c,H[3])?'':' (você não tem essa classe)'}</p>`;
  if(fx.ch){const opts=fx.ch[1]||SKN,n=fx.ch[0];body+=`<label>Escolha ${n>1?n+' perícias':'a perícia'}</label>`+(n===1?nSel('hz.'+i+'.c.0',x.c[0]||'',[['','— escolha —'],...opts.map(s=>[s,s])],'Perícia da herança'):chips('hz.'+i,x.c.filter(s=>opts.includes(s)),opts,n))}
  if(fx.q)body+=nIn(esc(fx.q),'hz.'+i+'.q',x.q);
  if(fx.lg)body+=`<p class="mut">Mais ${fx.lg} idioma${fx.lg>1?'s':''}: escreva em "Outros idiomas".</p>`;
  body+=`<p>${lnk('personagens/personalizacao/herancas/index.html#'+encodeURIComponent(H[6]),'Texto completo na wiki')}</p>`;
  const tag=H[1]==='g'?'Geral':H[1]==='o'?'Origem':'Região';
  const falta=(fx.ch&&x.c.filter(s=>!fx.ch[1]||fx.ch[1].includes(s)).length<fx.ch[0])||(fx.q&&!x.q.trim());
  return nDet(x.n,'',{open:falta||NHZO.has(x.n),da:` data-hzo="${esc(x.n)}"`,sub:tag+(falta?' · falta escolher':'')+(fx.ini?' · só na criação':''),right:`<button type="button" class="fsx" data-rnx="hzdel" data-i="${i}" aria-label="Tirar ${esc(x.n)}">✕</button>`,html:body})}).join('');
 h+=`<button type="button" class="btn r" data-rnx="hzadd" style="margin-top:8px">+ Escolher Herança</button>`;
 return h}
function nHzPick(c,R){const d=D();const mine={};c.hz.forEach(x=>mine[x.n]=(mine[x.n]||0)+1);
 const items=d.her.map(H=>{const fx=H[5];const own=H[1]==='g'||(H[1]==='o'&&H[2].includes(c.org))||(H[1]==='r'&&H[2].includes(c.reg));
  const cs=[own?'Para você':'Outras origens e regiões',own?HZG[H[1]]:''];const rep=fx.rep||1;
  const grp=H[1]==='g'?'Geral':(H[1]==='o'?'Origem: ':'Região: ')+H[2].map(k=>{const O=ORG(k);return O?O.n:k==='run'?'Runinata':k}).join(', ');
  return {k:H[0],n:H[0],c:own?HZG[H[1]]:cs[0],cs,r:H[1]==='g'?(H[3]?'pede '+H[3]:''):(H[3]&&norm(H[3]).split(' ').length>2&&!/ ou |,/.test(H[3])?'pede '+H[3]:grp),html:`<p>${esc(H[4])}</p>${H[3]?`<p class="mut"><b>Pré-requisito:</b> ${esc(H[3])}</p>`:''}${fx.ini?'<p class="mut">Só pode ser escolhida na criação do personagem.</p>':''}`,dis:(mine[H[0]]||0)>=rep?'Já tem':''}});
 const GO={'Da sua origem':0,'Da sua região':1,'Gerais':2};items.sort((a,b)=>(GO[a.c]??3)-(GO[b.c]??3)||a.n.localeCompare(b.n));
 nPk({t:'Escolher Herança',cat:'Para você',cats:['Para você','Da sua origem','Da sua região','Gerais','Outras origens e regiões'],note:'A lista começa com as Heranças da sua origem, da sua região e as gerais. Confira os pré-requisitos com o mestre.',items,
  on:(k,b)=>{c.hz.push({n:k,c:[],q:''});save();const H=HZ(k),rep=H&&H[5].rep||1,cnt=c.hz.filter(x=>x.n===k).length;if(cnt>=rep){b.disabled=true;b.textContent='Escolhida';const it=NPK.items.find(x=>x.k===k);if(it)it.dis='Já tem'}toast(k+' adicionada')}})}
(()=>{if(document.getElementById('rnhzcss'))return;const st=document.createElement('style');st.id='rnhzcss';st.textContent='html.rn .zhzw{color:var(--bad,#c0392b)}html.rn .ysn small.zsrc{display:block;font-size:11.5px;color:var(--mut);font-weight:500}html.rn .ftg.au{opacity:.75;cursor:default}html.rn .ydet .chips{margin:6px 0}html.rn .ydet .chip{padding:5px 9px;font-size:14px}';document.head.append(st)})();
function nPer(c,R){
 let h=nBox('Perícias',`<p class="ytip">Toque no valor para rolar. P = proficiente, E = especialização (proficiência dobrada).${c.am==='auto'?' No modo automático, o que vem da classe, origem, região, passado e heranças já fica marcado (embaixo do nome diz de onde veio).':''}${c.exa?' Exaustão já descontada.':''}</p>`+
  AK.filter(a=>SKL.some(([n])=>R.sk[n].a===a)).map(a=>`<div class="ypg"><div class="ypgh">${AN[a]}</div>${SKL.filter(([n])=>R.sk[n].a===a).map(([n])=>{const s=R.sk[n],vt=nVt(R,n+'|'+a);const lk=v=>s.ap>=v?' au" disabled title="Vem de: '+esc(s.src.join(', ')):'';return `<div class="ysk"><button type="button" class="ysv2" ${nRoll(s.b,n,n+'|'+a)}>${sg(s.b)}</button><span class="ysn"><b>${n}</b>${s.src.length||vt?`<small class="zsrc">${esc([...new Set(s.src),vt].filter(Boolean).join(' · '))}</small>`:''}</span><span class="ytg"><button type="button" class="ftg${s.p===1?' on':''}${lk(1)}" data-rnx="prof" data-n="${esc(n)}" data-v="1" aria-pressed="${s.p===1}" aria-label="Proficiente em ${n}">P</button><button type="button" class="ftg${s.p===2?' on':''}${lk(2)}" data-rnx="prof" data-n="${esc(n)}" data-v="2" aria-pressed="${s.p===2}" aria-label="Especialista em ${n}">E</button></span><input class="yso" data-rnk="pk.${esc(n)}.o" data-rnn="1" type="number" inputmode="numeric" value="${c.pk[n].o||''}" placeholder="+0" aria-label="Outros bônus em ${n}"></div>`}).join('')}</div>`).join(''));
 const K=R.C0;
 const auto=c.am==='auto';
 const seg=`<div class="yseg" role="group" aria-label="Modo">${[['auto','Automático'],['man','Manual']].map(([k,l])=>`<button type="button" class="${c.am===k?'on':''}" aria-pressed="${c.am===k}" data-rnx="amode" data-m="${k}">${l}</button>`).join('')}</div><p class="ytip" style="margin-top:0">${auto?'Escolha nas listas: as perícias, idiomas e efeitos das heranças entram sozinhos na ficha.':'Você escreve tudo e marca as perícias à mão. Nada é somado sozinho.'}</p>`;
 if(auto){h=nBox('Heranças e proficiências',seg)+h;h+=nBox('Proficiências e idiomas',nProfAuto(c,R));h+=nBox('Heranças',nHzBox(c,R)+(String(c.her||'').trim()?nTx('Anotações de heranças','her',c.her,'',2):''))}
 else{h=nBox('Heranças e proficiências',seg)+h;h+=nBox('Proficiências e idiomas',`${K?`<p class="ytip"><b>${esc(K.n)}.</b> Armaduras: ${esc(K.arm)}. Armas: ${esc(K.wp)}. Ofício: ${esc(K.of)}. Perícias: ${K.pk[2]?esc(K.pk[2])+' e ':''}${K.pk[0]} entre ${esc(K.pk[1].join(', '))}.</p>`:''}${nTx('Armas, armaduras, ofícios e ferramentas','prof',c.prof,'Ex.: armas simples e marciais, Ofício de Armeiro',2)}${nTx('Idiomas','idi',c.idi,'O idioma da sua região e…',2)}${nTx('Heranças','her',c.her,'As Heranças de Origem e de Região que você escolheu',3)}`)}
 return h}
// ---------- combate ----------
const crOf=s=>{const m=String(s||'').match(/(\d+)?\s*x(\d)/);return m?{mg:+(m[1]||20),mu:+m[2]}:{mg:20,mu:2}};
const dnOf=s=>{const t=String(s||'').split('/')[0].trim();const m=t.match(/^(\d*d\d+(?:\+\d*d\d+)?|\d+)\s*([a-zíáéóú]*)/i);return m?{d:m[1],t:m[2]}:{d:'',t:''}};
const TYN={c:'contundente',p:'perfurante',r:'cortante'};
// arma à distância: o que a pessoa marcou, ou o que a lista de armas diz
const nDist=w=>{if(w.di!=null)return !!w.di;const x=ND&&ND.wp.find(y=>y[0]===w.n);return x?/distância|fogo/i.test(x[1]):/muni[cç][aã]o|\berro \d/i.test(w.pr||'')};
// Conta única do ataque. b = bônus de ataque; dc = dados já na categoria certa; mb = bônus fixo do dano; ex = dados a mais;
// dano = expressão do dano; danoc = a do crítico, quando muda (Crítico Brutal, Pulso Rubi); src = de onde veio cada parte; vat = vantagens
const soma=(d,n)=>d+(n?(n>0?'+':'')+n:'');
function nAtq(c,R,w){const F=R.fx,M=R.m,cr=crOf(w.cr),W=nWf(w),a0=AK.includes(w.at)?w.at:'for';
 const A={at:a0,ad:a0,W,di:W.di,dn:String(w.dn||'').trim(),mg:cr.mg,mu:cr.mu,ba:0,bd:0,xm:1,fx:0,cat:0,cc:0,ex:[],src:[],obs:[],vat:[],dv:[],
  add(s,o){const t=[];if(o.a){A.ba+=o.a;t.push(sg(o.a)+' acerto')}if(o.d){A.bd+=o.d;t.push(sg(o.d)+' dano')}if(o.ex){A.ex.push(o.ex);t.push('+'+o.ex)}
   if(o.cat){A.cat+=o.cat;t.push('dado '+sg(o.cat))}if(o.mg){A.mg-=o.mg;t.push('margem −'+o.mg)}if(o.mu){A.mu+=o.mu;t.push('multiplicador +'+o.mu)}if(o.cc){A.cc+=o.cc;t.push('dado +'+o.cc+' no crítico')}
   if(t.length)A.src.push(s+': '+t.join(', '))},
  dado(d,s){if(dAvg(d)>dAvg(A.dn)){A.dn=d;A.src.push(s+': dado '+d)}},
  pode(L,s,sempre){if(!sempre&&!L.includes(A.ad))return;const k=L.reduce((a,b)=>M[b]>M[a]?b:a,sempre&&!L.includes(A.ad)?L[0]:A.ad);if(k!==A.ad){A.at=A.ad=k;A.src.push(s+': usa '+AB[k])}},
  podeAtq(k,s){if(M[k]>M[A.at]){A.at=k;A.src.push(s+': '+AB[k]+' no acerto')}}};
 // ataque pronto da origem ou da classe (chifres, garras, escudo…): o dado acompanha o nível enquanto a pessoa não mudar
 if(w.nk&&F.on){const N=F.nat.find(n=>n.k===w.nk);if(N&&(!w.dn0||w.dn===w.dn0))A.dn=N.dn}
 if(W.vers&&w.m2&&W.vd)A.dado(W.vd,'Com as duas mãos');
 if(w.sm)A.xm=0;if(w.pd)A.add('Proficiência',{d:R.pb});
 if(F.on&&W.pes&&TAM[R.tam][1]>0&&!(c.org==='yor'&&c.orv==='Felpudo'))A.dv.push('arma pesada demais para o seu tamanho');
 if(F.on){if(W.im&&(w.im||n0(w.o)>=0))A.add('Imprópria',{a:-W.im});F.wa.forEach(f=>f(A,W,w));F.w.forEach(f=>f(A,W,w))}
 if(c.furia&&R.fd&&A.ad==='for'&&!A.di&&!R.pes){const x2=F.on&&lvSub(c,'Anima do Berserker')>=18&&R.pv<R.pvMax/2,m=String(R.fd).match(/^(\d+)(d\d+)$/),d=x2&&m?2*m[1]+m[2]:R.fd;A.ex.push(d);A.src.push('Fúria'+(x2?' em dobro':'')+': +'+d)}
 A.mg=Math.max(2,A.mg);A.b=M[A.at]+(w.p?R.pb:0)+n0(w.o)+A.ba-R.ex;A.mb=M[A.ad]*A.xm+n0(w.dmo)+A.bd;
 A.dc=dUp(A.dn,A.cat);const T=(d,n)=>d?soma(d,n)+A.ex.map(x=>'+'+x).join(''):'';
 A.dano=T(A.dc,A.mb+A.fx);A.danoc=A.cc||A.fx?T(dUp(A.dn,A.cat+A.cc),A.mb+A.fx*A.mu):'';
 return A}
// junta a vantagem que a ficha conhece com a do botão do topo (uma vantagem e uma desvantagem se anulam) e passa a observação
const nVat=(k,fn,x)=>{const T=[].concat(k||[]).map(y=>x&&x[y]).filter(Boolean),v=[...new Set(T.flatMap(y=>y.v))],d=[...new Set(T.flatMap(y=>y.d))];
 if(!v.length&&!d.length)return fn('');if(typeof fcAdvGet!=='function'||typeof fcAdvSet!=='function')return fn((v.length?'Vantagem: ':'Desvantagem: ')+[...v,...d].join(', '));
 const m=fcAdvGet(),tv=v.length||m==='v',td=d.length||m==='d';fcAdvSet(tv&&td?'n':tv?'v':'d');return fn(tv&&td?'vantagem e desvantagem se anulam ('+[...v,...d].join(', ')+')':[...v,...d].join(', '))};
// liga um efeito e paga o custo dele (uso, Ki ou Bravura). Devolve o que gastou, ou null se não deu
function nLiga(c,R,T,pago){const g=[],usa=(k,q)=>{c.ru[k]=nn(c.ru[k])+q};let pr=null;
 if(T.uso&&!pago){const r=T.uso.startsWith('run')?R.ru.find(I=>'run'+I.i===T.uso):R.res.find(x=>x.k===T.uso);
  if(r&&r.max<99){if(left(c,T.uso,r.max))pr=T.uso;else if(T.uso.startsWith('run')&&R.res.some(x=>x.k==='selo')&&left(c,'selo',R.res.find(x=>x.k==='selo').max))pr='selo';else{toast('Sem usos de '+r.n);return null}}}
 if(T.ki&&R.ki<T.ki){toast('Ki insuficiente: precisa de '+T.ki);return null}
 if(T.brav){const r=R.res.find(x=>x.k==='brav');if(r&&!left(c,'brav',r.max)){toast('Sem pontos de Bravura');return null}}
 if(pr){usa(pr,1);g.push(pr==='selo'?'1 uso do Segredo Lunar':'1 uso')}if(T.ki){setR(c,R,'ki',R.ki-T.ki);g.push(T.ki+' Ki')}if(T.brav){usa('brav',T.brav);g.push(T.brav+' de Bravura')}
 if(T.tpv){c.r.tpv=Math.max(c.r.tpv,T.tpv);g.push('+'+T.tpv+' PV temporários')}
 c.lig[T.k]=1;
 if(T.folg){const x=nDmg('Fôlego de Guerra: Pulso',R.pd[1],{note:'PV máximos e atuais sobem o dobro'})||0,e=Math.min(c.exa,nRnd(4));c.lig.folgv=2*x;c.exa-=e;const n=nCalc(c);setR(c,n,'pv',(c.r.pv==null?n.pvMax:n.pv)+2*x);g.push('+'+2*x+' PV');if(e)g.push('−'+e+' de Exaustão')}
 return g.join(', ')}
function nDesl(c,T){c.lig[T.k]=0;let t='';if(T.exa){c.exa=cl(c.exa+T.exa,0,11);t='+'+T.exa+' de Exaustão'}if(T.folg)delete c.lig.folgv;return t}
// dano, descanso, dados de vida e ajustes, fora da aba (a janela é do ficha.js)
window.rnRec=c=>{const R=nCalc(c);return `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="dano">Sofrer dano</button><button type="button" class="btn" data-rnx="cura">Curar</button>${R.fx.ame||(R.fx.on&&c.pulso==='ame')?'<button type="button" class="btn" data-rnx="abati">Abati um inimigo</button>':''}<button type="button" class="btn" data-rnx="rdv">Gastar dado de vida</button></div>
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="dcurto">Descanso curto</button><button type="button" class="btn" data-rnx="dlongo">Descanso longo</button><button type="button" class="btn${c.lg>=2?' r':''}" data-rnx="dpleno">Descanso pleno</button></div>
  <div><label>Dados de Vida</label><div class="zdv">${Object.keys(R.dvs).map(f=>`<span>${R.dvs[f]}d${f}</span>`).join(' + ')}</div><small class="mut">${R.nv-c.r.dv} de ${R.nv} disponíveis${Object.keys(R.dvs).length>1?' ('+Object.keys(R.dvs).map(f=>(R.dvs[f]-nn(c.r.dvf[f]))+'d'+f).join(' + ')+')':''}</small></div>
  ${R.manaMax?`<p class="mut">Mana: volta toda no descanso pleno${R.manaL?' e +'+R.manaL+' no longo':''}.${R.kiMax?' Ki: volta no descanso longo.':''}</p>`:R.kiMax?'<p class="mut">Ki: volta no descanso longo.</p>':''}
  <p class="ytip">Descansos longos desde o último pleno: <b>${c.lg} de 2</b>. O pleno (o terceiro) devolve todos os PV, metade dos Dados de Vida, a Mana e os usos das Runas, e zera a Exaustão. Sofrer dano já desconta a RD e a resistência que a ficha conhece.</p>
  ${FCHP.box(c,R.hpL,'data-rnx',{con:R.cpv})}
  <details class="ytoc"><summary>Ajustes</summary><div class="g4">${nIn('PV extra','x.pv',c.x.pv,{n:1})}${nIn('Mana extra','x.mana',c.x.mana,{n:1})}${nIn('Ki extra','x.ki',c.x.ki,{n:1})}<div class="ywp-p">${nChk('insp',c.insp,'Inspiração')}</div></div></details>`};
function nCom(c,R){let h='';
 const wrow=(w,i)=>{const A=nAtq(c,R,w),W=A.W,at=AK.includes(w.at)?w.at:'for',mk=R.fx.mk.filter(m=>m.f(W)||w[m.k]);
  return `<div class="ywp"><div class="ywh"><input data-rnk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-rnx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-rnx="atk" data-i="${i}">Atacar ${sg(A.b)}</button><span class="ywd">${esc(A.dc||'—')}${A.dc&&A.mb+A.fx?' '+sg(A.mb+A.fx):''}${A.ex.map(x=>' + '+esc(x)).join('')} <small>${esc(w.ty||'')} · crítico ${A.mg<20?A.mg+'–20 ':''}×${A.mu}${A.vat.length&&!A.dv.length?' · com vantagem':A.dv.length&&!A.vat.length?' · com desvantagem':''}</small>${A.obs.length?`<small class="nob">${esc(A.obs.join(' · '))}</small>`:''}</span></div>
  <div class="g4"><div><label>Atributo</label>${nSel('wp.'+i+'.at',at,AK.map(k=>[k,AB[k]]),'Atributo')}</div><div><label>Dano</label><input data-rnk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>Crítico</label><input data-rnk="wp.${i}.cr" value="${esc(w.cr||'x2')}" aria-label="Crítico" placeholder="19 x3"></div><div><label>Bônus</label><input data-rnk="wp.${i}.o" data-rnn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div></div>
  <div class="g2"><div class="ywp-p">${nChk('wp.'+i+'.p',!!w.p,'Proficiente')}</div><div class="ywp-p">${nChk('wp.'+i+'.di',A.di,'À distância')}</div></div>
  ${W.vers||mk.length?`<div class="nmk">${W.vers?`<button type="button" class="chip${w.m2?' on':''}" data-rnx="wmk" data-i="${i}" data-k="m2" aria-pressed="${!!w.m2}">Com as duas mãos${W.vd?' ('+esc(W.vd)+')':''}</button>`:''}${mk.map(m=>`<button type="button" class="chip${w[m.k]?' on':''}" data-rnx="wmk" data-i="${i}" data-k="${m.k}" aria-pressed="${!!w[m.k]}">${esc(m.lb)}</button>`).join('')}</div>`:''}
  ${W.p||w.ms?`<div class="mut ywpr">${esc(W.p)}${w.ms?`${W.p?' · ':''}Maestria: <b>${esc(w.ms)}</b>`:''}</div>`:''}
  ${A.src.length?`<details class="ytoc nlog" style="margin:8px 0 0"><summary>Já soma sozinho (${A.src.length})</summary>${A.src.map(x=>`<p>${esc(x)}</p>`).join('')}</details>`:''}</div>`};
 const pip=r=>{const l=left(c,r.k,r.max),bt=r.roll||r.tpv?`<button type="button" class="btn r" data-rnx="ruse" data-k="${r.k}"${l?'':' disabled'}>Usar</button>`:'';if(r.max>=99)return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}ilimitado</small></div>${bt?`<div class="zresr">${bt}</div>`:''}</div>`;
  return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}${r.rec==='nunca'?'não volta nos descansos':'volta no descanso '+r.rec}</small></div><div class="zresr">${bt}${pips(r.k,l,r.max,r.n)}${r.own!=null?`<button type="button" class="fsx" data-rnx="rxdel" data-i="${r.own}" aria-label="Apagar recurso">✕</button>`:''}</div></div>`};
 h+=nNovas(c,R);
 if(R.pv<=0)h+=nBox('Caído',`<div class="zds"><span>Contra a morte</span><div><small>Sucessos</small>${[1,2,3].map(i=>`<button type="button" class="zpip ok${c.ds.s>=i?' on':''}" data-rnx="ds" data-k="s" data-v="${i}" aria-label="Sucesso ${i}"></button>`).join('')}</div><div><small>Falhas</small>${[1,2,3].map(i=>`<button type="button" class="zpip bad${c.ds.f>=i?' on':''}" data-rnx="ds" data-k="f" data-v="${i}" aria-label="Falha ${i}"></button>`).join('')}</div><button type="button" class="btn" data-rnx="dsr">Rolar</button></div>`);
 h+=nBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" ${nRoll(R.ini,'Iniciativa','ini|des')}><small>Iniciativa${(v=>v?' ('+v+')':'')(nVt(R,'ini|des'))}</small><b>${sg(R.ini)}</b></button>
  <div><small>Deslocamento</small><b>${R.desl} pés</b></div>
  <div><small>Proficiência</small><b>${sg(R.pb)}</b></div>
  <div><small>Percepção passiva</small><b>${R.pp}</b></div>
  <div><small>CD das Runas</small><b>${R.rcd}</b></div>
  ${R.rd?`<div><small>Redução de dano</small><b>${R.rdg}</b></div>`:''}${R.cast[0]?`<div><small>CD de magia</small><b>${R.cast[0].cd}</b></div>`:''}</div>
  <div class="yexa"><div><b>Exaustão ${c.exa}</b><small>${c.exa>10?'Morte: passou de 10':c.exa?'−'+R.ex+' em toda jogada de d20 e na CD de magias':'Sem exaustão'}</small></div>${nStep('exa',c.exa,{dn:c.exa<=0,up:c.exa>10,lb:'Exaustão'})}</div>
  ${R.cds.length?`<p class="ytip"><b>CDs das suas habilidades:</b> ${R.cds.map(x=>esc(x[0])+' <b>'+x[1]+'</b> ('+x[2]+')').join(' · ')}</p>`:''}${nLog(c,R)}`);
 h+=nJogo(c,R);
 h+=nBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${nSel('arm',c.arm,D().arm.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · CA '+a[2]+(a[3]===99?' + DES':a[3]?' + '+(/^(Couraça Peitoral|Placas Parcial)$/.test(a[0])?'DES ou FOR':'DES')+' (máx. 2)':'')+(a[4]?' · RD '+a[4]:''):'')]).concat(window.fcAtq?fcAtq.opts('rn','arm',c.arm):[]),'Armadura')}</div></div>
  <div class="g2" style="margin-top:8px"><div><label>Escudo</label>${nSel('esc',c.esc,D().esc.map(s=>[s[0],s[0]+(s[1]?' (+'+s[1]+')':'')]).concat(window.fcAtq?fcAtq.opts('rn','esc',c.esc):[]),'Escudo')}</div>${nIn('Outros bônus na CA','x.ca',c.x.ca,{n:1})}</div>
  <div class="g2">${nIn('RD extra','x.rd',c.x.rd,{n:1})}<div></div></div>
  <p class="ytip">${esc(R.caD)}.${R.A[6]?' Esta armadura dá desvantagem em Furtividade.':''}${R.forOk?'':' Força abaixo do mínimo da armadura ou do escudo: −10 pés de deslocamento.'}${R.sPes?' Este escudo tira 5 pés de deslocamento'+(R.S[0]==='Escudo de Torre'?' e dá desvantagem em testes e salvaguardas de DES':'')+'.':''}${R.S[0]==='Broquel'?' Broquel: reação para +1 na CA contra um ataque.':''}${R.rd?' RD '+esc(R.rd)+': tira esse valor do dano físico e elemental.':''}</p>`);
 h+=nBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="wadd">+ Arma da lista</button>${R.fx.nat.filter(n=>!c.wp.some(w=>w.nk===n.k)).map(n=>`<button type="button" class="btn" data-rnx="wnat" data-k="${n.k}">+ ${esc(n.n)}</button>`).join('')}</div>${window.fcAtq?fcAtq.bar('rn'):''}
  <p class="ytip">Corpo a corpo usa FOR; à distância e Acuidade podem usar DES. O crítico usa a margem e o multiplicador da arma (ex.: “19 x3”).${R.atks>1?' Você ataca '+R.atks+' vezes com a ação Atacar.':''}${R.furt?' Ataque Furtivo: '+R.furt+'.':''}</p>`+(R.furt?`<button type="button" class="btn" data-rnx="dmg" data-e="${R.furt}" data-n="Ataque Furtivo" style="margin-top:6px">Rolar Ataque Furtivo (${R.furt})</button>`:''));
 h+=nBox('Recursos de classe',(R.res.map(pip).join('')||'<p class="mut">Sem recursos de classe neste nível.</p>')+
  (R.fd?`<div class="zres"><div><b>Em Fúria</b><small>${R.pes?'Não funciona com armadura pesada':'+'+R.fd+' no dano corpo a corpo com FOR, vantagem em testes de FOR e resistência a dano físico'}</small></div><div class="zresr"><button type="button" class="btn${c.furia?' r':''}" data-rnx="furia">${c.furia?'Sair da Fúria':'Entrar em Fúria'}</button></div></div>`:'')+
  (R.marc?`<div class="zres"><div><b>Dado Marcial ${R.marc}</b><small>Vel ${R.vel}${R.fx.on?(R.A[0]==='Sem armadura'&&R.S[0]==='Sem escudo'?' · já entra no ataque desarmado e nas armas Bodisatva, com FOR ou DES':' · só vale sem armadura e sem escudo'):''}</small></div><div class="zresr"><button type="button" class="btn" data-rnx="dmg" data-e="${soma(R.marc,Math.max(R.m.for,R.m.des))}" data-n="Golpe marcial">Rolar</button></div></div>`:'')+
  `<button type="button" class="btn" data-rnx="rxadd" style="margin-top:8px">+ Recurso próprio</button>`);
 h+=nBox('Condições',`<div class="ychips">${c.cond.map((n,i)=>`<button type="button" class="ychip" data-rnx="cdl" data-i="${i}">${esc(n)} ✕</button>`).join('')||'<span class="mut">Nenhuma condição.</span>'}</div>
  <button type="button" class="btn" style="margin-top:8px" data-rnx="condadd">+ Condição</button> ${lnk('mestrando/conduzindo-o-jogo/condicoes/index.html','O que cada condição faz')}`);
 return h}
// ---------- runas ----------
function nRun(c,R){const d=D();let h='';
 const P=d.pulso.find(p=>p[0]===c.pulso);
 h+=nBox('Natureza Rúnica',`<div class="ystat"><div><small>CD das Runas</small><b>${R.rcd}</b></div><button type="button" ${nRoll(R.ratk,'Ataque de Runa')}><small>Ataque de Runa</small><b>${sg(R.ratk)}</b></button><button type="button" data-rnx="pul"><small>Dado de Pulso</small><b>${R.pd[1]}</b></button></div>
  <label style="margin-top:10px">Pulso Rúnico</label><div class="yseg nseg">${d.pulso.map(p=>`<button type="button" class="${c.pulso===p[0]?'on':''} npul-${p[0]}" data-rnx="pulso" data-k="${p[0]}">${p[1]}</button>`).join('')}</div>
  ${P?`<p class="ytip"><b>Pulso ${esc(P[1])} (${esc(P[2])}).</b> ${esc(P[3])}</p>`:'<p class="ytip">Escolha um dos cinco Pulsos.</p>'}
  ${P&&P[0]!=='ame'?`<div class="zres"><div><b>Pulso de hoje: ${c.pr||'—'}</b><small>${c.pr?'Rolado no último descanso longo':'Role depois de um descanso longo'}${P[0]==='saf'&&c.pr?' · pontos para gastar':''}</small></div><div class="zresr">${P[0]==='saf'&&c.pr?`<button type="button" class="btn" data-rnx="saf">Gastar 1</button>`:''}<button type="button" class="btn r" data-rnx="pulr">Rolar ${R.pd[1]}</button></div></div>`:''}
  ${(()=>{const L=R.fx.op.filter(o=>o.aba==='run');return L.length?nOps(L):nIn(P&&P[0]==='esm'?'Tipos de dano reduzidos':P&&P[0]==='rub'?'Tipo de dano amplificado':P&&P[0]==='ame'?'Recurso recuperado (Vida, Mana ou Ki)':'Escolhas do Pulso','pe',c.pe,{ph:P&&P[0]==='esm'?'Ex.: cortante e ígneo':'Anote a sua escolha'})})()}
  ${P&&R.fx.on?`<p class="ytip">${{esm:'O resultado do dia já sai do dano em Sofrer dano, na aba Combate.',rub:'Ligue “Pulso Rubi no próximo ataque” na aba Combate para somar.',dia:'Entra nas curas da ficha: marque no botão Curar, na aba Combate.',ame:'Use “Abati um inimigo”, na aba Combate, para recuperar. Vale para inimigos com ND até 3 abaixo do seu nível.',saf:''}[P[0]]}</p>`:''}
  <p class="ytip">Dado base ${R.pd[0]}, Pulso ${R.pd[1]} (proficiência ${sg(R.pb)}). CD = 8 + proficiência + metade do nível; ataque = proficiência + metade do nível. ${lnk('personagens/personalizacao/runas/pulsos-runicos/index.html','Pulsos completos')}</p>`);
 // Segredo Lunar (Selo da Lua Minguante): usos a mais para as outras Runas
 const SL=R.res.find(x=>x.k==='selo'),sl=SL?left(c,'selo',SL.max):0;
 let rh='';
 for(let i=0;i<3;i++){const r=c.runas[i]||{n:'',m:['','']};const lock=i>=R.nRun;const X=d.RU[r.n];const I=R.ru[i];
  if(lock){rh+=`<div class="nrun lock"><b>${ord(RUNLV[i])} nível</b><small>Nova Runa ao chegar no ${ord(RUNLV[i])} nível.</small></div>`;continue}
  const k='run'+i,l=I?left(c,k,I.max):0,T=R.fx.tg.find(t=>t.uso===k),ok=l||(sl&&X&&X[0]!=='Selo da Lua Minguante');
  rh+=`<div class="nrun${X?' on':''}"><div class="ywh"><button type="button" class="btn${X?'':' r'}" data-rnx="runpk" data-i="${i}">${X?esc(X[0]):'Escolher Runa'}</button>${X?`<span class="nrp">${esc(X[2])}${I.syn?' · <b>Sinergia</b>':''}</span><button type="button" class="fsx" data-rnx="rundel" data-i="${i}" style="margin-left:auto" aria-label="Remover Runa" title="Remover Runa">✕</button>`:''}</div>
   ${X?`<p class="ytip">${esc(X[5])}</p><p class="ytip"><b>Sinergia:</b> ${esc(X[3])}</p>
   <div class="g2">${[0,1].map(j=>`<div><label>${j+1}ª Maestria</label>${nSel('runas.'+i+'.m.'+j,r.m[j],[['','— escolha —'],['ef',X[4]],['uso','+1 uso']],'Maestria')}</div>`).join('')}</div>
   ${(()=>{const L=[I.rl?I.rl.e+' '+I.rl.t:'',(I.rl&&I.rl.sv)||I.sv?'salvaguarda de '+((I.rl&&I.rl.sv)||I.sv)+' CD '+I.cd:''].filter(Boolean);return L.length?`<p class="ytip"><b>Agora:</b> ${esc(L.join('. ').replace(/^salv/,'Salv').replace(/\. salv/,'. Salv'))}.</p>`:''})()}
   <div class="zres"><div><b>Usos</b><small>${I.max} por descanso pleno${!l&&ok?' · usa o Segredo Lunar':''}</small></div><div class="zresr">${T&&T.on?`<button type="button" class="btn" data-rnx="lig" data-k="${T.k}">Encerrar</button>`:`<button type="button" class="btn r" data-rnx="runuse" data-i="${i}"${ok?'':' disabled'}>Ativar</button>`}${I.rl&&I.rl.per?`<button type="button" class="btn" data-rnx="runrl" data-i="${i}">Rolar</button>`:''}${pips(k,l,I.max,'Uso')}</div></div>
   ${lnk('personagens/personalizacao/runas/lista-de-runas/index.html','Texto completo da Runa')}`:''}</div>`}
 h+=nBox('Runas',`${rh}<p class="ytip">Maestrias: <b>${R.msUsed} de ${R.nMs}</b> escolhidas (níveis 3, 5, 10, 12, 17 e 19; cada Runa tem duas).${R.msUsed>R.nMs?' Você marcou Maestrias a mais.':''} Só uma Runa por rodada, salvo efeitos passivos ou duradouros.</p>`);
 return h}
// ---------- magias ----------
// classe de cada feitiço: a que a pessoa escolheu, ou a que tem o feitiço na lista (sem lista = Mistérios do Arcanista)
const nSpc=(c,R,n)=>{const L=R.cast;if(L.length<2)return L[0]||null;const s=D().SP[n];return L.find(k=>k.id===c.spc[n])||(s&&s.cl.length&&L.find(k=>s.cl.includes(k.id)))||L.find(k=>k.id==='arc')||L[0]};
// ajuste de um feitiço: Mana a menos (elemento do Despertar, Grimório) e bônus das almas da Relíquia
const spAj=(c,R,s,K)=>{const F=R.fx,o={mn:0,cd:0,at:0};if(!F.on||!K||K.id!=='arc')return o;const el=!!F.elem&&s.my.includes(F.elem);
 o.mn=(el?1:0)+(el&&c.op.foco==='ele'?Math.floor(R.pb/2):0)+(F.gri?1:0);if(F.alm)o.cd=o.at=s.my.includes('Necromancia')?F.alm:F.alm>=3?1:0;return o};
// cada magia das Cicatrizes Rúnicas também custa PV: o nível dela, ou 1 no truque
const spPv=(K,l)=>K&&K.id==='bru'?Math.max(1,l):0;
const spCusto=(c,R,s,K,useKi,l)=>useKi?l:l?Math.max(1,D().mana[l]-spAj(c,R,s,K).mn):0;
function nMag(c,R){const d=D();
 if(!R.cast.length&&!c.sp.length)return nBox('Magias','<p class="mut">Nenhuma das suas classes conjura desde o 1º nível. Arcanista e Acólito usam Mana; o Xamã usa Ki. Algumas subclasses (Arqueiro Rúnico, Espião, Ravasz e Cicatrizes Rúnicas) também conjuram, a partir do 3º nível.</p><button type="button" class="btn" data-rnx="spadd">+ Feitiço mesmo assim</button>');
 let h=nBox('Conjuração',`<div class="ystat">${R.cast.map(k=>`<div><small>${esc(k.n)} · ${AB[k.ab]}</small><b>CD ${k.cd}</b></div><button type="button" ${nRoll(k.at,'Ataque mágico')}><small>Ataque mágico</small><b>${sg(k.at)}</b></button>`).join('')}<div><small>Nível máximo</small><b>${R.msp?ord(R.msp):'—'}</b></div></div>
  <div class="ykv">${R.manaMax?`<span><small>Mana</small><b>${R.mana}/${R.manaMax}</b></span>`:''}${R.kiMax&&lvOf(c,'xam')?`<span><small>Ki</small><b>${R.ki}/${R.kiMax}</b></span>`:''}${R.cast.map(k=>`<span><small>Truques (${esc(k.n)})</small><b>${k.tr}</b></span>${k.kn?`<span><small>Conhecidas</small><b>${k.kn}</b></span>`:''}${k.prep?`<span><small>Preparadas</small><b>${k.prep}</b></span>`:''}`).join('')}<span><small>Na ficha</small><b>${c.sp.length}</b></span></div>
  <p class="ytip">Custo em Mana por nível: 1º 2, 2º 3, 3º 5, 4º 6, 5º 7, 6º 9, 7º 12, 8º 16, 9º 21. Xamã paga 1 Ki por nível. Truques são de graça. Para lançar acima do nível, escolha o nível no botão.</p>
  ${(()=>{const L=R.fx.sp.filter(s=>!s.id||R.cast.some(k=>k.id===s.id)),e=R.fx.elem,x=[...L.map(s=>s.t),...(e?[e+': −1 de Mana'+(lvOf(c,'arc')>=2?' e dados de dano uma categoria maior':'')]:[]),...(R.fx.gri?['Grimório: −1 de Mana nas magias preparadas que estão nele']:[]),...(c.op.foco==='orb'&&R.fx.on?['Orbe: +'+5*Math.max(1,Math.floor(lvOf(c,'arc')/2))+' pés de alcance']:[])];return x.length?`<p class="ytip"><b>Nas suas magias:</b> ${esc(x.join(' · '))}.</p>`:''})()}
  <div class="g2">${nIn('Bônus na CD','x.cd',c.x.cd,{n:1})}${nIn('Bônus no ataque','x.atq',c.x.atq,{n:1})}</div>`);
 const card=s=>{const K=nSpc(c,R,s.n),useKi=K?K.res==='Ki':!R.manaMax&&R.kiMax,aj=spAj(c,R,s,K),cost=lv=>spCusto(c,R,s,K,useKi,lv);const lvls=s.lv?Array.from({length:Math.max(1,(R.msp||s.lv)-s.lv+1)},(_,i)=>s.lv+i):[0];
  return `<div class="ytc"><div class="ytch"><span class="ytg2">${s.lv?ord(s.lv):'Truque'}</span><b>${esc(s.n)}</b><button type="button" class="fsx" data-rnx="spdel" data-n="${esc(s.n)}" aria-label="Esquecer">✕</button></div>
  <div class="ytcm">${s.my.length?`<span><small>Mistério</small>${esc(s.my.join(', '))}</span>`:''}${K?`<span><small>CD</small>${K.cd+aj.cd}</span><span><small>Ataque</small>${sg(K.at+aj.at)}</span>`:''}</div>
  ${R.cast.length>1?`<div style="margin:4px 0 6px">${nSel('spc.'+s.n,K.id,R.cast.map(k=>[k.id,'Conta como '+k.n+' ('+k.res+', CD '+k.cd+')']),'Classe de '+s.n)}</div>`:''}
  <div class="row ytcb">${s.lv?lvls.map(l=>`<button type="button" class="btn r zcb" data-rnx="cast" data-n="${esc(s.n)}" data-l="${l}"${(useKi?R.ki:R.mana)<cost(l)?' disabled':''}>${l>s.lv?ord(l)+' · ':''}${cost(l)} ${useKi?'Ki':'Mana'}${spPv(K,l)?' e '+spPv(K,l)+' PV':''}</button>`).join(''):`<button type="button" class="btn r" data-rnx="cast" data-n="${esc(s.n)}" data-l="0">Lançar truque${spPv(K,0)?' (1 PV)':''}</button>`}</div>
  <p class="ytip">${lnk('magia/feiticos/'+slug(s.n)+'/index.html','Descrição completa')}</p></div>`};
 const L=c.sp.map(n=>d.SP[n]).filter(Boolean).sort((a,b)=>a.lv-b.lv||a.n.localeCompare(b.n));
 const lv=[...new Set(L.map(s=>s.lv))];
 lv.forEach(v=>{h+=nBox(v?'Feitiços de '+ord(v)+' nível':'Truques',L.filter(s=>s.lv===v).map(card).join(''))});
 const own=c.sp.filter(n=>!d.SP[n]);if(own.length)h+=nBox('Outros',own.map(n=>`<div class="zres"><div><b>${esc(n)}</b></div><div class="zresr"><button type="button" class="fsx" data-rnx="spdel" data-n="${esc(n)}">✕</button></div></div>`).join(''));
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-rnx="spadd">+ Aprender feitiço</button></div>`;
 return h}
// ---------- classe ----------
function nCls(c,R){let h='';
 {const L=R.fx.op.filter(o=>o.aba!=='run');if(L.length)h+=nBox('Escolhas que mudam os números',nFalta(c,R)+nOps(L)+'<p class="ytip">O que você escolhe aqui entra sozinho nas contas da ficha.</p>');else if(!R.fx.on)h+=nBox('Escolhas que mudam os números','<p class="ytip" style="margin:0">A ficha está no modo Manual (aba Perícias): nada de classe, origem ou runa é somado sozinho.</p>')}
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;const sub=K.sub[1].find(s=>s[0]===x.sub);
  const feats=K.ft.filter(f=>f[0]<=x.nv).map(f=>nDet(f[1],f[2],{sub:ord(f[0])+' nível'})).join('');
  const nSub=K.subLv.filter(l=>l<=x.nv).length;
  const extra=[x.nv>=4||K.apr.includes(x.nv)?'Aprimoramentos nos níveis '+K.apr.join(', ')+': +2 em um atributo ou +1 em dois (anote em Atributos).':'',
   K.id==='bru'?'Fúria: '+at(K.fu,x.nv)+(at(K.fu,x.nv)>=99?' (ilimitada)':' por descanso pleno')+', dano '+at(K.fd,x.nv)+'.':'',
   K.id==='mer'?'Ataque Furtivo: '+Math.ceil(x.nv/2)+'d6.':'',K.id==='bod'?'Dado Marcial '+at(K.ma,x.nv)+' · Ki '+at(K.res[0][2],x.nv)+' · Vel '+at(K.vel,x.nv)+'.':'',
   K.mana?'Mana '+at(K.mana,x.nv)+' · magias até o '+ord(at(K.msp,x.nv))+' nível.':'',K.ki?'Ki '+at(K.ki,x.nv)+(at(K.msp,x.nv)?' · feitiços até o '+ord(at(K.msp,x.nv))+' nível':'')+'.':''].filter(Boolean);
  h+=nBox(K.n+' '+x.nv,`<p class="ytip">Dado de vida d${K.dv} · Salvaguardas ${K.sv.map(k=>AB[k]).join(' e ')}${K.svc?' + '+K.svc.map(k=>AB[k]).join(' ou '):''}${K.cast?' · Conjura com '+AN[K.cast]:''}</p>
   ${extra.length?`<p class="ytip">${esc(extra.join(' '))}</p>`:''}
   ${feats}
   <h5 class="zh5">${esc(K.sub[0])}${sub?': '+esc(sub[0]):''}</h5>
   ${sub?`<p class="ytip">Características (${nSub} até agora, nos níveis ${K.subLv.join(', ')}): ${esc(sub[1].slice(0,Math.max(1,Math.min(sub[1].length,nSub+ (sub[1].length>K.subLv.length?sub[1].length-K.subLv.length:0)))).join(' · '))}</p>`:`<p class="ytip">Escolha ${esc(K.sub[0].toLowerCase())} na aba Geral.</p>`}
   ${lnk('personagens/classes/'+K.sl+'/index.html','Classe completa')}`,'zclsb')});
 return h}
function nItn(c,R){let h='';
 h+=nBox('Dinheiro',`<div class="zmo" style="grid-template-columns:repeat(4,1fr)">${[['po','PO'],['pp','PP'],['pc','PC'],['pl','PL']].map(([k,l])=>nIn(l,'mo.'+k,c.mo[k]||'',{n:1,ph:'0'})).join('')}</div>`);
 h+=nBox('Carga',fcKg.box(c,'rnk',R.a.for*7.5,'fale com o mestre sobre a penalidade')+'<p class="ytip">Limite = Força × 7,5. Tamanho maior que Médio dobra o limite: escreva o seu em “Limite”.</p>');
 h+=nBox('Equipamento',`${fcKg.head(c)}${c.inv.map((x,i)=>`<div class="yinv ykg"><input data-rnk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-rnk="inv.${i}.q" data-rnn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade">${fcKg.in("rnk",i,x)}<button type="button" class="fsx" data-rnx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-rnx="invadd">+ Item</button>`);
 return h}
function nPers(c,R){return fcNotasH(c,'data-rnk',{ap:'apar',ge:'notas'})}
function nLiv(){const d=D();
 const tabs=`<div class="yseg" role="tablist">${[['reg','Regras'],['cls','Classes'],['org','Origens'],['her','Heranças'],['run','Runas'],['sp','Feitiços']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${NL.mode===k}" class="${NL.mode===k?'on':''}" data-rnx="lm" data-m="${k}">${l}</button>`).join('')}</div>`;
 if(NL.mode==='cls')return `<div class="yliv">${tabs}${d.cls.map(K=>nDet(K.n,'',{sub:'d'+K.dv+' · '+K.sv.map(k=>AB[k]).join('/')+(K.cast?' · conjura com '+AB[K.cast]:''),html:`<p>Armaduras: ${esc(K.arm)}. Armas: ${esc(K.wp)}.</p>`+K.ft.map(f=>`<p><b>${ord(f[0])} · ${esc(f[1])}.</b> ${esc(f[2])}</p>`).join('')+`<p><b>${esc(K.sub[0])}:</b> ${esc(K.sub[1].map(s=>s[0]).join(', '))}.</p><p>${lnk('personagens/classes/'+K.sl+'/index.html')}</p>`})).join('')}${NOTA}</div>`;
 if(NL.mode==='org')return `<div class="yliv">${tabs}${d.org.map(O=>nDet(O.n,'',{sub:O.her+' pontos de Herança',html:`<p>+2 em um atributo e +1 em outro. Deslocamento 30 pés.${O.nt?' '+esc(O.nt):''}</p>${O.vo.length?`<p><b>${esc(O.vt)}:</b> ${esc(O.vo.join(', '))}.</p>`:''}<p>${lnk('personagens/origens/'+O.sl+'/index.html')}</p>`})).join('')}<h4 class="zsubh">Regiões</h4><p class="ytip">${esc(d.reg.join(', '))}. Cada uma dá Heranças de Região e um idioma.</p>${NOTA}</div>`;
 if(NL.mode==='her'){const q=norm(NL.q);const L=d.her.filter(H=>!q||norm(H[0]+' '+H[3]+' '+H[4]).includes(q));const gn=H=>H[1]==='g'?'Geral':(H[1]==='o'?'Origem: ':'Região: ')+H[2].map(k=>{const O=ORG(k);return O?O.n:k==='run'?'Runinata':k}).join(', ');
  return `<div class="yliv">${tabs}<input id="rnq" type="search" placeholder="Buscar herança" value="${esc(NL.q)}" aria-label="Buscar herança" style="margin-bottom:8px"><p class="ytip">Cada Herança custa 1 ponto. A Origem dá os pontos de Herança de Origem (+1 nos níveis 5, 9, 13 e 17) e a Região dá os de Região, só na criação. Heranças gerais usam qualquer ponto.</p>${L.map(H=>nDet(H[0],'',{sub:gn(H),html:`<p>${esc(H[4])}</p>${H[3]?`<p class="mut"><b>Pré-requisito:</b> ${esc(H[3])}</p>`:''}<p>${lnk('personagens/personalizacao/herancas/index.html#'+encodeURIComponent(H[6]),'Texto completo na wiki')}</p>`})).join('')||'<p class="mut">Nada encontrado.</p>'}${NOTA}</div>`}
 if(NL.mode==='run')return `<div class="yliv">${tabs}${d.pulso.map(P=>nDet('Pulso '+P[1],P[3],{sub:P[2]})).join('')}${d.run.map(X=>nDet(X[0],'',{sub:X[2]+(X[1]?' · nível '+X[1]:''),html:`<p>${esc(X[5])}</p><p><b>Sinergia:</b> ${esc(X[3])}</p><p><b>Maestria:</b> ${esc(X[4])} ou +1 uso.</p>`})).join('')}<p>${lnk('personagens/personalizacao/runas/lista-de-runas/index.html')}</p>${NOTA}</div>`;
 if(NL.mode==='sp'){const q=norm(NL.q);const L=d.spl.filter(s=>!q||norm(s.n+' '+s.my.join(' ')).includes(q)).slice(0,300);
  return `<div class="yliv">${tabs}<input id="rnq" type="search" placeholder="Buscar feitiço ou mistério" value="${esc(NL.q)}" aria-label="Buscar feitiço" style="margin:8px 0">${L.map(s=>nDet(s.n,'',{sub:(s.lv?ord(s.lv)+' nível':'Truque')+(s.my.length?' · '+s.my.join(', '):''),html:`<p>${s.cl.length?'Classes: '+esc(s.cl.map(k=>(CLS(k)||{}).n).join(', '))+'. ':''}${s.or.length?'Origens: '+esc(s.or.join(', '))+'. ':''}${!s.cl.length&&s.my.length?'Lista de Mistérios (Arcanista). ':''}</p><p>${lnk('magia/feiticos/'+slug(s.n)+'/index.html','Descrição completa')}</p>`})).join('')}${NOTA}</div>`}
 return `<div class="yliv">${tabs}${d.regras.map(r=>nDet(r[0],'',{html:nTxt(r[2])+`<p>${lnk(r[1].replace(/^pt-br\//,'')+'index.html')}</p>`})).join('')}${NOTA}</div>`}
// ---------- seletor ----------
function nPk(o){NPK=Object.assign({q:'',cat:''},o);nPkDraw()}
function nPkClose(){NPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>{if(!NPK)w.remove()},180)}document.body.style.overflow=''}
const nPkItems=()=>{const q=norm(NPK.q);return NPK.items.filter(x=>(!NPK.cat||x.c===NPK.cat||(x.cs&&x.cs.includes(NPK.cat)))&&(!q||norm(x.n+' '+(x.c||'')+' '+(x.r||'')).includes(q))).slice(0,200)};
const nPkList=()=>{const L=nPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||nTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function nPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(w&&!w._rn){w.remove();w=null}
 if(!w){w=document.createElement('div');w.id='ypk';w._rn=1;document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!NPK)return;if(e.target===w){nPkClose();if(nc)nRender();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(NPK.on)NPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){nPkClose();if(nc)nRender()}});
  w.addEventListener('input',e=>{if(NPK&&e.target.id==='npkq'){NPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=nPkList()}});
  w.addEventListener('change',e=>{if(NPK&&e.target.id==='npkc'){NPK.cat=e.target.value;w.querySelector('.ypkl').innerHTML=nPkList()}})}
 const cats=NPK.cats||[...new Set(NPK.items.map(x=>x.c).filter(Boolean))];
 if(NPK.form)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(NPK.t)}"><div class="ypkh"><b>${esc(NPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${NPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(NPK.t)}"><div class="ypkh"><b>${esc(NPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="npkq" type="search" placeholder="Buscar" value="${esc(NPK.q)}" aria-label="Buscar">${cats.length>1?`<select id="npkc" aria-label="Filtro"><option value="">Todas</option>${cats.map(x=>`<option${NPK.cat===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>${NPK.note?`<p class="ytip" style="margin:0 12px 6px">${esc(NPK.note)}</p>`:''}<div class="ypkl">${nPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
function nAsk(t,lb,max,fn,o={}){nPk({t,items:[],form:`${o.tx?`<p class="ytip">${esc(o.tx)}</p>`:''}<div><label>${esc(lb)}</label><input id="naskv" type="number" inputmode="numeric" value="${o.v??''}" min="0"${max?` max="${max}"`:''}></div>${o.chk?`<label class="fck" style="margin-top:8px"><input type="checkbox" id="naskc" ${o.chkOn?'checked':''}> ${esc(o.chk)}</label>`:''}<div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="naskok">${esc(o.ok||'Confirmar')}</button></div>`});
 const i=document.getElementById('naskv');setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{const v=nn(i.value);if(max&&v>max){toast('Máximo: '+max);return}const ck=document.getElementById('naskc');const cv=ck?ck.checked:false;nPkClose();fn(v,cv)};
 document.getElementById('naskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// ---------- ações ----------
const nSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
const setR=(c,R,k,v)=>{const mx=k==='pv'?R.pvMax:k==='mana'?R.manaMax:R.kiMax;c.r[k]=cl(v,0,mx);if(c.r[k]===mx)c.r[k]=null};
const nDmg=(t,e,o={})=>{const x=window.fcEx?fcEx(e):null;if(!x||!x.ok){toast(t+': '+e);return null}if(window.fcRoll)fcRoll({t,d:x.d,b:x.b,tot:x.tot,sub:x.sub,note:o.note||'',sys:'rn'});return x.tot};
// teste de d20: junta a vantagem que a ficha conhece e o Talento Confiável (com proficiência, 9 ou menos no dado vale 10)
const nTeste=(n,bn,vt,R)=>{const r=nRnd(),s=R.sk[n],tal=!!(R.fx.tal&&s&&s.p);
 if(!window.fcRoll20||!window.fcRoll){toast(n+': '+((tal?Math.max(10,r):r)+bn));return}
 nVat(vt,nt=>{const m=typeof fcAdvGet==='function'?fcAdvGet():'n',nat=x=>x===20?'20 natural!':x===1?'1 natural':'';
  if(!tal){fcRoll20(n,r,bn,nt?{note:m==='n'?[nat(r),nt].filter(Boolean).join(' · '):nt}:undefined);return}
  if(m!=='n')fcAdvSet('n');const w=m==='n'?0:nRnd(),q=!w?r:m==='v'?Math.max(r,w):Math.min(r,w),v=Math.max(10,q);
  fcRoll({t:n,d:w?[{f:20,v:r},{f:20,v:w}]:[{f:20,v:r}],pick:w?(q===r?0:1):null,b:bn,tot:v+bn,sub:v+(bn?(bn>0?' + ':' − ')+Math.abs(bn):''),tone:q===20?'crit':'',note:[q<10?'Talento Confiável: o '+q+' vale 10':nat(q),m==='v'?'Vantagem: fica com o maior':m==='d'?'Desvantagem: fica com o menor':'',nt].filter(Boolean).join(' · '),sys:'rn'})},R.vat)};
// ----- sofrer dano: a RD sai primeiro e a resistência depois (metade, arredondada para cima: 15 vira 8) -----
let NDT='fis'; // último tipo escolhido na janela
const TDG=[['Físico',['fis',...TDF,...TDFM]],['Elemental',['ele',...TDE,...TDEM]],['Espiritual',['esp',...TDS]],['Verdadeiro',['ver',...TDV]]];
const TDN={fis:'Físico (qualquer)',ele:'Elemental (qualquer)',esp:'Espiritual (qualquer)',ver:'Verdadeiro (qualquer)'};
const nRdDe=(c,R,t)=>{const g=tdG(t),mg=!!TDM[t],b=TDM[t]||t,L=[];
 if(g==='fis'||g==='ele'){const a=mg?Math.max(R.rda,R.rdm):R.rda;if(a)L.push([R.A[0],a]);if(c.x.rd)L.push(['RD extra',c.x.rd])}
 R.fx.rd.forEach(x=>{if(x.t.includes(g)||x.t.includes(t)||x.t.includes(b))L.push([x.src,x.v])});return L};
// de onde vem a resistência ao tipo; nos tipos gerais, só vale quando cobre todos os do grupo
const nResDe=(R,t)=>{const F=R.fx,G={fis:TDF,ele:TDE,esp:TDS,ver:TDV}[t],L=G?(G.every(x=>F.res[x])?G.flatMap(x=>F.res[x]):[]):F.res[t]||[];return [...new Set([...L,...(F.resA?[F.resA]:[])])]};
const nDanoConta=(c,R,o)=>{const F=R.fx,tx=[];let v=Math.max(0,o.v);
 if(o.r==='i'||(F.imu&&tdG(o.t)!=='ver'))return {v:0,tx:['imune'+(o.r==='i'?'':' ('+F.imu+')')]};
 if(F.g20&&v){const q=Math.min(v,o.crit?10:20);v-=q;tx.push('Guardião −'+q)}
 let rd=nRdDe(c,R,o.t).reduce((s,x)=>s+x[1],0);if(o.exc)rd=Math.floor(rd/2);if(o.el&&F.rdo)rd+=F.rdo[0];rd=Math.max(0,Math.min(v,rd));
 if(rd){v-=rd;tx.push('RD −'+rd)}
 if(o.r==='v'){v*=2;tx.push('vulnerável ×2')}if(o.r==='r'&&v){v=Math.ceil(v/2);tx.push('resistência: metade')}
 return {v,tx}};
function nDanoJ(c,R){const F=R.fx,cai=R.pv<=0,G=k=>document.getElementById(k);
 nPk({t:'Sofrer dano',items:[],form:`<div class="ndmg"><div class="g2"><div><label>Quanto de dano?</label><input id="naskv" type="number" inputmode="numeric" min="0"></div><div><label>Tipo</label><select id="ndt" aria-label="Tipo de dano">${TDG.map(([n,L])=>`<optgroup label="${n}">${L.map(t=>`<option value="${t}"${t===NDT?' selected':''}>${esc(TDN[t]||t[0].toUpperCase()+t.slice(1)+(TDM[t]?' (mágico)':''))}</option>`).join('')}</optgroup>`).join('')}</select></div></div>
  <div><label>Contra esse dano você é</label><select id="ndr" aria-label="Resistência"><option value="n">Normal</option><option value="r">Resistente: metade</option><option value="v">Vulnerável: dobro</option><option value="i">Imune: nada</option></select></div><p class="ytip" id="ndi" style="margin:6px 0 0"></p>
  <label class="fck" id="ndel"><input type="checkbox" id="nde"> Ataque Furtivo ou exceção da armadura: a RD vale metade</label>
  ${F.rdo?`<label class="fck"><input type="checkbox" id="ndl"> ${esc(F.rdo[1])}: −${F.rdo[0]}</label>`:''}
  ${cai||F.g20?'<label class="fck"><input type="checkbox" id="ndc"> Foi acerto crítico</label>':''}
  <p class="nprev" id="ndp" aria-live="polite"></p>
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="naskok">Aplicar</button></div></div>`});
 const i=G('naskv'),T=G('ndt'),ck=k=>{const e=G(k);return !!(e&&e.checked)},ler=()=>({v:nn(i.value),t:T.value,r:G('ndr').value,exc:ck('nde'),el:ck('ndl'),crit:ck('ndc')});
 const prev=()=>{const o=ler(),q=nDanoConta(c,R,o);G('ndp').textContent=o.v?'Você perde '+q.v+' PV'+(q.tx.length?' ('+q.tx.join(', ')+')':'')+(c.r.tpv&&q.v?', '+Math.min(c.r.tpv,q.v)+' dos temporários':''):''};
 const tipo=()=>{const t=T.value,L=nRdDe(c,R,t),S=nResDe(R,t),im=F.imu&&tdG(t)!=='ver';G('ndr').value=im?'i':S.length?'r':'n';const x=G('ndel');x.style.display=L.length?'':'none';G('nde').checked=!!L.length&&ARMEX[R.A[0]]===(TDM[t]||t);
  G('ndi').textContent=[im?'Imune: '+F.imu:'',L.length?'RD '+L.reduce((s,y)=>s+y[1],0)+': '+L.map(y=>y[0]+' '+y[1]).join(', '):tdG(t)==='esp'||tdG(t)==='ver'?'A RD comum não vale para esse dano':'Sem RD contra esse dano',S.length?'Resistência: '+S.join(', '):''].filter(Boolean).join('. ')+'.';prev()};
 T.addEventListener('change',tipo);['ndr','nde','ndl','ndc'].forEach(k=>{const e=G(k);if(e)e.addEventListener('change',prev)});i.addEventListener('input',prev);tipo();
 setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{const o=ler();if(!o.v){nPkClose();nRender();return}NDT=o.t;const q=nDanoConta(c,R,o),tp=Math.min(c.r.tpv,q.v),real=q.v-tp,tx=[];c.r.tpv-=tp;
  if(cai){if(real){const n=o.crit?2:1;c.ds.f=Math.min(3,c.ds.f+n);tx.push(real>=R.pvMax?'morte instantânea: dano igual ou maior que os seus PV máximos':n===2?'duas falhas contra a morte':'uma falha contra a morte')}}
  else{setR(c,R,'pv',R.pv-real);if(R.pv-real<=0){c.ds={s:0,f:0};tx.push(real-R.pv>=R.pvMax?'morte instantânea: o dano que sobrou é igual ou maior que os seus PV máximos':'0 PV: você cai')}}
  if(q.v)F.tg.filter(t=>t.dano&&t.on).forEach(t=>{nDesl(c,t);tx.push(t.lb+' acabou')});
  nPkClose();save();nRender();toast('−'+q.v+' PV'+(tp?' ('+tp+' temporários)':'')+(q.tx.length?' · '+q.tx.join(' · '):'')+(tx.length?' · '+tx.join(' · '):''))};
 G('naskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
function nCuraJ(c,R){const F=R.fx,G=k=>document.getElementById(k),dia=c.pulso==='dia'&&c.pr,B=[...(dia?[[c.pr,'Pulso Diamante','uma vez por turno',1]]:[]),...F.cura.map(x=>[x[0],x[1],'se a cura foi sua',0])],con=F.on&&c.org==='con';
 nPk({t:'Curar',items:[],form:`<div class="ndmg"><div><label>Quantos PV?</label><input id="naskv" type="number" inputmode="numeric" min="0"></div>${B.map((x,j)=>`<label class="fck"><input type="checkbox" id="ncu${j}"${x[3]?' checked':''}> ${esc(x[1])}: +${x[0]} (${x[2]})</label>`).join('')}${con?'<label class="fck"><input type="checkbox" id="ncm" checked> Feitiço ou efeito de cura: Construto recebe metade</label>':''}<p class="nprev" id="ndp" aria-live="polite"></p>
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="naskok">Curar</button></div></div>`});
 const i=G('naskv'),tot=()=>{let v=nn(i.value);if(!v)return 0;B.forEach((x,j)=>{if(G('ncu'+j).checked)v+=x[0]});return con&&G('ncm').checked?Math.floor(v/2):v},prev=()=>{const v=tot();G('ndp').textContent=v&&(B.length||con)?'Você recupera '+v+' PV':''};
 i.addEventListener('input',prev);[...B.map((x,j)=>'ncu'+j),...(con?['ncm']:[])].forEach(k=>G(k).addEventListener('change',prev));setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{const v=tot();nPkClose();if(v){setR(c,R,'pv',R.pv+v);c.ds={s:0,f:0};save();toast('+'+Math.min(v,R.pvMax-R.pv)+' PV')}nRender()};
 G('naskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// trocou ou tirou a Runa: desliga o efeito dela
const nRunOff=(c,R,i)=>R.fx.tg.filter(t=>t.uso==='run'+i).forEach(t=>{delete c.lig[t.k];if(t.folg)delete c.lig.folgv});
// rola os dados de uma Runa: cura soma o Pulso Diamante, e a Barreira Rúnica vira PV temporários na hora
const nRunRl=(c,R,I,x)=>{let e=I.rl.e;const q=[I.rl.t];if(I.rl.cu){const D=c.pulso==='dia'&&c.pr?[[c.pr,'Pulso Diamante']]:[];[...D,...R.fx.cura.filter(y=>!/magias/.test(y[1]))].forEach(y=>{e+='+'+y[0];q.push(y[1]+' +'+y[0])})}
 const v=nDmg(I.n,e,{note:[...q,I.rl.sv?'salvaguarda de '+I.rl.sv+' CD '+I.cd:'',x].filter(Boolean).join(' · ')});if(I.rl.tpv&&v)c.r.tpv=Math.max(c.r.tpv,v)};
const rnBack=()=>{if(NPK){nPkClose();if(nc)nRender();return}
 if(NL.solo){trans(()=>{NL.solo=false;rnHome()},-1);return}
 if(nc){trans(()=>{nc=null;rnHome()},-1)}else goHub()};
const restRes=(c,R,kinds)=>{R.res.forEach(r=>{if(kinds.includes(r.rec))delete c.ru[r.k]})};
function nClick(e){if(typeof SYS==='undefined'||SYS!=='rn')return;const t=e.target.closest('[data-rnx]');if(!t)return;const a=t.dataset.rnx,d=t.dataset,c=nc;
 if(a==='new'){trans(()=>{nc=nFix(nNovo());db.unshift(nc);save();NT='geral';nRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-rnx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;nc=nFix(f);NT='geral';NARM='';nRender()},1);return}
 if(a==='del'){e.stopPropagation();if(NARM===d.id){fcTrash(d.id);NARM='';save();rnHome()}else{NARM=d.id;rnHome();setTimeout(()=>{if(NARM===d.id&&!nc){NARM='';if(SYS==='rn'&&!nc&&!NL.solo)rnHome()}},3000)}return}
 if(a==='regras'){trans(()=>{NL.solo=true;nRender()},1);return}
 if(a==='retry'){NERR='';nRender();return}
 if(a==='lm'){NL.mode=d.m;nRender();return}
 if(!c)return;
 if(a==='slim'){c.semlim=c.semlim?0:1;save();nRender();toast(c.semlim?'Sem limites ligado nesta ficha':'Limites das regras de volta');return}
 if(a==='tab'){if(d.k===NT)return;const ks=NTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(NT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{NT=nt;NARM='';nRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=nCalc(c);
 if(a==='roll'){nTeste(d.n,Math.round(+d.b)||0,d.vt?d.vt.split('|'):[],R);return}
 if(a==='st'){const p=d.p;let dv=+d.d;
  if(p==='r.pv'||p==='r.mana'||p==='r.ki'){const k=p.slice(2);if(k==='pv'&&dv<0){const t=Math.min(-dv,c.r.tpv);c.r.tpv-=t;dv+=t}setR(c,R,k,R[k]+dv)}
  else if(p==='tpv')c.r.tpv=Math.max(0,c.r.tpv+dv);
  else if(p==='exa')c.exa=cl(c.exa+dv,0,11);
  else if(p==='lam.a'||p==='lam.d'){const L=R.lam;if(!L)return;const k=p.slice(4),n=cl(L[k]+dv,0,L.max-(k==='a'?L.d:L.a));if(n===L[k])return;
   // cada lâmina além da primeira prende 1 de Ki enquanto está no ar
   const q=Math.max(0,L.a+L.d-L[k]+n-1)-Math.max(0,L.a+L.d-1);if(q>0&&R.ki<q){toast('Cada lâmina além da primeira precisa de 1 Ki livre');return}
   c.lam={a:L.a,d:L.d};c.lam[k]=n;if(c.r.ki!==null)c.r.ki=Math.max(0,c.r.ki-q)}
  else if(/^a\.\w+$/.test(p)){const k=p.slice(2);c.a[k]=cl(c.a[k]+dv,1,c.semlim?99:30)}
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=20)return;x.nv=cl(x.nv+dv,1,20)}
  save();nRender();return}
 if(a==='prof'){const s=c.pk[d.n];const v=+d.v;s.p=s.p===v?0:v;save();nRender();return}
 if(a==='amode'){if(c.am===d.m)return;c.am=d.m;save();nRender();toast(d.m==='auto'?'Modo automático: escolha nas listas':'Modo manual: escreva e marque à mão');return}
 if(a==='auch'){const p=d.p,n=d.n,mx=+d.m||1;let L;if(/^hz\.\d+$/.test(p)){const x=c.hz[+p.split('.')[1]];if(!x)return;L=x.c}else L=c.au[p];if(!L)return;const i=L.indexOf(n);if(i>=0)L.splice(i,1);else{if(L.length>=mx){if(mx===1)L.length=0;else{toast('Já escolheu '+mx+'. Tire uma antes.');return}}L.push(n)}save();nRender();return}
 if(a==='hzadd'){nHzPick(c,R);return}
 if(a==='hzdel'){const x=c.hz[+d.i];if(!x)return;c.hz.splice(+d.i,1);save();nRender();toast(x.n+' removida');return}
 if(a==='ds'){const k=d.k,v=+d.v;c.ds[k]=c.ds[k]===v?v-1:v;save();nRender();return}
 if(a==='dsr'){if(R.pv>0){toast('O teste contra a morte é só com 0 PV');return}
  const r=nRnd(),t=r-R.ex;if(r===20){c.ds={s:0,f:0};setR(c,R,'pv',1)}else if(r===1)c.ds.f=Math.min(3,c.ds.f+2);else if(t>=10)c.ds.s=Math.min(3,c.ds.s+1);else c.ds.f=Math.min(3,c.ds.f+1);save();nRender();if(window.fcRoll)fcRoll({t:'Teste contra a morte',d:[{f:20,v:r}],b:-R.ex,tot:t,tone:r===20?'crit':r===1?'fail':'',note:r===20?'20 natural: volta com 1 PV!':r===1?'1 natural: duas falhas':t>=10?'Sucesso':'Falha',sys:'rn'});return}
 if(a==='dano'){nDanoJ(c,R);return}
 if(a==='cura'){nCuraJ(c,R);return}
 if(a==='fxok'){c.fxv=1;save();nRender();return}
 // liga ou desliga um efeito
 if(a==='lig'){const T=R.fx.tg.find(x=>x.k===d.k);if(!T)return;if(T.on){const t=nDesl(c,T);save();nRender();toast(T.lb+': desligado'+(t?' · '+t:''));return}
  const g=nLiga(c,R,T);if(g==null)return;save();nRender();toast(T.lb+': ligado'+(g?' · '+g:''));return}
 // marca de uma arma (Astra, Arma Vinculada, duas mãos…): quase todas valem para uma arma só
 if(a==='wmk'){const w=c.wp[+d.i],k=d.k;if(!w)return;if(!w[k]&&k!=='m2'&&k!=='forj'){const m=R.fx.mk.find(x=>x.k===k),mx=m&&m.max||1,L=c.wp.filter(x=>x[k]);if(mx===1)L.forEach(x=>{x[k]=0});else if(L.length>=mx){toast(m.lb+': no máximo '+mx+'. Tire de outra arma antes.');return}
   if(k==='ast')w.as2=0;if(k==='as2')w.ast=0}w[k]=w[k]?0:1;save();nRender();return}
 if(a==='wnat'){const N=R.fx.nat.find(x=>x.k===d.k);if(!N)return;c.wp.push({id:nUid(),n:N.n,dn:N.dn,dn0:N.dn,nk:N.k,ty:N.ty,cr:N.cr,at:N.at,di:!!N.di,p:true,o:0,pr:N.pr||'',pd:N.pd||0,sm:N.sm||0});save();nRender();toast(N.n+': ataque adicionado');return}
 // Pulso Ametista: recupera ao abater um inimigo
 if(a==='abati'){const q=R.fx.ame,h=Math.floor(R.pb/2),nm={pv:'PV',mana:'Mana',ki:'Ki'}[q];if(!q){toast('Escolha na aba Runas o que o Pulso Ametista recupera');return}
  const x=nDmg('Pulso Ametista',q==='ki'?R.pd[1]:R.pd[1]+'+'+(q==='pv'?R.pb:h),{note:q==='ki'?'recupera a metade + '+h+' de Ki':nm+' recuperado'+(q==='mana'?'a':'s')});if(x==null)return;const g=q==='ki'?Math.floor(x/2)+h:x;setR(c,R,q,R[q]+g);save();nRender();if(q==='ki')toast('+'+g+' de Ki');return}
 if(a==='hpm'||a==='hpr'||a==='hpa'||a==='hpx'){const k=FCHP.act(c,a,t,R.hpL,{rnd:nRnd,con:R.cpv,sys:'rn'});if(k&&k!=='wait'){save();nRender()}return}
 if(a==='rdv'){const L=Object.keys(R.dvs).map(Number).sort((x,y)=>y-x).map(f=>[f,R.dvs[f]-nn(c.r.dvf[f])]).filter(x=>x[1]>0);if(!L.length){toast('Sem Dados de Vida');return}
  nPk({t:'Gastar Dado de Vida',items:[],form:`<p class="ytip">No descanso curto dá para gastar 1 até o próximo descanso longo${c.r.dvc?', e você já gastou':''}. No descanso longo, quantos quiser.</p>${L.map(([f,l])=>`<div class="zres"><div><b>d${f}${R.m.con?' '+sg(R.m.con):''}</b><small>${l} disponíve${l===1?'l':'is'}</small></div><div class="zresr"><button type="button" class="btn" data-rnx="rdvg" data-f="${f}" data-q="c"${c.r.dvc?' disabled':''}>No curto</button><button type="button" class="btn r" data-rnx="rdvg" data-f="${f}">No longo</button></div></div>`).join('')}`});return}
 if(a==='rdvg'){const f=+d.f;if(!(R.dvs[f]-nn(c.r.dvf[f])>0)||(d.q==='c'&&c.r.dvc))return;nPkClose();const r=nRnd(f),v=Math.max(0,r+R.m.con);c.r.dvf[f]=nn(c.r.dvf[f])+1;c.r.dv++;if(d.q==='c')c.r.dvc=1;setR(c,R,'pv',R.pv+v);if(v)c.ds={s:0,f:0};save();nRender();if(window.fcRoll)fcRoll({t:'Dado de Vida',d:[{f,v:r}],b:R.m.con,tot:v,note:'+'+v+' PV',sys:'rn'});return}
 if(a==='dcurto'){restRes(c,R,['curto']);save();nRender();toast('Descanso curto: recursos de descanso curto de volta');return}
 if(a==='dlongo'){restRes(c,R,['curto','longo']);c.r.ki=null;const mg=Math.min(R.manaL,R.manaMax-R.mana);if(mg>0)setR(c,R,'mana',R.mana+mg);c.r.tpv=0;c.r.dvc=0;c.exa=Math.max(0,c.exa-Math.max(1,R.m.con));c.furia=false;c.lig={};c.lg=Math.min(2,c.lg+1);c.pr=0;save();nRender();toast('Descanso longo: '+[mg>0?'+'+mg+' de Mana':'',R.kiMax?'Ki':'','recursos'].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' e $1')+' de volta'+(c.pulso&&c.pulso!=='ame'?'. Role o Pulso na aba Runas.':''));return}
 if(a==='dpleno'){restRes(c,R,['curto','longo','pleno']);for(let i=0;i<3;i++)delete c.ru['run'+i];c.r.pv=null;c.r.mana=null;c.r.ki=null;{let q=Math.max(1,Math.floor(R.nv/2));Object.keys(c.r.dvf).sort((x,y)=>y-x).forEach(f=>{const g=Math.min(q,c.r.dvf[f]);c.r.dvf[f]-=g;c.r.dv-=g;q-=g})}c.r.dvc=0;c.r.tpv=0;c.exa=0;c.ds={s:0,f:0};c.furia=false;c.lig={};c.lg=0;c.pr=0;save();nRender();toast('Descanso pleno: PV, Mana, Ki e Runas de volta');return}
 if(a==='insp'){c.insp=!c.insp;save();nRender();return}
 if(a==='cadd'){if(R.nv>=20)return;const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1,sub:''});save();nRender();return}
 if(a==='cdel'){c.cls.splice(+d.i,1);save();nRender();return}
 if(a==='ru'){const r=R.res.find(x=>x.k===d.k)||{max:R.ru.reduce((m,x)=>'run'+x.i===d.k?x.max:m,0)};const v=+d.v,l=left(c,d.k,r.max);c.ru[d.k]=v<l?r.max-v:r.max-v-1;if(c.ru[d.k]<=0)delete c.ru[d.k];save();nRender();return}
 if(a==='rus'){const r=R.res.find(x=>x.k===d.k);if(!r)return;c.ru[d.k]=cl(nn(c.ru[d.k])+(+d.d),0,r.max);if(!c.ru[d.k])delete c.ru[d.k];save();nRender();return}
 if(a==='ruse'){const r=R.res.find(x=>x.k===d.k);if(!r||(r.max<99&&!left(c,r.k,r.max)))return;if(r.max<99)c.ru[r.k]=nn(c.ru[r.k])+1;
  if(r.tpv){c.r.tpv=Math.max(c.r.tpv,r.tpv);save();nRender();toast(r.n+': '+r.tpv+' PV temporários');return}
  let e=r.roll;const q=[r.heal?'PV recuperados':r.cu?'PV de cura':''];if(r.cu){if(c.pulso==='dia'&&c.pr){e+='+'+c.pr;q.push('Pulso Diamante +'+c.pr)}R.fx.cura.filter(y=>!/magias/.test(y[1])).forEach(y=>{e+='+'+y[0];q.push(y[1]+' +'+y[0])})}
  const v=nDmg(r.n,e,{note:q.filter(Boolean).join(' · ')});if(r.heal&&v){setR(c,R,'pv',R.pv+v);c.ds={s:0,f:0}}if(r.rtpv&&v){c.r.tpv=Math.max(c.r.tpv,v);toast(r.n+': '+v+' PV temporários')}save();nRender();return}
 if(a==='rxadd'){nPk({t:'Recurso próprio',items:[],form:`<div class="g2"><div><label>Nome</label><input id="nrxn" placeholder="Ex.: Flechas, Poção"></div><div><label>Usos</label><input id="nrxm" type="number" inputmode="numeric" value="3"></div></div><div><label>Volta no descanso</label><select id="nrxr"><option value="longo">Longo</option><option value="curto">Curto</option><option value="pleno">Pleno</option><option value="nunca">Não volta</option></select></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="nrxok">Criar</button></div>`});
  document.getElementById('nrxok').addEventListener('click',()=>{const n=document.getElementById('nrxn').value.trim();if(!n){toast('Dê um nome ao recurso');return}c.rx.push({n,max:nn(document.getElementById('nrxm').value)||1,rec:document.getElementById('nrxr').value});save();nPkClose();nRender()});return}
 if(a==='rxdel'){const i=+d.i,ru={};c.rx.splice(i,1);
  // os recursos que vinham depois mudam de lugar, e os usos gastos vão junto
  Object.keys(c.ru).forEach(k=>{const m=/^x(\d+)$/.exec(k),j=m?+m[1]:-1;if(j!==i)ru[j>i?'x'+(j-1):k]=c.ru[k]});c.ru=ru;save();nRender();return}
 if(a==='furia'){if(!c.furia&&R.pes){toast('Com armadura pesada a Fúria não funciona');return}if(!c.furia){const r=R.res.find(x=>x.k==='furia');if(r&&r.max<99&&!left(c,'furia',r.max)){toast('Sem usos de Fúria');return}if(r&&r.max<99)c.ru.furia=nn(c.ru.furia)+1}c.furia=!c.furia;save();nRender();toast(c.furia?'Em Fúria! +'+R.fd+' no dano':'Fúria encerrada');return}
 if(a==='dmg'){nDmg(d.n,d.e);return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const A=nAtq(c,R,w);
  if(window.fcAtk)nVat('a',nt=>{const m=typeof fcAdvGet==='function'?fcAdvGet():'n';fcAtk({t:w.n||'Ataque',n:1,b:A.b,mg:A.mg,cm:'mult',mu:A.mu,all:1,dmg:A.dano,dmgc:A.danoc,dt:'Dano'+(w.ty?' ('+w.ty+')':''),dnote:A.obs.join(' · '),note:nt?(m==='v'?'Com vantagem: ':m==='d'?'Com desvantagem: ':'')+nt:'',sys:'rn'})},{a:{v:A.vat,d:A.dv}});
  else toast((w.n||'Ataque')+' '+sg(A.b));
  // efeitos que valem só para o próximo ataque desligam se entraram nesta conta
  const P=R.fx.tg.filter(t=>t.prox&&t.on).filter(t=>{const o=c.lig[t.k];c.lig[t.k]=0;const B=nAtq(c,nCalc(c),w);if(B.dano!==A.dano||B.b!==A.b||B.src.length!==A.src.length)return true;c.lig[t.k]=o;return false});
  if(P.length){save();nRender()}return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();nRender();return}
 if(a==='wnew'){c.wp.push({id:nUid(),n:'Ataque',dn:'1d6',ty:'',cr:'x2',at:'for',p:true,o:0});save();nRender();return}
 if(a==='wadd'){nPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1],r:w[2]+' · '+w[3],t:(w[4]?'Maestria: '+w[4]+'. ':'')+(w[5]||'')})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;const dn=dnOf(w[2]);const dis=/distância|fogo/i.test(w[1]),fin=/Acuidade/i.test(w[5]);c.wp.push({id:nUid(),n:w[0],dn:w[2].split('/')[0].trim().replace(/\s*[a-zíáéóú]+$/i,''),di:dis,ty:TYN[dn.t]||dn.t||'',cr:w[3].replace(/^[a-z]\s+/,''),at:fin?(R.m.des>=R.m.for?'des':'for'):dis?'des':'for',p:true,o:0,pr:w[5],ms:w[4],bs:w[0],im:/imprópria/i.test(w[5])?1:0});save();nPkClose();nRender();toast(w[0]+' adicionada')}});return}
 if(a==='condadd'){nPk({t:'Condições',items:D().cond.map(n=>({k:n,n,dis:c.cond.includes(n)?'Já tem':''})),on:k=>{if(!c.cond.includes(k))c.cond.push(k);save();nPkClose();nRender()}});return}
 if(a==='cdl'){c.cond.splice(+d.i,1);save();nRender();return}
 if(a==='pulso'){c.pulso=c.pulso===d.k?'':d.k;c.pr=0;save();nRender();return}
 if(a==='pul'||a==='pulr'){const x=nDmg('Dado de Pulso',R.pd[1]);if(a==='pulr'&&x!=null){c.pr=x;save();nRender()}return}
 if(a==='saf'){if(c.pr>0){c.pr--;save();nRender();toast('1 ponto de Pulso gasto ('+sg(R.pb)+' no dano ou +1 na rolagem)')}return}
 if(a==='runpk'){const i=+d.i;const mine=c.runas.map(r=>r.n);const P=(D().pulso.find(p=>p[0]===c.pulso)||[])[1];nPk({t:'Escolher Runa',cats:['Esmeralda','Rubi','Diamante','Ametista','Safira'],note:'Runas do seu Pulso'+(P?' ('+P+')':'')+' ganham Sinergia. Runas de nível 8 e 15 pedem esse nível de personagem.',items:D().run.map(X=>({k:X[0],n:X[0],c:X[2],cs:X[2],r:X[1]?'nível '+X[1]:'',html:`<p>${esc(X[5])}</p><p><b>Sinergia:</b> ${esc(X[3])}</p><p><b>Maestria:</b> ${esc(X[4])} ou +1 uso.</p>`,dis:mine.includes(X[0])&&c.runas[i].n!==X[0]?'Já tem':X[1]>R.nv?'Nível '+X[1]:''})),on:k=>{while(c.runas.length<=i)c.runas.push({n:'',m:['','']});if(c.runas[i].n!==k)c.runas[i]={n:k,m:['','']};delete c.ru['run'+i];nRunOff(c,R,i);save();nPkClose();nRender()}});return}
 if(a==='rundel'){const i=+d.i,r=c.runas[i];if(!r||!r.n)return;const n=r.n;c.runas[i]={n:'',m:['','']};delete c.ru['run'+i];nRunOff(c,R,i);save();nRender();toast('Runa '+n+' removida');return}
 if(a==='runuse'){const I=R.ru[+d.i];if(!I||!I.X)return;const k='run'+I.i,T=R.fx.tg.find(t=>t.uso===k&&!t.on),rs=()=>{const l=left(c,k,I.max);return l+' uso'+(l===1?' restante':'s restantes')};
  if(T){const g=nLiga(c,R,T);if(g==null)return;save();nRender();toast(I.X[0]+' ativada e somando na ficha · '+rs());return}
  if(!left(c,k,I.max)){const S=R.res.find(x=>x.k==='selo');if(!S||!left(c,'selo',S.max)||I.X[0]==='Selo da Lua Minguante'){toast('Sem usos');return}c.ru.selo=nn(c.ru.selo)+1}else c.ru[k]=nn(c.ru[k])+1;
  if(I.rl){nRunRl(c,R,I,rs());save();nRender();return}
  save();nRender();toast(I.X[0]+' ativada · '+rs()+(I.sv?' · CD '+I.cd:''));return}
 if(a==='runrl'){const I=R.ru[+d.i];if(I&&I.rl)nRunRl(c,R,I,'');return}
 if(a==='spdel'){c.sp=c.sp.filter(n=>n!==d.n);delete c.spc[d.n];save();nRender();return}
 if(a==='spadd'){const mine=new Set(c.cls.map(x=>x.id));const NM={};D().cls.forEach(k=>NM[k.id]=k.n);
  nPk({t:'Aprender feitiço',cats:['Truque','1º','2º','3º','4º','5º','6º','7º','8º','9º'],note:(R.msp?'Você conjura até o '+ord(R.msp)+' nível. ':'')+'Feitiços com a sua classe aparecem primeiro. O Arcanista usa as listas de Mistérios.',
   items:D().spl.slice().sort((x,y)=>(y.cl.some(k=>mine.has(k))-x.cl.some(k=>mine.has(k)))||x.lv-y.lv||x.n.localeCompare(y.n)).map(s=>({k:s.n,n:s.n,c:s.lv?ord(s.lv):'Truque',r:[s.my.join(', '),s.cl.map(k=>NM[k]).join(', ')].filter(Boolean).join(' · '),html:`<p>${s.or.length?'Origens: '+esc(s.or.join(', '))+'. ':''}</p><p>${lnk('magia/feiticos/'+slug(s.n)+'/index.html','Descrição completa')}</p>`,dis:c.sp.includes(s.n)?'Já tem':''})),
   on:(k,b)=>{if(!c.sp.includes(k))c.sp.push(k);save();b.disabled=true;b.textContent='Aprendido';const it=NPK.items.find(x=>x.k===k);if(it)it.dis='Já tem';toast('Feitiço aprendido')}});return}
 if(a==='cast'){const s=D().SP[d.n];if(!s)return;const l=+d.l,K=nSpc(c,R,d.n),aj=spAj(c,R,s,K),cd=K?' · CD '+(K.cd+aj.cd):'',pv=spPv(K,l),useKi=K?K.res==='Ki':!R.manaMax&&R.kiMax,cost=spCusto(c,R,s,K,useKi,l);
  // em Fúria só as Cicatrizes Rúnicas conjuram: truques no 3º nível, e magias de 1º, 2º e 3º nível no 8º, 13º e 19º
  if(c.furia){const x=K&&K.id==='bru'?lvSub(c,'Anima das Cicatrizes Rúnicas'):0;if(x<3||l>nx(x,8,13,19)){toast(x<3?'Em Fúria você não pode conjurar':'Em Fúria, por enquanto, você conjura '+(nx(x,8,13,19)?'magias até o '+ord(nx(x,8,13,19))+' nível':'só truques'));return}}
  if(cost){if(useKi){if(R.ki<cost){toast('Ki insuficiente');return}setR(c,R,'ki',R.ki-cost)}else{if(R.mana<cost){toast('Mana insuficiente');return}setR(c,R,'mana',R.mana-cost)}}
  if(pv)setR(c,R,'pv',R.pv-pv);
  // bônus de CD que valem para uma magia só
  if(K&&K.id==='arc')R.fx.tg.filter(t=>(t.k==='fcor'||t.k==='ffam')&&t.on).forEach(t=>nDesl(c,t));
  save();nRender();const g=[cost?'−'+cost+(useKi?' Ki':' Mana'):'',pv?'−'+pv+' PV':''].filter(Boolean).join(' e ');
  toast(s.n+(l?(l>s.lv?' no '+ord(l)+' nível':'')+(g?': '+g:''):': truque lançado'+(g?', '+g:''))+cd+(pv&&R.pv-pv<=0?' · 0 PV: você cai':''));return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();nRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();nRender();return}
}
document.addEventListener('click',nClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='rn')return;if(e.key==='Escape'&&NPK){nPkClose();if(nc)nRender()}});
document.addEventListener('input',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='rn')return;
 if(t.id==='rnq'){NL.q=t.value;const y=t.selectionStart;nRender();const q=document.getElementById('rnq');if(q){q.focus();try{q.setSelectionRange(y,y)}catch(x){}}return}
 const p=t.dataset&&t.dataset.rnk;if(!p||!nc)return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.rnn)v=v===''?0:n0(v);nSet(nc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='rn')return;
 const p=t.dataset&&t.dataset.rnk;if(!p||!nc)return;
 if(t.type==='checkbox'){nSet(nc,p,!!t.checked);save();nRender();return}
 if(p.startsWith('spc.')){nc.spc[p.slice(4)]=t.value;save();nRender();return}
 if(t.tagName==='SELECT'){nSet(nc,p,t.value);if(/^cls\.\d+\.id$/.test(p))nc.cls[+p.split('.')[1]].sub='';if(p==='org')nc.orv='';if(p==='pas')nc.au.pc=[];if(p==='reg'){nc.au.rl='';nc.au.rk=''}save();nRender();return}
 if(t.dataset.rnn||t.dataset.kg){save();nRender()}});
window.rnSum=c=>{c=nFix(c);let R=null;try{if(ND)R=nCalc(c)}catch(e){}const k=c._c||{};const hM=R?R.pvMax:k.pvMax||0;const mM=R?(R.manaMax||R.kiMax):(k.manaMax||k.kiMax||0);
 const hp=c.r.pv==null?hM:n0(c.r.pv),mp=R?(R.manaMax?R.mana:R.ki):(c.r.mana==null?mM:n0(c.r.mana));
 return {sis:'rn',n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[hp,hM,c.r.tpv||0],pm:[mp,mM,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Prof',sg(R?R.pb:k.pb||2)],['CD runa',String(R?R.rcd:k.rcd||10)],['Perc',String(R?R.pp:k.pp||10)]]}};
window.rnRefresh=()=>{if(nc)nRender()};
window.rnPC={id:'rn',key:'fc_pcdock_rn',on:()=>typeof SYS!=='undefined'&&SYS==='rn'&&!!nc&&!NL.solo&&!!ND,tabs:()=>NTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>nc?nBody(k,nc,nCalc(nc)):''};
window.rnHome=rnHome;window.rnBack=rnBack;window.rnSheetOpen=()=>!!nc||NL.solo;window.rnReset=()=>{nc=null;NL.solo=false;nPkClose();document.documentElement.classList.remove('rn');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.rnCur=()=>nc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).rn={cur:()=>typeof SYS!=='undefined'&&SYS==='rn'?nc:null,lv:c=>(c.cls||[]).reduce((s,x)=>s+n0(x.nv),0),render:()=>nRender(),atr:()=>AK.map(k=>[k,AN[k]]),
 mk:h=>({n:h.n,dn:h.dano||'1d6',ty:h.tdano||'',cr:String(h.cr||'x2').trim().replace(/^(\d+)$/,'$1 x2').replace('/',' '),pr:h.pr||'',at:h.at||(h.w==='dist'?'des':'for'),p:h.prof!=='0',o:n0(h.batk),dmo:n0(h.bdan),di:h.w==='dist'?1:0}),
 row:h=>h.pt==='escudo'?[h.n,n0(h.def)]:[h.n,{leve:'Leve',media:'Média',pesada:'Pesada'}[h.pt]||'Leve',n0(h.def),{media:2,pesada:0}[h.pt]??99,nn(h.rd)||'',nn(h.fmin),h.dfu==='1'?1:0]};
window.rnView=(cp,keep)=>{nc=nFix(cp);if(!keep)NT='geral';NARM='';NL.solo=false;nRender()};
window.RNDBG={get c(){return nc},calc:c=>nCalc(c||nc),fix:nFix,load:nLoad,get D(){return ND}};
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.rnHud=c=>{if(!ND)return null;const R=nCalc(c),ok=()=>{save();nRender()},b=(l,k,v,m,t,p,r=p.slice(2))=>({l,k,v,m,t,set:n=>{setR(c,R,r,n);ok()},sm:n=>{ficMx(n,()=>nCalc(c)[r+'Max'],c.x,r);ok()},tp:r==='pv'&&(n=>{c.r.tpv=n;ok()}),dn:n=>`data-rnx="st" data-p="${p}" data-d="-${n}"`,up:n=>`data-rnx="st" data-p="${p}" data-d="${n}"`});
 return {al:R.pv>0?'':c.ds.f>=3?'Morto':c.ds.s>=3?'Estabilizado':'Caído',at:AK.map(a=>[AB[a],sg(R.m[a]),R.a[a],AN[a],nRoll(R.m[a]-R.ex,'Teste de '+AN[a],a)]),
 rs:[b('Vida','pv',R.pv,R.pvMax,c.r.tpv,'r.pv')].concat(R.manaMax?[b('Mana','pm',R.mana,R.manaMax,0,'r.mana')]:[],R.kiMax?[b('Ki','pe',R.ki,R.kiMax,0,'r.ki')]:[]),
 st:[['CA',R.ca],['Iniciativa',sg(R.ini),nRoll(R.ini,'Iniciativa','ini|des')],['Desl.',String(R.desl).replace('.',',')+' pés'],['Profic.',sg(R.pb)],['Perc. pass.',R.pp],['CD runas',R.rcd]]}};
})();
// ===== Runarcana (fim) =====
;FCM.ok('rn');
