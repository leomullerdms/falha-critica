// Falha Crítica · parte "D&D 5e" (m/dnd.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== D&D 5e (início) =====
;(function(){
// Ficha de D&D 5ª edição em duas versões: regras de 2024 (SRD 5.2) e regras de 2014 (SRD 5.1), conteúdo aberto da Wizards of the Coast (CC-BY-4.0), em português.
// Cada ficha guarda a versão em c.ed ('2014'; sem o campo = 2024). Dados de 2024 em dnd.dat (ou DND_Z) e de 2014 em dnd14.dat (ou DND14_Z),
// abertos na primeira vez que cada versão é usada. ZD aponta para os dados da versão em uso (zUse).
// Fichas ficam em db com sis:'dnd'. Controles: data-zx (ações) e data-zk (campos).
let zc=null,ZT='geral',ZARM='',ZPK=null,ZD=null,ZE='24';const ZDS={},ZLDS={},ZERRS={};
const ZL={c:-1,s:-1,q:'',solo:false,hit:'',mode:'reg',ed:'24'};
// versão das regras: '24' (2024) ou '14' (2014)
const edOf=c=>c&&c.ed==='2014'?'14':'24';
const zUse=e=>{ZE=e==='14'?'14':'24';ZD=ZDS[ZE]||null;return ZD};
const E14=()=>ZE==='14';
const EDN={'24':'2024','14':'2014'};
const AK=['for','des','con','int','sab','car'];
const AN={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
const AB={for:'FOR',des:'DES',con:'CON',int:'INT',sab:'SAB',car:'CAR'};
const SKL=[['Acrobacia','des'],['Lidar com Animais','sab'],['Arcanismo','int'],['Atletismo','for'],['Atuação','car'],['Enganação','car'],['Furtividade','des'],['História','int'],['Intimidação','car'],['Intuição','sab'],['Investigação','int'],['Medicina','sab'],['Natureza','int'],['Percepção','sab'],['Persuasão','car'],['Prestidigitação','des'],['Religião','int'],['Sobrevivência','sab']];
const ZTABS=[['geral','Geral'],['per','Perícias'],['com','Combate'],['cls','Habilid.'],['mag','Magias'],['itn','Itens'],['pers','Notas'],['liv','Regras']];
const XP=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const FULL=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
const TEND=['','Leal e Bom','Neutro e Bom','Caótico e Bom','Leal e Neutro','Neutro','Caótico e Neutro','Leal e Mau','Neutro e Mau','Caótico e Mau'];
// armaduras: [nome, tipo, CA base, limite de DES (99 = sem limite, 0 = não soma), For mínima, desvantagem em Furtividade]
const ARM=[['Sem armadura','',10,99,0,0],['Acolchoada','Leve',11,99,0,1],['Couro','Leve',11,99,0,0],['Couro Batido','Leve',12,99,0,0],['Gibão de Pele','Média',12,2,0,0],['Cota de Malha Parcial','Média',13,2,0,0],['Loriga de Escamas','Média',14,2,0,1],['Couraça Peitoral','Média',14,2,0,0],['Armadura de Placas Parcial','Média',15,2,0,1],['Cota de Anéis','Pesada',14,0,0,1],['Cota de Malha','Pesada',16,0,13,1],['Armadura de Talas','Pesada',17,0,15,1],['Armadura de Placas','Pesada',18,0,15,1]];
const ARMV={'Couro batido':'Couro Batido','Gibão de peles':'Gibão de Pele','Camisão de malha':'Cota de Malha Parcial','Brunea':'Loriga de Escamas','Peitoral':'Couraça Peitoral','Meia-armadura':'Armadura de Placas Parcial','Cota de anéis':'Cota de Anéis','Cota de malha':'Cota de Malha','Cota de talas':'Armadura de Talas','Placas':'Armadura de Placas'};
// armas do SRD 5.2: [nome, categoria, dano, tipo, propriedades, maestria]
const WP=[["Desarmado","Simples corpo a corpo","1","contundente","",""],["Adaga","Simples corpo a corpo","1d4","perfurante","Acuidade, Arremesso (6/18 m), Leve","Ágil"],["Azagaia","Simples corpo a corpo","1d6","perfurante","Arremesso (9/36 m)","Lentidão"],["Cajado","Simples corpo a corpo","1d6","contundente","Versátil (1d8)","Derrubar"],["Clava","Simples corpo a corpo","1d4","contundente","Leve","Lentidão"],["Clava Grande","Simples corpo a corpo","1d8","contundente","Duas Mãos","Empurrar"],["Foice","Simples corpo a corpo","1d4","cortante","Leve","Ágil"],["Lança","Simples corpo a corpo","1d6","perfurante","Arremesso (6/18 m), Versátil (1d8)","Drenar"],["Maça","Simples corpo a corpo","1d6","contundente","","Drenar"],["Machadinha","Simples corpo a corpo","1d6","cortante","Arremesso (6/18 m), Leve","Afligir"],["Martelo Leve","Simples corpo a corpo","1d4","contundente","Arremesso (6/18 m), Leve","Ágil"],["Arco Curto","Simples à distância","1d6","perfurante","Duas Mãos, Munição (24/96 m; Flecha)","Afligir"],["Besta Leve","Simples à distância","1d8","perfurante","Duas Mãos, Munição (24/96 m; Virote), Recarga","Lentidão"],["Dardo","Simples à distância","1d4","perfurante","Acuidade, Arremesso (6/18 m)","Afligir"],["Funda","Simples à distância","1d4","contundente","Munição (9/36 m; Bala)","Lentidão"],["Alabarda","Marcial corpo a corpo","1d10","cortante","Duas Mãos, Extensão, Pesada","Trespassar"],["Chicote","Marcial corpo a corpo","1d4","cortante","Acuidade, Extensão","Lentidão"],["Cimitarra","Marcial corpo a corpo","1d6","cortante","Acuidade, Leve","Ágil"],["Espada Curta","Marcial corpo a corpo","1d6","perfurante","Acuidade, Leve","Afligir"],["Espada Grande","Marcial corpo a corpo","2d6","cortante","Duas Mãos, Pesada","Garantido"],["Espada Longa","Marcial corpo a corpo","1d8","cortante","Versátil (1d10)","Drenar"],["Glaive","Marcial corpo a corpo","1d10","cortante","Duas Mãos, Extensão, Pesada","Garantido"],["Lança de Montaria","Marcial corpo a corpo","1d10","perfurante","Duas Mãos (a menos que montado), Extensão, Pesada","Derrubar"],["Lança Longa","Marcial corpo a corpo","1d10","perfurante","Duas Mãos, Extensão, Pesada","Empurrar"],["Maça Estrela","Marcial corpo a corpo","1d8","perfurante","","Drenar"],["Machado de Batalha","Marcial corpo a corpo","1d8","cortante","Versátil (1d10)","Derrubar"],["Machado Grande","Marcial corpo a corpo","1d12","cortante","Duas Mãos, Pesada","Trespassar"],["Malho","Marcial corpo a corpo","2d6","contundente","Duas Mãos, Pesada","Derrubar"],["Mangual","Marcial corpo a corpo","1d8","contundente","","Drenar"],["Martelo de Guerra","Marcial corpo a corpo","1d8","contundente","Versátil (1d10)","Empurrar"],["Picareta de Guerra","Marcial corpo a corpo","1d8","perfurante","Versátil (1d10)","Drenar"],["Rapieira","Marcial corpo a corpo","1d8","perfurante","Acuidade","Afligir"],["Tridente","Marcial corpo a corpo","1d8","perfurante","Arremesso (6/18 m), Versátil (1d10)","Derrubar"],["Arco Longo","Marcial à distância","1d8","perfurante","Duas Mãos, Munição (45/180 m; Flecha), Pesada","Lentidão"],["Besta de Mão","Marcial à distância","1d6","perfurante","Leve, Munição (9/36 m; Virote), Recarga","Afligir"],["Besta Pesada","Marcial à distância","1d10","perfurante","Duas Mãos, Munição (30/120 m; Virote), Pesada, Recarga","Empurrar"],["Mosquete","Marcial à distância","1d12","perfurante","Duas Mãos, Munição (12/36 m; Bala), Recarga","Lentidão"],["Pistola","Marcial à distância","1d10","perfurante","Munição (9/27 m; Bala), Recarga","Afligir"],["Zarabatana","Marcial à distância","1","perfurante","Munição (7,5/30 m; Agulha), Recarga","Afligir"]];
// armas do SRD 5.1 (2014): a mesma lista sem maestria, com o que era diferente naquela versão
const WP14=WP.filter(w=>w[0]!=='Mosquete'&&w[0]!=='Pistola').map(w=>{const t={'Lança de Montaria':['1d12','Extensão, Especial (desvantagem contra alvo a até 1,5 m; a pé, usa as duas mãos)'],'Tridente':['1d6','Arremesso (6/18 m), Versátil (1d8)'],'Picareta de Guerra':['1d8','']}[w[0]];return [w[0],w[1],t?t[0]:w[2],w[3],t?t[1]:w[4],'']}).concat([['Rede','Marcial à distância','','','Arremesso (1,5/4,5 m), Especial (criatura Grande ou menor fica Contida; ela se solta com FOR CD 10 ou com 5 de dano cortante na rede, CA 10)','']]);
const WPL=e=>(e||ZE)==='14'?WP14:WP;
// arma da lista que deu origem ao ataque: o nome exato, o tipo guardado na ficha (w.b) ou o nome dentro de outro ("Arco Longo +1")
const wBase=(w,L=WPL())=>{const n=norm(w.n);return L.find(y=>norm(y[0])===n)||(w.b&&L.find(y=>y[0]===w.b))||L.filter(y=>(' '+n+' ').includes(' '+norm(y[0])+' ')).sort((a,b)=>b[0].length-a[0].length)[0]||null};
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=n=>(n>=0?'+':'−')+Math.abs(n);
const md=v=>Math.floor((n0(v)-10)/2);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const zUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const D=()=>ZD;
const MST={'Afligir':'Se acertar e causar dano, você tem Vantagem no próximo ataque contra a criatura até o fim do seu próximo turno.','Ágil':'O ataque extra da propriedade Leve pode ser feito dentro da ação Atacar, uma vez por turno.','Derrubar':'Se acertar, a criatura faz salvaguarda de Constituição (CD 8 + modificador do ataque + proficiência) ou fica Caída.','Drenar':'Se acertar, a criatura tem Desvantagem no próximo ataque dela antes do início do seu próximo turno.','Empurrar':'Se acertar, você pode empurrar a criatura (Grande ou menor) até 3 m para longe.','Garantido':'Se errar, a criatura ainda sofre dano igual ao modificador de atributo do ataque.','Lentidão':'Se acertar e causar dano, o Deslocamento da criatura cai 3 m até o início do seu próximo turno.','Trespassar':'Se acertar corpo a corpo, você pode atacar uma segunda criatura a até 1,5 m da primeira (sem somar o modificador ao dano), uma vez por turno.'};
const zRnd=(f=20)=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%f}catch(e){return 1+Math.floor(Math.random()*f)}};
const ord=n=>n+'º';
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
// ---------- acertos nos dados ----------
// Os textos das magias e dos monstros vêm prontos do pacote (dnd.dat ou dnd14.dat; a versão com código traz a cópia dela do de 2024).
// Aqui ficam os números que os botões usam e que faltavam ou estavam errados lá, para valer igual nas duas versões do site.
// spUp: tabela por círculo do espaço. spUp(4,'2d10 contundente + 4d6 gélido','1d10') soma 1d10 na primeira parte a cada círculo acima do 4º.
const spUp=(lv,base,inc)=>{const o={},I=(inc||'').split('+');
 for(let l=lv;l<=9;l++)o[l]=base.split('+').map((t,i)=>{const m=/^(\s*)(\d+)(.*)$/.exec(t),a=/^\s*(\d+)/.exec(I[i]||'');return m&&a?m[1]+(+m[2]+(l-lv)*a[1])+m[3]:t}).join('+');
 return o};
// dms = dano {círculo do espaço: dados}; dmc = dano do truque {nível do personagem: dados}; hl = cura; MOD = modificador de conjuração;
// at = pede ataque; dc = salvaguarda ('*' = depende do efeito); nr = raios ou dardos: [no círculo da magia, a mais por círculo] ou {nível: quantos}; nw = nome deles;
// ex = segunda rolagem e xn = nome dela; ap = o dano não sai na hora de conjurar, fica no botão Rolar dano; hw = o que a "cura" é; nt = aviso na rolagem
const SPX={
 // iguais em 2014 e 2024
 '':{'eldritch-blast':{nr:{1:1,5:2,11:3,17:4},nw:'raio'},'scorching-ray':{at:'ranged',dms:{2:'2d6'},nr:[3,1],nw:'raio'},'magic-missile':{dms:spUp(1,'3d4+3','1d4+1'),nr:[3,1],nw:'dardo',nt:'cada dardo causa o dado + 1'},
  'delayed-blast-fireball':{dms:spUp(7,'12d6','1d6'),ap:1},'glyph-of-warding':{dms:spUp(3,'5d8','1d8'),dc:'des',ap:1},'symbol':{dms:{7:'10d10'},dc:'*',ap:1},'guardian-of-faith':{dms:{4:'20'},ap:1},'hunters-mark':{dms:{1:'1d6'},ap:1},
  'dimension-door':{ap:1},'dream':{ap:1},'fire-shield':{ap:1},'control-water':{ap:1},'divine-favor':{ap:1},'faithful-hound':{ap:1},'prismatic-wall':{ap:1},'earthquake':{ap:1},
  'mass-heal':{hl:{9:'700'}},'false-life':{hw:'PV temporários'},'aid':{hw:'PV a mais'}},
 '24':{'vicious-mockery':{dmc:{1:'1d6',5:'2d6',11:'3d6',17:'4d6'}},
  'flame-strike':{dms:spUp(5,'5d6 ígneo + 5d6 radiante','1d6+1d6')},'meteor-swarm':{dms:{9:'20d6 ígneo + 20d6 contundente'}},'ice-storm':{dms:spUp(4,'2d10 contundente + 4d6 gélido','1d10')},
  'ice-knife':{dms:{1:'1d10'},ex:spUp(1,'2d6','1d6'),xn:'Explosão'},'conjure-celestial':{hl:spUp(7,'4d12 + MOD','1d12'),dms:spUp(7,'6d12','1d12')},
  'spiritual-weapon':{dms:spUp(2,'1d8 + MOD','1d8')},'flame-blade':{dms:spUp(2,'3d6 + MOD','1d6')},'conjure-fey':{dms:spUp(6,'3d12 + MOD','1d12')},'arcane-sword':{dms:{7:'4d12 + MOD'}},
  'acid-arrow':{dms:spUp(2,'4d4','1d4')},'arcane-hand':{dms:spUp(5,'5d8','2d8')},'wall-of-ice':{dms:spUp(6,'10d6','2d6')},'wall-of-thorns':{dms:spUp(6,'7d8','1d8')},
  'teleport':{ap:1},'wish':{ap:1},'contact-other-plane':{ap:1},'geas':{ap:1},'hex':{ap:1},'meld-into-stone':{ap:1},'forbiddance':{ap:1},'spike-growth':{ap:1},'enlarge-reduce':{ap:1},'web':{ap:1},'bestow-curse':{ap:1},'alter-self':{at:'melee',dms:{2:'1d6 + MOD'},ap:1},
  'ensnaring-strike':{ap:1},'dragons-breath':{ap:1},'phantasmal-force':{ap:1},'conjure-minor-elementals':{ap:1}},
 '14':{'cure-wounds':{hl:spUp(1,'1d8 + MOD','1d8')},'healing-word':{hl:spUp(1,'1d4 + MOD','1d4')},'prayer-of-healing':{hl:spUp(2,'2d8 + MOD','1d8')},'mass-healing-word':{hl:spUp(3,'1d4 + MOD','1d4')},'mass-cure-wounds':{hl:spUp(5,'3d8 + MOD','1d8')},
  'spirit-guardians':{dms:spUp(3,'3d8','1d8'),dc:'sab'},'ice-storm':{dms:spUp(4,'2d8 concussão + 4d6 frio','1d8')},'flame-strike':{dms:spUp(5,'4d6 fogo + 4d6 radiante','1d6')},'meteor-swarm':{dms:{9:'20d6 fogo + 20d6 concussão'}},
  'disintegrate':{dms:spUp(6,'10d6 + 40','3d6')},'phantasmal-killer':{dms:spUp(4,'4d10','1d10')},'weird':{dms:{9:'4d10'}},'wall-of-fire':{dms:spUp(4,'5d8','1d8')},'freezing-sphere':{dms:spUp(6,'10d6','1d6')},
  'sleep':{dms:spUp(1,'5d8','2d8'),nt:'total de PV afetados'},'color-spray':{dms:spUp(1,'6d10','2d10'),nt:'total de PV afetados'},
  'flame-blade':{at:'melee'},'arcane-hand':{at:'melee',dms:spUp(5,'4d8','2d8')},'dispel-evil-and-good':{at:'melee'},'branding-smite':{ap:1},'prismatic-wall':{dms:{9:'10d6'},dc:'con'},'earthquake':{dms:{8:'5d6'},dc:'des'},
  'sanctuary':{dc:'sab'},'detect-thoughts':{dc:'sab'},'flaming-sphere':{dc:'des'},'levitate':{dc:'con'},'web':{dc:'des'},'zone-of-truth':{dc:'car'},'call-lightning':{dc:'des'},'sleet-storm':{dc:'des'},'seeming':{dc:'car'},'wall-of-stone':{dc:'des'},
  'irresistible-dance':{dc:'sab'},'forcecage':{dc:'car'},'antipathy-sympathy':{dc:'sab'},'holy-aura':{dc:'con'},'power-word-stun':{dc:'con'},'true-polymorph':{dc:'sab'}}};
// monstros de 2024 que somam a proficiência na Iniciativa (primeira lista) ou o dobro dela (segunda); os outros usam só a DES
const MINI=['animated-armor animated-flying-sword animated-rug-of-smothering black-dragon-wyrmling blue-dragon-wyrmling bone-devil brass-dragon-wyrmling bronze-dragon-wyrmling chain-devil clay-golem cloaker cloud-giant copper-dragon-wyrmling darkmantle dragon-turtle erinyes fire-giant frost-giant gargoyle giant-ape giant-elk giant-shark glabrezu gladiator gold-dragon-wyrmling green-dragon-wyrmling guard-captain half-dragon hezrou hill-giant hobgoblin-captain hobgoblin-warrior horned-devil hydra ice-devil invisible-stalker mammoth marilith medusa mimic nalfeshnee night-hag pirate pirate-captain planetar purple-worm rakshasa red-dragon-wyrmling remorhaz silver-dragon-wyrmling spy stone-giant stone-golem storm-giant treant tyrannosaurus-rex vampire-familiar warrior-veteran werebear werebear-bear werebear-human werebear-hybrid wereboar wereboar-boar wereboar-human wereboar-hybrid werewolf werewolf-human werewolf-hybrid werewolf-wolf white-dragon-wyrmling wight young-black-dragon young-blue-dragon young-brass-dragon young-bronze-dragon young-copper-dragon young-gold-dragon young-green-dragon young-red-dragon young-silver-dragon young-white-dragon',
 'aboleth adult-black-dragon adult-blue-dragon adult-brass-dragon adult-bronze-dragon adult-copper-dragon adult-gold-dragon adult-green-dragon adult-red-dragon adult-silver-dragon adult-white-dragon ancient-black-dragon ancient-blue-dragon ancient-brass-dragon ancient-bronze-dragon ancient-copper-dragon ancient-gold-dragon ancient-green-dragon ancient-red-dragon ancient-silver-dragon ancient-white-dragon assassin balor iron-golem kraken lich mummy-lord pit-fiend roc roper solar sphinx-of-lore sphinx-of-valor tarrasque unicorn vampire vampire-bat vampire-mist vampire-vampire'];
const zMon24=X=>{const M={};X.mon.forEach(m=>M[m.id.replace('dnd:24-','')]=m);
 const pb=nd=>Math.max(2,2+Math.floor(((+nd||0)-1)/4));
 MINI.forEach((L,i)=>L.split(' ').forEach(id=>{const m=M[id];if(m)m.ini=md(m.atr[1])+(i+1)*pb(m.nd)}));if(M.archmage)M.archmage.ini=7;
 const EN=[['While fica com a condição','Enquanto estiver com a condição'],['While Grappled','Enquanto estiver Agarrado'],['While Poisoned','Enquanto estiver Envenenado'],['Subsequent Failures:','Falhas seguintes:'],['The Poisoned condition ends.','A condição Envenenado termina.'],['Response—','Resposta: '],
  ['The chain disappears.','A corrente desaparece.'],['The pudding splits into two new Black Puddings.','O pudim se divide em dois novos Pudins Negros.'],['The jelly splits into two new Ochre Jellies.','A gosma se divide em duas novas Gosmas Ocres.'],['a gosma for Grande ou Médio','a gosma for Grande ou Média'],['The sphinx emits a magical roar.','A esfinge solta um rugido mágico.']];
 const pt=t=>EN.reduce((s,[a,b])=>s.split(a).join(b),t);X.mon.forEach(m=>{(m.ak||[]).forEach(a=>{a.t=pt(a.t)});(m.rea||[]).forEach(x=>{x[1]=pt(x[1])})});
 let m=M.mule;
 if(m&&m.hab.some(h=>h[0]==='Respirar na Água')){m.hab=[['Besta de Carga','A mula conta como uma criatura um tamanho maior para calcular a capacidade de carga.']];m.ak=[{n:'Cascos',t:'Jogada de Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) de dano Contundente.',b:4,dm:'1d4+2'}];delete m.rea}
 if(!M.octopus)X.mon.push({id:'dnd:24-octopus',src:'srd52',n:'Polvo',tp:'Fera Pequena, sem tendência',tam:'Pequeno',ca:12,pv:3,pvd:'1d6',dl:'1,5 m, natação 9 m',atr:[4,15,11,3,10,4],nd:'0',xp:10,f:[['Perícias','Percepção +2, Furtividade +6'],['Sentidos','visão no escuro 9 m, Percepção passiva 12'],['Idiomas','Nenhum']],
  hab:[['Compressão','O polvo pode passar por um espaço de apenas 2,5 cm de largura sem gastar movimento extra.'],['Respirar na Água','O polvo só pode respirar debaixo d’água.']],
  ak:[{n:'Tentáculos',t:'Jogada de Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 de dano Contundente.',b:4}],
  rea:[['Nuvem de Tinta (1/dia)','Gatilho: Uma criatura termina o turno a até 1,5 m do polvo enquanto estão debaixo d’água. Resposta: O polvo solta tinta que preenche um Cubo de 1,5 m centrado em si e se move até o seu Deslocamento de Natação. O Cubo fica Totalmente Obscurecido por 1 minuto ou até uma correnteza forte ou efeito parecido dispersar a tinta.']]});
 m=M['pirate-captain'];if(m&&!m.bon)m.bon=[['Charme de Capitão','Salvaguarda de Sabedoria: CD 14, uma criatura que o pirata possa ver a até 9 m. Falha: O alvo fica com a condição Enfeitiçado até o início do próximo turno do pirata.']];
 m=M.unicorn;if(m&&!m.bon)m.bon=[['Bênção do Unicórnio (3/dia)','O unicórnio toca outra criatura com o chifre e conjura Curar Ferimentos ou Restauração Menor nela, com o mesmo atributo de conjuração da ação Conjuração.']];
 m=M['swarm-of-insects'];if(m){if(m.dl==='6 m')m.dl='6 m, escalada ou voo 6 m (o Mestre escolhe)';m.hab.forEach(h=>{h[1]=h[1].replace('grando bastante','grande o bastante')})}
 m=M['ancient-copper-dragon'];if(m&&m.len){m.len=m.len.filter(l=>!/^Espinho \(/.test(l[0]));m.len.forEach(l=>{l[1]=l[1].replace('Espinho Mental (versão de nível 4)','Espinho Mental (versão de nível 5)')})}};
const DRAG24={id:'summon-dragon',n:'Convocar Dragão',lv:5,esc:'Conjuração',rit:false,con:true,cls:['mag'],tc:'Ação',al:'18 m',co:'V, S, M (um objeto com a imagem de um dragão gravada, no valor de 500+ PO)',du:'Concentração, até 1 hora',
 d:'Você convoca um espírito de Dragão. Ele aparece num espaço desocupado que você consiga ver no alcance e usa a ficha de Espírito Dracônico abaixo. A criatura some quando chega a 0 Pontos de Vida ou quando a magia acaba.\nA criatura é aliada sua e dos seus aliados. Em combate, ela usa a sua Iniciativa, mas age logo depois de você. Obedece às suas ordens faladas (sem gastar ação sua). Se você não der ordens, ela usa a ação Esquivar e se move para fugir de perigo.\nUsando um Espaço de Magia de Círculo Superior. Use o círculo do espaço como círculo da magia na ficha.\n■ Espírito Dracônico\nDragão Grande, neutro. CA 14 + o círculo da magia. PV 50 + 10 para cada círculo da magia acima do 5º. Deslocamento 9 m, Voo 18 m, Natação 9 m.\nFOR 19 (+4), DES 14 (+2), CON 17 (+3), INT 10 (+0), SAB 14 (+2), CAR 14 (+2).\nResistências: Ácido, Elétrico, Gélido, Ígneo, Venenoso. Imunidades: Amedrontado, Enfeitiçado, Envenenado.\nSentidos: Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 12. Idiomas: Dracônico e entende os idiomas que você conhece. ND: nenhum (XP 0; o Bônus de Proficiência é igual ao seu).\nResistências Compartilhadas. Ao convocar o espírito, escolha uma das Resistências dele. Você tem Resistência a esse tipo de dano até a magia acabar.\nAtaques Múltiplos. O espírito faz um número de ataques de Dilacerar igual à metade do círculo da magia (arredondado para baixo) e usa Sopro.\nDilacerar. Ataque corpo a corpo: bônus igual ao seu modificador de ataque mágico, alcance 3 m. Acerto: 1d6 + 4 mais o círculo da magia de dano Perfurante.\nSopro. Salvaguarda de Destreza contra a CD para evitar suas magias, cada criatura num Cone de 9 m. Falha: 2d6 de dano de um tipo a que o espírito tenha Resistência (você escolhe ao conjurar). Sucesso: metade do dano.'};
const zAcerta=(X,e)=>{
 if(e==='24'&&!X.SP[DRAG24.id]&&!X.sp.some(s=>s.n===DRAG24.n)){const i=X.sp.findIndex(s=>s.n.localeCompare(DRAG24.n,'pt')>0);X.sp.splice(i<0?X.sp.length:i,0,DRAG24);X.SP[DRAG24.id]=DRAG24}
 ['',e].forEach(k=>Object.keys(SPX[k]).forEach(id=>{if(X.SP[id])Object.assign(X.SP[id],SPX[k][id])}));
 if(e==='24')zMon24(X)};
// ---------- carregar os dados ----------
const zLoad=(e)=>{e=e==='14'||e==='2014'?'14':e==='24'||e==='2024'?'24':ZE;if(ZDS[e])return Promise.resolve(ZDS[e]);if(ZLDS[e])return ZLDS[e];
 ZLDS[e]=(async()=>{if(typeof DecompressionStream==='undefined')throw new Error('Este navegador é antigo demais. Atualize o navegador.');
  const Z=e==='14'?(typeof DND14_Z==='string'?DND14_Z:window.DND14_Z):(typeof DND_Z==='string'?DND_Z:window.DND_Z);let b=typeof Z==='string'&&Z?Z:'';
  if(!b){const V=e==='14'?window.DND14_V:window.DND_V;const no=()=>new Error('Não deu para baixar as regras. Confira a internet.');
   const r=await fetch((e==='14'?'dnd14.dat':'dnd.dat')+(V?'?v='+V:'')).catch(()=>{throw no()});if(!r.ok)throw no();b=(await r.text()).trim()}
  const bin=Uint8Array.from(atob(b),ch=>ch.charCodeAt(0));
  const X=JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  X.ed=e;X.SP={};X.sp.forEach(s=>X.SP[s.id]=s);zAcerta(X,e);
  X.ix=[];X.reg.forEach((c,ci)=>c.s.forEach((s,si)=>X.ix.push({ci,si,n:s.n,t:norm(s.n+' '+s.t)})));
  ZDS[e]=X;if(ZE===e)ZD=X;delete ZERRS[e];return X})();
 ZLDS[e].catch(x=>{ZLDS[e]=null;ZERRS[e]=x&&x.message||'erro'});return ZLDS[e]};
window.dndLoad=zLoad;window.dndData=e=>e?ZDS[e==='14'||e==='2014'?'14':'24']||null:ZD;
// ---------- dados ----------
const RAC=id=>ZD&&ZD.rac.find(x=>x.id===id)||null;
const CLS=id=>ZD&&ZD.cls.find(x=>x.id===id)||null;
const byN=(L,n)=>(L||[]).find(x=>x.n===n)||null;
const BG=n=>ZD&&n?byN(ZD.bg,n):null;
// conta de dano escrita à mão: junta os dados e os bônus ("1d8 cortante + 1d6 fogo" vira "1d8+1d6") e para no que não for soma
const dice=s=>{const m=String(s||'').replace(/[−–]/g,'-').replace(/(\d)\s*d\s*(?=\d)/gi,'$1d').replace(/[a-zà-ÿ]{2,}/gi,' ').replace(/\s*([+-])\s*/g,'$1').match(/(?:\d+\+)?\d*d\d+(?:[+-](?:\d*d\d+|\d+))*/i);return m?m[0]:''};
const wDn=w=>dice(w.dn)||(/^\s*(\d+)/.exec(String(w.dn||''))||[])[1]||'';
// subclasse escolhida em cada classe (sem escolha, vale a do SRD)
const sbOf=(x,K)=>x.sb&&K.subx&&K.subx.find(o=>o.n===x.sb)||K.sub;
const sbN=(c,id)=>{const x=c.cls.find(k=>k.id===id),K=x&&CLS(id);return K?sbOf(x,K).n:''};
// ---------- ficha ----------
const zNovo=ed=>Object.assign({id:zUid(),sis:'dnd',v:1,nome:'',jogador:'',campanha:'',raca:'hum',lin:'',cls:[{id:'gue',nv:1}],bg:'Acólito',bgm:'111',bgb:['','',''],a:{for:10,des:10,con:10,int:10,sab:10,car:10}},ed==='14'?{ed:'2014',v:2}:{});
const zFix=c=>{c.sis='dnd';
 ['nome','jogador','campanha','xp','raca','lin','bg','bgx','tend','idi','prof','tp','ide','vin','def','notas','apar','drac','dv0'].forEach(k=>{c[k]??=''});
 // fichas de 2014 (escolhidas ao criar) guardam ed:'2014'; as fichas antigas sem versão, de antes da escolha, passam para as regras de 2024
 if(c.ed!=='2014')delete c.ed;const e14=c.ed==='2014';if(!Array.isArray(c.rb14))c.rb14=['',''];
 if(!e14&&!(c.v>=2)){if(c.raca==='melf')c.raca='elfo';if(c.raca==='morc')c.raca='orc';if(c.raca==='elfo'&&!c.lin)c.lin='alto';if(c.raca==='gno'&&!c.lin)c.lin='roch';
  if(c.pk&&c.pk['Adestrar Animais']){c.pk['Lidar com Animais']=c.pk['Adestrar Animais'];delete c.pk['Adestrar Animais']}
  if(c.arm&&ARMV[c.arm])c.arm=ARMV[c.arm];delete c.melf;if(!c.bgm)c.bgm='111';if(Array.isArray(c.wp))c.wp.forEach(w=>{if(w&&w.ty==='concussão')w.ty='contundente'})}
 c.v=2;if(e14){c.bgm='111';c.bgb=['','','']}if(c.bgm!=='21')c.bgm='111';if(!Array.isArray(c.bgb))c.bgb=['','',''];c.bgb=c.bgb.slice(0,3).map(k=>AK.includes(k)?k:'');while(c.bgb.length<3)c.bgb.push('');
 if(!Array.isArray(c.cls)||!c.cls.length)c.cls=[{id:'gue',nv:1}];c.cls=c.cls.filter(x=>x&&x.id);if(!c.cls.length)c.cls=[{id:'gue',nv:1}];c.cls.forEach(x=>{x.nv=cl(n0(x.nv)||1,1,20)});
 c.a??={};AK.forEach(k=>{c.a[k]=cl(n0(c.a[k]??10)||10,1,c.semlim?99:30)});
 c.svx??={};c.pk??={};SKL.forEach(([n])=>{const s=c.pk[n]||{};c.pk[n]={p:cl(n0(s.p),0,2),o:n0(s.o)}});
 c.x??={};['pv','ca','ini','desl','cd','atq'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.r??={};c.r.pv??=null;c.r.tpv=nn(c.r.tpv);c.r.dv=nn(c.r.dv);
 c.ds??={};c.ds.s=cl(n0(c.ds.s),0,3);c.ds.f=cl(n0(c.ds.f),0,3);
 c.exa=cl(n0(c.exa),0,6);c.insp=!!c.insp;if(!Array.isArray(c.cond))c.cond=[];
 c.arm??='Sem armadura';c.esc=!!c.esc;
 if(!Array.isArray(c.wp))c.wp=[{id:zUid(),n:'Desarmado',dn:'1',ty:'contundente',pr:'',at:'for',p:true,o:0,dmo:0}];
 // guarda de qual arma da lista veio cada ataque, para o bônus não sumir quando a pessoa muda o nome
 c.wp.forEach(w=>{const y=w&&wBase(w,WPL(e14?'14':'24'));if(y)w.b=y[0]});
 if(!Array.isArray(c.sp))c.sp=[];if(!Array.isArray(c.prep))c.prep=[];
 // spk = classe que conjura cada magia (multiclasse); spl = último círculo em que ela foi conjurada
 ['spk','spl'].forEach(k=>{if(!c[k]||typeof c[k]!=='object'||Array.isArray(c[k]))c[k]={}});
 if(!Array.isArray(c.su))c.su=[0,0,0,0,0,0,0,0,0];c.su=c.su.slice(0,9).map(nn);while(c.su.length<9)c.su.push(0);c.pu=nn(c.pu);
 c.ru??={};if(!Array.isArray(c.rx))c.rx=[];
 if(!Array.isArray(c.inv))c.inv=[];c.mo??={};['pc','pp','pe','po','pl'].forEach(k=>{c.mo[k]=nn(c.mo[k])});
 if(!Array.isArray(c.tal))c.tal=[];if(!Array.isArray(c.inv2))c.inv2=[];
 return c};
// níveis para os PV: o 1º nível do personagem é o máximo do dado; os outros, média ou rolados (FCHP)
const hpL=c=>{const L=[];c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;for(let i=1;i<=x.nv;i++)L.push({k:x.id,n:K.n,i,f:K.dv,avg:Math.floor(K.dv/2)+1,first:!L.length})});return L};
const lvOf=(c,id)=>{const x=c.cls.find(k=>k.id===id);return x?x.nv:0};
const tot=c=>c.cls.reduce((s,x)=>s+x.nv,0);
function zCalc(c){zUse(edOf(c));const e14=E14();const R={e14},S=RAC(c.raca);
 R.nv=Math.min(20,tot(c));R.pb=2+Math.floor((R.nv-1)/4);
 // atributos: o antecedente dá +2/+1 ou +1/+1/+1 (sem passar de 20)
 const B=BG(c.bg);R.rb={};AK.forEach(k=>R.rb[k]=0);
 // 2014: a raça dá os aumentos (alguns à escolha, como no meio-elfo); 2024: o antecedente dá +2/+1 ou +1/+1/+1
 if(e14){if(S&&S.ab)Object.keys(S.ab).forEach(k=>{if(AK.includes(k))R.rb[k]+=S.ab[k]});if(S&&S.abx)c.rb14.slice(0,S.abx.n).filter((k,i,a)=>k&&AK.includes(k)&&!(S.abx.no||[]).includes(k)&&a.indexOf(k)===i).forEach(k=>R.rb[k]+=1)}
 else if(c.bgm==='21'){const [p2,p1]=c.bgb;const ok=k=>k&&(!B||B.at.includes(k));if(ok(p2))R.rb[p2]+=2;if(ok(p1)&&p1!==p2)R.rb[p1]+=1}
 else{(B?B.at:c.bgb).filter(Boolean).forEach((k,i,a)=>{if(a.indexOf(k)===i)R.rb[k]+=1})}
 // R.lim marca o atributo em que o bônus parou no limite de 20
 R.a={};R.lim={};AK.forEach(k=>{const v=c.a[k],b=R.rb[k];R.a[k]=c.semlim?v+b:(v>=20?v:Math.min(20,v+b));R.lim[k]=!c.semlim&&b>0&&v+b>20});
 R.auto=[];const hasF=n=>c.tal.some(t=>(t.n||'')===n);
 // características que somam sozinhas (Campeão Primitivo, Corpo e Mente, Aura de Proteção, salvaguardas extras, Errante, estilos de luta)
 const mx=e14?24:25,cap=(ks,nm)=>{ks.forEach(k=>{R.a[k]=Math.max(R.a[k],c.semlim?R.a[k]+4:Math.min(mx,R.a[k]+4))});R.auto.push(nm+': +4 em '+ks.map(k=>AB[k]).join(' e ')+' (máx. '+mx+')')};
 if(lvOf(c,'bar')>=20)cap(['for','con'],'Campeão Primitivo');if(!e14&&lvOf(c,'mon')>=20)cap(['des','sab'],'Corpo e Mente');
 R.m={};AK.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m;
 const C0=CLS(c.cls[0].id);R.ex=e14?0:2*c.exa;const LN=S&&S.ln&&S.ln.op.find(o=>o.id===c.lin)||null;R.ln=LN;
 const sv=C0?C0.sv.slice():[];if(lvOf(c,'mon')>=14){AK.forEach(k=>{if(!sv.includes(k))sv.push(k)});R.auto.push((e14?'Alma de Diamante':'Sobrevivente Disciplinado')+': proficiência em todas as salvaguardas')}
 if(lvOf(c,'lad')>=15){(e14?['sab']:['sab','car']).forEach(k=>{if(!sv.includes(k))sv.push(k)});R.auto.push(e14?'Mente Escorregadia: proficiência em salvaguardas de SAB':'Mente Escorregadia: proficiência em salvaguardas de SAB e CAR')}
 R.aura=lvOf(c,'pal')>=6?Math.max(1,M.car):0;if(R.aura)R.auto.push('Aura de Proteção: '+sg(R.aura)+' em todas as salvaguardas');
 R.sv={};AK.forEach(k=>{const p=sv.includes(k)||!!c.svx[k];R.sv[k]={p,st:sv.includes(k),b:M[k]+(p?R.pb:0)+R.aura-R.ex}});
 const jack=lvOf(c,'brd')>=2;
 R.sk={};SKL.forEach(([n,a])=>{const s=c.pk[n];R.sk[n]={a,p:s.p,b:M[a]+(s.p===2?2*R.pb:s.p===1?R.pb:jack?Math.floor(R.pb/2):0)+s.o-R.ex}});
 // PV
 let pv=0;R.dvs={};
 c.cls.forEach(x=>{const K=CLS(x.id);if(K)R.dvs[K.dv]=(R.dvs[K.dv]||0)+x.nv});
 R.hpL=hpL(c);R.hp=FCHP.calc(c,R.hpL);pv=R.hp.tot+M.con*R.hpL.length;
 if(c.raca==='anao')pv+=R.nv;
 R.drc=lvOf(c,'fei')>=(e14?1:3)&&/drac[oô]nic/i.test(sbN(c,'fei'));if(R.drc)pv+=lvOf(c,'fei');
 R.pvMax=Math.max(1,pv+c.x.pv);if(e14&&c.exa>=4)R.pvMax=Math.max(1,Math.floor(R.pvMax/2));
 R.cur={pv:c.r.pv==null?R.pvMax:cl(n0(c.r.pv),0,R.pvMax)};
 R.dvTot=R.nv;
 // CA
 const A=ARM.find(x=>x[0]===c.arm)||ARM[0];R.arm=A;
 let ca;const noArm=A[0]==='Sem armadura';
 if(noArm){ca=10+M.des;if(lvOf(c,'bar'))ca=Math.max(ca,10+M.des+M.con);if(lvOf(c,'mon')&&!c.esc)ca=Math.max(ca,10+M.des+M.sab);if(R.drc)ca=Math.max(ca,e14?13+M.des:10+M.des+M.car)}
 else ca=A[2]+(A[3]===99?M.des:A[3]?Math.min(A[3],M.des):0);
 if(!noArm&&(hasF('Defensivo')||hasF('Defesa'))){ca+=1;R.auto.push('Estilo Defensivo: +1 na CA com armadura')}
 R.ca=ca+(c.esc?2:0)+c.x.ca;
 R.alerta=(B&&B.ft&&/^Alerta/.test(B.ft))||c.tal.some(t=>/^Alerta\b/.test(t.n||''));
 // 2024: Alerta soma a proficiência; 2014: Alerta soma 5, e o bardo soma metade da proficiência
 R.ini=M.des+c.x.ini+(R.alerta?(e14?5:R.pb):0)+(e14&&jack?Math.floor(R.pb/2):0)-R.ex;
 let ds=LN&&LN.desl?LN.desl:S?S.desl:9;if(lvOf(c,'mon')>=2&&noArm&&!c.esc){const K=CLS('mon');ds+=K&&K.lv[lvOf(c,'mon')-1].um||0}
 if(lvOf(c,'bar')>=5&&A[1]!=='Pesada')ds+=3;
 if(!e14&&lvOf(c,'pat')>=6&&A[1]!=='Pesada'){ds+=3;R.auto.push('Errante: +3 m de deslocamento, escalada e natação')}
 ds+=c.x.desl;if(e14){if(c.exa>=5)ds=0;else if(c.exa>=2)ds=ds/2}else{ds=Math.max(0,ds-1.5*c.exa);if(c.exa>=6)ds=0}
 R.desl=ds;R.forOk=!(A[4]&&R.a.for<A[4]);
 R.pp=10+R.sk['Percepção'].b+R.ex;R.vis=LN&&LN.vis?LN.vis:S?S.vis||0:0;
 // magia
 R.cast=[];let fullL=0,halfL=0,cnt=0,solo=null;
 // em 2014, paladino e patrulheiro só conjuram a partir do 2º nível
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K||!K.cast||(e14&&K.cast.k==='half'&&x.nv<2))return;const L=K.lv[x.nv-1]||{};
  const ab=K.cast.ab;
  // 2014: quem prepara (clérigo, druida, mago, paladino) prepara modificador + nível (metade do nível no paladino); os outros têm magias conhecidas
  const pr=e14&&K.cast.prep?Math.max(1,M[ab]+(K.cast.k==='half'?Math.floor(x.nv/2):x.nv)):L.pr||0;
  R.cast.push({id:K.id,n:K.n,ab,k:K.cast.k,prep:K.cast.prep,cd:8+R.pb+M[ab]+c.x.cd,at:R.pb+M[ab]+c.x.atq-R.ex,ct:L.ct||0,pr,nv:x.nv});
  if(K.cast.k==='full'){fullL+=x.nv;cnt++;solo=L}else if(K.cast.k==='half'){halfL+=x.nv;cnt++;solo=L}});
 // multiclasse: soma os níveis de paladino e patrulheiro antes de dividir por 2 (2014 arredonda para baixo; 2024, para cima)
 fullL+=e14?Math.floor(halfL/2):Math.ceil(halfL/2);
 if(cnt===1&&solo)R.slots=(solo.sl||[]).slice();else if(cnt>1&&fullL>0){const t=FULL[fullL-1]||[];R.slots=[0,1,2,3,4,5,6,7,8].map(i=>t[i]||0)}else R.slots=[0,0,0,0,0,0,0,0,0];
 const bru=lvOf(c,'bru');if(bru){const L=CLS('bru').lv[bru-1].sl||[];let lv=0,n=0;L.forEach((v,i)=>{if(v){lv=i+1;n=v}});R.pact={lv,n}}
 R.maxSp=0;R.slots.forEach((v,i)=>{if(v)R.maxSp=i+1});if(R.pact&&R.pact.lv>R.maxSp)R.maxSp=R.pact.lv;
 // recursos de classe
 R.res=[];const L=id=>{const n=lvOf(c,id);return n?CLS(id).lv[n-1]:null};
 let x;
 if(e14){
 if((x=L('bar')))R.res.push({k:'furia',n:'Fúria',max:x.rg,rec:'longo',sub:'+'+x.rd+' de dano'});
 if((x=L('brd')))R.res.push({k:'insp',n:'Inspiração de Bardo',max:Math.max(1,M.car),rec:lvOf(c,'brd')>=5?'curto':'longo',sub:'d'+x.bd});
 if((x=L('cle'))&&x.cd)R.res.push({k:'canal',n:'Canalizar Divindade',max:x.cd,rec:'curto'});
 if((x=L('dru'))&&lvOf(c,'dru')>=2)R.res.push({k:'forma',n:'Forma Selvagem',max:lvOf(c,'dru')>=20?99:2,rec:'curto',sub:x.wsc?'besta de ND até '+x.wsc:''});
 if((x=L('gue'))){R.res.push({k:'folego',n:'Retomar o Fôlego',max:1,rec:'curto',sub:'1d10+'+lvOf(c,'gue')+' PV'});if(x.su)R.res.push({k:'surto',n:'Surto de Ação',max:x.su,rec:'curto'});if(x.ind)R.res.push({k:'indo',n:'Indomável',max:x.ind,rec:'longo'})}
 if((x=L('mon'))&&x.fp)R.res.push({k:'chi',n:'Pontos de Ki',max:x.fp,rec:'curto',sub:'Artes Marciais '+x.ma+' · CD '+(8+R.pb+M.sab)});
 if((x=L('pal'))){R.res.push({k:'sent',n:'Sentido Divino',max:1+Math.max(0,M.car),rec:'longo'});R.res.push({k:'maos',n:'Cura pelas Mãos',max:5*lvOf(c,'pal'),rec:'longo',sub:'reserva de PV'});
  // 2014: clérigo e paladino juntos usam uma reserva só de Canalizar Divindade
  const cn=x.cd&&R.res.find(r=>r.k==='canal');if(cn){cn.max=Math.max(cn.max,x.cd);cn.sub='a mesma reserva para clérigo e paladino'}else if(x.cd)R.res.push({k:'canalp',n:'Canalizar Divindade (Paladino)',max:x.cd,rec:'curto'})}
 if((x=L('fei'))&&x.sp)R.res.push({k:'feit',n:'Pontos de Feitiçaria',max:x.sp,rec:'longo',sub:x.mm?x.mm+' opções de Metamagia':''});
 if((x=L('mag')))R.res.push({k:'rec',n:'Recuperação Arcana',max:1,rec:'longo',sub:'recupera até '+Math.ceil(lvOf(c,'mag')/2)+' círculos de espaços'});
 if((x=L('lad')))R.furt=x.sa;
 if((x=L('bru')))R.invk=x.inv;
 if(c.raca==='drac'){const dd=R.nv>=16?'5d6':R.nv>=11?'4d6':R.nv>=6?'3d6':'2d6';const dt=(D().drac.find(y=>y[0]===c.drac)||[])[1];R.res.push({k:'sopro',n:'Arma de Sopro',max:1,rec:'curto',sub:dd+(dt?' '+dt.toLowerCase():'')+' · CD '+(8+R.pb+M.con)})}
 }else{
 if((x=L('bar'))){R.res.push({k:'furia',n:'Fúria',max:x.rg,rec:'longo',um:1,sub:'+'+x.rd+' de dano'})}
 if((x=L('brd'))){R.res.push({k:'insp',n:'Inspiração de Bardo',max:Math.max(1,M.car),rec:lvOf(c,'brd')>=5?'curto':'longo',sub:'d'+x.bd})}
 if((x=L('cle'))&&x.cd){R.res.push({k:'canal',n:'Canalizar Divindade',max:x.cd,rec:'longo',um:1})}
 if((x=L('dru'))&&x.ws){R.res.push({k:'forma',n:'Forma Selvagem',max:x.ws,rec:'longo',um:1})}
 if((x=L('gue'))){R.res.push({k:'folego',n:'Recuperar Fôlego',max:x.sw,rec:'longo',um:1,sub:'1d10+'+lvOf(c,'gue')+' PV'});if(x.su)R.res.push({k:'surto',n:'Surto de Ação',max:x.su,rec:'curto'});if(x.ind)R.res.push({k:'indo',n:'Indomável',max:x.ind,rec:'longo'})}
 if((x=L('mon'))&&x.fp)R.res.push({k:'chi',n:'Pontos de Foco',max:x.fp,rec:'curto',sub:'Artes Marciais '+x.ma+' · CD '+(8+R.pb+M.sab)});
 if((x=L('pal'))){R.res.push({k:'maos',n:'Mãos Consagradas',max:5*lvOf(c,'pal'),rec:'longo',sub:'reserva de PV'});if(x.cd)R.res.push({k:'canalp',n:'Canalizar Divindade (Paladino)',max:x.cd,rec:'longo',um:1})}
 if((x=L('pat'))&&x.fe)R.res.push({k:'inim',n:'Inimigo Favorito',max:x.fe,rec:'longo',sub:'Marca do Caçador sem gastar espaço'});
 if((x=L('fei'))){R.res.push({k:'inata',n:'Feitiçaria Inata',max:2,rec:'longo'});if(x.sp)R.res.push({k:'feit',n:'Pontos de Feitiçaria',max:x.sp,rec:'longo',sub:x.mm?x.mm+' opções de Metamagia':''})}
 if((x=L('mag')))R.res.push({k:'rec',n:'Recuperação Arcana',max:1,rec:'longo',sub:'recupera até '+Math.ceil(lvOf(c,'mag')/2)+' círculos de espaços'});
 if((x=L('lad')))R.furt=x.sa;
 if((x=L('bru'))){R.invk=x.inv;if(lvOf(c,'bru')>=2)R.res.push({k:'astu',n:'Astúcia Mágica',max:1,rec:'longo',sub:'recupera metade dos espaços de pacto'})}
 }
 R.ms=0;if(!e14)['bar','gue','pal','pat','lad'].forEach(id=>{const y=L(id);if(y)R.ms=Math.max(R.ms,y.ms||(id==='lad'||id==='pal'||id==='pat'?2:0))});
 c.rx.forEach((r,i)=>R.res.push({k:'x'+i,n:r.n||'Recurso',max:nn(r.max),rec:r.rec||'longo',own:i}));
 // Campeão: crítico em 19 ou 20 no 3º nível e em 18 a 20 no 15º
 R.crit=lvOf(c,'gue')>=3&&/campe[aã]o/i.test(sbN(c,'gue'))?(lvOf(c,'gue')>=15?18:19):20;
 R.arq=hasF('Arquearia');if(R.arq)R.auto.push('Arquearia: +2 nos ataques à distância');
 R.fd=c.furia&&lvOf(c,'bar')?(CLS('bar').lv[lvOf(c,'bar')-1].rd||0):0;
 R.xpNext=R.nv<20?XP[R.nv]:null;
 c._c={pvMax:R.pvMax,ca:R.ca,ini:R.ini,pp:R.pp,pb:R.pb,desl:R.desl,rn:S?S.n+(LN?' ('+LN.n.replace(/ \(.*$/,'')+')':''):'',cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),nv:R.nv,cd:R.cast[0]?R.cast[0].cd:0};
 return R}
// ---------- pedacinhos de interface ----------
const zBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const zStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-zx="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-zx="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const zIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-zk="${p}"${o.n?' data-zn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const zTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-zk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const zSel=(p,v,opts,lb)=>`<select data-zk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const zChk=(p,on,lb)=>`<label class="fck"><input type="checkbox" data-zk="${p}" ${on?'checked':''}> ${lb}</label>`;
const zRoll=(b,n)=>`data-zx="roll" data-b="${b}" data-n="${esc(n)}"`;
const zTheme=on=>{const L=document.documentElement.classList;L.toggle('dnd',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','ij','fu','rn')}};
const zTxt=(t,hl)=>{const L=String(t||'').split('\n');let h='';
 const mk=s=>{let x=esc(s);if(hl){const re=new RegExp('('+hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');x=x.replace(re,'<mark>$1</mark>')}return x};
 L.forEach(l=>{if(!l.trim())return;if(l.startsWith('■ ')){h+=`<h5 class="zh5">${mk(l.slice(2))}</h5>`;return}
  if(l.startsWith('• ')){h+=`<p class="zli">• ${mk(l.slice(2))}</p>`;return}
  const m=l.match(/^(Usando um Espaço de Magia de Círculo Superior|Aprimoramento de Truque|[A-ZÁÉÍÓÚÂÊÔÃÕÇ][^.:]{1,40})([.:])\s(.+)$/);h+=m&&(m[1].split(' ').length<=6||/^(Usando|Aprimoramento)/.test(m[1]))?`<p><b>${mk(m[1])}${m[2]}</b> ${mk(m[3])}</p>`:`<p>${mk(l)}</p>`});
 return h};
const zDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}><summary><span class="ydn">${o.pre||''}<b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||zTxt(t)}</div>${o.foot||''}</details>`;
const loading=msg=>`<div class="yload"><div class="yspin" aria-hidden="true"></div><p>${esc(msg||'Abrindo as regras…')}</p></div>`;
const SRD24=`<p class="zsrd">Regras de 2024: este app usa material do System Reference Document 5.2 (“SRD 5.2”), da Wizards of the Coast LLC, disponível em dndbeyond.com/srd e licenciado sob a Creative Commons Attribution 4.0 International License. Os textos foram recriados em português com palavras próprias. Falha Crítica não é afiliado à Wizards of the Coast.</p>`;
const SRD14=`<p class="zsrd">Regras de 2014: este app usa material do System Reference Document 5.1 (“SRD 5.1”), da Wizards of the Coast LLC, disponível em dndbeyond.com/srd e licenciado sob a Creative Commons Attribution 4.0 International License. Os textos foram recriados em português com palavras próprias. Falha Crítica não é afiliado à Wizards of the Coast.</p>`;
const srd=()=>E14()?SRD14:SRD24;
const SRD=`<p class="zsrd">Este app usa material do System Reference Document 5.2 (“SRD 5.2”, regras de 2024) e do System Reference Document 5.1 (“SRD 5.1”, regras de 2014), da Wizards of the Coast LLC, disponíveis em dndbeyond.com/srd e licenciados sob a Creative Commons Attribution 4.0 International License. Os textos foram recriados em português com palavras próprias. Falha Crítica não é afiliado à Wizards of the Coast.</p>`;
const edTag=c=>`<span class="zedt${edOf(c)==='14'?' e14':''}">${EDN[edOf(c)]}</span>`;
// ---------- telas ----------
function dndHome(){SYS='dnd';zTheme(true);zc=null;ZL.solo=false;zPkClose();
 $('#ttl').textContent='D&D 5e';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');$('#nav').hidden=true;
 const L=db.filter(x=>x.sis==='dnd');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-zx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-zx="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Regras e magias</b><small>Regras de 2024 e de 2014: combate, conjuração, equipamento, condições, talentos e magias, com busca</small></span></button>${window.rgCards?rgCards('dnd'):''}${bkBanner()}`+
  (L.length?L.map(c=>{zFix(c);const k=c._c||{};return `<div class="card" data-zx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${edTag(c)} ${esc([k.rn,k.cn].filter(Boolean).join(' · '))||'Nível '+tot(c)}</div></div><button class="btn" data-zx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${ZARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar o seu aventureiro. Você escolhe se ele usa as regras de 2024 ou as de 2014.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',SRD+bkFoot());
 zLoad('24').catch(()=>{})}
const zBody=(k,c,R)=>k==='geral'?zGeral(c,R):k==='per'?zPer(c,R):k==='com'?zCom(c,R):k==='mag'?zMag(c,R):k==='cls'?zCls(c,R):k==='itn'?zItn(c,R):k==='pers'?zPers(c,R):zLiv();
function zRender(){const c=zc;if(!c&&!ZL.solo)return;SYS='dnd';zTheme(true);zUse(ZL.solo?ZL.ed:edOf(c));
 const n=$('#nav');
 if(ZL.solo){$('#ttl').textContent='Regras de '+EDN[ZE];$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=ZTABS.map(([k,l])=>`<button data-zx="tab" data-k="${k}" class="${ZT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 if(!ZD){const ed=ZE;$('#app').innerHTML=ZERRS[ed]&&!ZLDS[ed]?`<div class="empty"><div class="big">Não deu para abrir as regras</div><p>${esc(ZERRS[ed])}</p><button class="btn r" data-zx="retry">Tentar de novo</button></div>`:loading();
  zLoad(ed).then(()=>{if(SYS==='dnd'&&(zc||ZL.solo))zRender()}).catch(()=>{if(SYS==='dnd')zRender()});return}
 const y=window.scrollY;
 if(ZL.solo){$('#app').innerHTML=zLiv();return}
 zFix(c);const R=zCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(ZPK)zPkDraw();return}
 $('#app').innerHTML=zBody(ZT,c,R);
 window.scrollTo(0,y);if(ZPK)zPkDraw()}
function zGeral(c,R){const d=D(),S=RAC(c.raca);let h=window.mesaRow?mesaRow(c):'';
 const clsRows=c.cls.map((x,i)=>{const K=CLS(x.id);return `<div class="zcl"><div>${zSel('cls.'+i+'.id',x.id,d.cls.map(k=>[k.id,k.n,i>0&&c.cls.some((y,j)=>j!==i&&y.id===k.id)]),'Classe')}</div>${zStep('cls.'+i,x.nv,{dn:x.nv<=1,up:R.nv>=20,lb:'Nível de '+(K?K.n:'')})}${i>0?`<button type="button" class="fsx" data-zx="cdel" data-i="${i}" aria-label="Tirar classe">✕</button>`:''}</div>`}).join('');
 h+=zBox('Personagem',`<div class="zedl ytip">${edTag(c)}<span>Regras de ${EDN[edOf(c)]}</span><span aria-hidden="true">·</span><button type="button" class="zlnk" data-zx="edsw">trocar versão</button></div>${zIn('Nome','nome',c.nome)}<div class="g2">${zIn('Jogador','jogador',c.jogador)}<div><label>Tendência</label>${zSel('tend',c.tend,TEND.map(t=>[t,t||'— escolha —']),'Tendência')}</div></div>
  <div class="g2"><div><label>${R.e14?'Raça':'Espécie'}</label>${zSel('raca',c.raca,d.rac.map(r=>[r.id,r.n]),R.e14?'Raça':'Espécie')}</div><div><label>Antecedente</label>${zSel('bg',c.bg,[...d.bg.map(b=>[b.n,b.n]),['','Outro (escreva)']],'Antecedente')}</div></div>
  ${S&&S.ln?`<div><label>${esc(S.ln.lb)}</label>${zSel('lin',c.lin,[['','— escolha —'],...S.ln.op.map(o=>[o.id,o.n])],S.ln.lb)}</div>`:''}
  ${c.raca==='drac'?`<div><label>Ancestralidade dracônica</label>${zSel('drac',c.drac,[['','— escolha —'],...d.drac.map(x=>[x[0],x[0]+' · dano '+x[1]])])}</div>`:''}
  ${c.bg?'':zIn('Nome do antecedente','bgx',c.bgx,{ph:'Ex.: Nobre, Forasteiro, Artesão'})}
  ${R.e14?zRaceBonus(c):zBgBonus(c)}
  <label style="margin-top:8px">Classe e nível</label>${clsRows}
  ${R.nv<20?`<button type="button" class="btn" data-zx="cadd" style="margin-top:6px">+ Multiclasse</button>`:''}
  <div class="cla"><div class="cla-n"><b>Nível ${R.nv}</b><small>Proficiência ${sg(R.pb)}</small></div><div class="g2" style="flex:1;margin-left:12px">${zIn('Experiência','xp',c.xp,{n:1,ph:'0'})}<div><label>Próximo</label><input value="${R.xpNext==null?'Máximo':R.xpNext.toLocaleString('pt-BR')+' XP'}" readonly tabindex="-1"></div></div></div>`);
 h+=zBox('Atributos',`${slimSw(c.semlim,'data-zx="slim"')}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${zRoll(R.m[k]-R.ex,'Teste de '+AN[k])} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}</button><b>${AB[k]} ${R.a[k]}</b>${zStep('a.'+k,c.a[k],{dn:c.a[k]<=1,up:c.a[k]>=(c.semlim?99:30),lb:AN[k]})}${R.rb[k]?`<small class="zrb">+${R.rb[k]} ${R.e14?'da raça':'do antecedente'}${R.lim[k]?' (parou no limite de 20)':''}</small>`:''}<button type="button" class="ysv${R.sv[k].p?' on':''}" ${zRoll(R.sv[k].b,'Salvaguarda de '+AN[k])}>Salvag. ${sg(R.sv[k].b)}</button></div>`).join('')}</div>
  <p class="ytip">Valores padrão: 15, 14, 13, 12, 10 e 8 (ou 4d6, somando os 3 maiores). ${R.e14?'O bônus da raça entra sozinho e não passa de 20.':'O bônus do antecedente entra sozinho e não passa de 20.'} Salvaguardas da classe: ${C0n(c)}.${c.exa&&!R.e14?' Exaustão: −'+R.ex+' nos testes de D20, já descontado.':''}</p>${R.auto.length?`<p class="ytip"><b>Já somado na ficha:</b> ${esc(R.auto.join(' · '))}.</p>`:''}
  <div class="ysvx">${AK.map(k=>R.sv[k].st?'':zChk('svx.'+k,!!c.svx[k],'Salvag. '+AB[k])).join('')}</div>`);
 h+=fcEfeitosH(c,'data-zk');
 return h}
// 2014: níveis de exaustão (cada um soma ao anterior)
const EXA14=['desvantagem em testes de atributo','deslocamento pela metade','desvantagem em ataques e salvaguardas','PV máximo pela metade','deslocamento 0','morte'];
// 2014: aumentos de atributo da raça; alguns são à escolha (meio-elfo: +1 em dois atributos que não sejam Carisma)
const zRaceBonus=c=>{const S=RAC(c.raca);if(!S)return '';const fx=Object.keys(S.ab||{}).filter(k=>S.ab[k]).map(k=>'+'+S.ab[k]+' '+AB[k]);
 let h=`<p class="ytip" style="margin:8px 0 0"><b>Aumento de atributos da raça:</b> ${fx.length===6&&fx.every(x=>x.startsWith('+1'))?'+1 em todos':esc(fx.join(', '))||'—'}${S.abx?' e +1 em '+S.abx.n+' à sua escolha':''}.</p>`;
 if(S.abx){const ok=AK.filter(k=>!(S.abx.no||[]).includes(k));h+=`<div class="g2">${Array.from({length:S.abx.n},(_,i)=>`<div><label>+1 em</label>${zSel('rb14.'+i,c.rb14[i]||'',[['','— escolha —'],...ok.map(k=>[k,AN[k],c.rb14.some((y,j)=>j!==i&&y===k)])])}</div>`).join('')}</div>`}
 return h};
const zBgBonus=c=>{const B=BG(c.bg);const opts=B?B.at:AK;const pick=(i,lb,dis)=>`<div><label>${lb}</label>${zSel('bgb.'+i,c.bgb[i],[['','— escolha —'],...opts.map(k=>[k,AN[k],dis.includes(k)])])}</div>`;
 let h=`<div><label>Aumento de atributos${B?' ('+B.at.map(k=>AB[k]).join(', ')+')':''}</label>${zSel('bgm',c.bgm,[['111','+1 em três atributos'],['21','+2 em um e +1 em outro']],'Aumento de atributos')}</div>`;
 if(c.bgm==='21')h+=`<div class="g2">${pick(0,'+2 em',[c.bgb[1]])}${pick(1,'+1 em',[c.bgb[0]])}</div>`;
 else if(!B)h+=`<div class="g2">${pick(0,'+1 em',[c.bgb[1],c.bgb[2]])}${pick(1,'+1 em',[c.bgb[0],c.bgb[2]])}</div><div class="g2">${pick(2,'+1 em',[c.bgb[0],c.bgb[1]])}<div></div></div>`;
 return h};
// 2014: a perícia que em 2024 se chama Lidar com Animais aparece como Adestrar Animais
const skN=n=>E14()&&n==='Lidar com Animais'?'Adestrar Animais':n;
const C0n=c=>{const K=CLS(c.cls[0].id);return K?K.sv.map(k=>AN[k]).join(' e '):'—'};
function zPer(c,R){
 let h=zBox('Perícias',`<p class="ytip">Toque no valor para rolar. P = proficiente, E = especialização (proficiência dobrada).${c.exa?' Exaustão já descontada.':''}${lvOf(c,'brd')>=2?' Versatilidade do bardo: metade da proficiência nas outras perícias, já somada.':''}</p>`+
  AK.filter(a=>SKL.some(s=>s[1]===a)).map(a=>`<div class="ypg"><div class="ypgh">${AN[a]}</div>${SKL.filter(s=>s[1]===a).map(([n])=>{const s=R.sk[n],nm=skN(n);return `<div class="ysk"><button type="button" class="ysv2" ${zRoll(s.b,nm)}>${sg(s.b)}</button><span class="ysn"><b>${nm}</b></span><span class="ytg"><button type="button" class="ftg${s.p===1?' on':''}" data-zx="prof" data-n="${esc(n)}" data-v="1" aria-pressed="${s.p===1}" aria-label="Proficiente em ${n}">P</button><button type="button" class="ftg${s.p===2?' on':''}" data-zx="prof" data-n="${esc(n)}" data-v="2" aria-pressed="${s.p===2}" aria-label="Especialista em ${n}">E</button></span><input class="yso" data-zk="pk.${esc(n)}.o" data-zn="1" type="number" inputmode="numeric" value="${c.pk[n].o||''}" placeholder="+0" aria-label="Outros bônus em ${n}"></div>`}).join('')}</div>`).join(''));
 const K=CLS(c.cls[0].id);
 h+=zBox('Proficiências e idiomas',`${K?`<p class="ytip">${esc((K.info['PROFICIÊNCIAS']||'').replace(/\s+/g,' '))}</p>`:''}${BG(c.bg)?(R.e14?`<p class="ytip">${esc(c.bg)}: ${esc(BG(c.bg).per.join(' e '))}${BG(c.bg).idi?', '+esc(BG(c.bg).idi):''}. A sua raça diz quais idiomas você fala.</p>`:`<p class="ytip">${esc(c.bg)}: ${esc(BG(c.bg).per.join(' e '))}, mais ${esc(BG(c.bg).fer)}. Toda espécie fala Comum e mais dois idiomas à escolha.</p>`):''}${zTx('Armas, armaduras e ferramentas','prof',c.prof,'Ex.: armas simples e marciais, armaduras leves, ferramentas de ladrão',2)}${zTx('Idiomas','idi',c.idi,'Comum e…',2)}`);
 return h}
// bônus automáticos de cada arma: Arquearia (+2 no ataque à distância) e Fúria (+dano com Força)
const zDist=w=>{const x=wBase(w);return x?/distância/i.test(x[1]):/muni[cç][aã]o/i.test(w.pr||'')};
const zWB=(c,R,w)=>{const at=AK.includes(w.at)?w.at:'for';const o={a:0,d:0,n:[]};if(R.arq&&zDist(w)){o.a+=2;o.n.push('Arquearia +2')}// 2014: o dano de Fúria só vale para ataque corpo a corpo; 2024: para qualquer ataque com Força
 if(R.fd&&at==='for'&&!(R.e14&&zDist(w))){o.d+=R.fd;o.n.push('Fúria +'+R.fd+' no dano')}return o};
function zCom(c,R){let h='';
 const wrow=(w,i)=>{const at=AK.includes(w.at)?w.at:'for';const wb=zWB(c,R,w);const b=R.m[at]+(w.p?R.pb:0)+n0(w.o)-R.ex+wb.a;const ex=wDn(w);const dmb=R.m[at]+n0(w.dmo)+wb.d;const dm=ex?ex+(dmb?sg(dmb).replace('−','-'):''):'—';
  return `<div class="ywp"><div class="ywh"><input data-zk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-zx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-zx="atk" data-i="${i}">Atacar ${sg(b)}</button><span class="ywd">${esc(dm)} <small>${esc(w.ty||'')}</small></span></div>
  <div class="g4"><div><label>Atributo</label>${zSel('wp.'+i+'.at',at,AK.map(k=>[k,AB[k]]),'Atributo')}</div><div><label>Dano</label><input data-zk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>Bônus</label><input data-zk="wp.${i}.o" data-zn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div><div class="ywp-p">${zChk('wp.'+i+'.p',!!w.p,'Prof.')}</div></div>
  ${wb.n.length?`<div class="mut ywpr">Já somado: ${esc(wb.n.join(' · '))}</div>`:''}${w.pr||(w.ms&&!R.e14)?`<div class="mut ywpr">${esc(w.pr||'')}${w.ms&&!R.e14?`${w.pr?' · ':''}Maestria: <b>${esc(w.ms)}</b>${R.ms?'':' (precisa de Maestria em Arma)'}`:''}</div>`:''}</div>`};
 h+=zBox('Recursos',`<div class="rres"><div><label>Pontos de Vida <b>máx ${R.pvMax}</b></label>${zStep('res.pv',R.cur.pv,{dn:R.cur.pv<=0,up:R.cur.pv>=R.pvMax,lb:'Pontos de Vida'})}<div class="rbar pv"><i style="width:${Math.max(0,Math.min(100,R.cur.pv/R.pvMax*100))}%"></i></div><div class="ftmp"><span>Temporários</span>${zStep('tpv',c.r.tpv,{dn:c.r.tpv<=0,lb:'PV temporários'})}</div></div>
  <div><label>Dados de Vida</label><div class="zdv">${Object.keys(R.dvs).map(f=>`<span>${R.dvs[f]}d${f}</span>`).join(' + ')}</div><small class="mut">${R.nv-c.r.dv} de ${R.nv} disponíveis</small>
  <div class="zds"><span>Contra a morte</span><div><small>Sucessos</small>${[1,2,3].map(i=>`<button type="button" class="zpip ok${c.ds.s>=i?' on':''}" data-zx="ds" data-k="s" data-v="${i}" aria-label="Sucesso ${i}"></button>`).join('')}</div><div><small>Falhas</small>${[1,2,3].map(i=>`<button type="button" class="zpip bad${c.ds.f>=i?' on':''}" data-zx="ds" data-k="f" data-v="${i}" aria-label="Falha ${i}"></button>`).join('')}</div><button type="button" class="btn" data-zx="dsr">Rolar</button></div></div></div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn" data-zx="dcurto">Descanso curto</button><button type="button" class="btn" data-zx="dlongo">Descanso longo</button><button type="button" class="btn" data-zx="rdv">Gastar dado de vida</button></div>
  <div class="g2" style="margin-top:10px">${zIn('PV extra','x.pv',c.x.pv,{n:1})}<div class="ywp-p">${zChk('insp',c.insp,'Inspiração')}</div></div>
  <p class="ytip">A ficha usa o dado de vida máximo no 1º nível e ${R.hp.rol?'o valor rolado':'a média'} nos seguintes${c.raca==='anao'?(R.e14?', mais +1 por nível (Robustez Anã)':', mais +1 por nível (Tenacidade Anã)'):''}${R.drc?', mais +1 por nível de feiticeiro (Resiliência Dracônica)':''}${R.e14&&c.exa>=4?'. Exaustão 4 ou mais: PV máximo pela metade':''}. ${R.hp.rol?' Com “Rolar no site”, os níveis rolados entram no lugar da média.':''}</p>${FCHP.box(c,R.hpL,'data-zx',{con:R.m.con})}`);
 h+=zBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" ${zRoll(R.ini,'Iniciativa')}><small>Iniciativa</small><b>${sg(R.ini)}</b></button>
  <div><small>Deslocamento</small><b>${String(R.desl).replace('.',',')} m</b></div>
  <div><small>Proficiência</small><b>${sg(R.pb)}</b></div>
  <div><small>Percepção passiva</small><b>${R.pp}</b></div>${R.vis?`<div><small>Visão no escuro</small><b>${R.vis} m</b></div>`:''}
  <div><small>${R.cast[0]?'CD de magia':'Nível'}</small><b>${R.cast[0]?R.cast[0].cd:R.nv}</b></div></div>
  <div class="yexa"><div><b>Exaustão ${c.exa}</b><small>${c.exa>=6?'Morte':!c.exa?'Sem exaustão':R.e14?EXA14.slice(0,c.exa).join('; '):'−'+(2*c.exa)+' nos testes de D20 e −'+String(1.5*c.exa).replace('.',',')+' m de deslocamento'}</small></div>${zStep('exa',c.exa,{dn:c.exa<=0,up:c.exa>=6,lb:'Exaustão'})}</div>`);
 h+=zBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${zSel('arm',c.arm,ARM.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · CA '+a[2]+(a[3]===99?' + DES':a[3]?' + DES (máx. 2)':''):'')]),'Armadura')}</div></div>
  <div class="g2" style="margin-top:8px"><div class="ywp-p">${zChk('esc',c.esc,'Escudo (+2)')}</div>${zIn('Outros bônus','x.ca',c.x.ca,{n:1})}</div>
  <p class="ytip">${R.arm[0]==='Sem armadura'?'Sem armadura: 10 + DES'+(lvOf(c,'bar')?'; Bárbaro: 10 + DES + CON':'')+(lvOf(c,'mon')?'; Monge: 10 + DES + SAB (sem escudo)':'')+(R.drc?(R.e14?'; Resiliência Dracônica: 13 + DES':'; Feitiçaria Dracônica: 10 + DES + CAR'):'')+'. A ficha usa a maior.':R.arm[5]?'Esta armadura dá desvantagem em Furtividade.':''}${R.forOk?'':' Força abaixo do mínimo da armadura: −3 m de deslocamento.'}</p>`);
 const fu=R.res.find(x=>x.k==='furia');
 if(fu)h+=zBox('Fúria',`<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><button type="button" class="btn${c.furia?' r':''}" data-zx="furia">${c.furia?'Encerrar Fúria':'Entrar em Fúria'}</button><span class="mut" style="flex:1;min-width:200px">${c.furia?'Em Fúria: +'+R.fd+' no dano dos ataques '+(R.e14?'corpo a corpo ':'')+'com Força (já somado nos ataques), Resistência a dano Contundente, Cortante e Perfurante e Vantagem em testes e salvaguardas de Força.':(fu.max>=99?'Fúrias ilimitadas. Entrar em Fúria soma':Math.max(0,fu.max-nn(c.ru.furia))+' de '+fu.max+' usos. Entrar em Fúria gasta 1 uso e soma')+' o dano de Fúria nos ataques '+(R.e14?'corpo a corpo ':'')+'com Força.'}</span></div>`);
 h+=zBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-zx="wadd">+ Arma da lista</button><button type="button" class="btn" data-zx="wnew">+ Ataque livre</button></div>
  <p class="ytip">Corpo a corpo usa FOR; à distância, DES. Armas com Acuidade podem usar DES.${R.ms?' Maestria em Arma: você usa a maestria de '+R.ms+' tipos de arma (escolha e troque no descanso longo).':''}${R.furt?' Ataque Furtivo: '+R.furt+'.':''}</p>`+(R.furt?`<button type="button" class="btn" data-zx="furt" style="margin-top:6px">Rolar Ataque Furtivo (${R.furt})</button>`:''));
 h+=zBox('Recursos de classe',zRes(c,R));
 h+=zBox('Condições',`<div class="ychips">${c.cond.map((n,i)=>`<button type="button" class="ychip" data-zx="cinfo" data-n="${esc(n)}">${esc(n)}<i data-zx="cdl" data-i="${i}" aria-label="Remover ${esc(n)}">✕</i></button>`).join('')||'<span class="mut">Nenhuma condição.</span>'}</div>
  <button type="button" class="btn" style="margin-top:8px" data-zx="condadd">+ Condição</button>`);
 return h}
function zRes(c,R){const pip=(r)=>{const used=nn(c.ru[r.k]);const left=Math.max(0,r.max-used);
  if(r.max>=99)return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}ilimitado</small></div></div>`;
  return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}${r.um?'1 volta no descanso curto, todos no longo':r.rec==='nunca'?'não volta nos descansos':'recupera no descanso '+r.rec}</small></div><div class="zresr">${r.max<=8?Array.from({length:r.max},(_,i)=>`<button type="button" class="zpip${i<left?' on':''}" data-zx="ru" data-k="${r.k}" data-v="${i}" aria-label="${esc(r.n)} ${i+1}"></button>`).join(''):`${zStepR(r.k,left,r.max)}`}${r.own!=null?`<button type="button" class="fsx" data-zx="rxdel" data-i="${r.own}" aria-label="Apagar recurso">✕</button>`:''}</div></div>`};
 return (R.res.map(pip).join('')||'<p class="mut">Sem recursos de classe neste nível.</p>')+`<button type="button" class="btn" data-zx="rxadd" style="margin-top:8px">+ Recurso próprio</button>`}
const zStepR=(k,left,max)=>`<div class="st clst"><button type="button" data-zx="rus" data-k="${k}" data-d="1" aria-label="Gastar"${left<=0?' disabled':''}>−</button><input value="${left}/${max}" readonly inputmode="none" aria-label="Restante"><button type="button" data-zx="rus" data-k="${k}" data-d="-1" aria-label="Recuperar"${left>=max?' disabled':''}>+</button></div>`;
// ---------- magias ----------
const spLv=s=>s.lv?ord(s.lv)+' círculo':'Truque';
const spSub=s=>[spLv(s),s.esc,s.rit?'ritual':'',s.con?'concentração':''].filter(Boolean).join(' · ');
// classe que conjura cada magia: a escolhida na carta (c.spk), a primeira das suas que tem a magia na lista ou, se nenhuma tiver, a primeira
const spCls=(c,R,s)=>R.cast.find(x=>x.id===c.spk[s.id])||R.cast.find(x=>s.cls.includes(x.id))||R.cast[0]||null;
// valor da tabela no nível ou círculo n (vale o maior que não passa de n)
const zTab=(t,n)=>{const k=Object.keys(t||{}).map(Number).filter(x=>x<=n).sort((a,b)=>b-a)[0];return k==null?'':t[k]};
const zMod=(x,m)=>String(x||'').replace(/\s*\+\s*MOD/i,m?(m>0?' + ':' - ')+Math.abs(m):'');
// círculo do botão Ataque ou Rolar dano: o da última conjuração, se a magia ainda pode estar ativa
const spNow=(c,s)=>s.lv&&(s.ap||!/^Instant/i.test(s.du))&&c.spl[s.id]||s.lv;
// tudo o que a magia rola num espaço de círculo lv (truque usa o nível do personagem)
const spRoll=(c,R,s,lv)=>{const K=spCls(c,R,s),m=K?R.m[K.ab]:0,n=s.lv?Math.max(s.lv,lv||0):R.nv;
 return {K,at:K?K.at:R.pb-R.ex,cd:K?K.cd:'—',dm:zMod(zTab(s.lv?s.dms:s.dmc,n),m),hl:zMod(zTab(s.hl,n),m),ex:zMod(zTab(s.ex,n),m),nr:Array.isArray(s.nr)?s.nr[0]+s.nr[1]*(n-s.lv):+zTab(s.nr,n)||1}};
const spSv=(s,Z)=>s.dc?(s.dc==='*'?'Salvaguarda':'Salvaguarda de '+AN[s.dc])+' CD '+Z.cd:'';
// quando cada classe troca as magias
const spTroca=(x,e14)=>x.prep?'preparadas ('+(e14?'troca no descanso longo':/^(brd|fei|bru)$/.test(x.id)?'troca uma ao subir de nível':/^(pal|pat)$/.test(x.id)?'troca uma no descanso longo':'troca no descanso longo')+')':'conhecidas (troca uma ao subir de nível)';
function zMag(c,R){const d=D();if(!R.cast.length&&!c.sp.length)return zBox('Magias','<p class="mut">'+(R.e14?'Nenhuma das suas classes conjura magias. Bardo, Bruxo, Clérigo, Druida, Feiticeiro e Mago conjuram desde o 1º nível; Paladino e Patrulheiro, a partir do 2º.':'Nenhuma das suas classes conjura magias. Bardo, Bruxo, Clérigo, Druida, Feiticeiro, Guardião, Mago e Paladino conjuram desde o 1º nível.')+'</p><button type="button" class="btn" data-zx="spadd">+ Magia mesmo assim</button>');
 let h=zBox('Conjuração',R.cast.map(x=>`<div class="zcast"><b>${esc(x.n)}</b><span>${AN[x.ab]}</span><span><small>CD</small> ${x.cd}</span><button type="button" class="btn" ${zRoll(x.at,'Ataque com magia ('+x.n+')')}>Ataque ${sg(x.at)}</button></div><div class="mut zcastm">${x.ct?x.ct+' truques · ':''}${x.pr?x.pr+' magias '+spTroca(x,R.e14):''}</div>`).join('')+
  `<div class="zslots">${R.slots.map((v,i)=>v?`<div class="zslot"><small>${ord(i+1)}</small><div>${Array.from({length:v},(_,j)=>`<button type="button" class="zpip${j<v-c.su[i]?' on':''}" data-zx="su" data-l="${i}" data-v="${j}" aria-label="Espaço de ${ord(i+1)} círculo ${j+1}"></button>`).join('')}</div></div>`:'').join('')}${R.pact?`<div class="zslot pact"><small>Pacto ${ord(R.pact.lv)}</small><div>${Array.from({length:R.pact.n},(_,j)=>`<button type="button" class="zpip${j<R.pact.n-c.pu?' on':''}" data-zx="pu" data-v="${j}" aria-label="Espaço de pacto ${j+1}"></button>`).join('')}</div></div>`:''}</div>
  <p class="ytip">Toque nos espaços para marcar como gastos. Descanso longo recupera tudo; espaços de pacto voltam no descanso curto.${c.x.cd||c.x.atq?'':' Itens mágicos que somam na CD ou no ataque: ajuste em “Ajustes” abaixo.'}</p>
  <details class="ytoc"><summary>Ajustes</summary><div class="g2">${zIn('Bônus na CD','x.cd',c.x.cd,{n:1})}${zIn('Bônus no ataque','x.atq',c.x.atq,{n:1})}</div></details>`);
 const L=c.sp.map(id=>d.SP[id]).filter(Boolean);const prepC=R.cast.some(x=>x.prep);
 const card=s=>{const avail=[];if(s.lv){for(let i=s.lv;i<=9;i++){if(R.slots[i-1]&&R.slots[i-1]-c.su[i-1]>0)avail.push(i)}if(R.pact&&R.pact.lv>=s.lv&&R.pact.n-c.pu>0)avail.push('p')}
  const Z=spRoll(c,R,s,spNow(c,s)),pr=c.prep.includes(s.id);
  return `<div class="ytc zsp${s.lv?'':' aux'}"><div class="ytch"><span class="ytg2">${s.lv?ord(s.lv):'Truque'}</span><b>${esc(s.n)}</b>${prepC&&s.lv?`<button type="button" class="zprep${pr?' on':''}" data-zx="prep" data-id="${s.id}" aria-pressed="${pr}" title="Preparada">${pr?'★':'☆'}</button>`:''}</div>
   <div class="ytcm"><span><small>Tempo</small>${esc(s.tc)}</span><span><small>Alcance</small>${esc(s.al)}</span><span><small>Duração</small>${esc(s.du)}</span>${s.dc?`<span><small>Salvaguarda</small>${s.dc==='*'?'':AB[s.dc]+' '}CD ${Z.cd}</span>`:''}${R.cast.length>1?`<span class="zspk"><small>Conjura como</small>${zSel('spk.'+s.id,Z.K.id,R.cast.map(x=>[x.id,x.n]),'Classe que conjura '+s.n)}</span>`:''}</div>
   <div class="row ytcb">${s.lv?(avail.length?`<span class="zcastl">Conjurar:</span>`+avail.map(l=>`<button type="button" class="btn r zcb" data-zx="cast" data-id="${s.id}" data-l="${l}">${l==='p'?'Pacto':ord(l)}</button>`).join(''):'<span class="mut">Sem espaços livres</span>'):''}${s.at?`<button type="button" class="btn" data-zx="spatk" data-id="${s.id}">Ataque ${sg(Z.at)}${Z.nr>1?` · ${Z.nr} ${s.nw}s`:''}</button>`:''}${Z.dm&&(!s.lv||s.ap)?`<button type="button" class="btn" data-zx="spdm" data-id="${s.id}">${s.lv?'Rolar dano':'Dano'} ${esc(dice(Z.dm)||Z.dm)}</button>`:''}</div>
   ${zDet('Descrição',s.d,{sub:[s.co,s.rit?'ritual':'',s.con?'concentração':''].filter(Boolean).join(' · '),right:`<button type="button" class="fsx" data-zx="spdel" data-id="${s.id}" aria-label="Tirar magia">✕</button>`})}</div>`};
 for(let lv=0;lv<=9;lv++){const G=L.filter(s=>s.lv===lv);if(G.length)h+=zBox(lv?ord(lv)+' círculo':'Truques',G.map(card).join(''))}
 if(!L.length)h+=zBox('Suas magias','<p class="mut">Nenhuma magia ainda.</p>');
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-zx="spadd">+ Adicionar magia</button></div>`;
 return h}
// ---------- classe ----------
function zCls(c,R){const d=D();let h='';
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;
  h+=zBox(K.n+' '+x.nv,`<div class="ykv"><span><small>Dado de Vida</small><b>d${K.dv}</b></span><span><small>Salvaguardas</small><b>${K.sv.map(k=>AB[k]).join(', ')}</b></span>${K.cast?`<span><small>Conjura com</small><b>${AN[K.cast.ab]}</b></span>`:''}</div>
   ${K.ft.map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}
   ${(()=>{const SB=sbOf(x,K);return `${K.subx?`<div style="margin:10px 0 4px"><label>${esc(K.sublb)}</label>${zSel('cls.'+c.cls.indexOf(x)+'.sb',SB===K.sub?'':SB.n,[['',K.sub.n],...K.subx.map(o=>[o.n,o.n])],K.sublb)}</div>`:''}<h4 class="zsubh">${esc(K.sublb)}: ${esc(SB.n)}</h4><p class="ytip">${esc(SB.d)}${SB.src?' · '+esc(SB.src)+' (resumo)':''}</p>
   ${SB.ft.map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}`})()}
   ${[].map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}
   ${K.opt&&x.nv>=(K.optlv||(K.id==='fei'?2:1))?zDet(K.optlb+(K.id==='bru'?' ('+(R.invk||0)+' conhecidas)':K.id==='fei'?' ('+((K.lv[x.nv-1]||{}).mm||0)+' conhecidas)':''),'',{html:K.opt.map(v=>zDet(v.n,v.t,{sub:v.rq||''})).join('')}):''}
   ${zDet('Pontos de vida, proficiências e equipamento',Object.entries(K.info).map(([a,b])=>'■ '+a.charAt(0)+a.slice(1).toLowerCase()+'\n'+b).join('\n'))}`,'zclsb')});
 const S=RAC(c.raca),LN=R.ln;
 if(S)h+=zBox((R.e14?'Raça: ':'Espécie: ')+S.n+(LN?' ('+LN.n.replace(/ \(.*$/,'')+')':''),`<div class="ykv"><span><small>Deslocamento</small><b>${String(R.desl).replace('.',',')} m</b></span><span><small>Tamanho</small><b>${esc(S.tam)}</b></span>${R.vis?`<span><small>Visão no escuro</small><b>${R.vis} m</b></span>`:''}</div>
  ${S.src?`<p class="ytip">${esc(S.src)} (resumo)</p>`:''}${S.tr.map(t=>zDet(t.n,t.t)).join('')}${S.ln?(LN?zDet(LN.n,LN.t,{sub:S.ln.lb,open:false}):zDet(S.ln.lb+': opções','',{html:S.ln.op.map(o=>zDet(o.n,o.t)).join('')})):''}`);
 const B=BG(c.bg);
 if(B&&R.e14)h+=zBox('Antecedente: '+B.n,`<div class="ytx">${zTxt(B.t)}</div>${zDet('Proficiências, idiomas e equipamento','Perícias. '+B.per.join(' e ')+'.'+(B.fer?'\nFerramentas. '+B.fer+'.':'')+(B.idi?'\nIdiomas. '+B.idi+'.':'')+'\nEquipamento. '+B.eq)}${B.hab?zDet(B.hab.n,B.hab.t,{sub:'Característica do antecedente'}):''}`);
 else if(B)h+=zBox('Antecedente: '+B.n,`<div class="ykv"><span><small>Atributos</small><b>${B.at.map(k=>AB[k]).join(', ')}</b></span><span><small>Talento</small><b>${esc(B.ft)}</b></span></div><div class="ytx">${zTxt(B.t)}</div>${B.src?`<p class="ytip">${esc(B.src)} (resumo)</p>`:''}${zDet('Proficiências e equipamento','Perícias. '+B.per.join(' e ')+'.\nFerramenta. '+B.fer+'.\nEquipamento. '+B.eq)}${(()=>{const f=byN(d.feat,B.ft.replace(/ \(.*$/,''));return f?zDet(f.n,f.t,{sub:'Talento de Origem'}):''})()}`);
 h+=zBox('Talentos e extras',`${c.tal.map((t,i)=>`<div class="yinv"><input data-zk="tal.${i}.n" value="${esc(t.n)}" placeholder="Nome" aria-label="Talento"><input data-zk="tal.${i}.t" value="${esc(t.t||'')}" placeholder="O que faz" aria-label="Descrição"><button type="button" class="fsx" data-zx="taldel" data-i="${i}" aria-label="Remover">✕</button></div>`).join('')||''}
  <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-zx="featadd">+ Talento da lista</button><button type="button" class="btn" data-zx="taladd">+ Outro (escreva)</button></div><p class="ytip">${R.e14?'No 4º, 8º, 12º, 16º e 19º níveis de classe (o guerreiro e o ladino ganham alguns a mais) você aumenta um atributo em +2, ou dois em +1, ou escolhe um talento se o mestre permitir. Estilos de Luta também ficam aqui.':'O antecedente dá um talento de Origem. No 4º nível de classe (e em outros indicados na classe) você ganha um talento Geral, como o Aumento no Valor de Atributo. Dádivas Épicas chegam no 19º nível.'}</p>`);
 return h}
function zItn(c,R){let h='';
 h+=zBox('Dinheiro',`<div class="zmo">${['pc','pp','pe','po','pl'].map(k=>zIn(k.toUpperCase(),'mo.'+k,c.mo[k]||'',{n:1,ph:'0'})).join('')}</div>`);
 h+=zBox('Equipamento',`${c.inv.map((x,i)=>`<div class="yinv"><input data-zk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-zk="inv.${i}.q" data-zn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-zx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-zx="invadd">+ Item</button>`);
 h+=zBox('Carga',`<div class="ystat"><div><small>Limite</small><b>${Math.round(R.a.for*7.5)} kg</b></div></div><p class="ytip">Limite = Força × 7,5.</p>`);
 return h}
function zPers(c,R){return fcNotasH(c,'data-zk',{ap:'apar',pe:null,ge:'notas'},zBox('Personalidade',`${zTx('Traços de personalidade','tp',c.tp,'',2)}${zTx('Ideais','ide',c.ide,'',2)}${zTx('Vínculos','vin',c.vin,'',2)}${zTx('Defeitos','def',c.def,'',2)}`))}
// ---------- regras ----------
function zLiv(){const C=ZD.reg;
 const edsw=ZL.solo?`<div class="yseg zedsw" role="tablist" aria-label="Versão das regras">${['24','14'].map(k=>`<button type="button" role="tab" aria-selected="${ZE===k}" class="${ZE===k?'on':''}" data-zx="led" data-e="${k}">Regras de ${EDN[k]}</button>`).join('')}</div>`:`<p class="ytip" style="margin:8px 2px">Regras de ${EDN[ZE]}, a versão desta ficha.</p>`;
 const srch=edsw+`<div class="ysrch"><input type="search" id="zlq" value="${esc(ZL.q)}" placeholder="Buscar regra, magia ou condição" aria-label="Buscar" enterkeyhint="search"><button type="button" class="btn" data-zx="lq">Buscar</button></div>`;
 const tabs=`<div class="yseg" role="tablist">${[['reg','Regras'],['sp','Magias'],['tal','Talentos'],['cond','Condições']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${ZL.mode===k}" class="${ZL.mode===k?'on':''}" data-zx="lm" data-m="${k}">${l}</button>`).join('')}</div>`;
 if(ZL.q&&ZL.c<0){const q=norm(ZL.q);const R=q.length<2?[]:ZD.ix.filter(x=>x.t.includes(q)).slice(0,40);const S=q.length<2?[]:ZD.sp.filter(s=>norm(s.n).includes(q)).slice(0,30);const K=q.length<2?[]:ZD.cond.filter(s=>norm(s.n).includes(q)).concat(ZD.feat.filter(s=>norm(s.n).includes(q)).map(f=>({n:f.n,t:f.t,cat:'Talento'})));
  return `<div class="yliv">${srch}${K.map(x=>zDet(x.n,x.t,{sub:x.cat||'Condição',open:K.length===1})).join('')}${S.length?`<h4 class="zsubh">Magias</h4>`+S.map(s=>zDet(s.n,s.d,{sub:spSub(s),html:spHtml(s)})).join(''):''}${R.length?`<h4 class="zsubh">Regras</h4>`+R.map(x=>`<button type="button" class="ylr" data-zx="lo" data-c="${x.ci}" data-s="${x.si}"><small>${esc(C[x.ci].n)}</small><b>${esc(x.n)}</b><span>${esc(snip(C[x.ci].s[x.si].t,ZL.q))}</span></button>`).join(''):''}${!R.length&&!S.length&&!K.length?'<p class="mut">Nada encontrado para “'+esc(ZL.q)+'”.</p>':''}<button type="button" class="btn" data-zx="lqx">Limpar busca</button></div>`}
 if(ZL.mode==='sp'&&ZL.c<0){return `<div class="yliv">${srch}${tabs}${zSpBrowse()}</div>`}
 if(ZL.mode==='tal'&&ZL.c<0)return `<div class="yliv">${srch}${tabs}${(E14()?['Geral','Estilo de Luta']:['Origem','Geral','Estilo de Luta','Dádiva Épica']).map(k=>`<h4 class="zsubh">${k==='Dádiva Épica'?'Dádivas Épicas':k==='Estilo de Luta'?'Estilos de Luta':E14()?'Talentos':'Talentos de '+k}</h4>`+ZD.feat.filter(f=>f.cat===k).map(f=>zDet(f.n,f.t,{sub:[f.rq?'Pré-requisito: '+f.rq:'',f.src||''].filter(Boolean).join(' · ')})).join('')).join('')}</div>`;
 if(ZL.mode==='cond'&&ZL.c<0)return `<div class="yliv">${srch}${tabs}${ZD.cond.map(x=>zDet(x.n,x.t)).join('')}</div>`;
 if(ZL.c<0)return `<div class="yliv">${srch}${tabs}${C.map((c,i)=>`<button type="button" class="ylc" data-zx="lc" data-c="${i}"><b>${esc(c.n)}</b><small>${c.s.length} seções</small></button>`).join('')}${srd()}</div>`;
 const ch=C[ZL.c];
 if(ZL.s<0)return `<div class="yliv"><button type="button" class="ylback" data-zx="lup">‹ Regras</button><h3 class="ylt">${esc(ch.n)}</h3>${ch.s.map((s,i)=>`<button type="button" class="ylc" data-zx="ls" data-s="${i}"><b>${esc(s.n)}</b></button>`).join('')}</div>`;
 const s=ch.s[ZL.s],pv=ch.s[ZL.s-1],nx=ch.s[ZL.s+1];
 return `<div class="yliv"><button type="button" class="ylback" data-zx="lup">‹ ${esc(ch.n)}</button><h3 class="ylt">${esc(s.n)}</h3><div class="ytx ylbody">${zTxt(s.t,ZL.hit)}</div>
  <div class="row ylnav">${pv?`<button type="button" class="btn" data-zx="ls" data-s="${ZL.s-1}">‹ ${esc(pv.n)}</button>`:'<span></span>'}${nx?`<button type="button" class="btn" data-zx="ls" data-s="${ZL.s+1}">${esc(nx.n)} ›</button>`:''}</div></div>`}
const spHtml=s=>`<div class="ytcm"><span><small>Tempo</small>${esc(s.tc)}</span><span><small>Alcance</small>${esc(s.al)}</span><span><small>Componentes</small>${esc(s.co)}</span><span><small>Duração</small>${esc(s.du)}</span><span class="w"><small>Classes</small>${s.cls.map(k=>{const K=CLS(k);return K?K.n:''}).filter(Boolean).join(', ')}</span></div>`+zTxt(s.d);
const ZSB={lv:'',cl:''};
function zSpBrowse(){const L=ZD.sp.filter(s=>(ZSB.lv===''||s.lv===+ZSB.lv)&&(!ZSB.cl||s.cls.includes(ZSB.cl)));
 return `<div class="g2" style="margin:6px 0"><div><label>Círculo</label><select id="zsbl" aria-label="Círculo"><option value="">Todos</option>${[0,1,2,3,4,5,6,7,8,9].map(l=>`<option value="${l}"${ZSB.lv===String(l)?' selected':''}>${l?ord(l)+' círculo':'Truques'}</option>`).join('')}</select></div><div><label>Classe</label><select id="zsbc" aria-label="Classe"><option value="">Todas</option>${ZD.cls.filter(k=>k.cast).map(k=>`<option value="${k.id}"${ZSB.cl===k.id?' selected':''}>${k.n}</option>`).join('')}</select></div></div><p class="mut">${L.length} magias</p>`+L.slice(0,120).map(s=>zDet(s.n,s.d,{sub:spSub(s),html:spHtml(s)})).join('')+(L.length>120?'<p class="ytip">Use os filtros para ver as outras.</p>':'')}
const snip=(t,q)=>{const T=String(t).replace(/\n/g,' ');const i=norm(T).indexOf(norm(q));if(i<0)return T.slice(0,120);const a=Math.max(0,i-50);return (a?'…':'')+T.slice(a,a+150)+'…'};
// ---------- seletor ----------
function zPk(o){ZPK=Object.assign({q:'',cat:''},o);zPkDraw()}
function zPkClose(){ZPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>w.remove(),180)}document.body.style.overflow=''}
// com busca, o seletor de magias procura em todas (ZPK.all), e não só nas da classe
const zPkItems=()=>{const q=norm(ZPK.q);return (q&&ZPK.all||ZPK.items).filter(x=>(!ZPK.cat||x.c===ZPK.cat)&&(!q||norm(x.n+' '+(x.c||'')).includes(q))).slice(0,150)};
const zPkList=()=>{const L=zPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||zTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function zPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(!w){w=document.createElement('div');w.id='ypk';document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!ZPK)return;if(e.target===w){zPkClose();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(ZPK.on)ZPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]'))zPkClose()});
  w.addEventListener('input',e=>{if(ZPK&&e.target.id==='zpkq'){ZPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=zPkList()}});
  w.addEventListener('change',e=>{if(ZPK&&e.target.id==='zpkc'){ZPK.cat=e.target.value;w.querySelector('.ypkl').innerHTML=zPkList()}})}
 const cats=ZPK.cats||[...new Set(ZPK.items.map(x=>x.c).filter(Boolean))];
 if(ZPK.form)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(ZPK.t)}"><div class="ypkh"><b>${esc(ZPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${ZPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(ZPK.t)}"><div class="ypkh"><b>${esc(ZPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="zpkq" type="search" placeholder="Buscar" value="${esc(ZPK.q)}" aria-label="Buscar">${cats.length>1?`<select id="zpkc" aria-label="Filtro"><option value="">Todas</option>${cats.map(x=>`<option${ZPK.cat===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>${ZPK.note?`<p class="ytip" style="margin:0 14px 6px">${esc(ZPK.note)}</p>`:''}<div class="ypkl">${zPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
// ---------- versão das regras (2024 ou 2014) ----------
(()=>{if(document.getElementById('zedcss'))return;const st=document.createElement('style');st.id='zedcss';
 st.textContent=`.zedt{display:inline-block;font-size:11px;font-weight:700;line-height:1;padding:3px 6px;border-radius:6px;background:rgba(127,127,127,.18);vertical-align:1px;margin-right:2px;letter-spacing:.02em}.zedt.e14{background:rgba(200,120,40,.22)}
.zedpk{display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%;text-align:left;padding:14px 16px;margin:0 0 10px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.08);color:inherit;font:inherit;cursor:pointer}.zedpk b{font-size:17px}.zedpk small{opacity:.8;line-height:1.35}.zedpk:hover,.zedpk:focus-visible{border-color:currentColor}
.zedl{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:2px 0 8px}.zlnk{background:none;border:0;padding:0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer;opacity:.85}
.zedsw{margin:10px 0 4px}
.zmr{display:flex;flex-direction:column;gap:8px}.zmrr{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px;padding:10px 12px;border:1px solid rgba(127,127,127,.35);border-radius:10px}.zmrr>b{flex-basis:100%}.zmrr big{font-size:22px;font-weight:800}.zmrr small{opacity:.75}.zmrr.crit{border-color:#c9962b;box-shadow:0 0 0 1px #c9962b}.zmrr.fail{opacity:.7}
.zspk select{padding:2px 4px;min-height:0;height:auto;font-size:14px}
.zsp .ytcb>.zcastl{flex:0 0 auto}.zsp .ytcb>.zcb{flex:1 0 44px;max-width:72px}.zsp .ytcb>.btn:not(.zcb){flex:1 0 auto;white-space:nowrap}`;document.head.append(st)})();
function zNewPick(){zPk({t:'Nova ficha de D&D',items:[],form:`<p class="ytip" style="margin:0 0 12px">Qual versão das regras este personagem vai usar? Se ele for jogar numa campanha, escolha a mesma versão do mestre.</p>
<button type="button" class="zedpk" data-zpk="24"><b>D&D 2024</b><small>Regras novas: espécies, antecedentes que dão aumento de atributos e talento, maestria em armas.</small></button>
<button type="button" class="zedpk" data-zpk="14"><b>D&D 2014</b><small>Regras clássicas: raças com aumentos de atributo, classes, magias e monstros de 2014.</small></button>`,
 on:k=>{const ed=k==='14'?'14':'24';zPkClose();trans(()=>{zc=zFix(zNovo(ed));db.unshift(zc);save();ZT='geral';zRender()},1)}})}
function zEdSwitch(c){const to=edOf(c)==='14'?'24':'14';
 zPk({t:'Trocar a versão das regras',items:[],form:`<div class="ytx"><p>Passar “${esc(c.nome||'esta ficha')}” para as regras de ${EDN[to]}?</p><p>Atributos, classes, níveis, perícias, itens, anotações e as magias que existem nas duas versões continuam. ${to==='14'?'A raça':'A espécie'} e o antecedente podem precisar ser escolhidos de novo.</p><p class="ytip">Uma campanha só aceita fichas da mesma versão do mestre.</p></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" data-zpk="ok">Trocar para ${EDN[to]}</button></div>`,
  on:()=>{zLoad(to).then(X=>{if(to==='14')c.ed='2014';else delete c.ed;
   if(!X.rac.some(r=>r.id===c.raca))c.raca=X.rac[0].id;c.lin='';c.drac='';c.rb14=['',''];if(c.bg&&!X.bg.some(b=>b.n===c.bg))c.bg=X.bg[0].n;c.bgm='111';c.bgb=['','',''];
   c.sp=c.sp.filter(id=>X.SP[id]);c.prep=c.prep.filter(id=>X.SP[id]);c.cls.forEach(x=>{delete x.sb});
   c.wp.forEach(w=>{const o=wBase(w,WPL(to==='24'?'14':'24')),y=wBase(w,WPL(to));w.ms=y?y[5]||'':'';if(o&&y&&o[0]===y[0]){if(w.dn===o[2])w.dn=y[2];if(w.pr===o[4])w.pr=y[4]}});
   save();zPkClose();zRender();toast('A ficha agora usa as regras de '+EDN[to])}).catch(()=>toast('Não deu para baixar as regras. Confira a internet.'))}})}
// ---------- ações ----------
const zSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
// rola uma conta de dano ou cura. "5d6 ígneo + 5d6 radiante" rola os dois e mostra quanto deu de cada um
function zDmg(t,expr,note){if(!window.fcEx){toast(t+': '+expr);return}
 const P=String(expr).split('+').map(p=>/^\s*(\d*d\d+|\d+)\s*([a-zà-ÿ]{3,})?/i.exec(p));
 if(P.filter(m=>m&&m[2]).length>1&&P.every(Boolean)){const X=P.map(m=>fcEx(m[1]));fcRoll({t,d:X.flatMap(x=>x.d),b:X.reduce((a,x)=>a+x.b,0),tot:X.reduce((a,x)=>a+x.tot,0),sub:X.map((x,i)=>x.tot+(P[i][2]?' '+P[i][2]:'')).join(' + '),note:note||''});return}
 const x=fcEx(dice(expr)||expr);if(x.ok){fcRoll({t,d:x.d,b:x.b,tot:Math.max(0,x.tot),sub:x.d.length?x.sub:'valor fixo',note:note||''});return}toast(t+': '+expr)}
// várias rolagens de uma vez (os raios de uma magia, por exemplo): cada uma entra no histórico, e a janela mostra todas
function zMany(t,L,note){const out=[],f0=window.fcRoll,adv=window.fcAdvGet?fcAdvGet():'n';
 window.fcRoll=o=>{out.push(o);return f0(o)};
 try{L.forEach(([,fn])=>{if(window.fcAdvSet)fcAdvSet(adv);fn()})}finally{window.fcRoll=f0;if(window.fcAdvSet)fcAdvSet('n')}
 const k=document.getElementById('fcdice');if(k)k.remove();
 const dano=(x,s)=>`<span><big>${x.tot}</big> de dano <small>${esc(x.sub||'')}${s?' · '+esc(s):''}</small></span>`;
 const hit=out.filter(o=>o.dmg),sum=hit.reduce((a,o)=>a+o.dmg.tot,0);
 zPk({t,items:[],form:`<div class="zmr">${out.map((o,i)=>`<div class="zmrr${o.tone?' '+o.tone:''}"><b>${esc(L[i][0])}</b>${o.dmg||o.d.some(x=>x.f===20)?`<span><big>${o.tot}</big> para acertar <small>${esc(o.sub||'')}${o.tone==='crit'?' · crítico!':o.tone==='fail'?' · 1 natural':''}</small></span>`+(o.dmg?dano(o.dmg):''):dano(o,o.note)}</div>`).join('')}</div>${note?`<p class="ytip">${esc(note)}</p>`:''}${hit.length>1?`<p class="ytip">Se todos acertarem: <b>${sum}</b> de dano.</p>`:''}`})}
// o que a magia faz na hora: cura, ataque ou dano com salvaguarda. gasto = o espaço acabou de ser usado
function zCast(c,R,s,lvl,gasto){const Z=spRoll(c,R,s,lvl),t=s.n+(s.lv?' ('+ord(lvl)+')':''),sv=spSv(s,Z);
 const sp=gasto?'espaço de '+ord(lvl)+' círculo gasto':'',nt=[Z.nr>1&&!s.at?Z.nr+' '+s.nw+'s':'',s.nt,sv].filter(Boolean).join(' · ');
 const atk=n=>()=>fcAtk({t:n,n:1,b:Z.at,mg:20,cm:'mult',mu:2,all:1,dmg:dice(Z.dm)||Z.dm,dt:'Dano'});
 if(gasto&&(s.ap||!Z.dm&&!Z.hl)){toast(s.n+': '+sp+(s.ap?'. O dano vem depois: use o botão '+(s.at?'Ataque':'Rolar dano'):sv?' · '+sv:''));return}
 if(Z.hl&&Z.dm){zPk({t,items:[],form:`<p class="ytip">O que a magia faz agora?</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn r" data-zpk="hl">Curar ${esc(Z.hl)}</button><button type="button" class="btn r" data-zpk="dm">Dano ${esc(Z.dm)}</button></div>`,on:k=>{zPkClose();if(k==='hl')zDmg(t+' · cura',Z.hl);else zDmg(t,Z.dm,nt)}});return}
 if(Z.hl){zDmg(t+' · '+(s.hw||'cura'),Z.hl);return}
 if(s.at&&window.fcAtk){
  if(Z.nr>1)zMany(t,Array.from({length:Z.nr},(_,i)=>[s.nw.charAt(0).toUpperCase()+s.nw.slice(1)+' '+(i+1),atk(t+' · '+s.nw+' '+(i+1)+' de '+Z.nr)]),'Cada '+s.nw+' pode ir em um alvo diferente.');
  else if(Z.ex)zMany(t,[['Ataque',atk(t)],[s.xn,()=>zDmg(t+' · '+s.xn.toLowerCase(),Z.ex,sv)]]);
  else atk(t)();return}
 if(Z.dm){zDmg(t,Z.dm,nt);if(sp||sv)toast([sv,sp].filter(Boolean).join(' · '))}}
const dndBack=()=>{if(ZPK){zPkClose();return}
 if(ZL.solo){if(ZL.s>=0){ZL.s=-1;ZL.hit='';zRender();return}if(ZL.c>=0||ZL.q){ZL.c=-1;ZL.q='';zRender();return}trans(()=>{ZL.solo=false;dndHome()},-1);return}
 if(zc&&ZT==='liv'&&(ZL.s>=0||ZL.c>=0||ZL.q)){if(ZL.s>=0){ZL.s=-1;ZL.hit=''}else{ZL.c=-1;ZL.q=''}zRender();return}
 if(zc){trans(()=>{zc=null;dndHome()},-1)}else goHub()};
function zClick(e){if(typeof SYS==='undefined'||SYS!=='dnd')return;const t=e.target.closest('[data-zx]');if(!t)return;const a=t.dataset.zx,d=t.dataset,c=zc;
 if(a==='new'){zNewPick();return}
 if(a==='led'){ZL.ed=d.e==='14'?'14':'24';ZL.c=-1;ZL.s=-1;ZL.q='';zRender();return}
 if(a==='open'){if(e.target.closest('[data-zx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;zc=zFix(f);ZT='geral';ZARM='';zRender()},1);return}
 if(a==='del'){e.stopPropagation();if(ZARM===d.id){fcTrash(d.id);ZARM='';save();dndHome()}else{ZARM=d.id;dndHome();setTimeout(()=>{if(ZARM===d.id&&!zc){ZARM='';if(SYS==='dnd'&&!zc&&!ZL.solo)dndHome()}},3000)}return}
 if(a==='regras'){trans(()=>{ZL.solo=true;ZL.c=-1;ZL.s=-1;ZL.q='';zRender()},1);return}
 if(a==='retry'){delete ZERRS[ZE];zRender();return}
 if(a==='lm'){ZL.mode=d.m;ZL.c=-1;ZL.s=-1;zRender();return}
 if(a==='lc'){ZL.c=+d.c;ZL.s=-1;zRender();window.scrollTo(0,0);return}
 if(a==='ls'){ZL.s=+d.s;ZL.hit='';zRender();window.scrollTo(0,0);return}
 if(a==='lup'){if(ZL.s>=0){ZL.s=-1;ZL.hit=''}else ZL.c=-1;zRender();window.scrollTo(0,0);return}
 if(a==='lq'){const i=document.getElementById('zlq');ZL.q=i?i.value.trim():'';ZL.c=-1;ZL.s=-1;zRender();return}
 if(a==='lqx'){ZL.q='';ZL.hit='';zRender();return}
 if(a==='lo'){ZL.c=+d.c;ZL.s=+d.s;ZL.hit=ZL.q;zRender();setTimeout(()=>{const m=document.querySelector('.ylbody mark');if(m)m.scrollIntoView({block:'center'});else window.scrollTo(0,0)},30);return}
 if(!c)return;
 zUse(edOf(c));if(!ZD)return;
 if(a==='edsw'){zEdSwitch(c);return}
 if(a==='tab'){if(d.k===ZT)return;const ks=ZTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(ZT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{ZT=nt;ZARM='';zRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=zCalc(c);
 if(a==='roll'){const r=zRnd(),bn=Math.round(+d.b)||0;if(window.fcRoll20){fcRoll20(d.n,r,bn);return}toast(d.n+': '+(r+bn));return}
 if(a==='st'){const p=d.p,dv=+d.d;
  if(p==='res.pv'){c.r.pv=cl(R.cur.pv+dv,0,R.pvMax);if(c.r.pv>0){c.ds.s=0;c.ds.f=0}}
  else if(p==='tpv')c.r.tpv=Math.max(0,c.r.tpv+dv);
  else if(p==='exa')c.exa=cl(c.exa+dv,0,6);
  else if(/^cls\.\d+$/.test(p)){const x=c.cls[+p.split('.')[1]];if(dv>0&&R.nv>=20)return;x.nv=cl(x.nv+dv,1,20);c.r.dv=Math.min(c.r.dv,tot(c))}
  else if(p.startsWith('a.')){const k=p.slice(2);c.a[k]=cl(c.a[k]+dv,1,c.semlim?99:30)}
  save();zRender();return}
 if(a==='cadd'){const used=c.cls.map(x=>x.id);const f=D().cls.find(k=>!used.includes(k.id));if(f)c.cls.push({id:f.id,nv:1});save();zRender();return}
 if(a==='cdel'){c.cls.splice(+d.i,1);save();zRender();return}
 if(a==='ds'){const k=d.k,v=+d.v;c.ds[k]=c.ds[k]===v?v-1:v;save();zRender();if(c.ds.s>=3)toast('Estabilizado');if(c.ds.f>=3)toast('O personagem morreu');return}
 if(a==='dsr'){if(R.cur.pv>0){toast('O teste contra a morte é só com 0 PV');return}
  if(c.ds.f>=3||c.ds.s>=3){toast(c.ds.f>=3?'Já são 3 falhas: o personagem morreu':'Já são 3 sucessos: o personagem está estabilizado');return}
  const r=zRnd();let msg='';if(r===20){c.r.pv=1;c.ds.s=0;c.ds.f=0;msg='20 natural: volta com 1 PV!'}else if(r===1){c.ds.f=Math.min(3,c.ds.f+2);msg='1 natural: duas falhas'}else if(r>=10){c.ds.s=Math.min(3,c.ds.s+1);msg='Sucesso'}else{c.ds.f=Math.min(3,c.ds.f+1);msg='Falha'}save();zRender();if(window.fcRoll)fcRoll({t:'Contra a morte',d:[{f:20,v:r}],b:0,tot:r,tone:r===20?'crit':r===1?'fail':'',note:msg});else toast(msg);return}
 if(a==='dcurto'){c.furia=false;Object.keys(c.ru).forEach(k=>{const r=R.res.find(x=>x.k===k);if(r&&r.rec==='curto')c.ru[k]=0;else if(r&&r.um&&c.ru[k]>0)c.ru[k]--});c.pu=0;save();zRender();toast(R.e14?'Descanso curto: recursos de descanso curto e espaços de pacto voltaram. Gaste dados de vida para curar.':'Descanso curto: recursos de descanso curto, 1 uso de Fúria, Canalizar Divindade, Forma Selvagem e Recuperar Fôlego, e os espaços de pacto voltaram. Gaste dados de vida para curar.');return}
 if(a==='dlongo'){const ex=c.exa,dv=c.r.dv;c.furia=false;c.r.pv=null;c.r.tpv=0;
  // 2014 devolve metade dos dados de vida (no mínimo 1); 2024 devolve todos
  c.r.dv=R.e14?Math.max(0,dv-Math.max(1,Math.floor(R.nv/2))):0;
  // recurso próprio marcado como "Não recupera" continua gasto
  const ru={};R.res.forEach(r=>{if(r.rec==='nunca'&&c.ru[r.k])ru[r.k]=c.ru[r.k]});c.ru=ru;
  c.su=[0,0,0,0,0,0,0,0,0];c.pu=0;c.spl={};c.ds={s:0,f:0};if(c.exa)c.exa--;save();zRender();
  toast('Descanso longo: PV, '+(c.r.dv?(dv-c.r.dv)+' dado'+(dv-c.r.dv>1?'s':'')+' de vida':'dados de vida')+', espaços de magia e recursos recuperados'+(ex?'; exaustão −1':''));return}
 if(a==='hpm'||a==='hpr'||a==='hpa'||a==='hpx'){const k=FCHP.act(c,a,t,R.hpL,{rnd:zRnd,con:R.m.con,sys:'dnd'});if(k&&k!=='wait'){save();zRender()}return}
 if(a==='rdv'){if(c.r.dv>=R.nv){toast('Sem dados de vida disponíveis');return}const f=+Object.keys(R.dvs).sort((x,y)=>y-x)[0]||8;const r=zRnd(f),cu=Math.max(0,r+R.m.con);c.r.dv++;c.r.pv=Math.min(R.pvMax,R.cur.pv+cu);save();zRender();if(window.fcRoll)fcRoll({t:'Dado de vida',d:[{f,v:r}],b:R.m.con,tot:cu,sub:r+(R.m.con?(R.m.con>0?' + ':' − ')+Math.abs(R.m.con):'')});return}
 if(a==='slim'){c.semlim=c.semlim?0:1;save();zRender();toast(c.semlim?'Sem limites ligado nesta ficha':'Limites das regras de volta');return}
 if(a==='prof'){const s=c.pk[d.n];const v=+d.v;s.p=s.p===v?0:v;save();zRender();return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const at=AK.includes(w.at)?w.at:'for';const wb=zWB(c,R,w);const b=R.m[at]+(w.p?R.pb:0)+n0(w.o)-R.ex+wb.a;const ex=wDn(w);const mb=R.m[at]+n0(w.dmo)+wb.d;
  const dm=ex?ex+(mb?(mb>0?'+':'')+mb:''):'';if(window.fcAtk){fcAtk({t:w.n||'Ataque',n:1,b,mg:R.crit,cm:'mult',mu:2,all:1,dmg:dm,dt:'Dano'+(w.ty?' ('+w.ty+')':'')});return}toast((w.n||'Ataque')+' '+sg(b));return}
 if(a==='furt'){zDmg('Ataque Furtivo',R.furt);return}
 if(a==='furia'){if(!c.furia){const r=R.res.find(x=>x.k==='furia');if(!r)return;if(R.arm[1]==='Pesada'){toast('Não dá para entrar em Fúria usando armadura Pesada');return}if(r.max<99){if(nn(c.ru.furia)>=r.max){toast('Sem usos de Fúria');return}c.ru.furia=nn(c.ru.furia)+1}c.furia=true}else c.furia=false;save();zRender();toast(c.furia?'Em Fúria! +'+zCalc(c).fd+' no dano'+(R.e14?' corpo a corpo':'')+' com Força':'Fúria encerrada');return}
 if(a==='wdel'){c.wp.splice(+d.i,1);save();zRender();return}
 if(a==='wnew'){c.wp.push({id:zUid(),n:'Novo ataque',dn:'1d6',ty:'',pr:'',at:'for',p:true,o:0});save();zRender();return}
 if(a==='wadd'){const ms=!R.e14;zPk({t:'Armas',items:WPL().map(w=>({k:w[0],n:w[0],c:w[1],r:(w[2]||'—')+' '+w[3]+(ms&&w[5]?' · '+w[5]:''),t:(w[4]?'Propriedades: '+w[4]+'\n':'')+(ms&&w[5]?'Maestria: '+w[5]+'. '+(MST[w[5]]||''):'')})),on:k=>{const w=WPL().find(x=>x[0]===k);if(!w)return;const dist=/distância/.test(w[1]);const fin=/Acuidade/.test(w[4]);c.wp.push({id:zUid(),n:w[0],b:w[0],dn:w[2],ty:w[3],pr:w[4],ms:ms?w[5]||'':'',at:dist||(fin&&R.m.des>R.m.for)?'des':'for',p:true,o:0});save();zPkClose();zRender();toast(w[0]+' adicionada')}});return}
 if(a==='condadd'){zPk({t:'Condições',items:D().cond.map(x=>({n:x.n,t:x.t,dis:c.cond.includes(x.n)?'Já tem':''})),on:k=>{if(k==='Exaustão'){c.exa=Math.min(6,c.exa+1)}else if(!c.cond.includes(k))c.cond.push(k);save();zPkClose();zRender()}});return}
 if(a==='cdl'){e.stopPropagation();c.cond.splice(+d.i,1);save();zRender();return}
 if(a==='cinfo'){if(e.target.closest('[data-zx="cdl"]'))return;const x=byN(D().cond,d.n);if(x)zPk({t:x.n,items:[],form:`<div class="ytx">${zTxt(x.t)}</div>`});return}
 if(a==='ru'){const max=(R.res.find(x=>x.k===d.k)||{}).max||0;const left=max-nn(c.ru[d.k]);const v=+d.v;c.ru[d.k]=v<left?max-v:max-v-1;c.ru[d.k]=cl(c.ru[d.k],0,max);save();zRender();return}
 if(a==='rus'){const max=(R.res.find(x=>x.k===d.k)||{}).max||0;c.ru[d.k]=cl(nn(c.ru[d.k])+(+d.d),0,max);save();zRender();return}
 if(a==='rxadd'){zPk({t:'Recurso próprio',items:[],form:`<div class="g2"><div><label>Nome</label><input id="zrxn" placeholder="Ex.: Flechas, Varinha"></div><div><label>Usos</label><input id="zrxm" type="number" inputmode="numeric" value="3"></div></div><div><label>Recupera no descanso</label><select id="zrxr"><option value="longo">Longo</option><option value="curto">Curto</option><option value="nunca">Não recupera</option></select></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="zrxok">Criar</button></div>`});
  document.getElementById('zrxok').addEventListener('click',()=>{const n=document.getElementById('zrxn').value.trim();if(!n){toast('Dê um nome ao recurso');return}c.rx.push({n,max:nn(document.getElementById('zrxm').value)||1,rec:document.getElementById('zrxr').value});save();zPkClose();zRender()});return}
 if(a==='rxdel'){const i=+d.i,ru={};c.rx.splice(i,1);
  // os recursos que vinham depois mudam de lugar, e os usos gastos vão junto
  Object.keys(c.ru).forEach(k=>{const m=/^x(\d+)$/.exec(k),j=m?+m[1]:-1;if(j!==i)ru[j>i?'x'+(j-1):k]=c.ru[k]});c.ru=ru;save();zRender();return}
 if(a==='su'){const l=+d.l,v=+d.v,max=R.slots[l];const left=max-c.su[l];c.su[l]=v<left?max-v:max-v-1;c.su[l]=cl(c.su[l],0,max);save();zRender();return}
 if(a==='pu'){const max=R.pact.n,v=+d.v,left=max-c.pu;c.pu=cl(v<left?max-v:max-v-1,0,max);save();zRender();return}
 if(a==='prep'){const i=c.prep.indexOf(d.id);if(i<0)c.prep.push(d.id);else c.prep.splice(i,1);save();zRender();return}
 if(a==='spdel'){e.preventDefault();c.sp=c.sp.filter(x=>x!==d.id);c.prep=c.prep.filter(x=>x!==d.id);delete c.spk[d.id];delete c.spl[d.id];save();zRender();return}
 if(a==='cast'){const s=D().SP[d.id];if(!s)return;let lvl;if(d.l==='p'){if(c.pu>=R.pact.n){toast('Sem espaços de pacto');return}c.pu++;lvl=R.pact.lv}else{lvl=+d.l;if(c.su[lvl-1]>=R.slots[lvl-1]){toast('Sem espaços de magia de '+ord(lvl)+' círculo');return}c.su[lvl-1]++}c.spl[s.id]=lvl;save();zRender();zCast(c,R,s,lvl,1);return}
 if(a==='spatk'){const s=D().SP[d.id];if(s)zCast(c,R,s,spNow(c,s));return}
 if(a==='spdm'){const s=D().SP[d.id];if(!s)return;const lv=spNow(c,s),Z=spRoll(c,R,s,lv);zDmg(s.n+(s.lv?' ('+ord(lv)+')':'')+' · dano',Z.dm,spSv(s,Z));return}
 if(a==='spadd'){const mine=R.cast.map(x=>x.id);const cats=['Truques',...[1,2,3,4,5,6,7,8,9].map(l=>ord(l)+' círculo')];
  const all=D().sp.map(s=>{const own=!mine.length||(s.cls.some(k=>mine.includes(k))&&s.lv<=Math.max(1,R.maxSp));
   return {own,k:s.id,n:s.n,c:s.lv?ord(s.lv)+' círculo':'Truques',r:[s.esc,s.rit?'ritual':'',s.con?'concentração':'',own?'':s.cls.map(k=>(CLS(k)||{}).n).filter(Boolean).join(', ')].filter(Boolean).join(' · '),html:spHtml(s),dis:c.sp.includes(s.id)?'Já tem':''}});
  zPk({t:'Adicionar magia',cats,note:mine.length?'Mostrando magias de '+R.cast.map(x=>x.n).join(' e ')+' até o '+ord(Math.max(1,R.maxSp))+' círculo. Busque pelo nome para ver outras.':'',items:all.filter(x=>x.own),all,
   on:(k,b)=>{if(!c.sp.includes(k))c.sp.push(k);save();b.disabled=true;b.textContent='Adicionada';toast('Magia adicionada');const it=all.find(x=>x.k===k);if(it)it.dis='Já tem'}});
  const old=ZPK;old.onClose=()=>zRender();return}
 if(a==='invadd'){c.inv.push({n:'',q:1});save();zRender();return}
 if(a==='invdel'){c.inv.splice(+d.i,1);save();zRender();return}
 if(a==='taladd'){c.tal.push({n:'',t:''});save();zRender();return}
 if(a==='taldel'){c.tal.splice(+d.i,1);save();zRender();return}
 if(a==='featadd'){zPk({t:'Talentos',items:D().feat.map(f=>({k:f.n,n:f.n,c:f.cat,r:[f.rq?'Pré-requisito: '+f.rq:'',f.src||''].filter(Boolean).join(' · '),t:f.t,dis:c.tal.some(x=>x.n===f.n)&&f.n!=='Aumento no Valor de Atributo'?'Já tem':''})),on:k=>{const f=byN(D().feat,k);if(!f)return;c.tal.push({n:f.n,t:(f.rq?'Pré-requisito: '+f.rq+'. ':'')+f.t.replace(/\n/g,' ')});save();zPkClose();zRender();toast(f.n+' adicionado')}});return}
}
document.addEventListener('click',zClick);
// ao fechar o seletor de magias, atualiza a ficha
document.addEventListener('click',e=>{if(SYS!=='dnd'||!zc)return;if(e.target.closest('#ypk [data-zpx]')||e.target.id==='ypk'){setTimeout(()=>{if(!ZPK&&(ZT==='mag'||window.pcWinOn&&pcWinOn()))zRender()},200)}},true);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='dnd')return;if(e.key==='Escape'&&ZPK){zPkClose();zRender();return}if(e.key==='Enter'&&e.target&&e.target.id==='zlq'){e.preventDefault();ZL.q=e.target.value.trim();ZL.c=-1;ZL.s=-1;zRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.zk;if(!p||!zc||SYS!=='dnd')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 zUse(edOf(zc));let v=t.value;if(t.dataset.zn)v=v===''?0:n0(v);zSet(zc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(SYS!=='dnd')return;
 if(t.id==='zsbl'||t.id==='zsbc'){if(t.id==='zsbl')ZSB.lv=t.value;else ZSB.cl=t.value;zRender();return}
 const p=t.dataset&&t.dataset.zk;if(!p||!zc)return;
 zUse(edOf(zc));if(t.type==='checkbox'){zSet(zc,p,t.checked);save();zRender();return}
 if(t.tagName==='SELECT'){zSet(zc,p,t.value);if(p==='raca'){zc.lin='';zc.drac='';zc.rb14=['','']}if(p==='bg'||p==='bgm'){zc.bgb=['','','']}save();zRender();return}
 if(t.dataset.zn){save();zRender()}});
window.dndSum=c=>{c=zFix(c);let R=null;const ed=edOf(c),pe=ZE;try{if(ZDS[ed])R=zCalc(c);else zLoad(ed).catch(()=>{})}catch(e){}zUse(pe);const k=c._c||{};const pvM=R?R.pvMax:k.pvMax||0;
 const pv=c.r.pv==null?pvM:n0(c.r.pv);
 return {sis:'dnd',ed:EDN[ed],n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[pv,pvM,c.r.tpv||0],pm:[0,0,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Perc. passiva',String(R?R.pp:k.pp||10)],['Prof',sg(R?R.pb:k.pb||2)],['Desl',String(R?R.desl:k.desl||9).replace('.',',')+' m'],['Exaustão',String(c.exa||0)]].concat((R?R.cast[0]&&R.cast[0].cd:k.cd)?[['CD magia',String(R?R.cast[0].cd:k.cd)]]:[])}};
window.dndRefresh=()=>{if(zc)zRender()};
window.dndPC={id:'dnd',key:'fc_pcdock_dnd',on:()=>typeof SYS!=='undefined'&&SYS==='dnd'&&!!zc&&!ZL.solo,tabs:()=>ZTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>zc?zBody(k,zc,zCalc(zc)):''};
window.dndHome=dndHome;window.dndBack=dndBack;window.dndSheetOpen=()=>!!zc||ZL.solo;window.dndReset=()=>{zc=null;ZL.solo=false;zPkClose();const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.dndCur=()=>zc;
window.dndView=(cp,keep)=>{zc=zFix(cp);if(!keep)ZT='geral';ZARM='';ZL.solo=false;zRender()};
window.DNDDBG={get c(){return zc},calc:c=>zCalc(c||zc),fix:zFix,load:zLoad,get D(){return ZD},DS:ZDS,L:ZL,use:zUse};
window.dndEd=c=>EDN[edOf(c)];
})();
// ===== D&D 5e (fim) =====
;FCM.ok('dnd');
