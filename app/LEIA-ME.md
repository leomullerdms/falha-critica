# Apps do Falha Crítica (PC e Android)

Uma base só: os apps levam o site (pasta de cima) dentro deles e usam o mesmo Firebase.
Ao abrir, cada arquivo vem primeiro do falhacritica.app.br (sempre atualizado), e só é baixado de novo se mudou
(`Cache-Control: max-age=0` em `Baixador.java`; nunca `no-cache`, que faz o Android baixar tudo). Sem internet,
usa o que ficou guardado no aparelho e, por último, a cópia que veio no app.

- `nativo/app-nativo.js`: o que o app soma ao site (liga a nuvem, login nativo no Android).
- `nativo/ajustes.json`: pequenos ajustes no index.html dentro do app (login nativo e links de convite).
- `electron/main.js`: app de PC (Windows). `instalador/instalador.nsi`: instalador .exe.
- `android/`: app de Android (Capacitor). Login do Google pela tela nativa do celular.

## Gerar
- PC: `npm install` e `npm run pc:exe` (precisa do `makensis`). Sai em `dist/FalhaCritica-Instalador-<versão>.exe`.
- Android: Node 24+, Android SDK, `android/app/google-services.json`, `android/keystore.properties` e o `.jks`
  (guardados nos arquivos do projeto, nunca no GitHub). Depois `npm run android:apk`.
  Sai em `android/app/build/outputs/apk/release/app-release.apk`.

## Atualizar o app de Android por dentro dele
O app confere `baixar/versao-android.json` no site ao abrir. O aviso "Nova versão do app" (que baixa
`baixar/FalhaCritica.apk` e abre o instalador do Android) só aparece quando o app instalado é mais antigo que
o `apkMinimo` de lá, ou seja, quando precisa mesmo de APK novo. Ter um APK mais novo publicado não basta.

**Mudou só o site** (index.html, tema.js, tema.css, fcx.bin...): não precisa de APK nem de mexer no versao-android.json.
O app já carrega o site do falhacritica.app.br ao abrir; quem estiver com ele aberto vê o aviso leve
"Site atualizado" com o botão Recarregar (o tema.js confere a data de publicação do site ao voltar para o app
e a cada 15 minutos).

**Mudou algo nativo** (código Java, `nativo/app-nativo.js`, `nativo/ajustes.json`, plugins, permissões), que só chega com APK novo:
1. aumentar `versionCode` e `versionName` em `android/app/build.gradle` (e `version` no package.json);
2. `npm run android:apk` e trocar `baixar/FalhaCritica.apk` (sempre com a mesma assinatura, senão o Android recusa);
3. atualizar `versionCode`, `versionName`, `tamanho` e `novidades` em `baixar/versao-android.json`;
4. se o site passa a depender da mudança (ou ela é importante para todos), subir `apkMinimo` para o `versionCode` novo.
   Sem isso o APK fica só na tela de download, sem incomodar quem já tem o app.

Apps 1.0.0 a 1.0.2 não informam a versão: contam como versionCode 3. Com `apkMinimo` 4 eles seguem vendo o aviso
(baixa pelo navegador) até instalar a 1.0.3, que é a primeira com o atualizador por dentro.
