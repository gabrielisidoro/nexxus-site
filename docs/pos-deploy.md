# Pós-deploy automático: cache e Search Console

O loop de conteúdo roda num container que só enxerga o GitHub. Ele não consegue
purgar o Cloudflare nem falar com o Search Console. O runner do GitHub Actions
consegue, então o workflow `.github/workflows/pos-deploy.yml` faz isso sozinho
depois de cada deploy:

1. **Espera o GitHub Pages terminar de publicar.** Purgar antes disso faz o
   Cloudflare recachear a versão velha por mais uma hora, que é a regra "depois
   que o gh-pages publicar, nunca antes".
2. **Purga o cache inteiro da zona no Cloudflare.**
3. **Reenvia `https://nexxusagencia.com.br/sitemap.xml` no Search Console.**
4. **Inspeciona cada URL do sitemap** e escreve o estado de indexação na aba
   Summary da execução: veredito, estado de cobertura ("Descoberta,
   atualmente não indexada", "Rastreada, atualmente não indexada" etc.), último
   rastreio e canonical escolhida pelo Google.

Além do deploy, ele roda sozinho terça e quinta às 06:17 de Brasília, só com a
etapa 4, para o loop das 07:00 ler o estado fresco. E pode ser disparado à mão
em Actions > "Pos-deploy (cache e Search Console)" > Run workflow.

**Cada etapa pula sem erro enquanto o secret dela não existir.** Dá para
cadastrar só o Cloudflare hoje e o Google depois.

## Desempenho, sem expor número

O modo `desempenho` (etapa "Relatorio de desempenho") consulta o relatório de
Desempenho pela mesma conta de serviço e publica no Summary só página, consulta e
posição média: consultas em posição 8 a 30, consultas na primeira página sem
clique, e se impressões ou cliques caíram mais de 30% semana contra semana.
Impressões e cliques nunca são impressos, porque o Summary de repositório público
é visível para qualquer um. Limiares de volume ficam no código, consultas com o
nome da marca ficam de fora.

## O que não existe em API

**Solicitar indexação** na Inspeção de URLs não tem API para página comum. A
Indexing API só é suportada para vaga de emprego e transmissão ao vivo, e usá-la
para blog é o tipo de atalho que o Google trata como abuso. Desde 20/12/2026 isso
deixou de ser tarefa de alguém: o caminho é sitemap reenviado, IndexNow e link de
corpo vindo de página já indexada, todos automáticos.

## Setup, uma vez só

Os secrets ficam em **GitHub > repositório nexxus-site > Settings > Secrets and
variables > Actions > New repository secret**. Nunca cole nenhum deles em chat,
issue ou commit.

### Cloudflare (5 minutos)

1. Cloudflare > ícone do perfil > **My Profile > API Tokens > Create Token >
   Create Custom Token**.
2. Permissions: **Zone | Cache Purge | Purge**. Só essa.
3. Zone Resources: **Include | Specific zone | nexxusagencia.com.br**.
4. Create Token, copie o token (ele só aparece uma vez).
5. Na página da zona `nexxusagencia.com.br`, aba **Overview**, coluna da
   direita, seção API: copie o **Zone ID**.
6. Crie os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ZONE_ID`.

### Google Search Console (configurado em 07/12/2026, sem chave)

Não existe chave JSON. O workflow usa **Workload Identity Federation**: a etapa
`google-github-actions/auth` troca o token OIDC do GitHub por uma credencial do
Google que vale poucos minutos. O que existe no Google Cloud:

- Projeto `nexxus-site` (número 994268252316), na organização nexxusagencia.com.br.
- APIs ativadas: Google Search Console API e IAM Service Account Credentials API.
- Conta de serviço `pos-deploy@nexxus-site.iam.gserviceaccount.com`, sem papel
  nenhum no projeto. No Search Console, propriedade `nexxusagencia.com.br`, ela é
  usuária com permissão **Completa**.
- Pool de identidades `github` com provedor OIDC `nexxus-site` (emissor
  `https://token.actions.githubusercontent.com`). Condição do provedor:
  `assertion.repository == 'gabrielisidoro/nexxus-site' && assertion.ref == 'refs/heads/main'`.
  Token de fork, de outro repositório ou de outra branch é recusado pelo Google.
- O principal `attribute.repository/gabrielisidoro/nexxus-site` do pool tem
  `Workload Identity User` na conta de serviço.

Nada disso fica em secret: o provedor e o e-mail da conta estão escritos no
próprio `pos-deploy.yml`, e não dão acesso a nada sem o token OIDC do GitHub.

**Se o sitemap falhar com HTTP 403:** promova a conta de serviço a
proprietária delegada no Search Console (três pontos ao lado do seu usuário >
**Gerenciar proprietários da propriedade > Adicionar proprietário**). A ajuda do
Google exige proprietário para a tela de Sitemaps, e os relatos sobre a API
divergem.

O secret `GSC_SERVICE_ACCOUNT_JSON` ainda é aceito pelo script como
alternativa, mas não deve ser criado: chave de conta de serviço é justamente o
que esse arranjo evita.

### Testar

Actions > **Pos-deploy (cache e Search Console)** > Run workflow. Na execução,
a aba Summary mostra cada etapa como feita, pulada ou falha, e a tabela de
indexação. Se o sitemap falhar com HTTP 403, veja o fim do passo 5, ou a API
não foi ativada (passo 2).

## Por que o relatório não traz consultas e cliques

O repositório é público, e log e Summary de execução do Actions de repositório
público são visíveis para qualquer um. Estado de indexação por URL não é
segredo: qualquer pessoa infere com uma busca `site:`. Consultas, impressões e
cliques são dado próprio da Nexxus e ficam fora daqui. Para o loop ler
desempenho, o canal é o conector de Search Console do Windsor.ai, que é privado.
