# Fotos do site — onde colocar e como nomear

Solte as fotos **originais** (JPG/PNG/WebP, do jeito que baixou) nas pastas abaixo.
O script `npm run images` (que roda sozinho no `npm run dev` e no `npm run build`)
gera as versões otimizadas (AVIF + WebP em vários tamanhos) em `_gen/`.

> **Não edite nada em `_gen/`** — é recriado automaticamente.
> No `npm run build`, as fotos originais pesadas **não** vão para o `dist/`, só as otimizadas.

## Regras de nome

- Tudo minúsculo, sem acento, sem espaço, palavras separadas por hífen.
  ✅ `degrade-01.jpg`  ❌ `Degradê 01.JPG` (até funciona, mas evite)
- Numere com 2 dígitos: `-01`, `-02`, ... `-10`.
- Tamanho ideal do original: **lado maior entre 1600 e 2400 px**. Menos que 1000 px fica borrado.

## Pastas

| Pasta | Arquivos | O que vai aqui | Proporção sugerida |
|---|---|---|---|
| `logo/` | `logo.png` (obrigatório), `logo.svg` (opcional) | Logo oficial. **De preferência PNG com fundo transparente**, 1000×1000 px ou mais. Gera favicon, ícones e a face do medalhão 3D. | 1:1 |
| `hero/` | `hero-horizontal.jpg`, `hero.mp4` (opcional) | Foto ampla da barbearia (fundo do topo, escurecida). Vídeo curto (5–15 s, sem áudio, até 4 MB) se quiser fundo em movimento. | 16:9 |
| `estrutura/` | `parede-amarela.jpg`, `parede-xadrez.jpg`, `tambores.jpg`, `tijolos.jpg`, `cadeiras.jpg`, `espelhos.jpg`, `fachada.jpg` | Tour do ambiente (carrossel 3D). Pode adicionar outras: `piso.jpg`, `xadrez.jpg`... a legenda sai do nome. | 4:5 (vertical) |
| `cortes/` | `degrade-01.jpg`, `social-01.jpg`, `barba-01.jpg`, `navalhado-01.jpg`, `pigmentacao-01.jpg`, `barboterapia-01.jpg` | Galeria. **O começo do nome define o filtro** (degrade, social, barba, navalhado, pigmentacao). | livre (vertical fica melhor) |
| `infantil/` | `infantil-01.jpg`, `infantil-02.jpg`, `primeiro-corte-01.jpg` | Crianças cortando, cadeirinha amarela, certificado "Meu 1º corte". ⚠️ **Só com autorização dos pais.** | 4:5 |
| `equipe/` | `george.jpg` | Foto do George (seção Sobre). Outras fotos da equipe também podem entrar aqui. | 4:5 |
| `eventos/` | `barber-day-academy-01.jpg`, `certificado-01.jpg`, `equipe-01.jpg`... | Cursos, certificados, confraternizações (seção Talentos). | 4:5 |
| `produtos/` | `produtos-01.jpg`, `produtos-02.jpg` | Produtos vendidos. | 1:1 |
| `antes-depois/` | `antes-01.jpg` + `depois-01.jpg` | Mesmo cliente, mesmo ângulo. | 4:5 |

## Critérios para escolher as fotos

1. Nítidas, bem iluminadas, de preferência com a **parede amarela** ou o **logo** aparecendo.
2. Cortes: ângulo lateral ou de trás, que mostre o degradê; fundo limpo.
3. Estrutura: ambiente limpo e organizado (tambores amarelos, tijolos, espelhos, piso).
4. **Evite:** fotos escuras ou borradas, prints com texto por cima, repostagens e cartazes de outras marcas.
5. **Crianças e clientes:** só publique com autorização (LGPD e ECA). Guarde a autorização por escrito (pode ser print do WhatsApp).

## Depois de colocar as fotos

```bash
npm run dev       # já otimiza e mostra no navegador (e atualiza sozinho ao soltar novas fotos)
```

Os textos alternativos (alt) e legendas podem ser ajustados em `src/data/gallery.ts`.
