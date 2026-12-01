# Cópia completa — consumidor.click/quiz

Cópia local fiel do site (identidade Magalu original), capturada com REA em 27/11/2026.

## Como hospedar
Guia completo com Vercel, Netlify/Cloudflare, GitHub Pages, nginx e checklist:
**[COMO-HOSPEDAR.md](./COMO-HOSPEDAR.md)**

Config pronta incluída: `vercel.json`, `netlify.toml`, `site/_redirects` e `site/404.html`.

## Como abrir
Servidor já rodando na porta **3400**:

- Quiz: http://127.0.0.1:3400/quiz/
- Loja: http://127.0.0.1:3400/
- Dados: http://127.0.0.1:3400/dados

Para iniciar novamente:

```
node C:\Users\pc\Documents\consumidor-click-clone\server.js
```

## O que está incluído
- `site/index.html` — HTML capturado pelo REA (mesmo SPA para todas as rotas).
- `site/assets/` — bundle JS/CSS originais + todas as imagens referenciadas (28 arquivos, ~2,4 MB).
- `site/images/` — banners.
- `rea-capture.json` — Evidence bruta do REA com 330 eventos de rede e 47 corpos capturados.
- `manifest.json`, `urls.txt`, `asset-list.txt` — inventário do que foi capturado/baixado.
- `build.js`, `server.js` — scripts de reconstrução e serving local.

## Observações
- O site é uma SPA React/Vite: todas as rotas são servidas pelo mesmo `index.html` (fallback no `server.js`).
- Os dados de produtos/coleções vêm da API Supabase **ao vivo** (a cópia não altera nem hospeda esse backend). Por isso é necessária conexão com a internet para ver a loja completa; as telas do quiz e todos os arquivos visuais são locais.
- O pixel do Facebook e outros scripts externos também permanecem com as URLs originais.
- Cópia apenas local — nada foi publicado.
