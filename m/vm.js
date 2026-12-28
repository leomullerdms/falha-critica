// Falha Crítica · parte "Vampiro: A Máscara" (m/vm.js): o index.html baixa este arquivo só quando a pessoa usa esta parte.
// Depois de mudar este arquivo, rode `node ferramentas/partes.js` para trocar a versão (?v=) no index.html.
// ===== Vampiro: A Máscara (início) =====
;(function(){
// Ficha de Vampiro: A Máscara (5ª edição) no modelo das outras fichas: bolinhas, trilhas de dano, Fome e rolagem de d10.
// Regras resumidas com palavras próprias para consulta na mesa; o livro tem os textos completos.
// Fichas ficam em db com sis:'vm'. Controles: data-vx (ações) e data-vk (campos).
let vc=null,VT='geral',VARM='',VPK=null,VSURGE=false;
const VL={solo:false,mode:'reg'};
// VP: parada montada na aba Perícias (id da ficha, o = o que a pessoa ligou ou desligou); VA: opções do próximo ataque; VD: último ataque, para contar o dano
const VP={id:'',a:'for',s:'',x:0,dif:0,dis:'',o:{},feio:0},VA={e:0,l:0,x:0};let VD=null;
// abriu outra ficha: nada do que foi montado passa para ela
const vZera=id=>{Object.assign(VP,{id,a:'for',s:'',x:0,dif:0,dis:'',o:{},feio:0});Object.assign(VA,{e:0,l:0,x:0});VD=null;VSURGE=false};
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
const DISN={ani:'Animalismo',aus:'Auspícios',cel:'Celeridade',dom:'Dominação',for:'Fortitude',ofu:'Ofuscação',pot:'Potência',pre:'Presença',pro:'Proteanismo',fei:'Feitiçaria de Sangue',alq:'Alquimia Sangue-Ralo'};
const DISD={ani:'Laço com os animais e com a Besta de cada um.',aus:'Sentidos sobrenaturais, intuição e leitura de mentes.',cel:'Velocidade e reflexos além do humano.',dom:'Ordens hipnóticas pelo olhar e pela voz.',for:'Corpo e mente que resistem a quase tudo.',ofu:'Sumir das vistas e enganar a percepção.',pot:'Força física sobrenatural.',pre:'Atração, medo e fascínio que dobram vontades.',pro:'Mudar o corpo, ganhar garras e virar bicho ou névoa.',fei:'Magia do sangue dos feiticeiros.',alq:'Fórmulas dos sangues-ralos. Do nível 2 em diante, também imitam poderes de outras Disciplinas.'};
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
 ['Força de Vontade','Gaste 1 ponto (dano superficial) para rolar de novo até 3 dados comuns. Com todas as caixas marcadas ainda dá: um dano superficial vira agravado. Força de Vontade = Autocontrole + Determinação. No começo da sessão, cura dano superficial igual ao maior entre Autocontrole e Determinação; agir pela Ambição cura 1 agravado.'],
 ['Checagem de Sangue','Para usar a maioria dos poderes, Surto de Sangue, Rubor de Vida, curar ou despertar, role 1 dado: com 6 ou mais nada acontece; com 5 ou menos a Fome sobe 1, e esse ponto novo só vira dado de Fome a partir da rolagem seguinte. Com Fome 5 não dá para fazer de propósito; se for obrigado e falhar, faça um teste de frenesi de fome (Dificuldade 4). Se a Checagem de despertar passaria de 5, você entra em Torpor.'],
 ['Fome','Vai de 0 a 5. Alguns goles de um humano saciam 1; o máximo sem ferir é 2; Fome 0 só drenando e matando um humano. Animais e bolsas dependem da Potência de Sangue.'],
 ['Despertar','Toda noite, ao acordar, faça uma Checagem de Sangue. Acordar de dia pede um teste de Humanidade (Dificuldade 3 a 5); de dia, nenhuma parada passa do valor da sua Humanidade.'],
 ['Vitalidade e dano','Vitalidade = Vigor + 3. Dano superficial (barra) é dividido por 2, arredondando para cima, em vampiros e mortais, tanto na Vitalidade quanto na Força de Vontade. Dano agravado (X): em vampiros vem de fogo, sol, presas e garras; em mortais e Sangues-Ralos, também de lâminas e tiros. Com a trilha cheia você fica Debilitado (−2 dados nas paradas físicas) e cada novo dano transforma um superficial em agravado. Trilha toda agravada: Torpor.'],
 ['Curar com sangue','Uma Checagem de Sangue por turno cura dano superficial de Vitalidade conforme a Potência de Sangue. Dano agravado: um ponto por noite, com três Checagens de Sangue além da de despertar.'],
 ['Surto de Sangue','Faça uma Checagem de Sangue para somar dados conforme a Potência de Sangue a uma rolagem com Atributo. Não vale em rolagens de Força de Vontade, de Humanidade nem em testes que duram mais de uma cena.'],
 ['Rubor de Vida','Uma Checagem de Sangue faz você parecer vivo pelo resto da noite: coração, calor, respiração, comer sem vomitar por uma hora e usar tela de celular.'],
 ['Humanidade e Máculas','Quebrar um Princípio da crônica dá Máculas (menos se foi por uma Convicção); ferir ou perder um Pilar também. No fim da sessão, quem tem Máculas faz o teste de Remorso: role dados iguais às caixas vazias de Humanidade (mínimo 1). Sem nenhum sucesso, perde 1 de Humanidade. As Máculas somem depois. Mais Máculas que caixas vazias: Debilitado e dano agravado na Força de Vontade.'],
 ['Ataques','Briga: Força + Briga. Arma branca de uma mão: Destreza + Armas Brancas; de duas mãos: Força. Arma de fogo: Autocontrole + Armas de Fogo. Arremesso: Destreza + Atletismo. O alvo revida ou se esquiva com Destreza + Atletismo. O dano é a margem mais o bônus da arma (0 a 4). Golpe localizado: tire 2 dos sucessos. Mordida: tire 1 dos sucessos; se acertar, causa 2 de dano agravado e agarra o alvo. Estacar: golpe localizado no coração com 5 ou mais de dano.'],
 ['Frenesi','Para resistir, role Força de Vontade atual + Humanidade ÷ 3. Falhar faz a Besta tomar conta: fúria, fome ou terror (Rötschreck). Você pode Curtir a Onda: entra no frenesi sem rolar, mas ainda controla o personagem. Em frenesi, só usa Disciplinas físicas.'],
 ['Compulsões','Uma falha ou um crítico bestial pode trazer uma Compulsão. Role 1d10: 1 a 3 Fome, 4 e 5 Dominância, 6 e 7 Dano, 8 e 9 Paranoia, 10 a do clã. Até cumprir, −2 dados em tudo que não for ela. Força de Vontade não tira a Compulsão.'],
 ['Criação de personagem','Atributos: um em 4, três em 3, quatro em 2 e um em 1. Habilidades: Pau pra Toda Obra (1×3, 8×2, 10×1), Equilibrado (3×3, 5×2, 7×1) ou Especialista (1×4, 3×3, 3×2, 3×1), com especialização grátis em Erudição, Ofícios, Performance e Ciência e mais uma à escolha. Disciplinas: 2 em uma do clã e 1 em outra do clã. Vantagens: 7 pontos; Defeitos: pelo menos 2. Humanidade 7. Potência de Sangue: 1 na 12ª e 13ª geração, 2 na 10ª e 11ª, 0 nos sangues-ralos.'],
 ['Experiência (custo)','Atributo: nível novo × 5. Habilidade: nível novo × 3. Especialização: 3. Disciplina do clã: nível novo × 5. Outra Disciplina: nível novo × 7 (Caitiff: × 6). Ritual: nível × 3. Fórmula Sangue-Ralo: nível × 3. Potência de Sangue: nível novo × 10. Vantagem: 3 por ponto.']];
// rituais de Feitiçaria de Sangue do Livro Básico (para sugerir nomes)
const RIT=[[1,'Aderência do Inseto'],[1,'Caminho do Sangue'],[1,'Criar Pedra de Sangue'],[1,'Despertar com o Frescor do Anoitecer'],[1,'Proteção contra Carniçais'],[2,'Círculo de Proteção contra Carniçais'],[2,'Comunicação com o Senhor do Membro'],[2,'Iluminar o Rastro da Presa'],[2,'Olhos de Babel'],[2,'Proteção contra Espíritos'],[2,'Verdade do Sangue'],[3,'Andarilho do Fogo'],[3,'O Chamado de Dagon'],[3,'Círculo de Proteção contra Espíritos'],[3,'Deflecção da Ruína de Madeira'],[3,'Essência do Ar'],[3,'Proteção contra Lupinos'],[4,'Círculo de Proteção contra Lupinos'],[4,'Coração de Pedra'],[4,'Defesa do Refúgio Sagrado'],[4,'Olhos do Falcão Noturno'],[4,'Passagem Incorpórea'],[4,'Proteção contra Cainitas'],[5,'Círculo de Proteção contra Cainitas'],[5,'Fuga para o Verdadeiro Santuário'],[5,'Fuste de Extinção Tardia']];
// poderes com mais de um jeito de usar: l rótulo, n Checagens de Sangue, r:0 sem rolagem, p outra parada, dif dificuldade, ef efeito que liga, q doses
const FAM=(a,b)=>[{l:a,s:'De graça',n:0},{l:b,s:'1 Checagem de Sangue',n:1}];
const DOSE=[1,2,3].map(n=>({l:n>1?'Preparar '+n+' doses':'Preparar uma dose',s:n+(n>1?' Checagens de Sangue, um turno cada':' Checagem de Sangue'),n,r:0,q:n})).concat({l:'O golpe envenenado acertou: rolar o veneno',s:'De graça',n:0,dose:1});
const OPC={'Premonição':FAM('A visão veio sozinha','Provocar uma visão'),'Sussurros Selvagens':FAM('Com o famulus','Com outros animais'),'Comunhão de Espíritos':FAM('No corpo do famulus','No corpo de outro animal'),
 'Feras Tenazes':[{l:'No famulus',s:'De graça, sem rolar',n:0,r:0},{l:'Em outros animais',s:'1 Checagem de Sangue; Vigor + Animalismo, Dificuldade 3',n:1,p:'vig+D:ani',dif:3}],
 'Vitae Corrosivo':[1,2,3,4].map(n=>({l:n+(n>1?' Checagens':' Checagem')+' de Sangue',s:n>1?'Corrói '+n+' vezes mais':'Corrói um pedaço pequeno',n})),
 'Picada de Escorpião':DOSE,'Carícia de Baal':DOSE,
 'Forma de Névoa':[{l:'Virar névoa em 3 turnos',s:'1 Checagem de Sangue',n:1},{l:'Virar névoa em 2 turnos',s:'2 Checagens de Sangue',n:2},{l:'Virar névoa em 1 turno',s:'3 Checagens de Sangue',n:3}],
 'Desaparecer':[{l:'Com Manto de Sombras',s:'De graça',n:0,ef:'Manto de Sombras'},{l:'Com Passagem Invisível',s:'1 Checagem de Sangue',n:1,ef:'Passagem Invisível'}],
 'Poder Vindo da Dor':[['for','Força'],['des','Destreza'],['vig','Vigor']].map(([k,l])=>({l:'Aumentar '+l,s:'1 Checagem de Sangue',n:1,at:k}))};
// poderes com dificuldade fixa: a ficha já sabe se passou
const DIF={'Compartilhar os Sentidos':3,'Comunhão de Espíritos':4,'Disfarce do Impostor':4,'Um Gosto por Sangue':3,'Famulus Enlaçado':2};
// poderes que ficam ligados em você: [duração (c cena, l até desligar, u próximo ataque), o que faz]
const EFP={'Sentidos Aguçados':['l','Soma Auspícios nas rolagens de Percepção'],'Sussurros Selvagens':['c','Fala com o tipo de animal escolhido'],'Comunhão de Espíritos':['c','A sua mente está no animal e o seu corpo fica imóvel'],'Compartilhar os Sentidos':['c','Vê, ouve e sente pelos sentidos de outra pessoa'],
 'Rapidez':['c','Soma Celeridade nos testes de Destreza fora do combate e em uma esquiva por turno'],'Mira Infalível':['u','O próximo ataque à distância tem Dificuldade 1 e o alvo não se defende'],'Golpe Relâmpago':['u','O próximo ataque com Briga ou Armas Brancas tem Dificuldade 1 e o alvo não se defende'],'Dementação':['c','Já paga nesta cena'],
 'Tenacidade':['c','Tira a Fortitude do dano superficial antes de dividir'],'Desafio à Perdição':['c',''],'Pele de Mármore':['c','Ignora a primeira fonte de dano físico de cada turno, menos o sol'],'Poder Vindo da Dor':['c',''],
 'Manto de Sombras':['c','Escondido enquanto ficar parado e em silêncio'],'Silêncio da Morte':['c','Os sons que você faz somem'],'Passagem Invisível':['c','Anda sem ser visto'],'Máscara de Mil Faces':['c','Parece uma pessoa comum qualquer'],'Disfarce do Impostor':['c','Com a aparência de outra pessoa'],
 'Poderio':['c','Soma Potência nos testes de Força e no dano desarmado; metade com Armas Brancas'],'Centelha de Fúria':['c','Soma Potência para provocar raiva ou violência'],'Pegada Sobrenatural':['c','Anda por paredes e tetos'],'Punho de Caim':['c','Briga causa dano agravado também a vampiros'],
 'Fascínio':['c','Soma Presença em Persuasão, Performance e testes de Carisma'],'Amedrontar':['c','Soma Presença em Intimidação'],'Majestade':['c','Ninguém age contra você sem vencer a sua rolagem com Autocontrole + Determinação'],
 'Olhos da Besta':['l','Enxerga no escuro total'],'Peso Pena':['l','Não se fere com quedas e colisões'],'Armas Ferais':['c','Garras ou presas +2, sem dividir o dano por 2'],'Fusão com a Terra':['l','Descansando dentro da terra'],'Mudança de Forma':['c','Em forma de animal'],'Metamorfose':['c','Em forma de animal'],'Forma de Névoa':['c','Só fogo, sol e ataques sobrenaturais ferem'],
 'Sangue Potente':['c',''],'Neblina':['c','−2 dados para quem tenta ver ou atirar em você'],'Ímpeto Aéreo':['c','Voando na velocidade de uma corrida']};
// ataques: tipo -> [nome, atributo, habilidade]; dano: imp impacto, cor corta ou perfura, bal tiro
const WTP={bri:['Briga','for','bri'],a1:['Arma branca de uma mão','des','arb'],a2:['Arma branca de duas mãos','for','arb'],arf:['Arma de fogo ou besta','aut','arf'],arr:['Arremesso','des','atl']};
const WDN={imp:'impacto',cor:'corta ou perfura',bal:'tiro'};
const WPN=[['Arma improvisada','a1',0,'imp'],['Estaca','a1',0,'cor'],['Soco-inglês','bri',1,'imp'],['Cassetete','a1',2,'imp'],['Taco ou bastão','a2',2,'imp'],['Chave de roda','a1',2,'imp'],['Faca ou canivete','a1',2,'cor'],['Besta (virote)','arf',2,'cor'],['Pistola .22','arf',2,'bal'],['Espada de lâmina larga','a1',3,'cor'],['Machado de bombeiro','a2',3,'cor'],['Pistola 9 mm','arf',3,'bal'],['Rifle .308 (um tiro)','arf',3,'bal'],['Escopeta (no alcance)','arf',3,'bal'],['Escopeta calibre 12 (de perto)','arf',4,'bal'],['Magnum .357','arf',4,'bal'],['Claymore','a2',4,'cor'],['Viga de aço','a2',4,'imp']];
const ARM=[['','Nenhuma',0],['cou','Couro pesado ou roupa reforçada (2, nada contra tiros)',2],['tec','Tecido balístico (2)',2],['col','Colete à prova de balas (4)',4],['tat','Armadura tática ou militar (6, −1 dado com Destreza)',6]];
// frenesi: provocações do livro com a dificuldade
const FRZ={fur:['Fúria',[['Um amigo foi morto',2],['Provocação ou agressão',2],['Ofensa de alguém abaixo de você',2],['Humilhação em público',2],['Um Pilar ou amante foi ferido',3],['Um Pilar ou amante foi morto',4]]],
 fome:['Fome',[['Ver ou cheirar sangue com Fome 4 ou mais',2],['Provar sangue com Fome 4 ou mais',3],['Falhar numa Checagem com Fome 5',4]]],
 ter:['Terror',[['Fogueira',2],['Ser queimado',2],['Dentro de um prédio em chamas',3],['Sol encoberto',3],['Sol em cheio',4]]]};
// Compulsões gerais: [nome, o que acontece]
const CMP={fome:['Fome','Só quer se alimentar: −2 dados em tudo que não for isso, até saciar pelo menos 1 de Fome.'],dom:['Dominância','Precisa vencer e aparecer: −2 dados em trabalho de equipe e em tudo que não mostre a sua superioridade, até alguém ceder.'],dano:['Dano','Quer destruir: −2 dados em tudo que não cause dano na hora, a alguém ou a algo de valor, até conseguir.'],par:['Paranoia','Vê ameaça em tudo: −2 dados em tudo que não for fugir ou vencer o perigo, até passar um tempo num lugar seguro.']};
// de onde vem o sangue: [id, nome, Fome saciada, tipo (a animal, b bolsa, h humano, v vampiro), observação]
const FEED=[['h1','Humano: alguns goles',1,'h','Sem risco para a pessoa.'],['h2','Humano: o máximo sem ferir',2,'h','Leva uma cena.'],['h3','Humano: ferindo',3,'h','A pessoa leva dano agravado e corre risco de morte.'],['h4','Humano: ferindo muito',4,'h','A pessoa leva dano agravado e corre risco de morte.'],['hm','Humano: beber até matar',5,'h','O único jeito de chegar a Fome 0.'],
 ['ap','Animal médio ou vários pequenos',1,'a','Um cachorro, três ou quatro gatos, uma dúzia de ratos.'],['ag','Animal grande',2,'a','Um cavalo ou uma vaca.'],['fa','O seu famulus',4,'a','Suculência Animal: 4 de Fome.'],['bo','Bolsa de sangue',1,'b','Sem Ressonância.'],['va','Outro vampiro',1,'v','A Fome sai de você e entra nele. Cuidado com o Laço de Sangue.'],['x','Outra quantidade',1,'x','']];
// Potência do Sangue que cada geração aceita
const BPL=g=>({4:[5,10],5:[4,9],6:[3,8],7:[3,7],8:[2,6],9:[2,5],10:[1,4],11:[1,4],12:[1,3],13:[1,3]})[g]||[0,0];
// linha da armadura em uso, do livro ou homebrew
const vArmd=k=>(window.fcAtq&&fcAtq.row('vm',k))||ARM.find(x=>x[0]===k)||null;
const ALQ={fix:['Fixatio: num laboratório','int'],ath:['Athanor Corporis: no seu corpo','vig'],cal:['Calcinatio: no corpo de um humano','man']};
const VTABS=[['geral','Geral'],['att','Perícias'],['com','Combate'],['dis','Disciplinas'],['van','Vantagens'],['itn','Itens'],['pers','Notas']];
// ---------- ficha ----------
const vNovo=()=>({id:vUid(),sis:'vm',v:1,nome:'',jogador:'',cla:'bru',ger:'13',bp:1,hum:7,fome:1,a:{for:1,des:1,vig:1,car:1,man:1,aut:1,int:1,rac:1,det:1}});
const vFix=c=>{c.sis='vm';if(window.fcAtq)fcAtq.load(c);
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
 ['van','def','ant','conv','pedra','cond','inv','rit','ef','arm'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});
 c.arm=c.arm.filter(x=>x&&typeof x==='object').map(x=>({id:x.id||vUid(),n:String(x.n||''),t:WTP[x.t]?x.t:'a1',v:cl(n0(x.v),0,20),d:WDN[x.d]?x.d:'cor',a:AN[x.a]?x.a:'',...(x.hb?{hb:x.hb}:{})}));
 if(!vArmd(c.prot))c.prot='';if(!ALQ[c.alqm])c.alqm='fix';if(!GRP[c.mt])c.mt='';c.nag=c.nag?1:0;c.mdg=nn(c.mdg);
 return c};
const dLv=(c,id)=>{const x=c.dis.find(y=>y.id===id);return x?x.nv:0};
const fortiOn=c=>{const x=c.dis.find(y=>y.id==='for');return x&&x.p.includes('Resiliência')?x.nv:0};
// efeitos em andamento (a lista comum fica no index.html, FCEF)
const efL=c=>window.FCEF?FCEF.list(c):[],ef=(c,k)=>window.FCEF?FCEF.sum(c,k):0,efOn=(c,n)=>efL(c).find(x=>x.n===n)||null;
const efAdd=(c,n,o)=>window.FCEF?FCEF.add(c,Object.assign({n,a:'pw'},o)):null,efEnd=(c,n)=>{if(window.FCEF)FCEF.end(c,x=>x.n===n)};
const temP=(c,n)=>c.dis.some(x=>x.p.includes(n));
const inFrz=c=>c.cond.some(x=>/^Em frenesi/.test(x));
function vCalc(c){const R={};
 R.vitMax=Math.max(1,c.a.vig+3+fortiOn(c)+c.x.vit+ef(c,'vit'));
 R.fvMax=Math.max(1,c.a.aut+c.a.det+c.x.fv);
 const fx=t=>{const s=Math.min(t.s,99),a=Math.min(t.a,99);return {s,a}};
 R.vt=fx(c.vt);R.fv=fx(c.fv);
 const fit=(t,m)=>{let a=Math.min(t.a,m),s=Math.min(t.s,m-a);return {s,a}};
 R.vt=fit(R.vt,R.vitMax);R.fv=fit(R.fv,R.fvMax);
 R.vitAt=R.vitMax-R.vt.s-R.vt.a;R.fvAt=R.fvMax-R.fv.s-R.fv.a;
 R.debV=R.vitAt<=0;R.debF=R.fvAt<=0;R.torpor=R.vt.a>=R.vitMax;
 R.bp=cl(c.bp+ef(c,'bp'),0,10);R.B=BP[R.bp];R.lim=BPL(+c.ger);
 R.C=CL(c.cla);R.clanD=R.C?R.C[2]:[];
 R.xpL=Math.max(0,c.xp-c.xpg);
 R.huV=Math.max(0,10-c.hum-c.man);R.degen=c.man>10-c.hum;
 R.frz=Math.max(0,R.fvAt)+Math.floor(c.hum/3);
 c._c={vitMax:R.vitMax,fvMax:R.fvMax,cn:(R.C?R.C[1]:''),bp:c.bp,hum:c.hum,fome:c.fome};
 return R}
// ---------- dano ----------
const hurt=(t,max,n,agg)=>{let free=Math.max(0,max-t.s-t.a);const put=Math.min(n,free),r=n-put;if(agg)t.a+=put;else t.s+=put;
 if(r>0){const cv=Math.min(r,t.s);t.s-=cv;t.a+=cv}t.a=Math.min(t.a,max);t.s=Math.min(t.s,max-t.a)};
const heal=(t,n,agg)=>{if(agg)t.a=Math.max(0,t.a-n);else t.s=Math.max(0,t.s-n)};
// ---------- rolagens ----------
const tone=r=>!r.ok?'fail':r.crit?'crit':'';
// o.hg: Fome que vale nesta rolagem (a de antes das Checagens); o.fim(r): o que acontece com o resultado (devolve um texto)
function vRoll(c,t,pool,o={}){pool=Math.max(1,n0(pool));const hg=o.noh?0:Math.min(o.hg!=null?o.hg:c.fome,pool);
 const dice=Array.from({length:pool},(_,i)=>({f:10,v:d10(),h:i>=pool-hg}));
 return show(c,t,dice,o)}
function score(dice,dif){let s=dice.filter(x=>x.v>=6).length;const tens=dice.filter(x=>x.v===10),pr=Math.floor(tens.length/2);s+=pr*2;
 const crit=pr>0,messy=crit&&tens.some(x=>x.h),one=dice.some(x=>x.h&&x.v===1);
 const ok=dif?s>=dif:s>0;return {s,crit,messy,one,ok,bes:!ok&&one}}
function show(c,t,dice,o){const r=score(dice,o.dif||0);const hg=dice.filter(x=>x.h).length;
 let note=!r.ok?(r.one?'Falha bestial: um 1 na Fome. A Besta age.':o.dif?'Falhou.':'Nenhum sucesso.'):r.messy?'Crítico bestial! Consegue, mas do jeito da Besta.':r.crit?'Sucesso crítico!':'';
 const mais=x=>{if(x)note+=(note?' · ':'')+x};
 if(r.ok&&o.dif)mais('Passou'+(r.s>o.dif?' com margem '+(r.s-o.dif):''));
 if(r.ok&&!o.dif&&r.one)mais('Há um 1 na Fome: se não bastar, é falha bestial');
 if(o.fim)mais(o.fim(r));
 mais(o.note);if(o.fz)mais('Uma Checagem falhou com Fome 5: teste o frenesi de fome');
 const sub=dice.length+' dado'+(dice.length>1?'s':'')+(hg?' · '+hg+' de Fome':'')+(o.dif?' · dificuldade '+o.dif:'')+' · sucessos';
 const R0=vCalc(c),can=!o.nowp&&!inFrz(c)&&R0.fv.a<R0.fvMax&&dice.some(x=>!x.h&&x.v<6);
 const rr=can?{l:'Força de Vontade: rolar de novo até 3',fn:()=>{const R=vCalc(c);if(R.fv.a>=R.fvMax){toast('Força de Vontade toda com dano agravado: não dá para rolar de novo');return}
  c.fv.s=R.fv.s;c.fv.a=R.fv.a;hurt(c.fv,R.fvMax,1,false);if(R.fvAt<=0)toast('Força de Vontade sem caixas livres: 1 dano superficial virou agravado');save();vRender();
  let k=0;const nd=dice.map(x=>{if(!x.h&&x.v<6&&k<3){k++;return {f:10,v:d10(),h:false}}return x});show(c,t+' (de novo)',nd,Object.assign({},o,{nowp:1}))}}:null;
 const r2=o.fz?{l:'Testar frenesi de fome',fn:()=>vFrz(c,'fome',4)}:o.r2||(r.bes&&!o.noh&&!inFrz(c)?{l:'Sortear Compulsão',fn:()=>vComp(c)}:null);
 if(window.fcRoll)fcRoll({t,d:dice,max:24,tot:r.s,sub,note,tone:tone(r),rr,r2,sys:'vm'});else toast(t+': '+r.s+' sucessos');
 return r}
// Checagens de Sangue. L = [[quantas, nível do poder (0 = não é poder)]]; m: '' de propósito (não dá com Fome 5), 'o' obrigado, 't' passar de Fome 5 é Torpor.
// Devolve quantas falharam com a Fome já em 5, ou -1 se não deu para fazer.
const FOME5='Fome 5: não dá para fazer Checagem de Sangue de propósito';
function rouse(c,lab,L=[[1,0]],m=''){const R=vCalc(c);if(c.fome>=5&&!m){toast(FOME5);return -1}
 let up=0,ex=0;const ds=[];
 L.forEach(([n,lv])=>{for(let i=0;i<n;i++){let v=d10();
  if(v<6&&lv&&lv<=R.B[3]){ds.push({f:10,v,h:false});v=d10()}
  ds.push({f:10,v,h:true});if(v<6){if(c.fome>=5)ex++;else{c.fome++;up++}}}});
 const tor=m==='t'&&ex>0;if(tor&&!c.cond.includes('Torpor'))c.cond.push('Torpor');
 save();vRender();
 const note=(up?'A Fome subiu para '+c.fome+'.':'A Fome continua em '+c.fome+'.')+(tor?' Ela passaria de 5: você entra em Torpor.':ex?' Falhou com Fome 5: teste o frenesi de fome (Dificuldade 4).':'');
 if(window.fcRoll)fcRoll({t:'Checagem de Sangue'+(lab?' · '+lab:''),d:ds,tot:up?'+'+up:'0',sub:'Fome subiu',note,tone:up||ex?'fail':'',r2:ex&&!tor?{l:'Testar frenesi de fome',fn:()=>vFrz(c,'fome',4)}:null,sys:'vm'});else toast(note);
 return ex}
// rolagem que pode pedir Checagens de Sangue antes (poder, ritual, Surto). A Fome ganha agora só vale a partir da próxima rolagem (p. 211)
function vGo(c,t,n,o={},L=[]){const R=vCalc(c),A=L.filter(x=>x[0]>0),sg=VSURGE?R.B[0]:0;
 if(c.fome>=5&&(sg||A.length)){toast(FOME5+(sg&&!A.length?' (Surto de Sangue)':''));if(sg){VSURGE=false;vRender()}return false}
 if(sg){A.push([1,0]);VSURGE=false}
 const hg=c.fome,q=Object.assign({},o,{hg,note:[o.note,sg?'+'+sg+' Surto':''].filter(Boolean).join(' · ')}),tit=o.lab||t;
 if(!A.length){vRoll(c,t,n,q);return true}
 if(rouse(c,A.length===1&&sg?'Surto de Sangue':sg?tit+' e Surto':tit,A)>0)q.fz=1;
 setTimeout(()=>{if(vc&&vc.id===c.id)vRoll(vc,t,n+sg,q)},1700);return true}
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
const poolTx=(p,did)=>p?p.split('+').map(x=>x==='D'?DISN[did]:x.slice(0,2)==='D:'?DISN[x.slice(2)]:x[0]==='_'?SN[x.slice(1)]:AN[x]||SN[x]||x).join(' + '):'';
const GOF=k=>(ATT.find(x=>x[0]===k)||[])[2]||'',GK={f:'fis',s:'soc',m:'men'},sg=v=>(v>0?'+':'−')+Math.abs(v);
// valor do Atributo (Poder Vindo da Dor soma o dano sofrido, até Surto + 6)
const atr=(c,R,k)=>{const b=c.a[k]||0,x=efOn(c,'Poder Vindo da Dor');return x&&x.at===k?Math.max(b,Math.min(b+R.vt.s+R.vt.a,6+R.B[0])):b};
const pts=(c,R,p,did)=>p.split('+').reduce((s,x)=>s+(x==='D'?dLv(c,did):x.slice(0,2)==='D:'?dLv(c,x.slice(2)):x[0]==='_'?c.p[x.slice(1)]||0:AN[x]?atr(c,R,x):c.p[x]||0),0);
// Debilitado: Vitalidade cheia pesa nas físicas, Força de Vontade cheia nas sociais e mentais, Máculas demais em tudo (não acumula)
const pen=(c,R,k)=>{const g=GOF(k);if(R.degen)return 2;if(g==='f')return R.debV&&!inFrz(c)&&!efOn(c,'Poder Vindo da Dor')?2:0;return g&&R.debF?2:0};
// parada completa: pontos, Potência do Sangue nas Disciplinas, Debilitado, efeitos e Compulsão. o.cp: rolagem que serve a essa Compulsão; o.nocp: ignora as Compulsões
function pz(c,R,p,did,o={}){const a=p.split('+')[0],g=GOF(a),nt=[];let n=pts(c,R,p,did);const so=(v,l)=>{if(v){n+=v;nt.push(sg(v)+' '+l)}};
 if(/(^|\+)D(:|$|\+)/.test(p)){so(R.B[2],'Potência do Sangue');if(VP.feio&&c.cla==='tor')so(-R.B[4],'lugar sem beleza')}
 so(-pen(c,R,a),'Debilitado');
 if(a==='des'&&c.prot==='tat')so(-1,'armadura');
 efL(c).forEach(e=>{const x=e.fx;if(!x||e.cp&&(o.nocp||o.cp===e.cp))return;so((+x.dados||0)+(+x[GK[g]]||0)+(+x['d_'+a]||0)-(+x.perf||0),e.n)});
 return {n:Math.max(1,n),nt}}
const humP=c=>c.hum>5?0:c.hum===5?1:c.hum===4?2:c.hum===3?4:c.hum===2?(efOn(c,'Rubor de Vida')?4:6):efOn(c,'Rubor de Vida')?5:8;
// bônus e penalidades que só valem em algumas rolagens: a pessoa liga e desliga na aba Perícias. [id, texto, valor, já vem ligado?]
function vBon(c,R){const a=VP.a,s=VP.s,d=VP.dis,g=GOF(a),L=[],on=n=>!!efOn(c,n),add=(id,l,v,def)=>{if(v)L.push({id,l,v,def:!!def})};
 if(s&&String(c.e[s]||'').trim())add('esp','Especialização: '+c.e[s],1);
 if(s==='pcp'&&temP(c,'Sentidos Aguçados'))add('sen','Sentidos Aguçados',dLv(c,'aus'),on('Sentidos Aguçados'));
 if((a==='car'||s==='pes'||s==='per')&&temP(c,'Fascínio')&&!on('Amedrontar'))add('fas','Fascínio',dLv(c,'pre'),on('Fascínio'));
 if(s==='inm'&&temP(c,'Amedrontar')&&!on('Fascínio'))add('ame','Amedrontar',dLv(c,'pre'),on('Amedrontar'));
 if(s==='inm'&&temP(c,'Olhos da Besta'))add('olh','Olhos da Besta, contra mortais',2);
 if(g==='s'&&temP(c,'Transe'))add('tra','Contra quem está em Transe',dLv(c,'pre'));
 if((g==='s'||s==='inm')&&on('Centelha de Fúria'))add('cen','Centelha de Fúria: provocar raiva',dLv(c,'pot'));
 if(a==='des'&&on('Rapidez'))add('rap','Rapidez: fora do combate ou uma esquiva',dLv(c,'cel'),1);
 if(a==='for'&&on('Poderio'))add('pod','Poderio: teste de Força',dLv(c,'pot'),1);
 if(/^(aut|det|int|rac)$/.test(a)&&!d&&temP(c,'Mente Inescrutável'))add('men','Mente Inescrutável: resistir a coerção, sedução ou controle',dLv(c,'for'));
 if(!d)add('res','Resistir a uma Disciplina',R.B[2]);
 if(inFrz(c)&&!d)add('frz','Em frenesi: resistir a Dominação ou Presença',3);
 if((g==='s'||(SKL.find(x=>x[0]===s)||[])[2]==='s')&&c.hum<6)add('hum','Lidar com humanos (Humanidade '+c.hum+')',-humP(c));
 if(c.cla==='nos'&&/^(sub|per|fur|ofi)$/.test(s))add('nos','Esconder a deformidade',-R.B[4]);
 if(d&&c.cla==='tor')L.push({id:'tor',l:'Lugar sem beleza',v:-R.B[4],def:!!VP.feio,w:1});
 const cp=efL(c).filter(x=>x.cp&&x.fx);if(cp.length)L.push({id:'cp',l:'É para cumprir a Compulsão',v:0,def:false,w:1});
 return L.map(b=>Object.assign(b,{on:VP.o[b.id]!=null?!!VP.o[b.id]:b.def}))}
// a parada montada na aba Perícias: a prévia e a rolagem usam esta mesma conta
function vPar(c,R){const p=[VP.a,VP.s?'_'+VP.s:'',VP.dis?'D':''].filter(Boolean).join('+'),B=vBon(c,R),z=pz(c,R,p,VP.dis,{nocp:B.some(b=>b.id==='cp'&&b.on)});
 let n=pts(c,R,p,VP.dis)+z.nt.reduce((s,x)=>s+(+x.replace('−','-').split(' ')[0]),0);const nt=z.nt.slice();
 B.forEach(b=>{if(b.on&&!b.w){n+=b.v;nt.push(sg(b.v)+' '+b.l.split(':')[0])}});if(VP.x){n+=VP.x;nt.push(sg(VP.x)+' extras')}
 return {p,n:Math.max(1,n),nt,B,t:poolTx(p,VP.dis)}}
// ---------- ataques ----------
const atks=c=>[{id:'_d',n:'Desarmado',t:'bri',v:0,d:'imp'},...(efOn(c,'Armas Ferais')?[{id:'_g',n:'Garras ou presas',t:'bri',v:2,d:'gar'}]:[]),{id:'_m',n:'Mordida',t:'bri',v:0,d:'mor'},...c.arm];
function vAtk(c,R,w){const T=WTP[w.t],a=w.a||T[1],sk=T[2],z=pz(c,R,a+'+_'+sk,'',{cp:'dano'}),pw=efOn(c,'Poderio')?dLv(c,'pot'):0;
 const br=w.t==='bri',ab=w.t==='a1'||w.t==='a2',nt=z.nt.slice();let n=z.n;const E=VA.e&&String(c.e[sk]||'').trim();if(E){n++;nt.push('+1 especialização')}if(VA.x){n+=VA.x;nt.push(sg(VA.x)+' extras')}
 const v=w.d==='mor'?0:Math.max(0,w.v+(br?pw:ab?Math.ceil(pw/2):0)+ef(c,'dano'));
 const cer=efOn(c,br||ab?'Golpe Relâmpago':'Mira Infalível'),me=w.d==='mor'?(efOn(c,'Armas Ferais')||c.cond.includes('Agarrado')?0:1):VA.l?2:0;
 return {n:Math.max(1,n),nt,v,cer,me,br,tx:poolTx(a+'+_'+sk)}}
// o que o último ataque causa, pelos sucessos de quem se defendeu
function vDanoTx(c,D){const ca=String(D.alvo??'').trim();if(!D.s)return 'Errou: nenhum sucesso sobrou.';
 if(ca==='')return 'Escreva os sucessos de quem se defendeu para ver o dano.';const m=D.s-nn(ca);if(m<0)return 'Errou: o alvo teve mais sucessos.';
 if(D.d==='mor')return 'Acertou: 2 de dano agravado, e o alvo fica agarrado pela mordida.';
 const t=m+D.v,mt=Math.ceil(t/2);if(!t)return 'Acertou, mas sem margem: nenhum dano.';
 const vp=D.pc?t+' agravado (Punho de Caim)':D.d==='gar'?t+' superficial, sem dividir':mt+' superficial (metade de '+t+')';
 const mo=D.pc||D.d!=='imp'?t+' agravado':mt+' superficial (metade de '+t+')'+(D.cl?', ou '+t+' agravado com Corpo Letal':'');
 return 'Margem '+m+(D.v?' + '+D.v+' de bônus':'')+' = '+t+' de dano. Em vampiro: '+vp+'. Em mortal ou Sangue-Ralo: '+mo+'.'+(D.loc&&t>=5&&/estaca/i.test(D.n)?' Se mirou no coração, a estaca o atravessa e paralisa o vampiro.':'')}
// ---------- telas ----------
function vmHome(){SYS='vm';vTheme(true);vc=null;VL.solo=false;vPkClose();
 $('#ttl').textContent='Vampiro: A Máscara';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar aos sistemas');const n=$('#nav');n.hidden=true;n.classList.remove('ynav');
 const L=db.filter(x=>x.sis==='vm');
 $('#app').innerHTML=`<div class="row" style="margin:14px 2px 6px"><button class="btn r" data-vx="new">+ Nova ficha</button><button class="btn" id="bkp">Backup</button></div><button type="button" class="ylbk" data-vx="regras"><span class="ylbki" aria-hidden="true"><svg viewBox="0 0 32 32" width="26" height="26"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M16 8c-3-2.4-7-3-11-2.4v19c4-.6 8 0 11 2.4 3-2.4 7-3 11-2.4v-19c-4-.6-8 0-11 2.4z"/><path d="M16 8v19"/></g></svg></span><span><b>Regras, clãs e disciplinas</b><small>Clãs, Disciplinas e poderes do Livro Básico, predadores e Potência de Sangue</small></span></button>`+(typeof bkBanner==='function'?bkBanner():'')+
  (L.length?L.map(c=>{vFix(c);const k=CL(c.cla);return `<div class="card" data-vx="open" data-id="${c.id}"><div class="crest" aria-hidden="true">${esc((c.nome||'?').trim().charAt(0).toUpperCase()||'?')}</div><div><div class="ct">${esc(c.nome)||'Sem nome'}</div><div class="mut">${esc([k&&k[1],c.conceito].filter(Boolean).join(' · '))||'Vampiro'}</div></div><button class="btn" data-vx="del" data-id="${c.id}" aria-label="Apagar ficha" style="min-width:38px;padding:0">${VARM===c.id?'?':'✕'}</button></div>`}).join(''):'<div class="empty"><div class="big">Nenhuma ficha ainda</div><p>Toque em “Nova ficha” para criar o seu vampiro.</p></div>');
 $('#app').insertAdjacentHTML('beforeend',NOTA+(typeof bkFoot==='function'?bkFoot():''))}
const vBody=(k,c,R)=>k==='geral'?vGeral(c,R):k==='att'?vAtt(c,R):k==='com'?vCom(c,R):k==='dis'?vDis(c,R):k==='van'?vVan(c,R):k==='itn'?vItn(c,R):vPers(c,R);
function vRender(){const c=vc;if(!c&&!VL.solo)return;SYS='vm';vTheme(true);
 const n=$('#nav');
 if(VL.solo){$('#ttl').textContent='Regras';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar');n.hidden=true}
 else{$('#ttl').textContent=c.nome||'Nova ficha';$('#bk').hidden=false;$('#bk').setAttribute('aria-label','Voltar às fichas');n.hidden=false;n.classList.add('ynav');
  n.innerHTML=VTABS.map(([k,l])=>`<button data-vx="tab" data-k="${k}" class="${VT===k?'on':''}">${l}</button>`).join('');const on=n.querySelector('.on');if(on){const L=on.offsetLeft,W=on.offsetWidth;if(L<n.scrollLeft||L+W>n.scrollLeft+n.clientWidth)n.scrollLeft=Math.max(0,L-(n.clientWidth-W)/2)}}
 const y=window.scrollY;
 if(VL.solo){$('#app').innerHTML=vLiv();return}
 vFix(c);if(VP.id!==c.id)vZera(c.id);const R=vCalc(c);
 if(window.pcWinOn&&pcWinOn()&&window.pcWinRender){pcWinRender();if(VPK)vPkDraw();return}
 $('#app').innerHTML=vBody(VT,c,R);
 window.scrollTo(0,y);if(VPK)vPkDraw()}
function vGeral(c,R){let h=window.mesaRow?mesaRow(c):'';const C=R.C;
 h+=vBox('Personagem',`${vIn('Nome','nome',c.nome)}<div class="g2">${vIn('Jogador','jogador',c.jogador)}${vIn('Crônica','cronica',c.cronica)}</div>
  <div class="g2"><div><label>Clã</label>${vSel('cla',c.cla,CLA.map(x=>[x[0],x[1]]),'Clã')}</div><div><label>Geração</label>${vSel('ger',c.ger,GEN.filter(g=>g[0]===c.ger||(+g[0]>13)===(c.cla==='sr')),'Geração')}</div></div>
  <div class="g2">${vIn('Conceito','conceito',c.conceito,{ph:'Ex.: Jornalista caída em desgraça'})}<div><label>Predador</label>${vSel('pred',c.pred,[['','—'],...PRED.map(p=>[p[0],p[0]])],'Tipo de predador')}</div></div>
  <div class="g2">${vIn('Senhor','senhor',c.senhor,{ph:'Quem criou você'})}${vIn('Seita','seita',c.seita,{ph:'Camarilla, Anarquistas…'})}</div>
  <div class="g2">${vIn('Ambição','ambicao',c.ambicao,{ph:'Objetivo de longo prazo'})}${vIn('Desejo','desejo',c.desejo,{ph:'O que quer nesta sessão'})}</div>`);
 h+=vBox('Atributos',`<div class="vatt">${['f','s','m'].map(g=>`<div class="vcol"><h5 class="zh5">${GRP[g]}</h5>${ATT.filter(x=>x[2]===g).map(([k,n])=>`<div class="vrow${VP.a===k?' sel':''}"><button type="button" class="vnm" data-vx="pa" data-k="${k}">${n}</button>${atr(c,R,k)!==c.a[k]?`<b class="vup">${atr(c,R,k)}</b>`:''}${dots('a.'+k,c.a[k],5,n,1)}</div>`).join('')}</div>`).join('')}</div>`);
 h+=vBox('Experiência',`<div class="g2">${vIn('XP total','xp',c.xp||'',{n:1,ph:'0'})}${vIn('XP gasta','xpg',c.xpg||'',{n:1,ph:'0'})}</div><p class="ytip">Disponível: <b>${R.xpL}</b>. Os custos estão em Regras.</p>`);
 h+=fcEfeitosH(c,'data-vk');
 return h}
// dano, cura, frenesi e ajustes, fora da aba (a janela é do ficha.js)
window.vmRec=c=>{const R=vCalc(c);
 const trk=(lb,t,max,at,k,deb)=>`<div class="vtr"><div class="vtrh"><b>${lb}</b><span class="mut">${at} de ${max}</span>${deb?`<span class="vbad">${k==='vt'&&R.torpor?'Torpor':'Debilitado'}</span>`:''}</div>${track(t,max,k,lb)}
  <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button type="button" class="btn" data-vx="dmg" data-k="${k}">Sofrer dano</button><button type="button" class="btn" data-vx="cure" data-k="${k}">Curar</button>${k==='fv'?'<button type="button" class="btn" data-vx="rfv">Rolar</button>':''}</div></div>`;
 return `${trk('Vitalidade',R.vt,R.vitMax,R.vitAt,'vt',R.debV)}${trk('Força de Vontade',R.fv,R.fvMax,R.fvAt,'fv',R.debF)}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px"><button type="button" class="btn r" data-vx="mend"${R.vt.s?'':' disabled'}>Curar com sangue (+${R.B[1]})</button><button type="button" class="btn" data-vx="agr"${R.vt.a&&!c.nag?'':' disabled'}>Curar agravado</button><button type="button" class="btn${inFrz(c)?' r':''}" data-vx="frz">${inFrz(c)?'Em frenesi':'Resistir ao frenesi'}</button><button type="button" class="btn" data-vx="sess">Nova sessão</button></div>
  <p class="ytip">Barra = dano superficial, X = agravado. Vitalidade = Vigor + 3${fortiOn(c)?' + Resiliência':''}; Força de Vontade = Autocontrole + Determinação. ${R.degen?'Máculas demais: −2 dados em tudo.':'Debilitado: −2 dados em testes '+(R.debV?'físicos':'')+(R.debV&&R.debF?' e ':'')+(R.debF?'sociais e mentais':R.debV?'':'(físicos pela Vitalidade, sociais e mentais pela Força de Vontade)')+'.'} Curar agravado: uma vez por noite, com três Checagens de Sangue.${c.nag?' Você já curou nesta noite.':''}</p>
  <details class="ytoc"><summary>Ajustes</summary><div class="g2">${vIn('Vitalidade extra','x.vit',c.x.vit,{n:1})}${vIn('Força de Vontade extra','x.fv',c.x.fv,{n:1})}</div></details>`};
function vCom(c,R){let h='';const C=R.C;
 // Fome
 h+=vBox('Fome',`<div class="vhung" role="group" aria-label="Fome ${c.fome} de 5">${[1,2,3,4,5].map(i=>`<button type="button" class="vdrop${i<=c.fome?' on':''}" data-vx="fome" data-v="${i}" aria-label="Fome ${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C9 7.4 5.5 11 5.5 15a6.5 6.5 0 0 0 13 0c0-4-3.5-7.6-6.5-12.5z"/></svg></button>`).join('')}<b class="vhn">${c.fome}</b></div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px"><button type="button" class="btn r" data-vx="rouse">Checagem de Sangue</button><button type="button" class="btn" data-vx="blush">Rubor de Vida</button><button type="button" class="btn" data-vx="feed">Alimentar-se</button><button type="button" class="btn${VSURGE?' r':''}" data-vx="surge" aria-pressed="${VSURGE}">Surto de Sangue${VSURGE?' ligado':''}</button><button type="button" class="btn" data-vx="desp">Despertar</button></div>
  <p class="ytip">Cada ponto de Fome vira um dado vermelho nas rolagens. A Fome ganha numa Checagem só conta a partir da rolagem seguinte. ${VSURGE?'O Surto soma +'+R.B[0]+' na próxima rolagem de qualquer aba (a Checagem de Sangue é feita na hora).':'Surto de Sangue: Checagem de Sangue para somar +'+R.B[0]+' a uma rolagem.'}</p>`);
 h+=vArm(c,R);
 if(window.FCEF)h+=vBox('Efeitos em andamento',FCEF.html(c));
 // Humanidade
 h+=vBox('Humanidade',`<div class="vhum" role="group" aria-label="Humanidade ${c.hum}, ${c.man} Máculas">${Array.from({length:10},(_,i)=>{const st=i>=10-c.man;return `<button type="button" class="vhb${i<c.hum?' on':''}${st?' st':''}" data-vx="hum" data-v="${i+1}" aria-label="Humanidade ${i+1}"></button>`}).join('')}</div>
  <p class="mut" style="margin:10px 2px 0">Máculas: <b>${c.man}</b></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px"><button type="button" class="btn" data-vx="stain" data-d="1">+ Mácula</button><button type="button" class="btn" data-vx="stain" data-d="-1"${c.man?'':' disabled'}>− Mácula</button><button type="button" class="btn r" data-vx="remorse"${c.man?'':' disabled'}>Teste de Remorso</button><button type="button" class="btn" data-vx="rhu">Rolar Humanidade</button>${R.degen?'<button type="button" class="btn" data-vx="limpa">Perder 1 de Humanidade e limpar as Máculas</button>':''}</div>
  <p class="ytip">${R.degen?'<b>Máculas demais:</b> −2 dados em tudo, e cada Mácula que passa do limite já entrou como 1 de dano agravado na Força de Vontade. ':''}${humP(c)?'Com Humanidade '+c.hum+', lidar com humanos tira '+humP(c)+(humP(c)>1?' dados':' dado')+': a opção aparece em Montar parada. ':''}Toque nas caixas para mudar a Humanidade. Máculas preenchem da direita para a esquerda.</p>`);
 // Sangue
 h+=vBox('Sangue',`<div class="g2"><div><label>Potência do Sangue</label>${dots('bp',c.bp,10,'Potência do Sangue')}${R.bp!==c.bp?`<b class="vup">agora ${R.bp}</b>`:''}</div><div><label>Perdição do clã</label><b class="vbig">Gravidade ${R.B[4]}</b></div></div>
  <div class="ykv" style="margin-top:8px"><span><small>Surto</small><b>+${R.B[0]} dados</b></span><span><small>Cura por Checagem</small><b>${R.B[1]} superficial</b></span><span><small>Bônus de Disciplina</small><b>${R.B[2]?'+'+R.B[2]:'—'}</b></span><span><small>Rerrolagem de Checagem</small><b>${R.B[3]?'até nível '+R.B[3]:'—'}</b></span></div>
  ${c.bp<R.lim[0]||c.bp>R.lim[1]?`<p class="ytip"><b>Confira:</b> na ${esc(c.ger)}ª geração a Potência do Sangue vai de ${R.lim[0]} a ${R.lim[1]}.</p>`:''}<p class="ytip"><b>Alimentação:</b> ${esc(R.B[5])}.</p>
  ${C?`<p class="ytip"><b>Perdição (${esc(C[1])}):</b> ${esc(C[3])}</p>${c.cla==='mal'?`<div><label>Tipo de parada que a perdição atinge</label>${vSel('mt',c.mt,[['','Escolha'],['f','Físicas'],['s','Sociais'],['m','Mentais']],'Tipo de parada da perdição')}</div>`:''}<p class="ytip"><b>Compulsão:</b> ${esc(C[4])}</p>`:''}`);
 h+=vBox('Condições',`<div class="ychips">${COND.map(n=>`<button type="button" class="ychip${c.cond.includes(n)?' on':''}" data-vx="cond" data-n="${esc(n)}" aria-pressed="${c.cond.includes(n)}">${esc(n)}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button type="button" class="btn" data-vx="comp">Sortear Compulsão</button></div>`);
 return h}
// ataques e armadura
function vArm(c,R){const o=(k,l)=>`<button type="button" class="ychip${VA[k]?' on':''}" data-vx="va" data-k="${k}" aria-pressed="${!!VA[k]}">${l}</button>`;
 return vBox('Ataques',`${atks(c).map(w=>{const z=vAtk(c,R,w),nx=w.id[0]==='_',ic=w.d==='mor'?'2 de dano agravado'+(z.me?', −1 sucesso':''):'dano: margem'+(z.v?' + '+z.v:'')+' · '+(w.d==='gar'?'não divide por 2':WDN[w.d]);
  return `<div class="vwp"><div class="vwpn">${nx?`<b>${esc(w.n)}</b>`:`<button type="button" class="vnm" data-vx="wed" data-id="${w.id}"><b>${esc(w.n||'Arma')}</b></button>`}<small>${esc(z.tx)} · ${ic}</small></div><button type="button" class="btn r" data-vx="atk" data-id="${w.id}">Atacar · ${z.n+(VSURGE?R.B[0]:0)}</button></div>`}).join('')}
  <div class="ychips" style="margin-top:10px"><button type="button" class="ychip${VSURGE?' on':''}" data-vx="surge" aria-pressed="${VSURGE}">Surto +${R.B[0]}</button>${o('e','Especialização +1')}${o('l','Golpe localizado (−2 sucessos)')}</div>
  <div class="g2" style="margin-top:8px"><div><label>Dados extras no ataque</label><input id="vax" type="number" inputmode="numeric" value="${VA.x||''}" placeholder="0" aria-label="Dados extras no ataque"></div><div><label>Armadura</label>${vSel('prot',c.prot,ARM.map(x=>[x[0],x[1]]).concat(window.fcAtq?fcAtq.opts('vm','arm',c.prot):[]),'Armadura')}</div></div>
  ${VD?`<div class="vdn"><div class="vdnh"><b>${esc(VD.n)}: ${VD.s} sucesso${VD.s===1?'':'s'}</b><button type="button" class="fsx" data-vx="vdx" aria-label="Fechar o último ataque">✕</button></div><label class="vdnl">Sucessos do alvo<input id="vdal" type="number" inputmode="numeric" min="0" value="${esc(VD.alvo)}"></label><p class="vdnr">${esc(vDanoTx(c,VD))}</p></div>`:''}
  <button type="button" class="btn" data-vx="wadd" style="margin-top:10px">+ Arma da lista</button>${window.fcAtq?fcAtq.bar('vm'):''}
  <p class="ytip">Quem ataca vence no empate. A armadura só ajuda mortais e Sangues-Ralos: para vampiros, lâminas e tiros já são dano superficial.</p>`)}
function vAtt(c,R){let h='';
 const dl=c.dis.filter(x=>x.nv>0);
 if(VP.dis&&!dl.some(x=>x.id===VP.dis))VP.dis='';const z=vPar(c,R),pn=z.n+(VSURGE?R.B[0]:0);
 h+=vBox('Montar parada',`<div class="g2"><div><label>Atributo</label>${vSel('_pa',VP.a,ATT.map(([k,n])=>[k,n+' ('+atr(c,R,k)+')']),'Atributo')}</div><div><label>Habilidade</label>${vSel('_ps',VP.s,[['','—'],...SKL.map(([k,n])=>[k,n+' ('+c.p[k]+')'])],'Habilidade')}</div></div>
  <div class="g2" style="margin-top:6px"><div><label>Disciplina</label>${vSel('_pd',VP.dis,[['','—'],...dl.map(x=>[x.id,DISN[x.id]+' ('+x.nv+')'])],'Disciplina')}</div><div class="g2"><div><label>Dados extras</label><input id="vpx" type="number" inputmode="numeric" value="${VP.x||''}" placeholder="0" aria-label="Dados extras"></div><div><label>Dificuldade</label><input id="vpd" type="number" inputmode="numeric" value="${VP.dif||''}" placeholder="—" aria-label="Dificuldade"></div></div></div>
  <div class="ychips" style="margin-top:10px"><button type="button" class="ychip${VSURGE?' on':''}" data-vx="surge" aria-pressed="${VSURGE}">Surto +${R.B[0]}</button>${z.B.map(b=>`<button type="button" class="ychip${b.on?' on':''}" data-vx="bon" data-id="${b.id}" aria-pressed="${b.on}">${esc(b.l)}${b.v?' '+sg(b.v):''}</button>`).join('')}</div>
  <div class="vpool"><span><b>${pn}</b> dado${pn===1?'':'s'}${c.fome?' · '+Math.min(c.fome,pn)+' de Fome':''}${z.nt.map(x=>' · '+esc(x)).join('')}${VSURGE?' · +'+R.B[0]+' Surto':''}</span><button type="button" class="btn r" data-vx="roll">Rolar</button></div>
  <p class="ytip">Toque no nome de um Atributo ou Habilidade para escolher. Fome, Debilitado, Potência do Sangue e poderes ligados já entram sozinhos; ligue acima o que mais valer nesta rolagem.</p>`);
 h+=vBox('Habilidades',`<div class="vatt">${['f','s','m'].map(g=>`<div class="vcol"><h5 class="zh5">${GRP[g]}</h5>${SKL.filter(x=>x[2]===g).map(([k,n])=>`<div class="vrow${VP.s===k?' sel':''}"><button type="button" class="vnm" data-vx="ps" data-k="${k}">${n}${c.e[k]?`<small>${esc(c.e[k])}</small>`:''}</button>${dots('p.'+k,c.p[k],5,n)}</div>`).join('')}</div>`).join('')}</div>
  <details class="ytoc"><summary>Especializações</summary><div class="vesp">${SKL.filter(([k])=>c.p[k]>0).map(([k,n])=>vIn(n,'e.'+k,c.e[k],{ph:'Ex.: Pistolas, Festas da elite'})).join('')||'<p class="mut">Ponha pelo menos uma bolinha numa Habilidade para dar especialização.</p>'}</div><p class="ytip">Especialização soma 1 dado quando combina com a cena: ligue em “Montar parada”.</p></details>`);
 return h}
function vDis(c,R){let h='';const C=R.C;
 h+=`<p class="ytip" style="margin:12px 4px">Disciplinas do clã${C?' '+esc(C[1]):''}: <b>${C&&C[2].length?C[2].map(k=>DISN[k]).join(', '):'qualquer uma (Caitiff)'}</b>. Bônus de Potência de Sangue em paradas de Disciplina: ${R.B[2]?'+'+R.B[2]:'nenhum'}.</p>`+(c.cla==='tor'?`<div class="ychips" style="margin:0 4px 10px"><button type="button" class="ychip${VP.feio?' on':''}" data-vx="feio" aria-pressed="${!!VP.feio}">Lugar sem beleza: −${R.B[4]} nas Disciplinas</button></div>`:'');
 c.dis.forEach((x,i)=>{const P=POW[x.id]||[];const mine=x.p.map(n=>P.find(p=>p[1]===n)).filter(Boolean);
  const row=(p,cus)=>{const pool=p[3]?pz(c,R,p[3],x.id).n+(VSURGE?R.B[0]:0):0,lig=!cus&&efOn(c,p[1]),off=lig&&!p[3]&&!vCus(p[2]);return `<div class="vpw"><div class="vpwh">${vDet(p[1],p[4]+(p[5]?'\nExige: '+p[5]+'.':''),{sub:'Nível '+p[0]+' · '+p[2]+(p[3]?' · '+poolTx(p[3],x.id):'')+(lig?' · ligado':'')})}<div class="row" style="gap:6px"><button type="button" class="btn${off?'':' r'}" data-vx="use" data-i="${i}" data-n="${esc(p[1])}"${cus?' data-cu="1"':''}>${off?'Desligar':p[3]?'Usar · '+pool+' dados':'Usar'}</button><button type="button" class="fsx" data-vx="pdel" data-i="${i}" data-n="${esc(p[1])}"${cus?' data-cu="1"':''} aria-label="Tirar poder">✕</button></div></div></div>`};
  const nP=x.p.length+x.px.length;
  h+=vBox(DISN[x.id]+(C&&C[2].includes(x.id)?' · clã':''),`<div class="vdh">${dots('dis.'+i+'.nv',x.nv,5,DISN[x.id])}<span class="mut">${nP} de ${x.nv} poderes</span><button type="button" class="fsx" data-vx="ddel" data-i="${i}" aria-label="Tirar disciplina">✕</button></div>
   <p class="ytip">${esc(DISD[x.id])}</p>${x.id==='alq'&&x.nv?`<div class="vpool"><span style="flex:1;min-width:0"><label>Método de destilação</label>${vSel('alqm',c.alqm,Object.keys(ALQ).map(k=>[k,ALQ[k][0]]),'Método de destilação')}</span><button type="button" class="btn r" data-vx="dst">Destilar · ${pz(c,R,ALQ[c.alqm][1]+'+D','alq').n+(VSURGE?R.B[0]:0)}</button></div><p class="ytip">Destilar pede 1 Checagem de Sangue. 2 sucessos: fórmula fraca ou atrasada; 4: funciona; 6: mais forte. Ao usar a fórmula, pague também o custo do poder.</p>`:''}
   ${mine.map(p=>row(p)).join('')}${x.px.map(p=>row([p.lv,p.n,'—','',p.t],1)).join('')}
   <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${P.length?`<button type="button" class="btn" data-vx="padd" data-i="${i}">+ Poder</button>`:''}<button type="button" class="btn" data-vx="pnew" data-i="${i}">+ Poder próprio</button></div>`)});
 h+=`<div class="row" style="margin:6px 2px 14px;gap:8px"><button type="button" class="btn r" data-vx="dadd">+ Disciplina</button></div>`;
 h+=vBox('Rituais e fórmulas',`${c.rit.map((r,i)=>`<div class="yinv vrit"><input data-vk="rit.${i}.n" value="${esc(r.n||'')}" placeholder="Nome" aria-label="Ritual" list="vritl"><input data-vk="rit.${i}.lv" data-vn="1" type="number" inputmode="numeric" value="${r.lv??1}" aria-label="Nível"><button type="button" class="btn r" data-vx="rit" data-i="${i}">Fazer</button><button type="button" class="fsx" data-vx="ldel" data-l="rit" data-i="${i}" aria-label="Remover">✕</button></div>`).join('')||'<p class="mut">Feitiçaria de Sangue dá rituais; Sangue-Ralo dá fórmulas.</p>'}<datalist id="vritl">${RIT.map(([l,n])=>`<option value="${esc(n)}">Nível ${l}</option>`).join('')}</datalist><button type="button" class="btn" data-vx="ladd" data-l="rit" style="margin-top:8px">+ Ritual</button>${dLv(c,'fei')?`<p class="ytip">Ritual: 1 Checagem de Sangue, 5 minutos por nível e Inteligência + Feitiçaria de Sangue com dificuldade igual ao nível + 1.</p>`:''}`);
 return h}
const listBox=(c,k,t,ph,dotsOn)=>vBox(t,`${c[k].map((r,i)=>`<div class="vlst"><input data-vk="${k}.${i}.n" value="${esc(r.n||'')}" placeholder="${esc(ph)}" aria-label="${esc(t)}">${dotsOn?dots(k+'.'+i+'.v',n0(r.v),5,r.n||t):''}<button type="button" class="fsx" data-vx="ldel" data-l="${k}" data-i="${i}" aria-label="Remover">✕</button>${r.t!==undefined?`<input class="vlt" data-vk="${k}.${i}.t" value="${esc(r.t||'')}" placeholder="Detalhes" aria-label="Detalhes">`:''}</div>`).join('')||'<p class="mut">Nada ainda.</p>'}<button type="button" class="btn" data-vx="ladd" data-l="${k}" style="margin-top:8px">+ Adicionar</button>`);
function vVan(c,R){let h='';const P=PRED.find(p=>p[0]===c.pred);
 h+=vBox('Tipo de predador',P?`<p><b>${esc(P[0])}:</b> ${esc(P[2])}</p>${P[1]?`<div class="vpool"><span>Caçar: ${esc(poolTx(P[1]))} · <b>${pz(c,R,P[1],'',{cp:'fome'}).n+(VSURGE?R.B[0]:0)}</b> dados</span><button type="button" class="btn r" data-vx="hunt">Rolar caça</button></div>`:''}<p><b>Ganha:</b> ${esc(P[3]||'')}</p><p class="ytip">Troque o tipo na aba Geral.</p>`:'<p class="mut">Escolha o tipo de predador na aba Geral.</p>');
 h+=listBox(c,'van','Vantagens','Ex.: Refúgio, Recursos, Rebanho',1);
 h+=listBox(c,'ant','Antecedentes','Ex.: Aliados, Contatos, Fama',1);
 h+=listBox(c,'def','Defeitos','Ex.: Inimigo, Segredo Sombrio, Exclusão de Presa',1);
 h+=vBox('Convicções e Pilares',`${c.conv.map((r,i)=>`<div class="vcv"><div class="ywh"><input data-vk="conv.${i}.n" value="${esc(r.n||'')}" placeholder="Convicção: Ex.: Nunca machucar uma criança" aria-label="Convicção"><button type="button" class="fsx" data-vx="ldel" data-l="conv" data-i="${i}" aria-label="Remover">✕</button></div><input data-vk="conv.${i}.t" value="${esc(r.t||'')}" placeholder="Pilar: a pessoa mortal ligada a ela" aria-label="Pilar"></div>`).join('')||'<p class="mut">De uma a três Convicções, cada uma com um Pilar (uma pessoa mortal).</p>'}${c.conv.length<3?'<button type="button" class="btn" data-vx="ladd" data-l="conv" style="margin-top:8px">+ Convicção</button>':''}<p class="ytip">Quebrar um Princípio da crônica dá Máculas (menos se foi por uma Convicção). Ferir ou perder um Pilar também dá Máculas.</p>`);
 return h}
function vItn(c,R){return vBox('Equipamento',`${c.inv.map((x,i)=>`<div class="yinv"><input data-vk="inv.${i}.n" value="${esc(x.n||'')}" placeholder="Item" aria-label="Item"><input data-vk="inv.${i}.q" data-vn="1" type="number" inputmode="numeric" value="${x.q??1}" aria-label="Quantidade"><button type="button" class="fsx" data-vx="ldel" data-l="inv" data-i="${i}" aria-label="Remover item">✕</button></div>`).join('')||'<p class="mut">Nenhum item ainda.</p>'}<button type="button" class="btn" data-vx="ladd" data-l="inv">+ Item</button><p class="ytip">Dinheiro em Vampiro é o Antecedente Recursos, na aba Vantagens.</p>`)}
function vPers(c,R){return fcNotasH(c,'data-vk',{ap:'apar',hi:'hist',ob:null,ge:'notas'},vBox('Vida e morte',`<div class="g2">${vIn('Idade real','idade',c.idade)}${vIn('Data da morte','morte',c.morte)}</div>${vIn('Pronomes','pron',c.pron,{ph:'ela/dela, ele/dele…'})}`))}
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
  w.addEventListener('click',e=>{if(!VPK)return;if(e.target===w){vPkClose();if(vc)vRender();return}const o=e.target.closest('[data-vo]');if(o){if(!o.disabled&&VPK.ato)VPK.ato(o.dataset.vo,o);return}const b=e.target.closest('[data-zpk]');if(b&&!b.disabled){if(VPK.on)VPK.on(b.dataset.zpk,b);return}if(e.target.closest('[data-zpx]')){vPkClose();if(vc)vRender()}});
  const cam=e=>{const i=e.target,k=i.dataset&&i.dataset.vi;if(!VPK||!k||!VPK.ato)return;VPK.ato('='+k,i);const a=w.querySelector('.vprev');if(a&&VPK&&VPK.fn){const d=document.createElement('div');d.innerHTML=VPK.fn();const b=d.querySelector('.vprev');if(b)a.replaceWith(b)}};
  w.addEventListener('input',cam);w.addEventListener('change',cam);
  w.addEventListener('input',e=>{if(VPK&&e.target.id==='vpkq'){VPK.q=e.target.value;w.querySelector('.ypkl').innerHTML=vPkList()}})}
 const cx=w.querySelector('.ypkb'),ro=cx?cx.scrollTop:0;
 if(VPK.form||VPK.fn)w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(VPK.t)}"><div class="ypkh"><b>${esc(VPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkb">${VPK.fn?VPK.fn():VPK.form}</div></div>`;
 else w.innerHTML=`<div class="ypkp" role="dialog" aria-modal="true" aria-label="${esc(VPK.t)}"><div class="ypkh"><b>${esc(VPK.t)}</b><button type="button" data-zpx aria-label="Fechar">✕</button></div><div class="ypkf"><input id="vpkq" type="search" placeholder="Buscar" value="${esc(VPK.q)}" aria-label="Buscar"></div>${VPK.note?`<p class="ytip" style="margin:0 12px 6px">${esc(VPK.note)}</p>`:''}<div class="ypkl">${vPkList()}</div></div>`;
 if(ro){const n=w.querySelector('.ypkb');if(n)n.scrollTop=ro}
 if(first)requestAnimationFrame(()=>w.classList.add('on'));else w.classList.add('on')}
// janela com conteúdo próprio: fn() devolve o html (o trecho .vprev se atualiza enquanto a pessoa digita); ato(chave) responde aos botões data-vo e ato('='+campo,el) aos campos data-vi
const vJan=(t,fn,ato)=>vPk({t,items:[],fn,ato});
const vFim=()=>{vPkClose();if(vc)vRender()};
const vBts=(ok,l,o='')=>`<div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px">${o}<button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" data-vo="${ok}">${esc(l)}</button></div>`;
const vNum=(lb,k,v,mn=0)=>`<div><label>${esc(lb)}</label><input data-vi="${k}" type="number" inputmode="numeric" min="${mn}" value="${v}"></div>`;
const vSeg=(k,v,L)=>`<div class="yseg" role="radiogroup" style="margin-top:10px">${L.map(([i,l])=>`<button type="button" class="${v===i?'on':''}" data-vo="${k}:${i}" aria-pressed="${v===i}">${esc(l)}</button>`).join('')}</div>`;
const vChk=(k,v,l)=>`<label class="fck" style="margin-top:8px"><input type="checkbox" data-vi="${k}"${v?' checked':''}> ${esc(l)}</label>`;
// escolha entre botões: L = [{l, s, off}]
const vOpc=(t,tx,L,fn)=>vJan(t,()=>`${tx?`<p class="ytip">${esc(tx)}</p>`:''}<div class="vopc">${L.map((o,i)=>`<button type="button" class="btn" data-vo="${i}"${o.off?' disabled':''}><b>${esc(o.l)}</b>${o.s?`<small>${esc(o.s)}</small>`:''}</button>`).join('')}</div>`,k=>{const o=L[+k];vFim();if(o)fn(o)});
// dano na Vitalidade (vt) ou na Força de Vontade (fv)
function vDano(c,k){const S={v:1,t:'s',h:1,ten:1,mar:null,des:1,fo:'lam'},vt=k==='vt',F=dLv(c,'for');
 const conta=()=>{const T=[],mar=vt&&efOn(c,'Pele de Mármore'),te=vt&&efOn(c,'Tenacidade'),de=vt&&efOn(c,'Desafio à Perdição');let s=0,a=0,q=0;if(S.mar==null)S.mar=mar&&!mar.u?1:0;
  if(!S.v)return {s,a,q,T,mar};if(mar&&S.mar)return {s,a,q,T:['Pele de Mármore ignora este dano'],mar,ig:1};
  if(S.t==='s'){s=S.v;if(te&&S.ten){const y=Math.max(1,s-F);if(y<s)T.push('Tenacidade −'+(s-y));s=y}if(S.h&&s>1){s=Math.ceil(s/2);T.push('metade')}}
  else{a=S.v;const ar=vt&&c.prot&&S.fo!=='fogo'&&!(c.prot==='cou'&&S.fo==='tiro')?(vArmd(c.prot)||ARM[0])[2]:0;if(ar){const z=Math.min(a,ar);a-=z;s=Math.ceil(z/2);T.push('a armadura segura '+z)}
   if(de&&S.des&&a){q=Math.min(a,+de.fx.desa||0);a-=q;s+=q;if(q)T.push('Desafio à Perdição muda '+q)}}
  return {s,a,q,T,mar}};
 const tx=()=>{const x=conta(),L=[x.a?x.a+' agravado':'',x.s?x.s+' superficial':''].filter(Boolean).join(' e ');return (L?'Entra: '+L:'Não entra dano')+(x.T.length?' ('+x.T.join(', ')+')':'')+'.'};
 vJan(vt?'Dano na Vitalidade':'Dano na Força de Vontade',()=>{const x=conta(),de=vt&&efOn(c,'Desafio à Perdição');
  return vNum('Quanto de dano?','v',S.v)+vSeg('t',S.t,[['s','Superficial'],['a','Agravado']])+
   (S.t==='s'?vChk('h',S.h,'Dividir por 2, arredondando para cima')+(vt&&efOn(c,'Tenacidade')?vChk('ten',S.ten,'Tenacidade: tirar '+F+' antes de dividir (fica no mínimo 1)'):''):
    (vt&&c.prot?`<p class="ytip">De onde veio?</p>`+vSeg('fo',S.fo,[['lam','Lâmina ou perfuração'],['tiro','Tiro'],['fogo','Fogo, sol, garras']]):'')+(de?vChk('des',S.des,'Desafio à Perdição: mudar até '+(+de.fx.desa||0)+' para superficial'):''))+
   (x.mar?vChk('mar',S.mar,'Pele de Mármore: é a primeira fonte de dano do turno (menos o sol)'):'')+
   `<p class="vprev"><b>${esc(tx())}</b></p>`+(vt?(c.cla==='sr'&&!c.van.some(v=>/Resiliência Vampírica/i.test(v.n||''))?'<p class="ytip">Sangue-Ralo sofre como mortal: lâminas, perfurações e tiros são dano agravado. O sol causa só 1 superficial por turno.</p>':''):'<p class="ytip">O que você gasta de propósito, para rolar de novo, já entra sozinho e não é dividido.</p>')+vBts('ok','Aplicar')},
  (a,el)=>{if(a[0]==='='){const i=a.slice(1);S[i]=i==='v'?nn(el.value):el.checked?1:0;return}
   if(a!=='ok'){const [i,v]=a.split(':');S[i]=v;vPkDraw();return}
   const x=conta(),t=tx(),R=vCalc(c),mx=vt?R.vitMax:R.fvMax,T=c[k];T.s=R[k].s;T.a=R[k].a;if(x.a)hurt(T,mx,x.a,true);if(x.s)hurt(T,mx,x.s,false);
   if(x.ig&&x.mar)x.mar.u=1;if(x.q){const de=efOn(c,'Desafio à Perdição');de.fx.desa-=x.q;de.x='Pode mudar mais '+de.fx.desa+' de dano agravado para superficial (o que mudou não cura nesta cena)';if(de.fx.desa<=0)efEnd(c,'Desafio à Perdição')}
   save();const R2=vCalc(c);vFim();toast(t+(vt&&R2.torpor?' Torpor!':(vt?R2.debV:R2.debF)?' Debilitado.':''))})}
// alimentar-se: a Potência do Sangue muda o que cada fonte sacia (p. 212 e 216)
function vFeed(c){const S={k:'h1',q:1,p:'0',ven:0},R=vCalc(c),bp=R.bp,su=temP(c,'Suculência Animal');
 const um=(F,q=1)=>{let n=F[2],b=bp,t='';if(F[3]==='a'){if(F[0]!=='fa'&&su)n++;if(su)b=Math.max(0,bp-2)}
  if(F[3]==='a'||F[3]==='b'){n*=q;if(b>2){n=0;t='não sacia com a sua Potência'}else if(b===2){t='sacia só a metade';n=Math.floor(n/2)}}
  else if(F[3]==='h'){const m=bp>9?3:bp>5?2:bp>3?1:0;n=Math.max(0,n-m);if(m)t='humanos saciam '+m+' a menos'}
  else if(F[3]==='v'){n=S.p==='2'?q*2:S.p==='-2'?Math.floor(q/2):q}else n=q;
  return {n,t}};
 const mn=k=>k==='hm'?0:bp>7?3:bp>4?2:1;
 const conta=()=>{const F=FEED.find(x=>x[0]===S.k),x=um(F,/^(h|hm)/.test(F[0])?1:S.q),f=Math.max(Math.min(mn(F[0]),c.fome),c.fome-x.n);return {F,n:x.n,t:x.t,f}};
 const cab=n=>n?'sacia '+n:'não sacia';
 vJan('Alimentar-se',()=>{const x=conta();return `<p class="ytip">Fome agora: ${c.fome}. Sem matar uma pessoa, a sua Fome não desce de ${mn('')}.</p><div class="vopc">${FEED.filter(F=>F[0]!=='fa'||su).map(F=>`<button type="button" class="btn${S.k===F[0]?' r':''}" data-vo="k:${F[0]}" aria-pressed="${S.k===F[0]}"><b>${esc(F[1])}</b><small>${esc([F[0]==='x'?'Diga quanto saciou.':F[3]==='v'?'':F[0]==='fa'||F[3]!=='a'&&F[3]!=='b'?cab(um(F).n):um(F,2).t==='sacia só a metade'?'metade: '+um(F,2).n+' a cada 2':cab(um(F).n),F[4]].filter(Boolean).join(' · '))}</small></button>`).join('')}</div>`+
   (/^[abvx]$/.test(x.F[3])&&S.k!=='fa'?vNum(S.k==='x'?'Quanto de Fome saciou?':S.k==='va'?'Quanta Fome ele ganhou?':'Quantas vezes?','q',S.q,1):'')+(S.k==='va'?`<p class="ytip">A Potência do Sangue dele é:</p>`+vSeg('p',S.p,[['-2','2 ou mais abaixo'],['0','Parecida'],['2','2 ou mais acima']]):'')+
   (c.cla==='ven'&&x.F[3]==='h'?vChk('ven',S.ven,'Fora do seu paladar: gastar '+R.B[4]+' de Força de Vontade'):'')+
   `<p class="vprev"><b>Fome: ${c.fome} → ${x.f}</b>${x.t?' ('+esc(x.t)+')':''}</p>`+vBts('ok','Alimentar')},
  (a,el)=>{if(a[0]==='='){const i=a.slice(1);S[i]=i==='q'?Math.max(1,nn(el.value)):el.checked?1:0;return}if(a!=='ok'){const [i,v]=a.split(':');S[i]=v;if(i==='k')S.q=1;vPkDraw();return}
   const x=conta(),de=c.fome-x.f,M=[];c.fome=x.f;if(S.ven&&c.cla==='ven'&&x.F[3]==='h'){const R2=vCalc(c);c.fv.s=R2.fv.s;c.fv.a=R2.fv.a;hurt(c.fv,R2.fvMax,R2.B[4],false);M.push('−'+R2.B[4]+' de Força de Vontade')}
   if(de>0&&efL(c).some(e=>e.cp==='fome')){FCEF.end(c,e=>e.cp==='fome');M.push('Compulsão de Fome cumprida')}
   if(c.fome<2&&c.frz==='fome'&&inFrz(c)){vSai(c);M.push('o frenesi de fome acabou')}
   save();vFim();toast('Fome agora: '+c.fome+(M.length?' · '+M.join(' · '):''))})}
// ---------- frenesi ----------
const vSai=c=>{c.cond=c.cond.filter(x=>!/^Em frenesi/.test(x));c.frz=''};
const vEntra=(c,k)=>{vSai(c);c.cond.push(k==='ter'?COND[3]:COND[2]);c.frz=k;save();vRender()};
function vFrz(c,k0,d0){if(inFrz(c)){vJan('Em frenesi',()=>`<p class="ytip">Sem penalidade por ferimento, só Disciplinas físicas, sem rolar de novo com Força de Vontade e +3 dados para resistir a Dominação e Presença.</p><div class="vopc"><button type="button" class="btn" data-vo="fv"><b>Assumir o controle por um turno</b><small>Gasta 1 de Força de Vontade</small></button>${c.frz&&c.frz!=='fur'?'':'<button type="button" class="btn" data-vo="s3"><b>Tentar sair da fúria</b><small>Depois de destruir o alvo: Força de Vontade, Dificuldade 3</small></button><button type="button" class="btn" data-vo="s5"><b>Tentar sair com inimigos ainda de pé</b><small>Força de Vontade, Dificuldade 5</small></button>'}<button type="button" class="btn r" data-vo="fim"><b>O frenesi acabou</b><small>${c.frz==='fome'?'Fome 1 ou menos':'Alvo destruído, perigo longe ou fim da cena'}</small></button></div>`,a=>{const R=vCalc(c);
   if(a==='fim'){vSai(c);save();vFim();toast('Você voltou a si');return}
   if(a==='fv'){if(R.fv.a>=R.fvMax){toast('Sem Força de Vontade');return}c.fv.s=R.fv.s;c.fv.a=R.fv.a;hurt(c.fv,R.fvMax,1,false);save();vFim();toast('Você controla o corpo neste turno');return}
   const d=a==='s5'?5:3;vFim();vRoll(c,'Sair da fúria',R.fvAt,{noh:1,nowp:1,dif:d,fim:r=>{if(r.ok){vSai(c);save();vRender();return 'você voltou a si'}return 'a fúria continua'}})});return}
 const S={k:k0||'fur',d:d0||2};const par=()=>{const R=vCalc(c),b=S.k==='fur'&&c.cla==='bru'?R.B[4]:0;return {n:Math.max(1,R.frz-b),b,R}};
 vJan('Resistir ao frenesi',()=>{const p=par();return (c.cla==='sr'?'<p class="ytip">Sangue-Ralo só entra em frenesi por meios sobrenaturais (ou com o Defeito Temperamento Bestial).</p>':'')+vSeg('k',S.k,Object.keys(FRZ).map(k=>[k,FRZ[k][0]]))+`<div class="ychips" style="margin-top:8px">${FRZ[S.k][1].map(([l,d])=>`<button type="button" class="ychip" data-vo="d:${d}">${esc(l)} · ${d}</button>`).join('')}</div><div style="margin-top:8px">${vNum('Dificuldade','d',S.d,1)}</div><p class="vprev"><b>${p.n} dado${p.n>1?'s':''}, Dificuldade ${S.d}</b><br><small>Força de Vontade ${Math.max(0,p.R.fvAt)} + Humanidade ÷ 3 (${Math.floor(c.hum/3)})${p.b?' − Perdição Brujah '+p.b:''}</small></p>`+vBts('ok','Resistir',`<button type="button" class="btn" data-vo="onda">Curtir a Onda</button>`)},
  (a,el)=>{if(a[0]==='='){S.d=Math.max(1,nn(el.value));return}if(a==='onda'){vFim();vEntra(c,S.k);toast('Você entrou no frenesi sem rolar e ainda interpreta o personagem');return}
   if(a!=='ok'){const [i,v]=a.split(':');S[i]=i==='d'?+v:v;if(i==='k')S.d=2;vPkDraw();return}
   const p=par(),k=S.k;vFim();vRoll(c,'Resistir ao frenesi de '+FRZ[k][0].toLowerCase(),p.n,{noh:1,nowp:1,dif:S.d,note:p.b?'−'+p.b+' Perdição Brujah':'',fim:r=>{if(r.ok)return r.crit?'resistiu sem perder o turno':'você gasta o turno para se segurar';vEntra(c,k);return 'a Besta toma conta (já marcado em Condições)'}})})}
// ---------- Compulsão, Máculas, noite e sessão ----------
function vComp(c){if(inFrz(c)){toast('Em frenesi não se ganha Compulsão');return}const R=vCalc(c);let v=d10();const sem=c.cla==='cai'||c.cla==='sr';while(sem&&v===10)v=d10();
 const k=v<4?'fome':v<6?'dom':v<8?'dano':v<10?'par':'cla',C=R.C;let n,x,fx={dados:-2},mn;
 if(k!=='cla')[n,x]=CMP[k];else{const i=C[4].indexOf(':');n=C[4].slice(0,i);x=C[4].slice(i+1).trim();x=x[0].toUpperCase()+x.slice(1);
  if(c.cla==='gan')fx={d_man:-3,d_int:-3};else if(c.cla==='mal')fx={d_des:-2,d_man:-2,d_aut:-2,d_rac:-2};else if(c.cla==='tre'){fx={perf:2};mn={l:'Tentei de novo',k:'perf',v:1}}}
 if(window.FCEF){FCEF.end(c,e=>e.cp);FCEF.add(c,{n:'Compulsão: '+n,a:'man',cp:k,fx,x,mn,du:'Até cumprir ou a cena acabar'});
  if(c.cla==='mal'&&c.mt)FCEF.add(c,{n:'Perdição Malkaviana',a:'man',fx:{[GK[c.mt]]:-R.B[4]}})}
 save();vRender();if(window.fcRoll)fcRoll({t:'Compulsão',d:[{f:10,v}],tot:v,sub:n,note:x,sys:'vm'});else toast('Compulsão: '+n)}
// cada Mácula acima das caixas vazias de Humanidade vira 1 de dano agravado na Força de Vontade (e volta se a pessoa tirar)
function vMac(c,n){const ov=()=>Math.max(0,c.man-(10-c.hum)),a=ov();c.man=cl(c.man+n,0,10);const b=ov(),R=vCalc(c);c.fv.s=R.fv.s;c.fv.a=R.fv.a;
 if(b>a){hurt(c.fv,R.fvMax,b-a,true);c.mdg+=b-a;toast('Máculas demais: −2 dados em tudo e '+(b-a)+' de dano agravado na Força de Vontade')}
 else if(b<a&&c.mdg){const q=Math.min(c.mdg,a-b);heal(c.fv,q,true);c.mdg-=q}
 save();vRender()}
const vDesp=c=>vOpc('Despertar','Nova noite: os poderes ligados acabam e você faz uma Checagem de Sangue. Se a Fome passar de 5, entra em Torpor.',[{l:'Despertar',s:'1 Checagem de Sangue · Fome agora: '+c.fome}],()=>{if(window.FCEF)FCEF.end(c,()=>true);c.nag=0;VSURGE=false;rouse(c,'Despertar',[[1,0]],'t')});
function vSess(c){const q=Math.max(c.a.aut,c.a.det),S={am:0};vJan('Nova sessão',()=>`<p class="ytip">Cura até ${q} de dano superficial na Força de Vontade (o maior entre Autocontrole e Determinação).${c.man?' Atenção: ainda há '+c.man+' Mácula'+(c.man>1?'s':'')+'. Faça o Teste de Remorso da sessão que acabou.':''}</p>`+vChk('am',S.am,'Agiu pela Ambição: curar 1 de dano agravado na Força de Vontade')+vBts('ok','Começar'),(a,el)=>{if(a[0]==='='){S.am=el.checked?1:0;return}
  const R=vCalc(c);c.fv.s=R.fv.s;c.fv.a=R.fv.a;heal(c.fv,q,false);if(S.am)heal(c.fv,1,true);save();vFim();const R2=vCalc(c);toast('Força de Vontade: '+R2.fvAt+' de '+R2.fvMax)})}
// arma nova ou já na ficha
function vArma(c,w){const novo=!w,S=Object.assign({n:'',t:'a1',v:0,d:'cor',a:''},w);vJan(novo?'Arma própria':'Editar arma',()=>`<div><label>Nome</label><input data-vi="n" value="${esc(S.n)}" placeholder="Ex.: Facão"></div><div class="g2" style="margin-top:6px"><div><label>Como se usa</label><select data-vi="t">${Object.keys(WTP).map(k=>`<option value="${k}"${S.t===k?' selected':''}>${WTP[k][0]}</option>`).join('')}</select></div><div><label>Atributo</label><select data-vi="a"><option value="">O normal da arma</option>${ATT.map(([k,n])=>`<option value="${k}"${S.a===k?' selected':''}>${n}</option>`).join('')}</select></div></div><div class="g2" style="margin-top:6px">${vNum('Bônus de dano (0 a 4)','v',S.v)}<div><label>Tipo de dano</label><select data-vi="d">${Object.keys(WDN).map(k=>`<option value="${k}"${S.d===k?' selected':''}>${WDN[k]}</option>`).join('')}</select></div></div><p class="ytip">Arma de fogo em briga corpo a corpo usa Força.</p>`+vBts('ok',novo?'Adicionar':'Salvar',novo?'':'<button type="button" class="btn" data-vo="del">Apagar</button>'),
 (a,el)=>{if(a[0]==='='){const i=a.slice(1);S[i]=i==='v'?nn(el.value):el.value;return}if(a==='del'){c.arm=c.arm.filter(x=>x!==w);save();vFim();return}
  if(!String(S.n).trim()){toast('Dê um nome à arma');return}if(novo)c.arm.push(Object.assign({id:vUid()},S));else Object.assign(w,S);save();vFim()})}
// ---------- ações ----------
const vSet=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[l]=v};
const vGet=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const vmBack=()=>{if(VPK){vPkClose();if(vc)vRender();return}
 if(VL.solo){trans(()=>{VL.solo=false;vmHome()},-1);return}
 if(vc){trans(()=>{vc=null;vmHome()},-1)}else goHub()};
// Checagens de Sangue de um poder, pelo texto do custo
const vCus=t=>{const m=/^(\d)/.exec(String(t||''));return m&&/Checage/.test(t)?+m[1]:0};
function usePow(c,x,p){const nm=p[1];
 if(inFrz(c)&&!/^(cel|for|pot|pro)$/.test(x.id)){toast('Em frenesi só dá para usar Disciplinas físicas');return}
 const lig=efOn(c,nm);if(lig&&!p[3]&&!vCus(p[2])&&!OPC[nm]){efEnd(c,nm);save();vRender();toast(nm+' desligado');return}
 let O=OPC[nm];if(/^(Sussurros Selvagens|Comunhão de Espíritos)$/.test(nm)&&!temP(c,'Famulus Enlaçado'))O=null;
 if(O)vOpc(nm,'Como você vai usar?',O,o=>vPow(c,x,p,o));else vPow(c,x,p,{})}
function vPow(c,x,p,o){const R=vCalc(c),nm=p[1],nv=dLv(c,x.id),par=o.r===0?'':o.p||p[3],E=EFP[o.ef||nm];let n=o.n!=null?o.n:vCus(p[2]);
 if(nm==='Dementação'&&efOn(c,nm))n=0;
 const dif=o.dif||(nm==='Sangue Potente'?2+c.bp:DIF[nm]||0);
 if(c.fome>=5&&(n||par&&VSURGE)){toast(FOME5);VSURGE=false;vRender();return}
 const liga=r=>{if(o.q){const e=efOn(c,nm),q=(e&&e.fx?+e.fx.dose||0:0)+o.q;efAdd(c,nm,{fx:{dose:q},x:q+' dose'+(q>1?'s':'')+' de veneno: numa lâmina ou na boca, para cuspir'});return}
  if(!E||o.dose)return;const z={x:E[1]};if(E[0]==='l'){z.du='Até você desligar';z.nt=1}if(E[0]==='u')z.du='Até o próximo ataque';
  if(nm==='Desafio à Perdição'){z.fx={desa:nv};z.x='Pode mudar '+nv+' de dano agravado para superficial (o que mudou não cura nesta cena)'}
  if(nm==='Poder Vindo da Dor'){z.at=o.at;z.x='+1 em '+AN[o.at]+' para cada dano na Vitalidade (até '+(6+R.B[0])+'), sem penalidade por ferimento'}
  if(nm==='Sangue Potente')z.fx={bp:r&&r.crit?2:1};
  if(nm==='Fascínio')efEnd(c,'Amedrontar');if(nm==='Amedrontar')efEnd(c,'Fascínio');
  efAdd(c,o.ef||nm,z)};
 if(o.dose){const e=efOn(c,nm);if(e&&e.fx){e.fx.dose=(+e.fx.dose||1)-1;e.x=e.fx.dose+' dose'+(e.fx.dose>1?'s':'')+' de veneno: numa lâmina ou na boca, para cuspir';if(e.fx.dose<1)efEnd(c,nm)}}
 if(par){const z=pz(c,R,par,x.id),fim=dif&&E?r=>{if(!r.ok)return '';liga(r);save();vRender();return 'ligado em Efeitos em andamento'}:null;if(!fim)liga();
  if(!vGo(c,nm,z.n,{dif,fim,note:z.nt.join(' · ')},[[n,p[0]]]))return;if(nm==='Caldeirão de Sangue')vMac(c,1);save();vRender();return}
 liga();if(n){if(rouse(c,nm,[[n,p[0]]])<0)return}else{save();vRender();toast(o.q?nm+' preparado':E?nm+' ligado':nm+' ativado')}}
// Alquimia: destilar uma fórmula
function vDst(c,nm){const R=vCalc(c),z=pz(c,R,ALQ[c.alqm][1]+'+D','alq');vGo(c,'Destilar'+(nm?' · '+nm:''),z.n,{note:z.nt.join(' · '),fim:r=>r.s>5?'a fórmula sai mais forte':r.s>3?'a fórmula funciona como deve':r.s>1?'fórmula fraca, atrasada ou imprevista':'a fórmula não serve'},[[1,0]])}
function vClick(e){if(typeof SYS==='undefined'||SYS!=='vm')return;const t=e.target.closest('[data-vx]');if(!t)return;const a=t.dataset.vx,d=t.dataset,c=vc;
 if(a==='new'){trans(()=>{vc=vFix(vNovo());db.unshift(vc);save();VT='geral';vRender()},1);return}
 if(a==='open'){if(e.target.closest('[data-vx="del"]'))return;const id=d.id;trans(()=>{const f=db.find(x=>x.id===id);if(!f)return;vc=vFix(f);VT='geral';VARM='';vRender()},1);return}
 if(a==='del'){e.stopPropagation();if(VARM===d.id){fcTrash(d.id);VARM='';save();vmHome()}else{VARM=d.id;vmHome();setTimeout(()=>{if(VARM===d.id&&!vc){VARM='';if(SYS==='vm'&&!vc&&!VL.solo)vmHome()}},3000)}return}
 if(a==='regras'){trans(()=>{VL.solo=true;vRender()},1);return}
 if(a==='lm'){VL.mode=d.m;vRender();return}
 if(!c)return;
 if(a==='tab'){if(d.k===VT)return;const ks=VTABS.map(x=>x[0]),dir=ks.indexOf(d.k)>ks.indexOf(VT)?1:-1,nt=d.k;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.k===nt));trans(()=>{VT=nt;VARM='';vRender();window.scrollTo(0,0)},dir,typeof TR_ABA!=='undefined'?TR_ABA:undefined);return}
 const R=vCalc(c);
 if(a==='dot'){const p=d.p,v=+d.v,mn=+d.m||0;const old=n0(vGet(c,p));let nv=old===v?Math.max(mn,v-1):v;
  if(p==='bp'){const z=cl(nv,R.lim[0],R.lim[1]);if(z!==nv){toast('Na '+c.ger+'ª geração a Potência do Sangue vai de '+R.lim[0]+' a '+R.lim[1]);if((z-old)*(nv-old)<=0)return;nv=z}}
  vSet(c,p,nv);save();vRender();return}
 if(a==='fome'){const v=+d.v;c.fome=c.fome===v?v-1:v;save();vRender();return}
 if(a==='hum'){const v=+d.v;c.hum=c.hum===v?v-1:v;save();vRender();return}
 if(a==='stain'){vMac(c,+d.d);return}
 if(a==='limpa'){c.hum=Math.max(0,c.hum-1);c.man=0;c.mdg=0;save();vRender();toast('Humanidade '+c.hum+', sem Máculas');return}
 if(a==='remorse'){const n=Math.max(1,10-c.hum-c.man);const dice=Array.from({length:n},()=>({f:10,v:d10(),h:false}));const ok=dice.some(x=>x.v>=6);
  if(!ok)c.hum=Math.max(0,c.hum-1);c.man=0;c.mdg=0;save();vRender();
  if(window.fcRoll)fcRoll({t:'Teste de Remorso',d:dice,tot:dice.filter(x=>x.v>=6).length,sub:n+' dado'+(n>1?'s':'')+' · sucessos',note:ok?'Remorso sentido: a Humanidade fica em '+c.hum+'.':'Sem remorso: a Humanidade cai para '+c.hum+'.',tone:ok?'':'fail',sys:'vm'});return}
 if(a==='rouse'){if(c.fome>=5)vOpc('Fome 5','De propósito não dá. Se a situação obrigar, role mesmo assim.',[{l:'Fui obrigado: rolar',s:'Se falhar, teste o frenesi de fome (Dificuldade 4)'}],()=>rouse(c,'',[[1,0]],'o'));else rouse(c,'');return}
 if(a==='blush'){if(c.fome>=5){toast(FOME5);return}efAdd(c,'Rubor de Vida',{du:'Até o fim da noite',nt:1,x:'Parece vivo: coração, calor e respiração; come sem vomitar por uma hora'});rouse(c,'Rubor de Vida');return}
 if(a==='surge'){if(!VSURGE&&c.fome>=5){toast(FOME5);return}VSURGE=!VSURGE;vRender();return}
 if(a==='desp'){vDesp(c);return}
 if(a==='sess'){vSess(c);return}
 if(a==='comp'){vComp(c);return}
 if(a==='feed'){vFeed(c);return}
 if(a==='dmg'){vDano(c,d.k);return}
 if(a==='cure'){const k=d.k;const S={v:1,t:'s'};vJan('Curar '+(k==='vt'?'Vitalidade':'Força de Vontade'),()=>vNum('Quanto?','v',S.v)+vSeg('t',S.t,[['s','Superficial'],['a','Agravado']])+vBts('ok','Curar'),(x,el)=>{if(x==='=v'){S.v=nn(el.value);return}if(x!=='ok'){S.t=x.split(':')[1];vPkDraw();return}
  const R=vCalc(c);c[k].s=R[k].s;c[k].a=R[k].a;heal(c[k],S.v,S.t==='a');save();vFim()});return}
 if(a==='mend'){if(!R.vt.s)return;if(c.fome>=5){toast(FOME5);return}c.vt.s=R.vt.s;c.vt.a=R.vt.a;heal(c.vt,R.B[1],false);rouse(c,'curar '+R.B[1]);return}
 if(a==='agr'){if(!R.vt.a||c.nag)return;vOpc('Curar dano agravado','Uma vez por noite. Se a Fome passar de 5, você entra em Torpor.',[{l:'Curar 1 de dano agravado',s:'3 Checagens de Sangue · Fome agora: '+c.fome}],()=>{const R=vCalc(c);c.nag=1;c.vt.s=R.vt.s;c.vt.a=R.vt.a;heal(c.vt,1,true);rouse(c,'curar 1 agravado',[[3,0]],'t')});return}
 if(a==='frz'){vFrz(c);return}
 if(a==='rfv'){if(R.fvAt<=0){toast('Sem Força de Vontade para rolar');return}vRoll(c,'Força de Vontade',R.fvAt,{noh:1,nowp:1});return}
 if(a==='rhu'){if(!c.hum){toast('Humanidade 0');return}vRoll(c,'Humanidade',c.hum,{noh:1,nowp:1});return}
 // ataques
 if(a==='va'){VA[d.k]=VA[d.k]?0:1;vRender();return}
 if(a==='vdx'){VD=null;vRender();return}
 if(a==='wadd'){vPk({t:'Escolher arma',items:[{k:'*',n:'Arma própria',c:'Você escolhe tudo',t:'Escreva o nome, o jeito de usar e o bônus de dano.'},...WPN.map((w,i)=>({k:String(i),n:w[0],c:WTP[w[1]][0]+' · dano +'+w[2]+' · '+WDN[w[3]],t:poolTx(WTP[w[1]][1]+'+_'+WTP[w[1]][2])+(w[0]==='Estaca'?'\nNum golpe localizado no coração, 5 ou mais de dano paralisa o vampiro.':'')}))],on:k=>{if(k==='*'){vPkClose();setTimeout(()=>vArma(c),0);return}const w=WPN[+k];c.arm.push({id:vUid(),n:w[0],t:w[1],v:w[2],d:w[3],a:''});save();vPkClose();vRender()}});return}
 if(a==='wed'){const w=c.arm.find(x=>x.id===d.id);if(w)vArma(c,w);return}
 if(a==='atk'){const w=atks(c).find(x=>x.id===d.id);if(!w)return;const px=document.getElementById('vax');if(px)VA.x=n0(px.value);const z=vAtk(c,R,w),loc=VA.l,cl2=w.id==='_d'&&temP(c,'Corpo Letal'),pc=z.br&&w.d!=='mor'&&!!efOn(c,'Punho de Caim');
  vGo(c,w.n||'Arma',z.n,{note:z.nt.concat(z.me?'−'+z.me+' sucesso'+(z.me>1?'s':'')+' pelo golpe':[]).join(' · '),fim:r=>{VD={n:w.n||'Arma',s:Math.max(0,r.s-z.me),v:z.v,d:w.d,pc,cl:cl2,loc,alvo:z.cer?'1':''};if(z.cer){efEnd(c,z.cer.n);save()}VA.l=0;VA.x=0;setTimeout(()=>{if(vc)vRender()},0);return w.d==='mor'?'2 de dano agravado se acertar':'dano: margem'+(z.v?' + '+z.v:'')}});return}
 if(a==='cond'){const i=c.cond.indexOf(d.n);if(i<0)c.cond.push(d.n);else c.cond.splice(i,1);save();vRender();return}
 if(a==='pa'){VP.a=d.k;VP.o={};vRender();if(VT==='geral'&&!(window.pcWinOn&&pcWinOn()))toast(AN[d.k]+' escolhido para a parada. Role na aba Perícias.');return}
 if(a==='ps'){VP.s=VP.s===d.k?'':d.k;VP.o={};vRender();return}
 if(a==='roll'){const px=document.getElementById('vpx'),pd=document.getElementById('vpd');VP.x=px?n0(px.value):0;VP.dif=pd?nn(pd.value):0;
  const z=vPar(c,R);vGo(c,z.t,z.n,{dif:VP.dif,note:z.nt.join(' · ')});return}
 if(a==='bon'){const b=vBon(c,R).find(x=>x.id===d.id);if(!b)return;if(b.id==='tor')VP.feio=VP.feio?0:1;else VP.o[b.id]=!b.on;if(!b.on&&(b.id==='fas'||b.id==='ame'))VP.o[b.id==='fas'?'ame':'fas']=false;vRender();return}
 if(a==='feio'){VP.feio=VP.feio?0:1;vRender();return}
 if(a==='hunt'){const P=PRED.find(p=>p[0]===c.pred);if(P&&P[1]){const z=pz(c,R,P[1],'',{cp:'fome'});vGo(c,'Caçar · '+P[0],z.n,{note:z.nt.join(' · ')})}return}
 if(a==='rit'){const r=c.rit[+d.i];if(!r)return;const lv=cl(n0(r.lv)||1,1,5),nm=String(r.n||'').trim();
  if(dLv(c,'fei')&&(!dLv(c,'alq')||RIT.some(x=>norm(x[1])===norm(nm)))){const z=pz(c,R,'int+D','fei');vGo(c,nm||'Ritual',z.n,{dif:lv+1,note:['leva '+lv*5+' minutos'].concat(z.nt).join(' · ')},[[1,0]]);return}
  if(dLv(c,'alq')){vDst(c,nm);return}toast('Precisa de Feitiçaria de Sangue ou de Alquimia Sangue-Ralo');return}
 if(a==='dst'){vDst(c,'');return}
 // disciplinas
 if(a==='dadd'){const has=c.dis.map(x=>x.id);vPk({t:'Escolher disciplina',items:Object.keys(DISN).map(k=>({k,n:DISN[k],c:R.clanD.includes(k)?'Do seu clã':'',t:DISD[k],dis:has.includes(k)?'Já tem':''})),on:k=>{if(!c.dis.some(x=>x.id===k))c.dis.push({id:k,nv:1,p:[],px:[]});save();vPkClose();vRender()}});return}
 if(a==='ddel'){c.dis.splice(+d.i,1);save();vRender();return}
 if(a==='padd'){const x=c.dis[+d.i];if(!x)return;const P=POW[x.id]||[];vPk({t:'Poderes de '+DISN[x.id],note:'Você tem '+x.nv+' em '+DISN[x.id]+': pode escolher poderes até o nível '+x.nv+', um por bolinha.',items:P.map(p=>({k:p[1],n:p[1],c:'Nível '+p[0]+' · '+p[2]+(p[5]?' · exige '+p[5]:''),t:p[4]+(p[3]?'\nParada: '+poolTx(p[3],x.id):''),dis:x.p.includes(p[1])?'Já tem':p[0]>x.nv?'Nível '+p[0]:''})),on:(k,b)=>{if(!x.p.includes(k))x.p.push(k);save();b.disabled=true;b.textContent='Escolhido';const it=VPK.items.find(z=>z.k===k);if(it)it.dis='Já tem';if(x.p.length+x.px.length>x.nv)toast('Atenção: mais poderes que bolinhas');else toast(k+' adicionado')}});return}
 if(a==='pnew'){const x=c.dis[+d.i];if(!x)return;vPk({t:'Poder próprio',items:[],form:`<div><label>Nome</label><input id="vpn" placeholder="Nome do poder"></div><div class="g2" style="margin-top:6px"><div><label>Nível</label><input id="vpl" type="number" inputmode="numeric" value="1" min="1" max="5"></div><div></div></div><div style="margin-top:6px"><label>O que faz</label><textarea id="vpt" rows="3"></textarea></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button type="button" class="btn" data-zpx>Cancelar</button><button type="button" class="btn r" id="vpok">Adicionar</button></div>`});
  document.getElementById('vpok').addEventListener('click',()=>{const n=document.getElementById('vpn').value.trim();if(!n){toast('Dê um nome ao poder');return}x.px.push({n,lv:cl(n0(document.getElementById('vpl').value)||1,1,5),t:document.getElementById('vpt').value});save();vPkClose();vRender()});return}
 if(a==='pdel'){const x=c.dis[+d.i];if(!x)return;if(d.cu)x.px=x.px.filter(p=>p.n!==d.n);else x.p=x.p.filter(n=>n!==d.n);save();vRender();return}
 if(a==='use'){const x=c.dis[+d.i];if(!x)return;let p;if(d.cu){const q=x.px.find(z=>z.n===d.n);if(!q)return;efAdd(c,q.n,{x:String(q.t||'').slice(0,120)});save();vRender();toast(q.n+' ligado');return}p=(POW[x.id]||[]).find(z=>z[1]===d.n);if(p)usePow(c,x,p);return}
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
 if(t.tagName==='SELECT'){if(p==='_pa'){VP.a=t.value;VP.o={};vRender();return}if(p==='_ps'){VP.s=t.value;VP.o={};vRender();return}if(p==='_pd'){VP.dis=t.value;vRender();return}
  vSet(vc,p,t.value);
  // Sangue-Ralo tem Potência 0 e fica entre a 14ª e a 16ª geração; nas outras, a geração limita a Potência
  if(p==='cla'||p==='ger'){const sr=vc.cla==='sr',g=+vc.ger,b0=vc.bp;if(p==='cla'&&sr!==(g>13))vc.ger=sr?'14':'13';const [a,b]=BPL(+vc.ger);if(p==='ger'||sr!==(g>13)||sr)vc.bp=cl(vc.bp,a,b);if(vc.bp!==b0)toast('Potência do Sangue ajustada para '+vc.bp+': na '+vc.ger+'ª geração ela '+(a===b?'é '+a:'vai de '+a+' a '+b))}
  save();vRender();return}
 if(t.dataset.vn){save();vRender()}});
document.addEventListener('change',e=>{if(typeof SYS==='undefined'||SYS!=='vm'||!vc)return;const t=e.target;if(t.id==='vpx'){VP.x=n0(t.value);vRender()}if(t.id==='vpd'){VP.dif=nn(t.value)}if(t.id==='vax'){VA.x=n0(t.value);vRender()}});
document.addEventListener('input',e=>{if(e.target.id!=='vdal'||!VD||!vc)return;VD.alvo=e.target.value;const p=document.querySelector('.vdnr');if(p)p.textContent=vDanoTx(vc,VD)});
window.vmSum=c=>{c=vFix(c);const R=vCalc(c);const C=R.C;
 return {sis:'vm',n:c.nome||'',jg:c.jogador||'',r:C?C[1]:'',k:c.conceito||'',nv:c.bp,pv:[R.vitAt,R.vitMax,0],pm:[R.fvAt,R.fvMax,0],df:c.fome,cd:(c.cond||[]).map(n=>[n,'-']),gx:[['Fome',String(c.fome)],['Humanidade',String(c.hum)+(c.man?' ('+c.man+(c.man>1?' Máculas)':' Mácula)'):'')],['Potência',String(c.bp)],['Geração',c.ger+'ª'],['Vitalidade',R.vitAt+'/'+R.vitMax],['Vontade',R.fvAt+'/'+R.fvMax]]}};
window.vmRefresh=()=>{if(vc)vRender()};
window.vmPC={id:'vm',key:'fc_pcdock_vm',on:()=>typeof SYS!=='undefined'&&SYS==='vm'&&!!vc&&!VL.solo,tabs:()=>VTABS,def:()=>({cols:[{w:1.3,it:[{k:'geral',h:1}]},{w:1,it:[{k:'com',h:1}]}]}),
 names:{},
 body:k=>vc?vBody(k,vc,vCalc(vc)):''};
if(window.FCEF)FCEF.reg('vm',{cur:()=>vc,draw:()=>{if(vc)vRender()},ns:1,pm:'Força de Vontade',av:c=>vCalc(c).fvAt,pay:()=>true,
 keys:[['dados','Dados em tudo','em todas as rolagens'],['fis','Dados nas físicas','nas rolagens físicas'],['soc','Dados nas sociais','nas rolagens sociais'],['men','Dados nas mentais','nas rolagens mentais'],['dano','Dano dos ataques','de dano nos ataques'],['vit','Vitalidade','de Vitalidade'],['bp','Potência do Sangue','de Potência do Sangue']],
 hid:[...ATT.map(([k,n])=>['d_'+k,n,'nas rolagens com '+n]),['perf','Penalidade','de penalidade nos dados'],['desa','','',1],['dose','','',1]],
 turn:c=>{const x=efOn(c,'Pele de Mármore');if(x)x.u=0;return ''}});
{const s=document.createElement('style');s.textContent=`.vopc{display:grid;gap:8px;margin-top:8px}.vopc .btn{display:block;width:100%;height:auto;min-height:46px;padding:8px 12px;text-align:left;white-space:normal;line-height:1.3}.vopc small{display:block;font-weight:500;font-size:12.5px;opacity:.85}
.vwp{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px dotted var(--line)}.vwpn{flex:1;min-width:0}.vwpn b{font-size:15.5px}.vwpn .vnm{padding:0;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line)}.vwpn small{display:block;font-size:12.5px;color:var(--mut);line-height:1.35}.vwp>.btn{flex:none;width:auto;white-space:nowrap}
.vdn{margin-top:12px;padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--red) 9%,transparent)}.vdnh{display:flex;align-items:center;justify-content:space-between;gap:8px}.vdn .vdnl{display:flex!important;align-items:center;gap:10px;margin:8px 0 0}.vdnl input{width:84px;flex:none}.vdnr{margin:8px 0 0;font-size:14px;line-height:1.45}
.vup{color:var(--red);font-size:14px;margin:0 6px 0 auto}.yinv.vrit{grid-template-columns:1fr 60px auto auto}.vprev{margin:12px 0 0}`;document.head.append(s)}
window.vmHome=vmHome;window.vmBack=vmBack;window.vmSheetOpen=()=>!!vc||VL.solo;window.vmReset=()=>{vc=null;VL.solo=false;VSURGE=false;vPkClose();document.documentElement.classList.remove('vm');const n=document.getElementById('nav');if(n)n.classList.remove('ynav')};window.vmCur=()=>vc;
// criar ataque e equipar homebrew (fcAtq, no index.html)
(window.fcHBad=window.fcHBad||{}).vm={cur:()=>typeof SYS!=='undefined'&&SYS==='vm'?vc:null,lv:()=>1,li:'arm',render:()=>vRender(),atr:()=>ATT.map(([k,n])=>[k,n]),
 mk:h=>({n:h.n,t:WTP[h.vt]?h.vt:'a1',v:cl(n0(h.bdan),0,20),d:WDN[h.vd]?h.vd:'cor',a:AN[h.at]?h.at:''}),row:h=>['hb',h.n,nn(h.def)]};
window.vmView=(cp,keep)=>{vc=vFix(cp);if(!keep)VT='geral';VARM='';VL.solo=false;vRender()};
window.VMDBG={get c(){return vc},calc:c=>vCalc(c||vc),fix:vFix,score,hurt,POW,CLA,D:{cla:CLA,pow:POW,pred:PRED,att:ATT,skl:SKL,grp:GRP,disn:DISN,disd:DISD,pool:poolTx}};
// resumo que aparece no alto da ficha (ficha.js): at = atributos, rs = barras (dn/up montam o botão de tirar e pôr), st = números de jogo
window.vmHud=c=>{const R=vCalc(c),ok=()=>{save();vRender()},b=(l,k,v,m,q)=>({l,k,v,m,t:0,um:1,set:n=>{const T=c[q],t=R[q];T.s=t.s;T.a=t.a;if(n<v)hurt(T,m,v-Math.max(0,n),false);else{const x=Math.min(n-v,T.s);T.s-=x;T.a=Math.max(0,T.a-(n-v-x))}ok()},sm:n=>{ficMx(n,()=>vCalc(c)[q==='vt'?'vitMax':'fvMax'],c.x,q==='vt'?'vit':'fv');ok()},dn:()=>`data-vx="dmg" data-k="${q}"`,up:()=>`data-vx="cure" data-k="${q}"`});
 return {al:R.torpor?'Torpor':R.debV||R.debF?'Debilitado':'',at:ATT.map(([k,n])=>[n.slice(0,3),atr(c,R,k),'',n,'']),
 rs:[b('Vitalidade','pv',R.vitAt,R.vitMax,'vt'),b('Vontade','pm',R.fvAt,R.fvMax,'fv')],
 st:[['Fome',c.fome],['Humanidade',c.hum],['Potência',c.bp],['Geração',c.ger+'ª']]}};
})();
// ===== Vampiro: A Máscara (fim) =====
;FCM.ok('vm');
