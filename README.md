# Barbearia 14 de Julho — site institucional

Site one-page da **Barbearia 14 de Julho** (Parque Potira, Caucaia - CE): dark mode premium em preto e amarelo neon, com cena 3D no topo, animações ao rolar e foco em agendamento (Agendin e WhatsApp).

**Stack:** React 19, TypeScript, Vite 8, Tailwind CSS 4, Motion (Framer Motion), React Three Fiber (three.js), Lenis, sharp.
O site é **100% estático**: não tem back-end nem banco de dados. Funciona em qualquer hospedagem compartilhada.

---

## 1. Rodar no seu computador

Pré-requisito: **Node.js 20 ou mais novo** (`node -v` para conferir).

Abra o **Git Bash** na pasta do projeto e rode:

```bash
npm install        # só na primeira vez (instala as dependências)
npm run dev        # abre em http://localhost:5173
```

Outros comandos:

| Comando           | O que faz                                                                 |
| ----------------- | ------------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento (atualiza sozinho ao salvar/soltar fotos)     |
| `npm run build`   | Gera a versão final otimizada na pasta `dist/` (com HTML pré-renderizado) |
| `npm run preview` | Abre o `dist/` em http://localhost:4173 (igual à produção, com CSP)       |
| `npm run images`  | Reotimiza as fotos manualmente                                            |
| `npm run lint`    | Verifica o código (ESLint)                                                |
| `npm run format`  | Formata o código (Prettier)                                               |

> **Dev × produção:** em `npm run dev` aparecem selos amarelos **CONFIRMAR / EXEMPLO** nos dados que ainda não foram confirmados (diferenciais da estrutura, depoimentos ocultos etc.). No `build` esses itens **não são publicados**.

---

## 2. Onde editar cada coisa

| Quero mudar...                                                         | Arquivo                                                   |
| ---------------------------------------------------------------------- | --------------------------------------------------------- |
| Telefone, horários, endereço, links, textos, slogan, diferenciais, SEO | `src/data/site.ts`                                        |
| Serviços e preços                                                      | `src/data/services.ts`                                    |
| Depoimentos (avaliações do Google)                                     | `src/data/testimonials.ts`                                |
| Legendas/alt das fotos, pares antes/depois, grade do Instagram         | `src/data/gallery.ts`                                     |
| Fotos                                                                  | `public/images/<pasta>/` — veja `public/images/README.md` |
| Cores e fontes                                                         | `src/styles/index.css` (bloco `@theme`)                   |
| Domínio do site (SEO)                                                  | `.env` → `VITE_SITE_URL=` (copie de `.env.example`)       |

**Horário de sábado/domingo:** em `src/data/site.ts`, troque `periods: null` por, por exemplo, `periods: [['08:00', '12:00']]` ou `periods: []` (fechado). O selo "Aberto agora" e a tabela se ajustam sozinhos (fuso de Fortaleza, independente do fuso do visitante).

**Preços:** em `src/data/services.ts`, cada card tem uma lista `items` e cada item tem seu `price` (ex.: `price: 35` → "R$ 35,00"). Use `fromPrice: true` para "a partir de" e `price: null, priceNote: 'A combinar'` para valores sem preço fixo. A seção, a faixa de preço e o catálogo de serviços do SEO (JSON-LD) se atualizam sozinhos.

### Fotos

Solte os arquivos nas pastas de `public/images/` com os nomes do README de lá. O script gera AVIF + WebP em 4 tamanhos, um blur de carregamento e dimensões fixas (sem "pulos" de layout). Enquanto a foto não existe, o site mostra um placeholder elegante.

O **logo** (`public/images/logo/logo.png`) gera automaticamente: favicon, ícone do celular, imagem de compartilhamento (WhatsApp/Facebook) e a face do medalhão 3D. O script também detecta o amarelo exato do logo e ajusta a cor da marca no build.

---

## 3. Estrutura

```
build-tools/          plugins do Vite (SEO/JSON-LD/sitemap, pré-carga de fontes, fotos em tempo real)
scripts/              optimize-images.mjs (sharp) e prerender.mjs (HTML estático)
public/
  .htaccess           Hostinger: SPA, cache, compressão, cabeçalhos de segurança (CSP)
  boot.js             decide se mostra o loader (só na 1ª visita)
  images/             fotos originais por pasta (+ _gen/ gerado automaticamente)
src/
  data/               ★ todos os dados do negócio (edite aqui)
  components/
    layout/           Header, Footer, botões flutuantes, loader, cursor, fundo
    sections/         Hero, Serviços, Infantil, Galeria, Estrutura, Sobre, Talentos, ...
    three/            cena 3D (carregada sob demanda)
    ui/               botões, cards 3D, lightbox, carrossel 3D, antes/depois, contador...
  hooks/              useOpenNow, useReducedMotion, useInView, useScrollSpy...
  utils/              horários, WhatsApp, imagens, rolagem
```

### Decisões técnicas (resumo)

- **HTML pré-renderizado (SSG):** no `npm run build` a página inteira é renderizada em HTML (`src/entry-server.tsx` + `scripts/prerender.mjs`). O conteúdo aparece antes do JavaScript, o que melhora o LCP e o SEO. O React só "hidrata" depois, em pedaços (`startTransition`).
- **Hidratação preguiçosa por seção** (`src/components/layout/Deferred.tsx`): as seções abaixo da dobra já vêm prontas no HTML, mas o JavaScript delas só é baixado quando o visitante rola até perto. Junto com `content-visibility: auto`, o navegador não gasta tempo com o que está longe da tela.
- **3D só no computador e sob demanda:** o three.js (~270 KB gzip) só é baixado em tela de 1024px ou mais **com mouse**, com o topo visível, na **primeira interação** e só se o aparelho tiver GPU de verdade. Celular e tablet ficam sempre com o logo estático. Sem 3D para quem ativa "reduzir movimento" ou "economia de dados".
- **Loader de entrada em CSS puro** (`#boot` no `index.html` + `public/boot.js`): aparece junto com o HTML, dura ~1 s e só na primeira visita. Usa o logo em WebP de 256px (~16 KB).
- **Animações de entrada sem esconder o HTML** (`src/hooks/useRevealPhase.ts`): o HTML pré-renderizado sai visível; quando o JavaScript assume, só o que ainda está abaixo da tela é escondido e anima ao chegar.
- **Efeitos caros só no computador:** variante `fx:` (CSS) e `useDesktopFx()` (JS). No celular: sem desfoque de fundo (`backdrop-filter`), sem parallax ligado à rolagem e sem Lenis (a rolagem nativa já é suave).
- **Motion enxuto:** componentes `m.*` + `LazyMotion` (`src/utils/motionFeatures.ts`). Não use `motion.*` (o modo `strict` acusa erro), senão a biblioteca inteira volta para o JavaScript inicial.
- **Acessibilidade:** `prefers-reduced-motion` desliga loader, deslocamentos, rolagem suave, cursor e 3D. Também: skip link, foco visível e teclado no menu, lightbox, carrossel e slider.
- **SEO local:** título, descrição, Open Graph, Twitter Card, `sitemap.xml`, `robots.txt` e JSON-LD `HairSalon` (endereço, geo, horários, nota 5,0/37, Instagram) são gerados no build a partir de `site.ts`.
  Observação: o Google não exibe estrelas para nota publicada pela própria empresa ("self-serving reviews"). O `aggregateRating` fica no JSON-LD (não atrapalha), mas as estrelas na busca vêm do **Perfil da Empresa no Google**.
- **Privacidade e segurança:** nenhum script de terceiros, nenhum cookie, nenhuma chave no código, CSP rígida (`script-src 'self'`). O build **falha** se aparecer script inline no HTML. Por isso não há aviso de cookies; se um dia entrar Google Analytics ou Meta Pixel, aí é preciso o aviso (LGPD) e ajustar a CSP.

### Desempenho medido (Lighthouse 13, `dist/` servido localmente com gzip)

|                                              | Performance | Acessibilidade | Boas práticas | SEO | LCP       | CLS |
| -------------------------------------------- | ----------- | -------------- | ------------- | --- | --------- | --- |
| Celular (padrão, CPU 4×)                     | 69–83       | 100            | 100           | 100 | 1,1–1,4 s | 0   |
| Celular (CPU 2×, calibrado p/ este notebook) | 73–96       | 100            | 100           | 100 | 1,1–1,2 s | 0   |
| Desktop                                      | 74–83       | 100            | 100           | 100 | 0,4 s     | 0   |

O notebook de desenvolvimento é lento para o Lighthouse (`benchmarkIndex` ≈ 750, quando ~1500 é a referência do teste padrão), então o "Tempo de bloqueio" medido aqui sai inflado e varia muito entre execuções. **A medição que vale é no [PageSpeed Insights](https://pagespeed.web.dev/) depois de publicar.**

---

## 4. Deploy na Hostinger (hospedagem compartilhada) — passo a passo

### 4.1 Gerar os arquivos

```bash
cp .env.example .env              # e ajuste VITE_SITE_URL para o seu domínio
npm run build
```

Tudo que vai para o ar fica na pasta **`dist/`** (inclui o `.htaccess`).

### 4.2 Enviar pelo Gerenciador de Arquivos (mais fácil)

1. Entre no **hPanel** → **Sites** → seu domínio → **Gerenciador de Arquivos**.
2. Abra a pasta **`public_html`**. Apague o `default.php` / `index.php` de boas-vindas, se existir.
3. No seu computador, compacte **o conteúdo** de `dist/` (não a pasta em si) em um `.zip`.
   No Git Bash: `cd dist && zip -r ../site.zip . && cd ..` (ou botão direito → Enviar para → Pasta compactada).
4. No Gerenciador de Arquivos, clique em **Upload**, envie o `site.zip`, clique com o botão direito → **Extract** dentro de `public_html`.
5. Confira se `public_html/index.html` e `public_html/.htaccess` existem. (Ative "mostrar arquivos ocultos" para ver o `.htaccess`.)

### 4.3 Alternativa: FTP (FileZilla)

hPanel → **Arquivos → Contas FTP** → copie host, usuário e senha. No FileZilla, envie o conteúdo de `dist/` para `public_html/`.

### 4.4 HTTPS (SSL)

1. hPanel → **Segurança → SSL** → instale o SSL grátis (Let's Encrypt) para o domínio.
2. Depois que `https://` estiver funcionando, edite `public_html/.htaccess` e **descomente** as linhas do bloco "(1) Forçar HTTPS" e a linha do `Strict-Transport-Security`.
   (Ou use o botão "Forçar HTTPS" do hPanel.)

### 4.5 Depois de publicar

- Teste: menu, botões de WhatsApp, Agendin, Instagram, "Abrir rota" no celular.
- Cadastre o site no **Google Search Console** e envie `https://SEU-DOMINIO/sitemap.xml`.
- Coloque o link do site no **Perfil da Empresa no Google** e na bio do Instagram.
- Teste o compartilhamento no WhatsApp (a imagem vem de `/images/_gen/og-image.jpg`).

### 4.6 Atualizar o site depois

Edite os arquivos → `npm run build` → envie de novo o conteúdo de `dist/` (pode sobrescrever tudo).
As fotos e arquivos têm "hash" no nome, então o navegador nunca mostra versão velha.

### 4.7 Opção com Node.js (planos Business/Cloud ou VPS)

Não é necessário (o site é estático), mas se preferir servir via Node:

```bash
npm run build
npx serve dist -s -l 3000      # ou configure o app Node do hPanel apontando para a pasta dist
```

Na hospedagem compartilhada comum, use o método 4.2: é mais simples e mais rápido.

---

## 5. Checklist antes de publicar

**Confirmar com o George**

- [ ] Horário de sábado e domingo (`site.ts` → `hours`)
- [x] Lista de serviços e preços (`services.ts`) — conforme tabela da barbearia, 21/11/2026
- [ ] Diferenciais reais da estrutura: Wi-Fi, TV, estacionamento, cafezinho, música (`site.ts` → `structureFeatures`, mude `confirmed: true`)
- [ ] Etapas reais da barboterapia e produtos/marcas vendidos (`site.ts` → `ritual`)
- [ ] História da barbearia (ano de abertura etc.) (`site.ts` → `about`)
- [ ] Domínio definitivo (`.env` → `VITE_SITE_URL`)
- [ ] Link exato do Perfil da Empresa no Google para "Ver avaliações" (`site.ts` → `maps.reviewsUrl`)
- [ ] Link curto "Pedir avaliações" do Perfil da Empresa (ex.: `https://g.page/r/XXXX/review`) para o botão "Avaliar no Google" abrir direto nas estrelas (`site.ts` → `maps.writeReviewUrl`)
- [ ] Analytics / Meta Pixel? (se sim, exige aviso de cookies e ajuste da CSP no `.htaccess`)

**LGPD / imagem**

- [ ] Autorização por escrito dos **pais/responsáveis** para cada foto de criança (ECA + LGPD)
- [ ] Autorização dos clientes que aparecem nas fotos de cortes
- [x] Depoimentos reais do Google, só com o primeiro nome (`testimonials.ts`) — 16 avaliações, 21/11/2026
- [ ] George ciente de que as avaliações públicas aparecem no site (para ocultar uma, use `approved: false`)
- [ ] Logo com fundo transparente (o `npm run images` avisa se não for)

**Técnico**

- [ ] `npm run build` sem erros, depois `npm run preview` e conferir no celular
- [ ] Lighthouse (Chrome → F12 → Lighthouse) com o site já publicado
- [ ] SSL ativo e HTTPS forçado
