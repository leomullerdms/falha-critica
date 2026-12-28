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
const sysPut=s=>{const i=ST.l.findIndex(x=>x.id===s.id);s.u=fcAgora(Math.max(+s.u||0,i>=0?+ST.l[i].u||0:0,+ST.del[s.id]||0));if(i>=0)ST.l[i]=s;else ST.l.unshift(s);persist()};
const sysDel=id=>{ST.del[id]=fcAgora((sysGet(id)||{}).u);ST.l=ST.l.filter(s=>s.id!==id);persist()};
// os sistemas mudaram fora desta tela (outra aba ou outro aparelho da conta): lê de novo e redesenha, menos com o editor aberto ou alguém digitando
window.csReload=()=>{ST=load();if(typeof SYS==='undefined'||SYS!=='cs'||V.v==='ed')return;const a=document.activeElement;if(!(a&&a.matches&&a.matches('#app input,#app select,#app textarea')))render()};
addEventListener('storage',e=>{if(e.key===K)csReload()});
// sistema feito pela própria pessoa que tinha ficado marcado como baixado (ao tocar em "Baixar sistema" na publicação dela): volta a ser dela
const eu=()=>{try{const u=window.FCCOMM&&FCCOMM.user();return u?u.uid:''}catch(e){return ''}};
const meus=()=>{const u=eu();if(!u)return;let n=0;ST.l.forEach(s=>{if(s.src===u+'_'+s.id){delete s.src;delete s.au;delete s.cu;s.u=fcAgora(s.u);n++}});if(n)persist()};
const fichas=id=>(typeof db!=='undefined'?db:[]).filter(c=>c.sis==='cs'&&c.csid===id);
const saveDb=()=>{try{save()}catch(e){}};

// ---------- fórmulas ----------
// Contas simples com números, siglas (FOR, DEF, PV...), + − × ÷, parênteses, comparações e funções
// min, max, piso, teto, arred, metade, se(condição; sim; não). O resultado final arredonda para baixo.
const FN={min:(...a)=>Math.min(...a),max:(...a)=>Math.max(...a),piso:Math.floor,teto:Math.ceil,arred:Math.round,metade:x=>Math.floor(x/2),abs:Math.abs,se:(c,a,b)=>c?a:(b||0)};
const CMP={};
// a função que abre no parêntese da posição i separa os itens com ponto e vírgula?
const temPV=(s,i)=>{let d=0;for(;i<s.length;i++){if(s[i]==='(')d++;else if(s[i]===')'){if(!--d)return false}else if(s[i]===';'&&d===1)return true}return false};
function tok(src){const s=String(src||'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/≥/g,'>=').replace(/≤/g,'<=');const T=[],P=[];let i=0;
 // vírgula entre números: dentro de min, max e se escritos só com vírgulas, separa os itens (max(1,5) é o maior entre 1 e 5); no resto, é decimal (2,5)
 while(i<s.length){const ch=s[i];if(/\s/.test(ch)){i++;continue}
  const m=s.slice(i).match(P[P.length-1]?/^(\d+(?:\.\d+)?)/:/^(\d+(?:[.,]\d+)?)/);if(m){T.push({t:'n',v:+m[1].replace(',','.')});i+=m[1].length;continue}
  const w=s.slice(i).match(/^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_.]*/);if(w){const n=N(w[0]);T.push(n==='e'?{t:'o',v:'&&'}:n==='ou'?{t:'o',v:'||'}:{t:'w',v:n,raw:w[0]});i+=w[0].length;continue}
  const o=s.slice(i).match(/^(>=|<=|==|!=|&&|\|\||[-+*/()<>=;,%])/);if(o){if(ch==='('){const f=T[T.length-1];P.push(!!f&&f.t==='w'&&/^(min|max|se)$/.test(f.v)&&!temPV(s,i))}else if(ch===')')P.pop();T.push({t:'o',v:o[1]==='='?'==':o[1]===';'?',':o[1]});i+=o[1].length;continue}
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
  S.cat[hab.id].push({id:uid(),n:'Ataque Preciso',d:'Seus golpes acertam com mais facilidade.',md:'sempre',fx:[{a:'atk',v:'1'}],req:''},{id:uid(),n:'Pele Grossa',d:'Sua pele aguenta pancada.',md:'sempre',fx:[{a:'nu.'+S.nu[0].id,v:'1'}],req:''});
  S.cat[mg.id].push({id:uid(),n:'Cura',d:'Toque um aliado para fechar ferimentos.',md:'sempre',fx:[],cr:S.rc[1].id,cv:'2',tt:'',dn:'2d8 + SAB'},{id:uid(),n:'Escudo Arcano',d:'Uma película de energia protege você.',md:'ligar',fx:[{a:'nu.'+S.nu[0].id,v:'4'}],cr:S.rc[1].id,cv:'1'});
  const pe=n=>S.pe.find(x=>x.n===n).id,ab=S.cat[hab.id].map(x=>x.id);
  S.ky=[{id:uid(),n:'Classe',op:[
   {id:uid(),n:'Guerreiro',d:'Mestre das armas e da armadura.',fx:[{a:'rc.'+S.rc[0].id,v:'NIVEL × 2'}],tr:[pe('Atletismo'),pe('Fortitude')],gr:1,nv:[
    {id:uid(),nv:1,n:'Treino com armas',d:'+1 em todos os ataques.',fx:[{a:'atk',v:'1'}],el:'',eq:0,eo:[]},
    {id:uid(),nv:1,n:'Habilidade de guerreiro',d:'Escolha 1 habilidade.',fx:[],el:hab.id,eq:1,eo:[]},
    {id:uid(),nv:3,n:'Habilidade de guerreiro',d:'Escolha mais 1 habilidade.',fx:[],el:hab.id,eq:1,eo:[]},
    {id:uid(),nv:5,n:'Golpe Devastador',d:'+1d8 no dano de todos os ataques.',fx:[{a:'dmg',v:'1d8'}],el:'',eq:0,eo:[]}]},
   {id:uid(),n:'Mago',d:'Estuda o arcano e lança magias.',fx:[{a:'rc.'+S.rc[1].id,v:'NIVEL × 2'}],tr:[pe('Conhecimento'),pe('Vontade')],gr:1,nv:[
    {id:uid(),nv:1,n:'Magias iniciais',d:'Escolha 2 magias.',fx:[],el:mg.id,eq:2,eo:[]},
    {id:uid(),nv:2,n:'Nova magia',d:'Escolha 1 magia.',fx:[],el:mg.id,eq:1,eo:[]},
    {id:uid(),nv:4,n:'Mente afiada',d:'+2 em Inteligência.',fx:[{a:'at.'+a('INT'),v:'2'}],el:'',eq:0,eo:[]}]}]},
   {id:uid(),n:'Raça',op:[
   {id:uid(),n:'Humano',d:'Versáteis e ambiciosos.',fx:[],tr:[pe('Persuasão')],gr:1,nv:[{id:uid(),nv:1,n:'Talento humano',d:'Escolha 1 habilidade.',fx:[],el:hab.id,eq:1,eo:[]}]},
   {id:uid(),n:'Anão',d:'Resistentes e teimosos.',fx:[{a:'at.'+a('CON'),v:'2'},{a:'nu.'+S.nu[2].id,v:'-3'}],tr:[pe('Fortitude')],gr:1,nv:[]},
   {id:uid(),n:'Elfo',d:'Ágeis e atentos.',fx:[{a:'at.'+a('DES'),v:'2'}],tr:[pe('Percepção')],gr:1,nv:[]}]}];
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
// cada jeito de rolar tem os seus números de crítico e falha: trocar o dado não leva os do jeito anterior (d100 com "falha crítica a partir de 1")
const DDP={d20:{n:1,f:20,cr:20,fl:1,cm:'mult'},soma:{n:2,f:6,cr:0,fl:0,cm:'mult'},pool:{n:0,f:6,cr:0,fl:0,cm:'none'},d100:{n:1,f:100,cr:0,fl:100,cm:'mult'}};
const ddTroca=(S,de,para)=>{if(de===para)return;if(!V.dd0||V.dd0.id!==S.id)V.dd0={id:S.id};V.dd0[de]=clone(S.dd);Object.assign(S.dd,V.dd0[para]||DDP[para]||{},{tp:para})};
// conserta sistemas antigos/incompletos
function sFix(S){S.lv=Object.assign({on:1,n:'Nível',min:1,max:20},S.lv||{});S.mod=Object.assign({tp:'igual',f:''},S.mod||{});S.dd=Object.assign({tp:'d20',n:1,f:20,cr:20,fl:1,cm:'mult',cx:2,al:5,ex:0},S.dd||{});if(S.dd.tp==='d100'&&num(S.dd.fl)===1){S.dd.fl=100;if(num(S.dd.cr)===20)S.dd.cr=0}
 ['at','pe','rc','nu','li','cd','tx','gr','ky'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});if(!Array.isArray(S.lay))S.lay=null;
 S.ky.forEach(k=>{if(!Array.isArray(k.op))k.op=[];k.op.forEach(o=>{['fx','tr','nv'].forEach(x=>{if(!Array.isArray(o[x]))o[x]=[]});o.nv.forEach(g=>{if(!Array.isArray(g.fx))g.fx=[];if(!Array.isArray(g.eo))g.eo=[]})})});if(!S.gr.length)S.gr=[{n:'Destreinado',b:'0'}];if(!S.cat||typeof S.cat!=='object')S.cat={};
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
const cNew=S=>{const c={id:uid(),sis:'cs',csid:S.id,nome:'',jogador:'',nv:S.lv.min||1,at:{},gr:{},pb:{},r:{},li:{},cd:[],tx:{},ky:{},notas:''};S.at.forEach(a=>{c.at[a.id]=num(a.d)});return c};
const cFix=(c,S)=>{['at','gr','pb','r','rx','rt','li','tx','ky'].forEach(k=>{if(!c[k]||typeof c[k]!=='object'||Array.isArray(c[k]))c[k]={}});if(!Array.isArray(c.cd))c.cd=[];
 if(S){S.at.forEach(a=>{if(c.at[a.id]==null)c.at[a.id]=num(a.d)});S.li.forEach(l=>{if(!Array.isArray(c.li[l.id]))c.li[l.id]=[]})}c.nv=Math.round(num(c.nv))||1;return c};
// entrada da ficha: do catálogo (cid) ou própria; o catálogo é lido do sistema, então mudanças do autor chegam na ficha
// peso de um item: o do sistema, ou o que a pessoa escreveu na ficha
const pesoDe=(e0,e)=>String(e0.p??'').trim()===''?num(e.p):Math.max(0,num(e0.p));
const entOf=(S,lid,e)=>{if(e.cid){const b=(S.cat[lid]||[]).find(x=>x.id===e.cid);if(b)return Object.assign({},b,{_e:e,_cat:1})}return Object.assign({},e,{_e:e})};
function calc(c,S){const M=names(S),memo={},busy={},errs=[];
 // efeitos ativos
 const FX=[];const act=(src,fx,q)=>{(fx||[]).forEach(f=>{if(f&&f.a)FX.push({src,a:f.a,v:f.v,q})})};
 const GN=gains(S),TR={};
 S.ky.forEach(k=>{const o=optOf(S,c,k);if(!o)return;act(o.n,o.fx);(o.tr||[]).forEach(id=>{TR[id]=Math.max(TR[id]||0,o.gr==null?1:+o.gr)});(o.nv||[]).forEach(g=>{if(num(g.nv)<=c.nv)act(g.n||o.n,g.fx)})});
 S.li.forEach(l=>(c.li[l.id]||[]).forEach(e0=>{if(e0.from&&GN[e0.from]&&num(GN[e0.from].g.nv)>c.nv)return;const e=entOf(S,l.id,e0);const md=e.md||'sempre';const on=md==='sempre'||(md==='ligar'&&e0.on)||(md==='equipar'&&e0.eq);if(on)act(e.n,e.fx)}));
 S.cd.forEach(d=>{if(c.cd.includes(d.id))act(d.n,d.fx)});
 const get=(n,raw)=>{const r=M.get(n);if(!r){return 0}return val(r[0],r[1])};
 const ev=(src,ctx)=>{if(!String(src||'').trim())return 0;try{const v=compile(src)(ctx||get);return isFinite(v)?v:0}catch(e){return 0}};
 const fxSum=(a,parts)=>{let t=0;FX.forEach(f=>{if(f.a!==a)return;if(a==='dmg'&&/d\d/i.test(String(f.v)))return;const v=Math.floor(ev(f.v));if(v){t+=v;if(parts)parts.push([f.src,v])}});return t};
 function val(tp,id){const k=tp+':'+id;if(k in memo)return memo[k];if(busy[k]){errs.push(k);return 0}busy[k]=1;let v=0;
  if(tp==='nv')v=c.nv;
  else if(tp==='av'){v=num(c.at[id])+fxSum('at.'+id)}
  else if(tp==='am'){const x=val('av',id),m=S.mod.tp;v=m==='dnd'?Math.floor((x-10)/2):m==='metade'?Math.floor(x/2):m==='f'?Math.floor(ev(S.mod.f,(n,r)=>n==='valor'?x:get(n,r))):x}
  else if(tp==='pe'){const p=S.pe.find(x=>x.id===id);if(p){const g=S.gr[Math.max(+c.gr[id]||0,TR[id]||0)]||S.gr[0];v=(p.a?val('am',p.a):0)+Math.floor(ev(g&&g.b))+Math.round(num(c.pb[id]))+fxSum('pe.'+id)}}
  else if(tp==='nu'){const x=S.nu.find(y=>y.id===id);if(x)v=Math.floor(ev(x.f))+fxSum('nu.'+id)}
  else if(tp==='rc'){const x=S.rc.find(y=>y.id===id);if(x)v=Math.max(0,Math.floor(ev(x.max))+fxSum('rc.'+id)+num((c.rx||{})[id]))}
  else if(tp==='ra'){const m=val('rc',id);v=c.r[id]==null?m:Math.round(num(c.r[id]))}
  delete busy[k];memo[k]=v;return v}
 const R={get,ev,val,FX,errs,fxSum,TR,
  tst:()=>fxSum('tst'),atk:()=>fxSum('atk'),
  dmgDice:()=>FX.filter(f=>f.a==='dmg'&&/d\d/i.test(String(f.v))).map(f=>String(f.v)),
  parts:a=>{const P=[];fxSum(a,P);return P}};
 // tudo o que soma no dano de um ataque: dados extras e números
 R.dmgX=()=>{const n=fxSum('dmg');return R.dmgDice().concat(n?[String(n)]:[])};
 return R}
window.csCalc=calc;
// classes, raças, origens… (categorias de escolha): opção escolhida na ficha e ganhos por nível
const optOf=(S,c,k)=>{const id=c.ky&&c.ky[k.id];return id?(k.op||[]).find(o=>o.id===id)||null:null};
const gains=S=>{const M={};(S.ky||[]).forEach(k=>(k.op||[]).forEach(o=>(o.nv||[]).forEach(g=>{M[g.id]={k,o,g}})));return M};
// escolhas que faltam fazer (até o nível atual)
function pend(c,S){const L=[];(S.ky||[]).forEach(k=>{const o=optOf(S,c,k);if(!o)return;(o.nv||[]).forEach(g=>{if(!g.el||num(g.eq)<=0||num(g.nv)>c.nv)return;const has=(c.li[g.el]||[]).filter(e=>e.from===g.id).length;if(has<num(g.eq))L.push({k,o,g,need:num(g.eq)-has})})});return L.sort((a,b)=>num(a.g.nv)-num(b.g.nv))}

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
 if(dmg){const crit=o.tone==='crit'&&D.cm!=='none'&&D.tp!=='pool';const g=dmgRoll(dmg.R,dmg.src,crit?D:null);if(g)o.dmg=Object.assign(g,{t:dmg.t||'Dano'})}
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
const V={los:new Set(),v:'home',sid:'',ed:null,eds:'bas',dirty:false,c:null,tab:'ficha',pk:null,upd:{}};
const theme=on=>{const L=document.documentElement.classList;if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','fu','rn')}L.toggle('csm',!!on)};
const nav=(on,tabs)=>{const n=$$('#nav');if(!n)return;n.hidden=!on;n.classList.toggle('ynav',!!on);if(on){n.innerHTML=tabs.map(([k,l])=>`<button data-cs="tab" data-k="${k}" class="${V.tab===k?'on':''}">${E(l)}</button>`).join('');const b=n.querySelector('.on');if(b){const L=b.offsetLeft,W=b.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}};
const head=(t,bk)=>{const T=$$('#ttl');if(T)T.textContent=t;const b=$$('#bk');if(b){b.hidden=false;b.setAttribute('aria-label',bk||'Voltar')}};
const app=()=>$$('#app');
function render(){if(typeof SYS==='undefined'||SYS!=='cs')return;theme(true);
 if(V.v==='ficha'&&V.c){const S=sysGet(V.c.csid);if(!S){V.v='home';V.c=null}else{fichaR(V.c,sFix(S));return}}
 if(V.v==='ed'&&V.ed){edR();return}
 if(V.v==='sys'){const S=sysGet(V.sid);if(S){sysR(sFix(S));return}V.v='home'}
 homeR()}
window.csHome=()=>{SYS='cs';V.v='home';V.c=null;V.ed=null;ST=load();meus();render();window.scrollTo(0,0)};
window.csReset=()=>{V.c=null;V.ed=null;V.v='home';theme(false);const n=$$('#nav');if(n)n.classList.remove('ynav')};
window.csCur=()=>V.v==='ficha'?V.c:null;
// resumo do alto da ficha (ficha.js): barras dos recursos, atributos e os primeiros números do sistema
window.csRec=c=>{const S=sysGet(c.csid);if(!S)return '';const b=(k,n)=>`<button type="button" class="btn" data-cs="rest" data-k="${k}">${n}</button>`,h=(S.rc.some(r=>r.rec==='curto')?b('curto','Descanso curto'):'')+(S.rc.some(r=>r.rec)?b('longo','Descanso longo'):'');return h&&`<div class="clbt">${h}</div>`};
window.csHud=c=>{const S=sysGet(c.csid);if(!S)return null;const R=calc(c,S),bt=(r,n)=>`data-cs="rc" data-id="${E(r.id)}" data-d="${n}"`;
 return {sub:S.ky.map(k=>{const o=optOf(S,c,k);return o?o.n:''}).concat(S.lv.on?[S.lv.n+' '+c.nv]:[]),
  at:S.at.map(a=>{const v=R.val('av',a.id),ig=S.mod.tp==='igual';return [a.s||a.n.slice(0,3),ig?v:sg(R.val('am',a.id)),ig?'':v,a.n,`data-cs="rat" data-id="${E(a.id)}"`]}),
  rs:S.rc.slice(0,8).map(r=>{const m=R.val('rc',r.id);return {ng:r.neg,t:num((c.rt||{})[r.id]),set:n=>rcPor(c,S,R,r.id,n),sm:n=>{c.rx??={};if(R.val('ra',r.id)>=m)delete c.r[r.id];ficMx(n,()=>calc(c,S).val('rc',r.id),c.rx,r.id);const x=calc(c,S).val('rc',r.id);if(num(c.r[r.id])>x)c.r[r.id]=x;saveDb();render()},tp:n=>{(c.rt??={})[r.id]=n;saveDb();render()},l:r.n&&r.n.length<13?r.n:r.s||r.n,k:r.cor||'pv',v:R.val('ra',r.id),m,mn:r.neg?-m:0,dn:n=>bt(r,-n),up:n=>bt(r,n)}}),
  st:S.nu.slice(0,6).map(n=>{const v=R.val('nu',n.id);return [n.n&&n.n.length<11?n.n:n.s||n.n,n.rl&&S.dd.tp!=='d100'&&S.dd.tp!=='pool'?sg(v):v,n.rl?`data-cs="rnu" data-id="${E(n.id)}"`:'']})}};
window.csView=(c,keep)=>{SYS='cs';V.c=c;V.sid=c.csid;V.v='ficha';if(!keep)V.tab='ficha';render()};window.csRefresh=()=>render();
// abre uma ficha direto (de "Minhas fichas", na tela inicial)
window.csAbrir=id=>{const c=(typeof db!=='undefined'?db:[]).find(x=>x.id===id);if(!c)return;if(!sysGet(c.csid)){toast('O sistema desta ficha não está mais neste aparelho. Baixe ou peça o sistema de novo para abrir.');return}csView(c);window.scrollTo(0,0)};
window.csName=c=>{const S=c&&sysGet(c.csid);return S?S.n:'Sistema da comunidade'};
const go=(fn,dir)=>{if(typeof trans==='function')trans(()=>{fn();window.scrollTo(0,0)},dir);else{fn();window.scrollTo(0,0)}};
(window.FC_NIV=window.FC_NIV||{}).cs=()=>V.v==='home'?0:V.v==='ficha'||V.v==='ed'&&V.ed&&sysGet(V.ed.id)?2:1;
(window.FC_SUJO=window.FC_SUJO||{}).cs={on:()=>typeof SYS!=='undefined'&&SYS==='cs'&&V.v==='ed'&&!!V.ed&&V.dirty,off:()=>{V.dirty=false}};
window.csBack=()=>{
 if(V.pk){pkClose();return}
 if(V.v==='ed'){if(V.dirty&&window.fcSair){fcSair('Este sistema tem mudanças que ainda não foram salvas.',()=>{V.dirty=false;csBack()},()=>{const b=document.querySelector('#app [data-cs="esave"]');if(b)b.click()});return}V.dirty=false;const id=V.ed.id;V.ed=null;go(()=>{V.v=sysGet(id)?'sys':'home';V.sid=id;render()},-1);return}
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
 <section class="hbsect"><div class="hbsth"><i class="cs-ic" aria-hidden="true">⇩</i><div><b>Baixados da Comunidade</b><small>Feitos por outros jogadores.</small></div></div>${got.length?got.map(card).join(''):'<p class="mut">Nenhum ainda. Veja o que a comunidade criou.</p>'}</section></div>${typeof bkFoot==='function'?bkFoot():''}`}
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
 <h4>Recursos</h4>${li(S.rc.map(r=>`<li><b>${E(r.n)} (${E(r.s)})</b> = ${E(r.max)} · ${E(RECN[r.rec||''])}${r.neg?' · pode ficar negativo':''}</li>`))}
 <h4>Números calculados</h4>${li(S.nu.map(n=>`<li><b>${E(n.n)} (${E(n.s)})</b> = ${E(n.f)}</li>`))}
 ${S.li.map(l=>`<h4>${E(l.n)}</h4>${li((S.cat[l.id]||[]).map(x=>`<li><b>${E(x.n)}</b>${x.d?': '+E(x.d):''}${(x.fx||[]).length?' <i>('+x.fx.map(f=>E(fxTxt(S,f))).join('; ')+')</i>':''}${x.req?' <small>Pré-requisito: '+E(x.req)+'</small>':''}</li>`))}`).join('')}
 ${S.ky.map(k=>`<h4>${E(k.n)}</h4>${li((k.op||[]).map(o=>`<li><b>${E(o.n)}</b>${o.d?': '+E(o.d):''}${(o.fx||[]).length?' <i>('+o.fx.map(f=>E(fxTxt(S,f))).join('; ')+')</i>':''}${(o.tr||[]).length?' <small>Treina: '+o.tr.map(id=>E((S.pe.find(p=>p.id===id)||{}).n||'')).join(', ')+'</small>':''}${(o.nv||[]).length?`<ul>${o.nv.map(g=>`<li>${E(S.lv.n)} ${E(g.nv)}: <b>${E(g.n||'')}</b>${g.d?' · '+E(g.d):''}</li>`).join('')}</ul>`:''}</li>`))}`).join('')}
 <h4>Condições</h4>${li(S.cd.map(d=>`<li><b>${E(d.n)}</b>${d.d?': '+E(d.d):''}</li>`))}</div>`}

// ---------- alvos dos efeitos ----------
function targets(S){const T=[['tst','Todos os testes'],['atk','Testes de ataque'],['dmg','Dano (número ou dado, ex.: 1d6)']];
 S.at.forEach(a=>T.push(['at.'+a.id,'Atributo: '+(a.n||a.s)]));S.pe.forEach(p=>T.push(['pe.'+p.id,'Perícia: '+p.n]));S.nu.forEach(n=>T.push(['nu.'+n.id,(n.n||n.s)]));S.rc.forEach(r=>T.push(['rc.'+r.id,(r.n||r.s)+' máximo']));return T}
const tgN=(S,a)=>((targets(S).find(x=>x[0]===a)||[])[1])||'(escolha)';
const fxTxt=(S,f)=>{const v=String(f.v||'').trim();const n=/^[-+]?\d+$/.test(v)?sg(+v):(/^[-−]/.test(v)?v:'+'+v);return n+' em '+tgN(S,f.a).replace(/^Atributo: |^Perícia: /,'').replace(/ \(número ou dado, ex\.: 1d6\)/,'')};

// ---------- editor do sistema ----------
const SECS=[['bas','Básico'],['at','Atributos'],['pe','Perícias'],['rc','Recursos'],['nu','Números'],['dd','Dados'],['li','Listas'],['ky','Classes e raças'],['cd','Condições'],['tx','Campos'],['ab','Abas da ficha'],['tst','Testar']];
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
 else if(sec==='rc'){h+=box('Recursos',`${S.rc.map((r,i)=>`<div class="csrow"><div class="g2">${inp('Nome','rc.'+i+'.n',{ph:'Pontos de Vida',max:30})}${inp('Sigla','rc.'+i+'.s',{ph:'PV',max:8})}</div>${inp('Máximo','rc.'+i+'.max',{f:1,ph:'10 + CON + NIVEL × 4'})}<div class="g2">${sel('Recupera','rc.'+i+'.rec',Object.entries(RECN))}${sel('Cor da barra','rc.'+i+'.cor',[['pv','Vermelha'],['pm','Azul'],['pe','Amarela'],['san','Roxa']])}</div>${chk('Pode ficar negativo','rc.'+i+'.neg')}${rowX('rc',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="rc">+ Recurso</button>`,'Vida, mana, sanidade, munição… Cada um tem valor atual e máximo na ficha.')+sigHelp(S)}
 else if(sec==='nu'){h+=box('Números calculados',`${S.nu.map((n,i)=>`<div class="csrow"><div class="g2">${inp('Nome','nu.'+i+'.n',{ph:'Defesa',max:30})}${inp('Sigla','nu.'+i+'.s',{ph:'DEF',max:8})}</div>${inp('Fórmula','nu.'+i+'.f',{f:1,ph:'10 + DES'})}${chk('Dá para rolar (ex.: Iniciativa)','nu.'+i+'.rl')}${rowX('nu',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="nu">+ Número</button>`,'Defesa, Iniciativa, Deslocamento, CD… A ficha calcula sozinha.')+sigHelp(S)}
 else if(sec==='dd'){const D=S.dd;h+=box('Dado do sistema',`${sel('Como se rola um teste','dd.tp',Object.entries(DTN))}
  ${D.tp==='d20'||D.tp==='soma'?`<div class="g3">${inp('Quantos dados','dd.n',{n:1})}${inp('Faces','dd.f',{n:1})}<div></div></div><div class="g2">${inp(D.tp==='d20'?'Crítico a partir de':'Crítico se a soma for','dd.cr',{n:1,hint:D.tp==='soma'?'0 = não tem':''})}${inp('Falha natural até','dd.fl',{n:1,hint:'0 = não tem'})}</div>`:''}
  ${D.tp==='pool'?`<div class="g3">${inp('Faces','dd.f',{n:1})}${inp('Sucesso com','dd.al',{n:1,hint:'ou mais'})}${inp('Dados extras','dd.n',{n:1,hint:'sempre somados'})}</div>${chk('O maior resultado explode (rola mais um)','dd.ex')}<p class="ytip">Número de dados = atributo + bônus da perícia.</p>`:''}
  ${D.tp==='d100'?`<div class="g2">${inp('Sucesso extremo até','dd.cr',{n:1,hint:'0 = um quinto do valor'})}${inp('Falha crítica a partir de','dd.fl',{n:1})}</div>`:''}
  ${D.tp!=='pool'?sel('No crítico, o dano','dd.cm',[['mult','Multiplica os dados'],['max','Fica no máximo'],['none','Não muda']]):''}${D.tp!=='pool'&&D.cm==='mult'?inp('Multiplicador','dd.cx',{n:1}):''}`,'Vantagem e desvantagem (botão no topo da ficha) funcionam em todos os tipos.')}
 else if(sec==='li'){h+=box('Listas da ficha',`${S.li.map((l,i)=>`<div class="csrow"><div class="g2">${inp('Nome da lista','li.'+i+'.n',{ph:'Habilidades, Itens, Magias…',max:30})}${S.li[i].inv?sel('Limite de carga','li.'+i+'.cap',[['','Sem limite']].concat(S.nu.map(n=>[n.id,n.n||n.s]))):'<div></div>'}</div>${chk('Tem quantidade e peso (inventário)','li.'+i+'.inv')}
   <details class="ytoc csopen"${V.los.has(l.id)?' open':''} data-lo="${E(l.id)}"><summary>Opções prontas para os jogadores (${(S.cat[l.id]||[]).length})</summary>${(S.cat[l.id]||[]).map((x,j)=>entEd('cat.'+l.id+'.'+j,x,l,'cat.'+l.id,j)).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="cat.${E(l.id)}">+ Opção</button></details>${rowX('li',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="li">+ Lista</button>`,'Cada lista vira uma aba da ficha. Os jogadores escolhem das opções prontas ou escrevem as próprias.')+sigHelp(S)}
 else if(sec==='ky'){h+=box('Classes, raças e origens',`${S.ky.map((k,i)=>`<div class="csrow">${inp('Nome da categoria','ky.'+i+'.n',{ph:'Classe, Raça, Origem, Clã…',max:30})}
   ${(k.op||[]).map((o,j)=>opEd('ky.'+i+'.op.'+j,o,'ky.'+i+'.op',j)).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="ky.${i}.op">+ Opção de ${E(k.n||'categoria')}</button>${rowX('ky',i)}</div>`).join('')}<button type="button" class="btn csadd" data-cs="add" data-a="ky">+ Categoria</button>`,'Cada categoria vira uma escolha na ficha (ex.: Classe: Guerreiro ou Mago). A opção escolhida dá bônus, treina perícias e tem ganhos por nível. Nos ganhos, o jogador pode ter que escolher itens de uma lista, e a ficha pede isso ao subir de nível.')+sigHelp(S)}
 else if(sec==='ab'){const cust=Array.isArray(S.lay);const L=cust?S.lay:defLay(S);const opts=blocks(S);
  h+=box('Abas da ficha',`${cust?'':'<p class="ytip" style="margin-top:0">Agora a ficha usa a arrumação padrão. Toque em “Arrumar do meu jeito” para mudar as abas e a ordem dos blocos.</p>'}
   ${L.map((t,i)=>`<div class="csrow">${cust?inp('Nome da aba','lay.'+i+'.n',{max:24}):`<b>${E(t.n)}</b>`}<ul class="csbl">${t.b.map((b,j)=>`<li><span>${E(blkN(S,b))}</span>${cust?rowX('lay.'+i+'.b',j):''}</li>`).join('')||'<li class="mut">Aba vazia</li>'}</ul>
    ${cust?`<select data-csadd="lay.${i}.b" aria-label="Pôr um bloco nesta aba"><option value="">+ Pôr um bloco nesta aba…</option>${opts.map(([k,n])=>`<option value="${E(k)}">${E(n)}</option>`).join('')}</select>${rowX('lay',i)}`:''}</div>`).join('')}
   ${cust?`<button type="button" class="btn csadd" data-cs="add" data-a="lay">+ Aba</button><button type="button" class="btn csadd" data-cs="laydef" style="margin-top:8px">Voltar ao padrão</button>`:`<button type="button" class="btn r csadd" data-cs="laycust">Arrumar do meu jeito</button>`}`,'Cada aba aparece no topo da ficha. Dentro dela, os blocos ficam na ordem que você escolher.')}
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
// editor de uma opção de categoria (ex.: a classe Guerreiro)
function opEd(base,o,arr,j){const S=V.ed;const tr=o.tr||[];return `<details class="ytoc csopen"${V.los.has(o.id)?' open':''} data-lo="${E(o.id)}"><summary>${E(o.n||'Nova opção')}</summary>
 <div class="g2">${inp('Nome',base+'.n',{max:40})}${sel('Treino que dá',base+'.gr',S.gr.map((g,k)=>[k,g.n]),{n:1})}</div>${inp('Descrição',base+'.d',{ta:2,max:1500})}
 ${S.pe.length?`<label>Perícias treinadas</label><div class="cstrk">${S.pe.map(p=>`<button type="button" class="cschip${tr.includes(p.id)?' on':''}" data-cs="trk" data-a="${base}.tr" data-v="${E(p.id)}" aria-pressed="${tr.includes(p.id)}">${E(p.n||'?')}</button>`).join('')}</div>`:''}
 ${fxEd(base,o.fx)}
 <label style="margin-top:10px">Ganhos por nível</label>${(o.nv||[]).map((g,k)=>{const gb=base+'.nv.'+k;const lc=S.cat[g.el]||[];return `<div class="csent"><div class="g3">${inp(E(S.lv.n||'Nível'),gb+'.nv',{n:1})}${inp('Nome',gb+'.n',{cls:'csw2',max:60})}</div>${inp('O que ganha',gb+'.d',{ta:2,max:800})}${fxEd(gb,g.fx)}
  <div class="g2">${sel('Escolher da lista',gb+'.el',[['','Não tem escolha']].concat(S.li.map(l=>[l.id,l.n])))}${g.el?inp('Quantas',gb+'.eq',{n:1}):'<div></div>'}</div>
  ${g.el&&lc.length?`<label>Só destas opções <small>nenhuma marcada = qualquer uma</small></label><div class="cstrk">${lc.map(x=>`<button type="button" class="cschip${(g.eo||[]).includes(x.id)?' on':''}" data-cs="trk" data-a="${gb}.eo" data-v="${E(x.id)}">${E(x.n||'?')}</button>`).join('')}</div>`:''}${rowX(base+'.nv',k)}</div>`}).join('')}
 <button type="button" class="btn csadd" data-cs="add" data-a="${base}.nv">+ Ganho por nível</button>${rowX(arr,j)}</details>`}
// blocos que podem ir nas abas da ficha
function blocks(S){const B=[['pers','Nome, jogador e '+(S.lv.on?S.lv.n:'nível')],['ky',(S.ky.map(k=>k.n).join(', ')||'Classe e raça')+' (escolhas)'],['gan','Ganhos por nível'],['rc','Recursos'],['at','Atributos'],['nu','Números'],['act','Ações rápidas'],['cdl','Condições ligadas'],['pe','Perícias'],['cd','Condições']];
 S.li.forEach(l=>B.push(['l:'+l.id,'Lista: '+(l.n||'?')]));B.push(['tx','Campos de texto'],['notas','Anotações'],['regras','Regras do sistema']);return B}
const blkN=(S,b)=>((blocks(S).find(x=>x[0]===b)||[])[1])||'(bloco apagado)';
function defLay(S){const L=[{id:'t_f',n:'Ficha',b:['pers'].concat(S.ky.length?['ky']:[],S.rc.length?['rc']:[],S.at.length?['at']:[],S.nu.length?['nu']:[],['act','cdl'])}];
 if(S.pe.length)L.push({id:'t_p',n:'Perícias',b:['pe']});S.li.forEach(l=>L.push({id:'t_'+l.id,n:l.n||'Lista',b:['l:'+l.id]}));
 if(S.ky.some(k=>(k.op||[]).some(o=>(o.nv||[]).length)))L.push({id:'t_g',n:'Evolução',b:['gan']});if(S.cd.length)L.push({id:'t_c',n:'Condições',b:['cd']});L.push({id:'t_x',n:'Personagem',b:['tx','notas','regras']});return L}
// abas da ficha: as do criador (com as listas que ele não pôs em nenhuma aba no fim) ou as padrão
function layOf(S){if(!Array.isArray(S.lay)||!S.lay.length)return defLay(S);const L=S.lay.map(t=>({id:t.id,n:t.n||'Aba',b:(t.b||[]).filter(b=>!/^l:/.test(b)||S.li.some(l=>'l:'+l.id===b))}));
 S.li.forEach(l=>{if(!L.some(t=>t.b.includes('l:'+l.id)))L.push({id:'t_'+l.id,n:l.n||'Lista',b:['l:'+l.id]})});return L}
// problemas que impedem as contas de funcionarem
function problems(S){const P=[],kn=known(S),seen={};
 const sig=(s,o)=>{const k=N(s);if(!k){P.push(o+' está sem sigla.');return}if(!/^[a-z_][a-z0-9_]*$/.test(k))P.push('A sigla “'+s+'” só pode ter letras, números e _.');if(seen[k])P.push('A sigla “'+s+'” está repetida.');seen[k]=1};
 S.at.forEach(a=>sig(a.s,'O atributo '+(a.n||'sem nome')));S.nu.forEach(n=>sig(n.s,'O número '+(n.n||'sem nome')));S.rc.forEach(r=>sig(r.s,'O recurso '+(r.n||'sem nome')));
 const ck=(f,o,kx)=>{const e=fCheck(f,known(S,kx));if(e)P.push(o+': '+e)};
 S.gr.forEach(g=>ck(g.b,'Grau '+g.n));S.rc.forEach(r=>ck(r.max,r.n||r.s));S.nu.forEach(n=>ck(n.f,n.n||n.s));if(S.mod.tp==='f')ck(S.mod.f,'Modificador',['valor']);
 S.li.forEach(l=>(S.cat[l.id]||[]).forEach(x=>{ck(x.req,x.n+' (pré-requisito)');ck(x.tt,x.n+' (teste)');ck(diceSplit(x.dn).f,x.n+' (dano)');ck(x.cv,x.n+' (custo)');(x.fx||[]).forEach(f=>ck(diceSplit(f.v).f,x.n+' (efeito)'))}));
 S.cd.forEach(d=>(d.fx||[]).forEach(f=>ck(diceSplit(f.v).f,d.n+' (efeito)')));
 S.ky.forEach(k=>(k.op||[]).forEach(o=>{(o.fx||[]).forEach(f=>ck(diceSplit(f.v).f,(o.n||k.n)+' (efeito)'));(o.nv||[]).forEach(g=>{(g.fx||[]).forEach(f=>ck(diceSplit(f.v).f,(o.n||k.n)+', '+(g.n||'ganho')+' (efeito)'));if(g.el&&num(g.eq)>0&&!(S.cat[g.el]||[]).length)P.push((o.n||k.n)+': o ganho “'+(g.n||'sem nome')+'” pede escolha numa lista sem opções prontas.')})}));
 // contas que dependem delas mesmas
 const c=cNew(S);const R=calc(c,S);S.rc.forEach(r=>R.val('rc',r.id));S.nu.forEach(n=>R.val('nu',n.id));S.pe.forEach(p=>R.val('pe',p.id));if(R.errs.length)P.push('Alguma conta usa ela mesma (por exemplo, DEF = DEF + 1).');
 if(!String(S.n||'').trim())P.push('Dê um nome ao sistema.');
 return [...new Set(P)]}
const NEW={at:()=>ATR('','',{min:0,max:20,d:0}),pe:()=>PER('',''),gr:()=>({n:'',b:'0'}),rc:()=>({id:uid(),n:'',s:'',max:'10',cor:'pv',rec:'longo'}),nu:()=>({id:uid(),n:'',s:'',f:'0',rl:0}),li:()=>({id:uid(),n:'Nova lista',inv:0,cap:''}),cd:()=>({id:uid(),n:'',d:'',fx:[]}),tx:()=>({id:uid(),n:'',lg:0}),fx:()=>({a:'tst',v:'1'}),cat:()=>({id:uid(),n:'',d:'',md:'sempre',fx:[],tt:'',dn:'',cr:'',cv:'',req:'',q:1,p:0}),ky:()=>({id:uid(),n:'Nova categoria',op:[]}),op:()=>({id:uid(),n:'',d:'',fx:[],tr:[],gr:1,nv:[]}),gan:()=>({id:uid(),nv:1,n:'',d:'',fx:[],el:'',eq:0,eo:[]}),lay:()=>({id:uid(),n:'Nova aba',b:[]})};

// ---------- ficha ----------
const fIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label>${o.ta?`<textarea data-cf="${p}" rows="${o.ta}">${E(v??'')}</textarea>`:`<input data-cf="${p}"${o.n?' data-cn="1" type="number" inputmode="numeric"':''} value="${E(v??'')}"${o.ph?` placeholder="${E(o.ph)}"`:''}>`}</div>`;
const fStep=(act,id,val,o={})=>`<div class="st clst"><button type="button" data-cs="${act}" data-id="${id}" data-d="-1" aria-label="Diminuir ${E(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${E(val)}" ${o.ed?`data-csrv="${id}" inputmode="numeric" autocomplete="off"`:'readonly inputmode="none"'} aria-label="${E(o.lb||'')}"><button type="button" data-cs="${act}" data-id="${id}" data-d="1" aria-label="Aumentar ${E(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
// o menor valor de um recurso: 0 ou, se o sistema deixa ficar negativo, o máximo com sinal de menos
const rcMin=(r,m)=>r&&r.neg?-m:0;
const rcPor=(c,S,R,id,v)=>{const m=R.val('rc',id);c.r[id]=Math.max(rcMin(S.rc.find(x=>x.id===id),m),Math.min(m,Math.round(num(v))));saveDb();render()};
const bar=(v,m,k)=>`<div class="rbar ${k}"><i style="width:${Math.max(0,Math.min(100,m?v/m*100:0))}%"></i></div>`;
const box=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const DIEI='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 2 21 7v10l-9 5-9-5V7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 2v20M3 7l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
// blocos da ficha
function blk(b,c,S,R){
 if(b==='pers')return box('Personagem',`${fIn('Nome','nome',c.nome)}<div class="g2">${fIn('Jogador','jogador',c.jogador)}${S.lv.on?`<div><label>${E(S.lv.n)}</label>${fStep('nv','',c.nv,{lb:S.lv.n,dn:c.nv<=S.lv.min,up:c.nv>=S.lv.max})}</div>`:'<div></div>'}</div>`);
 if(b==='ky'){if(!S.ky.length)return '';const P=pend(c,S);return box(E(S.ky.map(k=>k.n).join(' e ')),`<div class="g2 csky">${S.ky.map(k=>{const o=optOf(S,c,k);return `<div><label>${E(k.n)}</label><select data-cf="ky.${E(k.id)}"><option value="">Escolher…</option>${(k.op||[]).map(x=>`<option value="${E(x.id)}"${o&&o.id===x.id?' selected':''}>${E(x.n)}</option>`).join('')}</select>${o&&o.d?`<small class="mut">${E(o.d)}</small>`:''}</div>`}).join('')}</div>
  ${P.length?`<div class="cspend" role="status"><b>${P.reduce((a,x)=>a+x.need,0)} escolha${P.reduce((a,x)=>a+x.need,0)>1?'s':''} para fazer</b><p>${P.map(x=>E(x.o.n+': '+(x.g.n||'escolha')+' ('+x.need+')')).join(' · ')}</p><button type="button" class="btn r" data-cs="pend">Escolher agora</button></div>`:''}
  ${S.ky.some(k=>optOf(S,c,k))?`<p class="ytip">${E(S.ky.map(k=>{const o=optOf(S,c,k);return o?[(o.fx||[]).map(f=>fxTxt(S,f)).join(', '),(o.tr||[]).length?'treina '+o.tr.map(id=>(S.pe.find(p=>p.id===id)||{}).n).filter(Boolean).join(', '):''].filter(Boolean).join(' · '):''}).filter(Boolean).join(' · '))}</p>`:''}`)}
 if(b==='gan'){const L=[];S.ky.forEach(k=>{const o=optOf(S,c,k);if(o)(o.nv||[]).forEach(g=>L.push({o,g}))});if(!S.ky.length)return '';
  L.sort((a,x)=>num(a.g.nv)-num(x.g.nv));return box('Ganhos por '+E(N(S.lv.n)===N('nível')?'nível':S.lv.n),L.length?`<ol class="csgan">${L.map(({o,g})=>{const ok=num(g.nv)<=c.nv;const ch=g.el?(c.li[g.el]||[]).filter(e=>e.from===g.id).map(e=>entOf(S,g.el,e).n):[];const need=g.el?num(g.eq)-ch.length:0;
   return `<li class="${ok?'on':''}"><span class="csgnv">${E(g.nv)}</span><div><b>${E(g.n||'Ganho')}</b> <small class="mut">${E(o.n)}</small>${g.d?`<p>${E(g.d)}</p>`:''}${(g.fx||[]).length?`<p class="mut csfxl">${g.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</p>`:''}${ch.length?`<p class="csfxl">Escolheu: ${E(ch.join(', '))}</p>`:''}${ok&&need>0?`<button type="button" class="btn r csmini" data-cs="gpk" data-id="${E(g.id)}">Escolher ${need}</button>`:''}${!ok?'<small class="mut">Ainda não chegou neste '+E(N(S.lv.n))+'</small>':''}</div></li>`}).join('')}</ol>`:'<p class="mut">Escolha '+E(S.ky.map(k=>k.n).join(' e ').toLowerCase())+' para ver o que ganha em cada nível.</p>')}
 if(b==='rc')return '';// os recursos ficam no resumo do alto; o descanso, na janela dele
 if(b==='at'){if(!S.at.length)return '';return box('Atributos',`<div class="csat">${S.at.map(a=>{const v=R.val('av',a.id),m=R.val('am',a.id),base=num(c.at[a.id]);return `<div class="csac"><small>${E(a.n)}</small><button type="button" class="csbig" data-cs="rat" data-id="${E(a.id)}" aria-label="Rolar ${E(a.n)}">${S.mod.tp==='igual'?v:sg(m)} ${DIEI}</button>${S.mod.tp!=='igual'||v!==base?`<small class="mut">${S.mod.tp!=='igual'?'valor '+v:'base '+base}</small>`:''}${fStep('at',a.id,base,{lb:a.n,dn:base<=num(a.min),up:base>=num(a.max)})}</div>`}).join('')}</div><p class="ytip">Toque no número para rolar. Os números já contam os efeitos ligados.</p>`)}
 if(b==='nu'){if(!S.nu.length)return '';return box('Números',`<div class="ystat">${S.nu.map(n=>{const v=R.val('nu',n.id);return n.rl?`<button type="button" class="csnum" data-cs="rnu" data-id="${E(n.id)}"><small>${E(n.n)}</small><b>${S.dd.tp==='d100'||S.dd.tp==='pool'?v:sg(v)} ${DIEI}</b></button>`:`<div><small>${E(n.n)}</small><b>${v}</b></div>`}).join('')}</div>`)}
 if(b==='act'){const atks=[];S.li.forEach(l=>(c.li[l.id]||[]).forEach((e0,i)=>{const e=entOf(S,l.id,e0);if((e.tt||e.dn)&&((e.md||'sempre')!=='equipar'||e0.eq))atks.push([l,e,i])}));const bt=criaBt(S);return atks.length||bt?box('Ações rápidas',atks.map(([l,e,i])=>actRow(S,R,l,e,i)).join('')+bt):''}
 if(b==='cdl'){const on=S.cd.filter(d=>c.cd.includes(d.id));return on.length?box('Condições ligadas',`<div class="ychips">${on.map(d=>`<button type="button" class="ychip on" data-cs="cd" data-id="${E(d.id)}">${E(d.n)} ✕</button>`).join('')}</div>`):''}
 if(b==='pe'){if(!S.pe.length)return '';return box('Perícias',`<div class="cspe">${S.pe.map(p=>{const v=R.val('pe',p.id),a=S.at.find(x=>x.id===p.a),g=+c.gr[p.id]||0,t=R.TR[p.id]||0;return `<div class="cspr"><button type="button" class="csroll" data-cs="rpe" data-id="${E(p.id)}"><b>${E(p.n)}</b>${a?`<small>${E(a.s)}</small>`:''}<span>${testLbl(S,v)} ${DIEI}</span></button><select data-cf="gr.${E(p.id)}" aria-label="Treino em ${E(p.n)}">${S.gr.map((x,k)=>`<option value="${k}"${k===Math.max(g,t)?' selected':''}${k<t?' disabled':''}>${E(x.n)}</option>`).join('')}</select><input data-cf="pb.${E(p.id)}" data-cn="1" type="number" inputmode="numeric" value="${E(c.pb[p.id]||'')}" placeholder="+0" aria-label="Outros bônus em ${E(p.n)}"></div>`}).join('')}</div><p class="ytip">Escolha o treino e, se tiver, escreva outros bônus. Treinos que vêm da ${E((S.ky[0]||{}).n||'classe').toLowerCase()} já aparecem marcados. Toque no nome para rolar.</p>`)}
 if(b.startsWith('l:')){const l=S.li.find(x=>'l:'+x.id===b);return l?listTab(c,S,R,l):''}
 if(b==='cd'){if(!S.cd.length)return '';return box('Condições',`<div class="cscd">${S.cd.map(d=>{const on=c.cd.includes(d.id);return `<button type="button" class="card hbcard cscdb${on?' on':''}" data-cs="cd" data-id="${E(d.id)}" aria-pressed="${on}"><div><div class="ct">${on?'✓ ':''}${E(d.n)}</div>${d.d?`<div class="mut">${E(d.d)}</div>`:''}${(d.fx||[]).length?`<div class="mut csfxl">${d.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</div>`:''}</div></button>`}).join('')}</div><p class="ytip">Toque para ligar ou desligar.</p>`)}
 if(b==='tx')return S.tx.length?box('Sobre o personagem',S.tx.map(t=>fIn(E(t.n||'Campo'),'tx.'+t.id,c.tx[t.id],{ta:t.lg?4:0})).join('')):'';
 if(b==='notas')return box('Anotações',fIn('','notas',c.notas,{ta:6}));
 if(b==='regras')return `<details class="ytoc"><summary>Regras do sistema</summary>${rulesH(S)}</details>`;
 return ''}
function fichaR(c,S){cFix(c,S);head(c.nome||'Nova ficha','Voltar às fichas');const L=layOf(S);let t=L.find(x=>x.id===V.tab);if(!t){t=L[0];V.tab=t.id}nav(true,L.map(x=>[x.id,x.n]));const R=calc(c,S);
 const h=t.b.map(b=>blk(b,c,S,R)).join('')||'<p class="mut hbem">Esta aba está vazia.</p>';
 const y=window.scrollY;app().innerHTML=h;window.scrollTo(0,y)}
// criar ataque ou armadura direto na ficha: vira uma entrada da lista de itens (ou da primeira lista do sistema)
const criaLi=S=>S.li.find(l=>l.inv)||S.li[0]||null;
const criaBt=S=>!window.fcAtq||!criaLi(S)||document.documentElement.classList.contains('ro')?'':`<div class="fcab"><button type="button" class="btn" data-cs="catq">+ Criar ataque</button>${S.nu.length?'<button type="button" class="btn" data-cs="carm">+ Criar armadura</button>':'<span></span>'}</div>`;
function criaEnt(c,S,arm){const l=criaLi(S),{F,S:Sl}=fcAtq;if(!l)return;const nd=S.nu.find(n=>/defesa|armadura|esquiva|^(ca|cr|def|ac)$/.test(N(n.n))||/^(ca|cr|def|ac)$/.test(N(n.s||'')))||S.nu[0];
 const e=arm?{n:'',al:nd&&nd.id,v:'2'}:{n:'',tt:S.at[0]&&S.at[0].s||'',dn:'1d6'};
 const L=S.at.filter(a=>a.s).map(a=>[a.s,a.n]).concat(S.pe.filter(p=>p.n).map(p=>[key(p.n),p.n]));
 fcAtq.form({t:arm?'Criar armadura ou escudo':'Criar ataque',b:'Pôr na ficha',e,sub:arm?'Soma no número que você escolher enquanto estiver equipada.':'Aparece aqui em Ações rápidas, com o botão de rolar.',
  f:x=>F('Nome','n',x.n,{ph:arm?'Ex.: Couraça das Cinzas':'Ex.: Golpe do Trovão',cls:'hbwide'})+(arm?Sl('Soma em','al',x.al,S.nu.map(n=>[n.id,n.n]))+F('Quanto','v',x.v,{ph:'2',n:1}):(L.length?Sl('Teste','tt',x.tt,[['','Sem teste']].concat(L)):F('Teste','tt',x.tt,{ph:'5'}))+F('Bônus no teste','ba',x.ba||'',{ph:'+0',n:1})+F('Dano','dn',x.dn,{ph:'1d6 + '+((S.at[0]||{}).s||'2'),cls:'hbwide'}))+F('O que faz (opcional)','d',x.d||'',{ta:2,cls:'hbwide'}),
  ok:x=>{const er=arm?'':fCheck(diceSplit(x.dn).f,known(S));if(er){toast(er);return false}const b=Math.round(num(x.ba)),o={id:uid(),on:0,eq:1,n:x.n,d:x.d||'',q:1,p:0,cr:'',cv:'',tt:'',dn:'',md:'equipar',fx:[]};
   if(arm)o.fx=[{a:'nu.'+x.al,v:String(Math.round(num(x.v)))}];else{o.tt=(x.tt||'')+(b?(b>0&&x.tt?' + ':b<0?' - ':'')+Math.abs(b):'');o.dn=x.dn||''}
   if(!l.inv&&!arm)o.md='sempre';(c.li[l.id]=c.li[l.id]||[]).push(o);saveDb();render();toast(x.n+' foi para a ficha')}})}
// escolher para um ganho de nível (ex.: "Escolha 1 habilidade")
function gainPk(c,S,gid){const G=gains(S)[gid];if(!G)return;const {o,g}=G;const l=S.li.find(x=>x.id===g.el);if(!l){toast('A lista deste ganho não existe mais');return}
 const has=(c.li[l.id]||[]).filter(e=>e.from===g.id);const need=num(g.eq)-has.length;if(need<=0){pkClose();return}const R=calc(c,S);
 const mine=new Set((c.li[l.id]||[]).map(e=>e.cid).filter(Boolean));const sc=x=>(mine.has(x.id)?2:0)+(x.req&&!R.ev(x.req)?1:0);const L=(S.cat[l.id]||[]).filter(x=>!(g.eo||[]).length||g.eo.includes(x.id)).sort((x,y)=>sc(x)-sc(y));
 pkOpen((o.n||'')+' · '+(g.n||'Escolha'),`<p class="mut" style="margin-top:0">${E(S.lv.n)} ${E(g.nv)}: escolha ${need} em ${E(l.n)}.${g.d?' '+E(g.d):''}</p>`+L.map(x=>{const ok=!x.req||R.ev(x.req);const tem=mine.has(x.id);return `<button type="button" class="card hbcard cspk${ok&&!tem?'':' csno'}" data-cs="gsel" data-g="${E(g.id)}" data-id="${E(x.id)}"${tem?' disabled':''}><div><div class="ct">${E(x.n)}${tem?' <small class="mut">(já tem)</small>':''}</div>${x.d?`<div class="mut">${E(x.d)}</div>`:''}${(x.fx||[]).length?`<div class="mut csfxl">${x.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</div>`:''}${x.req?`<div class="mut">${ok?'✓':'✕'} Pré-requisito: ${E(x.req)}</div>`:''}</div><span class="go" aria-hidden="true">+</span></button>`}).join('')+`<button type="button" class="btn" data-cs="pkx" style="width:100%;margin-top:4px">Escolher depois</button>`)}
const entInfo=(S,R,e)=>{const tv=e.tt?testVal(R,e.tt)+R.atk():null;const cu=e.cr?S.rc.find(r=>r.id===e.cr):null;return [e.tt?'Teste '+testLbl(S,tv):'',e.dn?(e.tt?'Dano ':'')+dmgTxt(R,[e.dn].concat(e.tt?R.dmgX():[]).join('+')).replace(/^—$/,''):'',cu?'Custa '+(Math.floor(R.ev(e.cv))||0)+' '+E(cu.s||cu.n):''].filter(Boolean).join(' · ')};
function actRow(S,R,l,e,i){
 return `<div class="csact"><div><b>${E(e.n||'Sem nome')}</b><small class="mut">${entInfo(S,R,e)}</small></div><button type="button" class="btn r" data-cs="use" data-l="${E(l.id)}" data-i="${i}">${e.tt?'Rolar':'Usar'}</button></div>`}
function listTab(c,S,R,l){const L=c.li[l.id]||[];let h='';const cat=S.cat[l.id]||[];
 const peso=l.inv?L.reduce((a,e0)=>{const e=entOf(S,l.id,e0);return a+num(e0.q==null?e.q||1:e0.q)*pesoDe(e0,e)},0):0;const cap=l.cap?R.val('nu',l.cap):0;
 h+=box(E(l.n),`${l.inv?`<p class="cscarga${cap&&peso>cap?' over':''}">Peso: <b>${Math.round(peso*10)/10}</b>${cap?' de '+cap:''}${cap&&peso>cap?' · sobrecarregado':''}</p>`:''}
  ${L.length?L.map((e0,i)=>{const e=entOf(S,l.id,e0);const md=e.md||'sempre';const ok=!e.req||R.ev(e.req);return `<div class="csli${(md==='ligar'&&e0.on)||(md==='equipar'&&e0.eq)?' on':''}"><div class="cslih"><b>${E(e.n||'Sem nome')}</b>${e0.from&&gains(S)[e0.from]?`<span class="hbtag">${E(gains(S)[e0.from].o.n)} · ${E(S.lv.n)} ${E(gains(S)[e0.from].g.nv)}</span>`:e._cat?'':'<span class="hbtag">Própria</span>'}${!ok?'<span class="hbtag csreq">Sem o pré-requisito</span>':''}</div>
   ${e.d?`<p>${E(e.d)}</p>`:''}${entInfo(S,R,e)?`<p class="mut csfxl">${entInfo(S,R,e)}</p>`:''}${(e.fx||[]).length?`<p class="mut csfxl">${e.fx.map(f=>E(fxTxt(S,f))).join(' · ')}${md!=='sempre'?' · '+MDN[md].toLowerCase():''}</p>`:''}
   <div class="cslib">${md==='ligar'?`<label class="ofok"><input type="checkbox" data-cs="on" data-l="${E(l.id)}" data-i="${i}"${e0.on?' checked':''}> Ligado</label>`:''}${md==='equipar'?`<label class="ofok"><input type="checkbox" data-cs="eq" data-l="${E(l.id)}" data-i="${i}"${e0.eq?' checked':''}> Equipado</label>`:''}
   ${l.inv?`<span class="csq">Qtd.</span>${fStep('q',l.id+'|'+i,num(e0.q==null?e.q||1:e0.q),{lb:'quantidade',dn:num(e0.q==null?e.q||1:e0.q)<=0})}<label class="pkl">Peso <input data-cspk="${E(l.id)}|${i}" inputmode="decimal" autocomplete="off" value="${E(String(pesoDe(e0,e)).replace('.',','))}" aria-label="Peso de ${E(e.n||'item')}"></label>`:''}
   ${e.tt||e.dn||e.cr?`<button type="button" class="btn r" data-cs="use" data-l="${E(l.id)}" data-i="${i}">${e.tt||e.dn?'Rolar':'Usar'}</button>`:''}<button type="button" class="btn hbdel csmini" data-cs="lrm" data-l="${E(l.id)}" data-i="${i}" aria-label="Tirar da ficha">${V.larm===l.id+'|'+i?'?':'✕'}</button></div></div>`}).join(''):'<p class="mut">Nada ainda.</p>'}
  <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">${cat.length?`<button type="button" class="btn r" data-cs="lpick" data-l="${E(l.id)}">+ Escolher das opções</button>`:''}<button type="button" class="btn" data-cs="lown" data-l="${E(l.id)}">+ Criar a sua</button></div>`);
 if(V.own===l.id){const o=V.ow;h+=box('Nova entrada',`${fIn('Nome','ow.n',o.n)}${fIn('Descrição','ow.d',o.d,{ta:2})}<div class="g2">${fIn('Teste (sigla ou conta)','ow.tt',o.tt,{ph:'FOR'})}${fIn('Dano ou efeito rolado','ow.dn',o.dn,{ph:'1d6 + FOR'})}</div>${l.inv?`<div class="g2">${fIn('Quantidade','ow.q',o.q,{n:1})}${fIn('Peso','ow.p',o.p,{n:1})}</div>`:''}<div class="g2"><div><label>Custo</label><select data-cf="ow.cr"><option value="">Sem custo</option>${S.rc.map(r=>`<option value="${E(r.id)}"${o.cr===r.id?' selected':''}>${E(r.n||r.s)}</option>`).join('')}</select></div>${fIn('Quanto','ow.cv',o.cv,{ph:'1'})}</div><small class="cserr">${E([fCheck(o.tt,known(S)),fCheck(diceSplit(o.dn).f,known(S)),fCheck(o.cv,known(S))].filter(Boolean)[0]||'')}</small><div class="row" style="gap:8px"><button type="button" class="btn r" data-cs="lownok" data-l="${E(l.id)}">Pôr na ficha</button><button type="button" class="btn" data-cs="lownx">Cancelar</button></div>`)}
 return h}
function pickList(c,S,l){const R=calc(c,S);const cat=S.cat[l.id]||[];
 pkOpen('Escolher: '+(l.n||'opção'),cat.map(x=>{const ok=!x.req||R.ev(x.req);const has=(c.li[l.id]||[]).some(e=>e.cid===x.id);return `<button type="button" class="card hbcard cspk${ok?'':' csno'}" data-cs="lpk" data-l="${E(l.id)}" data-id="${E(x.id)}"><div><div class="ct">${E(x.n)}${has?' <small class="mut">(já tem)</small>':''}</div>${x.d?`<div class="mut">${E(x.d)}</div>`:''}${(x.fx||[]).length?`<div class="mut csfxl">${x.fx.map(f=>E(fxTxt(S,f))).join(' · ')}</div>`:''}${x.req?`<div class="mut">${ok?'✓':'✕'} Pré-requisito: ${E(x.req)}</div>`:''}</div><span class="go" aria-hidden="true">+</span></button>`}).join('')||'<p class="mut">Nenhuma opção pronta.</p>')}
// usar/rolar uma entrada
function useEnt(c,S,lid,i){const l=S.li.find(x=>x.id===lid);const e0=(c.li[lid]||[])[i];if(!l||!e0)return;const e=entOf(S,lid,e0);let R=calc(c,S),av='';
 if(e.cr){const r=S.rc.find(x=>x.id===e.cr);const v=Math.max(0,Math.floor(R.ev(e.cv)));if(r&&v){const at=R.val('ra',r.id);if(at<v){toast('Falta '+(r.s||r.n)+': precisa de '+v+', tem '+at);return}c.r[r.id]=at-v;av='Gastou '+v+' '+(r.s||r.n)}}
 // o que vale "quando ligado" liga sozinho ao usar
 if(e.md==='ligar'&&!e0.on){e0.on=1;av=(av?av+'. ':'')+(e.n||'Habilidade')+': ligado'}
 if(av){saveDb();toast(av);R=calc(c,S)}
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
  if(n&&window.lxCsPoe)lxCsPoe(clone(S0));fichas(S0.id).forEach(c=>{if(window.fcTrash)fcTrash(c.id)});saveDb();sysDel(S0.id);toast('Sistema apagado');go(()=>{V.v='home';render()},-1);return}
 if(a==='upd'&&S0){const x=V.upd[S0.id];if(!x)return;try{const o=JSON.parse(x.x);installSys(o,x,true);V.upd[S0.id]=null;toast('Sistema atualizado');render()}catch(err){toast('Não deu para atualizar agora')}return}
 if(a==='fnew'&&S0){const c=cNew(sFix(S0));db.push(c);saveDb();V.c=c;V.tab='ficha';go(()=>{V.v='ficha';render()},1);return}
 if(a==='fopen'){if(e.target.closest('[data-cs="fdel"]'))return;const c=db.find(x=>x.id===d.id);if(!c)return;V.c=c;V.tab='ficha';go(()=>{V.v='ficha';render()},1);return}
 if(a==='fdel'){e.stopPropagation();if(V.farm!==d.id){V.farm=d.id;render();setTimeout(()=>{if(V.farm===d.id){V.farm=null;render()}},3000);return}V.farm=null;if(window.fcTrash)fcTrash(d.id);saveDb();render();return}
 // editor
 if(V.v==='ed'&&V.ed){const S=V.ed;
  if(a==='sec'){V.eds=d.k;edR();window.scrollTo(0,0);return}
  if(a==='add'){const p=d.a;let arr=pth(S,p);const kind=p.endsWith('.fx')?'fx':p.endsWith('.op')?'op':p.endsWith('.nv')?'gan':p.startsWith('cat.')?'cat':p;if(!Array.isArray(arr)){setP(S,p,[]);arr=pth(S,p)}arr.push(NEW[kind]());if(kind==='li'){S.cat[arr[arr.length-1].id]=[]}const nw=arr[arr.length-1];if(nw&&nw.id&&['cat','op','ky','gan'].includes(kind))V.los.add(nw.id);V.dirty=true;edR();return}
  if(a==='rm'){const arr=pth(S,d.a),i=+d.i;if(!Array.isArray(arr))return;const x=arr[i];if(d.a==='li'&&x)delete S.cat[x.id];arr.splice(i,1);V.dirty=true;edR();return}
  if(a==='mv'){const arr=pth(S,d.a),i=+d.i,j=i+(+d.d);if(!Array.isArray(arr)||j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];V.dirty=true;edR();return}
  if(a==='trk'){let arr=pth(S,d.a);if(!Array.isArray(arr)){setP(S,d.a,[]);arr=pth(S,d.a)}const i=arr.indexOf(d.v);if(i>=0)arr.splice(i,1);else arr.push(d.v);V.dirty=true;edR();return}
  if(a==='laycust'){S.lay=clone(defLay(S));V.dirty=true;edR();return}
  if(a==='laydef'){S.lay=null;V.dirty=true;edR();return}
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
 if(a==='nv'){const o=c.nv;c.nv=Math.max(num(S.lv.min),Math.min(num(S.lv.max),c.nv+(+d.d)));saveDb();render();if(c.nv>o){const P=pend(c,S).filter(x=>num(x.g.nv)>o);const G=[];S.ky.forEach(k=>{const op=optOf(S,c,k);if(op)(op.nv||[]).forEach(g=>{if(num(g.nv)===c.nv&&(g.n||g.d))G.push(g.n||g.d)})});if(P.length)gainPk(c,S,P[0].g.id);else if(G.length)toast(S.lv.n+' '+c.nv+': ganhou '+G.join(', '))}return}
 if(a==='pend'){const P=pend(c,S);if(P.length)gainPk(c,S,P[0].g.id);return}
 if(a==='gpk'){gainPk(c,S,d.id);return}
 if(a==='gsel'){const G=gains(S)[d.g];if(!G)return;const x=(S.cat[G.g.el]||[]).find(y=>y.id===d.id);if(!x)return;if(x.req&&!R.ev(x.req)&&b.dataset.arm!=='1'){b.dataset.arm='1';toast('Falta o pré-requisito. Toque de novo para escolher mesmo assim.');return}
  (c.li[G.g.el]=c.li[G.g.el]||[]).push({id:uid(),cid:x.id,from:G.g.id,on:0,eq:0});saveDb();toast((x.n||'Opção')+' foi para a ficha');render();
  const left=num(G.g.eq)-(c.li[G.g.el]||[]).filter(e=>e.from===G.g.id).length;if(left>0){gainPk(c,S,G.g.id);return}const P=pend(c,S);if(P.length)gainPk(c,S,P[0].g.id);else pkClose();return}
 if(a==='at'){const A=S.at.find(x=>x.id===d.id);if(!A)return;c.at[A.id]=Math.max(num(A.min),Math.min(num(A.max),num(c.at[A.id])+(+d.d)));saveDb();render();return}
 if(a==='rc'){let dl=+d.d;if(dl<0){const t=Math.min(-dl,num(c.rt[d.id]));if(t){c.rt[d.id]-=t;dl+=t}}rcPor(c,S,R,d.id,R.val('ra',d.id)+dl);return}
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
 if(a==='catq'||a==='carm'){criaEnt(V.c,sFix(sysGet(V.c.csid)),a==='carm');return}
 if(a==='lown'){V.own=d.l;V.ow={n:'',d:'',tt:'',dn:'',cr:'',cv:'',q:1,p:0,md:'sempre',fx:[]};render();setTimeout(()=>{const i=document.querySelector('[data-cf="ow.n"]');if(i){i.scrollIntoView({block:'center'});i.focus()}},50);return}
 if(a==='lownx'){V.own=null;render();return}
 if(a==='lownok'){const o=V.ow;if(!String(o.n||'').trim()){toast('Dê um nome');return}(c.li[d.l]=c.li[d.l]||[]).push(Object.assign({id:uid(),on:0,eq:0},clone(o)));V.own=null;saveDb();render();return}
});
const S_=()=>sFix(sysGet(V.c&&V.c.csid)||{});
document.addEventListener('change',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;
 if(V.v==='ed'&&V.ed&&t.dataset.csadd){if(t.value){let arr=pth(V.ed,t.dataset.csadd);if(!Array.isArray(arr)){setP(V.ed,t.dataset.csadd,[]);arr=pth(V.ed,t.dataset.csadd)}arr.push(t.value);V.dirty=true}edR();return}
 if(V.v==='ed'&&V.ed&&t.dataset.ce){const p=t.dataset.ce;let v=t.type==='checkbox'?(t.checked?1:0):t.value;if(t.dataset.cn)v=num(v);if(p==='dd.tp')ddTroca(V.ed,V.ed.dd.tp,v);else setP(V.ed,p,v);V.dirty=true;
  if(t.tagName==='SELECT'||t.type==='checkbox'){edR()}else errUpd();return}
 const c=cur();if(V.v!=='ficha'||!c)return;
 if(t.dataset.cs==='on'||t.dataset.cs==='eq'){const e0=(c.li[t.dataset.l]||[])[+t.dataset.i];if(e0){e0[t.dataset.cs]=t.checked?1:0;saveDb();render()}return}
 // valor de um recurso escrito à mão: "12" troca, "+5" soma e "-7" tira (ou vira −7, se o recurso pode ficar negativo)
 if(t.dataset.csrv){const S=S_(),id=t.dataset.csrv,R=calc(c,S),r=S.rc.find(x=>x.id===id),x=(t.value.replace(/[−–]/g,'-').replace(/\s/g,'').match(/[+-]?\d+/)||[])[0];if(!x){render();return}rcPor(c,S,R,id,x[0]==='+'||(x[0]==='-'&&!(r&&r.neg))?R.val('ra',id)+(+x):+x);return}
 if(t.dataset.cspk&&V.v==='ficha'&&V.c){const [lid,i]=t.dataset.cspk.split('|'),e0=(V.c.li[lid]||[])[+i];if(e0){if(t.value.trim()==='')delete e0.p;else e0.p=Math.max(0,num(t.value));saveDb();render()}return}
 const p=t.dataset.cf;if(!p)return;
 if(p.startsWith('ow.')){V.ow[p.slice(3)]=t.dataset.cn?num(t.value):t.value;if(t.tagName==='SELECT')render();return}
 if(p.startsWith('ky.')){const kid=p.slice(3),old=c.ky[kid];c.ky[kid]=t.value;const K=S_().ky.find(k=>k.id===kid);const oo=K&&(K.op||[]).find(o=>o.id===old);if(oo){const ids=new Set((oo.nv||[]).map(g=>g.id));let n=0;Object.keys(c.li).forEach(l=>{const b=c.li[l].length;c.li[l]=c.li[l].filter(e=>!ids.has(e.from));n+=b-c.li[l].length});if(n)toast(n+(n>1?' escolhas':' escolha')+' de '+oo.n+' saíram da ficha')}
  saveDb();render();const P=pend(c,S_());if(P.length)gainPk(c,S_(),P[0].g.id);return}
 const [k,id]=p.split('.');if(id){c[k][id]=k==='gr'?+t.value:t.dataset.cn?num(t.value):t.value}else c[k]=t.value;saveDb();
 if(k==='nome'){const T=$$('#ttl');if(T)T.textContent=c.nome||'Nova ficha'}if(k==='gr'||k==='pb')render()});
document.addEventListener('input',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;
 if(V.v==='ed'&&V.ed&&t.dataset.ce){let v=t.value;if(t.dataset.cn)v=num(v);setP(V.ed,t.dataset.ce,v);V.dirty=true;if(t.dataset.cfm)errUpd();return}
 if(V.v==='ficha'&&t.dataset.cf&&t.dataset.cf.startsWith('ow.')&&V.ow){V.ow[t.dataset.cf.slice(3)]=t.value}});
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.lo){if(t.open)V.los.add(t.dataset.lo);else V.los.delete(t.dataset.lo)}},true);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='cs')return;const t=e.target;if(t&&t.matches&&t.matches('[role=button][data-cs]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click()}});
function errUpd(){document.querySelectorAll('.csed [data-err]').forEach(el=>{const p=el.dataset.err;const v=pth(V.ed,p);const kx=/^mod\.f$/.test(p)?['valor']:[];const f=/\.(dn|v)$/.test(p)?diceSplit(v).f:v;el.textContent=fCheck(f,known(V.ed,kx))})}

// ---------- Comunidade ----------
// instala (ou atualiza) um sistema baixado; devolve o id local
function installSys(o,x,upd){const S=sFix(clone(o)),igual=sysGet(o.id),old=ST.l.find(s=>s.src===x.id)||(upd&&igual&&igual.src?igual:null);
 S.src=x.id;S.au=x.au||'alguém';S.cu=x.u||Date.now();if(old){S.id=old.id}else if(igual){S.id=uid()}
 // publicação da própria pessoa, que não tem mais o original aqui: ele volta como dela, e a mesma publicação continua podendo ser atualizada
 if(eu()&&x.uid===eu()){S.id=o.id;delete S.src;delete S.au;delete S.cu}
 sysPut(S);return S.id}
// meu: o original desse sistema já está neste aparelho. A versão publicada nunca passa por cima dele
window.csInstall=(o,x)=>{meus();const m=sysGet(o.id);if(m&&!m.src)return {id:m.id,meu:true};const a=ST.l.find(s=>s.src===x.id),novo=!a||(a.cu||0)<(x.u||0);const id=installSys(o,x,true);return {id,had:!!a,novo}};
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
.csq{display:flex;gap:5px;margin-top:7px}.csq .btn.csmini{flex:1;min-width:0;padding:0 2px;font-size:14px}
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
.cstrk{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.cstrk .cschip{width:auto!important;flex:none!important;display:inline-flex;align-items:center;margin:0;border:1.5px solid var(--line);background:none;color:var(--ink);border-radius:999px;padding:5px 12px;font-weight:600;font-size:13.5px;font-family:inherit;cursor:pointer;min-height:32px}.cstrk .cschip.on{border-color:var(--red);background:var(--red);color:#fff}
.csw2{grid-column:span 2}
.csbl{list-style:none;margin:8px 0;padding:0}.csbl li{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding:4px 0}.csbl li .csrowa{margin:0}
.csky small{display:block;margin-top:4px;line-height:1.35}
.cspend{border:1.5px solid var(--red);border-radius:10px;padding:10px 12px;margin-top:10px}.cspend p{margin:4px 0 8px;font-size:14px}
.csgan{list-style:none;margin:0;padding:0}.csgan li{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);opacity:.6}.csgan li.on{opacity:1}.csgan li:last-child{border-bottom:0}.csgan p{margin:4px 0}
.csgnv{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-weight:800}.csgan li.on .csgnv{border-color:var(--red);color:var(--red)}
.csgan .btn.csmini{margin-top:6px;font-size:14px}
.ytoc.csopen>summary{font-size:15px}
@media(max-width:420px){.cspr{grid-template-columns:1fr auto 50px}.cspr select{max-width:128px}.csfxr{grid-template-columns:1fr 1fr auto}}`;
document.head.append(st);
window.CSDBG={get V(){return V},calc,compile,tpl,problems,get ST(){return ST}};
})();
// ===== SISTEMAS DA COMUNIDADE (fim) =====
;FCM.ok('cs');
