# Angelo Sachet — Portfolio

One-page portfolio. Hand-built HTML, CSS, JS. No build step, no dependencies.

## Deploy no GitHub Pages

1. Crie um repositório chamado `<seu-usuario>.github.io` (ex.: `angelosachet.github.io`).
2. Faça upload destes arquivos para a raiz do repositório:
   - `index.html`
   - `portfolio-v2.css`
   - `portfolio-v2.js`
   - `portfolio-v2-icons.js`
3. Em **Settings → Pages**, selecione branch `main` e pasta `/ (root)`. Salve.
4. Acesse `https://<seu-usuario>.github.io` em ~1 minuto.

### Deploy por linha de comando

```bash
git add .
git commit -m "portfolio"
git push origin main
```

## Estrutura

- `index.html` — markup
- `portfolio-v2.css` — estilos (tokens no topo, um bloco por seção)
- `portfolio-v2.js` — orb de rotas, terminal, i18n PT/EN, tema, GitHub, fluxos
- `portfolio-v2-icons.js` — ícones das marcas (`PF_ICONS`)

## Como funciona

**O orb é o elemento assinatura.** A esfera não é decoração: suas rotas são caminhos
reais de requisição dos sistemas do Angelo. A cada ~6 s uma requisição percorre uma
rota, acende cada chip na ordem, chega ao hub e imprime o trajeto embaixo da esfera.
Malha de fundo e rotas são camadas separadas — a malha liga vizinhos próximos, a rota
pode atravessar a esfera.

**Um único momento de carregamento.** As três linhas do título sobem por máscaras, a
esfera se monta a partir do hub e a primeira requisição parte em ~1,9 s. Depois disso
nada se move sozinho além do LED de status, do cursor do terminal e do ticker.

**Tema e idioma.** Tudo em custom properties; a primeira visita segue
`prefers-color-scheme` e `navigator.language`, e a escolha explícita persiste. O
terminal é escuro nos dois temas, por design.

**Dados honestos.** Os contadores e a faixa de repositórios vêm da API do GitHub, com
cache de 6 h; sem rede, caem para números estáticos e a faixa não aparece. O uptime é
calculado a partir de `UPTIME_T0`, com precisão de dias.

## Customização rápida

| O quê | Onde |
| --- | --- |
| Email | `sachetangelo@gmail.com` em `index.html` e `portfolio-v2.js` |
| Usuário do GitHub | `angelosachet` em `index.html` e `portfolio-v2.js` |
| Cor de destaque | `--accent` em `:root` e `html[data-theme="light"]` (`portfolio-v2.css`) |
| Textos (PT e EN) | objeto `I18N` (`portfolio-v2.js`) — as duas chaves devem existir |
| Chips e rotas do orb | `ORB_CHIPS` e `ROUTES` (`portfolio-v2.js`) |
| Stack | objeto `STACK` |
| Experiência | array `ROLES` |
| Ticker | objeto `TICKER` |
| Início do uptime | `UPTIME_T0` |

Para desligar o pulso de requisições sem tocar no resto, use `ROUTES_ON = false`.

## Acessibilidade

Contraste AA em todas as superfícies nos dois temas, foco visível em todos os
controles, skip link, `prefers-reduced-motion` respeitado (o orb fica estático com o
diagrama de rotas visível), sem scroll horizontal a partir de 390 px e folha de estilo
para impressão.

---

Built in Brazil · 2026
