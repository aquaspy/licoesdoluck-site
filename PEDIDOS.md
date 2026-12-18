# Pedidos para o backend

O bot Liçõesluck lê este arquivo todo dia. Ele aplica o que está em **Abertos** e move o item para **Feitos**, com a data e o resultado. Se faltar alguma coisa, escreve uma pergunta debaixo do item.

## Abertos

<!--
Exemplo de pedido (não é real):

### 2026-01-15 — Nome do produto

O que precisa: criar o produto no backend.

Detalhes: sku `exemplo`, preço R$ 10,00. Link privado do arquivo: https://drive.google.com/arquivo-privado
-->

## Feitos

### 2026-12-18 — Ebook em inglês: preço cobrado baixado para R$ 28,90 (US$ 5,00). Pedido original de 2026-12-13. Aplicado no products.yaml de produção (ebook-en 4590→2890 centavos) e verificado em 18/12: POST /checkout com sku `ebook-en` retorna link do Mercado Pago com total R$ 28,90. O espelho no repo aquaspy/licoesdoluck-api (config/products.yaml) já estava em 2890 desde 14/12. Botão do ebook-en segue pausado no site (KDP Select), como antes.

### 2026-12-15 — Livrinhos do Luck como presente para quem comprar no site. Cancelado pela Sheryll em 15/12/2026: o livrinho de atividades do Luck ficou gratuito para todos no site (download direto, assets/livrinho-luck-atividades.pdf), sem entrega no backend. Em 2026-12-16 conferido: o download grátis está no ar e o PDF abre (12 páginas).

### 2026-12-08 — Baralho Terapêutico do Luck: à venda. Produto sku `baralho` por R$ 9,99, com o botão de compra no site.

### 2026-12-08 — Ebook em inglês: produto ebook-en criado por R$ 45,90 (≈ US$ 8), botão no site.

### 2026-12-13 — ebook-en e combo pausados no site (KDP Select, exclusividade do ebook em inglês desde 05/12). Para reativar, escreva em Abertos.
