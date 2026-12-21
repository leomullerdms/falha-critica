// Falha Crítica · parte "Vampiro: A Máscara" (m/vm.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== Vampiro: A Máscara (início) =====
;(function(){
// Ficha de Vampiro: A Máscara (5ª edição) no modelo das outras fichas: bolinhas, trilhas de dano, Fome e rolagem de d10.
// Regras resumidas com palavras próprias para consulta na mesa; o livro tem os textos completos.
// Fichas ficam em db com sis:'vm'. Controles: data-vx (ações) e data-vk (campos).
let vc=null,VT='geral',VARM='',VPK=null,VSURGE=false;
const VL={solo:false,mode:'reg'};
const VP={a:'for',s:'',x:0,dif:0,dis:''};
const n0=v=>Math.floor(+v)||0,nn=v=>Math.max(0,n0(v)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const vUid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const d10=()=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return 1+a[0]%10}catch(e){return 1+Math.floor(Math.random()*10)}};
// ---------- dados do sistema ----------
const ATT=[['for','Força','f'],['des','Destreza','f'],['vig','Vigor','f'],['car','Carisma','s'],['man','Manipulação','s'],['aut','Autocontrole','s'],['int','Inteligência','m'],['rac','Raciocínio','m'],['det','Determinação','m']];
const AN={};ATT.forEach(([k,n])=>AN[k]=n);
const GRP={f:'Físicos',s:'Sociais',m:'Mentais'};
const SKL=[['arb','Armas Brancas','f'],['arf','Armas de Fogo','f'],['atl','Atletismo','f'],['bri','Briga','f'],['con','Condução','f'],['fur','Furtividade','f'],['lad','Ladroagem','f'],['ofi','Ofícios','f'],['sob','Sobrevivência','f'],
 ['ani','Empatia com Animais','s'],['eti','Etiqueta','s'],['inm','Intimidação','s'],['inu','Sagacidade','s'],['lid','Liderança','s'],['man','Manha','s'],['per','Performance','s'],['pes','Persuasão','s'],['sub','Subterfúgio','s'],
 ['cie','Ciência','m'],['eru','Erudição','m'],['fin','Finanças','m'],['inv','Investigação','m'],['med','Medicina','m'],['ocu','Ocultismo','m'],['pcp','Percepção','m'],['pol','Política','m'],['tec','Tecnologia','m']];
const SN={};SKL.forEach(([k,n])=>SN[k]=n);
const DISN={ani:'Animalismo',aus:'Auspícios',cel:'Celeridade',dom:'Dominação',for:'Fortitude',ofu:'Ofuscação',pot:'Potência',pre:'Presença',pro:'Proteanismo',fei:'Feitiçaria de Sangue',obl:'Oblívio',alq:'Alquimia Sangue-Ralo'};
const DISD={ani:'Laço com os animais e com a Besta de cada um.',aus:'Sentidos sobrenaturais, intuição e leitura de mentes.',cel:'Velocidade e reflexos além do humano.',dom:'Ordens hipnóticas pelo olhar e pela voz.',for:'Corpo e mente que resistem a quase tudo.',ofu:'Sumir das vistas e enganar a percepção.',pot:'Força física sobrenatural.',pre:'Atração, medo e fascínio que dobram vontades.',pro:'Mudar o corpo, ganhar garras e virar bicho ou névoa.',fei:'Magia do sangue dos feiticeiros.',obl:'Sombras e mortos. Não está no Livro Básico: anote os poderes do livro que usar.',alq:'Fórmulas dos sangues-ralos. Do nível 2 em diante, também imitam poderes de outras Disciplinas.'};
// poderes: [nível, nome, custo, parada, efeito, exige]
const POW={
 ani:[[1,'Famulus Enlaçado','Grátis','car+ani','Laço mental com um animal que bebeu o seu Sangue em três noites. Ele obedece ordens simples (Carisma + Empatia com Animais, Dificuldade 2) e Sussurros Selvagens e Comunhão de Espíritos não custam nada nele.'],
  [1,'Sentir a Besta','Grátis','det+D','Sente a Besta em mortais, vampiros e outros seres: se é hostil e se é sobrenatural. Contra Autocontrole + Subterfúgio. Também funciona sozinho, avisando de ameaças.'],
  [2,'Sussurros Selvagens','1 Checagem de Sangue','man+D','Conversa com animais e convoca os de um tipo que estejam por perto (Carisma + Animalismo para chamar). Uma Checagem por tipo de animal na cena; no famulus não custa nada.'],
  [3,'Enxame Não Vivo','Grátis','','Os poderes de Animalismo passam a valer para enxames de insetos, que podem até morar dentro do seu corpo.','Ofuscação 2'],
  [3,'Subjugar a Besta','1 Checagem de Sangue','car+D','Olho no olho, faz a Besta do alvo adormecer: mortais ficam apáticos; vampiros não usam Surto de Sangue, e um crítico acaba com o frenesi. Contra Vigor + Determinação.'],
  [3,'Suculência Animal','Grátis','','Sangue de animal sacia 1 de Fome a mais e conta a sua Potência de Sangue como 2 níveis menor para isso. Beber o próprio famulus sacia 4 de Fome.'],
  [4,'Comunhão de Espíritos','1 Checagem de Sangue','man+D','Passa a mente para o corpo de um animal (Dificuldade 4) enquanto o seu fica imóvel, como em Torpor. No famulus não custa nada.'],
  [5,'Controle Animal','2 Checagens de Sangue','car+D','Comanda todos os animais de um tipo que estejam presentes, até em ataques suicidas.'],
  [5,'Expulsar a Besta','1 Checagem de Sangue','rac+D','Em vez de resistir a um frenesi de fúria ou de terror, joga o frenesi para alguém por perto. Contra Autocontrole + Determinação. Não serve para frenesi de fome.']],
 aus:[[1,'Sentidos Aguçados','Grátis','','Soma Auspícios a todas as rolagens de percepção. Luz ou barulho fortes pedem Raciocínio + Determinação, ou −3 dados na percepção pelo resto da cena.'],
  [1,'Sentir o Invisível','Grátis','rac+D','Percebe o que está escondido por meios sobrenaturais: vampiros com Ofuscação, fantasmas, magia. Para procurar de propósito: Determinação + Auspícios.'],
  [2,'Premonição','Grátis ou 1 Checagem de Sangue','det+D','Pressentimentos que avisam do perigo ou mostram uma pista. Para provocar uma visão de propósito, faça uma Checagem de Sangue e role.'],
  [3,'Compartilhar os Sentidos','1 Checagem de Sangue','det+D','Vê, ouve e sente pelos sentidos de outra pessoa (Dificuldade 3). Precisa vê-la, a menos que ela tenha um pouco do seu Sangue no corpo.'],
  [3,'Perscrutar a Alma','1 Checagem de Sangue','int+D','Lê a aura: emoções, Ressonância, se é vampiro ou outro ser, se está sob magia, se cometeu Diablerie. Uma pergunta por ponto de margem. Contra Autocontrole + Subterfúgio.'],
  [4,'Toque do Espírito','1 Checagem de Sangue','int+D','Toca um objeto ou lugar e sente as emoções e cenas de quem o usou.'],
  [5,'Clarividência','1 Checagem de Sangue','int+D','Em transe, fica sabendo do que acontece numa área do tamanho de uma quadra.'],
  [5,'Possessão','2 Checagens de Sangue','det+D','Olho no olho, toma o corpo de um mortal enquanto o seu fica em transe. Contra Determinação + Inteligência. O Narrador pode dar Máculas.','Dominação 3'],
  [5,'Telepatia','1 Checagem de Sangue','det+D','Lê pensamentos e manda os seus para outra mente. Contra Raciocínio + Subterfúgio; contra um vampiro que não quer, gaste também 1 de Força de Vontade.']],
 cel:[[1,'Graça Felina','Grátis','','Passa sem rolar em testes de equilíbrio.'],
  [1,'Reflexos Rápidos','Grátis','','Sem penalidade para se defender de tiros sem cobertura e, a cada turno, uma ação pequena de graça (como recarregar).'],
  [2,'Rapidez','1 Checagem de Sangue','','Soma Celeridade a testes de Destreza fora do combate e, uma vez por turno, à defesa com Destreza + Atletismo.'],
  [3,'Piscadela','1 Checagem de Sangue','des+atl','Cobre até 50 metros em linha reta e ainda age no mesmo turno.'],
  [3,'Travessia','1 Checagem de Sangue','des+atl','Corre por paredes e até sobre a água por um trecho (Dificuldade 3 a 6).'],
  [4,'Elegância Direto da Fonte','1 Checagem de Sangue','','Quem bebe o seu Sangue ganha metade da sua Celeridade por uma noite.'],
  [4,'Mira Infalível','1 Checagem de Sangue','','O próximo ataque à distância é feito com Dificuldade 1 e o alvo não se defende.','Auspícios 2'],
  [5,'Fração de Segundo','1 Checagem de Sangue','','Muda o que o Narrador acabou de descrever: você age antes que aconteça.'],
  [5,'Golpe Relâmpago','1 Checagem de Sangue','','O próximo ataque com Briga ou Armas Brancas é feito com Dificuldade 1 e o alvo não se defende.']],
 dom:[[1,'Compelir','Grátis','car+D','Olho no olho, uma ordem curta, cumprida num turno. Contra Inteligência + Determinação (mortal desprevenido nem rola).'],
  [1,'Nublar Memória','Grátis','car+D','"Esqueça!": a vítima esquece os últimos minutos. Contra Raciocínio + Determinação.'],
  [2,'Dementação','1 Checagem de Sangue por cena','man+D','Numa conversa, causa dano superficial na Força de Vontade do alvo a cada turno. Contra Autocontrole + Inteligência.','Ofuscação 2'],
  [2,'Mesmerismo','1 Checagem de Sangue','man+D','Ordens mais longas e detalhadas. Contra Inteligência + Determinação.'],
  [3,'Diretriz Submersa','Grátis','','Uma ordem de Mesmerismo fica adormecida até um gatilho combinado.'],
  [3,'A Mente Esquecida','1 Checagem de Sangue','man+D','Reescreve memórias: uma a mais por ponto de margem. Contra Inteligência + Determinação.'],
  [4,'Racionalizar','Grátis','','A vítima acha que fez tudo por vontade própria.'],
  [5,'Decreto Terminal','Grátis','','As ordens podem levar a vítima a se ferir ou morrer.'],
  [5,'Manipulação em Massa','1 Checagem de Sangue a mais','man+D','Usa outro poder de Dominação em todo um grupo que olha para você.']],
 for:[[1,'Mente Inescrutável','Grátis','','Soma Fortitude para resistir a coerção, intimidação, sedução e controle da mente (inclusive Dominação e Presença).'],
  [1,'Resiliência','Grátis','','Soma Fortitude à sua Vitalidade (já entra na ficha).','',{vit:1}],
  [2,'Feras Tenazes','Grátis no famulus; 1 Checagem de Sangue nos outros','','Animais ganham Vitalidade a mais igual à sua Fortitude. Em outros animais além do famulus: Vigor + Animalismo, Dificuldade 3.','Animalismo 1'],
  [2,'Tenacidade','1 Checagem de Sangue','','Tira a Fortitude de todo dano superficial recebido, antes de dividir pela metade (fica no mínimo 1).'],
  [3,'Desafio à Perdição','1 Checagem de Sangue','','Transforma dano agravado igual à sua Fortitude em superficial (fogo, sol). Por reflexo, quando o perigo é inesperado: Raciocínio + Sobrevivência.'],
  [3,'Fortificar a Fachada Interior','Grátis','','Quem tenta ler a sua mente (Perscrutar a Alma, Telepatia) tem a Dificuldade aumentada em metade da sua Fortitude.'],
  [4,'Resistência Direto da Fonte','1 Checagem de Sangue','','Quem bebe o seu Sangue ganha metade da sua Fortitude por uma noite.'],
  [5,'Pele de Mármore','2 Checagens de Sangue','','Ignora a primeira fonte de dano físico de cada turno (fogo também; sol, não).'],
  [5,'Poder Vindo da Dor','1 Checagem de Sangue','','Ignora as penalidades de ferimento e ganha +1 num Atributo Físico para cada dano na Vitalidade.']],
 ofu:[[1,'Manto de Sombras','Grátis','','Parado e em silêncio, some na sombra ou atrás de algo.'],
  [1,'Silêncio da Morte','Grátis','','Os sons que você faz somem.'],
  [2,'Passagem Invisível','1 Checagem de Sangue','','Anda invisível, desde que ninguém esteja olhando para você.'],
  [3,'Fantasma na Máquina','Grátis','','A Ofuscação também vale em vídeo ao vivo; fotos e gravações ficam borradas.'],
  [3,'Máscara de Mil Faces','1 Checagem de Sangue','','Parece uma pessoa comum qualquer e pode conversar sem chamar atenção.'],
  [4,'Desaparecer','O do poder usado','rac+D','Usa Manto de Sombras ou Passagem Invisível mesmo sendo visto. Contra Raciocínio + Percepção.','Manto de Sombras'],
  [4,'Ocultar','1 Checagem de Sangue','int+D','Esconde um objeto, um carro ou uma casa pequena por uma noite.','Auspícios 3'],
  [5,'Disfarce do Impostor','1 Checagem de Sangue','rac+D','Copia a aparência de uma pessoa que estudou (Dificuldade 4). Para imitar a fala e o jeito: Manipulação + Performance.','Máscara de Mil Faces'],
  [5,'Ocultar o Grupo','1 Checagem de Sangue a mais','','Estende a sua Ofuscação a mais pessoas, uma quantidade igual ao seu Raciocínio.']],
 pot:[[1,'Corpo Letal','Grátis','','Ataques desarmados podem causar dano agravado a mortais e ignoram armadura.'],
  [1,'Salto Vertiginoso','Grátis','','Pula três vezes a sua Potência em metros para cima e cinco vezes para frente.'],
  [2,'Poderio','1 Checagem de Sangue','','Soma Potência ao dano desarmado e aos testes de Força; com Armas Brancas, metade.'],
  [3,'Alimentação Brutal','Grátis','','Drena um humano inteiro num turno; cada ponto de Fome saciado causa dano agravado na vítima.'],
  [3,'Centelha de Fúria','1 Checagem de Sangue','man+D','Incita fúria e violência. Contra um vampiro: Autocontrole + Inteligência, e ele testa frenesi de fúria.','Presença 3'],
  [3,'Pegada Sobrenatural','1 Checagem de Sangue','','Escala paredes e tetos e fica pendurado.'],
  [4,'Força Direto da Fonte','1 Checagem de Sangue','','Quem bebe o seu Sangue ganha metade da sua Potência por uma noite.'],
  [5,'Punho de Caim','1 Checagem de Sangue','','Por uma cena, Briga causa dano agravado também a vampiros.'],
  [5,'Terremoto','2 Checagens de Sangue','','Soco no chão: quem estiver a até 5 metros rola Destreza + Atletismo (Dificuldade 3) ou cai.']],
 pre:[[1,'Amedrontar','Grátis','','Soma Presença a Intimidação; quem quiser atacar você precisa de Determinação + Autocontrole (Dificuldade 2).'],
  [1,'Fascínio','Grátis','','Soma Presença a Persuasão, Performance e outros testes de Carisma. Quem percebe resiste com Autocontrole + Inteligência.'],
  [2,'Beijo Indelével','Grátis','','A mordida vicia: a vítima ganha bônus num Atributo Social e depois sofre a abstinência.'],
  [3,'Olhar Aterrorizante','1 Checagem de Sangue','car+D','Mostra a face de predador: mortais fogem, vampiros podem cair em Rötschreck. Contra Autocontrole + Determinação.'],
  [3,'Transe','1 Checagem de Sangue','car+D','Uma pessoa fica fascinada e você soma a sua Presença nos testes sociais contra ela. Contra Autocontrole + Raciocínio.'],
  [4,'Convocar','1 Checagem de Sangue','man+D','Chama alguém que já foi afetado pela sua Presença ou provou o seu Sangue. Contra Autocontrole + Inteligência.'],
  [4,'Voz Irresistível','Grátis','','A Dominação funciona só pela voz, sem olhar nos olhos (não por aparelhos).','Dominação 1'],
  [5,'Magnetismo de Estrela','1 Checagem de Sangue a mais','','Fascínio, Amedrontar e Transe funcionam em transmissões ao vivo.'],
  [5,'Majestade','2 Checagens de Sangue','car+D','Ninguém por perto ousa agir contra você. Contra Autocontrole + Determinação.']],
 pro:[[1,'Olhos da Besta','Grátis','','Enxerga no escuro total; +2 dados para intimidar mortais.'],
  [1,'Peso Pena','Grátis','','Fica leve: não se fere com quedas e colisões. Por reflexo: Raciocínio + Sobrevivência (Dificuldade 3).'],
  [2,'Armas Ferais','1 Checagem de Sangue','','Garras ou presas viram arma de Briga +2, e o dano superficial delas não é dividido pela metade.'],
  [3,'Fusão com a Terra','1 Checagem de Sangue','','Afunda na terra (não em concreto ou asfalto) e descansa lá dentro.'],
  [3,'Mudança de Forma','1 Checagem de Sangue','','Vira um animal do seu tamanho, como lobo ou cão.'],
  [4,'Metamorfose','1 Checagem de Sangue','','Mais uma forma animal, agora de qualquer tamanho.','Mudança de Forma'],
  [5,'Coração Vagante','Grátis','','O coração anda pelo peito: +3 na Dificuldade de quem tenta estacar você.'],
  [5,'Forma de Névoa','1 a 3 Checagens de Sangue','','Vira névoa e passa por frestas; só fogo, sol e ataques sobrenaturais ferem.']],
 fei:[[1,'Um Gosto por Sangue','Grátis','det+D','Prova uma gota e descobre a Ressonância, se o sangue é de vampiro e a Potência dele (Dificuldade 3).'],
  [1,'Vitae Corrosivo','1 ou mais Checagens de Sangue','','O seu Sangue corrói objetos e matéria morta.'],
  [2,'Extinguir Vitae','1 Checagem de Sangue','int+D','Aumenta a Fome de outro vampiro. Contra Vigor + Autocontrole.'],
  [3,'Picada de Escorpião','1 ou mais Checagens de Sangue','for+D','O Sangue vira veneno para lâminas, cuspe ou mordida. Contra Vigor + Ocultismo (ou Fortitude).'],
  [3,'Sangue Potente','1 Checagem de Sangue','det+D','Aumenta a sua Potência de Sangue em 1 por uma cena (2 num crítico). Dificuldade 2 + Potência de Sangue.'],
  [4,'Roubo de Vitae','1 Checagem de Sangue','rac+D','Puxa o sangue de um mortal pelo ar até a sua boca. Contra Raciocínio + Ocultismo.'],
  [5,'Caldeirão de Sangue','1 Checagem de Sangue e 1 Mácula','det+D','Tocando a vítima, ferve o sangue dela: dano agravado. Contra Autocontrole + Ocultismo (ou Fortitude).'],
  [5,'Carícia de Baal','1 ou mais Checagens de Sangue','for+D','Veneno como a Picada de Escorpião, mas com dano agravado. Contra Vigor + Ocultismo (ou Fortitude).']],
 obl:[],
 alq:[[1,'Longo Alcance','1 Checagem de Sangue','det+D','Move objetos e pessoas com a mente. Contra Força + Atletismo.'],
  [1,'Neblina','1 Checagem de Sangue','','Uma névoa cobre você: −2 dados para quem tenta ver ou atirar em você.'],
  [2,'Envolver','1 Checagem de Sangue','rac+D','Névoa que cega e sufoca um alvo. Contra Vigor + Sobrevivência.'],
  [3,'Defracionar','Destilação','','Elixir que deixa o sangue de bolsa capaz de saciar Fome.'],
  [3,'Hieros Gamos Profano','1 Checagem de Sangue','','Muda o corpo de quem bebe para a forma que deseja (Vigor + Determinação).'],
  [4,'Ímpeto Aéreo','1 Checagem de Sangue','for+D','Voa na velocidade de uma corrida.'],
  [5,'Despertar Adormecido','Destilação','','Elixir que acorda um vampiro do Torpor.']]};
// clãs: [id, nome, disciplinas, perdição, compulsão, resumo]
const CLA=[
 ['bru','Brujah',['cel','pot','pre'],'Fúria à flor da pele: tira dados iguais à Gravidade da Perdição das paradas para resistir a frenesi de fúria (fica no mínimo 1 dado).','Rebelião: precisa ir contra quem representa a ordem ou a autoridade na cena; até lá, −2 dados em tudo.','Rebeldes, idealistas e brigões.'],
 ['gan','Gangrel',['ani','for','pro'],'Traços animais: cada frenesi deixa aspectos de bicho (um por ponto de Gravidade da Perdição) que reduzem um Atributo, quase sempre Inteligência ou Manipulação, até a noite seguinte. Quem Curte a Onda pode ficar com um só.','Impulsos Ferais: por uma cena, −3 dados em rolagens com Manipulação e Inteligência, e só fala frases de uma palavra.','Andarilhos e sobreviventes, perto da Besta.'],
 ['mal','Malkaviano',['aus','dom','ofu'],'Mente partida: numa falha bestial ou Compulsão, perde dados iguais à Gravidade da Perdição em um tipo de parada (física, social ou mental, escolhido na criação) pelo resto da cena.','Delírio: por uma cena, −2 dados em rolagens com Destreza, Manipulação, Autocontrole e Raciocínio.','Videntes e loucos que enxergam demais.'],
 ['nos','Nosferatu',['ani','ofu','pot'],'Aparência monstruosa: têm o Defeito Repulsivo (••) e nunca sobem Visual. Tentar esconder a deformidade (até com Máscara de Mil Faces) tira dados iguais à Gravidade da Perdição.','Criptofilia: obcecado por um segredo; −2 dados em tudo que não for descobri-lo.','Espiões deformados que vivem nos esgotos.'],
 ['tor','Toreador',['aus','cel','pre'],'Estetas: em lugares sem beleza, as paradas de Disciplina perdem dados iguais à Gravidade da Perdição.','Obsessão: fica preso a algo belo; −2 dados em tudo que não for aquilo, até não conseguir mais vê-lo ou a cena acabar.','Artistas e amantes da beleza.'],
 ['tre','Tremere',['aus','dom','fei'],'Sangue mudado: não criam Laço de Sangue com vampiros, e mortais e carniçais precisam beber vezes a mais (iguais à Gravidade da Perdição) para o Laço se formar.','Perfeccionismo: −2 dados até conseguir uma vitória crítica na tarefa; a penalidade cai 1 a cada nova tentativa.','Feiticeiros de uma Casa caída.'],
 ['ven','Ventrue',['dom','for','pre'],'Paladar exigente: só se alimentam de um tipo de pessoa. Para beber de outra, gastam Força de Vontade igual à Gravidade da Perdição. Determinação + Percepção (Dificuldade 4) diz se o sangue serve.','Arrogância: alguém precisa obedecer a uma ordem sua (sem usar poderes); −2 dados em tudo que não for mandar.','Nobres e líderes da Camarilla.'],
 ['ban','Banu Haqim',['cel','ofu','fei'],'Vício em sangue de vampiro: provar vitae de outro exige teste para não continuar bebendo.','Julgamento: precisa punir quem quebrou o seu código.','Juízes e assassinos. Clã de outro livro: confira perdição e compulsão nele.'],
 ['min','Ministério',['ofu','pre','pro'],'Abominam a luz: luz forte tira dados e o sol fere mais.','Transgressão: precisa levar alguém a quebrar um limite.','Tentadores e cultistas. Clã de outro livro: confira perdição e compulsão nele.'],
 ['las','Lasombra',['dom','obl','pot'],'Sem reflexo: aparecem distorcidos em espelhos e câmeras, e a tecnologia falha perto deles.','Crueldade: precisa ferir ou rebaixar alguém.','Senhores das sombras. Clã de outro livro: confira perdição e compulsão nele.'],
 ['hec','Hecata',['aus','for','obl'],'Mordida dolorosa: a vítima sente dor em vez de prazer e luta.','Curiosidade Mórbida: precisa descobrir como algo ou alguém morreu.','Necromantes e famílias de mortos. Clã de outro livro: confira perdição e compulsão nele.'],
 ['tzi','Tzimisce',['ani','dom','pro'],'Apego à terra: precisa dormir perto do que considera seu, ou acorda ferido na Força de Vontade.','Cobiça: precisa tomar posse de algo ou alguém.','Senhores da carne e do território. Clã de outro livro: confira perdição e compulsão nele.'],
 ['rav','Ravnos',['ani','ofu','pre'],'Sem morada: o sol os queima com mais força se dormirem no mesmo lugar várias vezes.','Tentação: precisa correr um risco desnecessário.','Andarilhos e ilusionistas. Clã de outro livro: confira perdição e compulsão nele.'],
 ['sal','Salubri',['aus','dom','for'],'Terceiro olho: abre ao usar poderes e o seu sangue é cobiçado por outros vampiros.','Afetividade: precisa ajudar quem sofre por perto.','Curandeiros caçados. Clã de outro livro: confira perdição e compulsão nele.'],
 ['cai','Caitiff',[],'Sem perdição de clã, mas começam com o Defeito Suspeito (•), não podem ter Status na criação e o Narrador pode tirar 1 ou 2 dados de testes sociais com outros vampiros.','Sem compulsão de clã: use as gerais (Fome, Dominância, Dano, Paranoia).','Vampiros sem clã. Escolha duas Disciplinas quaisquer; subir uma custa nível novo × 6.'],
 ['sr','Sangue-Ralo',['alq'],'Sangue fraco: Potência de Sangue 0, sofrem dano como mortais, o sol causa só 1 de dano superficial por turno, não criam Laço nem carniçais e só entram em frenesi por meios sobrenaturais.','Sem compulsão de clã.','Vampiros da 14ª à 16ª geração, quase humanos. Usam a Alquimia Sangue-Ralo.']];
const CL=id=>CLA.find(x=>x[0]===id)||null;
// predadores: [nome, parada de caça, resumo]
const PRED=[['Consensualista','man+pes','Só bebe com permissão, de quem aceita doar.','Especialização: Medicina (Flebotomia) ou Persuasão (Bolsas). +1 em Auspícios ou Fortitude. +1 de Humanidade. Defeitos: Segredo Sombrio (•) Quebrador da Máscara e Alimentação (•) Exclusão de Presa (sem consentimento).'],
 ['Fazendeiro','aut+ani','Só se alimenta de animais. Ventrue não podem, nem quem tem Potência de Sangue 3 ou mais.','Especialização: Empatia com Animais (animal específico) ou Sobrevivência (Caça). +1 em Animalismo ou Proteanismo. +1 de Humanidade. Defeito: Alimentação (••) Fazendeiro.'],
 ['Osíris','man+sub','Bebe dos fãs ou fiéis do seu culto ou da sua fama. Também pode caçar com Intimidação + Fama.','Especialização: Ocultismo (tradição específica) ou Performance (área de entretenimento). +1 em Feitiçaria de Sangue (só Tremere) ou Presença. 3 pontos entre Fama e Rebanho. 2 pontos entre os Defeitos Inimigos e Míticos.'],
 ['Sacoleiro','int+_man','Rouba, compra ou consegue sangue de bolsa em vez de caçar. Ventrue não podem.','Especialização: Ladroagem (Abrir Fechaduras) ou Manha (Mercado Negro). +1 em Feitiçaria de Sangue (só Tremere) ou Ofuscação. Qualidade Alimentação (•••) Esôfago de Ferro. Defeito Inimigo (••).'],
 ['Sandman','des+fur','Bebe de pessoas dormindo.','Especialização: Medicina (Anestésicos) ou Furtividade (Invasão). +1 em Auspícios ou Ofuscação. +1 em Recursos.'],
 ['Sanguessuga','man+sub','Bebe de outros vampiros, o que é proibido e perigoso. O Narrador não deve resumir essa caça a uma rolagem.','Especialização: Briga (Membros) ou Furtividade (contra Membros). +1 em Celeridade ou Proteanismo. −1 de Humanidade. +1 de Potência de Sangue. Defeitos: Segredo Sombrio (••) Diablerista ou Segregado (••), e Alimentação (••) Exclusão de Presa (mortais).'],
 ['Scene Queen','man+pes','Caça numa cena ou subcultura em que tem status.','Especialização: Etiqueta, Liderança ou Manha (cena específica). +1 em Dominação ou Potência. Fama (•) e Contatos (•). Defeito: Influência (•) Rejeitado fora da sua cena, ou Alimentação (•) Exclusão de Presa (outra subcultura).'],
 ['Sereia','car+sub','Seduz e bebe durante encontros.','Especialização: Persuasão (Sedução) ou Subterfúgio (Sedução). +1 em Fortitude ou Presença. Qualidade Visual (••) Belo. Defeito Inimigo (•): um amante desprezado ou ciumento.'],
 ['Trinchador','man+sub','Vive perto de uma família ou de amigos mortais e se alimenta deles em segredo.','Especialização: Persuasão (Gaslighting) ou Subterfúgio (Encobrimento). +1 em Dominação ou Animalismo. Defeito Segredo Sombrio (•) Trinchador. Rebanho (••).'],
 ['Vira-lata','for+bri','Caça na marra: persegue, ataca e bebe à força.','Especialização: Intimidação (Assalto à Mão Armada) ou Briga (Agarramento). +1 em Celeridade ou Potência. −1 de Humanidade. 3 pontos em Contatos criminosos.']];
// nomes antigos (antes de revisar com o livro) -> nomes do livro
const VREN={'Vínculo Famulus':'Famulus Enlaçado','Sussurros Ferais':'Sussurros Selvagens','Acalmar a Besta':'Subjugar a Besta','Colmeia Morta-Viva':'Enxame Não Vivo','Subjugar o Espírito':'Comunhão de Espíritos','Domínio Animal':'Controle Animal','Ler a Alma':'Perscrutar a Alma','Ligeireza':'Rapidez','Piscar':'Piscadela','Gole de Elegância':'Elegância Direto da Fonte','Mesmerizar':'Mesmerismo','Demência':'Dementação','Mente Esquecida':'A Mente Esquecida','Mente Inabalável':'Mente Inescrutável','Bestas Resistentes':'Feras Tenazes','Desafiar a Perdição':'Desafio à Perdição','Fortificar a Fachada':'Fortificar a Fachada Interior','Gole de Resistência':'Resistência Direto da Fonte','Carne de Mármore':'Pele de Mármore','Força da Dor':'Poder Vindo da Dor','Manto das Sombras':'Manto de Sombras','Passagem Despercebida':'Passagem Invisível','Máscara das Mil Faces':'Máscara de Mil Faces','Ocultar a Reunião':'Ocultar o Grupo','Salto Prodigioso':'Salto Vertiginoso','Proeza':'Poderio','Fagulha de Fúria':'Centelha de Fúria','Gole de Força':'Força Direto da Fonte','Abalo Sísmico':'Terremoto','Admiração':'Fascínio','Intimidar':'Amedrontar','Beijo Persistente':'Beijo Indelével','Encantamento':'Transe','Magnetismo Estelar':'Magnetismo de Estrela','Peso da Pluma':'Peso Pena','Fundir-se à Terra':'Fusão com a Terra','Mudar de Forma':'Mudança de Forma','O Coração Desacorrentado':'Coração Vagante','Vitae Corrosiva':'Vitae Corrosivo','Gosto de Sangue':'Um Gosto por Sangue','Sangue de Potência':'Sangue Potente','Toque do Escorpião':'Picada de Escorpião',
 'Gato de Rua':'Vira-lata','Ensacador':'Sacoleiro','Cutelo':'Trinchador','Consensual':'Consensualista','Rainha da Cena':'Scene Queen'};
// Potência de Sangue: [surto, dano recuperado por Checagem, bônus de poder, rerrolagem de Checagem até o nível, gravidade da perdição, penalidade de alimentação]
const BP=[[1,1,0,0,0,'Nenhuma'],[2,1,0,1,2,'Nenhuma'],[2,2,1,1,2,'Sangue animal ou de bolsa sacia só metade da Fome'],[3,2,1,2,3,'Sangue animal ou de bolsa não sacia Fome'],[3,3,2,2,3,'Sangue animal ou de bolsa não sacia Fome; humanos saciam 1 a menos'],[4,3,2,3,4,'Sangue animal ou de bolsa não sacia Fome; humanos saciam 1 a menos; abaixo de Fome 2 só drenando e matando'],[4,3,3,3,4,'Sangue animal ou de bolsa não sacia Fome; humanos saciam 2 a menos; abaixo de Fome 2 só drenando e matando'],[5,3,3,4,5,'Humanos saciam 2 a menos; abaixo de Fome 2 só drenando e matando'],[5,4,4,4,5,'Humanos saciam 2 a menos; abaixo de Fome 3 só drenando e matando'],[6,4,4,5,6,'Humanos saciam 2 a menos; abaixo de Fome 3 só drenando e matando'],[6,5,5,5,6,'Humanos saciam 3 a menos; abaixo de Fome 3 só drenando e matando']];
const GEN=[['16','16ª (sangue-ralo)'],['15','15ª (sangue-ralo)'],['14','14ª (sangue-ralo)'],['13','13ª (neófito)'],['12','12ª (neófito)'],['11','11ª (ancillae)'],['10','10ª (ancillae)'],['9','9ª'],['8','8ª'],['7','7ª'],['6','6ª'],['5','5ª'],['4','4ª']];
const COND=['Debilitado (Vitalidade)','Debilitado (Força de Vontade)','Em frenesi','Em frenesi de terror (Rötschreck)','Torpor','Caído','Agarrado','Atordoado','Cego','Laço de Sangue','Dominado','Exposto ao sol'];
const REG=[
 ['Rolagem e sucessos','Junte um Atributo e uma Habilidade (ou uma Disciplina) e role essa quantidade de d10. Cada dado com 6 ou mais é um sucesso. Você passa se tiver sucessos iguais ou maiores que a Dificuldade. A margem são os sucessos que sobram. Nenhuma parada fica abaixo de 1 dado.'],
 ['Crítico','Cada par de 10 vale 4 sucessos no total (os dois 10 contam 2 cada). Uma rolagem que passa com um par de 10 é uma vitória crítica.'],
 ['Dados de Fome','Uma parte da parada é trocada por dados de Fome, um para cada ponto de Fome (os vermelhos). Se um 10 de Fome fizer parte de um crítico, é um crítico bestial: você consegue, mas do jeito da Besta. Se você falhar e houver um 1 nos dados de Fome, é uma falha bestial: Compulsão, perda de Vantagem, dano ou mais Fome. Força de Vontade não rola de novo os dados de Fome, e eles não entram em Checagens, Força de Vontade nem Humanidade.'],
 ['Força de Vontade','Gaste 1 ponto (dano superficial) para rolar de novo até 3 dados comuns. Força de Vontade = Autocontrole + Determinação. No começo da sessão, cura dano superficial igual ao maior entre Autocontrole e Determinação; agir pela Ambição cura 1 agravado.'],
 ['Checagem de Sangue','Para usar a maioria dos poderes, Surto de Sangue, Rubor de Vida, curar ou despertar, role 1 dado: com 6 ou mais nada acontece; com 5 ou menos a Fome sobe 1. Com Fome 5 não dá para fazer de propósito; se for obrigado e falhar, faça um teste de frenesi de fome (Dificuldade 4). Se a Checagem de despertar passaria de 5, você entra em Torpor.'],
 ['Fome','Vai de 0 a 5. Alguns goles de um humano saciam 1; o máximo sem ferir é 2; Fome 0 só drenando e matando um humano. Animais e bolsas dependem da Potência de Sangue.'],
 ['Despertar','Toda noite, ao acordar, faça uma Checagem de Sangue. Acordar de dia pede um teste de Humanidade (Dificuldade 3 a 5); de dia, nenhuma parada passa do valor da sua Humanidade.'],
 ['Vitalidade e dano','Vitalidade = Vigor + 3. Dano superficial (barra) contra vampiro é dividido por 2, arredondando para cima. Dano agravado (X) vem de fogo, sol, presas e garras. Com a trilha cheia você fica Debilitado (−2 dados nas paradas físicas) e cada novo dano transforma um superficial em agravado. Trilha toda agravada: Torpor.'],
 ['Curar com sangue','Uma Checagem de Sangue por turno cura dano superficial de Vitalidade conforme a Potência de Sangue. Dano agravado: um ponto por noite, com três Checagens de Sangue além da de despertar.'],
 ['Surto de Sangue','Faça uma Checagem de Sangue para somar dados conforme a Potência de Sangue a uma rolagem com Atributo. Não vale em rolagens de Força de Vontade, de Humanidade nem em testes que duram mais de uma cena.'],
 ['Rubor de Vida','Uma Checagem de Sangue faz você parecer vivo pelo resto da noite: coração, calor, respiração, comer sem vomitar por uma hora e usar tela de celular.'],
 ['Humanidade e Máculas','Quebrar um Princípio da crônica dá Máculas (menos se foi por uma Convicção); ferir ou perder um Pilar também. No fim da sessão, quem tem Máculas faz o teste de Remorso: role dados iguais às caixas vazias de Humanidade (mínimo 1). Sem nenhum sucesso, perde 1 de Humanidade. As Máculas somem depois. Mais Máculas que caixas vazias: Debilitado e dano agravado na Força de Vontade.'],
 ['Frenesi','Para resistir, role Força de Vontade atual + Humanidade ÷ 3. Falhar faz a Besta tomar conta: fúria, fome ou terror (Rötschreck). Você pode Curtir a Onda: entra no frenesi sem rolar, mas ainda controla o personagem. Em frenesi, só usa Disciplinas físicas.'],
 ['Compulsões','Uma falha ou um crítico bestial pode trazer uma Compulsão. Role 1d10: 1 a 3 Fome, 4 e 5 Dominância, 6 e 7 Dano, 8 e 9 Paranoia, 10 a do clã. Até cumprir, −2 dados em tudo que não for ela. Força de Vontade não tira a Compulsão.'],
 ['Criação de personagem','Atributos: um em 4, três em 3, quatro em 2 e um em 1. Habilidades: Pau pra Toda Obra (1×3, 8×2, 10×1), Equilibrado (3×3, 5×2, 7×1) ou Especialista (1×4, 3×3, 3×2, 3×1), com especialização grátis em Erudição, Ofícios, Performance e Ciência e mais uma à escolha. Disciplinas: 2 em uma do clã e 1 em outra do clã. Vantagens: 7 pontos; Defeitos: pelo menos 2. Humanidade 7. Potência de Sangue: 1 na 12ª e 13ª geração, 2 na 10ª e 11ª, 0 nos sangues-ralos.'],
 ['Experiência (custo)','Atributo: nível novo × 5. Habilidade: nível novo × 3. Especialização: 3. Disciplina do clã: nível novo × 5. Outra Disciplina: nível novo × 7 (Caitiff: × 6). Ritual: nível × 3. Fórmula Sangue-Ralo: nível × 3. Potência de Sangue: nível novo × 10. Vantagem: 3 por ponto.']];
// rituais de Feitiçaria de Sangue do Livro Básico (para sugerir nomes)
const RIT=[[1,'Aderência do Inseto'],[1,'Caminho do Sangue'],[1,'Criar Pedra de Sangue'],[1,'Despertar com o Frescor do Anoitecer'],[1,'Proteção contra Carniçais'],[2,'Círculo de Proteção contra Carniçais'],[2,'Comunicação com o Senhor do Membro'],[2,'Iluminar o Rastro da Presa'],[2,'Olhos de Babel'],[2,'Proteção contra Espíritos'],[2,'Verdade do Sangue'],[3,'Andarilho do Fogo'],[3,'O Chamado de Dagon'],[3,'Círculo de Proteção contra Espíritos'],[3,'Deflecção da Ruína de Madeira'],[3,'Essência do Ar'],[3,'Proteção contra Lupinos'],[4,'Círculo de Proteção contra Lupinos'],[4,'Coração de Pedra'],[4,'Defesa do Refúgio Sagrado'],[4,'Olhos do Falcão Noturno'],[4,'Passagem Incorpórea'],[4,'Proteção contra Cainitas'],[5,'Círculo de Proteção contra Cainitas'],[5,'Fuga para o Verdadeiro Santuário'],[5,'Fuste de Extinção Tardia']];
const VTABS=[['geral','Ficha'],['att','Atributos'],['dis','Disciplinas'],['van','Vantagens'],['pers','Personagem'],['liv','Regras']];
// ---------- ficha ----------
const vNovo=()=>({id:vUid(),sis:'vm',v:1,nome:'',jogador:'',cla:'bru',ger:'13',bp:1,hum:7,fome:1,a:{for:1,des:1,vig:1,car:1,man:1,aut:1,int:1,rac:1,det:1}});
const vFix=c=>{c.sis='vm';
 ['nome','jogador','cronica','conceito','senhor','ambicao','desejo','pred','seita','idade','morte','notas','apar','pron','hist','esp'].forEach(k=>{c[k]??=''});
 if(!CL(c.cla))c.cla='bru';c.ger=String(c.ger||'13');
 c.a??={};ATT.forEach(([k])=>{c.a[k]=cl(n0(c.a[k]??1)||1,1,5)});
 c.p??={};SKL.forEach(([k])=>{c.p[k]=cl(n0(c.p[k]),0,5)});
 c.e??={};SKL.forEach(([k])=>{c.e[k]=String(c.e[k]||'')});
 c.bp=cl(n0(c.bp),0,10);c.hum=cl(n0(c.hum??7),0,10);c.man=cl(n0(c.man),0,10);c.fome=cl(n0(c.fome),0,5);
 c.vt??={};c.vt.s=nn(c.vt.s);c.vt.a=nn(c.vt.a);c.fv??={};c.fv.s=nn(c.fv.s);c.fv.a=nn(c.fv.a);
 c.x??={};['vit','fv'].forEach(k=>{c.x[k]=n0(c.x[k])});
 c.xp=nn(c.xp);c.xpg=nn(c.xpg);
 if(VREN[c.pred])c.pred=VREN[c.pred];
 if(!Array.isArray(c.dis))c.dis=[];c.dis=c.dis.filter(x=>x&&DISN[x.id]).map(x=>({id:x.id,nv:cl(n0(x.nv),0,5),p:Array.isArray(x.p)?x.p.map(n=>VREN[n]||String(n)):[],px:Array.isArray(x.px)?x.px.filter(Boolean).map(y=>({n:String(y.n||''),lv:cl(n0(y.lv)||1,1,5),t:String(y.t||'')})):[]}));
 ['van','def','ant','conv','pedra','cond','inv','rit'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});
 return c};
const dLv=(c,id)=>{const x=c.dis.find(y=>y.id===id);return x?x.nv:0};
const fortiOn=c=>{const x=c.dis.find(y=>y.id==='for');return x&&x.p.includes('Resiliência')?x.nv:0};
function vCalc(c){const R={};
 R.vitMax=Math.max(1,c.a.vig+3+fortiOn(c)+c.x.vit);
 R.fvMax=Math.max(1,c.a.aut+c.a.det+c.x.fv);
 const fx=t=>{const s=Math.min(t.s,99),a=Math.min(t.a,99);return {s,a}};
 R.vt=fx(c.vt);R.fv=fx(c.fv);
 const fit=(t,m)=>{let a=Math.min(t.a,m),s=Math.min(t.s,m-a);return {s,a}};
 R.vt=fit(R.vt,R.vitMax);R.fv=fit(R.fv,R.fvMax);
 R.vitAt=R.vitMax-R.vt.s-R.vt.a;R.fvAt=R.fvMax-R.fv.s-R.fv.a;
 R.debV=R.vitAt<=0;R.debF=R.fvAt<=0;R.torpor=R.vt.a>=R.vitMax;
 R.B=BP[cl(c.bp,0,10)];
 R.C=CL(c.cla);R.clanD=R.C?R.C[2]:[];
 R.xpL=Math.max(0,c.xp-c.xpg);
 R.huV=Math.max(0,10-c.hum-c.man);R.degen=c.man>10-c.hum;
 R.frz=R.fvAt+Math.floor(c.hum/3);
 c._c={vitMax:R.vitMax,fvMax:R.fvMax,cn:(R.C?R.C[1]:''),bp:c.bp,hum:c.hum,fome:c.fome};
 return R}
// ---------- dano ----------
const hurt=(t,max,n,agg)=>{let free=Math.max(0,max-t.s-t.a);const put=Math.min(n,free),r=n-put;if(agg)t.a+=put;else t.s+=put;
 if(r>0){const cv=Math.min(r,t.s);t.s-=cv;t.a+=cv}t.a=Math.min(t.a,max);t.s=Math.min(t.s,max-t.a)};
const heal=(t,n,agg)=>{if(agg)t.a=Math.max(0,t.a-n);else t.s=Math.max(0,t.s-n)};
// ---------- rolagens ----------
const tone=r=>r.bes?'fail':r.crit?'crit':'';
function vRoll(c,t,pool,o={}){pool=Math.max(1,n0(pool));const hg=o.noh?0:Math.min(c.fome,pool);
 const dice=Array.from({length:pool},(_,i)=>({f:10,v:d10(),h:i>=pool-hg}));
 show(c,t,dice,o)}
function score(dice,dif){let s=dice.filter(x=>x.v>=6).length;const tens=dice.filter(x=>x.v===10),pr=Math.floor(tens.length/2);s+=pr*2;
 const crit=pr>0,messy=crit&&tens.some(x=>x.h),one=dice.some(x=>x.h&&x.v===1);
 const ok=dif?s>=dif:s>0;return {s,crit,messy,one,ok,bes:!ok&&one}}
function show(c,t,dice,o){const r=score(dice,o.dif||0);const hg=dice.filter(x=>x.h).length;
 let note=r.messy?'Crítico bestial! Consegue, mas do jeito da Besta.':r.crit?'Sucesso crítico!':'';
 if(!r.ok)note=r.one?'Falha bestial: um 1 na Fome. A Besta age (compulsão ou frenesi).':(o.dif?'Falhou.':'Nenhum sucesso.');
 else if(o.dif){const m=r.s-o.dif;note=(note?note+' · ':'')+'Passou'+(m?' com margem '+m:'')}
 if(o.note)note=(note?note+' · ':'')+o.note;
 const sub=dice.length+' dado'+(dice.length>1?'s':'')+(hg?' · '+hg+' de Fome':'')+(o.dif?' · dificuldade '+o.dif:'')+' · sucessos';
 const can=!o.nowp&&dice.some(x=>!x.h&&x.v<6);
 const rr=can?{l:'Força de Vontade: rolar de novo até 3',fn:()=>{const R=vCalc(c);if(R.fvAt<=0){toast('Sem Força de Vontade');return}hurt(c.fv,R.fvMax,1,false);save();vRender();
  let k=0;const nd=dice.map(x=>{if(!x.h&&x.v<6&&k<3){k++;return {f:10,v:d10(),h:false}}return x});show(c,t+' (de novo)',nd,Object.assign({},o,{nowp:1}))}}:null;
 if(window.fcRoll)fcRoll({t,d:dice,max:16,tot:r.s,sub,note,tone:tone(r),rr,sys:'vm'});else toast(t+': '+r.s+' sucessos');
 return r}
// Checagem de Sangue: devolve true se fez a rolagem
function rouse(c,lab,n=1,lv=0){const R=vCalc(c);let up=0;const ds=[];
 for(let i=0;i<n;i++){if(c.fome>=5){toast('Fome 5: não dá para fazer Checagem de Sangue de propósito. Se for obrigado, teste frenesi de fome (Dificuldade 4).');break}
  let v=d10();if(v<6&&lv&&lv<=R.B[3]){const w=d10();ds.push({f:10,v,h:false});v=Math.max(v,w)}
  ds.push({f:10,v,h:true});if(v<6){c.fome=Math.min(5,c.fome+1);up++}}
 if(!ds.length)return false;save();vRender();
 if(window.fcRoll)fcRoll({t:'Checagem de Sangue'+(lab?' · '+lab:''),d:ds,tot:up?'+'+up:'0',sub:'Fome subiu',note:up?'A Fome subiu para '+c.fome+'.':'A Fome continua em '+c.fome+'.',tone:up?'fail':'',sys:'vm'});
 return true}
// ---------- pedacinhos ----------
const vBox=(t,h,cls='')=>`<section class="box ${cls}"><span class="lb ct">${t}</span>${h}</section>`;
const vIn=(lb,p,v,o={})=>`<div${o.cls?` class="${o.cls}"`:''}><label>${lb}</label><input data-vk="${p}"${o.n?' data-vn="1" type="number" inputmode="numeric"':''} value="${esc(v??'')}"${o.ph?` placeholder="${esc(o.ph)}"`:''}></div>`;
const vTx=(lb,p,v,ph='',r=3)=>`<div>${lb?`<label>${lb}</label>`:''}<textarea data-vk="${p}" rows="${r}" placeholder="${esc(ph)}">${esc(v||'')}</textarea></div>`;
const vSel=(p,v,opts,lb)=>`<select data-vk="${p}"${lb?` aria-label="${esc(lb)}"`:''}>${opts.map(o=>{const [k,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(k)}"${String(v)===String(k)?' selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const dots=(p,v,max,lb,min=0)=>`<span class="vdots" role="group" aria-label="${esc(lb)}: ${v}">${Array.from({length:max},(_,i)=>`<button type="button" class="vd${i<v?' on':''}" data-vx="dot" data-p="${p}" data-v="${i+1}" data-m="${min}" aria-label="${esc(lb)} ${i+1}"></button>`).join('')}</span>`;
const track=(t,max,k,lb)=>`<div class="vtrk" role="img" aria-label="${esc(lb)}: ${max-t.s-t.a} de ${max}">${Array.from({length:max},(_,i)=>{const cls=i<t.a?'a':i<t.a+t.s?'s':'';return `<i class="${cls}"></i>`}).join('')}</div>`;
const vTheme=on=>{const L=document.documentElement.classList;L.toggle('vm',!!on);if(on){L.remove('hubm','cl','rup','op','fm','opr','dnd','ij','fu','rn')}};
const vTxt=t=>String(t||'').split('\n').filter(l=>l.trim()).map(l=>`<p>${esc(l)}</p>`).join('');
const vDet=(n,t,o={})=>`<details class="ydet"${o.open?' open':''}><summary><span class="ydn"><b>${esc(n)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>${o.right||''}</summary><div class="ytx">${o.html||vTxt(t)}</div></details>`;
const NOTA=`<p class="zsrd">Vampiro: A Máscara e World of Darkness são marcas da Paradox Interactive AB; a edição brasileira é da Galápagos Jogos. Esta é uma ficha não oficial, feita por fãs, sem parceria nem aprovação. Os textos são resumos com palavras próprias para consulta na mesa; o livro tem as regras completas.</p>`;
const poolTx=(p,did)=>p?p.split('+').map(x=>x==='D'?DISN[did]:x[0]==='_'?SN[x.slice(1)]:AN[x]||SN[x]||x).join(' + '):'';
const poolN=(c,p,did)=>p?p.split('+').reduce((s,x)=>s+(x==='D'?dLv(c,did):x[0]==='_'?c.p[x.slice(1)]||0:c.a[x]!=null&&AN[x]?c.a[x]:c.p[x]||0),0):0;
const pen=(c,R,k)=>{let m=0;const g=(ATT.find(x=>x[0]===k)||SKL.find(x=>x[0]===k)||[])[2];if(R.debV&&g==='f')m+=2;if(R.debF&&(g==='s'||g==='m'))m+=2;return m};
// ---------- telas ----------
function vmHome(){SYS='vm';vTheme(true);vc=null;VL.solo=false;vPkClose();
 $('#ttl').textContent='Vampiro: A Máscara';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');const n=$('#nav');n.hidden=true;n.classList.remove('ynav');
 const L=db.filter(x=>x.sis==='vm');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-vx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-vx="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Regras, clãs e disciplinas</b><small>Clãs, Disciplinas e poderes do Livro Básico, predadores e Potência de Sangue</small></span></button>`+(typeof bkBanner==='function'?bkBanner():'')+
  (L.length?L.map(c=>{vFix(c);const k=CL(c.cla);return `<div class="card" data-vx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${esc([k&&k[1],c.conceito].filter(Boolean).join(' · '))||'Vampiro'}</div></div><button class="btn" data-vx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${VARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar o seu vampiro.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',NOTA+(typeof bkFoot==='function'?bkFoot():''))}
function vRender(){const c=vc;if(!c&&!VL.solo)return;SYS='vm';vTheme(true);
 const n=$('#nav');
 if(VL.solo){$('#ttl').textContent='Regras';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=VTABS.map(([k,l])=>`<button data-vx="tab" data-k="${k}" class="${VT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 const y=window.scrollY;
 if(VL.solo){$('#app').innerHTML=vLiv();return}
 vFix(c);const R=vCalc(c);
 $('#app').innerHTML=VT==='geral'?vGeral(c,R):VT==='att'?vAtt(c,R):VT==='dis'?vDis(c,R):VT==='van'?vVan(c,R):VT==='pers'?vPers(c,R):vLiv();
 window.scrollTo(0,y);if(VPK)vPkDraw()}
function vGeral(c,R){let h=window.mesaRow?mesaRow(c):'';const C=R.C;
 h+=vBox('Vampiro',`${vIn('Nome','nome',c.nome)}<div class="g2">${vIn('Jogador','jogador',c.jogador)}${vIn('Crônica','cronica',c.cronica)}</div>
  <div class="g2"><div><label>Clã</label>${vSel('cla',c.cla,CLA.map(x=>[x[0],x[1]]),'Clã')}</div><div><label>Geração</label>${vSel('ger',c.ger,GEN,'Geração')}</div></div>
  <div class="g2">${vIn('Conceito','conceito',c.conceito,{ph:'Ex.: Jornalista caída em desgraça'})}<div><label>Predador</label>${vSel('pred',c.pred,[['','—'],...PRED.map(p=>[p[0],p[0]])],'Tipo de predador')}</div></div>
  <div class="g2">${vIn('Senhor','senhor',c.senhor,{ph:'Quem criou você'})}${vIn('Seita','seita',c.seita,{ph:'Camarilla, Anarquistas…'})}</div>
  <div class="g2">${vIn('Ambição','ambicao',c.ambicao,{ph:'Objetivo de longo prazo'})}${vIn('Desejo','desejo',c.desejo,{ph:'O que quer nesta sessão'})}</div>`);
 // Fome
 h+=vBox('Fome',`<div class="vhung" role="group" aria-label="Fome ${c.fome} de 5">${[1,2,3,4,5].map(i=>`<button type="button" class="vdrop${i<=c.fome?' on':''}" data-vx="fome" data-v="${i}" aria-label="Fome ${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C9 7.4 5.5 11 5.5 15a6.5 6.5 0 0 0 13 0c0-4-3.5-7.6-6.5-12.5z"/></svg></button>`).join('')}<b class="vhn">${c.fome}</b></div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn r" data-vx="rouse">Checagem de Sangue</button><button type="button" class="btn" data-vx="blush">Rubor de Vida</button><button type="button" class="btn" data-vx="feed">Alimentar-se</button><button type="button" class="btn${VSURGE?' r':''}" data-vx="surge" aria-pressed="${VSURGE}">Surto de Sangue${VSURGE?' ligado':''}</button></div>
  <p class="ytip">Cada ponto de Fome vira um dado vermelho nas rolagens. ${VSURGE?'O Surto soma +'+R.B[0]+' dados na próxima rolagem (a Checagem de Sangue é feita na hora).':'Surto de Sangue: Checagem de Sangue para somar +'+R.B[0]+' dados a uma rolagem.'}</p>`);
 // Vitalidade e Força de Vontade
 const trk=(lb,t,max,at,k,deb)=>`<div class="vtr"><div class="vtrh"><b>${lb}</b><span class="mut">${at} de ${max}</span>${deb?`<span class="vbad">${k==='vt'&&R.torpor?'Torpor':'Debilitado'}</span>`:''}</div>${track(t,max,k,lb)}
  <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button type="button" class="btn" data-vx="dmg" data-k="${k}">Sofrer dano</button><button type="button" class="btn" data-vx="cure" data-k="${k}">Curar</button></div></div>`;
 h+=vBox('Vitalidade e Força de Vontade',`${trk('Vitalidade',R.vt,R.vitMax,R.vitAt,'vt',R.debV)}${trk('Força de Vontade',R.fv,R.fvMax,R.fvAt,'fv',R.debF)}
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn r" data-vx="mend"${R.vt.s?'':' disabled'}>Curar com sangue (+${R.B[1]})</button><button type="button" class="btn" data-vx="frz">Resistir ao frenesi</button></div>
  <p class="ytip">Barra = dano superficial, X = agravado. Vitalidade = Vigor + 3${fortiOn(c)?' + Resiliência':''}; Força de Vontade = Autocontrole + Determinação. Debilitado: −2 dados em testes ${R.debV?'físicos':''}${R.debV&&R.debF?' e ':''}${R.debF?'sociais e mentais':R.debV?'':'(físicos pela Vitalidade, sociais e mentais pela Força de Vontade)'}.</p>
  <details class="ytoc"><summary>Ajustes</summary><div class="g2">${vIn('Vitalidade extra','x.vit',c.x.vit,{n:1})}${vIn('Força de Vontade extra','x.fv',c.x.fv,{n:1})}</div></details>`);
 // Humanidade
 h+=vBox('Humanidade',`<div class="vhum" role="group" aria-label="Humanidade ${c.hum}, ${c.man} manchas">${Array.from({length:10},(_,i)=>{const st=i>=10-c.man;return `<button type="button" class="vhb${i<c.hum?' on':''}${st?' st':''}" data-vx="hum" data-v="${i+1}" aria-label="Humanidade ${i+1}"></button>`}).join('')}</div>
  <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center"><span class="mut">Máculas: <b>${c.man}</b></span><button type="button" class="btn" data-vx="stain" data-d="1">+ Mácula</button><button type="button" class="btn" data-vx="stain" data-d="-1"${c.man?'':' disabled'}>− Mácula</button><button type="button" class="btn r" data-vx="remorse"${c.man?'':' disabled'}>Teste de Remorso</button></div>
  <p class="ytip">${R.degen?'<b>Máculas demais:</b> você está Debilitado e sofre dano agravado na Força de Vontade. Pode perder 1 de Humanidade para acabar com isso. ':''}Toque nas caixas para mudar a Humanidade. Máculas preenchem da direita para a esquerda.</p>`);
 // Sangue
 h+=vBox('Sangue',`<div class="g2"><div><label>Potência do Sangue</label>${dots('bp',c.bp,10,'Potência do Sangue')}</div><div><label>Perdição do clã</label><b class="vbig">Gravidade ${R.B[4]}</b></div></div>
  <div class="ykv" style="margin-top:8px"><span><small>Surto</small><b>+${R.B[0]} dados</b></span><span><small>Cura por Checagem</small><b>${R.B[1]} superficial</b></span><span><small>Bônus de Disciplina</small><b>${R.B[2]?'+'+R.B[2]:'—'}</b></span><span><small>Rerrolagem de Checagem</small><b>${R.B[3]?'até nível '+R.B[3]:'—'}</b></span></div>
  <p class="ytip"><b>Alimentação:</b> ${esc(R.B[5])}.</p>
  ${C?`<p class="ytip"><b>Perdição (${esc(C[1])}):</b> ${esc(C[3])}</p><p class="ytip"><b>Compulsão:</b> ${esc(C[4])}</p>`:''}`);
 h+=vBox('Experiência',`<div class="g2">${vIn('XP total','xp',c.xp||'',{n:1,ph:'0'})}${vIn('XP gasta','xpg',c.xpg||'',{n:1,ph:'0'})}</div><p class="ytip">Disponível: <b>${R.xpL}</b>. Os custos estão em Regras.</p>`);
 h+=vBox('Condições',`<div class="ychips">${COND.map(n=>`<button type="button" class="ychip${c.cond.includes(n)?' on':''}" data-vx="cond" data-n="${esc(n)}" aria-pressed="${c.cond.includes(n)}">${esc(n)}</button>`).join('')}</div>`);
 return h}
function vAtt(c,R){let h='';
 const dl=c.dis.filter(x=>x.nv>0);
 const pa=c.a[VP.a]||0,ps=VP.s?c.p[VP.s]||0:0,pd=VP.dis?dLv(c,VP.dis):0;const pn=Math.max(0,pa+ps+pd+n0(VP.x)-pen(c,R,VP.a));
 h+=vBox('Montar parada',`<div class="g2"><div><label>Atributo</label>${vSel('_pa',VP.a,ATT.map(([k,n])=>[k,n+' ('+c.a[k]+')']),'Atributo')}</div><div><label>Habilidade</label>${vSel('_ps',VP.s,[['','—'],...SKL.map(([k,n])=>[k,n+' ('+c.p[k]+')'])],'Habilidade')}</div></div>
  <div class="g2" style="margin-top:6px"><div><label>Disciplina</label>${vSel('_pd',VP.dis,[['','—'],...dl.map(x=>[x.id,DISN[x.id]+' ('+x.nv+')'])],'Disciplina')}</div><div class="g2"><div><label>Dados extras</label><input id="vpx" type="number" inputmode="numeric" value="${VP.x||''}" placeholder="0" aria-label="Dados extras"></div><div><label>Dificuldade</label><input id="vpd" type="number" inputmode="numeric" value="${VP.dif||''}" placeholder="—" aria-label="Dificuldade"></div></div></div>
  <div class="vpool"><span><b>${pn+(VSURGE?R.B[0]:0)}</b> dado${pn+(VSURGE?R.B[0]:0)===1?'':'s'}${c.fome?' · '+Math.min(c.fome,Math.max(1,pn))+' de Fome':''}${pen(c,R,VP.a)?' · −2 Debilitado':''}${VSURGE?' · Surto +'+R.B[0]:''}</span><button type="button" class="btn r" data-vx="roll">Rolar</button></div>
  <p class="ytip">Toque no nome de um Atributo ou Habilidade para escolher. Fome e Debilitado já entram sozinhos.</p>`);
 h+=vBox('Atributos',`<div class="vatt">${['f','s','m'].map(g=>`<div class="vcol"><h5 class="zh5">${GRP[g]}</h5>${ATT.filter(x=>x[2]===g).map(([k,n])=>`<div class="vrow${VP.a===k?' sel':''}"><button type="button" class="vnm" data-vx="pa" data-k="${k}">${n}</button>${dots('a.'+k,c.a[k],5,n,1)}</div>`).join('')}</div>`).join('')}</div>`);
 h+=vBox('Habilidades',`<div class="vatt">${['f','s','m'].map(g=>`<div class="vcol"><h5 class="zh5">${GRP[g]}</h5>${SKL.filter(x=>x[2]===g).map(([k,n])=>`<div class="vrow${VP.s===k?' sel':''}"><button type="button" class="vnm" data-vx="ps" data-k="${k}">${n}${c.e[k]?`<small>${esc(c.e[k])}</small>`:''}</button>${dots('p.'+k,c.p[k],5,n)}</div>`).join('')}</div>`).join('')}</div>
  <details class="ytoc"><summary>Especializações</summary><div class="vesp">${SKL.filter(([k])=>c.p[k]>0).map(([k,n])=>vIn(n,'e.'+k,c.e[k],{ph:'Ex.: Pistolas, Festas da elite'})).join('')||'<p class="mut">Ponha pelo menos uma bolinha numa Habilidade para dar especialização.</p>'}</div><p class="ytip">Especialização soma 1 dado quando se aplica: use “Dados extras”.</p></details>`);
 return h}
function vDis(c,R){let h='';const C=R.C;
 h+=`<p class="ytip" style="margin:12px 4px">Disciplinas do clã${C?' '+esc(C[1]):''}: <b>${C&&C[2].length?C[2].map(k=>DISN[k]).join(', '):'qualquer uma (Caitiff)'}</b>. Bônus de Potência de Sangue em paradas de Disciplina: ${R.B[2]?'+'+R.B[2]:'nenhum'}.</p>`;
 c.dis.forEach((x,i)=>{const P=POW[x.id]||[];const mine=x.p.map(n=>P.find(p=>p[1]===n)).filter(Boolean);
  const row=(p,cus)=>{const pool=p[3]?poolN(c,p[3],x.id)+R.B[2]:0;return `<div class="vpw"><div class="vpwh">${vDet(p[1],p[4]+(p[5]?'\nExige: '+p[5]+'.':''),{sub:'Nível '+p[0]+' · '+p[2]+(p[3]?' · '+poolTx(p[3],x.id):'')})}<div class="row" style="gap:6px"><button type="button" class="btn r" data-vx="use" data-i="${i}" data-n="${esc(p[1])}"${cus?' data-cu="1"':''}>${p[3]?'Usar · '+pool+' dados':'Usar'}</button><button type="button" class="fsx" data-vx="pdel" data-i="${i}" data-n="${esc(p[1])}"${cus?' data-cu="1"':''} aria-label="Tirar poder">✕</button></div></div></div>`};
  const nP=x.p.length+x.px.length;
  h+=vBox(DISN[x.id]+(C&&C[2].includes(x.id)?' · clã':''),`<div class="vdh">${dots('dis.'+i+'.nv',x.nv,5,DISN[x.id])}<span class="mut">${nP} de ${x.nv} poderes</span><button type="button" class="fsx" data-vx="ddel" data-i="${i}" aria-label="Tirar disciplina">✕</button></div>
   <p class="ytip">${esc(DISD[x.id])}</p>
   ${mine.map(p=>row(p)).join('')}${x.px.map(p=>row([p.lv,p.n,'—','',p.t],1)).join('')}
   <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${P.length?`<button type="button" class="btn" data-vx="padd" data-i="${i}">+ Poder</button>`:''}<button type="button" class="btn" data-vx="pnew" data-i="${i}">+ Poder próprio</button></div>`)});
 h+=`<div class="row" style="margin:6px 2px 14px;gap:8px"><button type="button" class="btn r" data-vx="dadd">+ Disciplina</button></div>`;
 h+=vBox('Rituais e fórmulas',`${c.rit.map((r,i)=>`<div class="yinv"><input data-vk="rit.${i}.n" value="${esc(r.n||'')}" placeholder="Nome" aria-label="Ritual" list="vritl"><input data-vk="rit.${i}.lv" data-vn="1" type="number" inputmode="numeric" value="${r.lv??1}" aria-label="Nível"><button type="button" class="fsx" data-vx="ldel" data-l="rit" data-i="${i}" aria-label="Remover">✕</button></div>`).join('')||'<p class="mut">Feitiçaria de Sangue dá rituais; Sangue-Ralo dá fórmulas.</p>'}<datalist id="vritl">${RIT.map(([l,n])=>`<option value="${esc(n)}">Nível ${l}</option>`).join('')}</datalist><button type="button" class="btn" data-vx="ladd" data-l="rit" style="margin-top:8px">+ Ritual</button>`);
 return h}
const listBox=(c,k,t,ph,dotsOn)=>vBox(t,`${c[k].map((r,i)=>`<div class="vlst"><input data-vk="${k}.${i}.n" value="${esc(r.n||'')}" placeholder="${esc(ph)}" aria-label="${esc(t)}">${dotsOn?dots(k+'.'+i+'.v',n0(r.v),5,r.n||t):''}<button type="button" class="fsx" data-vx="ldel" data-l="${k}" data-i="${i}" aria-label="Remover">✕</button>${r.t!==undefined?`<input class="vlt" data-vk="${k}.${i}.t" value="${esc(r.t||'')}" placeholder="Detalhes" aria-label="Detalhes">`:''}</div>`).join('')||'<p class="mut">Nada ainda.</p>'}<button type="button" class="btn" data-vx="ladd" data-l="${k}" style="margin-top:8px">+ Adicionar</button>`);
function vVan(c,R){let h='';const P=PRED.find(p=>p[0]===c.pred);
 h+=vBox('Tipo de predador',P?`<p><b>${esc(P[0])}:</b> ${esc(P[2])}</p>${P[1]?`<div class="vpool"><span>Caçar: ${esc(poolTx(P[1]))} · <b>${poolN(c,P[1])}</b> dados</span><button type="button" class="btn r" data-vx="hunt">Rolar caça</button></div>`:''}<p><b>Ganha:</b> ${esc(P[3]||'')}</p><p class="ytip">Troque o tipo na aba Ficha.</p>`:'<p class="mut">Escolha o tipo de predador na aba Ficha.</p>');
 h+=listBox(c,'van','Vantagens','Ex.: Refúgio, Recursos, Rebanho',1);
 h+=listBox(c,'ant','Antecedentes','Ex.: Aliados, Contatos, Fama',1);
 h+=listBox(c,'def','Defeitos','Ex.: Inimigo, Segredo Sombrio, Exclusão de Presa',1);
 h+=vBox('Convicções e Pilares',`${c.conv.map((r,i)=>`<div class="vcv"><div class="ywh"><input data-vk="conv.${i}.n" value="${esc(r.n||'')}" placeholder="Convicção: Ex.: Nunca machucar uma criança" aria-label="Convicção"><button type="button" class="fsx" data-vx="ldel" data-l="conv" data-i="${i}" aria-label="Remover">✕</button></div><input data-vk="conv.${i}.t" value="${esc(r.t||'')}" placeholder="Pilar: a pessoa mortal ligada a ela" aria-label="Pilar"></div>`).join('')||'<p class="mut">De uma a três Convicções, cada uma com um Pilar (uma pessoa mortal).</p>'}${c.conv.length<3?'<button type="button" class="btn" data-vx="ladd" data-l="conv" style="margin-top:8px">+ Convicção</button>':''}<p class="ytip">Quebrar um Princípio da crônica dá Máculas (menos se foi por uma Convicção). Ferir ou perder um Pilar também dá Máculas.</p>`);
 return h}
function vPers(c,R){let h='';
 h+=vBox('Personagem',`<div class="g2">${vIn('Idade real','idade',c.idade)}${vIn('Data da morte','morte',c.morte)}</div>${vIn('Pronomes','pron',c.pron,{ph:'ela/dela, ele/dele…'})}${vTx('Aparência','apar',c.apar,'Rosto, roupas, jeito de andar…',3)}${vTx('História','hist',c.hist,'Vida mortal, o Abraço, as primeiras noites…',5)}`);
 h+=vBox('Posses',`${c.inv.map((x,i)=>`<div class="yinv"><input data-vk="inv.${i}.n" value="${esc(x.n||'')}" placeholder="Item" aria-label="Item"><input data-vk="inv.${i}.q" data-vn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-vx="ldel" data-l="inv" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')}<button type="button" class="btn" data-vx="ladd" data-l="inv">+ Item</button>`);
 h+=(window.fcFotoBox?fcFotoBox(c):'')+vBox('Anotações',vTx('','notas',c.notas,'Aliados, segredos, dívidas, Laços de Sangue…',6));
 return h}
function vLiv(){const tabs=`<div class="yseg" role="tablist">${[['reg','Regras'],['cla','Clãs'],['dis','Disciplinas'],['pred','Predadores'],['bp','Potência']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${VL.mode===k}" class="${VL.mode===k?'on':''}" data-vx="lm" data-m="${k}">${l}</button>`).join('')}</div>`;
 if(VL.mode==='cla')return `<div class="yliv">${tabs}${CLA.map(C=>vDet(C[1],'',{sub:C[2].length?C[2].map(k=>DISN[k]).join(' · '):'Disciplinas à escolha',html:`<p>${esc(C[5])}</p><p><b>Perdição:</b> ${esc(C[3])}</p><p><b>Compulsão:</b> ${esc(C[4])}</p>`})).join('')}${NOTA}</div>`;
 if(VL.mode==='dis')return `<div class="yliv">${tabs}${Object.keys(DISN).map(k=>`<h4 class="zsubh">${DISN[k]}</h4><p class="ytip">${esc(DISD[k])}</p>`+(POW[k]||[]).map(p=>vDet(p[1],p[4]+(p[5]?'\nExige: '+p[5]+'.':''),{sub:'Nível '+p[0]+' · '+p[2]+(p[3]?' · '+poolTx(p[3],k):'')})).join('')).join('')}${NOTA}</div>`;
 if(VL.mode==='pred')return `<div class="yliv">${tabs}${PRED.map(p=>vDet(p[0],p[2]+'\n'+p[3],{sub:p[1]?'Caça: '+poolTx(p[1]):'Sem parada de caça'})).join('')}${NOTA}</div>`;
 if(VL.mode==='bp')return `<div class="yliv">${tabs}<div class="vbpt" role="table"><div role="row"><b>PS</b><b>Surto</b><b>Cura</b><b>Bônus</b><b>De novo</b><b>Perdição</b></div>${BP.map((b,i)=>`<div role="row"><span>${i}</span><span>+${b[0]}</span><span>${b[1]}</span><span>${b[2]?'+'+b[2]:'—'}</span><span>${b[3]?'≤ '+b[3]:'—'}</span><span>${b[4]}</span></div>`).join('')}</div>${BP.map((b,i)=>`<p class="ytip"><b>${i}:</b> ${esc(b[5])}</p>`).join('')}${NOTA}</div>`;
 return `<div class="yliv">${tabs}${REG.map(r=>vDet(r[0],r[1])).join('')}${NOTA}</div>`}
// ---------- seletor ----------
function vPk(o){VPK=Object.assign({q:''},o);vPkDraw()}
function vPkClose(){VPK=null;const w=document.getElementById('ypk');if(w){w.classList.remove('on');setTimeout(()=>{if(!VPK)w.remove()},180)}document.body.style.overflow=''}
const vPkList=()=>{const q=norm(VPK.q);const L=VPK.items.filter(x=>!q||norm(x.n+' '+(x.c||'')).includes(q));return L.length?L.map(x=>`<div class="ypki${x.dis?' dis':''}"><details><summary><b>${esc(x.n)}</b><small>${esc(x.c||'')}</small></summary><div class="ytx">${vTxt(x.t||'')}</div></details><button type="button" class="btn r" data-zpk="${esc(x.k??x.n)}"${x.dis?' disabled':''}>${x.dis?esc(x.dis):'Escolher'}</button></div>`).join(''):'<p class="mut" style="padding:12px">Nada encontrado.</p>'};
function vPkDraw(){let w=document.getElementById('ypk');const first=!w;
 if(w&&!w._vm){w.remove();w=null}
 if(!w){w=document.createElement('div');w.id='ypk';w._vm=1;document.body.append(w);document.body.style.overflow='hidden';
  w.addEventListener('click',e=>{if(!VPK)return;if(e.target===w){vPkClose();if(vc)vRender();return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(VPK.on)VPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){vPkClose();if(vc)vRender()}});
  w.addEventListener('input',e=>{if(VPK&&e.target.id==='vpkq'){VPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=vPkList()}})}
 if(VPK.form)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(VPK.t)}"><div class="ypkh"><b>${esc(VPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${VPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(VPK.t)}"><div class="ypkh"><b>${esc(VPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="vpkq" type="search" placeholder="Buscar" value="${esc(VPK.q)}" aria-label="Buscar"></div>${VPK.note?`<p class="ytip" style="margin:0 12px 6px">${esc(VPK.note)}</p>`:''}<div class="ypkl">${vPkList()}</div></div>`;
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
// janela com número e, se quiser, escolha de tipo de dano
function vAsk(t,lb,fn,o={}){vPk({t,items:[],form:`${o.tx?`<p class="ytip">${esc(o.tx)}</p>`:''}<div><label>${esc(lb)}</label><input id="vaskv" type="number" inputmode="numeric" value="${o.v??''}" min="0"></div>${o.kind?`<div class="yseg" role="radiogroup" style="margin-top:10px"><button type="button" class="on" data-vk2="s" aria-pressed="true">Superficial</button><button type="button" data-vk2="a" aria-pressed="false">Agravado</button></div>${o.half?'<label class="fck" style="margin-top:8px"><input type="checkbox" id="vhalf" checked> Dividir o superficial por 2 (vampiro)</label>':''}`:''}<div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="vaskok">${esc(o.ok||'Confirmar')}</button></div>`});
 const i=document.getElementById('vaskv');let kind='s';setTimeout(()=>{try{i.focus()}catch(e){}},60);
 document.querySelectorAll('[data-vk2]').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.vk2;document.querySelectorAll('[data-vk2]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});const hf=document.getElementById('vhalf');if(hf)hf.closest('label').hidden=kind==='a'}));
 const go=()=>{const v=nn(i.value);const hf=document.getElementById('vhalf');vPkClose();fn(v,kind,hf?hf.checked:false)};
 document.getElementById('vaskok').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
// ---------- ações ----------
const vSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
const vGet=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const vmBack=()=>{if(VPK){vPkClose();if(vc)vRender();return}
 if(VL.solo){trans(()=>{VL.solo=false;vmHome()},-1);return}
 if(vc){trans(()=>{vc=null;vmHome()},-1)}else goHub()};
function usePow(c,R,x,p,cus){const lv=p[0],cost=String(p[2]||'');
 const go=()=>{if(p[3]){const pool=poolN(c,p[3],x.id)+R.B[2];vRoll(c,p[1],pool,{note:poolTx(p[3],x.id)+(R.B[2]?' + '+R.B[2]+' (Potência)':'')})}else toast(p[1]+' ativado')};
 const m=/^(\d)/.exec(cost);const n=/Checage/.test(cost)&&m?+m[1]:0;
 if(n){if(c.fome>=5){toast('Fome 5: não dá para fazer Checagem de Sangue de propósito. Se for obrigado, teste frenesi de fome.');return}rouse(c,p[1],n,lv);if(p[3])setTimeout(go,1700);return}
 go()}
function vClick(e){if(typeof SYS==='undefined'||SYS!=='vm')return;const t=e.target.closest('[data-vx]');if(!t)return;const a=t.dataset.vx,d=t.dataset,c=vc;
 if(a==='new'){trans(()=>{vc=vFix(vNovo());db.unshift(vc);save();VT='geral';vRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-vx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;vc=vFix(f);VT='geral';VARM='';vRender()},1);return}
 if(a==='del'){e.stopPropagation();if(VARM===d.id){fcTrash(d.id);VARM='';save();vmHome()}else{VARM=d.id;vmHome();setTimeout(()=>{if(VARM===d.id&&!vc){VARM='';if(SYS==='vm'&&!vc&&!VL.solo)vmHome()}},3000)}return}
 if(a==='regras'){trans(()=>{VL.solo=true;vRender()},1);return}
 if(a==='lm'){VL.mode=d.m;vRender();return}
 if(!c)return;
 if(a==='tab'){if(d.k===VT)return;const ks=VTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(VT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{VT=nt;VARM='';vRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=vCalc(c);
 if(a==='dot'){const p=d.p,v=+d.v,mn=+d.m||0;const old=n0(vGet(c,p));const nv=old===v?Math.max(mn,v-1):v;vSet(c,p,nv);save();vRender();return}
 if(a==='fome'){const v=+d.v;c.fome=c.fome===v?v-1:v;save();vRender();return}
 if(a==='hum'){const v=+d.v;c.hum=c.hum===v?v-1:v;save();vRender();return}
 if(a==='stain'){c.man=cl(c.man+(+d.d),0,10);save();vRender();if(+d.d>0&&vCalc(c).degen)toast('Máculas demais: Debilitado e dano agravado na Força de Vontade. Pode perder 1 de Humanidade para limpar as Máculas.');return}
 if(a==='remorse'){const n=Math.max(1,10-c.hum-c.man);const dice=Array.from({length:n},()=>({f:10,v:d10(),h:false}));const ok=dice.some(x=>x.v>=6);
  if(!ok)c.hum=Math.max(0,c.hum-1);c.man=0;save();vRender();
  if(window.fcRoll)fcRoll({t:'Teste de Remorso',d:dice,tot:dice.filter(x=>x.v>=6).length,sub:n+' dado'+(n>1?'s':'')+' · sucessos',note:ok?'Remorso sentido: a Humanidade fica em '+c.hum+'.':'Sem remorso: a Humanidade cai para '+c.hum+'.',tone:ok?'':'fail',sys:'vm'});return}
 if(a==='rouse'){rouse(c,'');return}
 if(a==='blush'){rouse(c,'Rubor de Vida');return}
 if(a==='surge'){VSURGE=!VSURGE;vRender();return}
 if(a==='feed'){vAsk('Alimentar-se','Quanta Fome a alimentação saciou?',v=>{c.fome=v>=5?0:Math.max(Math.min(1,c.fome),c.fome-v);save();vRender();toast('Fome agora: '+c.fome+(c.fome===1?' (só drenando e matando chega a 0)':''))},{tx:'Alguns goles de um humano saciam 1 de Fome (2 no máximo sem ferir). Fome 0 só drenando e matando um humano (ponha 5).',v:1,ok:'Alimentar'});return}
 if(a==='dmg'){const k=d.k,max=k==='vt'?R.vitMax:R.fvMax;vAsk(k==='vt'?'Dano na Vitalidade':'Dano na Força de Vontade','Quanto de dano?',(v,kind,half)=>{if(!v)return;const n=kind==='s'&&half?Math.ceil(v/2):v;c[k].s=R[k].s;c[k].a=R[k].a;hurt(c[k],max,n,kind==='a');save();vRender();const R2=vCalc(c);
  toast('−'+n+(kind==='a'?' agravado':' superficial')+(half&&kind==='s'&&n!==v?' (dividido)':'')+(k==='vt'&&R2.torpor?' · Torpor!':(k==='vt'?R2.debV:R2.debF)?' · Debilitado':''))},{kind:1,half:k==='vt',ok:'Aplicar'});return}
 if(a==='cure'){const k=d.k;vAsk('Curar '+(k==='vt'?'Vitalidade':'Força de Vontade'),'Quanto?',(v,kind)=>{c[k].s=R[k].s;c[k].a=R[k].a;heal(c[k],v,kind==='a');save();vRender()},{kind:1,ok:'Curar'});return}
 if(a==='mend'){if(!R.vt.s)return;if(c.fome>=5){toast('Fome 5: não dá para curar com sangue.');return}c.vt.s=R.vt.s;c.vt.a=R.vt.a;heal(c.vt,R.B[1],false);rouse(c,'curar '+R.B[1]);return}
 if(a==='frz'){vRoll(c,'Resistir ao frenesi',Math.max(1,R.frz),{noh:1,nowp:1,note:'Força de Vontade '+R.fvAt+' + Humanidade ÷ 3 ('+Math.floor(c.hum/3)+')'});return}
 if(a==='cond'){const i=c.cond.indexOf(d.n);if(i<0)c.cond.push(d.n);else c.cond.splice(i,1);save();vRender();return}
 if(a==='pa'){VP.a=d.k;vRender();return}
 if(a==='ps'){VP.s=VP.s===d.k?'':d.k;vRender();return}
 if(a==='roll'){const px=document.getElementById('vpx'),pd=document.getElementById('vpd');VP.x=px?n0(px.value):0;VP.dif=pd?nn(pd.value):0;
  let pool=(c.a[VP.a]||0)+(VP.s?c.p[VP.s]:0)+(VP.dis?dLv(c,VP.dis)+R.B[2]:0)+VP.x-pen(c,R,VP.a);
  const nm=[AN[VP.a],VP.s?SN[VP.s]:'',VP.dis?DISN[VP.dis]:''].filter(Boolean).join(' + ');
  if(VSURGE){if(c.fome>=5){toast('Fome 5: sem Surto de Sangue.');return}VSURGE=false;rouse(c,'Surto de Sangue');pool+=R.B[0];setTimeout(()=>vRoll(c,nm,pool,{dif:VP.dif,note:'Surto +'+R.B[0]}),1700);return}
  vRoll(c,nm,pool,{dif:VP.dif});return}
 if(a==='hunt'){const P=PRED.find(p=>p[0]===c.pred);if(P&&P[1])vRoll(c,'Caçar · '+P[0],poolN(c,P[1]),{});return}
 // disciplinas
 if(a==='dadd'){const has=c.dis.map(x=>x.id);vPk({t:'Escolher disciplina',items:Object.keys(DISN).map(k=>({k,n:DISN[k],c:R.clanD.includes(k)?'Do seu clã':'',t:DISD[k],dis:has.includes(k)?'Já tem':''})),on:k=>{if(!c.dis.some(x=>x.id===k))c.dis.push({id:k,nv:1,p:[],px:[]});save();vPkClose();vRender()}});return}
 if(a==='ddel'){c.dis.splice(+d.i,1);save();vRender();return}
 if(a==='padd'){const x=c.dis[+d.i];if(!x)return;const P=POW[x.id]||[];vPk({t:'Poderes de '+DISN[x.id],note:'Você tem '+x.nv+' em '+DISN[x.id]+': pode escolher poderes até o nível '+x.nv+', um por bolinha.',items:P.map(p=>({k:p[1],n:p[1],c:'Nível '+p[0]+' · '+p[2]+(p[5]?' · exige '+p[5]:''),t:p[4]+(p[3]?'\nParada: '+poolTx(p[3],x.id):''),dis:x.p.includes(p[1])?'Já tem':p[0]>x.nv?'Nível '+p[0]:''})),on:(k,b)=>{if(!x.p.includes(k))x.p.push(k);save();b.disabled=true;b.textContent='Escolhido';const it=VPK.items.find(z=>z.k===k);if(it)it.dis='Já tem';if(x.p.length+x.px.length>x.nv)toast('Atenção: mais poderes que bolinhas');else toast(k+' adicionado')}});return}
 if(a==='pnew'){const x=c.dis[+d.i];if(!x)return;vPk({t:'Poder próprio',items:[],form:`<div><label>Nome</label><input id="vpn" placeholder="Nome do poder"></div><div class="g2" style="margin-top:6px"><div><label>Nível</label><input id="vpl" type="number" inputmode="numeric" value="1" min="1" max="5"></div><div></div></div><div style="margin-top:6px"><label>O que faz</label><textarea id="vpt" rows="3"></textarea></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="vpok">Adicionar</button></div>`});
  document.getElementById('vpok').addEventListener('click',()=>{const n=document.getElementById('vpn').value.trim();if(!n){toast('Dê um nome ao poder');return}x.px.push({n,lv:cl(n0(document.getElementById('vpl').value)||1,1,5),t:document.getElementById('vpt').value});save();vPkClose();vRender()});return}
 if(a==='pdel'){const x=c.dis[+d.i];if(!x)return;if(d.cu)x.px=x.px.filter(p=>p.n!==d.n);else x.p=x.p.filter(n=>n!==d.n);save();vRender();return}
 if(a==='use'){const x=c.dis[+d.i];if(!x)return;let p;if(d.cu){const q=x.px.find(z=>z.n===d.n);if(!q)return;toast(q.n+' ativado');return}p=(POW[x.id]||[]).find(z=>z[1]===d.n);if(p)usePow(c,R,x,p);return}
 // listas
 if(a==='ladd'){const k=d.l;c[k].push(k==='inv'?{n:'',q:1}:k==='rit'?{n:'',lv:1}:k==='conv'?{n:'',t:''}:{n:'',v:1,t:''});save();vRender();return}
 if(a==='ldel'){c[d.l].splice(+d.i,1);save();vRender();return}
}
document.addEventListener('click',vClick);
document.addEventListener('keydown',e=>{if(typeof SYS==='undefined'||SYS!=='vm')return;if(e.key==='Escape'&&VPK){vPkClose();if(vc)vRender()}});
document.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.vk;if(!p||!vc||SYS!=='vm')return;if(t.tagName==='SELECT'||t.type==='checkbox')return;
 let v=t.value;if(t.dataset.vn)v=v===''?0:n0(v);vSet(vc,p,v);save();if(p==='nome')$('#ttl').textContent=v||'Nova ficha'});
document.addEventListener('change',e=>{const t=e.target;if(typeof SYS==='undefined'||SYS!=='vm')return;
 const p=t.dataset&&t.dataset.vk;if(!p||!vc)return;
 if(t.tagName==='SELECT'){if(p==='_pa'){VP.a=t.value;vRender();return}if(p==='_ps'){VP.s=t.value;vRender();return}if(p==='_pd'){VP.dis=t.value;vRender();return}
  vSet(vc,p,t.value);save();vRender();return}
 if(t.dataset.vn){save();vRender()}});
document.addEventListener('change',e=>{if(typeof SYS==='undefined'||SYS!=='vm'||!vc)return;const t=e.target;if(t.id==='vpx'){VP.x=n0(t.value);vRender()}if(t.id==='vpd'){VP.dif=nn(t.value)}});
window.vmSum=c=>{c=vFix(c);const R=vCalc(c);const C=R.C;
 return {sis:'vm',n:c.nome||'',jg:c.jogador||'',r:C?C[1]:'',k:c.conceito||'',nv:c.bp,pv:[R.vitAt,R.vitMax,0],pm:[R.fvAt,R.fvMax,0],df:c.fome,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['Fome',String(c.fome)],['Humanidade',String(c.hum)+(c.man?' ('+c.man+' manchas)':'')],['Potência',String(c.bp)],['Geração',c.ger+'ª'],['Vitalidade',R.vitAt+'/'+R.vitMax],['Vontade',R.fvAt+'/'+R.fvMax]]}};
window.vmHome=vmHome;window.vmBack=vmBack;window.vmSheetOpen=()=>!!vc||VL.solo;window.vmReset=()=>{vc=null;VL.solo=false;VSURGE=false;vPkClose();document.documentElement.classList.remove('vm');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.vmCur=()=>vc;
window.vmView=(cp,keep)=>{vc=vFix(cp);if(!keep)VT='geral';VARM='';VL.solo=false;vRender()};
window.VMDBG={get c(){return vc},calc:c=>vCalc(c||vc),fix:vFix,score,hurt,POW,CLA};
})();
// ===== Vampiro: A Máscara (fim) =====
;FCM.ok('vm');
