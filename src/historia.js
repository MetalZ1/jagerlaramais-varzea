/* Textos e lugares das três runs, do segundo deus em diante. O capítulo de Matheus continua em conteudo.js.
   Quem fala pode ser um papel, resolvido na hora: fora1 e fora2 (deuses que já voltaram para casa), resta1, resta2 e resta3 (os que ainda estão no jogo).
   No texto, {fora1} vira o nome da pessoa. */
export const ITENS={1:'O Primeiro Prego',2:'A Última Fita Isolante',3:'O Controle Sem Pilha'};

/* ═════ Run 1, depois de Matheus ═════ */
export const R1={
  adia:[['brava','Primeiro a Odete. Depois o prego.'],['matheus','…Isso não estava no roteiro.'],['chinela','Então arruma um lápis.']],
  mae:[['outra','Socorro! Quer dizer… aproxime-se, mortal! Eu tô aqui dentro!'],['chinela','Dentro da geladeira?'],['outra','Ela me achou primeiro. Tira da tomada! São três tomadas!']],
  vilker:[
    ['vilker','Obrigado. Eu tava entre a margarina e um potinho de feijão que é de 2019.'],
    ['chinela','Cadê a foto da Odete?'],
    ['vilker','Então. Foto, foto, não tenho. Tenho uma descrição muito boa.'],
    ['brava','Descreve.'],
    ['vilker','Uma… pessoa. Com nome.'],
    ['vilker','Tá, escuta. O Matheus quer o prego para ele. Comigo o seu final é melhor. Tem até varanda.'],
    ['chinela','E o terceiro? Caíram três.'],
    ['vilker','O Vinicius? Tá correndo por aí desde que caiu. Ele acha que a senhora vai bater nele.'],
    ['brava','Ele acha certo.']],
  fuga:['AH! É ela! É ela com o tamanco!','Eu não fiz nada! Eu só falei "bota uma kombi"!','Para de me seguir! Eu tenho asma! Ou tinha, lá fora!','Tá bom. Tá bom! Eu cansei. Pode bater.'],
  vinicius:[
    ['vinicius','Antes de qualquer coisa: a kombi foi ideia minha, os ovos não.'],
    ['chinela','Respira, menino. Eu só quero saber da Odete.'],
    ['vinicius','A gente nunca decidiu quem… quem ela… nossa, que calor, né?'],
    ['brava','A gente quem?'],
    ['vinicius','Os deuses! Que brigaram! Que não se falam! Eu não falo com eles faz… que horas são?'],
    ['vinicius','Faz assim: junta todo mundo na pracinha do meio. A senhora escolhe quem fica com o prego. Só um pode escrever o seu final.']],
  reuniao:[
    ['matheus','Ela vai escolher o meu. Eu tenho fone.'],
    ['vilker','O meu tem varanda.'],
    ['vinicius','O meu tem… eu prometo que tem.'],
    ['chinela','Três marmanjos disputando um prego.'],
    ['brava','Quem ficar com ele vai me contar da Odete. É isso ou o tamanco.']],
  entrega:{
    matheus:[['chinela','Toma, Matheus. Eu guardei a sua cara.'],['matheus','Obrigado. De verdade. A Odete… eu vou procurar. Juro.'],['chinela','Ele tá sumindo. Por que é que ele tá sumindo?']],
    vilker:[['chinela','Toma, Vilker. E eu quero ver essa varanda.'],['vilker','Vai ter varanda. Vai ter rede. A senhora fica aí que… espera, tá funcionando. Tá funcionando!'],['chinela','Ele tá sumindo. Por que é que ele tá sumindo?']],
    vinicius:[['chinela','Toma, Vinicius. Você pelo menos ficou com vergonha.'],['vinicius','Desculpa. Eu ia falar a verdade, mas aí… ih. A minha mão.'],['chinela','Ele tá sumindo. Por que é que ele tá sumindo?']]}
};
/* Tela de fim da run 1: parece o fim do jogo. */
export const FIM1=['Fim','Dona Chinela entregou o prego, foi para casa e passou um café. Ninguém bateu na porta. Foi um final feliz. Ela só achou estranho não lembrar de quem fez o final.'];

/* ═════ O reinício, entre uma run e outra ═════ */
/* Como cada um reage quando volta para o mundo real. */
export const VOLTEI={
  matheus:['fora1','A minha cadeira. O meu café. Ainda tá quente. Quanto tempo a gente ficou lá dentro?'],
  vilker:['fora1','Voltei. Tá. Calma. Eu conserto isso. Cadê o arquivo?'],
  vinicius:['fora1','Eu tô em casa. Eu tô em casa! …Gente, e se eu só fechasse o notebook? Brincadeira. Quase.']};
export const REINICIO1=[
  ['resta1','Ô! E a gente?'],
  ['resta2','{fora1}! Tira a gente daqui!'],
  ['fora1','Eu tô vendo vocês na tela! Vocês são muito pequenininhos.'],
  ['fora1','O prego me trouxe de volta. Deve ter mais um item para cada. Mas a vó já entregou o dela.'],
  ['resta1','Então reinicia.'],
  ['fora1','Reiniciar apaga todo mundo. Ela esquece tudo.'],
  ['resta2','Ela é um boneco, {fora1}.'],
  ['fora1','…Tá. Mas ela não cai nessa duas vezes. Vou botar outro personagem.','tecla']];
export const REINICIO2=[
  ['fora2','Voltei! A gente conseguiu! Cadê o {resta1}?'],
  ['fora1','Ainda lá dentro. Reinicia.'],
  ['resta1','Pessoal? Ela não esqueceu. O menino também não vai esquecer. Eu tô sozinho aqui com eles.'],
  ['fora2','A gente te tira. É só mais uma vez.'],
  ['fora1','Que barulho é esse? Tem mais alguém no microfone?'],
  ['ruido','…pru.','tecla']];

/* ═════ Run 2: Catarino ═════ */
export const R2={
  abertura:[
    ['fora1','Reiniciei. Mesmo bairro, mesmos bichos. Agora com o menino.','mundo'],
    ['resta1','Ele aguenta?'],
    ['fora1','Ele atira de longe. É só não deixar ninguém chegar perto.','objetos'],
    ['catarino','Atchim.','heroi'],
    ['fora1','Perfeito. Vai lá, campeão.']],
  bilhete:[
    ['catarino','A vó sempre deixa a mesa posta. Hoje só tem um bilhete.'],
    ['bilhete','"Menino. Fica em casa. Não fala com ninguém que caiu do céu. Tem bolo no forno."'],
    ['catarino','A gente não tem forno.'],
    ['fora1','Oi! Aqui é a voz do… vento. Ignora esse papel. Procura a sua vó. E a fita isolante que tá com ela.'],
    ['catarino','Vento não fala.'],
    ['fora1','Esse fala. Pergunta para os vizinhos.']],
  dirceu:[
    ['dirceu','Sua vó passou aqui de madrugada. Soldou o portão da quadra. Com solda!'],
    ['catarino','Ela sabe soldar?'],
    ['dirceu','Sabe agora. Disse que era pro nosso bem. Aí viu o meu relógio e falou: "de novo, terça-feira". Hoje é quinta.']],
  neide:[
    ['neide','Catarino! A sua vó surtou. Espalhou chinelo virado pelo bairro todo.'],
    ['catarino','Chinelo virado dá azar.'],
    ['neide','Esses explodem. Atira neles de longe, menino.'],
    ['neide','E ela levou a última fita isolante da minha barraca. Pagou. Disse que me devia um tomate.']],
  cida:[
    ['cida','Eu vi a Chinela brigando sozinha com o Galo. Quatro minutos. O Galo pediu desculpa.'],
    ['catarino','Então ela tá na quadra.'],
    ['cida','Trancada. Para abrir aquela solda, só com maçarico. O da oficina uma geladeira engoliu.']],
  vizinhoVolta:[['catarino','Já falei com essa pessoa. Ela só fala mal da minha vó.']],
  /* bilhetes espalhados: [coluna, linha, texto] */
  bilhetes:[[5.4,20.6,'"Se você está lendo isto, você não ficou em casa. Come alguma coisa."'],[20.6,20.4,'"Quem caiu do céu não é deus. É gente que não sabe pedir desculpa."'],[33.4,27.2,'"Eu já fiz esse caminho. Eu já entreguei. Não adianta entregar."'],[34.4,17.8,'"O nome no tamanco eu li quando acordei. Aí eu lembrei de tudo. Menos de quem ela é."']],
  portao:[['catarino','Solda de vó. Vai demorar.'],['brava','Catarino? É você aí fora? Vai para casa!']],
  portaoFalta:[['catarino','Tá soldado. Tem uma marca de tamanco no meio.']],
  /* o que ela fala do outro lado enquanto ele corta a solda: [segundo, texto] */
  solda:[[0,'Desliga esse fogo, menino. Você vai se queimar.'],[6,'Eu sei o que ele falou para você. Ele falou igual para mim.'],[13,'Quando você entregar, some tudo. Some você. Já falei.'],[19,'…Teimoso. Igualzinho a mim.']],
  confronto:[
    ['brava','Eu derrubei o Galo. Escondi a fita. Soldei o portão. E você veio.'],
    ['catarino','A senhora sumiu, vó.'],
    ['brava','Eu entreguei o prego para o {fora1}, e o mundo apagou. Acordei e era terça-feira de novo. Só eu lembrava.'],
    ['fora1','Não escuta. Ela tá confusa.'],
    ['brava','Ninguém vai entregar mais nada. Nem que eu tenha que te botar de castigo.']],
  senta:[
    ['chinela','Chega. O joelho não aguenta duas vidas.'],
    ['catarino','Vó… e se for verdade?'],
    ['chinela','É verdade. Mas você já veio até aqui. Quem vem até aqui não volta.'],
    ['chinela','Toma a fita. Então vai. Mas depois não diz que eu não avisei.']],
  reuniao:[
    ['resta1','Catarino! Que bom! A gente estava torcendo por você. Bem de longe.'],
    ['resta2','Essa fita é para… remendar o céu. Dá para mim.'],
    ['resta1','Para mim! Ele remenda torto.'],
    ['chinela','Olha bem para eles, menino. Nenhum dos dois perguntou se você se machucou.']],
  entrega:[['catarino','Toma. Eu acho.'],['fora2','Você é um bom menino. Desculpa por isso.'],['catarino','Por isso o quê?'],['chinela','Segura a minha mão. Desta vez, não solta. Lembra do nome no tamanco.']]
};
export const FIM2=['A vó avisou','{fora2} sumiu com a fita na mão. O bairro começou a apagar pela borda. Catarino segurou a mão da vó e repetiu um nome até o escuro chegar: Odete, Odete, Odete.'];

/* ═════ Run 3: P.O.M.B.O. e os três ═════ */
export const R3={
  abertura:[
    ['fora1','Essa pasta aqui eu nem lembrava. "Cortados".','mundo'],
    ['fora2','Não mexe. Tem coisa lá que nunca foi testada.','objetos'],
    ['pombo','Pru. Eu ouvi isso.','heroi'],
    ['fora1','…Você falou alguma coisa?'],
    ['fora2','Não.']],
  npc:[
    ['npc','Olá, eu sou [NOME]. Bem-vindo a [LUGAR].'],
    ['pombo','Você fala isso todo dia.'],
    ['npc','É a única linha que escreveram para mim. Essa aqui é improviso.'],
    ['pombo','Tem um sinal novo. De dentro do jogo. Alguém tá chamando.'],
    ['npc','Então segue. Tem três antenas neste lugar. Se ligar as três, o portal pega. Ele só leva quem foi cortado.'],
    ['pombo','Eu fui cortado em quatro segundos. Eu contei. Eu ouvi a conversa.']],
  npcVolta:[['npc','Olá, eu sou [NOME]. Vai logo, antes que alguém esvazie a lixeira.']],
  antena:['Corre atrás do sinal!','O sinal fugiu. Tenta de novo.','Sinal cheio'],
  portal:[
    ['chinela','Alô? Alô, som? Catarino, como é que mexe nisso?'],
    ['catarino','Fala no poste, vó. Tem alguém aí que foi jogado fora?'],
    ['pombo','Depende. Quem quer saber?'],
    ['chinela','Dois que entregaram o que não deviam. A gente lembra de tudo, meu filho. Só não alcança o lado de lá.'],
    ['pombo','Eu alcanço. Eu escuto eles desde o primeiro dia. Ninguém nunca me perguntou.'],
    ['chinela','Eu tô perguntando. Vem cá.']],
  vo:[
    ['chinela','Um pombo de roteador nas costas. Já vi coisa pior. Já fui coisa pior.'],
    ['pombo','A senhora é a protagonista. Eu ouvi quando te inventaram.'],
    ['brava','E a Odete? Você ouviu quem é a Odete?'],
    ['pombo','Ouvi eles não saberem. Eles botaram o nome porque achavam bonito.'],
    ['chinela','…Então quem decide quem ela é sou eu. Anda. O Catarino tá segurando a pracinha do meio sozinho.']],
  cat:[
    ['catarino','Vó! Eu segurei! Quase chorei, mas segurei!'],
    ['pombo','O último tá na quadra, com o Controle. Os outros dois estão mexendo de fora. Botaram três travas no bairro.'],
    ['catarino','Uma é de concreto, uma queima quem chega perto e a outra só abre um segundo.'],
    ['chinela','Uma para cada um. Até que enfim fizeram alguma coisa pensando na gente.']],
  sumiu:[['chinela','Aqui era a barraca da Neide.'],['catarino','Que Neide?'],['chinela','…Ninguém. Vamos.']],
  ultimo:[
    ['resta1','Não chega perto! Eu tenho o Controle! Não tem pilha, mas eu tenho!'],
    ['chinela','Menino, a gente só quer conversar.'],
    ['fora1','Aguenta aí, {resta1}! A gente te ajuda daqui de fora!'],
    ['fora2','Abre o editor. Cola uns bichos nele. NELE não, NELES!'],
    ['pombo','Eu tô ouvindo tudo, viu?']],
  escolha:[
    ['resta1','Tá. Tá bom. Acabou. Eu só queria ir para casa.'],
    ['catarino','A gente também.'],
    ['fora1','Dona Chinela, por favor. Ele é nosso amigo.'],
    ['brava','E o que é que eu sou?'],
    ['fora2','…'],
    ['pombo','O sinal tá aberto. Dá para mandar ele, dá para fechar com ele dentro, ou dá para eu entrar.']]
};
/* Os três finais: botão, conversa, título e texto */
export const FINAIS={
  casa:{b:'Mandar para casa',f:[['chinela','Vai, menino. Mas olha para mim antes.'],['chinela','Quando você sentar naquela cadeira, a gente ainda vai estar aqui.'],['resta1','Eu sei. Desculpa, Dona Chinela.'],['fora1','Ele voltou. Tá os três aqui. E agora, apaga?'],['resta1','Salva. Salva com o nome dela.']],
    t:'Salvar como',p:'No mundo de cá, três amigos olharam para a pasta e não apagaram nada. No mundo de lá, o café ficou pronto. O arquivo se chama odete_final.'},
  prende:{b:'Prender ele aqui',f:[['brava','Ninguém apaga uma casa com o amigo dentro.'],['resta1','A senhora não pode!'],['pombo','Desliguei o sinal.'],['fora1','{resta1}? {resta1}! Gente, ninguém fecha esse computador. NUNCA.'],['chinela','Senta aí. Tem café. Amanhã você ajuda a Neide a voltar para a feira.']],
    t:'Vizinho novo',p:'O bairro ganhou um morador que sabe de tudo e não manda em nada. Do lado de fora, dois amigos dormem em turnos, com o notebook na tomada.'},
  teclado:{b:'Tomar o teclado',f:[['pombo','Entrei. Eles têm muita aba aberta.'],['fora2','Por que o meu mouse tá mexendo sozinho?'],['catarino','Vó, tem um lugar aqui para escrever.'],['chinela','Então escreve. Desta vez, quem fala sou eu.']],
    t:'A última fala é dela',p:'Os três criadores assistiram, sem poder tocar em nada, enquanto o cursor andava sozinho. Escreva a última frase da história:'}
};
/* O que os deuses de fora sopram no caminho, por etapa: [papel, texto] */
export const SOPROS={
  21:[['fora1','Vai pela caixa d\'água. A rua de baixo ela entupiu.'],['fora1','Eu posso ver o mapa todo daqui. Falta uma rua. Deixa para lá.']],
  22:[['fora1','A geladeira que engoliu o maçarico é a dourada, na oficina.']],
  24:[['fora1','Cuidado. Ela tá usando tudo que juntou da outra vez.']],
  35:[['fora1','Sobe a trava! Não, a outra!'],['pombo','Eles discutem muito. Dá para ouvir daqui.'],['fora2','Quem deixou um pombo entrar?']]};
/* Placas do lugar dos cortados: [coluna, linha, texto] */
export const PLACAS=[[4.2,39.2,'ARRUMAR DEPOIS'],[8.4,39.3,'pombo (cortar?)'],[16.2,38.2,'aqui vai uma igreja'],[20.6,38.3,'fazer o céu'],[26.6,38.2,'inimigo_teste_03'],[31.6,45.2,'final_v7_AGORA_VAI'],[4.6,46.2,'NÃO ESQUECER'],[36.4,40.2,'saída (não funciona)']];

/* ═════ lugares ═════ [coluna, linha] ═════ */
export const LUGAR={ mae:[6.4,5.4], tomadas:[[3.7,3.7],[9.6,3.9],[6.6,7.7]], fuga:[[6.6,16.4],[4.8,29.4],[20.4,27.3],[36.2,29.8]], meio:[21.4,15.8],
  bilhete:[6.4,29.4], dirceu:[7.2,16.2], cida:[33.6,30.4], solda:[35.5,8.9], npc:[6.8,40.2], antenas:[[29,39.4],[29,47.6],[7,48.6]], portal:[38.4,43] };
/* Chinelos virados: explodem quando alguém chega perto. Dá para estourar de longe. */
export const CHINELOS=[[5.6,25],[5.4,22.2],[6.6,18.4],[4.8,16.8],[13.6,16.4],[15.6,16.8],[17,16.2],[20.4,21],[20.6,23.2],[22.4,11.6],[22.6,10],[26.4,29.6],[28.6,30],[34,28],[35.6,23],[35.4,20.6],[36,17],[34.8,14.4],[35.4,11.4]];
/* Entulho que ela empilhou nas ruas: [coluna, linha]. Catarino derruba a tiro, ou dá a volta. */
export const ENTULHO=[[12.4,29.5],[28.4,15.5]];
/* Travas da run 3: quem consegue quebrar cada uma */
export const TRAVAS=[{h:'chinela',p:[5.6,16.8],n:'Trava de Concreto',nao:'SÓ NA CHINELADA'},{h:'catarino',p:[22.5,5.6],n:'Trava Quente',nao:'SÓ DE LONGE'},{h:'pombo',p:[34.8,29.2],n:'Trava Pisca-Pisca',nao:'SÓ O POMBO'}];
/* Pedaço do bairro que cada deus leva quando vai embora: [coluna, linha, coluna, linha] */
export const APAGA={matheus:[31,11,41,20],vilker:[1,1,12,10],vinicius:[29,24,41,34]};
/* O lugar dos cortados fica abaixo do bairro e só existe na run 3: salas e corredores */
export const CORTES=[[3,39,8,43],[9,41,14,41],[15,38,21,44],[22,39,25,39],[26,38,32,41],[18,45,19,47],[20,47,25,47],[26,45,32,49],[6,44,6,45],[4,46,10,50],[33,40,35,40],[36,40,40,46],[33,47,38,47]];
/* Equipamento de exemplo, para quem pula direto para uma run */
const peca=(s,n,rar,cor,af,h)=>({s,n,rar,cor,af,h,lenda:null});
export const EXEMPLO={
  vo:{nivel:12,equip:{arma:peca('arma','Tamanco Dentado de Domingo',2,'#ffd84a',{dano:15,crit:9,roubo:4},'chinela'),armadura:peca('armadura','Avental de Churrasco da Laje',2,'#ffd84a',{casca:7,vida:60,pac:30}),bota:peca('bota','Galocha de Enchente',1,'#6fb4ff',{vel:10,vida:50})}},
  cat:{nivel:9,equip:{arma:peca('arma','Flauta de Cano da Feira',2,'#ffd84a',{dano:12,crit:8},'catarino'),armadura:peca('armadura','Colete de Tampa de Panela',1,'#6fb4ff',{casca:6,vida:50}),bota:peca('bota','Botina de Obra',1,'#6fb4ff',{vel:10,esq:20})}}};
