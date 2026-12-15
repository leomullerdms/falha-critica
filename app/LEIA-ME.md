# Apps do Falha Crítica (PC e Android)

Uma base só: os apps levam o site (pasta de cima) dentro deles e usam o mesmo Firebase.
Ao abrir, cada arquivo vem primeiro do falhacritica.app.br (sempre atualizado); sem internet,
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
O app confere `baixar/versao-android.json` no site ao abrir. Se o `versionCode` de lá for maior que o instalado,
aparece o aviso "Nova versão do app": ele baixa `baixar/FalhaCritica.apk` e abre o instalador do Android
(na primeira vez o Android pede para permitir instalar apps do Falha Crítica). Para publicar uma versão nova:
1. aumentar `versionCode` e `versionName` em `android/app/build.gradle` (e `version` no package.json);
2. `npm run android:apk` e trocar `baixar/FalhaCritica.apk` (sempre com a mesma assinatura, senão o Android recusa);
3. atualizar `versionCode`, `versionName`, `tamanho` e `novidades` em `baixar/versao-android.json`.
Mudanças só no site não precisam de APK novo: o app já carrega o site sempre atualizado.
