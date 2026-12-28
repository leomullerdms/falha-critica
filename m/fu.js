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
const PAIRS=[['dex','ins'],['dex','mig'],['dex','wlp'],['ins','mig'],['ins','wlp'],['mig','wlp'],['dex','dex'],['ins','ins'],['mig','mig'],['wlp','wlp']];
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
const CATS=['Arcana','Arco','Briga','Adaga','Arma de fogo','Mangual','Pesada','Lança','Espada','Arremesso'];
const TPS=['físico','ar','raio','sombrio','terra','fogo','gelo','luz','veneno'];
// nomes que passaram a seguir a edição brasileira: a ficha antiga troca sozinha
const RENS={'Golpe Sombrio':'Golpe das Sombras','Lampejo de Percepção':'Lampejo de Saber'},RENF={'Labareda':'Clarão'};
// ---------- ficha ----------
const uNovo=()=>({id:uUid(),sis:'fu',v:1,nome:'',jogador:'',a:{dex:8,ins:8,mig:8,wlp:8},cls:[{id:'mar',nv:3,sk:{}},{id:'gua',nv:2,sk:{}}],fp:3});
const uFix=c=>{c.sis='fu';if(window.fcAtq)fcAtq.load(c);
 ['nome','jogador','ident','tema','orig','notas','apar','pron','arcOn'].forEach(k=>{c[k]??=''});
 c.a??={};AK.forEach(k=>{c.a[k]=DIE.includes(+c.a[k])?+c.a[k]:8});
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'mar',nv:5,sk:{}}];c.cls=c.cls.filter(x=>x&&x.id);c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,10);if(!x.sk||typeof x.sk!=='object')x.sk={}});
 c.x??={};['hp','mp','ip','def','mdef','ini','pre','mag'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};c.r.tpv=nn(c.r.tpv);['hp','mp','ip'].forEach(k=>{if(c.r[k]!==null&&c.r[k]!==undefined)c.r[k]=n0(c.r[k]);else c.r[k]=null});
 c.fp=nn(c.fp??3);c.xp=nn(c.xp);c.zen=nn(c.zen??0);c.sorte=n0(c.sorte)||7;
 ['st','her','sp','arc','inv','lacos','wp'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});
 if(!c.wp.length)c.wp=[{id:uUid(),n:'Golpe desarmado',cat:'Briga',a1:'dex',a2:'mig',b:0,dm:0,tp:'físico',d:0,eq:1}];
 c.arm??='Sem armadura';c.esc??='Sem escudo';c.esc2??='Sem escudo';
 c.cls.forEach(x=>Object.keys(RENS).forEach(k=>{if(x.sk[k]!=null){x.sk[RENS[k]]=x.sk[k];delete x.sk[k]}}));c.sp=c.sp.map(n=>RENF[n]||n);
 // a errata mudou o nível máximo de uma habilidade: o que passou volta a ser um nível livre na classe
 if(UD)c.cls.forEach(x=>{const K=CLS(x.id);if(K)K.sk.forEach(s=>{if(n0(x.sk[s.n])>s.mx)x.sk[s.n]=s.mx})});
 c.qat=c.qat==='mig'?'mig':'ins';['qsp','mgs','ef'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});
 const ge=SL(c,'Engenhocas');if(ge&&!c.eng)c.eng={alq:Math.min(3,ge),inf:0,mag:0};if(c.eng)['alq','inf','mag'].forEach(k=>{c.eng[k]=cl(n0(c.eng[k]),0,3)});
 if(SL(c,'Companheiro Fiel')&&!c.comp)c.comp={n:'',mig:8,hp:null};
 return c};
const lvl=c=>c.cls.reduce((s,x)=>s+x.nv,0);
const SL=(c,n)=>c.cls.reduce((s,x)=>s+(n0(x.sk[n])),0);
const has=(c,n)=>SL(c,n)>0;
const hasH=(c,n)=>c.her.includes(n);
const hMax=n=>n==='Domínio Quimérico'?2:1;
const nH=(c,n)=>c.her.filter(x=>x===n).length;
// soma dos efeitos em andamento (bloco FCEF do index.html)
const uE=(c,k)=>window.FCEF?FCEF.sum(c,k):0;
function uCalc(c){const R={},d=UD;
 R.nv=lvl(c);R.adv=hasH(c,'Adversidade')?c.st.length:0;
 // atributos atuais: cada status tira um tamanho de dado (mínimo d6)
 R.cur={};AK.forEach(k=>{let v=c.a[k];d.st.forEach(([n,ks])=>{if(c.st.includes(n)&&ks.includes(k))v-=2});v+=2*uE(c,k);if(k==='ins'&&c.arcOn==='Arcano do Grimório')v+=2;R.cur[k]=cl(v,6,12)});
 let fhp=0,fmp=0,fip=0;R.mart=[];R.rit=0;R.proj=0;
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;const f=K.fb||{};fhp+=f.hp||0;fmp+=f.mp||0;fip+=f.ip||0;if(f.mart)R.mart.push(f.mart);if(f.rit)R.rit=1;if(f.proj)R.proj=1});
 const h40=R.nv>=40;
 R.hpMax=Math.max(1,R.nv+5*c.a.mig+fhp+3*SL(c,'Fortaleza')+(hasH(c,'PV Extra')?(h40?20:10):0)+(c.mpv?10:0)+c.x.hp);
 R.mpMax=Math.max(0,R.nv+5*c.a.wlp+fmp+3*SL(c,'Focado')+(hasH(c,'PM Extra')?(h40?20:10):0)+c.x.mp);
 R.ipMax=Math.max(0,6+fip+(hasH(c,'PI Extra')?4:0)+c.x.ip);
 R.crise=Math.floor(R.hpMax/2);
 R.hp=c.r.hp==null?R.hpMax:cl(c.r.hp,0,R.hpMax);R.mp=c.r.mp==null?R.mpMax:cl(c.r.mp,0,R.mpMax);R.ip=c.r.ip==null?R.ipMax:cl(c.r.ip,0,R.ipMax);
 R.inCrise=R.hp<=R.crise&&R.hp>0;
 const HR=k=>window.fcAtq?fcAtq.row('fu',k):null,A=HR(c.arm)||d.ar.find(a=>a[0]===c.arm)||d.ar[0],S=HR(c.esc)||d.sh.find(a=>a[0]===c.esc)||d.sh[0],S2=has(c,'Dois Escudos')&&(HR(c.esc2)||d.sh.find(a=>a[0]===c.esc2))||d.sh[0];R.A=A;R.S=S;R.S2=S2;
 const nS=(S[2]?1:0)+(S2[2]?1:0);R.twin=nS===2;
 R.def=(A[5]?A[2]:R.cur.dex+A[2])+S[2]+S2[2]+c.x.def+uE(c,'def');
 R.esq=!A[5]&&!nS?SL(c,'Esquiva'):0;R.def+=R.esq;
 if(c.arcOn==='Arcano da Roda')R.def++;
 R.mdef=R.cur.ins+A[3]+S[3]+S2[3]+c.x.mdef+uE(c,'mdef')+(c.arcOn==='Arcano do Portal'?1:0);
 if(uE(c,'d12'))R.def=Math.max(12,R.def);if(uE(c,'m12'))R.mdef=Math.max(12,R.mdef);
 // escudo não muda a Iniciativa: o último número da lista de escudos diz só se ele é marcial
 R.ini=A[4]+c.x.ini+uE(c,'ini');
 R.mdr=(A[5]||nS)?SL(c,'Maestria Defensiva'):0;
 // o que as classes deixam usar: armas corpo a corpo, à distância, armaduras e escudos marciais
 {const t=R.mart.join(' ');R.pm={c:/armas corpo a corpo/.test(t),d:/armas à distância/.test(t),a:/armaduras/.test(t),e:/escudos/.test(t)}}
 // feitiços: quantos podem ser aprendidos por lista
 R.spMax={};c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.sk.forEach(s=>{if(s.sp){const v=n0(x.sk[s.n]);if(v)R.spMax[s.sp]=(R.spMax[s.sp]||0)+(s.sp==='qui'?v+2+2*nH(c,'Domínio Quimérico'):v)}})});
 if(hasH(c,'Feitiços Extras'))R.spMax.extra=2;
 R.arcW=c.wp.some(w=>w.eq&&w.cat==='Arcana');
 R.xpNext=10;
 c._c={hpMax:R.hpMax,mpMax:R.mpMax,ipMax:R.ipMax,def:R.def,mdef:R.mdef,ini:R.ini,nv:R.nv,cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),ident:c.ident};
 return R}
// ---------- rolagem de teste (dois dados) ----------
function uCheck(c,R,t,a1,a2,b,o={}){b+=R.adv+uE(c,'t');const f1=R.cur[a1],f2=R.cur[a2];const v1=uRnd(f1),v2=uRnd(f2);const hr=Math.max(v1,v2);const tot=v1+v2+b;
 const crit=v1===v2&&(v1>=6||o.frenesi)&&!(v1===1&&v2===1),fum=v1===1&&v2===1;
 let dmg=null,dv=0;if(o.dm!=null&&!fum){dv=(o.hr0?0:hr)+o.dm;dmg={t:o.dt||'Dano'+(o.tp?' ('+o.tp+')':''),d:[],b:dv,tot:dv,sub:(o.hr0?'RA 0':'RA '+hr)+' + '+o.dm,crit:false,note:o.dnote||''}}
 const nt=typeof o.note==='function'?o.note(tot,fum):o.note||'';
 const note=fum?'Falha crítica! +1 Ponto de Fabula (já somado).':crit?'Sucesso crítico! Oportunidade.'+(o.pn?' · '+o.pn:''):[nt,o.pn].filter(Boolean).join(' · ');
 const rr=typeof o.rr==='function'?(fum?null:o.rr({tot,hr,dv})):o.rr;
 if(window.fcRoll)fcRoll({t,d:[{f:f1,v:v1},{f:f2,v:v2}],b,tot,sub:v1+' + '+v2+(b?(b>0?' + ':' − ')+Math.abs(b):'')+' · RA '+hr,note,tone:crit?'crit':fum?'fail':'',dmg,rr,sys:'fu'});else toast(t+': '+tot);
 if(fum){c.fp++;save();uRender()}
 return {tot,hr,crit,fum,dv}}
// ---------- ataques, dano extra e recuperação ----------
const FREN=['Briga','Adaga','Mangual','Arremesso'],LAMC=['Arco','Briga','Adaga','Mangual','Lança','Espada'],GORI=['Mangual','Pesada','Lança','Espada'];
const wDef=w=>UD.wp.find(x=>x[0]===w.n);
const uMar=w=>{if(w.mar!=null)return !!w.mar;const L=wDef(w);return !!(L&&L[9])};
const uMao=w=>{if(w.mao)return +w.mao;const L=wDef(w);return L?L[7]:1};
const uGem=c=>({id:'gemeos',n:'Escudos gêmeos',cat:'Briga',a1:'mig',a2:'mig',b:0,dm:5+SL(c,'Maestria Defensiva'),tp:'físico',mao:2,eq:1});
// armas equipadas (com dois escudos, também os escudos gêmeos)
const uWps=(c,R)=>c.wp.filter(w=>w.eq).concat(R.twin?[uGem(c)]:[]);
// dano extra que a ficha soma sozinha. k: 'atk' ataque com a arma w, 'sp' feitiço, 'arc' dispensa de Arcano, 'it' poção, fragmento ou magiesfera
const uDx=(c,R,k,w)=>{const L=[],p=(n,v)=>{if(v)L.push([n,v])},pw=R.nv>=40?10:5;
 if(R.inCrise)p('Adrenalina',2*SL(c,'Adrenalina'));p('Adversidade',2*R.adv);p('Efeitos',uE(c,'dm'));
 if(k==='atk'){if(c.arcOn==='Arcano da Espada')p('Arcano da Espada',5);if(hasH(c,w.dist?'Tiro Poderoso':'Golpe Poderoso'))p(w.dist?'Tiro Poderoso':'Golpe Poderoso',pw);if(w.dist)p('Olho de Falcão',uE(c,'fal'))}
 if(k==='sp'&&hasH(c,'Feitiço Poderoso'))p('Feitiço Poderoso',pw);
 if(k==='it')p('Fórmula Secreta',SL(c,'Fórmula Secreta'));
 return {v:L.reduce((s,x)=>s+x[1],0),t:L.map(([n,v])=>n+' '+sg(v)).join(', ')}};
const uPre=(c,w)=>n0(w.b)+(w.dist?SL(c,'Maestria à Distância'):SL(c,'Maestria Corpo a Corpo'))+c.x.pre+uE(c,'pre');
const uTp=(c,w)=>{if(c.arcOn==='Arcano da Espada')return 'sem tipo';const e=c.ef.filter(x=>x.w===w.id&&x.tpw).pop();return e?e.tpw:w.tp||'físico'};
// guarda o último ataque: Golpe Baixo, infusões e outros somam no dano dele depois do acerto
let ULA=null;
function uAtk(c,w,o={}){const R=uCalc(c),x=uDx(c,R,'atk',w),tp=o.tp||uTp(c,w),dm=n0(w.dm)+x.v+(o.xd||0);
 const r=uCheck(c,R,o.t||w.n||'Ataque',w.a1,w.a2,uPre(c,w)+(o.b||0),{dm:o.nodm?null:dm,hr0:o.hr0,tp,frenesi:has(c,'Frenesi')&&FREN.includes(w.cat),note:o.note||'Compare com a Defesa do alvo',dnote:x.t?'Já soma '+x.t:'',rr:o.rr});
 ULA=o.nodm||r.fum?null:{id:c.id,n:w.n||'Ataque',dm:r.dv,tp,dist:w.dist?1:0,fix:o.tp||c.arcOn==='Arcano da Espada'?1:0,ad:[]};
 if(w.dist&&uE(c,'fal')){FCEF.end(c,e=>e.fx&&e.fx.fal);save()}
 uRender();return r}
// recupera PV, PM ou PI; nos PV entra o +5 do Arcano do Carvalho. Devolve o texto do que entrou
const UPT={hp:'PV',mp:'PM',ip:'PI'};
const uRec=(c,k,v)=>{const R=uCalc(c),x=v+(k==='hp'&&v>0&&c.arcOn==='Arcano do Carvalho'?5:0);setR(c,R,k,R[k]+x);return '+'+x+' '+UPT[k]+(x!==v?' (com o Arcano do Carvalho)':'')};
const uPi=(c,n)=>hasH(c,'Bolsos Fundos')?Math.max(1,n-1):n;
// status aos quais você é imune agora
const uImu=c=>[c.arcOn==='Arcano do Gelo'?'Enfurecido':'',c.arcOn==='Arcano do Carvalho'?'Envenenado':'',c.arcOn==='Arcano da Roda'?'Lento':''].concat(c.ef.map(x=>x.imu)).filter(Boolean);
const uLim=c=>{const I=uImu(c),L=c.st.filter(n=>I.includes(n));if(L.length)c.st=c.st.filter(n=>!I.includes(n));return L};
// efeito em andamento em você
const uEf=(c,o)=>{if(!window.FCEF)return false;FCEF.add(c,o);return true};
const uGua=c=>uEf(c,{n:'Defender',a:'pw',r:1,x:'Resistência a todos os tipos de dano e +2 em testes opostos, até o começo do seu próximo turno',fx:{res:1}});
const uBt=(l,f,on,dis)=>`<button type="button" class="btn${on?' r':''}" data-uf="${esc(f)}"${dis?' disabled':''}>${l}</button>`;
const uBts=L=>`<div class="upairs">${L.join('')}</div>`;
const uFim=(l,f,dis)=>`<div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button type="button" class="btn" data-zpx>Cancelar</button>${uBt(l,f,1,dis)}</div>`;
// escolhe uma arma equipada (abre a lista só quando há mais de uma)
function uArma(c,t,L,fn,tx){if(!L.length){toast('Nenhuma arma equipada serve para isso');return}
 if(L.length===1){fn(L[0]);return}
 uForm(t,(tx?`<p class="ytip">${esc(tx)}</p>`:'')+`<label>Com qual arma?</label>`+uBts(L.map((w,i)=>uBt(esc(w.n||'Arma'),'w:'+i,1))),a=>{const w=L[+a.slice(2)];uPkClose();if(w)fn(w)})}
// ---------- pedacinhos ----------
const UJO={};
document.addEventListener('toggle',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.uo;if(k)UJO[k]=e.target.open?1:0},true);
const uBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const uStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-ux="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-ux="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const uIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-uk="${p}"${o.n?' data-un="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const uTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-uk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const uSel=(p,v,opts,lb,num)=>`<select data-uk="${p}"${num?' data-un="1"':''}${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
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
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(UPK&&!UPK.form)uPkDraw();return}
 $('#app').innerHTML=uBody(UT,c,R);
 window.scrollTo(0,y);if(UPK&&!UPK.form)uPkDraw()}
function uGeral(c,R){const d=D();let h=window.mesaRow?mesaRow(c):'';
 h+=uBox('Personagem',`${uIn('Nome','nome',c.nome)}<div class="g2">${uIn('Jogador','jogador',c.jogador)}${uIn('Pronomes','pron',c.pron,{ph:'ela/dela, ele/dele…'})}</div>
  ${uIn('Identidade','ident',c.ident,{ph:'Ex.: Cavaleira exilada do reino de cristal'})}<div class="g2">${uIn('Tema','tema',c.tema,{ph:'Ex.: Esperança, Vingança'})}${uIn('Origem','orig',c.orig,{ph:'De onde você vem'})}</div>
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>${esc(c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' · '))}</small></div><div class="g2" style="flex:1;margin-left:12px">${uIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Subir nível</label><button type="button" class="btn${c.xp>=10?' r':''}" data-ux="lvup"${c.xp>=10&&R.nv<50?'':' disabled'}>Gastar 10 XP</button></div></div></div>
  <p class="ytip">Com 10 XP você sobe um nível (no máximo um por sessão): escolha a classe na aba Habilid.</p>`);
 h+=uBox('Atributos',`<div class="uatt">${AK.map(k=>`<div class="uac"><small>${AN[k]}</small>${dieB(k,R,c)}<div class="useg">${DIE.map(v=>`<button type="button" class="${c.a[k]===v?'on':''}" data-ux="die" data-k="${k}" data-v="${v}" aria-label="${AN[k]} d${v}">d${v}</button>`).join('')}</div></div>`).join('')}</div>
  <p class="ytip">Perfis: Faz-tudo d8/d8/d8/d8, Mediano d10/d8/d8/d6, Especialista d10/d10/d6/d6. Os números grandes já contam os status.</p>
  <label style="margin-top:6px">Teste rápido</label><div class="upairs">${PAIRS.map(([a,b])=>`<button type="button" class="btn" data-ux="chk" data-a="${a}" data-b="${b}">${AB[a]} + ${AB[b]}</button>`).join('')}<button type="button" class="btn r" data-ux="est">Estudar</button></div>
  <p class="ytip">Estudar é um Teste Aberto de AST + AST${SL(c,'Focado')?', com +'+SL(c,'Focado')+' de Focado':''}.${R.adv?' Adversidade: +'+R.adv+' em todos os testes (já somado).':''}</p>`);
 h+=fcEfeitosH(c,'data-uk');
 return h}
// escolhas que uma habilidade pede, logo abaixo dela
const GRA=['Não tenho','Básico','Avançado','Superior'],ENG=[['alq','Alquimia'],['inf','Infusões'],['mag','Magitec']];
const engUso=c=>c.eng?c.eng.alq+c.eng.inf+c.eng.mag:0;
function uExtra(c,n){
 if(n==='Engenhocas'&&c.eng){const k=SL(c,n),u=engUso(c);return `<div class="uext"><div class="g3u">${ENG.map(([k,l])=>`<div><label>${l}</label>${uSel('eng.'+k,c.eng[k],GRA.map((g,i)=>[i,g]),l,1)}</div>`).join('')}</div><p class="ytip${u!==k?' jwarn':''}">${u===k?'Graus escolhidos: '+u+' de '+k+'.':u<k?'Escolha mais '+(k-u)+(k-u>1?' graus':' grau')+' (NP '+k+').':'Tire '+(u-k)+(u-k>1?' graus':' grau')+': você tem NP '+k+'.'} Use na aba Combate.</p></div>`}
 if(n==='Imitar Feitiço')return `<div class="uext"><label>Teste dos feitiços ofensivos de Quimerista</label>${uSel('qat',c.qat,[['ins','AST + VON'],['mig','VIG + VON']],'Atributos dos feitiços imitados')}<p class="ytip">Anote os feitiços imitados na aba Feitiços.</p></div>`;
 return ''}
function uCls(c,R){const d=D();let h='';
 c.cls.forEach((x,i)=>{const K=CLS(x.id);if(!K)return;const used=Object.values(x.sk).reduce((s,v)=>s+n0(v),0);
  h+=uBox(K.n+' '+x.nv,`<div class="zcl"><div>${uSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${uStep('cls.'+i,x.nv,{dn:x.nv<=1,up:x.nv>=10||R.nv>=50,lb:'Nível de '+K.n})}<button type="button" class="fsx" data-ux="cdel" data-i="${i}" aria-label="Tirar classe">✕</button></div>
   <p class="ytip">${esc(K.d)}</p><p class="ytip"><b>Benefícios gratuitos:</b> ${[K.fb.hp?'+'+K.fb.hp+' PV':'',K.fb.mp?'+'+K.fb.mp+' PM':'',K.fb.ip?'+'+K.fb.ip+' PI':'',K.fb.mart?'usa '+K.fb.mart:'',K.fb.rit?'faz Rituais de Ritualismo':'',K.fb.proj?'pode iniciar Projetos':''].filter(Boolean).join(', ')} (já somados).</p>
   <div class="usk-h${used!==x.nv?' bad':''}">Habilidades: <b>${used} de ${x.nv}</b> níveis usados${used!==x.nv?(used<x.nv?' · escolha mais '+(x.nv-used):' · tire '+(used-x.nv)):''}</div>
   ${K.sk.map(s=>{const v=n0(x.sk[s.n]);return `<div class="usk${v?' on':''}"><div class="uskt">${uDet(s.n,s.t,{sub:s.mx>1?'até '+s.mx+'×'+(v?' · NP '+v:''):(v?'adquirida':'')})}</div>${s.mx>1?`<div class="st clst"><button type="button" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="-1"${v<=0?' disabled':''} aria-label="Menos ${esc(s.n)}">−</button><input value="${v}" readonly aria-label="NP de ${esc(s.n)}"><button type="button" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="1"${v>=s.mx?' disabled':''} aria-label="Mais ${esc(s.n)}">+</button></div>`:`<button type="button" class="ftg${v?' on':''}" data-ux="sk" data-i="${i}" data-n="${esc(s.n)}" data-d="${v?-1:1}" aria-pressed="${!!v}">${v?'✓':'+'}</button>`}</div>${v?uExtra(c,s.n):''}`}).join('')}
   ${x.nv>=10?`<p class="ytip"><b>Classe dominada!</b> Escolha uma Habilidade Heroica abaixo.</p>`:''}`,'zclsb')});
 const nm=c.cls.filter(x=>x.nv<10).length;
 h+=`<div class="row" style="margin:6px 2px 14px;gap:8px">${nm<3&&R.nv<50?'<button type="button" class="btn r" data-ux="cadd">+ Nova classe</button>':'<span class="mut">Você só pode ter três classes não dominadas.</span>'}</div>`;
 h+=uBox('Habilidades Heroicas',`${c.her.map((n,i)=>{const H=d.her.find(x=>x[0]===n);return uDet(n,H?H[2]:'',{sub:H&&H[1]?'Exige '+H[1]:'',right:`<button type="button" class="fsx" data-ux="herdel" data-i="${i}" aria-label="Remover">✕</button>`})}).join('')||'<p class="mut">Nenhuma ainda. Você ganha uma ao dominar uma classe (nível 10 nela).</p>'}<button type="button" class="btn" data-ux="heradd" style="margin-top:8px">+ Habilidade Heroica</button>`);
 if(has(c,'Vincular e Invocar'))h+=uArc(c,R);
 return h}
function uArc(c,R){const d=D();const cost=Math.max(0,40-(R.inCrise?5*SL(c,'Arcano de Emergência'):0));
 return uBox('Arcanos',`${c.arc.map((n,i)=>{const A=d.arc.find(x=>x[0]===n);const on=c.arcOn===n;return `<div class="uarc${on?' on':''}">${uDet(n,'',{sub:A?'Domínios: '+A[1]:'',html:A?`<p><b>Fusão:</b> ${esc(A[2])}</p><p><b>Dispensa:</b> ${esc(A[3])}</p>`:''})}<div class="row" style="gap:6px">${on?`<button type="button" class="btn r" data-ux="arcoff" data-n="${esc(n)}">Dispensar</button>`:`<button type="button" class="btn" data-ux="arcon" data-n="${esc(n)}"${c.arcOn||R.mp<cost?' disabled':''}>Invocar ${cost} PM</button>`}<button type="button" class="fsx" data-ux="arcdel" data-i="${i}" aria-label="Desvincular">✕</button></div></div>`}).join('')||'<p class="mut">Nenhum Arcano vinculado.</p>'}
  <button type="button" class="btn" data-ux="arcadd" style="margin-top:8px">+ Vincular Arcano</button><p class="ytip">Invocar custa 40 PM${SL(c,'Arcano de Emergência')?' (−'+5*SL(c,'Arcano de Emergência')+' em Crise)':''}${has(c,'Regeneração Arcana')?' e cura '+5*SL(c,'Regeneração Arcana')+' PV':''}. A fusão dura até o fim da cena. O dano da dispensa aumenta em 10 no nível 20 e em 20 no nível 40${uDx(c,R,'arc').v?' (e a ficha soma '+uDx(c,R,'arc').t+')':''}.</p>`)}
// pares de armas que podem atacar juntas (mesma categoria, uma mão cada; Ambidestro e Pegada de Gorila mudam isso)
const uPares=(c,R)=>{if(R.S[2]||R.S2[2])return [];const L=c.wp.filter(w=>w.eq&&(uMao(w)<2||(hasH(c,'Pegada de Gorila')&&GORI.includes(w.cat)))),P=[];
 L.forEach((a,i)=>L.slice(i+1).forEach(b=>{if((a.cat&&a.cat===b.cat)||hasH(c,'Ambidestro'))P.push([a,b])}));return P};
// o que ainda pode somar no dano depois de acertar
const uAdd=(c,la)=>{const L=[],R=uCalc(c),f=n=>la.ad.includes(n);
 if(SL(c,'Golpe Baixo')&&!f('baixo'))L.push(['baixo','Golpe Baixo']);
 if(c.eng&&c.eng.inf&&!f('inf'))L.push(['inf','Infusão · '+uPi(c,2)+' PI',R.ip<uPi(c,2)]);
 if(hasH(c,'Destruidor de Corações')&&!f('dest'))L.push(['dest','Destruidor de Corações']);
 if(hasH(c,'Golpe Tempestade')&&!la.dist&&!f('temp'))L.push(['temp','Golpe Tempestade']);
 return L};
const uUlt=c=>{const la=ULA&&ULA.id===c.id?ULA:null;if(!la)return '';const L=uAdd(c,la);if(!L.length&&!la.ad.length)return '';
 return uBox('Último ataque',`<div class="zres"><div><b>${esc(la.n)}: ${la.dm} de dano${la.tp?' ('+esc(la.tp)+')':''}</b><small>${la.tx?esc(la.tx):'Acertou? Some aqui o que vale depois do acerto.'}</small></div></div>${L.length?`<div class="upairs" style="margin-top:8px">${L.map(([k,l,d])=>`<button type="button" class="btn" data-ux="pos" data-k="${k}"${d?' disabled':''}>${esc(l)}</button>`).join('')}</div>`:''}`)};
const uShs=(d,k)=>d.sh.map(a=>[a[0],a[0]+(a[2]?' · Def +'+a[2]:'')+(a[3]?' · DM +'+a[3]:'')+(a[4]?' · marcial':'')]).concat(window.fcAtq?fcAtq.opts('fu','esc',k):[]);
// aviso de itens marciais que nenhuma classe da ficha deixa usar
const uMarc=(c,R)=>{const L=[];if(R.A[5]&&!R.pm.a)L.push(R.A[0]);[R.S,R.S2].forEach(s=>{if(s[4]&&!R.pm.e)L.push(s[0])});return L.length?`<p class="ytip jwarn">${esc(L.join(' e '))}: item marcial que as suas classes não deixam usar. Pela regra, ele não dá benefício nenhum.</p>`:''};
// dano, descanso, Pontos de Fabula e ajustes, fora da aba (a janela é do ficha.js)
window.fuRec=c=>{const R=uCalc(c);return `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-ux="dano">Sofrer dano</button><button type="button" class="btn" data-ux="cura">Curar</button><button type="button" class="btn" data-ux="desc">Descansar</button></div>
  <div class="fic-fp"><div><label>Pontos de Fabula</label>${uStep('fp',c.fp,{dn:c.fp<=0,lb:'Pontos de Fabula'})}<button type="button" class="btn" data-ux="fpuse" style="margin-top:6px"${c.fp?'':' disabled'}>Gastar 1 ponto</button></div></div>
  <details class="ytoc" data-uo="aj"${UJO.aj?' open':''}><summary>Ajustes</summary><p class="ytip">Para itens raros, acessórios e outros bônus que valem sempre.</p><div class="g4" style="grid-template-columns:repeat(4,minmax(0,1fr))">${uIn('PV extra','x.hp',c.x.hp,{n:1})}${uIn('PM extra','x.mp',c.x.mp,{n:1})}${uIn('PI extra','x.ip',c.x.ip,{n:1})}${uIn('Iniciativa','x.ini',c.x.ini,{n:1})}</div><div class="g3" style="margin-top:6px">${uIn('Defesa','x.def',c.x.def,{n:1})}${uIn('Def. Mágica','x.mdef',c.x.mdef,{n:1})}${uIn('Precisão','x.pre',c.x.pre,{n:1})}</div><label class="fck" style="margin-top:8px!important"><input type="checkbox" data-uk="mpv" ${c.mpv?'checked':''}> Regra opcional “Mais PV”: +10 PV</label></details>
  <p class="ytip">PV = nível + 5 × Vigor base + benefícios. PM = nível + 5 × Vontade base + benefícios. ${R.mdr?'Maestria Defensiva: todo dano recebido diminui '+R.mdr+' (já aplicado em “Sofrer dano”). ':''}Descansar recupera tudo e tira os status.</p>`};
function uCom(c,R){const d=D();let h='';
 h+=uBox('Defesa',`<div class="ystat"><div><small>Defesa</small><b>${R.def}</b></div><div><small>Defesa Mágica</small><b>${R.mdef}</b></div><div><small>Iniciativa</small><b>${sg(R.ini)}</b></div><div><small>Crise</small><b>${R.crise}</b>${R.inCrise?'<span class="ucrise">Em Crise</span>':''}</div></div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn r" data-ux="ini">Rolar Iniciativa</button>${window.FCEF?`<button type="button" class="btn" data-ux="guard">Defender</button>`:''}</div>
  <p class="ytip">${esc(R.A[0])}${R.A[5]?' (marcial: Defesa fixa '+R.A[2]+')':''} · ${esc(R.S[0])}${R.S2[2]?' + '+esc(R.S2[0]):''}${R.esq?' · Esquiva +'+R.esq:''}${c.arcOn?' · fundido com '+esc(c.arcOn):''}.</p>`);
 h+=uBox('Armadura e escudo',`<div class="ycr"><b>${R.def}</b><div><label>Armadura</label>${uSel('arm',c.arm,d.ar.map(a=>[a[0],a[0]+(a[5]?' · marcial · Def '+a[2]:a[2]?' · Def +'+a[2]:'')+(a[3]?' · DM +'+a[3]:'')+(a[4]?' · Ini '+a[4]:'')]).concat(window.fcAtq?fcAtq.opts('fu','arm',c.arm):[]),'Armadura')}</div></div>
  <div style="margin-top:8px"><label>Escudo</label>${uSel('esc',c.esc,uShs(d,c.esc),'Escudo')}</div>${has(c,'Dois Escudos')?`<div style="margin-top:8px"><label>Segundo escudo (Dois Escudos)</label>${uSel('esc2',c.esc2,uShs(d,c.esc2),'Segundo escudo')}</div>`:''}${uMarc(c,R)}`);
 if(window.FCEF)h+=uBox('Efeitos em andamento',FCEF.html(c));
 // armas
 const wrow=(w,i)=>{const x=uDx(c,R,'atk',w),b=uPre(c,w)+R.adv+uE(c,'t'),dmx=n0(w.dm)+x.v,k='w'+w.id,no=uMar(w)&&!R.pm[w.dist?'d':'c'];
  return `<div class="ywp"><div class="ywh"><input data-uk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-ux="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-ux="atk" data-i="${i}">Atacar</button><span class="ywd">【${AB[w.a1]} + ${AB[w.a2]}】${b?sg(b):''} · RA + ${dmx} <small>${esc(uTp(c,w))}${w.cat?' · '+esc(w.cat):''} · ${w.dist?'à distância':'corpo a corpo'}</small></span></div>
  ${no?`<p class="ytip jwarn">Arma marcial: as suas classes não deixam usar.</p>`:''}
  <div class="g4 uw4"><div><label>Atributo 1</label>${uSel('wp.'+i+'.a1',w.a1,AK.map(k=>[k,AB[k]]),'Atributo 1')}</div><div><label>Atributo 2</label>${uSel('wp.'+i+'.a2',w.a2,AK.map(k=>[k,AB[k]]),'Atributo 2')}</div><div><label>Precisão</label><input data-uk="wp.${i}.b" data-un="1" type="number" inputmode="numeric" value="${w.b||''}" placeholder="+0" aria-label="Bônus de precisão"></div><div><label>Dano RA +</label><input data-uk="wp.${i}.dm" data-un="1" type="number" inputmode="numeric" value="${w.dm||0}" aria-label="Dano"></div></div>
  <div class="g2" style="margin-top:6px"><div><label>Tipo de dano</label>${uSel('wp.'+i+'.tp',w.tp||'físico',TPS,'Tipo')}</div><div class="ywp-p"><label class="fck"><input type="checkbox" data-uk="wp.${i}.eq" ${w.eq?'checked':''}> Equipada</label></div></div>
  <details class="ytoc" data-uo="${k}"${UJO[k]?' open':''}><summary>Categoria, alcance e mãos</summary><div class="g3u"><div><label>Categoria</label>${uSel('wp.'+i+'.cat',w.cat||'',[['','Escolha']].concat(CATS.map(x=>[x,x])),'Categoria')}</div><div><label>Alcance</label>${uSel('wp.'+i+'.dist',w.dist?1:0,[[0,'Corpo a corpo'],[1,'À distância']],'Alcance',1)}</div><div><label>Mãos</label>${uSel('wp.'+i+'.mao',uMao(w),[[1,'Uma mão'],[2,'Duas mãos']],'Mãos',1)}</div></div><label class="fck" style="margin-top:8px!important"><input type="checkbox" data-uk="wp.${i}.mar" ${uMar(w)?'checked':''}> Arma marcial</label></details></div>`};
 const pares=uPares(c,R),gem=R.twin?uGem(c):null;
 h+=uBox('Ataques',`${gem?`<div class="ywp"><div class="ywr"><button type="button" class="btn r" data-ux="atk" data-i="g">Atacar</button><span class="ywd">Escudos gêmeos 【VIG + VIG】${uPre(c,gem)+R.adv+uE(c,'t')?sg(uPre(c,gem)+R.adv+uE(c,'t')):''} · RA + ${gem.dm+uDx(c,R,'atk',gem).v} <small>físico · Briga · duas mãos</small></span></div></div>`:''}${c.wp.map(wrow).join('')}<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${pares.length?'<button type="button" class="btn r" data-ux="duas">Atacar com as duas armas</button>':''}<button type="button" class="btn" data-ux="wadd">+ Arma da lista</button></div>${window.fcAtq?fcAtq.bar('fu'):''}
  <p class="ytip">O Teste de Precisão rola os dois atributos da arma; o dano é o maior dado (RA) + o valor da arma. Crítico com dois dados iguais (6 ou mais)${has(c,'Frenesi')?'; com Frenesi, qualquer par vale em briga, adaga, mangual e arremesso':''}.${R.mart.length?' Você pode usar '+R.mart.join('; ')+'.':''}${pares.length?' Com as duas armas são dois ataques, e a RA conta como 0 no dano.':''}${uDx(c,R,'it').v-SL(c,'Fórmula Secreta')?' Em todo dano que você causa, a ficha já soma '+uDx(c,R,'it').t.replace(/(, )?Fórmula Secreta \+\d+/,'')+'.':''}</p>`);
 h+=uUlt(c);
 // ações de habilidades
 let acts='';c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;K.sk.forEach(s=>{const v=n0(x.sk[s.n]);if(!v||!s.act)return;const a=s.act;
  const lab=a.k==='alta'?a.mp+' PM · +'+v+' nos testes':a.k==='brecha'?a.mp+' PM · ataque sem dano':a.mp?a.mp+' PM'+(a.heal?' · aliado recupera '+a.heal*v+' PV':''):a.fp?a.fp+' Ponto de Fabula':a.k==='var'?(s.n==='Fogo Cruzado'?'PM iguais ao resultado do ataque':'até '+(a.mx*v)+' PM'):a.rec?'recupera '+Object.entries(a.rec).map(([k,m])=>m*v+' '+(k==='hp'?'PV':k==='mp'?'PM':'PI')).join(' e '):a.k==='sombra'?'rola o VIG e perde PV':a.k==='resistir'?'cura ao Defender':a.k==='baixo'?'some no último ataque':a.k==='falcao'?'ao Defender':a.k==='contra'?'ataque com RA 0':a.ab?'Estudar de graça, +'+(v+SL(c,'Focado')):s.n==='Roubar Alma'?'DES + VON, +'+v:'';
  if(a.k==='arc'||a.k==='baixo')return;
  acts+=`<div class="zres"><div><b>${esc(s.n)}${s.mx>1?' <small class="ysl">NP '+v+'</small>':''}</b><small>${esc(K.n)} · ${esc(lab)}</small></div><div class="zresr"><button type="button" class="btn r" data-ux="act" data-c="${K.id}" data-n="${esc(s.n)}">Usar</button></div></div>`})});
 h+=uBox('Habilidades em jogo',acts||'<p class="mut">Nenhuma habilidade com custo ou rolagem.</p>');
 h+=uEng(c,R)+uComp(c,R);
 const itx=uDx(c,R,'it').v,fs5=5*SL(c,'Fórmula Secreta');
 h+=uBox('Itens do inventário',`${d.ipi.map(([n,ip,t,k])=>{const pi=uPi(c,ip),tx=k==='mp50'||k==='hp50'?t.replace('50',50+fs5):k==='dm10'?t.replace('10',10+itx):t;return `<div class="zres"><div><b>${esc(n)}</b><small>${pi} PI · ${esc(tx)}</small></div><div class="zresr"><button type="button" class="btn" data-ux="ipi" data-n="${esc(n)}"${R.ip<pi?' disabled':''}>Usar</button></div></div>`}).join('')}<p class="ytip">Você tem ${R.ip} de ${R.ipMax} PI. Recarregar na cidade custa 10 zenit por ponto.</p>`);
 h+=uBox('Efeitos de status',`<div class="ychips">${d.st.map(([n,ks,t])=>`<button type="button" class="ychip ust${c.st.includes(n)?' on':''}" data-ux="st1" data-n="${esc(n)}" aria-pressed="${c.st.includes(n)}" title="${esc(t)}">${esc(n)} <small>${ks.map(k=>AB[k]).join('/')}</small></button>`).join('')}</div><p class="ytip">Toque para ligar ou desligar. Cada status reduz o dado em um tamanho (mínimo d6), e Defesa e Defesa Mágica mudam juntas.</p>`);
 return h}
// ---------- Engenhocas do Inventor ----------
const INF=[['Crio','gelo',1],['Piro','fogo',1],['Volt','raio',1],['Ciclone','ar',2],['Exorcismo','luz',2],['Sísmica','terra',2],['Sombra','sombrio',2],['Vampiro','',3],['Veneno','veneno',3]];
const MIX=[['Mistura básica',3,2],['Mistura avançada',4,3],['Mistura superior',5,4]];
const MGC=['ar','raio','terra','fogo','gelo','físico'];
const nMgs=R=>3+(R.nv>=20?2:0)+(R.nv>=40?2:0);
function uEng(c,R){if(!SL(c,'Engenhocas')||!c.eng)return '';const g=c.eng,row=(t,s,b)=>`<div class="zres"><div><b>${t}</b><small>${s}</small></div><div class="zresr">${b}</div></div>`;let h='';
 if(g.alq)h+=`<h4 class="zsubh">Alquimia</h4>`+MIX.slice(0,g.alq).map(([n,ip,k],i)=>row(n,uPi(c,ip)+' PI · role '+k+'d20: um dado diz o alvo e outro o efeito',`<button type="button" class="btn r" data-ux="alq" data-k="${i}"${R.ip<uPi(c,ip)?' disabled':''}>Misturar</button>`)).join('');
 if(g.inf)h+=`<h4 class="zsubh">Infusões</h4><p class="ytip">Depois de acertar um ataque, gaste ${uPi(c,2)} PI: ${INF.filter(x=>x[2]<=g.inf).map(x=>x[0]+(x[1]?' ('+x[1]+')':'')).join(', ')}. Uma por ataque: use em “Último ataque”, logo abaixo das armas.</p>`;
 if(g.mag){h+=`<h4 class="zsubh">Magitec</h4>`+row('Controle magitec','10 PM · teste oposto de AST + AST contra um construto soldado que você vê: se vencer, controla ele até o fim da cena',`<button type="button" class="btn r" data-ux="mgt" data-k="ctl"${R.mp<10?' disabled':''}>Usar</button>`);
  if(g.mag>1)h+=row('Magicanhão',uPi(c,3)+' PI · DES + AST +1, RA + 10, à distância, duas mãos; o anterior se desfaz',`<button type="button" class="btn r" data-ux="mgt" data-k="can"${R.ip<uPi(c,3)?' disabled':''}>Criar</button>`);
  if(g.mag>2){const mx=nMgs(R);h+=`<h4 class="zsubh">Magiesferas: ${c.mgs.length} de ${mx} protótipos</h4>`+c.mgs.map((n,i)=>{const s=UD.SP[n];return s?row((s.of?'✦ ':'')+esc(n),uPi(c,2)+' PI + '+s.mp+(s.xt?' × T':'')+' PM',`<button type="button" class="btn r" data-ux="mgs" data-i="${i}"${R.ip<uPi(c,2)?' disabled':''}>Lançar</button><button type="button" class="fsx" data-ux="mgsd" data-i="${i}" aria-label="Tirar protótipo">✕</button>`):''}).join('')+(c.mgs.length<mx?'<button type="button" class="btn" data-ux="mgsa" style="margin-top:8px">+ Protótipo</button>':'')}}
 const k=SL(c,'Engenhocas')-engUso(c);
 return uBox('Engenhocas',(h||'<p class="mut">Escolha o tipo de engenhoca na aba Habilid., embaixo da habilidade.</p>')+(h&&k>0?`<p class="ytip jwarn">Falta${k>1?'m':''} ${k} grau${k>1?'s':''} para escolher na aba Habilid.</p>`:''))}
// o que cada dado do efeito da mistura faz: 'a' e 'b' são os dois efeitos que sempre podem ser escolhidos
const ALA=r=>r<=6?0:r<=11?1:r<=16?2:3;
const ALT=['Você ou um aliado que você vê','Um inimigo que você vê','Você e todos os aliados','Todos os inimigos'];
function alqEf(c,r){const R=uCalc(c),fs=5*SL(c,'Fórmula Secreta'),dx=uDx(c,R,'it').v,dn=(R.nv>=40?40:R.nv>=20?30:20)+dx;
 const dm=(v,t)=>({t:'sofre '+v+' de dano de '+t}),up=(L,t)=>({t:'trata '+t+' como um dado maior até o fim do seu próximo turno',fx:Object.fromEntries(L.map(k=>[k,1]))}),rs=t=>({t:'ganha Resistência a dano de '+t+' até o fim da cena',rs:t}),
  cu=(h,m)=>({t:'recupera '+[h?h+fs+' PV':'',m?m+fs+' PM':''].filter(Boolean).join(' e '),hp:h?h+fs:0,mp:m?m+fs:0});
 if(r==='a')return dm(20+dx,'veneno');if(r==='b')return cu(30,0);
 if(r===1)return up(['dex','mig'],'Destreza e Vigor');if(r===2)return up(['ins','wlp'],'Astúcia e Vontade');
 if(r<=8)return dm(dn,['ar','raio','sombrio','terra','fogo','gelo'][r-3]);
 if(r===9)return rs('ar e fogo');if(r===10)return rs('raio e gelo');if(r===11)return rs('sombrio e terra');
 if(r===12)return {t:'fica com o status enfurecido'};if(r===13)return {t:'fica com o status envenenado'};if(r===14)return {t:'fica atordoado, abalado, lento e fraco'};
 if(r===15)return {t:'se livra de todos os efeitos de status',cl:1};
 return r<=17?cu(50,50):r===18?cu(100,0):r===19?cu(0,100):cu(100,100)}
// aplica em você o efeito da mistura; f=.5 é a metade da Chuva de Poções
function alqEm(c,e,f=1){const L=[];if(e.hp)L.push(uRec(c,'hp',Math.floor(e.hp*f)));if(e.mp)L.push(uRec(c,'mp',Math.floor(e.mp*f)));if(e.cl){c.st=[];L.push('status removidos')}
 if(e.fx){uEf(c,{n:'Mistura de alquimia',a:'pw',r:2,fx:e.fx});L.push('dados maiores nos seus efeitos')}if(e.rs){uEf(c,{n:'Mistura: Resistência a '+e.rs,a:'pw',x:'Metade do dano de '+e.rs});L.push('Resistência nos seus efeitos')}
 save();uRender();toast('Em você: '+L.join(', '))}
function alqAbre(c,dd,ip){let A=-1,B='';const ch=SL(c,'Chuva de Poções');
 const des=()=>{const ef=B===''?null:alqEf(c,B==='a'||B==='b'?B:dd[+B]),al=A<0?-1:ALA(dd[A]),me=al===0||al===2,cura=ef&&(ef.hp||ef.mp),pode=ef&&me&&(cura||ef.cl||ef.fx||ef.rs);
  return `<p class="ytip">Você rolou <b>${dd.join(' · ')}</b> (−${ip} PI). Use um dado para o alvo e outro para o efeito.</p>
  <label>Dado do alvo</label><div class="ualq">${dd.map((v,i)=>uBt(`<b>${v}</b> ${ALT[ALA(v)]}`,'A:'+i,A===i,String(i)===B)).join('')}</div>
  <label style="margin-top:10px">Dado do efeito</label><div class="ualq">${dd.map((v,i)=>uBt(`<b>${v}</b> ${esc(alqEf(c,v).t)}`,'B:'+i,B===String(i),i===A)).join('')}${uBt('<b>Qualquer</b> '+esc(alqEf(c,'a').t),'B:a',B==='a')}${uBt('<b>Qualquer</b> '+esc(alqEf(c,'b').t),'B:b',B==='b')}</div>
  ${ef&&al>=0?`<p class="ures"><b>${ALT[al]}:</b> cada um ${esc(ef.t)}.</p>${ch&&al===0&&cura?`<p class="ytip">Chuva de Poções: em vez disso, até ${ch+1} criaturas recuperam metade cada uma.</p>`:''}`:''}
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px;flex-wrap:wrap">${pode?uBt('Aplicar em mim','me',1)+(ch&&al===0&&cura?uBt('Metade em mim','me2'):''):''}<button type="button" class="btn" data-zpx>Fechar</button></div>`};
 uForm('Mistura de alquimia',des(),a=>{const [k,v]=a.split(':');if(k==='A')A=+v;else if(k==='B')B=v;else{const e=alqEf(c,B==='a'||B==='b'?B:dd[+B]);uPkClose();alqEm(c,e,k==='me2'?.5:1);return}uFormSet(des())})}
// ---------- Companheiro Fiel ----------
const compMx=(c,R)=>SL(c,'Companheiro Fiel')*c.comp.mig+Math.floor(R.nv/2)+(hasH(c,'Companheiro Heroico')?10:0);
function uComp(c,R){const k=SL(c,'Companheiro Fiel');if(!k||!c.comp)return '';const mx=compMx(c,R),hp=c.comp.hp==null?mx:cl(n0(c.comp.hp),0,mx);
 return uBox('Companheiro Fiel',`<div class="g2">${uIn('Nome','comp.n',c.comp.n,{ph:'Como ele se chama?'})}<div><label>Dado de VIG dele</label>${uSel('comp.mig',c.comp.mig,DIE.map(v=>[v,'d'+v]),'Dado de VIG do companheiro',1)}</div></div>
  <div class="rres" style="margin-top:8px"><div><label>Pontos de Vida <b>máx ${mx}</b> ${hp<=Math.floor(mx/2)&&hp>0?'<span class="ucrise">Em Crise</span>':''}</label>${uStep('comp.hp',hp,{dn:hp<=0,up:hp>=mx,lb:'PV do companheiro'})}${bar(hp,mx,'pv')}</div></div>
  <p class="ytip">PV = NP ${k} × d${c.comp.mig} + metade do seu nível${hasH(c,'Companheiro Heroico')?' + 10 de Companheiro Heroico':''}. Ele soma +${k} nos Testes de Precisão e de Magia. No seu turno, use uma ação para ele agir. ${hp<=0?'Com 0 PV ele fugiu: volta na próxima cena com '+Math.floor(mx/2)+' PV.':''}</p>`)}
// ---------- feitiços ----------
// dano extra de um feitiço (perda de PM não é dano: nada soma)
const spX=(c,R,s,ms)=>{if(s.tp==='PM')return {v:0,t:''};const x=uDx(c,R,'sp'),f=ms?SL(c,'Fórmula Secreta'):0;return {v:x.v+f,t:[x.t,f?'Fórmula Secreta '+sg(f):''].filter(Boolean).join(', ')}};
const spLv=(R,s)=>s.dm2?(R.nv>=40?10:R.nv>=20?5:0):0;
const spCu=(R,s)=>{const m=/^cura(\d+)$/.exec(s.dm||'');return m?(s.n==='Curar'&&!s.id?(R.nv>=40?60:R.nv>=20?50:40):+m[1]):0};
const spTx=(c,R,s)=>{if(!s.dm)return '';const m=/^(?:RA|HR)\+(\d+)$/.exec(s.dm),x=spX(c,R,s).v;if(m)return 'RA + '+(+m[1]+x);if(spCu(R,s))return spCu(R,s)+' PV';const a=x+spLv(R,s);return s.dm2?(+s.dm+a)+' ou '+(+s.dm2+a):String(+s.dm+a)};
const castK=(s,t)=>s.mp*(s.xt?t:1);
function uMag(c,R){const d=D();let h='';
 const lists=Object.keys(R.spMax).filter(k=>k!=='extra');
 if(!lists.length&&!R.spMax.extra&&!c.sp.length&&!c.qsp.length)return uBox('Feitiços','<p class="mut">Você ainda não aprende feitiços. Elementalista, Entropista e Espiritista aprendem com Magia Elemental, Entrópica e Espiritual; o Quimerista com Imitar Feitiço.</p><button type="button" class="btn" data-ux="spadd">+ Feitiço mesmo assim</button>');
 const cnt=k=>k==='qui'?c.qsp.length:c.sp.filter(n=>{const s=d.SP[n];return s&&s.cl===k}).length;
 h+=uBox('Magia',`<div class="ykv">${lists.map(k=>`<span><small>${SPN[k]}</small><b>${cnt(k)} de ${R.spMax[k]}</b></span>`).join('')}${R.spMax.extra?'<span><small>Feitiços Extras</small><b>+2</b></span>':''}<span><small>PM</small><b>${R.mp}/${R.mpMax}</b></span></div>
  <p class="ytip">Feitiços ofensivos (✦) fazem Teste de Magia com AST + VON contra a Defesa Mágica do alvo${SL(c,'Artilharia Mágica')?'; Artilharia Mágica dá +'+2*SL(c,'Artilharia Mágica')+(R.arcW?' (arma arcana equipada)':' quando houver arma arcana equipada'):''}. Custos “× T” multiplicam pelo número de alvos.${uDx(c,R,'sp').v?' O dano mostrado já soma '+uDx(c,R,'sp').t+'.':''}</p>
  <div class="g2">${uIn('Bônus no Teste de Magia','x.mag',c.x.mag,{n:1})}<div></div></div>`);
 const card=s=>{const at=s.id?`data-q="${esc(s.id)}"`:`data-n="${esc(s.n)}"`,vis=has(c,'Vismagus'),ap=s.n==='Aposta'&&!s.id,dm=spTx(c,R,s);
  const bt=(t,l)=>{const k=ap?10:castK(s,t),pv=vis&&R.mp<k;return `<button type="button" class="btn r${s.xt?' zcb':''}" data-ux="cast" ${at} data-t="${t}"${R.mp<k&&!(pv&&R.hp>2*k)?' disabled':''}>${l} · ${pv?2*k+' PV':ap?'10 ou 20 PM':k+(s.xt?'':' PM')}</button>`};
  return `<div class="ytc"><div class="ytch"><span class="ytg2">${SPN[s.cl]||''}</span><b>${s.of?'✦ ':''}${esc(s.n)}</b>${s.id?`<button type="button" class="fsx" data-ux="qed" data-q="${esc(s.id)}" aria-label="Editar">✎</button>`:''}<button type="button" class="fsx" data-ux="${s.id?'qdel':'spdel'}" ${at} aria-label="Esquecer">✕</button></div>
  <div class="ytcm"><span><small>PM</small>${s.mp}${s.xt?' × T':''}</span><span><small>Alvo</small>${esc(s.al)}</span><span><small>Duração</small>${esc(s.du)}</span>${dm?`<span><small>${/^cura/.test(s.dm)?'Cura':s.tp==='PM'?'Perda de PM':'Dano'}</small>${esc(dm)} ${esc(s.tp&&s.tp!=='PM'?s.tp:'')}</span>`:''}${s.esp?`<span><small>Espécie</small>${esc(s.esp)}</span>`:''}</div>
  <div class="row ytcb">${s.xt?[1,2,3].map(t=>bt(t,t+' alvo'+(t>1?'s':''))).join(''):bt(1,'Lançar')}</div>
  ${s.t||s.op?uDet('Descrição',(s.t||'')+(s.op?'\nOportunidade: '+s.op:'')):''}</div>`};
 const L=c.sp.map(n=>d.SP[n]).filter(Boolean);
 Object.keys(SPN).forEach(k=>{const G=L.filter(s=>s.cl===k);if(G.length)h+=uBox('Feitiços de '+SPN[k],G.map(card).join(''))});
 const qm=R.spMax.qui||0;
 if(qm||c.qsp.length)h+=uBox('Feitiços imitados (Quimerista)',`<div class="usk-h${c.qsp.length>qm?' bad':''}">Guardados: <b>${c.qsp.length} de ${qm}</b></div>
  <p class="ytip">Os ofensivos usam ${c.qat==='mig'?'VIG':'AST'} + VON (escolha na aba Habilid.).</p>${uQui(c).map(card).join('')}<button type="button" class="btn r" data-ux="qadd" style="margin-top:4px">+ Feitiço imitado</button>`);
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-ux="spadd">+ Aprender feitiço</button></div>`;
 return h}
// ---------- lançar um feitiço ----------
// feitiços de cena que podem ficar em você: o que entra em “Efeitos em andamento”
const UEF={'Manto Elemental':{q:'Qual tipo de dano?',o:['ar','raio','terra','fogo','gelo'],f:v=>({x:'Resistência a dano de '+v})},
 'Barreira':{f:()=>({x:'Sua Defesa conta como 12, se for menor',fx:{d12:1}})},'Aura':{f:()=>({x:'Sua Defesa Mágica conta como 12, se for menor',fx:{m12:1}})},
 'Despertar':{q:'Qual atributo?',o:AK.map(k=>AN[k]),f:(v,i)=>({fx:{[AK[i]]:1}})},
 'Reforçar':{q:'Imune a qual status?',o:['Atordoado','Enfurecido','Envenenado','Abalado','Lento','Fraco'],f:v=>({x:'Imune a '+v.toLowerCase(),imu:v})},
 'Misericórdia':{f:()=>({x:'Se você for cair a 0 PV, fica com 1 PV e o efeito acaba',mis:1})},
 'Espelho':{f:()=>({x:'O próximo feitiço ofensivo contra você atinge quem lançou; então o efeito acaba'})},
 'Aceleração':{f:()=>({x:'Uma ação extra em cada turno seu; acaba depois de duas',fx:{ac:2},mn:{l:'Usei a ação extra',k:'ac',v:1}})},
 'Adivinhação':{eu:1,f:()=>({x:'Obrigue alguém a rolar de novo os dois dados; acaba depois de duas vezes',fx:{ad:2},mn:{l:'Usei uma vez',k:'ad',v:1}})}};
const ARMF={'Arma Elemental':['ar','raio','terra','fogo','gelo'],'Arma Sombria':['sombrio'],'Arma Espiritual':['luz']};
// abre as opções que o feitiço e as habilidades dão (ou lança direto quando não há nada para escolher)
function castAbre(c,s,tg,ms){const R=uCalc(c),um=s.xt?tg===1:s.al==='Uma criatura',ro=!s.id,dano=!!s.dm&&!/^cura/.test(s.dm)&&s.tp!=='PM';
 const K={s,tg,ms:ms?1:0,ex:0,w:'',mat:0,um:1,pm:castK(s,tg),em:'',op:0,aw:'',liv:1};
 const cat=R.arcW&&dano&&s.du==='Instantânea'?SL(c,'Cataclismo'):0,lam=s.of&&um?SL(c,'Lâmina Mágica'):0,LW=lam?uWps(c,R).filter(w=>LAMC.includes(w.cat)):[],mat=hasH(c,'Matemágica')&&s.al==='Uma criatura',ap=ro&&s.n==='Aposta',ef=ro&&window.FCEF?UEF[s.n]:null,wf=ro&&window.FCEF?ARMF[s.n]:null,WE=wf?uWps(c,R):ro&&s.n==='Golpe Planador'?uWps(c,R).filter(w=>!w.dist):[];
 if(ef&&ef.eu){K.em='eu';if(!mat){castFaz(c,K);return}}
 if(!cat&&!LW.length&&!mat&&!s.dm2&&!ap&&!ef&&!WE.length){castFaz(c,K);return}
 if(ap)K.pm=R.mp>=20?20:10;if(ef&&!K.em)K.em='eu';if(WE.length)K.aw=WE[0].id;
 const tot=()=>(K.pm+K.ex)*(K.mat?2:1),paga=()=>{const t=tot();return R.mp>=t||(has(c,'Vismagus')&&R.hp>2*t)};
 const des=()=>{const L=[];const bl=(t,b,x)=>L.push(`<label style="margin-top:10px">${t}</label>${uBts(b)}${x?`<p class="ytip">${x}</p>`:''}`);
  if(ap)bl('Quantos PM?',[10,20].map(v=>uBt(v+' PM · '+v/10+(v>10?' dados':' dado'),'pm:'+v,K.pm===v,R.mp<v&&!has(c,'Vismagus'))),'Você rola um dado de VON a cada 10 PM e escolhe um deles.');
  if(s.dm2){const a=spX(c,R,s,ms).v+spLv(R,s)+K.ex/2;bl('Em quem?',[uBt('Uma criatura: '+(+s.dm+a),'um:1',K.um),uBt('Quantas quiser: '+(+s.dm2+a)+' em cada','um:0',!K.um)])}
  if(cat)bl('Cataclismo: PM a mais',Array.from({length:cat+1},(_,i)=>uBt(i?'+'+10*i+' PM (+'+5*i+' de dano)':'Nenhum','ex:'+10*i,K.ex===10*i,!!i&&R.mp<(K.pm+10*i)*(K.mat?2:1))));
  if(LW.length){const po=tot()<=10*lam;if(!po)K.w='';bl('Lâmina Mágica: testar com',[uBt('AST + VON','w:',!K.w)].concat(LW.map(w=>uBt(esc(w.n)+' ('+AB[w.a1]+' + '+AB[w.a2]+(n0(w.b)?' '+sg(n0(w.b)):'')+')','w:'+w.id,K.w===w.id,!po))),po?'':'O custo passou de '+10*lam+' PM, o máximo do seu NP.')}
  if(mat)bl('Matemágica',[uBt('Uma criatura','mat:0',!K.mat),uBt('Todas com o atributo escolhido (dobro dos PM)','mat:1',!!K.mat,R.mp<2*(K.pm+K.ex)&&!has(c,'Vismagus'))],K.mat?'Escolha um atributo e um tamanho de dado: o feitiço pega todos na cena com esse atributo nesse tamanho.':'');
  if(ef&&!ef.eu){bl('Você é um dos alvos?',[uBt('Sim, pôr nos meus efeitos','em:eu',K.em==='eu'),uBt('Não','em:n',K.em!=='eu')]);if(ef.o&&K.em==='eu')bl(ef.q,ef.o.map((o,i)=>uBt(esc(o),'op:'+i,K.op===i)))}
  if(WE.length&&!wf)bl('Atacar com qual arma?',WE.map(w=>uBt(esc(w.n)+(w.cat==='Briga'||w.cat==='Lança'?' (+5 de dano)':''),'aw:'+w.id,K.aw===w.id)));
  else if(WE.length){bl('Em qual arma?',WE.map(w=>uBt(esc(w.n),'aw:'+w.id,K.aw===w.id)).concat(uBt('Arma de outra pessoa','aw:',!K.aw)));if(wf.length>1)bl('Qual tipo de dano?',wf.map((o,i)=>uBt(o,'op:'+i,K.op===i)));if(K.aw)bl('Atacar com ela na mesma ação?',[uBt('Sim','liv:1',K.liv),uBt('Não','liv:0',!K.liv)])}
  const t=tot(),v=R.mp<t&&has(c,'Vismagus');return L.join('')+uFim('Lançar · '+(v?2*t+' PV':t+' PM')+(ms?' + '+uPi(c,2)+' PI':''),'ok',!paga())};
 uForm(s.n,des(),a=>{const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=a.slice(i+1);if(k==='ok'){uPkClose();castFaz(c,K);return}
  if(k==='w'||k==='em'||k==='aw')K[k]=v;else K[k]=+v;uFormSet(des())})}
function castFaz(c,K){const s=K.s,R=uCalc(c),ro=!s.id,cost=(K.pm+K.ex)*(K.mat?2:1),pi=K.ms?uPi(c,2):0;let vis=0;
 if(pi&&R.ip<pi){toast('PI insuficientes');return}
 if(R.mp<cost){if(!has(c,'Vismagus')){toast('PM insuficientes');return}if(R.hp<=cost*2){toast('Vismagus: PV insuficientes');return}vis=cost*2}
 if(vis)setR(c,R,'hp',R.hp-vis);else setR(c,R,'mp',R.mp-cost);if(pi)setR(c,R,'ip',R.ip-pi);
 const pago=[vis?'Vismagus: −'+vis+' PV':'−'+cost+' PM',pi?'−'+pi+' PI':''].filter(Boolean).join(', ');
 const w=K.w&&uWps(c,R).find(x=>x.id===K.w),op=s.op?'Oportunidade: '+s.op:'';
 save();uRender();const R2=uCalc(c),x=spX(c,R2,s,K.ms),ex=[x.t,K.ex?'Cataclismo '+sg(K.ex/2):''].filter(Boolean).join(', ');
 if(s.of){const b=c.x.mag+uE(c,'mag')+(R2.arcW?2*SL(c,'Artilharia Mágica'):0)+(w?n0(w.b):0),m=/^(?:RA|HR)\+(\d+)$/.exec(s.dm||''),fx=/^\d+$/.test(s.dm||'')?+s.dm:0,pm=s.tp==='PM',dr=ro&&/^Drenar (Espírito|Vigor)$/.exec(s.n);
  const pat=s.cl==='qui'&&s.dm&&!pm&&has(c,'Patogênese')?'Patogênese: '+(s.esp?s.esp.toLowerCase():'mesma espécie')+' fica envenenada':'';
  uCheck(c,R2,s.n,w?w.a1:s.cl==='qui'&&c.qat==='mig'?'mig':'ins',w?w.a2:'wlp',b,{dm:m?+m[1]+x.v+K.ex/2:fx?fx+x.v+K.ex/2:null,hr0:!!fx,tp:s.tp,dt:pm?'Perda de PM':'',note:'Compare com a Defesa Mágica · '+pago,dnote:[pm?'':ex?'Já soma '+ex:'',op,pat].filter(Boolean).join(' · '),
   rr:dr?r=>({l:'Recuperar metade',fn:()=>{const k=dr[1]==='Vigor'?'hp':'mp';if(vis&&k==='hp'){toast('Pago com Vismagus: você não recupera PV com este feitiço');return}uAsk(s.n,'Quantos '+UPT[k]+' o alvo perdeu?',0,v=>{const t=uRec(c,k,Math.floor(v/2));save();uRender();toast(s.n+': '+t)},{v:r.dv,tx:'Se ele tinha Resistência ou menos '+UPT[k]+' que isso, corrija o número.',ok:'Recuperar metade'})}}):null});return}
 // sem teste
 const al=!/^(Você|Especial|Uma arma)/.test(s.al),aj=[];if(al&&R2.arcW&&SL(c,'Poder de Cura')&&c.lacos.length)aj.push('Poder de Cura: cada aliado alvo recupera mais '+SL(c,'Poder de Cura')*c.lacos.length+' PV');
 if(al&&R2.arcW&&has(c,'Magia de Suporte')){const L=c.lacos.filter(l=>uForca(l));if(L.length)aj.push('Magia de Suporte: um aliado com Laço soma a força do Laço no próximo teste')}
 const cu=spCu(R2,s);
 if(cu){const v=cu+(K.ms?5*SL(c,'Fórmula Secreta'):0);if(window.fcRoll)fcRoll({t:s.n,d:[],b:0,tot:v,sub:'PV para cada alvo',note:[pago].concat(aj).join(' · '),sys:'fu',rr:vis?null:{l:'Curar em mim',fn:()=>{const t=uRec(c,'hp',v);save();uRender();toast(s.n+': '+t)}}});else toast(s.n+': cada alvo recupera '+v+' PV');return}
 if(/^\d+$/.test(s.dm||'')){const bs=K.um||!s.dm2?+s.dm:+s.dm2,lv=spLv(R2,s),t=bs+lv+x.v+K.ex/2;if(window.fcRoll)fcRoll({t:s.n,d:[],b:0,tot:t,sub:'Dano '+(s.tp||'')+(s.dm2?K.um?' em uma criatura':' em cada criatura':''),note:[lv?'nível '+R2.nv+' +'+lv:'',ex,pago].filter(Boolean).join(' · '),sys:'fu'});else toast(s.n+': '+t+' de dano');return}
 if(ro&&s.n==='Aposta'){aposta(c,Math.max(1,Math.floor(K.pm/10)),pago);return}
 if(ro&&ARMF[s.n]&&K.aw){const a=uWps(c,R2).find(y=>y.id===K.aw),tp=ARMF[s.n][K.op]||ARMF[s.n][0];if(a){c.ef=c.ef.filter(y=>!(y.w===a.id&&y.tpw));uEf(c,{n:s.n+': '+a.n,a:'mg',w:a.id,tpw:tp,x:'Todo dano da arma é de '+tp});uRender();if(K.liv){uAtk(c,a,{t:s.n+' ('+a.n+')',note:'Ataque grátis · '+pago});return}toast(s.n+': '+pago+' · '+a.n+' causa dano de '+tp);return}}
 if(ro&&s.n==='Golpe Planador'&&K.aw){const a=uWps(c,R2).find(y=>y.id===K.aw);if(a){uAtk(c,a,{t:s.n+' ('+a.n+')',xd:a.cat==='Briga'||a.cat==='Lança'?5:0,note:'Alcança quem voa e derruba se acertar · '+pago});return}}
 const e=ro&&UEF[s.n];if(e&&K.em==='eu'&&window.FCEF){const o=e.o?e.o[K.op]:'';uEf(c,Object.assign({n:s.n+(o&&s.n!=='Despertar'?' ('+o.toLowerCase()+')':''),a:'mg'},e.f(o,K.op)));const L=uLim(c);save();uRender();toast(s.n+': '+pago+' · está nos seus efeitos'+(L.length?' · '+L.join(', ')+' removido':'')+(aj.length?' · '+aj.join(' · '):''));return}
 toast(s.n+': '+pago+(aj.length?' · '+aj.join(' · '):''))}
// Aposta: rola 1 ou 2 dados de VON e a pessoa escolhe um
function aposta(c,n,pago){const R=uCalc(c),f=R.cur.wlp,D0=Array.from({length:n},()=>uRnd(f)),TY=['ar','raio','sombrio','terra','fogo','veneno'];
 const tx=v=>v===1?'você perde metade dos seus PV e dos seus PM':v<=3?'todos na cena ficam envenenados, você também':v<=6?'todos na cena ficam lentos, você também':v<=8?'até três criaturas recuperam 50 PV e todos os status':'quantas criaturas você quiser sofrem '+(30+uDx(c,R,'sp').v)+' de dano (o tipo sai no d6)';
 uForm('Aposta',`<p class="ytip">${esc(pago)}. ${n>1?'Escolha um dos dados do d'+f+':':'Resultado no d'+f+':'}</p><div class="ualq">${D0.map((v,i)=>uBt(`<b>${v}</b> ${esc(tx(v))}`,'d:'+v+':'+i,1)).join('')}</div><p class="ytip">Toque no resultado para aplicar na ficha.</p>`,a=>{const v=+a.split(':')[1],q=uCalc(c);uPkClose();let m='';
  if(v===1){setR(c,q,'hp',q.hp-Math.floor(q.hp/2));setR(c,q,'mp',q.mp-Math.floor(q.mp/2));m='−'+Math.floor(q.hp/2)+' PV e −'+Math.floor(q.mp/2)+' PM'}
  else if(v<=6){const st=v<=3?'Envenenado':'Lento';if(uImu(c).includes(st))m='todos menos você (imune)';else{if(!c.st.includes(st))c.st.push(st);m='todos ficam '+(v<=3?'envenenados':'lentos')+', você também'}}
  else if(v<=8){save();uRender();uForm('Aposta: cura',`<p>Até três criaturas recuperam 50 PV e todos os status. Você é uma delas?</p>${uFim('Sim, em mim','eu')}`,()=>{uPkClose();c.st=[];const t=uRec(c,'hp',50);save();uRender();toast('Aposta: '+t+' e status removidos')});return}
  else{const k=uRnd(6),x=uDx(c,q,'sp');if(window.fcRoll)fcRoll({t:'Aposta: dano',d:[{f:6,v:k}],b:0,tot:30+x.v,sub:'dano de '+TY[k-1],note:x.t?'Já soma '+x.t:'Em quantas criaturas você quiser',sys:'fu'});save();uRender();return}
  save();uRender();toast('Aposta: '+m)})}
const uForca=l=>(l.e||[]).filter(Boolean).length;
// ---------- Quimerista: anotar um feitiço imitado ----------
const uQui=c=>c.qsp.map(s=>Object.assign({cl:'qui'},s));
const ESPS=c=>['Fera','Monstro','Planta'].concat(hasH(c,'Domínio Quimérico')?['Construto','Demônio','Elemental','Morto-vivo']:[]);
function quiForm(c,s,novo){const m=/^(RA|HR|cura)?\+?(\d+)$/.exec(s.dm||''),dk=!s.dm?'':m&&/^cura/.test(s.dm)?'c':m&&m[1]?'r':'f',dv=m?m[2]:'';
 const op=(id,v,L)=>`<select id="${id}">${L.map(([k,l])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`,ES=ESPS(c);if(s.esp&&!ES.includes(s.esp))ES.push(s.esp);
 uForm(novo?'Feitiço imitado':'Editar feitiço',`<div><label>Nome</label><input id="uqn" value="${esc(s.n||'')}" maxlength="60" placeholder="Nome do feitiço"></div>
  <div class="g2" style="margin-top:6px"><div><label>Custo em PM</label><input id="uqm" type="number" inputmode="numeric" min="0" value="${n0(s.mp)}"></div><div><label>Espécie da criatura</label>${op('uqe',s.esp||'Fera',ES.map(x=>[x,x]))}</div></div>
  <div class="g2" style="margin-top:6px"><div><label>Alvo</label>${op('uqa',s.xt?'x':s.al,[['x','Até três criaturas (× T)'],['Uma criatura','Uma criatura'],['Você','Você'],['Especial','Especial']])}</div><div><label>Duração</label>${op('uqd',s.du,[['Instantânea','Instantânea'],['Cena','Cena']])}</div></div>
  <div class="g3" style="margin-top:6px"><div><label>Causa</label>${op('uqk',dk,[['','Nem dano nem cura'],['r','Dano RA +'],['f','Dano fixo'],['c','Cura']])}</div><div><label>Valor</label><input id="uqv" type="number" inputmode="numeric" min="0" value="${dv}" placeholder="0"></div><div><label>Tipo</label>${op('uqt',s.tp||'físico',TPS.concat('PM').map(x=>[x,x==='PM'?'perda de PM':x]))}</div></div>
  <label class="fck" style="margin-top:10px!important"><input type="checkbox" id="uqo"${s.of?' checked':''}> Ofensivo (✦): faz Teste de Magia</label>
  <div style="margin-top:8px"><label>O que ele faz</label><textarea id="uqx" rows="3">${esc((s.t||'')+(s.op?'\nOportunidade: '+s.op:''))}</textarea></div>${uFim('Guardar','ok')}`,a=>{if(a!=='ok')return;
  const g=id=>{const e=document.getElementById(id);return e?e.type==='checkbox'?e.checked:e.value:''},n=String(g('uqn')).trim();if(!n){toast('Escreva o nome do feitiço');return}
  const k=g('uqk'),v=nn(g('uqv')),x=g('uqa')==='x',o={id:s.id||uUid(),n,mp:nn(g('uqm')),xt:x?1:0,of:g('uqo')?1:0,al:x?'Até três criaturas':g('uqa'),du:g('uqd'),dm:!k||!v?'':k==='r'?'RA+'+v:k==='c'?'cura'+v:String(v),tp:k&&k!=='c'&&v?g('uqt'):'',esp:g('uqe'),t:String(g('uqx')).trim(),op:''};
  const i=c.qsp.findIndex(y=>y.id===o.id);if(i<0)c.qsp.push(o);else c.qsp[i]=o;save();uPkClose();uRender();const mx=uCalc(c).spMax.qui||0;toast(c.qsp.length>mx?'Guardado, mas passou do limite de '+mx:n+' guardado')})}
function quiAdd(c){const novo={n:'',mp:10,xt:0,of:1,al:'Uma criatura',du:'Instantânea',dm:'',tp:'físico',t:'',op:''};
 uPk({t:'Feitiço imitado',note:'Escolha um parecido com o que a criatura usou, para já vir preenchido, ou escreva do zero.',cats:Object.values(SPN).slice(0,3),items:[{k:'',n:'Escrever do zero',r:'Você preenche tudo',t:'Abre o formulário vazio.'}].concat(UD.sp.filter(s=>!s.dm2&&s.n!=='Esperança').map(s=>({k:s.n,n:(s.of?'✦ ':'')+s.n,c:SPN[s.cl],r:s.mp+(s.xt?' × T':'')+' PM',t:s.t}))),
  on:k=>{const b=k&&UD.SP[k];const o=b?{n:b.n,mp:b.mp,xt:b.xt,of:b.of,al:b.al,du:b.du,dm:b.n==='Curar'?'cura'+(uCalc(c).nv>=40?60:uCalc(c).nv>=20?50:40):b.dm,tp:b.tp,t:b.t,op:b.op}:novo;quiForm(c,o,1)}})}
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
 return `<div class="yliv">${tabs}${d.reg.map(r=>uDet(r[0],r[1])).join('')}${uDet('Engenhocas do Inventor',engTx())}${NOTA}</div>`}
// texto das engenhocas para a aba Regras
const engTx=()=>`■ Alquimia
${MIX.map(([n,ip,k])=>'• '+n+': '+ip+' PI, role '+k+'d20, um para o alvo e outro para o efeito.').join('\n')}
■ Alvo da mistura
${['1 a 6','7 a 11','12 a 16','17 a 20'].map((r,i)=>'• '+r+': '+ALT[i].toLowerCase()+'.').join('\n')}
■ Efeito da mistura
• Qualquer dado: 20 de dano de veneno, ou recupera 30 PV.
• 1: Destreza e Vigor contam como um dado maior até o fim do seu próximo turno.
• 2: o mesmo com Astúcia e Vontade.
• 3 a 8: 20 de dano de ar (3), raio (4), sombrio (5), terra (6), fogo (7) ou gelo (8). São 30 a partir do nível 20 e 40 a partir do nível 40.
• 9 a 11: Resistência até o fim da cena a ar e fogo (9), raio e gelo (10) ou sombrio e terra (11).
• 12: enfurecido. 13: envenenado. 14: atordoado, abalado, lento e fraco.
• 15: se livra de todos os status.
• 16 e 17: 50 PV e 50 PM. 18: 100 PV. 19: 100 PM. 20: 100 PV e 100 PM.
■ Infusões (2 PI, depois de acertar um ataque)
${[1,2,3].map(g=>'• '+GRA[g]+': '+INF.filter(x=>x[2]===g).map(x=>x[0]+(x[1]?' ('+x[1]+')':'')).join(', ')+'.').join('\n')}
Cada uma dá +5 de dano e muda o tipo. Veneno também envenena. Vampiro não soma dano: você recupera metade dos PV que o alvo perdeu, em PV ou PM.
■ Magitec
• Básico: controle um construto soldado com 10 PM e um teste oposto de AST + AST.
• Avançado: magicanhão por 3 PI (DES + AST +1, RA + 10).
• Superior: magiesferas por 2 PI, que lançam feitiços dos seus protótipos (3, +2 no nível 20 e +2 no nível 40). Os PM do feitiço também são pagos.`;
// ---------- seletor ----------
function uPk(o){UPK=Object.assign({q:'',cat:''},o);uPkDraw()}
// janela com botões próprios: act(ação,botão) recebe o data-uf do botão tocado
function uForm(t,html,act){uPk({t,items:[],form:html,act})}
const uFormSet=h=>{if(!UPK)return;UPK.form=h;const b=document.querySelector('#ypk .ypkb');if(b)b.innerHTML=h};
function uPkClose(){UPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>{if(!UPK)w.remove()},180)}document.body.style.overflow=''}
const uPkItems=()=>{const q=norm(UPK.q);return UPK.items.filter(x=>(!UPK.cat||x.c===UPK.cat)&&(!q||norm(x.n+' '+(x.c||'')).includes(q))).slice(0,200)};
const uPkList=()=>{const L=uPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||uTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function uPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(w&&!w._fu){w.remove();w=null}
 if(!w){w=document.createElement('div');w.id='ypk';w._fu=1;document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!UPK)return;const fb=e.target.closest('[data-uf]');if(fb&&UPK.act){if(!fb.disabled)UPK.act(fb.dataset.uf,fb);return}if(e.target===w){uPkClose();if(uc)uRender();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(UPK.on)UPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){uPkClose();if(uc)uRender()}});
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
 document.querySelectorAll('[data-ind]').forEach(b=>b.addEventListener('click',()=>{const t=uRec(c,b.dataset.ind,5*v);save();uPkClose();uRender();toast(t)}))};
// o que soma no último ataque depois do acerto
function posAtk(c,k){const la=ULA&&ULA.id===c.id?ULA:null;if(!la)return;
 const fim=(n,v,tx,tp)=>{const o=la.dm;la.dm+=v;la.ad.push(k);if(tp&&!la.fix)la.tp=tp;la.tx=[la.tx,tx].filter(Boolean).join(' · ');save();uRender();if(window.fcRoll)fcRoll({t:n+': '+la.n,d:[],b:0,tot:la.dm,sub:o+(v?' + '+v:''),note:'Dano '+la.tp+' · '+tx,sys:'fu'});else toast(n+': '+la.dm)};
 if(k==='baixo'){const n=SL(c,'Golpe Baixo');uAsk('Golpe Baixo','Quantos efeitos de status o alvo tem?',6,v=>{if(v)fim('Golpe Baixo',n+v,'Golpe Baixo +'+(n+v))},{v:1,tx:'Só vale contra um único alvo.',ok:'Somar'});return}
 if(k==='temp'){uForm('Golpe Tempestade',`<p class="ytip">Você fez um ataque corpo a corpo com multi e escolheu um só alvo. Qual era o multi?</p>${uBts([uBt('Multi 2: +5','5',1),uBt('Multi 3 ou mais: +10','10',1)])}`,v=>{uPkClose();fim('Golpe Tempestade',+v,'Golpe Tempestade +'+v)});return}
 if(k==='dest'){const L=c.lacos.map((l,i)=>[l,i]).filter(([l])=>uForca(l));if(!L.length){toast('Você ainda não tem Laço com emoção marcada');return}const R=uCalc(c),m=Math.floor(R.hp/2);uForm('Destruidor de Corações',`<p class="ytip">Perca metade dos seus PV (−${m}) para somar 10 × a força do Laço com o alvo. Uma vez por turno.</p><label>Laço com o alvo</label>${uBts(L.map(([l,i])=>uBt(esc(l.n||'Laço')+': +'+10*uForca(l),'l:'+i,1)))}`,v=>{const l=c.lacos[+v.slice(2)];uPkClose();if(!l)return;const Q=uCalc(c);setR(c,Q,'hp',Q.hp-m);fim('Destruidor de Corações',10*uForca(l),'Destruidor de Corações +'+10*uForca(l)+' (−'+m+' PV)')});return}
 if(k==='inf'){const pi=uPi(c,2),L=INF.filter(x=>x[2]<=c.eng.inf);uForm('Infusão',`<p class="ytip">−${pi} PI no ataque que acertou. +5 de dano e o tipo muda${la.fix?' (neste ataque o tipo não pode mudar)':''}.</p>${uBts(L.map(x=>uBt(x[0]+(x[1]?': '+x[1]:': recuperar metade'),'i:'+x[0],1)))}`,v=>{const x=INF.find(y=>y[0]===v.slice(2));uPkClose();const Q=uCalc(c);if(!x||Q.ip<pi)return;
   if(x[0]==='Vampiro'){uForm('Infusão Vampiro',`<div><label>Quantos PV o alvo perdeu?</label><input id="uaskv" type="number" inputmode="numeric" min="0" value="${la.dm}"></div><p class="ytip">Só vale se o ataque teve um único alvo. Você recupera metade.</p>${uBts([uBt('Em PV','hp',1),uBt('Em PM','mp',1)])}`,q=>{const n=Math.floor(nn(document.getElementById('uaskv').value)/2);uPkClose();const Z=uCalc(c);setR(c,Z,'ip',Z.ip-pi);la.ad.push('inf');const t=uRec(c,q,n);la.tx=[la.tx,'Vampiro '+t].filter(Boolean).join(' · ');save();uRender();toast('Infusão Vampiro: −'+pi+' PI, '+t)});return}
   setR(c,Q,'ip',Q.ip-pi);fim('Infusão '+x[0],5,'Infusão '+x[0]+' +5'+(x[0]==='Veneno'?', e o alvo fica envenenado':''),x[1])});return}}
const arcFim=c=>{const n=c.arcOn;c.arcOn='';if(window.FCEF)FCEF.end(c,x=>x.arc&&x.n===n)};
// Sofrer dano: a Maestria Defensiva tira primeiro; depois entra a Resistência ou a Vulnerabilidade
function danoAbre(c){let af=uE(c,'res')?1:0;const AF=['Normal','Resistência (metade)','Vulnerável (dobro)'],bs=()=>AF.map((l,i)=>uBt(l,'af:'+i,af===i)).join('');
 const conta=v=>{const b=Math.max(0,v-uCalc(c).mdr);return af===1?Math.floor(b/2):af===2?b*2:b};
 uForm('Sofrer dano',`<div><label>Quanto de dano?</label><input id="uaskv" type="number" inputmode="numeric" min="0"></div><label style="margin-top:10px">Esse tipo de dano em você</label><div class="upairs" id="udaf">${bs()}</div><p class="ytip" id="udtx"></p>${uFim('Aplicar','ok')}`,a=>{
  const i=document.getElementById('uaskv'),v=nn(i&&i.value);if(a!=='ok'){af=+a.slice(3);document.getElementById('udaf').innerHTML=bs();mostra();return}
  uPkClose();sofre(c,conta(v),v)});
 const i=document.getElementById('uaskv'),mostra=()=>{const v=nn(i.value),R=uCalc(c),p=document.getElementById('udtx');if(p)p.textContent=v?'Você perde '+conta(v)+' PV'+(R.mdr?' (Maestria Defensiva tira '+Math.min(v,R.mdr)+')':'')+'.':uE(c,'res')?'Você está defendendo: Resistência a todos os tipos.':''};
 i.addEventListener('input',mostra);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const v=nn(i.value);uPkClose();sofre(c,conta(v),v)}});mostra();setTimeout(()=>{try{i.focus()}catch(e){}},60)}
function sofre(c,n,v,sem){const R=uCalc(c),tv=Math.min(c.r.tpv,n);c.r.tpv-=tv;n-=tv;let m=c.ef.find(x=>x.mis),hp=R.hp-n,ms=tv?' · '+tv+' nos temporários':'';
 if(hp<=0&&R.hp>0&&n){if(m){FCEF.end(c,x=>x===m);hp=1;ms=' · Misericórdia: ficou com 1 PV'}
  else if(!sem&&hasH(c,'Inquebrável')){uForm('Você ia cair a 0 PV',`<p>Inquebrável vale uma vez por cena: ficar com 1 PV?</p><div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px;flex-wrap:wrap">${uBt('Cair a 0 PV','n')}${uBt('Ficar com 1 PV','s',1)}</div>`,a=>{uPkClose();if(a==='s'){const Q=uCalc(c);setR(c,Q,'hp',1);save();uRender();toast('Inquebrável: você ficou com 1 PV')}else sofre(c,n,v,1)});return}}
 setR(c,R,'hp',Math.max(0,hp));const ab=SL(c,'Absorver PM');if(ab&&n)ms+=' · Absorver PM: '+uRec(c,'mp',2*ab);
 save();uRender();const Q=uCalc(c);toast((n?'−'+n+' PV':'Nenhum dano')+(R.mdr&&v?' (Maestria Defensiva −'+Math.min(v,R.mdr)+')':'')+ms+(Q.inCrise&&!R.inCrise?' · Você entrou em Crise!':'')+(Q.hp<=0?' · 0 PV: renda-se ou se sacrifique':''))}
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
 if(a==='st'){const p=d.p;let dv=+d.d;
  if(p==='r.hp'||p==='r.mp'||p==='r.ip'){const k=p.slice(2);if(k==='hp'&&dv<0){const t=Math.min(-dv,c.r.tpv);c.r.tpv-=t;dv+=t}setR(c,R,k,R[k]+dv)}
  else if(p==='fp')c.fp=Math.max(0,c.fp+dv);
  else if(p==='sorte')c.sorte=cl(c.sorte+dv,1,20);
  else if(p==='comp.hp'){const mx=compMx(c,R),v=cl((c.comp.hp==null?mx:n0(c.comp.hp))+dv,0,mx);c.comp.hp=v===mx?null:v}
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=50)return;x.nv=cl(x.nv+dv,1,10)}
  save();uRender();return}
 if(a==='die'){c.a[d.k]=+d.v;save();uRender();return}
 if(a==='chk'){uCheck(c,R,'Teste de '+AB[d.a]+' + '+AB[d.b],d.a,d.b,0);return}
 if(a==='est'){const b=SL(c,'Focado'),lp=SL(c,'Lampejo de Saber');uCheck(c,R,'Estudar (AST + AST)','ins','ins',b,{note:(t,x)=>(t>=13?'Informação detalhada':t>=10?'Informação completa':t>=7?'Informação básica':'Nada de novo')+(lp&&t>=13?' · Lampejo de Saber: até '+lp+' pergunta'+(lp>1?'s':''):'')});return}
 if(a==='ini'){uCheck(c,R,'Iniciativa (DES + AST)','dex','ins',R.ini,{note:'Líder do grupo: contra a maior Iniciativa dos inimigos. Quem ajuda: dificuldade 10.'});return}
 if(a==='guard'){if(uGua(c)){uRender();toast('Defender: Resistência a todo dano até o começo do seu próximo turno')}return}
 if(a==='st1'){const i=c.st.indexOf(d.n);if(i<0){if(uImu(c).includes(d.n)){toast('Você está imune a '+d.n.toLowerCase()+' agora');return}c.st.push(d.n)}else c.st.splice(i,1);save();uRender();return}
 if(a==='lvup'){if(c.xp<10||R.nv>=50)return;c.xp-=10;UT='cls';save();if(window.pcWinOn&&pcWinOn()&&window.pcOpenPanel)pcOpenPanel('cls');else uRender();window.scrollTo(0,0);toast('Escolha a classe que sobe de nível (+1 PV e +1 PM já entram).');return}
 if(a==='fpuse'){if(!c.fp)return;c.fp--;save();uRender();toast('1 Ponto de Fabula gasto: role de novo ou some a força do Laço');if(SL(c,'Espírito Indomável'))indom(c,R);return}
 if(a==='dano'){danoAbre(c);return}
 if(a==='cura'){uAsk('Curar','Quantos PV?',0,v=>{if(!v)return;const t=uRec(c,'hp',v);save();uRender();toast(t)},{ok:'Curar'});return}
 if(a==='desc'){c.r.hp=null;c.r.mp=null;c.r.tpv=0;c.st=[];if(window.FCEF)FCEF.end(c,()=>true);c.ef=[];c.arcOn='';if(c.comp)c.comp.hp=null;ULA=null;save();uRender();toast('Descanso: PV e PM cheios, status e efeitos removidos');return}
 if(a==='sk'){const x=c.cls[+d.i];const K=CLS(x.id);const s=K&&K.sk.find(z=>z.n===d.n);if(!s)return;const v=cl(n0(x.sk[d.n])+(+d.d),0,s.mx);if(v)x.sk[d.n]=v;else delete x.sk[d.n];if(d.n==='Engenhocas'){if(!v)c.eng=null;else if(!c.eng)c.eng={alq:0,inf:0,mag:0}}save();uRender();return}
 if(a==='cadd'){const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1,sk:{}});save();uRender();return}
 if(a==='cdel'){if(c.cls.length<=1){toast('A ficha precisa de pelo menos uma classe');return}c.cls.splice(+d.i,1);save();uRender();return}
 if(a==='heradd'){const mast=c.cls.filter(x=>x.nv>=10).map(x=>(CLS(x.id)||{}).n);uPk({t:'Habilidades Heroicas',note:mast.length?'Classes dominadas: '+mast.join(', ')+'.':'Você ainda não dominou nenhuma classe (nível 10). Pode anotar mesmo assim.',items:D().her.map(H=>({k:H[0],n:H[0],c:H[1]?'Exige classe':'Para todos',r:H[1]||'',t:H[2],dis:nH(c,H[0])>=hMax(H[0])?'Já tem':''})),on:k=>{if(nH(c,k)<hMax(k))c.her.push(k);const H=D().her.find(x=>x[0]===k);if(H&&/^sp:/.test(H[3])){const n=H[3].slice(3);if(!c.sp.includes(n))c.sp.push(n)}save();uPkClose();uRender();toast(k+' adicionada')}});return}
 if(a==='herdel'){const H=D().her.find(x=>x[0]===c.her[+d.i]);c.her.splice(+d.i,1);if(H&&/^sp:/.test(H[3]))c.sp=c.sp.filter(n=>n!==H[3].slice(3));save();uRender();return}
 if(a==='arcadd'){uPk({t:'Vincular Arcano',items:D().arc.map(A=>({k:A[0],n:A[0],r:A[1],html:`<p><b>Fusão:</b> ${esc(A[2])}</p><p><b>Dispensa:</b> ${esc(A[3])}</p>`,dis:c.arc.includes(A[0])?'Já tem':''})),on:k=>{if(!c.arc.includes(k))c.arc.push(k);save();uPkClose();uRender()}});return}
 if(a==='arcdel'){const n=c.arc[+d.i];if(c.arcOn===n)arcFim(c);c.arc.splice(+d.i,1);save();uRender();return}
 if(a==='arcon'){const cost=Math.max(0,40-(R.inCrise?5*SL(c,'Arcano de Emergência'):0));if(R.mp<cost){toast('PM insuficientes');return}setR(c,R,'mp',R.mp-cost);
  const A=D().arc.find(x=>x[0]===d.n);uEf(c,{n:d.n,a:'pw',arc:1,x:A?A[2]:''});c.arcOn=d.n;const rg=5*SL(c,'Regeneração Arcana'),t=rg?uRec(c,'hp',rg):'',L=uLim(c);save();uRender();toast(d.n+' invocado: −'+cost+' PM'+(t?', '+t:'')+(L.length?', '+L.join(', ').toLowerCase()+' removido':''));return}
 if(a==='arcoff'){const A=D().arc.find(x=>x[0]===d.n);arcFim(c);save();uRender();if(!A)return;const x=uDx(c,uCalc(c),'arc'),nb=R.nv>=40?20:R.nv>=20?10:0,cu=R.nv>=40?60:R.nv>=20?50:40,dn=/30 de /.test(A[3]),fl=/recuperam 40 PV/.test(A[3]);
  uForm('Dispensa: '+d.n,`<p>${esc(A[3])}</p>${dn?`<p class="ures">Dano: <b>${30+nb+x.v}</b>${nb||x.t?' (já soma '+[nb?'nível '+R.nv+' +'+nb:'',x.t].filter(Boolean).join(', ')+')':''}</p>`:''}${fl?`<p class="ures">Cura: <b>${cu} PV</b> em cada um</p>`:''}<div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px">${fl?uBt('Curar em mim','cu',1):''}<button type="button" class="btn${fl?'':' r'}" data-zpx>Ok</button></div>`,()=>{uPkClose();c.st=c.st.filter(n=>n!=='Envenenado');const t=uRec(c,'hp',cu);save();uRender();toast('Florescer: '+t)});return}
 if(a==='act'){const K=CLS(d.c);const s=K&&K.sk.find(z=>z.n===d.n);if(!s)return;const v=SL(c,s.n),A=s.act;
  if(A.fp){if(c.fp<A.fp){toast('Sem Pontos de Fabula');return}c.fp-=A.fp;save();uRender();toast(s.n+': 1 Ponto de Fabula gasto');if(SL(c,'Espírito Indomável'))indom(c,R);return}
  if(A.rec){const t=Object.entries(A.rec).map(([k,m])=>uRec(c,k,m*v)).join(', ');save();uRender();toast(s.n+': '+t);return}
  if(s.n==='Fogo Cruzado'){uAsk(s.n,'Qual foi o resultado do Teste de Precisão dele?',0,x=>{if(!x)return;const Q=uCalc(c);if(Q.mp<x){toast('PM insuficientes: você tem '+Q.mp);return}setR(c,Q,'mp',Q.mp-x);save();uRender();toast('Fogo Cruzado: −'+x+' PM · o ataque falha contra todos')},{tx:s.t,ok:'Usar'});return}
  if(A.k==='var'){const mx=Math.min(A.mx*v,R.mp);if(mx<A.st){toast('PM insuficientes');return}uAsk(s.n,'Quantos PM (de '+A.st+' em '+A.st+', até '+(A.mx*v)+')?',mx,x=>{x=Math.floor(x/A.st)*A.st;if(!x)return;const Q=uCalc(c);setR(c,Q,'mp',Q.mp-x);save();uRender();toast(s.n+': −'+x+' PM ('+x/A.st+' efeito'+(x/A.st>1?'s':'')+')')},{tx:s.t,v:A.st,st:A.st,ok:'Usar'});return}
  if(A.k==='sombra'){uArma(c,s.n,uWps(c,R),w=>{const Q=uCalc(c),fc=Q.cur.mig,r=uRnd(fc);if(r>=Q.hp){setR(c,Q,'hp',0);ULA=null;save();uRender();if(window.fcRoll)fcRoll({t:s.n,d:[{f:fc,v:r}],b:0,tot:r,sub:'−'+r+' PV',note:'Seus PV chegaram a 0: sem ataque.',tone:'fail',sys:'fu'});return}
    setR(c,Q,'hp',Q.hp-r);save();uAtk(c,w,{t:s.n+' ('+(w.n||'arma')+')',xd:v+r,tp:'sombrio',note:'Você perdeu '+r+' PV no d'+fc+'; dano extra '+(v+r)})});return}
  if(A.k==='contra'){uArma(c,s.n,uWps(c,R).filter(w=>!w.dist),w=>uAtk(c,w,{t:s.n+' ('+w.n+')',hr0:1,note:'Só contra quem atacou você (resultado par)'}));return}
  if(A.k==='falcao'){uForm(s.n,`<p class="ytip">Ao Defender sem cobrir ninguém, escolha:</p><div class="ualq">${window.FCEF?uBt('O próximo ataque à distância desta cena causa +'+2*v+' de dano','p',1):''}${uBt('Atacar agora com arco ou arma de fogo (RA conta como 0)','a',1)}</div>`,k=>{uPkClose();uGua(c);
    if(k==='p'){uEf(c,{n:'Olho de Falcão',a:'pw',x:'+'+2*v+' de dano no próximo ataque à distância',fx:{fal:2*v}});uRender();toast('Olho de Falcão: +'+2*v+' no próximo ataque à distância');return}
    uArma(c,s.n,uWps(c,uCalc(c)).filter(w=>w.dist&&(w.cat==='Arco'||w.cat==='Arma de fogo')),w=>uAtk(c,w,{t:s.n+' ('+w.n+')',hr0:1,note:'Ataque grátis'}))});return}
  if(A.k==='alta'){if(R.mp<A.mp){toast('PM insuficientes');return}const W=uWps(c,R),pg=()=>{const Q=uCalc(c);if(Q.mp<A.mp)return false;setR(c,Q,'mp',Q.mp-A.mp);save();return true};
   uForm(s.n,`<p class="ytip">Antes da primeira rodada, por ${A.mp} PM, com +${v} nos testes:</p><label>Ataque grátis</label>${W.length?uBts(W.map((w,i)=>uBt(esc(w.n),'w:'+i,1))):'<p class="mut">Nenhuma arma equipada.</p>'}<label style="margin-top:10px">Atrapalhar ou Objetivo: qual teste?</label>${uBts(PAIRS.map(([x,y])=>uBt(AB[x]+' + '+AB[y],'t:'+x+':'+y)))}`,k=>{const p=k.split(':');uPkClose();if(!pg())return;
    if(p[0]==='w'){uAtk(c,W[+p[1]],{t:s.n+' ('+W[+p[1]].n+')',b:v,note:'Ataque grátis · −'+A.mp+' PM'});return}uRender();uCheck(c,uCalc(c),s.n+' ('+AB[p[1]]+' + '+AB[p[2]]+')',p[1],p[2],v,{note:'Atrapalhar: dificuldade 10 · −'+A.mp+' PM'})});return}
  if(A.k==='brecha'){if(R.mp<A.mp){toast('PM insuficientes');return}uArma(c,s.n,uWps(c,R).filter(w=>!w.dist),w=>{const Q=uCalc(c);setR(c,Q,'mp',Q.mp-A.mp);save();uAtk(c,w,{t:s.n+' ('+w.n+')',nodm:1,note:'Se acertar: destrói o escudo ou a armadura, ou +'+2*v+' em todo dano que ele sofrer até o seu próximo turno · −'+A.mp+' PM'})});return}
  if(A.k==='resistir'){const mx=Math.max(0,...c.lacos.map(uForca));const go=k=>{uGua(c);if(k)uEf(c,{n:'Resistir',a:'pw',r:2,fx:{[k]:1}});const t=v*mx?uRec(c,'hp',v*mx):'';save();uRender();toast(s.n+': '+(t?t+' (NP '+v+' × Laço '+mx+')':'sem Laço, não recupera PV')+(k?' · dado de '+AB[k]+' maior até o fim do seu próximo turno':''))};
   if(!window.FCEF){go('');return}uForm(s.n,`<p class="ytip">Você Defende, recupera NP ${v} × o seu Laço mais forte (${mx}) em PV e trata um atributo como um dado maior até o fim do seu próximo turno.</p><label>Qual atributo?</label>${uBts([uBt('Vigor','mig',1),uBt('Vontade','wlp',1)])}`,k=>{uPkClose();go(k)});return}
  if(A.mp){if(R.mp<A.mp){toast('PM insuficientes');return}setR(c,R,'mp',R.mp-A.mp);save();uRender();
   if(A.chk){const [x,y]=A.chk.split('+');uCheck(c,uCalc(c),s.n,x,y,(A.bsl?v:0),{note:'Teste oposto · −'+A.mp+' PM'+(s.n==='Condenar'?' · se vencer, −'+5*v+' PM no alvo':'')});return}
   if(A.heal){toast(s.n+': −'+A.mp+' PM · o aliado recupera '+A.heal*v+' PV e um atributo dele sobe um dado');return}
   toast(s.n+': −'+A.mp+' PM');return}
  if(A.chk){const [x,y]=A.chk.split('+'),fo=A.ab?SL(c,'Focado'):0,lp=A.ab?SL(c,'Lampejo de Saber'):0;uCheck(c,R,s.n,x,y,(A.bsl?v:0)+fo,{note:s.n==='Roubar Alma'?'Compare com a Defesa Mágica do alvo':A.ab?t=>'Estudar: '+(t>=13?'informação detalhada':t>=10?'informação completa':t>=7?'informação básica':'nada de novo')+(lp&&t>=13?' · Lampejo de Saber: até '+lp+' pergunta'+(lp>1?'s':''):''):'',
    rr:s.n==='Roubar Alma'?()=>({l:'Venci um soldado: +'+v+' PI',fn:()=>{const t=uRec(c,'ip',v);save();uRender();toast('Roubar Alma: '+t)}}):null});return}
  return}
 if(a==='atk'){const w=d.i==='g'?uGem(c):c.wp[+d.i];if(w)uAtk(c,w);return}
 if(a==='duas'){const P=uPares(c,R),go=([x,y])=>uAtk(c,x,{t:'1º ataque: '+(x.n||'arma'),hr0:1,note:'Duas armas: a RA conta como 0 no dano',rr:()=>({l:'2º ataque: '+(y.n||'arma'),fn:()=>uAtk(c,y,{t:'2º ataque: '+(y.n||'arma'),hr0:1,note:'Duas armas: a RA conta como 0 no dano'})})});
  if(!P.length)return;if(P.length===1){go(P[0]);return}uForm('Atacar com as duas armas',`<label>Quais duas?</label>${uBts(P.map(([x,y],i)=>uBt(esc(x.n+' e '+y.n),'p:'+i,1)))}`,k=>{const p=P[+k.slice(2)];uPkClose();if(p)go(p)});return}
 if(a==='pos'){posAtk(c,d.k);return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();uRender();return}
 if(a==='wnew'){const id=uUid();c.wp.push({id,n:'Nova arma',cat:'',a1:'dex',a2:'mig',b:0,dm:4,tp:'físico',dist:0,mao:1,mar:0,eq:1});UJO['w'+id]=1;save();uRender();return}
 if(a==='wadd'){uPk({t:'Armas',items:D().wp.map(w=>({k:w[0],n:w[0],c:w[1],r:'【'+AB[w[3]]+' + '+AB[w[4]]+'】'+(w[5]?' +'+w[5]:'')+' · RA + '+w[6]+(w[9]?' · marcial':''),t:(w[7]===2?'Duas mãos':'Uma mão')+', '+(w[8]==='d'?'à distância':'corpo a corpo')+'. Preço '+w[2]+' z.'})),on:k=>{const w=D().wp.find(x=>x[0]===k);if(!w)return;c.wp.push({id:uUid(),n:w[0],cat:w[1],a1:w[3],a2:w[4],b:w[5],dm:w[6],tp:'físico',dist:w[8]==='d'?1:0,mao:w[7],mar:w[9]?1:0,eq:1});save();uPkClose();uRender();toast(w[0]+' adicionada'+(w[9]&&!R.pm[w[8]==='d'?'d':'c']?': é marcial, e as suas classes não deixam usar':''))}});return}
 if(a==='ipi'){const it=D().ipi.find(x=>x[0]===d.n);if(!it)return;const pi=uPi(c,it[1]),k=it[3];if(R.ip<pi){toast('PI insuficientes');return}
  const pg=()=>{const Q=uCalc(c);if(Q.ip<pi){toast('PI insuficientes');return false}setR(c,Q,'ip',Q.ip-pi);save();return true};
  if(k==='mp50'||k==='hp50'){const q=k.slice(0,2),v=50+5*SL(c,'Fórmula Secreta'),ch=SL(c,'Chuva de Poções');
   uForm(it[0],`<p class="ytip">−${pi} PI. Quem toma recupera ${v} ${UPT[q]}${ch?'. Com Chuva de Poções, até '+(ch+1)+' criaturas recuperam '+Math.floor(v/2)+' cada uma':''}.</p><label>Quem toma?</label>${uBts([uBt('Eu: +'+v+' '+UPT[q],'eu',1),uBt('Outra pessoa','o'),ch?uBt('Chuva de Poções, eu também','ce'):'',ch?uBt('Chuva de Poções, só outros','co'):''])}`,z=>{uPkClose();if(!pg())return;const me=z==='eu'?v:z==='ce'?Math.floor(v/2):0,t=me?uRec(c,q,me):'';save();uRender();toast(it[0]+': −'+pi+' PI'+(t?' · '+t:' · recupera '+(z==='o'?v:Math.floor(v/2))+' '+UPT[q]+(z==='o'?'':' cada um')))});return}
  if(k==='st'&&c.st.length){uForm(it[0],`<p class="ytip">−${pi} PI: tira um efeito de status.</p><label>De quem?</label>${uBts(c.st.map(n=>uBt('Meu: '+n,'s:'+n,1)).concat(uBt('De outra pessoa','o')))}`,z=>{uPkClose();if(!pg())return;if(z!=='o')c.st=c.st.filter(x=>x!==z.slice(2));save();uRender();toast(it[0]+': −'+pi+' PI'+(z!=='o'?' · '+z.slice(2)+' removido':''))});return}
  if(!pg())return;uRender();
  if(k==='dm10'){const x=uDx(c,uCalc(c),'it');if(window.fcRoll)fcRoll({t:it[0],d:[],b:0,tot:10+x.v,sub:'de dano no alvo',note:['ar, raio, terra, fogo ou gelo',x.t?'já soma '+x.t:'','−'+pi+' PI'].filter(Boolean).join(' · '),sys:'fu'});else toast(it[0]+': '+(10+x.v)+' de dano');return}
  toast(it[0]+': −'+pi+' PI'+(/^Barraca/.test(it[0])?' · o grupo pode descansar: toque em “Descansar”':''));return}
 if(a==='alq'){const m=MIX[+d.k];if(!m||!c.eng||c.eng.alq<=+d.k)return;const pi=uPi(c,m[1]);if(R.ip<pi){toast('PI insuficientes');return}setR(c,R,'ip',R.ip-pi);save();uRender();alqAbre(c,Array.from({length:m[2]},()=>uRnd(20)),pi);return}
 if(a==='mgt'){if(d.k==='ctl'){if(R.mp<10){toast('PM insuficientes');return}setR(c,R,'mp',R.mp-10);save();uRender();uCheck(c,uCalc(c),'Controle magitec (AST + AST)','ins','ins',0,{note:'Teste oposto contra o construto · −10 PM'});return}
  const pi=uPi(c,3);if(R.ip<pi){toast('PI insuficientes');return}uForm('Magicanhão',`<p class="ytip">−${pi} PI. Arma de fogo de duas mãos: DES + AST +1, RA + 10. Se você já tinha um, ele se desfaz.</p><label>Tipo de dano</label>${uBts(MGC.map(t=>uBt(t,'t:'+t,1)))}`,k=>{uPkClose();const Q=uCalc(c);if(Q.ip<pi)return;setR(c,Q,'ip',Q.ip-pi);c.wp=c.wp.filter(w=>!w.mgc);c.wp.push({id:uUid(),n:'Magicanhão',cat:'Arma de fogo',a1:'dex',a2:'ins',b:1,dm:10,tp:k.slice(2),dist:1,mao:2,mar:0,eq:1,mgc:1});save();uRender();toast('Magicanhão de '+k.slice(2)+' nas suas armas: −'+pi+' PI')});return}
 if(a==='mgs'){const s=D().SP[c.mgs[+d.i]];if(!s)return;if(s.xt){uForm('Magiesfera: '+s.n,`<label>Quantos alvos?</label>${uBts([1,2,3].map(t=>uBt(t+(t>1?' alvos · ':' alvo · ')+castK(s,t)+' PM','t:'+t,1,R.mp<castK(s,t)&&!has(c,'Vismagus'))))}`,k=>{uPkClose();castAbre(c,s,+k.slice(2),1)})}else castAbre(c,s,1,1);return}
 if(a==='mgsa'){const mx=nMgs(R);uPk({t:'Protótipo de magiesfera',note:'Escolha até '+mx+' feitiços de Elementalista, Entropista ou Espiritista. Eles podem ser de listas diferentes.',cats:Object.values(SPN).slice(0,3),items:D().sp.filter(s=>!s.dm2&&s.n!=='Esperança').map(s=>({k:s.n,n:(s.of?'✦ ':'')+s.n,c:SPN[s.cl],r:s.mp+(s.xt?' × T':'')+' PM',t:s.t,dis:c.mgs.includes(s.n)?'Já tem':''})),on:k=>{if(c.mgs.length<mx&&!c.mgs.includes(k))c.mgs.push(k);save();uPkClose();uRender()}});return}
 if(a==='mgsd'){c.mgs.splice(+d.i,1);save();uRender();return}
 if(a==='qadd'){quiAdd(c);return}
 if(a==='qed'){const s=c.qsp.find(x=>x.id===d.q);if(s)quiForm(c,s);return}
 if(a==='qdel'){c.qsp=c.qsp.filter(x=>x.id!==d.q);save();uRender();return}
 if(a==='cast'){const s=d.q?uQui(c).find(x=>x.id===d.q):D().SP[d.n];if(s)castAbre(c,s,+d.t||1);return}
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
 if(t.tagName==='SELECT'){uSet(uc,p,t.dataset.un?n0(t.value):t.value);if(/^cls\.\d+\.id$/.test(p)){uc.cls[+p.split('.')[1]].sk={}}save();uRender();return}
 if(t.dataset.un){save();uRender()}});
window.fuSum=c=>{c=uFix(c);let R=null;try{if(UD)R=uCalc(c)}catch(e){}const k=c._c||{};const hM=R?R.hpMax:k.hpMax||0,mM=R?R.mpMax:k.mpMax||0;
 const hp=c.r.hp==null?hM:n0(c.r.hp),mp=c.r.mp==null?mM:n0(c.r.mp);
 return {sis:'fu',n:c.nome||'',jg:c.jogador||'',r:c.ident||'',k:k.cn||'',nv:R?R.nv:k.nv||lvl(c),pv:[hp,hM,c.r.tpv],pm:[mp,mM,0],df:R?R.def:k.def||8,cd:(c.st||[]).map(n=>[n,'-']),gx:[['Def',String(R?R.def:k.def||8)],['DM',String(R?R.mdef:k.mdef||8)],['Inic',sg(R?R.ini:k.ini||0)],['PI',(c.r.ip==null?(R?R.ipMax:k.ipMax||6):c.r.ip)+'/'+(R?R.ipMax:k.ipMax||6)],['Fabula',String(c.fp||0)]]}};
// "Efeitos em andamento" (bloco FCEF do index.html). O quarto valor 1 diz que a chave é só uma marca, sem número na lista
if(window.FCEF)FCEF.reg('fu',{cur:()=>uc,draw:()=>{if(uc)uRender()},pm:'PM',av:c=>uCalc(c).mp,pay:(c,n)=>{const R=uCalc(c);if(R.mp<n){toast('PM insuficientes');return false}setR(c,R,'mp',R.mp-n);save();return true},
 keys:[['t','Todos os testes','em todos os testes'],['pre','Precisão','em Testes de Precisão'],['mag','Magia','em Testes de Magia'],['dm','Dano','em todo dano que você causa'],['def','Defesa','na Defesa'],['mdef','Def. Mágica','na Defesa Mágica'],['ini','Iniciativa','na Iniciativa']].concat(AK.map(k=>[k,'Dado de '+AB[k],'tamanho no dado de '+AB[k]])),
 hid:['res','fal','d12','m12','ac','ad'].map(k=>[k,'','',1]),
 gone:(c,x)=>{if(x.arc&&c.arcOn===x.n)c.arcOn=''}});
window.fuRefresh=()=>{if(uc)uRender()};
window.fuPC={id:'fu',key:'fc_pcdock_fu',on:()=>typeof SYS!=='undefined'&&SYS==='fu'&&!!uc&&!UL.solo&&!!UD,tabs:()=>UTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>uc?uBody(k,uc,uCalc(uc)):''};
window.fuHome=fuHome;window.fuBack=fuBack;window.fuSheetOpen=()=>!!uc||UL.solo;window.fuReset=()=>{uc=null;UL.solo=false;uPkClose();document.documentElement.classList.remove('fu');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.fuCur=()=>uc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).fu={cur:()=>typeof SYS!=='undefined'&&SYS==='fu'?uc:null,lv:c=>lvl(c),render:()=>uRender(),atr:()=>AK.map(k=>[k,AN[k]]),
 mk:h=>({n:h.n,cat:h.ctg||'',a1:h.a1||'dex',a2:h.a2||'mig',b:n0(h.batk),dm:n0(h.dmf),tp:TPS.includes(h.tdano)?h.tdano:'físico',dist:h.w==='dist'?1:0,mao:+h.mao||1,mar:0,eq:1}),
 row:h=>h.pt==='esc'?[h.n,0,n0(h.def),n0(h.dmg),0]:[h.n,0,n0(h.def),n0(h.dmg),n0(h.ini),h.pt==='mar'?1:0]};
window.fuView=(cp,keep)=>{uc=uFix(cp);if(!keep)UT='geral';UARM='';UL.solo=false;uRender()};
window.FUDBG={get c(){return uc},calc:c=>uCalc(c||uc),fix:uFix,load:uLoad,get D(){return UD}};
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.fuHud=c=>{if(!UD)return null;const R=uCalc(c),ok=()=>{save();uRender()},b=(l,k,v,m,t,p,r=p.slice(2))=>({l,k,v,m,t,set:n=>{setR(c,R,r,n);ok()},sm:n=>{ficMx(n,()=>uCalc(c)[r+'Max'],c.x,r);ok()},tp:r==='hp'&&(n=>{c.r.tpv=n;ok()}),dn:n=>`data-ux="st" data-p="${p}" data-d="-${n}"`,up:n=>`data-ux="st" data-p="${p}" data-d="${n}"`});
 return {al:R.hp<=0?'Caído':R.inCrise?'Em Crise':'',at:AK.map(a=>[AB[a],'d'+R.cur[a],'',AN[a],'']),
 rs:[b('Vida','pv',R.hp,R.hpMax,c.r.tpv,'r.hp'),b('Mente','pm',R.mp,R.mpMax,0,'r.mp'),b('Inventário','pe',R.ip,R.ipMax,0,'r.ip')],
 st:[['Defesa',R.def],['Def. mágica',R.mdef],['Iniciativa',sg(R.ini),'data-ux="ini"'],['Pts. Fabula',nn(c.fp),'data-fxe="rec"']]}};
})();
// ===== Fabula Ultima (fim) =====
;FCM.ok('fu');
