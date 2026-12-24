# Jagerlaramais: A Várzea do Fim

RPG de ação no navegador (Three.js), com câmera de cima no estilo Diablo. Três pessoas mexem aqui, cada uma pelo seu Claude: Matheus, Vilker e Vinicius. Responda em português do Brasil.

Este jogo é separado do jogo de cartas e tabuleiro `vilkers/jagerlaramais`. As regras de lá não valem aqui.

## Comandos
- `npm install` e `npm run montar`: gera `site/index.html`, o jogo inteiro num arquivo só
- `node testes/partidas.cjs`: robô joga as três runs até o fim, duas vezes cada (use sempre). `node testes/partidas.cjs 2 7` joga só a run 2, com a semente 7
- `node testes/runs.cjs`: passagem entre runs, troca de personagem, finais e lugares alcançáveis (use ao mexer em missão, mapa ou save)
- `node testes/comandos.cjs`: mouse, teclado e toque (use ao mexer em controles ou telas)
- `node testes/celular.cjs`: celular em pé e deitado, salvamento (use ao mexer em telas, toque ou save)
- `node testes/capitulo.cjs`: cair e salvar em cada etapa da missão (use ao mexer em missão, chefe ou save)
- Os testes leem `site/index.html`: rode `npm run montar` antes. Se faltar navegador: `npx playwright install chromium`

## Onde fica cada coisa
- `src/conteudo.js`: todo texto e todo número ajustável. Mudança de fala, item ou equilíbrio começa e geralmente termina aqui
  - `ONDAS`: inimigos por etapa da missão; `QUEDA` e `RAR`: chance de equipamento; `GARRAFAS`, `RADIOS`, `POCAS`: lugares no mapa, em [coluna, linha]. Se mudar o desenho do mapa, confira todos eles
- `src/historia.js`: falas, finais e lugares da parte final da run 1 e das runs 2 e 3
- `src/campanha.js`: em que run o jogador está, quais deuses já foram embora e o equipamento guardado (`varzea-campanha`). Trocar de run grava isso e recarrega a página
- `src/runs.js`: o que acontece em cada etapa depois de Matheus: chefes, corrida das antenas, travas, chinelos virados
- `src/mundo.js`: o mapa é um desenho em letras (`MAPA`), cada letra vale 4×4 metros; objetos e caminhos
- `src/modelos.js` e `src/kit.js`: personagens e peças 3D feitos por código
- `src/jogo.js`: estado de quem está em cena (`J`; quem está no banco fica em `fichas`), regras, inimigos, chefe, câmera, controles e salvamento
- `src/pagina.html`: telas e estilo. `src/som.js`: som gerado por código
- `window.__j`: porta usada pelos testes. Não remova

## Etapas da missão (`etapa` em `src/jogo.js`)
Os números não se repetem entre as runs.
- **Run 1, Dona Chinela:** 0 falar com Catarino · 1 três fusíveis · 2 quadro de luz · 3 alto-falantes · 4 Carro do Ovo · 5 chave do portão · 6 Galo · 7 Matheus · 8 Geladeira Mãe · 9 Vilker · 10 perseguir Vinicius · 11 falar com Vinicius · 12 escolher o deus
- **Run 2, Catarino:** 20 bilhete · 21 três vizinhos · 22 maçarico · 23 solda do portão · 24 luta contra Dona Chinela · 25 ela senta · 26 escolher o deus
- **Run 3, P.O.M.B.O. e depois os três:** 30 npc_02 · 31 três antenas · 32 portal · 33 Dona Chinela entra · 34 Catarino entra · 35 três travas · 36 último deus · 37 decisão final

Para ver uma run sem jogar as outras: na capa, "Para o time: pular para uma run".

## Equipamento
Três peças: arma, armadura e bota. Só mudam atributos, nunca a aparência. Bicho comum larga pouco, e a chance sobe um pouco a cada um que não larga; os grandes sempre largam. Arma só serve em quem é dono dela; armadura e bota servem em todos.

## Como trabalhar
- Antes de começar: `git fetch` e ramo novo a partir de `origin/main`. Não envie direto ao `main`, a não ser que a pessoa peça
- Entregue por pull request pequeno, sobre um assunto só, explicando em português simples o que muda para quem joga
- O código é compacto, com linhas longas. Não reformate arquivos: isso gera conflito para os outros dois
- Não envie `site/`, `node_modules/` nem `fotos/`
- O jogo precisa continuar abrindo offline, num arquivo só, no computador e no celular. Nada de CDN
- Se mudar o que é salvo (`salva`/`continua` em `src/jogo.js`), saves antigos devem continuar abrindo, ou troque a `CHAVE`
- O repositório é público: nunca coloque senhas, chaves ou dados pessoais

## História
**Decidido pelo time**
- Os três criadores conversam sobre o jogo, o mundo aparece, e eles caem dentro dele como cometas
- São tratados como deuses, mas perderam os poderes. Fingem ter brigado pelo final da história
- Dona Chinela escolhe qual deus seguir
- A virada: é um plano dos três. Eles precisam dos 3 itens para destruir o mundo e voltar para casa
- São três runs (proposta do Matheus, falta o aval do Vilker e do Vinicius): Dona Chinela; Catarino, com ela lembrando de tudo e sabotando o caminho; e P.O.M.B.O., chamado do exílio pelos dois, com troca entre os três
- O deus escolhido numa run fica travado nas seguintes

**Está no protótipo, mas foi sugestão do Claude: ainda pode mudar**
- "Odete", nome gravado no tamanco, é a pergunta que move Dona Chinela
- Ela corrige quem a chama de "Vovó"
- Matheus é o primeiro deus encontrado; o primeiro item é O Primeiro Prego
- A voz de Matheus nos alto-falantes, o Carro do Ovo e Neide da Feira
- Neide jura que Dona Chinela já passou por ali: pista de que a história já foi jogada antes
- Cada item leva um deus para casa e reinicia o jogo (na premissa original, um deus precisava dos três itens)
- Os itens: O Primeiro Prego, A Última Fita Isolante e O Controle Sem Pilha
- A Geladeira Mãe, a fuga do Vinicius e a personalidade de cada deus
- A Dona Chinela inimiga usa o equipamento que o jogador juntou na run 1, e não morre: senta
- P.O.M.B.O. foi cortado na abertura; o lugar dos cortados, o npc_02 e as antenas
- Cada deus que sai apaga um pedaço do bairro e passa a dar palpite de fora
- As três travas, o último deus como chefe e os três finais
- O segundo deus aparece como uma luz verde e uma voz que diz ter uma foto de Odete. É o Vilker

**Tom:** humor que sai naturalmente dos personagens, sem forçar piada. O time gostou desse tom: preserve. Não mude o rumo da história sem a pessoa pedir.

## O que ainda não existe
Rosto próprio para os três deuses (hoje são bonecos coloridos), a resposta sobre quem é Odete, novas regiões, skins e vozes.
