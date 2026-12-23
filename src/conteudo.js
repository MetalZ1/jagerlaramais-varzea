/* Todo o texto e todos os números que vocês podem querer trocar moram aqui. */
export const QUEM={
  matheus:{n:'Matheus',cor:'#ff9a3c'}, vilker:{n:'Vilker',cor:'#c8ff35'}, vinicius:{n:'Vinicius',cor:'#6fd3ff'},
  chinela:{n:'Dona Chinela',cor:'#f3b0a0',img:'chinela'}, brava:{n:'Dona Chinela',cor:'#f3b0a0',img:'brava'},
  catarino:{n:'Catarino',cor:'#ffc94a',img:'catarino'}
};
export const ABERTURA=[
  ['matheus','Tá, mas esse jogo se passa onde?'],
  ['vilker','Podia ser num mundo tipo o Brasil, só que meio sucateado.','mundo'],
  ['vinicius','Bota uma kombi.','objetos'],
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
    ['catarino','O que caiu aqui tá atrás do portão da quadra, mas o portão tá sem luz. Os bichos levaram os três fusíveis.'],
    ['catarino','Um tá lá em cima, no beco das geladeiras. Outro na pracinha do meio. O último, no campinho.'],
    ['chinela','Assoa esse nariz e fica aí. A vó já volta.']],
  catarinoEspera:[['catarino','Beco das geladeiras, pracinha e campinho. Três fusíveis. Eu iria junto, mas tô congestionado.']],
  catarinoPronto:[['catarino','A senhora achou os três! O quadro de luz fica do lado do portão da quadra.']],
  portaoFalta:[['chinela','Sem os três fusíveis, isso aqui não abre nem na chinelada.']],
  galo:[['brava','Quem foi que deixou esse galo crescer desse jeito?']],
  deus:[
    ['matheus','Calma! Calma! Abaixa o tamanco! Eu sou… o deus deste mundo. Um deles. O bom.'],
    ['brava','Deus com fone de ouvido.'],
    ['matheus','Escuta. Os outros dois brigaram comigo. Cada um quer um final diferente para a sua história, e o deles é horrível. O meu é feliz.'],
    ['matheus','Só que eu preciso dos três itens lendários para escrever. Esse que o Galo guardava é o primeiro.'],
    ['chinela','E a Odete?'],
    ['matheus','A Ode… claro. A Odete. Está no final feliz. Está, sim.'],
    ['matheus','Sabe que dessa vez você chegou bem mais rápido?'],
    ['brava','Dessa vez?'],
    ['matheus','Eu falei "dessa vez"? Falei "parabéns". Então… me entrega o Primeiro Prego?']],
  entrega:[['chinela','Toma. Mas eu guardei a sua cara, menino.'],['matheus','Obrigado. De verdade. (Um já foi.)'],['brava','Eu escuto o que vem entre parênteses.']],
  recusa:[['brava','Primeiro a Odete. Depois o prego.'],['matheus','…Isso não estava no roteiro.'],['chinela','Então arruma um lápis.']]
};
export const SLOTS={arma:'Tamanco',avental:'Avental',oculos:'Óculos',meia:'Meia'};
export const RAR=[
  {n:'Usado',cor:'#efe4cc',af:1,p:58},{n:'Ajeitado',cor:'#6fb4ff',af:2,p:29},{n:'Caprichado',cor:'#ffd84a',af:3,p:11},{n:'Gambiarra Lendária',cor:'#ff8a2a',af:3,p:2}];
export const BASES={arma:['Tamanco de Jacarandá','Tamanco de Obra','Plataforma Setentista','Tamanco Dentado'],avental:['Avental de Brim','Avental de Churrasco','Avental Azulejado','Avental de Lona'],oculos:['Óculos de Leitura','Óculos de Correntinha','Lupa de Bula','Óculos Remendado'],meia:['Meia Listrada','Meia de Lã','Meia sem Par','Meia Três-Quartos']};
export const SUFIXO=['da Feira','do Ferro-Velho','da Vizinha','de Domingo','do Puxadinho','da Laje','de Família'];
export const AFIXOS={
  dano:{n:v=>`+${v} de dano`,v:l=>2+l*.9,s:['arma','oculos']}, vida:{n:v=>`+${v} de vida`,v:l=>9+l*4,s:['avental','meia','oculos']},
  casca:{n:v=>`+${v} de casca (reduz dano)`,v:l=>1+l*.5,s:['avental','meia']}, crit:{n:v=>`+${v}% de chance de crítico`,v:l=>4+l*.8,s:['arma','oculos']},
  vel:{n:v=>`+${v}% de velocidade`,v:l=>5+l*.6,s:['meia']}, roubo:{n:v=>`Cura ${v} por acerto`,v:l=>1+l*.25,s:['arma']}, pac:{n:v=>`+${v}% de paciência por segundo`,v:l=>14+l*2,s:['oculos','avental']}
};
export const LENDAS=[
  {id:'virado',s:'arma',n:'Chinelo Virado',d:'Crítico causa o triplo do dano. Deixa ele virado e vê o que acontece.'},
  {id:'triplo',s:'arma',n:'O Corretivo da Família Toda',d:'O Corretivo dispara três tamancos.'},
  {id:'eletrica',s:'meia',n:'Meia no Carpete',d:'A esquiva solta um choque em volta.'},
  {id:'eco',s:'oculos',n:'Óculos de Quem Avisou',d:'“Já falei!” também tira metade da vida que falta dos inimigos comuns.'}];
export const HAB=[
  {id:'corretivo',t:'1',n:'O Corretivo',d:'Dispara o tamanco e explode onde bater.',custo:18,cd:.9},
  {id:'rodopio',t:'2',n:'Rodopio de Avental',d:'Gira e acerta tudo em volta, sem parar de andar.',custo:26,cd:5},
  {id:'falei',t:'3',n:'Já Falei!',d:'Atordoa todo mundo em volta por 2 segundos.',custo:32,cd:10}];
export const TIPOS={
  rato:{n:'Rato da Fiação',vida:30,dano:9,vel:4.3,alc:1.45,cd:1.1,xp:10,raio:.45,ver:11},
  geladeira:{n:'Geladeira Possuída',vida:84,dano:15,vel:1.9,alc:8.5,cd:2.4,xp:22,raio:.65,ver:13},
  ratao:{n:'Rato Gato-Net',vida:380,dano:16,vel:4.6,alc:1.9,cd:1,xp:75,raio:.7,ver:12,elite:1},
  duplex:{n:'Geladeira Duplex',vida:430,dano:18,vel:2.1,alc:9,cd:1.9,xp:75,raio:.9,ver:13,elite:1},
  galo:{n:'Galo de Concreto',vida:4200,dano:30,vel:3.2,alc:3.6,cd:1.5,xp:300,raio:1.5,ver:40,chefe:1}
};
/* [tipo, coluna, linha] no desenho do mapa */
export const ONDAS=[
  ['rato',10,14.7],['rato',10.6,15.3],['rato',11.2,14.4],['rato',12.6,15.2],['geladeira',13.3,14.6],
  ['rato',12.4,12.5],['rato',13,12.1],['rato',13.2,10.5],['rato',15.8,10.6],['geladeira',16,9],['ratao',14.8,9.4,'fus'],['rato',13.8,9.2],
  ['rato',10.4,9.6],['rato',9.6,10.2],['geladeira',8.3,9.8],['rato',5.2,9.8],['rato',5.6,10.6],['rato',5.6,7.8],['rato',6.2,7.2],
  ['geladeira',4.4,5],['geladeira',7,4.2],['duplex',5.6,3.8,'fus'],['rato',5,5.4],['rato',6.6,5.6],
  ['rato',16,15.1],['rato',16.8,14.5],['geladeira',17.6,15.1],['rato',19.4,14.4],['rato',21,14.4],['rato',21.4,16.6],['geladeira',23.4,14.6],['ratao',22.4,15.6,'fus'],['rato',23.6,16.4],['geladeira',20.6,16.8],
  ['rato',20.4,12.4],['rato',21,11.6],['rato',21.8,10.8],['geladeira',21.8,10],['rato',19,9.6],['rato',18.4,10.2]];
