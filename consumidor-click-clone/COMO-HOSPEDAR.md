# Como hospedar esta cópia e onde

Guia prático para publicar a cópia completa em **C:\Users\pc\Documents\consumidor-click-clone**.
O projeto é **100% estático** (SPA React já compilada): não há build, nem variáveis de ambiente obrigatórias.
Os dados de produtos/coleções continuam vindo da API Supabase **ao vivo**, então a hospedagem só precisa servir arquivos.

---

## 1) Onde hospedar (recomendações)

| Onde | Quando usar | Custo |
|---|---|---|
| **Vercel** (recomendado) | Quer URL rápida em `*.vercel.app`, já tem `vercel.json` pronto aqui | Grátis |
| Netlify / Cloudflare Pages | Alternativa equivalente, também com fallback de SPA pronto (`_redirects`) | Grátis |
| GitHub Pages | Só se quiser publicar direto do GitHub sem painel de deploy | Grátis |
| VPS com nginx | Se já tem servidor próprio e quer domínio próprio | conforme servidor |
| Local (já em uso) | Só para conferir, sem publicar | — |

> ⚠️ Esta é uma **cópia fiel com a identidade Magalu original**. Antes de publicar publicamente,
> avalie o uso: é adequado como referência/estudo privado. O bundle original também contém
> chamadas de checkout/PIX de terceiros — **não use para pagamentos reais**.

---

## 2) Vercel (caminho mais curto)

Já deixei o arquivo `vercel.json` nesta pasta, com:

- `outputDirectory`: `site`
- rewrite `/(.*)` → `/index.html` (para as rotas `/quiz/`, `/dados`, etc. funcionarem)

### Pelo painel
1. Crie um repositório no GitHub e envie **o conteúdo desta pasta** (não só `site/`) para ele.
2. https://vercel.com/new → **Add New → Project** → importe esse repositório.
3. Configuração do projeto:
   - **Framework Preset:** Other
   - **Root Directory:** a raiz do repositório (onde está `vercel.json`)
   - **Build Command:** *(vazio)*
   - **Output Directory:** `site` (o `vercel.json` já define; confira)
4. Clique em **Deploy**.
5. URL final: `https://<nome-do-projeto>.vercel.app/quiz/`

### Pelo CLI
```powershell
npm i -g vercel
cd "C:\Users\pc\Documents\consumidor-click-clone"
vercel          # primeira vez: login e vinculação do projeto
vercel --prod   # publica
```

---

## 3) Netlify / Cloudflare Pages

1. Arraste a pasta `site` para https://app.netlify.com/drop, ou configure o repositório com:
   - **Publish directory:** `site`
   - **Build command:** *(vazio)*
2. O arquivo `site/_redirects` já está incluído:
   ```
   /*  /index.html  200
   ```
   Isso garante que `/quiz/` e `/dados` abram o SPA em vez de 404.
3. URL final: `https://<nome>.netlify.app/quiz/`

No Cloudflare Pages é o mesmo: **Build output directory = `site`** e o `_redirects` é respeitado.

---

## 4) GitHub Pages

1. Copie **o conteúdo de `site/`** para a raiz de um repositório (ou branch `gh-pages`).
2. O arquivo `site/404.html` (cópia do `index.html`) já está incluído: o GitHub Pages o usa como fallback de SPA.
3. No repositório: **Settings → Pages → Deploy from a branch → gh-pages / root**.
4. URL final: `https://<usuario>.github.io/<repo>/quiz/`

> Limitação: o GitHub Pages não faz rewrites reais; links profundos dependem do `404.html`.

---

## 5) VPS com nginx (domínio próprio)

```bash
sudo apt install nginx
sudo mkdir -p /var/www/consumidor-clone
# copie o CONTEÚDO de site/ para /var/www/consumidor-clone
sudo nano /etc/nginx/sites-available/consumidor-clone
```

```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /var/www/consumidor-clone;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/consumidor-clone /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
# HTTPS (recomendado):
sudo certbot --nginx -d seu-dominio.com
```

---

## 6) Local (sem publicar)

```powershell
node "C:\Users\pc\Documents\consumidor-click-clone\server.js"
```

Abra http://127.0.0.1:3400/quiz/ — é o que está rodando agora.

---

## 7) Checklist antes de publicar

- [ ] Testar `https://<domínio>/quiz/` e a loja em `/`
- [ ] Confirmar fallback de SPA (rota `/dados` abre sem 404)
- [ ] Verificar se imagens em `/assets/` e `/images/` carregam (devem ser locais)
- [ ] Confirmar que a API Supabase responde (loja com produtos)
- [ ] Decidir se o uso público da marca original é adequado (ver aviso no topo)
