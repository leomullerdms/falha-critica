# Mesas: e-mail e prazo de 24 h com o Google Apps Script

Leva uns 5 minutos e é de graça (sem cartão). Faça logado na **mesma conta Google que é dona do Firebase** (leonardomullerdomingos16).

## 1. Criar o script
1. Abra https://script.google.com e clique em **Novo projeto**.
2. Dê o nome **Falha Crítica - Mesas** (clique em "Projeto sem título" no topo).
3. Apague tudo o que estiver no arquivo `Código.gs` e cole o conteúdo de **Codigo.gs**.

## 2. Colar as permissões
1. Clique na engrenagem **Configurações do projeto** (barra da esquerda).
2. Marque **Mostrar o arquivo de manifesto "appsscript.json" no editor**.
3. Volte em **Editor** (`< >`), abra `appsscript.json`, apague tudo e cole o conteúdo de **appsscript.json**.
4. Clique em **Salvar** (ícone de disquete).

## 3. Ligar
1. No topo, escolha a função **instalar** e clique em **Executar**.
2. O Google pede autorização: **Revisar permissões** → escolha a sua conta.
3. Vai aparecer "O Google não verificou este app" (é normal, o app é seu): clique em **Avançado** → **Acessar Falha Crítica - Mesas (não seguro)** → **Permitir**.
4. No registro de execução deve aparecer: `Pronto! O script vai rodar a cada 10 minutos.`

Pronto. A cada 10 minutos o script:
- manda e-mail para quem está numa mesa que acabou de completar e ainda não confirmou;
- manda um lembrete quando faltam 3 horas;
- quando passam 24 horas, tira da mesa só quem não confirmou e reabre as vagas.

## Conferir e desligar
- Em **Execuções** (barra da esquerda) dá para ver cada rodada e qualquer erro.
- Para desligar: escolha a função **desinstalar** e clique em **Executar**.
- O Gmail tem limite de **100 destinatários por dia** para contas comuns. Se um dia passar disso, os e-mails que sobrarem não saem, mas o site continua funcionando (o aviso aparece na tela inicial e o prazo é aplicado do mesmo jeito).

## Se der erro
- `Firestore 403` ou `Login do Firebase 403`: confira se você entrou com a conta dona do projeto `falha-critica-2f785`.
- `... has not been used in project ...`: abra o link do erro e clique em **Ativar**; depois rode **instalar** de novo.
