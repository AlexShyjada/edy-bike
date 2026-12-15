# Edy Bike · Salvador

Site da Edy Bike: Bike Tour privativo, escola de bicicleta e clube de pedal em Salvador.
Feito a partir do Figma aprovado (v2, páginas desktop e mobile).

## Páginas

| URL | Página |
| --- | --- |
| `/` | Home |
| `/explore-salvador/` | Bike Tour (roteiros, preços, como reservar, dúvidas) |
| `/aprenda-a-pedalar/` | Escola (método, pacotes, instrutores, local) |
| `/clube-de-pedal/` | Clube de pedal (agenda, níveis, como entrar) |

## Stack

HTML estático + um CSS (`assets/css/site.css`). Sem build, sem JavaScript.

- Fontes próprias em woff2: Bricolage Grotesque 800, Inter (variável) e JetBrains Mono 500.
- Fotos em WebP com duas larguras (`-sm` e `-lg`), `srcset`, `loading="lazy"` e prioridade alta só no hero.
- Mobile primeiro. Carrosséis com scroll-snap no celular viram grade a partir de 900 px.
- Todas as conversões vão para o WhatsApp (71) 98218-1723 com mensagem pronta.
- Caminhos relativos: funciona na raiz de um domínio ou num subcaminho (GitHub Pages).

## Rodar localmente

```sh
python3 -m http.server 8000
# abra http://localhost:8000
```

## Teste de responsividade

```sh
python3 -m http.server 8765 &
node tests/responsividade.js   # precisa do Playwright; esperado: TOTAL 0
```

Roda as 4 páginas em 18 larguras (320 a 1920 px) e acusa rolagem horizontal, conteúdo fora da margem, texto vazando, botão quebrando linha, sobreposição e alvo de toque menor que 44 px.

## Publicar

Qualquer hospedagem estática serve (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
No GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Antes de publicar

Os trechos provisórios aparecem com fundo listrado no site (classe `.todo`).

- **Fotos:** as atuais têm cerca de 1K de largura. Fazer upscale (2x) e trocar os arquivos em `assets/img/` mantendo os nomes.
- **Instrutores:** nome, foto e WhatsApp (bios são fictícias) de cada um (Home e Aprenda a pedalar).
- **Escola:** preços dos três pacotes são fictícios (R$ 90, 320 e 590) e confirmar "Turmas pequenas, no seu ritmo".
- **Dúvidas do Bike Tour:** três respostas a confirmar (idade mínima e tamanhos de bike, chuva, idiomas).
- **Depoimentos:** as citações escritas são exemplos. Trocar por falas reais.
- **Agenda do clube:** a de dezembro é exemplo. Atualizar todo mês em `clube-de-pedal/index.html` e na Home.
- **YouTube:** falta o link do canal (rodapé).
- **Idiomas:** EN e ES aparecem no menu como "em breve".
