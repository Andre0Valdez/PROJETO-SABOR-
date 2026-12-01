# Saborê — Guia Gastronômico Inclusivo

Projeto A3 · Usabilidade e Desenvolvimento Web e Mobile
Redesenho inclusivo do fluxo **“encontrar um restaurante adequado e decidir onde comer”**.

> Descubra sabores que combinam com você.

## Como abrir

Não precisa instalar nada.

- **No computador:** baixe o repositório e dê dois cliques em `v1/index.html`.
- **Online:** ative o GitHub Pages (Settings → Pages → branch `main`, pasta `/root`) e abra `https://<usuario>.github.io/sabore/`.

## Estrutura

```
sabore/
├── index.html        abre o app direto (v1/index.html)
├── v1/               protótipo V1 (congelado após o LAB, tag v1.0)
│   ├── index.html    casca do app
│   ├── css/          tokens (design system), base, componentes, telas
│   ├── js/
│   │   ├── data.js        restaurantes simulados + busca/filtros/ordenação
│   │   ├── state.js       favoritos, filtros, preferências
│   │   ├── components.js  card, estrelas, preço, ícones, topo
│   │   ├── router.js      troca de telas pelo #endereço (lista das 20 telas)
│   │   └── screens/       1 arquivo por tela (09-restaurante.js reúne as telas 9 a 12)
│   └── assets/img/
├── v2/               cópia da V1 com as correções do LAB
└── docs/             diagnóstico, heurísticas, acessibilidade, LAB, achados, V1→V2, leituras
```

## Fluxo principal (tarefa do LAB)

Página inicial (4) → Pesquisa (6) → Resultados (8) → Filtros (7) → Detalhes (9) → Cardápio (11) / Avaliações (12) / Acessibilidade (10) → Confirmação (17) → Como chegar (14)

**Cenário:** “Você está procurando um restaurante japonês para jantar hoje. Encontre uma opção com boa avaliação, preço acessível e que seja próxima de você.”

## Como criar uma tela

1. Copie `v1/js/screens/_modelo.js` para `NN-nome.js`.
2. Ajuste `rota`, `numero`, `titulo` e `aba` (lista em `router.js`).
3. Adicione o `<script>` no `v1/index.html`.
4. Passe pelo checklist de acessibilidade abaixo.
5. Commit: `feat(busca): tela 06 com histórico de buscas`.

Rotas que ainda não têm tela mostram “Em construção”, então o app inteiro navega desde o início.

## As 20 telas

| # | Tela | Rota |
| --- | --- | --- |
| 1 | Abertura | `#/splash` |
| 2 | Login e cadastro | `#/login` |
| 3 | Localização | `#/localizacao` |
| 4 | Página inicial | `#/home` |
| 5 | Categorias | `#/categorias` |
| 6 | Pesquisa | `#/busca` |
| 7 | Filtros | `#/filtros` |
| 8 | Resultados (com ordenação) | `#/resultados` |
| 9 | Detalhes do restaurante | `#/restaurante/1` |
| 10 | Acessibilidade | `#/restaurante/1/acessibilidade` |
| 11 | Cardápio | `#/restaurante/1/cardapio` |
| 12 | Avaliações | `#/restaurante/1/avaliacoes` |
| 13 | Mapa | `#/mapa` |
| 14 | Como chegar | `#/restaurante/1/rota` |
| 15 | Favoritos | `#/favoritos` |
| 16 | Comparar restaurantes | `#/comparar` |
| 17 | Confirmação | `#/restaurante/1/escolha` |
| 18 | Avaliação pós-visita | `#/restaurante/1/feedback` |
| 19 | Perfil | `#/perfil` |
| 20 | Configurações | `#/configuracoes` |

Entre um participante e outro do LAB: Configurações → **Limpar todos os dados**. No login, use só dados de teste (ex.: teste@email.com); a senha nunca é salva.

## Checklist de acessibilidade (WCAG 2.1 AA)

- [ ] Texto ≥ 16 px (legendas ≥ 13 px) e contraste ≥ 4,5:1 — use só as cores de `tokens.css`
- [ ] Toque ≥ 44 × 44 px
- [ ] Foco visível e uso completo pelo teclado
- [ ] Ícones sozinhos com `aria-label`
- [ ] Estado selecionado não depende só da cor
- [ ] Imagens com `alt`; estrelas também em número
- [ ] Funciona em 360 px e com zoom de 200%

## Equipe

| Integrante | Área | Nome |
| --- | --- | --- |
| 1 | Pesquisa | |
| 2 | Usabilidade | |
| 3 | Acessibilidade | |
| 4 | Protótipo | |
| 5 | Testes e documentação | |

## Uso de IA generativa

Declaração exigida pela A3: a estrutura do projeto e o código inicial das 20 telas foram gerados com apoio do Claude (Anthropic) e revisados pelo grupo. Observação, testes, gravações, decisões de design e a defesa são do grupo.

## Entregas

| Data | Marco |
| --- | --- |
| 26/11/2026 | Checkpoint 3 — LAB, gravações, achados, V2 |
| 10/12/2026 | Entrega final — protótipo, GitHub, relatório, vídeo ≤ 10 min |
