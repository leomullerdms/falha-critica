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
  if(!b){const r=await fetch('rn.dat'+(window.RN_V?'?v='+window.RN_V:''));if(!r.ok)throw new Error('Não deu para baixar as regras. Confira a internet.');b=(await r.text()).trim()}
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
const nNovo=()=>({id:nUid(),sis:'rn',v:1,nome:'',jogador:'',org:'hum',cls:[{id:'com',nv:1,sub:''}],a:{for:8,des:8,con:8,int:8,sab:8,car:8},ob:['',''],pulso:'',runas:[{n:'',m:['','']}]});
const nFix=c=>{c.sis='rn';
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
function nCalc(c){const R={},d=ND;
 R.nv=Math.min(20,tot(c));R.pb=2+Math.floor((R.nv-1)/4);
 R.ob={};AK.forEach(k=>R.ob[k]=0);if(c.ob[0])R.ob[c.ob[0]]+=2;if(c.ob[1]&&c.ob[1]!==c.ob[0])R.ob[c.ob[1]]+=1;
 R.a={};AK.forEach(k=>{R.a[k]=c.a[k]+R.ob[k]+c.ax[k]});R.m={};AK.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m;
 R.ex=c.exa;
 const C0=CLS(c.cls[0].id);R.C0=C0;
 const svs=C0?[...C0.sv,...(C0.svc&&C0.svc.includes(c.svc)?[c.svc]:[])]:[];if(lvOf(c,'mer')>=15)svs.push('sab');
 const AU=R.au=c.am==='auto'?nAuto(c,R):null;if(AU)AU.sv.forEach(k=>{if(!svs.includes(k))svs.push(k)});
 R.sv={};AK.forEach(k=>{const st=svs.includes(k),p=st||!!c.svx[k];R.sv[k]={p,st,b:M[k]+(p?R.pb:0)-R.ex}});
 R.sk={};SKL.forEach(([n,a])=>{const s=c.pk[n],A=AU&&AU.sk[n],ap=A?A.p:0,p=Math.max(s.p,ap);R.sk[n]={a,p,ap,src:A?A.src:[],b:M[a]+(p===2?2*R.pb:p===1?R.pb:0)+s.o-R.ex}});
 // PV: dado máximo no 1º nível, média nos seguintes
 let pv=0;R.dvs={};
 c.cls.forEach(x=>{const K=CLS(x.id);if(K)R.dvs[K.dv]=(R.dvs[K.dv]||0)+x.nv});
 // Dados de Vida gastos, separados por tipo de dado (fichas antigas só tinham o total: contam do maior para o menor)
 {const u=c.r.dvf&&typeof c.r.dvf==='object'?c.r.dvf:null,nw={};let q=c.r.dv,s=0;
  Object.keys(R.dvs).sort((x,y)=>y-x).forEach(f=>{const g=u?cl(nn(u[f]),0,R.dvs[f]):Math.min(q,R.dvs[f]);if(!u)q-=g;if(g)nw[f]=g;s+=g});c.r.dvf=nw;c.r.dv=s}
 R.hpL=hpL(c);R.hp=FCHP.calc(c,R.hpL);pv=R.hp.tot+M.con*R.hpL.length;
 if(AU&&AU.pvh)for(let i=1;i<=R.nv;i++)pv+=Math.floor((2+Math.floor((i-1)/4))/2);
 R.pvMax=Math.max(1,pv+c.x.pv);R.pv=c.r.pv==null?R.pvMax:cl(c.r.pv,0,R.pvMax);
 // CA e RD
 const A=d.arm.find(x=>x[0]===c.arm)||d.arm[0],S=d.esc.find(x=>x[0]===c.esc)||d.esc[0];R.A=A;R.S=S;
 let ca;if(A[0]==='Sem armadura'){ca=10+M.des;if(lvOf(c,'bru'))ca=Math.max(ca,10+M.des+M.con)}else ca=A[2]+(A[3]===99?M.des:A[3]?Math.min(A[3],M.des):0);
 R.pes=A[1]==='Pesada';
 R.ca=ca+S[1]+c.x.ca;R.rd=[A[4],c.x.rd?String(c.x.rd):''].filter(Boolean).join(' + ');
 R.forOk=!(A[5]&&R.a.for<A[5]);
 R.ini=M.des+c.x.ini-R.ex;
 let ds=30;const bod=lvOf(c,'bod');if(bod>=2&&A[0]==='Sem armadura'&&S[0]==='Sem escudo')ds+=10+5*[6,10,14,18].filter(l=>bod>=l).length;
 if(!R.forOk)ds-=10;R.desl=Math.max(0,ds+c.x.desl+(AU?AU.desl:0));
 R.pp=10+R.sk['Percepção'].b+R.ex+(AU?AU.pp:0);
 // runas
 R.half=Math.max(1,Math.floor(R.nv/2));R.rcd=8+R.pb+R.half;R.ratk=R.pb+R.half-R.ex;
 R.pd=d.pd[R.pb]||d.pd[2];
 R.nRun=RUNLV.filter(l=>R.nv>=l).length;R.nMs=MSLV.filter(l=>R.nv>=l).length;
 R.msUsed=c.runas.slice(0,R.nRun).reduce((s,r)=>s+r.m.filter(Boolean).length,0);
 R.ru=c.runas.slice(0,R.nRun).map((r,i)=>{const X=d.RU[r.n];const max=Math.max(1,Math.floor(R.pb/2))+r.m.filter(m=>m==='uso').length;return {i,n:r.n,X,max,syn:!!(X&&c.pulso&&X[2].includes((d.pulso.find(p=>p[0]===c.pulso)||[])[1]||'?'))}});
 // magia
 R.cast=[];R.manaMax=0;R.kiMax=0;R.msp=0;
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;
  if(K.mana){R.manaMax+=at(K.mana,x.nv);R.msp=Math.max(R.msp,at(K.msp,x.nv))}
  if(K.ki){R.kiMax+=at(K.ki,x.nv);R.msp=Math.max(R.msp,at(K.msp,x.nv))}
  if(K.cast)R.cast.push({id:K.id,n:K.n,ab:K.cast,cd:8+R.pb+M[K.cast]+c.x.cd-R.ex,at:R.pb+M[K.cast]+c.x.atq-R.ex,tr:at(K.tr,x.nv),kn:K.kn?at(K.kn,x.nv):0,prep:K.prep===1?Math.max(1,M[K.cast]+x.nv):K.prep===2?Math.max(1,M[K.cast]+Math.floor(x.nv/2)):0,res:K.ki?'Ki':'Mana',msp:at(K.msp,x.nv),lon:K.ki?0:Math.max(0,Math.max(1,Math.floor(x.nv/2))+M[K.cast])});
  const sm=SUBMAG[x.sub];if(sm&&!K.cast){const ms=at(SUBTAB.msp,x.nv);R.manaMax+=at(SUBTAB.mana,x.nv);R.msp=Math.max(R.msp,ms);
   R.cast.push({id:K.id,n:x.sub.replace(/^\S+ d[aeo]s? /,''),ab:sm,cd:8+R.pb+M[sm]+c.x.cd-R.ex,at:R.pb+M[sm]+c.x.atq-R.ex,tr:at(SUBTAB.tr,x.nv),kn:at(SUBTAB.kn,x.nv),prep:0,res:'Mana',msp:ms,lon:ms?Math.max(0,M[sm]):0})}});
 R.manaMax+=c.x.mana;R.manaL=R.cast.reduce((s,k)=>s+k.lon,0);
 // recursos de classe
 R.res=[];let x;
 const bodK=lvOf(c,'bod');if(bodK)R.kiMax+=at(CLS('bod').res[0][2],bodK);
 R.kiMax+=c.x.ki;if(AU){if(AU.ki.af)R.kiMax+=Math.floor(R.nv/5);if(AU.ki.fl)R.kiMax+=lvOf(c,'bod');if(AU.ki.cu)R.kiMax+=R.kiMax>0?1:2}
 R.mana=c.r.mana==null?R.manaMax:cl(c.r.mana,0,R.manaMax);R.ki=c.r.ki==null?R.kiMax:cl(c.r.ki,0,R.kiMax);
 if((x=lvOf(c,'com'))){R.res.push({k:'folego',n:'Retomar o Fôlego',max:1,rec:'longo',sub:'1d10 + '+(M.con+x)+' PV',roll:'1d10+'+(M.con+x),heal:1});R.res.push(x>=2&&{k:'surto',n:'Surto de Ação',max:x>=17?3:x>=10?2:1,rec:'longo'});if(x>=9)R.res.push({k:'indo',n:'Indomável',max:x>=17?3:x>=13?2:1,rec:'pleno'})}
 if((x=lvOf(c,'arc'))>=2)R.res.push({k:'arcana',n:'Pontos de Arcana',max:x,rec:'longo',sub:'Metamagia'});
 if((x=lvOf(c,'ati'))>=2)R.res.push({k:'brav',n:'Bravura',max:at(CLS('ati').res[0][2],x),rec:'curto',sub:'Bravata e Ardis'});
 if((x=lvOf(c,'bru'))){const K=CLS('bru');R.fd=at(K.fd,x);R.res.push({k:'furia',n:'Fúria',max:at(K.fu,x),rec:'pleno',sub:'+'+R.fd+' de dano'})}
 if((x=lvOf(c,'mer')))R.furt=Math.ceil(x/2)+'d6';
 if((x=lvOf(c,'bod'))){const K=CLS('bod');R.marc=at(K.ma,x);R.vel=at(K.vel,x)}
 R.res=R.res.filter(Boolean);
 c.rx.forEach((r,i)=>R.res.push({k:'x'+i,n:r.n||'Recurso',max:nn(r.max),rec:r.rec||'longo',own:i}));
 R.atks=1+(lvOf(c,'com')>=18?3:lvOf(c,'com')>=11?2:(lvOf(c,'com')>=5||lvOf(c,'ati')>=5||lvOf(c,'bru')>=5||lvOf(c,'bod')>=5)?1:0);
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
const nRoll=(b,n)=>`data-rnx="roll" data-b="${b}" data-n="${esc(n)}"`;
const nTheme=on=>{const L=document.documentElement.classList;L.toggle('rn',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','fu')}};
const nTxt=t=>{let h='';String(t||'').split('\n').forEach(l=>{if(!l.trim())return;if(l.startsWith('■ ')){h+=`<h5 class="zh5">${esc(l.slice(2))}</h5>`;return}if(l.startsWith('• ')){h+=`<p class="zli">• ${esc(l.slice(2))}</p>`;return}h+=`<p>${esc(l)}</p>`});return h};
const nDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}${o.da||''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||nTxt(t)}</div>${o.foot||''}</details>`;
const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo as regras…')}</p></div>`;
const NOTA=`<p class="zsrd">Runarcana é um RPG gratuito feito por fãs, de Arddhu e colaboradores (<a href="https://runarcana.org" target="_blank" rel="noopener">runarcana.org</a>), criado sob a política “Legal Jibber Jabber” da Riot Games usando material da Riot Games. A Riot Games não endossa nem patrocina este projeto. Os textos desta ficha são resumos com palavras próprias; a wiki do Runarcana tem as regras completas.</p>`;
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
const pips=(k,left,max,lb)=>max<=8?Array.from({length:max},(_,i)=>`<button type="button" class="zpip${i<left?' on':''}" data-rnx="ru" data-k="${k}" data-v="${i}" aria-label="${esc(lb)} ${i+1}"></button>`).join(''):`<div class="st clst"><button type="button" data-rnx="rus" data-k="${k}" data-d="1" aria-label="Gastar"${left<=0?' disabled':''}>−</button><input value="${left}/${max}" readonly inputmode="none" aria-label="Restante"><button type="button" data-rnx="rus" data-k="${k}" data-d="-1" aria-label="Recuperar"${left>=max?' disabled':''}>+</button></div>`;
const left=(c,k,max)=>Math.max(0,max-nn(c.ru[k]));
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
  ${O?`<p class="ytip">${esc(O.n)}: ${O.her} ponto${O.her===1?'':'s'} de Herança de Origem (+1 nos níveis 5, 9, 13 e 17)${O.nt?'. '+esc(O.nt):''}.${c.am==='auto'?' Escolha as Heranças e as perícias na aba <b>Perícias</b>.':''} ${lnk('personagens/origens/'+O.sl+'/index.html','Origem completa')}</p>`:''}
  <label style="margin-top:8px">Classe e nível</label>${clsRows}
  ${R.nv<20?`<button type="button" class="btn" data-rnx="cadd" style="margin-top:6px">+ Multiclasse</button>`:''}
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>Proficiência ${sg(R.pb)}</small></div><div class="g2" style="flex:1;margin-left:12px">${nIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo</label><input value="${R.xpNext==null?'Máximo':R.xpNext.toLocaleString('pt-BR')+' XP'}" readonly tabindex="-1"></div></div></div>`);
 h+=nBox('Atributos',`${window.slimSw?slimSw(c.semlim,'data-rnx="slim"'):''}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${nRoll(R.m[k]-R.ex,'Teste de '+AN[k])} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]} ${R.a[k]}</b>${nStep('a.'+k,c.a[k],{dn:c.a[k]<=1,up:c.a[k]>=(c.semlim?99:30),lb:AN[k]})}${R.ob[k]||c.ax[k]?`<small class="zrb">${[R.ob[k]?'+'+R.ob[k]+' origem':'',c.ax[k]?sg(c.ax[k])+' aprimor.':''].filter(Boolean).join(' · ')}</small>`:''}<button type="button" class="ysv${R.sv[k].p?' on':''}" ${nRoll(R.sv[k].b,'Salvaguarda de '+AN[k])}>Salvag. ${sg(R.sv[k].b)}</button></div>`).join('')}</div>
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
  AK.filter(a=>SKL.some(s=>s[1]===a)).map(a=>`<div class="ypg"><div class="ypgh">${AN[a]}</div>${SKL.filter(s=>s[1]===a).map(([n])=>{const s=R.sk[n];const lk=v=>s.ap>=v?' au" disabled title="Vem de: '+esc(s.src.join(', ')):'';return `<div class="ysk"><button type="button" class="ysv2" ${nRoll(s.b,n)}>${sg(s.b)}</button><span class="ysn"><b>${n}</b>${s.src.length?`<small class="zsrc">${esc([...new Set(s.src)].join(' · '))}</small>`:''}</span><span class="ytg"><button type="button" class="ftg${s.p===1?' on':''}${lk(1)}" data-rnx="prof" data-n="${esc(n)}" data-v="1" aria-pressed="${s.p===1}" aria-label="Proficiente em ${n}">P</button><button type="button" class="ftg${s.p===2?' on':''}${lk(2)}" data-rnx="prof" data-n="${esc(n)}" data-v="2" aria-pressed="${s.p===2}" aria-label="Especialista em ${n}">E</button></span><input class="yso" data-rnk="pk.${esc(n)}.o" data-rnn="1" type="number" inputmode="numeric" value="${c.pk[n].o||''}" placeholder="+0" aria-label="Outros bônus em ${n}"></div>`}).join('')}</div>`).join(''));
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
// b = bônus de ataque; dn = dados; mb = bônus fixo de dano; ex = dados a mais; src = de onde vem o que a ficha somou
function nAtq(c,R,w){const at=AK.includes(w.at)?w.at:'for',cr=crOf(w.cr),A={at,di:nDist(w),dn:String(w.dn||'').trim(),mb:R.m[at]+n0(w.dmo),b:R.m[at]+(w.p?R.pb:0)+n0(w.o)-R.ex,mg:cr.mg,mu:cr.mu,ex:[],src:[]};
 if(c.furia&&R.fd&&at==='for'&&!A.di&&!R.pes){A.ex.push(R.fd);A.src.push('Fúria +'+R.fd)}
 A.dano=A.dn?A.dn+(A.mb?(A.mb>0?'+':'')+A.mb:'')+A.ex.map(x=>'+'+x).join(''):'';
 return A}
function nCom(c,R){let h='';
 const wrow=(w,i)=>{const A=nAtq(c,R,w),at=A.at;
  return `<div class="ywp"><div class="ywh"><input data-rnk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-rnx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-rnx="atk" data-i="${i}">Atacar ${sg(A.b)}</button><span class="ywd">${esc(A.dn||'—')}${A.dn&&A.mb?' '+sg(A.mb):''}${A.ex.map(x=>' + '+esc(x)).join('')} <small>${esc(w.ty||'')} · crítico ${A.mg<20?A.mg+'–20 ':''}×${A.mu}${A.src.length?' · já soma: '+esc(A.src.join(', ')):''}</small></span></div>
  <div class="g4"><div><label>Atributo</label>${nSel('wp.'+i+'.at',at,AK.map(k=>[k,AB[k]]),'Atributo')}</div><div><label>Dano</label><input data-rnk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>Crítico</label><input data-rnk="wp.${i}.cr" value="${esc(w.cr||'x2')}" aria-label="Crítico" placeholder="19 x3"></div><div><label>Bônus</label><input data-rnk="wp.${i}.o" data-rnn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div></div>
  <div class="g2"><div class="ywp-p">${nChk('wp.'+i+'.p',!!w.p,'Proficiente')}</div><div class="ywp-p">${nChk('wp.'+i+'.di',A.di,'À distância')}</div></div>
  ${w.pr||w.ms?`<div class="mut ywpr">${esc(w.pr||'')}${w.ms?`${w.pr?' · ':''}Maestria: <b>${esc(w.ms)}</b>`:''}</div>`:''}</div>`};
 const pip=r=>{const l=left(c,r.k,r.max);if(r.max>=99)return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}ilimitado</small></div></div>`;
  return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}${r.rec==='nunca'?'não volta nos descansos':'volta no descanso '+r.rec}</small></div><div class="zresr">${r.roll?`<button type="button" class="btn r" data-rnx="ruse" data-k="${r.k}"${l?'':' disabled'}>Usar</button>`:''}${pips(r.k,l,r.max,r.n)}${r.own!=null?`<button type="button" class="fsx" data-rnx="rxdel" data-i="${r.own}" aria-label="Apagar recurso">✕</button>`:''}</div></div>`};
 h+=nBox('Recursos',`<div class="rres"><div><label>Pontos de Vida <b>máx ${R.pvMax}</b></label>${nStep('r.pv',R.pv,{dn:R.pv<=0,up:R.pv>=R.pvMax,lb:'Pontos de Vida'})}${bar(R.pv,R.pvMax,'pv')}<div class="ftmp"><span>Temporários</span>${nStep('tpv',c.r.tpv,{dn:c.r.tpv<=0,lb:'PV temporários'})}</div></div>
  ${R.manaMax?`<div><label>Mana <b>máx ${R.manaMax}</b></label>${nStep('r.mana',R.mana,{dn:R.mana<=0,up:R.mana>=R.manaMax,lb:'Mana'})}${bar(R.mana,R.manaMax,'pm')}<small class="mut">Volta toda no descanso pleno${R.manaL?' e +'+R.manaL+' no longo':''}</small></div>`:''}
  ${R.kiMax?`<div><label>Ki <b>máx ${R.kiMax}</b></label>${nStep('r.ki',R.ki,{dn:R.ki<=0,up:R.ki>=R.kiMax,lb:'Ki'})}${bar(R.ki,R.kiMax,'pe')}<small class="mut">Volta no descanso longo</small></div>`:''}
  <div><label>Dados de Vida</label><div class="zdv">${Object.keys(R.dvs).map(f=>`<span>${R.dvs[f]}d${f}</span>`).join(' + ')}</div><small class="mut">${R.nv-c.r.dv} de ${R.nv} disponíveis${Object.keys(R.dvs).length>1?' ('+Object.keys(R.dvs).map(f=>(R.dvs[f]-nn(c.r.dvf[f]))+'d'+f).join(' + ')+')':''}</small>
  <div class="zds"><span>Contra a morte</span><div><small>Sucessos</small>${[1,2,3].map(i=>`<button type="button" class="zpip ok${c.ds.s>=i?' on':''}" data-rnx="ds" data-k="s" data-v="${i}" aria-label="Sucesso ${i}"></button>`).join('')}</div><div><small>Falhas</small>${[1,2,3].map(i=>`<button type="button" class="zpip bad${c.ds.f>=i?' on':''}" data-rnx="ds" data-k="f" data-v="${i}" aria-label="Falha ${i}"></button>`).join('')}</div><button type="button" class="btn" data-rnx="dsr">Rolar</button></div></div></div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="dano">Sofrer dano</button><button type="button" class="btn" data-rnx="cura">Curar</button><button type="button" class="btn" data-rnx="rdv">Gastar dado de vida</button></div>
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="dcurto">Descanso curto</button><button type="button" class="btn" data-rnx="dlongo">Descanso longo</button><button type="button" class="btn${c.lg>=2?' r':''}" data-rnx="dpleno">Descanso pleno</button></div>
  <p class="ytip">Descansos longos desde o último pleno: <b>${c.lg} de 2</b>. O pleno (o terceiro) devolve todos os PV, metade dos Dados de Vida, a Mana e os usos das Runas, e zera a Exaustão.${R.rd?' Sofrer dano já desconta a RD '+esc(R.rd)+' da armadura quando for físico.':''}</p>
  ${FCHP.box(c,R.hpL,'data-rnx',{con:R.m.con})}
  <details class="ytoc"><summary>Ajustes</summary><div class="g4">${nIn('PV extra','x.pv',c.x.pv,{n:1})}${nIn('Mana extra','x.mana',c.x.mana,{n:1})}${nIn('Ki extra','x.ki',c.x.ki,{n:1})}<div class="ywp-p">${nChk('insp',c.insp,'Inspiração')}</div></div></details>`);
 h+=nBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" ${nRoll(R.ini,'Iniciativa')}><small>Iniciativa</small><b>${sg(R.ini)}</b></button>
  <div><small>Deslocamento</small><b>${R.desl} pés</b></div>
  <div><small>Proficiência</small><b>${sg(R.pb)}</b></div>
  <div><small>Percepção passiva</small><b>${R.pp}</b></div>
  <div><small>CD das Runas</small><b>${R.rcd}</b></div>
  ${R.rd?`<div><small>Redução de dano</small><b>${esc(R.rd)}</b></div>`:''}${R.cast[0]?`<div><small>CD de magia</small><b>${R.cast[0].cd}</b></div>`:''}</div>
  <div class="yexa"><div><b>Exaustão ${c.exa}</b><small>${c.exa>10?'Morte: passou de 10':c.exa?'−'+R.ex+' em toda jogada de d20 e na CD de magias':'Sem exaustão'}</small></div>${nStep('exa',c.exa,{dn:c.exa<=0,up:c.exa>10,lb:'Exaustão'})}</div>`);
 h+=nBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${nSel('arm',c.arm,D().arm.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · CA '+a[2]+(a[3]===99?' + DES':a[3]?' + DES (máx. 2)':'')+(a[4]?' · RD '+a[4]:''):'')]),'Armadura')}</div></div>
  <div class="g2" style="margin-top:8px"><div><label>Escudo</label>${nSel('esc',c.esc,D().esc.map(s=>[s[0],s[0]+(s[1]?' (+'+s[1]+')':'')]),'Escudo')}</div>${nIn('Outros bônus na CA','x.ca',c.x.ca,{n:1})}</div>
  <div class="g2">${nIn('RD extra','x.rd',c.x.rd,{n:1})}<div></div></div>
  <p class="ytip">${R.A[0]==='Sem armadura'?'Sem armadura: 10 + DES'+(lvOf(c,'bru')?'; Bruto: 10 + DES + CON (a ficha usa a maior)':'')+'.':R.A[6]?'Esta armadura dá desvantagem em Furtividade.':''}${R.forOk?'':' Força abaixo do mínimo da armadura: −10 pés de deslocamento.'}${R.rd?' RD '+esc(R.rd)+': tira esse valor do dano físico recebido.':''}</p>`);
 h+=nBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-rnx="wadd">+ Arma da lista</button><button type="button" class="btn" data-rnx="wnew">+ Ataque livre</button></div>
  <p class="ytip">Corpo a corpo usa FOR; à distância e Acuidade podem usar DES. O crítico usa a margem e o multiplicador da arma (ex.: “19 x3”).${R.atks>1?' Você ataca '+R.atks+' vezes com a ação Atacar.':''}${R.furt?' Ataque Furtivo: '+R.furt+'.':''}</p>`+(R.furt?`<button type="button" class="btn" data-rnx="dmg" data-e="${R.furt}" data-n="Ataque Furtivo" style="margin-top:6px">Rolar Ataque Furtivo (${R.furt})</button>`:''));
 h+=nBox('Recursos de classe',(R.res.map(pip).join('')||'<p class="mut">Sem recursos de classe neste nível.</p>')+
  (R.fd?`<div class="zres"><div><b>Em Fúria</b><small>${R.pes?'Não funciona com armadura pesada':'+'+R.fd+' no dano corpo a corpo com FOR, vantagem em testes de FOR e resistência a dano físico'}</small></div><div class="zresr"><button type="button" class="btn${c.furia?' r':''}" data-rnx="furia">${c.furia?'Sair da Fúria':'Entrar em Fúria'}</button></div></div>`:'')+
  (R.marc?`<div class="zres"><div><b>Dado Marcial ${R.marc}</b><small>Vel ${R.vel}</small></div><div class="zresr"><button type="button" class="btn" data-rnx="dmg" data-e="${R.marc}+${R.m.des}" data-n="Golpe marcial">Rolar</button></div></div>`:'')+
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
  ${nIn(P&&P[0]==='esm'?'Tipos de dano reduzidos':P&&P[0]==='rub'?'Tipo de dano amplificado':P&&P[0]==='ame'?'Recurso recuperado (Vida, Mana ou Ki)':'Escolhas do Pulso','pe',c.pe,{ph:P&&P[0]==='esm'?'Ex.: cortante e ígneo':'Anote a sua escolha'})}
  <p class="ytip">Dado base ${R.pd[0]}, Pulso ${R.pd[1]} (proficiência ${sg(R.pb)}). CD = 8 + proficiência + metade do nível; ataque = proficiência + metade do nível. ${lnk('personagens/personalizacao/runas/pulsos-runicos/index.html','Pulsos completos')}</p>`);
 let rh='';
 for(let i=0;i<3;i++){const r=c.runas[i]||{n:'',m:['','']};const lock=i>=R.nRun;const X=d.RU[r.n];const I=R.ru[i];
  if(lock){rh+=`<div class="nrun lock"><b>${ord(RUNLV[i])} nível</b><small>Nova Runa ao chegar no ${ord(RUNLV[i])} nível.</small></div>`;continue}
  const k='run'+i,l=I?left(c,k,I.max):0;
  rh+=`<div class="nrun${X?' on':''}"><div class="ywh"><button type="button" class="btn${X?'':' r'}" data-rnx="runpk" data-i="${i}">${X?esc(X[0]):'Escolher Runa'}</button>${X?`<span class="nrp">${esc(X[2])}${I.syn?' · <b>Sinergia</b>':''}</span><button type="button" class="fsx" data-rnx="rundel" data-i="${i}" style="margin-left:auto" aria-label="Remover Runa" title="Remover Runa">✕</button>`:''}</div>
   ${X?`<p class="ytip">${esc(X[5])}</p><p class="ytip"><b>Sinergia:</b> ${esc(X[3])}</p>
   <div class="g2">${[0,1].map(j=>`<div><label>${j+1}ª Maestria</label>${nSel('runas.'+i+'.m.'+j,r.m[j],[['','— escolha —'],['ef',X[4]],['uso','+1 uso']],'Maestria')}</div>`).join('')}</div>
   <div class="zres"><div><b>Usos</b><small>${I.max} por descanso pleno</small></div><div class="zresr"><button type="button" class="btn r" data-rnx="runuse" data-i="${i}"${l?'':' disabled'}>Ativar</button>${pips(k,l,I.max,'Uso')}</div></div>
   ${lnk('personagens/personalizacao/runas/lista-de-runas/index.html','Texto completo da Runa')}`:''}</div>`}
 h+=nBox('Runas',`${rh}<p class="ytip">Maestrias: <b>${R.msUsed} de ${R.nMs}</b> escolhidas (níveis 3, 5, 10, 12, 17 e 19; cada Runa tem duas).${R.msUsed>R.nMs?' Você marcou Maestrias a mais.':''} Só uma Runa por rodada, salvo efeitos passivos ou duradouros.</p>`);
 return h}
// ---------- magias ----------
// classe de cada feitiço: a que a pessoa escolheu, ou a que tem o feitiço na lista (sem lista = Mistérios do Arcanista)
const nSpc=(c,R,n)=>{const L=R.cast;if(L.length<2)return L[0]||null;const s=D().SP[n];return L.find(k=>k.id===c.spc[n])||(s&&s.cl.length&&L.find(k=>s.cl.includes(k.id)))||L.find(k=>k.id==='arc')||L[0]};
function nMag(c,R){const d=D();
 if(!R.cast.length&&!c.sp.length)return nBox('Magias','<p class="mut">Nenhuma das suas classes conjura desde o 1º nível. Arcanista e Acólito usam Mana; o Xamã usa Ki. Algumas subclasses (Arqueiro Rúnico, Espião, Ravasz e Cicatrizes Rúnicas) também conjuram, a partir do 3º nível.</p><button type="button" class="btn" data-rnx="spadd">+ Feitiço mesmo assim</button>');
 let h=nBox('Conjuração',`<div class="ystat">${R.cast.map(k=>`<div><small>${esc(k.n)} · ${AB[k.ab]}</small><b>CD ${k.cd}</b></div><button type="button" ${nRoll(k.at,'Ataque mágico')}><small>Ataque mágico</small><b>${sg(k.at)}</b></button>`).join('')}<div><small>Nível máximo</small><b>${R.msp?ord(R.msp):'—'}</b></div></div>
  <div class="ykv">${R.manaMax?`<span><small>Mana</small><b>${R.mana}/${R.manaMax}</b></span>`:''}${R.kiMax&&lvOf(c,'xam')?`<span><small>Ki</small><b>${R.ki}/${R.kiMax}</b></span>`:''}${R.cast.map(k=>`<span><small>Truques (${esc(k.n)})</small><b>${k.tr}</b></span>${k.kn?`<span><small>Conhecidas</small><b>${k.kn}</b></span>`:''}${k.prep?`<span><small>Preparadas</small><b>${k.prep}</b></span>`:''}`).join('')}<span><small>Na ficha</small><b>${c.sp.length}</b></span></div>
  <p class="ytip">Custo em Mana por nível: 1º 2, 2º 3, 3º 5, 4º 6, 5º 7, 6º 9, 7º 12, 8º 16, 9º 21. Xamã paga 1 Ki por nível. Truques são de graça. Para lançar acima do nível, escolha o nível no botão.</p>
  <div class="g2">${nIn('Bônus na CD','x.cd',c.x.cd,{n:1})}${nIn('Bônus no ataque','x.atq',c.x.atq,{n:1})}</div>`);
 const card=s=>{const K=nSpc(c,R,s.n),useKi=K?K.res==='Ki':!R.manaMax&&R.kiMax,cost=lv=>useKi?lv:d.mana[lv];const lvls=s.lv?Array.from({length:Math.max(1,(R.msp||s.lv)-s.lv+1)},(_,i)=>s.lv+i):[0];
  return `<div class="ytc"><div class="ytch"><span class="ytg2">${s.lv?ord(s.lv):'Truque'}</span><b>${esc(s.n)}</b><button type="button" class="fsx" data-rnx="spdel" data-n="${esc(s.n)}" aria-label="Esquecer">✕</button></div>
  <div class="ytcm">${s.my.length?`<span><small>Mistério</small>${esc(s.my.join(', '))}</span>`:''}${K?`<span><small>CD</small>${K.cd}</span><span><small>Ataque</small>${sg(K.at)}</span>`:''}</div>
  ${R.cast.length>1?`<div style="margin:4px 0 6px">${nSel('spc.'+s.n,K.id,R.cast.map(k=>[k.id,'Conta como '+k.n+' ('+k.res+', CD '+k.cd+')']),'Classe de '+s.n)}</div>`:''}
  <div class="row ytcb">${s.lv?lvls.map(l=>`<button type="button" class="btn r zcb" data-rnx="cast" data-n="${esc(s.n)}" data-l="${l}"${(useKi?R.ki:R.mana)<cost(l)?' disabled':''}>${l>s.lv?ord(l)+' · ':''}${cost(l)} ${useKi?'Ki':'Mana'}</button>`).join(''):`<button type="button" class="btn r" data-rnx="cast" data-n="${esc(s.n)}" data-l="0">Lançar truque</button>`}</div>
  <p class="ytip">${lnk('magia/feiticos/'+slug(s.n)+'/index.html','Descrição completa')}</p></div>`};
 const L=c.sp.map(n=>d.SP[n]).filter(Boolean).sort((a,b)=>a.lv-b.lv||a.n.localeCompare(b.n));
 const lv=[...new Set(L.map(s=>s.lv))];
 lv.forEach(v=>{h+=nBox(v?'Feitiços de '+ord(v)+' nível':'Truques',L.filter(s=>s.lv===v).map(card).join(''))});
 const own=c.sp.filter(n=>!d.SP[n]);if(own.length)h+=nBox('Outros',own.map(n=>`<div class="zres"><div><b>${esc(n)}</b></div><div class="zresr"><button type="button" class="fsx" data-rnx="spdel" data-n="${esc(n)}">✕</button></div></div>`).join(''));
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-rnx="spadd">+ Aprender feitiço</button></div>`;
 return h}
// ---------- classe ----------
function nCls(c,R){let h='';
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
 h+=nBox('Equipamento',`${c.inv.map((x,i)=>`<div class="yinv"><input data-rnk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-rnk="inv.${i}.q" data-rnn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-rnx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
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
 if(a==='roll'){const r=nRnd(),bn=Math.round(+d.b)||0;if(window.fcRoll20){fcRoll20(d.n,r,bn);return}toast(d.n+': '+(r+bn));return}
 if(a==='st'){const p=d.p,dv=+d.d;
  if(p==='r.pv'||p==='r.mana'||p==='r.ki'){const k=p.slice(2);setR(c,R,k,R[k]+dv)}
  else if(p==='tpv')c.r.tpv=Math.max(0,c.r.tpv+dv);
  else if(p==='exa')c.exa=cl(c.exa+dv,0,11);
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
 if(a==='dano'){nAsk('Sofrer dano','Quanto de dano?',0,(v,fis)=>{const rd=fis?n0(String(R.A[4]).split('/')[0])+c.x.rd:0;let real=Math.max(0,v-rd);const tp=Math.min(c.r.tpv,real);c.r.tpv-=tp;real-=tp;setR(c,R,'pv',R.pv-real);save();nRender();toast('−'+real+' PV'+(tp?' (−'+tp+' temporários)':'')+(rd&&v?' · RD '+Math.min(v,rd):'')+(R.pv-real<=0?' · 0 PV: você cai':''))},{ok:'Aplicar',chk:R.A[4]||c.x.rd?'Dano físico (aplica a RD)':'',chkOn:true});return}
 if(a==='cura'){nAsk('Curar','Quantos PV?',0,v=>{setR(c,R,'pv',R.pv+v);if(R.pv+v>0)c.ds={s:0,f:0};save();nRender()},{ok:'Curar'});return}
 if(a==='hpm'||a==='hpr'||a==='hpa'||a==='hpx'){const k=FCHP.act(c,a,t,R.hpL,{rnd:nRnd,con:R.m.con,sys:'rn'});if(k&&k!=='wait'){save();nRender()}return}
 if(a==='rdv'){const L=Object.keys(R.dvs).map(Number).sort((x,y)=>y-x).map(f=>[f,R.dvs[f]-nn(c.r.dvf[f])]).filter(x=>x[1]>0);if(!L.length){toast('Sem Dados de Vida');return}
  nPk({t:'Gastar Dado de Vida',items:[],form:`<p class="ytip">No descanso curto dá para gastar 1 até o próximo descanso longo${c.r.dvc?', e você já gastou':''}. No descanso longo, quantos quiser.</p>${L.map(([f,l])=>`<div class="zres"><div><b>d${f}${R.m.con?' '+sg(R.m.con):''}</b><small>${l} disponíve${l===1?'l':'is'}</small></div><div class="zresr"><button type="button" class="btn" data-rnx="rdvg" data-f="${f}" data-q="c"${c.r.dvc?' disabled':''}>No curto</button><button type="button" class="btn r" data-rnx="rdvg" data-f="${f}">No longo</button></div></div>`).join('')}`});return}
 if(a==='rdvg'){const f=+d.f;if(!(R.dvs[f]-nn(c.r.dvf[f])>0)||(d.q==='c'&&c.r.dvc))return;nPkClose();const r=nRnd(f),v=Math.max(0,r+R.m.con);c.r.dvf[f]=nn(c.r.dvf[f])+1;c.r.dv++;if(d.q==='c')c.r.dvc=1;setR(c,R,'pv',R.pv+v);if(v)c.ds={s:0,f:0};save();nRender();if(window.fcRoll)fcRoll({t:'Dado de Vida',d:[{f,v:r}],b:R.m.con,tot:v,note:'+'+v+' PV',sys:'rn'});return}
 if(a==='dcurto'){restRes(c,R,['curto']);save();nRender();toast('Descanso curto: recursos de descanso curto de volta');return}
 if(a==='dlongo'){restRes(c,R,['curto','longo']);c.r.ki=null;const mg=Math.min(R.manaL,R.manaMax-R.mana);if(mg>0)setR(c,R,'mana',R.mana+mg);c.r.tpv=0;c.r.dvc=0;c.exa=Math.max(0,c.exa-Math.max(1,R.m.con));c.furia=false;c.lg=Math.min(2,c.lg+1);c.pr=0;save();nRender();toast('Descanso longo: '+[mg>0?'+'+mg+' de Mana':'',R.kiMax?'Ki':'','recursos'].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' e $1')+' de volta'+(c.pulso&&c.pulso!=='ame'?'. Role o Pulso na aba Runas.':''));return}
 if(a==='dpleno'){restRes(c,R,['curto','longo','pleno']);for(let i=0;i<3;i++)delete c.ru['run'+i];c.r.pv=null;c.r.mana=null;c.r.ki=null;{let q=Math.max(1,Math.floor(R.nv/2));Object.keys(c.r.dvf).sort((x,y)=>y-x).forEach(f=>{const g=Math.min(q,c.r.dvf[f]);c.r.dvf[f]-=g;c.r.dv-=g;q-=g})}c.r.dvc=0;c.r.tpv=0;c.exa=0;c.ds={s:0,f:0};c.furia=false;c.lg=0;c.pr=0;save();nRender();toast('Descanso pleno: PV, Mana, Ki e Runas de volta');return}
 if(a==='insp'){c.insp=!c.insp;save();nRender();return}
 if(a==='cadd'){if(R.nv>=20)return;const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1,sub:''});save();nRender();return}
 if(a==='cdel'){c.cls.splice(+d.i,1);save();nRender();return}
 if(a==='ru'){const r=R.res.find(x=>x.k===d.k)||{max:R.ru.reduce((m,x)=>'run'+x.i===d.k?x.max:m,0)};const v=+d.v,l=left(c,d.k,r.max);c.ru[d.k]=v<l?r.max-v:r.max-v-1;if(c.ru[d.k]<=0)delete c.ru[d.k];save();nRender();return}
 if(a==='rus'){const r=R.res.find(x=>x.k===d.k);if(!r)return;c.ru[d.k]=cl(nn(c.ru[d.k])+(+d.d),0,r.max);if(!c.ru[d.k])delete c.ru[d.k];save();nRender();return}
 if(a==='ruse'){const r=R.res.find(x=>x.k===d.k);if(!r||!left(c,r.k,r.max))return;c.ru[r.k]=nn(c.ru[r.k])+1;const v=nDmg(r.n,r.roll,{note:r.heal?'PV recuperados':''});if(r.heal&&v)setR(c,R,'pv',R.pv+v);save();nRender();return}
 if(a==='rxadd'){nPk({t:'Recurso próprio',items:[],form:`<div class="g2"><div><label>Nome</label><input id="nrxn" placeholder="Ex.: Flechas, Poção"></div><div><label>Usos</label><input id="nrxm" type="number" inputmode="numeric" value="3"></div></div><div><label>Volta no descanso</label><select id="nrxr"><option value="longo">Longo</option><option value="curto">Curto</option><option value="pleno">Pleno</option><option value="nunca">Não volta</option></select></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="nrxok">Criar</button></div>`});
  document.getElementById('nrxok').addEventListener('click',()=>{const n=document.getElementById('nrxn').value.trim();if(!n){toast('Dê um nome ao recurso');return}c.rx.push({n,max:nn(document.getElementById('nrxm').value)||1,rec:document.getElementById('nrxr').value});save();nPkClose();nRender()});return}
 if(a==='rxdel'){const i=+d.i,ru={};c.rx.splice(i,1);
  // os recursos que vinham depois mudam de lugar, e os usos gastos vão junto
  Object.keys(c.ru).forEach(k=>{const m=/^x(\d+)$/.exec(k),j=m?+m[1]:-1;if(j!==i)ru[j>i?'x'+(j-1):k]=c.ru[k]});c.ru=ru;save();nRender();return}
 if(a==='furia'){if(!c.furia&&R.pes){toast('Com armadura pesada a Fúria não funciona');return}if(!c.furia){const r=R.res.find(x=>x.k==='furia');if(r&&r.max<99&&!left(c,'furia',r.max)){toast('Sem usos de Fúria');return}if(r&&r.max<99)c.ru.furia=nn(c.ru.furia)+1}c.furia=!c.furia;save();nRender();toast(c.furia?'Em Fúria! +'+R.fd+' no dano':'Fúria encerrada');return}
 if(a==='dmg'){nDmg(d.n,d.e);return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const A=nAtq(c,R,w);
  if(window.fcAtk){fcAtk({t:w.n||'Ataque',n:1,b:A.b,mg:A.mg,cm:'mult',mu:A.mu,all:1,dmg:A.dano,dt:'Dano'+(w.ty?' ('+w.ty+')':''),sys:'rn'});return}toast((w.n||'Ataque')+' '+sg(A.b));return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();nRender();return}
 if(a==='wnew'){c.wp.push({id:nUid(),n:'Ataque',dn:'1d6',ty:'',cr:'x2',at:'for',p:true,o:0});save();nRender();return}
 if(a==='wadd'){nPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1],r:w[2]+' · '+w[3],t:(w[4]?'Maestria: '+w[4]+'. ':'')+(w[5]||'')})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;const dn=dnOf(w[2]);const dis=/distância|fogo/i.test(w[1]),fin=/Acuidade/i.test(w[5]);c.wp.push({id:nUid(),n:w[0],dn:w[2].split('/')[0].trim().replace(/\s*[a-zíáéóú]+$/i,''),di:dis,ty:TYN[dn.t]||dn.t||'',cr:w[3].replace(/^[a-z]\s+/,''),at:fin?(R.m.des>=R.m.for?'des':'for'):dis?'des':'for',p:true,o:0,pr:w[5],ms:w[4]});save();nPkClose();nRender();toast(w[0]+' adicionada')}});return}
 if(a==='condadd'){nPk({t:'Condições',items:D().cond.map(n=>({k:n,n,dis:c.cond.includes(n)?'Já tem':''})),on:k=>{if(!c.cond.includes(k))c.cond.push(k);save();nPkClose();nRender()}});return}
 if(a==='cdl'){c.cond.splice(+d.i,1);save();nRender();return}
 if(a==='pulso'){c.pulso=c.pulso===d.k?'':d.k;c.pr=0;save();nRender();return}
 if(a==='pul'||a==='pulr'){const x=nDmg('Dado de Pulso',R.pd[1]);if(a==='pulr'&&x!=null){c.pr=x;save();nRender()}return}
 if(a==='saf'){if(c.pr>0){c.pr--;save();nRender();toast('1 ponto de Pulso gasto ('+sg(R.pb)+' no dano ou +1 na rolagem)')}return}
 if(a==='runpk'){const i=+d.i;const mine=c.runas.map(r=>r.n);const P=(D().pulso.find(p=>p[0]===c.pulso)||[])[1];nPk({t:'Escolher Runa',cats:['Esmeralda','Rubi','Diamante','Ametista','Safira'],note:'Runas do seu Pulso'+(P?' ('+P+')':'')+' ganham Sinergia. Runas de nível 8 e 15 pedem esse nível de personagem.',items:D().run.map(X=>({k:X[0],n:X[0],c:X[2],cs:X[2],r:X[1]?'nível '+X[1]:'',html:`<p>${esc(X[5])}</p><p><b>Sinergia:</b> ${esc(X[3])}</p><p><b>Maestria:</b> ${esc(X[4])} ou +1 uso.</p>`,dis:mine.includes(X[0])&&c.runas[i].n!==X[0]?'Já tem':X[1]>R.nv?'Nível '+X[1]:''})),on:k=>{while(c.runas.length<=i)c.runas.push({n:'',m:['','']});if(c.runas[i].n!==k)c.runas[i]={n:k,m:['','']};delete c.ru['run'+i];save();nPkClose();nRender()}});return}
 if(a==='rundel'){const i=+d.i,r=c.runas[i];if(!r||!r.n)return;const n=r.n;c.runas[i]={n:'',m:['','']};delete c.ru['run'+i];save();nRender();toast('Runa '+n+' removida');return}
 if(a==='runuse'){const I=R.ru[+d.i];if(!I||!I.X)return;const k='run'+I.i;if(!left(c,k,I.max)){toast('Sem usos');return}c.ru[k]=nn(c.ru[k])+1;save();nRender();toast(I.X[0]+' ativada · '+left(c,k,I.max)+' uso'+(left(c,k,I.max)===1?'':'s')+' restante'+(left(c,k,I.max)===1?'':'s')+' · Dado de Pulso '+R.pd[1]);return}
 if(a==='spdel'){c.sp=c.sp.filter(n=>n!==d.n);delete c.spc[d.n];save();nRender();return}
 if(a==='spadd'){const mine=new Set(c.cls.map(x=>x.id));const NM={};D().cls.forEach(k=>NM[k.id]=k.n);
  nPk({t:'Aprender feitiço',cats:['Truque','1º','2º','3º','4º','5º','6º','7º','8º','9º'],note:(R.msp?'Você conjura até o '+ord(R.msp)+' nível. ':'')+'Feitiços com a sua classe aparecem primeiro. O Arcanista usa as listas de Mistérios.',
   items:D().spl.slice().sort((x,y)=>(y.cl.some(k=>mine.has(k))-x.cl.some(k=>mine.has(k)))||x.lv-y.lv||x.n.localeCompare(y.n)).map(s=>({k:s.n,n:s.n,c:s.lv?ord(s.lv):'Truque',r:[s.my.join(', '),s.cl.map(k=>NM[k]).join(', ')].filter(Boolean).join(' · '),html:`<p>${s.or.length?'Origens: '+esc(s.or.join(', '))+'. ':''}</p><p>${lnk('magia/feiticos/'+slug(s.n)+'/index.html','Descrição completa')}</p>`,dis:c.sp.includes(s.n)?'Já tem':''})),
   on:(k,b)=>{if(!c.sp.includes(k))c.sp.push(k);save();b.disabled=true;b.textContent='Aprendido';const it=NPK.items.find(x=>x.k===k);if(it)it.dis='Já tem';toast('Feitiço aprendido')}});return}
 if(a==='cast'){const s=D().SP[d.n];if(!s)return;const l=+d.l,K=nSpc(c,R,d.n);if(!l){toast(s.n+': truque lançado'+(K?' · CD '+K.cd:''));return}const useKi=K?K.res==='Ki':!R.manaMax&&R.kiMax;const cost=useKi?l:D().mana[l];
  if(useKi){if(R.ki<cost){toast('Ki insuficiente');return}setR(c,R,'ki',R.ki-cost)}else{if(R.mana<cost){toast('Mana insuficiente');return}setR(c,R,'mana',R.mana-cost)}
  save();nRender();toast(s.n+(l>s.lv?' no '+ord(l)+' nível':'')+': −'+cost+(useKi?' Ki':' Mana')+(K?' · CD '+K.cd:''));return}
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
 if(t.dataset.rnn){save();nRender()}});
window.rnSum=c=>{c=nFix(c);let R=null;try{if(ND)R=nCalc(c)}catch(e){}const k=c._c||{};const hM=R?R.pvMax:k.pvMax||0;const mM=R?(R.manaMax||R.kiMax):(k.manaMax||k.kiMax||0);
 const hp=c.r.pv==null?hM:n0(c.r.pv),mp=R?(R.manaMax?R.mana:R.ki):(c.r.mana==null?mM:n0(c.r.mana));
 return {sis:'rn',n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[hp,hM,c.r.tpv||0],pm:[mp,mM,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Prof',sg(R?R.pb:k.pb||2)],['CD runa',String(R?R.rcd:k.rcd||10)],['Perc',String(R?R.pp:k.pp||10)]]}};
window.rnRefresh=()=>{if(nc)nRender()};
window.rnPC={id:'rn',key:'fc_pcdock_rn',on:()=>typeof SYS!=='undefined'&&SYS==='rn'&&!!nc&&!NL.solo&&!!ND,tabs:()=>NTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>nc?nBody(k,nc,nCalc(nc)):''};
window.rnHome=rnHome;window.rnBack=rnBack;window.rnSheetOpen=()=>!!nc||NL.solo;window.rnReset=()=>{nc=null;NL.solo=false;nPkClose();document.documentElement.classList.remove('rn');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.rnCur=()=>nc;
window.rnView=(cp,keep)=>{nc=nFix(cp);if(!keep)NT='geral';NARM='';NL.solo=false;nRender()};
window.RNDBG={get c(){return nc},calc:c=>nCalc(c||nc),fix:nFix,load:nLoad,get D(){return ND}};
})();
// ===== Runarcana (fim) =====
;FCM.ok('rn');
