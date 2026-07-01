# Angelo Sachet — Portfolio

One-page portfolio. Hand-built HTML, CSS, JS.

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
git init
git add .
git commit -m "portfolio v1"
git branch -M main
git remote add origin git@github.com:<seu-usuario>/<seu-usuario>.github.io.git
git push -u origin main
```

## Estrutura

- `index.html` — markup (v2)
- `portfolio-v2.css` — estilos
- `portfolio-v2.js` — orb 3D, terminal, i18n PT/EN, theme, GitHub live stats
- `portfolio-v2-icons.js` — ícones das marcas

## Customização rápida

- **Email**: busque por `sachetangelo@gmail.com` em `index.html`.
- **GitHub**: busque por `angelosachet` em `index.html`.
- **Cor de destaque**: `--accent` no `:root` (`portfolio-v2.css`).
- **Textos**: objeto `I18N` em `portfolio-v2.js`.
- **Stack**: objeto `STACK` em `portfolio-v2.js`.
- **Experiência**: array `ROLES` em `portfolio-v2.js`.

---

Built in Brazil · 2026
