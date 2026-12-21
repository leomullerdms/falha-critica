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
const NOMES={t20:'Tormenta20',cl:'Clarissima Luceat',rup:'A Ruptura',fm:'Feiticeiros & Maldições',opr:'OP RPG',dnd:'D&D 5e',ij:'Império de Jade',rn:'Runarcana',fu:'Fabula Ultima',op:'Ordem Paranormal'};
// botão "+ Nova ficha" de cada sistema (para a Ficha do zero)
const NEWB='#nw,[data-clx="new"],[data-rx="new"],[data-ox="new"],[data-fx="new"],[data-yx="new"],[data-zx="new"],[data-jx="new"],[data-ux="new"],[data-rnx="new"]';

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
#cfm .cfm-sy{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:92px;padding:10px 12px;border-radius:12px;overflow:hidden;border:1px solid var(--fx-line,#363c45);background:#15181d center/cover no-repeat;color:#fff;text-align:left;cursor:pointer;font:inherit}
#cfm .cfm-sy::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.78))}
#cfm .cfm-sy>*{position:relative}
#cfm .cfm-sy b{font-size:15px;font-weight:800;text-shadow:0 1px 3px rgba(0,0,0,.7)}
#cfm .cfm-sy em{align-self:flex-start;margin-bottom:auto;font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.03em;padding:3px 8px;border-radius:999px;background:rgba(15,17,20,.82);color:#f2c49b;border:1px solid rgba(242,196,155,.4)}
#cfm .cfm-sy.sem{opacity:.62}
#cfm .cfm-sy:hover,#cfm .cfm-sy:focus-visible{border-color:var(--fx-em,#e0843f)}
#cfm .cfm-r{display:flex;gap:10px;margin-top:6px;flex-wrap:wrap}
#cfm .cfm-r button{flex:1;min-width:150px;height:46px;border-radius:12px;font:800 15px var(--fx-sans,system-ui,sans-serif);cursor:pointer;border:1px solid var(--fx-em,#e0843f);background:transparent;color:var(--fx-em,#e0843f)}
#cfm .cfm-r button.go{background:linear-gradient(180deg,#d97935,#b8612a);color:#fff4ea}
@media (max-width:420px){#cfm .cfm-c{padding:20px 16px 16px}#cfm .cfm-g{gap:8px}#cfm .cfm-sy{min-height:84px}}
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
#cfw .cfw-cd:hover,#cfw .cfw-cd:focus-visible{border-color:var(--red)}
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
#cfw .box button.btn:not([data-pgo]):not([data-ogo]):not([data-dvo]):not([data-add]):not([data-rm]){display:none}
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
function escolherSis(modo){const L=sistemas();
 mShow(`<button type="button" class="cfm-bk" data-cfm="ini">${IC.back} Voltar</button><h3 id="cfmt">${modo==='wiz'?'Assistência: qual sistema?':'Ficha do zero: qual sistema?'}</h3><p class="cfm-s">${modo==='wiz'?'Escolha o sistema do seu personagem.':'A ficha abre em branco no sistema que você escolher.'}</p>
 <div class="cfm-g">${L.map(s=>{const ok=modo!=='wiz'||!!WZ[s.id];return `<button type="button" class="cfm-sy${ok?'':' sem'}" data-cfm="${modo}:${s.id}" style="${s.img?`background-image:url('${E(s.img)}')`:''}"${ok?'':' aria-disabled="true"'}>${ok?'':'<em>Em breve</em>'}<b>${E(s.nome||NOMES[s.id])}</b></button>`}).join('')}</div>`)}
function mClick(e){if(e.target===M){mClose();return}const b=e.target.closest('[data-cfm]');if(!b)return;const a=b.dataset.cfm;
 if(a==='x'){mClose();return}
 if(a==='ini'){inicio();return}
 if(a==='zero'||a==='wiz'){escolherSis(a);return}
 if(a.startsWith('zero:')){mClose();fichaZero(a.slice(5));return}
 if(a.startsWith('wiz:')){const id=a.slice(4);if(!WZ[id]){T('O passo a passo de '+(NOMES[id]||'este sistema')+' chega em breve. Por enquanto, use a Ficha do zero.');return}pedirRascunho(id);return}
 if(a.startsWith('cont:')){mClose();wzStart(a.slice(5),true);return}
 if(a.startsWith('novo:')){mClose();wzStart(a.slice(5),false);return}}
D.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(M){mClose();return}});
function fichaZero(id){if(!has('openSys'))return;openSys(id);let k=0;const go=()=>{const b=D.querySelector('#app '+NEWB.split(',').join(',#app '));if(!b){if(++k<80)setTimeout(go,100);return}b.click()};setTimeout(go,250)}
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
 const b0=P.querySelector('.cfw-b'),y=b0?b0.scrollTop:0,ae=D.activeElement,aek=ae&&P.contains(ae)&&ae.dataset?ae.dataset.k:null;
 P.innerHTML=`<div class="cfw-top"><div class="cfw-h"><b>${E(S.w.titulo)}<small>Assistência para criar fichas</small></b><button type="button" class="cfw-x" data-cfw="x" aria-label="Fechar o passo a passo">${IC.x}</button></div>
 <div class="cfw-pg"><div class="cfw-pt"><span>Passo ${i+1} de ${L.length}: ${E(ps.n)}</span><span>${pc}% pronto</span></div><div class="cfw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}" aria-label="Progresso da ficha"><i style="width:${pc}%"></i></div></div>
 <div class="cfw-st" role="tablist">${L.map((p,k)=>`<button type="button" role="tab" data-cfw="go:${k}" class="${k===i?'on':''} ${S.w.feito(p.id)?'ok':''}" aria-selected="${k===i}"><i>${S.w.feito(p.id)&&k!==i?IC.ok:k+1}</i>${E(p.n)}</button>`).join('')}</div></div>
 <div class="cfw-b"><div class="cfw-in"><h2 class="cfw-t">${E(ps.t||ps.n)}</h2>${ps.d?`<p class="cfw-d">${ps.d}</p>`:''}${S.w.corpo(ps.id)}</div></div>
 <div class="cfw-ft"><div><button type="button" data-cfw="ant" ${i?'':'disabled'}>Voltar</button>${i<L.length-1?`<button type="button" class="go" data-cfw="prox">Próximo: ${E(L[i+1].n)}</button>`:`<button type="button" class="go" data-cfw="fim">Criar ficha</button>`}</div></div>`;
 try{S.w.depois&&S.w.depois(ps.id)}catch(e){}
 const b=P.querySelector('.cfw-b');if(b)b.scrollTop=topo?0:y;
 const on=P.querySelector('.cfw-st .on');if(on&&topo)try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}
 if(aek){const n=P.querySelector('[data-k="'+aek+'"]');if(n)try{n.focus({preventScroll:true})}catch(e){}}
 guardar()}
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
new MutationObserver(ms=>{if(!S||!P)return;for(const m of ms)for(const n of m.removedNodes)if(n.nodeType===1&&n.id&&/^(ogm|dvm|pgm|eqi|eqa|eqm|mgp|hbpk)$/.test(n.id)){W.fcCfRender();return}}).observe(D.body,{childList:true});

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
  Paladino:'Campeão sagrado de um deus, com golpes divinos e cura pelas mãos.'};
 const CK={Arcanista:['int','car'],'Bárbaro':['for','con'],Bardo:['car'],Bucaneiro:['des','car'],'Caçador':['des','sab'],Cavaleiro:['for','con'],'Clérigo':['sab'],Druida:['sab'],Guerreiro:['for','des'],Inventor:['int'],Ladino:['des','int'],Lutador:['for','con'],Nobre:['car'],Paladino:['for','car']};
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
const WZ={t20:T20};
W.fcCriadorWZ=WZ;

const abrir=()=>{if(S&&P){P.hidden=false;return}inicio()};abrir.real=1;
W.fcCriadorAbrir=abrir;
})();
