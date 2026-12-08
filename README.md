# licoesdoluck-site

Código da página estática [licoesdoluck.com](https://licoesdoluck.com/), do livro *As lições que aprendi com meu cachorro*.

Cada push na branch `main` dispara o workflow `.github/workflows/deploy.yml`. Ele envia os arquivos do site para a zona Bunny Storage `sitesm` (só upload, sem apagar nada no remoto) e em seguida limpa o cache da pull zone `6412563`. A página pública deve atualizar em cerca de 1 minuto. Acompanhe na aba Actions.

O workflow sobe só os arquivos do site. Ficam de fora `.github/`, `README.md`, `GUIA-MUSE.md`, `AGENTS.md`, `PEDIDOS.md` e qualquer arquivo ou pasta cujo nome começa com ponto.

Quem for editar textos ou imagens deve ler [GUIA-MUSE.md](GUIA-MUSE.md) antes.

## Segredos e variáveis

| Nome | Onde | Obrigatório |
| --- | --- | --- |
| `BUNNY_STORAGE_PASSWORD` | Secret do repositório | Sim. Senha da Storage zone (header `AccessKey` do upload). |
| `BUNNY_API_KEY` | Secret do repositório | Sim. Chave da API da conta Bunny (header `AccessKey` do purge). |
| `BUNNY_STORAGE_ENDPOINT` | Variável ou secret do repositório | Não. Hostname do storage. Se faltar, usa `storage.bunnycdn.com`. |

Enquanto `BUNNY_STORAGE_PASSWORD` ou `BUNNY_API_KEY` não existirem, o workflow termina com sucesso e imprime `secrets missing, skipped`, sem enviar arquivo nenhum.
