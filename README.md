# Angelo Tech — site

Site estático no GitHub Pages. HTML, CSS e JS à mão, sem build e sem dependências.

| Página | Para quem | Arquivos |
| --- | --- | --- |
| `index.html` → `angelosachet.github.io/` | quem compra serviço (donos de pequenas e médias empresas) | `assets/site.css`, `assets/site.js` |
| `dev.html` → `angelosachet.github.io/dev.html` | devs e recrutadores (portfólio técnico, linkado no rodapé da página principal) | `portfolio-v2.css`, `portfolio-v2.js`, `portfolio-v2-icons.js` |

## Deploy

Em **Settings → Pages**, branch `main`, pasta `/ (root)`. Cada push na `main` publica em ~1 minuto.

## Página de serviços (`index.html`)

Uma página, um objetivo: abrir uma conversa no WhatsApp. Ordem das seções: hero →
problemas (dor → solução) → projetos → região atendida → como funciona → sobre → FAQ →
fechamento. O botão flutuante "Fale comigo" some enquanto o botão do hero ou o do
fechamento estão na tela, para nunca haver dois iguais lado a lado.

### O que trocar e onde

| O quê | Onde |
| --- | --- |
| Número do WhatsApp | substitua `5548984549312` em `index.html` (links `wa.me`) e `98454-9312` no rodapé, no JSON-LD (`+55-48-98454-9312`) e em `assets/site.css` (bloco de impressão) |
| Mensagem pré-escrita de cada botão | parâmetro `?text=` do link, codificado com `encodeURIComponent` |
| Print real de um projeto | troque o conteúdo do `<figure class="shot">` por `<img src="assets/projetos/NOME.webp" ...>` e apague o selo `Ilustração` (instruções no comentário acima da seção) |
| Resultado de um projeto | descomente a linha `Resultado` do projeto e escreva o número real |
| Clientes e depoimentos | modelo comentado acima da seção "Onde eu atendo"; só com autorização e texto real |
| Foto | troque o `.avatar` (monograma "AS") por `<img class="avatar" ...>` (comentário na seção Sobre) |
| Cores e fontes | tokens no topo de `assets/site.css`: verde = solução e ação, terracota = dor; `--display` nos títulos, `--sans` no texto |

### Decisões

- Tema claro único. Títulos em Bricolage Grotesque, texto em Geist.
- Sem stack, terminal, uptime ou termos técnicos na página de serviços: isso ficou no `dev.html`.
- Funciona sem JS: os links do WhatsApp estão completos no HTML; o JS só esconde o botão flutuante e atualiza o ano.
- Acessibilidade: contraste ≥ 5:1 em todo texto, alvos de toque ≥ 44px, foco visível, skip link e `prefers-reduced-motion` respeitado.

## Portfólio técnico (`dev.html`)

Orb de rotas, terminal, i18n PT/EN, tema claro/escuro e números da API do GitHub. Textos
no objeto `I18N` de `portfolio-v2.js`; e-mail e usuário do GitHub em `dev.html` e
`portfolio-v2.js`.

---

Feito em Urussanga/SC.
