// ===== Falha Crítica · tema "Grafite & Laranja" =====
// Visual grafite escuro com destaque laranja queimado. Monta a tela inicial nova (destaques, fichas recentes, cards dos sistemas) e a barra inferior.
// Só usa o que o app já tem (db, SYSTEMS, openSys, NOVID...), sem mudar dados nem regras.
(()=>{
const D=document,H=D.documentElement;
H.classList.add('fcx');H.setAttribute('data-theme','dark');
try{const m=D.querySelector('meta[name="theme-color"]');if(m)m.content='#191e24'}catch(e){}
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
 tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.1l-5.8 5.8a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.3-.6-.6-2.3z"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h5v-5.5h3V20h5V9.5"/></svg>',
 sheet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
 fplus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2"/><path d="M12 5.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6z"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 2.5 5 13.5h6.2L10 21.5l9-11.5h-6.3z"/></svg>',
 hist:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4.5v4h4M12 7.5V12l3 2"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 gplay:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
 d20:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M12 2.5 7.6 14.4h8.8zM3.5 7.3l4.1 7.1M20.5 7.3l-4.1 7.1M7.6 14.4 12 21.5l4.4-7.1"/></svg>',
 stack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 9 4.6-9 4.6-9-4.6z"/><path d="m3 12 9 4.6 9-4.6M3 16.4 12 21l9-4.6"/></svg>',
 crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 8 8 12l4-7 4 7 4.5-4-1.8 10.5H5.3z"/><path d="M5.5 21h13"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.6"/><path d="M2.8 20c.8-3.6 3.3-5.6 6.2-5.6s5.4 2 6.2 5.6"/><path d="M15.5 4.8a3.4 3.4 0 0 1 0 6.4M18 14.6c1.8.7 3 2.4 3.4 5"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.3-4.2 4.2-6.3 7.5-6.3s6.2 2.1 7.5 6.3"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3.5" y="4" width="4" height="16" rx="1"/><rect x="9" y="6.5" width="4" height="13.5" rx="1"/><path d="m15 7.2 3.6-1 3 12.6-3.6 1z"/></svg>',
 mesa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="13" rx="7.5" ry="3.5"/><path d="M4.5 13v2.5c0 1.9 3.4 3.5 7.5 3.5s7.5-1.6 7.5-3.5V13"/><circle cx="12" cy="5" r="2"/><circle cx="3.5" cy="9.5" r="1.6"/><circle cx="20.5" cy="9.5" r="1.6"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/></svg>',
 map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3 19.5 6v6c0 4.8-3.2 8.1-7.5 9.7C7.7 20.1 4.5 16.8 4.5 12V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.4-9.2-9.4C1.7 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.5 3.3 4.4 6.6-1.7 5-9.2 9.4-9.2 9.4z"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'};

// ---------- fichas abertas recentemente (só neste aparelho) ----------
const RK='fc_recentes';
const rec=()=>{try{return JSON.parse(localStorage.getItem(RK)||'{}')||{}}catch(e){return {}}};
const mark=id=>{if(!id)return;const r=rec();r[id]=Date.now();const ks=Object.keys(r).sort((a,b)=>r[b]-r[a]).slice(0,40);const o={};ks.forEach(k=>o[k]=r[k]);try{localStorage.setItem(RK,JSON.stringify(o))}catch(e){}};
// toque num card de ficha em qualquer lista de sistema (o botão de apagar não conta)
D.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||t.closest('button:not(.card)'))return;const c=t.closest('#app .card[data-open],#app .card[data-id]');if(c)mark(c.dataset.open||c.dataset.id)},true);
let lastCur=null;
setInterval(()=>{const c=G('cur');const id=c&&c.id;if(id&&id!==lastCur){lastCur=id;mark(id)}else if(!id)lastCur=null},1200);

const SYS=()=>G('SYSTEMS')||[];
const sysOf=c=>c&&c.sis?c.sis:'t20';
// nome do sistema da comunidade de uma ficha (cada sistema criado tem o seu)
const csNome=c=>{try{const o=JSON.parse(localStorage.getItem('fc_cs')||'{}'),s=(o.l||[]).find(x=>x.id===c.csid);return s&&s.n||''}catch(e){return ''}};
const sysName=id=>{const s=SYS().find(x=>x.id===id);return s?s.nome:({t20:'Tormenta20',dnd:'D&D 5e',op:'Ordem Paranormal',fm:'Feiticeiros & Maldições',cl:'Clarissima Luceat',rup:'A Ruptura',opr:'OP RPG'}[id]||id)};
const str=v=>typeof v==='string'?v.trim():'';
const level=c=>{const n=c.nivel!=null?c.nivel:c.nv;return (typeof n==='number'||(typeof n==='string'&&/^\d+$/.test(n)))&&+n>0?'Nível '+n:''};
const sysDe=c=>sysOf(c)==='cs'&&csNome(c)||sysName(sysOf(c));
const subOf=c=>[sysDe(c),[str(c.classe),level(c)].filter(Boolean).join(' ')].filter(Boolean).join(' • ');
const visible=c=>{const id=sysOf(c);return SYS().some(s=>s.id===id&&!s.menu&&!s.lock)};
function recentes(all){const db=(G('db')||[]).filter(c=>c&&c.id&&visible(c));const r=rec();
 const idx=new Map(db.map((c,i)=>[c.id,i]));
 const L=db.slice().sort((a,b)=>((r[b.id]||0)-(r[a.id]||0))||(idx.get(a.id)-idx.get(b.id)));
 return {L:all?L:L.slice(0,3),n:db.length}}

// abre uma ficha a partir da tela inicial: entra no sistema e toca no card dela
function abrirFicha(c){const os=G('openSys');if(!os)return;os(sysOf(c));let t=0;const cs=sysOf(c)==='cs';
 const tk=()=>{if(cs){if(window.csAbrir&&G('SYS')==='cs'&&D.querySelector('#app .hbw'))window.csAbrir(c.id);else if(++t<60)setTimeout(tk,80);return}
  const el=[...D.querySelectorAll('#app .card[data-open],#app .card[data-id]')].find(e=>(e.dataset.open||e.dataset.id)===c.id);
  if(el){el.click();return}if(++t<30)setTimeout(tk,80)};setTimeout(tk,120)}

function heroSlides(){const S=SYS(),out=[];const img=id=>{const s=S.find(x=>x.id===id);return s&&s.img?s.img:''};const has=id=>S.some(x=>x.id===id);const os=id=>{const o=G('openSys');if(o)o(id)};
 // ordem dos destaques: Doações, Mesas, Criador de mapas, Chat, Roadmap e o convite para criar a ficha
 if(window.doaOpen)out.push({cls:'doa',pill:'♥ Apoie o site',t:'Apoie o Falha Crítica',p:'Doe por Pix. É só doação: não libera nada no site. Doando a partir de R$ 1, você ganha a TAG de apoiador no perfil.',b:'Quero apoiar',ic:IC.heart,bg:'',go:()=>window.doaOpen()});
 if(has('mesa'))out.push({cls:'mesa',pill:'Novo · Mesas',t:'Ache gente para jogar',p:'Mesas gratuitas de RPG para jogador e mestre. Escolha sistema, dia e horário, e o grupo da mesa nasce no chat.',b:'Procurar mesas',ic:IC.mesa,bg:'',go:()=>os('mesa')});
 if(has('mapa'))out.push({cls:'mapa',pill:'Beta · Criador de mapas',t:'Monte o mapa da sua mesa',p:'Terreno, rios, construções e vegetação, em Fantasia ou Distopia. Depois, leve para o Tabletop da campanha.',b:'Criar um mapa',ic:IC.map,bg:'',go:()=>os('mapa')});
 if(has('chat'))out.push({cls:'chat',pill:'Novo · Chat',t:'Converse com a Comunidade',p:'Chat público para falar com todo mundo e conversas privadas protegidas com criptografia de ponta a ponta.',b:'Abrir o chat',ic:IC.chat,bg:'',go:()=>os('chat')});
 if(has('road'))out.push({cls:'road',pill:'Roadmap',t:'O que vem por aí',p:'Veja o que já chegou e o que está nos planos: novos sistemas, ferramentas para o Mestre e mais.',b:'Ver o roadmap',ic:IC.map,bg:'',go:()=>os('road')});
 const sist=S.filter(x=>!x.menu&&x.img&&!x.lock&&!svHidden(x.id));
 if(sist.length)out.push({cls:'fic',pill:'🔥 Fichas',t:'Crie a sua ficha',p:sist.map(x=>x.nome).join(', ').replace(/, ([^,]*)$/,' e $1')+'. A ficha faz as contas sozinha.',b:'Criar ficha agora',ic:IC.d20,bg:'',go:()=>scrollSys()});
 return out}
function scrollSys(){setView('bib')}

let heroTimer=null;
function hero(){const sl=heroSlides();if(!sl.length)return null;const w=D.createElement('section');w.className='fx-hero';w.setAttribute('aria-label','Destaques');
 w.innerHTML=`<div class="fx-track noswipe">${sl.map((s,i)=>`<article class="fx-slide${s.am?' am':''}${s.cls?' '+s.cls:''}" aria-roledescription="slide" aria-label="${i+1} de ${sl.length}"><i style="background-image:url('${E(s.bg)}')"></i><span class="fx-pill">${E(s.pill)}</span><h2>${E(s.t)}</h2><p>${E(s.p)}</p><button type="button" class="fx-cta" data-fxgo="${i}">${s.ic}${E(s.b)}</button></article>`).join('')}</div>${sl.length>1?`<button type="button" class="fx-arr l" aria-label="Anterior">${IC.l}</button><button type="button" class="fx-arr r" aria-label="Próximo">${IC.r}</button><div class="fx-dots">${sl.map((_,i)=>`<b${i?'':' class="on"'}></b>`).join('')}</div>`:''}`;
 const tr=w.querySelector('.fx-track'),dots=[...w.querySelectorAll('.fx-dots b')];
 const at=()=>Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));
 const go=i=>{const n=sl.length;i=(i+n)%n;tr.scrollTo({left:i*tr.clientWidth,behavior:'smooth'})};
 tr.addEventListener('scroll',()=>{const i=at();dots.forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});
 w.addEventListener('click',e=>{const b=e.target.closest('[data-fxgo]');if(b){sl[+b.dataset.fxgo].go();return}
  if(e.target.closest('.fx-arr.l'))go(at()-1);else if(e.target.closest('.fx-arr.r'))go(at()+1)});
 clearInterval(heroTimer);
 if(sl.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let hold=0;
  // enquanto o dedo está no banner (e 9 s depois) a troca automática espera; ela também não troca no meio de um deslize
  let touching=false;const h=()=>{hold=Date.now()};
  ['pointerdown','touchstart','focusin','wheel'].forEach(ev=>w.addEventListener(ev,()=>{touching=ev==='touchstart'||touching;h()},{passive:true}));
  ['touchend','touchcancel'].forEach(ev=>w.addEventListener(ev,()=>{touching=false;h()},{passive:true}));
  heroTimer=setInterval(()=>{if(!w.isConnected){clearInterval(heroTimer);return}if(touching||Date.now()-hold<9000||D.hidden)return;
   const cw=Math.max(1,tr.clientWidth),off=tr.scrollLeft%cw;if(off>2&&cw-off>2)return;go(at()+1)},6500)}
 return w}

function recentBox(all){const {L,n}=recentes(all);const w=D.createElement('section');w.className='fx-recent fx-mine';
 w.innerHTML=`<div class="fx-sh"><b>${IC.sheet}Minhas fichas</b>${n>3?`<button type="button" data-fxall>${all?'Mostrar menos':`Ver todas (${n})`}</button>`:''}</div>`+
 (L.length?`<div class="fx-rc">${L.map(c=>{const s=sysOf(c),nm=str(c.nome)||'Sem nome';return `<button type="button" class="fx-fc" data-fxf="${E(c.id)}"><span class="fx-av ${E(s)}" aria-hidden="true">${E(nm.charAt(0).toUpperCase())}</span><span><b>${E(nm)}</b><small>${E(subOf(c))}</small></span><span class="fx-go" aria-hidden="true">Abrir ›</span></button>`}).join('')}</div>`
 :`<div class="fx-empty"><b>Nenhuma ficha ainda</b>Escolha um sistema abaixo e toque em “Nova ficha”.</div>`);
 w.addEventListener('click',e=>{const a=e.target.closest('[data-fxall]');if(a){w.replaceWith(recentBox(!all));return}
  const f=e.target.closest('[data-fxf]');if(f){const c=(G('db')||[]).find(x=>x.id===f.dataset.fxf);if(c)abrirFicha(c)}});
 return w}

// ---------- tela inicial no modelo novo: "Seu espaço de jogo" ----------
const ago=t=>{const s=(Date.now()-t)/1000;if(!(s>=0))return '';if(s<60)return 'agora';const m=s/60|0;if(m<60)return 'há '+m+' min';const h=m/60|0;if(h<24)return 'há '+h+(h>1?' horas':' hora');
 const d=h/24|0;if(d<2)return 'ontem';if(d<30)return 'há '+d+' dias';const ms=d/30|0;return ms<12?'há '+ms+(ms>1?' meses':' mês'):'há mais de um ano'};
const dm=t=>{try{return new Date(+t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}catch(e){return ''}};
const sysImg=id=>{const s=SYS().find(x=>x.id===id);return s&&s.img?s.img:''};
const sysSig=id=>({t20:'T20',dnd:'D&D',op:'OP',fm:'F&M',cl:'CL',rup:'RUP',opr:'OPR',ij:'IJ',fu:'FU',rn:'RN',vm:'VAM'}[id]||'RPG');
const I1=(i,t)=>t?`<span>${i}${E(t)}</span>`:'';
function welcome(){const w=D.createElement('section');w.className='fx-wel';const n=(G('db')||[]).length;
 w.innerHTML=`<i class="fx-wi" aria-hidden="true">${IC.d20}</i><div><h2>Seu espaço de jogo</h2><p>${n?'Tudo pronto para a próxima sessão.':'Crie a sua primeira ficha e comece a jogar.'}</p></div>`;return w}
// acesso rápido: no computador fica ao lado de "Continuar de onde parou"; no celular, depois de "Suas mesas"
function quickH(){const hasS=id=>SYS().some(x=>x.id===id);
 const q=[['nova','Nova ficha',IC.fplus],['camp','Criar campanha',IC.crown],hasS('mesa')&&['mesa','Criar mesa',IC.users],hasS('hb')&&['hb','Explorar biblioteca',IC.book],!hasS('hb')&&hasS('com')&&['com','Explorar a Comunidade',IC.book]].filter(Boolean);
 return `<div class="fx-ch fx-chs">${IC.bolt}<b>Acesso rápido</b></div>${q.map(([k,l,i])=>`<button type="button" class="fx-qi" data-fxq="${k}"><i aria-hidden="true">${i}</i><span>${l}</span><em aria-hidden="true">${IC.r}</em></button>`).join('')}`}
function quickGo(e){const k=e.target.closest('[data-fxq]');if(!k)return;const v=k.dataset.fxq;
 if(v==='nova')novaFicha();else if(v==='camp')novaCamp();else G('openSys')&&G('openSys')(v)}
function quickCel(){const w=D.createElement('section');w.className='fx-quick fx-quickm';w.innerHTML=quickH();w.addEventListener('click',quickGo);return w}
// "Nova ficha" pergunta: ficha do zero ou com assistência (a janela do criador de fichas)
function novaFicha(){if(window.fcCriador)window.fcCriador();else scrollSys()}
// "Criar campanha": abre o Mestre na escolha do sistema e, escolhido o sistema, já abre a janela "Nova campanha"
let campT=0;
function novaCamp(){const os=G('openSys');if(!os)return;if(window.gmReset)gmReset();os('gm');clearInterval(campT);let foi=false;const t0=Date.now();
 campT=setInterval(()=>{const s=G('SYS');if(s==='gm')foi=true;if((foi&&s!=='gm')||Date.now()-t0>180000){clearInterval(campT);return}
  const b=foi&&D.querySelector('#app [data-gm="new"]');if(b){clearInterval(campT);b.click()}},150)}
function dash(){const {L}=recentes(false),c=L[0];const w=D.createElement('section');w.className='fx-dash';const hasS=id=>SYS().some(x=>x.id===id);
 let cont;
 if(c){const s=sysOf(c),nm=str(c.nome)||'Sem nome',im=sysImg(s),lv=level(c),r=rec()[c.id];
  cont=`<div class="fx-cbody">${im?`<img class="fx-cth" src="${E(im)}" alt="" loading="lazy">`:`<span class="fx-cth fx-ctx">${E(sysSig(s))}</span>`}<div class="fx-cinf"><b>${E(nm)}</b><small>${E([sysDe(c),lv].filter(Boolean).join(' • '))}</small>`+
   `<div class="fx-cmeta">${I1(IC.user,str(c.raca)||str(c.origem))}${I1(IC.crown.replace('<svg','<svg data-x'),str(c.classe))}${r?I1(IC.hist,'Aberta '+ago(r)):''}</div>`+
   `<button type="button" class="fx-ob" data-fxf="${E(c.id)}">Abrir ficha ${IC.r}</button></div></div>`}
 else cont=`<div class="fx-cbody"><span class="fx-cth fx-ctx" aria-hidden="true">${IC.d20}</span><div class="fx-cinf"><b>Nenhuma ficha ainda</b><small>Escolha um sistema e crie a sua primeira ficha.</small><button type="button" class="fx-ob" data-fxq="nova">Criar ficha ${IC.r}</button></div></div>`;
 w.innerHTML=`<div class="fx-cont"><button type="button" class="fx-ch"${c?` data-fxf="${E(c.id)}"`:' data-fxq="nova"'}>${IC.gplay}<b>Continuar de onde parou</b><em aria-hidden="true">${IC.r}</em></button>${cont}</div>`+
  `<div class="fx-quick">${quickH()}</div>`;
 w.addEventListener('click',e=>{const f=e.target.closest('[data-fxf]');if(f){const x=(G('db')||[]).find(y=>y.id===f.dataset.fxf);if(x)abrirFicha(x);return}
  quickGo(e)});
 return w}
// mesas: campanhas que a pessoa mestra (Mestre) e mesas online em que entrou com uma ficha
function mesaList(){const out=[];const gd=window.gmData,db=G('db')||[];
 try{(gd&&gd.camps()||[]).forEach(c=>{if(!c||!c.id)return;const n=Object.keys(c.pl||{}).length,ag=c.ag&&+c.ag.t>0?+c.ag.t:0;
  out.push({k:'gm',id:c.id,sy:c.sy||'t20',nome:str(c.nome)||'Campanha',sub:[sysName(c.sy||'t20'),n?n+(n>1?' jogadores':' jogador'):'sem jogadores'].join(' • '),ag,t:Math.max(+c.mt||0,+c.cr||0,ag&&ag<Date.now()?ag:0),pap:'Mestre'})})}catch(e){}
 try{const lk=gd&&gd.links()||{};Object.keys(lk).forEach(fid=>{const l=lk[fid],f=db.find(x=>x.id===fid);if(!l||!f)return;
  out.push({k:'pl',id:fid,sy:sysOf(f),nome:str(l.cn)||'Mesa online',sub:[sysName(sysOf(f)),'com '+(str(f.nome)||'sua ficha')].join(' • '),ag:0,t:+l.t||0,pap:'Jogador'})})}catch(e){}
 return out.sort((a,b)=>b.t-a.t)}
function abrirCamp(id,sy){const os=G('openSys');if(!os)return;if(G('SYS')!=='gm')os('gm');let t=0;
 const tk=()=>{const c=D.querySelector(`#app [data-gm="open"][data-id="${CSS.escape(id)}"]`);if(c){c.click();return}
  const s=D.querySelector(`#app [data-gm="sys"][data-sy="${CSS.escape(sy)}"]`);if(s&&t%4===0)s.click();if(++t<40)setTimeout(tk,90)};setTimeout(tk,150)}
function mesas(){const L=mesaList(),hasM=SYS().some(x=>x.id==='mesa');const w=D.createElement('section');w.className='fx-mesas';
 const st=m=>{if(m.ag&&m.ag>Date.now()-4*36e5)return m.ag<Date.now()+12*36e5?'<i class="fx-st on">Hoje</i>':'<i class="fx-st">Agendada</i>';return m.t&&Date.now()-m.t<7*864e5?'<i class="fx-st on">Ativa</i>':''};
 w.innerHTML=`<div class="fx-sh"><b>${IC.users}Suas mesas</b><button type="button" data-fxm="all">Ver todas ${IC.r}</button></div>`+
  (L.length?`<div class="fx-mg">${L.slice(0,4).map((m,i)=>`<button type="button" class="fx-mc" data-fxm="${i}"><i class="fx-md" aria-hidden="true">${IC.d20}</i><span class="fx-mi"><b>${E(m.nome)}</b><small>${E(m.sub)}</small><span class="fx-mm">${m.ag?`<span>${IC.cal}Sessão: ${E(dm(m.ag))}</span>`:`<span>${IC.crown}${E(m.pap)}</span>`}${st(m)}</span></span><em aria-hidden="true">${IC.r}</em></button>`).join('')}</div>`
  :`<div class="fx-empty"><b>Você ainda não tem mesas</b>Mestre uma campanha${hasM?' ou procure uma mesa para jogar':''}.<span class="fx-eb">${hasM?'<button type="button" data-fxm="mesa">Procurar mesas</button>':''}<button type="button" data-fxm="gm">Mestrar uma campanha</button></span></div>`);
 w.addEventListener('click',e=>{const b=e.target.closest('[data-fxm]');if(!b)return;const v=b.dataset.fxm,os=G('openSys');
  if(v==='all'||v==='gm'){os&&os('gm');return}if(v==='mesa'){os&&os('mesa');return}
  const m=L[+v];if(!m)return;if(m.k==='gm')abrirCamp(m.id,m.sy);else{const f=(G('db')||[]).find(x=>x.id===m.id);if(f)abrirFicha(f)}});
 return w}
function ativ(){const r=rec(),db=G('db')||[],L=[];
 Object.keys(r).forEach(id=>{const c=db.find(x=>x.id===id);if(c&&visible(c))L.push({t:r[id],ic:IC.sheet,tx:'Você abriu a ficha de '+(str(c.nome)||'Sem nome'),go:()=>abrirFicha(c)})});
 mesaList().forEach(m=>{if(m.t)L.push({t:m.t,ic:IC.users,tx:(m.k==='gm'?'Você mexeu na campanha ':'Você jogou na mesa ')+m.nome,go:()=>{if(m.k==='gm')abrirCamp(m.id,m.sy);else{const f=db.find(x=>x.id===m.id);if(f)abrirFicha(f)}}})});
 L.sort((a,b)=>b.t-a.t);const S=L.filter(x=>x.t<=Date.now()+6e4).slice(0,4);if(!S.length)return null;
 const w=D.createElement('section');w.className='fx-ativ';
 w.innerHTML=`<div class="fx-sh"><b>${IC.hist}Atividade recente</b></div><div class="fx-al">${S.map((a,i)=>`<button type="button" data-fxa="${i}"><i aria-hidden="true">${a.ic}</i><span>${E(a.tx)}</span><small>${E(ago(a.t))}</small></button>`).join('')}</div>`;
 w.addEventListener('click',e=>{const b=e.target.closest('[data-fxa]');if(b)S[+b.dataset.fxa].go()});return w}

// ---------- telas da tela inicial: Início, Minhas fichas, Biblioteca e Ferramentas ----------
// São quatro telas de verdade no menu; por baixo continuam sendo a tela inicial do app (as mesmas peças),
// só muda o que aparece. A escolha fica guardada para voltar à mesma tela depois de abrir uma ficha.
let fxView='inicio';try{const v=sessionStorage.getItem('fx_view');if(['inicio','fichas','bib','ferr'].includes(v))fxView=v}catch(e){}
H.dataset.fxv=fxView;
function setView(v,cb){const go=()=>{fxView=v;H.dataset.fxv=v;try{sessionStorage.setItem('fx_view',v)}catch(e){}window.scrollTo(0,0);updBar();if(cb)setTimeout(cb,40)};
 if(G('SYS')==null&&D.querySelector('#app .hubg')){go();return}
 const gh=G('goHub');if(!gh)return;fxView=v;H.dataset.fxv=v;gh();let t=0;const w=()=>{if(D.querySelector('#app .hubg'))go();else if(++t<30)setTimeout(w,80)};w()}
window.fxView=()=>fxView;
// botão voltar do celular: numa das telas (Minhas fichas, Biblioteca, Ferramentas) volta para o Início antes de sair
(()=>{let tries=0;const wrap=()=>{const o=window.FC_VOLTAR;if(typeof o!=='function'){if(++tries<50)setTimeout(wrap,200);return}if(o.fx)return;
 const f=function(){if(D.getElementById('fxdr')){closeDrawer();return true}if(D.getElementById('fxsch')){closeSearch();return true}
  const r=o.apply(this,arguments);if(r)return r;if(G('SYS')==null&&fxView!=='inicio'){setView('inicio');return true}return r};f.fx=1;window.FC_VOLTAR=f};wrap()})();
const fotoOf=c=>c&&typeof c.foto==='string'&&/^(data:image\/|https:\/\/)/.test(c.foto)?c.foto:'';
function fichasView(){const w=D.createElement('section');w.className='fx-fv';w.dataset.v='fichas';let fs='',q='';
 const draw=()=>{const db=(G('db')||[]).filter(c=>c&&c.id&&visible(c)),r=rec();
  const L=db.slice().sort((a,b)=>(r[b.id]||0)-(r[a.id]||0)).filter(c=>(!fs||sysOf(c)===fs)&&(!q||norm([c.nome,c.classe,c.raca,sysDe(c)].join(' ')).includes(norm(q))));
  const ss=[...new Set(db.map(sysOf))];
  w.querySelector('.fx-vc').textContent=db.length?db.length+(db.length>1?' fichas':' ficha'):'';
  w.querySelector('.fx-chips').innerHTML=ss.length>1?[['','Todos'],...ss.map(s=>[s,sysName(s)])].map(([k,l])=>`<button type="button" data-fxfs="${E(k)}" class="${k===fs?'on':''}">${E(l)}</button>`).join(''):'';
  w.querySelector('.fx-fg').innerHTML=L.length?L.map(c=>{const s=sysOf(c),nm=str(c.nome)||'Sem nome',ft=fotoOf(c),im=sysImg(s),lv=level(c);
   return `<button type="button" class="fx-fk" data-fxf="${E(c.id)}">${ft?`<img class="fx-fkp" src="${E(ft)}" alt="">`:`<span class="fx-fkp fx-fki">${E(nm.charAt(0).toUpperCase())}</span>`}<span class="fx-fkt"><b>${E(nm)}</b><small>${E([sysDe(c),lv].filter(Boolean).join(' • '))}</small><span class="fx-cmeta">${I1(IC.user,str(c.raca)||str(c.origem))}${I1(IC.crown,str(c.classe))}${r[c.id]?I1(IC.hist,ago(r[c.id])):''}</span></span>${im?`<img class="fx-fks" src="${E(im)}" alt="" loading="lazy">`:''}</button>`}).join('')
   :`<div class="fx-empty"><b>${db.length?'Nenhuma ficha encontrada':'Nenhuma ficha ainda'}</b>${db.length?'Tente outra busca ou outro sistema.':'Escolha um sistema na Biblioteca e crie a sua primeira ficha.'}</div>`};
 w.innerHTML=`<div class="fx-vh"><div><h2>Minhas fichas</h2><p class="fx-vc"></p></div><button type="button" class="fx-pb" data-fxq="nova">${IC.fplus}Nova ficha</button></div>
  <div class="fx-tools"><label class="fx-sb2">${IC.search}<input type="text" placeholder="Buscar ficha por nome, classe ou raça" aria-label="Buscar ficha"></label><div class="fx-chips" role="group" aria-label="Filtrar por sistema"></div></div><div class="fx-fg"></div>`;
 w.querySelector('input').addEventListener('input',e=>{q=e.target.value;draw()});
 w.addEventListener('click',e=>{const c=e.target.closest('[data-fxfs]');if(c){fs=c.dataset.fxfs;draw();return}const f=e.target.closest('[data-fxf]');if(f){const x=(G('db')||[]).find(y=>y.id===f.dataset.fxf);if(x)abrirFicha(x);return}
  if(e.target.closest('[data-fxq="nova"]'))novaFicha()});
 draw();return w}
function viewHead(v,t,p){const w=D.createElement('section');w.className='fx-vh fx-vh2';w.dataset.v=v;w.innerHTML=`<div><h2>${E(t)}</h2><p>${E(p)}</p></div>`;return w}
function ferrView(){const S=SYS(),has=id=>S.some(x=>x.id===id);const w=D.createElement('section');w.className='fx-tg2';w.dataset.v='ferr';
 const T=[['gm','Mestre','Campanhas, combate, tabletop, bestiário e diário da mesa.',IC.crown],has('mapa')&&['mapa','Criador de mapas','Terreno, rios, construções e vegetação para levar ao tabletop.',IC.map,'Beta'],
  ['cf','Criador de fichas','Monte a sua ficha do zero ou com assistência, passo a passo.',IC.fplus],has('mesa')&&['mesa','Mesas','Ache gente para jogar ou anuncie a sua mesa.',IC.mesa],
  has('tut')&&['tut','Tutorial','Vídeos ensinando a usar o app.',IC.play],has('road')&&['road','Roadmap','O que já chegou e o que vem por aí.',IC.info]].filter(Boolean);
 w.innerHTML=T.map(([k,l,p,i,bd])=>`<button type="button" class="fx-tk" data-fxt="${k}"><i aria-hidden="true">${i}</i><span><b>${E(l)}${bd?`<em>${E(bd)}</em>`:''}</b><small>${E(p)}</small></span><span class="fx-tkg" aria-hidden="true">${IC.r}</span></button>`).join('');
 w.addEventListener('click',e=>{const b=e.target.closest('[data-fxt]');if(!b)return;const k=b.dataset.fxt;if(k==='cf'){if(window.fcCriador)window.fcCriador();return}G('openSys')&&G('openSys')(k)});return w}

// ---------- organizar sistemas (lápis ao lado de "Escolha o sistema") ----------
// Cada pessoa escolhe quais sistemas aparecem na tela inicial e em que ordem.
// Fica salvo neste aparelho (fc_sysv) e, com login, em users/{uid}/meta/fc_sysv para os outros aparelhos.
// Esconder um sistema não apaga nenhuma ficha: elas continuam em "Fichas recentes" e voltam ao reexibir.
const VK='fc_sysv';
const IC_PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>';
const IC_UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>';
const IC_DN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const svGet=()=>{try{const o=JSON.parse(localStorage.getItem(VK)||'null');if(o&&typeof o==='object')return {h:Array.isArray(o.h)?o.h:[],o:Array.isArray(o.o)?o.o:[],t:+o.t||0}}catch(e){}return {h:[],o:[],t:0}};
const svUser=()=>{try{const C=window.FCCOMM;const u=C&&C.user&&C.user();return u&&u.uid?u:null}catch(e){return null}};
function svPush(p){const u=svUser();if(!u)return;try{Promise.resolve(window.FCCOMM.api()).then(a=>a&&a.putMeta&&a.putMeta(u.uid,VK,{d:JSON.stringify(p),t:p.t})).catch(()=>{})}catch(e){}}
function svSave(p){p.t=Date.now();try{localStorage.setItem(VK,JSON.stringify(p))}catch(e){}svPush(p)}
// ao entrar numa conta: traz a escolha salva nela (se for mais nova) ou envia a deste aparelho
let svPulled=null;
function svPull(){const u=svUser();if(!u||svPulled===u.uid)return;svPulled=u.uid;
 try{Promise.resolve(window.FCCOMM.api()).then(a=>a&&a.getMeta?a.getMeta(u.uid,VK):null).then(m=>{const loc=svGet();
  let r=null;try{r=m&&m.d?JSON.parse(m.d):null}catch(e){}
  if(r&&(+m.t||0)>loc.t){try{localStorage.setItem(VK,JSON.stringify({h:r.h||[],o:r.o||[],t:+m.t||Date.now()}))}catch(e){}const g=D.querySelector('#app .hubg');if(g)svApply(g)}
  else if(loc.t&&(!m||(+m.t||0)<loc.t))svPush(loc)}).catch(()=>{svPulled=null})}catch(e){svPulled=null}}
// sistemas que aparecem como card na tela inicial, já na ordem escolhida
function svList(){const S=SYS().filter(x=>!x.menu),p=svGet();const pos=id=>{const i=p.o.indexOf(id);return i<0?1e3+S.findIndex(x=>x.id===id):i};
 return S.slice().sort((a,b)=>pos(a.id)-pos(b.id)).map(s=>({s,on:!p.h.includes(s.id)}))}
const svHidden=id=>svGet().h.includes(id);
function svApply(g){const L=svList(),cards=[...g.querySelectorAll(':scope>.card.sys')];const byId=id=>cards.find(c=>(c.dataset.sys||c.dataset.lock)===id);
 const hint=g.querySelector(':scope>.fx-hint');
 // aviso de sistemas escondidos logo abaixo da frase, com atalho para reexibir
 const n=L.filter(x=>!x.on).length;let nt=g.querySelector(':scope>.fx-hidn');
 if(n&&hint){if(!nt){nt=D.createElement('div');nt.className='fx-hidn';hint.after(nt)}
  nt.innerHTML=`<span>${n===L.length?'Todos os sistemas estão escondidos.':n+(n>1?' sistemas escondidos.':' sistema escondido.')} As fichas continuam salvas.</span><button type="button" data-fxsv>Mostrar</button>`}
 else if(nt){nt.remove();nt=null}
 let anchor=nt||hint||g.querySelector(':scope>.hml'),vis=0;
 L.forEach(({s,on})=>{const c=byId(s.id);if(!c)return;c.classList.toggle('fx-off',!on);if(anchor){anchor.after(c);anchor=c}if(on&&(s.img||s.lock))vis++});
 // no PC: a largura dos cards segue quantos estão à mostra (3 ou 2 por linha), como no app
 // sistemas que ainda vão chegar ("Daqui a pouco") ficam logo depois dos outros sistemas, antes do Mestre
 {const gm=g.querySelector(':scope>.card.sys.gm');if(gm)g.querySelectorAll(':scope>.card.sys.breve').forEach(c=>gm.before(c))}
 if(vis)g.style.setProperty('--sp',vis%3===0||vis===5?4:6);
 const pen=g.querySelector(':scope>.hml [data-fxsv]');if(pen)pen.classList.toggle('on',n>0)}
function svOpen(){let m=D.getElementById('fxsv');if(m)m.remove();m=D.createElement('div');m.id='fxsv';
 const row=({s,on},i,a)=>{let n=0;try{n=s.conta()}catch(e){}const U=s.un||['ficha','fichas'];
  const th=s.img?`<i class="fx-svth" style="background-image:url('${E(s.img)}')"></i>`:`<i class="fx-svth ic">${s.ic||E(s.sigla||'')}</i>`;
  return `<li class="${on?'':'off'}" data-id="${E(s.id)}">${th}<span><b>${E(s.nome)}</b><small>${s.lock?'Bloqueado por enquanto':n?n+' '+(n>1?U[1]:U[0]):'Nenhuma '+U[0]}</small></span>
  <button type="button" class="fx-svmv" data-mv="-1" aria-label="Subir ${E(s.nome)}"${i?'':' disabled'}>${IC_UP}</button><button type="button" class="fx-svmv" data-mv="1" aria-label="Descer ${E(s.nome)}"${i<a.length-1?'':' disabled'}>${IC_DN}</button>
  <button type="button" class="fx-svsw" role="switch" aria-checked="${on}" aria-label="Mostrar ${E(s.nome)}"><i></i></button></li>`};
 const paint=()=>{const L=svList();m.querySelector('ul').innerHTML=L.map(row).join('');const g=D.querySelector('#app .hubg');if(g)svApply(g)};
 m.innerHTML=`<div class="fx-svp" role="dialog" aria-modal="true" aria-labelledby="fxsvt"><div class="fx-svh"><b id="fxsvt">${IC_PEN}Organizar sistemas</b><button type="button" data-x aria-label="Fechar">✕</button></div>
 <p>Escolha quais sistemas aparecem na tela inicial e em que ordem. Esconder um sistema não apaga as fichas dele.</p><ul></ul>
 <div class="fx-svf"><button type="button" data-all>Mostrar todos</button><button type="button" data-x class="ok">Pronto</button></div></div>`;
 D.body.append(m);D.body.style.overflow='hidden';paint();requestAnimationFrame(()=>m.classList.add('on'));
 const close=()=>{m.classList.remove('on');D.body.style.overflow='';D.removeEventListener('keydown',esc);setTimeout(()=>m.remove(),200)};
 const esc=e=>{if(e.key==='Escape')close()};D.addEventListener('keydown',esc);
 m.addEventListener('click',e=>{const t=e.target;if(t===m||t.closest('[data-x]')){close();return}
  if(t.closest('[data-all]')){const p=svGet();p.h=[];svSave(p);paint();return}
  const li=t.closest('li[data-id]');if(!li)return;const id=li.dataset.id;
  if(t.closest('.fx-svsw')){const p=svGet();p.h=p.h.includes(id)?p.h.filter(x=>x!==id):p.h.concat(id);svSave(p);paint();const b=m.querySelector(`li[data-id="${id}"] .fx-svsw`);if(b)b.focus();return}
  const mv=t.closest('[data-mv]');if(mv&&!mv.disabled){const ids=svList().map(x=>x.s.id),i=ids.indexOf(id),j=i+(+mv.dataset.mv);if(j<0||j>=ids.length)return;
   [ids[i],ids[j]]=[ids[j],ids[i]];const p=svGet();p.o=ids;svSave(p);paint();const b=m.querySelector(`li[data-id="${id}"] [data-mv="${mv.dataset.mv}"]`);(b&&!b.disabled?b:m.querySelector(`li[data-id="${id}"] .fx-svsw`)).focus()}});
 const f=m.querySelector('.fx-svsw');if(f)f.focus()}
D.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('#app [data-fxsv]');if(b)svOpen()});

function enhanceHub(g){if(g.dataset.fx)return;g.dataset.fx='1';
 const ml=g.querySelector(':scope>.hml');
 const S=SYS();
 // cards dos sistemas: imagem em cima, nome, descrição e contagem embaixo
 g.querySelectorAll(':scope>.card.sys.cover').forEach(el=>{const id=el.dataset.sys||el.dataset.lock;const s=S.find(x=>x.id===id);if(!s||el.querySelector('.fx-sb'))return;
  let n=0;try{n=s.conta()}catch(e){}const U=s.un||['ficha','fichas'];
  const b=D.createElement('span');b.className='fx-sb';
  b.innerHTML=`<b>${E(s.nome)}</b><small>${E(s.sub||'')}</small><span>${s.lock?'<i>Bloqueado por enquanto</i>':`<i>${n?n+' '+(n>1?U[1]:U[0]):'Nenhuma '+U[0]+' ainda'}</i><i>Entrar ${IC.r.replace('<svg','<svg width="16" height="16"')}</i>`}</span>`;
  el.appendChild(b)});
 if(ml){ml.classList.add('fx-sys');const b=ml.querySelector('b');if(b&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',IC.stack);
  const sp=ml.querySelector('span');if(sp)sp.remove();
  const h=hero(),wl=welcome(),da=dash(),me=mesas(),qk=quickCel(),at=ativ(),fv=fichasView(),bh=viewHead('bib','Biblioteca','Sistemas e homebrews para as suas fichas.'),th=viewHead('ferr','Ferramentas','Tudo o que ajuda a mestrar e a jogar.'),tv=ferrView();[wl,da,me,qk,at,h].forEach(x=>x&&(x.dataset.v='inicio'));const hint=D.createElement('p');hint.className='fx-hint';hint.textContent='Escolha um sistema para criar ou abrir as suas fichas.';
  ml.before(...[wl,da,me,qk,at,h,fv,th,tv,bh].filter(Boolean));ml.after(hint);
  ml.insertAdjacentHTML('beforeend',`<button type="button" class="fx-pen" data-fxsv aria-label="Organizar sistemas" title="Organizar sistemas">${IC_PEN}</button>`);
  const sg=sysSeg(0);if(sg)ml.before(sg)}
 svApply(g);
 g.querySelectorAll(':scope>.card.nov.on,:scope>.bkn').forEach(x=>x.dataset.v='inicio');
 {const cl=g.querySelector(':scope>.cld');if(cl){cl.dataset.v=cl.dataset.st==='in'?'conta':'inicio bib';const wl=g.querySelector(':scope>.fx-wel');if(wl&&cl.dataset.st!=='in')wl.after(cl)}}g.querySelectorAll(':scope>.card.sys.gm').forEach(x=>x.dataset.v='ferr');
 const rd=S.find(x=>x.id==='road');if(rd&&!g.querySelector('.fx-li.road')){const a=D.createElement('button');a.type='button';a.className='fx-li road';a.dataset.fxo='road';
  a.innerHTML=`<i aria-hidden="true">${IC.map}</i><span><b>${E(rd.nome)}</b><small>${E(rd.sub)}</small></span><em aria-hidden="true">›</em>`;a.addEventListener('click',()=>G('openSys')&&G('openSys')('road'));
  const lic=g.querySelector(':scope>.lic-h');if(lic)lic.before(a);else g.appendChild(a)}}

function enhanceTitle(){const t=D.getElementById('ttl');if(!t)return;
 const want=H.classList.contains('hubm')&&G('SYS')==null&&D.querySelector('#app .hubg');
 const tg=t.querySelector('.fx-tg');
 if(want&&!tg){const tx=t.textContent;t.innerHTML=`<span><span class="fx-nm">${E(tx)}</span><span class="fx-tg">Fichas de RPG</span></span>`}
 else if(!want&&tg){const nm=t.querySelector('.fx-nm');t.textContent=nm?nm.textContent:t.textContent}}

// ---------- barra inferior ----------
let bar=null;
function mkBar(){if(bar)return bar;bar=D.createElement('div');bar.id='fxbar';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Menu');bar.hidden=true;
 const hasS=id=>SYS().some(x=>x.id===id);
 // no computador é o menu lateral (com a marca em cima e Configurações/Sobre embaixo); no celular é a barra de baixo,
 // só com Início, Minhas fichas, Sistemas, Mesas e Mestre (o resto fica no menu das três barrinhas)
 const it=(k,l,i,o)=>`<button type="button" data-fxb="${k}"${o&&o.pc?' class="fx-pco"':''}>${i}<span>${l}</span>${o&&o.bt?'<em class="fx-bt">Beta</em>':''}${k==='ch'?'<i class="fx-nb" aria-hidden="true" hidden></i>':''}</button>`;
 bar.innerHTML=`<div class="fx-brand" aria-hidden="true"><b>Falha<br>Crítica</b></div>`+
  [['i','Início',IC.home],['f','Minhas fichas',IC.sheet],['b','Biblioteca',IC.book],['c','Comunidade',IC.users],hasS('chat')&&['ch','Chat',IC.chat],['t','Ferramentas',IC.tool]]
  .filter(Boolean).map(([k,l,i,o])=>it(k,l,i,o)).join('')+
  `<div class="fx-bfoot">${hasS('perfil')?it('pf','Configurações',IC.gear):''}${hasS('road')?`<button type="button" class="fx-pco fx-sobre" data-fxo="road">${IC.info}<span>Sobre o Falha Crítica</span></button>`:''}</div>`;
 D.body.appendChild(bar);chatBadge(G('fcChatUnread')?G('fcChatUnread')():0,true);
 bar.addEventListener('click',e=>{const so=e.target.closest('[data-fxo]');if(so){G('openSys')&&G('openSys')(so.dataset.fxo);return}
  const b=e.target.closest('[data-fxb]');if(!b)return;barTap=performance.now();const k=b.dataset.fxb;fxNav(k)});
 return bar}
// leva para uma parte do site (usado pela barra, pelo menu das três barrinhas e pela tela inicial)
function fxNav(k){const onHub=G('SYS')==null&&!!D.querySelector('#app .hubg');
 const toHub=cb=>{if(onHub){cb();return}const gh=G('goHub');if(gh){gh();let t=0;const w=()=>{if(D.querySelector('#app .hubg'))setTimeout(cb,60);else if(++t<30)setTimeout(w,80)};w()}};
 const os=id=>{if(G('SYS')!==id&&G('openSys'))G('openSys')(id)};
 const V={i:'inicio',f:'fichas',b:'bib',s:'bib',t:'ferr'};
 if(V[k]){setView(V[k]);return}
 else if(k==='m')os('gm');
 else if(k==='c'){if(SYS().some(x=>x.id==='com')&&!COMG.includes(G('SYS')))os('com')}
 else if(k==='me')os('mesa');else if(k==='ma')os('mapa');else if(k==='ch')os('chat');else if(k==='pf')os('perfil');else if(k==='hb')os('hb')}
window.fxNav=fxNav;
// selo de mensagens não lidas em cima do Chat (o chat avisa pelo evento 'fc-chat-unread')
function chatBadge(n,first){if(!bar)return;const btn=bar.querySelector('[data-fxb="ch"]'),nb=btn&&btn.querySelector('.fx-nb');if(!nb)return;
 n=Math.max(0,n|0);const was=nb.hidden?0:+(nb.dataset.n||0);nb.dataset.n=n;nb.textContent=n>99?'99+':String(n);nb.hidden=!n;
 btn.setAttribute('aria-label',n?`Chat, ${n} não ${n>1?'lidas':'lida'}`:'Chat');
 if(n>was&&!first&&!matchMedia('(prefers-reduced-motion: reduce)').matches)nb.animate([{transform:'scale(.4)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}
window.addEventListener('fc-chat-unread',e=>chatBadge(e.detail));
let barTap=-1e9,barRe=0;
// na tela inicial, Fichas e Sistemas levam à mesma tela: a parte que está à vista decide qual fica marcada
let hubSec='i',hubLock=-1e9;
// em que parte da tela inicial a pessoa está: Início (topo), Minhas fichas ou Sistemas
function secHub(){if(window.scrollY<=40)return 'i';const se=D.scrollingElement||H,fim=window.innerHeight+window.scrollY>=se.scrollHeight-4;
 const at=el=>{if(!el)return false;const t=el.getBoundingClientRect().top;return t<=150||(fim&&t<=window.innerHeight*.5)};
 if(at(D.querySelector('#app .fx-hseg')||D.querySelector('#app .hml.fx-sys')))return 's';
 if(at(D.querySelector('#app .fx-mine')))return 'f';return 'i'}
function hubScroll(){if(bar&&!bar.hidden&&performance.now()-hubLock>1200){const n=secHub();if(n!==hubSec){hubSec=n;updBar()}}}
function updBar(){const b=mkBar();const sys=G('SYS'),nav=D.getElementById('nav');
 const onHub=sys==null&&!!D.querySelector('#app .hubg');
 // na lista de campanhas do Mestre (sem abas abertas) a barra também aparece
 const onGm=sys==='gm'&&H.classList.contains('hubm')&&(!nav||nav.hidden)&&!D.querySelector('#app .gmt,#app [data-gmtab]');
 const top=topApp();const onCom=top&&COMG.includes(sys),onHb=top&&sys==='hb',onMe=top&&sys==='mesa',onCh=top&&sys==='chat',onMa=top&&sys==='mapa',onPf=top&&['perfil','tut','doa'].includes(sys);
 const show=onHub||onGm||onCom||onHb||onMe||onCh||onMa||onPf||(top&&sys==='road');
 // trocando de aba pela barra, a tela passa por um instante "no meio" (título ainda carregando): a barra não desce e sobe nesse meio-tempo
 if(!show&&!b.hidden&&(H.classList.contains('trn')||performance.now()-barTap<900)){clearTimeout(barRe);barRe=setTimeout(updBar,120);return}
 b.hidden=!show;H.classList.toggle('fxb',show);
 H.classList.toggle('fxhub',onHub);
 if(!onHub&&performance.now()-hubLock>1200)hubSec='i';
 const cur={i:onHub&&fxView==='inicio',f:onHub&&fxView==='fichas',b:(onHub&&fxView==='bib')||onHb,t:(onHub&&fxView==='ferr')||onGm||onMa,pf:onPf,s:(onHub&&hubSec==='s')||onHb,m:onGm,c:onCom,me:onMe,ch:onCh,ma:onMa};
 b.querySelectorAll('[data-fxb]').forEach(x=>x.classList.toggle('on',!!cur[x.dataset.fxb]))}

// ---------- telas do app (Comunidade, Homebrews, Chat, Perfil, Tutorial, Roadmap) ----------
// Os Homebrews (id 'hb') moram na aba Sistemas, num seletor Sistemas | Homebrews; a Comunidade fica só com o Explorar.
const APPS=['com','hb','cs','mesa','chat','mapa','perfil','tut','road','adm','doa'],COMG=['com','mesa'];
// tela principal de cada uma (e não as telas de dentro): o título começa com o nome dela
const topApp=()=>{const sys=G('SYS');if(!APPS.includes(sys))return false;const s=SYS().find(x=>x.id===sys),t=D.getElementById('ttl');const tx=t?t.textContent.trim():'';return !!(s&&(tx.startsWith(s.nome)||(COMG.includes(sys)&&tx.startsWith('Comunidade'))))};
window.FC_TOPAPP=topApp;window.FC_APPS=APPS;
// troca de aba da Comunidade sem a transição da tela inteira: só o conteúdo desliza
let segFrom=null;
function segGo(id,a,b){const s=SYS().find(x=>x.id===id);if(!s)return;segFrom=a;
 try{Function('v','SYS=v;cur=null')(id);s.abrir()}catch(e){segFrom=null;G('openSys')&&G('openSys')(id);return}
 window.scrollTo(0,0);tick();const ap=D.getElementById('app');if(!ap)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const dir=b>a?1:-1;[...ap.children].filter(el=>!el.classList.contains('fx-seg')).forEach(el=>{
  el.animate([{transform:`translateX(${dir*36}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})})}
// seletor Sistemas | Homebrews: no hub (antes de "Escolha o sistema") e no topo da tela dos Homebrews
let sysFrom=null;
function sysSeg(ix){if(!SYS().some(x=>x.id==='hb'))return null;const sg=D.createElement('div');sg.className='fx-seg fx-hseg';sg.setAttribute('role','tablist');sg.setAttribute('aria-label','Sistemas');sg.style.setProperty('--n',2);
 sg.innerHTML=`<span class="fx-ind" aria-hidden="true"></span>`+[['s','Sistemas',IC.stack],['hb','Homebrews',IC.book]].map(([id,l,i],j)=>`<button type="button" role="tab" aria-selected="${j===ix}" class="${j===ix?'on':''}" data-fxhs="${id}">${i}${l}</button>`).join('');
 const ind=sg.querySelector('.fx-ind');const from=sysFrom!=null?sysFrom:ix;sysFrom=null;
 ind.style.setProperty('--i',from);if(from!==ix)requestAnimationFrame(()=>requestAnimationFrame(()=>ind.style.setProperty('--i',ix)));
 sg.addEventListener('click',e=>{const x=e.target.closest('[data-fxhs]');if(!x)return;const to=x.dataset.fxhs==='hb'?1:0;if(to===ix)return;sysFrom=ix;
  if(to===1){G('openSys')&&G('openSys')('hb');return}
  fxView='bib';H.dataset.fxv='bib';try{sessionStorage.setItem('fx_view','bib')}catch(e){}const gh=G('goHub');if(!gh){sysFrom=null;return}gh();let t=0;const w=()=>{if(D.querySelector('#app .hubg'))setTimeout(()=>{const h=D.querySelector('#app .fx-hseg');if(h)h.scrollIntoView({block:'start'});updBar()},60);else if(++t<30)setTimeout(w,80)};w()});
 return sg}
function enhanceApp(){const sys=G('SYS');H.classList.toggle('fxapp',APPS.includes(sys));if(!topApp())return;const ap=D.getElementById('app');if(!ap||!ap.firstElementChild)return;
 if(COMG.includes(sys)&&!ap.querySelector(':scope>.fx-seg')){const it=[['com','Explorar',IC.users],['mesa','Mesas',IC.mesa]].filter(([id])=>SYS().some(x=>x.id===id));
  if(it.length>1){const sg=D.createElement('div');sg.className='fx-seg';sg.setAttribute('role','tablist');sg.setAttribute('aria-label','Comunidade');
   const ix=it.findIndex(([id])=>id===sys);sg.style.setProperty('--n',it.length);
   sg.innerHTML=`<span class="fx-ind" aria-hidden="true"></span>`+it.map(([id,l,i])=>`<button type="button" role="tab" aria-selected="${id===sys}" class="${id===sys?'on':''}" data-fxseg="${id}">${i}${l}</button>`).join('');
   // a barra verde começa na aba anterior e desliza até a nova
   const ind=sg.querySelector('.fx-ind');const from=segFrom!=null?segFrom:ix;segFrom=null;
   ind.style.setProperty('--i',from);if(from!==ix)requestAnimationFrame(()=>requestAnimationFrame(()=>ind.style.setProperty('--i',ix)));
   sg.addEventListener('click',e=>{const x=e.target.closest('[data-fxseg]');if(x&&x.dataset.fxseg!==G('SYS'))segGo(x.dataset.fxseg,ix,it.findIndex(([id])=>id===x.dataset.fxseg))});
   ap.prepend(sg)}
  const t=D.getElementById('ttl');if(t&&sys!=='com'&&!t.textContent.trim().startsWith('Comunidade')){const bt=t.querySelector('.fcbeta');t.textContent='Comunidade';if(bt)t.appendChild(bt)}}
 if(sys==='hb'&&!ap.querySelector(':scope>.fx-seg')){const sg=sysSeg(1);if(sg)ap.prepend(sg)}
 if(sys==='perfil'&&!ap.querySelector(':scope>.fx-xl')){const S=SYS(),x=D.createElement('section');x.className='fx-xl';const adm=S.find(s=>s.id==='adm'&&!(s.hid&&s.hid()));
  x.innerHTML=`<b>Mais</b>${D.getElementById('fxap')?`<button type="button" class="fx-li app" data-fxx="app"><i aria-hidden="true">${IC.dl}</i><span><b>Baixar o app</b><small>Android e computador</small></span><em aria-hidden="true">›</em></button>`:''}${S.some(s=>s.id==='tut')?`<button type="button" class="fx-li tut" data-fxo="tut"><i aria-hidden="true">${IC.play}</i><span><b>Tutorial</b><small>Vídeos ensinando a usar o app</small></span><em aria-hidden="true">›</em></button>`:''}${adm?`<button type="button" class="fx-li adm" data-fxo="adm"><i aria-hidden="true">${IC.shield}</i><span><b>${E(adm.nome)}</b><small>${E(adm.sub)}</small></span><em aria-hidden="true">›</em></button>`:''}${G('admCodeBtn')?G('admCodeBtn')().replace('class="fcdcode"','class="fx-code"'):''}`;
  x.addEventListener('click',e=>{const xx=e.target.closest('[data-fxx]');if(xx){if(xx.dataset.fxx==='doa')window.doaOpen&&window.doaOpen();else{const a=D.getElementById('fxap');if(a)a.click()}return}const o=e.target.closest('[data-fxo]');if(o&&G('openSys'))G('openSys')(o.dataset.fxo)});ap.appendChild(x)}
 if(sys==='adm')ownTools(ap)}

// ---------- Controle do código e Sugestões recebidas: dentro do painel de Administração (só o dono) ----------
// Saíram da janela "Sua conta". Na versão pública chamam window.fcOwnerTools; na versão com código (arquivo
// cifrado mais antigo) abrem a janela da conta escondida e tocam no botão dela, que continua lá por baixo.
const OWNH='ce51c75b4459f77f7d42abacedcc3c89a86c53c0';let ownOk=null,ownFor='';
async function isOwner(){const T=window.fcOwnerTools;if(T&&T.on)return !!T.on();
 let u=null;try{u=window.FCCOMM&&FCCOMM.user()}catch(e){}const em=String(u&&u.email||'').toLowerCase();if(!em)return false;
 if(ownFor===em&&ownOk!=null)return ownOk;ownFor=em;
 try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fcown|'+em));ownOk=Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,40)===OWNH}catch(e){ownOk=false}return ownOk}
function ownGo(k){const T=window.fcOwnerTools;if(T&&T[k]){T[k]();return}
 H.classList.add('fx-ownh');const t=D.createElement('button');t.type='button';t.hidden=true;t.dataset.cld='menu';D.body.append(t);t.click();t.remove();
 const w=D.getElementById('cldw'),b=w&&w.querySelector(`[data-cw="${k==='code'?'xadm':'sugs'}"]`);
 if(b)b.click();else if(w){w.remove();D.body.style.overflow=''}
 setTimeout(()=>H.classList.remove('fx-ownh'),0)}
async function ownTools(ap){const hd=ap.querySelector('.hbw.adm>.admhd');if(!hd||hd.parentNode.querySelector(':scope>.fx-own'))return;
 if(!await isOwner()||hd.parentNode.querySelector(':scope>.fx-own')||!hd.isConnected)return;
 const x=D.createElement('section');x.className='fx-own';x.setAttribute('aria-label','Ferramentas do dono');
 x.innerHTML=`<button type="button" class="fx-li code" data-fxown="code"><i aria-hidden="true">${IC.shield}</i><span><b>Controle do código</b><small>Códigos, ativações e quem usa</small></span><em aria-hidden="true">›</em></button><button type="button" class="fx-li sugs" data-fxown="sugs"><i aria-hidden="true">${IC.chat}</i><span><b>Sugestões recebidas</b><small>O que o pessoal mandou pelo app</small></span><em aria-hidden="true">›</em></button>`;
 x.addEventListener('click',e=>{const b=e.target.closest('[data-fxown]');if(b)ownGo(b.dataset.fxown)});hd.after(x)}

// Perfil no topo da tela, no canto direito (saiu da barra de baixo para ela ter mais espaço).
// Mostra a foto da conta (sem foto, fica o ícone) e aparece nas mesmas telas em que a barra aparece.
// A Administração fica dentro do Perfil, na lista "Mais" (só neste aparelho com o código).
let lastPh=null;
const PFS=['perfil','tut','doa'];
const mkIc=()=>{const t=D.createElement('span');t.innerHTML=IC.user;return t.firstChild};
function updPf(){const t=D.querySelector('.top');if(!t)return;let b=D.getElementById('fxpf');
 const on=H.classList.contains('fxb')&&SYS().some(s=>s.id==='perfil');
 if(!on){if(b&&!b.hidden)b.hidden=true;return}
 if(!b){b=D.createElement('button');b.type='button';b.id='fxpf';b.setAttribute('aria-label','Perfil');b.title='Perfil';b.appendChild(mkIc());lastPh=null;
  b.addEventListener('click',()=>{if(G('SYS')!=='perfil'&&G('openSys'))G('openSys')('perfil')});t.appendChild(b)}
 else if(b.parentNode!==t||b.nextElementSibling)t.appendChild(b);
 b.hidden=false;const cur=PFS.includes(G('SYS'));b.classList.toggle('on',cur);if(cur)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 let ph='';try{const u=window.FCCOMM&&FCCOMM.user();ph=u&&typeof u.photo==='string'&&/^https:\/\//.test(u.photo)?u.photo:''}catch(e){}
 if(ph===lastPh)return;lastPh=ph;const old=b.querySelector('svg,.fx-ph');
 const nw=ph?(()=>{const im=D.createElement('img');im.className='fx-ph';im.alt='';im.referrerPolicy='no-referrer';im.src=ph;im.onerror=()=>{im.replaceWith(mkIc());lastPh=''};return im})():mkIc();
 if(old)old.replaceWith(nw);else b.appendChild(nw)}
setInterval(()=>{updPf();updTop()},2000);
// ---------- topo: busca, sino (mensagens do chat) e, no celular, a logo do site, que abre o menu ----------
let bellN=0;try{const f=G('fcChatUnread');if(f)bellN=f()|0}catch(e){}
function mkTopBtn(id,ic,lb,fn){let b=D.getElementById(id);if(b)return b;b=D.createElement('button');b.type='button';b.id=id;b.className='fx-tb';b.setAttribute('aria-label',lb);b.title=lb;b.innerHTML=ic;b.addEventListener('click',fn);return b}
function updTop(){const t=D.querySelector('.top');if(!t)return;const on=H.classList.contains('fxb');
 const sr=mkTopBtn('fxsr',IC.search,'Buscar',openSearch),hasCh=SYS().some(x=>x.id==='chat');
 const bl=mkTopBtn('fxbl',IC.bell+'<i class="fx-nb" hidden></i>','Mensagens do chat',()=>{if(G('SYS')!=='chat'&&G('openSys'))G('openSys')('chat')});
 const ref=D.getElementById('fxap')||D.getElementById('fxpf');
 if(on&&ref&&ref.parentNode===t){if(bl.nextElementSibling!==ref)t.insertBefore(bl,ref);if(sr.nextElementSibling!==bl)t.insertBefore(sr,bl)}
 sr.hidden=!on;bl.hidden=true;bellSet(bellN);
 const mn=mkTopBtn('fxmn','<img src="img/logo.webp?v=099d23e198" alt="" width="40" height="45">','Abrir menu',openDrawer);if(mn.parentNode!==t||t.firstElementChild!==mn)t.insertBefore(mn,t.firstElementChild);mn.hidden=!H.classList.contains('fxhub')}
function bellSet(n){bellN=Math.max(0,n|0);const b=D.getElementById('fxbl'),i=b&&b.querySelector('.fx-nb');if(!i)return;i.textContent=bellN>99?'99+':String(bellN);i.hidden=!bellN;
 b.setAttribute('aria-label',bellN?`Mensagens do chat, ${bellN} não ${bellN>1?'lidas':'lida'}`:'Mensagens do chat')}
window.addEventListener('fc-chat-unread',e=>bellSet(e.detail));
// menu que abre pela logo do topo (celular): tudo o que não cabe na barra de baixo
function openDrawer(){let m=D.getElementById('fxdr');if(m)m.remove();const S=SYS(),has=id=>S.some(x=>x.id===id);
 const it=[['i','Início',IC.home],['f','Minhas fichas',IC.sheet],['b','Biblioteca',IC.book],has('hb')&&['hb','Homebrews',IC.stack],has('com')&&['c','Comunidade',IC.users],has('mesa')&&['me','Mesas',IC.mesa],has('chat')&&['ch','Chat',IC.chat],['t','Ferramentas',IC.tool],['m','Mestre',IC.crown],has('mapa')&&['ma','Criador de mapas',IC.map],
  has('perfil')&&['pf','Configurações',IC.gear],has('tut')&&['o:tut','Tutorial',IC.play],window.doaOpen&&['doa','Apoie o site',IC.heart],D.getElementById('fxap')&&['app','Baixar o app',IC.dl||IC.fplus],has('road')&&['o:road','Sobre o Falha Crítica',IC.info]].filter(Boolean);
 m=D.createElement('div');m.id='fxdr';
 m.innerHTML=`<nav class="fxdr-p" aria-label="Menu"><div class="fxdr-h"><b>Falha<br>Crítica</b><img src="img/logo.webp?v=099d23e198" alt="" width="74" height="84"></div>${it.map(([k,l,i])=>`<button type="button" class="fxdr-i" data-fxdk="${k}">${i}<span>${l}</span></button>`).join('')}</nav>`;
 D.body.appendChild(m);D.body.style.overflow='hidden';requestAnimationFrame(()=>m.classList.add('on'));const f=m.querySelector('.fxdr-i');if(f)f.focus();
 m.addEventListener('click',e=>{if(e.target===m){closeDrawer();return}const b=e.target.closest('[data-fxdk]');if(!b)return;const k=b.dataset.fxdk;closeDrawer();
  setTimeout(()=>{if(k.startsWith('o:'))G('openSys')&&G('openSys')(k.slice(2));else if(k==='doa')window.doaOpen&&window.doaOpen();else if(k==='app'){const a=D.getElementById('fxap');if(a)a.click()}else fxNav(k)},60)});
 // também fecha arrastando para a esquerda (além de tocar fora, do botão voltar e do Esc)
 let x0=null,y0=0;m.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
 m.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(dx<-50&&Math.abs(dx)>Math.abs(dy)*1.5)closeDrawer()},{passive:true})}
function closeDrawer(){const m=D.getElementById('fxdr');if(!m)return;m.classList.remove('on');D.body.style.overflow='';setTimeout(()=>m.remove(),220)}
D.addEventListener('keydown',e=>{if(e.key==='Escape'){if(D.getElementById('fxdr'))closeDrawer();if(D.getElementById('fxsch'))closeSearch()}});
// busca: fichas, sistemas e partes do site
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function openSearch(){if(D.getElementById('fxsch'))return;const m=D.createElement('div');m.id='fxsch';
 m.innerHTML=`<div class="fxs-p" role="dialog" aria-modal="true" aria-label="Buscar"><div class="fxs-b">${IC.search}<input type="text" placeholder="Buscar fichas, sistemas e telas" aria-label="Buscar" autocomplete="off" enterkeyhint="search"><button type="button" data-fxsx aria-label="Fechar busca">✕</button></div><div class="fxs-r" role="list"></div></div>`;
 D.body.appendChild(m);requestAnimationFrame(()=>m.classList.add('on'));const inp=m.querySelector('input'),res=m.querySelector('.fxs-r');let R=[];
 const S=SYS(),has=id=>S.some(x=>x.id===id);
 const telas=[['Início','i',IC.home],['Minhas fichas','f',IC.sheet],['Biblioteca e sistemas','b',IC.book],['Ferramentas','t',IC.tool],has('hb')&&['Homebrews','hb',IC.stack],has('com')&&['Comunidade','c',IC.users],has('mesa')&&['Mesas','me',IC.mesa],has('chat')&&['Chat','ch',IC.chat],has('mapa')&&['Mapas','ma',IC.map],['Mestre','m',IC.crown],has('perfil')&&['Configurações e perfil','pf',IC.gear]].filter(Boolean);
 const draw=()=>{const q=norm(inp.value.trim());const fic=(G('db')||[]).filter(c=>c&&c.id&&visible(c));
  const F=fic.filter(c=>!q||norm([c.nome,c.classe,c.raca,sysDe(c)].join(' ')).includes(q)).slice(0,q?30:5).map(c=>({g:'Fichas',ic:IC.sheet,t:str(c.nome)||'Sem nome',s:subOf(c),go:()=>abrirFicha(c)}));
  const Y=S.filter(x=>!x.menu&&!x.lock&&!(x.hid&&x.hid())&&x.img&&(!q||norm(x.nome+' '+(x.sub||'')).includes(q))).slice(0,q?20:0).map(x=>({g:'Sistemas',ic:IC.book,t:x.nome,s:x.sub||'',go:()=>G('openSys')&&G('openSys')(x.id)}));
  const T=telas.filter(([l])=>!q||norm(l).includes(q)).slice(0,q?20:0).map(([l,k,i])=>({g:'Telas',ic:i,t:l,s:'',go:()=>fxNav(k)}));
  R=[...F,...Y,...T];let g='';
  res.innerHTML=R.length?R.map((r,i)=>{const h=r.g!==g?`<div class="fxs-g">${E(r.g===(g=r.g)?r.g:r.g)}</div>`:'';return h+`<button type="button" role="listitem" data-fxsi="${i}"><i aria-hidden="true">${r.ic}</i><span><b>${E(r.t)}</b>${r.s?`<small>${E(r.s)}</small>`:''}</span></button>`}).join('')
   :`<p class="fxs-e">${q?'Nada encontrado para essa busca.':'Você ainda não tem fichas. Busque um sistema ou uma tela.'}</p>`};
 inp.addEventListener('input',draw);inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&R[0]){closeSearch();setTimeout(R[0].go,60)}});
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-fxsx]')){closeSearch();return}const b=e.target.closest('[data-fxsi]');if(b){const r=R[+b.dataset.fxsi];closeSearch();setTimeout(r.go,60)}});
 draw();setTimeout(()=>inp.focus(),30)}
function closeSearch(){const m=D.getElementById('fxsch');if(!m)return;m.classList.remove('on');setTimeout(()=>m.remove(),180)}
function tick(){const g=D.querySelector('#app .hubg');if(g){enhanceHub(g);svPull()}enhanceTitle();enhanceApp();updBar();updPf();updTop()}
let q=0;const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;tick()})};
function start(){tick();const ap=D.getElementById('app');if(ap)new MutationObserver(sched).observe(ap,{childList:true});
 new MutationObserver(sched).observe(H,{attributes:true,attributeFilter:['class']});
 const nv=D.getElementById('nav');if(nv)new MutationObserver(sched).observe(nv,{attributes:true,attributeFilter:['hidden']});
 const tt=D.getElementById('ttl');if(tt)new MutationObserver(()=>{if(!tt.querySelector('.fx-tg'))sched()}).observe(tt,{childList:true});
 // garante o tema escuro mesmo se algo trocar o atributo
 new MutationObserver(()=>{if(H.getAttribute('data-theme')!=='dark')H.setAttribute('data-theme','dark')}).observe(H,{attributes:true,attributeFilter:['data-theme']})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
// ===== barra de abas do Mestre (dentro da campanha) =====
// As abas da campanha viram uma barra arredondada só com símbolos: no celular fica embaixo da tela
// (no lugar da barra geral, que já some dentro da campanha) e no computador fica em pé, no lado esquerdo.
// Só enfeita os botões que o app já desenha em #nav (data-gmt no celular, data-pcw nos painéis do PC):
// os cliques, a sincronização e o servidor continuam exatamente como estão.
(()=>{
const D=document,H=D.documentElement;
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const S=(p,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const GI={
 jg:S('<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.5-3.6 3-5.6 6.2-5.6s5.7 2 6.2 5.6"/><path d="M15.6 4.9a3.3 3.3 0 0 1 0 6.3M17.6 14.6c2 .7 3.3 2.6 3.6 5.4"/>'),
 tt:S('<path d="M3 6.2 8.6 4l6.8 2.4L21 4.2v13.6L15.4 20l-6.8-2.4L3 19.8z"/><path d="M8.6 4v13.6M15.4 6.4V20"/>'),
 cb:S('<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 6.5 14 2h3v3l-4.5 4.5"/><path d="m5 14 4 4M7 17l-3 3M3 19l2 2"/>'),
 bs:S('<path d="M12 3c-4.4 0-8 3.2-8 7.6 0 2.4 1.1 4 2.6 5.2V19a2 2 0 0 0 2 2h6.8a2 2 0 0 0 2-2v-3.2c1.5-1.2 2.6-2.8 2.6-5.2C20 6.2 16.4 3 12 3z"/><circle cx="8.8" cy="11" r="1.7" fill="currentColor" stroke="none"/><circle cx="15.2" cy="11" r="1.7" fill="currentColor" stroke="none"/><path d="M10.5 21v-2.6M13.5 21v-2.6M11.2 14.6h1.6"/>'),
 ba:S('<path d="M4 21V9l2-1.5V5h3v2h2V4h2v3h2V5h3v2.5L20 9v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'),
 qd:S('<rect x="3" y="3.5" width="18" height="12.5" rx="2"/><path d="M12 16v3.5M8 21l4-1.5 4 1.5"/><path d="m7.5 11.5 3-3 2.5 2 3.5-3.5"/>'),
 rl:S('<path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M12 2.5 7.6 14.4h8.8zM3.5 7.3l4.1 7.1M20.5 7.3l-4.1 7.1M7.6 14.4 12 21.5l4.4-7.1"/>',1.8),
 dr:S('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18a1 1 0 0 1 1 1v13.5H7.5A2.5 2.5 0 0 0 5 20z"/><path d="M5 20a1.5 1.5 0 0 0 1.5 1H19v-3.5"/><path d="M9 7.5h6M9 11h4"/>'),
 nt:S('<path d="M14.5 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V7.5z"/><path d="M14.5 3v4.5H19M8.5 12.5h7M8.5 16h5"/>'),
 org:S('<rect x="3" y="3.5" width="7.5" height="17" rx="1.6"/><rect x="13.5" y="3.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="14" width="7.5" height="6.5" rx="1.6"/>')};
const DEF=S('<circle cx="12" cy="12" r="8"/>');
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=null,lastOn='',ro=null;
// mede a aba pela posição real na tela (sem arredondar), relativa à barra: o destaque fica sempre centrado
const pos=b=>{const n=b.parentNode,R=n.getBoundingClientRect(),r=b.getBoundingClientRect();return {x:r.left-R.left-n.clientLeft+n.scrollLeft,y:r.top-R.top-n.clientTop+n.scrollTop,w:r.width,h:r.height}};
// se a barra ou as abas mudarem de tamanho (girar a tela, fonte carregando), o destaque se reposiciona sem animar
function sync(){const n=D.getElementById('nav');if(!n||!n.classList.contains('gmnav'))return;const a=n.querySelector(':scope>button[data-gmt].on'),i=n.querySelector(':scope>.gmn-ind');if(!a||!i)return;
 const p=pos(a);if(last&&Math.abs(last.p.x-p.x)<.5&&Math.abs(last.p.w-p.w)<.5&&Math.abs(last.p.y-p.y)<.5&&Math.abs(last.p.h-p.h)<.5)return;
 i.style.transition='none';i.style.transform=`translate(${p.x}px,${p.y}px)`;i.style.width=p.w+'px';i.style.height=p.h+'px';void i.offsetWidth;i.style.transition='';if(last)last.p=p}
const isGm=n=>!n.hidden&&(!!n.querySelector(':scope>button[data-gmt]')||(G('SYS')==='gm'&&!!n.querySelector(':scope>button[data-pcw]')));
function paint(){const n=D.getElementById('nav');if(!n)return;const on=isGm(n);
 n.classList.toggle('gmnav',on);H.classList.toggle('fxgmn',on);
 if(!on){last=null;lastOn='';if(ro)ro.disconnect();if(n.getAttribute('aria-label')==='Abas da campanha')n.removeAttribute('aria-label');return}
 if(!n.getAttribute('aria-label'))n.setAttribute('aria-label','Abas da campanha');
 n.querySelectorAll(':scope>button').forEach(b=>{if(b.querySelector('.gmn-i'))return;
  const k=b.dataset.gmt||b.dataset.pcw||(b.hasAttribute('data-pcw-org')?'org':''),l=b.textContent.trim();
  b.innerHTML=`<span class="gmn-i">${GI[k]||DEF}</span><span class="gmn-l">${l}</span>`;b.dataset.tip=l;
  if(b.dataset.gmt)b.setAttribute('aria-current',b.classList.contains('on')?'page':'false');
  if(b.hasAttribute('title')){b.dataset.tip=l+' · '+b.getAttribute('title').toLowerCase();b.setAttribute('aria-label',l+' ('+b.getAttribute('title').toLowerCase()+')');b.removeAttribute('title')}});
 // no PC (vários painéis abertos) o painel recém-aberto ganha um destaque rápido
 const onK=[...n.querySelectorAll(':scope>button[data-pcw].on')].map(b=>b.dataset.pcw);
 if(lastOn&&!RM())onK.forEach(k=>{if(!lastOn.split(' ').includes(k)){const b=n.querySelector(`:scope>button[data-pcw="${k}"]`);if(b)b.classList.add('gmn-pop')}});
 lastOn=onK.join(' ')||' ';
 // marcador da aba ativa: nasce na aba anterior e desliza até a nova (celular, uma aba por vez)
 const act=n.querySelector(':scope>button[data-gmt].on');
 let ind=n.querySelector(':scope>.gmn-ind');
 if(!act){if(ind)ind.remove();return}
 if(!ind){ind=D.createElement('span');ind.className='gmn-ind';ind.setAttribute('aria-hidden','true');n.prepend(ind)}
 const set=p=>{ind.style.transform=`translate(${p.x}px,${p.y}px)`;ind.style.width=p.w+'px';ind.style.height=p.h+'px'};
 const to=pos(act),k=act.dataset.gmt;
 if(last&&last.k!==k&&!RM()){ind.style.transition='none';set(last.p);void ind.offsetWidth;ind.style.transition='';requestAnimationFrame(()=>set(pos(act)));act.classList.add('gmn-pop')}else set(to);
 last={k,p:to};
 if(!ro&&window.ResizeObserver){ro=new ResizeObserver(sync);}
 if(ro){ro.disconnect();ro.observe(n);n.querySelectorAll(':scope>button').forEach(b=>ro.observe(b))}
 // a aba ativa fica à vista se a barra precisar rolar
 try{if(n.scrollWidth>n.clientWidth+2)act.scrollIntoView({block:'nearest',inline:'center',behavior:RM()?'auto':'smooth'})}catch(e){}}
function start(){const n=D.getElementById('nav');if(!n)return;
 new MutationObserver(paint).observe(n,{childList:true,attributes:true,attributeFilter:['hidden','class']});
 window.addEventListener('resize',()=>{last=null;paint()});paint()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
// ===== jeito de aplicativo =====
// Só cuida da sensação: o botão afunda de leve no toque, a barra de baixo tem um destaque que desliza
// até a aba ativa e, ao trocar de tela, o título e os blocos da tela nova entram em sequência.
// Não muda cliques, dados nem telas. Com "movimento reduzido" no aparelho, nada disso anima.
(()=>{
const D=document,H=D.documentElement;
const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const EZ='cubic-bezier(.2,.8,.2,1)';
// ---- toque: o que é clicável afunda um pouco enquanto o dedo está em cima ----
const PR='button,[role="button"],[role="tab"],a[href],.card,.fx-fc,.fx-li,summary,label.chip,[data-open],[data-sys],[data-fxb]';
let pr=null;
const rel=()=>{if(!pr)return;const{el,a}=pr;pr=null;try{const s=getComputedStyle(el).scale;el.animate([{scale:s==='none'?'1':s},{scale:'1'}],{duration:260,easing:'cubic-bezier(.3,1.4,.5,1)'});a.cancel()}catch(e){}};
D.addEventListener('pointerdown',e=>{if(RM()||e.button>0)return;const t=e.target;if(!t||!t.closest)return;
 const el=t.closest(PR);if(!el||el.disabled||el.closest('input,textarea,select,[contenteditable="true"],#nav.gmnav'))return;
 if(!el.animate)return;rel();const r=el.getBoundingClientRect();if(!r.width||r.width>900)return;
 // botões pequenos afundam mais; cartões grandes, só um pouco
 const k=r.width*r.height>60000?.985:r.width<120?.92:.965;
 try{const a=el.animate([{scale:'1'},{scale:String(k)}],{duration:110,easing:'ease-out',fill:'forwards'});pr={el,a}}catch(e){}},{passive:true});
['pointerup','pointercancel','dragstart'].forEach(n=>D.addEventListener(n,rel,{passive:true}));
D.addEventListener('scroll',rel,{passive:true,capture:true});
// ---- barra de baixo: destaque que desliza até a aba ativa ----
let ind=null,lastK=null;
function pill(){const b=D.getElementById('fxbar');if(!b)return;
 if(!ind||ind.parentNode!==b){ind=D.createElement('span');ind.className='fx-bind';ind.setAttribute('aria-hidden','true');b.prepend(ind);lastK=null}
 const on=b.querySelector('[data-fxb].on');if(b.hidden||!on){ind.style.opacity='0';lastK=null;return}
 const pc=H.classList.contains('pc');let x,y,w,h;
 if(pc){x=on.offsetLeft;y=on.offsetTop;w=on.offsetWidth;h=on.offsetHeight}
 else{const ic=on.querySelector('svg,.fx-ph'),B=b.getBoundingClientRect(),ir=ic?ic.getBoundingClientRect():null;w=Math.min(on.offsetWidth+10,56);h=32;x=Math.max(2,Math.min(on.offsetLeft+(on.offsetWidth-w)/2,b.clientWidth-w-2));y=ir&&ir.height?ir.top-B.top-b.clientTop+ir.height/2-h/2:on.offsetTop+4}
 if(!isFinite(x)||!isFinite(y))return;
 const k=on.dataset.fxb,tf=`translate(${x}px,${y}px)`;
 const same=ind.dataset.tf===tf&&ind.style.width===w+'px'&&ind.style.height===h+'px';
 if(same&&ind.style.opacity==='1')return;
 const anim=lastK&&lastK!==k&&!RM();
 if(!anim)ind.style.transition='none';
 ind.dataset.tf=tf;ind.style.transform=tf;ind.style.width=w+'px';ind.style.height=h+'px';ind.style.opacity='1';
 if(!anim){void ind.offsetWidth;ind.style.transition=''}
 if(anim){const ic=on.querySelector('svg,.fx-ph');if(ic&&ic.animate)ic.animate([{transform:'scale(.8)'},{transform:'scale(1.12)',offset:.6},{transform:'scale(1)'}],{duration:380,easing:EZ})}
 lastK=k}
// ---- troca de tela: título e blocos entram em sequência ----
let lastScr=null;
const scrKey=()=>{const t=D.getElementById('ttl');const n=t&&(t.querySelector('.fx-nm')||t.firstChild);return String(G('SYS'))+'|'+(n?n.textContent.trim():'')};
function blocks(ap){let L=[...ap.children];
 // se a tela é um único invólucro, os blocos de verdade estão dentro dele
 for(let i=0;i<2&&L.length===1&&L[0].children.length>1;i++)L=[...L[0].children];
 const vh=innerHeight;return L.filter(el=>{if(el.nodeType!==1||/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName))return false;const r=el.getBoundingClientRect();return r.height>0&&r.top<vh&&r.bottom>0}).slice(0,10)}
function enter(){const k=scrKey();if(k===lastScr)return;const first=lastScr==null;lastScr=k;if(first||RM())return;
 // digitando (ex.: o nome da ficha muda o título): não anima
 const ae=D.activeElement;if(ae&&ae.matches&&ae.matches('input,textarea,select,[contenteditable="true"]'))return;
 const ap=D.getElementById('app');if(!ap||!ap.animate)return;
 const t=D.getElementById('ttl');if(t&&t.animate)t.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:EZ});
 blocks(ap).forEach((el,i)=>{try{el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,delay:40+i*38,easing:EZ,fill:'backwards'})}catch(e){}})}
let q=0;const run=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;pill();enter()})};
function start(){const ap=D.getElementById('app'),t=D.getElementById('ttl');
 if(ap)new MutationObserver(run).observe(ap,{childList:true});
 if(t)new MutationObserver(run).observe(t,{childList:true,characterData:true,subtree:true});
 new MutationObserver(run).observe(H,{attributes:true,attributeFilter:['class']});
 const wb=()=>{const b=D.getElementById('fxbar');if(!b){setTimeout(wb,200);return}new MutationObserver(run).observe(b,{attributes:true,subtree:true,attributeFilter:['class','hidden']});run()};wb();
 addEventListener('resize',()=>{lastK=null;run()});
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(()=>{lastK=null;run()});
 lastScr=scrKey();run()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
// ===== Download do app (Android) =====
// Botão "Baixar app" no topo, ao lado do perfil, abre a tela de download do app de Android.
// O APK fica no próprio site (baixar/FalhaCritica.apk) e baixa direto daqui, sem passar pelo GitHub.
// Ao trocar o APK, suba o ?v= abaixo para ninguém baixar a cópia antiga guardada no navegador.
// Dentro dos próprios apps o botão não aparece.
(()=>{
const D=document,H=D.documentElement;
if(window.FC_APP)return;
const APK='baixar/FalhaCritica.apk?v=1.0.2';
const ua=navigator.userAgent||'';
const AND=/android/i.test(ua),IOS=/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
const IC={
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5"/><path d="M4 16.5v2A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-2"/></svg>',
 and:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/></svg>',
 web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5z"/></svg>'};
const ST=['Abra o arquivo <b>FalhaCritica.apk</b> que foi baixado.','Se o celular pedir, permita <b>instalar apps desta fonte</b>.','Toque em <b>Instalar</b>. O app aparece junto dos outros, com o ícone do dragão.'];
function card(){
 return `<section class="fxap-c${AND?' on':''}"><div class="fxap-ch"><span class="fxap-ic">${IC.and}</span><span><b>Falha Crítica para Android</b>${AND?'<i>Este aparelho</i>':''}<small>Android 8 ou mais novo · 19 MB</small></span></div>`+
  `<a class="fxap-go" href="${APK}" type="application/vnd.android.package-archive" download="FalhaCritica.apk">${IC.dl}Baixar para Android</a><ol class="fxap-st">${ST.map(x=>`<li>${x}</li>`).join('')}</ol>`+
  (AND||IOS?'':`<p class="fxap-ft">Está no computador? Abra <b>falhacritica.app.br/#baixar</b> no navegador do celular para baixar direto nele.</p>`)+`</section>`}
function body(){
 return `<div class="fxap-hero"><img src="img/logo.webp" alt="" width="64" height="72"><div><b>Leve o Falha Crítica no celular</b><p>Baixe o app para Android direto daqui. É a mesma conta do site: entre com o Google e as suas fichas, mesas, chat e mapas aparecem iguais.</p></div></div>`+
  card()+
  (IOS?`<p class="fxap-ft">No iPhone ainda não tem app. Use o site normalmente pelo Safari.</p>`:'')+
  `<section class="fxap-c fxap-web"><div class="fxap-ch"><span class="fxap-ic">${IC.web}</span><span><b>Site</b><small>falhacritica.app.br continua funcionando em qualquer navegador, sem instalar nada.</small></span></div></section>`}
function close(){const w=D.getElementById('fxapw');if(!w)return;w.classList.remove('on');D.body.style.overflow='';setTimeout(()=>w.remove(),200)}
function open(){let w=D.getElementById('fxapw');if(w)w.remove();w=D.createElement('div');w.id='fxapw';
 w.innerHTML=`<div class="fxap-p" role="dialog" aria-modal="true" aria-label="Baixar o app"><div class="fxap-h"><b>Baixar o app</b><button type="button" data-fxap="x" aria-label="Fechar">✕</button></div><div class="fxap-b">${body()}</div></div>`;
 D.body.appendChild(w);D.body.style.overflow='hidden';requestAnimationFrame(()=>w.classList.add('on'));
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-fxap="x"]'))close()});
 D.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();D.removeEventListener('keydown',k)}})}
window.fcBaixarApp=open;
// abre direto pelo endereço falhacritica.app.br/#baixar
const deep=()=>{if(/^#baixar$/i.test(location.hash||'')){try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}open()}};
function upd(){const t=D.querySelector('.top');if(!t)return;const pf=D.getElementById('fxpf');let b=D.getElementById('fxap');
 const on=pf&&!pf.hidden;
 if(!on){if(b&&!b.hidden)b.hidden=true;return}
 if(!b){b=D.createElement('button');b.type='button';b.id='fxap';b.title='Baixar o app para Android';b.setAttribute('aria-label','Baixar o app');
  b.innerHTML=IC.dl+'<span>Baixar app</span>';b.addEventListener('click',open)}
 if(b.nextElementSibling!==pf)t.insertBefore(b,pf);if(b.hidden)b.hidden=false}
function start(){upd();setInterval(upd,1500);const t=D.querySelector('.top');if(t)new MutationObserver(()=>upd()).observe(t,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});setTimeout(deep,600);addEventListener('hashchange',deep)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();

// ===== Botão voltar do celular (app de Android) =====
// O app chama window.FC_VOLTAR() quando o botão voltar do sistema é tocado.
// Ordem: fecha o que estiver aberto por cima (janela, menu, pop-up); depois a ficha ou a tela de dentro;
// depois volta para a aba anterior; na tela inicial devolve false e o app vai para segundo plano.
(()=>{
const D=document;
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const SKIP=new Set(['fxbar','toast','fcsp','fcdiag','fxpf','fxap']);
const vis=e=>{if(!e||!e.isConnected||e.hidden)return false;const c=getComputedStyle(e);
 if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05||c.pointerEvents==='none')return false;
 const r=e.getBoundingClientRect();return r.width*r.height>=innerWidth*innerHeight*.35};
// janelas por cima: filhos diretos do body, fixos, cobrindo boa parte da tela
function overlays(){return [...D.body.children].filter(e=>{if(SKIP.has(e.id)||/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(e.tagName))return false;
 const c=getComputedStyle(e);return (c.position==='fixed'||c.position==='absolute')&&vis(e)}).sort((a,b)=>(+getComputedStyle(a).zIndex||0)-(+getComputedStyle(b).zIndex||0))}
const sig=e=>[e.isConnected,e.className,e.hidden,e.style.display,e.style.opacity,e.style.visibility,e.childElementCount].join('|');
const esc=t=>{const o={key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true,cancelable:true};try{(t||D).dispatchEvent(new KeyboardEvent('keydown',o))}catch(e){}};
const XB='[data-fxap="x"],[data-e="close"],[aria-label^="Fechar"],[title^="Fechar"],[aria-label^="Sair"],[title^="Sair"],[aria-label^="Voltar"],[data-x],[data-close],.pgh button';
const XT=/^\s*(✕|✖|×|x|fechar|voltar|cancelar|sair|‹|←)\s*$/i;
function closeTop(o){const s0=sig(o),done=()=>sig(o)!==s0||!vis(o);
 // 1) botão de fechar da própria janela
 let b=[...o.querySelectorAll(XB)].find(vis2);
 if(!b)b=[...o.querySelectorAll('button,[role="button"]')].find(x=>XT.test(x.textContent||'')&&vis2(x));
 if(b&&vis2(b)){b.click();if(done())return true}
 // 2) tecla Esc (muitas janelas fecham com ela)
 esc(D.activeElement&&o.contains(D.activeElement)?D.activeElement:o);if(done())return true;
 // 3) toque no fundo escuro
 try{o.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}catch(e){}if(done())return true;
 return false}
const vis2=e=>{if(!e||e.disabled)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
// histórico das abas de cima (Fichas, Chat, Mesas...): voltar leva para a aba anterior
let TABS=[null],BUSY=0;
const depth=()=>history.state&&history.state.fx?+history.state.d||0:0;
// título da tela principal de cada sistema (o primeiro que aparece quando ele abre)
let LAST,TOPT={};
const ttl=()=>{const t=D.getElementById('ttl');return t?t.textContent.trim():''};
const isTop=()=>{const s=G('SYS');if(s==null)return true;const A=window.FC_APPS||[];if(A.includes(s))return window.FC_TOPAPP?!!FC_TOPAPP():true;return depth()<=1&&(TOPT[s]==null||ttl()===TOPT[s])};
function track(){const s=G('SYS');const k=s==null?null:s;
 if(k!==LAST){LAST=k;if(k!=null&&!(window.FC_APPS||[]).includes(k))TOPT[k]=ttl()}
 if(BUSY)return;
 if(k===null){TABS=[null];return}
 if(!isTop())return;
 if(TABS[TABS.length-1]!==k){const i=TABS.indexOf(k);if(i>0)TABS=TABS.slice(0,i+1);else TABS.push(k);if(TABS.length>30)TABS.splice(1,1)}}
function goTab(k){BUSY=1;setTimeout(()=>{BUSY=0;track()},900);
 if(k==null){if(depth()>=1)history.back();else{const g=G('goHub');if(g)g()}return}
 const o=G('openSys');if(o)o(k)}
window.FC_VOLTAR=function(){
 try{
  // 1) janela, menu ou pop-up aberto por cima
  const ov=overlays();if(ov.length){if(closeTop(ov[ov.length-1]))return true}
  const s=G('SYS');
  // 2) ficha aberta, pop-up contado no histórico ou tela de dentro do Mestre
  if(s!=null&&depth()>=2){history.back();return true}
  // 3) tela de dentro de Chat, Mesas, Comunidade...: o botão ‹ do topo
  const bk=D.getElementById('bk');
  if(s!=null&&!isTop()&&bk&&!bk.hidden&&vis2(bk)){bk.click();return true}
  // 4) aba anterior
  if(s!=null){if(TABS[TABS.length-1]===s)TABS.pop();const p=TABS.length?TABS[TABS.length-1]:null;goTab(p);return true}
  // 5) tela inicial: rolou para baixo? volta ao topo primeiro
  if(window.scrollY>200){window.scrollTo({top:0,behavior:'smooth'});return true}
  return false
 }catch(e){return false}
};
function start(){const a=D.getElementById('app');if(a)new MutationObserver(()=>setTimeout(track,0)).observe(a,{childList:true});
 const t=D.getElementById('ttl');if(t)new MutationObserver(()=>setTimeout(track,0)).observe(t,{childList:true,characterData:true,subtree:true});track()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();

// ===== App de Android: ponte para os plugins nativos =====
// No app de verdade não existe window.Capacitor.registerPlugin: ele é do @capacitor/core, que o site não carrega.
// A ponte nativa do Capacitor só cria window.Capacitor.Plugins.<Nome> (com os métodos já prontos).
// Sem isto, o app-nativo.js (FC_ATUALIZAR) e o rodapé não acham o plugin Atualizador: não aparece aviso nem a versão do app.
(function(){try{const C=window.Capacitor;
 if(C&&typeof C.registerPlugin!=='function')C.registerPlugin=function(n){const p=C.Plugins&&C.Plugins[n];if(!p)throw new Error('Plugin '+n+' indisponível');return p};
}catch(e){}})();

// ===== App de Android antigo (1.0.0 a 1.0.2): aviso para atualizar =====
// Essas versões não têm o atualizador por dentro do app (ele veio na 1.0.3, em app-nativo.js: FC_ATUALIZAR).
// Como o app carrega este arquivo do site, o aviso aparece nelas também: o botão baixa o APK novo pelo navegador do celular.
// Quando precisa mesmo de APK novo: baixar/versao-android.json diz em "apkMinimo" o versionCode mínimo que o site precisa
// (só sobe quando muda algo nativo: código Java, app-nativo.js, ajustes.json, plugins). O aviso "Nova versão do app"
// só aparece se o app instalado for mais antigo que isso. Mudança só no site não pede APK: o aviso leve "Site atualizado" (fim do arquivo) basta.
(function(){
const D=document;
function velho(){return window.FC_APP==='android'&&typeof window.FC_ATUALIZAR!=='function'}
const minimo=v=>v?(+v.apkMinimo||+v.versionCode||0):0;
const VELHO=3; // 1.0.0 a 1.0.2 não dizem a versão instalada: contam como a 1.0.2 (versionCode 3)
const JSONV=()=>fetch('/baixar/versao-android.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
// 1.0.3 em diante: o FC_ATUALIZAR do app (app-nativo.js) mostra o aviso para qualquer APK mais novo.
// Aqui ele passa a mostrar só quando o instalado é menor que o apkMinimo. Conferência pedida na mão (forcar) mostra qualquer versão nova.
(function embrulhar(){
 const orig=window.FC_ATUALIZAR;
 if(window.FC_APP!=='android'||typeof orig!=='function'||orig.fcMin)return;
 const nova=function(forcar){
  if(forcar)return orig(forcar);
  window.FC_ATU_T=Date.now();
  let p=null;try{p=window.Capacitor.registerPlugin('Atualizador')}catch(e){}
  if(!p||D.getElementById('fcatu'))return Promise.resolve(null);
  return Promise.all([p.verificar().catch(()=>null),JSONV()]).then(([r,v])=>{
   if(!r||!v)return r;
   if(+r.versionCode>=minimo(v))return Object.assign({},r,{temNova:false,opcional:!!r.temNova}); // APK novo existe, mas não é obrigatório
   return orig()})};
 nova.fcMin=1;window.FC_ATUALIZAR=nova})();
function checar(){
 if(!velho()||D.getElementById('fcatu'))return;
 JSONV().then(v=>{
  if(!v||!(minimo(v)>VELHO)||!v.apk||!velho()||D.getElementById('fcatu'))return;
  const k='fc_atu_depois_'+v.versionCode,pulo=+(localStorage.getItem(k)||0);
  if(pulo&&Date.now()-pulo<86400000)return; // tocou em "Depois": lembra de novo no dia seguinte
  const url=/^https:/.test(v.apk)?v.apk:'https://falhacritica.app.br'+(v.apk[0]==='/'?'':'/')+v.apk;
  const d=D.createElement('div');d.id='fcatu';
  d.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:99998;max-width:460px;margin:0 auto;background:#272e36;color:#e8e5df;border:1px solid #48515b;border-radius:16px;padding:14px 14px 12px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.65);animation:fcatuin .35s ease-out';
  const mb=v.tamanho?' · '+Math.round(v.tamanho/1048576)+' MB':'';
  d.innerHTML='<style>@keyframes fcatuin{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}#fcatu button,#fcatu a{font:inherit;cursor:pointer;text-align:center;text-decoration:none}</style>'
   +'<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:none;width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#d97935,#0ea5e9);display:flex;align-items:center;justify-content:center;font-size:22px;color:#2a1405">&#8681;</div>'
   +'<div style="flex:1;min-width:0"><b style="font-size:15.5px">Nova versão do app</b><div data-a="t" style="color:#a5abb2;font-size:13px;margin-top:2px"></div></div></div>'
   +'<div data-a="n" style="margin:10px 0 0;font-size:13.5px;color:#cbd5e1"></div>'
   +'<div data-a="m" style="display:none;margin-top:8px;font-size:13px;color:#e8914f"></div>'
   +'<div style="display:flex;gap:8px;margin-top:12px"><a data-d="a" style="flex:1;padding:11px;border-radius:11px;background:#d97935;color:#2a1405;font-weight:800">Atualizar</a><button type="button" data-d="x" style="padding:11px 16px;border:1px solid #48515b;border-radius:11px;background:transparent;color:#e8e5df">Depois</button></div>';
  d.querySelector('[data-a="t"]').textContent='Versão '+(v.versionName||v.versionCode)+mb+' · a sua é mais antiga';
  d.querySelector('[data-a="n"]').textContent=(v.novidades?v.novidades+' ':'')+'Esta é a última vez que você atualiza pelo navegador.';
  const a=d.querySelector('[data-d="a"]');a.href=url;a.target='_blank';a.rel='noopener';
  D.body.appendChild(d);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;
   if(b.dataset.d==='x'){try{localStorage.setItem(k,Date.now())}catch(x){}d.remove();return}
   // o app abre o link no navegador do celular, que baixa o APK
   const m=d.querySelector('[data-a="m"]');m.style.display='block';
   m.textContent='O download abre no navegador. Quando terminar, toque no arquivo FalhaCritica.apk e em Atualizar. Se o Android pedir, permita instalar apps do navegador.';
   a.textContent='Baixar de novo'});
 }).catch(()=>{});
}
// ===== Versão do app no rodapé ("Versão 7.1 · App 1.0.3 · 14/12/2026"), só dentro do app de Android =====
// 1.0.3 em diante: o atualizador diz a versão instalada. Antes disso o app não informa a versão.
let APPV=null;
function appVer(){
 if(APPV)return Promise.resolve(APPV);
 if(velho())return Promise.resolve(APPV='1.0.2 ou anterior');
 try{const p=window.Capacitor.registerPlugin('Atualizador');return p.verificar().then(r=>{APPV=r&&r.versionName||'';try{if(APPV)localStorage.setItem('fc_app_ver',APPV)}catch(e){}return APPV})
  .catch(()=>{try{return APPV=localStorage.getItem('fc_app_ver')||''}catch(e){return ''}})}catch(e){return Promise.resolve('')}
}
function rodape(){
 if(window.FC_APP!=='android')return;
 const els=[...D.querySelectorAll('.bkv:not([data-appv])')];if(!els.length)return;
 appVer().then(v=>{if(!v)return;els.forEach(el=>{if(el.dataset.appv)return;el.dataset.appv='1';const t=el.textContent,i=t.indexOf(' · ');
  el.textContent=i>=0?t.slice(0,i)+' · App '+v+t.slice(i):t+' · App '+v})});
}
let rt=0;new MutationObserver(()=>{if(window.FC_APP!=='android'||rt)return;rt=setTimeout(()=>{rt=0;rodape()},150)}).observe(D.documentElement,{childList:true,subtree:true});
// A conferência automática do app-nativo.js (4 s depois de abrir e ao voltar para o app) pode se perder:
// na versão com código a página é montada de novo por cima (document.open apaga os ouvintes dele).
// Então o site também confere: 7 s depois de abrir, se ninguém conferiu, e ao voltar para o app, no máximo a cada 6 horas.
function auto(){if(window.FC_APP!=='android'||velho()||typeof window.FC_ATUALIZAR!=='function')return;
 const ja=()=>Date.now()-(window.FC_ATU_T||0)<6000;
 setTimeout(()=>{if(!ja())window.FC_ATUALIZAR()},7000);
 D.addEventListener('visibilitychange',()=>{if(D.visibilityState==='visible'&&Date.now()-(window.FC_ATU_T||0)>21600000)window.FC_ATUALIZAR()})}
function ini(){setTimeout(checar,5000);rodape();auto()}
if(D.readyState==='complete')ini();else addEventListener('load',ini);
})();

// ===== Site atualizado com o app aberto (Android): aviso leve para recarregar, sem APK =====
// O app já carrega o site do falhacritica.app.br ao abrir; se publicarem algo com o app aberto (ou em segundo plano),
// aparece "Site atualizado" com o botão Recarregar. O GitHub Pages dá a mesma data (Last-Modified) a todos os arquivos
// em cada publicação, então basta conferir um arquivo pequeno.
(function(){
const D=document,SONDA='https://falhacritica.app.br/robots.txt';
let base=null,ignorada=0,ult=0;
const sondar=()=>{ult=Date.now();return fetch(SONDA,{method:'HEAD',cache:'no-store'}).then(r=>r.ok&&Date.parse(r.headers.get('last-modified')||'')||0).catch(()=>0)};
function conferir(){
 if(window.FC_APP!=='android'||navigator.onLine===false)return;
 sondar().then(t=>{if(!t)return;if(base===null){base=t;return}
  if(t>base&&t!==ignorada&&!D.getElementById('fcrec')&&!D.getElementById('fcatu'))aviso(t)})}
function aviso(t){
 const d=D.createElement('div');d.id='fcrec';
 d.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:99997;max-width:460px;margin:0 auto;display:flex;align-items:center;gap:10px;background:#272e36;color:#e8e5df;border:1px solid #48515b;border-left:3px solid #0ea5e9;border-radius:14px;padding:10px 10px 10px 12px;font:13.5px/1.35 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.55);animation:fcrecin .3s ease-out';
 d.innerHTML='<style>@keyframes fcrecin{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}#fcrec button{font:inherit;cursor:pointer}</style>'
  +'<div style="flex:none;font-size:20px;color:#38bdf8">&#8635;</div>'
  +'<div style="flex:1;min-width:0"><b>Site atualizado</b><div style="color:#a5abb2;font-size:12.5px">Recarregue para ver as novidades. Não precisa baixar nada.</div></div>'
  +'<button type="button" data-r="r" style="flex:none;padding:9px 12px;border:0;border-radius:10px;background:#0ea5e9;color:#04202e;font-weight:800">Recarregar</button>'
  +'<button type="button" data-r="x" aria-label="Fechar" style="flex:none;padding:6px 8px;border:0;background:transparent;color:#a5abb2;font-size:18px">&#215;</button>';
 D.body.appendChild(d);
 d.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;
  if(b.dataset.r==='x'){ignorada=t;d.remove();return}
  b.disabled=true;b.textContent='Recarregando…';location.reload()});
}
function ini(){if(window.FC_APP!=='android')return;setTimeout(conferir,2500);
 // ao voltar para o app e, com ele aberto, a cada 15 minutos
 D.addEventListener('visibilitychange',()=>{if(D.visibilityState==='visible'&&Date.now()-ult>120000)conferir()});
 clearInterval(window.FC_REC_T);window.FC_REC_T=setInterval(()=>{if(D.visibilityState==='visible')conferir()},900000)}
if(D.readyState==='complete')ini();else addEventListener('load',ini);
})();

// ===== Botão flutuante do Criador de fichas =====
// Fica no canto de baixo, por cima do site. No primeiro toque baixa o criador.js (Ficha do zero ou Assistência, passo a passo).
// O criador.js define window.fcCriadorAbrir; se ele não carregar, o botão mostra um aviso.
(()=>{
const CFV='3';// versão do criador.js: troque quando mudar o criador.js
const D=document;
const IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6M9 14h6"/></svg>';
let fab=null;
function fechar(){const p=D.getElementById('fxcfp');if(!p)return;p.classList.remove('on');setTimeout(()=>p.remove(),180);if(fab)fab.focus()}
function aviso(){if(D.getElementById('fxcfp'))return;const p=D.createElement('div');p.id='fxcfp';
 p.innerHTML='<div class="fxcf-c" role="dialog" aria-modal="true" aria-labelledby="fxcft"><button type="button" class="fxcf-x" aria-label="Fechar">✕</button>'
  +'<div class="fxcf-i">'+IC+'</div><h3 id="fxcft">Criador de fichas</h3>'
  +'<p>Não deu para abrir o criador agora. Confira a internet e tente de novo.</p>'
  +'<p class="fxcf-m">Você também pode criar fichas pelo sistema que quiser na tela inicial.</p>'
  +'<button type="button" class="fxcf-ok">Entendi</button></div>';
 D.body.appendChild(p);requestAnimationFrame(()=>p.classList.add('on'));
 p.addEventListener('click',e=>{if(e.target===p||e.target.closest('.fxcf-x,.fxcf-ok'))fechar()});
 const ok=p.querySelector('.fxcf-ok');if(ok)ok.focus()}
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&D.getElementById('fxcfp'))fechar()});
// fica acima da barra de baixo do celular quando ela aparece
function pos(){if(!fab)return;const b=D.getElementById('fxbar');let y='';
 if(b&&!b.hidden){const r=b.getBoundingClientRect();if(r.height&&r.top>innerHeight/2&&r.width>innerWidth/2)y=Math.round(innerHeight-r.top+12)+'px'}
 fab.style.bottom=y}
// o criador (criador.js) só é baixado no primeiro toque; se não carregar (sem internet), mostra o aviso
let carregando=0;
function abrirCriador(){if(typeof window.fcCriadorAbrir==='function'){window.fcCriadorAbrir();return}if(carregando)return;carregando=1;
 const s=D.createElement('script');s.src='criador.js?v='+CFV;s.onload=()=>{carregando=0;if(typeof window.fcCriadorAbrir==='function')window.fcCriadorAbrir();else aviso()};s.onerror=()=>{carregando=0;s.remove();aviso()};D.head.appendChild(s)}
window.fcCriador=abrirCriador;
function mk(){if(fab)return;fab=D.createElement('button');fab.type='button';fab.id='fxcf';fab.setAttribute('aria-label','Abrir o criador de fichas');fab.title='Criador de fichas';
 fab.innerHTML=IC+'<span>Criador de fichas</span>';
 fab.addEventListener('click',abrirCriador);
 D.body.appendChild(fab);pos();
 new MutationObserver(pos).observe(D.body,{childList:true,subtree:false});
 const wb=()=>{const b=D.getElementById('fxbar');if(!b){setTimeout(wb,300);return}new MutationObserver(pos).observe(b,{attributes:true,attributeFilter:['hidden','class','style']});pos()};wb();
 addEventListener('resize',pos);addEventListener('scroll',pos,{passive:true})}
if(D.body)mk();else D.addEventListener('DOMContentLoaded',mk);
})();

// ---------- cabeçalho da ficha no modelo novo (retrato, nome, raça • nível • classe e quadro de informações) ----------
(()=>{
const D=document,H=D.documentElement;
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const str=v=>typeof v==='string'?v.trim():(typeof v==='number'?String(v):'');
const NM={t20:'Tormenta20',dnd:'D&D 5e',op:'Ordem Paranormal',fm:'Feiticeiros & Maldições',cl:'Clarissima Luceat',rup:'A Ruptura',opr:'OP RPG',ij:'Império de Jade',fu:'Fabula Ultima',rn:'Runarcana',vm:'Vampiro: A Máscara'};
const sheet=()=>{const s=G('SYS');if(!s||!NM[s])return null;try{if(s==='t20')return G('cur')||null;const f=window[s+'Cur'];return typeof f==='function'?f()||null:null}catch(e){return null}};
const pick=(c,...k)=>{for(const x of k){const v=str(c[x]);if(v&&v!=='—')return v}return ''};
// os sistemas guardam alguns campos como código (ex.: "hum"); o nome que aparece vem da própria lista da ficha
const LC=new Map();// guarda o nome já visto de cada código, para as abas que não têm a lista na tela
const lab=v=>{if(!v)return '';try{for(const o of D.querySelectorAll('#fxfhd select option,#app select option'))if(o.value===v&&o.textContent.trim()&&!/^—/.test(o.textContent.trim())){const t=o.textContent.trim();LC.set(v,t);return t}}catch(e){}return LC.get(v)||v};
const arr=a=>Array.isArray(a)?a.map(x=>typeof x==='string'?x:x&&str(x.n||x.c||x.id||x.k||'')).filter(Boolean):[];
function info(c,s){
 if(s==='vm'){const g=str(c.ger);return {nome:pick(c,'nome')||'Sem nome',raca:lab(pick(c,'cla')),cl:lab(pick(c,'pred')),nv:g?(/^\d+$/.test(g)?g+'ª geração':g):'',org:'',foto:typeof c.foto==='string'&&/^(data:image\/|https:\/\/)/.test(c.foto)?c.foto:'',jog:pick(c,'jogador'),L:{rc:'Clã',cl:'Predador',nv:'Geração'}}}
 let cl=pick(c,'classe','cls','esp');if(!cl)for(const k of ['cls','cl','classes']){const L=arr(c[k]);if(L.length){cl=L.map(lab).join(' / ');break}}
 let nv=c.nivel!=null?c.nivel:c.nv;nv=str(nv);if(Array.isArray(c.cls)&&c.cls.length>1){const t=c.cls.reduce((a,x)=>a+(+x.l||0),0);if(t)nv=String(t)}
 if(!nv)for(const k of ['cls','cl','classes'])if(Array.isArray(c[k])&&c[k].length){const t=c[k].reduce((a,x)=>a+(+(x&&(x.l||x.nv))||0),0);if(t){nv=String(t);break}}
 if(s==='op'&&c.nex!=null)nv='NEX '+c.nex+'%';
 return {nome:pick(c,'nome')||'Sem nome',raca:lab(pick(c,'raca','especie','org','ancestralidade','povo')),cl:lab(cl),nv,org:lab(pick(c,'origem','bg','orig','antecedente','fam','passado')),foto:typeof c.foto==='string'&&/^(data:image\/|https:\/\/)/.test(c.foto)?c.foto:'',jog:pick(c,'jogador')}}
const IC={
 org:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M8 15.5c2.5-1 5.5-4 8-7.5-3.5 2.5-6.5 5.5-7.5 8z"/></svg>',
 cl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M12 2.5 7.6 14.4h8.8zM3.5 7.3l4.1 7.1M20.5 7.3l-4.1 7.1"/></svg>',
 nv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/></svg>',
 rc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 21c.8-4 3.8-6.5 7.5-6.5s6.7 2.5 7.5 6.5"/></svg>',
 sy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5zM10 4h4v16h-4zM14 5l4-1 3 15-4 1z"/></svg>'};
// a caixa "Personagem" (nome, jogador, raça, origem, classes…) vai para dentro do card do cabeçalho.
// Os campos são os mesmos da ficha (só mudam de lugar), então as escolhas, listas e regras de cada sistema continuam iguais.
const NK=['data-vk','data-k','data-fk','data-clk','data-ok','data-zk','data-jk','data-uk','data-rnk','data-yk','data-rk'];
let MV=null;// {b: caixa levada, ph: marcador no lugar dela dentro do #app}
const NQ=NK.map(a=>'input['+a+'="nome"]').join(',');
const idBox=ap=>{const i=ap&&ap.querySelector(NQ),b=i&&i.closest('.box');return b&&ap.contains(b)?b:null};
function back(){if(!MV)return;const {b,ph}=MV;MV=null;if(ph.isConnected)ph.replaceWith(b);else{b.remove();ph.remove()}const h=D.getElementById('fxfhd');if(h)h.classList.remove('fxh-on')}
window.fxIdBack=back;
function place(h){const ap=D.getElementById('app');const sl=h.querySelector('.fxh-f');
 if(window.fxIdHold||H.classList.contains('fxh-off')){back();return}
 const b=idBox(ap);
 if(b){if(MV&&MV.b!==b)back();if(!MV){const ae=D.activeElement,keep=ae&&b.contains(ae)?ae:null;let s0=null,s1=null;try{if(keep){s0=keep.selectionStart;s1=keep.selectionEnd}}catch(e){}
   const ph=D.createElement('i');ph.hidden=true;ph.className='fxid-ph';b.before(ph);sl.appendChild(b);MV={b,ph};
   if(keep&&D.activeElement!==keep){try{keep.focus({preventScroll:true});if(s0!=null)keep.setSelectionRange(s0,s1)}catch(e){}}}}
 else if(MV&&!MV.ph.isConnected){MV.b.remove();MV=null}
 if(MV&&H.classList.contains('ro')){MV.b.querySelectorAll('input,textarea').forEach(i=>{i.readOnly=true;if(/^(checkbox|radio|file)$/.test(i.type))i.disabled=true});MV.b.querySelectorAll('select').forEach(x=>x.disabled=true)}
 h.classList.toggle('fxh-on',!!MV)}
// no D&D a ficha guarda a versão das regras (2014 ou 2024)
const sysN=(s,c)=>s==='dnd'&&c&&c.ed?NM[s]+' · '+(/14/.test(String(c.ed))?'2014':'2024'):NM[s];
let last='';
function upd(){const s=G('SYS'),nav=D.getElementById('nav'),c=sheet();let h=D.getElementById('fxfhd');
 const on=!!(c&&nav&&!nav.hidden&&!nav.classList.contains('gmnav')&&!H.classList.contains('hubm')&&!H.classList.contains('fxapp'));
 if(!on){if(MV)back();if(h)h.remove();last='';return}
 if(!h){h=D.createElement('section');h.id='fxfhd';h.setAttribute('aria-label','Personagem');h.innerHTML='<div class="fxh-h"></div><div class="fxh-f"></div><button type="button" class="fxh-sh"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Mostrar card do personagem</span></button>'}
 if(h.nextElementSibling!==nav)nav.before(h);
 place(h);
 const i=info(c,s),k=JSON.stringify([s,i,c.ed||'']);if(k===last)return;last=k;
 const sub=[i.raca,i.nv?(/^\d+$/.test(i.nv)?'Nível '+i.nv:i.nv):'',i.cl].filter(Boolean);
 const L=i.L||{};const rows=[['org','Origem',i.org],['cl',L.cl||'Classe',i.cl],['nv',L.nv||'Nível',i.nv],['rc',L.rc||'Raça',i.raca],['sy','Sistema',sysN(s,c)]].filter(r=>r[2]);
 h.querySelector('.fxh-h').innerHTML=`<div class="fxh-p">${i.foto?`<img src="${E(i.foto)}" alt="">`:`<span>${E(i.nome.charAt(0).toUpperCase())}</span>`}</div>`+
  `<div class="fxh-t"><h2>${E(i.nome)}</h2><p class="fxh-s">${sub.length?E(sub.join(' • ')):'Preencha raça, classe e nível na ficha'}</p><div class="fxh-o" aria-hidden="true"><i></i><b>◆</b><i></i></div><p class="fxh-d">${i.jog?'Jogado por '+E(i.jog)+' · ':''}${E(sysN(s,c))}</p></div>`+
  `<dl class="fxh-i">${rows.map(([ic,l,v])=>`<div>${IC[ic]}<dt>${l}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>`;
 const t=h.querySelector('.fxh-t');if(t){const x=D.createElement('button');x.type='button';x.className='fxh-x';x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg><span></span>';t.appendChild(x);minTx()}
 const hd=D.createElement('button');hd.type='button';hd.className='fxh-hd';hd.title='Esconder o card';hd.setAttribute('aria-label','Esconder o card do personagem');hd.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.6 3.5M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/></svg><span>Esconder</span>';(t||h.querySelector('.fxh-h')).appendChild(hd)}
// no PC dá para recolher os campos do personagem e deixar o card só com o resumo (fica guardado)
const MK='fx_fhmin';const minTx=()=>{const on=H.classList.contains('fxh-min'),x=D.querySelector('#fxfhd .fxh-x');if(x){x.querySelector('span').textContent=on?'Mostrar dados':'Recolher';x.setAttribute('aria-expanded',on?'false':'true')}};
try{if(localStorage.getItem(MK)==='1')H.classList.add('fxh-min')}catch(e){}
// esconder o card inteiro: a caixa do personagem volta para o lugar dela na aba Geral (fica guardado)
const OK='fx_fhoff';try{if(localStorage.getItem(OK)==='1')H.classList.add('fxh-off')}catch(e){}
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#fxfhd .fxh-hd,#fxfhd .fxh-sh');if(!b)return;const off=b.classList.contains('fxh-hd');H.classList.toggle('fxh-off',off);try{localStorage.setItem(OK,off?'1':'0')}catch(er){}upd()});
D.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#fxfhd .fxh-x');if(!x)return;const on=H.classList.toggle('fxh-min');try{localStorage.setItem(MK,on?'1':'0')}catch(er){}minTx()});
setInterval(upd,1200);D.addEventListener('input',()=>setTimeout(upd,250));D.addEventListener('change',()=>setTimeout(upd,250));
// quando a ficha redesenha, a caixa nova entra no card na mesma hora (sem piscar e sem perder o campo em que a pessoa está digitando)
const st=()=>{upd();const ap=D.getElementById('app');let t=0;if(ap)new MutationObserver(()=>{const h=D.getElementById('fxfhd');if(h&&h.nextElementSibling===D.getElementById('nav'))place(h);clearTimeout(t);t=setTimeout(upd,80)}).observe(ap,{childList:true,subtree:true})};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',st);else st();
})();
