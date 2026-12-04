# Guia da Muse — página Lições do Luck

Este repositório é a página https://licoesdoluck.com/. Ela vende o livro **As lições que aprendi com meu cachorro**, de Sheryll G. Oliver.

Você pode mudar textos e imagens. Um commit na branch `main` publica o site sozinho, em cerca de 1 minuto. Depois abra a aba **Actions** do GitHub e confira se o workflow **Deploy** ficou verde. Em seguida abra o site e atualize a página.

Se o log do workflow disser `secrets missing, skipped`, **nada foi publicado**. Avise o Augusto (aquasp). Não fique tentando de novo.

Os arquivos `README.md`, `AGENTS.md`, `GUIA-MUSE.md` e a pasta `.github/` não aparecem no site. Eles ficam só no repositório.

## O que cada arquivo é

- `index.html` — a página inteira: textos, preços, formulário de compra, fotos e a campanha de Natal.
- `css/site.css` — o visual: cores, letras, espaços. Também chama duas imagens de fundo: `assets/grain.png` (textura de papel) e `assets/aquarela.jpg`.
- `js/checkout.js` — o script que abre o pagamento do e-book, do audiolivro e do combo. **Não altere este arquivo.**
- `favicon.svg` — o ícone da aba do navegador.
- `assets/capa.jpg` — a capa que a página mostra.
- `assets/capa-original.jpg` — a capa sem o ajuste de contraste. A página não mostra este arquivo. Ele está aqui porque o comentário da capa, no `index.html`, cita esse nome. Não apague.
- `assets/cap-01.jpg` até `assets/cap-08.jpg` — as aquarelas dos oito capítulos, na ordem do sumário.
- `assets/luck-grama.jpg` — a foto do Luck no gramado.
- `assets/sheryll-luck.jpg` — a foto da Sheryll com o Luck.
- `assets/cartao-natal-1.jpg` até `assets/cartao-natal-4.jpg` — as prévias dos cartões de Natal.
- `assets/grain.png` — textura usada pelo CSS. A página não tem uma tag `<img>` para ela.
- `assets/aquarela.jpg` — fundo de aquarela usado pelo CSS.

As fontes (Fraunces, Outfit, Source Serif 4) vêm do Google Fonts. Não baixe essas fontes para o repositório. O pagamento digital usa `https://api.licoesdoluck.com`. O livro físico usa o anúncio do Mercado Livre. Esses endereços ficam como estão.

## Como editar texto

O texto visível está no `index.html`. Mude a frase, o título ou a resposta da pergunta nesse arquivo, no lugar certo.

Não invente seção nova se ninguém pediu. Não mude nomes de `id` que os links da própria página usam (`#livro`, `#ofertas`, `#faq` e os outros).

Salve, faça commit na `main` e espere o workflow ficar verde.

## Como editar imagens

1. Comprima a imagem antes de enviar. JPG ou PNG, no tamanho em que ela aparece. Uma foto enorme deixa a página lenta.
2. Para trocar uma imagem que já existe, use **o mesmo nome** e **a mesma pasta**. Exemplo: a capa nova substitui `assets/capa.jpg`. Assim não precisa mudar o HTML.
3. Para colocar uma imagem nova, salve em `assets/` e aponte o `src` no `index.html` (ou o `url(...)` no `css/site.css`) para esse caminho.
4. Não mude a pasta de um arquivo que a página já usa.

## Regras fixas

### Preços

Os preços escritos na página têm de ser os preços de verdade:

- E-book: **R$ 19,90**
- Audiolivro: **R$ 29,90**
- Combo e-book + áudio: **R$ 39,90**
- Livro físico, no Mercado Livre: **R$ 35,90**

Esses valores aparecem em dois lugares do `index.html`: no bloco `window.LICOES_CONFIG` (campo `priceLabel`) e no texto visível de cada formato. Os dois lugares ficam iguais.

**Só mude um preço com a aprovação do Augusto (aquasp).** Mudar o número na página **não muda** o que o Mercado Pago ou o Mercado Livre cobram. Se a página disser um valor e o pagamento cobrar outro, o comprador é enganado.

### Checkout e links de pagamento

Não altere:

- o endereço `https://api.licoesdoluck.com` (`checkoutApiBase`)
- o arquivo `js/checkout.js`
- o formulário de compra: o campo de e-mail, os botões com `data-checkout` e `data-sku`, os links com `data-ml`
- o link do anúncio do Mercado Livre

A página só mostra o livro e manda a pessoa para o pagamento. Quem cobra é a API e o Mercado Livre.

### Campanha de Natal

A campanha é o bônus de cartões de Natal prontos para imprimir. Ela vale só para compra **digital** (e-book, audiolivro e combo). **O livro físico não inclui os cartões.**

Ela termina em **31/12/2026 às 23:59:59, horário de Brasília (BRT)**.

Para desligar a campanha, apague `data-campaign="natal-2026"` da tag `<body>` no `index.html`. Sem esse atributo, o CSS esconde os avisos, os cartões e a pergunta do bônus, e o combo volta a mostrar o selo "Mais vantajoso".

Não apague esse atributo antes do fim da campanha, a menos que o Augusto (aquasp) peça.
