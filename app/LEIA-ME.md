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
