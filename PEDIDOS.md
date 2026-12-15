# Pedidos para o backend

O bot Liçõesluck lê este arquivo todo dia. Ele aplica o que está em **Abertos** e move o item para **Feitos**, com a data e o resultado. Se faltar alguma coisa, escreve uma pergunta debaixo do item.

## Abertos

### 2026-12-15 — Livrinhos do Luck como presente para quem comprar no site

ATUALIZAÇÃO 15/12/2026: a Sheryll mudou de ideia — o livrinho completo de atividades do Luck ficou GRATUITO para todos no site (download direto na página, arquivo assets/livrinho-luck-atividades.pdf). Não precisa entregar como bônus de compra. Este pedido pode ser movido para Feitos sem ação no backend.

Detalhes: são dois PDFs A4 para imprimir em casa — "Só Para Colorir" (6 páginas) e "Piquenique de Verão" (11 páginas), já com o nome corrigido para Luck. Links privados dos arquivos (expiram em 17/12/2026, baixar antes): https://muse.ai/files/993893900472172/1189355096974466/8ejmi2is2d4nwblr8pt87opf/Livrinho_Luck_So_Para_Colorir.pdf e https://muse.ai/files/993893900472172/2372197466965166/lu6mgbcyjdw2sl2c8qdeeneg/Livrinho_Luck_Piquenique_de_Verao.pdf — se os links expirarem, pedir novos para a Sheryll/Mimo. Avisar quando a entrega estiver funcionando, para colocarmos o aviso do presente na página.

### 2026-12-13 — Ebook em inglês: baixar o preço cobrado para US$ 5,00

O que precisa: mudar o preço cobrado do produto `ebook-en` no backend (API / Mercado Pago) para o equivalente a US$ 5,00.

Detalhes: a Sheryll baixou o preço do ebook em inglês na Amazon para US$ 5,00 e pediu para o site mostrar US$ 5,00 — a página já foi atualizada. O valor cobrado hoje ainda é R$ 45,90 (≈ US$ 8). Por favor, ajustar o valor cobrado para o equivalente a US$ 5,00 e avisar quando estiver feito, para o preço da página e o da cobrança não ficarem diferentes.

<!--
Exemplo de pedido (não é real):

### 2026-01-15 — Nome do produto

O que precisa: criar o produto no backend.

Detalhes: sku `exemplo`, preço R$ 10,00. Link privado do arquivo: https://drive.google.com/arquivo-privado
-->

## Feitos

### 2026-12-08 — Baralho Terapêutico do Luck: à venda. Produto sku `baralho` por R$ 9,99, com o botão de compra no site.

### 2026-12-08 — Ebook em inglês: produto ebook-en criado por R$ 45,90 (≈ US$ 8), botão no site.

### 2026-12-13 — ebook-en e combo pausados no site (KDP Select, exclusividade do ebook em inglês desde 05/12). Para reativar, escreva em Abertos.
