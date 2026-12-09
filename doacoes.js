// ===== Falha Crítica · Doações (Pix) e TAG de apoiador =====
// Tela "Doações" (aberta pelo Perfil): QR code do Pix, código copia e cola e o aviso de que é só doação.
// TAG "Apoiador": dada à mão pelo dono do site. A lista de contas apoiadoras fica em xsys/config.apo
// (o mesmo documento que só o dono escreve e todos leem). Na própria tela de Doações o dono vê o painel
// "Apoiadores" para dar ou tirar a TAG pelo @nickname. Quem doou pede a TAG pelo formulário da tela,
// que chega em "Sugestões recebidas".
// TAG "Criador": só do dono do site. O uid do dono fica em xsys/config.own, gravado sozinho quando o dono
// entra com a conta dele (as regras do Firebase só deixam o dono, com e-mail verificado, escrever ali).
// Ninguém mais consegue gravar esse campo, então a TAG não dá para forjar.
(()=>{
const D=document,H=D.documentElement;
const G=n=>{try{return Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){return undefined}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=m=>{const t=G('toast');if(t)t(m)};
const PIX='00020126580014BR.GOV.BCB.PIX0136aa21ef0f-7220-40fc-8032-cea14147bb955204000053039865802BR5924LEONARDO MULLER DOMINGOS6009SAO PAULO6226052269kLmCzdQhiJRvDIF6ChYi6304A0DE';
const NOME='Leonardo Muller Domingos';
// imagem original do QR (Itaú), a mesma enviada pelo dono; se não carregar, mostra um QR gerado com o mesmo código
const IMG='img/pix-doacao.png';
const QR='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 57 57" shape-rendering="crispEdges"><rect width="57" height="57" fill="#fff"/><path fill="#000" d="M4 4h7v1h-7zM14 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM27 4h2v1h-2zM34 4h1v1h-1zM38 4h1v1h-1zM40 4h1v1h-1zM44 4h1v1h-1zM46 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM17 5h1v1h-1zM19 5h3v1h-3zM24 5h3v1h-3zM28 5h2v1h-2zM31 5h1v1h-1zM34 5h2v1h-2zM37 5h1v1h-1zM39 5h1v1h-1zM41 5h4v1h-4zM46 5h1v1h-1zM52 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h2v1h-2zM15 6h2v1h-2zM19 6h1v1h-1zM23 6h2v1h-2zM27 6h2v1h-2zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h2v1h-2zM39 6h1v1h-1zM43 6h2v1h-2zM46 6h1v1h-1zM48 6h3v1h-3zM52 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h2v1h-2zM23 7h1v1h-1zM28 7h3v1h-3zM35 7h2v1h-2zM40 7h1v1h-1zM43 7h1v1h-1zM46 7h1v1h-1zM48 7h3v1h-3zM52 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h4v1h-4zM17 8h4v1h-4zM25 8h7v1h-7zM35 8h3v1h-3zM40 8h1v1h-1zM46 8h1v1h-1zM48 8h3v1h-3zM52 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM23 9h1v1h-1zM25 9h2v1h-2zM30 9h3v1h-3zM36 9h1v1h-1zM38 9h3v1h-3zM42 9h1v1h-1zM46 9h1v1h-1zM52 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM38 10h1v1h-1zM40 10h1v1h-1zM42 10h1v1h-1zM44 10h1v1h-1zM46 10h7v1h-7zM12 11h1v1h-1zM14 11h1v1h-1zM16 11h6v1h-6zM25 11h2v1h-2zM30 11h1v1h-1zM32 11h2v1h-2zM35 11h4v1h-4zM40 11h1v1h-1zM42 11h1v1h-1zM4 12h1v1h-1zM6 12h5v1h-5zM14 12h1v1h-1zM16 12h2v1h-2zM19 12h1v1h-1zM21 12h3v1h-3zM25 12h7v1h-7zM33 12h2v1h-2zM36 12h1v1h-1zM41 12h3v1h-3zM46 12h5v1h-5zM6 13h1v1h-1zM8 13h2v1h-2zM11 13h1v1h-1zM13 13h2v1h-2zM16 13h2v1h-2zM24 13h2v1h-2zM27 13h2v1h-2zM33 13h1v1h-1zM36 13h5v1h-5zM43 13h1v1h-1zM46 13h2v1h-2zM49 13h2v1h-2zM52 13h1v1h-1zM4 14h2v1h-2zM8 14h3v1h-3zM14 14h1v1h-1zM16 14h2v1h-2zM19 14h2v1h-2zM22 14h2v1h-2zM28 14h1v1h-1zM30 14h2v1h-2zM33 14h2v1h-2zM37 14h2v1h-2zM40 14h2v1h-2zM45 14h2v1h-2zM48 14h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM15 15h2v1h-2zM22 15h1v1h-1zM24 15h4v1h-4zM29 15h3v1h-3zM37 15h4v1h-4zM42 15h3v1h-3zM46 15h1v1h-1zM48 15h1v1h-1zM50 15h3v1h-3zM5 16h2v1h-2zM8 16h1v1h-1zM10 16h1v1h-1zM14 16h1v1h-1zM16 16h2v1h-2zM25 16h4v1h-4zM30 16h3v1h-3zM35 16h1v1h-1zM37 16h1v1h-1zM39 16h2v1h-2zM46 16h1v1h-1zM48 16h1v1h-1zM52 16h1v1h-1zM9 17h1v1h-1zM12 17h1v1h-1zM14 17h2v1h-2zM18 17h1v1h-1zM20 17h1v1h-1zM22 17h3v1h-3zM26 17h1v1h-1zM28 17h3v1h-3zM33 17h1v1h-1zM37 17h1v1h-1zM39 17h1v1h-1zM41 17h1v1h-1zM43 17h3v1h-3zM48 17h2v1h-2zM52 17h1v1h-1zM8 18h1v1h-1zM10 18h2v1h-2zM13 18h1v1h-1zM15 18h2v1h-2zM18 18h3v1h-3zM24 18h3v1h-3zM28 18h1v1h-1zM31 18h1v1h-1zM33 18h3v1h-3zM37 18h1v1h-1zM41 18h1v1h-1zM43 18h2v1h-2zM48 18h1v1h-1zM52 18h1v1h-1zM5 19h2v1h-2zM13 19h1v1h-1zM16 19h3v1h-3zM20 19h2v1h-2zM23 19h2v1h-2zM26 19h3v1h-3zM31 19h1v1h-1zM33 19h1v1h-1zM35 19h1v1h-1zM37 19h1v1h-1zM40 19h3v1h-3zM46 19h1v1h-1zM49 19h2v1h-2zM52 19h1v1h-1zM4 20h2v1h-2zM8 20h5v1h-5zM14 20h1v1h-1zM16 20h1v1h-1zM18 20h1v1h-1zM21 20h1v1h-1zM24 20h2v1h-2zM27 20h1v1h-1zM29 20h1v1h-1zM32 20h1v1h-1zM37 20h1v1h-1zM39 20h1v1h-1zM41 20h1v1h-1zM43 20h8v1h-8zM52 20h1v1h-1zM4 21h4v1h-4zM11 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM17 21h3v1h-3zM21 21h6v1h-6zM28 21h1v1h-1zM30 21h4v1h-4zM35 21h1v1h-1zM38 21h1v1h-1zM40 21h1v1h-1zM42 21h1v1h-1zM47 21h1v1h-1zM49 21h1v1h-1zM6 22h2v1h-2zM10 22h1v1h-1zM13 22h1v1h-1zM15 22h1v1h-1zM17 22h3v1h-3zM21 22h3v1h-3zM28 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM42 22h1v1h-1zM46 22h1v1h-1zM48 22h2v1h-2zM7 23h1v1h-1zM9 23h1v1h-1zM11 23h2v1h-2zM14 23h1v1h-1zM17 23h3v1h-3zM22 23h6v1h-6zM29 23h2v1h-2zM32 23h1v1h-1zM34 23h2v1h-2zM38 23h1v1h-1zM40 23h2v1h-2zM43 23h1v1h-1zM45 23h1v1h-1zM49 23h1v1h-1zM51 23h2v1h-2zM5 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM14 24h1v1h-1zM16 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM28 24h1v1h-1zM30 24h2v1h-2zM33 24h2v1h-2zM38 24h1v1h-1zM41 24h1v1h-1zM43 24h1v1h-1zM45 24h2v1h-2zM49 24h1v1h-1zM51 24h2v1h-2zM4 25h2v1h-2zM7 25h3v1h-3zM11 25h3v1h-3zM17 25h3v1h-3zM21 25h1v1h-1zM23 25h2v1h-2zM27 25h1v1h-1zM29 25h3v1h-3zM34 25h2v1h-2zM41 25h1v1h-1zM44 25h1v1h-1zM47 25h3v1h-3zM51 25h1v1h-1zM5 26h1v1h-1zM7 26h6v1h-6zM17 26h4v1h-4zM25 26h6v1h-6zM33 26h2v1h-2zM36 26h1v1h-1zM38 26h1v1h-1zM41 26h8v1h-8zM50 26h3v1h-3zM5 27h1v1h-1zM8 27h1v1h-1zM12 27h1v1h-1zM16 27h2v1h-2zM21 27h1v1h-1zM23 27h2v1h-2zM26 27h1v1h-1zM30 27h3v1h-3zM37 27h1v1h-1zM42 27h3v1h-3zM48 27h2v1h-2zM4 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h2v1h-2zM15 28h1v1h-1zM18 28h5v1h-5zM25 28h2v1h-2zM28 28h1v1h-1zM30 28h5v1h-5zM36 28h1v1h-1zM41 28h4v1h-4zM46 28h1v1h-1zM48 28h1v1h-1zM50 28h1v1h-1zM52 28h1v1h-1zM5 29h1v1h-1zM8 29h1v1h-1zM12 29h2v1h-2zM17 29h1v1h-1zM21 29h1v1h-1zM24 29h3v1h-3zM30 29h3v1h-3zM37 29h4v1h-4zM43 29h2v1h-2zM48 29h1v1h-1zM50 29h1v1h-1zM4 30h9v1h-9zM15 30h1v1h-1zM17 30h3v1h-3zM21 30h3v1h-3zM25 30h6v1h-6zM33 30h2v1h-2zM38 30h1v1h-1zM42 30h1v1h-1zM44 30h5v1h-5zM4 31h1v1h-1zM8 31h1v1h-1zM14 31h1v1h-1zM16 31h1v1h-1zM18 31h2v1h-2zM28 31h1v1h-1zM33 31h1v1h-1zM39 31h7v1h-7zM51 31h2v1h-2zM4 32h2v1h-2zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM16 32h1v1h-1zM18 32h1v1h-1zM21 32h3v1h-3zM25 32h2v1h-2zM28 32h1v1h-1zM30 32h3v1h-3zM34 32h1v1h-1zM37 32h1v1h-1zM39 32h1v1h-1zM41 32h2v1h-2zM46 32h2v1h-2zM49 32h1v1h-1zM7 33h1v1h-1zM11 33h3v1h-3zM15 33h1v1h-1zM18 33h3v1h-3zM25 33h3v1h-3zM29 33h2v1h-2zM34 33h1v1h-1zM38 33h2v1h-2zM42 33h2v1h-2zM45 33h4v1h-4zM52 33h1v1h-1zM6 34h2v1h-2zM10 34h1v1h-1zM12 34h2v1h-2zM17 34h1v1h-1zM20 34h1v1h-1zM23 34h1v1h-1zM31 34h3v1h-3zM37 34h1v1h-1zM39 34h1v1h-1zM46 34h2v1h-2zM52 34h1v1h-1zM4 35h1v1h-1zM7 35h3v1h-3zM11 35h1v1h-1zM16 35h1v1h-1zM25 35h3v1h-3zM29 35h2v1h-2zM34 35h2v1h-2zM37 35h1v1h-1zM39 35h2v1h-2zM43 35h2v1h-2zM48 35h2v1h-2zM52 35h1v1h-1zM4 36h2v1h-2zM7 36h5v1h-5zM14 36h1v1h-1zM17 36h3v1h-3zM22 36h1v1h-1zM25 36h1v1h-1zM27 36h2v1h-2zM31 36h1v1h-1zM33 36h2v1h-2zM39 36h1v1h-1zM41 36h1v1h-1zM44 36h1v1h-1zM48 36h3v1h-3zM52 36h1v1h-1zM4 37h2v1h-2zM8 37h1v1h-1zM11 37h4v1h-4zM16 37h1v1h-1zM18 37h1v1h-1zM22 37h1v1h-1zM25 37h6v1h-6zM34 37h2v1h-2zM37 37h1v1h-1zM40 37h2v1h-2zM43 37h1v1h-1zM45 37h2v1h-2zM48 37h1v1h-1zM52 37h1v1h-1zM7 38h1v1h-1zM9 38h2v1h-2zM15 38h1v1h-1zM18 38h1v1h-1zM21 38h3v1h-3zM25 38h1v1h-1zM30 38h2v1h-2zM33 38h2v1h-2zM37 38h1v1h-1zM39 38h2v1h-2zM42 38h1v1h-1zM44 38h1v1h-1zM46 38h2v1h-2zM49 38h1v1h-1zM51 38h2v1h-2zM6 39h1v1h-1zM13 39h6v1h-6zM20 39h1v1h-1zM22 39h2v1h-2zM26 39h1v1h-1zM28 39h2v1h-2zM31 39h1v1h-1zM34 39h5v1h-5zM40 39h2v1h-2zM43 39h1v1h-1zM46 39h1v1h-1zM48 39h2v1h-2zM51 39h2v1h-2zM4 40h2v1h-2zM7 40h1v1h-1zM10 40h2v1h-2zM19 40h1v1h-1zM21 40h5v1h-5zM27 40h3v1h-3zM31 40h3v1h-3zM36 40h1v1h-1zM38 40h1v1h-1zM41 40h2v1h-2zM44 40h1v1h-1zM46 40h1v1h-1zM48 40h2v1h-2zM52 40h1v1h-1zM6 41h3v1h-3zM12 41h1v1h-1zM14 41h3v1h-3zM19 41h1v1h-1zM24 41h1v1h-1zM26 41h1v1h-1zM28 41h1v1h-1zM30 41h1v1h-1zM32 41h1v1h-1zM34 41h1v1h-1zM39 41h1v1h-1zM43 41h1v1h-1zM45 41h3v1h-3zM49 41h1v1h-1zM5 42h1v1h-1zM9 42h2v1h-2zM12 42h2v1h-2zM19 42h1v1h-1zM25 42h1v1h-1zM27 42h2v1h-2zM31 42h2v1h-2zM34 42h1v1h-1zM36 42h3v1h-3zM42 42h1v1h-1zM47 42h1v1h-1zM50 42h2v1h-2zM5 43h3v1h-3zM12 43h2v1h-2zM17 43h2v1h-2zM20 43h2v1h-2zM26 43h1v1h-1zM28 43h1v1h-1zM31 43h1v1h-1zM35 43h1v1h-1zM37 43h2v1h-2zM40 43h1v1h-1zM42 43h2v1h-2zM45 43h2v1h-2zM48 43h2v1h-2zM51 43h1v1h-1zM4 44h3v1h-3zM10 44h2v1h-2zM15 44h2v1h-2zM19 44h1v1h-1zM23 44h1v1h-1zM26 44h6v1h-6zM34 44h1v1h-1zM38 44h1v1h-1zM41 44h8v1h-8zM51 44h1v1h-1zM12 45h3v1h-3zM16 45h1v1h-1zM18 45h1v1h-1zM21 45h1v1h-1zM24 45h1v1h-1zM26 45h1v1h-1zM30 45h2v1h-2zM34 45h4v1h-4zM39 45h2v1h-2zM43 45h2v1h-2zM48 45h1v1h-1zM50 45h1v1h-1zM4 46h7v1h-7zM15 46h4v1h-4zM20 46h2v1h-2zM23 46h1v1h-1zM25 46h2v1h-2zM28 46h1v1h-1zM30 46h2v1h-2zM34 46h1v1h-1zM43 46h2v1h-2zM46 46h1v1h-1zM48 46h2v1h-2zM51 46h2v1h-2zM4 47h1v1h-1zM10 47h1v1h-1zM12 47h1v1h-1zM14 47h3v1h-3zM19 47h1v1h-1zM21 47h2v1h-2zM26 47h1v1h-1zM30 47h2v1h-2zM33 47h1v1h-1zM36 47h1v1h-1zM38 47h1v1h-1zM41 47h1v1h-1zM43 47h2v1h-2zM48 47h2v1h-2zM51 47h2v1h-2zM4 48h1v1h-1zM6 48h3v1h-3zM10 48h1v1h-1zM12 48h2v1h-2zM17 48h2v1h-2zM25 48h7v1h-7zM35 48h1v1h-1zM38 48h1v1h-1zM43 48h6v1h-6zM50 48h1v1h-1zM52 48h1v1h-1zM4 49h1v1h-1zM6 49h3v1h-3zM10 49h1v1h-1zM12 49h7v1h-7zM21 49h1v1h-1zM23 49h4v1h-4zM28 49h1v1h-1zM32 49h1v1h-1zM34 49h2v1h-2zM40 49h1v1h-1zM49 49h4v1h-4zM4 50h1v1h-1zM6 50h3v1h-3zM10 50h1v1h-1zM12 50h1v1h-1zM14 50h1v1h-1zM16 50h1v1h-1zM18 50h1v1h-1zM20 50h2v1h-2zM24 50h2v1h-2zM29 50h1v1h-1zM31 50h2v1h-2zM34 50h1v1h-1zM36 50h3v1h-3zM41 50h1v1h-1zM43 50h1v1h-1zM45 50h1v1h-1zM47 50h1v1h-1zM52 50h1v1h-1zM4 51h1v1h-1zM10 51h1v1h-1zM13 51h3v1h-3zM17 51h1v1h-1zM21 51h1v1h-1zM23 51h2v1h-2zM27 51h2v1h-2zM31 51h1v1h-1zM33 51h1v1h-1zM41 51h1v1h-1zM45 51h1v1h-1zM4 52h7v1h-7zM12 52h1v1h-1zM14 52h2v1h-2zM19 52h1v1h-1zM23 52h4v1h-4zM28 52h2v1h-2zM32 52h1v1h-1zM35 52h3v1h-3zM41 52h1v1h-1zM45 52h1v1h-1zM49 52h1v1h-1zM52 52h1v1h-1z"/></svg>';
const IC={
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.4-9.2-9.4C1.7 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.5 3.3 4.4 6.6-1.7 5-9.2 9.4-9.2 9.4z"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>'};

// ---------- lista de apoiadores (uids) ----------
const LK='fc_apoio';
let APO=(()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')||[]}catch(e){return []}})();
const isApo=uid=>!!uid&&APO.includes(uid);
const OK='fc_own',DONO='leonardomullerdomingos16@gmail.com';
let OWN=(()=>{try{return localStorage.getItem(OK)||''}catch(e){return ''}})();
const isOwn=uid=>!!uid&&uid===OWN;
const TAG_OWN=['own','★ Criador','Criador do Falha Crítica'];
const C=()=>window.FCCOMM||null;
const me=()=>{try{return C()&&C().user()}catch(e){return null}};
const isAdm=()=>{try{return !!(C()&&C().adm())}catch(e){return false}};
async function api(){const c=C();if(!c||!c.on())throw new Error('local');return c.api()}
let got=0;
async function loadApo(force){if(got&&!force&&Date.now()-got<10*60e3)return APO;
 try{const a=await api();if(!a.xcfg)return APO;const c=await a.xcfg();APO=Array.isArray(c&&c.apo)?c.apo.filter(x=>typeof x==='string'):[];got=Date.now();
  OWN=c&&typeof c.own==='string'?c.own:'';
  // o dono entrou: grava o uid dele em xsys/config.own (só o dono tem permissão; para os outros nem tenta)
  const u=me();if(u&&u.uid&&String(u.email||'').toLowerCase()===DONO&&OWN!==u.uid&&a.xsetCfg){try{await a.xsetCfg({own:u.uid});OWN=u.uid}catch(e){}}
  try{localStorage.setItem(LK,JSON.stringify(APO));localStorage.setItem(OK,OWN)}catch(e){}}catch(e){}return APO}
// amOwner: a conta logada neste aparelho é a do dono (usado só na demonstração do chat)
window.fcApoio={is:isApo,own:isOwn,amOwner:()=>{const u=me();return !!(u&&isOwn(u.uid))},list:()=>APO.slice(),ownId:()=>OWN,load:loadApo};

// ---------- TAG no perfil (badges do FCP) ----------
let pubUid=null;
function patchFCP(){const F=window.FCP;if(!F||F._apo)return !!F;F._apo=1;
 const b0=F.badges,p0=F.pubH;
 F.badges=function(p,posts){const B=b0.apply(this,arguments)||[];
  const uid=pubUid!=null?pubUid:(me()&&me().uid);
  if(isApo(uid)&&!B.some(x=>x[0]==='apo'))B.unshift(['apo','♥ Apoiador','Apoia o Falha Crítica com doações']);
  // dono: TAG Criador em primeiro (e sem repetir o selo "Criador" da Comunidade)
  if(isOwn(uid)&&!B.some(x=>x[0]==='own')){const i=B.findIndex(x=>x[0]==='cri');if(i>=0)B.splice(i,1);B.unshift(TAG_OWN)}return B};
 F.pubH=function(uid){pubUid=uid||'';try{return p0.apply(this,arguments)}finally{pubUid=null}};
 return true}

// ---------- tela ----------
const ST={sent:false,busy:false,adm:{st:'',err:''}};
const sysEntry={id:'doa',nome:'Doações',sigla:'DOA',menu:1,nc:1,ic:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27s-10-5.9-12.3-12.5C2.3 10.1 5 5.8 9.6 5.8c2.6 0 4.8 1.4 6.4 3.7 1.6-2.3 3.8-3.7 6.4-3.7 4.6 0 7.3 4.3 5.9 8.7C26 21.1 16 27 16 27z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',sub:'Apoie o site com um Pix',conta:()=>0,abrir:()=>home()};
function addSys(){const S=G('SYSTEMS');if(!S||!Array.isArray(S))return false;if(!S.some(x=>x.id==='doa'))S.push(sysEntry);return true}
const open=()=>{addSys();const o=G('openSys');if(o)o('doa')};
window.doaOpen=open;

function home(){ST.sent=false;render();if(C()&&C().on())loadApo(true).then(()=>{if(G('SYS')==='doa')paintAdm()})}
function render(){if(G('SYS')!=='doa')return;H.classList.remove('cl','rup','op','fm','opr','dnd','hubm');
 const T=D.getElementById('ttl');if(T)T.textContent='Doações';const bk=D.getElementById('bk');if(bk){bk.hidden=false;bk.setAttribute('aria-label','Voltar ao perfil')}
 const nav=D.getElementById('nav');if(nav)nav.hidden=true;
 const u=me(),ap=u&&isApo(u.uid);
 D.getElementById('app').innerHTML=`<div class="hbw doa">
 <section class="doa-hero"><i aria-hidden="true">${IC.heart}</i><div><h2>Apoie o Falha Crítica</h2>
  <p>O Falha Crítica é gratuito e feito nas horas vagas. Se ele ajuda a sua mesa e você quiser dar uma força, qualquer valor ajuda a manter o site no ar e a trazer novidades.</p></div></section>
 <section class="doa-av" role="note" aria-labelledby="doa-avt"><b id="doa-avt">${IC.info}Antes de doar, leia</b>
  <p>Esta é uma <strong>doação voluntária</strong>, não uma compra. Doar <strong>não libera</strong> sistemas, fichas, recursos ou qualquer vantagem no site: tudo continua igual para todo mundo, doando ou não.</p>
  <p>O único agradecimento é a <span class="fcpb fcpb-apo">♥ Apoiador</span> no seu perfil da Comunidade. Doe só se quiser e só o que couber no seu bolso.</p>
  <p class="doa-min"><strong>A TAG de apoiador só vale para doações a partir de R$ 1,00 (um real).</strong></p></section>
 ${ap?`<div class="doa-ok">${IC.ok}<span><b>Você já é apoiador.</b> Obrigado de verdade! A TAG já aparece no seu perfil.</span></div>`:''}
 <section class="doa-card"><h3>Pix com QR code</h3>
  <div class="doa-qr"><img src="${IMG}" alt="QR code do Pix do Itaú para doação a ${E(NOME)}" width="1217" height="1217" decoding="async" onerror="this.parentNode.classList.add('fb');this.remove()"><div class="doa-qrfb" role="img" aria-label="QR code do Pix para doação a ${E(NOME)}">${QR}</div></div>
  <p class="mut doa-hint">Abra o app do seu banco, entre em <b>Pix</b> › <b>Ler QR code</b> e aponte a câmera. Você escolhe o valor no próprio banco.</p></section>
 <section class="doa-card"><h3>Pix copia e cola</h3>
  <p class="mut doa-hint">Está no celular? Copie o código e cole no app do banco, em <b>Pix</b> › <b>Pix copia e cola</b>.</p>
  <textarea class="doa-code" readonly rows="5" aria-label="Código Pix copia e cola" spellcheck="false">${E(PIX)}</textarea>
  <button type="button" class="btn doa-copy" data-doa="copy">${IC.copy}<span>Copiar código Pix</span></button></section>
 <section class="doa-card" id="doa-tag"><h3>Já doei: quero a TAG</h3>${tagH()}</section>
 <div id="doa-adm"></div>
 </div>`;
 paintAdm()}

function tagH(){const c=C(),u=me();
 if(ST.sent)return `<div class="doa-ok">${IC.ok}<span><b>Pedido enviado.</b> Assim que a doação for conferida, a TAG aparece no seu perfil. Obrigado!</span></div>`;
 if(!c||!c.on())return `<p class="mut doa-hint">A TAG fica na sua conta. Abra o app pelo site oficial, com internet, para pedir.</p>`;
 if(!u)return `<p class="mut doa-hint">A TAG fica no seu perfil, então primeiro entre na sua conta e escolha um nickname.</p><button type="button" class="btn" data-doa="login">Entrar com Google</button>`;
 const P=window.FCP&&FCP.get(u.uid),nk=P&&P.nk||'';
 if(!nk)return `<p class="mut doa-hint">Para receber a TAG você precisa de um nickname no seu perfil.</p><button type="button" class="btn" data-doa="perfil">Criar meu nickname</button>`;
 return `<p class="mut doa-hint">A TAG é só para quem doou <b>no mínimo R$ 1,00</b>. Conte o nome que aparece no seu Pix para a doação ser encontrada. A TAG vai para <b>@${E(nk)}</b> e é colocada à mão, então pode levar alguns dias.</p>
 <label class="doa-l" for="doa-pn">Nome no Pix</label><input id="doa-pn" class="doa-in" maxlength="80" autocomplete="name" placeholder="Como aparece no comprovante">
 <label class="doa-l" for="doa-dt">Dia e valor da doação</label><input id="doa-dt" class="doa-in" maxlength="60" placeholder="Ex.: 07/12, R$ 10,00">
 <button type="button" class="btn doa-send" data-doa="send" ${ST.busy?'disabled':''}>${ST.busy?'Enviando…':'Pedir a TAG de apoiador'}</button>`}

// ---------- painel do dono ----------
function paintAdm(){const box=D.getElementById('doa-adm');if(!box)return;if(!isAdm()){box.innerHTML='';return}
 const L=APO.slice();if(window.FCP&&FCP.load)FCP.load(L).then(ch=>{if(ch&&G('SYS')==='doa')paintAdm()});
 box.innerHTML=`<section class="doa-card doa-admc"><h3>Apoiadores <small>só você vê</small></h3>
 <p class="mut doa-hint">Os pedidos chegam em <b>Perfil › Administração › Sugestões recebidas</b>. Confira no banco se a doação foi de pelo menos R$ 1,00 e dê a TAG pelo nickname.</p>
 <div class="doa-row"><input id="doa-ank" class="doa-in" maxlength="21" placeholder="@nickname" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="button" class="btn" data-doa="add" ${ST.adm.st==='busy'?'disabled':''}>Dar TAG</button></div>
 ${ST.adm.err?`<p class="doa-err">${E(ST.adm.err)}</p>`:''}
 ${L.length?`<ul class="doa-ls">${L.map(uid=>`<li><span>${E(window.FCP?FCP.name(uid,'conta '+uid.slice(0,6)):uid)}</span><button type="button" class="btn" data-doa="rm" data-uid="${E(uid)}">Tirar</button></li>`).join('')}</ul>`:'<p class="mut doa-hint">Ninguém com a TAG ainda.</p>'}
 </section>`}
async function setApo(L){const a=await api();await a.xsetCfg({apo:L});APO=L;got=Date.now();try{localStorage.setItem(LK,JSON.stringify(APO))}catch(e){}}

// ---------- ações ----------
async function copy(btn){let ok=false;
 try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(PIX);ok=true}}catch(e){}
 if(!ok){const t=D.querySelector('.doa-code');if(t){t.focus();t.select();t.setSelectionRange(0,PIX.length);try{ok=D.execCommand('copy')}catch(e){}}}
 if(ok){say('Código Pix copiado');if(btn){btn.classList.add('on');btn.querySelector('span').textContent='Copiado!';setTimeout(()=>{if(btn.isConnected){btn.classList.remove('on');btn.querySelector('span').textContent='Copiar código Pix'}},2200)}}
 else say('Não deu para copiar sozinho: o código ficou selecionado, é só copiar')}
D.addEventListener('click',async e=>{const b=e.target&&e.target.closest?e.target.closest('[data-doa]'):null;if(!b||G('SYS')!=='doa')return;const a=b.dataset.doa;
 if(a==='copy'){copy(b);return}
 if(a==='login'){if(C())C().signIn();return}
 if(a==='perfil'){const o=G('openSys');if(o)o('perfil');return}
 if(a==='send'){const pn=(D.getElementById('doa-pn')||{}).value||'',dt=(D.getElementById('doa-dt')||{}).value||'';
  if(pn.trim().length<3){say('Escreva o nome que aparece no Pix');return}
  if(dt.trim().length<3){say('Escreva o dia e o valor da doação');return}
  const u=me(),P=u&&window.FCP&&FCP.get(u.uid),nk=P&&P.nk||'';
  ST.busy=true;D.getElementById('doa-tag').innerHTML='<h3>Já doei: quero a TAG</h3>'+tagH();
  try{if(!window.fcSugAdd)throw new Error('sem');await window.fcSugAdd({t:'Apoio',s:'TAG de apoiador',m:'Pedido de TAG de apoiador\n@'+nk+'\nNome no Pix: '+pn.trim()+(dt.trim()?'\nDia/valor: '+dt.trim():''),c:'@'+nk,v:G('APP_V')||'',a:navigator.userAgent});ST.sent=true}
  catch(err){say('Não deu para enviar agora. Tente de novo.')}
  ST.busy=false;const box=D.getElementById('doa-tag');if(box)box.innerHTML='<h3>Já doei: quero a TAG</h3>'+tagH();return}
 if(a==='add'&&isAdm()){const i=D.getElementById('doa-ank');const n=String(i&&i.value||'').trim().replace(/^@/,'').toLowerCase();if(!n){say('Escreva o @nickname');return}
  ST.adm={st:'busy',err:''};paintAdm();
  try{const ap=await api();const r=ap.nickGet?await ap.nickGet(n):null;if(!r||!r.uid){ST.adm={st:'',err:'Não achei ninguém com @'+n+'.'};paintAdm();return}
   await loadApo(true);if(APO.includes(r.uid)){ST.adm={st:'',err:'@'+n+' já tem a TAG.'};paintAdm();return}
   await setApo(APO.concat(r.uid));ST.adm={st:'',err:''};say('TAG de apoiador dada a @'+n)}
  catch(err){ST.adm={st:'',err:String(err&&err.code||'').includes('permission')?'Sem permissão: confira as regras do Firebase.':'Não deu certo agora. Tente de novo.'}}
  paintAdm();return}
 if(a==='rm'&&isAdm()){const uid=b.dataset.uid;if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar';return}
  try{await loadApo(true);await setApo(APO.filter(x=>x!==uid));say('TAG retirada')}catch(err){say('Não deu certo agora. Tente de novo.')}paintAdm();return}});

// voltar (seta do topo) leva de volta ao Perfil
D.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('#bk'):null;if(!t||G('SYS')!=='doa')return;
 e.stopImmediatePropagation();e.preventDefault();const tr=G('trans'),go=()=>{try{Function('v','SYS=v;cur=null')('perfil')}catch(x){}window.scrollTo(0,0);const p=G('perfilHome');if(p)p()};
 if(G('SYSTEMS')&&G('SYSTEMS').some(x=>x.id==='perfil')){if(tr)tr(go,-1);else go()}else{const gh=G('goHub');if(gh)gh()}},true);

// ---------- atalho no Perfil ----------
function perfilLink(){if(G('SYS')!=='perfil')return;const ap=D.getElementById('app');if(!ap||ap.querySelector('[data-doaopen]'))return;
 const T=D.getElementById('ttl');if(!T||!T.textContent.trim().startsWith('Perfil'))return;
 const btn=`<button type="button" class="fx-li doa-li" data-doaopen><i aria-hidden="true">${IC.heart}</i><span><b>Apoie o Falha Crítica</b><small>Doação por Pix, com QR code e copia e cola</small></span><em aria-hidden="true">›</em></button>`;
 const xl=ap.querySelector(':scope>.fx-xl');
 if(xl){perfilLink.n=0;const h=xl.querySelector(':scope>b');if(h)h.insertAdjacentHTML('afterend',btn);else xl.insertAdjacentHTML('afterbegin',btn);return}
 // com o tema novo, a seção "Mais" chega logo depois: espera um pouco por ela; se não vier, põe o atalho no fim da tela
 if(H.classList.contains('fcx')&&(perfilLink.n||0)<8){if(!perfilLink.t){perfilLink.n=(perfilLink.n||0)+1;perfilLink.t=setTimeout(()=>{perfilLink.t=0;perfilLink()},150)}return}
 perfilLink.n=0;ap.insertAdjacentHTML('beforeend',`<section class="doa-pf">${btn}</section>`)}
D.addEventListener('click',e=>{const b=e.target&&e.target.closest?e.target.closest('[data-doaopen]'):null;if(b)open()});

// ---------- estilos ----------
const st=D.createElement('style');st.textContent=`
.fcpb.fcpb-own,.fchtag.fchtag-own{background:linear-gradient(135deg,#fde68a,#f59e0b 45%,#b45309);color:#2a1600;border-color:transparent;text-shadow:0 1px 0 rgba(255,255,255,.35);box-shadow:0 0 0 1px rgba(180,83,9,.35),0 1px 6px rgba(245,158,11,.35)}
.fcpb.fcpb-apo{background:linear-gradient(135deg,#f472b6,#e11d48);color:#fff;border-color:transparent;text-shadow:0 1px 1px rgba(0,0,0,.18)}
.doa{display:flex;flex-direction:column;gap:14px;padding-bottom:28px}
.doa h2{margin:0;font:800 21px/1.2 var(--fx-sans,Inter,system-ui,sans-serif)}
.doa h3{margin:0 0 10px;font:800 17px var(--fx-sans,Inter,system-ui,sans-serif);display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.doa h3 small{font:600 11.5px var(--fx-sans,Inter,system-ui,sans-serif);padding:3px 8px;border-radius:99px;border:1px solid var(--line);color:var(--mut)}
.doa p{margin:0;line-height:1.5}
.doa-hero{display:flex;gap:14px;align-items:flex-start;padding:18px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(135deg,color-mix(in srgb,#e11d48 16%,var(--card)),var(--card))}
.doa-hero>i{flex:none;width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:rgba(225,29,72,.16);color:#fb7185}
.doa-hero>i svg{width:26px;height:26px}.doa-hero p{margin-top:6px;color:var(--mut)}
.doa-av{padding:14px 16px;border-radius:16px;border:1.5px solid #f59e0b;background:color-mix(in srgb,#f59e0b 12%,var(--card));display:flex;flex-direction:column;gap:8px}
.doa-av>b{display:flex;align-items:center;gap:8px;font:800 15.5px var(--fx-sans,Inter,system-ui,sans-serif);color:color-mix(in srgb,#f59e0b 75%,var(--ink))}
.doa-av>b svg{width:20px;height:20px;flex:none}
.doa-av .fcpb{display:inline-block;font:700 12px Inter,system-ui,sans-serif;padding:2px 9px;border-radius:99px;vertical-align:1px}
.doa-card{padding:16px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.doa-qr{width:min(330px,84vw);margin:4px auto 12px;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 10px 30px -12px rgba(0,0,0,.45)}
.doa-qr img{display:block;width:122%;height:auto;margin:-9% -11% -7%}
.doa-qrfb{display:none;padding:10px;aspect-ratio:1}.doa-qr.fb .doa-qrfb{display:block}.doa-qrfb svg{display:block;width:100%;height:100%}
.doa-min{padding:9px 12px;border-radius:10px;background:color-mix(in srgb,#f59e0b 20%,var(--card));border:1px dashed #f59e0b;color:var(--ink)}
.doa-hint{font-size:14px;color:var(--mut)}
.doa-code{display:block;width:100%;box-sizing:border-box;margin:12px 0 10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 5%,var(--card));color:var(--ink);font:500 12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-all;resize:none}
.doa .btn{width:100%;min-height:46px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700}
.doa-copy svg{width:20px;height:20px}
.doa-copy.on{background:#059669!important;border-color:#059669!important;color:#fff!important}
.doa-l{display:block;margin:12px 0 4px;font:700 13px var(--fx-sans,Inter,system-ui,sans-serif)}
.doa-in{display:block;width:100%;box-sizing:border-box;min-height:44px;padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 4%,var(--card));color:var(--ink);font:500 15px var(--fx-sans,Inter,system-ui,sans-serif)}
.doa-send{margin-top:14px}
.doa-ok{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,#10b981 14%,var(--card));border:1px solid color-mix(in srgb,#10b981 45%,transparent)}
.doa-ok svg{width:20px;height:20px;flex:none;color:#10b981;margin-top:1px}
.doa-row{display:flex;gap:8px;margin-top:12px}.doa-row .doa-in{flex:1}.doa-row .btn{width:auto;padding:0 16px;flex:none}
.doa-err{margin-top:8px!important;color:#f87171;font-weight:600;font-size:14px}
.doa-ls{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.doa-ls li{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 6px 6px 12px;border-radius:12px;border:1px solid var(--line)}
.doa-ls .btn{width:auto;min-height:36px;padding:0 12px}
.doa-pf{margin:18px 0 8px}
.fx-slide.doa>i{filter:none;transform:none;background:radial-gradient(120% 90% at 85% 10%,rgba(251,113,133,.55),transparent 55%),radial-gradient(90% 80% at 10% 30%,rgba(225,29,72,.45),transparent 60%),linear-gradient(160deg,#3b0d1f,#1a0f24 55%,#0a101c)!important}
.fx-slide.doa .fx-pill{border-color:rgba(251,113,133,.5);background:rgba(225,29,72,.18);color:#fda4af}
.fx-slide.doa .fx-cta{background:linear-gradient(135deg,#fb7185,#e11d48);color:#fff;box-shadow:0 10px 24px -10px rgba(225,29,72,.8)}
.fx-li.doa-li>i{background:rgba(225,29,72,.15);color:#fb7185}
.doa-pf .fx-li{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.doa-pf .fx-li>i{flex:none;width:44px;height:44px;border-radius:13px;display:grid;place-items:center}.doa-pf .fx-li>i svg{width:24px;height:24px}
.doa-pf .fx-li>span{flex:1;min-width:0}.doa-pf .fx-li b{display:block;font-weight:800;font-size:16px}.doa-pf .fx-li small{display:block;color:var(--mut);font-size:13.5px}.doa-pf .fx-li>em{font-style:normal;color:var(--mut);font-size:22px}
`;D.head.appendChild(st);

// ---------- início ----------
function tick(){addSys();patchFCP();perfilLink()}
let q=0;const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;tick()})};
function start(){tick();const ap=D.getElementById('app');if(ap)new MutationObserver(sched).observe(ap,{childList:true});
 // lista de apoiadores: busca quando a conta estiver pronta (e de novo a cada 10 min, em segundo plano)
 let n=0;const w=setInterval(()=>{if(me()){clearInterval(w);loadApo(true)}else if(++n>30)clearInterval(w)},2000);
 setInterval(()=>{if(me()&&!D.hidden)loadApo(false)},5*60e3)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
