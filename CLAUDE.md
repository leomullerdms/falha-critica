# Falha Crítica: regras de publicação

## Site normal e versão com código saem juntos
A versão com código (`fcx.bin` + `var TOK` no topo do `index.html`) tem de ir **no mesmo commit/merge**
que a mudança do site normal. Cada merge na `main` vira um deploy do GitHub Pages (~40 s).
Se a versão com código vai num segundo merge minutos depois, quem recarrega no meio vê a versão
com código antiga e precisa recarregar de novo, e o aviso "Site atualizado" do app aparece cedo demais.

Ordem certa para publicar uma mudança:
1. fazer a mudança no PR;
2. regerar o `fcx.bin` com a mudança e trocar o `TOK` **no mesmo PR**;
3. só então fazer o merge (um deploy só).

Só faça um PR separado "Versão com código" quando a mudança já publicada não tiver como entrar no mesmo PR.

## Partes que abrem sob demanda (pasta `m/`)
Para o site abrir rápido no celular, estas partes não ficam mais dentro do `index.html`: os sistemas
Clarissima Luceat (`m/cl.js`), A Ruptura (`m/rup.js`), Ordem Paranormal (`m/op.js`), Feiticeiros & Maldições
(`m/fm.js`), OP RPG (`m/opr.js`), D&D 5e (`m/dnd.js`), Império de Jade (`m/ij.js`), Fabula Ultima (`m/fu.js`),
Runarcana (`m/rn.js`), os bestiários do Mestre (`m/bes.js` e `m/besop.js`) e o Tutorial (`m/tut.js`).
O `index.html` baixa cada uma quando a pessoa usa (código "PARTES SOB DEMANDA", objeto `FCM`).

- Para mudar um desses sistemas, edite o arquivo dele em `m/` (o código é o mesmo que ficava no `index.html`).
- Depois de mudar qualquer arquivo de `m/`, rode `node ferramentas/partes.js` e faça commit do `index.html` junto:
  ele troca a versão (`const FCM_V={...}`) que o site confere ao baixar a parte.
- O Tormenta20, o Mestre, o tabletop, a conta e o resto continuam no `index.html`.
- Código do `index.html` que chama uma dessas partes precisa esperar por ela: `FCM.go(id,fn)` (abre quando chegar,
  com "Carregando…") ou `FCM.need(id).then(...)`. `FCM.ready(id)` diz se ela já está na página.
- Versão com código: as partes de `m/` servem às duas versões. Se a versão com código tiver uma parte diferente da do
  site normal, deixe essa parte dentro do html dela (o `FCM` vê que ela já está na página e não baixa).
