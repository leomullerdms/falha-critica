// ===== Ficha de personagem: resumo no alto e modelo único de todas as fichas =====
// Em todos os sistemas a ficha abre com o mesmo resumo: foto, nome, barras de vida e energia com botões, atributos (toque rola)
// e números de jogo (Defesa, Iniciativa...). No celular ele fica em cima das abas; no computador, numa coluna à esquerda.
// Cada sistema diz o que mostrar em window.<id>Hud(c) (index.html no Tormenta20, m/<id>.js nos outros):
//   at: [sigla, valor, valor base, nome, atributos do botão que rola]
//   rs: {l nome, k cor (pv pm pe san), v atual, m máximo, t temporários, dn(n)/up(n) = atributos do botão que tira/põe n, um: só um botão de cada lado}
//   st: [nome, valor, atributos do botão que rola]
// Os botões usam as mesmas ações da ficha, então regras, contas e nuvem continuam iguais. O visual das caixas está em ficha.css (html.fic-on).
(()=>{
const D=document,H=D.documentElement;
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const str=v=>typeof v==='string'?v.trim():(typeof v==='number'?String(v):'');
const NM={t20:'Tormenta20',dnd:'D&D 5e',op:'Ordem Paranormal',fm:'Feiticeiros & Maldições',cl:'Clarissima Luceat',rup:'A Ruptura',opr:'OP RPG',ij:'Império de Jade',fu:'Fabula Ultima',rn:'Runarcana',vm:'Vampiro: A Máscara',cs:'Sistema da comunidade'};
const sheet=()=>{const s=G('SYS');if(!s||!NM[s])return null;try{if(s==='t20')return G('cur')||null;const f=window[s+'Cur'];return typeof f==='function'?f()||null:null}catch(e){return null}};
const pick=(c,...k)=>{for(const x of k){const v=str(c[x]);if(v&&v!=='—')return v}return ''};
// ---------- quem é o personagem ----------
// os sistemas guardam alguns campos como código (ex.: "hum"); o nome que aparece vem da própria lista da ficha
const LC=new Map();// guarda o nome já visto de cada código, para as abas que não têm a lista na tela
const lab=v=>{if(!v)return '';try{for(const o of D.querySelectorAll('#app select option'))if(o.value===v&&o.textContent.trim()&&!/^—/.test(o.textContent.trim())){const t=o.textContent.trim();LC.set(v,t);return t}}catch(e){}return LC.get(v)||v};
const arr=a=>Array.isArray(a)?a.map(x=>typeof x==='string'?x:x&&str(x.n||x.c||x.id||x.k||'')).filter(Boolean):[];
const sm=(c,s)=>{try{const f=window[s+'Sum'];return f?f(JSON.parse(JSON.stringify(c))):null}catch(e){return null}};
const foto=c=>typeof c.foto==='string'&&/^(data:image\/|https:\/\/)/.test(c.foto)?c.foto:'';
function info(c,s){
 const o={nome:pick(c,'nome')||'Sem nome',foto:foto(c)};
 if(s==='cs'){let h=null;try{h=window.csHud&&csHud(c)}catch(e){}return Object.assign(o,{sub:h?h.sub:[]})}
 if(s==='vm'){const g=str(c.ger),m=sm(c,s)||{};return Object.assign(o,{sub:[str(m.r)||lab(pick(c,'cla')),g?(/^\d+$/.test(g)?g+'ª geração':g):'',lab(pick(c,'pred'))]})}
 let cl=pick(c,'classe','cls','esp');if(!cl)for(const k of ['cls','cl','classes']){const L=arr(c[k]);if(L.length){cl=L.map(lab).join(' / ');break}}
 let nv=str(c.nivel!=null?c.nivel:c.nv);if(Array.isArray(c.cls)&&c.cls.length>1){const t=c.cls.reduce((a,x)=>a+(+x.l||0),0);if(t)nv=String(t)}
 if(!nv)for(const k of ['cls','cl','classes'])if(Array.isArray(c[k])&&c[k].length){const t=c[k].reduce((a,x)=>a+(+(x&&(x.l||x.nv))||0),0);if(t){nv=String(t);break}}
 // na Ordem a classe é um código e c.nex é a posição na tabela (9 = NEX 45%): os textos vêm do resumo da própria ficha
 if(s==='op')try{const m=window.opSum(JSON.parse(JSON.stringify(c)));cl=m.k;nv=m.lvt}catch(e){}
 const rs=['cl','fu','ij','dnd','rn','rup','fm','opr'].includes(s)?sm(c,s)||{}:{};if(str(rs.k))cl=str(rs.k);if(['fu','ij','dnd','rn','fm','opr'].includes(s)&&rs.nv)nv=str(rs.nv);
 const rc=(['ij','dnd','rn','fm','opr'].includes(s)&&str(rs.r))||lab(pick(c,'raca','especie','org','ancestralidade','povo'));
 // uma classe só: o nível dela já aparece como nível do personagem
 if(!/\//.test(cl))cl=cl.replace(/\s+\d+$/,'');
 return Object.assign(o,{sub:[rc||(['op','cl','rup'].includes(s)?str((rs.r)||'')||lab(pick(c,'origem')):''),lab(cl),nv?(/^\d+$/.test(nv)?'Nível '+nv:nv):'']})}
const sysN=(s,c)=>s==='cs'?(window.csName?csName(c):NM.cs):s==='dnd'&&c.ed?NM[s]+' · 2014':NM[s];
// ---------- desenho ----------
const I=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const ED=I('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),CH=I('<path d="m6 15 6-6 6 6"/>'),L2=I('<path d="m17 6-6 6 6 6M10 6l-6 6 6 6"/>'),L1=I('<path d="m15 6-6 6 6 6"/>'),R1=I('<path d="m9 6 6 6-6 6"/>'),R2=I('<path d="m7 6 6 6-6 6M14 6l6 6-6 6"/>');
const barH=r=>`<div class="fic-r fic-r-${E(r.k)}"><div class="fic-r-l"><button type="button" class="fic-r-5" data-q="d5">${L2}</button><button type="button" data-q="d1">${L1}</button></div><div class="fic-r-b"><i></i><span>${E(r.l)}</span><b></b></div><div class="fic-r-r"><button type="button" data-q="u1">${R1}</button><button type="button" class="fic-r-5" data-q="u5">${R2}</button></div></div>`;
const atb=t=>{const x=D.createElement('template');x.innerHTML='<i '+t+'></i>';return [...x.content.firstChild.attributes].map(a=>[a.name,a.value])};
function bars(el,L,s){const k=L.map(r=>r.k+r.l+(r.um?1:0)).join('|');if(el.dataset.k!==k){el.dataset.k=k;el.innerHTML=L.map(barH).join('')}
 [...el.children].forEach((x,j)=>{const r=L[j],m=+r.m||0,v=+r.v||0;x.querySelector('i').style.width=(m?Math.max(0,Math.min(100,v/m*100)):0)+'%';
  x.querySelector('.fic-r-b b').innerHTML=`${v}<small>/${m}</small>${r.t?`<em title="Temporários">+${E(r.t)}</em>`:''}`;x.classList.toggle('low',m>0&&v<=m/4);x.classList.toggle('um',!!r.um);
  x.querySelectorAll('button').forEach(b=>{const q=b.dataset.q,up=q[0]==='u',n=+q[1];b.setAttribute('aria-label',(up?'Recuperar ':'Perder ')+n+' de '+r.l);b.title=(up?'+':'−')+n;
   atb((up?r.up:r.dn)(n)).forEach(([a,w])=>b.getAttribute(a)!==w&&b.setAttribute(a,w));b.disabled=up&&v>=m||!up&&v<=(r.mn||0)&&(r.k!=='pv'||s==='cs')})})}
const cell=(c,l,v,b,n,a)=>`<${a?'button type="button"':'div'} class="${c}${a?' fic-go':''}"${a?' '+a+` title="Rolar ${E(n||l)}"`:n?` title="${E(n)}"`:''}><small>${E(l)}</small><b>${E(v)}</b>${b!==''&&b!=null?`<i>${E(b)}</i>`:''}</${a?'button':'div'}>`;
const put=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h}};
function upd(){const s=G('SYS'),nav=D.getElementById('nav'),c=sheet();let h=D.getElementById('fxfhd');
 const on=!!(c&&nav&&!nav.hidden&&!nav.classList.contains('gmnav')&&!H.classList.contains('hubm')&&(s==='cs'||!H.classList.contains('fxapp')));
 if(H.classList.contains('fic-on')!==on){H.classList.toggle('fic-on',on);setTimeout(()=>{side();dispatchEvent(new Event('resize'))},0)}if(!on){if(h)h.remove();return}
 if(!h){h=D.createElement('section');h.id='fxfhd';h.setAttribute('aria-label','Resumo do personagem');h.innerHTML='<div class="fic-i"></div><div class="fic-rs"></div><div class="fic-at"></div><div class="fic-st"></div>'}
 if(h.nextElementSibling!==nav)nav.before(h);
 const t=D.getElementById('ttl');if(t&&t.dataset.sis!==sysN(s,c))t.dataset.sis=sysN(s,c);
 const i=info(c,s),sub=i.sub.filter(Boolean),cor=!!(window.fcCor&&fcCor.pode());
 put(h.children[0],`<label class="fic-p" title="Trocar a foto"><input type="file" accept="image/*" data-fcfin="${E(c.id)}" hidden>${i.foto?`<img src="${E(i.foto)}" alt="">`:`<span>${E(i.nome.charAt(0).toUpperCase())}</span>`}</label><div class="fic-t"><h2>${E(i.nome)}</h2><p>${E(sub.join(' · ')||(s==='cs'?sysN(s,c):'Escolha raça e classe na aba Geral'))}</p><div class="fic-b"><button type="button" data-fxe="ed">${ED}<span>Editar dados</span></button>${cor?`<button type="button" data-fcor="1" class="fic-cor">${fcCor.ico}<span>Cores</span></button>`:''}<button type="button" data-fxe="min" class="fic-min" aria-label="Mostrar menos ou mais do resumo">${CH}</button></div></div>`);
 let u=null;try{const f=window[s+'Hud'];u=f?f(c):null}catch(e){}
 if(u){bars(h.children[1],u.rs,s);h.children[2].dataset.n=u.at.length;put(h.children[2],u.at.map(x=>cell('fic-a',x[0],x[1],x[2],x[3],x[4])).join(''));h.children[3].dataset.n=u.st.length;put(h.children[3],u.st.map(x=>cell('fic-q',x[0],x[1],'','',x[2])).join(''))}
 h.classList.toggle('sem',!u);side()}
// ---------- computador: o resumo é uma coluna fixa ----------
function side(){const h=D.getElementById('fxfhd'),t=D.querySelector('.top');if(!h||!t)return;const y=H.classList.contains('pc')?Math.max(0,Math.round(t.getBoundingClientRect().bottom))+'px':'';if(h.style.top!==y){h.style.top=y;h.style.height=y?`calc(100vh - ${y})`:''}}
addEventListener('scroll',side,{passive:true});addEventListener('resize',()=>setTimeout(side,40));
// ---------- botões do resumo ----------
const MK='fx_fhres';try{if(localStorage.getItem(MK)==='1')H.classList.add('fic-res')}catch(e){}
const geral=()=>SYSN()==='cs'?D.querySelector('#nav button'):D.querySelector('#nav [data-tab="geral"],#nav [data-k="geral"],#nav [data-pcw="geral"]');
const SYSN=()=>G('SYS');
const NQ=['data-vk','data-k','data-fk','data-clk','data-ok','data-zk','data-jk','data-uk','data-rnk','data-yk','data-rk'].map(a=>'#app input['+a+'="nome"]').join(',')+',#app input[data-cf="nome"]';
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#fxfhd [data-fxe]');if(!b)return;
 if(b.dataset.fxe==='min'){const on=H.classList.toggle('fic-res');try{localStorage.setItem(MK,on?'1':'0')}catch(x){}return}
 const g=geral();if(g&&!g.classList.contains('on')&&g.offsetParent)g.click();
 let n=0;const go=()=>{const x=D.querySelector(NQ),bx=x&&x.closest('.box');if(!bx){if(n++<20)setTimeout(go,60);return}bx.scrollIntoView({block:'center',behavior:'smooth'});bx.classList.remove('fic-hi');void bx.offsetWidth;bx.classList.add('fic-hi')};setTimeout(go,g?260:0)});
// celular: quem já rolou para baixo do resumo e troca de aba continua nas abas, sem voltar para o topo da página
let hold=0;D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nav button');if(!b||H.classList.contains('pc'))return;const h=D.getElementById('fxfhd');if(h&&h.getBoundingClientRect().bottom<=1)hold=Date.now()},true);
addEventListener('scroll',()=>{if(!hold)return;if(Date.now()-hold>900){hold=0;return}const h=D.getElementById('fxfhd');if(h&&scrollY===0){hold=0;scrollTo(0,h.offsetTop+h.offsetHeight+2)}},{passive:true});
// ---------- textos de ajuda ----------
// explicação comprida vira uma linha com ▾ e abre ao toque (quem abre, fecha e lembra é o "fold" do index.html)
const curto=()=>{if(!sheet())return;D.querySelectorAll('#app :is(.mut,.ytip):not(.fold,.fcft)').forEach(e=>{if((e.textContent||'').trim().length>110&&!e.querySelector('button,a,input,select,textarea,div,p')&&!e.closest('button,label,details,.fxb,.fold'))e.classList.add('fold')})};
// ---------- quando atualizar ----------
let q=0;const soon=()=>{clearTimeout(q);q=setTimeout(upd,40)};
setInterval(upd,1500);['click','input','change'].forEach(k=>D.addEventListener(k,()=>setTimeout(soon,60)));
const st=()=>{upd();const ap=D.getElementById('app'),nv=D.getElementById('nav');
 // a classe entra na mesma hora em que a ficha é desenhada, para não aparecer o visual antigo num piscar
 if(ap)new MutationObserver(()=>{if(!!sheet()!==H.classList.contains('fic-on'))upd();soon()}).observe(ap,{childList:true});if(ap){curto();new MutationObserver(curto).observe(ap,{childList:true,subtree:true})}if(nv)new MutationObserver(soon).observe(nv,{attributes:true,attributeFilter:['hidden']})};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',st);else st();
// o criador de fichas (criador.js) chama antes de copiar as caixas; hoje a caixa do personagem já fica no lugar dela, na aba Geral
window.fxIdBack=()=>{};
})();
