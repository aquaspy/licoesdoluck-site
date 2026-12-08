# Guia da Muse — página Lições do Luck

Este repositório é a página https://licoesdoluck.com/. Ela vende o livro **As lições que aprendi com meu cachorro**, de Sheryll G. Oliver.

Você tem liberdade total aqui. Pode mudar textos, design, imagens, preços mostrados, campanhas, criar páginas novas e mexer no `js/checkout.js`. Não precisa pedir aprovação.

## Como publicar

Um push (commit) na branch `main` publica o site sozinho, em 1 a 2 minutos. Depois abra a aba **Actions** do GitHub e veja se o workflow **Deploy** ficou verde. Em seguida abra o site e atualize a página.

Se o log do workflow disser `secrets missing, skipped`, nada foi publicado. Avise o Augusto (aquasp).

## O que cada arquivo é

- `index.html` — a página inteira: textos, preços, formulário de compra, fotos e a campanha de Natal.
- `css/site.css` — o visual: cores, letras, espaços. Usa as imagens de fundo `assets/grain.png` e `assets/aquarela.jpg`.
- `js/checkout.js` — o script que abre o pagamento dos produtos digitais.
- `favicon.svg` — o ícone da aba do navegador.
- `assets/` — as imagens: capa, aquarelas dos capítulos, fotos do Luck e da Sheryll, cartões de Natal e fundos.
- `PEDIDOS.md` — fila de pedidos para o backend (preço cobrado, produto novo, arquivo para entregar). O bot Liçõesluck lê todo dia. Não aparece no site.

Os arquivos `README.md`, `AGENTS.md`, `GUIA-MUSE.md`, `PEDIDOS.md` e a pasta `.github/` ficam só no repositório. Não aparecem no site.

As fontes (Fraunces, Outfit, Source Serif 4) vêm do Google Fonts.

## Textos, design e páginas novas

O texto visível está no `index.html`. Pode criar seções e páginas novas. Se criar uma página nova (por exemplo `sobre.html`), ela vai pro ar em `https://licoesdoluck.com/sobre.html`.

Os links internos da página usam `id`s como `#livro`, `#ofertas` e `#faq`. Se mudar um `id`, atualize também os links que apontam para ele.

## Imagens

1. Comprima a imagem antes de enviar. JPG ou PNG, no tamanho em que ela aparece.
2. Para trocar uma imagem existente, use o mesmo nome e a mesma pasta. Assim não precisa mudar o HTML.
3. Para uma imagem nova, salve em `assets/` e aponte o `src` no HTML (ou o `url(...)` no CSS) para esse caminho.

## Preços

Você pode mudar os preços mostrados na página. Eles aparecem em dois lugares do `index.html`: no bloco `window.LICOES_CONFIG` (campo `priceLabel`) e no texto de cada formato.

O valor realmente cobrado fica na API (`https://api.licoesdoluck.com`), fora deste repositório. Mudar o preço aqui só muda o que aparece na página.

Preços cobrados hoje:

- E-book: **R$ 19,90**
- Audiolivro: **R$ 29,90**
- Combo e-book + áudio: **R$ 39,90**
- Livro físico, no Mercado Livre: **R$ 35,90**
- Baralho Terapêutico do Luck: **R$ 9,99**
- Ebook em inglês: **R$ 45,90**

Se quiser um preço cobrado diferente, ou qualquer coisa na API, escreva o pedido em [PEDIDOS.md](PEDIDOS.md), na seção **Abertos**.

Este repositório é público. Nunca faça commit de arquivo pago (PDF, áudio). Coloque um link privado em `PEDIDOS.md`.

## Checkout e botões de compra

O `js/checkout.js` e os botões de compra (`data-checkout`, `data-sku`) chamam a API, que abre o Mercado Pago. Depois de mudar esses arquivos ou botões, teste: coloque um e-mail, clique em comprar e veja se o Mercado Pago abre.

Se o produto ainda não existe na API, deixe o botão desativado com o texto **Em breve** e sem `data-checkout`. O pedido fica em `PEDIDOS.md`.

O livro físico é vendido pelo anúncio do Mercado Livre (links com `data-ml`).

## Campanha de Natal

A campanha dá cartões de Natal prontos para imprimir de bônus em compras **digitais**. O livro físico não inclui os cartões.

Ela termina em **31/12/2026**. Para desligar a campanha, apague `data-campaign="natal-2026"` da tag `<body>` no `index.html`. Sem esse atributo, o CSS esconde os avisos, os cartões e a pergunta do bônus.

## Arquivos apagados

O deploy só envia arquivos. Ele nunca apaga nada no servidor. Se você apagar um arquivo do repositório, ele continua no ar até ser removido lá.
