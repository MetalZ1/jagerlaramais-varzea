/* Todo o texto e todos os números que vocês podem querer trocar moram aqui. */
export const QUEM={
  matheus:{n:'Matheus',cor:'#ff9a3c'}, vilker:{n:'Vilker',cor:'#c8ff35'}, vinicius:{n:'Vinicius',cor:'#6fd3ff'},
  chinela:{n:'Dona Chinela',cor:'#f3b0a0',img:'chinela'}, brava:{n:'Dona Chinela',cor:'#f3b0a0',img:'brava'},
  catarino:{n:'Catarino',cor:'#ffc94a',img:'catarino'}, neide:{n:'Neide da Feira',cor:'#d8a0ff'},
  voz:{n:'Voz no alto-falante',cor:'#ff9a3c'}, ovo:{n:'Carro do Ovo',cor:'#ffd84a'}, outra:{n:'Outra voz',cor:'#c8ff35'},
  pombo:{n:'P.O.M.B.O.',cor:'#23d7a0',img:'pombo'}, ruido:{n:'???',cor:'#23d7a0'}, bilhete:{n:'Bilhete',cor:'#f3e6c8'}, npc:{n:'npc_02',cor:'#b9bcc8'}, dirceu:{n:'Seu Dirceu',cor:'#8fb06a'}, cida:{n:'Dona Cida',cor:'#e3a0a0'}
};
export const ABERTURA=[
  ['matheus','Tá, mas esse jogo se passa onde?'],
  ['vilker','Podia ser num mundo tipo o Brasil, só que meio sucateado.','mundo'],
  ['vinicius','Bota uma kombi.','objetos'],
  ['vilker','E um pombo ciborgue?'],
  ['matheus','Pombo não. Corta.'],
  ['matheus','E a personagem principal podia ser uma vó. A Vovó Chinela.','chinela'],
  ['brava','Dona. Dona Chinela.','closeBrava'],
  ['vinicius','…ela ouviu a gente?'],
  ['vilker','Relaxa, é só um boneco. Mas ela tem que estar em busca de alguma coisa…'],
  ['matheus','E se ela estivesse buscando… a gente?'],
  ['vilker','Ué. Por que a minha mão tá brilhando?','cometas']
];
export const FALAS={
  catarino:[
    ['catarino','Dona Chinela! A senhora viu? Caíram três do céu! Três! Um bateu na laje do Conjunto e nem pediu desculpa.'],
    ['chinela','Vi, meu filho. Eu tava esperando.'],
    ['catarino','Tá todo mundo falando que são deuses.'],
    ['brava','Deus eu não sei. Sei que alguém escreveu "Odete" no meu tamanco e nunca me contou quem ela é. Vim perguntar.'],
    ['catarino','O que caiu aqui tá atrás do portão da quadra. Só que acabou a luz, e o portão é elétrico. Os bichos levaram os três fusíveis.'],
    ['catarino','Um tá no beco das geladeiras, lá em cima. Outro na oficina, do lado de lá. O último, no campinho.'],
    ['catarino','É longe. Mas a turma deixou garrafa de café pelo caminho. Quem senta lá, se cair, volta de lá.'],
    ['chinela','Assoa esse nariz e fica aí. A vó já volta.']],
  /* o que o Catarino diz em cada etapa, se ela voltar para conversar */
  catarinoVolta:{1:[['catarino','Beco das geladeiras, oficina e campinho. Três fusíveis. Eu iria junto, mas tô congestionado.']],
    2:[['catarino','A senhora achou os três! O quadro de luz fica na pracinha do meio.']],
    3:[['catarino','Vó, o poste falou comigo. Pediu para eu não contar para ninguém que ele tava com fome.']],
    4:[['catarino','O Carro do Ovo passou aqui de ré. Cantando. Eu me escondi dentro da mochila.']],
    5:[['catarino','A senhora pegou a chave? Então a quadra é lá em cima, depois da oficina.']],
    6:[['catarino','Tá ouvindo esse cocoricó? Tá vindo da quadra. E tá grosso.']],
    7:[['catarino','E aí, como é um deus de perto? Ele tem cheiro?']],
    8:[['catarino','Aquela luz verde não tava ali ontem. As geladeiras tão tudo olhando para ela.']]},
  portaoFalta:[['chinela','Sem os três fusíveis, isso aqui não liga nem na chinelada.']],
  portaoTranca:[['chinela','Sem luz e com cadeado. Alguém não quer visita.']],
  portaoAbre:[['chinela','Um cadeado desse tamanho para segurar galinha.'],['brava','Quero ver o tamanho dessa galinha.']],
  luz:[
    ['voz','EU SOU A VOZ QUE… alô? Tá saindo som? Alô, som. Um, dois.'],
    ['chinela','Tá saindo, meu filho. Fala.'],
    ['voz','Cof. MORTAL. O portão da quadra ainda tem um cadeado. A chave está no Carro do Ovo. Fui eu que botei ela lá.'],
    ['brava','Você que botou?'],
    ['voz','Que VI. Eu vi ela lá. Deus vê tudo.'],
    ['voz','Ele não para para ninguém, só para freguesia. Ligue o alto-falante da caixa d\'água e o da ladeira. Por último, o da feira. Ele vem.'],
    ['chinela','Deus que pede favor. Já vi de tudo nessa vida.'],
    ['voz','Ah, e cuidado com as poças. A luz voltou… para tudo.']],
  radioEspera:[['chinela','Esse é o da feira. Falta ligar os outros antes, senão ele não escuta.']],
  neide:[
    ['neide','Dona Chinela! Veio buscar o troco do tomate?'],
    ['chinela','Que troco? Eu nunca comprei tomate aqui.'],
    ['neide','Comprou ontem. E anteontem. Sempre o mesmo tomate.'],
    ['chinela','Neide, eu cheguei hoje.'],
    ['neide','Ué. Então tem alguém comprando tomate com a sua cara.']],
  neideVolta:[['neide','O Carro do Ovo passa aqui na frente. Trinta ovos, dez reais e um atropelamento.']],
  neideFim:[['neide','A senhora calou o Carro do Ovo. Hoje eu durmo até as sete.']],
  kombi:[['ovo','Olha o ovo, olha o ovo! Trinta ovos por dez reais! Freguesa parada na pista ganha brinde!'],['chinela','Eu só vim pela chave. Ovo eu tenho em casa.']],
  galo:[['brava','Quem foi que deixou esse galo crescer desse jeito?']],
  deus:[
    ['matheus','Calma! Calma! Abaixa o tamanco! Eu sou… o deus deste mundo. Um deles. O bom.'],
    ['brava','Deus com fone de ouvido. Era você no alto-falante.'],
    ['matheus','Era a minha voz divina. O apito é do aparelho.'],
    ['matheus','Escuta. Os outros dois brigaram comigo. Cada um quer um final diferente para a sua história, e o deles é horrível. O meu é feliz.'],
    ['matheus','Só que eu preciso desse prego que o Galo guardava. É ele que segura o final no lugar.'],
    ['chinela','E a Odete?'],
    ['matheus','A Ode… claro. A Odete. Está no final feliz. Está, sim.'],
    ['matheus','Sabe que dessa vez você chegou bem mais rápido?'],
    ['brava','Dessa vez?'],
    ['matheus','Eu falei "dessa vez"? Falei "parabéns". Então… me entrega o Primeiro Prego?']],
  /* a deixa do segundo deus: vem logo depois da conversa com Matheus */
  gancho:[
    ['outra','Dona Chinela? Tá me ouvindo? Não entrega mais nada para ele.','verde'],
    ['matheus','Ih. Ele achou o microfone.'],
    ['outra','Pergunta para ele quem é a Odete. Ele não sabe. Eu tenho uma foto dela.'],
    ['matheus','Mentira dele! Isso nem tava combin… Isso é mentira dele.'],
    ['brava','Combinado com quem?'],
    ['matheus','…Com ninguém. Eu trabalho sozinho.'],
    ['outra','Segue a luz verde. E traz o tamanco, que a vizinhança aqui é pior.'],
    ['chinela','Eu vou. Mas se não tiver foto nenhuma, o tamanco entra primeiro.']]
};
/* O que a voz fala enquanto ela segura cada alto-falante: [segundo, texto] */
export const TRANSMISSAO={
  0:[[0,'Testando. Se a senhora ouvir um apito, é normal.'],[6,'Os bichos detestam o apito. Eu devia ter avisado antes.'],[13,'Aguenta aí. Essa parte sempre demora.'],[20,'Pronto! Eu sabia que a senhora… digo, eu previ.']],
  1:[[0,'De novo. Fica dentro do círculo, senão cai o sinal.'],[7,'A senhora tá indo bem. Da outra vez… esquece.'],[14,'Não cai agora, não. Dá um trabalho começar tudo de novo.'],[21,'Pegou! Agora só falta o da feira.']]};
/* ───── Equipamento ─────
   Três peças: arma, armadura e bota. Só mudam atributos, não a aparência.
   Toda peça tem o atributo de base (BASE) e mais alguns sorteados (af = quantos), que crescem com o nível em que ela caiu. */
export const SLOTS={arma:'Arma',armadura:'Armadura',bota:'Bota'};
/* p = chance em 100 de cada raridade, k = força dos atributos */
export const RAR=[
  {n:'Usado',cor:'#efe4cc',af:1,p:44,k:1},{n:'Ajeitado',cor:'#6fb4ff',af:2,p:34,k:1.15},{n:'Caprichado',cor:'#ffd84a',af:3,p:18,k:1.35},{n:'Gambiarra Lendária',cor:'#ff8a2a',af:3,p:4,k:1.5}];
/* Chance de um bicho comum largar equipamento. Cada um que não larga aumenta um pouco a chance do próximo. Os grandes sempre largam. */
export const QUEDA={equip:.03,sobe:.004,cafe:.09};
export const BASE={arma:'dano',armadura:'casca',bota:'vel'};
export const BASES={arma_catarino:['Flauta de Cano','Flauta de Bambu','Bombinha de Encher Pneu','Corneta de Estádio'],arma_pombo:['Esporão de Lata','Bico de Tesoura','Garra de Alicate','Antena Afiada'],arma:['Tamanco de Jacarandá','Tamanco de Obra','Plataforma Setentista','Tamanco Dentado'],armadura:['Avental de Lona','Colete de Tampa de Panela','Avental de Churrasco','Peitoral de Placa de Rua'],bota:['Galocha de Enchente','Botina de Obra','Bota de Quadrilha','Bota de Borracha']};
export const SUFIXO=['da Feira','do Ferro-Velho','da Vizinha','de Domingo','do Puxadinho','da Laje','de Família'];
export const AFIXOS={
  dano:{r:'Dano',n:v=>`+${v} de dano`,v:l=>3+l*1.1,s:['arma']}, crit:{r:'Crítico',u:'%',n:v=>`+${v}% de chance de crítico`,v:l=>5+l*.8,s:['arma','bota']},
  roubo:{r:'Cura por acerto',n:v=>`Cura ${v} por acerto`,v:l=>1+l*.3,s:['arma']}, casca:{r:'Casca',n:v=>`+${v} de casca (reduz dano)`,v:l=>2+l*.55,s:['armadura']},
  vida:{r:'Vida',n:v=>`+${v} de vida`,v:l=>14+l*5,s:['armadura','bota']}, pac:{r:'Paciência/s',u:'%',n:v=>`+${v}% de paciência por segundo`,v:l=>15+l*2,s:['arma','armadura']},
  vel:{r:'Velocidade',u:'%',n:v=>`+${v}% de velocidade`,v:l=>6+l*.6,s:['bota']}, esq:{r:'Esquiva',u:'%',n:v=>`Esquiva volta ${v}% mais rápido`,v:l=>10+l*1.5,s:['bota']}
};
export const LENDAS=[
  {id:'virado',s:'arma',h:'chinela',n:'Chinelo Virado',d:'Crítico causa o triplo do dano. Deixa ele virado e vê o que acontece.'},
  {id:'triplo',s:'arma',h:'chinela',n:'O Corretivo da Família Toda',d:'O Corretivo dispara três tamancos.'},
  {id:'eletrica',s:'bota',n:'Bota no Carpete',d:'A esquiva solta um choque em volta.'},
  {id:'eco',s:'armadura',n:'Avental de Quem Avisou',d:'A terceira habilidade também tira metade da vida que falta dos inimigos comuns em volta.'},
  {id:'virado',s:'arma',h:'catarino',n:'Flauta Entupida',d:'Crítico causa o triplo do dano. Quando desentope, desentope.'},
  {id:'triplo',s:'arma',h:'catarino',n:'Flauta de Três Canos',d:'A Catarrada sai em três.'},
  {id:'virado',s:'arma',h:'pombo',n:'Esporão com Tétano',d:'Crítico causa o triplo do dano.'},
  {id:'triplo',s:'arma',h:'pombo',n:'Roteador de Três Antenas',d:'A Interferência dá dois choques seguidos.'}];
/* ───── Quem joga ─────
   vida, dano e vel são a base; bate = segundos por golpe; alc = alcance do golpe; esq = segundos entre esquivas; rec = nome da barra verde */
export const HEROIS={
  chinela:{n:'Dona Chinela',curto:'Chinela',cor:'#f3b0a0',vida:100,dano:10,vel:6,bate:.4,alc:1.75,esq:1.3,rec:'Paciência',bolsa:'Bolsa da vó',cai:'A vó foi sentar um pouco'},
  catarino:{n:'Catarino',curto:'Catarino',cor:'#ffc94a',vida:84,dano:9,vel:6.2,bate:.4,alc:8.4,esq:1.2,rec:'Fôlego',bolsa:'Mochila do Catarino',cai:'Catarino foi assoar o nariz'},
  pombo:{n:'P.O.M.B.O.',curto:'Pombo',cor:'#23d7a0',vida:88,dano:9,vel:7.3,bate:.24,alc:1.6,esq:.85,rec:'Sinal',bolsa:'Papo do pombo',cai:'Sem sinal'}};
/* Três habilidades por personagem, sempre nesta ordem de botão (id = lugar do botão, k = o que faz) */
export const HABS={
  chinela:[
    {id:'corretivo',k:'corretivo',t:'1',n:'O Corretivo',d:'Dispara o tamanco e explode onde bater.',custo:18,cd:.9},
    {id:'rodopio',k:'rodopio',t:'2',n:'Rodopio de Avental',d:'Gira e acerta tudo em volta, sem parar de andar.',custo:26,cd:5},
    {id:'falei',k:'falei',t:'3',n:'Já Falei!',d:'Atordoa todo mundo em volta por 2 segundos.',custo:32,cd:10}],
  catarino:[
    {id:'corretivo',k:'catarrada',t:'1',n:'Catarrada',d:'Explode e deixa uma poça grudenta que segura os bichos.',custo:20,cd:1.4},
    {id:'rodopio',k:'nebuliza',t:'2',n:'Nebulização',d:'Uma nuvem em volta fere os bichos e cura Catarino.',custo:30,cd:8},
    {id:'falei',k:'espirro',t:'3',n:'Espirro',d:'Joga todo mundo para longe e ele para trás.',custo:26,cd:6}],
  pombo:[
    {id:'corretivo',k:'rasante',t:'1',n:'Rasante',d:'Atravessa os bichos voando e fere todos no caminho.',custo:16,cd:1.1},
    {id:'rodopio',k:'interfere',t:'2',n:'Interferência',d:'Um choque que pula entre seis bichos e atordoa.',custo:28,cd:6},
    {id:'falei',k:'aviao',t:'3',n:'Modo Avião',d:'Some por 3 segundos. O próximo golpe é crítico e muito forte.',custo:30,cd:10}]};
/* Run 3: trocar de personagem solta um golpe de entrada. Vale o dobro em bicho grudado ou atordoado. */
export const TROCA={cd:2.5,golpe:1.5,volta:18};
export const TIPOS={
  rato:{n:'Rato da Fiação',vida:30,dano:9,vel:4.3,alc:1.45,cd:1.1,xp:10,raio:.45,ver:11},
  geladeira:{n:'Geladeira Possuída',vida:84,dano:15,vel:1.9,alc:8.5,cd:2.4,xp:22,raio:.65,ver:13},
  ratao:{n:'Rato Gato-Net',vida:380,dano:16,vel:4.6,alc:1.9,cd:1,xp:75,raio:.7,ver:12,elite:1},
  duplex:{n:'Geladeira Duplex',vida:430,dano:18,vel:2.1,alc:9,cd:1.9,xp:75,raio:.9,ver:13,elite:1},
  botijao:{n:'Botijão Nervoso',vida:26,dano:26,vel:4.9,alc:2.1,cd:.2,xp:14,raio:.45,ver:12,explode:2.7},
  kombi:{n:'Carro do Ovo',vida:2300,dano:24,vel:5,alc:3,cd:1,xp:200,raio:1.6,ver:40,chefe:1},
  galo:{n:'Galo de Concreto',vida:4200,dano:30,vel:3.2,alc:3.6,cd:1.5,xp:300,raio:1.5,ver:40,chefe:1},
  /* daqui para baixo: segundo deus em diante */
  mae:{n:'Geladeira Mãe',vida:3600,dano:30,vel:0,alc:12,cd:1,xp:320,raio:1.5,ver:40,chefe:1},
  vo:{n:'Dona Chinela',vida:1500,dano:16,vel:4.3,alc:3,cd:1,xp:400,raio:.6,ver:40,chefe:1},
  ultimo:{n:'O Último Deus',vida:7200,dano:30,vel:3,alc:12,cd:1,xp:0,raio:.8,ver:40,chefe:1},
  cubo:{n:'inimigo_teste_03',vida:32,dano:10,vel:4.7,alc:1.6,cd:1,xp:14,raio:.5,ver:12},
  cubao:{n:'chefe_provisorio',vida:420,dano:16,vel:3.6,alc:2,cd:1.1,xp:80,raio:.9,ver:13,elite:1},
  entulho:{n:'Entulho da vó',vida:260,dano:0,vel:0,alc:0,cd:9,xp:20,raio:3,ver:0,parado:1},
  trava:{n:'Trava',vida:1500,dano:20,vel:0,alc:0,cd:3,xp:120,raio:1,ver:30,parado:1,elite:1}
};
/* Quem aparece em cada etapa da missão: [tipo, coluna, linha, extra] no desenho do mapa.
   'fus' larga um fusível. FORCA multiplica vida e dano de quem chega em cada leva. */
export const FORCA={1:1,3:1.45,5:1.8,8:2.1,10:2.3,20:1,22:1.4,30:1.5,33:1.9,35:2.2};
export const ONDAS={
  1:[ /* rua de baixo e ladeira */ ['rato',10.6,29.4],['rato',11.4,30.2],['rato',12.8,29.6],['geladeira',15.6,29.5],['rato',16.4,30.2],['rato',19.6,28],['rato',21.4,27.4],['rato',22.2,30],['geladeira',21.6,29],['botijao',19.2,30.4],
    /* subida para a caixa d'água */ ['rato',5.4,24.6],['rato',5.8,23.2],['rato',5.4,21.4],['rato',4.4,17.4],['rato',6.8,18.4],['rato',7.8,15.8],['geladeira',4.2,15.6],['rato',4.6,13],['rato',4.3,11.4],['botijao',4.6,10.2],
    /* beco das geladeiras */ ['geladeira',4,7.4],['geladeira',8.4,4],['geladeira',9,7.2],['duplex',5.4,4.4,'fus'],['rato',4,4.6],['rato',7,6],['rato',7.6,3.6],['rato',12.4,5.4],['rato',13.4,5.8],['botijao',15.4,5.4],
    /* rua do meio e pracinha do meio */ ['rato',11.6,16.4],['rato',12.8,16.8],['geladeira',15,16.4],['rato',16.4,16.2],['rato',19.4,14.6],['rato',20.4,17.6],['rato',23.8,14.4],['geladeira',24.2,18],['rato',20.6,22.4],['rato',20.4,23.6],
    /* becos sem saída: ninguém manda ir lá, mas compensa */ ['ratao',13,21.2],['duplex',30,10.8],
    /* rua para o campinho */ ['rato',25.4,29.6],['rato',26.4,30.2],['geladeira',28,29.5],['rato',29.4,29.4],['botijao',29.8,30.2],['rato',32.4,27.6],['rato',33.6,31],['rato',36.6,27.4],['geladeira',37.2,31],['geladeira',32.2,30.6],['ratao',35.6,29.2,'fus'],['rato',36.8,29.6],
    /* oficina */ ['rato',35.4,24],['rato',35.8,22.4],['botijao',35.5,20.8],['rato',34.4,17],['rato',37.4,16.8],['geladeira',38,14.2],['geladeira',34,14],['duplex',36.6,15.2,'fus'],['rato',36,13.8],['rato',27.6,15.4],['rato',28.6,15.8],['geladeira',30.8,15.4],
    /* feira */ ['rato',20,4.4],['rato',25.6,4],['rato',24.8,7.6]],
  3:[ ['rato',15.6,16.4],['rato',14.4,16.8],['geladeira',12.4,16.4],['botijao',11,16.6],['botijao',10.8,16.2],['ratao',5.4,16.4],['rato',4.2,18.4],
    ['botijao',20.5,21.6],['rato',20.4,22.8],['rato',20.6,23.4],['botijao',20.5,24.6],['geladeira',19.2,27.4],['geladeira',22.4,27.6],['duplex',21,30.2],['rato',12.6,29.6],['rato',13.4,30],['botijao',14.6,29.6],['rato',5.5,22.6],['rato',5.6,23.6],
    ['rato',22.4,11.8],['rato',22.6,10.8],['botijao',22.5,10.2],['geladeira',19.4,3.6],['geladeira',26,3.6]],
  5:[ ['rato',22.4,11.4],['rato',22.7,10.6],['botijao',22.5,12],['geladeira',24.4,14.4],['botijao',24.6,16],['rato',27.6,15.4],['rato',28.4,15.8],['rato',29.4,15.4],['botijao',30.4,15.6],['geladeira',31.6,15.4],
    ['ratao',35,15.4],['rato',34,16.6],['rato',36.4,16.8],['geladeira',38,16],['duplex',37,13.8],['rato',35.4,11.4],['rato',35.6,10.6]],
  /* run 1, a caminho de Vilker */
  8:[ ['rato',35.2,16.4],['botijao',36.6,14.6],['geladeira',30.6,15.5],['rato',27.4,15.6],['rato',20.4,15],['botijao',21.6,14.4],['geladeira',19.6,17.8],['rato',22.4,11],['rato',20.4,5],['geladeira',24.6,6.4],['botijao',22.6,7.6],['rato',25.2,4.6],['rato',16.4,5.4],['botijao',15,5.8],['rato',13.8,5.4],['geladeira',12.6,5.6]],
  /* run 1, atrás de Vinicius */
  10:[ ['rato',4.4,12.6],['rato',4.7,11],['botijao',4.6,9.8],['geladeira',4,17.8],['rato',8,16.2],['rato',5.5,22.4],['rato',5.6,23.8],['botijao',5.4,25.4],['geladeira',11.6,29.4],['rato',13,30],['rato',14.4,29.4],['botijao',16.4,30],['rato',22,28.6],['geladeira',26.4,29.5],['rato',28,30],['ratao',33.6,28.4]],
  /* run 2: o bairro de novo, com menos bicho e mais chinelo */
  20:[ ['rato',5.4,25.8],['rato',5.8,24],['rato',5.4,21.6],['rato',4.4,17.6],['geladeira',4.2,15.6],['rato',8,18],['rato',6.4,15.6],['rato',11.6,16.4],['rato',12.8,16.8],['geladeira',14.8,16.4],['rato',19.4,14.6],['rato',20.4,17.6],['geladeira',24.2,18],['rato',23.8,14.4],['botijao',21.4,16.4],
    ['rato',22.4,11.8],['rato',22.7,10.6],['rato',20,4.4],['rato',25.6,4],['geladeira',24.8,7.4],['botijao',20.4,7.2],['ratao',22.6,5.6],
    ['rato',20.4,22],['rato',20.6,24.4],['botijao',20.4,25.4],['geladeira',19.4,28],['rato',22.4,28.4],['rato',25.6,29.6],['rato',27.4,30],['geladeira',29.4,29.5],['rato',32.4,28],['rato',36.6,27.6],['geladeira',37,31],['ratao',35.4,29],['rato',32.4,31],
    ['rato',4.6,13],['rato',4.4,11.2],['geladeira',4,7],['duplex',6.4,5],['rato',8.6,6.4],['ratao',13,21.2],['duplex',30,10.8]],
  22:[ ['rato',35.4,24],['rato',35.8,22.2],['botijao',35.5,20.4],['rato',27.6,15.4],['botijao',30.6,15.8],['rato',34.2,16.8],['rato',37.6,16.6],['geladeira',38,14.2],['geladeira',34,13.8],['duplex',36.6,15.2,'mac'],['rato',35.4,11.4],['rato',35.6,10.8],['botijao',35.5,12]],
  /* run 3: o lugar dos cortados */
  30:[ ['cubo',11,41],['cubo',12.4,41],['cubo',16.4,40],['cubo',19.6,39.4],['cubo',20.4,42.4],['cubo',17,43.4],['rato',18.4,41],['cubao',18.6,42.6],['cubo',23.4,39],['cubo',27.4,40.4],['cubo',30.6,39],['geladeira',31.4,41],['cubo',28.8,40.8],
    ['cubo',18.5,46.4],['cubo',22,47],['cubo',23.4,47],['cubo',27.4,46.4],['cubo',30.4,48.4],['geladeira',31.6,46.2],['cubao',29.6,46.8],['cubo',6,44.6],['cubo',5.4,47.4],['cubo',8.6,47.2],['geladeira',9.4,49.4],['cubo',6.6,49.8],['cubo',34,40],['cubo',37.4,41.6],['cubo',39.4,44.6],['cubo',35,47]],
  33:[ ['rato',5.4,24.8],['botijao',5.6,23],['geladeira',5.4,20.8],['geladeira',11,29.4],['rato',12.6,30],['botijao',14.4,29.5],['rato',16.2,29.4],['geladeira',19.4,28],['rato',21.6,29.4],['botijao',20.4,24.4],['rato',20.6,22.8],['rato',20.3,21.4],
    ['rato',19.6,15],['rato',23.6,15],['geladeira',19.4,17.6],['botijao',23.8,17.6],['ratao',21.6,18],['rato',12.6,16.4],['geladeira',14.6,16.6]],
  35:[ ['rato',7.8,18.2],['geladeira',4.2,15.4],['botijao',7.4,15.6],['cubo',22.4,11.6],['cubo',22.7,10.4],['geladeira',19.6,4],['rato',25.8,3.8],['botijao',25.4,7.6],['rato',27,29.6],['geladeira',29,29.6],['botijao',32,28],['rato',37,31],['cubao',36.8,27.4],['rato',35.4,22.4],['botijao',35.6,20.6],['geladeira',36.4,15.4],['rato',34.6,14.4],['botijao',35.5,11.4]]};
/* Quem vem no apito do alto-falante, em cada chamada */
export const APITO=[['rato','rato','rato'],['rato','botijao','rato','rato'],['geladeira','rato','rato','botijao']];
/* Alto-falantes: caixa d'água, ladeira e feira. [coluna, linha] */
export const RADIOS=[[6,17],[20.5,28.4],[22.5,3.4]];
/* Garrafas de café: curam, completam 3 cafés e viram o ponto de volta. [coluna, linha] */
export const GARRAFAS=[[4.2,29.2],[8.3,19],[19,18.6],[23,26.7],[23.6,9],[34.6,18.2],[36.2,11.6]];
/* Poças que dão choque depois que a luz volta. Pegam bicho também. [coluna, linha, raio, segundos entre choques] */
export const POCAS=[[13.6,16.5,2.6,3.2],[16.8,16.4,2.3,2.7],[11.2,29.5,2.6,3],[15,29.6,2.4,2.6],[26.8,29.5,2.6,3],[27,15.5,2.6,3],[30.2,15.4,2.5,2.6],[20.5,20.8,2.2,2.8],[22.5,11.4,2.2,3],[35.5,21.4,2.2,2.8],[14.6,5.5,2.4,2.8]];
