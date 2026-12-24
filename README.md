# Jagerlaramais: A Várzea do Fim

RPG de ação no navegador, estrelado por Dona Chinela. Criado por Matheus, Vilker e Vinicius.

## ▶ [Jogar agora](https://metalz1.github.io/jagerlaramais-varzea/)

Funciona no computador e no celular, sem instalar nada. O progresso fica salvo no aparelho.

> Aviso: este repositório contém a história inteira, inclusive a virada.

## Como mudar o jogo

**Com o Claude:** conecte este repositório e peça em português. Exemplo: *"Troque a fala do Catarino quando a vó volta com os fusíveis e abra um pull request."* As regras do projeto estão no [CLAUDE.md](CLAUDE.md), e o Claude lê sozinho.

**Na mão:** precisa do [Node.js](https://nodejs.org) 22 ou mais novo.

```bash
npm install
npm run montar
```

Depois abra `site/index.html` no navegador.

| Quero mudar | Arquivo |
|---|---|
| Falas, missões, itens, inimigos e números | `src/conteudo.js` |
| Falas e finais das três runs | `src/historia.js` |
| Chefes e missões das runs 2 e 3 | `src/runs.js` |
| Chance de cair equipamento (`QUEDA`) e raridades (`RAR`) | `src/conteudo.js` |
| Mapa do bairro e objetos | `src/mundo.js` |
| Aparência dos personagens | `src/modelos.js` |
| Regras, combate, controles e câmera | `src/jogo.js` |
| Botões, janelas e cores da tela | `src/pagina.html` |
| Música e efeitos | `src/som.js` |

## Como trabalhamos

1. Cada mudança nasce num ramo próprio, a partir do `main` atualizado.
2. Ela entra por pull request. Um robô joga as três runs para ver se o jogo ainda chega ao fim.
3. Ao entrar no `main`, o link de jogar atualiza em alguns minutos.

## Licenças de terceiros

Three.js (MIT). Fontes Alfa Slab One, Bitter e Staatliches (SIL Open Font License). Os textos estão dentro de `src/pagina.html`.
