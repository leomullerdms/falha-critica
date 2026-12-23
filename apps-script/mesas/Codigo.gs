/**
 * Falha Crítica · Mesas gratuitas
 * Roda sozinho a cada 10 minutos na sua conta Google (de graça, sem cartão):
 *  1) Quando uma mesa completa, manda um e-mail para cada pessoa que ainda não confirmou,
 *     avisando que ela tem 24 horas para confirmar presença.
 *  2) Faltando 3 horas, manda um lembrete para quem ainda não confirmou.
 *  3) Quando o prazo de 24 horas acaba, tira da mesa só quem não confirmou e reabre as vagas.
 *     (O site também faz isso quando alguém abre a mesa; o script garante que acontece mesmo se ninguém abrir.)
 *
 * Os e-mails vêm da conta Google que instalou o script (limite do Google: 100 destinatários por dia).
 * O script lê o e-mail de cada pessoa direto do login do Firebase: o site não guarda e-mail em lugar nenhum.
 *
 * Como instalar: veja o arquivo COMO-INSTALAR.md.
 */
var PROJETO = 'falha-critica-2f785';
var SITE = 'https://falhacritica.app.br/';
var PRAZO_MS = 24 * 3600 * 1000;
var LEMBRETE_MS = 3 * 3600 * 1000; // lembrete quando faltar isso (0 = sem lembrete)
var SISTEMAS = {t20: 'Tormenta20', dnd: 'D&D 5e', ij: 'Império de Jade', fu: 'Fabula Ultima', rn: 'Runarcana', vm: 'Vampiro: A Máscara', op: 'Ordem Paranormal', fm: 'Feiticeiros & Maldições', rup: 'A Ruptura', cl: 'Clarissima Luceat', opr: 'OP RPG', out: 'RPG'};
var BASE = 'https://firestore.googleapis.com/v1/projects/' + PROJETO + '/databases/(default)/documents';

/** Rode esta UMA vez: cria o gatilho que chama verificarMesas a cada 10 minutos. */
function instalar() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'verificarMesas') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('verificarMesas').timeBased().everyMinutes(10).create();
  verificarMesas();
  Logger.log('Pronto! O script vai rodar a cada 10 minutos.');
}

/** Para desligar tudo. */
function desinstalar() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  Logger.log('Gatilhos removidos.');
}

function verificarMesas() {
  var agora = Date.now();
  var props = PropertiesService.getScriptProperties();
  var mesas = buscarMesasConfirmando();
  var vistos = {};
  mesas.forEach(function (doc) {
    var id = doc.name.split('/').pop();
    var m = ler(doc.fields || {});
    var ft = m.ft ? Date.parse(m.ft) : 0;
    if (!ft) return;
    var chave = id + '_' + ft;
    vistos[chave] = true;
    var faltam = (m.m || []).filter(function (u) { return (m.cf || []).indexOf(u) < 0; });
    try {
      if (agora > ft + PRAZO_MS + 60000) {
        expirar(doc, m);
        return;
      }
      if (!props.getProperty('aviso_' + chave) && faltam.length) {
        enviar(faltam, m, ft, false);
        props.setProperty('aviso_' + chave, String(agora));
      }
      if (LEMBRETE_MS && ft + PRAZO_MS - agora < LEMBRETE_MS && !props.getProperty('lembrete_' + chave) && faltam.length) {
        enviar(faltam, m, ft, true);
        props.setProperty('lembrete_' + chave, String(agora));
      }
    } catch (e) {
      Logger.log('Mesa ' + id + ': ' + e);
    }
  });
  // limpa marcas de mesas que já saíram da fase de confirmação
  var todas = props.getProperties();
  Object.keys(todas).forEach(function (k) {
    var c = k.replace(/^(aviso|lembrete)_/, '');
    if (c !== k && !vistos[c] && agora - Number(todas[k]) > 2 * PRAZO_MS) props.deleteProperty(k);
  });
}

// ---------- Firestore (com a sua conta de dono do projeto) ----------
function cab() {
  return {Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJETO};
}
function buscarMesasConfirmando() {
  var q = {structuredQuery: {from: [{collectionId: 'mesa'}], where: {fieldFilter: {field: {fieldPath: 'st'}, op: 'EQUAL', value: {stringValue: 'cf'}}}, limit: 300}};
  var r = UrlFetchApp.fetch(BASE + ':runQuery', {method: 'post', contentType: 'application/json', headers: cab(), payload: JSON.stringify(q), muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error('Firestore ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText()).filter(function (x) { return x.document; }).map(function (x) { return x.document; });
}
// mesma regra do site: sai só quem não confirmou; a vaga reabre
function expirar(doc, m) {
  var cf = m.cf || [];
  var j = (m.j || []).filter(function (u) { return cf.indexOf(u) >= 0; });
  var ms = cf.indexOf(m.ms) >= 0 ? m.ms : '';
  var todos = (ms ? [ms] : []).concat(j);
  var w;
  if (!todos.length) {
    w = {'delete': doc.name, currentDocument: {updateTime: doc.updateTime}};
  } else {
    var f = {j: arr(j), ms: {stringValue: ms}, m: arr(todos), st: {stringValue: 'ab'}, ft: {nullValue: null}};
    var mask = ['j', 'ms', 'm', 'st', 'ft'];
    if (cf.indexOf(m.dn) < 0) { f.dn = {stringValue: todos[0]}; mask.push('dn'); }
    if (m.ms && cf.indexOf(m.ms) < 0) { f.n = {stringValue: ''}; f.d = {stringValue: ''}; mask.push('n', 'd'); }
    w = {update: {name: doc.name, fields: f}, updateMask: {fieldPaths: mask}, currentDocument: {updateTime: doc.updateTime},
      updateTransforms: [{fieldPath: 'u', setToServerValue: 'REQUEST_TIME'}]};
  }
  var r = UrlFetchApp.fetch(BASE.replace(/\/documents$/, '/documents:commit'), {method: 'post', contentType: 'application/json', headers: cab(), payload: JSON.stringify({writes: [w]}), muteHttpExceptions: true});
  // 400/409 = alguém mexeu na mesa ao mesmo tempo (por exemplo, o site já fez isso): tudo bem, tenta na próxima rodada
  if (r.getResponseCode() !== 200) Logger.log('Não deu para atualizar ' + doc.name + ': ' + r.getResponseCode());
}
function arr(L) { return {arrayValue: {values: L.map(function (s) { return {stringValue: s}; })}}; }
function ler(f) {
  var o = {};
  Object.keys(f).forEach(function (k) { o[k] = val(f[k]); });
  return o;
}
function val(v) {
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('booleanValue' in v) return v.booleanValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
  return null;
}

// ---------- e-mail ----------
// pega o e-mail de cada conta no login do Firebase (Authentication)
function emails(uids) {
  var r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/projects/' + PROJETO + '/accounts:lookup', {method: 'post', contentType: 'application/json', headers: cab(), payload: JSON.stringify({localId: uids}), muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error('Login do Firebase ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return (JSON.parse(r.getContentText()).users || []).map(function (u) { return u.email; }).filter(Boolean);
}
function enviar(uids, m, ft, lembrete) {
  var nome = m.n || ('Mesa de ' + (m.sis === 'out' && m.so ? m.so : SISTEMAS[m.sis] || 'RPG'));
  var fim = Utilities.formatDate(new Date(ft + PRAZO_MS), 'America/Sao_Paulo', "dd/MM 'às' HH:mm");
  var assunto = lembrete ? 'Faltam poucas horas: confirme sua presença em "' + nome + '"' : 'Sua mesa completou! Confirme presença em até 24h: "' + nome + '"';
  var html = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;max-width:520px">' +
    '<h2 style="margin:0 0 12px">' + (lembrete ? 'Ainda falta a sua confirmação' : 'Sua mesa completou! 🎲') + '</h2>' +
    '<p>A mesa <b>' + esc(nome) + '</b> no Falha Crítica está com todas as vagas preenchidas.</p>' +
    '<p>Você tem até <b>' + fim + '</b> (horário de Brasília) para confirmar a sua presença. Quem não confirmar sai da mesa sozinho, e a vaga volta a ficar aberta.</p>' +
    '<p>Quando todos confirmarem, o grupo da mesa aparece nas suas conversas privadas do chat.</p>' +
    '<p style="margin:22px 0"><a href="' + SITE + '" style="background:#10b981;color:#03231a;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:bold">Abrir o Falha Crítica e confirmar</a></p>' +
    '<p style="color:#666;font-size:12px">No site: Comunidade › Mesas › Minhas mesas. Você recebeu este e-mail porque entrou numa mesa gratuita no Falha Crítica. O e-mail da sua conta é usado só para estes avisos.</p></div>';
  emails(uids).forEach(function (to) {
    MailApp.sendEmail({to: to, subject: assunto, htmlBody: html, name: 'Falha Crítica'});
  });
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
