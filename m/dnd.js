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
const DRAG24={id:'summon-dragon',n:'Invocar Dragão',lv:5,esc:'Conjuração',rit:false,con:true,cls:['mag'],tc:'Ação',al:'18 m',co:'V, S, M (um objeto com a imagem de um dragão gravada, no valor de 500+ PO)',du:'Concentração, até 1 hora',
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
// a subclasse em uso é a do SRD? (as contas prontas daqui para baixo são as dela); lvS = nível na classe, só quando é
const srdSb=(c,id)=>{const K=CLS(id);return !!K&&sbN(c,id)===K.sub.n};
const lvS=(c,id)=>srdSb(c,id)?lvOf(c,id):0;
// ---------- efeitos que mudam números enquanto duram ----------
// Ligado, o efeito fica em c.ef[k] (l = círculo, o = variante, w = arma, v = valor rolado, m = fui eu que conjurei) e entra em zCalc, zArma e na janela de dano.
// t = o que muda (t14 = texto de 2014); e = só existe nesta versão; eu = só vale para quem conjura; lg = passa do descanso curto; mal = atrapalha quem tem;
// op = variantes [chave, nome]; oq = pergunta da variante; ar = vale para uma arma (função que diz quais servem); uma = acaba depois de usar
const EFX={
 'heroism':{t:'PV temporários no começo de cada turno'},
 'shield-of-faith':{t:'+2 na CA'},
 'mage-armor':{t:'CA 13 + DES sem armadura',lg:1},
 'shield':{t:'+5 na CA até o começo do seu próximo turno',eu:1},
 'barkskin':{t:'CA mínima 17',t14:'CA mínima 16'},
 'bless':{t:'+1d4 nos ataques e nas salvaguardas'},
 'warding-bond':{t:'+1 na CA e nas salvaguardas, e metade de todo dano'},
 'haste':{t:'+2 na CA, dobro do deslocamento e vantagem em salvaguardas de DES'},
 'aid':{t:'+5 PV máximos e atuais, e mais 5 por círculo acima do 2º',lg:1},
 'heroes-feast':{t:'+2d10 PV máximos e atuais, e resistência a veneno',t14:'+2d10 PV máximos e atuais, imune a veneno e vantagem em salvaguardas de SAB',lg:1},
 'divine-favor':{t:'+1d4 radiante nos ataques com arma',eu:1},
 'hunters-mark':{t:'+1d6 nos acertos contra a presa marcada',t14:'+1d6 nos acertos com arma contra a presa marcada',eu:1},
 'hex':{t:'+1d6 necrótico nos acertos contra o alvo amaldiçoado',eu:1,e:'24'},
 'magic-weapon':{t:'bônus mágico no ataque e no dano de uma arma',ar:(y,w)=>!zDesarm(w)},
 'shillelagh':{t:'a Clava ou o Cajado ataca com o atributo de conjuração e um dado maior',eu:1,ar:y=>!!y&&/^(Clava|Cajado)$/.test(y[0])},
 'enlarge-reduce':{t:'Aumentar: +1d4 de dano e vantagem em FOR. Reduzir: −1d4 e desvantagem',op:[['a','Aumentar: +1d4 de dano e vantagem em testes e salvaguardas de FOR'],['r','Reduzir: −1d4 de dano e desvantagem em testes e salvaguardas de FOR']],oq:'Qual dos dois?'},
 'enhance-ability':{t:'vantagem nos testes de um atributo',op:()=>(E14()?AK:AK.filter(k=>k!=='con')).map(k=>[k,AN[k]]),oq:'Vantagem nos testes de qual atributo?'},
 'guidance':{t:'+1d4 nos testes de uma perícia',t14:'+1d4 no próximo teste de atributo',uma:'14',op:()=>E14()?null:SKL.map(s=>[s[0],s[0]]),oq:'Em qual perícia?'},
 'resistance':{t:'+1d4 na próxima salvaguarda',e:'14',uma:'14'},
 'true-strike':{t:'vantagem no próximo ataque',e:'14',uma:'14',eu:1},
 'longstrider':{t:'+3 m de deslocamento'},
 'fly':{t:'voo de 18 m'},
 'invisibility':{t:'Invisível: vantagem nos seus ataques. Acaba depois que você ataca ou conjura'},
 'greater-invisibility':{t:'Invisível: vantagem nos seus ataques'},
 'darkvision':{t:'visão no escuro de 45 m',t14:'visão no escuro de 18 m',lg:1},
 'stoneskin':{t:'resistência a dano contundente, cortante e perfurante',t14:'resistência a dano de concussão, cortante e perfurante não mágico'},
 'protection-from-energy':{t:'resistência a um tipo de dano',op:()=>(E14()?['Ácido','Elétrico','Fogo','Frio','Trovejante']:['Ácido','Elétrico','Gélido','Ígneo','Trovejante']).map(x=>[x,x]),oq:'Resistência a qual dano?'},
 'protection-from-poison':{t:'resistência a dano de veneno'},
 'fire-shield':{t:'resistência a um dano, e quem acerta você corpo a corpo sofre 2d8',eu:1,op:()=>E14()?[['q','Escudo quente: resistência a frio'],['f','Escudo frio: resistência a fogo']]:[['q','Escudo quente: resistência a dano gélido'],['f','Escudo frio: resistência a dano ígneo']],oq:'Quente ou frio?'},
 'death-ward':{t:'na primeira vez que cair a 0 PV, fica com 1',lg:1},
 'beacon-of-hope':{t:'vantagem em salvaguardas de SAB e contra a morte'},
 'holy-aura':{t:'vantagem em todas as salvaguardas'},
 'foresight':{t:'vantagem em ataques, testes e salvaguardas',lg:1},
 'bane':{t:'−1d4 nos ataques e nas salvaguardas',mal:1},
 'slow':{t:'−2 na CA e nas salvaguardas de DES, e metade do deslocamento',mal:1}};
// bônus de Arma Mágica pelo círculo do espaço
const zMagW=l=>l>=6?3:l>=(E14()?4:3)?2:1;
const efT=k=>{const x=EFX[k];return x?E14()&&x.t14||x.t:''};
const efN=k=>ZD&&ZD.SP[k]?ZD.SP[k].n:k;
const efOp=k=>{const o=EFX[k]&&EFX[k].op;return typeof o==='function'?o():o||null};
// ---------- magias que a classe, a subclasse ou a raça deixam sempre preparadas ----------
// As da subclasse saem do texto da própria característica ("Nível 3: Auxílio, Bênção"); as da classe e da raça ficam aqui: [nível, 'ids'].
const GSC={'24':{dru:[[1,'speak-with-animals']],pal:[[2,'divine-smite'],[5,'find-steed']],pat:[[1,'hunters-mark']],bru:[[9,'contact-other-plane']],brd:[[20,'power-word-heal power-word-kill']]},'14':{}};
const GSR={'24':{'elfo.drow':[[1,'dancing-lights'],[3,'faerie-fire'],[5,'darkness']],'elfo.alto':[[1,'prestidigitation'],[3,'detect-magic'],[5,'misty-step']],'elfo.silv':[[1,'druidcraft'],[3,'longstrider'],[5,'pass-without-trace']],
  'gno.bosq':[[1,'minor-illusion speak-with-animals']],'gno.roch':[[1,'mending prestidigitation']],'tief':[[1,'thaumaturgy']],'tief.abi':[[1,'poison-spray'],[3,'ray-of-sickness'],[5,'hold-person']],
  'tief.cto':[[1,'chill-touch'],[3,'false-life'],[5,'ray-of-enfeeblement']],'tief.inf':[[1,'fire-bolt'],[3,'hellish-rebuke'],[5,'darkness']]},
 '14':{'tief':[[1,'thaumaturgy'],[3,'hellish-rebuke'],[5,'darkness']]}};
// lê as magias de uma característica: {'': [[nível, [ids]]]} ou, no Círculo da Terra, uma lista para cada terra
const zGsLer=(X,t)=>{const L=X._nm||(X._nm=X.sp.map(s=>[' '+norm(s.n)+' ',s.id]).sort((a,b)=>b[0].length-a[0].length));
 const acha=s=>s.split(',').flatMap(p=>{let q=' '+norm(p)+' ';const o=[];L.forEach(([n,id])=>{if(q.includes(n)){o.push(id);q=q.split(n).join(' | ')}});return o});
 const G={};let g='';
 String(t).split('\n').forEach(l=>{let m;
  if((m=/^■\s*(?:Terra\s+)?(.+)$/.exec(l))){g=norm(m[1]);return}
  if((m=/^•\s*N[ií]vel\s+(\d+)[^:]*:\s*(.+)$/i.exec(l))){(G[g]=G[g]||[]).push([+m[1],acha(m[2])]);return}
  if((m=/^•\s*([^:]+):\s*([^;]+;.+)$/.exec(l))){G[norm(m[1])]=m[2].split(';').map((s,i)=>[3+2*i,acha(s)]);return}
  const re=/(\d+)º[^:.]*:\s*([^.]+)/g;while((m=re.exec(l)))(G[g]=G[g]||[]).push([+m[1],acha(m[2])])});
 return G};
// gs = sempre preparadas; xl = entram na lista da classe (Magias Expandidas do bruxo de 2014)
const zGsSub=S=>{if(S.gs)return S;S.gs={};S.xl=[];(S.ft||[]).forEach(f=>{if(!/^Magias /i.test(f.n))return;const G=zGsLer(ZD,f.t);if(/expandid/i.test(f.n))S.xl=Object.values(G).flat().flatMap(x=>x[1]);else S.gs=G});return S};
// ---------- invocações do bruxo que conjuram à vontade, sem gastar espaço: nome -> magia ----------
const INVM={'Armadura de Sombras':'mage-armor','Fala Bestial':'speak-with-animals','Visão Mística':'detect-magic','Vigor Abissal':'false-life','Vigor Ínfero':'false-life','Máscara de Muitas Faces':'disguise-self','Máscara das Muitas Faces':'disguise-self',
 'Visões Nebulosas':'silent-image','Passo Ascendente':'levitate','Salto Transcendental':'jump','Salto Sobrenatural':'jump','Sussurros do Túmulo':'speak-with-dead','Lamento das Sepulturas':'speak-with-dead','Mestre de Formas Infinitas':'alter-self','Mestre das Infindáveis Formas':'alter-self',
 'Visões de Reinos Distantes':'arcane-eye','Uno com as Sombras':'invisibility','Pacto da Corrente':'find-familiar'};
// invocações que conjuram uma vez por descanso longo: as de 2014 gastam um espaço de bruxo; Presente das Profundezas (2024) não gasta
const INVU={'Ladrão dos Cinco Destinos':'bane','Atolar a Mente':'slow','Sinal de Mau Agouro':'bestow-curse','Sussurros Sedutores':'compulsion','Palavra Terrível':'confusion','Escultor de Carne':'polymorph','Lacaios do Caos':'conjure-elemental','Presente das Profundezas':'water-breathing'};
// ---------- ficha ----------
const zNovo=ed=>Object.assign({id:zUid(),sis:'dnd',v:1,nome:'',jogador:'',campanha:'',raca:'hum',lin:'',cls:[{id:'gue',nv:1}],bg:'Acólito',bgm:'111',bgb:['','',''],a:{for:10,des:10,con:10,int:10,sab:10,car:10},fxv:1},ed==='14'?{ed:'2014',v:2}:{});
const zFix=c=>{c.sis='dnd';if(window.fcAtq)fcAtq.load(c);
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
 if(!Array.isArray(c.tal))c.tal=[];if(!Array.isArray(c.inv2))c.inv2=[];c.inv2=c.inv2.filter(x=>typeof x==='string');
 // ef = efeitos ligados; op = escolhas que mudam contas; px = o que soma no próximo ataque; conc = concentração {id, l}; sx = espaços de magia criados; r.dvg = dados de vida gastos por tipo; inv2 = invocações e metamagias conhecidas
 [[c,'ef'],[c,'op'],[c,'px'],[c.r,'dvg']].forEach(([o,k])=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});
 Object.keys(c.ef).forEach(k=>{if(!c.ef[k]||typeof c.ef[k]!=='object')delete c.ef[k]});['dom','ass'].forEach(k=>{if(c.op[k]&&!Array.isArray(c.op[k]))delete c.op[k]});
 if(!Array.isArray(c.sx))c.sx=[];c.sx=c.sx.slice(0,9).map(nn);while(c.sx.length<9)c.sx.push(0);if(!c.conc||typeof c.conc!=='object'||!c.conc.id)c.conc=null;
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
 R.auto=[];const hasF=n=>c.tal.some(t=>(t.n||'')===n),nv=id=>lvOf(c,id),ns=id=>lvS(c,id);
 // características que somam sozinhas (Campeão Primitivo, Corpo e Mente, Aura de Proteção, salvaguardas extras, Errante, estilos de luta)
 const mx=e14?24:25,cap=(ks,nm)=>{ks.forEach(k=>{R.a[k]=Math.max(R.a[k],c.semlim?R.a[k]+4:Math.min(mx,R.a[k]+4))});R.auto.push(nm+': +4 em '+ks.map(k=>AB[k]).join(' e ')+' (máx. '+mx+')')};
 if(nv('bar')>=20)cap(['for','con'],'Campeão Primitivo');if(!e14&&nv('mon')>=20)cap(['des','sab'],'Corpo e Mente');
 R.m={};AK.forEach(k=>R.m[k]=md(R.a[k]));const M=R.m;
 const C0=CLS(c.cls[0].id);R.ex=e14?0:2*c.exa;const LN=S&&S.ln&&S.ln.op.find(o=>o.id===c.lin)||null;R.ln=LN;
 const A=(window.fcAtq&&fcAtq.row('dnd',c.arm))||ARM.find(x=>x[0]===c.arm)||ARM[0],HS=window.fcAtq?fcAtq.sh(c,'dnd'):null;R.hs=HS;const noArm=A[0]==='Sem armadura';R.arm=A;R.forOk=!(A[4]&&R.a.for<A[4]);
 // escolhas de classe, raça e talento que mudam números (caixa "Escolhas" na aba Habilid.)
 R.ops=zOps(c,R,S,B);const op=k=>{const o=R.ops.find(x=>x.k===k);return o?o.v:''};
 // efeitos ligados e condições. R.vt[tipo] = {v: de onde vem a vantagem, d: a desvantagem}; R.dd[tipo] = dados a mais [sinal, faces, nome, efeito que acaba ao usar]
 const on=k=>c.ef[k]||null,cn=n=>c.cond.includes(n);R.vt={};R.dd={atk:[],sv:[],at:[]};R.lb=[];
 const vt=(q,ks,src)=>ks.split(' ').forEach(k=>{const t=R.vt[k]=R.vt[k]||{v:[],d:[]};if(!t[q].includes(src))t[q].push(src)});
 R.inv=cn('Invisível')||!!on('invisibility')||!!on('greater-invisibility')||(e14&&!!on('defsup'));
 if(R.inv)vt('v',e14?'atk':'atk ini','Invisível');
 ['Amedrontado','Envenenado'].filter(cn).forEach(n=>vt('d','at atk',n));['Caído','Cego'].filter(cn).forEach(n=>vt('d','atk',n));if(cn('Contido'))vt('d','atk sv:des','Contido');
 R.falha=['Atordoado','Inconsciente','Paralisado','Petrificado'].find(cn)||'';if(!e14&&(R.falha||cn('Incapacitado')))vt('d','ini',R.falha||'Incapacitado');
 if(e14){if(c.exa>=1)vt('d','at','Exaustão');if(c.exa>=3)vt('d','atk sv morte','Exaustão')}
 if(c.furia&&nv('bar'))vt('v','at:for sv:for','Fúria');
 if(nv('bar')>=2&&!R.falha&&!cn('Incapacitado')&&!(e14&&(cn('Cego')||cn('Surdo'))))vt('v','sv:des','Sentido de Perigo');
 if(nv('bar')>=7)vt('v','ini',e14?'Instinto Selvagem':'Instintos Primitivos');
 if(on('impr'))vt('v',e14?'atk:for:cac':'atk:for',e14?'Ataque Descuidado':'Ataque Imprudente');
 if(!e14&&ns('gue')>=3)vt('v','ini sk:Atletismo','Atleta Extraordinário');if(!e14&&ns('gue')>=18)vt('v','morte','Sobrevivente');
 if(!e14&&c.raca==='gno')vt('v','sv:int sv:sab sv:car','Astúcia de Gnomo');
 if(A[5])vt('d','sk:Furtividade',A[0]);
 if(on('haste'))vt('v','sv:des',efN('haste'));if(on('foresight'))vt('v','at sv atk morte',efN('foresight'));if(on('holy-aura'))vt('v','sv morte',efN('holy-aura'));if(on('beacon-of-hope'))vt('v','sv:sab morte',efN('beacon-of-hope'));
 if(e14&&on('heroes-feast'))vt('v','sv:sab',efN('heroes-feast'));if(on('fgrande'))vt('v','at:for','Forma Grande');if(on('inata'))vt('v','mg:fei','Feitiçaria Inata');
 const er=on('enlarge-reduce'),ea=on('enhance-ability');if(er)vt(er.o==='r'?'d':'v','at:for sv:for',er.o==='r'?'Reduzir':'Aumentar');if(ea&&AK.includes(ea.o))vt('v','at:'+ea.o,efN('enhance-ability'));
 if(on('bless')){R.dd.atk.push([1,4,efN('bless')]);R.dd.sv.push([1,4,efN('bless')])}if(on('bane')){R.dd.atk.push([-1,4,efN('bane')]);R.dd.sv.push([-1,4,efN('bane')])}
 if(e14&&on('resistance'))R.dd.sv.push([1,4,efN('resistance'),'resistance']);if(e14&&on('true-strike'))vt('v','atk',efN('true-strike'));
 const gd=on('guidance');if(gd&&e14)R.dd.at.push([1,4,efN('guidance'),'guidance']);
 // vantagens que dependem da situação: a ficha só lembra
 if(c.raca==='anao')R.lb.push('Resiliência Anã: vantagem em salvaguardas contra veneno');if(/^(elfo|mel)$/.test(c.raca))R.lb.push('Ancestralidade Feérica: vantagem em salvaguardas contra ficar Enfeitiçado');if(c.raca==='half')R.lb.push('Corajoso: vantagem em salvaguardas contra ficar Amedrontado');
 if(e14&&c.raca==='gno')R.lb.push('Esperteza Gnômica: vantagem em salvaguardas de INT, SAB e CAR contra magia');
 const sv=C0?C0.sv.slice():[];if(nv('mon')>=14){AK.forEach(k=>{if(!sv.includes(k))sv.push(k)});R.auto.push((e14?'Alma de Diamante':'Sobrevivente Disciplinado')+': proficiência em todas as salvaguardas')}
 if(nv('lad')>=15){(e14?['sab']:['sab','car']).forEach(k=>{if(!sv.includes(k))sv.push(k)});R.auto.push(e14?'Mente Escorregadia: proficiência em salvaguardas de SAB':'Mente Escorregadia: proficiência em salvaguardas de SAB e CAR')}
 R.aura=nv('pal')>=6?Math.max(1,M.car):0;if(R.aura)R.auto.push('Aura de Proteção: '+sg(R.aura)+' em todas as salvaguardas');
 const vp=on('warding-bond')?1:0;
 R.sv={};AK.forEach(k=>{const p=sv.includes(k)||!!c.svx[k];R.sv[k]={p,st:sv.includes(k),b:M[k]+(p?R.pb:0)+R.aura+vp-(k==='des'&&on('slow')?2:0)-R.ex}});
 // metade da proficiência nos testes em que ela não entra: Bardo 2 (para baixo) e, em 2014, Campeão 7 em FOR, DES e CON (para cima). Vale a maior.
 const jack=nv('brd')>=2,atl=e14&&ns('gue')>=7,mp=k=>Math.max(jack?Math.floor(R.pb/2):0,atl&&/^(for|des|con)$/.test(k)?Math.ceil(R.pb/2):0);
 if(jack)R.auto.push((e14?'Versatilidade':'Pau pra Toda Obra')+': '+sg(Math.floor(R.pb/2))+(e14?' nos testes de atributo sem proficiência':' nas perícias sem proficiência'));if(atl)R.auto.push('Atleta Extraordinário: '+sg(Math.ceil(R.pb/2))+' nos testes de FOR, DES e CON sem proficiência');
 // teste de atributo puro: em 2014 a metade da proficiência entra; em 2024, só em perícia
 R.at={};AK.forEach(k=>{R.at[k]=M[k]+(e14?mp(k):0)-R.ex});
 // perícias que já vêm do antecedente, da raça ou de uma invocação
 R.psk={};const psk=(n,src)=>{const k=n==='Adestrar Animais'?'Lidar com Animais':n;if(SKL.some(s=>s[0]===k))(R.psk[k]=R.psk[k]||[]).push(src)};
 if(B)(B.per||[]).forEach(n=>psk(n,B.n));if(e14&&c.raca==='elfo')psk('Percepção','Alto Elfo');if(e14&&c.raca==='morc')psk('Intimidação','Meio-Orc');if(op('sagu'))psk(op('sagu'),'Elfo');
 if(e14&&nv('bru')>=2&&c.inv2.includes('Influência Enganadora'))['Enganação','Persuasão'].forEach(n=>psk(n,'Influência Enganadora'));
 // Taumaturgo e Xamã (2024): SAB (no mínimo +1) em duas perícias de INT
 const sx={},sab1=Math.max(1,M.sab);if(op('cle1')==='tau')['Arcanismo','Religião'].forEach(n=>sx[n]=(sx[n]||0)+sab1);if(op('dru1')==='xam')['Arcanismo','Natureza'].forEach(n=>sx[n]=(sx[n]||0)+sab1);
 if(op('cle1')==='tau')R.auto.push('Taumaturgo: '+sg(sab1)+' em Arcanismo e Religião');if(op('dru1')==='xam')R.auto.push('Xamã: '+sg(sab1)+' em Arcanismo e Natureza');
 R.sk={};SKL.forEach(([n,a])=>{const s=c.pk[n],p=Math.max(s.p,R.psk[n]?1:0);R.sk[n]={a,p,fx:R.psk[n]&&s.p<2?R.psk[n]:null,b:M[a]+(p===2?2*R.pb:p===1?R.pb:mp(a))+s.o+(sx[n]||0)-R.ex}});
 if(gd&&!e14&&R.sk[gd.o])R.sk[gd.o].dd=[1,4,efN('guidance')];
 // PV
 let pv=0;R.dvs={};
 c.cls.forEach(x=>{const K=CLS(x.id);if(K)R.dvs[K.dv]=(R.dvs[K.dv]||0)+x.nv});
 R.hpL=hpL(c);R.hp=FCHP.calc(c,R.hpL);pv=R.hp.tot+M.con*R.hpL.length;
 if(c.raca==='anao')pv+=R.nv;
 R.drc=nv('fei')>=(e14?1:3)&&/drac[oô]nic/i.test(sbN(c,'fei'));if(R.drc)pv+=nv('fei');
 R.pvE=(on('aid')?5*Math.max(1,nn(on('aid').l)-1):0)+(on('heroes-feast')?nn(on('heroes-feast').v):0);
 R.pvMax=Math.max(1,pv+c.x.pv+R.pvE);if(e14&&c.exa>=4)R.pvMax=Math.max(1,Math.floor(R.pvMax/2));
 R.cur={pv:c.r.pv==null?R.pvMax:cl(n0(c.r.pv),0,R.pvMax)};
 R.dvTot=R.nv;
 // dados de vida gastos por tipo (c.r.dvg); o total (c.r.dv) manda, e o que faltar sai dos maiores
 {const F=Object.keys(R.dvs).map(Number).sort((x,y)=>y-x),q=Math.min(c.r.dv,R.nv);R.dvu={};let s=0;F.forEach(f=>{const u=Math.min(R.dvs[f],nn(c.r.dvg[f]),q-s);R.dvu[f]=u;s+=u});F.forEach(f=>{const u=Math.min(R.dvs[f]-R.dvu[f],q-s);R.dvu[f]+=u;s+=u})}
 // CA: a ficha usa a melhor base e soma o resto
 let ca,cb;const base=(v,n)=>{if(ca==null||v>ca){ca=v;cb=n}};
 if(noArm){base(10+M.des,'10 + DES');if(nv('bar'))base(10+M.des+M.con,'10 + DES + CON');if(nv('mon')&&!c.esc)base(10+M.des+M.sab,'10 + DES + SAB');if(R.drc)base(e14?13+M.des:10+M.des+M.car,e14?'13 + DES':'10 + DES + CAR');if(on('mage-armor'))base(13+M.des,efN('mage-armor')+' 13 + DES')}
 else base(A[2]+(A[3]===99?M.des:A[3]?Math.min(A[3],M.des):0),A[0]+(A[3]?' com DES':''));
 R.cat=[[cb,ca]];const mais=(v,n)=>{if(v){ca+=v;R.cat.push([n,v])}};
 if(!noArm&&(hasF('Defensivo')||hasF('Defesa'))){mais(1,'Estilo Defensivo');R.auto.push('Estilo Defensivo: +1 na CA com armadura')}
 mais(c.esc?(HS?n0(HS.def):2):0,HS?HS.n:'Escudo');mais(on('shield-of-faith')?2:0,efN('shield-of-faith'));mais(on('haste')?2:0,efN('haste'));mais(on('shield')?5:0,efN('shield'));mais(vp,efN('warding-bond'));mais(on('slow')?-2:0,efN('slow'));mais(c.x.ca,'Outros bônus');
 const pc=e14?16:17;if(on('barkskin')&&ca<pc){ca=pc;R.cat=[[efN('barkskin'),pc]]}
 R.ca=ca;
 R.alerta=(B&&B.ft&&/^Alerta/.test(B.ft))||c.tal.some(t=>/^Alerta\b/.test(t.n||''));
 // 2024: Alerta soma a proficiência; 2014: Alerta soma 5, e a iniciativa é um teste de DES (soma a metade da proficiência do bardo ou do Campeão)
 R.ini=M.des+c.x.ini+(R.alerta?(e14?5:R.pb):0)+(e14?mp('des'):0)-R.ex;
 let ds=LN&&LN.desl?LN.desl:S?S.desl:9;if(nv('mon')>=2&&noArm&&!c.esc){const K=CLS('mon');ds+=K&&K.lv[nv('mon')-1].um||0}
 if(nv('bar')>=5&&A[1]!=='Pesada')ds+=3;
 if(!e14&&nv('pat')>=6&&A[1]!=='Pesada'){ds+=3;R.auto.push('Errante: +3 m de deslocamento, escalada e natação')}
 if(on('longstrider'))ds+=3;if(on('fgrande'))ds+=3;
 // sem a Força mínima da armadura: −3 m (o anão de 2014 não perde)
 R.peso=!R.forOk&&!(e14&&c.raca==='anao');if(R.peso)ds-=3;
 ds+=c.x.desl;if(on('haste'))ds*=2;if(on('slow'))ds/=2;
 if(e14){if(c.exa>=5)ds=0;else if(c.exa>=2)ds=ds/2}else{ds=ds-1.5*c.exa;if(c.exa>=6)ds=0}
 if(['Agarrado','Contido','Inconsciente','Paralisado','Petrificado'].some(cn)||(e14&&cn('Atordoado')))ds=0;
 R.desl=Math.max(0,ds);R.voo=on('fly')?18:on('asas')?(e14?R.desl:18):on('voodrac')?R.desl:0;
 // Percepção passiva: 10 + bônus, ±5 com vantagem ou desvantagem conhecida
 {const V=zVt(R,['at','at:sab','sk:Percepção']),m=zVm(V);R.pp=10+R.sk['Percepção'].b+R.ex+(m==='v'?5:m==='d'?-5:0)}
 R.vis=Math.max(LN&&LN.vis?LN.vis:S?S.vis||0:0,on('darkvision')?(e14?18:45):0);
 // magia
 R.cast=[];let fullL=0,halfL=0,cnt=0,solo=null;
 // em 2014, paladino e patrulheiro só conjuram a partir do 2º nível
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K||!K.cast||(e14&&K.cast.k==='half'&&x.nv<2))return;const L=K.lv[x.nv-1]||{};
  const ab=K.cast.ab;
  // 2014: quem prepara (clérigo, druida, mago, paladino) prepara modificador + nível (metade do nível no paladino); os outros têm magias conhecidas
  const pr=e14&&K.cast.prep?Math.max(1,M[ab]+(K.cast.k==='half'?Math.floor(x.nv/2):x.nv)):L.pr||0;
  // mx = maior círculo que esta classe conjura sozinha (com a Arcana Mística do bruxo)
  let mx=0;(L.sl||[]).forEach((v,i)=>{if(v)mx=i+1});if(L.arc&&L.arc.length)mx=Math.max(mx,...L.arc);
  R.cast.push({id:K.id,n:K.n,ab,k:K.cast.k,prep:K.cast.prep,cd:8+R.pb+M[ab]+c.x.cd+(K.id==='fei'&&on('inata')?1:0),at:R.pb+M[ab]+c.x.atq-R.ex,ct:(L.ct||0)+(K.id==='cle'&&op('cle1')==='tau'||K.id==='dru'&&(op('dru1')==='xam'||e14&&ns('dru')>=2)?1:0),pr,nv:x.nv,mx});
  if(K.cast.k==='full'){fullL+=x.nv;cnt++;solo=L}else if(K.cast.k==='half'){halfL+=x.nv;cnt++;solo=L}});
 // multiclasse: soma os níveis de paladino e patrulheiro antes de dividir por 2 (2014 arredonda para baixo; 2024, para cima)
 fullL+=e14?Math.floor(halfL/2):Math.ceil(halfL/2);
 if(cnt===1&&solo)R.slots=(solo.sl||[]).slice();else if(cnt>1&&fullL>0){const t=FULL[fullL-1]||[];R.slots=[0,1,2,3,4,5,6,7,8].map(i=>t[i]||0)}else R.slots=[0,0,0,0,0,0,0,0,0];
 // espaços criados com pontos de feitiçaria ou Forma Selvagem: somem no descanso longo
 while(R.slots.length<9)R.slots.push(0);R.slb=R.slots.slice();c.sx.forEach((v,i)=>{R.slots[i]+=v});
 const bru=nv('bru');R.arc=[];if(bru){const L=CLS('bru').lv[bru-1];let lv=0,n=0;(L.sl||[]).forEach((v,i)=>{if(v){lv=i+1;n=v}});R.pact={lv,n};R.arc=(L.arc||[]).slice()}
 R.maxSp=0;R.slots.forEach((v,i)=>{if(v)R.maxSp=i+1});if(R.pact&&R.pact.lv>R.maxSp)R.maxSp=R.pact.lv;
 // recursos de classe
 R.res=[];zRecs(c,R,S,op);
 zGranted(c,R,S,B,op);
 R.ms=0;const L=id=>{const n=nv(id);return n?CLS(id).lv[n-1]:null};if(!e14)['bar','gue','pal','pat','lad'].forEach(id=>{const y=L(id);if(y)R.ms=Math.max(R.ms,y.ms||(id==='lad'||id==='pal'||id==='pat'?2:0))});
 c.rx.forEach((r,i)=>R.res.push({k:'x'+i,n:r.n||'Recurso',max:nn(r.max),rec:r.rec||'longo',own:i}));
 // Campeão: crítico em 19 ou 20 no 3º nível e em 18 a 20 no 15º
 R.crit=nv('gue')>=3&&/campe[aã]o/i.test(sbN(c,'gue'))?(nv('gue')>=15?18:19):20;
 R.arq=hasF('Arquearia');if(R.arq)R.auto.push('Arquearia: +2 nos ataques à distância');
 // estilos que entram na conta de cada arma (zArma) e dado de Artes Marciais, que só vale sem armadura e sem escudo
 R.est={due:hasF('Duelismo'),gwf:hasF('Combate com Armas Grandes'),dua:hasF('Combate com Duas Armas')};
 R.ma=nv('mon')&&noArm&&!c.esc?L('mon').ma:'';
 R.sav=!e14&&(hasF('Atacante Selvagem')||!!(B&&/^Atacante Selvagem/.test(B.ft||'')));
 R.fd=c.furia&&nv('bar')?(CLS('bar').lv[nv('bar')-1].rd||0):0;
 R.px=zExtras(c,R,op);
 zResist(c,R,S,op);
 // efeitos de classe que ligam e desligam
 R.tg=zLigaveis(c,R,op);
 R.xpNext=R.nv<20?XP[R.nv]:null;
 c._c={pvMax:R.pvMax,ca:R.ca,ini:R.ini,pp:R.pp,pb:R.pb,desl:R.desl,rn:S?S.n+(LN?' ('+LN.n.replace(/ \(.*$/,'')+')':''):'',cn:c.cls.map(x=>{const K=CLS(x.id);return K?K.n+' '+x.nv:''}).join(' / '),nv:R.nv,cd:R.cast[0]?R.cast[0].cd:0};
 return R}
// tipos de dano de cada versão; TDB = os três físicos
const TDN=()=>E14()?['Ácido','Concussão','Cortante','Elétrico','Energia','Fogo','Frio','Necrótico','Perfurante','Psíquico','Radiante','Trovejante','Veneno']:['Ácido','Contundente','Cortante','Elétrico','Energético','Gélido','Ígneo','Necrótico','Perfurante','Psíquico','Radiante','Trovejante','Venenoso'];
const TDB=()=>E14()?['Concussão','Cortante','Perfurante']:['Contundente','Cortante','Perfurante'];
const inPhb=/^Iniciado em Magia/;
// ---------- escolhas que mudam os números ----------
// Cada uma: {k, lb = pergunta, opts, v = o que vale agora, dica, def = a ficha já escolhe sozinha}. Ficam em c.op[k].
function zOps(c,R,S,B){const e14=R.e14,M=R.m,nv=id=>lvOf(c,id),ns=id=>lvS(c,id),O=[];
 const add=(k,lb,opts,dica,def)=>O.push({k,lb,opts,v:opts.some(o=>o[0]===c.op[k])?c.op[k]:def||'',dica:dica||'',def:!!def});
 const mental=()=>['int','sab','car'].map(k=>[k,AN[k]+' ('+sg(M[k])+')']),melhor=['int','sab','car'].sort((a,b)=>M[b]-M[a])[0];
 if(!e14){
  if(c.raca==='elfo')add('sagu','Sentidos Aguçados (Elfo)',['Intuição','Percepção','Sobrevivência'].map(n=>[n,n]),'A perícia escolhida já entra marcada.');
  if(c.lin&&/^(elfo|gno|tief)$/.test(c.raca))add('linab','Atributo das magias da linhagem',mental(),'',melhor);
  if(R.inic=(B&&inPhb.test(B.ft||'')?B.ft:'')||(c.tal.find(t=>inPhb.test(t.n||''))||{}).n||''){add('inab','Atributo de Iniciado em Magia',mental(),'',melhor);
   const L=c.sp.map(id=>ZD.SP[id]).filter(s=>s&&s.lv===1);add('inic','Magia de 1º círculo de Iniciado em Magia',L.map(s=>[s.id,s.n]),L.length?'Fica sempre preparada e sai uma vez por descanso longo sem gastar espaço. Nos truques do talento, escolha “Conjura como: Iniciado em Magia” na carta.':'Adicione a magia na aba Magias e volte aqui para marcar.')}
  if(nv('cle'))add('cle1','Ordem Divina (Clérigo)',[['pro','Protetor'],['tau','Taumaturgo']],'Taumaturgo: um truque a mais e o bônus de SAB em Arcanismo e Religião. Protetor: armas Marciais e armadura Pesada.');
  if(nv('dru'))add('dru1','Ordem Primal (Druida)',[['pro','Protetor'],['xam','Xamã']],'Xamã: um truque a mais e o bônus de SAB em Arcanismo e Natureza. Protetor: armas Marciais e armadura Média.');
  if(nv('cle')>=7)add('cle7','Golpes Abençoados (Clérigo)',[['gol','Golpe Divino'],['con','Conjuração Potente']],'Golpe Divino: '+(nv('cle')>=14?'2d8':'1d8')+' a mais uma vez por turno, com arma. Conjuração Potente: SAB no dano dos truques de Clérigo.');
  if(nv('dru')>=7)add('dru7','Fúria Elemental (Druida)',[['con','Conjuração Potente'],['gol','Golpe Primal']],'Golpe Primal: '+(nv('dru')>=15?'2d8':'1d8')+' a mais uma vez por turno, com arma ou na forma de Fera. Conjuração Potente: SAB no dano dos truques de Druida.');
  if(c.inv2.includes('Explosão Agonizante')&&nv('bru')>=2){const L=c.sp.map(id=>ZD.SP[id]).filter(s=>s&&!s.lv&&s.dmc&&s.cls.includes('bru'));if(L.length)add('agon','Explosão Agonizante: qual truque?',L.map(s=>[s.id,s.n]),'',L.some(s=>s.id==='eldritch-blast')?'eldritch-blast':L[0].id)}}
 if(ns('dru')>=3){const G=zGsSub(CLS('dru').sub).gs,N={arida:'Árida',polar:'Polar',temperada:'Temperada',tropical:'Tropical',artico:'Ártico',costa:'Costa',deserto:'Deserto',floresta:'Floresta',pradaria:'Pradaria',montanha:'Montanha',pantano:'Pântano'};
  add('terra','Terra do Círculo (Druida)',Object.keys(G).filter(Boolean).map(k=>[k,N[k]||k]),(e14?'As magias dessa terra ficam sempre preparadas.':'As magias dessa terra ficam sempre preparadas. Pode trocar a cada descanso longo.'))}
 if(ns('pat')>=3)add('caca','Presa do Caçador',e14?[['col','Matador de Colossos'],['gig','Matador de Gigantes'],['hor','Destruidor de Hordas']]:[['col','Assassino de Colossos'],['hor','Destruidor de Hordas']],(e14?'Matador':'Assassino')+' de Colossos: 1d8 a mais uma vez por turno, contra quem já perdeu PV.');
 if(ns('fei')>=6)add('elem',e14?'Ancestral Dracônico (Feiticeiro)':'Afinidade Elemental (Feiticeiro)',e14?[['Ácido','Negro ou Cobre: ácido'],['Elétrico','Azul ou Bronze: elétrico'],['Fogo','Latão, Ouro ou Vermelho: fogo'],['Frio','Prata ou Branco: frio'],['Veneno','Verde: veneno']]:['Ácido','Elétrico','Gélido','Ígneo','Venenoso'].map(x=>[x,x]),'Soma o CAR ('+sg(M.car)+') no dano das magias desse tipo'+(e14?'.':' e dá resistência a ele.'));
 if(ns('bru')>=10)add('resi',e14?'Resiliência Abissal (Bruxo)':'Resistência Ínfera (Bruxo)',TDN().filter(x=>e14||x!=='Energético').map(x=>[x,x]),'Resistência a esse dano. Pode trocar a cada descanso curto ou longo.');
 return O}
// ---------- recursos com uso contado ----------
// rec = descanso em que volta; um = 1 uso volta no descanso curto; max 99 = sem limite. O que o botão Usar faz está em zUsos.
function zRecs(c,R,S,op){const e14=R.e14,M=R.m,nv=id=>lvOf(c,id),ns=id=>lvS(c,id),add=(k,n,max,rec,o)=>R.res.push(Object.assign({k,n,max,rec},o||{}));
 const L=id=>{const n=nv(id);return n?CLS(id).lv[n-1]:null},cd=k=>8+R.pb+M[k],meta=id=>Math.ceil(nv(id)/2);let x;
 if((x=L('bar'))){add('furia','Fúria',x.rg,'longo',{um:e14?0:1,sub:'+'+x.rd+' de dano'});
  if(!e14&&ns('bar')>=14)add('pint','Presença Intimidante',1,'longo',{sub:'salvaguarda de SAB CD '+cd('for')});
  if(!e14&&nv('bar')>=15)add('fpers','Fúria Persistente',1,'longo',{sub:'ao rolar Iniciativa, recupera todas as Fúrias'})}
 if((x=L('brd')))add('insp','Inspiração de Bardo',Math.max(1,M.car),nv('brd')>=5?'curto':'longo',{sub:'d'+x.bd});
 if((x=L('cle'))){if(x.cd)add('canal','Canalizar Divindade',x.cd,e14?'curto':'longo',{um:e14?0:1});
  if(nv('cle')>=10)add('interv','Intervenção Divina',1,'longo',{sub:e14?(c.iv7>0&&c.ru.interv?'a sua divindade atendeu: volta em '+c.iv7+' dia'+(c.iv7>1?'s':''):nv('cle')>=20?'dá certo sem rolar':'dá certo com '+nv('cle')+' ou menos no d100'):'conjura uma magia de Clérigo de até 5º círculo sem gastar espaço'})}
 if((x=L('dru'))){
  if(e14){if(nv('dru')>=2)add('forma','Forma Selvagem',nv('dru')>=20?99:2,'curto',{sub:x.wsc?'besta de ND até '+x.wsc:''})}
  else if(x.ws)add('forma','Forma Selvagem',x.ws,'longo',{um:1,sub:nv('dru')+' PV temporários ao se transformar'});
  if(ns('dru')>=(e14?2:6))add('recn','Recuperação Natural',1,'longo',{sub:'no descanso curto, recupera até '+meta('dru')+' círculo'+(meta('dru')>1?'s':'')+' de espaços'});
  if(!e14&&ns('dru')>=6)add('natg','Magia do Círculo sem gastar espaço',1,'longo');
  if(!e14&&nv('dru')>=5)add('ress','Ressurgimento Selvagem',1,'longo',{sub:'troca 1 Forma Selvagem por um espaço de 1º círculo'});
  if(!e14&&nv('dru')>=20)add('natm','Mago da Natureza',1,'longo',{sub:'troca Formas Selvagens por um espaço: 2 círculos cada'})}
 if((x=L('gue'))){if(ns('gue')>=18)add('sobrv','Sobrevivente',99,'curto',{sub:'no começo do turno, com metade dos PV ou menos: +'+(5+M.con)+' PV'});add('folego',e14?'Retomar o Fôlego':'Recuperar Fôlego',e14?1:x.sw,e14?'curto':'longo',{um:e14?0:1,sub:'1d10+'+nv('gue')+' PV'});
  if(x.su)add('surto','Surto de Ação',x.su,'curto');if(x.ind)add('indo','Indomável',x.ind,'longo',{sub:'refaz uma salvaguarda'+(e14?'':' com '+sg(nv('gue')))})}
 if((x=L('mon'))){if(x.fp)add('chi',e14?'Pontos de Ki':'Pontos de Foco',x.fp,'curto',{sub:'Artes Marciais '+x.ma+' · CD '+cd('sab')});
  if(!e14&&nv('mon')>=2)add('metab','Metabolismo Incomum',1,'longo',{sub:'ao rolar Iniciativa: todos os Pontos de Foco e '+x.ma+'+'+nv('mon')+' PV'});
  if(ns('mon')>=6)add('integ','Integridade Corporal',e14?1:Math.max(1,M.sab),'longo',{sub:'cura '+(e14?3*nv('mon'):x.ma+sg(M.sab).replace('−','-'))+' PV'})}
 if((x=L('pal'))){if(e14)add('sent','Sentido Divino',1+Math.max(0,M.car),'longo');add('maos',e14?'Cura pelas Mãos':'Mãos Consagradas',5*nv('pal'),'longo',{sub:'reserva de PV'});
  // 2014: clérigo e paladino juntos usam uma reserva só de Canalizar Divindade
  const cn=e14&&x.cd&&R.res.find(r=>r.k==='canal');if(cn){cn.max=Math.max(cn.max,x.cd);cn.sub='a mesma reserva para clérigo e paladino'}else if(x.cd)add('canalp','Canalizar Divindade (Paladino)',x.cd,e14?'curto':'longo',{um:e14?0:1});
  if(!e14&&nv('pal')>=2)add('smite','Destruição do Paladino',1,'longo',{sub:'Destruição Divina sem gastar espaço'});if(!e14&&nv('pal')>=5)add('mont','Montaria Fiel',1,'longo',{sub:'Convocar Montaria sem gastar espaço'});
  if(e14&&nv('pal')>=14)add('toque','Toque Purificador',Math.max(1,M.car),'longo',{sub:'encerra uma magia em quem você tocar'});
  if(ns('pal')>=20)add('halo',e14?'Halo Sagrado':'Resplendor Sagrado',1,'longo')}
 if((x=L('pat'))){if(x.fe)add('inim','Inimigo Favorito',x.fe,'longo',{sub:'Marca do Predador sem gastar espaço'});
  if(!e14&&nv('pat')>=10)add('incans','Incansável',Math.max(1,M.sab),'longo',{sub:'1d8'+sg(Math.max(1,M.sab))+' PV temporários'});if(!e14&&nv('pat')>=14)add('veu','Véu da Natureza',Math.max(1,M.sab),'longo',{sub:'Invisível até o fim do seu próximo turno'})}
 if((x=L('fei'))){if(!e14)add('inata','Feitiçaria Inata',2,'longo',{sub:'+1 na CD e vantagem nos ataques das magias de Feiticeiro'});if(x.sp)add('feit','Pontos de Feitiçaria',x.sp,'longo',{sub:x.mm?x.mm+' opções de Metamagia':''});
  if(!e14&&nv('fei')>=5)add('rfeit','Restauração Feiticeira',1,'longo',{sub:'no descanso curto, recupera até '+Math.floor(nv('fei')/2)+' Pontos de Feitiçaria'});
  if(!e14&&ns('fei')>=14)add('asas','Asas de Dragão',1,'longo',{sub:'voo de 18 m por 1 hora'});if(!e14&&ns('fei')>=18)add('cdrac','Companheiro Dracônico',1,'longo',{sub:'Invocar Dragão sem gastar espaço'})}
 if((x=L('mag')))add('rec','Recuperação Arcana',1,'longo',{sub:'no descanso curto, recupera até '+meta('mag')+' círculo'+(meta('mag')>1?'s':'')+' de espaços'});
 if(!e14&&nv('cle')>=14&&op('cle7')==='con')add('potvit','Conjuração Potente: vitalidade',99,'curto',{sub:'ao causar dano com um truque de Clérigo: '+Math.max(0,2*M.sab)+' PV temporários'});
 if((x=L('lad'))){R.furt=x.sa;if(nv('lad')>=20)add('golpes','Golpe de Sorte',1,'curto',{sub:e14?'um ataque que errou acerta, ou um teste de atributo que falhou vale 20 no d20':'um Teste de D20 que falhou vale 20 no d20'})}
 if((x=L('bru'))){R.invk=x.inv;const n=nv('bru');
  if(!e14&&n>=2)add('astu','Astúcia Mágica',1,'longo',{sub:n>=20?'recupera todos os espaços de pacto':'recupera metade dos espaços de pacto'});if(e14&&n>=20)add('mest','Mestre Místico',1,'longo',{sub:'recupera todos os espaços de pacto'});
  (x.arc||[]).forEach(l=>add('arc'+l,'Arcana Mística de '+ord(l)+' círculo',1,'longo',{sub:c.sp.some(id=>{const s=ZD.SP[id];return s&&s.lv===l&&s.cls.includes('bru')})?'':'adicione a magia na aba Magias'}));
  if(!e14&&n>=9)add('patr','Contatar Patrono',1,'longo',{sub:'Contato Extraplanar sem gastar espaço'});
  if(ns('bru')>=(e14?1:3))add('btene','Bênção do Tenebroso',99,'curto',{sub:'ao derrubar um inimigo: '+Math.max(1,M.car+n)+' PV temporários'});
  if(ns('bru')>=6)add('sorte',e14?'Sorte do Tenebroso':'A Sorte do Próprio Tenebroso',e14?1:Math.max(1,M.car),e14?'curto':'longo',{sub:'+1d10 num teste de atributo ou salvaguarda'});
  if(ns('bru')>=14)add('lanc',e14?'Arremessar pelo Inferno':'Lançar no Inferno',1,'longo',{sub:(e14?'10d10':'8d10')+' de dano psíquico'});
  c.inv2.forEach(v=>{const id=INVU[v];if(id&&ZD.SP[id]&&(CLS('bru').opt||[]).some(o=>o.n===v))add('iv:'+id,v,1,'longo',{sub:ZD.SP[id].n+(e14?' com um espaço de pacto':' sem gastar espaço')})})}
 // raça e espécie
 const drt=(D().drac.find(y=>y[0]===c.drac)||[])[1];
 if(c.raca==='drac'){const n=e14?(R.nv>=16?5:R.nv>=11?4:R.nv>=6?3:2):(R.nv>=17?4:R.nv>=11?3:R.nv>=5?2:1);R.sop=n+(e14?'d6':'d10');
  // 2014: branco, prata e verde pedem salvaguarda de CON; os outros, de DES
  R.sosv=e14&&/^(Branco|Prata|Verde)$/.test(c.drac)?'con':'des';add('sopro',e14?'Arma de Sopro':'Ataque de Sopro',e14?1:R.pb,e14?'curto':'longo',{sub:R.sop+(drt?' '+drt.toLowerCase():'')+' · '+(c.drac?'salvaguarda de '+AB[R.sosv]+' ':'')+'CD '+cd('con')});
  if(!e14&&R.nv>=5)add('voodrac','Voo Dracônico',1,'longo',{sub:'voo igual ao deslocamento por 10 minutos'})}
 if(!e14&&c.raca==='anao')add('pedra','Conhecimento de Pedras',R.pb,'longo',{sub:'Sentido Sísmico de 18 m por 10 minutos'});
 if(!e14&&c.raca==='gol'){const G={nuv:'teletransporte de até 9 m',fog:'1d10 ígneo a mais num acerto',gel:'1d6 gélido a mais num acerto e −3 m no deslocamento do alvo',col:'derruba quem você acertar (Grande ou menor)',ped:'reduz 1d12'+sg(M.con)+' do dano que você sofreu',tem:'1d8 trovejante em quem causou dano a você'};
  add('anc',R.ln?R.ln.n.replace(/ \(.*$/,''):'Ancestralidade Gigante',R.pb,'longo',{sub:R.ln?G[R.ln.id]||'':'escolha a ancestralidade na aba Geral'});if(R.nv>=5)add('fgrande','Forma Grande',1,'longo',{sub:'+3 m e vantagem em testes de FOR por 10 minutos'})}
 if(!e14&&c.raca==='orc'){add('adren','Pico de Adrenalina',R.pb,'curto',{sub:'Correr como Ação Bônus e '+R.pb+' PV temporários'});add('impl','Vigor Implacável',1,'longo',{sub:'fica com 1 PV em vez de 0'})}
 if(e14&&c.raca==='morc')add('impl','Resistência Implacável',1,'longo',{sub:'fica com 1 PV em vez de 0'});
 if(!e14&&c.raca==='gno'&&c.lin==='bosq')add('lig','Falar com Animais (Gnomo)',R.pb,'longo',{sub:'sem gastar espaço'});
 (GSR[ZE][c.raca+'.'+c.lin]||(e14&&GSR['14'][c.raca])||[]).forEach(([lv,id])=>{if(lv>1&&R.nv>=lv&&ZD.SP[id])add('li'+lv,ZD.SP[id].n+' ('+(S?S.n:'')+')',1,'longo',{sub:'sem gastar espaço'})});
 if(R.inic&&op('inic'))add('inic',ZD.SP[op('inic')].n+' (Iniciado em Magia)',1,'longo',{sub:'sem gastar espaço'})}
// ---------- magias sempre preparadas ----------
// R.gs[id] = {n: de onde vêm, k: quem conjura, fr: usos sem gastar espaço, vt: à vontade, so: só sai por um uso desses, lv: círculo fixo, eu: só em mim}
function zGranted(c,R,S,B,op){const e14=R.e14,M=R.m;R.gs={};R.castX=[];R.xl=[];
 const quem=(id,n,ab)=>{if(!R.castX.some(x=>x.id===id))R.castX.push({id,n,ab,x:1,prep:0,ct:0,pr:0,mx:9,nv:R.nv,cd:8+R.pb+M[ab]+c.x.cd,at:R.pb+M[ab]+c.x.atq-R.ex})};
 const g=(id,src,k,o)=>{if(!ZD.SP[id])return;const G=R.gs[id]=R.gs[id]||{n:[],k,fr:[]};if(!G.n.includes(src))G.n.push(src);if(o&&o.fr)G.fr.push(...[].concat(o.fr));if(o)['vt','lv','eu'].forEach(q=>{if(o[q]!=null)G[q]=o[q]});
  // quem só sai por um uso marcado não aceita espaço comum, a não ser que outra fonte também a deixe preparada
  G.so=G.so===undefined?!!(o&&o.so):G.so&&!!(o&&o.so)};
 const FR={'divine-smite':'smite','find-steed':'mont','hunters-mark':'inim','contact-other-plane':'patr'};
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K||!K.cast)return;(GSC[ZE][x.id]||[]).forEach(([lv,ids])=>{if(x.nv>=lv)ids.split(' ').forEach(id=>g(id,K.n,x.id,FR[id]?{fr:FR[id]}:null))});
  const SB=zGsSub(sbOf(x,K)),cir=x.id==='dru'&&!e14&&srdSb(c,'dru')&&x.nv>=6;
  [...(SB.gs['']||[]),...(x.id==='dru'&&op('terra')&&SB.gs[op('terra')]||[])].forEach(([lv,ids])=>{if(x.nv>=lv)ids.forEach(id=>g(id,SB.n,x.id,cir&&ZD.SP[id].lv?{fr:'natg'}:id==='summon-dragon'&&x.nv>=18?{fr:'cdrac'}:null))});
  if(SB.xl&&SB.xl.length)R.xl.push(...SB.xl)});
 // raça: truques e uma magia no 3º e no 5º nível, cada uma com um uso grátis por descanso longo
 const RL=[...(GSR[ZE][c.raca]||[]),...(GSR[ZE][c.raca+'.'+c.lin]||[])];
 if(RL.length||(e14&&c.raca==='elfo')){const nm=S?S.n:'';quem('raca',nm,e14?(c.raca==='elfo'?'int':'car'):op('linab')||['int','sab','car'].sort((a,b)=>M[b]-M[a])[0]);
  RL.forEach(([lv,ids])=>{if(R.nv>=lv)ids.split(' ').forEach(id=>g(id,nm,'raca',lv>1?{fr:'li'+lv,so:e14,lv:e14&&id==='hellish-rebuke'?2:null}:id==='speak-with-animals'?{fr:'lig'}:null))})}
 // Iniciado em Magia (talento de 2024)
 if(R.inic){quem('tal','Iniciado em Magia',op('inab'));if(op('inic'))g(op('inic'),'Iniciado em Magia','tal',{fr:'inic'})}
 // invocações do bruxo
 if(lvOf(c,'bru'))c.inv2.forEach(v=>{if(!(CLS('bru').opt||[]).some(o=>o.n===v))return;if(INVM[v])g(INVM[v],v,'bru',{vt:v==='Vigor Ínfero'?2:1,so:1,eu:/^(mage-armor|false-life|levitate|jump|invisibility)$/.test(INVM[v])?1:null});if(INVU[v])g(INVU[v],v,'bru',{fr:{k:'iv:'+INVU[v],p:e14?1:0},so:1})});
 // mago: Maestria (à vontade no menor círculo) e Assinatura Mágica
 const mg=lvOf(c,'mag');if(mg>=18)(c.op.dom||[]).forEach(id=>{const s=ZD.SP[id];if(s&&(s.lv===1||s.lv===2))g(id,e14?'Domínio de Magia':'Maestria de Magias','mag',{vt:1})});
 if(mg>=20)(c.op.ass||[]).slice(0,2).forEach((id,i)=>{const s=ZD.SP[id];if(s&&s.lv===3){g(id,'Assinatura Mágica','mag',{fr:'ass'+i});R.res.push({k:'ass'+i,n:s.n+' (Assinatura Mágica)',max:1,rec:'curto',sub:'no 3º círculo, sem gastar espaço'})}})}
// ---------- dano a mais de uma vez por turno ----------
// f(A) diz se vale para o ataque; e = dados; ty = tipo
function zExtras(c,R,op){const e14=R.e14,nv=id=>lvOf(c,id),ns=id=>lvS(c,id),X=[],add=(k,n,e,ty,f)=>X.push({k,n,e,ty,f:f||(()=>true),on:!!c.px[k]}),arma=A=>!A.un;
 if(R.furt)add('furt','Ataque Furtivo',R.furt,'',A=>arma(A)&&(A.dist||/acuidade/i.test(A.pr)));
 if(e14&&ns('cle')>=8)add('gdiv','Golpe Divino',nv('cle')>=14?'2d8':'1d8','radiante',arma);
 if(!e14&&op('cle7')==='gol')add('gdiv','Golpe Divino',nv('cle')>=14?'2d8':'1d8','necrótico ou radiante',arma);
 if(!e14&&op('dru7')==='gol')add('gpri','Golpe Primal',nv('dru')>=15?'2d8':'1d8','elétrico, gélido, ígneo ou trovejante');
 if(op('caca')==='col')add('colo',e14?'Matador de Colossos':'Assassino de Colossos','1d8','',arma);
 if(!e14&&ns('bar')>=3&&R.fd)add('fren','Frenesi',R.fd+'d6','',A=>A.at==='for');
 if(!e14&&nv('bar')>=9)add('brut','Golpe Brutal',nv('bar')>=17?'2d10':'1d10','',A=>A.at==='for');
 if(!e14&&nv('bru')>=9&&c.inv2.includes('Sorvedouro de Vida'))add('sorv','Sorvedouro de Vida','1d6','necrótico, psíquico ou radiante',arma);
 if(e14&&nv('pat')>=20&&R.m.sab>0)add('mini','Matador de Inimigos',String(R.m.sab),'');
 if(R.sav)add('sav','Atacante Selvagem','','',arma);
 return X}
// ---------- resistências e imunidades que a ficha conhece ----------
function zResist(c,R,S,op){const e14=R.e14,on=k=>c.ef[k],T=TDN(),vn=e14?'Veneno':'Venenoso',fg=e14?'Fogo':'Ígneo',fr=e14?'Frio':'Gélido';R.rs={};R.ri={};
 const r=(ts,src)=>[].concat(ts).filter(Boolean).forEach(t=>{(R.rs[t]=R.rs[t]||[]).push(src)}),im=(ts,src)=>[].concat(ts).forEach(t=>{(R.ri[t]=R.ri[t]||[]).push(src)});
 if(c.furia&&lvOf(c,'bar'))r(TDB(),'Fúria');
 if(c.raca==='anao')r(vn,'Resiliência Anã');if(e14&&c.raca==='tief')r(fg,'Resistência Infernal');if(c.raca==='drac')r((D().drac.find(y=>y[0]===c.drac)||[])[1],'Draconato');
 if(!e14&&c.raca==='tief')r({abi:vn,cto:'Necrótico',inf:fg}[c.lin],'Legado Ínfero');
 if(!e14&&op('elem'))r(op('elem'),'Afinidade Elemental');if(!e14&&lvS(c,'dru')>=10)r({arida:fg,polar:fr,temperada:'Elétrico',tropical:vn}[op('terra')],'Proteção Natural');
 if(e14&&on('elemres')&&op('elem'))r(op('elem'),'Afinidade Elemental');if(op('resi'))r(op('resi'),e14?'Resiliência Abissal':'Resistência Ínfera');
 if(e14&&lvS(c,'dru')>=10)im(vn,'Proteção da Natureza');if(e14&&lvOf(c,'mon')>=10)im(vn,'Pureza Corporal');
 if(on('stoneskin'))r(TDB(),efN('stoneskin'));const pe=on('protection-from-energy');if(pe)r(pe.o,efN('protection-from-energy'));if(on('protection-from-poison'))r(vn,efN('protection-from-poison'));
 const fs=on('fire-shield');if(fs)r(fs.o==='q'?fr:fg,efN('fire-shield'));if(on('heroes-feast'))(e14?im:r)(vn,efN('heroes-feast'));
 if(on('warding-bond'))r(T,efN('warding-bond'));if(on('defsup'))r(T.filter(t=>!/^Energ/.test(t)),e14?'Corpo Vazio':'Defesa Superior');if(c.cond.includes('Petrificado'))r(T,'Petrificado')}
// ---------- habilidades de classe e raça que ligam e desligam ----------
// res = recurso que gasta; ki = pontos de Foco ou Ki; ar = escolhe a arma; lg = passa do descanso curto
function zLigaveis(c,R,op){const e14=R.e14,nv=id=>lvOf(c,id),ns=id=>lvS(c,id),X=[],add=(k,n,t,o)=>X.push(Object.assign({k,n,t,on:!!c.ef[k]},o||{})),tem=k=>R.res.some(r=>r.k===k);
 if(nv('bar')>=2)add('impr',e14?'Ataque Descuidado':'Ataque Imprudente','vantagem nos '+(e14?'ataques corpo a corpo':'ataques')+' com FOR; os ataques contra você também têm vantagem até o seu próximo turno');
 if(tem('inata'))add('inata','Feitiçaria Inata','+1 na CD e vantagem nos ataques das magias de Feiticeiro, por 1 minuto',{res:'inata'});
 if(ns('pal')>=3)add('armsag','Arma Sagrada',sg(Math.max(1,R.m.car))+' nos ataques com a arma escolhida',{res:tem('canalp')?'canalp':'canal',ar:1});
 if(ns('pal')>=20)add('halo',e14?'Halo Sagrado':'Resplendor Sagrado',e14?'inimigos na luz sofrem 10 radiante no começo do turno deles':'inimigos na aura sofrem '+Math.max(0,R.m.car+R.pb)+' radiante no começo do turno deles',{res:'halo'});
 if(tem('fgrande'))add('fgrande','Forma Grande','+3 m de deslocamento e vantagem em testes de FOR, por 10 minutos',{res:'fgrande'});
 if(tem('voodrac'))add('voodrac','Voo Dracônico','voo igual ao seu deslocamento, por 10 minutos',{res:'voodrac'});
 if(ns('fei')>=14)add('asas','Asas de Dragão',e14?'voo igual ao seu deslocamento':'voo de 18 m por 1 hora',{res:e14?'':'asas'});
 if(e14&&op('elem'))add('elemres','Resistência a '+op('elem').toLowerCase(),'Afinidade Elemental, por 1 hora',{pt:1});
 if(nv('mon')>=18)add('defsup',e14?'Corpo Vazio':'Defesa Superior',e14?'Invisível e resistência a todo dano, menos energia, por 1 minuto':'resistência a todo dano, menos Energético, por 1 minuto',{ki:e14?4:3});
 return X}
// ---------- rolagens ----------
// junta as vantagens e desvantagens conhecidas para os tipos de rolagem da lista ('atk', 'at:for', 'sk:Furtividade'…)
const zVt=(R,L,X)=>{const o={v:[],d:[]};L.map(k=>R.vt[k]).concat(X||[]).forEach(t=>{if(t)['v','d'].forEach(q=>(t[q]||[]).forEach(s=>{if(!o[q].includes(s))o[q].push(s)}))});return o};
const zVm=V=>V.v.length&&V.d.length?'':V.v.length?'v':V.d.length?'d':'';
// sinal ao lado do valor: ▲ vantagem, ▼ desvantagem
const zVi=(R,L,X)=>{const V=zVt(R,L,X),m=zVm(V);return m?`<i class="zvt ${m}" title="${esc((m==='v'?'Vantagem: ':'Desvantagem: ')+V[m].join(', '))}" aria-label="${m==='v'?'com vantagem':'com desvantagem'}">${m==='v'?'▲':'▼'}</i>`:''};
const bsn=b=>b?(b>0?' + ':' − ')+Math.abs(b):'';
// rola o d20 com tudo o que a ficha sabe: vantagem (a da ficha e a do botão do topo), Sorte do Pequenino, Talento Confiável, dados a mais (Bênção…) e valor mínimo.
// o = {b: bônus, k: tipos, x: vantagem só desta rolagem, dd: dados a mais, rel: proficiente com Talento Confiável, min: valor mínimo do total, mn: nome dele}
function zD20(c,R,o){const V=zVt(R,o.k||[],o.x),top=window.fcAdvGet?fcAdvGet():'n',v=V.v.length||top==='v',d=V.d.length||top==='d',m=v&&d?'':v?'v':d?'d':'',nt=[];
 if(top!=='n'&&window.fcAdvSet)fcAdvSet('n');
 let sorte=c.raca==='half';const um=()=>{let x=zRnd();if(x===1&&sorte){sorte=false;x=zRnd();nt.push('Sorte: o 1 virou '+x)}return x};
 const a=um(),b=m?um():a,nat=m==='v'?Math.max(a,b):Math.min(a,b);let val=nat;
 if(o.rel&&nat<10){val=10;nt.push('Talento Confiável: '+nat+' vale 10')}
 const D=[{f:20,v:a}];if(m)D.push({f:20,v:b});let t=val+o.b,sub=val+bsn(o.b);
 (o.dd||[]).forEach(([s,f,n])=>{const x=zRnd(f);D.push({f,v:x});t+=s*x;sub+=(s>0?' + ':' − ')+x;nt.push(n+' '+(s>0?'+':'−')+x)});
 if(o.min&&t<o.min){nt.push(o.mn+': vale '+o.min);t=o.min}
 const src=V[m||'v'].concat(m?[]:V.d);if(m)nt.unshift((m==='v'?'Vantagem':'Desvantagem')+(src.length?': '+src.join(', '):''));else if(v&&d)nt.unshift('vantagem e desvantagem se anulam');
 // efeito que vale para uma rolagem só (Orientação e Resistência de 2014) acaba aqui
 const fim=(o.dd||[]).map(x=>x[3]).filter(Boolean);if(fim.length){fim.forEach(k=>zEfOff(c,k));save()}
 return {nat,val,tot:t,d:D,drop:m?(nat===a?1:0):null,sub,nt}}
const natTx=n=>n===20?'20 natural!':n===1?'1 natural':'';
// teste de atributo, perícia, salvaguarda ou iniciativa
function zTeste(c,R,o){const r=zD20(c,R,o);if(o.fal)r.nt.unshift(o.fal);
 if(window.fcRoll)fcRoll({t:o.t,d:r.d,drop:r.drop,b:o.b,tot:r.tot,sub:r.sub,tone:r.nat===20?'crit':r.nat===1?'fail':'',note:[typeof o.note==='function'?o.note(r):natTx(r.nat),...r.nt,typeof o.note==='string'?o.note:''].filter(Boolean).join(' · ')});else toast(o.t+': '+r.tot);
 return r}
// de cada tipo de botão "rolar": bônus, vantagens e dados a mais. k = 'at:for', 'sk:Nome', 'sv:des' ou 'ini'
function zTst(c,R,k,x){const [q,n]=k.split(':'),nv=id=>lvOf(c,id),forMin=nv('bar')>=18?R.a.for:0,mn=R.e14?'Poder Indomável':'Força Indomável';let o;
 if(q==='at')o={t:'Teste de '+AN[n],b:R.at[n],k:['at','at:'+n],dd:R.dd.at,min:n==='for'?forMin:0,mn};
 else if(q==='sk'){const s=R.sk[n];o={t:skN(n),b:s.b,k:['at','at:'+s.a,'sk:'+n],dd:R.dd.at.concat(s.dd?[s.dd]:[]),rel:s.p>0&&nv('lad')>=(R.e14?11:7),min:s.a==='for'?forMin:0,mn}}
 else if(q==='sv')o={t:'Salvaguarda de '+AN[n],b:R.sv[n].b,k:['sv','sv:'+n],dd:R.dd.sv,min:n==='for'&&!R.e14?forMin:0,mn,fal:R.falha&&/^(for|des)$/.test(n)?R.falha+': falha automática':''};
 else o={t:'Iniciativa',b:R.ini,k:['at','at:des','ini'],dd:R.dd.at};
 return x?Object.assign(o,x):o}
// características que devolvem recursos ao rolar Iniciativa
function zIniRec(c,R){const nv=id=>lvOf(c,id),e14=R.e14,tx=[],r=k=>R.res.find(x=>x.k===k),falta=(k,n,nm)=>{const x=r(k);if(!x||x.max>=99)return;const l=x.max-nn(c.ru[k]);if(l<Math.min(n,x.max)){c.ru[k]=x.max-Math.min(n,x.max);tx.push(nm)}};
 if(nv('brd')>=(e14?20:18))falta('insp',e14?1:2,'Inspiração Superior: Inspiração de Bardo de volta');
 if(nv('mon')>=(e14?20:15)){const x=r('chi'),l=x?x.max-nn(c.ru.chi):9;if(e14?l===0:l<=3)falta('chi',4,(e14?'Perfeição':'Foco Perfeito')+': '+(e14?'Ki':'Pontos de Foco')+' de volta')}
 if(!e14&&nv('dru')>=20)falta('forma',1,'Forma Selvagem Perene: 1 uso de volta');
 // o que é escolha do jogador só vira lembrete
 const pode=(k,g,t)=>{const x=r(k);if(x&&x.max>nn(c.ru[k])&&nn(c.ru[g])>0)tx.push(t)};
 pode('fpers','furia','Fúria Persistente: aperte Usar para recuperar todas as Fúrias');pode('metab','chi','Metabolismo Incomum: aperte Usar para recuperar os Pontos de Foco');
 if(tx.length){save();zRender();toast(tx.join(' · '))}}
// ---------- ataques ----------
const zDesarm=w=>norm(w.n)==='desarmado'||w.b==='Desarmado';
const zMed=e=>{let s=0;String(e).replace(/(\d*)d(\d+)/g,(m,n,f)=>{s+=(+n||1)*(+f+1)/2;return ''}).replace(/[+-]?\d+/g,n=>{s+=+n});return s};
// armas de Monge: 2014, simples corpo a corpo sem Duas Mãos nem Pesada, e Espada Curta; 2024, simples corpo a corpo e marciais corpo a corpo Leves
const zMonge=(y,e14)=>!!y&&/corpo a corpo/.test(y[1])&&(e14?y[0]==='Espada Curta'||/^Simples/.test(y[1])&&!/Duas Mãos|Pesada/.test(y[4]):/^Simples/.test(y[1])||/Leve/.test(y[4]));
// tudo de um ataque com arma: bônus, dados, o que já foi somado, vantagens
function zArma(c,R,w){const y=wBase(w),dist=zDist(w),un=zDesarm(w),pr=w.pr||'',e14=R.e14,M=R.m,on=k=>c.ef[k]||null,meu=k=>{const x=on(k);return x&&x.w===w.id?x:null};
 const ver=(/Vers[aá]til\s*\((\d*d\d+)\)/i.exec(pr)||[])[1]||'',duas=!un&&(/Duas M[aã]os/i.test(pr)||!!(ver&&w.m2)),leve=/Leve/i.test(pr);
 const A={w,y,dist,un,pr,ver,duas,leve,at:AK.includes(w.at)?w.at:'for',a:0,d:0,G:[],cx:0,n:[],dd:R.dd.atk.slice(),mg:R.crit,x:{v:[],d:[]},ty:w.ty||''};
 let dn=wDn(w);const d1=/\d*d\d+/,troca=(e,n)=>{const m=d1.exec(dn);if(zMed(e)>(m?zMed(m[0]):zMed(dn)||0)){dn=m?dn.replace(m[0],e):e;return true}return false};
 if(ver&&w.m2&&d1.test(dn)&&zMed(ver)>zMed(d1.exec(dn)[0]))dn=dn.replace(d1,ver);
 // Artes Marciais: Destreza no lugar da Força e o dado do Monge, quando são melhores
 if(R.ma&&(un||zMonge(y,e14))){const q=[];if(A.at==='for'&&M.des>M.for&&!R.fd){A.at='des';q.push('DES')}if(troca(R.ma))q.push(R.ma);if(q.length)A.n.push('Artes Marciais: '+q.join(' e '))}
 // Bordão Místico: atributo de conjuração e dado maior
 const bm=meu('shillelagh');if(bm){const s=ZD.SP.shillelagh,K=s&&spCls(c,R,s),ab=K?K.ab:'sab';if(M[ab]>M[A.at])A.at=ab;troca(e14?'1d8':R.nv>=17?'2d6':R.nv>=11?'1d12':R.nv>=5?'1d10':'1d8');A.n.push(efN('shillelagh')+': '+AB[A.at])}
 // segundo ataque, com a mão secundária: não soma o atributo (se for positivo), a menos que tenha o estilo
 const seg=!!w.se&&!un,sem=seg&&!R.est.dua&&M[A.at]>0;A.d+=(sem?0:M[A.at])+n0(w.dmo);if(sem)A.n.push('Mão secundária: sem '+AB[A.at]+' no dano');
 const mais=(v,n)=>{A.d+=v;A.n.push(n+' '+sg(v)+' no dano')},dado=(e,n,ty)=>A.G.push({e,n,ty:ty||''});
 if(R.arq&&dist){A.a+=2;A.n.push('Arquearia +2')}
 // 2014: o dano de Fúria só vale para ataque corpo a corpo; 2024: para qualquer ataque com Força
 if(R.fd&&A.at==='for'&&!(e14&&dist))mais(R.fd,'Fúria');
 if(R.est.due&&!dist&&!un&&!duas&&!seg&&!c.wp.some(z=>z.se))mais(2,'Duelismo');
 const am=meu('magic-weapon');if(am){const q=zMagW(am.l);A.a+=q;mais(q,efN('magic-weapon')+' '+sg(q)+' no ataque e')}
 if(meu('armsag')){const q=Math.max(1,M.car);A.a+=q;A.n.push('Arma Sagrada '+sg(q)+' no ataque')}
 if(w.pac&&lvOf(c,'bru')>=12&&c.inv2.includes('Bebedor de Vida'))mais(Math.max(1,M.car),'Bebedor de Vida');
 if(!un&&on('divine-favor'))dado('1d4',efN('divine-favor'),'radiante');
 if(on('hunters-mark')&&!(e14&&un))dado(!e14&&lvOf(c,'pat')>=20?'1d10':'1d6',efN('hunters-mark'),e14?'':'energético');if(on('hex'))dado('1d6',efN('hex'),'necrótico');
 const er=on('enlarge-reduce');if(er)dado(er.o==='r'?'-1d4':'1d4',er.o==='r'?'Reduzir':'Aumentar');
 if(lvOf(c,'pal')>=11&&!dist&&!(e14&&un))dado('1d8',e14?'Destruição Divina Aprimorada':'Golpes Radiantes','radiante');
 // dado da arma a mais só no crítico (2014): Crítico Brutal e Ataques Selvagens, corpo a corpo com arma
 if(e14&&!dist&&!un){const b=lvOf(c,'bar'),q=b>=17?3:b>=13?2:b>=9?1:0;if(q){A.cx+=q;A.n.push('Crítico Brutal: +'+q+' dado'+(q>1?'s':'')+' no crítico')}if(c.raca==='morc'){A.cx++;A.n.push('Ataques Selvagens: +1 dado no crítico')}}
 if(R.est.gwf&&!dist&&duas)A.gwf=e14?'14':'24';if(A.gwf)A.n.push('Combate com Armas Grandes: '+(e14?'rola 1 e 2 de novo':'1 e 2 contam como 3'));
 // arma Pesada: 2014, desvantagem para raça Pequena; 2024, com FOR (ou DES, à distância) menor que 13
 if(/Pesada/i.test(pr)){const S=RAC(c.raca);if(e14?S&&/^Pequeno/.test(S.tam):R.a[dist?'des':'for']<13)A.x.d.push('arma Pesada')}
 A.k=['atk','atk:'+A.at,'atk:'+A.at+':'+(dist?'dist':'cac')];
 // extras de uma vez por turno que estão armados e servem para este ataque
 A.px=R.px.filter(p=>p.on&&p.f(A));A.px.forEach(p=>{if(p.e)dado(p.e,p.n,p.ty);if(p.k==='sav')A.sav=1;if(p.k==='brut')A.sb=1});
 A.dn=dn;if(!dn)A.d=0;A.b=M[A.at]+(w.p?R.pb:0)+n0(w.o)+A.a-R.ex;
 // Golpe Brutal: abre mão da vantagem do Ataque Imprudente
 A.vt=A.sb?Object.assign({},R.vt,{['atk:for']:{v:[],d:[]}}):R.vt;
 return A}
// dano de um ataque: A.dn (arma), A.d (fixo), A.G (dados a mais), A.cx (dados só do crítico). O crítico dobra todos os dados.
function zDano(A,cr){const D=[],nt=[];let b=A.d||0,tot=0;const sub=[];
 const rola=(e,arma,mu)=>{const v=[];let s=0,k=0;String(e||'').replace(/−/g,'-').replace(/\s+/g,'').replace(/([+-]?)(\d*)d(\d+)|([+-]?\d+)/g,(m,q,n,f,x)=>{if(f){const g=q==='-'?-1:1,N=Math.min(60,(+n||1)*(mu||1));for(let i=0;i<N;i++){let z=zRnd(+f);
    // Combate com Armas Grandes: 2014 rola de novo o 1 e o 2 dos dados da arma; 2024 conta como 3 em qualquer dado do ataque
    if(z<3&&(A.gwf==='24'||A.gwf==='14'&&arma))z=A.gwf==='24'?Math.min(3,+f):zRnd(+f);v.push({f:+f,v:z,s:g});s+=g*z}}else k+=+x;return ''});return {v,s,k}};
 const poe=r=>{r.v.forEach(z=>{D.push({f:z.f,v:z.v});sub.push([z.s,z.v])});tot+=r.s;b+=r.k},mu=cr?2:1;
 let r=rola(A.dn,1,mu);if(A.sav){const q=rola(A.dn,1,mu);nt.push('Atacante Selvagem: '+r.s+' ou '+q.s);if(q.s>r.s)r=q}poe(r);
 if(cr&&A.cx){const f=/d(\d+)/.exec(A.dn||'');if(f)poe(rola(A.cx+'d'+f[1],1,1))}
 (A.G||[]).forEach(g=>{const q=rola(g.e,0,mu);poe(q);if(g.n)nt.push(g.n+' '+(q.s+q.k)+(g.ty&&!/,| ou /.test(g.ty)?' '+g.ty:''))});
 return {d:D,b,tot:Math.max(0,tot+b),sub:sub.map(([s,v],i)=>(i?(s<0?' − ':' + '):s<0?'−':'')+v).join('')+bsn(b)||String(b),nt}}
// rola o ataque e o dano juntos
function zAtaque(c,R,A){const r=zD20(c,{vt:A.vt||R.vt},{b:A.b,k:A.k,x:A.x,dd:A.dd}),cr=r.nat>=(A.mg||20),fa=r.nat===1;let dmg=null;
 if(A.dn||A.d||(A.G||[]).length){const x=zDano(A,cr);dmg={t:A.dt||'Dano'+(A.ty?' ('+A.ty+')':''),d:x.d,b:x.b,tot:x.tot,sub:x.sub,crit:cr,critTx:cr?'crítico ×2':'',note:x.nt.concat(A.nd||[]).join(' · ')}}
 const note=[cr?(r.nat===20?'20 natural! Crítico!':'Crítico!'):fa?'1 natural: errou':'',...r.nt,A.nota].filter(Boolean).join(' · ');
 if(window.fcRoll)fcRoll({t:A.t||A.w&&A.w.n||'Ataque',d:r.d,drop:r.drop,b:A.b,tot:r.tot,sub:r.sub,note,tone:cr?'crit':fa?'fail':'',dmg});else toast((A.t||'Ataque')+': '+r.tot+(dmg?' · dano '+dmg.tot:''));
 return {r,cr,dmg}}
// texto do dano na carta: "1d8+6 cortante + 1d6"
const zDtx=A=>!A.dn&&!A.G.length?'—':(A.dn||'')+(A.d?sg(A.d).replace('−','-'):'')+A.G.map(g=>g.e[0]==='-'?' − '+g.e.slice(1):' + '+g.e).join('');
// ---------- cura, dano sofrido e concentração ----------
const zTok=(...L)=>{const t=L.flat().filter(Boolean).join(' · ');if(t)toast(t)};
const zLeft=(c,R,k)=>{const r=R.res.find(x=>x.k===k);return !r?0:r.max>=99?99:Math.max(0,r.max-nn(c.ru[k]))};
// cura você: não passa do máximo e apaga as marcas do teste contra a morte. Devolve quanto recuperou
function zCuraEu(c,n){const R=zCalc(c),v=Math.max(0,Math.min(R.pvMax,R.cur.pv+Math.max(0,n))-R.cur.pv);if(v){c.r.pv=R.cur.pv+v>=R.pvMax?null:R.cur.pv+v;c.ds={s:0,f:0}}save();zRender();return v}
const zPvt=(c,n)=>{const a=c.r.tpv;c.r.tpv=Math.max(a,nn(n));save();zRender();return a>=n&&a?'você já tinha '+a+' PV temporários, e eles não se somam':n+' PV temporários'};
// desliga um efeito; se era a sua concentração, ela acaba junto
function zEfOff(c,k){const x=c.ef[k];if(!x)return;delete c.ef[k];if(c.conc&&c.conc.id===k&&x.m)c.conc=null}
// encerra a concentração e o efeito que ela mantinha em você
const zConcOff=c=>{const p=c.conc;if(!p)return '';c.conc=null;if(c.ef[p.id]&&c.ef[p.id].m)delete c.ef[p.id];return efN(p.id)};
// janelinha com botões: L = [[chave, nome, classe]]
const zPerg=(t,tx,L,fn)=>zPk({t,items:[],form:`${tx?`<p class="ytip" style="margin-top:0">${esc(tx)}</p>`:''}<div class="zbts">${L.map(([k,n,cl])=>`<button type="button" class="btn${cl==null?' r':cl}" data-zpk="${esc(k)}">${esc(n)}</button>`).join('')}</div>`,on:k=>{zPkClose();fn(k)}});
// ---------- efeitos ----------
// liga um efeito: pergunta em quem (perg), a variante, a arma ou o círculo, quando precisa. o = {l: círculo, m: 1 se você conjurou, perg, eu, o, w, man: escolhido à mão}
function zEfLiga(c,k,o){const X=EFX[k]||{},n=efN(k),de=x=>zEfLiga(c,k,Object.assign({},o,x)),op=efOp(k);
 if(o.perg&&!X.eu&&!o.eu){zPerg(n,'Quem recebe a magia?',[['eu','Eu'],['ou','Outra pessoa','']],q=>{if(q==='eu')de({perg:0});else zTok(n+(o.l?' ('+ord(o.l)+')':'')+': '+efT(k),o.tx)});return}
 if(o.man&&!o.l&&(k==='aid'||k==='magic-weapon')){zPerg(n,k==='aid'?'Em qual círculo a magia foi conjurada?':'Qual é o bônus da arma?',k==='aid'?[2,3,4,5,6,7,8,9].map(l=>[l,ord(l)+' (+'+5*(l-1)+' PV)','']):(E14()?[[2,'+1'],[4,'+2'],[6,'+3']]:[[2,'+1'],[3,'+2'],[6,'+3']]).map(x=>[x[0],x[1],'']),q=>de({l:+q}));return}
 if(op&&!op.some(x=>x[0]===o.o)){zPerg(n,X.oq||'',op.map(x=>[x[0],x[1],'']),q=>de({o:q}));return}
 if(X.ar&&!c.wp.some(w=>w.id===o.w)){const L=c.wp.filter(w=>X.ar(wBase(w),w));if(!L.length){zTok(n+': adicione a arma em Ataques, na aba Combate, e ligue o efeito de novo');return}if(L.length>1){zPerg(n,'Em qual arma?',L.map(w=>[w.id,w.n,'']),q=>de({w:q}));return}o=Object.assign({},o,{w:L[0].id})}
 if(k==='heroism'&&o.v===undefined){if(o.m){const K=spCls(c,zCalc(c),ZD.SP[k]);o=Object.assign({},o,{v:Math.max(0,K?zCalc(c).m[K.ab]:0)})}else{zNum(n,'Cada começo de turno dá PV temporários iguais ao modificador de quem conjurou.','Modificador de quem conjurou',3,[['ok','Ligar']],v=>de({v:nn(v)}));return}}
 if(c.ef[k])delete c.ef[k];
 const x=c.ef[k]={l:nn(o.l)};if(o.m)x.m=1;if(o.o)x.o=o.o;if(o.w)x.w=o.w;let tx=efT(k);
 if(k==='heroism'){x.v=o.v;tx='use “Começou meu turno” em Efeitos em jogo para receber '+x.v+' PV temporários'}
 // Auxílio e Banquete de Heróis também sobem os PV atuais
 if(k==='aid'){const q=5*Math.max(1,x.l-1);tx='+'+q+' PV máximos e atuais';if(c.r.pv!=null)c.r.pv=nn(c.r.pv)+q}
 if(k==='heroes-feast'){x.v=zRnd(10)+zRnd(10);tx='+'+x.v+' PV máximos e atuais';if(c.r.pv!=null)c.r.pv=nn(c.r.pv)+x.v}
 if(op||k==='magic-weapon')tx=efSub(c,k);
 if(k==='enhance-ability'&&E14()&&x.o==='con')tx+=' · '+zPvt(c,zRnd(6)+zRnd(6))
 save();zRender();zTok(n+(X.eu&&k!=='shield'||X.ar?'':' em você')+': '+tx,o.tx)}
// liga uma habilidade de classe ou raça e paga o que ela gasta
function zTgLiga(c,R,k,w){const T=R.tg.find(x=>x.k===k);if(!T)return;
 if(T.on){delete c.ef[k];save();zRender();zTok(T.n+': desligado');return}
 if(T.ar&&!w){const L=c.wp.filter(y=>!zDesarm(y)&&(R.e14||!zDist(y)));if(!L.length){zTok(T.n+': adicione a arma em Ataques primeiro');return}if(L.length>1){zPerg(T.n,'Em qual arma?',L.map(y=>[y.id,y.n,'']),q=>zTgLiga(c,zCalc(c),k,q));return}w=L[0].id}
 const paga=()=>{c.ef[k]={l:0};if(w)c.ef[k].w=w;save();zRender();zTok(T.n+': ligado',T.t)};
 if(T.ki||T.pt){if(!zGasta(c,T.ki?'chi':'feit',T.ki||T.pt))return}
 else if(T.res){if(!zLeft(c,R,T.res)){
   // sem usos: Feitiçaria Encarnada (2 pontos) e Asas de Dragão (3 pontos) de 2024 podem gastar Pontos de Feitiçaria
   const q=k==='inata'&&lvOf(c,'fei')>=7?2:k==='asas'&&!R.e14?3:0;if(q&&zLeft(c,R,'feit')>=q){zPerg(T.n,'Sem usos. Gastar '+q+' Pontos de Feitiçaria?',[['s','Gastar '+q+' pontos'],['n','Cancelar','']],z=>{if(z==='s'){c.ru.feit=nn(c.ru.feit)+q;paga()}});return}
   zTok('Sem usos de '+(R.res.find(x=>x.k===T.res)||{n:T.n}).n);return}c.ru[T.res]=nn(c.ru[T.res])+1}
 paga()}
// passa do descanso curto? O que dura mais de 1 hora (Marca do Predador e Danação duram 8 horas a partir do 3º círculo)
const zLongo=(k,x)=>{const s=ZD.SP[k];return !!(EFX[k]&&EFX[k].lg)||/^(hunters-mark|hex)$/.test(k)&&x.l>=3||!!s&&/\b([2-9]|\d\d) horas|\bdias?\b/.test(s.du)};
// depois de um ataque ou de uma magia: a Invisibilidade acaba, e o Golpe Certeiro de 2014 já foi usado
const zAtaFim=c=>{if(c.ef['true-strike'])zEfOff(c,'true-strike');if(c.ef.invisibility){const n=efN('invisibility');zEfOff(c,'invisibility');return n+' acabou'}return ''};
// ---------- conjurar ----------
// tipos de dano escritos na magia
const zSpTy=s=>{const t=norm(s.d);return TDN().filter(x=>new RegExp('dano( extra| de| do tipo)*( [a-z]+){0,2} '+norm(x)+'\\b|'+norm(x)+'( [a-z]+){0,3} dano').test(t))};
// bônus de dano: cada = em cada raio; um = numa rolagem só
function zSpB(c,R,s,K){const e14=R.e14,M=R.m,id=K?K.id:'',op=k=>(R.ops.find(o=>o.k===k)||{}).v||'',o={cada:[],um:[]};
 if(M.car>0&&lvOf(c,'bru')>=2&&c.inv2.includes('Explosão Agonizante')&&(e14?s.id==='eldritch-blast':op('agon')===s.id))o.cada.push([M.car,'Explosão Agonizante']);
 if(!s.lv&&M.sab>0&&(id==='cle'&&op('cle7')==='con'||id==='dru'&&op('dru7')==='con'))o.cada.push([M.sab,'Conjuração Potente']);
 if(M.int>0&&id==='mag'&&lvS(c,'mag')>=10&&/^Evoca/.test(s.esc)&&s.lv+(e14?1:1)>0)o.um.push([M.int,e14?'Evocação Fortalecida':'Evocação Potencializada']);
 if(M.car>0&&op('elem')&&zSpTy(s).includes(op('elem')))o.um.push([M.car,'Afinidade Elemental']);
 return o}
const zMais=(e,L)=>e+L.map(x=>'+'+x[0]).join('');
const zMaisN=L=>L.map(x=>x[1]+' +'+x[0]);
// quanto cada círculo de espaço ainda tem: [[valor do botão, nome, quantos, círculo]]
const zEsp=(c,R,mn,mx)=>{const L=[];R.slots.forEach((v,i)=>{const l=i+1,q=v-c.su[i];if(q>0&&l>=(mn||1)&&l<=(mx||9))L.push([l,ord(l),q,l])});if(R.pact&&R.pact.n-c.pu>0&&R.pact.lv>=(mn||1)&&R.pact.lv<=(mx||9))L.push(['p','Pacto ('+ord(R.pact.lv)+')',R.pact.n-c.pu,R.pact.lv]);return L};
const zEspGasta=(c,R,l)=>{if(l==='p'){c.pu++;return R.pact.lv}l=+l;c.su[l-1]++;return l};
// escolher um espaço para gastar
const zEspPk=(c,R,t,tx,mn,mx,fn)=>{const L=zEsp(c,R,mn,mx);if(!L.length){zTok(t+': sem espaços de magia livres');return}zPerg(t,tx,L.map(x=>[x[0],x[1]+' · '+x[2]+' livre'+(x[2]>1?'s':''),'']),q=>fn(zEspGasta(c,zCalc(c),q)))};
// conjura uma magia. l = círculo do espaço, 'p' (pacto), 'a' (Arcana Mística), 'r' (ritual), 'w' (à vontade) ou 'k:recurso' (uso sem gastar espaço)
function zConj(c,R,s,l){const G=R.gs[s.id]||{fr:[]};let lvl=G.lv||s.lv,como='',slot=0;l=String(l);
 if(l==='r')como='ritual: leva 10 minutos a mais e não gasta espaço';
 else if(l==='w')como=s.lv?'à vontade, sem gastar espaço':'';
 else if(l==='a'){const k='arc'+s.lv;if(!zLeft(c,R,k)){zTok('Arcana Mística de '+ord(s.lv)+' círculo já usada: volta no descanso longo');return}c.ru[k]=nn(c.ru[k])+1;como='Arcana Mística usada'}
 else if(l.startsWith('k:')){const k=l.slice(2),f=G.fr.find(x=>(x.k||x)===k)||k;if(!zLeft(c,R,k)){zTok('Esse uso sem gastar espaço já foi: volta no descanso');return}
  if(f.p){if(!R.pact||c.pu>=R.pact.n){zTok('Sem espaços de pacto');return}c.pu++;lvl=R.pact.lv;slot=1}c.ru[k]=nn(c.ru[k])+1;como=f.p?'espaço de pacto gasto':'sem gastar espaço'}
 else if(l==='p'){if(!R.pact||c.pu>=R.pact.n){zTok('Sem espaços de pacto');return}c.pu++;lvl=R.pact.lv;slot=1;como='espaço de pacto gasto'}
 else{lvl=+l;if(!(R.slots[lvl-1]-c.su[lvl-1]>0)){zTok('Sem espaços de magia de '+ord(lvl)+' círculo');return}c.su[lvl-1]++;slot=1;como='espaço de '+ord(lvl)+' círculo gasto';
  // Dádiva da Recordação de Magia: no 1d4, tirar o círculo do espaço devolve o espaço
  if(!R.e14&&lvl<=4&&c.tal.some(t=>t.n==='Dádiva da Recordação de Magia')&&zRnd(4)===lvl){c.su[lvl-1]--;como='Dádiva da Recordação de Magia: o espaço não foi gasto'}}
 if(s.lv)c.spl[s.id]=lvl;let sai='';const inv=s.id==='invisibility'?'':zAtaFim(c);
 if(s.con){const p=c.conc;if(p&&p.id!==s.id)sai=zConcOff(c);c.conc={id:s.id,l:lvl}}
 save();zRender();
 zCast(c,zCalc(c),s,lvl,{como:[como,sai?'a concentração em '+sai+' acabou':'',inv].filter(Boolean).join(' · '),slot,eu:!!G.eu&&(l==='w'),max:l==='w'&&G.vt===2})}
// o que a magia faz na hora: efeito que fica ligado, cura, ataque ou dano com salvaguarda. o = {como, slot, eu, max}; sem o, é o botão Ataque ou Dano da carta
function zCast(c,R,s,lvl,o){if(s.id==='divine-smite'&&o){zSmiteD(c,lvl);return}const Z=spRoll(c,R,s,lvl),t=s.n+(s.lv?' ('+ord(lvl)+')':''),sv=spSv(s,Z),como=o&&o.como||'';
 if(o&&EFX[s.id]&&!EFX[s.id].mal&&(!EFX[s.id].e||EFX[s.id].e===ZE)){zEfLiga(c,s.id,{l:lvl,m:1,perg:1,eu:o.eu,tx:/acabou|não foi/.test(como)?como:''});return}
 const Bn=zSpB(c,R,s,Z.K),nt=[Z.nr>1&&!s.at?Z.nr+' '+s.nw+'s':'',s.nt,sv,...zMaisN(Bn.um)].filter(Boolean).join(' · ');
 // Sobrecarga (mago 14): dano máximo nas magias de 1º a 5º círculo
 const sb=!!(c.px.sobre&&Z.dm&&s.lv&&lvl<=5&&Z.K&&Z.K.id==='mag'&&lvS(c,'mag')>=14&&!(o&&s.ap));
 const depois=()=>{if(!sb)return;delete c.px.sobre;const q=c.ru.sobre=nn(c.ru.sobre)+1;save();zRender();if(q>1)setTimeout(()=>zPerg('Sobrecarga','É o '+q+'º uso desde o último descanso longo: você sofre '+q*lvl+'d12 de dano necrótico, que ignora resistência e imunidade.',[['r','Rolar e descontar dos PV']],()=>{const v=zDmg('Sobrecarga: você sofre',q*lvl+'d12','dano necrótico');if(v)zPerde(c,v)}),900)};
 const atk=(n,um)=>()=>{const L=Bn.cada.concat(um?Bn.um:[]),A={t:n,b:Z.at,k:['atk','mg','mg:'+(Z.K?Z.K.id:'')],dd:R.dd.atk,mg:20,dn:dice(Z.dm)||String(Z.dm||''),d:0,G:L.map(x=>({e:String(x[0]),n:x[1]})),dt:'Dano',nd:[]};
  // 2024: Marca do Predador e Danação valem para qualquer jogada de ataque
  if(!R.e14){if(c.ef['hunters-mark'])A.G.push({e:lvOf(c,'pat')>=20?'1d10':'1d6',n:efN('hunters-mark')});if(c.ef.hex)A.G.push({e:'1d6',n:efN('hex')})}
  zAtaque(c,R,A)};
 if(o&&(s.ap||!Z.dm&&!Z.hl)){zTok(s.n+': '+(como||'conjurada')+(s.ap?'. O dano vem depois: use o botão '+(s.at?'Ataque':'Rolar dano'):''),!s.ap&&sv);return}
 if(Z.hl&&Z.dm){zPerg(t,'O que a magia faz agora?',[['hl','Curar '+Z.hl],['dm','Dano '+Z.dm]],k=>{if(k==='hl')zCuraMg(c,R,s,Z,lvl,o,t);else zDmg(t,Z.dm,nt)});return}
 if(Z.hl){zCuraMg(c,R,s,Z,lvl,o,t);return}
 if(s.at){
  if(Z.nr>1)zMany(t,Array.from({length:Z.nr},(_,i)=>[s.nw.charAt(0).toUpperCase()+s.nw.slice(1)+' '+(i+1),atk(t+' · '+s.nw+' '+(i+1)+' de '+Z.nr,!i)]),'Cada '+s.nw+' pode ir em um alvo diferente.'+(Bn.um.length?' '+zMaisN(Bn.um).join(' e ')+' entra só no primeiro.':''));
  else if(Z.ex)zMany(t,[['Ataque',atk(t,1)],[s.xn,()=>zDmg(t+' · '+s.xn.toLowerCase(),Z.ex,sv)]]);
  else atk(t,1)();if(como&&/acabou|não foi/.test(como))zTok(como);return}
 if(Z.dm){zDmg(t,zMais(Z.dm,Bn.cada.concat(Bn.um)),[sb?'Sobrecarga: dano máximo':'',nt].filter(Boolean).join(' · '),{max:sb});zTok(sv,como);depois()}}
// botão Dano da carta: só o dano, com os bônus da classe
function zSpDm(c,R,s,lv){const Z=spRoll(c,R,s,lv),B=zSpB(c,R,s,Z.K);zDmg(s.n+(s.lv?' ('+ord(lv)+')':'')+' · dano',zMais(Z.dm,B.cada.concat(B.um)),[spSv(s,Z),...zMaisN(B.cada.concat(B.um))].filter(Boolean).join(' · '))}
// cura de magia: pergunta quem recebe, soma Discípulo da Vida, usa o máximo com Cura Suprema e aplica em você quando for o caso
function zCuraMg(c,R,s,Z,lvl,o,t){const e14=R.e14,cv=lvS(c,'cle'),slot=!!(o&&o.slot);
 // Vitalidade Vazia e parecidas: PV temporários em quem conjura
 if(s.hw){const v=zDmg(t+' · '+s.hw,Z.hl,o&&o.max?'Vigor Ínfero: resultado máximo':'',{max:!!(o&&o.max)});if(v&&/tempor/.test(s.hw))zTok(zPvt(c,v));return}
 const di=cv>=(e14?1:3)&&s.lv&&(e14||slot)?2+lvl:0,mxc=cv>=17,nt=[di?'Discípulo da Vida +'+di:'',mxc?'Cura Suprema: máximo dos dados':''],mass=/mass|prayer|celestial/.test(s.id);
 const vai=q=>{const eu=q!=='ou',esp=eu&&!!c.ef['beacon-of-hope'],v=zDmg(t+' · cura',Z.hl+(di?'+'+di:''),[...nt,esp&&!mxc?efN('beacon-of-hope')+': máximo dos dados':''].filter(Boolean).join(' · '),{max:mxc||esp});if(!v)return;const tx=[];
  if(eu)tx.push('+'+zCuraEu(c,v)+' PV em você');
  // Curandeiro Abençoado: curar os outros também cura você
  if(q!=='eu'&&cv>=6&&s.lv&&(e14||slot)){const w=zCuraEu(c,2+lvl);tx.push('Curandeiro Abençoado: +'+w+' PV em você')}
  zTok(tx,/acabou/.test(o&&o.como||'')&&o.como)};
 zPerg(t,'Quem recebe a cura?',[['eu','Eu'],['ou',mass?'Outras pessoas':'Outra pessoa','']].concat(mass?[['to','Eu e outras pessoas','']]:[]),vai)}
// perde PV: primeiro os temporários. Devolve os textos do que aconteceu
function zPerde(c,v,crit){const R=zCalc(c),tp=Math.min(c.r.tpv,v),real=v-tp,tx=[];c.r.tpv-=tp;
 if(tp)tx.push(tp+' dos temporários');
 if(R.cur.pv<=0){if(real){const n=crit?2:1;c.ds.f=Math.min(3,c.ds.f+n);tx.push(real>=R.pvMax?'morte instantânea: dano igual ou maior que os seus PV máximos':n===2?'duas falhas contra a morte':'uma falha contra a morte')}}
 else if(real){let p=R.cur.pv-real;if(p<=0&&-p<R.pvMax&&c.ef['death-ward']){p=1;zEfOff(c,'death-ward');tx.push(efN('death-ward')+': você fica com 1 PV')}c.r.pv=Math.max(0,p);if(p<=0){c.ds={s:0,f:0};tx.push(-p>=R.pvMax?'morte instantânea: o dano que sobrou é igual ou maior que os seus PV máximos':'0 PV: você cai');const q=zConcOff(c);if(q)tx.push('a concentração em '+q+' acabou')}}
 save();zRender();return tx}
// ---------- botão Usar dos recursos ----------
// gasta q usos do recurso k; sem usos, avisa e devolve false
function zGasta(c,k,q){const R=zCalc(c),r=R.res.find(x=>x.k===k);if(!r)return false;if(r.max>=99)return true;const l=zLeft(c,R,k);if(l<q){zTok(r.n+': '+(l?'só resta'+(l>1?'m ':' ')+l:'sem usos'));return false}c.ru[k]=nn(c.ru[k])+q;return true}
// ganha um espaço de magia: primeiro devolve um gasto; sem gastos, cria um a mais, que some no descanso longo
const zEspMais=(c,l)=>{if(c.su[l-1]>0)c.su[l-1]--;else c.sx[l-1]++};
// janela com um número e botões
const zNum=(t,tx,lb,v,bt,fn)=>{zPk({t,items:[],form:`${tx?`<p class="ytip" style="margin-top:0">${esc(tx)}</p>`:''}<label>${esc(lb)}</label><input id="znum" type="number" inputmode="numeric" min="0" value="${v}" aria-label="${esc(lb)}"><div class="zbts">${bt.map(([k,n,cl])=>`<button type="button" class="btn${cl==null?' r':cl}" data-zpk="${k}">${esc(n)}</button>`).join('')}</div>`,on:k=>{const i=document.getElementById('znum'),q=nn(i&&i.value);zPkClose();fn(q,k)}});
 setTimeout(()=>{const i=document.getElementById('znum');if(i)try{i.focus();i.select()}catch(e){}},60)};
const CFE=[0,2,3,5,6,7],CFN=[0,2,3,5,7,9]; // Pontos de Feitiçaria para criar cada espaço, e o nível de Feiticeiro que 2024 pede
// o que dá para fazer com cada recurso: [{n: nome, s: o que faz, q: quantos usos gasta, go}]. Uma opção só: o botão já faz
function zUsos(c,R,k){const e14=R.e14,M=R.m,nv=id=>lvOf(c,id),ns=id=>lvS(c,id),O=[];
 const cd=id=>(R.cast.find(x=>x.id===id)||{}).cd||8+R.pb+M[/^(pal|bru|fei|brd)$/.test(id)?'car':'sab'],sm=x=>x?(x>0?'+':'-')+Math.abs(x):'',num=x=>x===1?'uma criatura':x+' criaturas';
 const add=(n,s,q,go)=>O.push({n,s,q,go:()=>{if(q&&!zGasta(c,k,q))return;save();zRender();if(go)go()}});
 const cura=(n,e,s,q,o)=>add(n,s,q,()=>{const v=zDmg(n,e,'PV recuperados',o);zTok('+'+zCuraEu(c,v)+' PV em você')});
 const rola=(n,e,s,q,o)=>add(n,s,q,()=>zDmg(n,e,s,o));
 const diz=(n,s,q)=>add(n,s,q,()=>zTok(n+': '+s));
 const tpv=(n,v,s,q)=>add(n,s,q,()=>zTok(n+': '+zPvt(c,v)));
 // usos que são uma magia sem gastar espaço: conjura direto
 const mg=Object.keys(R.gs).filter(id=>R.gs[id].fr.some(f=>(f.k||f)===k));
 if(mg.length){if(mg.length===1){const s=ZD.SP[mg[0]];O.push({n:s.n,s:'conjura sem gastar espaço',q:0,go:()=>zConj(c,zCalc(c),s,'k:'+k)})}return O}
 if(/^arc\d$/.test(k)){const l=+k.slice(3);c.sp.map(id=>ZD.SP[id]).filter(s=>s&&s.lv===l&&s.cls.includes('bru')).forEach(s=>O.push({n:s.n,s:ord(l)+' círculo',q:0,go:()=>zConj(c,zCalc(c),s,'a')}));return O}
 const T=R.tg.find(t=>t.k===k);if(T){O.push({n:T.n,s:T.t,q:0,go:()=>zTgLiga(c,zCalc(c),k)});return O}
 const mxc=lvS(c,'cle')>=17,rr={
 folego(){const n=e14?'Retomar o Fôlego':'Recuperar Fôlego',e='1d10+'+nv('gue');cura(n,e,'você recupera '+e+' PV',1);if(!e14&&nv('gue')>=2)rola('Mente Tática','1d10','some no teste de atributo que falhou; se ainda falhar, devolva o uso',1)},
 surto(){diz('Surto de Ação','uma ação a mais neste turno'+(e14?'':', menos Usar Magia'),1)},
 indo(){const b=e14?0:nv('gue');AK.forEach(a=>add('Salvaguarda de '+AN[a],'refaz com '+sg(R.sv[a].b+b),1,()=>{const Q=zCalc(c);zTeste(c,Q,zTst(c,Q,'sv:'+a,{t:'Indomável: '+AN[a],b:Q.sv[a].b+b}))}))},
 pint(){if(zLeft(c,R,'pint'))diz('Presença Intimidante','criaturas à sua escolha a até 9 m: salvaguarda de SAB CD '+(8+R.pb+M.for)+' ou ficam Amedrontadas por 1 minuto',1);else O.push({n:'Recuperar com 1 Fúria',s:'gasta um uso de Fúria e devolve a Presença Intimidante',q:0,go:()=>{if(!zGasta(c,'furia',1))return;c.ru.pint=0;save();zRender();zTok('Presença Intimidante de volta')}})},
 fpers(){add('Fúria Persistente','ao rolar Iniciativa: recupera todas as Fúrias',1,()=>{c.ru.furia=0;save();zRender();zTok('Fúrias recuperadas')})},
 insp(){const L=CLS('brd').lv[nv('brd')-1],e='1d'+L.bd;diz('Inspirar um aliado',e14?'por 10 minutos, ele pode somar '+e+' em um teste, ataque ou salvaguarda':'por 1 hora, ele pode somar '+e+' quando falhar em um Teste de D20',1);
  if(ns('brd')>=3)rola('Palavras de Interrupção',e,'subtraia da jogada da criatura',1);if(ns('brd')>=14)rola('Perícia Inigualável',e,e14?'some no seu teste de atributo':'some no teste ou ataque que falhou; se ainda falhar, devolva o uso',1);
  if(!e14&&nv('brd')>=5&&nn(c.ru.insp)>0)O.push({n:'Recuperar um uso',s:'gasta um espaço de magia',q:0,go:()=>zEspPk(c,zCalc(c),'Fonte de Inspiração','Qual espaço gastar?',1,9,()=>{c.ru.insp=Math.max(0,nn(c.ru.insp)-1);save();zRender();zTok('1 uso de Inspiração de volta')})})},
 canal(){const x=cd('cle'),n=nv('cle');
  if(n>=2){if(!e14){const d=(n>=18?4:n>=13?3:n>=7?2:1)+'d8'+sm(M.sab);cura('Centelha Divina: curar você',d,'você recupera '+d+' PV',1,{max:mxc});rola('Centelha Divina: curar alguém',d,'PV recuperados, a até 9 m',1,{max:mxc});rola('Centelha Divina: ferir',d,'necrótico ou radiante, salvaguarda de CON CD '+x+' (metade se passar)',1)}
   const ex='salvaguarda de SAB CD '+x+', a até 9 m';if(!e14&&n>=5)rola('Expulsar e Fulminar Mortos-Vivos',Math.max(1,M.sab)+'d8',ex+'; quem falhar sofre este dano radiante',1);
   else diz('Expulsar Mortos-Vivos',ex+(e14&&n>=5?'; quem falhar e tiver ND '+(n>=17?4:n>=14?3:n>=11?2:n>=8?1:'1/2')+' ou menos é destruído':''),1);
   if(ns('cle')>=(e14?2:3))add('Preservar a Vida','divide '+5*n+' PV entre criaturas a até 9 m, sem passar da metade do máximo de cada uma',1,()=>{const Q=zCalc(c),m=Math.max(0,Math.min(5*n,Math.floor(Q.pvMax/2)-Q.cur.pv));zNum('Preservar a Vida','São '+5*n+' PV para dividir. Você pode receber até '+m+'.','Quantos PV são para você?',m,[['ok','Aplicar em mim'],['no','Só nos outros','']],(v,q)=>{if(q==='ok'&&v)zTok('+'+zCuraEu(c,Math.min(v,m))+' PV em você, '+(5*n-Math.min(v,m))+' para os outros')})})}
  if(e14&&nv('pal')>=3)rr.canalp()},
 canalp(){const x=cd('pal');if(!e14)diz('Sentido Divino','por 10 minutos, você sabe onde estão celestiais, ínferos e mortos-vivos a até 18 m',1);
  if(ns('pal')>=3){O.push({n:'Arma Sagrada',s:sg(Math.max(1,M.car))+' nos ataques com uma arma',q:c.ef.armsag?0:1,go:()=>zTgLiga(c,zCalc(c),'armsag')});if(e14)diz('Expulsar o Profano','corruptores e mortos-vivos a até 9 m: salvaguarda de SAB CD '+x,1)}
  if(!e14&&nv('pal')>=9)diz('Repudiar Inimigos',num(Math.max(1,M.car))+' a até 18 m: salvaguarda de SAB CD '+x+' ou '+(M.car>1?'ficam Amedrontadas':'fica Amedrontada')+' por 1 minuto',1)},
 interv(){if(!e14){diz('Intervenção Divina','conjure uma magia de Clérigo de até 5º círculo, sem gastar espaço',1);return}const sim=()=>{c.iv7=7;save()};
  if(nv('cle')>=20)add('Intervenção Divina','dá certo sem rolar; volta em 7 dias',1,()=>{sim();zTok('A sua divindade atende. O mestre decide como')});
  else add('Intervenção Divina','dá certo com '+nv('cle')+' ou menos no d100',1,()=>{const r=zRnd(100),y=r<=nv('cle');if(y)sim();if(window.fcRoll)fcRoll({t:'Intervenção Divina',d:[{f:100,v:r}],b:0,tot:r,tone:y?'crit':'',note:y?'A sua divindade atende! Só volta em 7 dias':'Não foi desta vez. Tente de novo depois de um descanso longo'})})},
 forma(){const n=nv('dru');add('Transformar',e14?'você fica com os PV e as estatísticas da besta':'você ganha '+n+' PV temporários',1,()=>zTok(e14?'Forma Selvagem: use os PV da besta. O que passar deles vem para você':'Forma Selvagem: '+zPvt(c,n)));if(e14)return;
  if(ns('dru')>=3){const d=(n>=14?4:n>=10?3:2)+'d6';add('Auxílio da Terra',d+' necrótico (salvaguarda de CON CD '+cd('dru')+', metade se passar) e '+d+' de cura em uma criatura',1,()=>zMany('Auxílio da Terra',[['Dano necrótico',()=>zDmg('Auxílio da Terra',d,'salvaguarda de CON CD '+cd('dru')+', metade se passar')],['Cura',()=>zDmg('Auxílio da Terra: cura',d,'PV para uma criatura')]]))}
  if(ZD.SP['find-familiar'])diz('Companheiro Selvagem','conjura '+ZD.SP['find-familiar'].n+' sem gastar espaço',1);if(ns('dru')>=14)diz('Santuário Natural','Cobertura Parcial para você e os aliados num Cubo de 4,5 m, por 1 minuto',1);
  if(n>=5&&!zLeft(c,R,'forma'))O.push({n:'Recuperar um uso',s:'gasta um espaço de magia',q:0,go:()=>zEspPk(c,zCalc(c),'Ressurgimento Selvagem','Qual espaço gastar?',1,9,()=>{c.ru.forma=Math.max(0,nn(c.ru.forma)-1);save();zRender();zTok('1 uso de Forma Selvagem de volta')})})},
 ress(){add('Ressurgimento Selvagem','gasta 1 Forma Selvagem e ganha um espaço de 1º círculo',0,()=>{if(!zLeft(c,zCalc(c),'ress')){zTok('Já usado: volta no descanso longo');return}if(!zGasta(c,'forma',1))return;zGasta(c,'ress',1);zEspMais(c,1);save();zRender();zTok('Você ganhou um espaço de 1º círculo')})},
 natm(){const l=Math.min(4,zLeft(c,R,'forma'));for(let i=1;i<=l;i++)add(i+(i>1?' usos':' uso')+' de Forma Selvagem','viram um espaço de '+ord(2*i)+' círculo',1,()=>{if(!zGasta(c,'forma',i))return;zEspMais(c,2*i);save();zRender();zTok('Você ganhou um espaço de '+ord(2*i)+' círculo')})},
 recn(){O.push({n:'Recuperação Natural',s:'no fim de um descanso curto',q:0,go:()=>zRecPk(c,'recn',Math.ceil(nv('dru')/2))})},rec(){O.push({n:'Recuperação Arcana',s:'no fim de um descanso curto',q:0,go:()=>zRecPk(c,'rec',Math.ceil(nv('mag')/2))})},
 chi(){const n=nv('mon'),x=cd('mon'),de=zArma(c,R,{n:'Desarmado',at:'for',p:true,dn:'1',ty:e14?'concussão':'contundente',pr:'',id:''}),g=!e14&&n>=10?3:2,tor=e14?'Rajada de Golpes':'Torrente de Golpes';
  add(tor,g+' ataques desarmados como ação bônus ('+sg(de.b)+', '+zDtx(de)+')',1,()=>zMany(tor,Array.from({length:g},(_,i)=>['Golpe '+(i+1),()=>{const Q=zCalc(c),A=zArma(c,Q,{n:'Desarmado',at:'for',p:true,dn:'1',ty:e14?'concussão':'contundente',pr:'',id:''});A.t=tor+' · golpe '+(i+1);zAtaque(c,Q,A)}])));
  add('Defesa Paciente',(e14?'Esquivar':'Desengajar e Esquivar')+' como ação bônus'+(!e14&&n>=10?' e 2'+R0ma(n)+' PV temporários':''),1,()=>{if(!e14&&n>=10){const v=zDmg('Defesa Paciente','2'+R0ma(n),'PV temporários');zTok(zPvt(c,v))}else zTok('Defesa Paciente: '+(e14?'Esquivar':'Desengajar e Esquivar')+' como ação bônus')});
  diz('Passo do Vento',(e14?'Desengajar ou Disparada':'Desengajar e Disparada')+' como ação bônus, e o salto dobra',1);
  if(n>=3){const d='1d10'+sm(M.des+n);rola(e14?'Defletir Projéteis':'Defletir Ataques',d,'tire do dano que você sofreu (reação)',0);if(!e14)rola('Devolver o ataque','2'+R0ma(n)+sm(M.des),'se o dano caiu a 0: salvaguarda de DES CD '+x+' ou o alvo sofre este dano',1)}
  if(n>=4)diz('Queda Lenta','reduz o dano da queda em '+5*n+' (reação)',0);if(n>=5)diz(e14?'Ataque Atordoante':'Golpe Atordoante','salvaguarda de CON CD '+x+' ou o alvo fica Atordoado'+(e14?'':'; se passar, metade do deslocamento e vantagem no próximo ataque contra ele'),1);
  if(n>=14)O.push({n:'Refazer uma salvaguarda',s:e14?'Alma de Diamante':'Sobrevivente Disciplinado',q:1,go:()=>zPerg('Refazer uma salvaguarda','Custa 1 ponto e vale a nova jogada.',AK.map(a=>[a,AN[a]+' '+sg(R.sv[a].b),'']),a=>{if(!zGasta(c,'chi',1))return;save();zRender();const Q=zCalc(c);zTeste(c,Q,zTst(c,Q,'sv:'+a))})});
  if(ns('mon')>=17)e14?rola('Palma Vibrante','10d10','salvaguarda de CON CD '+x+': se falhar, o alvo cai a 0 PV; se passar, sofre este dano necrótico',3):rola('Palma Vibrante','10d12','ao encerrar as vibrações: salvaguarda de CON CD '+x+', metade do dano energético se passar',4);
  const df=R.tg.find(t=>t.k==='defsup');if(df)O.push({n:df.n,s:df.t,q:df.on?0:df.ki,go:()=>zTgLiga(c,zCalc(c),'defsup')})},
 metab(){const e='1'+R0ma(nv('mon'))+'+'+nv('mon');add('Metabolismo Incomum','ao rolar Iniciativa: todos os Pontos de Foco e '+e+' PV',1,()=>{c.ru.chi=0;const v=zDmg('Metabolismo Incomum',e,'PV recuperados');zTok('Pontos de Foco de volta','+'+zCuraEu(c,v)+' PV')})},
 integ(){const e=e14?String(3*nv('mon')):'1'+R0ma(nv('mon'))+sm(M.sab);cura('Integridade Corporal',e,'você recupera '+e+' PV',1)},
 sent(){diz('Sentido Divino','você sabe onde estão celestiais, corruptores e mortos-vivos a até 18 m',1)},
 maos(){const n=e14?'Cura pelas Mãos':'Mãos Consagradas',l=zLeft(c,R,'maos');if(l)O.push({n,s:'cura até '+l+' PV com um toque',q:0,go:()=>zNum(n,'Restam '+l+' pontos na reserva. Tirar '+(e14?'um veneno ou uma doença':'a condição Envenenado')+' custa 5.','Quantos pontos?',Math.min(l,Math.max(1,R.pvMax-R.cur.pv)),[['eu','Curar você'],['ou','Curar outra pessoa',''],['ve','Tirar '+(e14?'veneno ou doença':'Envenenado')+' (5)','']],(v,q)=>{if(q==='ve'){if(!zGasta(c,'maos',5))return;const i=c.cond.indexOf('Envenenado');save();zRender();if(i>=0)zPerg(n,'Era você que estava Envenenado?',[['s','Sim'],['n','Não, outra pessoa','']],z=>{if(z==='s'){c.cond=c.cond.filter(y=>y!=='Envenenado');save();zRender()}zTok(n+': veneno encerrado')});else zTok(n+': '+(e14?'veneno ou doença encerrados':'Envenenado encerrado'));return}
   if(q==='eu')v=Math.min(v,zCalc(c).pvMax-zCalc(c).cur.pv);if(!v)return;if(!zGasta(c,'maos',v))return;if(q==='eu')zTok(n+': +'+zCuraEu(c,v)+' PV em você');else{save();zRender();zTok(n+': +'+v+' PV na outra pessoa')}})})},
 toque(){diz('Toque Purificador','encerra uma magia em você ou em uma criatura voluntária',1)},
 incans(){const e='1d8+'+Math.max(1,M.sab);add('Incansável',e+' PV temporários',1,()=>zTok(zPvt(c,zDmg('Incansável',e,'PV temporários'))))},
 veu(){add('Véu da Natureza','Invisível até o fim do seu próximo turno',1,()=>{if(!c.cond.includes('Invisível'))c.cond.push('Invisível');save();zRender();zTok('Você está Invisível. Tire a condição no fim do seu próximo turno')})},
 feit(){const n=nv('fei'),l=zLeft(c,R,'feit');
  (CLS('fei').opt||[]).filter(o=>c.inv2.includes(o.n)).forEach(o=>{const s='aplique na magia que está conjurando';
   if(/iguais ao círculo/.test(o.rq||'')){const mx=Math.max(R.slots.reduce((a,v,i)=>v?i+1:a,0),R.pact?R.pact.lv:0);O.push({n:o.n,s:'custa o círculo da magia em pontos (1 num truque)',q:0,go:()=>{if(l<1){zTok('Pontos de Feitiçaria: sem usos');return}zPerg(o.n,'Qual é o círculo da magia?',[[0,'Truque · 1 ponto','']].concat(Array.from({length:Math.min(mx,l)},(_,i)=>[i+1,ord(i+1)+' círculo · '+(i+1)+' ponto'+(i?'s':''),''])),q=>{q=Math.max(1,+q);if(!zGasta(c,'feit',q))return;save();zRender();zTok(o.n+': '+s)})}});return}
   diz(o.n,s,+(/Custo:\s*(\d+)/.exec(o.t||'')||/(\d+)/.exec(o.rq||'')||[])[1]||1)});
  for(let i=1;i<=5;i++)if((e14||n>=CFN[i])&&CFE[i]<=l)add('Criar espaço de '+ord(i)+' círculo','some no descanso longo',CFE[i],()=>{zEspMais(c,i);save();zRender();zTok('Você ganhou um espaço de '+ord(i)+' círculo')});
  if(nn(c.ru.feit)>0&&zEsp(c,R).length)O.push({n:'Converter um espaço em pontos',s:'ganha o círculo do espaço em pontos',q:0,go:()=>zEspPk(c,zCalc(c),'Converter em pontos','Qual espaço gastar?',1,9,q=>{const g=Math.min(q,nn(c.ru.feit));c.ru.feit-=g;save();zRender();zTok('+'+g+' Ponto'+(g>1?'s':'')+' de Feitiçaria')})});
  const er=R.tg.find(t=>t.k==='elemres');if(er)O.push({n:er.n,s:er.t,q:er.on?0:1,go:()=>zTgLiga(c,zCalc(c),'elemres')});
  if(e14&&ns('fei')>=18)diz('Presença Dracônica','criaturas hostis a até 18 m: salvaguarda de SAB CD '+cd('fei')+' ou ficam Enfeitiçadas ou Amedrontadas, por 1 minuto (concentração)',5)},
 rfeit(){const q=Math.min(Math.floor(nv('fei')/2),nn(c.ru.feit));if(!q&&zLeft(c,R,'rfeit')){O.push({n:'Restauração Feiticeira',s:'no fim de um descanso curto',q:0,go:()=>zTok('Você ainda tem todos os Pontos de Feitiçaria')});return}
  add('Restauração Feiticeira','no fim de um descanso curto: +'+q+' ponto'+(q===1?'':'s'),1,()=>{c.ru.feit=nn(c.ru.feit)-q;save();zRender();zTok('+'+q+' Ponto'+(q>1?'s':'')+' de Feitiçaria')})},
 golpes(){diz('Golpe de Sorte',e14?'o ataque que errou acerta, ou o d20 do teste de atributo que falhou vale 20':'o d20 do teste que falhou vale 20',1)},
 astu(){const n=R.pact?R.pact.n:0,q=nv('bru')>=20?n:Math.ceil(n/2);add('Astúcia Mágica','rito de 1 minuto: recupera '+(q===1?'1 espaço':q+' espaços')+' de pacto',1,()=>{c.pu=Math.max(0,c.pu-q);save();zRender();zTok('Espaços de pacto de volta')})},
 mest(){add('Mestre Místico','1 minuto: recupera todos os espaços de pacto',1,()=>{c.pu=0;save();zRender();zTok('Espaços de pacto de volta')})},
 btene(){const v=Math.max(1,M.car+nv('bru'));tpv('Bênção do Tenebroso',v,'ao derrubar um inimigo: '+v+' PV temporários',1)},
 sorte(){rola(e14?'Sorte do Tenebroso':'A Sorte do Próprio Tenebroso','1d10','some no teste de atributo ou na salvaguarda',1)},
 lanc(){const n=e14?'Arremessar pelo Inferno':'Lançar no Inferno',s=e14?'psíquico, se o alvo não for um corruptor':'psíquico, se falhar em CAR CD '+cd('bru')+' e não for um Ínfero';if(zLeft(c,R,'lanc'))rola(n,e14?'10d10':'8d10',s,1);else if(!e14&&R.pact&&c.pu<R.pact.n)O.push({n:'Recuperar o uso',s:'gasta um espaço de pacto',q:0,go:()=>{c.pu++;c.ru.lanc=0;save();zRender();zTok(n+' de volta')}})},
 sopro(){rola(e14?'Arma de Sopro':'Ataque de Sopro',R.sop,((D().drac.find(y=>y[0]===c.drac)||[])[1]||'').toLowerCase()+(c.drac?', s':'s')+'alvaguarda de '+AB[R.sosv]+' CD '+(8+R.pb+M.con)+', metade se passar',1)},
 pedra(){diz('Conhecimento de Pedras','Sentido Sísmico de 18 m por 10 minutos, tocando uma superfície de pedra',1)},
 anc(){const L=R.ln;if(!L)return;const n=L.n.replace(/ \(.*$/,'');({nuv:()=>diz(n,'teletransporte de até 9 m para um lugar que você veja',1),fog:()=>rola(n,'1d10','ígneo a mais no alvo que você acertou',1),gel:()=>rola(n,'1d6','gélido a mais, e −3 m no deslocamento do alvo até o seu próximo turno',1),col:()=>diz(n,'o alvo Grande ou menor que você acertou fica Caído',1),ped:()=>rola(n,'1d12'+sm(M.con),'tire do dano que você sofreu (reação)',1),tem:()=>rola(n,'1d8','trovejante em quem causou dano a você, a até 18 m (reação)',1)}[L.id]||(()=>{}))()},
 potvit(){const v=Math.max(0,2*M.sab);tpv('Conjuração Potente',v,'ao causar dano com um truque: '+v+' PV temporários',1)},
 adren(){tpv('Pico de Adrenalina',R.pb,'Disparada como ação bônus e '+R.pb+' PV temporários',1)},
 impl(){const n=e14?'Resistência Implacável':'Vigor Implacável';add(n,'ao cair a 0 PV sem morrer na hora: fica com 1 PV',0,()=>{if(zCalc(c).cur.pv>0){zTok(n+': só quando você cai a 0 PV');return}if(!zGasta(c,'impl',1))return;zCuraEu(c,1);zTok(n+': você fica com 1 PV')})},
 sobrv(){const v=5+M.con;add('Sobrevivente','no começo do turno, com metade dos PV ou menos: +'+v+' PV',0,()=>{const Q=zCalc(c);if(!Q.cur.pv||Q.cur.pv>Q.pvMax/2){zTok('Sobrevivente: só com metade dos PV ou menos, e pelo menos 1');return}zTok('Sobrevivente: +'+zCuraEu(c,v)+' PV')})}};
 if(rr[k])rr[k]();return O}
const R0ma=n=>{const m=CLS('mon');return m?m.lv[n-1].ma.replace(/^1/,''):'d4'};
// aperta Usar: uma opção faz na hora; várias abrem a lista
function zUsaPk(c,k){const R=zCalc(c),r=R.res.find(x=>x.k===k),L=zUsos(c,R,k),l=zLeft(c,R,k);if(!r||!L.length)return;if(L.length===1){L[0].go();return}
 const un=/^(chi|feit)$/.test(k)?'ponto':'uso';
 zPk({t:r.n+(r.max<99?' · '+l+' de '+r.max:''),items:[],form:L.map((o,i)=>`<div class="zres"><div><b>${esc(o.n)}</b><small>${esc(o.s)}${o.q?(o.s?' · ':'')+o.q+' '+un+(o.q>1?'s':''):''}</small></div><div class="zresr"><button type="button" class="btn${o.q>l?'':' r'}" data-zpk="${i}"${o.q>l?' disabled':''}>Usar</button></div></div>`).join(''),on:i=>{zPkClose();L[+i].go()}})}
// Recuperação Arcana e Natural: escolhe os espaços até o total de círculos
function zRecPk(c,k,mx,sel){const R=zCalc(c);if(!zLeft(c,R,k)){zTok('Já usada: volta no descanso longo');return}sel=sel||{};const usa=Object.keys(sel).reduce((s,l)=>s+l*sel[l],0),L=[1,2,3,4,5].filter(l=>c.su[l-1]>0);
 if(!L.length){zTok('Nenhum espaço de até 5º círculo gasto');return}
 zPk({t:R.res.find(x=>x.k===k).n,items:[],form:`<p class="ytip" style="margin-top:0">Recupere espaços gastos até somar <b>${mx}</b> círculo${mx>1?'s':''}. Escolhido: <b>${usa}</b>.</p>${L.map(l=>`<div class="zres"><div><b>${ord(l)} círculo</b><small>${c.su[l-1]} gasto${c.su[l-1]>1?'s':''}</small></div><div class="zresr"><button type="button" class="btn" data-zpk="-${l}"${sel[l]?'':' disabled'} aria-label="Tirar um de ${ord(l)}">−</button><b>${sel[l]||0}</b><button type="button" class="btn" data-zpk="+${l}"${(sel[l]||0)<c.su[l-1]&&usa+l<=mx?'':' disabled'} aria-label="Pôr um de ${ord(l)}">+</button></div></div>`).join('')}<div class="zbts"><button type="button" class="btn r" data-zpk="ok"${usa?'':' disabled'}>Recuperar</button></div>`,
  on:q=>{if(q==='ok'){zPkClose();if(!zGasta(c,k,1))return;Object.keys(sel).forEach(l=>{c.su[l-1]=Math.max(0,c.su[l-1]-sel[l])});save();zRender();zTok('Espaços recuperados: '+Object.keys(sel).filter(l=>sel[l]).map(l=>sel[l]+' de '+ord(l)).join(', '));return}
   const l=+q.slice(1);sel[l]=Math.max(0,(sel[l]||0)+(q[0]==='-'?-1:1));zRecPk(c,k,mx,sel)}})}
// ---------- pedacinhos de interface ----------
const zBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const zStep=(path,val,o={})=>`<div class="st clst"><button type="button" data-zx="st" data-p="${path}" data-d="-1" aria-label="Diminuir ${esc(o.lb||'')}"${o.dn?' disabled':''}>−</button><input value="${val}" readonly inputmode="none" aria-label="${esc(o.lb||path)}"><button type="button" data-zx="st" data-p="${path}" data-d="1" aria-label="Aumentar ${esc(o.lb||'')}"${o.up?' disabled':''}>+</button></div>`;
const zIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-zk="${p}"${o.n?' data-zn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const zTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-zk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const zSel=(p,v,opts,lb)=>`<select data-zk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l,dis]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}${dis?' disabled':''}>${esc(l)}</option>`}).join('')}</select>`;
const zChk=(p,on,lb)=>`<label class="fck"><input type="checkbox" data-zk="${p}" ${on?'checked':''}> ${lb}</label>`;
// botão que rola um teste: k = 'at:for', 'sk:Nome', 'sv:des' ou 'ini' (veja zTst)
const zRt=k=>`data-zx="tst" data-k="${esc(k)}"`;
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
 h+=zBox('Atributos',`${slimSw(c.semlim,'data-zx="slim"')}<div class="yat">${AK.map(k=>`<div class="yac"><button type="button" class="yam" ${zRt('at:'+k)} aria-label="Rolar ${AN[k]}">${sg(R.m[k])}${zVi(R,['at','at:'+k])}</button><b>${AB[k]} ${R.a[k]}</b>${zStep('a.'+k,c.a[k],{dn:c.a[k]<=1,up:c.a[k]>=(c.semlim?99:30),lb:AN[k]})}${R.rb[k]?`<small class="zrb">+${R.rb[k]} ${R.e14?'da raça':'do antecedente'}${R.lim[k]?' (parou no limite de 20)':''}</small>`:''}${R.at[k]!==R.m[k]-R.ex?`<small class="zrb">teste ${sg(R.at[k])}</small>`:''}<button type="button" class="ysv${R.sv[k].p?' on':''}" ${zRt('sv:'+k)}>Salvag. ${sg(R.sv[k].b)}${zVi(R,['sv','sv:'+k])}</button></div>`).join('')}</div>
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
 let h=zBox('Perícias',`<p class="ytip">Toque no valor para rolar. P = proficiente, E = especialização (proficiência dobrada).${c.exa?' Exaustão já descontada.':''}${lvOf(c,'brd')>=2?' '+(R.e14?'Versatilidade':'Pau pra Toda Obra')+': metade da proficiência nas outras perícias, já somada.':''} As que vêm do antecedente, da raça ou de uma invocação já entram marcadas.</p>`+
  AK.filter(a=>SKL.some(s=>s[1]===a)).map(a=>`<div class="ypg"><div class="ypgh">${AN[a]}</div>${SKL.filter(s=>s[1]===a).map(([n])=>{const s=R.sk[n],nm=skN(n);return `<div class="ysk"><button type="button" class="ysv2" ${zRt('sk:'+n)}>${sg(s.b)}${zVi(R,['at','at:'+s.a,'sk:'+n])}</button><span class="ysn"><b>${nm}</b>${s.fx?`<small>${esc(s.fx.join(', '))}</small>`:''}</span><span class="ytg"><button type="button" class="ftg${s.p===1?' on':''}" data-zx="prof" data-n="${esc(n)}" data-v="1" aria-pressed="${s.p===1}" aria-label="Proficiente em ${n}">P</button><button type="button" class="ftg${s.p===2?' on':''}" data-zx="prof" data-n="${esc(n)}" data-v="2" aria-pressed="${s.p===2}" aria-label="Especialista em ${n}">E</button></span><input class="yso" data-zk="pk.${esc(n)}.o" data-zn="1" type="number" inputmode="numeric" value="${c.pk[n].o||''}" placeholder="+0" aria-label="Outros bônus em ${n}"></div>`}).join('')}</div>`).join(''));
 const K=CLS(c.cls[0].id);
 h+=zBox('Proficiências e idiomas',`${K?`<p class="ytip">${esc((K.info['PROFICIÊNCIAS']||'').replace(/\s+/g,' '))}</p>`:''}${BG(c.bg)?(R.e14?`<p class="ytip">${esc(c.bg)}: ${esc(BG(c.bg).per.join(' e '))}${BG(c.bg).idi?', '+esc(BG(c.bg).idi):''}. A sua raça diz quais idiomas você fala.</p>`:`<p class="ytip">${esc(c.bg)}: ${esc(BG(c.bg).per.join(' e '))}, mais ${esc(BG(c.bg).fer)}. Toda espécie fala Comum e mais dois idiomas à escolha.</p>`):''}${zTx('Armas, armaduras e ferramentas','prof',c.prof,'Ex.: armas simples e marciais, armaduras leves, ferramentas de ladrão',2)}${zTx('Idiomas','idi',c.idi,'Comum e…',2)}`);
 return h}
// arma à distância? Pela lista de armas ou, nas livres, pela munição
const zDist=w=>{if(w.di!=null)return !!w.di;const x=wBase(w);return x?/distância/i.test(x[1]):/muni[cç][aã]o/i.test(w.pr||'')};
// dano, descanso, dados de vida e ajustes, fora da aba (a janela é do ficha.js)
window.dndRec=c=>{const R=zCalc(c),e14=R.e14,F=Object.keys(R.dvs).map(Number).sort((x,y)=>y-x);return `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn r" data-zx="dano">Sofrer dano</button><button type="button" class="btn" data-zx="cura">Curar</button><button type="button" class="btn" data-zx="rdv">Gastar dado de vida</button></div>
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-zx="dcurto">Descanso curto</button><button type="button" class="btn" data-zx="dlongo">Descanso longo</button></div>
  <div><label>Dados de Vida</label><div class="zdv">${F.map(f=>`<span>${R.dvs[f]}d${f}</span>`).join(' + ')}</div><small class="mut">${R.nv-c.r.dv} de ${R.nv} disponíveis${F.length>1?' ('+F.map(f=>(R.dvs[f]-R.dvu[f])+'d'+f).join(' + ')+')':''}</small></div>
  <div class="g2" style="margin-top:10px">${zIn('PV extra','x.pv',c.x.pv,{n:1})}<div class="ywp-p">${zChk('insp',c.insp,e14?'Inspiração':'Inspiração Heroica')}</div></div>
  <p class="ytip">A ficha usa o dado de vida máximo no 1º nível e ${R.hp.rol?'o valor rolado':'a média'} nos seguintes${c.raca==='anao'?(e14?', mais +1 por nível (Robustez Anã)':', mais +1 por nível (Tenacidade Anã)'):''}${R.drc?', mais +1 por nível de feiticeiro (Resiliência Dracônica)':''}${R.pvE?', mais +'+R.pvE+' de magias ligadas':''}${e14&&c.exa>=4?'. Exaustão 4 ou mais: PV máximo pela metade':''}.${R.hp.rol?' Com “Rolar no site”, os níveis rolados entram no lugar da média.':''}</p>${FCHP.box(c,R.hpL,'data-zx',{con:R.m.con})}`};
function zCom(c,R){const e14=R.e14,nv=id=>lvOf(c,id);let h=zNovas(c,R);
 const wrow=(w,i)=>{const at=AK.includes(w.at)?w.at:'for',A=zArma(c,R,w),mk=(k,n)=>`<button type="button" class="chip${w[k]?' on':''}" data-zx="wmk" data-i="${i}" data-k="${k}" aria-pressed="${!!w[k]}">${esc(n)}</button>`;
  return `<div class="ywp"><div class="ywh"><input data-zk="wp.${i}.n" value="${esc(w.n)}" aria-label="Nome da arma"><button type="button" class="fsx" data-zx="wdel" data-i="${i}" aria-label="Remover arma">✕</button></div>
  <div class="ywr"><button type="button" class="btn r" data-zx="atk" data-i="${i}">Atacar ${sg(A.b)}${zVi({vt:A.vt},A.k,A.x)}</button><span class="ywd">${esc(zDtx(A))} <small>${esc(w.ty||'')}</small></span></div>
  <div class="g4"><div><label>Atributo</label>${zSel('wp.'+i+'.at',at,AK.map(k=>[k,AB[k]]),'Atributo')}</div><div><label>Dano</label><input data-zk="wp.${i}.dn" value="${esc(w.dn)}" aria-label="Dado de dano"></div><div><label>+ Ataque</label><input data-zk="wp.${i}.o" data-zn="1" type="number" inputmode="numeric" value="${w.o||''}" placeholder="+0" aria-label="Bônus no ataque"></div><div><label>+ Dano</label><input data-zk="wp.${i}.dmo" data-zn="1" type="number" inputmode="numeric" value="${w.dmo||''}" placeholder="+0" aria-label="Bônus no dano"></div></div>
  <div class="zmk">${mk('p','Proficiente')}${A.ver?mk('m2','Duas mãos ('+A.ver+')'):''}${A.leve||w.se?mk('se','Mão secundária'):''}${e14&&nv('bru')>=3&&!A.dist&&!A.un?mk('pac','Arma de pacto'):''}</div>
  ${A.n.length?`<div class="mut ywpr">Já somado: ${esc(A.n.join(' · '))}</div>`:''}${w.pr||(w.ms&&!e14)?`<div class="mut ywpr">${esc(w.pr||'')}${w.ms&&!e14?`${w.pr?' · ':''}Maestria: <b>${esc(w.ms)}</b>${R.ms?'':' (precisa de Maestria em Arma)'}`:''}</div>`:''}</div>`};
 if(R.cur.pv<=0)h+=zBox('Caído',`<div class="zds"><span>Contra a morte${zVi(R,['sv','morte'])}</span><div><small>Sucessos</small>${[1,2,3].map(i=>`<button type="button" class="zpip ok${c.ds.s>=i?' on':''}" data-zx="ds" data-k="s" data-v="${i}" aria-label="Sucesso ${i}"></button>`).join('')}</div><div><small>Falhas</small>${[1,2,3].map(i=>`<button type="button" class="zpip bad${c.ds.f>=i?' on':''}" data-zx="ds" data-k="f" data-v="${i}" aria-label="Falha ${i}"></button>`).join('')}</div><button type="button" class="btn" data-zx="dsr">Rolar</button></div>`);
 h+=zBox('Em jogo',`<div class="ystat">
  <div><small>Classe de Armadura</small><b>${R.ca}</b></div>
  <button type="button" data-zx="tst" data-k="ini"><small>Iniciativa</small><b>${sg(R.ini)}${zVi(R,['at','at:des','ini'])}</b></button>
  <div><small>Deslocamento</small><b>${String(R.desl).replace('.',',')} m</b></div>${R.voo?`<div><small>Voo</small><b>${String(R.voo).replace('.',',')} m</b></div>`:''}
  <div><small>Proficiência</small><b>${sg(R.pb)}</b></div>
  <div><small>Percepção passiva</small><b>${R.pp}</b></div>${R.vis?`<div><small>Visão no escuro</small><b>${R.vis} m</b></div>`:''}
  <div><small>${R.cast[0]?'CD de magia':'Nível'}</small><b>${R.cast[0]?R.cast[0].cd:R.nv}</b></div></div>
  <div class="yexa"><div><b>Exaustão ${c.exa}</b><small>${c.exa>=6?'Morte':!c.exa?'Sem exaustão':e14?EXA14.slice(0,c.exa).join('; '):'−'+(2*c.exa)+' nos testes de D20 e −'+String(1.5*c.exa).replace('.',',')+' m de deslocamento'}</small></div>${zStep('exa',c.exa,{dn:c.exa<=0,up:c.exa>=6,lb:'Exaustão'})}</div>${zLog(c,R)}`);
 h+=zJogo(c,R);
 h+=zBox('Defesa',`<div class="ycr"><b>${R.ca}</b><div><label>Armadura</label>${zSel('arm',c.arm,ARM.map(a=>[a[0],a[0]+(a[1]?' · '+a[1]+' · CA '+a[2]+(a[3]===99?' + DES':a[3]?' + DES (máx. 2)':''):'')]).concat(window.fcAtq?fcAtq.opts('dnd','arm',c.arm):[]),'Armadura')}</div></div>
  <div class="g2" style="margin-top:8px"><div class="ywp-p">${zChk('esc',c.esc,R.hs?esc(R.hs.n)+' ('+sg(n0(R.hs.def))+')':'Escudo (+2)')}</div>${zIn('Outros bônus','x.ca',c.x.ca,{n:1})}</div>
  <p class="ytip">${R.arm[0]==='Sem armadura'?'Sem armadura: 10 + DES'+(nv('bar')?'; Bárbaro: 10 + DES + CON':'')+(nv('mon')?'; Monge: 10 + DES + SAB (sem escudo)':'')+(R.drc?(e14?'; Resiliência Dracônica: 13 + DES':'; Resiliência Dracônica: 10 + DES + CAR'):'')+'. A ficha usa a maior.':R.arm[5]?'Esta armadura dá desvantagem em Furtividade.':''}${R.forOk?'':R.peso?' Força abaixo do mínimo da armadura (FOR '+R.arm[4]+'): −3 m de deslocamento, já descontados.':' Força abaixo do mínimo da armadura, mas o anão não perde deslocamento por isso.'}</p>`);
 const fu=R.res.find(x=>x.k==='furia');
 if(fu){const l=zLeft(c,R,'furia'),cc=e14?'corpo a corpo ':'';h+=zBox('Fúria',`<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><button type="button" class="btn${c.furia?'':' r'}" data-zx="furia">${c.furia?'Encerrar Fúria':'Entrar em Fúria'}</button>${e14&&lvS(c,'bar')>=3?`<button type="button" class="chip${c.fre?' on':''}" data-zx="fre" aria-pressed="${!!c.fre}">Frenesi</button>`:''}<span class="mut" style="flex:1;min-width:200px">${c.furia?'Em Fúria: +'+R.fd+' no dano dos ataques '+cc+'com Força, resistência a '+TDB().join(', ').toLowerCase()+' e vantagem em testes e salvaguardas de Força. Tudo já somado.':(fu.max>=99?'Fúrias ilimitadas. Entrar em Fúria soma':l+' de '+fu.max+' usos. Entrar em Fúria gasta 1 uso e soma')+' o dano de Fúria nos ataques '+cc+'com Força.'}${e14&&lvS(c,'bar')>=3?' Com Frenesi, você ganha 1 nível de exaustão quando a Fúria acaba.':''}</span></div>${nv('bar')>=11?zLin('Fúria Implacável','ao cair a 0 PV em Fúria: salvaguarda de CON CD '+(10+5*nn(c.ru.fimp))+' para ficar com '+(e14?'1 PV':2*nv('bar')+' PV'),'<button type="button" class="btn r" data-zx="fimp">Rolar</button>'):''}`)}
 h+=zBox('Ataques',`${c.wp.map(wrow).join('')||'<p class="mut">Nenhum ataque.</p>'}
  ${R.px.length?`<div class="zmk"><small>Somar no próximo ataque (toque para ligar; desliga sozinho depois de rolar):</small>${R.px.map(p=>`<button type="button" class="chip${p.on?' on':''}" data-zx="px" data-k="${p.k}" aria-pressed="${p.on}">${esc(p.n)}${p.e?' '+(p.e[0]==='+'?'':'+')+esc(p.e):''}</button>`).join('')}</div>`:''}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${nv('pal')>=2?'<button type="button" class="btn r" data-zx="smite">Destruição Divina</button>':''}<button type="button" class="btn" data-zx="wadd">+ Arma da lista</button></div>${window.fcAtq?fcAtq.bar('dnd'):''}
  <p class="ytip">Corpo a corpo usa FOR; à distância, DES. Armas com Acuidade podem usar DES.${R.ma?' Desarmado e armas de Monge já usam a DES e o dado de Artes Marciais ('+R.ma+') quando são melhores.':''}${R.ms?' Maestria em Arma: você usa a maestria de '+R.ms+' tipos de arma (escolha e troque no descanso longo).':''}</p>`);
 h+=zBox('Recursos de classe',zRes(c,R));
 h+=zBox('Condições',`<div class="ychips">${c.cond.map((n,i)=>`<button type="button" class="ychip" data-zx="cinfo" data-n="${esc(n)}">${esc(n)}<i data-zx="cdl" data-i="${i}" aria-label="Remover ${esc(n)}">✕</i></button>`).join('')||'<span class="mut">Nenhuma condição.</span>'}</div>
  <button type="button" class="btn" style="margin-top:8px" data-zx="condadd">+ Condição</button>`);
 return h}
function zRes(c,R){const pip=r=>{const left=Math.max(0,r.max-nn(c.ru[r.k])),us=r.own==null&&r.k!=='furia'?zUsos(c,R,r.k):[],ok=us.length&&(us.length>1||!(us[0].q>left)&&(r.max>=99||left>0||us[0].q===0));
  const bt=us.length?`<button type="button" class="btn r" data-zx="us" data-k="${esc(r.k)}"${ok?'':' disabled'}>Usar</button>`:'';
  if(r.max>=99)return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}ilimitado</small></div>${bt?`<div class="zresr">${bt}</div>`:''}</div>`;
  return `<div class="zres"><div><b>${esc(r.n)}</b><small>${esc(r.sub||'')}${r.sub?' · ':''}${r.um?'1 volta no descanso curto, todos no longo':r.rec==='nunca'?'não volta nos descansos':'recupera no descanso '+r.rec}</small></div><div class="zresr">${bt}${r.max<=8?Array.from({length:r.max},(_,i)=>`<button type="button" class="zpip${i<left?' on':''}" data-zx="ru" data-k="${esc(r.k)}" data-v="${i}" aria-label="${esc(r.n)} ${i+1}"></button>`).join(''):`${zStepR(r.k,left,r.max)}`}${r.own!=null?`<button type="button" class="fsx" data-zx="rxdel" data-i="${r.own}" aria-label="Apagar recurso">✕</button>`:''}</div></div>`};
 return (R.res.map(pip).join('')||'<p class="mut">Sem recursos de classe neste nível.</p>')+`<button type="button" class="btn" data-zx="rxadd" style="margin-top:8px">+ Recurso próprio</button>`}
const zStepR=(k,left,max)=>`<div class="st clst"><button type="button" data-zx="rus" data-k="${k}" data-d="1" aria-label="Gastar"${left<=0?' disabled':''}>−</button><input value="${left}/${max}" readonly inputmode="none" aria-label="Restante"><button type="button" data-zx="rus" data-k="${k}" data-d="-1" aria-label="Recuperar"${left>=max?' disabled':''}>+</button></div>`;
// ---------- magias ----------
const spLv=s=>s.lv?ord(s.lv)+' círculo':'Truque';
const spSub=s=>[spLv(s),s.esc,s.rit?'ritual':'',s.con?'concentração':''].filter(Boolean).join(' · ');
// quem pode conjurar: as suas classes e, no fim, a raça e o talento Iniciado em Magia (R.castX)
const zCasters=R=>R.cast.concat(R.castX||[]);
// quem conjura cada magia: a escolha da carta (c.spk); a fonte que a deixa preparada, se você não a adicionou; a primeira classe sua que a tem na lista; ou a primeira
const spCls=(c,R,s)=>{const L=zCasters(R),G=R.gs&&R.gs[s.id];return L.find(x=>x.id===c.spk[s.id])||(G&&!c.sp.includes(s.id)&&L.find(x=>x.id===G.k))||R.cast.find(x=>s.cls.includes(x.id)||x.id==='bru'&&(R.xl||[]).includes(s.id))||(G&&L.find(x=>x.id===G.k))||L[0]||null};
// quantos truques e magias cada classe já tem e quantos cabem (as sempre preparadas não contam)
const zLim=(c,R)=>{const o={};R.cast.forEach(x=>o[x.id]={ct:0,pr:0});c.sp.forEach(id=>{const s=ZD.SP[id];if(!s)return;const K=spCls(c,R,s),q=K&&o[K.id],G=R.gs[id];if(!q||G&&!G.so)return;if(!s.lv)q.ct++;else if(!(K.id==='bru'&&s.lv>=6)&&(!K.prep||c.prep.includes(id)))q.pr++});return o};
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
function zMag(c,R){const d=D(),gid=Object.keys(R.gs).filter(id=>d.SP[id]);if(!R.cast.length&&!c.sp.length&&!gid.length)return zBox('Magias','<p class="mut">'+(R.e14?'Nenhuma das suas classes conjura magias. Bardo, Bruxo, Clérigo, Druida, Feiticeiro e Mago conjuram desde o 1º nível; Paladino e Patrulheiro, a partir do 2º.':'Nenhuma das suas classes conjura magias. Bardo, Bruxo, Clérigo, Druida, Feiticeiro, Guardião, Mago e Paladino conjuram desde o 1º nível.')+'</p><button type="button" class="btn" data-zx="spadd">+ Magia mesmo assim</button>');
 const Q=zLim(c,R),lim=x=>{const q=Q[x.id],t=(n,m,a)=>`<span class="zlm${n>m?' bad':''}">${n} de ${m} ${a}</span>`;return q?[x.ct?t(q.ct,x.ct,'truques'):'',x.pr?t(q.pr,x.pr,'magias '+spTroca(x,R.e14)):''].filter(Boolean).join(' · ')+(q.ct>x.ct||q.pr>x.pr?' <span class="zlm bad">Passou do limite</span>':''):x.id==='raca'?'magias da '+(R.e14?'raça':'espécie'):'truques e magia do talento'};
 let h=zBox('Conjuração',zCasters(R).map(x=>`<div class="zcast"><b>${esc(x.n)}</b><span>${AN[x.ab]}</span><span><small>CD</small> ${x.cd}</span><button type="button" class="btn" data-zx="mgatk" data-id="${x.id}">Ataque ${sg(x.at)}${zVi(R,['atk','mg','mg:'+x.id])}</button></div><div class="mut zcastm">${lim(x)}</div>`).join('')+
  `<div class="zslots">${R.slots.map((v,i)=>v?`<div class="zslot"><small>${ord(i+1)}</small><div>${Array.from({length:v},(_,j)=>`<button type="button" class="zpip${j<v-c.su[i]?' on':''}" data-zx="su" data-l="${i}" data-v="${j}" aria-label="Espaço de ${ord(i+1)} círculo ${j+1}"></button>`).join('')}</div></div>`:'').join('')}${R.pact?`<div class="zslot pact"><small>Pacto ${ord(R.pact.lv)}</small><div>${Array.from({length:R.pact.n},(_,j)=>`<button type="button" class="zpip${j<R.pact.n-c.pu?' on':''}" data-zx="pu" data-v="${j}" aria-label="Espaço de pacto ${j+1}"></button>`).join('')}</div></div>`:''}${R.arc.map(l=>`<div class="zslot pact"><small>Arcana ${ord(l)}</small><div><button type="button" class="zpip${zLeft(c,R,'arc'+l)?' on':''}" data-zx="ru" data-k="arc${l}" data-v="0" aria-label="Arcana Mística de ${ord(l)} círculo"></button></div></div>`).join('')}</div>
  ${c.conc?`<p class="ytip"><b>Concentração:</b> ${esc(efN(c.conc.id))}${c.conc.l?' ('+ord(c.conc.l)+')':''}. <button type="button" class="zlnk" data-zx="concx">encerrar</button></p>`:''}${lvS(c,'mag')>=14?`<div class="zmk"><button type="button" class="chip${c.px.sobre?' on':''}" data-zx="px" data-k="sobre" aria-pressed="${!!c.px.sobre}">Sobrecarga: dano máximo</button><small>Vale para a próxima magia de mago do 1º ao 5º círculo. ${nn(c.ru.sobre)?'O próximo uso causa '+(nn(c.ru.sobre)+1)+'d12 necrótico por círculo em você.':'O primeiro uso não custa nada.'}</small></div>`:''}
  <p class="ytip">Toque nos espaços para marcar como gastos. Descanso longo recupera tudo; espaços de pacto voltam no descanso curto.${c.x.cd||c.x.atq?'':' Itens mágicos que somam na CD ou no ataque: ajuste em “Ajustes” abaixo.'}</p>
  <details class="ytoc"><summary>Ajustes</summary><div class="g2">${zIn('Bônus na CD','x.cd',c.x.cd,{n:1})}${zIn('Bônus no ataque','x.atq',c.x.atq,{n:1})}</div></details>`);
 const L=[...new Set(c.sp.concat(gid))].map(id=>d.SP[id]).filter(Boolean).sort((a,b)=>a.lv-b.lv),CS=zCasters(R),mg=lvOf(c,'mag');
 const card=s=>{const G=R.gs[s.id],own=c.sp.includes(s.id),K=spCls(c,R,s),bt=[],b=(l,n,off)=>bt.push(`<button type="button" class="btn r zcb${/^\d+º$/.test(n)?'':' w'}" data-zx="cast" data-id="${s.id}" data-l="${l}"${off?' disabled':''}>${n}</button>`);
  if(s.lv){const arc=K&&K.id==='bru'&&R.arc.includes(s.lv);
   if(!G||!G.so||own){for(let i=s.lv;i<=9;i++)if(R.slots[i-1]-c.su[i-1]>0)b(i,ord(i));if(R.pact&&R.pact.lv>=s.lv&&R.pact.n-c.pu>0)b('p','Pacto')}
   if(arc)b('a','Arcana',!zLeft(c,R,'arc'+s.lv));
   if(G){G.fr.forEach(f=>{const q=f.k||f,l=zLeft(c,R,q);b('k:'+q,'Grátis'+(l>1?' ('+l+')':''),!l)});if(G.vt)b('w','À vontade')}
   // ritual: em 2024, qualquer conjurador; em 2014, bardo, clérigo, druida e mago (e o Familiar do Pacto da Corrente)
   if(s.rit&&(!R.e14||K&&/^(brd|cle|dru|mag)$/.test(K.id)&&!K.x||s.id==='find-familiar'&&c.inv2.includes('Pacto da Corrente')))b('r','Ritual')}
  else if(EFX[s.id]&&(!EFX[s.id].e||EFX[s.id].e===ZE))b('w','Conjurar');
  const Z=spRoll(c,R,s,spNow(c,s)),pr=c.prep.includes(s.id),dom=mg>=18&&s.cls.includes('mag')&&(s.lv===1||s.lv===2),ass=mg>=20&&s.cls.includes('mag')&&s.lv===3,mk=(k,n)=>{const on=(c.op[k]||[]).includes(s.id);return `<button type="button" class="chip${on?' on':''}" data-zx="spmk" data-k="${k}" data-id="${s.id}" aria-pressed="${on}">${n}</button>`};
  const Bn=zSpB(c,R,s,Z.K),dm=Z.dm?dice(zMais(Z.dm,Bn.cada))||Z.dm:'';
  return `<div class="ytc zsp${s.lv?'':' aux'}"><div class="ytch"><span class="ytg2">${s.lv?ord(s.lv):'Truque'}</span><b>${esc(s.n)}</b>${K&&K.prep&&s.lv&&!G?`<button type="button" class="zprep${pr?' on':''}" data-zx="prep" data-id="${s.id}" aria-pressed="${pr}" title="Preparada">${pr?'★':'☆'}</button>`:''}</div>${G?`<small class="zspt">${G.so&&!own?'':s.lv?'Sempre preparada · ':'Já incluído · '}${esc(G.n.join(', '))}</small>`:''}
   <div class="ytcm"><span><small>Tempo</small>${esc(s.tc)}</span><span><small>Alcance</small>${esc(s.al)}</span><span><small>Duração</small>${esc(s.du)}</span>${s.dc?`<span><small>Salvaguarda</small>${s.dc==='*'?'':AB[s.dc]+' '}CD ${Z.cd}</span>`:''}${CS.length>1&&Z.K?`<span class="zspk"><small>Conjura como</small>${zSel('spk.'+s.id,Z.K.id,CS.map(x=>[x.id,x.n]),'Quem conjura '+s.n)}</span>`:''}</div>
   <div class="row ytcb">${s.lv?(bt.length?`<span class="zcastl">Conjurar:</span>`:'<span class="mut">Sem espaços livres</span>'):''}${bt.join('')}${s.at?`<button type="button" class="btn" data-zx="spatk" data-id="${s.id}">Ataque ${sg(Z.at)}${Z.nr>1?` · ${Z.nr} ${s.nw}s`:''}${zVi(R,['atk','mg','mg:'+(Z.K?Z.K.id:'')])}</button>`:''}${Z.dm&&(!s.lv||s.ap)?`<button type="button" class="btn" data-zx="spdm" data-id="${s.id}">${s.lv?'Rolar dano':'Dano'} ${esc(dm)}</button>`:''}</div>${dom||ass?`<div class="zmk">${dom?mk('dom',R.e14?'Domínio de Magia':'Maestria de Magias'):''}${ass?mk('ass','Assinatura Mágica'):''}</div>`:''}
   ${zDet('Descrição',s.d,{sub:[s.co,s.rit?'ritual':'',s.con?'concentração':''].filter(Boolean).join(' · '),right:own?`<button type="button" class="fsx" data-zx="spdel" data-id="${s.id}" aria-label="Tirar magia">✕</button>`:''})}</div>`};
 for(let lv=0;lv<=9;lv++){const G=L.filter(s=>s.lv===lv);if(G.length)h+=zBox(lv?ord(lv)+' círculo':'Truques',G.map(card).join(''))}
 if(!L.length)h+=zBox('Suas magias','<p class="mut">Nenhuma magia ainda.</p>');
 h+=`<div class="row" style="margin:6px 2px 14px"><button type="button" class="btn r" data-zx="spadd">+ Adicionar magia</button></div>`;
 return h}
// ---------- classe ----------
function zCls(c,R){const d=D();let h=zOpsBox(R);
 c.cls.forEach(x=>{const K=CLS(x.id);if(!K)return;
  h+=zBox(K.n+' '+x.nv,`<div class="ykv"><span><small>Dado de Vida</small><b>d${K.dv}</b></span><span><small>Salvaguardas</small><b>${K.sv.map(k=>AB[k]).join(', ')}</b></span>${K.cast?`<span><small>Conjura com</small><b>${AN[K.cast.ab]}</b></span>`:''}</div>
   ${K.ft.map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}
   ${(()=>{const SB=sbOf(x,K);return `${K.subx?`<div style="margin:10px 0 4px"><label>${esc(K.sublb)}</label>${zSel('cls.'+c.cls.indexOf(x)+'.sb',SB===K.sub?'':SB.n,[['',K.sub.n],...K.subx.map(o=>[o.n,o.n])],K.sublb)}</div>`:''}<h4 class="zsubh">${esc(K.sublb)}: ${esc(SB.n)}</h4><p class="ytip">${esc(SB.d)}${SB.src?' · '+esc(SB.src)+' (resumo)':''}</p>
   ${SB.ft.map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}`})()}
   ${[].map(f=>zDet(f.n,f.t,{pre:`<span class="ylv${f.lv<=x.nv?' on':''}">${f.lv}º</span>`,sub:f.lv<=x.nv?'':'no '+f.lv+'º nível'})).join('')}
   ${K.opt&&x.nv>=(K.optlv||(K.id==='fei'?2:1))?(()=>{const q=K.id==='bru'?R.invk||0:K.id==='fei'?(K.lv[x.nv-1]||{}).mm||0:0,n=K.opt.filter(v=>c.inv2.includes(v.n)).length;return zDet(K.optlb+(q?' ('+n+' de '+q+' escolhidas)':''),'',{html:(q?`<p class="ytip">Marque as que você conhece: a ficha usa nas contas e mostra na aba Combate.${n>q?' <span class="zlm bad">Passou do limite.</span>':''}</p>`:'')+K.opt.map(v=>{const on=c.inv2.includes(v.n);return zDet(v.n,v.t,{sub:v.rq||'',right:q?`<button type="button" class="btn zkn${on?' r':''}" data-zx="kn" data-n="${esc(v.n)}" aria-pressed="${on}">${on?'Conheço':'Marcar'}</button>`:''})}).join('')})})():''}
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
 h+=zBox('Equipamento',`${fcKg.head(c)}${c.inv.map((x,i)=>`<div class="yinv ykg"><input data-zk="inv.${i}.n" value="${esc(x.n)}" placeholder="Item" aria-label="Item"><input data-zk="inv.${i}.q" data-zn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade">${fcKg.in("zk",i,x)}<button type="button" class="fsx" data-zx="invdel" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}
  <button type="button" class="btn" data-zx="invadd">+ Item</button>`);
 h+=zBox('Carga',`${fcKg.box(c,'zk',Math.round(R.a.for*7.5*(!R.e14&&c.raca==='gol'?2:1)),'o seu deslocamento cai para 1,5 m')}<p class="ytip">Limite = Força × 7,5${!R.e14&&c.raca==='gol'?', em dobro pelo Porte Poderoso do Golias':''}.</p>`);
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
function zPkClose(){ZPK=null;const w=document.getElementById('ypk');if(w){w.dataset.fim='1';w.classList.remove('on');setTimeout(()=>w.remove(),180)}document.body.style.overflow=''}
// com busca, o seletor de magias procura em todas (ZPK.all), e não só nas da classe
const zPkItems=()=>{const q=norm(ZPK.q);return (q&&ZPK.all||ZPK.items).filter(x=>(!ZPK.cat||x.c===ZPK.cat)&&(!q||norm(x.n+' '+(x.c||'')).includes(q))).slice(0,150)};
const zPkList=()=>{const L=zPkItems();return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc([x.c,x.r].filter(Boolean).join(' · '))}</small></summary><div class="ytx">${x.html||zTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function zPkDraw(){let w=document.getElementById('ypk');if(w&&w.dataset.fim){w.remove();w=null}const first=!w;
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
   c.ef={};c.op={};c.px={};c.conc=null;c.sx=[];c.inv2=[];c.fre=false;delete c.iv7;
   c.wp.forEach(w=>{const o=wBase(w,WPL(to==='24'?'14':'24')),y=wBase(w,WPL(to));w.ms=y?y[5]||'':'';if(o&&y&&o[0]===y[0]){if(w.dn===o[2])w.dn=y[2];if(w.pr===o[4])w.pr=y[4]}});
   save();zPkClose();zRender();toast('A ficha agora usa as regras de '+EDN[to])}).catch(()=>toast('Não deu para baixar as regras. Confira a internet.'))}})}
// ---------- ações ----------
const zSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
// rola uma conta de dano ou cura e devolve o total. "5d6 ígneo + 5d6 radiante" rola os dois e mostra quanto deu de cada um; o.max = todos os dados no máximo
function zDmg(t,expr,note,o){if(!window.fcEx){toast(t+': '+expr);return 0}const cr=o&&o.max?{mode:'max'}:null;
 const P=String(expr).split('+').map(p=>/^\s*(\d*d\d+|\d+)\s*([a-zà-ÿ]{3,})?/i.exec(p));
 if(P.filter(m=>m&&m[2]).length>1&&P.every(Boolean)){const X=P.map(m=>fcEx(m[1],cr)),tot=X.reduce((a,x)=>a+x.tot,0);fcRoll({t,d:X.flatMap(x=>x.d),b:X.reduce((a,x)=>a+x.b,0),tot,sub:X.map((x,i)=>x.tot+(P[i][2]?' '+P[i][2]:'')).join(' + '),note:note||''});return tot}
 const x=fcEx(dice(expr)||expr,cr);if(x.ok){const tot=Math.max(0,x.tot);fcRoll({t,d:x.d,b:x.b,tot,sub:x.d.length?x.sub:'valor fixo',note:note||''});return tot}toast(t+': '+expr);return 0}
// várias rolagens de uma vez (os raios de uma magia, por exemplo): cada uma entra no histórico, e a janela mostra todas
function zMany(t,L,note){const out=[],f0=window.fcRoll,adv=window.fcAdvGet?fcAdvGet():'n';
 window.fcRoll=o=>{out.push(o);return f0(o)};
 try{L.forEach(([,fn])=>{if(window.fcAdvSet)fcAdvSet(adv);fn()})}finally{window.fcRoll=f0;if(window.fcAdvSet)fcAdvSet('n')}
 const k=document.getElementById('fcdice');if(k)k.remove();
 const dano=(x,s)=>`<span><big>${x.tot}</big> de dano <small>${esc(x.sub||'')}${s?' · '+esc(s):''}</small></span>`;
 const hit=out.filter(o=>o.dmg),sum=hit.reduce((a,o)=>a+o.dmg.tot,0);
 zPk({t,items:[],form:`<div class="zmr">${out.map((o,i)=>`<div class="zmrr${o.tone?' '+o.tone:''}"><b>${esc(L[i][0])}</b>${o.dmg||o.d.some(x=>x.f===20)?`<span><big>${o.tot}</big> para acertar <small>${esc(o.sub||'')}${o.tone==='crit'?' · crítico!':o.tone==='fail'?' · 1 natural':''}</small></span>`+(o.dmg?dano(o.dmg,o.dmg.note):''):dano(o,o.note)}</div>`).join('')}</div>${note?`<p class="ytip">${esc(note)}</p>`:''}${hit.length>1?`<p class="ytip">Se todos acertarem: <b>${sum}</b> de dano.</p>`:''}`})}
// ---------- janelas: sofrer dano, curar e dado de vida ----------
let ZDT=''; // último tipo escolhido na janela
// a Fúria acabou: em 2014, quem estava em frenesi ganha 1 de exaustão
const zFuriaFim=c=>{if(!c.furia)return '';c.furia=false;const f=c.fre;c.fre=false;if(f&&lvS(c,'bar')>=3&&E14()){c.exa=Math.min(6,c.exa+1);return 'Fúria encerrada: o frenesi deixou 1 nível de exaustão'}return 'Fúria encerrada'};
function zDanoJ(c,R){const e14=R.e14,M=R.m,G=k=>document.getElementById(k),cai=R.cur.pv<=0,nm=lvOf(c,'mon'),X=[];
 // reduções com reação: rolam na hora de aplicar
 if(nm>=3)X.push({k:'def',n:e14?'Defletir Projéteis':'Defletir Ataques',f:10,b:M.des+nm});
 if(!e14&&c.raca==='gol'&&c.lin==='ped'&&zLeft(c,R,'anc'))X.push({k:'ped',n:R.ln.n.replace(/ \(.*$/,''),f:12,b:M.con,u:'anc'});
 const esq=lvOf(c,'lad')>=5;
 zPk({t:'Sofrer dano',items:[],form:`<div class="zdmg"><div class="g2"><div><label>Quanto de dano?</label><input id="zdv" type="number" inputmode="numeric" min="0"></div><div><label>Tipo</label><select id="zdt" aria-label="Tipo de dano"><option value="">Outro ou não sei</option>${TDN().map(t=>`<option value="${t}"${t===ZDT?' selected':''}>${t}</option>`).join('')}</select></div></div>
  <div><label>Contra esse dano você é</label><select id="zdr" aria-label="Resistência"><option value="n">Normal</option><option value="r">Resistente: metade</option><option value="v">Vulnerável: dobro</option><option value="i">Imune: nada</option></select></div><p class="ytip" id="zdi" style="margin:6px 0 0"></p>
  ${esq?'<label class="fck"><input type="checkbox" id="zde"> Esquiva Sobrenatural: metade (reação)</label>':''}${X.map(x=>`<label class="fck"><input type="checkbox" id="zdx${x.k}"> ${esc(x.n)}: −(1d${x.f}${x.b?' '+sg(x.b):''}) (reação)</label>`).join('')}
  ${cai?'<label class="fck"><input type="checkbox" id="zdc"> Foi acerto crítico, ou o ataque foi a até 1,5 m</label>':''}
  <p class="nprev" id="zdp" aria-live="polite"></p>
  <div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="zdok">Aplicar</button></div></div>`});
 const i=G('zdv'),T=G('zdt'),ck=k=>{const e=G(k);return !!(e&&e.checked)};
 // D&D arredonda para baixo: primeiro as reduções, depois a Esquiva, depois resistência ou vulnerabilidade
 const conta=v=>{const r=G('zdr').value;if(r==='i')return 0;if(ck('zde'))v=Math.floor(v/2);return r==='r'?Math.floor(v/2):r==='v'?v*2:v};
 const prev=()=>{const v=nn(i.value),q=conta(v);G('zdp').textContent=v?'Você perde '+(X.some(x=>ck('zdx'+x.k))?'até ':'')+q+' PV'+(c.r.tpv&&q?', '+Math.min(c.r.tpv,q)+' dos temporários':''):''};
 const tipo=()=>{const t=T.value,im=R.ri[t],rs=R.rs[t];G('zdr').value=im?'i':rs?'r':'n';G('zdi').textContent=im?'Imune: '+im.join(', ')+'.':rs?'Resistência: '+rs.join(', ')+'.':t?'Sem resistência a esse dano.':'Escolha o tipo para a ficha usar as suas resistências.';prev()};
 T.addEventListener('change',tipo);['zdr','zde','zdc',...X.map(x=>'zdx'+x.k)].forEach(k=>{const e=G(k);if(e)e.addEventListener('change',prev)});i.addEventListener('input',prev);tipo();
 setTimeout(()=>{try{i.focus()}catch(e){}},60);
 const go=()=>{let v=nn(i.value);const tx=[],t=T.value,r=G('zdr').value,cr=ck('zdc');if(!v){zPkClose();return}ZDT=t;
  X.forEach(x=>{if(!ck('zdx'+x.k))return;const q=Math.max(0,zRnd(x.f)+x.b);v=Math.max(0,v-q);tx.push(x.n+' −'+q);if(x.u)c.ru[x.u]=nn(c.ru[x.u])+1});
  const es=ck('zde');v=conta(v);if(es)tx.push('Esquiva Sobrenatural: metade');if(r==='r')tx.push('resistência: metade');if(r==='v')tx.push('vulnerável: dobro');if(r==='i')tx.push('imune');
  zPkClose();const mr=zPerde(c,v,cr);zTok('−'+v+' PV',tx,mr);if(v&&!/morte instantânea/.test(mr.join()))zDepois(c,v,cai)};
 G('zdok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// depois do dano: o que segura você em 1 PV, ou o teste para manter a concentração
function zDepois(c,v,cai){const R=zCalc(c),e14=R.e14,n=lvOf(c,'bar');
 if(R.cur.pv<=0){if(cai)return;const L=[],cd=10+5*nn(c.ru.fimp);
  if(zLeft(c,R,'impl'))L.push(['impl',e14?'Resistência Implacável: ficar com 1 PV':'Vigor Implacável: ficar com 1 PV']);if(c.furia&&n>=11)L.push(['fimp','Fúria Implacável: salvaguarda de CON CD '+cd]);
  const fim=()=>{const t=zFuriaFim(c);save();zRender();zTok(t)};if(!L.length){if(c.furia)fim();return}
  zPerg('Você caiu a 0 PV','Quer usar uma característica para continuar de pé?',L.concat([['no','Não, fico com 0 PV','']]),k=>{if(k==='no')fim();else if(k==='impl')zUsos(c,zCalc(c),'impl')[0].go();else zFimp(c)});return}
 zConcT(c,v)}
// Fúria Implacável (bárbaro 11): a CD sobe 5 a cada uso e volta a 10 no descanso
function zFimp(c){const R=zCalc(c),cd=10+5*nn(c.ru.fimp),n=lvOf(c,'bar'),pv=R.e14?1:2*n;if(R.cur.pv>0){zTok('Fúria Implacável: só quando você cai a 0 PV em Fúria');return}
 const r=zTeste(c,R,zTst(c,R,'sv:con',{t:'Fúria Implacável',note:x=>'CD '+cd+(x.tot>=cd?': você fica com '+pv+' PV':': falhou')}));c.ru.fimp=nn(c.ru.fimp)+1;if(r.tot>=cd)zCuraEu(c,pv);else{const t=zFuriaFim(c);save();zRender();zTok(t)}}
function zConcT(c,v){const p=c.conc,R=zCalc(c);if(!p||!v||R.cur.pv<=0)return;
 // Caçador Implacável (2024, Guardião 13): dano não quebra a concentração na Marca do Predador
 if(!R.e14&&p.id==='hunters-mark'&&lvOf(c,'pat')>=13)return;
 const cd=R.e14?Math.max(10,Math.floor(v/2)):Math.min(30,Math.max(10,Math.floor(v/2))),n=efN(p.id),vt=[...(c.inv2.includes('Mente Mística')?['Mente Mística']:[]),...(c.tal.some(t=>/^(conjurador de (guerra|combate)|war caster)/i.test(t.n||''))?['Conjurador de Guerra']:[])];
 zPerg('Manter a concentração','Você sofreu dano e está concentrado em '+n+'. Salvaguarda de CON CD '+cd+'.',[['s','Rolar salvaguarda'],['n','Não precisa','']],k=>{if(k!=='s')return;const Q=zCalc(c),r=zTeste(c,Q,zTst(c,Q,'sv:con',{t:'Concentração em '+n,x:{v:vt,d:[]},note:x=>'CD '+cd+(x.tot>=cd?': você mantém':': a magia acaba')}));if(r.tot<cd)zConcOff(c);save();zRender()})}
const zCuraJ=c=>{const R=zCalc(c);zNum('Curar','PV: '+R.cur.pv+' de '+R.pvMax+(c.r.tpv?', mais '+c.r.tpv+' temporários':'')+'.','Quantos PV?','',[['cu','Curar'],['tp','PV temporários','']],(v,k)=>{if(!v)return;zTok(k==='tp'?zPvt(c,v):'+'+zCuraEu(c,v)+' PV')})};
function zDvJ(c){const R=zCalc(c),F=Object.keys(R.dvs).map(Number).sort((x,y)=>y-x).map(f=>[f,R.dvs[f]-R.dvu[f]]),b=lvOf(c,'brd'),cd=R.e14&&b>=2?b>=17?12:b>=13?10:b>=9?8:6:0,ch=R.cur.pv>=R.pvMax;
 if(!F.some(x=>x[1]>0)){zTok('Sem dados de vida disponíveis');return}if(ch){zTok('Os seus PV já estão no máximo');return}
 zPk({t:'Gastar dado de vida',items:[],form:`<p class="ytip" style="margin-top:0">No descanso curto, gaste quantos quiser. PV: <b>${R.cur.pv} de ${R.pvMax}</b>.</p>${F.map(([f,l])=>`<div class="zres"><div><b>1d${f}${R.m.con?' '+sg(R.m.con):''}</b><small>${l} disponíve${l===1?'l':'is'}</small></div><div class="zresr"><button type="button" class="btn r" data-zpk="${f}"${l>0?'':' disabled'}>Gastar</button></div></div>`).join('')}${cd?`<div class="zres"><div><b>Canção de Descanso: 1d${cd}</b><small>uma vez, no fim do descanso, para quem gastou dado de vida</small></div><div class="zresr"><button type="button" class="btn" data-zpk="cd">Rolar</button></div></div>`:''}`,
  on:k=>{if(k==='cd'){zPkClose();const v=zDmg('Canção de Descanso','1d'+cd,'PV recuperados');zTok('+'+zCuraEu(c,v)+' PV em você');return}
   const f=+k,Q=zCalc(c);if(!(Q.dvs[f]-Q.dvu[f]>0))return;const r=zRnd(f),v=Math.max(Q.e14?0:1,r+Q.m.con);c.r.dvg=Object.assign({},Q.dvu);c.r.dvg[f]++;c.r.dv=Object.values(c.r.dvg).reduce((a,x)=>a+x,0);const g=zCuraEu(c,v);
   if(window.fcRoll)fcRoll({t:'Dado de vida',d:[{f,v:r}],b:Q.m.con,tot:v,sub:r+bsn(Q.m.con),note:'+'+g+' PV'});
   const N=zCalc(c);if(N.cur.pv<N.pvMax&&Object.keys(N.dvs).some(x=>N.dvs[x]-N.dvu[x]>0))zDvJ(c);else zPkClose()}})}
// ---------- Destruição Divina ----------
// escolhe o espaço, gasta e depois pergunta se foi crítico
function zSmite(c){const R=zCalc(c),e14=R.e14,L=zEsp(c,R).map(x=>[x[0],x[1]+' · '+x[2]+' livre'+(x[2]>1?'s':''),'']),s=!e14&&ZD.SP['divine-smite'];if(!e14&&zLeft(c,R,'smite'))L.unshift(['k:smite','Sem gastar espaço']);
 if(!L.length){zTok('Destruição Divina: sem espaços de magia livres');return}
 zPerg('Destruição Divina',(e14?'Depois de acertar um ataque corpo a corpo com arma.':'Ação bônus, logo depois de acertar com arma corpo a corpo ou Ataque Desarmado.')+' Qual espaço gastar?',L,q=>{if(s){zConj(c,zCalc(c),s,q);return}zSmiteD(c,zEspGasta(c,zCalc(c),q));save();zRender()})}
function zSmiteD(c,l){const e14=E14(),n=e14?Math.min(5,l+1):l+1;zPk({t:'Destruição Divina ('+ord(l)+')',items:[],form:`<label class="fck" style="margin-bottom:10px!important"><input type="checkbox" id="zsm"> O alvo é ${e14?'morto-vivo ou corruptor':'Ínfero ou Morto-Vivo'}: +1d8</label><div class="zbts"><button type="button" class="btn r" data-zpk="n">Rolar dano</button><button type="button" class="btn" data-zpk="c">Foi crítico: rolar o dobro</button></div>`,
 on:k=>{const m=document.getElementById('zsm'),q=n+(m&&m.checked?1:0),cr=k==='c';zPkClose();zDmg('Destruição Divina ('+ord(l)+')',(cr?2*q:q)+'d8',['radiante',cr?'crítico: dobro dos dados':''].filter(Boolean).join(' · '))}})}
// ---------- caixas novas ----------
// controles de escolha que mudam as contas
const zOpsBox=R=>R.ops.length?zBox('Escolhas que mudam os números',`<div class="zops">${R.ops.map(o=>`<div><label>${esc(o.lb)}</label>${zSel('op.'+o.k,o.v,[...(o.def?[]:[['','— escolha —']]),...o.opts],o.lb)}${o.dica?`<p class="ytip" style="margin:4px 0 8px">${esc(o.dica)}</p>`:''}</div>`).join('')}</div>`):'';
const VTN={at:'testes de atributo',sv:'salvaguardas',atk:'ataques',ini:'Iniciativa',morte:'testes contra a morte','atk:for':'ataques com FOR','atk:for:cac':'ataques corpo a corpo com FOR','mg:fei':'magias de Feiticeiro'};
const vtN=k=>{const [q,n]=k.split(':');return VTN[k]||(q==='at'?'testes de '+AN[n]:q==='sv'?'salvaguarda de '+AB[n]:q==='sk'?skN(n):k)};
// de onde vem cada resistência: junta por fonte, e "todo dano" quando cobre tudo
const zRsTx=o=>{const F={};Object.keys(o).forEach(t=>o[t].forEach(s=>(F[s]=F[s]||[]).push(t)));return Object.keys(F).map(s=>(F[s].length===TDN().length?'todo dano':F[s].length===TDN().length-1?'todo dano, menos '+TDN().find(t=>!F[s].includes(t)):F[s].join(', '))+' ('+s+')')};
const zLog=(c,R)=>{const L=[['Classe de Armadura',R.cat.map(([n,v],i)=>i?n+' '+sg(v):n+' = '+v)]];
 [['v','Vantagem'],['d','Desvantagem']].forEach(([q,n])=>{const x=Object.keys(R.vt).filter(k=>R.vt[k][q].length);if(x.length)L.push([n,x.map(k=>vtN(k)+' ('+R.vt[k][q].join(', ')+')')])});
 const dd=[['atk','ataques'],['sv','salvaguardas'],['at','testes de atributo']].flatMap(([k,n])=>R.dd[k].map(x=>(x[0]>0?'+':'−')+'1d'+x[1]+' em '+n+' ('+x[2]+')'));if(dd.length)L.push(['Dados a mais',dd]);
 const rs=zRsTx(R.rs),im=zRsTx(R.ri);if(rs.length)L.push(['Resistência',rs]);if(im.length)L.push(['Imunidade',im]);if(R.auto.length)L.push(['Características',R.auto]);
 return `<details class="ytoc zlog"><summary>O que a ficha já somou</summary>${L.map(([n,x])=>`<p><b>${esc(n)}:</b> ${esc(x.join(' · '))}.</p>`).join('')}</details>`};
// fichas de antes destas contas podem ter o mesmo bônus posto à mão: avisa uma vez
const zMao=c=>['pv','ca','ini','desl','cd','atq'].some(k=>c.x[k])||c.wp.some(w=>n0(w.o)||n0(w.dmo))||SKL.some(s=>c.pk[s[0]].o);
const zNovas=(c,R)=>{if(c.fxv)return '';if(!zMao(c)){c.fxv=1;return ''}return zBox('A ficha agora soma mais coisas',`<p class="ytip" style="margin-top:0">Características de classe e raça, estilos de luta e magias ligadas entram sozinhos nas contas. Se você já tinha posto algum deles à mão (bônus na CA, na Iniciativa, numa arma ou numa perícia), tire para não contar duas vezes.</p>${zLog(c,R)}<button type="button" class="btn r" data-zx="fxok" style="margin-top:8px">Entendi</button>`)};
const zLin=(n,s,bt,on)=>`<div class="zres${on?' zon':''}"><div><b>${esc(n)}</b><small>${esc(s)}</small></div><div class="zresr">${bt}</div></div>`;
// texto de um efeito ligado, com a variante, a arma e os valores
const efSub=(c,k)=>{const x=c.ef[k],L=efOp(k),o=L&&L.find(y=>y[0]===x.o),w=x.w&&c.wp.find(y=>y.id===x.w);if(k==='aid')return '+'+5*Math.max(1,x.l-1)+' PV máximos e atuais';
 if(o)return k==='enhance-ability'?'vantagem nos testes de '+o[1]:k==='guidance'?'+1d4 nos testes de '+skN(o[1]):k==='protection-from-energy'?'resistência a '+o[1].toLowerCase():o[1]+(k==='fire-shield'?', e quem acerta você corpo a corpo sofre 2d8':'');
 if(k==='heroism')return '+'+nn(x.v)+' PV temporários no começo de cada turno seu';
 return [k==='heroes-feast'?efT(k).replace('2d10',x.v):k==='magic-weapon'?sg(zMagW(x.l))+' no ataque e no dano':efT(k),w?w.n:''].filter(Boolean).join(' · ')};
function zJogo(c,R){const F=R.ops.filter(o=>!o.v&&o.opts.length);let h=F.length?`<p class="ytip zfal">Falta escolher na aba <b>Habilid.</b>: ${esc(F.map(o=>o.lb).join(', '))}.</p>`:'';const tb=(a,k,on)=>`<button type="button" class="btn${on?' r':''}" data-zx="${a}" data-k="${esc(k)}" aria-pressed="${!!on}">${on?'Ligado':'Ligar'}</button>`;
 if(c.conc)h+=zLin('Concentração: '+efN(c.conc.id)+(c.conc.l?' ('+ord(c.conc.l)+')':''),'acaba se você cair, falhar na salvaguarda ou conjurar outra magia de concentração','<button type="button" class="btn" data-zx="concx">Encerrar</button>',1);
 h+=Object.keys(c.ef).filter(k=>EFX[k]).map(k=>zLin(efN(k),efSub(c,k),(k==='heroism'?`<button type="button" class="btn r" data-zx="heroi">Começou meu turno</button>`:'')+`<button type="button" class="btn" data-zx="efx" data-k="${k}">Desligar</button>`,1)).join('');
 h+=R.tg.map(T=>zLin(T.n,T.t+(T.on&&c.ef[T.k].w?' · '+((c.wp.find(w=>w.id===c.ef[T.k].w)||{}).n||''):T.ki?' · '+T.ki+' pontos':T.pt?' · '+T.pt+' ponto':''),tb('tg',T.k,T.on),T.on)).join('');
 h+=`<div class="row" style="margin-top:8px"><button type="button" class="btn" data-zx="efadd">+ Efeito de magia</button></div>`;
 if(R.lb.length)h+=`<p class="ytip"><b>Lembrete:</b> ${esc(R.lb.join(' · '))}.</p>`;
 return zBox('Efeitos em jogo',h+'<p class="ytip">Ligue o que estiver valendo e a ficha soma sozinha. O descanso curto desliga o que dura até 1 hora; o longo desliga tudo.</p>')}
// lista para ligar uma magia que outra pessoa conjurou em você
const zEfPk=c=>zPk({t:'Efeito de magia',note:'Magias que mudam os números da ficha, suas ou de um aliado.',items:Object.keys(EFX).filter(k=>ZD.SP[k]&&(!EFX[k].e||EFX[k].e===ZE)).map(k=>({k,n:efN(k),c:EFX[k].mal?'Atrapalham':'Ajudam',r:efT(k),html:spHtml(ZD.SP[k]),dis:c.ef[k]?'Ligado':''})).sort((x,y)=>x.n.localeCompare(y.n,'pt')),on:k=>{zPkClose();zEfLiga(c,k,{man:1})}});
(()=>{if(document.getElementById('zfxcss'))return;const st=document.createElement('style');st.id='zfxcss';
 st.textContent=`.zvt{font-style:normal;font-size:.72em;margin-left:3px;vertical-align:1px}.zvt.v{color:#2f9e5a}.zvt.d{color:#d2503c}
.zbts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.zbts .btn{flex:1 1 auto;min-height:40px;height:auto;padding:6px 12px;white-space:normal}
html.dnd .zops{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:4px 12px}
html.dnd .ywp .g4{grid-template-columns:repeat(4,minmax(0,1fr))}
html.dnd .zmk{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px;align-items:center}html.dnd .zmk .chip{padding:4px 9px;font-size:13.5px}html.dnd .zmk small{color:var(--mut);font-size:12.5px;width:100%}
html.dnd .zlog p{margin:4px 0;font-size:13.5px;line-height:1.45}html.dnd .zres.zon b{color:var(--red)}html.dnd .zres small{display:block}
html.dnd .zdmg .fck{margin-top:9px!important}html.dnd .zdmg .nprev{margin:10px 0 0;font-weight:700}
html.dnd .zspt{font-size:12.3px;color:var(--mut);display:block;margin:-2px 0 4px}html.dnd .zlm.bad{color:#d2503c;font-weight:700}
html.dnd .zkn{margin-left:6px;min-height:30px;height:30px;padding:0 10px;font-size:13px}`;document.head.append(st)})();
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
 if(a==='tst'){zTeste(c,R,zTst(c,R,d.k));if(d.k==='ini')zIniRec(c,R);zRender();return}
 if(a==='mgatk'){const x=zCasters(R).find(y=>y.id===d.id);if(x)zAtaque(c,R,{t:'Ataque com magia ('+x.n+')',b:x.at,k:['atk','mg','mg:'+x.id],dd:R.dd.atk,mg:20,dn:'',G:[]});zRender();return}
 if(a==='us'){zUsaPk(c,d.k);return}
 if(a==='tg'){zTgLiga(c,R,d.k);return}
 if(a==='efadd'){zEfPk(c);return}
 if(a==='heroi'){const x=c.ef.heroism;if(x){const tx=zPvt(c,x.v);zTok(efN('heroism')+': '+tx)}return}
 if(a==='efx'){const n=efN(d.k);zEfOff(c,d.k);save();zRender();zTok(n+': desligado');return}
 if(a==='concx'){const n=zConcOff(c);save();zRender();zTok(n?'Concentração em '+n+' encerrada':'');return}
 if(a==='px'){if(c.px[d.k])delete c.px[d.k];else c.px[d.k]=1;save();zRender();return}
 // marcas de uma arma: só uma pode ser a da mão secundária, e ela não usa as duas mãos
 if(a==='wmk'){const w=c.wp[+d.i],k=d.k;if(!w)return;const v=!w[k];if(v&&k==='se'){c.wp.forEach(x=>{x.se=false});w.m2=false}if(v&&k==='m2')w.se=false;w[k]=v;save();zRender();return}
 if(a==='fre'){c.fre=!c.fre;save();zRender();return}
 if(a==='fimp'){zFimp(c);return}
 if(a==='smite'){zSmite(c);return}
 if(a==='dano'){zDanoJ(c,R);return}
 if(a==='cura'){zCuraJ(c);return}
 if(a==='rdv'){zDvJ(c);return}
 if(a==='kn'){e.preventDefault();const i=c.inv2.indexOf(d.n);if(i<0)c.inv2.push(d.n);else c.inv2.splice(i,1);save();const O=[...document.querySelectorAll('details.ydet')].map(x=>x.open);zRender();document.querySelectorAll('details.ydet').forEach((x,j)=>{x.open=!!O[j]});return}
 // Maestria de Magias: uma de 1º e uma de 2º círculo; Assinatura Mágica: duas de 3º
 if(a==='spmk'){const k=d.k,L=(c.op[k]||[]).filter(x=>x!==d.id),on=(c.op[k]||[]).includes(d.id),s=D().SP[d.id];if(!on){if(k==='ass'&&L.length>=2){zTok('Já são duas magias de assinatura: tire uma antes');return}c.op[k]=(k==='dom'?L.filter(x=>D().SP[x]&&D().SP[x].lv!==s.lv):L).concat(d.id)}else c.op[k]=L;save();zRender();return}
 if(a==='fxok'){c.fxv=1;save();zRender();return}
 if(a==='st'){const p=d.p;let dv=+d.d;
  if(p==='res.pv'){if(dv<0){const t=Math.min(-dv,c.r.tpv);c.r.tpv-=t;dv+=t}c.r.pv=cl(R.cur.pv+dv,0,R.pvMax);if(c.r.pv>0){c.ds.s=0;c.ds.f=0}}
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
  // é uma salvaguarda: em 2024 a exaustão conta, e o monge 14 soma a proficiência. Campeão 18 (2024): 18 a 20 vale 20
  const bn=(lvOf(c,'mon')>=14?R.pb:0)+(c.ef['warding-bond']?1:0)-R.ex,r=zD20(c,R,{b:bn,k:['sv','morte'],dd:R.dd.sv}),vt=r.nat===20||!R.e14&&lvS(c,'gue')>=18&&r.nat>=18;let msg='';
  if(vt){c.r.pv=1;c.ds.s=0;c.ds.f=0;msg=(r.nat===20?'20 natural':'Desafiar a Morte: '+r.nat+' vale 20')+': volta com 1 PV!'}else if(r.nat===1){c.ds.f=Math.min(3,c.ds.f+2);msg='1 natural: duas falhas'}else if(r.tot>=10){c.ds.s=Math.min(3,c.ds.s+1);msg='Sucesso'}else{c.ds.f=Math.min(3,c.ds.f+1);msg='Falha'}
  save();zRender();if(window.fcRoll)fcRoll({t:'Contra a morte',d:r.d,drop:r.drop,b:bn,tot:r.tot,sub:r.sub,tone:vt?'crit':r.nat===1?'fail':'',note:[msg,...r.nt].join(' · ')});else toast(msg);return}
 if(a==='dcurto'){const nv=id=>lvOf(c,id),tx=[];const f=zFuriaFim(c);if(/frenesi/.test(f))tx.push(f);
  R.res.forEach(r=>{const u=nn(c.ru[r.k]);if(!u)return;if(r.rec==='curto')c.ru[r.k]=0;else if(r.um)c.ru[r.k]=u-1});delete c.ru.fimp;c.pu=0;c.px={};
  // passou 1 hora: acaba o que dura menos que isso
  Object.keys(c.ef).forEach(k=>{if(!zLongo(k,c.ef[k]))delete c.ef[k]});if(c.conc&&!zLongo(c.conc.id,c.conc))c.conc=null;
  if(R.e14&&nv('fei')>=20&&nn(c.ru.feit)){c.ru.feit=Math.max(0,nn(c.ru.feit)-4);tx.push('+4 pontos de feitiçaria')}
  if(!R.e14&&nv('pat')>=10&&c.exa){c.exa--;tx.push('Incansável: exaustão −1')}
  save();zRender();zTok('Descanso curto: voltaram os recursos de descanso curto'+(R.pact?' e os espaços de pacto':'')+(R.e14?'':', e 1 uso do que volta aos poucos'),tx);
  const N=zCalc(c);if(N.cur.pv<N.pvMax&&c.r.dv<N.nv)zDvJ(c);return}
 if(a==='dlongo'){zFuriaFim(c);const ex=c.exa,dv=c.r.dv;c.r.pv=null;c.r.tpv=0;
  // 2014 devolve metade dos dados de vida (no mínimo 1), dos maiores para os menores; 2024 devolve todos
  c.r.dv=R.e14?Math.max(0,dv-Math.max(1,Math.floor(R.nv/2))):0;
  {let q=dv-c.r.dv;const g={};Object.keys(R.dvu).map(Number).sort((x,y)=>y-x).forEach(f=>{const v=Math.min(q,R.dvu[f]);q-=v;if(R.dvu[f]-v)g[f]=R.dvu[f]-v});c.r.dvg=g}
  // recurso próprio marcado como "Não recupera" continua gasto; a Intervenção Divina de 2014 que deu certo só volta em 7 dias
  const ru={};R.res.forEach(r=>{if(r.rec==='nunca'&&c.ru[r.k])ru[r.k]=c.ru[r.k]});if(c.iv7>0&&--c.iv7>0)ru.interv=1;c.ru=ru;
  c.su=[0,0,0,0,0,0,0,0,0];c.sx=[0,0,0,0,0,0,0,0,0];c.pu=0;c.spl={};c.ef={};c.px={};c.conc=null;c.ds={s:0,f:0};if(c.exa)c.exa--;
  const hu=!R.e14&&c.raca==='hum'&&!c.insp;if(hu)c.insp=true;save();zRender();
  toast('Descanso longo: PV, '+(c.r.dv?(dv-c.r.dv)+' dado'+(dv-c.r.dv>1?'s':'')+' de vida':'dados de vida')+', espaços de magia e recursos recuperados'+(ex?'; exaustão −1':'')+(hu?'; Inspiração Heroica (Humano)':''));return}
 if(a==='hpm'||a==='hpr'||a==='hpa'||a==='hpx'){const k=FCHP.act(c,a,t,R.hpL,{rnd:zRnd,con:R.m.con,sys:'dnd'});if(k&&k!=='wait'){save();zRender()}return}
 if(a==='slim'){c.semlim=c.semlim?0:1;save();zRender();toast(c.semlim?'Sem limites ligado nesta ficha':'Limites das regras de volta');return}
 if(a==='prof'){const s=c.pk[d.n];const v=+d.v;if(v===1&&R.sk[d.n].fx){zTok(skN(d.n)+': já vem de '+R.sk[d.n].fx.join(' e '));return}s.p=s.p===v?0:v;save();zRender();return}
 if(a==='atk'){const w=c.wp[+d.i];if(!w)return;const A=zArma(c,R,w);zAtaque(c,R,A);A.px.forEach(p=>delete c.px[p.k]);const fim=zAtaFim(c);save();zRender();zTok(fim,A.px.length?'Errou? Ligue '+A.px.map(p=>p.n).join(' e ')+' de novo':'');return}
 if(a==='furia'){if(c.furia){const t=zFuriaFim(c);save();zRender();zTok(t);return}if(R.arm[1]==='Pesada'){toast('Não dá para entrar em Fúria usando armadura Pesada');return}if(!zGasta(c,'furia',1))return;
  // em Fúria não dá para manter concentração
  c.furia=true;const q=zConcOff(c);save();zRender();zTok('Em Fúria! +'+zCalc(c).fd+' no dano'+(R.e14?' corpo a corpo':'')+' com Força',q?'a concentração em '+q+' acabou':'');return}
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
 if(a==='prep'){const i=c.prep.indexOf(d.id);if(i<0)c.prep.push(d.id);else c.prep.splice(i,1);save();zRender();if(i<0){const N=zCalc(c),K=spCls(c,N,D().SP[d.id]),q=K&&zLim(c,N)[K.id];if(q&&K.pr&&q.pr>K.pr)zTok(K.n+': '+q.pr+' magias preparadas, e o limite é '+K.pr)}return}
 if(a==='spdel'){e.preventDefault();c.sp=c.sp.filter(x=>x!==d.id);c.prep=c.prep.filter(x=>x!==d.id);delete c.spk[d.id];delete c.spl[d.id];save();zRender();return}
 if(a==='cast'){const s=D().SP[d.id];if(s)zConj(c,R,s,d.l);return}
 if(a==='spatk'){const s=D().SP[d.id];if(!s)return;zCast(c,R,s,spNow(c,s));const fim=zAtaFim(c);if(fim){save();zRender();zTok(fim)}return}
 if(a==='spdm'){const s=D().SP[d.id];if(s)zSpDm(c,R,s,spNow(c,s));return}
 if(a==='spadd'){const cats=['Truques',...[1,2,3,4,5,6,7,8,9].map(l=>ord(l)+' círculo')],dela=(x,s)=>s.cls.includes(x.id)||x.id==='bru'&&R.xl.includes(s.id);
  // cada classe até o maior círculo que ela mesma conjura
  const all=D().sp.map(s=>{const own=!R.cast.length||R.cast.some(x=>dela(x,s)&&(s.lv?s.lv<=x.mx:x.ct>0));
   return {own,k:s.id,n:s.n,c:s.lv?ord(s.lv)+' círculo':'Truques',r:[s.esc,s.rit?'ritual':'',s.con?'concentração':'',own?'':s.cls.map(k=>(CLS(k)||{}).n).filter(Boolean).join(', ')].filter(Boolean).join(' · '),html:spHtml(s),dis:c.sp.includes(s.id)?'Já tem':R.gs[s.id]&&!R.gs[s.id].so?'Já incluída':''}});
  zPk({t:'Adicionar magia',cats,note:R.cast.length?'Mostrando magias de '+R.cast.map(x=>x.n+' (até o '+ord(Math.max(1,x.mx))+' círculo)').join(' e ')+'. Busque pelo nome para ver outras.':'',items:all.filter(x=>x.own),all,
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
 if(t.dataset.zn||t.dataset.kg){save();zRender()}});
window.dndSum=c=>{c=zFix(c);let R=null;const ed=edOf(c),pe=ZE;try{if(ZDS[ed])R=zCalc(c);else zLoad(ed).catch(()=>{})}catch(e){}zUse(pe);const k=c._c||{};const pvM=R?R.pvMax:k.pvMax||0;
 const pv=c.r.pv==null?pvM:n0(c.r.pv);
 return {sis:'dnd',ed:EDN[ed],n:c.nome||'',jg:c.jogador||'',r:k.rn||'',k:k.cn||'',nv:R?R.nv:k.nv||tot(c),pv:[pv,pvM,c.r.tpv||0],pm:[0,0,0],df:R?R.ca:k.ca||10,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['CA',String(R?R.ca:k.ca||10)],['Inic',sg(R?R.ini:k.ini||0)],['Perc. passiva',String(R?R.pp:k.pp||10)],['Prof',sg(R?R.pb:k.pb||2)],['Desl',String(R?R.desl:k.desl||9).replace('.',',')+' m'],['Exaustão',String(c.exa||0)]].concat((R?R.cast[0]&&R.cast[0].cd:k.cd)?[['CD magia',String(R?R.cast[0].cd:k.cd)]]:[])}};
window.dndRefresh=()=>{if(zc)zRender()};
window.dndPC={id:'dnd',key:'fc_pcdock_dnd',on:()=>typeof SYS!=='undefined'&&SYS==='dnd'&&!!zc&&!ZL.solo,tabs:()=>ZTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{cls:'Habilidades'},
 body:k=>zc?zBody(k,zc,zCalc(zc)):''};
window.dndHome=dndHome;window.dndBack=dndBack;window.dndSheetOpen=()=>!!zc||ZL.solo;window.dndReset=()=>{zc=null;ZL.solo=false;zPkClose();const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.dndCur=()=>zc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).dnd={cur:()=>typeof SYS!=='undefined'&&SYS==='dnd'?zc:null,lv:c=>(c.cls||[]).reduce((s,x)=>s+n0(x.nv),0),render:()=>zRender(),atr:()=>AK.map(k=>[k,AN[k]]),
 mk:h=>({n:h.n,dn:h.dano||'1d6',ty:h.tdano||'',pr:h.pr||'',at:h.at||(h.w==='dist'?'des':'for'),p:h.prof!=='0',o:n0(h.batk),dmo:n0(h.bdan),di:h.w==='dist'?1:0}),
 row:h=>[h.n,{leve:'Leve',media:'Média',pesada:'Pesada'}[h.pt]||'Leve',n0(h.def),{media:2,pesada:0}[h.pt]??99,nn(h.fmin),h.dfu==='1'?1:0]};
window.dndView=(cp,keep)=>{zc=zFix(cp);if(!keep)ZT='geral';ZARM='';ZL.solo=false;zRender()};
window.DNDDBG={get c(){return zc},calc:c=>zCalc(c||zc),fix:zFix,load:zLoad,get D(){return ZD},DS:ZDS,L:ZL,use:zUse};
window.dndEd=c=>EDN[edOf(c)];
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.dndHud=c=>{zUse(edOf(c));if(!ZDS[edOf(c)])return null;const R=zCalc(c),ok=()=>{save();zRender()},b=(l,k,v,m,t,p)=>({l,k,v,m,t,set:n=>{c.r.pv=n>=m?null:cl(n,0,m);if(n>0){c.ds.s=0;c.ds.f=0}ok()},sm:n=>{if(v>=m)c.r.pv=null;ficMx(n,()=>zCalc(c).pvMax,c.x,'pv');ok()},tp:n=>{c.r.tpv=n;ok()},dn:n=>`data-zx="st" data-p="${p}" data-d="-${n}"`,up:n=>`data-zx="st" data-p="${p}" data-d="${n}"`});
 return {al:R.cur.pv>0?'':c.ds.f>=3?'Morto':c.ds.s>=3?'Estabilizado':'Caído',at:AK.map(a=>[AB[a],sg(R.m[a]),R.a[a],AN[a],zRt('at:'+a)]),
 rs:[b('Vida','pv',R.cur.pv,R.pvMax,c.r.tpv,'res.pv')],
 st:[['CA',R.ca],['Iniciativa',sg(R.ini),zRt('ini')],['Desloc.',String(R.desl).replace('.',',')+' m'],['Profic.',sg(R.pb)],['Perc. pass.',R.pp]].concat(R.cast[0]&&R.cast[0].cd?[['CD magia',R.cast[0].cd]]:[])}};
})();
// ===== D&D 5e (fim) =====
;FCM.ok('dnd');
