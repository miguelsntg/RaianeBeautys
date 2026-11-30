# Raiane Marinho | Studio Beauty — site institucional

Site estático em HTML, CSS e JavaScript puros. Não precisa de instalação nem de build.

## Como abrir
Dê dois cliques em `index.html`, ou publique a pasta inteira em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Hostinger etc.).

## Estrutura
```
index.html        conteúdo e SEO (título, descrição, dados estruturados)
css/styles.css    visual (cores no topo, em :root)
js/main.js        WhatsApp, menu, animações, filtro e lightbox da galeria
img/              fotos em WebP
```

## Como trocar as fotos
- **Mesmo nome:** substitua o arquivo em `img/` mantendo o nome (por exemplo `img/trabalho-design.webp`).
- **Outro nome:** altere o `src` e o `alt` da `<img>` correspondente no `index.html`.
- **Enquadramento:** o atributo `style="object-position:..."` na `<img>` ajusta qual parte da foto aparece.
- **Nova foto na galeria:** copie um bloco `<figure class="g-item ...">` existente, troque o `src`, o `alt`, o `data-category` e o `data-label`.
- Use fotos em WebP ou JPG com até ~1400 px no lado maior, para o site carregar rápido.

## Galeria
Cada foto tem `data-category` (`extensao`, `design`, `lifting`, `lamination`, `buco`, `penteado`) e `data-label` (texto exibido). Eles controlam o filtro e a legenda.

## WhatsApp
O número e as mensagens ficam no começo de `js/main.js`. Cada botão com `data-service="Nome"` abre a conversa já citando o procedimento.

## Depois de publicar
No `<head>` do `index.html`, adicione `og:url` e `og:image` com o endereço completo do site, para a prévia ao compartilhar no WhatsApp e Instagram.
