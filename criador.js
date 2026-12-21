// Falha Crítica: Criador de fichas (o botão flutuante do tema.js chama window.fcCriadorAbrir).
// Duas opções: "Ficha do zero" (abre a ficha em branco, do jeito de sempre) e "Assistência para criar fichas"
// (passo a passo com barra de progresso). O passo a passo usa as mesmas listas, caixas e janelas da ficha de cada sistema,
// então as regras continuam as da ficha. Hoje: Tormenta20. Para outro sistema, acrescente um item em WZ.
(()=>{
if(window.fcCriadorAbrir&&window.fcCriadorAbrir.real)return;
const D=document,W=window;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const has=n=>{try{return Function('return typeof '+n+'!=="undefined"')()}catch(e){return false}};
const T=(m)=>{try{if(has('toast'))toast(m)}catch(e){}};
const IC={
 zero:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6M9 14h6"/></svg>',
 wiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20 15 9"/><path d="m14 4 1-2 1 2 2 1-2 1-1 2-1-2-2-1z"/><path d="m19 11 .7-1.3L21 9l-1.3-.7L19 7l-.7 1.3L17 9l1.3.7z"/><path d="M8 4v2M7 5h2"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'};
const NOMES={t20:'Tormenta20',vm:'Vampiro: A Máscara',cl:'Clarissima Luceat',rup:'A Ruptura',fm:'Feiticeiros & Maldições',opr:'OP RPG',dnd:'D&D 5e',ij:'Império de Jade',rn:'Runarcana',fu:'Fabula Ultima',op:'Ordem Paranormal'};
// botão "+ Nova ficha" de cada sistema (para a Ficha do zero)
const NEWB='#nw,[data-vx="new"],[data-clx="new"],[data-rx="new"],[data-ox="new"],[data-fx="new"],[data-yx="new"],[data-zx="new"],[data-jx="new"],[data-ux="new"],[data-rnx="new"]';

// ---------- estilos ----------
const CSS=`
#cfm{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(10,12,15,.68);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .18s ease}
#cfm.on{opacity:1}
#cfm .cfm-c{position:relative;width:min(560px,100%);max-height:calc(100dvh - 36px);overflow:auto;background:var(--fx-card,#20252c);color:var(--fx-ink,#eef0f2);border:1px solid var(--fx-line,#363c45);border-radius:18px;padding:24px 22px 20px;box-shadow:0 30px 60px -20px rgba(0,0,0,.8);font-family:var(--fx-sans,system-ui,sans-serif)}
#cfm h3{margin:0 40px 4px 0;font-size:22px;font-weight:800;color:var(--fx-ink,#eef0f2)}
#cfm .cfm-s{margin:0 0 16px;color:var(--fx-mut,#a5abb3);font-size:14.5px;line-height:1.45}
#cfm .cfm-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid var(--fx-line,#363c45);background:transparent;color:var(--fx-mut,#a5abb3);display:grid;place-items:center;cursor:pointer}
#cfm .cfm-x svg{width:18px;height:18px}
#cfm .cfm-bk{display:inline-flex;align-items:center;gap:4px;margin:0 0 10px -4px;padding:4px 8px 4px 2px;border:0;background:none;color:var(--fx-em,#e0843f);font:700 14px var(--fx-sans,system-ui,sans-serif);cursor:pointer}
#cfm .cfm-bk svg{width:18px;height:18px}
#cfm .cfm-op{display:flex;gap:14px;align-items:flex-start;width:100%;text-align:left;margin:0 0 12px;padding:16px;border-radius:14px;border:1px solid var(--fx-line,#363c45);background:rgba(255,255,255,.03);color:inherit;cursor:pointer;font:inherit;transition:border-color .15s,background .15s,transform .15s}
#cfm .cfm-op:hover,#cfm .cfm-op:focus-visible{border-color:var(--fx-em,#e0843f);background:rgba(224,132,63,.08)}
#cfm .cfm-op:active{transform:scale(.99)}
#cfm .cfm-op i{flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:rgba(224,132,63,.14);color:var(--fx-em,#e0843f)}
#cfm .cfm-op i svg{width:26px;height:26px}
#cfm .cfm-op b{display:block;font-size:17px;font-weight:800;margin:1px 0 4px}
#cfm .cfm-op small{display:block;color:var(--fx-mut,#a5abb3);font-size:14px;line-height:1.45}
#cfm .cfm-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#cfm .cfm-r{display:flex;gap:10px;margin-top:6px;flex-wrap:wrap}
#cfm .cfm-r button{flex:1;min-width:150px;height:46px;border-radius:12px;font:800 15px var(--fx-sans,system-ui,sans-serif);cursor:pointer;border:1px solid var(--fx-em,#e0843f);background:transparent;color:var(--fx-em,#e0843f)}
#cfm .cfm-r button.go{background:linear-gradient(180deg,#d97935,#b8612a);color:#fff4ea}
#cfm .cfm-sy{position:relative;display:flex;flex-direction:column;padding:0;border-radius:12px;overflow:hidden;border:1px solid var(--fx-line,#363c45);background:#15181d;color:var(--fx-ink,#eef0f2);text-align:left;cursor:pointer;font:inherit;transition:border-color .15s,transform .15s}
#cfm .cfm-sy i{display:block;width:100%;aspect-ratio:1200/514;background:#0e1013 center/cover no-repeat}
#cfm .cfm-sy b{display:block;padding:8px 10px 9px;font-size:14.5px;font-weight:800;line-height:1.25}
#cfm .cfm-sy:active{transform:scale(.98)}
#cfm .cfm-sy:focus-visible{border-color:var(--fx-em,#e0843f)}
@media (hover:hover){#cfm .cfm-sy:hover{border-color:var(--fx-em,#e0843f)}}
@media (max-width:420px){#cfm .cfm-c{padding:20px 16px 16px}#cfm .cfm-g{gap:8px}}
/* página do passo a passo: usa as cores do sistema (as mesmas variáveis da ficha) */
#cfw{position:fixed;inset:0;z-index:49;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);opacity:0;transition:opacity .18s ease}
#cfw.on{opacity:1}
#cfw[hidden]{display:none}
#cfw .cfw-top{flex:none;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;background:linear-gradient(180deg,var(--red),var(--redd,var(--red)));color:#fff6ee;box-shadow:0 6px 18px -8px rgba(0,0,0,.7)}
#cfw .cfw-h{display:flex;align-items:center;gap:10px;max-width:980px;margin:0 auto}
#cfw .cfw-h b{flex:1;min-width:0;font-family:var(--display,inherit);font-size:20px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cfw .cfw-h small{display:block;font-family:var(--fx-sans,system-ui,sans-serif);font-size:12.5px;font-weight:600;opacity:.85}
#cfw .cfw-x{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,246,238,.45);background:rgba(0,0,0,.18);color:#fff6ee;display:grid;place-items:center;cursor:pointer}
#cfw .cfw-x svg{width:18px;height:18px}
#cfw .cfw-pg{max-width:980px;margin:10px auto 0}
#cfw .cfw-pt{display:flex;justify-content:space-between;gap:10px;font:700 13px var(--fx-sans,system-ui,sans-serif);margin-bottom:6px}
#cfw .cfw-pt span:last-child{opacity:.85}
#cfw .cfw-bar{height:10px;border-radius:999px;background:rgba(0,0,0,.32);overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.4)}
#cfw .cfw-bar i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#ffe2c4,#fff6ee);transition:width .35s ease}
#cfw .cfw-st{display:flex;gap:6px;margin:10px -14px 0;padding:0 14px 2px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity}
#cfw .cfw-st::-webkit-scrollbar{display:none}
@media (min-width:981px){#cfw .cfw-st{max-width:980px;margin:10px auto 0;padding:0 0 2px}}
#cfw .cfw-st button{flex:none;scroll-snap-align:center;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px 0 6px;border-radius:999px;border:1px solid rgba(255,246,238,.35);background:rgba(0,0,0,.18);color:#fff6ee;font:700 13px var(--fx-sans,system-ui,sans-serif);cursor:pointer;opacity:.8}
#cfw .cfw-st button i{width:21px;height:21px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11.5px;background:rgba(255,246,238,.2)}
#cfw .cfw-st button i svg{width:13px;height:13px}
#cfw .cfw-st button.ok i{background:#fff6ee;color:var(--red)}
#cfw .cfw-st button.on{opacity:1;background:#fff6ee;color:var(--red);border-color:#fff6ee}
#cfw .cfw-st button.on i{background:var(--red);color:#fff6ee}
#cfw .cfw-b{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#cfw .cfw-in{max-width:980px;margin:0 auto;padding:18px 14px 30px}
#cfw .cfw-t{font-family:var(--display,inherit);font-size:26px;line-height:1.15;margin:4px 2px 6px;color:var(--ink)}
#cfw .cfw-d{margin:0 2px 16px;color:var(--mut);font-size:15px;line-height:1.5}
#cfw .cfw-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:0 0 16px}
#cfw .cfw-cd{position:relative;display:flex;flex-direction:column;gap:5px;text-align:left;padding:13px 14px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.4;cursor:pointer;transition:border-color .15s,transform .15s}
#cfw .cfw-cd:focus-visible{outline:2px solid var(--red);outline-offset:2px}
@media (hover:hover){#cfw .cfw-cd:not(.on):hover{border-color:color-mix(in srgb,var(--red) 55%,var(--line))}}
#cfw .cfw-cd:active{transform:scale(.99)}
#cfw .cfw-cd b{font-size:16.5px;padding-right:26px}
#cfw .cfw-cd .m{color:var(--mut);font-size:13.5px}
#cfw .cfw-cd .k{font-weight:700;color:var(--red);font-size:13.5px}
#cfw .cfw-cd.on{border-color:var(--red);box-shadow:0 0 0 3px color-mix(in srgb,var(--red) 30%,transparent)}
#cfw .cfw-cd.on::after{content:"";position:absolute;top:11px;right:11px;width:22px;height:22px;border-radius:50%;background:var(--red) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/14px no-repeat}
#cfw .cfw-cd.off{opacity:.55}
#cfw .cfw-cd.off .k{color:var(--mut)}
#cfw .cfw-sec{margin:22px 2px 10px;font-family:var(--display,inherit);font-size:19px;color:var(--ink)}
#cfw .cfw-f{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-bottom:8px}
#cfw .cfw-f label{display:block;margin:0 0 4px;font-weight:700;font-size:14px;color:var(--mut)}
#cfw .cfw-hint{margin:10px 0;padding:12px 14px;border-radius:10px;border:1px dashed var(--line);color:var(--mut);font-size:14px;line-height:1.5}
#cfw .cfw-hint b{color:var(--ink)}
#cfw .cfw-warn{border-style:solid;border-color:var(--red);color:var(--ink)}
#cfw .cfw-at{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
#cfw .cfw-ac{display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center;padding:12px 14px;border-radius:10px;border:2px solid var(--line);background:var(--card)}
#cfw .cfw-ac.key{border-color:var(--red)}
#cfw .cfw-ac h4{margin:0;font-size:16px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
#cfw .cfw-ac h4 em{font-style:normal;font-size:11.5px;font-weight:800;color:var(--red);border:1px solid var(--red);border-radius:999px;padding:1px 7px}
#cfw .cfw-ac p{grid-column:1/-1;margin:0;color:var(--mut);font-size:13.5px;line-height:1.45}
#cfw .cfw-ac .tt{grid-row:1/3;grid-column:2;text-align:center;min-width:64px}
#cfw .cfw-ac .tt b{display:block;font-size:30px;line-height:1;font-family:var(--display,inherit);color:var(--ink)}
#cfw .cfw-ac .tt small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
#cfw .cfw-ac .st{grid-column:1/-1;max-width:220px}
#cfw .cfw-pts{position:sticky;top:0;z-index:3;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;margin:0 0 12px;padding:12px;border-radius:10px;background:var(--card);border:2px solid var(--line);font-weight:700}
#cfw .cfw-pts .big{font-size:28px}
#cfw .cfw-sum{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
#cfw .cfw-sum>div{padding:12px 14px;border-radius:10px;border:2px solid var(--line);background:var(--card)}
#cfw .cfw-sum small{display:block;color:var(--mut);font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
#cfw .cfw-sum b{display:block;font-size:17px;margin-top:2px}
#cfw .cfw-sum span{display:block;color:var(--mut);font-size:13.5px;margin-top:2px}
#cfw .cfw-sum button{margin-top:8px}
#cfw .cfw-ft{flex:none;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px calc(env(safe-area-inset-bottom,0px) + 10px);background:var(--card);border-top:2px solid var(--line)}
#cfw .cfw-ft>div{display:flex;gap:10px;max-width:980px;width:100%;margin:0 auto}
#cfw .cfw-ft button{flex:1;height:48px;border-radius:10px;font:800 15.5px var(--fx-sans,system-ui,sans-serif);cursor:pointer;border:2px solid var(--line);background:transparent;color:var(--ink)}
#cfw .cfw-ft button.go{flex:1.6;border-color:var(--red);background:var(--red);color:#fff6ee}
#cfw .cfw-ft button:disabled{opacity:.4;cursor:default}
#cfw .cfw-more{margin-top:8px}
#cfw .cfw-more summary{cursor:pointer;color:var(--red);font-weight:700;font-size:14px}
#cfw .box{margin-top:14px}
/* botões de usar em jogo (gastar PM, ligar habilidade) não servem na criação: só as escolhas aparecem */
#cfw[data-sis="t20"] .box button.btn:not([data-pgo]):not([data-ogo]):not([data-dvo]):not([data-add]):not([data-rm]){display:none}
html.cfw-on #fxcf{display:none}
@media (max-width:640px){#cfw .cfw-t{font-size:23px}#cfw .cfw-cards{grid-template-columns:1fr}#cfw .cfw-h b{font-size:18px}}
`;
const st=D.createElement('style');st.id='cfcss';st.textContent=CSS;D.head.appendChild(st);

// ---------- janela de escolha (botão flutuante) ----------
let M=null;
function mClose(){if(!M)return;const m=M;M=null;m.classList.remove('on');setTimeout(()=>m.remove(),180);D.documentElement.classList.remove('cfm-on')}
function mShow(html){if(!M){M=D.createElement('div');M.id='cfm';D.body.appendChild(M);requestAnimationFrame(()=>M&&M.classList.add('on'));
  M.addEventListener('click',mClick)}
 M.innerHTML=`<div class="cfm-c" role="dialog" aria-modal="true" aria-labelledby="cfmt"><button type="button" class="cfm-x" data-cfm="x" aria-label="Fechar">${IC.x}</button>${html}</div>`;
 const f=M.querySelector('.cfm-op,.cfm-sy,.go');if(f)try{f.focus({preventScroll:true})}catch(e){}}
function sistemas(){const L=has('SYSTEMS')?SYSTEMS:[];return L.filter(s=>s&&NOMES[s.id]&&!s.menu&&!s.lock)}
function inicio(){mShow(`<h3 id="cfmt">Criador de fichas</h3><p class="cfm-s">Como você quer montar o seu personagem?</p>
 <button type="button" class="cfm-op" data-cfm="zero"><i>${IC.zero}</i><span><b>Ficha do zero</b><small>Abre uma ficha em branco, do jeito de sempre, para você preencher como quiser.</small></span></button>
 <button type="button" class="cfm-op" data-cfm="wiz"><i>${IC.wiz}</i><span><b>Assistência para criar fichas</b><small>Um passo de cada vez: raça, classe, atributos, origem e o resto, com a explicação de cada escolha.</small></span></button>`)}
function escolherSis(modo){const L=sistemas().filter(s=>modo!=='wiz'||WZ[s.id]);
 mShow(`<button type="button" class="cfm-bk" data-cfm="ini">${IC.back} Voltar</button><h3 id="cfmt">${modo==='wiz'?'Assistência: qual sistema?':'Ficha do zero: qual sistema?'}</h3><p class="cfm-s">${modo==='wiz'?'Escolha o sistema do seu personagem.':'A ficha abre em branco no sistema que você escolher.'}</p>
 <div class="cfm-g">${L.map(s=>{const ok=modo!=='wiz'||!!WZ[s.id];return `<button type="button" class="cfm-sy" data-cfm="${modo}:${s.id}"><i aria-hidden="true" style="${s.img?`background-image:url('${E(s.img)}')`:''}"></i><b>${E(s.nome||NOMES[s.id])}</b></button>`}).join('')}</div>`)}
function mClick(e){if(e.target===M){mClose();return}const b=e.target.closest('[data-cfm]');if(!b)return;const a=b.dataset.cfm;
 if(a==='x'){mClose();return}
 if(a==='ini'){inicio();return}
 if(a==='zero'||a==='wiz'){escolherSis(a);return}
 if(a.startsWith('zero:')){mClose();fichaZero(a.slice(5));return}
 if(a.startsWith('wiz:')){const id=a.slice(4);if(!WZ[id]){T('O passo a passo de '+(NOMES[id]||'este sistema')+' chega em breve. Por enquanto, use a Ficha do zero.');return}pedirRascunho(id);return}
 if(a.startsWith('cont:')){mClose();wzStart(a.slice(5),true);return}
 if(a.startsWith('novo:')){mClose();wzStart(a.slice(5),false);return}}
D.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(M){mClose();return}});
function fichaZero(id){if(!has('openSys'))return;openSys(id);let k=0;const go=()=>{const b=D.querySelector('#app '+NEWB.split(',').join(',#app '))||[...D.querySelectorAll('#app button')].find(x=>/^\+?\s*Nova ficha$/.test(x.textContent.trim()));if(!b){if(++k<80)setTimeout(go,100);return}b.click()};setTimeout(go,250)}
function pedirRascunho(id){const r=rLer(id);if(!r){mClose();wzStart(id,false);return}
 const nm=(r.c&&r.c.nome||'').trim();
 mShow(`<button type="button" class="cfm-bk" data-cfm="wiz">${IC.back} Voltar</button><h3 id="cfmt">Continuar de onde parou?</h3><p class="cfm-s">Você começou ${nm?'a ficha de <b>'+E(nm)+'</b>':'uma ficha'} no passo a passo de ${E(NOMES[id])} e não terminou.</p>
 <div class="cfm-r"><button type="button" data-cfm="novo:${id}">Começar de novo</button><button type="button" class="go" data-cfm="cont:${id}">Continuar</button></div>`)}

// ---------- rascunho (o progresso fica guardado se fechar no meio) ----------
const RK=id=>'fc_cf_'+id;
const rLer=id=>{try{const o=JSON.parse(localStorage.getItem(RK(id))||'null');return o&&o.c?o:null}catch(e){return null}};
const rPor=(id,o)=>{try{localStorage.setItem(RK(id),JSON.stringify(o))}catch(e){}};
const rTirar=id=>{try{localStorage.removeItem(RK(id))}catch(e){}};

// ---------- página do passo a passo (comum a todos os sistemas) ----------
let P=null,S=null;// P: elemento; S: {id, w: definição do sistema, i: passo atual, vis: passos já vistos}
function wzStart(id,cont){const w=WZ[id];if(!w)return;const r=cont?rLer(id):null;if(!cont)rTirar(id);
 w.start(r,()=>{S={id,w,i:r?Math.min(r.i||0,w.passos().length-1):0,vis:new Set(r&&r.vis||[0])};abrirP();render(true)})}
function abrirP(){if(!P){P=D.createElement('div');P.id='cfw';D.body.appendChild(P);requestAnimationFrame(()=>P&&P.classList.add('on'));
  P.addEventListener('click',pClick);
  // a ficha guarda o personagem em "cur": antes de qualquer toque, o personagem do passo a passo volta a ser o atual
  ['pointerdown','click','input','change','keydown'].forEach(t=>P.addEventListener(t,()=>{if(S)S.w.ativar()},true));
  P.addEventListener('input',()=>guardar());}
 P.hidden=false;D.documentElement.classList.add('cfw-on')}
function fecharP(){if(P){const p=P;P=null;p.classList.remove('on');setTimeout(()=>p.remove(),180)}D.documentElement.classList.remove('cfw-on');S=null}
function guardar(){if(!S)return;try{rPor(S.id,{i:S.i,vis:[...S.vis],c:S.w.dados()})}catch(e){}}
let rT=0;
function render(topo){if(!S||!P)return;clearTimeout(rT);S.w.ativar();const L=S.w.passos(),i=S.i,ps=L[i];S.vis.add(i);
 const pc=Math.round(L.reduce((a,p,k)=>a+(S.w.feito(p.id)?1:0),0)/L.length*100);
 const b0=P.querySelector('.cfw-b'),y=b0?b0.scrollTop:0,ae=D.activeElement;let aek=null,aes=null;if(ae&&P.contains(ae)&&ae.attributes){const at=[...ae.attributes].find(a=>/^data-\w*k$/.test(a.name));if(at)aek='['+at.name+'="'+W.CSS.escape(at.value)+'"]';try{aes=ae.selectionStart}catch(e){}}
 P.dataset.sis=S.id;
 P.innerHTML=`<div class="cfw-top"><div class="cfw-h"><b>${E(S.w.titulo)}<small>Assistência para criar fichas</small></b><button type="button" class="cfw-x" data-cfw="x" aria-label="Fechar o passo a passo">${IC.x}</button></div>
 <div class="cfw-pg"><div class="cfw-pt"><span>Passo ${i+1} de ${L.length}: ${E(ps.n)}</span><span>${pc}% pronto</span></div><div class="cfw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}" aria-label="Progresso da ficha"><i style="width:${pc}%"></i></div></div>
 <div class="cfw-st" role="tablist">${L.map((p,k)=>`<button type="button" role="tab" data-cfw="go:${k}" class="${k===i?'on':''} ${S.w.feito(p.id)?'ok':''}" aria-selected="${k===i}"><i>${S.w.feito(p.id)&&k!==i?IC.ok:k+1}</i>${E(p.n)}</button>`).join('')}</div></div>
 <div class="cfw-b"><div class="cfw-in"><h2 class="cfw-t">${E(ps.t||ps.n)}</h2>${ps.d?`<p class="cfw-d">${ps.d}</p>`:''}${S.w.corpo(ps.id)}</div></div>
 <div class="cfw-ft"><div><button type="button" data-cfw="ant" ${i?'':'disabled'}>Voltar</button>${i<L.length-1?`<button type="button" class="go" data-cfw="prox">Próximo: ${E(L[i+1].n)}</button>`:`<button type="button" class="go" data-cfw="fim">Criar ficha</button>`}</div></div>`;
 try{S.w.depois&&S.w.depois(ps.id)}catch(e){}
 const b=P.querySelector('.cfw-b');if(b)b.scrollTop=topo?0:y;
 const on=P.querySelector('.cfw-st .on');if(on&&topo)try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}
 if(aek){const n=P.querySelector(aek);if(n)try{n.focus({preventScroll:true});if(aes!=null&&n.setSelectionRange)n.setSelectionRange(aes,aes)}catch(e){}}
 guardar()}
W.fcCfDbg={get S(){return S},render:()=>render(false)};
W.fcCfRender=()=>{clearTimeout(rT);rT=setTimeout(()=>render(false),0)};
function irPara(k){if(!S)return;const L=S.w.passos();k=Math.max(0,Math.min(L.length-1,k));if(k===S.i)return;S.i=k;render(true)}
function pClick(e){const b=e.target.closest('[data-cfw]');
 if(!b){// toques nas caixas da ficha (escolhas, poderes...): a ficha atualiza os dados; depois o passo é redesenhado
  if(e.target.closest('button,[role="button"],.chip,input[type="checkbox"],select'))W.fcCfRender();return}
 const a=b.dataset.cfw;
 if(a==='x'){guardar();const id=S&&S.id,w=S&&S.w;fecharP();if(w)w.sair();T('O progresso ficou guardado. Abra o Criador de fichas para continuar.');return}
 if(a==='ant'){irPara(S.i-1);return}
 if(a==='prox'){irPara(S.i+1);return}
 if(a.startsWith('go:')){irPara(+a.slice(3));return}
 if(a==='fim'){const id=S.id,w=S.w;if(w.fim()===false)return;rTirar(id);fecharP();return}
 if(S&&S.w.acao){S.w.acao(a,b);}}
// avisos da ficha que não fazem sentido aqui (ex.: "Escolha guardada no fim da aba Habilidades")
(()=>{const t=D.getElementById('toast');if(!t)return;new MutationObserver(()=>{if(P&&!P.hidden&&/^Escolha guardada no fim/.test(t.textContent||''))t.style.opacity=0}).observe(t,{childList:true,characterData:true,subtree:true})})();
// as janelas da ficha (origem, divindade, poderes, livros) abrem por cima; quando fecham, o passo é redesenhado
new MutationObserver(ms=>{if(!S||!P)return;for(const m of ms)for(const n of m.removedNodes)if(n.nodeType===1&&n.id&&!/^(cfw|cfm|toast|cfcss)$/.test(n.id)&&!/^(SCRIPT|STYLE|LINK)$/.test(n.tagName)){W.fcCfRender();return}}).observe(D.body,{childList:true});

// ======================================================================
// ---------- Tormenta20 ----------
// Usa direto o que a ficha do T20 já tem: RACE, CLS, OGD, DVD, PGD, as caixas das classes (arcH, barH...),
// as escolhas da raça (chHtml0), a compra de pontos (data-st) e as janelas de origem, divindade e poderes.
const T20=(()=>{
 let C=null;// o personagem em montagem (não entra na lista de fichas até "Criar ficha")
 const ativar=()=>{if(C&&has('cur')&&cur!==C){cur=C}};
 const CD={Arcanista:'Estuda ou nasceu com a magia arcana. Tem as magias mais poderosas do jogo, mas pouca vida.',
  'Bárbaro':'Guerreiro selvagem que entra em fúria para bater mais forte e aguentar mais dano.',
  Bardo:'Artista viajante que inspira os aliados com a sua arte e também lança magias.',
  Bucaneiro:'Aventureiro ousado e cheio de estilo, ágil com a espada e difícil de acertar.',
  'Caçador':'Rastreador dos ermos: bom com armas à distância, armadilhas e em perseguir presas.',
  Cavaleiro:'Combatente de armadura pesada e código de honra, que protege os aliados.',
  'Clérigo':'Servo de uma divindade: cura os aliados e lança magias divinas.',
  Druida:'Guardião da natureza que lança magias e pode tomar a forma de animais.',
  Guerreiro:'Mestre das armas e do combate, com mais poderes de luta que qualquer outra classe.',
  Inventor:'Cria engenhocas, poções e itens usando inteligência e ofício.',
  Ladino:'Esperto e furtivo: ataca de surpresa e é bom em muitas perícias.',
  Lutador:'Briga com os punhos e o próprio corpo, com golpes rápidos e fortes.',
  Nobre:'Líder nato que usa a palavra e a influência para comandar e inspirar.',
  Paladino:'Campeão sagrado de um deus, com golpes divinos e cura pelas mãos.',
  Treinador:'Treina e luta ao lado de um parceiro animal ou monstruoso, que fica mais forte junto com você.'};
 const CK={Arcanista:['int','car'],'Bárbaro':['for','con'],Bardo:['car'],Bucaneiro:['des','car'],'Caçador':['des','sab'],Cavaleiro:['for','con'],'Clérigo':['sab'],Druida:['sab'],Guerreiro:['for','des'],Inventor:['int'],Ladino:['des','int'],Lutador:['for','con'],Nobre:['car'],Paladino:['for','car'],Treinador:['car']};
 const AN={for:['Força','Músculos e poder físico. Soma no ataque e no dano corpo a corpo, em Atletismo e no quanto você carrega.'],
  des:['Destreza','Agilidade e reflexos. Soma na Defesa, em ataques à distância (Pontaria), Reflexos, Furtividade e Iniciativa.'],
  con:['Constituição','Saúde e resistência. Soma nos Pontos de Vida em todo nível e em Fortitude.'],
  int:['Inteligência','Raciocínio e estudo. Cada ponto positivo dá uma perícia treinada a mais. É o atributo das magias do mago.'],
  sab:['Sabedoria','Percepção e força de vontade. Soma em Percepção, Intuição e Vontade. É o atributo das magias divinas.'],
  car:['Carisma','Presença e jeito com as pessoas. Soma em Diplomacia, Enganação e Intimidação. Move bardos, nobres e feiticeiros.']};
 const PASSOS=[
  {id:'liv',n:'Livros',t:'Livros e regras da mesa',d:'Escolha quais livros a sua mesa usa. O que estiver desligado não aparece nas próximas escolhas. Se não souber, deixe todos ligados.'},
  {id:'con',n:'Conceito',t:'Quem é o seu personagem?',d:'Comece pelo nome. Se ainda não pensou em um, tudo bem: dá para escolher depois, na ficha.'},
  {id:'rac',n:'Raça',t:'Escolha a raça',d:'A raça é o povo do personagem. Ela muda os atributos, o deslocamento e dá habilidades próprias. Toque em uma para ver tudo o que ela dá.'},
  {id:'cla',n:'Classe',t:'Escolha a classe',d:'A classe é a profissão de aventureiro: diz como você luta, quantos Pontos de Vida (PV) e de Mana (PM) tem e quais perícias treina.'},
  {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Você tem 10 pontos para gastar. Cada atributo começa em 0. Subir para 1 custa 1 ponto, para 2 custa 2, para 3 custa 4 e para 4 custa 7. Baixar um atributo para −1 devolve 1 ponto. O total já soma a sua raça.'},
  {id:'ori',n:'Origem',t:'Escolha a origem',d:'A origem é o que o personagem fazia antes de ser aventureiro. Ela dá itens e você escolhe dois benefícios: perícias treinadas ou poderes.'},
  {id:'div',n:'Divindade',t:'Escolha uma divindade (opcional)',d:'Ser devoto de um deus dá um poder concedido, mas traz obrigações e restrições. Clérigos, druidas e paladinos precisam ter uma divindade. As que não aceitam a sua raça ou classe aparecem apagadas.'},
  {id:'rev',n:'Revisão',t:'Tudo pronto?',d:'Confira o resumo. Você pode voltar a qualquer passo tocando nele na barra de cima. Ao criar, a ficha abre já preenchida.'}];
 const R0=()=>(C&&RACE[C.raca])||null;
 const livro=src=>!src||!W.t20Livro||t20Livro(src);
 const racas=()=>RACAS.filter(r=>RACE[r]&&livro(RACE[r].src));
 const classes=()=>CLASSES.filter(c=>!W.T20_CSRC||!T20_CSRC[c]||livro(T20_CSRC[c]));
 const origens=()=>ORIGENS.filter(o=>!OGD[o]||livro(OGD[o].src));
 const cls1=()=>(C&&C.cls&&C.cls[0]&&C.cls[0].n)||'';
 // escolhas que ainda faltam numa caixa da ficha: contadores "(0/2)" que não chegaram ao fim
 const faltas=h=>{const r=[];String(h).replace(/>([^<>]{2,160}?)\s*\((\d+)\/(\d+)\)\s*</g,(m,lb,a,b)=>{if(+a<+b)r.push(lb.replace(/:.*$/,'').trim());return m});return r};
 const caixaRaca=()=>{const r=R0();if(!r)return '';let h=`<p class="mut">${E(r.attr)} · Deslocamento ${E(r.desloc)} · ${E(r.tam)}</p>`;
  h+=(r.ch||[]).map(c=>{try{return chHtml0(c)}catch(e){return ''}}).join('');
  h+=(r.hab||[]).map(([t,d])=>`<div class="hb"><b class="ct">${E(t)}.</b> ${d}</div>`).join('');return box('Raça: '+E(C.raca),h)};
 const caixaClasse=()=>{if(!cls1())return '';let h='';const F=['arcH','barH','bardH','buH','czH','kvH','clH','drH','guH','inH','laH','luH','noH','paH'];
  for(const f of F){try{const fn=Function('return typeof '+f+'==="function"?'+f+':null')();if(fn)h+=fn()}catch(e){}}
  try{if(W.T20X_BOX)h+=T20X_BOX()}catch(e){}return h};
 const feito=id=>{if(!C)return false;switch(id){
  case 'liv':return S&&S.vis&&S.vis.has(0)&&S.i>0||S&&S.vis&&S.vis.size>1;
  case 'con':return !!(C.nome||'').trim();
  case 'rac':return !!R0()&&!faltas(caixaRaca()).length;
  case 'cla':return !!cls1()&&!faltas(caixaClasse()).length;
  case 'atr':try{return C.semlim?ATR.some(a=>num('atr.'+a)):pontos()===0}catch(e){return false}
  case 'ori':return !!(C.og&&C.og.n);
  case 'div':return S&&S.vis&&S.vis.has(PASSOS.findIndex(p=>p.id==='div'))&&(!C.divindade||!!(C.dv&&C.dv.n))&&!precisaDv();
  case 'rev':return PASSOS.every(p=>p.id==='rev'||feito(p.id))}return false};
 const precisaDv=()=>{const c=cls1();return /^(cl[eé]rigo|druida|paladino)$/i.test(c)&&!(C.dv&&C.dv.n)};
 const corpo=id=>{ativar();
  if(id==='liv'){const L=W.t20ComplLista?t20ComplLista():[];const on=L.filter(l=>!W.t20On||t20On(l.id));
   return `<div class="cfw-sum"><div><small>Sempre ligado</small><b>Tormenta20 · Jogo do Ano</b><span>Livro básico</span></div>${L.map(l=>`<div><small>${on.includes(l)?'Ligado':'Desligado'}</small><b>${E(l.nome)}</b>${l.sub?`<span>${E(l.sub)}</span>`:''}</div>`).join('')}</div>${L.length?`<p style="margin-top:14px"><button type="button" class="btn r" data-cfw="livros">Mudar livros e regras</button></p>`:''}`}
  if(id==='con')return `<div class="cfw-f"><div><label>Nome do personagem</label>${I('nome',{ph:'Ex.: Lyra Ventoforte'})}</div><div><label>Jogador</label>${I('jogador',{ph:'O seu nome ou apelido'})}</div></div><div class="cfw-hint"><b>Dica:</b> pense numa frase que resume o personagem, como "uma elfa que largou a magia para virar caçadora". Ela ajuda nas próximas escolhas.</div>`;
  if(id==='rac'){const sel=C.raca;
   return `<div class="cfw-cards">${racas().map(n=>{const r=RACE[n];return `<button type="button" class="cfw-cd${n===sel?' on':''}" data-cfw="raca" data-v="${E(n)}" aria-pressed="${n===sel}"><b>${E(n)}</b><span class="k">${E(r.attr||'')}</span><span class="m">Deslocamento ${E(r.desloc||'9m')} · ${E(r.tam||'Médio')}</span><span class="m">${E((r.hab||[]).map(h=>h[0]).join(', '))}</span></button>`}).join('')}</div>${sel?`<h3 class="cfw-sec" id="cfrd">O que ${E(sel)} dá</h3>`+caixaRaca():''}`}
  if(id==='cla'){const sel=cls1();
   return `<div class="cfw-cards">${classes().map(n=>{const c=CLSg(n)||{};return `<button type="button" class="cfw-cd${n===sel?' on':''}" data-cfw="cls" data-v="${E(n)}" aria-pressed="${n===sel}"><b>${E(n)}</b>${CD[n]?`<span>${E(CD[n])}</span>`:''}${c.pvi?`<span class="k">${c.pvi} PV + Constituição · ${c.pmn} PM por nível</span>`:''}${CK[n]?`<span class="m">Atributos mais importantes: ${CK[n].map(a=>AN[a][0]).join(' e ')}</span>`:''}</button>`}).join('')}</div>${sel?`<h3 class="cfw-sec" id="cfrd">Escolhas de ${E(sel)} no 1º nível</h3><p class="cfw-d">São as mesmas escolhas da ficha. O que você não escolher agora fica marcado na aba Habilidades.</p>`+caixaClasse():''}`}
  if(id==='atr'){const k=CK[cls1()]||[];
   return `${W.slimSw?`<p>${slimSw(C.semlim,'data-t20slim="1"')}</p>`:''}${C.semlim?`<div class="cfw-hint">Sem limite de pontos: use quando o mestre combinou outro jeito de gerar atributos (rolagem, valores fixos...). Digite os valores com os botões.</div>`:`<div class="cfw-pts"><span>Pontos para gastar:</span><span class="big" data-c="pts"></span><span>/ 10</span></div>`}
   ${k.length?`<div class="cfw-hint">Para <b>${E(cls1())}</b>, os atributos mais importantes são <b>${k.map(a=>AN[a][0]).join(' e ')}</b>.</div>`:''}
   <div class="cfw-at">${ATR.map(a=>`<div class="cfw-ac${k.includes(a)?' key':''}"><h4>${AN[a][0]}${k.includes(a)?'<em>importante</em>':''}</h4><div class="tt"><b data-c="tot:${a}"></b><small>total</small></div><div class="st">${ST('atr.'+a)}</div><p>${AN[a][1]}</p><p class="rc" data-c="rc:${a}"></p></div>`).join('')}</div>`}
  if(id==='ori'){const sel=C.origem&&ogMatch(C.origem);
   const pw=s=>s.map(p=>p==='@Combate'?'um poder de combate':p==='@Tormenta'?'um poder da Tormenta':p).join(', ');
   let h='',lst=`<div class="cfw-cards">${origens().map(n=>{const o=OGD[n];return `<button type="button" class="cfw-cd${n===sel?' on':''}" data-cfw="ori" data-v="${E(n)}" aria-pressed="${n===sel}"><b>${E(n)}</b>${o.sk&&o.sk.length?`<span class="m"><b style="font-size:inherit;padding:0">Perícias:</b> ${E(o.sk.join(', '))}</span>`:''}${o.pw&&o.pw.length?`<span class="m"><b style="font-size:inherit;padding:0">Poderes:</b> ${E(pw(o.pw))}</span>`:''}${o.uni&&PGD[o.uni]?`<span class="k">${E(o.uni)}</span><span class="m">${E(PGD[o.uni].d||'')}</span>`:''}</button>`}).join('')}</div>`;
   if(C.og&&C.og.n){const g=C.og,b=[...(g.tk||[]).map(t=>{try{return ogLb(t)}catch(e){return t}}),...(g.pw||[]).map(s=>s.p).filter(Boolean)];
    h+=`<div class="cfw-hint"><b>${E(g.n)}:</b> ${b.length?E(b.join(', ')):'benefícios escolhidos'}. <button type="button" class="btn" data-ogo="1" style="margin-left:6px">Alterar benefícios</button></div>`}
   else if(sel)h+=`<div class="cfw-hint cfw-warn">Falta escolher os benefícios de ${E(sel)}. <button type="button" class="btn r" data-ogo="1" style="margin-left:6px">Escolher benefícios</button></div>`;
   return h+lst}
  if(id==='div'){const sel=C.divindade&&dvMatch(C.divindade);let h='';
   if(precisaDv())h+=`<div class="cfw-hint cfw-warn">${E(cls1())} precisa ter uma divindade.</div>`;
   let lst=`<div class="cfw-cards"><button type="button" class="cfw-cd${!C.divindade?' on':''}" data-cfw="div" data-v="" aria-pressed="${!C.divindade}"><b>Nenhuma</b><span class="m">O personagem não é devoto de nenhum deus. Dá para escolher um depois.</span></button>${DIVINDADES.filter(n=>DVD[n]).map(n=>{const d=DVD[n];let el={ok:true};try{el=dvElig(n)}catch(e){}return `<button type="button" class="cfw-cd${n===sel?' on':''}${el.ok?'':' off'}" data-cfw="div" data-v="${E(n)}" aria-pressed="${n===sel}"><b>${E(n)}</b><span class="m">${E(d.cren)}</span><span class="k">${el.ok?'Poderes: '+E((d.pw||[]).join(', ')):E(el.why||'Sua raça ou classe não está entre os devotos.')}</span></button>`}).join('')}</div>`;
   if(sel&&!(C.dv&&C.dv.n))h+=`<div class="cfw-hint cfw-warn">Falta escolher o poder concedido de ${E(sel)}. <button type="button" class="btn r" data-dvo="1" style="margin-left:6px">Escolher poder</button></div>`;
   else if(C.dv&&C.dv.n)h+=`<div class="cfw-hint"><b>${E(C.dv.n)}:</b> ${E((C.dv.pw||[]).map(s=>s.p).filter(Boolean).join(', ')||'poder concedido escolhido')}. <button type="button" class="btn" data-dvo="1" style="margin-left:6px">Ver devoção</button></div>`;
   return h+lst}
  if(id==='rev'){let pv='—',pm='—',df='—';try{pv=pvT();pm=pmT();df=calcDef()}catch(e){}
   const at=ATR.map(a=>{let v=0;try{v=atrT(a)}catch(e){}return a.toUpperCase()+' '+(v>0?'+':'')+v}).join(' · ');
   const tr=[];try{SK.forEach(s=>{if(get('tr.'+s[0])||rTr(s[0]))tr.push(s[1])})}catch(e){}
   const fl=[];if(!(C.nome||'').trim())fl.push(['con','o nome']);if(!R0())fl.push(['rac','a raça']);else faltas(caixaRaca()).forEach(x=>fl.push(['rac',x]));
   if(!cls1())fl.push(['cla','a classe']);else faltas(caixaClasse()).forEach(x=>fl.push(['cla',x]));
   try{if(!C.semlim&&pontos()>0)fl.push(['atr',pontos()+' ponto'+(pontos()>1?'s':'')+' de atributo'])}catch(e){}
   if(!(C.og&&C.og.n))fl.push(['ori','a origem e os benefícios']);if(precisaDv())fl.push(['div','a divindade']);else if(C.divindade&&dvMatch(C.divindade)&&!(C.dv&&C.dv.n))fl.push(['div','o poder concedido']);
   const ix=k=>PASSOS.findIndex(p=>p.id===k);let int=0;try{int=atrT('int')}catch(e){}
   return `${fl.length?`<div class="cfw-hint cfw-warn"><b style="display:block;margin-bottom:4px">Ainda falta escolher:</b>${fl.map(([k,t])=>`<button type="button" class="btn" data-cfw="go:${ix(k)}" style="margin:4px 4px 0 0">${E(t)}</button>`).join('')}<span style="display:block;margin-top:8px">Toque em um item para voltar a ele. Você também pode criar a ficha assim mesmo e terminar depois, nela.</span></div>`:`<div class="cfw-hint"><b>Tudo escolhido.</b> Toque em "Criar ficha" para abrir a ficha.</div>`}
   <div class="cfw-sum"><div><small>Personagem</small><b>${E(C.nome||'Sem nome')}</b><span>${E([C.raca,cls1()&&cls1()+' 1'].filter(Boolean).join(' · ')||'Sem raça e classe')}</span></div>
   <div><small>Vida, mana e defesa</small><b>${pv} PV · ${pm} PM</b><span>Defesa ${df} (sem armadura)</span></div>
   <div><small>Atributos</small><b style="font-size:15px">${at}</b></div>
   <div><small>Origem</small><b>${E(C.og&&C.og.n||C.origem||'Nenhuma')}</b></div>
   <div><small>Divindade</small><b>${E(C.divindade||'Nenhuma')}</b></div>
   <div><small>Perícias treinadas</small><b style="font-size:15px">${E(tr.join(', ')||'Nenhuma ainda')}</b></div></div>
   ${int>0?`<div class="cfw-hint">Com Inteligência ${int}, você ainda treina <b>${int} perícia${int>1?'s':''} a mais</b> à sua escolha: marque na aba Perícias da ficha.</div>`:''}
   <div class="cfw-hint">Depois de criar, a ficha pergunta pelo <b>equipamento inicial</b> na aba Itens. Magias e poderes de nível mais alto ficam na aba Habilidades e na subida de nível.</div>`}
  return ''};
 const depois=id=>{try{calc()}catch(e){}};
 const acao=(a,b)=>{ativar();const v=b.dataset.v;
  if(a==='livros'){P.hidden=true;try{t20Cfg(()=>{setTimeout(()=>{if(P){P.hidden=false;render(false)}},450)},{titulo:'Livros e regras',botao:'Voltar ao passo a passo',onX:()=>setTimeout(()=>{if(P){P.hidden=false;render(false)}},450)})}catch(e){P.hidden=false}return}
  if(a==='raca'){if(C.raca!==v){const o=RACE[C.raca];(o&&o.ch||[]).forEach(c=>{delete C.ch[c.id];if(C.ex)delete C.ex[c.id]});if(o&&(o.ch||[]).some(c=>c.type==='pw'))C.rp=[];
    C.raca=v;const r=RACE[v];C.desloc=r.desloc+(RX[v]&&RX[v].dx?' · '+RX[v].dx:'');C.tamanho=r.tam;save()}render(false);const d=P.querySelector('#cfrd');if(d)try{d.scrollIntoView({block:'start'})}catch(e){}return}
  if(a==='cls'){if(cls1()!==v){C.cls=[{n:v,l:1}];try{syncLv()}catch(e){}save()}render(false);const d=P.querySelector('#cfrd');if(d)try{d.scrollIntoView({block:'start'})}catch(e){}return}
  if(a==='ori'){if(!(C.og&&C.og.n===v)){if(C.og)try{ogRemove()}catch(e){}C.origem=v;save()}render(false);try{ogOpen(v)}catch(e){}return}
  if(a==='div'){if(!v){C.divindade='';C.dv=null;save();render(false);return}if(!(C.dv&&C.dv.n===v)){C.dv=null;C.divindade=v;save()}render(false);try{dvOpen(v)}catch(e){}return}};
 let ant=null;// tela de onde a pessoa veio (para voltar a ela ao fechar)
 const start=(r,ok)=>{ant=typeof SYS!=='undefined'?SYS:null;const go=()=>{C=fix(r&&r.c?r.c:novo());C.sis='t20';ativar();tab='geral';ok()};
  if(typeof SYS!=='undefined'&&SYS==='t20'&&!cur){go();return}
  openSys('t20');setTimeout(go,450)};
 const sair=()=>{C=null;try{cur=null;if(ant==='t20')home();else if(ant&&has('openSys'))openSys(ant);else if(has('goHub'))goHub();else home()}catch(e){}};
 const fim=()=>{ativar();const c=C;C=null;try{if(!db.includes(c))db.unshift(c);save();cur=c;tab='geral';sheet();scrollTo(0,0)}catch(e){}T('Ficha criada');return true};
 // a ficha só aparece na lista ao terminar: "save" do site grava só a lista (db), então o rascunho fica à parte
 return {titulo:'Tormenta20',passos:()=>PASSOS,feito,corpo,depois,acao,start,sair,fim,ativar,dados:()=>C?JSON.parse(JSON.stringify(C)):null};
})();
// ======================================================================
// ---------- motor dos outros sistemas (partes de m/) ----------
// A ficha de cada sistema fica dentro da parte dela (m/xx.js). O passo a passo cria a ficha pelo botão "+ Nova ficha"
// do próprio sistema, tira ela da lista até o fim e mostra, em cada passo, cartões feitos com os dados do sistema e
// cópias das caixas da própria ficha (as escolhas, contas e janelas continuam sendo as da ficha).
// cfg: {id, titulo, x: atributo das ações (ex.: 'zx'), k: atributo dos campos (ex.: 'zk'), load: nome da função que baixa os dados,
//       passos:[{id,n,t,d,opc, corpo(c,H), feito(c,PK)}], resumo(c,H)}
const corta=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n).replace(/\s+\S*$/,'')+'…':t};
const tick=(ms)=>new Promise(r=>setTimeout(r,ms||0));
const semAnim=f=>{const o=W.trans;W.trans=function(fn){fn()};try{return f()}finally{W.trans=o}};
const fora=n=>!n.closest('#cfw,#cfm');
function MOD(cfg){
 let C=null,PK={},ant=null,ocup=0,obs=null,specs=[],marca='';
 const assin=()=>{try{return JSON.stringify(C)}catch(e){return ''}};
 const cur=()=>{try{return W[cfg.id+'Cur']()||null}catch(e){return null}};
 const q=s=>[...D.querySelectorAll(s)].filter(fora);
 const aba=t=>{const b=q(`#nav [data-${cfg.x}="tab"][data-k="${t}"]`)[0];if(b){semAnim(()=>b.click());return true}
  // no PC, algumas fichas mostram as abas como painéis lado a lado: abre o painel se estiver fechado
  const w=q(`#nav [data-pcw="${t}"]`)[0];if(w&&!w.classList.contains('on'))semAnim(()=>w.click());return !!w};
 const campo=key=>q(`[data-${cfg.k}="${key}"]`)[0]||null;
 const val=(c,path)=>String(path).split('.').reduce((o,p)=>o==null?o:o[p],c);
 // grava um campo pela própria ficha (o mesmo que escolher na lista dela)
 const por=(key,v,tab)=>{aba(tab||'geral');const el=campo(key);if(!el)return false;
  semAnim(()=>{if(el.type==='checkbox')el.checked=!!v;else el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});return true};
 const caixa=re=>q('#app .box, #fxfhd .box').filter(b=>{const l=b.querySelector('.lb');return l&&re.test(l.textContent.trim())});
 const pegar=sp=>{if(sp.box)return caixa(sp.box);if(sp.f){const L=q(`[data-${cfg.k}${sp.pre?'^':''}="${sp.f}"]`);return L.map(el=>el.closest(sp.w||'div')||el).filter((x,i,a)=>a.indexOf(x)===i)}if(sp.css)return q(sp.css).map(el=>sp.w?el.closest(sp.w)||el:el);return []};
 // H: ajudas para os passos
 const H={
  E,cfg,get PK(){return PK},val,por,aba,caixa,
  ph:(sp)=>{specs.push(sp);return `<div class="cfw-cl" data-cfc="${specs.length-1}"></div>`},
  cards:(L,o)=>{const one=PK[o.passo]?String(val(C,o.key)):null;const ok=v=>o.sels?(PK[o.passo]&&o.sels.map(String).includes(String(v))):(one!=null&&String(v)===one);
   return `<div class="cfw-cards">${L.map(x=>`<button type="button" class="cfw-cd${ok(x.v)?' on':''}${x.off?' off':''}" data-cfw="cfc" data-key="${E(o.key)}" data-tab="${E(o.tab||'geral')}" data-passo="${E(o.passo)}" data-v="${E(x.v)}" aria-pressed="${!!ok(x.v)}"${x.off?' aria-disabled="true"':''}><b>${E(x.n)}</b>${x.k?`<span class="k">${E(x.k)}</span>`:''}${x.d?`<span>${E(x.d)}</span>`:''}${(x.m||[]).map(m=>`<span class="m">${E(m)}</span>`).join('')}${x.off&&x.why?`<span class="m">${E(x.why)}</span>`:''}</button>`).join('')}</div>`},
  hint:(h,warn)=>`<div class="cfw-hint${warn?' cfw-warn':''}">${h}</div>`,
  sec:(t,id)=>`<h3 class="cfw-sec"${id?` id="${id}"`:''}>${E(t)}</h3>`,
  calc:()=>{try{return W[cfg.dbg].calc(C)}catch(e){return null}},
  data:()=>{try{return W[cfg.dbg].D||null}catch(e){return null}}};
 const passos=()=>cfg.passos.filter(p=>!p.se||p.se(C,H));
 const feito=id=>{if(!C)return false;const p=cfg.passos.find(x=>x.id===id);if(!p)return false;if(id==='rev')return passos().every(x=>x.id==='rev'||x.opc||feito(x.id));try{return p.feito?!!p.feito(C,H):!!PK[id]}catch(e){return false}};
 const corpo=id=>{specs=[];const p=cfg.passos.find(x=>x.id===id);if(!p)return '';if(id==='rev')return rev();try{return p.corpo(C,H)}catch(e){console.error(e);return H.hint('Não deu para mostrar este passo. Continue pela ficha.',1)}};
 const rev=()=>{const L=passos().filter(p=>p.id!=='rev'&&!p.opc&&!feito(p.id));const ix=id=>passos().findIndex(p=>p.id===id);
  let rs=[];try{rs=cfg.resumo(C,H)||[]}catch(e){}
  return `${L.length?H.hint(`<b style="display:block;margin-bottom:4px">Ainda falta escolher:</b>${L.map(p=>`<button type="button" class="btn" data-cfw="go:${ix(p.id)}" style="margin:4px 4px 0 0">${E(p.falta||p.n)}</button>`).join('')}<span style="display:block;margin-top:8px">Toque em um item para voltar a ele. Você também pode criar a ficha assim mesmo e terminar depois, nela.</span>`,1):H.hint('<b>Tudo escolhido.</b> Toque em "Criar ficha" para abrir a ficha.')}
  <div class="cfw-sum">${rs.filter(Boolean).map(([a,b,c2])=>`<div><small>${E(a)}</small><b${String(b).length>40?' style="font-size:15px"':''}>${E(b)}</b>${c2?`<span>${E(c2)}</span>`:''}</div>`).join('')}</div>${cfg.depoisTxt?H.hint(cfg.depoisTxt):''}`};
 // depois de desenhar o passo: copia as caixas da ficha para os lugares marcados (aba por aba)
 let ger=0,fila=Promise.resolve();
 const depois=id=>{const g=++ger;const sp0=specs;fila=fila.then(()=>g===ger?encher(g,sp0):null).catch(()=>{});return fila};
 const encher=async(g,specs)=>{marca=assin();const ph=[...P.querySelectorAll('[data-cfc]')];if(!ph.length)return;ocup++;
  try{const by={};ph.forEach(e=>{const sp=specs[+e.dataset.cfc];const t=sp.tab||'geral';(by[t]=by[t]||[]).push([e,sp])});
   for(const t of Object.keys(by)){if(g!==ger)return;aba(t);await tick(30);if(g!==ger)return;for(const [e,sp] of by[t]){const L=pegar(sp);if(W.fcCfLog)console.warn('fill',t,JSON.stringify(sp,(k,v)=>v instanceof RegExp?String(v):v),L.length,e.isConnected);e.replaceChildren(...L.map(n=>{const c=n.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(z=>{if(!/^(nv)$/.test(z.id))z.removeAttribute('id')});return c}));if(!L.length&&sp.vazio)e.innerHTML=sp.vazio}}
   const t0=Object.keys(by)[0];if(Object.keys(by).length>1)aba(t0);}
  finally{await tick(40);ocup--}};
 const acao=(a,b)=>{if(a==='cfc'){if(b.getAttribute('aria-disabled')==='true'){T(b.querySelector('.m:last-child')?.textContent||'Esta opção não está disponível');return}
   const key=b.dataset.key,v=b.dataset.v,ps=b.dataset.passo;const p=cfg.passos.find(x=>x.id===ps);
   if(p&&p.antes)try{p.antes(C,v,H)}catch(e){}
   if(p&&p.por)p.por(C,v,H);else por(key,v,b.dataset.tab);PK[ps]=1;guardar();
   setTimeout(()=>{render(false);setTimeout(()=>{const d=P&&P.querySelector('#cfrd');if(d)try{d.scrollIntoView({block:'start'})}catch(e){}},120)},30);return}
  if(cfg.acao)cfg.acao(a,b,C,H)};
 const espera=async(f,ms)=>{const t=Date.now();while(Date.now()-t<ms){const v=f();if(v)return v;await tick(120)}return null};
 const botaoNovo=()=>q(`#app [data-${cfg.x}="new"]`)[0];
 const start=(r,ok)=>{ant=typeof SYS!=='undefined'?SYS:null;(async()=>{
  if(!(typeof SYS!=='undefined'&&SYS===cfg.id&&!cur()))openSys(cfg.id);
  if(!await espera(botaoNovo,20000)){T('Não deu para abrir '+cfg.titulo+'. Confira a internet e tente de novo.');return}
  if(cfg.load&&W[cfg.load])try{await W[cfg.load]()}catch(e){}
  let c=null;
  if(r&&r.c&&r.c.id){c=r.c;PK=c.__pk||{};delete c.__pk;if(!db.some(x=>x.id===c.id))db.unshift(c);save();semAnim(()=>{try{W[cfg.id+'Home']()}catch(e){}});
   const b=await espera(()=>q(`#app [data-${cfg.x}="open"][data-id="${c.id}"]`)[0],5000);if(b)semAnim(()=>b.click());c=await espera(()=>{const x=cur();return x&&x.id===c.id?x:null},5000)}
  else{PK={};const antes=new Set(db.map(x=>x.id));semAnim(()=>botaoNovo().click());
   // alguns sistemas mostram antes a tela de livros e regras: espera a pessoa terminar
   c=await espera(()=>{const x=cur();return x&&!antes.has(x.id)?x:null},600000)}
  if(!c){return}
  C=c;const i=db.indexOf(C);if(i>=0){db.splice(i,1);save()}
  aba('geral');await tick(30);
  if(!obs){const a=D.getElementById('app');if(a){obs=new MutationObserver(()=>{if(!ocup&&C&&S&&S.w===self&&P&&!P.hidden&&assin()!==marca)W.fcCfRender()});obs.observe(a,{childList:true,subtree:true})}}
  ok()})()};
 const sair=()=>{const c=C;C=null;try{if(c){const i=db.indexOf(c);if(i>=0){db.splice(i,1);save()}}}catch(e){}
  try{if(ant===cfg.id)W[cfg.id+'Home']();else if(ant&&has('openSys'))openSys(ant);else if(has('goHub'))goHub()}catch(e){}};
 const fim=()=>{const c=C;if(!c)return true;try{if(!db.includes(c))db.unshift(c);save()}catch(e){}C=null;aba('geral');try{scrollTo(0,0)}catch(e){}T('Ficha criada');return true};
 const self={titulo:cfg.titulo,passos,feito,corpo,depois,acao,start,sair,fim,ativar:()=>{},dados:()=>C?Object.assign(JSON.parse(JSON.stringify(C)),{__pk:PK}):null};
 return self}

// ---------- D&D 5e (regras de 2024 / SRD) ----------
const AT6={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
const conceito=(c,H,extra)=>`<div class="cfw-f">${H.ph({f:'nome'})}${H.ph({f:'jogador'})}${extra||''}</div>`+H.hint('<b>Dica:</b> pense numa frase que resume o personagem, como "uma anã ferreira que virou caçadora de monstros". Ela ajuda nas próximas escolhas.');
const DND_CD={bar:'Guerreiro feroz que entra em fúria para bater mais forte e aguentar mais dano.',brd:'Artista que inspira os aliados com música e palavras, e lança magias.',cle:'Servo de um deus: cura, protege e lança magias divinas.',dru:'Guardião da natureza que lança magias e pode tomar a forma de animais.',gue:'Mestre das armas e das armaduras, com mais ataques que qualquer um.',mon:'Lutador ágil que usa o próprio corpo e a energia interior em golpes rápidos.',pal:'Guerreiro sagrado com juramento, golpes divinos e cura pelas mãos.',pat:'Guardião dos ermos (o patrulheiro): caçador bom com arco e rastros, que também lança algumas magias.',lad:'Esperto e furtivo: ataca de surpresa e é o melhor em perícias.',fei:'Nasceu com magia no sangue e molda as próprias magias.',bru:'Fez um pacto com um ser poderoso, que dá magias e dons estranhos.',mag:'Estudioso da magia arcana, com o maior livro de magias do jogo.'};
const dndBg=(c,H)=>{try{return (H.data().bg||[]).find(b=>b.n===c.bg)||null}catch(e){return null}};
const dndPk=c=>Object.values(c.pk||{}).filter(x=>x&&x.p).length;
const dndPkN=(c,H)=>{const K=dndCls(c);const m=K&&/escolha (\d+)/i.exec(K.info['PROFICIÊNCIAS']||'');const b=dndBg(c,H);return (m?+m[1]:2)+(b?b.per.length:2)};
const dndCls=c=>{try{return DNDDBG.D.cls.find(k=>k.id===c.cls[0].id)||null}catch(e){return null}};
const linha=(t,re)=>{const l=String(t||'').split('\n').find(x=>re.test(x));return l?l.replace(re,'').trim():''};
const DND=MOD({id:'dnd',titulo:'D&D 5e',x:'zx',k:'zk',load:'dndLoad',dbg:'DNDDBG',
 depoisTxt:'Depois de criar, escolha o equipamento inicial e os talentos na própria ficha (abas Personagem e Classe).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu aventureiro?',d:'Comece pelo nome. A tendência é opcional e diz o jeito do personagem agir (bom, mau, leal, caótico...).',
  corpo:(c,H)=>conceito(c,H,H.ph({f:'tend'})),feito:c=>!!String(c.nome||'').trim()},
 {id:'cls',n:'Classe',antes:(c,v)=>{if(c.cls&&c.cls[0]&&c.cls[0].id!==v)Object.values(c.pk||{}).forEach(x=>{if(x)x.p=0})},t:'Escolha a classe',d:'A classe é a profissão de aventureiro: diz como você luta, quantos pontos de vida tem, quais salvaguardas e perícias treina e se lança magias.',falta:'a classe',
  corpo:(c,H)=>{const D=H.data();const L=D.cls.map(k=>({v:k.id,n:k.n,d:DND_CD[k.id]||'',k:'Dado de vida d'+k.dv+' · '+linha(k.info['TRAÇOS BÁSICOS'],/^Atributo Primário:/),m:[linha(k.info['PROFICIÊNCIAS'],/^Perícias:/)&&'Perícias: '+linha(k.info['PROFICIÊNCIAS'],/^Perícias:/),k.cast?'Lança magias':''].filter(Boolean)}));
   const K=H.PK.cls&&dndCls(c);return H.cards(L,{key:'cls.0.id',passo:'cls'})+(K?H.sec('O que '+K.n+' tem no 1º nível','cfrd')+H.ph({tab:'cls',box:new RegExp('^'+K.n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b')}):'')}},
 {id:'esp',n:'Espécie',t:'Escolha a espécie',d:'A espécie é o povo do personagem. Ela dá o tamanho, o deslocamento e traços especiais. Nas regras de 2024, os aumentos de atributo vêm do antecedente, não da espécie.',falta:'a espécie',
  corpo:(c,H)=>{const D=H.data();const L=D.rac.map(r=>({v:r.id,n:r.n,k:r.tam+' · deslocamento '+r.desl+' m'+(r.vis?' · visão no escuro '+r.vis+' m':''),d:(r.tr||[]).map(t=>t.n).join(', ')}));
   return H.cards(L,{key:'raca',passo:'esp'})+(H.PK.esp?H.sec('Traços e escolhas da espécie','cfrd')+H.ph({f:'lin'})+H.ph({f:'drac'})+H.ph({tab:'cls',box:/^Espécie/}):'')},
  feito:(c,H)=>{if(!H.PK.esp)return false;const r=(H.data().rac||[]).find(x=>x.id===c.raca);if(r&&r.ln&&!c.lin)return false;if(c.raca==='drac'&&!c.drac)return false;return true}},
 {id:'bg',n:'Antecedente',t:'Escolha o antecedente',d:'O antecedente é o que o personagem fazia antes de aventurar. Ele dá os aumentos de atributo (+2 e +1, ou +1 em três), um talento de origem, duas perícias e uma ferramenta.',falta:'o antecedente',
  corpo:(c,H)=>{const D=H.data();const L=D.bg.map(b=>({v:b.n,n:b.n,d:b.t,k:'Atributos: '+b.at.map(a=>AT6[a]).join(', '),m:['Talento: '+b.ft,'Perícias: '+b.per.join(', '),'Ferramenta: '+b.fer]})).concat([{v:'',n:'Outro (escreva)',d:'Um antecedente combinado com o mestre. Você escreve o nome e escolhe os aumentos.'}]);
   return H.cards(L,{key:'bg',passo:'bg'})+(H.PK.bg?H.sec('Aumentos de atributo do antecedente','cfrd')+H.ph({f:'bgx'})+H.ph({f:'bgm'})+H.ph({f:'bgb.',pre:1})+H.ph({tab:'cls',box:/^Antecedente/}):'')},
  feito:(c,H)=>{if(!H.PK.bg)return false;return c.bgm==='21'?!!(c.bgb[0]&&c.bgb[1]):(c.bg?true:!!(c.bgb[0]&&c.bgb[1]&&c.bgb[2]))}},
 {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Use os valores 15, 14, 13, 12, 10 e 8, um em cada atributo (ou role 4d6 e some os 3 maiores, se o mestre deixar). O bônus do antecedente já entra sozinho, e nenhum atributo passa de 20.',falta:'os atributos',
  corpo:(c,H)=>{const K=dndCls(c);const pr=K?linha(K.info['TRAÇOS BÁSICOS'],/^Atributo Primário:/):'';const v=Object.values(c.a).map(Number).sort((a,b)=>b-a).join(', ');
   return (pr?H.hint('Para <b>'+E(K.n)+'</b>, o atributo mais importante é <b>'+E(pr)+'</b>: ponha o 15 nele.'):'')+H.hint('Valores agora: <b>'+E(v)+'</b>. O conjunto padrão é 15, 14, 13, 12, 10 e 8.')+H.ph({box:/^Atributos/})},
  feito:c=>{if(c.semlim)return true;const v=Object.values(c.a).map(Number).sort((a,b)=>b-a);if(v.join(',')==='15,14,13,12,10,8')return true;
   // dados rolados (4d6): cada valor entre 3 e 18 e quase nenhum atributo deixado no 10 de fábrica
   return v.every(x=>x>=3&&x<=18)&&v.filter(x=>x===10).length<=1}},
 {id:'per',n:'Perícias',t:'Escolha as perícias',d:'Perícias são coisas em que o personagem é bom. Marque P (proficiente) nas que a classe deixa escolher e também nas duas do antecedente.',falta:'as perícias',
  corpo:(c,H)=>{const K=dndCls(c);const t=K?linha(K.info['PROFICIÊNCIAS'],/^Perícias:/):'';const b=dndBg(c,H);const p=dndPk(c),n=dndPkN(c,H);
   return (t?H.hint('<b>'+E(K.n)+':</b> '+E(t)+'.'):'')+(b?H.hint('<b>Antecedente '+E(b.n)+':</b> marque também '+E(b.per.join(' e '))+'.'):'')+H.hint('Perícias marcadas: <b>'+p+' de '+n+'</b>.'+(p>n?' Você marcou mais do que pode.':''),p>n)+H.ph({tab:'per',box:/^Perícias/})},
  feito:(c,H)=>dndPk(c)===dndPkN(c,H)},
 {id:'mag',n:'Magias',t:'Escolha as magias',d:'A sua classe lança magias. Escolha os truques e as magias de 1º círculo que o personagem conhece ou prepara. A ficha mostra quantas você pode ter.',opc:1,se:c=>{const K=dndCls(c);return !!(K&&K.cast)},
  corpo:(c,H)=>H.ph({tab:'mag',box:/^Magias/})},
 {id:'rev',n:'Revisão',t:'Tudo pronto?',d:'Confira o resumo. Você pode voltar a qualquer passo tocando nele na barra de cima. Ao criar, a ficha abre já preenchida.'}],
 resumo:(c,H)=>{const R=H.calc()||{},K=dndCls(c),D=H.data(),r=(D.rac||[]).find(x=>x.id===c.raca);
  return [['Personagem',c.nome||'Sem nome',[r&&r.n,K&&K.n+' '+(R.nv||1)].filter(Boolean).join(' · ')],['Vida e defesa',(R.pvMax||'—')+' PV · CA '+(R.ca!=null?R.ca:'—'),'Proficiência +'+(R.pb||2)],
   ['Atributos',Object.keys(AT6).map(a=>a.toUpperCase()+' '+(R.a?R.a[a]:c.a[a])).join(' · ')],['Antecedente',c.bg||c.bgx||'—'],['Perícias',Object.keys(c.pk||{}).filter(n=>c.pk[n]&&c.pk[n].p).join(', ')||'Nenhuma ainda']]}});
const reEsc=t=>String(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const REVP={id:'rev',n:'Revisão',t:'Tudo pronto?',d:'Confira o resumo. Você pode voltar a qualquer passo tocando nele na barra de cima. Ao criar, a ficha abre já preenchida.'};
const sinal=v=>(v>0?'+':'')+v;

// ---------- Império de Jade ----------
const IJA={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma',hon:'Honra'};
const ijCls=c=>{try{return IJDBG.D.cls.find(k=>k.id===c.cls[0].id)||null}catch(e){return null}};
const IJ=MOD({id:'ij',titulo:'Império de Jade',x:'jx',k:'jk',load:'ijLoad',dbg:'IJDBG',
 depoisTxt:'Depois de criar, escolha o equipamento e a armadura na ficha (abas Combate e Personagem).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu herói?',d:'Comece pelo nome e pela família ou clã. Em Tamu-ra, o nome da família diz muito sobre a honra de alguém.',
  corpo:(c,H)=>conceito(c,H,H.ph({f:'fam'})),feito:c=>!!String(c.nome||'').trim()},
 {id:'rac',n:'Raça',t:'Escolha a raça',d:'A raça muda as habilidades, a Honra inicial e dá talentos próprios. Humano e Mashin escolhem onde vão os +2.',falta:'a raça',
  corpo:(c,H)=>{const D=H.data();const L=D.rac.map(r=>({v:r.id,n:r.n,d:r.d,k:Object.keys(r.a||{}).length?Object.entries(r.a).map(([k,v])=>IJA[k]+' '+sinal(v)).join(', '):(r.esc?'+2 em '+r.esc+' habilidades à sua escolha':''),m:[(r.tr||[]).map(t=>t[0]).join(', '),r.hon?'Honra '+sinal(r.hon):''].filter(Boolean)}));
   return H.cards(L,{key:'raca',passo:'rac'})+(H.PK.rac?H.sec('O que a raça dá','cfrd')+H.ph({f:'rb.',pre:1})+H.ph({tab:'cls',box:/^Raça/}):'')},
  feito:(c,H)=>{if(!H.PK.rac)return false;const r=(H.data().rac||[]).find(x=>x.id===c.raca);return !(r&&r.esc&&(c.rb||[]).slice(0,r.esc).some(x=>!x))}},
 {id:'cls',n:'Classe',t:'Escolha a classe',d:'A classe diz como o herói luta, os pontos de vida e de magia, as perícias e quanta Honra ganha ou perde.',falta:'a classe',
  corpo:(c,H)=>{const D=H.data();const L=D.cls.map(k=>({v:k.id,n:k.n,d:k.d,k:'PV '+k.pv[0]+' + Con · PM '+k.pm[0]+(k.hon?' · Honra '+sinal(k.hon):''),m:[k.per+' perícias + Inteligência, entre: '+(k.sk||[]).join(', ')]}));const K=H.PK.cls&&ijCls(c);
   return H.cards(L,{key:'cls.0.id',passo:'cls'})+(K?H.sec('O que '+K.n+' tem no 1º nível','cfrd')+H.ph({tab:'cls',box:new RegExp('^'+reEsc(K.n)+'\\b')}):'')}},
 {id:'hab',n:'Habilidades',t:'Distribua as habilidades',d:'Você tem 24 pontos. Tudo começa em 10 (custa 0). Baixar para 8 devolve 2 pontos; 14 custa 4, 16 custa 8 e 18 custa 14. A Honra é a sétima habilidade e também entra na compra.',falta:'as habilidades',
  corpo:(c,H)=>{const R=H.calc()||{},K=ijCls(c);return H.hint('Pontos gastos: <b>'+(R.pts!=null?R.pts:0)+' de 24</b>.'+((R.pts||0)>24?' Passou do limite: tire alguns pontos.':''),(R.pts||0)>24)+(K&&/samurai|shugenja/.test(K.id)?H.hint('Os poderes de <b>'+E(K.n)+'</b> pedem <b>Honra 16 ou mais</b>.',1):'')+H.ph({box:/^Habilidades/})+H.ph({box:/^Honra/})},
  feito:(c,H)=>{const R=H.calc()||{};return (R.pts||0)===24||!!c.semlim}},
 {id:'per',n:'Perícias',t:'Escolha as perícias',d:'Marque T (treinado) nas perícias do personagem. O número vem da classe, mais o modificador de Inteligência, mais 2 se for humano.',falta:'as perícias',
  corpo:(c,H)=>{const R=H.calc()||{};return H.hint('Perícias treinadas: <b>'+(R.trN||0)+' de '+(R.trMax||0)+'</b>.'+((R.trN||0)>(R.trMax||0)?' Você marcou mais do que pode.':''),(R.trN||0)>(R.trMax||0))+H.ph({tab:'per',box:/^Perícias/})},
  feito:(c,H)=>{const R=H.calc()||{};return R.trMax>0&&R.trN===R.trMax}},
 {id:'tal',n:'Talentos e jutsus',t:'Talentos e jutsus',d:'Escolha os talentos do 1º nível. Shinkan e Shugenja aprendem jutsus básicos de Sabedoria iguais ao modificador; Wu-jen aprende 4 de Inteligência.',opc:1,
  corpo:(c,H)=>{const K=ijCls(c);return H.ph({tab:'tal',box:/^Seus talentos/})+(K&&/shinkan|shugenja|wujen/.test(K.id)?H.sec('Jutsus')+H.ph({tab:'jut',box:/^(Chacras|Seus jutsus)/}):'')}},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},K=ijCls(c),r=(H.data().rac||[]).find(x=>x.id===c.raca);
  return [['Personagem',c.nome||'Sem nome',[r&&r.n,K&&K.n+' '+(R.nv||1)].filter(Boolean).join(' · ')],['Vida e magia',(R.pvMax||'—')+' PV · '+(R.pmMax||0)+' PM','Classe de Armadura '+(R.ca!=null?R.ca:'—')],
   ['Habilidades',Object.keys(IJA).map(a=>a.slice(0,3).toUpperCase()+' '+(R.a?R.a[a]:c.a[a])).join(' · ')],['Família ou clã',c.fam||'—']]}});

// ---------- Runarcana ----------
const RNREG={'Águas de Sentina':'Cidade portuária de piratas, caçadores de monstros marinhos e negócios sujos.','Bandópolis':'A cidade escondida dos yordles, cheia de magia e travessura.','Demacia':'Reino nobre e militar que teme e proíbe a magia.','Freljord':'Terra gelada de tribos guerreiras e deuses antigos.','Ilhas das Sombras':'Ilhas tomadas pela Névoa Negra, onde os mortos não descansam.','Ionia':'Terra de magia espiritual, equilíbrio e artes marciais.','Ixtal':'Reino isolado na selva, de mestres da magia elemental.','Noxus':'Império que conquista pela força e valoriza quem sobe por mérito.','Nazumah':'Cidade-oásis no deserto, ponto de caravanas e mercenários.','Piltover':'Cidade do progresso, da ciência e da tecnologia hextec.','Shurima':'Antigo império do deserto, que voltou com o seu imperador ascendido.','Targon':'A montanha sagrada, onde mortais recebem o poder dos Aspectos.','Vazio':'O nada que devora o mundo; quem vem de lá é estranho e temido.','Zaun':'A cidade de baixo: química, poluição e inventores ousados.'};
const RNA={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
const RNCUS={8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
const rnPts=c=>{let t=0;for(const v of Object.values(c.a||{})){const k=RNCUS[+v];if(k==null)return -1;t+=k}return t};
const rnCls=c=>{try{return RNDBG.D.cls.find(k=>k.id===c.cls[0].id)||null}catch(e){return null}};
const RN=MOD({id:'rn',titulo:'Runarcana',x:'rnx',k:'rnk',load:'rnLoad',dbg:'RNDBG',
 depoisTxt:'Depois de criar, escolha o equipamento e as magias na ficha (abas Combate, Magias e Personagem).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu aventureiro?',d:'Comece pelo nome e pelo conceito: quem ele é e por que saiu de casa.',corpo:(c,H)=>conceito(c,H),feito:c=>!!String(c.nome||'').trim()},
 {id:'org',n:'Origem',t:'Escolha a origem',d:'A origem é o povo do personagem. Ela soma +2 em um atributo e +1 em outro, à sua escolha, e algumas pedem uma variação (estirpe, tribo, bando...).',falta:'a origem',
  corpo:(c,H)=>{const D=H.data();const L=D.org.map(o=>({v:o.id,n:o.n,k:o.her+' pontos de Herança',d:o.nt||'',m:[o.vt?o.vt+': '+o.vo.join(', '):'']}));
   return H.cards(L,{key:'org',passo:'org'})+(H.PK.org?H.sec('Escolhas da origem','cfrd')+H.ph({f:'orv'})+H.ph({f:'ob.',pre:1}):'')},
  feito:(c,H)=>{if(!H.PK.org)return false;const o=(H.data().org||[]).find(x=>x.id===c.org);return !(o&&o.vt&&!c.orv)&&!!(c.ob&&c.ob[0]&&c.ob[1])}},
 {id:'reg',n:'Região',t:'De onde você vem?',d:'A região é a terra natal do personagem em Runeterra. Ela dá pontos de Herança e idiomas, e muda como as pessoas o veem.',falta:'a região',
  corpo:(c,H)=>{const D=H.data();return H.cards(D.reg.map(r=>({v:r,n:r,d:RNREG[r]||''})),{key:'reg',passo:'reg'})}},
 {id:'cls',n:'Classe',t:'Escolha a classe',d:'A classe diz como você luta, o dado de vida, as salvaguardas e as perícias. A subclasse já é escolhida no 1º nível.',falta:'a classe e a subclasse',
  corpo:(c,H)=>{const D=H.data();const L=D.cls.map(k=>({v:k.id,n:k.n,k:'Dado de vida d'+k.dv+' · salvaguarda '+[...(k.sv||[])].map(a=>RNA[a]).join(', ')+(k.svc?' + '+k.svc.map(a=>RNA[a]).join(' ou '):''),d:(k.sub?k.sub[0]+': '+k.sub[1].map(x=>x[0]).join(', '):''),m:['Armaduras: '+k.arm,'Armas: '+k.wp,'Perícias: '+k.pk[0]+' entre '+k.pk[1].join(', ')]}));const K=H.PK.cls&&rnCls(c);
   return H.cards(L,{key:'cls.0.id',passo:'cls'})+(K?H.sec('Subclasse e 1º nível','cfrd')+H.ph({f:'cls.0.sub'})+H.ph({f:'svc'})+H.ph({tab:'cls',box:new RegExp('^'+reEsc(K.n)+'\\b')}):'')},
  feito:(c,H)=>{const K=rnCls(c);return !!H.PK.cls&&!!(c.cls[0]&&c.cls[0].sub)&&!(K&&K.svc&&!c.svc)}},
 {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Você tem 27 pontos. Cada atributo vai de 8 a 15 antes da origem (ou role 4d6 tirando o menor, se o mestre deixar). O bônus da origem entra sozinho.',falta:'os atributos',
  corpo:(c,H)=>{const g=rnPts(c);return H.hint(g<0?'Algum atributo passou de 15 (ou ficou abaixo de 8). Se você rolou os dados, ligue "Sem limites".':'Pontos gastos: <b>'+g+' de 27</b>.'+(g>27?' Passou do limite.':''),g<0||g>27)+H.ph({box:/^Atributos/})},
  feito:c=>!!c.semlim||rnPts(c)===27},
 {id:'per',n:'Passado e perícias',t:'Passado, perícias e Heranças',d:'Marque P (proficiente) nas perícias da classe e escreva o passado e as Heranças do personagem.',falta:'as perícias',
  corpo:(c,H)=>{const K=rnCls(c);return (K?H.hint('<b>'+E(K.n)+':</b> escolha '+K.pk[0]+' entre '+E(K.pk[1].join(', '))+'.'):'')+H.ph({f:'pas'})+H.ph({tab:'per',box:/^Perícias/})+H.ph({tab:'per',box:/^Proficiências/})},
  feito:c=>{const K=rnCls(c);const n=K?K.pk[0]:2;return Object.values(c.pk||{}).filter(x=>x&&x.p).length>=n}},
 {id:'run',n:'Natureza Rúnica',t:'Natureza Rúnica',d:'Escolha um Pulso Rúnico (a cor do seu poder) e uma Runa.',falta:'o Pulso e a Runa',
  corpo:(c,H)=>H.ph({tab:'run',box:/^(Natureza Rúnica|Runas)/}),feito:c=>!!c.pulso&&(c.runas||[]).some(r=>r&&r.n)},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},K=rnCls(c),o=(H.data().org||[]).find(x=>x.id===c.org);
  return [['Personagem',c.nome||'Sem nome',[o&&o.n,K&&K.n+' '+(R.nv||1),c.reg].filter(Boolean).join(' · ')],['Vida e defesa',(R.pvMax||'—')+' PV · CA '+(R.ca!=null?R.ca:'—')],['Atributos',Object.keys(RNA).map(a=>a.toUpperCase()+' '+(R.a?R.a[a]:c.a[a])).join(' · ')],['Subclasse',(c.cls[0]&&c.cls[0].sub)||'—']]}});

// ---------- Fabula Ultima ----------
const FUA={dex:'Destreza',ins:'Astúcia',mig:'Vigor',wlp:'Vontade'};
const fuPerf=c=>({'8,8,8,8':'Faz-tudo','10,8,8,6':'Mediano','10,10,6,6':'Especialista'})[Object.values(c.a||{}).map(Number).sort((a,b)=>b-a).join(',')]||'';
const fuNv=c=>(c.cls||[]).reduce((a,x)=>a+(+x.nv||0),0);
const FU=MOD({id:'fu',titulo:'Fabula Ultima',x:'ux',k:'uk',load:'fuLoad',dbg:'FUDBG',
 depoisTxt:'Depois de criar, escolha armas, armadura e itens na ficha (aba Combate).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu herói?',d:'Comece pelo nome e pelos pronomes do personagem.',corpo:(c,H)=>conceito(c,H,H.ph({f:'pron'})),feito:c=>!!String(c.nome||'').trim()},
 {id:'ide',n:'Identidade',t:'Identidade, Tema e Origem',d:'Três frases que contam quem é o herói. Identidade: o que ele é ("cavaleira caída em desgraça"). Tema: o sentimento que o move (Raiva, Esperança, Dever, Vingança...). Origem: de onde ele vem ("vila de pescadores do norte").',falta:'a identidade',
  corpo:(c,H)=>`<div class="cfw-f">${H.ph({f:'ident'})}${H.ph({f:'tema'})}${H.ph({f:'orig'})}</div>`,feito:c=>!!(c.ident&&c.tema&&c.orig)},
 {id:'cls',n:'Classes',t:'Escolha as classes',d:'O herói começa no nível 5, dividido em duas ou três classes (por exemplo, 3 em uma e 2 em outra). Toque nos cartões para escolher; depois ajuste os níveis abaixo.',falta:'as classes',
  corpo:(c,H)=>{const D=H.data();const L=D.cls.map(k=>({v:k.id,n:k.n,d:k.d,k:Object.entries(k.fb||{}).map(([a,b])=>({hp:'PV',mp:'PM',ip:'PI'}[a]||a)+' +'+b).join(' · '),m:[(k.sk||[]).map(x=>x.n).join(', ')]}));
   return H.cards(L,{key:'cls.0.id',passo:'cls',sels:(c.cls||[]).map(x=>x.id)})+(H.PK.cls?H.hint('Níveis somados: <b>'+fuNv(c)+' de 5</b>. '+((c.cls||[]).length<2?'Escolha pelo menos duas classes.':''),fuNv(c)!==5||(c.cls||[]).length<2)+H.ph({tab:'cls',box:/./}):'')},
  por:(c,v,H)=>{H.PK.fuP=[...new Set([...(H.PK.fuP||[]),v])];if((c.cls||[]).some(x=>x.id===v))return;const n=(c.cls||[]).length||1;const i=H.PK.cls?((H.PK.fuS||0)%n):0;H.por('cls.'+i+'.id',v,'cls');H.PK.fuS=i+1},
  feito:(c,H)=>{const P=H.PK.fuP||[];return !!H.PK.cls&&(c.cls||[]).length>=2&&fuNv(c)===5&&(c.cls||[]).every(x=>P.includes(x.id))}},
 {id:'hab',n:'Habilidades',t:'Habilidades de classe',d:'Cada nível de classe dá uma habilidade daquela classe. A soma dos níveis das habilidades tem de bater com o nível da classe, e cada habilidade tem um máximo.',
  corpo:(c,H)=>{const L=(c.cls||[]).map(x=>{const n=Object.values(x.sk||{}).reduce((a,b)=>a+(+b||0),0);const k=((H.data()||{}).cls||[]).find(z=>z.id===x.id);return (k?k.n:x.id)+': <b>'+n+' de '+x.nv+'</b>'});return H.hint('Níveis de habilidade: '+L.join(' · '))+H.ph({tab:'cls',box:/./})},
  feito:c=>(c.cls||[]).length>0&&(c.cls||[]).every(x=>Object.values(x.sk||{}).reduce((a,b)=>a+(+b||0),0)===+x.nv)},
 {id:'atr',n:'Atributos',t:'Escolha os atributos',d:'Os atributos são dados. Escolha um perfil: Faz-tudo (d8, d8, d8, d8), Mediano (d10, d8, d8, d6) ou Especialista (d10, d10, d6, d6). Depois toque no dado de cada atributo.',falta:'os atributos',
  corpo:(c,H)=>{H.PK.atr=1;const ok=fuPerf(c);return H.hint(ok?'Perfil: <b>'+ok+'</b>.':'Os dados ainda não batem com nenhum perfil. Ajuste até ficar d8, d8, d8, d8; ou d10, d8, d8, d6; ou d10, d10, d6, d6.',!ok)+H.ph({box:/^Atributos/})},feito:(c,H)=>!!H.PK.atr&&!!fuPerf(c)},
 {id:'laco',n:'Laços',t:'Laços (opcional)',d:'Laços são as relações do herói com outras pessoas, com 1 a 3 emoções cada (admiração, lealdade, afeto, inferioridade, desconfiança, ódio). Você pode ter até seis.',opc:1,
  corpo:(c,H)=>H.ph({tab:'laco',box:/^Laços/})},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},D=H.data();
  return [['Personagem',c.nome||'Sem nome',(c.cls||[]).map(x=>((D.cls||[]).find(k=>k.id===x.id)||{}).n+' '+x.nv).join(' · ')],['Vida, mente e inventário',(R.hpMax||'—')+' PV · '+(R.mpMax||'—')+' PM · '+(R.ipMax||'—')+' PI','Defesa '+(R.def||'—')+' · Defesa mágica '+(R.mdef||'—')],
   ['Atributos',Object.keys(FUA).map(a=>FUA[a]+' d'+c.a[a]).join(' · ')],['Identidade',c.ident||'—',[c.tema,c.orig].filter(Boolean).join(' · ')]]}});

// ---------- Feiticeiros & Maldições ----------
const fmFora=c=>Object.values(c.a||{}).some(v=>+v<8||+v>15);
const NUMS={um:1,uma:1,duas:2,dois:2,'três':3,quatro:4,cinco:5};
// quantas perícias a especialização treina, pelo texto dela (ex.: "Uma perícia de Ofício... e outras três perícias quaisquer")
const fmPerN=c=>{const x=(W.FMD.sp||{})[c.esp];if(!x)return 0;const m=/(Uma|Duas|Três)\s+perícias?[^.]*?\b(?:outras\s+)?(uma|duas|três|quatro|cinco)\s+(?:outras|perícias|quaisquer)/i.exec(x.tr);
 return m?NUMS[m[1].toLowerCase()]+NUMS[m[2].toLowerCase()]:0};
const FMA={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',pre:'Presença'};
const FM=MOD({id:'fm',titulo:'Feiticeiros & Maldições',x:'fx',k:'fk',dbg:'FMDBG',
 depoisTxt:'Depois de criar, escolha habilidades, talentos e itens na ficha (abas Habilidades e Registro).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu feiticeiro?',d:'Comece pelo nome. Pense também em como ele lida com as maldições: por dever, vingança, curiosidade...',corpo:(c,H)=>conceito(c,H),feito:c=>!!String(c.nome||'').trim()},
 {id:'ori',n:'Origem',t:'Escolha a origem',d:'A origem diz como o personagem ganhou a energia amaldiçoada. Ela dá bônus em atributos e habilidades próprias.',falta:'a origem',
  corpo:(c,H)=>{const L=(W.FMD.ori||[]).map(o=>({v:o.k,n:o.n,d:corta(o.d,240),m:[corta((o.c||[])[0]||'',160)]}));
   return H.cards(L,{key:'origem',passo:'ori'})+(H.PK.ori?H.sec('O que a origem dá','cfrd')+H.ph({f:'cla'})+(c.origem==='feto'?H.hint('Escreva abaixo a característica de anatomia do 1º nível (a lista está no livro).')+H.ph({f:'ana_t'}):'')+H.ph({box:/^Origem:/}):'')},
  antes:(c,v,H)=>{if(c.origem!==v)delete H.PK.esp},
  feito:(c,H)=>!!H.PK.ori&&!(c.origem==='her'&&!c.cla)&&!(c.origem==='feto'&&!(c.ana||[]).some(x=>String(x).trim()))},
 {id:'esp',n:'Especialização',t:'Escolha a especialização',d:'A especialização é o seu estilo de feiticeiro: diz os pontos de vida, a energia, os treinos e as habilidades base.',falta:'a especialização',
  corpo:(c,H)=>{const S=W.FMD.sp||{};const L=Object.keys(S).map(k=>{const x=S[k];let off=false,why='';if(c.origem==='rst'&&k!=='res'){off=true;why='A origem Restringido só pode ser Restringido.'}else if(c.origem!=='rst'&&k==='res'){off=true;why='Só a origem Restringido tem esta especialização.'}else if(c.origem==='sem'&&k==='et'){off=true;why='Sem Técnica não pode ser Especialista em Técnica.'}
    return {v:k,n:x.n,d:corta(x.d,220),k:'PV '+x.pv1+' + Con no 1º nível · Energia '+x.pe,m:[corta(x.tr,170)],off,why}});
   return H.cards(L,{key:'esp',passo:'esp'})+(H.PK.esp?H.sec('Habilidades base','cfrd')+H.ph({tab:'hab',box:/^Habilidades base/}):'')}},
 {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Compra de 17 pontos, de 8 a 15 (ou valores fixos, ou 4d6, se o mestre deixar). O bônus da origem vai no campo "Bônus" de cada atributo: a ficha não soma sozinha. Escolha também o atributo-chave e o da técnica.',falta:'os atributos',
  corpo:(c,H)=>{const R=H.calc()||{},fx=fmFora(c);return H.hint(fx?'Na compra de pontos, cada atributo fica entre 8 e 15 antes do bônus da origem. Se rolou os dados, ligue "Sem limites".':'Pontos gastos: <b>'+(R.buy||0)+' de 17</b>.'+((R.buy||0)>17?' Passou do limite.':''),fx||(R.buy||0)>17)+H.ph({box:/^Atributos/})+H.ph({box:/^Jujutsu/})},
  feito:(c,H)=>{const R=H.calc()||{};return !!c.semlim||(!fmFora(c)&&(R.buy||0)===17)}},
 {id:'per',n:'Perícias',t:'Perícias e testes de resistência',d:'Marque T (treinado) nos testes de resistência e nas perícias que a especialização dá.',falta:'as perícias',
  corpo:(c,H)=>{const x=(W.FMD.sp||{})[c.esp];return (x?H.hint('<b>'+E(x.n)+':</b> '+E(x.tr)):'')+H.ph({tab:'per',box:/^(Testes de resistência|Perícias)/})},
  feito:c=>{const n=fmPerN(c);return Object.values(c.pk||{}).filter(x=>x&&x.t).length>=(n||1)}},
 {id:'tec',n:'Técnica',t:'Técnica amaldiçoada',d:'Dê nome e descreva a técnica do personagem: o poder único que ele tem. Combine com o mestre o que ela faz.',se:c=>c.origem!=='sem'&&c.origem!=='rst',falta:'a técnica',
  corpo:(c,H)=>H.ph({tab:'tec',box:/^Técnica amaldiçoada/}),feito:c=>!!(c.tec&&c.tec.n)},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},o=(W.FMD.ori||[]).find(x=>x.k===c.origem),x=(W.FMD.sp||{})[c.esp];
  return [['Personagem',c.nome||'Sem nome',[o&&o.n,x&&x.n].filter(Boolean).join(' · ')],['Vida e energia',(R.pvMax||'—')+' PV · '+(R.peMax||'—')+' '+(R.peN||'PE'),'Defesa '+(R.def!=null?R.def:'—')],['Atributos',Object.keys(FMA).map(a=>a.slice(0,3).toUpperCase()+' '+(R.a?R.a[a]:c.a[a])).join(' · ')],['Técnica',(c.tec&&c.tec.n)||'—']]}});
// ---------- Clarissima Luceat ----------
const CLA={vit:'Vitalidade',ref:'Reflexo',int:'Inteligência',car:'Carisma',for:'Fortitude'};
const clD=()=>{try{return CLDBG.D}catch(e){return null}};
const CL=MOD({id:'cl',titulo:'Clarissima Luceat',x:'clx',k:'clk',dbg:'CLDBG',
 depoisTxt:'Depois de criar, escolha armas, armadura e itens na ficha (aba Itens).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu personagem?',d:'Comece pelo nome. Pense também no que ele fazia antes de a aventura começar.',corpo:(c,H)=>conceito(c,H),feito:c=>!!String(c.nome||'').trim()},
 {id:'ori',n:'Origem',t:'Escolha a origem',d:'A origem é a vida que o personagem levava antes. Cada uma dá um dom próprio.',falta:'a origem',
  corpo:(c,H)=>H.cards(clD().origens.map(o=>({v:o.n,n:o.n,k:o.h+': '+o.e,d:o.d})),{key:'origem',passo:'ori'}),
  por:(c,v)=>{const i=clD().origens.findIndex(o=>o.n===v);if(i>=0)CLDBG.pick('ori','ori',{i:String(i)})}},
 {id:'cls',n:'Classe',t:'Escolha a classe',d:'A classe diz o papel do personagem no grupo, a vida, a mana, a defesa e as habilidades. Os atributos-chave ganham +2 pontos de perícia.',falta:'a classe',
  corpo:(c,H)=>{const L=clD().classes.map(k=>({v:k.id,n:k.n,d:k.papel,k:'PV '+k.hp[0]+' · MP '+k.mp[0]+' · Atributos-chave: '+k.ch.map(a=>CLA[a]).join(' e '),m:[k.trn+': '+k.tr,(k.ini||[]).map(h=>h.n).join(', ')]}));
   return H.cards(L,{key:'cls',passo:'cls'})+(H.PK.cls&&c.cls?H.sec('O que a classe dá','cfrd')+H.ph({tab:'hab',box:/^(Traço|Habilidades iniciais)/}):'')},
  por:(c,v)=>CLDBG.pick('cls','cls',{id:v})},
 {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Os cinco atributos começam em 1 e você tem mais 3 pontos. Cada um vai de 0 a 5. Deixar um atributo em 0 é permitido, mas dá penalidade.',falta:'os atributos',
  corpo:(c,H)=>{const R=H.calc()||{};const K=(clD().classes||[]).find(k=>k.id===c.cls);return H.hint('Pontos para distribuir: <b>'+(R.atrLeft!=null?R.atrLeft:3)+'</b>.',R.atrLeft<0)+(K?H.hint('Para <b>'+E(K.n)+'</b>, os atributos-chave são <b>'+K.ch.map(a=>CLA[a]).join(' e ')+'</b>.'):'')+H.ph({box:/^Atributos/})},
  feito:(c,H)=>{const R=H.calc()||{};return R.atrLeft===0||!!c.semlim}},
 {id:'per',n:'Perícias',t:'Distribua as perícias',d:'Cada ponto de atributo dá 2 pontos de perícia, para usar só nas perícias daquele atributo. Os atributos-chave da classe dão +2.',falta:'as perícias',
  corpo:(c,H)=>{const R=H.calc()||{},P=R.pool||{},G=R.spent||{};return H.hint(Object.keys(CLA).map(a=>CLA[a]+': <b>'+(G[a]||0)+' de '+(P[a]||0)+'</b>').join(' · '))+H.ph({tab:'per',box:/./})},
  feito:(c,H)=>{const R=H.calc()||{},P=R.pool||{},G=R.spent||{};return Object.keys(P).length>0&&Object.keys(P).every(a=>(G[a]||0)>=P[a])}},
 {id:'mag',n:'Energia e magias',t:'Energia e magias',d:'A energia é a fonte de magia do personagem: Luz, Vida, Desejo ou Esperança. Só o Místico conjura no 1º nível: ele escolhe a energia e começa com 3 magias. As outras classes conjuram a partir do 3º, então este passo é opcional para elas.',
  falta:'a energia e as 3 magias',
  feito:(c,H)=>!H.PK.cls?false:c.cls!=='mistico'?true:!!c.escola&&(c.mg||[]).filter(m=>m.cat!=='r').length>=3,
  corpo:(c,H)=>H.hint((clD().escolas||[]).map(e=>'<b>'+E(e.n)+':</b> '+E(e.d)).join('<br>'))+H.ph({tab:'mag',box:/^(Energia|Magias)/})},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},K=(clD().classes||[]).find(k=>k.id===c.cls);
  return [['Personagem',c.nome||'Sem nome',[c.origem,K&&K.n].filter(Boolean).join(' · ')],['Vida e mana',(R.hp||'—')+' PV · '+(R.mp||'—')+' MP','Defesa '+(R.df||'—')],['Atributos',Object.keys(CLA).map(a=>CLA[a]+' '+c.atr[a]).join(' · ')]]}});

// ---------- Ordem Paranormal ----------
const OPA={agi:'Agilidade',for:'Força',int:'Intelecto',pre:'Presença',vig:'Vigor'};
const opD=()=>{try{return OPDBG.D}catch(e){return null}};
const opOn=x=>{try{return OPDBG.on(x)}catch(e){return true}};
const opSk=id=>{const s=(opD().sk||[]).find(x=>x.id===id);return s?s.n:id};
const OP=MOD({id:'op',titulo:'Ordem Paranormal',x:'ox',k:'ok',dbg:'OPDBG',
 depoisTxt:'Depois de criar, escolha equipamento e poderes na ficha (abas Itens e Poderes). A trilha só chega em NEX 10%.',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu agente?',d:'Comece pelo nome. Pense em como ele descobriu o paranormal e por que entrou na Ordem.',corpo:(c,H)=>conceito(c,H),feito:c=>!!String(c.nome||'').trim()},
 {id:'ori',n:'Origem',t:'Escolha a origem',d:'A origem é o que o agente fazia antes da Ordem. Ela treina duas perícias e dá um poder.',falta:'a origem',
  corpo:(c,H)=>H.cards(opD().origens.filter(opOn).map(o=>({v:o.n,n:o.n,k:o.skPairs?o.skPairs.map(g=>g.map(opSk).join(' e ')).join(' ou '):o.sk.length?o.sk.map(opSk).join(', '):'Duas perícias à escolha do mestre',d:o.p+': '+o.d})),{key:'origem',passo:'ori'}),
  por:(c,v)=>OPDBG.pick('ori','ori',{n:v})},
 {id:'cls',n:'Classe',t:'Escolha a classe',d:'A classe diz como o agente enfrenta o paranormal: na luta, no conhecimento ou nos rituais.',falta:'a classe',
  corpo:(c,H)=>{const L=opD().classes.filter(opOn).map(k=>({v:k.id,n:k.n,k:'PV '+k.pv[0]+' + Vigor · PE '+k.pe[0]+' + Presença · Sanidade '+k.san[0],d:k.stage?(k.nota||''):k.prof,m:[(k.hab||[]).filter(h=>h[0]===5).map(h=>h[1]+': '+h[2]).join(' ')]}));
   return H.cards(L,{key:'cls',passo:'cls'})},
  por:(c,v)=>OPDBG.pick('cls','cls',{id:v})},
 {id:'atr',n:'Atributos',t:'Distribua os atributos',d:'Todos começam em 1 e você tem 4 pontos (3 no Sobrevivente). No começo, o máximo é 3. Você pode baixar um único atributo para 0 e ganhar 1 ponto.',falta:'os atributos',
  corpo:(c,H)=>{const R=H.calc()||{};return H.hint('Pontos usados: <b>'+(R.ptUsed||0)+' de '+(R.ptTot||4)+'</b>.',(R.ptUsed||0)>(R.ptTot||4))+H.ph({box:/^Atributos/})},
  feito:(c,H)=>{const R=H.calc()||{};return (R.ptUsed||0)>=(R.ptTot||4)||!!c.semlim}},
 {id:'per',n:'Perícias',t:'Escolha as perícias',d:'As perícias da origem e da classe já vêm treinadas. Depois, treine as perícias livres: Combatente 1, Especialista 7, Ocultista 3 e Sobrevivente 1, mais o seu Intelecto. O Combatente também escolhe uma de cada par.',falta:'as perícias',
  corpo:(c,H)=>{const R=H.calc()||{};return H.hint('Perícias livres treinadas: <b>'+(R.skUsed||0)+' de '+(R.skFree||0)+'</b>.'+((R.skUsed||0)>(R.skFree||0)?' Você treinou mais do que pode.':''),(R.skUsed||0)>(R.skFree||0))+H.ph({tab:'per',box:/^Perícias/})+
   (c.cls==='esp'?H.sec('Perito')+H.hint('O Especialista escolhe <b>duas perícias treinadas</b> (menos Luta e Pontaria) para o Perito: <b>'+(c.per2||[]).length+' de 2</b>.')+H.ph({tab:'pod',css:'#app [data-ox="pop"][data-t="per"]',w:'.row'}):'')},
  feito:(c,H)=>{const R=H.calc()||{};return !!c.cls&&(R.skUsed||0)===(R.skFree||0)&&!(R.escSel||[]).some(x=>!x)&&(c.cls!=='esp'||(c.per2||[]).length>=2)}},
 {id:'rit',n:'Rituais',t:'Escolha os rituais',d:'O Ocultista começa com 3 rituais de 1º círculo. Toque em adicionar ritual para ver a lista com o que cada um faz.',se:c=>c.cls==='ocu',falta:'os rituais',
  corpo:(c,H)=>H.hint('Rituais escolhidos: <b>'+(c.rit||[]).length+' de 3</b>.')+H.ph({tab:'rit',box:/^Rituais/}),feito:c=>(c.rit||[]).length>=3},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},K=(opD().classes||[]).find(k=>k.id===c.cls),M=R.max||{};
  return [['Agente',c.nome||'Sem nome',[c.origem,K&&K.n].filter(Boolean).join(' · ')],['Vida, esforço e sanidade',(M.pv||'—')+' PV · '+(M.pe||'—')+' PE'+(R.semsan?'':' · '+(M.san||'—')+' SAN'),'Defesa '+(R.df||'—')],['Atributos',Object.keys(OPA).map(a=>OPA[a]+' '+c.at[a]).join(' · ')]]}});

// ---------- A Ruptura ----------
const RUA={for:'Força',int:'Inteligência',vig:'Vigor',men:'Mental',soc:'Social',vel:'Velocidade'};
const rupD=()=>{try{return RUPDBG.D}catch(e){return null}};
const rupSk=id=>{for(const g of rupD().sk||[])for(const s of g.s)if(s.id===id)return s.n;return id};
const RUP=MOD({id:'rup',titulo:'A Ruptura',x:'rx',k:'rk',dbg:'RUPDBG',
 depoisTxt:'Depois de criar, escolha itens, truques e rituais na ficha (abas Itens e Rituais).',
 passos:[
 {id:'con',n:'Conceito',t:'Quem é o seu personagem?',d:'Comece pelo nome. Pense em onde ele estava quando a Ruptura aconteceu.',corpo:(c,H)=>conceito(c,H),feito:c=>!!String(c.nome||'').trim()},
 {id:'mar',n:'Humano ou marcado',t:'Humano ou marcado pela Ruptura?',d:'Quem é completamente humano tem 3 pontos de atributo. Quem foi marcado pela Ruptura tem só 1 ponto e −1 em Social, mas ganha uma habilidade aleatória da Ruptura.',falta:'humano ou marcado',
  corpo:(c,H)=>H.cards([{v:'0',n:'Completamente humano',k:'3 pontos de atributo',d:'Nada mudou em você... por enquanto.'},{v:'1',n:'Marcado pela Ruptura',k:'1 ponto de atributo · −1 em Social',d:'A Ruptura deixou uma marca em você e uma habilidade estranha, sorteada.',off:c.origem==='Marcado pela Ruptura',why:'A origem Marcado pela Ruptura já faz isso.'}],{key:'mr',passo:'mar'}),
  por:(c,v)=>{if(String(c.mr?1:0)!==v){const b=[...document.querySelectorAll('[data-rx="mr"]')].find(fora);if(b)semAnim(()=>b.click());else c.mr=+v}}},
 {id:'ori',n:'Origem',t:'Escolha a origem',d:'A origem é quem o personagem era antes. Ela dá uma habilidade, perícias treinadas e itens.',falta:'a origem',
  corpo:(c,H)=>H.cards(rupD().origens.map(o=>({v:o.n,n:o.n,k:o.h+(o.c?' · '+o.c+' PE':''),d:corta(o.d,200),m:[o.h+': '+o.e,'Perícias: '+(o.p||[]).map(rupSk).join(', ')],off:!!c.mr&&o.n==='Marcado pela Ruptura',why:'Você já escolheu ser marcado no passo anterior.'})),{key:'origem',passo:'ori'}),
  por:(c,v)=>{const i=rupD().origens.findIndex(o=>o.n===v);if(i>=0)RUPDBG.pick('ori','ori',{i:String(i)})}},
 {id:'cls',n:'Classe',t:'Escolha a classe',d:'A classe diz a vida, a sanidade, o esforço, as perícias e as habilidades. A subclasse só é escolhida no nível 6.',falta:'a classe',
  corpo:(c,H)=>{const L=rupD().classes.map(k=>({v:k.id,n:k.n,k:'PV '+k.pv[0]+' · Sanidade '+k.san[0]+' · PE '+k.pe,d:k.prof,m:['Treinadas: '+(k.fx||[]).map(rupSk).join(', '),'Subclasses: '+(k.sub||[]).join(', ')]}));
   return H.cards(L,{key:'kl.0.id',passo:'cls'})+(H.PK.cls&&c.kl.length?H.sec('A sua classe','cfrd')+H.ph({box:/^Classes/}):'')},
  por:(c,v)=>RUPDBG.pick('cls','cls',{id:v},{ki:c.kl.length?0:-1}),feito:(c,H)=>!!H.PK.cls&&c.kl.length>0},
 {id:'atr',n:'Atributos',t:'Role os atributos',d:'Role 2d6 para cada atributo e fique com o maior dado. Depois, some os pontos extras onde quiser. Até o nível 5, um atributo vai até 9.',falta:'os atributos',
  corpo:(c,H)=>{const R=H.calc()||{};return H.hint('Pontos extras para distribuir: <b>'+(R.ptLeft!=null?R.ptLeft:0)+'</b>.')+H.ph({box:/^Atributos/})},
  feito:(c,H)=>{const R=H.calc()||{};return Object.values(c.rol||{}).every(v=>+v>0)&&(R.ptLeft||0)<=0}},
 {id:'per',n:'Perícias',t:'Escolha as perícias',d:'Escolha 3 perícias da lista da sua classe e 1 livre de outra classe. As da origem já vêm treinadas.',falta:'as perícias',
  corpo:(c,H)=>{const K=(rupD().classes||[]).find(k=>c.kl[0]&&k.id===c.kl[0].id);const n=K?(c.ps||[]).filter(x=>K.esc.includes(x)).length:0;
   return H.hint('Perícias da classe: <b>'+n+' de 3</b> · Perícia livre: <b>'+(c.pl?rupSk(c.pl):'nenhuma')+'</b>.')+H.ph({tab:'per',box:/^Perícias da classe/,vazio:H.hint('Escolha a classe primeiro.',1)})},
  feito:c=>{const K=(rupD().classes||[]).find(k=>c.kl[0]&&k.id===c.kl[0].id);return !!K&&(c.ps||[]).filter(x=>K.esc.includes(x)).length>=3&&!!c.pl}},
 REVP],
 resumo:(c,H)=>{const R=H.calc()||{},M=R.max||{},K=(rupD().classes||[]).find(k=>c.kl[0]&&k.id===c.kl[0].id);
  return [['Personagem',c.nome||'Sem nome',[c.origem,K&&K.n,c.mr?'Marcado':'Humano'].filter(Boolean).join(' · ')],['Vida e sanidade',(M.pv||'—')+' PV · '+(M.san||'—')+' SAN','Defesa '+(R.df||'—')],['Atributos',Object.keys(RUA).map(a=>RUA[a]+' '+((R.tot||{})[a]||0)).join(' · ')]]}});
//SISTEMAS_AQUI
const WZ={t20:T20,dnd:DND,ij:IJ,rn:RN,fu:FU,fm:FM,cl:CL,op:OP,rup:RUP};
W.fcCriadorWZ=WZ;

const abrir=()=>{if(S&&P){P.hidden=false;return}inicio()};abrir.real=1;
W.fcCriadorAbrir=abrir;
})();
