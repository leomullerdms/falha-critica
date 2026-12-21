// Falha Crítica · parte "Sistemas da comunidade" (m/cs.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== SISTEMAS DA COMUNIDADE (início) =====
// Qualquer pessoa monta o próprio sistema de RPG por formulário (atributos, perícias, recursos, números com fórmula,
// dado do sistema, listas com efeitos, condições) e a ficha é gerada e calculada sozinha a partir disso.
// Sistemas ficam em localStorage 'fc_cs' ({l:[sistema...], del:{id:t}}) e vão para a nuvem da conta (meta 'fc_cs').
// Fichas ficam em db com sis:'cs' e csid (id do sistema). Compartilhar: Comunidade, tipo k:'sis' (sis:'cs').
// Controles: data-cs (ações), data-ce (campos do editor), data-cf (campos da ficha).
;(function(){
const K='fc_cs';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=v=>{const n=+String(v==null?'':v).replace(',','.').replace('−','-');return isFinite(n)?n:0};
const sg=v=>(v>=0?'+':'−')+Math.abs(v);
const rnd=f=>window.fcRnd?fcRnd(f):1+Math.floor(Math.random()*f);
const clone=o=>JSON.parse(JSON.stringify(o));
const $$=s=>document.querySelector(s);
// ---------- armazenamento ----------
const load=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');o.l=Array.isArray(o.l)?o.l:[];o.del=o.del&&typeof o.del==='object'?o.del:{};return o}catch(e){return {l:[],del:{}}}};
let ST=load();
const persist=()=>{try{localStorage.setItem(K,JSON.stringify(ST))}catch(e){try{toast('Sem espaço no aparelho para salvar')}catch(x){}}try{if(window.FCCLOUD&&FCCLOUD.flush)FCCLOUD.flush()}catch(e){}};
const sysGet=id=>ST.l.find(s=>s.id===id)||null;
const sysPut=s=>{s.u=Date.now();const i=ST.l.findIndex(x=>x.id===s.id);if(i>=0)ST.l[i]=s;else ST.l.unshift(s);persist()};
const sysDel=id=>{ST.l=ST.l.filter(s=>s.id!==id);ST.del[id]=Date.now();persist()};
window.csReload=()=>{ST=load();if(typeof SYS!=='undefined'&&SYS==='cs'&&V.v==='home')render()};
const fichas=id=>(typeof db!=='undefined'?db:[]).filter(c=>c.sis==='cs'&&c.csid===id);
const saveDb=()=>{try{save()}catch(e){}};

// ---------- fórmulas ----------
// Contas simples com números, siglas (FOR, DEF, PV...), + − × ÷, parênteses, comparações e funções
// min, max, piso, teto, arred, metade, se(condição; sim; não). O resultado final arredonda para baixo.
const FN={min:(...a)=>Math.min(...a),max:(...a)=>Math.max(...a),piso:Math.floor,teto:Math.ceil,arred:Math.round,metade:x=>Math.floor(x/2),abs:Math.abs,se:(c,a,b)=>c?a:(b||0)};
const CMP={};
function tok(src){const s=String(src||'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/≥/g,'>=').replace(/≤/g,'<=');const T=[];let i=0;
 while(i<s.length){const ch=s[i];if(/\s/.test(ch)){i++;continue}
  const m=s.slice(i).match(/^(\d+(?:[.,]\d+)?)/);if(m){T.push({t:'n',v:+m[1].replace(',','.')});i+=m[1].length;continue}
  const w=s.slice(i).match(/^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_.]*/);if(w){const n=N(w[0]);T.push(n==='e'?{t:'o',v:'&&'}:n==='ou'?{t:'o',v:'||'}:{t:'w',v:n,raw:w[0]});i+=w[0].length;continue}
  const o=s.slice(i).match(/^(>=|<=|==|!=|&&|\|\||[-+*/()<>=;,%])/);if(o){T.push({t:'o',v:o[1]==='='?'==':o[1]===';'?',':o[1]});i+=o[1].length;continue}
  throw new Error('Não entendi o “'+ch+'”')}
 return T}
// devolve uma função (ctx)=>número; ctx(nome) dá o valor de uma sigla
function compile(src){if(CMP[src])return CMP[src];const T=tok(src);let p=0;
 const peek=()=>T[p],eat=v=>{const t=T[p];if(!t||t.v!==v)throw new Error(t?'Esperava “'+v+'”':'A conta terminou no meio');p++};
 const prim=()=>{const t=T[p++];if(!t)throw new Error('A conta terminou no meio');
  if(t.t==='n')return ()=>t.v;
  if(t.v==='('){const e=or();eat(')');return e}
  if(t.v==='-'){const e=un();return c=>-e(c)}
  if(t.v==='+')return un();
  if(t.t==='w'){if(peek()&&peek().v==='('){const f=FN[t.v];if(!f)throw new Error('Não conheço a função “'+t.raw+'”');p++;const A=[];if(peek()&&peek().v!==')'){A.push(or());while(peek()&&peek().v===','){p++;A.push(or())}}eat(')');return c=>f(...A.map(a=>a(c)))}
   const n=t.v;return c=>c(n,t.raw)}
  throw new Error('Sobrou um “'+t.v+'”')};
 const un=()=>prim();
 const bin=(next,ops)=>()=>{let a=next();while(peek()&&peek().t==='o'&&ops.includes(peek().v)){const o=T[p++].v,b=next(),x=a;
   a=o==='*'?c=>x(c)*b(c):o==='/'?c=>{const d=b(c);return d?x(c)/d:0}:o==='%'?c=>{const d=b(c);return d?x(c)%d:0}:o==='+'?c=>x(c)+b(c):o==='-'?c=>x(c)-b(c):o==='>'?c=>+(x(c)>b(c)):o==='<'?c=>+(x(c)<b(c)):o==='>='?c=>+(x(c)>=b(c)):o==='<='?c=>+(x(c)<=b(c)):o==='=='?c=>+(x(c)===b(c)):o==='!='?c=>+(x(c)!==b(c)):o==='&&'?c=>+(!!x(c)&&!!b(c)):c=>+(!!x(c)||!!b(c))}return a};
 const mul=bin(un,['*','/','%']),add=bin(mul,['+','-']),cmp=bin(add,['>','<','>=','<=','==','!=']),and=bin(cmp,['&&']),or=bin(and,['||']);
 const f=or();if(p<T.length)throw new Error('Sobrou “'+T[p].v+'” no fim');CMP[src]=f;return f}
// checa a fórmula com as siglas conhecidas: '' (certo) ou a mensagem do erro
function fCheck(src,known){if(!String(src||'').trim())return '';try{const f=compile(src);let bad='';f((n,raw)=>{if(!known.has(n)&&!bad)bad=raw||n;return 1});return bad?'A sigla “'+bad+'” não existe neste sistema.':''}catch(e){return e.message}}
// expressão de dano: "2d6 + FOR + 1d4" -> {dice:[[2,6],[1,4]], f:'0 + FOR + 0'}
const DICE=/(\d*)\s*d\s*(\d+)/gi;
const diceSplit=src=>{const d=[];const f=String(src||'').replace(DICE,(m,a,b)=>{d.push([Math.min(40,+a||1),+b||6]);return '0'});return {dice:d,f}};

// ---------- modelos de sistema ----------
const ATR=(n,s,o={})=>Object.assign({id:uid(),n,s,min:0,max:20,d:10},o);
const PER=(n,a)=>({id:uid(),n,a});
function tpl(k){const S={id:uid(),n:'',d:'',v:1,lv:{on:1,n:'Nível',min:1,max:20},at:[],mod:{tp:'igual',f:''},gr:[{n:'Destreinado',b:'0'},{n:'Treinado',b:'2'}],pe:[],rc:[],nu:[],dd:{tp:'d20',n:1,f:20,cr:20,fl:1,cm:'mult',cx:2,al:5,ex:0},li:[],cat:{},cd:[],tx:[{id:uid(),n:'Conceito',lg:0},{id:uid(),n:'História',lg:1}]};
 const L=(n,o={})=>Object.assign({id:uid(),n,inv:0,cap:''},o);
 if(k==='d20'){S.n='Meu sistema d20';S.mod={tp:'dnd',f:''};
  S.at=[ATR('Força','FOR'),ATR('Destreza','DES'),ATR('Constituição','CON'),ATR('Inteligência','INT'),ATR('Sabedoria','SAB'),ATR('Carisma','CAR')];
  const a=s=>S.at.find(x=>x.s===s).id;
  S.gr=[{n:'Destreinado',b:'0'},{n:'Treinado',b:'2 + metade(NIVEL)'},{n:'Especialista',b:'4 + NIVEL'}];
  S.pe=[['Atletismo','FOR'],['Acrobacia','DES'],['Furtividade','DES'],['Fortitude','CON'],['Conhecimento','INT'],['Investigação','INT'],['Percepção','SAB'],['Vontade','SAB'],['Persuasão','CAR'],['Intimidação','CAR']].map(([n,s])=>PER(n,a(s)));
  S.rc=[{id:uid(),n:'Pontos de Vida',s:'PV',max:'10 + CON + (NIVEL - 1) × (6 + CON)',cor:'pv',rec:'longo'},{id:uid(),n:'Pontos de Mana',s:'PM',max:'2 + NIVEL × 2 + INT',cor:'pm',rec:'curto'}];
  S.nu=[{id:uid(),n:'Defesa',s:'DEF',f:'10 + DES',rl:0},{id:uid(),n:'Iniciativa',s:'INI',f:'DES',rl:1},{id:uid(),n:'Deslocamento (m)',s:'DESL',f:'9',rl:0},{id:uid(),n:'Carga máxima',s:'CARGA',f:'10 + FOR_VALOR',rl:0}];
  const hab=L('Habilidades'),it=L('Itens',{inv:1,cap:S.nu[3].id}),mg=L('Magias');S.li=[hab,it,mg];
  S.cat[hab.id]=[{id:uid(),n:'Golpe Poderoso',d:'Gaste 1 PM para causar +1d6 de dano no próximo ataque.',md:'ligar',fx:[{a:'dmg',v:'1d6'}],cr:S.rc[1].id,cv:'1',req:''},{id:uid(),n:'Vigor Extra',d:'Você é mais resistente que o normal.',md:'sempre',fx:[{a:'rc.'+S.rc[0].id,v:'NIVEL'}],req:'NIVEL >= 2'}];
  S.cat[it.id]=[{id:uid(),n:'Espada longa',d:'Arma corpo a corpo comum.',md:'equipar',fx:[],tt:'FOR',dn:'1d8 + FOR',q:1,p:2},{id:uid(),n:'Escudo',d:'+2 na Defesa enquanto estiver equipado.',md:'equipar',fx:[{a:'nu.'+S.nu[0].id,v:'2'}],q:1,p:3}];
  S.cat[mg.id]=[{id:uid(),n:'Raio de Fogo',d:'Um jato de chamas atinge um alvo próximo.',md:'sempre',fx:[],cr:S.rc[1].id,cv:'2',tt:'INT',dn:'2d6 + INT'}];
  S.cd=[{id:uid(),n:'Caído',d:'−2 na Defesa.',fx:[{a:'nu.'+S.nu[0].id,v:'-2'}]},{id:uid(),n:'Abalado',d:'−2 em todos os testes.',fx:[{a:'tst',v:'-2'}]}]}
 else if(k==='pool'){S.n='Meu sistema de parada de dados';S.lv={on:0,n:'Nível',min:1,max:10};S.dd={tp:'pool',n:0,f:6,cr:0,fl:0,cm:'none',cx:2,al:5,ex:1};
  S.at=[ATR('Físico','FIS',{min:1,max:5,d:2}),ATR('Mente','MEN',{min:1,max:5,d:2}),ATR('Social','SOC',{min:1,max:5,d:2})];
  S.gr=[{n:'Nada',b:'0'},{n:'Um pouco',b:'1'},{n:'Bom',b:'2'},{n:'Ótimo',b:'3'}];
  const a=s=>S.at.find(x=>x.s===s).id;S.pe=[['Luta','FIS'],['Correr','FIS'],['Estudo','MEN'],['Notar','MEN'],['Lábia','SOC'],['Empatia','SOC']].map(([n,s])=>PER(n,a(s)));
  S.rc=[{id:uid(),n:'Vitalidade',s:'VIT',max:'3 + FIS × 2',cor:'pv',rec:'longo'},{id:uid(),n:'Força de vontade',s:'FV',max:'MEN + SOC',cor:'pe',rec:'longo'}];
  S.nu=[{id:uid(),n:'Esquiva',s:'ESQ',f:'FIS',rl:1}];const hab=L('Dons');S.li=[hab,L('Equipamento',{inv:1})];S.cat[hab.id]=[];
  S.cd=[{id:uid(),n:'Ferido',d:'−1 dado em todos os testes.',fx:[{a:'tst',v:'-1'}]}]}
 else if(k==='d100'){S.n='Meu sistema percentual';S.lv={on:0,n:'Nível',min:1,max:10};S.dd={tp:'d100',n:1,f:100,cr:0,fl:96,cm:'max',cx:2,al:5,ex:0};
  S.at=[ATR('Força','FOR',{min:15,max:90,d:50}),ATR('Agilidade','AGI',{min:15,max:90,d:50}),ATR('Intelecto','INT',{min:15,max:90,d:50}),ATR('Presença','PRE',{min:15,max:90,d:50})];
  S.gr=[{n:'Básico',b:'0'},{n:'Treinado',b:'20'},{n:'Mestre',b:'40'}];
  const a=s=>S.at.find(x=>x.s===s).id;S.pe=[['Briga','FOR'],['Esquivar','AGI'],['Pistolas','AGI'],['Ocultismo','INT'],['Procurar','INT'],['Convencer','PRE']].map(([n,s])=>PER(n,a(s)));
  S.mod={tp:'igual',f:''};S.rc=[{id:uid(),n:'Pontos de Vida',s:'PV',max:'piso(FOR / 5) + 5',cor:'pv',rec:'longo'},{id:uid(),n:'Sanidade',s:'SAN',max:'PRE',cor:'pm',rec:''}];
  S.nu=[{id:uid(),n:'Sorte',s:'SORTE',f:'50',rl:1}];const it=L('Itens',{inv:1});S.li=[L('Talentos'),it];S.cat[it.id]=[{id:uid(),n:'Revólver',d:'Seis tiros.',md:'equipar',fx:[],tt:'pistolas',dn:'1d10',q:1,p:1}]}
 else{S.n='Meu sistema';S.at=[ATR('Corpo','COR',{min:0,max:5,d:1}),ATR('Mente','MEN',{min:0,max:5,d:1})];S.rc=[{id:uid(),n:'Pontos de Vida',s:'PV',max:'10 + COR',cor:'pv',rec:'longo'}];S.li=[L('Habilidades')]}
 return S}
// conserta sistemas antigos/incompletos
function sFix(S){S.lv=Object.assign({on:1,n:'Nível',min:1,max:20},S.lv||{});S.mod=Object.assign({tp:'igual',f:''},S.mod||{});S.dd=Object.assign({tp:'d20',n:1,f:20,cr:20,fl:1,cm:'mult',cx:2,al:5,ex:0},S.dd||{});
 ['at','pe','rc','nu','li','cd','tx','gr'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});if(!S.gr.length)S.gr=[{n:'Destreinado',b:'0'}];if(!S.cat||typeof S.cat!=='object')S.cat={};
 S.li.forEach(l=>{if(!Array.isArray(S.cat[l.id]))S.cat[l.id]=[]});return S}
const DTN={d20:'Um d20 + bônus (o maior resultado)',soma:'Soma de dados + bônus (ex.: 2d6, 3d6)',pool:'Parada de dados: conta sucessos',d100:'d100: tirar igual ou menos que o valor'};
const MODN={igual:'O próprio valor',dnd:'(valor − 10) ÷ 2, como no D&D',metade:'Metade do valor',f:'Fórmula própria (use VALOR)'};
const RECN={'':'Não recupera sozinho',curto:'Descanso curto e longo',longo:'Só no descanso longo'};
const MDN={sempre:'Sempre vale',ligar:'Vale quando ligado na ficha',equipar:'Vale quando equipado'};
const key=n=>N(n).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'x';
// nomes que as fórmulas conhecem (sigla -> função)
function names(S){const M=new Map();M.set('nivel',['nv']);
 S.at.forEach(a=>{if(a.s){M.set(N(a.s),['am',a.id]);M.set(N(a.s)+'_valor',['av',a.id])}});
 S.pe.forEach(p=>{if(p.n)M.set(key(p.n),['pe',p.id])});
 S.nu.forEach(n=>{if(n.s)M.set(N(n.s),['nu',n.id])});
 S.rc.forEach(r=>{if(r.s){M.set(N(r.s),['rc',r.id]);M.set(N(r.s)+'_atual',['ra',r.id])}});
 if(S.mod.tp==='f')M.set('valor',['valor']);return M}
const known=(S,extra)=>{const k=new Set(names(S).keys());(extra||[]).forEach(x=>k.add(x));return k};

// ---------- ficha: cálculo ----------
const cNew=S=>{const c={id:uid(),sis:'cs',csid:S.id,nome:'',jogador:'',nv:S.lv.min||1,at:{},gr:{},pb:{},r:{},li:{},cd:[],tx:{},notas:''};S.at.forEach(a=>{c.at[a.id]=num(a.d)});return c};
const cFix=(c,S)=>{['at','gr','pb','r','li','tx'].forEach(k=>{if(!c[k]||typeof c[k]!=='object'||Array.isArray(c[k]))c[k]={}});if(!Array.isArray(c.cd))c.cd=[];
 if(S){S.at.forEach(a=>{if(c.at[a.id]==null)c.at[a.id]=num(a.d)});S.li.forEach(l=>{if(!Array.isArray(c.li[l.id]))c.li[l.id]=[]})}c.nv=Math.round(num(c.nv))||1;return c};
// entrada da ficha: do catálogo (cid) ou própria; o catálogo é lido do sistema, então mudanças do autor chegam na ficha
const entOf=(S,lid,e)=>{if(e.cid){const b=(S.cat[lid]||[]).find(x=>x.id===e.cid);if(b)return Object.assign({},b,{_e:e,_cat:1})}return Object.assign({},e,{_e:e})};
function calc(c,S){const M=names(S),memo={},busy={},errs=[];
 // efeitos ativos
 const FX=[];const act=(src,fx,q)=>{(fx||[]).forEach(f=>{if(f&&f.a)FX.push({src,a:f.a,v:f.v,q})})};
 S.li.forEach(l=>(c.li[l.id]||[]).forEach(e0=>{const e=entOf(S,l.id,e0);const md=e.md||'sempre';const on=md==='sempre'||(md==='ligar'&&e0.on)||(md==='equipar'&&e0.eq);if(on)act(e.n,e.fx)}));
 S.cd.forEach(d=>{if(c.cd.includes(d.id))act(d.n,d.fx)});
 const get=(n,raw)=>{const r=M.get(n);if(!r){return 0}return val(r[0],r[1])};
 const ev=(src,ctx)=>{if(!String(src||'').trim())return 0;try{const v=compile(src)(ctx||get);return isFinite(v)?v:0}catch(e){return 0}};
 const fxSum=(a,parts)=>{let t=0;FX.forEach(f=>{if(f.a!==a)return;if(a==='dmg'&&/d\d/i.test(String(f.v)))return;const v=Math.floor(ev(f.v));if(v){t+=v;if(parts)parts.push([f.src,v])}});return t};
 function val(tp,id){const k=tp+':'+id;if(k in memo)return memo[k];if(busy[k]){errs.push(k);return 0}busy[k]=1;let v=0;
  if(tp==='nv')v=c.nv;
  else if(tp==='av'){v=num(c.at[id])+fxSum('at.'+id)}
  else if(tp==='am'){const x=val('av',id),m=S.mod.tp;v=m==='dnd'?Math.floor((x-10)/2):m==='metade'?Math.floor(x/2):m==='f'?Math.floor(ev(S.mod.f,(n,r)=>n==='valor'?x:get(n,r))):x}
  else if(tp==='pe'){const p=S.pe.find(x=>x.id===id);if(p){const g=S.gr[+c.gr[id]||0]||S.gr[0];v=(p.a?val('am',p.a):0)+Math.floor(ev(g&&g.b))+Math.round(num(c.pb[id]))+fxSum('pe.'+id)}}
  else if(tp==='nu'){const x=S.nu.find(y=>y.id===id);if(x)v=Math.floor(ev(x.f))+fxSum('nu.'+id)}
  else if(tp==='rc'){const x=S.rc.find(y=>y.id===id);if(x)v=Math.max(0,Math.floor(ev(x.max))+fxSum('rc.'+id))}
  else if(tp==='ra'){const m=val('rc',id);v=c.r[id]==null?m:Math.round(num(c.r[id]))}
  delete busy[k];memo[k]=v;return v}
 const R={get,ev,val,FX,errs,fxSum,
  tst:()=>fxSum('tst'),atk:()=>fxSum('atk'),
  dmgDice:()=>FX.filter(f=>f.a==='dmg'&&/d\d/i.test(String(f.v))).map(f=>String(f.v)),
  parts:a=>{const P=[];fxSum(a,P);return P}};
 // tudo o que soma no dano de um ataque: dados extras e números
 R.dmgX=()=>{const n=fxSum('dmg');return R.dmgDice().concat(n?[String(n)]:[])};
 return R}
window.csCalc=calc;

// ---------- rolagens ----------
// teste com o dado do sistema; b = bônus (ou valor alvo, no d100; ou nº de dados, na parada)
function rollTest(S,t,b,dmg,extra){const D=S.dd;let o;
 if(D.tp==='pool'){let n=Math.max(1,Math.min(30,Math.round(b)+Math.round(num(D.n))));const adv=window.fcAdvGet&&fcAdvGet();if(adv&&adv!=='n'){n=Math.max(1,window.fcAdvN(n))}
  const f=num(D.f)||6,al=num(D.al)||f,d=[];let i=0;while(i<n&&d.length<30){const v=rnd(f);d.push({f,v});if(!(D.ex&&v===f))i++}
  const su=d.filter(x=>x.v>=al).length;o={t,d,b:0,tot:su,sub:n+' dados · sucesso com '+al+'+'+(D.ex?' · '+f+' explode':''),note:su?su+(su>1?' sucessos':' sucesso'):'Nenhum sucesso',tone:su===0?'fail':su>=3?'crit':''}}
 else if(D.tp==='d100'){const v=rnd(100),alv=Math.round(b),cr=num(D.cr)>0?num(D.cr):Math.floor(alv/5),fl=num(D.fl)||100;const ok=v<=alv,crit=v<=cr,fail=v>=fl&&!ok||v>=fl&&fl<100;
  o={t,d:[{f:100,v}],b:0,tot:v,sub:'precisa de '+alv+' ou menos',note:crit&&ok?'Sucesso extremo!':ok?'Sucesso':fail?'Falha crítica':'Falha',tone:crit&&ok?'crit':!ok?'fail':''}}
 else{const f=num(D.f)||20;let n=Math.max(1,Math.round(num(D.n))||1);const adv=window.fcAdvGet?fcAdvGet():'n';
  if(D.tp==='d20'){let k=n;if(adv!=='n')k=window.fcAdvN(n);const worst=k<=0;if(worst)k=2;const d=[];for(let i=0;i<Math.min(k,10);i++)d.push({f,v:rnd(f)});const vs=d.map(x=>x.v),nat=worst?Math.min(...vs):Math.max(...vs);const pick=d.length>1?vs.indexOf(nat):null;
   const cr=num(D.cr)||f,crit=nat>=cr,fail=nat<=(num(D.fl)||0);o={t,d,pick,b,tot:nat+b,sub:nat+(b?(b>0?' + ':' − ')+Math.abs(b):''),note:crit?'Crítico!':fail?'Falha natural':worst?'Com desvantagem: fica com o pior':adv==='v'?'Com vantagem':'',tone:crit?'crit':fail?'fail':''}}
  else{let k=n;let drop=null;if(adv&&adv!=='n'){window.fcAdvN(n);k=n+1}const d=[];for(let i=0;i<Math.min(k,20);i++)d.push({f,v:rnd(f)});
   if(k>n){const vs=d.map(x=>x.v);const tg=adv==='v'?Math.min(...vs):Math.max(...vs);drop=vs.indexOf(tg)}const nat=d.reduce((a,x,i)=>a+(i===drop?0:x.v),0);
   const cr=num(D.cr),fl=num(D.fl),crit=cr>0&&nat>=cr,fail=fl>0&&nat<=fl;o={t,d,drop,b,tot:nat+b,sub:nat+(b?(b>0?' + ':' − ')+Math.abs(b):''),note:crit?'Crítico!':fail?'Falha natural':adv==='v'?'Com vantagem: sai o menor':adv==='d'?'Com desvantagem: sai o maior':'',tone:crit?'crit':fail?'fail':''}}}
 if(dmg){const crit=o.tone==='crit'&&D.cm!=='none';const g=dmgRoll(dmg.R,dmg.src,crit?D:null);if(g)o.dmg=Object.assign(g,{t:dmg.t||'Dano'})}
 Object.assign(o,extra||{},{sys:'cs'});if(window.fcRoll)fcRoll(o);else toast(t+': '+o.tot);return o}
function dmgRoll(R,src,critD){const all=[].concat(src||[]).filter(Boolean);if(!all.length)return null;const d=[];let b=0;let first=true;
 all.forEach(s=>{const x=diceSplit(s);x.dice.forEach(([n,f])=>{let k=n;if(critD&&critD.cm==='mult'&&first)k=Math.min(40,n*Math.max(2,num(critD.cx)||2));first=false;for(let i=0;i<k;i++)d.push({f,v:critD&&critD.cm==='max'?f:rnd(f)})});b+=Math.floor(R.ev(x.f))});
 const tot=Math.max(0,d.reduce((a,x)=>a+x.v,0)+b);return {d,b,tot,sub:d.map(x=>x.v).join(' + ')+(b?(b>0?' + ':' − ')+Math.abs(b):''),crit:!!critD,critTx:critD?(critD.cm==='max'?'crítico: dados no máximo':'crítico ×'+(num(critD.cx)||2)):''}}
const dmgTxt=(R,src)=>{const x=diceSplit(src);const b=Math.floor(R.ev(x.f));return x.dice.map(([n,f])=>n+'d'+f).join(' + ')+(b?(x.dice.length?(b>0?' + ':' − ')+Math.abs(b):String(b)):'')||'—'};
// valor do teste a partir de uma sigla ou fórmula
const testVal=(R,src)=>Math.floor(R.ev(src))+R.tst();
const testLbl=(S,b)=>S.dd.tp==='pool'?b+(b===1?' dado':' dados'):S.dd.tp==='d100'?b+'%':sg(b);

// ---------- estado da tela ----------
// v: 'home' (lista de sistemas) · 'sys' (um sistema e suas fichas) · 'ed' (editor) · 'ficha'
const V={v:'home',sid:'',ed:null,eds:'bas',dirty:false,arm:false,c:null,tab:'ficha',pk:null,upd:{}};
const theme=on=>{const L=document.documentElement.classList;if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','fu','rn')}L.toggle('csm',!!on)};
const nav=(on,tabs)=>{const n=$$('#nav');if(!n)return;n.hidden=!on;n.classList.toggle('ynav',!!on);if(on){n.innerHTML=tabs.map(([k,l])=>`<button data-cs="tab" data-k="${k}" class="${V.tab===k?'on':''}">${E(l)}</button>`).join('');const b=n.querySelector('.on');if(b){const L=b.offsetLeft,W=b.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}};
const head=(t,bk)=>{const T=$$('#ttl');if(T)T.textContent=t;const b=$$('#bk');if(b){b.hidden=false;b.setAttribute('aria-label',bk||'Voltar')}};
const app=()=>$$('#app');
function render(){if(typeof SYS==='undefined'||SYS!=='cs')return;theme(true);
 if(V.v==='ficha'&&V.c){const S=sysGet(V.c.csid);if(!S){V.v='home';V.c=null}else{fichaR(V.c,sFix(S));return}}
 if(V.v==='ed'&&V.ed){edR();return}
 if(V.v==='sys'){const S=sysGet(V.sid);if(S){sysR(sFix(S));return}V.v='home'}
 homeR()}
window.csHome=()=>{SYS='cs';V.v='home';V.c=null;V.ed=null;ST=load();render();window.scrollTo(0,0)};
window.csReset=()=>{V.c=null;V.ed=null;V.v='home';theme(false);const n=$$('#nav');if(n)n.classList.remove('ynav')};
window.csCur=()=>V.v==='ficha'?V.c:null;
window.csName=c=>{const S=c&&sysGet(c.csid);return S?S.n:'Sistema da comunidade'};
const go=(fn,dir)=>{if(typeof trans==='function')trans(()=>{fn();window.scrollTo(0,0)},dir);else{fn();window.scrollTo(0,0)}};
window.csBack=()=>{
 if(V.pk){pkClose();return}
 if(V.v==='ed'){if(V.dirty&&!V.arm){V.arm=true;toast('Há mudanças sem salvar. Toque em voltar de novo para sair sem salvar.');setTimeout(()=>{V.arm=false},4000);return}V.arm=false;V.dirty=false;const id=V.ed.id;V.ed=null;go(()=>{V.v=sysGet(id)?'sys':'home';V.sid=id;render()},-1);return}
 if(V.v==='ficha'){const id=V.c&&V.c.csid;V.c=null;go(()=>{V.v='sys';V.sid=id;nav(false);render()},-1);return}
 if(V.v==='sys'){go(()=>{V.v='home';render()},-1);return}
 theme(false);if(typeof goHub==='function')goHub()};

// ---------- tela: lista de sistemas ----------
function homeR(){head('Sistemas da comunidade','Voltar aos sistemas');nav(false);
 const mine=ST.l.filter(s=>!s.src),got=ST.l.filter(s=>s.src);
 const card=s=>{const n=fichas(s.id).length;return `<div class="card hbcard" role="button" tabindex="0" data-cs="open" data-id="${E(s.id)}"><div class="crest hbi cs-ic" aria-hidden="true">${E((s.n||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${E(s.n||'Sem nome')}</div><div class="mut">${s.src?'por '+E(s.au||'alguém')+' · ':''}${n?n+(n>1?' fichas':' ficha'):'nenhuma ficha'}</div></div><span class="go" aria-hidden="true">›</span></div>`};
 app().innerHTML=`<div class="hbw"><div class="hbintro"><b>Crie o seu sistema</b><p>Monte um RPG do seu jeito: atributos, perícias, vida e mana, o dado do jogo, habilidades, itens e condições. A ficha se monta sozinha, faz as contas e rola os dados. Depois, compartilhe na Comunidade para outras pessoas jogarem.</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn r hbnew" data-cs="new">+ Criar sistema</button><button type="button" class="btn hbnew" data-cs="com">Procurar na Comunidade</button></div></div>
 ${V.pk==='tpl'?'':''}
 <section class="hbsect"><div class="hbsth"><i class="cs-ic" aria-hidden="true">⚙</i><div><b>Criados por você</b><small>Você pode editar quando quiser.</small></div></div>${mine.length?mine.map(card).join(''):'<p class="mut">Nenhum ainda. Toque em “Criar sistema”.</p>'}</section>
 <section class="hbsect"><div class="hbsth"><i class="cs-ic" aria-hidden="true">⇩</i><div><b>Baixados da Comunidade</b><small>Feitos por outros jogadores.</small></div></div>${got.length?got.map(card).join(''):'<p class="mut">Nenhum ainda. Veja o que a comunidade criou.</p>'}</section></div>`}
// escolher modelo
function tplPk(){pkOpen('Como você quer começar?',[['d20','Estilo d20','Seis atributos com modificador, perícias, PV e PM, Defesa, itens e magias. Dado: d20 + bônus.'],['pool','Parada de dados','Atributos de 1 a 5. Rola um d6 por ponto e conta os 5 e 6.'],['d100','Percentual','Valores de 15 a 90. Rola d100 e precisa tirar igual ou menos.'],['zero','Do zero','Só o básico, para montar tudo do seu jeito.']].map(([k,n,d])=>`<button type="button" class="card hbcard cspk" data-cs="tpl" data-k="${k}"><div><div class="ct">${E(n)}</div><div class="mut">${E(d)}</div></div><span class="go" aria-hidden="true">›</span></button>`).join(''))}
function pkOpen(t,h){pkClose();V.pk=1;const m=document.createElement('div');m.className='gmw';m.id='cspk';m.innerHTML=`<div class="pgw" role="dialog" aria-modal="true" aria-label="${E(t)}"><div class="pgh"><b>${E(t)}</b><button type="button" data-cs="pkx" aria-label="Fechar">✕</button></div><div class="gmb">${h}</div></div>`;document.body.append(m);document.body.style.overflow='hidden';m.addEventListener('click',e=>{if(e.target===m)pkClose()})}
function pkClose(){V.pk=null;const m=document.getElementById('cspk');if(m){m.remove();document.body.style.overflow=''}}

// ---------- tela: um sistema ----------
function sysR(S){head(S.n||'Sistema','Voltar à lista de sistemas');nav(false);const L=fichas(S.id),u=V.upd[S.id];
 const resumo=`${S.at.length} atributo${S.at.length===1?'':'s'} · ${S.pe.length} perícia${S.pe.length===1?'':'s'} · ${S.rc.length} recurso${S.rc.length===1?'':'s'} · ${DTN[S.dd.tp].split(':')[0].split(' (')[0]}`;
 app().innerHTML=`<div class="hbw"><div class="hbintro"><b>${E(S.n||'Sem nome')}</b>${S.src?`<p class="mut">Criado por ${E(S.au||'alguém')} · versão ${E(S.v||1)}</p>`:''}${S.d?`<p>${E(S.d)}</p>`:''}<p class="mut">${E(resumo)}</p>
 ${u?`<div class="csupd" role="status"><b>Tem versão nova deste sistema</b><p>O autor atualizou o sistema na Comunidade. As suas fichas continuam, só ganham o que mudou.</p><button type="button" class="btn r" data-cs="upd">Atualizar agora</button></div>`:''}
 <div class="csbtns">${S.src?`<button type="button" class="btn" data-cs="copy">Fazer uma cópia para editar</button>`:`<button type="button" class="btn" data-cs="edit">Editar sistema</button><button type="button" class="btn" data-cs="pub">Compartilhar na Comunidade</button>`}<button type="button" class="btn" data-cs="rules">Ver as regras</button><button type="button" class="btn hbdel" data-cs="sdel">Apagar sistema</button></div></div>
 <div class="row" style="margin:14px 2px 6px"><button class="btn r" data-cs="fnew">+ Nova ficha</button></div>
 ${L.length?L.map(c=>{cFix(c,S);const R=calc(c,S);const r0=S.rc[0];return `<div class="card" data-cs="fopen" data-id="${E(c.id)}" role="button" tabindex="0"><div class="crest" aria-hidden="true">${E((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${E(c.nome||'Sem nome')}</div><div class="mut">${E([S.lv.on?S.lv.n+' '+c.nv:'',r0?r0.s+' '+R.val('ra',r0.id)+'/'+R.val('rc',r0.id):''].filter(Boolean).join(' · '))}</div></div><button class="btn" data-cs="fdel" data-id="${E(c.id)}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${V.farm===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar um personagem neste sistema.</p></div>'}</div>`;
 if(S.src&&!/^ficha:/.test(S.src)&&!(S.id in V.upd))chkUpd(S)}
async function chkUpd(S){V.upd[S.id]=null;try{const c=window.FCCOMM;if(!c||!c.on())return;const a=await c.api();const x=await a.commGet(S.src);if(x&&x.x&&(x.u||0)>(S.cu||0)){V.upd[S.id]=x;if(V.v==='sys'&&V.sid===S.id)render()}}catch(e){}}
// regras legíveis (para quem baixou)
function rulesH(S){const at=S.at.map(a=>`<li><b>${E(a.n)} (${E(a.s)})</b>: de ${a.min} a ${a.max}</li>`).join('');
 const li=x=>x.length?`<ul class="csul">${x.join('')}</ul>`:'<p class="mut">Nada.</p>';
 return `<div class="csrul"><h4>Dado do sistema</h4><p>${E(DTN[S.dd.tp])}${S.dd.tp==='d20'||S.dd.tp==='soma'?' · '+S.dd.n+'d'+S.dd.f:''}${S.dd.tp==='pool'?' · d'+S.dd.f+', sucesso com '+S.dd.al+' ou mais'+(S.dd.ex?', o '+S.dd.f+' explode':''):''}</p>
 <h4>Atributos</h4>${li(S.at.map(a=>`<li><b>${E(a.n)} (${E(a.s)})</b>: de ${a.min} a ${a.max}</li>`))}<p class="mut">Modificador: ${E(MODN[S.mod.tp])}${S.mod.tp==='f'?' = '+E(S.mod.f):''}</p>
 <h4>Treino nas perícias</h4>${li(S.gr.map(g=>`<li><b>${E(g.n)}</b>: ${E(g.b)}</li>`))}
 <h4>Perícias</h4>${li(S.pe.map(p=>{const a=S.at.find(x=>x.id===p.a);return `<li>${E(p.n)}${a?' ('+E(a.s)+')':''}</li>`}))}
 <h4>Recursos</h4>${li(S.rc.map(r=>`<li><b>${E(r.n)} (${E(r.s)})</b> = ${E(r.max)} · ${E(RECN[r.rec||''])}</li>`))}
 <h4>Números calculados</h4>${li(S.nu.map(n=>`<li><b>${E(n.n)} (${E(n.s)})</b> = ${E(n.f)}</li>`))}
 ${S.li.map(l=>`<h4>${E(l.n)}</h4>${li((S.cat[l.id]||[]).map(x=>`<li><b>${E(x.n)}</b>${x.d?': '+E(x.d):''}${(x.fx||[]).length?' <i>('+x.fx.map(f=>E(fxTxt(S,f))).join('; ')+')</i>':''}${x.req?' <small>Pré-requisito: '+E(x.req)+'</small>':''}</li>`))}`).join('')}
 <h4>Condições</h4>${li(S.cd.map(d=>`<li><b>${E(d.n)}</b>${d.d?': '+E(d.d):''}</li>`))}</div>`}

// ---------- alvos dos efeitos ----------
function targets(S){const T=[['tst','Todos os testes'],['atk','Testes de ataque'],['dmg','Dano (número ou dado, ex.: 1d6)']];
 S.at.forEach(a=>T.push(['at.'+a.id,'Atributo: '+(a.n||a.s)]));S.pe.forEach(p=>T.push(['pe.'+p.id,'Perícia: '+p.n]));S.nu.forEach(n=>T.push(['nu.'+n.id,(n.n||n.s)]));S.rc.forEach(r=>T.push(['rc.'+r.id,(r.n||r.s)+' máximo']));return T}
const tgN=(S,a)=>((targets(S).find(x=>x[0]===a)||[])[1])||'(escolha)';
const fxTxt=(S,f)=>{const v=String(f.v||'').trim();const n=/^[-+]?\d+$/.test(v)?sg(+v):(/^[-−]/.test(v)?v:'+'+v);return n+' em '+tgN(S,f.a).replace(/^Atributo: |^Perícia: /,'').replace(/ \(número ou dado, ex\.: 1d6\)/,'')};

// ---------- editor do sistema ----------
const SECS=[['bas','Básico'],['at','Atributos'],['pe','Perícias'],['rc','Recursos'],['nu','Números'],['dd','Dados'],['li','Listas'],['cd','Condições'],['tx','Campos'],['tst','Testar']];
const pth=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const setP=(o,p,v)=>{const ks=p.split('.');const last=ks.pop();const t=ks.reduce((a,k)=>a[k],o);t[last]=v};
const inp=(lb,p,o={})=>{const v=pth(V.ed,p);const err=o.f?fCheck(/\.(dn|v)$/.test(p)?diceSplit(v).f:v,known(V.ed,/^mod\.f$/.test(p)?['valor']:o.kx)):'';return `<div${o.cls?` class="${o.cls}"`:''}>${lb?`<label>${lb}${o.hint?` <small>${o.hint}</small>`:''}</label>`:''}${o.ta?`<textarea data-ce="${p}" rows="${o.ta}"${o.ph?` placeholder="${E(o.ph)}"`:''}${o.max?` maxlength="${o.max}"`:''}>${E(v)}</textarea>`:`<input data-ce="${p}"${o.n?' data-cn="1" type="number" inputmode="decimal"':''}${o.f?' data-cfm="1" autocapitalize="characters" spellcheck="false"':''} value="${E(v??'')}"${o.ph?` placeholder="${E(o.ph)}"`:''}${o.max?` maxlength="${o.max}"`:''} autocomplete="off">`}${o.f?`<small class="cserr" data-err="${p}">${E(err)}</small>`:''}</div>`};
const sel=(lb,p,opts,o={})=>{const v=pth(V.ed,p);return `<div${o.cls?` class="${o.cls}"`:''}>${lb?`<label>${lb}</label>`:''}<select data-ce="${p}"${o.n?' data-cn="1"':''}>${opts.map(([k,l])=>`<option value="${E(k)}"${String(v??'')===String(k)?' selected':''}>${E(l)}</option>`).join('')}</select></div>`};
const chk=(lb,p)=>`<label class="ofok cschk"><input type="checkbox" data-ce="${p}"${pth(V.ed,p)?' checked':''}> ${lb}</label>`;
const rowX=(arr,i,extra='')=>`<div class="csrowa">${extra}<button type="button" class="btn csmini" data-cs="mv" data-a="${arr}" data-i="${i}" data-d="-1" aria-label="Subir"${i?'':' disabled'}>↑</button><button type="button" class="btn csmini" data-cs="mv" data-a="${arr}" data-i="${i}" data-d="1" aria-label="Descer">↓</button><button type="button" class="btn csmini hbdel" data-cs="rm" data-a="${arr}" data-i="${i}" aria-label="Tirar">✕</button></div>`;
const sigHelp=S=>{const L=[['NIVEL','nível']];S.at.forEach(a=>{if(a.s)L.push([a.s.toUpperCase(),'modificador de '+a.n],[a.s.toUpperCase()+'_VALOR','valor de '+a.n])});S.pe.forEach(p=>{if(p.n)L.push([key(p.n),'total de '+p.n])});S.nu.forEach(n=>{if(n.s)L.push([n.s.toUpperCase(),n.n])});S.rc.forEach(r=>{if(r.s)L.push([r.s.toUpperCase(),r.n+' máximo'],[r.s.toUpperCase()+'_ATUAL',r.n+' atual'])});
 return `<details class="ytoc csmap"><summary>Siglas que você pode usar nas contas</summary><div class="cssig">${L.map(([k,d])=>`<span><code>${E(k)}</code> ${E(d)}</span>`).join('')}</div><p class="ytip">Pode usar + − × ÷ e parênteses. Funções: metade(x), piso(x), teto(x), min(a; b), max(a; b), se(condição; sim; não). Divisões arredondam para baixo.</p></details>`};
const fxEd=(base,fx)=>`<div class="csfx"><label>Efeitos automáticos <small>somam na ficha quando valem</small></label>${(fx||[]).map((f,j)=>`<div class="csfxr">${sel('',base+'.fx.'+j+'.a',targets(V.ed))}${inp('',base+'.fx.'+j+'.v',{f:1,ph:'2, −1, NIVEL ou 1d6',kx:[]})}<button type="button" class="btn csmini hbdel" data-cs="rm" data-a="${base}.fx" data-i="${j}" aria-label="Tirar efeito">✕</button></div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="${base}.fx">+ Efeito</button></div>`;
function edR(){const S=V.ed;sFix(S);head(S.n||'Novo sistema','Voltar');nav(false);let h='';const sec=V.eds;
 h+=`<div class="hbchips cssecs" role="tablist">${SECS.map(([k,l])=>`<button type="button" role="tab" data-cs="sec" data-k="${k}" class="${sec===k?'on':''}" aria-selected="${sec===k}">${E(l)}</button>`).join('')}</div>`;
 const box=(t,x,tip)=>`<section class="box hbsec"><span class="lb ct">${t}</span>${tip?`<p class="ytip" style="margin-top:0">${tip}</p>`:''}${x}</section>`;
 if(sec==='bas'){h+=box('Sobre o sistema',`<div class="hbg">${inp('Nome do sistema','n',{cls:'hbwide',max:80,ph:'Ex.: Crônicas do Abismo'})}${inp('Descrição','d',{cls:'hbwide',ta:4,max:1500,ph:'O tema, o clima e o que os personagens fazem.'})}</div>`);
  h+=box('Nível',`${chk('O sistema usa nível','lv.on')}${S.lv.on?`<div class="g3">${inp('Nome','lv.n',{ph:'Nível, NEX, Rank…',max:20})}${inp('Começa em','lv.min',{n:1})}${inp('Vai até','lv.max',{n:1})}</div>`:''}`,'Nas contas, o nível é NIVEL.')}
 else if(sec==='at'){h+=box('Atributos',`${S.at.map((a,i)=>`<div class="csrow"><div class="g3">${inp('Nome','at.'+i+'.n',{ph:'Força',max:30})}${inp('Sigla','at.'+i+'.s',{ph:'FOR',max:8})}${inp('Começa com','at.'+i+'.d',{n:1})}</div><div class="g3">${inp('Mínimo','at.'+i+'.min',{n:1})}${inp('Máximo','at.'+i+'.max',{n:1})}<div></div></div>${rowX('at',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="at">+ Atributo</button>`,'A sigla é o que você usa nas contas (FOR = modificador; FOR_VALOR = valor).');
  h+=box('Modificador',`${sel('Como o valor vira bônus','mod.tp',Object.entries(MODN))}${S.mod.tp==='f'?inp('Fórmula','mod.f',{f:1,kx:['valor'],ph:'(VALOR − 10) ÷ 2'}):''}`)}
 else if(sec==='pe'){h+=box('Graus de treino',`${S.gr.map((g,i)=>`<div class="csrow"><div class="g2">${inp('Nome','gr.'+i+'.n',{max:30})}${inp('Bônus','gr.'+i+'.b',{f:1,ph:'2 + metade(NIVEL)'})}</div>${rowX('gr',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="gr">+ Grau</button>`,'O primeiro grau é o de quem não treinou. Total da perícia = modificador do atributo + bônus do grau + ajustes.');
  h+=box('Perícias',`${S.pe.map((p,i)=>`<div class="csrow"><div class="g2">${inp('Nome','pe.'+i+'.n',{max:40})}${sel('Atributo','pe.'+i+'.a',[['','Nenhum']].concat(S.at.map(a=>[a.id,a.n||a.s])))}</div><small class="mut">Nas contas: <code>${E(key(p.n||''))}</code></small>${rowX('pe',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="pe">+ Perícia</button>`)+sigHelp(S)}
 else if(sec==='rc'){h+=box('Recursos',`${S.rc.map((r,i)=>`<div class="csrow"><div class="g2">${inp('Nome','rc.'+i+'.n',{ph:'Pontos de Vida',max:30})}${inp('Sigla','rc.'+i+'.s',{ph:'PV',max:8})}</div>${inp('Máximo','rc.'+i+'.max',{f:1,ph:'10 + CON + NIVEL × 4'})}<div class="g2">${sel('Recupera','rc.'+i+'.rec',Object.entries(RECN))}${sel('Cor da barra','rc.'+i+'.cor',[['pv','Vermelha'],['pm','Azul'],['pe','Amarela'],['san','Roxa']])}</div>${rowX('rc',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="rc">+ Recurso</button>`,'Vida, mana, sanidade, munição… Cada um tem valor atual e máximo na ficha.')+sigHelp(S)}
 else if(sec==='nu'){h+=box('Números calculados',`${S.nu.map((n,i)=>`<div class="csrow"><div class="g2">${inp('Nome','nu.'+i+'.n',{ph:'Defesa',max:30})}${inp('Sigla','nu.'+i+'.s',{ph:'DEF',max:8})}</div>${inp('Fórmula','nu.'+i+'.f',{f:1,ph:'10 + DES'})}${chk('Dá para rolar (ex.: Iniciativa)','nu.'+i+'.rl')}${rowX('nu',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="nu">+ Número</button>`,'Defesa, Iniciativa, Deslocamento, CD… A ficha calcula sozinha.')+sigHelp(S)}
 else if(sec==='dd'){const D=S.dd;h+=box('Dado do sistema',`${sel('Como se rola um teste','dd.tp',Object.entries(DTN))}
  ${D.tp==='d20'||D.tp==='soma'?`<div class="g3">${inp('Quantos dados','dd.n',{n:1})}${inp('Faces','dd.f',{n:1})}<div></div></div><div class="g2">${inp(D.tp==='d20'?'Crítico a partir de':'Crítico se a soma for','dd.cr',{n:1,hint:D.tp==='soma'?'0 = não tem':''})}${inp('Falha natural até','dd.fl',{n:1,hint:'0 = não tem'})}</div>`:''}
  ${D.tp==='pool'?`<div class="g3">${inp('Faces','dd.f',{n:1})}${inp('Sucesso com','dd.al',{n:1,hint:'ou mais'})}${inp('Dados extras','dd.n',{n:1,hint:'sempre somados'})}</div>${chk('O maior resultado explode (rola mais um)','dd.ex')}<p class="ytip">Número de dados = atributo + bônus da perícia.</p>`:''}
  ${D.tp==='d100'?`<div class="g2">${inp('Sucesso extremo até','dd.cr',{n:1,hint:'0 = um quinto do valor'})}${inp('Falha crítica a partir de','dd.fl',{n:1})}</div>`:''}
  ${D.tp!=='pool'?sel('No crítico, o dano','dd.cm',[['mult','Multiplica os dados'],['max','Fica no máximo'],['none','Não muda']]):''}${D.tp!=='pool'&&D.cm==='mult'?inp('Multiplicador','dd.cx',{n:1}):''}`,'Vantagem e desvantagem (botão no topo da ficha) funcionam em todos os tipos.')}
 else if(sec==='li'){h+=box('Listas da ficha',`${S.li.map((l,i)=>`<div class="csrow"><div class="g2">${inp('Nome da lista','li.'+i+'.n',{ph:'Habilidades, Itens, Magias…',max:30})}${S.li[i].inv?sel('Limite de carga','li.'+i+'.cap',[['','Sem limite']].concat(S.nu.map(n=>[n.id,n.n||n.s]))):'<div></div>'}</div>${chk('Tem quantidade e peso (inventário)','li.'+i+'.inv')}
   <details class="ytoc csopen"${V.lo===l.id?' open':''} data-lo="${E(l.id)}"><summary>Opções prontas para os jogadores (${(S.cat[l.id]||[]).length})</summary>${(S.cat[l.id]||[]).map((x,j)=>entEd('cat.'+l.id+'.'+j,x,l,'cat.'+l.id,j)).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="cat.${E(l.id)}">+ Opção</button></details>${rowX('li',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="li">+ Lista</button>`,'Cada lista vira uma aba da ficha. Os jogadores escolhem das opções prontas ou escrevem as próprias.')+sigHelp(S)}
 else if(sec==='cd'){h+=box('Condições',`${S.cd.map((d,i)=>`<div class="csrow">${inp('Nome','cd.'+i+'.n',{ph:'Caído',max:30})}${inp('O que faz','cd.'+i+'.d',{ta:2,max:400})}${fxEd('cd.'+i,d.fx)}${rowX('cd',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="cd">+ Condição</button>`,'Na ficha, o jogador liga e desliga. Os efeitos mudam os números enquanto estiverem ligados.')}
 else if(sec==='tx'){h+=box('Campos de texto',`${S.tx.map((t,i)=>`<div class="csrow"><div class="g2">${inp('Nome do campo','tx.'+i+'.n',{ph:'Raça, Classe, Origem…',max:30})}<div>${chk('Texto longo','tx.'+i+'.lg')}</div></div>${rowX('tx',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="tx">+ Campo</button>`,'Campos livres que aparecem na ficha, como Raça, Classe ou Aparência.')}
 else if(sec==='tst'){const c=V.tc||(V.tc=cNew(S));cFix(c,S);const R=calc(c,S);const P=problems(S);
  h+=box('Testar',`${P.length?`<div class="csprob"><b>Arrume antes de usar:</b><ul>${P.map(p=>`<li>${E(p)}</li>`).join('')}</ul></div>`:'<p class="csok">Tudo certo com as contas.</p>'}
   <p class="ytip">Uma ficha de teste com os valores iniciais. Mude o nível para ver as contas.</p>${S.lv.on?`<label>${E(S.lv.n)}</label><div class="st clst"><button type="button" data-cs="tnv" data-d="-1">−</button><input value="${c.nv}" readonly><button type="button" data-cs="tnv" data-d="1">+</button></div>`:''}
   <div class="ystat csstat">${S.at.map(a=>`<div><small>${E(a.s)}</small><b>${R.val('av',a.id)}</b><small>${sg(R.val('am',a.id))}</small></div>`).join('')}</div>
   <div class="ystat csstat">${S.rc.map(r=>`<div><small>${E(r.s)}</small><b>${R.val('rc',r.id)}</b></div>`).join('')}${S.nu.map(n=>`<div><small>${E(n.s)}</small><b>${R.val('nu',n.id)}</b></div>`).join('')}</div>
   <div class="row" style="margin-top:10px"><button type="button" class="btn" data-cs="trl">Rolar um teste de exemplo</button></div>`)}
 h+=`<div class="hbsave"><button type="button" class="btn r" data-cs="esave">Salvar sistema</button>${sysGet(S.id)?'':'<button type="button" class="btn" data-cs="ecancel">Cancelar</button>'}</div>`;
 const y=window.scrollY;app().innerHTML=`<div class="hbw csed">${h}</div>`;window.scrollTo(0,y)}
// editor de uma opção de lista (habilidade, item, magia…)
function entEd(base,x,l,arr,j){const S=V.ed;return `<div class="csent"><div class="g2">${inp('Nome',base+'.n',{max:60})}${sel('Quando vale',base+'.md',Object.entries(MDN).filter(([k])=>k!=='equipar'||l.inv))}</div>${inp('Descrição',base+'.d',{ta:2,max:1500})}
 ${l.inv?`<div class="g2">${inp('Quantidade',base+'.q',{n:1})}${inp('Peso',base+'.p',{n:1})}</div>`:''}
 <div class="g2">${inp('Teste',base+'.tt',{f:1,ph:'FOR, luta ou vazio',hint:'rola ao usar'})}${inp('Dano ou efeito rolado',base+'.dn',{f:1,ph:'1d8 + FOR',kx:[]})}</div>
 <div class="g2">${sel('Custo',base+'.cr',[['','Sem custo']].concat(S.rc.map(r=>[r.id,r.n||r.s])))}${x.cr?inp('Quanto',base+'.cv',{f:1,ph:'2'}):'<div></div>'}</div>
 ${inp('Pré-requisito',base+'.req',{f:1,ph:'NIVEL >= 3 e FOR >= 2',hint:'opcional'})}${fxEd(base,x.fx)}${rowX(arr,j)}</div>`}
// problemas que impedem as contas de funcionarem
function problems(S){const P=[],kn=known(S),seen={};
 const sig=(s,o)=>{const k=N(s);if(!k){P.push(o+' está sem sigla.');return}if(!/^[a-z_][a-z0-9_]*$/.test(k))P.push('A sigla “'+s+'” só pode ter letras, números e _.');if(seen[k])P.push('A sigla “'+s+'” está repetida.');seen[k]=1};
 S.at.forEach(a=>sig(a.s,'O atributo '+(a.n||'sem nome')));S.nu.forEach(n=>sig(n.s,'O número '+(n.n||'sem nome')));S.rc.forEach(r=>sig(r.s,'O recurso '+(r.n||'sem nome')));
 const ck=(f,o,kx)=>{const e=fCheck(f,known(S,kx));if(e)P.push(o+': '+e)};
 S.gr.forEach(g=>ck(g.b,'Grau '+g.n));S.rc.forEach(r=>ck(r.max,r.n||r.s));S.nu.forEach(n=>ck(n.f,n.n||n.s));if(S.mod.tp==='f')ck(S.mod.f,'Modificador',['valor']);
 S.li.forEach(l=>(S.cat[l.id]||[]).forEach(x=>{ck(x.req,x.n+' (pré-requisito)');ck(x.tt,x.n+' (teste)');ck(diceSplit(x.dn).f,x.n+' (dano)');ck(x.cv,x.n+' (custo)');(x.fx||[]).forEach(f=>ck(diceSplit(f.v).f,x.n+' (efeito)'))}));
 S.cd.forEach(d=>(d.fx||[]).forEach(f=>ck(diceSplit(f.v).f,d.n+' (efeito)')));
 // contas que dependem delas mesmas
 const c=cNew(S);const R=calc(c,S);S.rc.forEach(r=>R.val('rc',r.id));S.nu.forEach(n=>R.val('nu',n.id));S.pe.forEach(p=>R.val('pe',p.id));if(R.errs.length)P.push('Alguma conta usa ela mesma (por exemplo, DEF = DEF + 1).');
 if(!String(S.n||'').trim())P.push('Dê um nome ao sistema.');
 return [...new Set(P)]}
const NEW={at:()=>ATR('','',{min:0,max:20,d:0}),pe:()=>PER('',''),gr:()=>({n:'',b:'0'}),rc:()=>({id:uid(),n:'',s:'',max:'10',cor:'pv',rec:'longo'}),nu:()=>({id:uid(),n:'',s:'',f:'0',rl:0}),li:()=>({id:uid(),n:'Nova lista',inv:0,cap:''}),cd:()=>({id:uid(),n:'',d:'',fx:[]}),tx:()=>({id:uid(),n:'',lg:0}),fx:()=>({a:'tst',v:'1'}),cat:()=>({id:uid(),n:'',d:'',md:'sempre',fx:[],tt:'',dn:'',cr:'',cv:'',req:'',q:1,p:0})};

// ---------- ficha ----------
const fIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label>${o.ta?`<textarea data-cf="${p}" rows="${o.ta}">${E(v??'')}</textarea>`:`<input data-cf="${p}"${o.n?' data-cn="1" type="number" inputmode="numeric"':''} value="${E(v??'')}"${o.ph?` placeholder="${E(o.ph)}"`:''}>`}</div>`;
const fStep=(act,id,val,o={})=>`<div class="st clst"><button type="button" data-cs="${act}" data-id="${id}" data-d="-1" aria-label="Diminuir ${E(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${E(val)}" readonly inputmode="none" aria-label="${E(o.lb||'')}"><button type="button" data-cs="${act}" data-id="${id}" data-d="1" aria-label="Aumentar ${E(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
const box=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const DIEI='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 2 21 7v10l-9 5-9-5V7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 2v20M3 7l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
function fTabs(S){return [['ficha','Ficha'],['per','Perícias']].concat(S.li.map(l=>['l:'+l.id,l.n||'Lista'])).concat([['cond','Condições'],['pers','Personagem']]).filter(([k])=>k!=='per'||S.pe.length).filter(([k])=>k!=='cond'||S.cd.length)}
function fichaR(c,S){cFix(c,S);head(c.nome||'Nova ficha','Voltar às fichas');const tabs=fTabs(S);if(!tabs.some(t=>t[0]===V.tab))V.tab='ficha';nav(true,tabs);const R=calc(c,S);let h='';
 if(V.tab==='ficha'){
  h+=box('Personagem',`${fIn('Nome','nome',c.nome)}<div class="g2">${fIn('Jogador','jogador',c.jogador)}${S.lv.on?`<div><label>${E(S.lv.n)}</label>${fStep('nv','',c.nv,{lb:S.lv.n,dn:c.nv<=S.lv.min,up:c.nv>=S.lv.max})}</div>`:'<div></div>'}</div>`);
  if(S.rc.length)h+=box('Recursos',`<div class="rres">${S.rc.map(r=>{const m=R.val('rc',r.id),v=R.val('ra',r.id);return `<div><label>${E(r.n||r.s)} <b>máx ${m}</b></label>${fStep('rc',r.id,v,{lb:r.s,dn:false,up:v>=m})}${bar(v,m,r.cor||'pv')}</div>`}).join('')}</div>
   <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">${S.rc.some(r=>r.rec==='curto')?'<button type="button" class="btn" data-cs="rest" data-k="curto">Descanso curto</button>':''}${S.rc.some(r=>r.rec)?'<button type="button" class="btn" data-cs="rest" data-k="longo">Descanso longo</button>':''}</div>`);
  if(S.at.length)h+=box('Atributos',`<div class="csat">${S.at.map(a=>{const v=R.val('av',a.id),m=R.val('am',a.id),base=num(c.at[a.id]);return `<div class="csac"><small>${E(a.n)}</small><button type="button" class="csbig" data-cs="rat" data-id="${E(a.id)}" aria-label="Rolar ${E(a.n)}">${S.mod.tp==='igual'?v:sg(m)} ${DIEI}</button>${S.mod.tp!=='igual'?`<small class="mut">valor ${v}</small>`:''}${fStep('at',a.id,base,{lb:a.n,dn:base<=num(a.min),up:base>=num(a.max)})}</div>`}).join('')}</div><p class="ytip">Toque no número para rolar. Os números já contam os efeitos ligados.</p>`);
  if(S.nu.length)h+=box('Números',`<div class="ystat">${S.nu.map(n=>{const v=R.val('nu',n.id);return n.rl?`<button type="button" class="csnum" data-cs="rnu" data-id="${E(n.id)}"><small>${E(n.n)}</small><b>${S.dd.tp==='d100'||S.dd.tp==='pool'?v:sg(v)} ${DIEI}</b></button>`:`<div><small>${E(n.n)}</small><b>${v}</b></div>`}).join('')}</div>`);
  const atks=[];S.li.forEach(l=>(c.li[l.id]||[]).forEach((e0,i)=>{const e=entOf(S,l.id,e0);if((e.tt||e.dn)&&((e.md||'sempre')!=='equipar'||e0.eq))atks.push([l,e,i])}));
  if(atks.length)h+=box('Ações rápidas',atks.map(([l,e,i])=>actRow(S,R,l,e,i)).join(''));
  const on=S.cd.filter(d=>c.cd.includes(d.id));if(on.length)h+=box('Condições ligadas',`<div class="ychips">${on.map(d=>`<button type="button" class="ychip on" data-cs="cd" data-id="${E(d.id)}">${E(d.n)} ✕</button>`).join('')}</div>`)}
 else if(V.tab==='per'){h+=box('Perícias',`<div class="cspe">${S.pe.map(p=>{const v=R.val('pe',p.id),a=S.at.find(x=>x.id===p.a),g=+c.gr[p.id]||0;return `<div class="cspr"><button type="button" class="csroll" data-cs="rpe" data-id="${E(p.id)}"><b>${E(p.n)}</b>${a?`<small>${E(a.s)}</small>`:''}<span>${testLbl(S,v)} ${DIEI}</span></button><select data-cf="gr.${E(p.id)}" aria-label="Treino em ${E(p.n)}">${S.gr.map((x,k)=>`<option value="${k}"${k===g?' selected':''}>${E(x.n)}</option>`).join('')}</select><input data-cf="pb.${E(p.id)}" data-cn="1" type="number" inputmode="numeric" value="${E(c.pb[p.id]||'')}" placeholder="+0" aria-label="Outros bônus em ${E(p.n)}"></div>`}).join('')}</div><p class="ytip">Escolha o treino e, se tiver, escreva outros bônus. Toque no nome para rolar.</p>`)}
 else if(V.tab.startsWith('l:')){const l=S.li.find(x=>'l:'+x.id===V.tab);if(l)h+=listTab(c,S,R,l)}
 else if(V.tab==='cond'){h+=box('Condições',`<div class="cscd">${S.cd.map(d=>{const on=c.cd.includes(d.id);return `<button type="button" class="card hbcard cscdb${on?' on':''}" data-cs="cd" data-id="${E(d.id)}" aria-pressed="${on}"><div><div class="ct">${on?'✓ ':''}${E(d.n)}</div>${d.d?`<div class="mut">${E(d.d)}</div>`:''}${(d.fx||[]).length?`<div class="mut csfxl">${d.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</div>`:''}</div></button>`}).join('')}</div><p class="ytip">Toque para ligar ou desligar.</p>`)}
 else if(V.tab==='pers'){h+=box('Sobre o personagem',`${S.tx.map(t=>fIn(E(t.n||'Campo'),'tx.'+t.id,c.tx[t.id],{ta:t.lg?4:0})).join('')}${fIn('Anotações','notas',c.notas,{ta:6})}`);
  h+=`<details class="ytoc"><summary>Regras do sistema</summary>${rulesH(S)}</details>`}
 const y=window.scrollY;app().innerHTML=(window.mesaRow&&V.tab==='ficha'?'':'')+h;window.scrollTo(0,y)}
const entInfo=(S,R,e)=>{const tv=e.tt?testVal(R,e.tt)+R.atk():null;const cu=e.cr?S.rc.find(r=>r.id===e.cr):null;return [e.tt?'Teste '+testLbl(S,tv):'',e.dn?(e.tt?'Dano ':'')+dmgTxt(R,[e.dn].concat(e.tt?R.dmgX():[]).join('+')).replace(/^—$/,''):'',cu?'Custa '+(Math.floor(R.ev(e.cv))||0)+' '+E(cu.s||cu.n):''].filter(Boolean).join(' · ')};
function actRow(S,R,l,e,i){
 return `<div class="csact"><div><b>${E(e.n||'Sem nome')}</b><small class="mut">${entInfo(S,R,e)}</small></div><button type="button" class="btn r" data-cs="use" data-l="${E(l.id)}" data-i="${i}">${e.tt?'Rolar':'Usar'}</button></div>`}
function listTab(c,S,R,l){const L=c.li[l.id]||[];let h='';const cat=S.cat[l.id]||[];
 const peso=l.inv?L.reduce((a,e0)=>{const e=entOf(S,l.id,e0);return a+num(e0.q==null?e.q||1:e0.q)*num(e.p)},0):0;const cap=l.cap?R.val('nu',l.cap):0;
 h+=box(E(l.n),`${l.inv?`<p class="cscarga${cap&&peso>cap?' over':''}">Peso: <b>${Math.round(peso*10)/10}</b>${cap?' de '+cap:''}${cap&&peso>cap?' · sobrecarregado':''}</p>`:''}
  ${L.length?L.map((e0,i)=>{const e=entOf(S,l.id,e0);const md=e.md||'sempre';const ok=!e.req||R.ev(e.req);return `<div class="csli${(md==='ligar'&&e0.on)||(md==='equipar'&&e0.eq)?' on':''}"><div class="cslih"><b>${E(e.n||'Sem nome')}</b>${e._cat?'':'<span class="hbtag">Própria</span>'}${!ok?'<span class="hbtag csreq">Sem o pré-requisito</span>':''}</div>
   ${e.d?`<p>${E(e.d)}</p>`:''}${entInfo(S,R,e)?`<p class="mut csfxl">${entInfo(S,R,e)}</p>`:''}${(e.fx||[]).length?`<p class="mut csfxl">${e.fx.map(f=>E(fxTxt(S,f))).join(' · ')}${md!=='sempre'?' · '+MDN[md].toLowerCase():''}</p>`:''}
   <div class="cslib">${md==='ligar'?`<label class="ofok"><input type="checkbox" data-cs="on" data-l="${E(l.id)}" data-i="${i}"${e0.on?' checked':''}> Ligado</label>`:''}${md==='equipar'?`<label class="ofok"><input type="checkbox" data-cs="eq" data-l="${E(l.id)}" data-i="${i}"${e0.eq?' checked':''}> Equipado</label>`:''}
   ${l.inv?`<span class="csq">Qtd.</span>${fStep('q',l.id+'|'+i,num(e0.q==null?e.q||1:e0.q),{lb:'quantidade',dn:num(e0.q==null?e.q||1:e0.q)<=0})}`:''}
   ${e.tt||e.dn||e.cr?`<button type="button" class="btn r" data-cs="use" data-l="${E(l.id)}" data-i="${i}">${e.tt||e.dn?'Rolar':'Usar'}</button>`:''}<button type="button" class="btn hbdel csmini" data-cs="lrm" data-l="${E(l.id)}" data-i="${i}" aria-label="Tirar da ficha">${V.larm===l.id+'|'+i?'?':'✕'}</button></div></div>`}).join(''):'<p class="mut">Nada ainda.</p>'}
  <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">${cat.length?`<button type="button" class="btn r" data-cs="lpick" data-l="${E(l.id)}">+ Escolher das opções</button>`:''}<button type="button" class="btn" data-cs="lown" data-l="${E(l.id)}">+ Criar a sua</button></div>`);
 if(V.own===l.id){const o=V.ow;h+=box('Nova entrada',`${fIn('Nome','ow.n',o.n)}${fIn('Descrição','ow.d',o.d,{ta:2})}<div class="g2">${fIn('Teste (sigla ou conta)','ow.tt',o.tt,{ph:'FOR'})}${fIn('Dano ou efeito rolado','ow.dn',o.dn,{ph:'1d6 + FOR'})}</div>${l.inv?`<div class="g2">${fIn('Quantidade','ow.q',o.q,{n:1})}${fIn('Peso','ow.p',o.p,{n:1})}</div>`:''}<div class="g2"><div><label>Custo</label><select data-cf="ow.cr"><option value="">Sem custo</option>${S.rc.map(r=>`<option value="${E(r.id)}"${o.cr===r.id?' selected':''}>${E(r.n||r.s)}</option>`).join('')}</select></div>${fIn('Quanto','ow.cv',o.cv,{ph:'1'})}</div><small class="cserr">${E([fCheck(o.tt,known(S)),fCheck(diceSplit(o.dn).f,known(S)),fCheck(o.cv,known(S))].filter(Boolean)[0]||'')}</small><div class="row" style="gap:8px"><button type="button" class="btn r" data-cs="lownok" data-l="${E(l.id)}">Pôr na ficha</button><button type="button" class="btn" data-cs="lownx">Cancelar</button></div>`)}
 return h}
function pickList(c,S,l){const R=calc(c,S);const cat=S.cat[l.id]||[];
 pkOpen('Escolher: '+(l.n||'opção'),cat.map(x=>{const ok=!x.req||R.ev(x.req);const has=(c.li[l.id]||[]).some(e=>e.cid===x.id);return `<button type="button" class="card hbcard cspk${ok?'':' csno'}" data-cs="lpk" data-l="${E(l.id)}" data-id="${E(x.id)}"><div><div class="ct">${E(x.n)}${has?' <small class="mut">(já tem)</small>':''}</div>${x.d?`<div class="mut">${E(x.d)}</div>`:''}${(x.fx||[]).length?`<div class="mut csfxl">${x.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</div>`:''}${x.req?`<div class="mut">${ok?'✓':'✕'} Pré-requisito: ${E(x.req)}</div>`:''}</div><span class="go" aria-hidden="true">+</span></button>`}).join('')||'<p class="mut">Nenhuma opção pronta.</p>')}
// usar/rolar uma entrada
function useEnt(c,S,lid,i){const l=S.li.find(x=>x.id===lid);const e0=(c.li[lid]||[])[i];if(!l||!e0)return;const e=entOf(S,lid,e0);const R=calc(c,S);
 if(e.cr){const r=S.rc.find(x=>x.id===e.cr);const v=Math.max(0,Math.floor(R.ev(e.cv)));if(r&&v){const at=R.val('ra',r.id);if(at<v){toast('Falta '+(r.s||r.n)+': precisa de '+v+', tem '+at);return}c.r[r.id]=at-v;saveDb();toast('Gastou '+v+' '+(r.s||r.n))}}
 const dm=e.dn?[e.dn].concat(e.tt?R.dmgX():[]):null;
 if(e.tt){rollTest(S,e.n||'Teste',testVal(R,e.tt)+R.atk(),dm?{R,src:dm,t:'Dano'}:null)}
 else if(dm){const g=dmgRoll(R,dm,null);if(g&&window.fcRoll)fcRoll({t:e.n||'Rolagem',d:g.d,b:g.b,tot:g.tot,sub:g.sub,sys:'cs'})}
 render()}

// ---------- eventos ----------
const cur=()=>V.c;
document.addEventListener('click',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const b=e.target&&e.target.closest?e.target.closest('[data-cs]'):null;if(!b)return;const d=b.dataset,a=d.cs;
 if(b.tagName==='INPUT')return; // checkboxes: change
 if(a==='pkx'){pkClose();return}
 // lista
 if(a==='new'){tplPk();return}
 if(a==='tpl'){pkClose();V.ed=tpl(d.k);V.eds='bas';V.dirty=true;V.tc=null;go(()=>{V.v='ed';render()},1);return}
 if(a==='com'){if(typeof openSys==='function'){openSys('com');setTimeout(()=>{try{window.comFilter&&comFilter('cs','sis')}catch(x){}},400)}return}
 if(a==='open'){V.sid=d.id;if(!V.upd[d.id])delete V.upd[d.id];go(()=>{V.v='sys';render()},1);return}
 // sistema
 const S0=V.v==='sys'?sysGet(V.sid):null;
 if(a==='edit'&&S0){V.ed=sFix(clone(S0));V.eds='bas';V.dirty=false;V.tc=null;go(()=>{V.v='ed';render()},1);return}
 if(a==='copy'&&S0){const n=sFix(clone(S0));n.id=uid();n.n=(S0.n||'Sistema')+' (cópia)';delete n.src;delete n.au;delete n.cu;n.v=1;sysPut(n);V.sid=n.id;toast('Cópia criada. Agora você pode editar.');render();return}
 if(a==='rules'&&S0){pkOpen('Regras de '+(S0.n||'sistema'),rulesH(sFix(S0)));return}
 if(a==='pub'&&S0){if(problems(sFix(S0)).length){toast('Arrume os avisos do sistema (aba Testar do editor) antes de compartilhar');return}if(window.comPublish)comPublish('sis',S0.id);return}
 if(a==='sdel'&&S0){const n=fichas(S0.id).length;if(d.arm!=='1'){b.dataset.arm='1';b.textContent=n?'Apagar o sistema e '+n+(n>1?' fichas?':' ficha?')+' Toque de novo':'Toque de novo para apagar';setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent='Apagar sistema'}},3500);return}
  fichas(S0.id).forEach(c=>{if(window.fcTrash)fcTrash(c.id)});saveDb();sysDel(S0.id);toast('Sistema apagado');go(()=>{V.v='home';render()},-1);return}
 if(a==='upd'&&S0){const x=V.upd[S0.id];if(!x)return;try{const o=JSON.parse(x.x);installSys(o,x,true);V.upd[S0.id]=null;toast('Sistema atualizado');render()}catch(err){toast('Não deu para atualizar agora')}return}
 if(a==='fnew'&&S0){const c=cNew(sFix(S0));db.push(c);saveDb();V.c=c;V.tab='ficha';go(()=>{V.v='ficha';render()},1);return}
 if(a==='fopen'){if(e.target.closest('[data-cs="fdel"]'))return;const c=db.find(x=>x.id===d.id);if(!c)return;V.c=c;V.tab='ficha';go(()=>{V.v='ficha';render()},1);return}
 if(a==='fdel'){e.stopPropagation();if(V.farm!==d.id){V.farm=d.id;render();setTimeout(()=>{if(V.farm===d.id){V.farm=null;render()}},3000);return}V.farm=null;if(window.fcTrash)fcTrash(d.id);saveDb();render();return}
 // editor
 if(V.v==='ed'&&V.ed){const S=V.ed;
  if(a==='sec'){V.eds=d.k;edR();window.scrollTo(0,0);return}
  if(a==='add'){const p=d.a;let arr=pth(S,p);const kind=p.startsWith('cat.')?'cat':p.endsWith('.fx')||p==='fx'?'fx':p;if(!Array.isArray(arr)){setP(S,p,[]);arr=pth(S,p)}arr.push(NEW[kind]());if(kind==='li'){S.cat[arr[arr.length-1].id]=[]}if(kind==='cat')V.lo=p.split('.')[1];V.dirty=true;edR();return}
  if(a==='rm'){const arr=pth(S,d.a),i=+d.i;if(!Array.isArray(arr))return;const x=arr[i];if(d.a==='li'&&x)delete S.cat[x.id];arr.splice(i,1);if(d.a.startsWith('cat.'))V.lo=d.a.split('.')[1];V.dirty=true;edR();return}
  if(a==='mv'){const arr=pth(S,d.a),i=+d.i,j=i+(+d.d);if(!Array.isArray(arr)||j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];if(d.a.startsWith('cat.'))V.lo=d.a.split('.')[1];V.dirty=true;edR();return}
  if(a==='tnv'){const c=V.tc;c.nv=Math.max(S.lv.min,Math.min(S.lv.max,c.nv+(+d.d)));edR();return}
  if(a==='trl'){const c=V.tc;const R=calc(c,S);const p=S.pe[0];rollTest(S,p?p.n:'Teste',p?R.val('pe',p.id)+R.tst():0);return}
  if(a==='ecancel'){V.dirty=false;V.ed=null;go(()=>{V.v='home';render()},-1);return}
  if(a==='esave'){const P=problems(S);if(!String(S.n||'').trim()){toast('Dê um nome ao sistema');V.eds='bas';edR();return}
   const old=sysGet(S.id);S.v=old?(old.v||1)+(V.dirty?1:0):1;sysPut(clone(S));V.dirty=false;V.sid=S.id;toast(P.length?'Salvo. Veja os avisos na aba Testar.':'Sistema salvo');V.ed=null;go(()=>{V.v='sys';render()},-1);return}
  return}
 // ficha
 const c=cur();if(V.v!=='ficha'||!c)return;const S=sFix(sysGet(c.csid)||{});
 if(a==='tab'){V.tab=d.k;V.own=null;render();window.scrollTo(0,0);return}
 const R=calc(c,S);
 if(a==='nv'){c.nv=Math.max(num(S.lv.min),Math.min(num(S.lv.max),c.nv+(+d.d)));saveDb();render();return}
 if(a==='at'){const A=S.at.find(x=>x.id===d.id);if(!A)return;c.at[A.id]=Math.max(num(A.min),Math.min(num(A.max),num(c.at[A.id])+(+d.d)));saveDb();render();return}
 if(a==='rc'){const m=R.val('rc',d.id),v=R.val('ra',d.id);c.r[d.id]=Math.min(m,v+(+d.d));saveDb();render();return}
 if(a==='rest'){S.rc.forEach(r=>{if(r.rec==='curto'||(d.k==='longo'&&r.rec==='longo'))c.r[r.id]=R.val('rc',r.id)});saveDb();toast(d.k==='longo'?'Descanso longo: recursos de volta':'Descanso curto');render();return}
 if(a==='rat'){const A=S.at.find(x=>x.id===d.id);if(!A)return;const v=S.mod.tp==='igual'?R.val('av',A.id):R.val('am',A.id);rollTest(S,A.n,v+R.tst());return}
 if(a==='rpe'){const p=S.pe.find(x=>x.id===d.id);if(p)rollTest(S,p.n,R.val('pe',p.id)+R.tst());return}
 if(a==='rnu'){const n=S.nu.find(x=>x.id===d.id);if(n)rollTest(S,n.n,R.val('nu',n.id)+R.tst());return}
 if(a==='cd'){const i=c.cd.indexOf(d.id);if(i>=0)c.cd.splice(i,1);else c.cd.push(d.id);saveDb();render();return}
 if(a==='use'){useEnt(c,S,d.l,+d.i);return}
 if(a==='q'){const [lid,i]=d.id.split('|');const e0=(c.li[lid]||[])[+i];if(!e0)return;const e=entOf(S,lid,e0);e0.q=Math.max(0,num(e0.q==null?e.q||1:e0.q)+(+d.d));saveDb();render();return}
 if(a==='lrm'){const k=d.l+'|'+d.i;if(V.larm!==k){V.larm=k;render();setTimeout(()=>{if(V.larm===k){V.larm=null;render()}},3000);return}V.larm=null;(c.li[d.l]||[]).splice(+d.i,1);saveDb();render();return}
 if(a==='lpick'){const l=S.li.find(x=>x.id===d.l);if(l)pickList(c,S,l);return}
 if(a==='lpk'){const x=(S.cat[d.l]||[]).find(y=>y.id===d.id);if(!x)return;if(x.req&&!R.ev(x.req)){if(b.dataset.arm!=='1'){b.dataset.arm='1';toast('Falta o pré-requisito. Toque de novo para pôr mesmo assim.');return}}(c.li[d.l]=c.li[d.l]||[]).push({id:uid(),cid:x.id,on:0,eq:0});saveDb();pkClose();toast((x.n||'Opção')+' foi para a ficha');render();return}
 if(a==='lown'){V.own=d.l;V.ow={n:'',d:'',tt:'',dn:'',cr:'',cv:'',q:1,p:0,md:'sempre',fx:[]};render();setTimeout(()=>{const i=document.querySelector('[data-cf="ow.n"]');if(i){i.scrollIntoView({block:'center'});i.focus()}},50);return}
 if(a==='lownx'){V.own=null;render();return}
 if(a==='lownok'){const o=V.ow;if(!String(o.n||'').trim()){toast('Dê um nome');return}(c.li[d.l]=c.li[d.l]||[]).push(Object.assign({id:uid(),on:0,eq:0},clone(o)));V.own=null;saveDb();render();return}
});
document.addEventListener('change',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;
 if(V.v==='ed'&&V.ed&&t.dataset.ce){const p=t.dataset.ce;let v=t.type==='checkbox'?(t.checked?1:0):t.value;if(t.dataset.cn)v=num(v);setP(V.ed,p,v);V.dirty=true;
  if(t.tagName==='SELECT'||t.type==='checkbox'){if(/^cat\./.test(p))V.lo=p.split('.')[1];edR()}else errUpd();return}
 const c=cur();if(V.v!=='ficha'||!c)return;
 if(t.dataset.cs==='on'||t.dataset.cs==='eq'){const e0=(c.li[t.dataset.l]||[])[+t.dataset.i];if(e0){e0[t.dataset.cs]=t.checked?1:0;saveDb();render()}return}
 const p=t.dataset.cf;if(!p)return;
 if(p.startsWith('ow.')){V.ow[p.slice(3)]=t.dataset.cn?num(t.value):t.value;if(t.tagName==='SELECT')render();return}
 const [k,id]=p.split('.');if(id){c[k][id]=k==='gr'?+t.value:t.dataset.cn?num(t.value):t.value}else c[k]=t.value;saveDb();
 if(k==='nome'){const T=$$('#ttl');if(T)T.textContent=c.nome||'Nova ficha'}if(k==='gr'||k==='pb')render()});
document.addEventListener('input',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;
 if(V.v==='ed'&&V.ed&&t.dataset.ce){let v=t.value;if(t.dataset.cn)v=num(v);setP(V.ed,t.dataset.ce,v);V.dirty=true;if(t.dataset.cfm)errUpd();return}
 if(V.v==='ficha'&&t.dataset.cf&&t.dataset.cf.startsWith('ow.')&&V.ow){V.ow[t.dataset.cf.slice(3)]=t.value}});
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.lo)V.lo=t.open?t.dataset.lo:V.lo===t.dataset.lo?null:V.lo},true);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;if(t&&t.matches&&t.matches('[role=button][data-cs]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click()}});
function errUpd(){document.querySelectorAll('.csed [data-err]').forEach(el=>{const p=el.dataset.err;const v=pth(V.ed,p);const kx=/^mod\.f$/.test(p)?['valor']:[];const f=/\.(dn|v)$/.test(p)?diceSplit(v).f:v;el.textContent=fCheck(f,known(V.ed,kx))})}

// ---------- Comunidade ----------
// instala (ou atualiza) um sistema baixado; devolve o id local
function installSys(o,x,upd){const S=sFix(clone(o));const old=ST.l.find(s=>s.src===x.id)||(upd?sysGet(o.id):null);
 S.src=x.id;S.au=x.au||'alguém';S.cu=x.u||Date.now();if(old){S.id=old.id}else if(sysGet(S.id)&&!sysGet(S.id).src){S.id=uid()}
 sysPut(S);return S.id}
window.csInstall=(o,x)=>{const had=ST.l.some(s=>s.src===x.id);const id=installSys(o,x,true);return {id,had}};
// ficha baixada da Comunidade: traz junto o sistema dela (se ainda não tiver) e entra na lista de fichas
window.csInstallFicha=(o,x)=>{const f=o&&o.f;if(!f)return '';let S=f.csid&&sysGet(f.csid);
 if(!S){if(!o.cs)return '';const n=sFix(clone(o.cs));n.src='ficha:'+x.id;n.au=o.cs.au||x.au||'alguém';n.cu=x.u||Date.now();if(sysGet(n.id))n.id=uid();sysPut(n);S=n}
 const c=clone(f);c.id=uid();c.sis='cs';c.csid=S.id;delete c.foto0;db.push(c);saveDb();return S.id};
window.csGet=id=>sysGet(id);
window.csList=()=>ST.l.filter(s=>!s.src);
window.csAll=()=>ST.l;
window.csPack=id=>{const S=sysGet(id);if(!S)return null;const o=clone(S);delete o.u;delete o.src;delete o.cu;delete o.au;return o};
window.csPrev=o=>{if(!o)return '';const S=sFix(clone(o));return `<div class="hbpv"><p class="mut">${S.at.length} atributos · ${S.pe.length} perícias · ${S.rc.length} recursos · ${S.nu.length} números · ${S.li.length} listas · ${S.cd.length} condições</p>${rulesH(S)}</div>`};
window.csOpenSys=id=>{SYS='cs';V.sid=id;V.v='sys';render();window.scrollTo(0,0)};

// ---------- estilos ----------
const st=document.createElement('style');st.textContent=`
.cs-ic{color:#fff;background:#4b3a8f!important;font-weight:800}
.cssecs{position:sticky;top:0;z-index:3;background:var(--bg,transparent);padding:6px 0;margin:0 0 6px;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none}.cssecs::-webkit-scrollbar{display:none}.cssecs button{flex:none}
.csrow{border:1.5px solid var(--line);border-radius:10px;padding:10px;margin:0 0 10px;position:relative}
.csrowa{display:flex;gap:6px;justify-content:flex-end;margin-top:8px}.csrowa .btn{width:auto;flex:none;margin:0}.csfxr .btn{width:auto;margin:0}
.btn.csmini{min-width:34px;height:32px;font-size:15px;padding:0 8px}
.btn.csadd{width:100%;margin-top:2px}
.cserr{display:block;color:#c0392b;font-size:12.5px;min-height:0;margin-top:2px}.cserr:empty{display:none}
.cschk{display:flex;align-items:center;gap:8px;margin:8px 0;font-weight:600}
.csfx{margin-top:8px}.csfxr{display:grid;grid-template-columns:1.3fr 1fr auto;gap:6px;align-items:start;margin-bottom:6px}.csfxr label{display:none}
.csent{border-top:1.5px dashed var(--line);padding-top:10px;margin-top:10px}
.cssig{display:flex;flex-wrap:wrap;gap:6px 12px;margin:6px 0;font-size:13px}.cssig code,.csed code,.cspe code{background:var(--line);border-radius:4px;padding:1px 5px;font-size:12.5px}
.csprob{border:1.5px solid #e9a39d;background:#fdecea;color:#7c1d1d;border-radius:10px;padding:10px 12px;margin-bottom:10px}.csprob ul{margin:6px 0 0;padding-left:18px}
.csok{color:#1d6b3a;font-weight:700}
.csstat{margin-top:10px}.csstat>div{text-align:center}
.csat{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.csac{display:flex;flex-direction:column;align-items:center;gap:4px;border:1.5px solid var(--line);border-radius:10px;padding:8px 6px;text-align:center}
.csbig{background:none;border:0;color:var(--ink);font:800 26px var(--display,inherit);cursor:pointer;display:flex;align-items:center;gap:6px;padding:2px 6px;border-radius:8px}.csbig:hover,.csroll:hover,.csnum:hover{background:rgba(127,127,127,.12)}
.csnum{background:none;border:1.5px solid var(--line);border-radius:8px;color:var(--ink);text-align:left;padding:6px 8px;cursor:pointer;font:inherit;display:flex;flex-direction:column}.csnum small{font-size:11.5px;color:var(--mut)}
.cspe{display:flex;flex-direction:column;gap:6px}
.cspr{display:grid;grid-template-columns:1fr auto 56px;gap:6px;align-items:center}.cspr select{font-size:14px;padding-right:22px}
.csroll{display:flex;align-items:center;gap:8px;background:none;border:1.5px solid var(--line);border-radius:8px;color:var(--ink);padding:8px 10px;text-align:left;cursor:pointer;font:inherit;min-height:42px}.csroll small{color:var(--mut)}.csroll span{margin-left:auto;font-weight:800;display:flex;align-items:center;gap:4px;white-space:nowrap}
.cspr select{max-width:150px}
.csact{display:flex;align-items:center;gap:10px;justify-content:space-between;border-bottom:1px solid var(--line);padding:8px 0}.csact:last-child{border-bottom:0}.csact small{display:block}.csact .btn{min-width:72px;font-size:15px;padding:0 10px}
.csli{border:1.5px solid var(--line);border-radius:10px;padding:10px;margin-bottom:8px}.csli.on{border-color:var(--red)}.cslih{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.csli p{margin:6px 0;line-height:1.4}
.cslib{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.cslib .btn{font-size:15px;padding:0 12px}.csq{font-size:13px;color:var(--mut)}
.csfxl{font-size:13px}.hbtag.csreq{background:#fde2e1;color:#9b1c1c}
.cscarga{margin:0 0 8px}.cscarga.over{color:#c0392b;font-weight:700}
.cscd{display:flex;flex-direction:column;gap:6px}.cscdb{text-align:left;width:100%;font:inherit;color:var(--ink)}.cscdb.on{border-color:var(--red)!important;box-shadow:inset 4px 0 0 var(--red)}
.cspk{width:100%;text-align:left;font:inherit;color:var(--ink);margin-bottom:8px}.cspk.csno{opacity:.65}
.csupd{border:1.5px solid #9fd3b0;background:#e6f6ec;color:#1d4b2e;border-radius:10px;padding:10px 12px;margin-top:10px}.csupd p{margin:4px 0 8px;color:#1d4b2e}
.csbtns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.csbtns .btn{width:100%;margin:0;min-height:40px;height:auto;padding:6px 8px;font-size:15px;line-height:1.2}
.csrul h4{margin:14px 0 4px;font-size:15px}.csrul p{margin:4px 0}.csul{margin:4px 0;padding-left:18px;line-height:1.45}
.rbar.san i{background:#7b4bb8}
@media(max-width:420px){.cspr{grid-template-columns:1fr auto 50px}.cspr select{max-width:128px}.csfxr{grid-template-columns:1fr 1fr auto}}`;
document.head.append(st);
window.CSDBG={get V(){return V},calc,compile,tpl,problems,get ST(){return ST}};
})();
// ===== SISTEMAS DA COMUNIDADE (fim) =====
;FCM.ok('cs');
