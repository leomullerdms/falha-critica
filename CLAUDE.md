# Falha Crítica: guia rápido para quem mexe no site

Leia isto antes de abrir o `index.html` (2,9 MB, ~16 mil linhas): ele tem quase tudo, e ler inteiro gasta muito.
Procure pelos marcadores `// ---------- nome ----------` e `// ===== NOME =====` com `grep -n`.

## O que é
Site gratuito de fichas e ferramentas de RPG de mesa, em português: **https://falhacritica.app.br** (`CNAME`),
servido pelo GitHub Pages direto da `main` deste repositório (sem build, sem workflow em `.github`).
Dono: leonardo (`leomullerdms`). Funciona sem conta (fichas no `localStorage`); com conta Google, sincroniza pelo Firebase.
Também existe como app de Android e de PC (pasta `app/`), que carregam o mesmo site.

Sistemas (`const SYSTEMS=[...]` no `index.html`): Tormenta20 (`t20`, o principal, no `index.html`), Clarissima Luceat (`cl`),
A Ruptura (`rup`), Feiticeiros & Maldições (`fm`), OP RPG (`opr`), D&D 5e regras 2024/SRD (`dnd`), Império de Jade (`ij`),
Runarcana (`rn`), Fabula Ultima (`fu`), Ordem Paranormal (`op`). Telas extras: Perfil, Homebrews (`hb`), Comunidade (`com`),
Mesas (`mesa`), Chat, Criador de mapas (`mapa`), Tutorial (`tut`), Roadmap (`road`), Administração (`adm`), Mestre (`gm`).

## Duas versões do site
- **Site normal (público):** a primeira linha do `index.html` define `window.FC_ONLY=[...]` (o que aparece) e
  `window.FC_NO=["opr","rup"]` (sistemas escondidos no público).
- **Versão com código:** quem digita um código de ativação (código "código de ativação (sistemas extras)" no `index.html`)
  decifra `fcxe.txt` (PBKDF2 + AES-GCM) e ganha a chave `xk`, guardada em `localStorage.fc_xsys` (e na conta, em `xsys`).
  Com ela, o script do topo do `index.html` baixa `fcx.bin?t=TOK`, decifra (AES-GCM, 12 bytes de IV + texto), descompacta (gzip)
  e mostra **outro html inteiro**, servido pelo `sw.js` como página normal. `fxInj` soma a ele `tema.css`, `tema.js` e `doacoes.js`.
  Esse html tem todos os sistemas (inclusive OP RPG e A Ruptura) e **tem a Ordem Paranormal e o bestiário de T20 próprios,
  embutidos** (diferentes de `m/op.js`); as outras partes ele baixa de `m/` como o site normal.
- `var TOK='...'` (topo do `index.html`) é a versão do `fcx.bin`: o `sw.js` compara o TOK para trocar a cópia guardada.
  Mudou o `fcx.bin`, troque o TOK.
- **A chave do `fcx.bin` não está no repositório nem nos arquivos do projeto.** Só uma thread do projeto tem a chave e o html
  decifrado ("Atualizar versão no rodapé do site"). Para levar uma mudança à versão com código: deixe o diff em
  `/mnt/project-files/testes/<nome>.diff`, peça ao coordenador para mandar para essa thread, com PR/branch/head, e ela abre
  um PR em cima do seu head com o `fcx.bin` regerado e o TOK novo e faz o merge com merge commit (os dois PRs saem num deploy só).
  Nunca ponha a chave, o código de ativação ou o html decifrado no GitHub.

## Onde fica cada coisa
| Caminho | O quê |
|---|---|
| `index.html` | Quase tudo: Tormenta20 (ficha, poderes, magias), Mestre (campanhas, combate, bestiário T20, diário, anotações, agenda), Tabletop/mapas/clima, Comunidade, Mesas, Chat, Perfil, conta/Firebase, código de ativação, Novidades |
| `m/*.js` | Partes que abrem sob demanda (ver regra abaixo): `cl rup op fm opr dnd ij fu rn` (sistemas), `bes`/`besop` (bestiários do Mestre), `tut` (Tutorial). Cada uma termina com `FCM.ok('<id>')` |
| `dnd.dat`, `ij.dat`, `fu.dat`, `rn.dat` | Dados dos sistemas compactados (base64 de gzip) |
| `tema.css`, `tema.js` | Tema visual "Noite Esmeralda" por cima do site: tela inicial, barra inferior, aviso "Site atualizado" no app, ponte dos plugins do Android |
| `doacoes.js` | Tela de Doações (Pix) e TAG de Apoiador (`xsys/config.apo`) |
| `ficha.css`, `ficha.js` | Modelo único das fichas: resumo no alto (coluna à esquerda no PC) e visual das caixas, só com `html.fic-on` (ficha aberta). Cada sistema informa os dados em `window.<sis>Hud(c)` (T20 no `index.html`, os outros em `m/`): mudou vida, atributo ou número de jogo de um sistema, confira o `Hud` dele. As barras do resumo são o único lugar dos recursos (atual, total e temporários são digitáveis: `set`/`sm`/`tp` no `Hud`); descansos, dano, dados de vida e ajustes ficam na janela "Descanso", com o html de `window.<sis>Rec(c)`. Não volte a pôr caixa de Recursos na aba Combate. Sistema novo precisa de um `Hud` e de um `Rec` |
| `three3d.js` | three.js para dados 3D; `pdfjs.json`: PDF.js compactado (ver PDFs e exportar ficha) |
| `img/`, `tut/`, `livros/` | Imagens (`img_<sis>.webp`), vídeos/capas do Tutorial, PDFs dos livros próprios (CL e A Ruptura) |
| `sw.js` | Service worker só da versão com código |
| `fcx.bin`, `fcxe.txt` | Versão com código cifrada e o blob que o código de ativação abre |
| `firestore-*.rules` | Regras do Firestore (`COMPLETO` = todas; `chat` e `lgpd` = trechos). Não há deploy automático: o dono cola no Console do Firebase |
| `apps-script/mesas/` | Google Apps Script das Mesas (e-mail e prazo de 24 h), com `COMO-INSTALAR.md` |
| `app/` | Apps nativos (Capacitor/Electron), leia `app/LEIA-ME.md` |
| `baixar/` | `FalhaCritica.apk` publicado e `versao-android.json` (versão e `apkMinimo`) |
| `ferramentas/partes.js` | Atualiza `FCM_V` e os `?v=` de `tema.css`/`tema.js`/`doacoes.js` |

Repositório `leomullerdms/fc-migrar`: só uma página que copia as fichas do endereço antigo (leomullerdms.github.io)
para o falhacritica.app.br. Quase nunca precisa mexer.

## Dados, conta e rede
- Fichas: `localStorage.t20fichas` (array `db`; campo `sis` diz o sistema, sem `sis` = T20). Outras chaves começam com `fc_`.
- Firebase (projeto `falha-critica-2f785`, config `CFG` e SDK `FBV` no bloco "a conta"): Auth Google + Firestore. O SDK só é
  baixado quando a pessoa usa a conta, e a nuvem só liga em `falhacritica.app.br`/github.io/web.app, ou com
  `localStorage.fc_cloud_force='1'`. Nos testes, `window.FC_FBMOCK` troca o Firebase por um simulado ("adaptador Firebase").
- Coleções principais: `users/{uid}/...` (dados da conta), `xsys/...` (código de ativação, só o dono escreve), `sug` (sugestões),
  comunidade, mesas e chat (veja `firestore-COMPLETO.rules`). O dono é identificado nas regras pelo e-mail da conta dele.
- Chat: Firestore; conversas privadas com criptografia de ponta a ponta (ECDH P-256, chave em IndexedDB `fc_chat`).
- Mesa online (Mestre ↔ jogadores ao vivo): MQTT por WebSocket em brokers públicos (`const BR=[...]`, emqx/hivemq/mosquitto),
  com criptografia por campanha; não usa Firebase. Convite por link `#c=CODIGO`.

## Regras do projeto (do leonardo)
- Tudo que muda o site vai para o leonardo testar **antes** de publicar, com prints ou GIFs de celular e PC.
  Correção de bug pode publicar direto e não precisa de prints.
- Ao publicar, publique também na versão com código, salvo se ele disser o contrário.
- Prints/GIFs vão em `/mnt/project-files/<assunto>/`, nomes `cel-N-....png` e `pc-N-....png` (celular ~412 px, PC ~1366/1920 px).
- Textos do site em português simples, para jogador; nada de termos técnicos na interface.

## Publicar
Cada merge na `main` é um deploy do GitHub Pages (~40 s) **e** faz o app de Android mostrar "Site atualizado"
(o `tema.js` compara o `Last-Modified` do `robots.txt`). Por isso, junte tudo num merge só.

### Site normal e versão com código saem juntos
A versão com código (`fcx.bin` + `var TOK`) tem de ir **no mesmo commit/merge** que a mudança do site normal.
Se ela vai num segundo merge minutos depois, quem recarrega no meio vê a versão com código antiga e precisa recarregar
de novo, e o aviso "Site atualizado" do app aparece cedo demais.
1. fazer a mudança no PR;
2. regerar o `fcx.bin` com a mudança e trocar o `TOK` **no mesmo PR** (ou num PR em cima do head dele, mesclado com merge commit);
3. só então fazer o merge (um deploy só).

Só faça um PR separado "Versão com código" quando a mudança já publicada não tiver como entrar no mesmo PR.

### Novidades e versão do rodapé
`const NOVID=[...]` no `index.html` (marcador `//NOVID_TOPO`). A primeira entrada (`{v:'7.13',d:'16/12/2026',i:[...]}`)
é a versão mostrada no rodapé; trocar o `v` faz todos verem o aviso de novidade. Por padrão, acrescente o item no topo
da lista `i` da versão atual; só crie versão nova quando o leonardo pedir. A versão com código tem a sua própria `NOVID`.
(O comentário cita um `publicar.sh`, que não existe mais.)

## Partes que abrem sob demanda (pasta `m/`)
- Para mudar um desses sistemas, edite o arquivo dele em `m/` (o código é o mesmo que ficava no `index.html`).
- Depois de mudar qualquer arquivo de `m/` (ou o `?v=` de `tema.css`/`tema.js`/`doacoes.js`), rode `node ferramentas/partes.js`
  e faça commit do `index.html` junto: ele troca `const FCM_V={...}`, que o site confere (SHA-1) ao baixar a parte.
- O Tormenta20, o Mestre, o tabletop, a conta e o resto continuam no `index.html`.
- Código do `index.html` que chama uma dessas partes precisa esperar por ela: `FCM.go(id,fn)` (abre quando chegar,
  com "Carregando…") ou `FCM.need(id).then(...)`. `FCM.ready(id)` diz se ela já está na página.
- Versão com código: as partes de `m/` servem às duas versões. Se a versão com código tiver uma parte diferente da do
  site normal (hoje: Ordem Paranormal e bestiário de T20), essa parte fica dentro do html dela e o `FCM` não baixa.
  Então mudança em `m/op.js` precisa ser repetida na OP embutida da versão com código.

## Criar ataque e equipar homebrew (todas as fichas)
- `window.fcAtq` (`index.html`, "ATAQUES E EQUIPAR HOMEBREW"): `fcAtq.bar('<sis>')` desenha os dois botões na caixa Ataques.
  Os campos de cada sistema estão em `W` (armas) e `P` (proteções).
- Cada sistema registra o seu adaptador `fcHBad.<sis>` (`mk`, `row`, `li`, `solto`…), no arquivo dele. Sistema novo precisa de um.
- Ataque criado na ficha não é homebrew: fica só naquela ficha.

## Testar
- Servidor local na raiz (`python3 -m http.server`) e Playwright (já instalado: `require('playwright')`).
  Sem a nuvem ligada, o site roda só com `localStorage`; use `FC_FBMOCK` para testar conta, chat e comunidade.
- Ponha `localStorage.fc_mig='1'` para não cair no aviso de migração do endereço antigo.
- Simular o app de Android (com ou sem versão com código): `/mnt/project-files/app-codigo-teste/simular-app.js`.
- Erros comuns: chamar função de sistema de `m/` antes de `FCM.need`; esquecer `node ferramentas/partes.js`;
  editar `index.html` com ferramenta que reescreve o arquivo inteiro (ele é enorme: prefira Python/`str.replace` exato).

## App de Android e de PC (`app/`)
Detalhes em `app/LEIA-ME.md`. Resumo:
- Uma base só: `app/scripts/copiar-site.js` copia o site para `app/www` e aplica `app/nativo/ajustes.json` (troca trechos do
  `index.html`, como o login nativo). `app/nativo/app-nativo.js` é o que o app soma (nuvem, login, notificações, `FC_ATUALIZAR`).
  Se você mudar um trecho que um item do `ajustes.json` procura, atualize o item.
- Android: Capacitor 9 (`app/android`, plugin Java `AtualizadorPlugin.java`). PC: Electron (`app/electron`) + NSIS.
- O app pode abrir com o `index.html` que veio dentro do APK (o Capacitor começa a carregar a página antes de o `MainActivity`
  trocar o cliente que busca no site); os outros arquivos vêm novos. **Arquivo novo na raiz** (js/css citado no `index.html` ou no `fxInj`)
  não chega nesse caso: faça o `tema.js` pedir por ele, como no bloco "O visual novo das fichas", no fim do arquivo.
- **Mudou só o site:** não precisa de APK nem de mexer em `baixar/versao-android.json`.
- **Mudou algo nativo:** subir `versionCode`/`versionName` em `app/android/app/build.gradle` e `version` em `app/package.json`,
  gerar o APK, trocar `baixar/FalhaCritica.apk`, atualizar `baixar/versao-android.json` e, se o site depender disso,
  subir `apkMinimo`. Hoje: 1.0.5 (versionCode 6).
- **Gerar APK de teste:** precisa de Node 24+ (o contêiner vem com 22: baixe de nodejs.org), JDK 21 (já instalado), Android SDK
  (cmdline-tools de dl.google.com, `platforms;android-37` e `build-tools`, ver `app/android/variables.gradle`) e os arquivos de assinatura
  em `/mnt/project-files/apps-nativos/assinatura-android/` (`google-services.json` → `app/android/app/`,
  `keystore.properties` e o `.jks` → `app/android/`). Depois `cd app && npm ci && npm run android:apk`;
  sai em `app/android/app/build/outputs/apk/release/app-release.apk`. Sempre a mesma assinatura (senão o Android recusa).
  Nunca faça commit desses arquivos de assinatura (o `app/.gitignore` já os ignora). Entregue o APK de teste em `/mnt/project-files/<assunto>/app/FalhaCritica-<versão>-teste.apk`.
