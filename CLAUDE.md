# Jagerlaramais: A Várzea do Fim

RPG de ação no navegador (Three.js), com câmera de cima no estilo Diablo. Três pessoas mexem aqui, cada uma pelo seu Claude: Matheus, Vilker e Vinicius. Responda em português do Brasil.

Este jogo é separado do jogo de cartas e tabuleiro `vilkers/jagerlaramais`. As regras de lá não valem aqui.

## Comandos
- `npm install` e `npm run montar`: gera `site/index.html`, o jogo inteiro num arquivo só
- `node testes/partidas.cjs`: robô joga quatro partidas até o fim (use sempre)
- `node testes/comandos.cjs`: mouse, teclado e toque (use ao mexer em controles ou telas)
- `node testes/celular.cjs`: celular em pé e deitado, salvamento (use ao mexer em telas, toque ou save)
- `node testes/capitulo.cjs`: cair e salvar em cada etapa da missão (use ao mexer em missão, chefe ou save)
- Os testes leem `site/index.html`: rode `npm run montar` antes. Se faltar navegador: `npx playwright install chromium`

## Onde fica cada coisa
- `src/conteudo.js`: todo texto e todo número ajustável. Mudança de fala, item ou equilíbrio começa e geralmente termina aqui
  - `ONDAS`: inimigos por etapa da missão; `QUEDA` e `RAR`: chance de equipamento; `GARRAFAS`, `RADIOS`, `POCAS`: lugares no mapa, em [coluna, linha]. Se mudar o desenho do mapa, confira todos eles
- `src/mundo.js`: o mapa é um desenho em letras (`MAPA`), cada letra vale 4×4 metros; objetos e caminhos
- `src/modelos.js` e `src/kit.js`: personagens e peças 3D feitos por código
- `src/jogo.js`: estado do jogador (`J`), regras, inimigos, chefe, câmera, controles e salvamento
- `src/pagina.html`: telas e estilo. `src/som.js`: som gerado por código
- `window.__j`: porta usada pelos testes. Não remova

## Etapas da missão (`etapa` em `src/jogo.js`)
0 falar com Catarino · 1 três fusíveis · 2 quadro de luz · 3 alto-falantes · 4 Carro do Ovo · 5 levar a chave ao portão · 6 Galo · 7 falar com Matheus e escolher · 8 fim do capítulo

## Equipamento
Três peças: arma, armadura e bota. Só mudam atributos, nunca a aparência. Bicho comum larga pouco, e a chance sobe um pouco a cada um que não larga; os grandes sempre largam.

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
- Dona Chinela escolhe qual deus seguir e entrega os itens lendários
- A virada: é um plano dos três. Eles precisam dos 3 itens para destruir o mundo e voltar para casa

**Está no protótipo, mas foi sugestão do Claude: ainda pode mudar**
- "Odete", nome gravado no tamanco, é a pergunta que move Dona Chinela
- Ela corrige quem a chama de "Vovó"
- Matheus é o primeiro deus encontrado; o primeiro item é O Primeiro Prego
- A voz de Matheus nos alto-falantes, o Carro do Ovo e Neide da Feira
- Neide jura que Dona Chinela já passou por ali: pista de que a história já foi jogada antes
- O segundo deus aparece como uma luz verde e uma voz que diz ter uma foto de Odete. Pela cor, seria o Vilker, mas o jogo não diz o nome

**Tom:** humor que sai naturalmente dos personagens, sem forçar piada. O time gostou desse tom: preserve. Não mude o rumo da história sem a pessoa pedir.

## O que ainda não existe
Vilker e Vinicius como personagens, os outros dois itens lendários, novas regiões, skins e vozes.
