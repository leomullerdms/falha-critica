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
