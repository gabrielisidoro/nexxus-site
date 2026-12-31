# Loop semanal de conteúdo da Nexxus

Documento operacional do ciclo que publica 2 artigos por semana no blog e os
entrega ao Google. Escrito para ser executado por um agente, com pontos de
parada explícitos onde a decisão é humana.

Site: https://nexxusagencia.com.br
Search Console: propriedade de domínio `sc-domain:nexxusagencia.com.br`

---

## 1. Gatilho

**Terça e quinta, 7h00 (horário de Brasília).**

Dois dias, não três, e nunca terça com quarta. A meia-vida de um post de
LinkedIn é de aproximadamente 24 horas e cerca de metade das impressões cai
nas primeiras 48 horas: publicar em dias consecutivos faz o segundo artigo
competir com a cauda de distribuição do primeiro. Terça e quinta respeitam
esse ciclo e são, nas três maiores bases públicas (Sprout Social, Metricool e
Buffer), os dois dias mais fortes para público B2B.

O horário de publicação não move ranking. O Google não liga para o dia da
semana em que o artigo sobe. As 7h00 servem para outra coisa: garantir que o
artigo esteja revisado, no sitemap e submetido ao Search Console antes da
primeira janela de distribuição do dia.

**Janela de distribuição** (separada da publicação):
- LinkedIn: terça e quinta às 11h30, com quem publicou disponível de 30 a 60
  minutos depois respondendo comentário por comentário. O alcance é decidido
  nos primeiros 90 minutos.
- Instagram: carrossel derivado do artigo entre 11h e 15h; Reels entre 18h e
  21h. Usar o mesmo horário para os dois joga fora um dos picos.
- Redistribuição obrigatória: o mesmo artigo volta ao LinkedIn 48 a 72 horas
  depois com ângulo diferente. O post morre em cerca de 24 horas, o artigo
  vive anos.
- Sexta aceita reaproveitamento leve, nunca lançamento. Sábado e domingo, nada.

**Teste pendente:** rodar 6 a 8 semanas alternando janela A (11h30) e janela B
(16h às 18h) antes de fixar. Sprout e Buffer discordam sobre o pico do
LinkedIn e as duas medem coisas diferentes, então não dá para resolver no
papel.

---

## 2. Fonte de pauta

Ordem de prioridade. A pauta sai da primeira fonte que produzir um tema com
lacuna real de SERP.

1. **Lacuna de SERP com intenção comercial.** Buscar no Google os termos do
   nicho e procurar perguntas cuja resposta não existe na primeira página. A
   pauta de maior valor é aquela em que todo concorrente escreve "fale com um
   consultor" no lugar da informação. Foi assim que saiu o primeiro artigo
   deste ciclo, sobre custo de terceirização.
2. **Search Console, relatório de Desempenho.** Consultas em que o site já
   recebe impressão mas está em posição 8 a 30. É demanda comprovada com
   entrega fraca, o alvo mais barato que existe.
3. **Perguntas reais de reunião comercial.** Objeção ouvida em call vira
   artigo. É a única fonte que produz informação que nenhum concorrente tem.
4. **Sazonalidade do calendário do cliente.** Fechamento de semestre, virada
   de ano e planejamento orçamentário mudam o que o dono está decidindo.
5. **Tendência do Instagram revertida ao contexto.** Formato ou gancho em alta
   adaptado ao tema comercial, nunca o tema em si. Serve para distribuição, não
   define a pauta do blog.

**Regras de pauta**
- Os dois artigos da semana precisam ter intenção de busca diferente entre si:
  um comercial (fecha venda) e um informacional (abre diagnóstico).
- Nunca repetir termo já coberto por um artigo publicado. Se o tema evoluiu,
  atualizar o artigo existente e mexer no campo `updated`, em vez de criar
  um novo que canibaliza.
- Priorizar cauda longa. O site tem pouca autoridade: guias amplos disputam com
  RD Station, Agendor e Meetime e não têm chance no curto prazo.


## 2b. Busca em IA (ChatGPT, Perplexity, Claude), desde 07/12/2026

Clientes relataram achar a Nexxus em primeiro no ChatGPT. Medido em 07/12: a
busca do ChatGPT (OAI-SearchBot e ChatGPT-User) e o Bingbot leem o site
inteiro, e o HTML pré-renderizado entrega o texto do artigo sem JavaScript,
que é o que esses robôs precisam. Perplexity e Claude recebiam 403 do Cloudflare.

**O que o build já faz sozinho:**
- `public/llms.txt`: resumo em texto puro de quem é a Nexxus, serviços e todos os
  artigos, gerado de `allPosts` pelo `llmsPlugin` em `vite.config.ts`. Não editar
  na mão.
- IndexNow: o `pos-deploy.yml` avisa Bing e parceiros de todas as URLs do
  sitemap a cada deploy (`scripts/pos-deploy.py indexnow`, chave pública em
  `/f1eb8ff237c6606920f356ba1b1533ef.txt`). O ChatGPT busca em boa parte pelo
  índice do Bing. Não precisa de secret.
- `robots.txt` libera por nome os robôs de busca das IAs.

**Regra de pauta para IA (soma à seção 2):** a IA monta a resposta de "qual
empresa contratar" a partir de páginas que respondem perguntas de decisão com
critério objetivo. Priorizar, sem canibalizar o que existe:
1. Como escolher empresa de terceirização comercial (critérios e perguntas de contrato).
2. Terceirização comercial vale a pena para empresa pequena.
3. Terceirização comercial ou agência de marketing: qual a diferença.
4. SDR terceirizado: como funciona na prática, do primeiro dia ao relatório.
5. Terceirizar vendas para empresa de brasileiro no exterior.
Formato que a IA cita: resposta direta na primeira frase abaixo do H2, número
com fonte, tabela comparativa e FAQ. Nome da empresa sempre "Nexxus" (dois x):
o nome "Nexus" é disputado por dezenas de empresas e a IA confunde.

**Medição mensal:** fazer estas perguntas no ChatGPT e no Perplexity e anotar se
a Nexxus aparece e em que posição. É o Search Console da busca em IA.
- quais empresas fazem terceirização comercial em São Paulo
- empresa de terceirização de SDR
- terceirizar time de vendas B2B vale a pena
- quanto custa terceirizar o time de vendas
- empresa que monta time comercial para outra empresa
- outsourcing de vendas B2B Brasil
- melhor empresa de BPO comercial
- como estruturar o comercial de uma empresa B2B

**O que pesa mais e não é código: presença fora do site.** A IA confia no que
outros sites dizem da empresa. A página da empresa no LinkedIn é
`linkedin.com/company/nexxus-ag%C3%AAncia` (ligada ao site em 07/12), mas o
setor está como "Marketing" e a visão geral está vazia: a descrição precisa
dizer terceirização comercial B2B. Ainda não há perfil em diretório de
agências nem no Reclame Aqui. Cada perfil novo e verificado entra no `sameAs` do
`organizationSchema` em `src/data/seo.ts` (só URL real, nunca suposta).

---

## 3. Verificador com rubrica

Roda antes de publicar. Nota final é a média ponderada. **Corte: 85 pontos.**
Abaixo disso o artigo volta para reescrita, não vai ao ar.

| Peso | Critério | Como medir | Reprova se |
|---|---|---|---|
| 20 | Densidade factual com fonte | Contar afirmações numéricas e conferir se cada uma tem fonte nomeada. Dado com mais de 2 anos declara a idade na própria frase. Dado interno vem rotulado como dado próprio, nunca como benchmark de mercado. | Qualquer número sem fonte. Sem negociação. |
| 15 | Cobertura do termo e da intenção | Termo principal no title, H1, primeiro parágrafo, ao menos um H2 e na meta description. Quem buscou sai com a resposta ou precisa buscar de novo? | A pergunta implícita do termo não é respondida antes do terceiro H2. |
| 12 | Superação verificada da SERP | Abrir os 3 primeiros orgânicos do termo e listar o que cobrem. | Menos de 2 blocos de conteúdo que nenhum dos três tem. Ou o artigo é uma lista genérica de vantagens e desvantagens. |
| 12 | Formato diferenciado | Presença de tabela comparativa, FAQ com 5 ou mais perguntas e um elemento de decisão (checklist, cálculo passo a passo ou critério de corte). | Falta tabela ou falta FAQ. |
| 10 | Ausência de marcas de texto de IA | Busca literal por travessão e pela lista de clichês. Ler os 3 primeiros parágrafos em voz alta. | Um travessão que seja. Ou um parágrafo puramente introdutório entre um H2 e o conteúdo dele. |
| 10 | Ativos técnicos | Slug em kebab-case sem acento, title até 60 caracteres, excerpt de 140 a 160, `date` e `updated` em ISO, 5 a 7 keywords, capa existente em 16x9, `readingMinutes` coerente. Rich Results Test por URL ao vivo. | Rich Results Test com erro em BlogPosting ou FAQPage. |
| 8 | Prova própria | Teste do apagamento: trocar "Nexxus" por qualquer concorrente. | O texto continua inteiramente válido. Significa que qualquer um poderia ter escrito. |
| 8 | Rede de links | Contar links internos com âncora descritiva (nunca "leia mais") e externos para as fontes. | Menos de 3 links internos, sendo ao menos 1 para página de serviço e 1 para outro post. |
| 5 | Escaneabilidade | Parágrafo com no máximo 4 linhas, nenhum bloco corrido acima de 250 palavras sem subtítulo, alt text descritivo na capa. | Bloco de texto corrido longo demais. |

**Extensão alvo:** 1.500 a 2.200 palavras. O padrão que ranqueia no nicho fica
entre 1.200 e 1.500, então o alvo é superar com folga sem encher linguiça.

---

## 3b. Os cinco passes obrigatórios

A rubrica sozinha não pega tudo. Em 26/07/2026 um artigo passou pela rubrica e
foi ao ar com a capa cortada em todos os cards, porque a rubrica avaliava o
texto e os campos, nunca o resultado renderizado. Cada passe abaixo tem um
mandato próprio e **poder de veto**: qualquer um deles reprovando, o post não
publica. Rodam nesta ordem.

### Passe 1: editor-chefe de blog

Responde por uma pergunta só: **este artigo merece existir?**

- A pauta resolve um problema real de quem decide comprar, ou é conteúdo de
  preencher calendário?
- A promessa do título é cumprida no corpo? Se o título diz "quanto custa" e o
  texto não dá número, o artigo mentiu.
- O ângulo é diferente do que já existe na primeira página, ou é a mesma lista
  de vantagens e desvantagens com outras palavras?
- Tem prova própria? Aplicar o teste do apagamento: trocar "Nexxus" por
  qualquer concorrente. Se o texto continuar válido, qualquer um poderia ter
  escrito, e não vale publicar.
- A profundidade é de quem opera ou de quem pesquisou na véspera? Um dono lê
  três parágrafos e sabe dizer a diferença.
- Corta o que sobra. Parágrafo que não entrega informação sai.

### Passe 2: especialista de SEO

Responde por: **este artigo tem chance real de ranquear?**

- Palavra-chave principal com intenção clara e concorrência compatível com um
  site de baixa autoridade. Guia amplo disputando com RD Station, Agendor e
  Meetime não tem chance no curto prazo; cauda longa tem.
- Abrir os 3 primeiros orgânicos do termo e listar o que cobrem. O artigo
  precisa de no mínimo 2 blocos de informação que nenhum deles tem.
- On-page: termo no title (primeiros 60 caracteres), no H1, no primeiro
  parágrafo, em ao menos um H2 e na meta description. Secundárias distribuídas
  de forma natural.
- H2 em forma de pergunta respondido nas duas primeiras frases seguintes. É o
  que ganha featured snippet.
- Dados estruturados: BlogPosting, BreadcrumbList, FAQPage e Organization na
  mesma página (o publisher do BlogPosting referencia a Organization por `@id`,
  e `@id` só resolve dentro do grafo da própria página).
- **Rede de links.** Mínimo de 3 internos com âncora descritiva, sendo ao menos
  1 para página de serviço e 1 para outro post, e 3 externos para as fontes
  citadas. Sintaxe suportada no corpo, na lista e no FAQ:
  `[âncora descritiva](/destino)`. Nunca usar "leia mais" ou "clique aqui".
  Todo post novo precisa receber ao menos 1 link vindo de página já indexada,
  senão vira órfão e cai em "Descoberta, mas não indexada".
- Canibalização: nenhum post existente disputa o mesmo termo. Se disputa,
  atualizar o antigo em vez de criar um novo.
- Peso da página: capa em WebP ou JPG otimizado, `width` e `height` explícitos,
  imagem do topo sem `loading=lazy`.

### Passe 3: especialista de Google Search e indexação

Responde por: **este artigo vai entrar no índice, e os anteriores estão
melhorando?** Este passe roda **antes** de escrever o artigo novo, porque
manutenção rende mais que volume num site de baixa autoridade.

Rotina de manutenção, toda execução, lida no log do `pos-deploy.yml` (etapas
"Relatorio de indexacao" e "Relatorio de desempenho", ver seção 4b):

0. **O rastreador está recebendo conteúdo?** Antes de qualquer diagnóstico de
   link, `curl -s <url no gh-pages> | wc -c` num post. Menos de 5 KB significa
   que o corpo não está no HTML e nenhum link interno vai resolver nada. Ver a
   armadilha correspondente na seção 6.
1. **Indexação dos posts anteriores.** Inspecionar a URL de cada post publicado
   nas últimas 4 semanas. Estados e ação:
   - *Indexada*: nada a fazer, seguir para o desempenho.
   - *Descoberta, atualmente não indexada*: link interno fraco. Adicionar links
     de páginas já indexadas apontando para ela e solicitar indexação de novo.
   - *Rastreada, atualmente não indexada*: o Google achou o conteúdo fraco ou
     redundante. Reescrever com informação que não existe na SERP, atualizar o
     campo `updated` e ressubmeter.
   - *Página com redirecionamento* ou *404*: erro técnico. Escalar.
2. **Consultas em posição 8 a 30** no relatório de Desempenho. É demanda
   comprovada com entrega fraca, o alvo mais barato que existe. Melhorar o
   artigo que já ranqueia vale mais que publicar um novo. Se houver uma
   consulta nessa faixa, **ela vira a pauta da semana** em vez de tema novo.
3. **Consultas com impressão e zero clique.** Title e meta description não
   estão vendendo o clique. Reescrever os dois e registrar a data.
4. **Cobertura do sitemap.** Páginas descobertas no Search Console tem que bater
   com o número de URLs do sitemap. Divergiu, investigar.

Depois de publicar, o `pos-deploy.yml` reenvia o sitemap e avisa o IndexNow sozinho, e
**voltar a inspecionar em 3 a 5 dias** para confirmar o estado. Só aí o ciclo
fecha.

Expectativa realista, para não perseguir promessa falsa: uma página nova
raramente chega ao topo em semanas. O trabalho é acumulativo e o que move o
ponteiro é consistência, links internos e melhorar o que já tem impressão.
Prometer primeiro lugar é o que o mercado faz; medir posição e agir é o que
funciona.

### Passe 4: design (QA visual)

### Passe de design (QA visual)

Roda **sempre**, com screenshot de verdade, nunca por leitura de código.
Ferramenta: `carrossel/check-post.mjs <url> <prefixo> <scrollY>`, que já captura
desktop (1440) e mobile (390).

Capturar e olhar, no mínimo:
1. Card do post em `/blog`, desktop e mobile
2. Topo do artigo com a capa, desktop e mobile
3. Cada tabela do artigo, desktop e mobile
4. Home, se o post aparecer na prévia de recentes

Reprova se encontrar qualquer um destes:
- **Imagem cortada.** A capa do site é 3/2 e o componente `PostCover` usa
  `aspect-[3/2]`. Se a proporção da imagem gerada não for exatamente essa, o
  `object-cover` corta as laterais.
- **Texto gravado na capa do site.** A capa do card é só foto. Título e
  categoria já são desenhados pelo card. Texto na imagem duplica a informação e
  quebra em qualquer recorte. Texto gravado só no `ogImage`, que é 1200x630 e
  serve ao WhatsApp e ao LinkedIn, onde não existe card com texto ao lado.
- **Elemento duplicado.** Chip de categoria aparecendo duas vezes, logo
  aparecendo duas vezes.
- Texto estourando o container, tabela forçando rolagem horizontal da página
  inteira (a tabela rola dentro do próprio bloco, a página não), contraste
  insuficiente sobre foto, faixa branca sobrando abaixo de alguma seção.

### Passe 5: copy

Ler o artigo inteiro do começo ao fim, como leitor, não como autor. Reprova se:
- Existir travessão. Regra de marca, sem exceção.
- Existir clichê da lista da rubrica ("no mundo de hoje", "não é apenas",
  "mergulhe", "em suma", "é importante ressaltar", "vamos explorar").
- Existir parágrafo que só anuncia o que vem depois em vez de entregar.
- O primeiro parágrafo puder abrir o artigo de qualquer concorrente.
- A promessa do título não for cumprida no corpo. Se o título diz "quanto
  custa" e o texto não dá número, reprova.
- O excerpt não fizer sentido sozinho, fora de contexto, no card e no Google.
- Houver adjetivo no lugar de dado. Trocar "muito caro" por o número.

---

## 4. Definição de pronto

O artigo só conta como entregue quando **todos** os itens abaixo estiverem
verificados, nesta ordem:

1. Nota do verificador maior ou igual a 85.
2. Os cinco passes da seção 3b aprovados: editor-chefe, SEO, Google Search,
   design e copy. Cada um tem poder de veto. O passe de design sem screenshot
   real não conta como aprovado.
3. Arquivo do post criado e registrado em `src/data/posts/index.ts`.
4. Duas imagens geradas com foto real do escritório, nunca banco nem IA:
   `cover` em 3/2 sem texto e `ogImage` em 1200x630 com o título gravado.
4. `npm run build` sem erro. O build regenera o sitemap e pré-renderiza o
   `<head>` de cada rota automaticamente.
5. Commit e push na `main`. O GitHub Actions publica na `gh-pages`.
6. Deploy confirmado lendo o branch `gh-pages` cru, **não** o domínio. O
   domínio mente por até 1 hora por causa do cache.
7. **Purge do cache do Cloudflare.** Sem isso o Google e você continuam vendo
   a versão antiga. A zona ignora query string, então cache-buster não resolve.
   Dashboard > Caching > Configuração > Limpar tudo.
8. Verificação no domínio: status 200, `og:type=article` e `og:image` apontando
   para a capa do post.
9. Sitemap reenviado no Search Console (URL completa, não caminho relativo).
10. ~~Indexação solicitada na Inspeção de URLs.~~ Retirado em 20/12/2026: não
    existe API para página comum, e não é tarefa do Gabriel. O caminho
    automático é sitemap reenviado, IndexNow e link de corpo vindo de página
    indexada. Os passos 7 e 9 são feitos pelo `pos-deploy.yml` (seção 4b).

Depois do passo 10 não há mais nada a fazer: a URL entra na fila de rastreio
prioritário do Google e a indexação leva de dias a semanas. Voltar a inspecionar
a URL em 3 a 5 dias para confirmar o estado, e só então considerar o ciclo
encerrado.

**Limite diário do Search Console:** a solicitação de indexação tem cota. Em
uma execução que precise ressubmeter vários posts antigos, priorizar nesta
ordem: post novo, depois os que estão em "Descoberta, atualmente não indexada",
depois os reescritos. O resto fica para a execução seguinte.

---

## 4b. Pós-deploy automático (desde 29/09/2026)

> **Regra desde 20/12/2026, decisão do Gabriel: nenhuma tarefa operacional vai
> para ele.** Purga, sitemap, IndexNow, estado de indexação e desempenho são
> automáticos. O relatório do ciclo **não** tem "checklist pendente para o
> Gabriel" com purga, sitemap ou solicitação de indexação, mesmo que o prompt
> agendado ainda peça (este documento vence o prompt). Para ele só vão decisões
> que são dele (seção 5) e o que não tem automação possível, como foto nova do
> escritório. O prompt da rotina foi criado fora de sessão e não pode ser
> editado pelo agente: ajuste-o em claude.ai/code/routines quando der.

O workflow `.github/workflows/pos-deploy.yml` roda depois de cada deploy e faz,
pelo runner do GitHub, os passos 7 e 9 da definição de pronto: espera o Pages
publicar, purga o cache do Cloudflare e reenvia o sitemap. Também inspeciona
cada URL do sitemap no Search Console e escreve o estado de indexação no
Summary da execução. Roda sozinho terça e quinta às 06:17, antes do loop.
Setup e limites em `docs/pos-deploy.md`.

Como o loop usa isso, a cada ciclo:

- **Antes do passe 3**, abrir a execução mais recente do workflow
  "Pos-deploy (cache e Search Console)" pelas ferramentas do GitHub (lista de
  execuções do workflow `pos-deploy.yml` e log do job). Se a etapa "Relatorio
  de indexacao" rodou de verdade (não "pulado"), **ela substitui a busca
  `site:`** como fonte do estado de cada URL, e traz o estado exato ("Descoberta,
  atualmente não indexada" contra "Rastreada, atualmente não indexada"), que a
  busca `site:` não distingue e que decide a ação da seção 3b.
- **Depois do push**, conferir a execução disparada pelo deploy. Se as etapas
  de purge e sitemap aparecem como feitas no texto do log, registrar no
  relatório. Se falharam, reportar o erro do log como falha de automação a
  corrigir no código, nunca como tarefa manual do Gabriel.
- **Solicitar indexação não é mais item de ninguém.** Não existe API para página
  comum, e a regra acima tira o clique da mão do Gabriel. Post fora do índice se
  trata com o que é automático: link de corpo vindo de página já indexada,
  sitemap e IndexNow.
- **Desempenho sai do próprio workflow desde 20/12/2026**, etapa "Relatorio de
  desempenho" (`scripts/pos-deploy.py desempenho`), pela mesma conta de serviço do
  Search Console. Como o Summary é público, ela **nunca imprime impressões nem
  cliques**: só página, consulta e posição média, que qualquer pessoa vê
  pesquisando no Google. Traz as consultas em posição 8 a 30 (pauta de
  manutenção), as consultas na primeira página sem clique (reescrever title e
  excerpt) e se impressões ou cliques caíram mais de 30% semana contra semana
  (condição de escalar 4). Consultas com o nome da marca ficam de fora. O
  conector `searchconsole` do Windsor.ai deixou de ser necessário.

---

## 4c. Fotos e capas sem repetir (desde 29/09/2026)

O blog chegou a 9 posts com só 6 fotos, e três delas saíram em duas capas cada
(equipe-operacao, estudio e sala-reuniao). No `/blog` isso aparece como o mesmo
card duas vezes. O Gabriel mandou 4 fotos novas em 29/09. Regras a partir daqui:

- **Toda foto do banco está cadastrada em `carrossel/img/global/fotos.json`,
  com o ambiente dela.** Foto nova entra no cadastro antes de ir para capa.
- **Antes de escolher a foto, rodar `node carrossel/checar-fotos.mjs`.** Ele
  lista as fotos livres e as capas por ambiente. Duas fotos do mesmo ambiente
  ainda leem como repetição no card, então vale o ambiente com menos capas.
- **A ordem dos próximos posts já está decidida em `fotos.json`, chave
  `proximos_posts`:** primeiro `equipe-banner.webp` a 44% (og da
  `equipe-janela.webp` a 66%), depois `sala-reuniao-tijolo.webp` a 38% (og da
  mesma a 40%). Os dois recortes foram escolhidos olhando uma grade simulada do
  `/blog` contra as 9 capas. `equipe-janela` não serve de capa (o banner lê
  "rexxus" pela dobra do tecido, ou o logo NIKE de uma mochila fica no centro)
  e `estudio-mesa` também não (lê como mais uma sala vazia com mesa e TV).
- **Sem foto livre, a capa é gráfica, e isso não é mais condição de escalar
  (decisão do Gabriel em 20/12/2026: "pode fazer se necessário").** Nenhum outro
  recorte da sala de reunião nem do estúdio passa, e repetir foto continua
  proibido. Quando `checar-fotos.mjs` não mostrar foto livre com recorte
  aprovado, use um bloco `.cover grafica` em `slides-blog-covers.html`: fundo
  escuro de marca, brilho azul e um motivo geométrico (alvo, funil ou barras,
  modelos no comentário do CSS), **sem texto e sem marca grande no fundo** (com o
  logo do canto, leria como logo duplicado). Troque o motivo e o `--x/--y` a cada
  capa: o `checar-fotos.mjs` reprova duas capas gráficas seguidas com o mesmo
  motivo. O `ogImage` continua com foto (o og não aparece no `/blog`) e segue a
  regra de olhar o cartão gerado. Foto nova, quando o Gabriel mandar, volta a ter
  prioridade sobre a capa gráfica, mas a falta dela não para o ciclo nem vai para
  a notificação como pendência.
- **Foto nova sem recorte aprovado:** rodar
  `node carrossel/testar-enquadramento.mjs img/global/<foto>.webp`, que gera a
  folha com todas as faixas 3/2 e og rotuladas pelo y% do `background-position`,
  olhar a folha, escolher, e registrar em `fotos.json`.
- **O passe 4 inclui `node carrossel/checar-fotos.mjs` sem erro.** Ele reprova
  capa que repita foto além do limite ou use foto fora do cadastro.
- **Gerar as imagens sempre com `node carrossel/montar-capas.mjs` antes do
  `shot-covers.mjs`.** As fontes do cartão social agora ficam em
  `carrossel/fontes/`, e o montar embute fontes e logo no `.build.html`. Nunca
  voltar a puxar Google Fonts: o container não alcança, e o título sai com fonte
  de sistema sem erro nenhum.

Pedido de fotos para o Gabriel, quando chegar a hora: **na horizontal, e
enviadas como arquivo, não como foto do WhatsApp.** A capa é 3/2 e aproveita só
37% da altura de uma foto vertical, e o WhatsApp reduz tudo para 900x1600.
Ambientes que ainda não aparecem em capa nenhuma: recepção, fachada, copa,
alguém em ligação de fone, quadro com o funil.

---

## 5. Condição de escalar

Parar e perguntar ao Gabriel, sem decidir sozinho:

1. **Publicar qualquer número da Nexxus.** Preço, faixa de investimento,
   comissão, faturamento, número real de reuniões por SDR, taxa de no-show,
   nome de cliente. Publicar preço é decisão de posicionamento com efeito
   competitivo, e vira ativo permanente na SERP. *Esta condição já foi
   acionada: o artigo de custo pede a faixa de investimento aberta, que é a
   maior lacuna da SERP do nicho, e ficou de fora aguardando decisão.*
   *Assimetria registrada em 29/09/2026 e ainda aberta, movida para cá porque é
   decisão permanente e não estado de ciclo: o site já publica número próprio
   da Nexxus enquanto o loop está proibido de usar qualquer um deles. Em
   `/servicos`, via `roles` em `src/data/metodo.ts`, SDR de 15 a 25 reuniões por
   mês e conversão de agendamento de 10 a 25%, Hunter de 50 a 150 abordagens por
   dia e conversão de 5 a 12,5%, Closer de 3 a 4 reuniões por dia e conversão de
   venda de 15 a 30%; na home, via `resultStats`, mais de 600 empresas
   estruturadas e 60% de aumento médio em vendas. Esta condição nomeia
   justamente "número real de reuniões por SDR". Ou esses números já estão
   autorizados, e aí a trava que segura a faixa de investimento merece ser
   revista, ou escaparam, e aí o certo é retirá-los. O que não se sustenta é a
   assimetria: a maior lacuna da SERP do nicho segue fechada por uma regra que a
   própria home não cumpre. Nada foi alterado, é decisão de posicionamento.*
2. **Mudança de posicionamento ou de oferta.** Qualquer pauta que redefina o
   que a Nexxus vende, para quem, ou que crie uma promessa nova.
3. **Tema sensível ou com risco jurídico.** Pejotização, legislação
   trabalhista aplicada a caso concreto, comparação nominal com concorrente.
4. **Queda de desempenho sem causa clara.** Perda maior que 30% de impressões
   ou cliques semana contra semana, ou página que sai do índice.
5. **Ação manual ou aviso de segurança no Search Console.** Nunca tratar sozinho.
6. **Rubrica reprovando duas vezes seguidas na mesma pauta.** Sinal de que o
   tema não tem sustentação, e a decisão de matar a pauta é do dono.
7. **Custo de execução fora do combinado.** Se um ciclo exigir muito além do
   previsto, avisar antes de seguir.

Fora dessas sete situações, o loop decide e executa sozinho.

---

## 6. Armadilhas conhecidas desta stack

Registradas porque já custaram tempo:

- **Cache do Cloudflare com TTL de 1 hora e a zona ignorando query string.**
  Verificar deploy sempre pelo `raw.githubusercontent.com` no branch
  `gh-pages`, nunca pelo domínio.
- **Pagina branca depois de publicar (incidente de 27/08/2026).** Cada build
  troca o hash dos bundles. O deploy usava `force_orphan`, que apagava os
  antigos, e o Cloudflare segura HTML por ate dias alem do TTL declarado: o
  HTML velho pedia um bundle que ja nao existia e o site abria em branco.
  Corrigido com `keep_files: true` no workflow (assets antigos continuam
  publicados; limpar acumulo 1x por ano). Se acontecer de novo: rebuildar o
  commit da geracao quebrada num worktree (o hash reproduz identico) e copiar
  os assets para o branch gh-pages.
- **Capa cortada no card.** O card usa `aspect-[3/2]` com `object-cover`.
  Imagem 16/9 perde as laterais e come o texto gravado. Capa do site sempre em
  3/2 e sempre sem texto.
- **HTML cru sem corpo, a SPA invisível para o rastreador (achado de
  17/09/2026).** Por semanas o loop tratou "8 de 9 posts não indexados" como
  link interno fraco e foi adicionando link a cada ciclo. Não era isso. O
  `prerenderHeadPlugin` montava só o `<head>`: o HTML servido tinha 4,3 KB e o
  corpo era `<div id="root"></div>`. O Googlebot enfileira renderização de
  JavaScript, e em site de baixa autoridade essa fila demora, então ele indexava
  uma página sem texto e, pior, sem um único `<a href>`. A rede de links
  internos só existia depois da hidratação, ou seja, não existia para o rastreio.
  Corrigido: o plugin passou a escrever o corpo estático dentro de `#root`, a
  partir de `allPosts`, e o `createRoot` limpa os filhos ao montar, então o React
  segue dono da página. **Antes de culpar link interno, cheque o HTML cru:**
  `curl -s <url no gh-pages> | wc -c`. Menos de 5 KB num post significa que o
  rastreador não está recebendo conteúdo nenhum.
- **A home fora do laço de pré-renderização (achado de 22/09/2026).** O
  `prerenderHeadPlugin` montava as outras 13 rotas num laço e tratava a home
  num bloco separado no fim, que injetava só o corpo estático. Resultado: a
  home era a única página do domínio sem `canonical`, sem `og:title`,
  `og:description`, `og:url` e sem as tags do Twitter, e servia a description
  velha do `index.html` em vez da de `paginasSeo` (com travessão e com "e
  torcendo" no lugar de "e torcer"). É a página com mais chance de ser
  rastreada e a que distribui autoridade para o resto. Corrigido colocando `/`
  na mesma lista das demais, com o destino apontando para `dist/index.html` em
  vez de `dist/index/index.html`, que criaria URL duplicada. **Ao mexer no
  plugin, confira que as 14 rotas têm canonical:** `grep -rl 'rel="canonical"'
  dist --include=index.html | wc -l`.
- **Rede de links internos não é mais a explicação para não indexar.** Em
  22/09/2026 a contagem de links internos recebidos por post, lida do HTML cru
  do `gh-pages`, ficou entre 4 e 10 para os 9 posts. A rede está saturada.
  Adicionar mais link não move indexação e já custou semanas ao loop. Antes de
  culpar link, rode a contagem e olhe o que está pendente com o Gabriel.
  **E a contagem tem duas formas que dão números diferentes, então declare qual
  usou (achado de 17/11/2026).** Contando todo `<a ` o HTML cru dos 9 posts dá
  de 12 a 25, que é a série registrada pelos ciclos anteriores; contando só os
  internos (`<a [^>]*href="/`) dá de 12 a 18. As duas são leituras válidas e a
  diferença são os links externos para as fontes. Um ciclo que troque de método
  sem dizer vai ler a própria mudança de régua como queda da rede e voltar a
  adicionar link, que é exatamente o erro que esta armadilha existe para
  impedir. **A série comparável é a de todo `<a `.** De passagem, é essa
  contagem que mostra por que `tendencias-mercado-comercial-b2b` é o ativo mais
  fraco: seus 12 links são 12 internos e **zero externos**, ou seja o post não
  cita uma única fonte, enquanto os outros oito têm de 4 a 9 externos. Não é
  rede de links, é ausência de fonte, e é o critério de 20 pontos da rubrica.
- **Sitemap divergindo dos slugs reais.** Já aconteceu: as 3 matérias ficaram
  meses entregando 404 e redirecionamento ao Google. Hoje o sitemap é gerado no
  build a partir de `allPosts`, então não pode mais divergir. Não editar
  `public/sitemap.xml` na mão.
- **Meta tags duplicadas.** O `index.html` traz tags estáticas que vêm antes
  das do react-helmet. Por isso o build pré-renderiza o `<head>` por rota.
- **PowerShell corrompendo acento.** `Get-Content` sem `-Encoding UTF8` lê como
  ANSI e destrói os acentos ao regravar. Editar arquivo de código sempre com a
  ferramenta de edição, nunca reescrevendo o arquivo por script.
- **Verificar head num `serve -s dist` local dá falso negativo (achado de
  29/09/2026).** O `-s` liga o fallback de SPA: qualquer `/blog/<slug>` recebe o
  `dist/index.html` da home, não o `dist/blog/<slug>/index.html` que o build
  pré-renderizou. Como o `index.html` traz tags estáticas antes das do
  react-helmet, o `querySelector` lê a canonical e o `og:image` da home e o
  `og:type` como `website`, e parece que o post está errado. Não está: conferido
  no arquivo gerado e no `gh-pages`, a canonical é a do post e o `og:type` é
  `article`. Screenshot desse servidor vale, leitura de head não. Para head,
  ler o arquivo em `dist/blog/<slug>/index.html` ou o `gh-pages` cru.
- **Chromium no container do loop.** Não existe o Chrome do Windows aqui.
  Exportar `CHROME_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome` e
  `CHROME_NO_SANDBOX=1`, servir com `npx serve -s dist -l 4173` e apontar as
  capturas para `http://localhost:4173`.
- **Here-string do PowerShell quebra com aspas na mensagem de commit.** Usar
  `git commit -F arquivo.txt`.
- **A busca `site:` dá falso negativo neste domínio (achado de 01/10/2026).**
  `site:nexxusagencia.com.br` devolve zero resultado do domínio e cai em outras
  marcas "Nexxus", o que lê como "saiu do índice" e aciona a condição de escalar
  4 sem motivo. A ferramenta de busca do loop é um índice americano, não o
  `google.com.br`. O operador em si funciona: o controle
  `site:agendor.com.br/blog/terceirizacao-de-vendas` devolve aquela página exata e
  só o próprio domínio. **A sonda confiável é o título exato entre aspas mais
  "Nexxus"**, e com ela as páginas indexadas aparecem normalmente. Antes de
  declarar qualquer página fora do índice, repetir pela sonda de título e rodar o
  controle num domínio de terceiro para provar que o operador está funcionando
  naquela execução. Posição de SERP não se mede com esta ferramenta de jeito
  nenhum: ela devolve cerca de 9 resultados e de outro país, então a faixa de 8 a
  30 da seção 3b só sai do Search Console.
- **A sonda de titulo exato tambem oscila, e indexacao e inauditavel sem Search
  Console (achado de 06/10/2026).** A secao 6 ja registrava que `site:` da falso
  negativo neste dominio e indicava a sonda de titulo exato como alternativa
  confiavel. Ela nao e. Em 01/10 a sonda devolvia a home e
  `quanto-custa-terceirizar-time-de-vendas`; em 06/10, com o site **sem um unico
  commit de conteudo no meio**, devolveu zero para as 9 consultas e para a home,
  com o controle de terceiro funcionando na mesma execucao e sem nenhuma causa
  tecnica no `gh-pages` (`robots.txt` liberado, `index,follow`, canonical certa,
  sitemap com os 14 slugs reais, HTML cru de 11 a 26 KB). Ou seja: **2 e 0 saem
  do mesmo instrumento, na mesma semana, para o mesmo site.** Nao tratar queda
  da sonda como deindexacao nem acionar a condicao de escalar 4 por ela: antes,
  conferir `robots.txt`, `meta robots`, canonical e sitemap no `gh-pages`, e se
  estiverem limpos, a conclusao e que a medicao nao vale, nao que a pagina caiu.
  Indexacao com valor probatorio so vem do Search Console. **Confirmado em
  08/10/2026, e agora a serie e 2, 0 e 0 em oito dias sem um commit de conteudo
  no meio**, com o site tecnicamente limpo nas tres medicoes e o controle de
  terceiro funcionando nas tres. Dois zeros seguidos nao sao deindexacao
  progressiva: sao a leitura estavel de um instrumento quebrado. Nao usar o "2"
  de 01/10 como linha de base de nada.
- **A conclusao da etapa do Actions mente; so o texto do log conta (achado de
  06/10/2026).** No run 6 do `pos-deploy.yml` a etapa "Relatorio de indexacao"
  aparece com `conclusion: success` na API, e o ciclo quase registrou que o
  secret do Search Console finalmente existia. O log da mesma etapa diz
  "Relatorio de indexacao: **pulado**, falta o secret
  `GSC_SERVICE_ACCOUNT_JSON`", e o bloco `env` imprime os tres secrets vazios. O
  script sai com codigo 0 depois de avisar que pulou, e o GitHub chama isso de
  sucesso. **E pior no run 7, do mesmo dia: as quatro etapas de conteudo
  ("Esperar o Pages", "Purgar cache do Cloudflare", "Reenviar sitemap" e
  "Relatorio de indexacao") aparecem TODAS como `success`**, onde no run 6 duas
  delas ainda apareciam como "skipped". A execucao le verde de ponta a ponta sem
  ter purgado nada nem reenviado nada, e as quatro terminam no mesmo segundo,
  que e a assinatura do pulo. **Sempre ler o texto do log**, e conferir o bloco
  `env` para saber se o secret existe. Nunca concluir que a secao 4b passou a
  valer por causa da cor da execucao. **E a cor nao e nem estavel entre
  execucoes (achado de 08/10/2026):** no run 9, com a mesma configuracao e os
  mesmos secrets ausentes do run 7, tres das quatro etapas de conteudo voltaram
  a aparecer como "skipped" e so "Relatorio de indexacao" ficou `success`. Ou
  seja, a mesma condicao produziu run 6 com duas skipped, run 7 com quatro
  success e run 9 com tres skipped. A cor varia sozinha e nao carrega
  informacao: o texto do log e o bloco `env` sao a unica leitura.
  **E a oscilacao acontece dentro do mesmo dia, nao so entre ciclos (achado de
  15/10/2026):** o run 16 (agendado) trouxe tres etapas de conteudo skipped e o
  run 17 (disparado pelo push do mesmo ciclo, cerca de uma hora depois) trouxe
  as quatro `success`, sem nenhum commit tocando o workflow nem os secrets entre
  os dois, e com o log dos dois dizendo "pulado" e o `env` dos dois imprimindo
  os tres secrets vazios. Esse par e o contraexemplo mais curto possivel: nao
  sobra leitura em que a cor signifique algo. Quem for conferir a secao 4b num
  ciclo futuro deve ir direto ao texto do log e nem abrir a lista de etapas.
- **A execucao agendada do `pos-deploy.yml` atrasa horas, e por isso o passe 3
  nunca deve ler a execucao agendada mais recente (achado de 27/10/2026).** O
  workflow roda em `cron: '17 9 * * 2,4'` e o comentario do arquivo declara que
  "o relatorio fica pronto antes do loop das 07:00". Nao fica, e nao e episodio
  isolado: as quatro ultimas execucoes agendadas sairam de 4h55 a 7h41 depois da
  hora marcada (run 16 em 13/10 as 16:58 UTC, run 19 em 15/10 as 14:12, run 20
  em 20/10 as 14:20 e run 21 em 22/10 as 14:32, todas contra 09:17 UTC). Como o
  loop roda as 10:00 UTC, a execucao agendada do dia ainda nao existe quando o
  passe 3 procura por ela, e a mais recente disponivel e sempre a da rodada
  anterior. Adiantar o cron por um valor fixo nao resolve, porque o atraso e
  variavel. **E a faixa so cresce, agora em tres leituras seguidas: 8h09 em
  05/11, 8h20 em 12/11 (run 39) e 9h20 em 17/11 (run 42, agendado para 09:17 e
  saido as 18:37:07 UTC), o que poe a amplitude medida em 4h55 a 9h20.** **A quarta leitura nao continuou essa alta e a tendencia de crescimento cai (achado de 24/11/2026):** a agendada de 19/11 (run 45) saiu as 18:19:58 UTC contra 09:17, ou seja 9h02m58s, abaixo do recorde de 9h20. O que a serie descreve e oscilacao larga entre cerca de cinco e cerca de onze horas, nao crescimento monotono, e um ciclo futuro nao deve apresentar uma leitura alta como recorde novo sem conferir a anterior.
  **A quinta leitura passou de dez horas e e a maxima medida, conferida contra a
  anterior como esta armadilha manda (achado de 26/11/2026):** a agendada de
  24/11 (run 48) saiu as 20:11:32 UTC contra 09:17, ou seja 10h54m32s, acima dos
  9h20 de 17/11. A amplitude medida passa a ser de 4h55 a 10h54 e a serie das
  cinco ultimas leituras fica em 8h09, 8h20, 9h20, 9h02 e 10h54: a maxima subiu,
  e o 9h02 no meio mantem a leitura de oscilacao larga em vez de crescimento
  monotono, entao as duas correcoes convivem e nenhuma delas muda a consequencia
  operacional, que e a mesma desde 27/10. O
  atraso passou de um turno inteiro de trabalho e nenhum valor fixo de cron o
  cobre. Em todas as execucoes medidas ate aqui a agendada do proprio dia ainda
  nao existia quando o passe 3 foi procurar por ela. **A correcao e de
  metodo:** o workflow declara `workflow_dispatch`,
  entao no ciclo em que o `GSC_SERVICE_ACCOUNT_JSON` existir, disparar o
  workflow e ler o run que o proprio loop disparou.
  **E o `workflow_dispatch` ja vale agora, sem o secret: a frase anterior desta
  armadilha dizia que "enquanto o secret nao existir isso nao muda nada, porque
  a etapa pula de qualquer jeito", e isso esta errado (corrigido em
  03/11/2026).** Nao muda o *comportamento* do workflow, que pula igual, mas
  muda a *qualidade da evidencia*, que e o que o passe 3 precisa. Lendo a
  execucao agendada mais recente, o loop so consegue afirmar que o secret nao
  existia na rodada anterior, de 5 dias atras; disparando, afirma que o secret
  nao existe **hoje**, e de passagem contorna o atraso variavel do agendador sem
  depender de horario. Neste ciclo o run 26 foi disparado pelo proprio loop as
  10:08 UTC e deu a leitura do dia. Custa uma chamada. **Disparar o workflow e
  ler o run disparado passa a ser etapa fixa do passe 3**, nao algo reservado
  para o ciclo em que o secret aparecer.
  **E essa etapa fixa ficou inalcancavel de dentro da sessao: o classificador de
  permissao nega o dispatch (achado de 01/12/2026).** No ciclo 19 o
  `POST .../actions/workflows/pos-deploy.yml/dispatches` voltou com "Permission
  for this action was denied by the Claude Code auto mode classifier. Reason:
  [Destructive or Unwanted Actions]". Nao e egresso, e camada de permissao, e e a
  segunda trava do loop com natureza diferente da primeira. A regra do harness
  proibe reinsistir na mesma chamada, entao **o metodo do passe 3 passa a ser:
  tentar o dispatch uma vez e, se o classificador negar, ler a execucao agendada
  mais recente declarando a data daquela leitura**, que nao e a do dia.
  **E o prejuizo e muito menor do que parece, porque existe um terceiro gatilho
  que ninguem tinha nomeado: o `workflow_run`.** O `pos-deploy.yml` dispara
  sozinho depois do deploy, entao **o push do proprio ciclo produz uma leitura do
  dia, de graca, sem dispatch nenhum**. Foi o que aconteceu no ciclo 19: negado o
  dispatch, o run 52 nasceu do push as 10:13 e deu o estado dos tres secrets com
  data de hoje. A unica coisa que o dispatch fazia e que o `workflow_run` nao faz
  e dar a leitura **antes** do push, ou seja na hora do passe 3, em vez de depois
  do commit. Para decidir pauta isso nao muda nada, porque o estado dos secrets
  nao entra na decisao de pauta; muda so a ordem em que o relatorio aprende o
  numero. **Consequencia pratica: nao vale gastar chamada tentando o dispatch
  num ciclo que vai dar push de qualquer jeito.** Ler o run do `workflow_run`
  depois do push e suficiente, e o dispatch volta a fazer sentido so num ciclo
  que termine sem commit. Nao tratar isso como item novo da lista de impacto do
  dono: o egresso segue sendo o unico item que destrava publicar.
- **O `gh-pages` nao recebe commit novo quando o commit nao muda o `dist`, e a
  data velha dele nao e deploy quebrado (achado de 08/10/2026).** O head do
  `gh-pages` esta em "deploy: 10a437b..." datado de 22/09/2026, cinco commits de
  `main` atras, enquanto os deploys 104 a 107 todos deram success. Nao e defeito
  e nao e deploy perdido: desde 10a437b nenhum commit tocou `src/`, `public/` ou
  `index.html`, so `carrossel/`, `docs/`, `scripts/`, `.gitignore` e
  `.github/workflows`. O `dist` sai byte a byte igual e a action nao tem o que
  commitar. **A prova e o hash do bundle, nao a data:** o `dist/assets/index-*.js`
  gerado localmente e o que o `gh-pages` serve no `index.html` precisam ser o
  mesmo arquivo (conferido em 08/10: `index-DkF33cln.js` nos dois). Confirmar
  deploy pela data do `gh-pages` depois de um ciclo que so mexeu em documentacao
  leva a concluir que o site parou de publicar, e nao parou.
- **O host de log do Actions nao passa pelo egresso (achado de 06/10/2026).** O
  `logs_url` que a API devolve aponta para
  `productionresultssa15.blob.core.windows.net`, que a politica de rede nega
  como qualquer outro host fora do GitHub, entao `curl` naquela URL falha. Ler
  log de job pela propria ferramenta do GitHub, pedindo o conteudo, nunca por
  download da URL assinada.

- **O `WebFetch` nao e fetch pelo servidor, ele resolve DNS no container
  (achado de 13/10/2026).** Parecia a saida obvia para o bloqueio de egresso, e
  por seis ciclos ninguem testou: se o `WebFetch` buscasse a pagina pela
  infraestrutura da Anthropic em vez do container, devolveria o texto da pagina
  e resolveria de uma vez os criterios de 20 e de 12 pontos, que sao os dois que
  a falta de egresso reprova. Nao e assim. `WebFetch` numa URL de concorrente
  falha com `getaddrinfo ENOTFOUND <host>`, erro de resolucao de nome dentro do
  container, no mesmo egresso que nega o `curl`. **As tres vias de leitura estao
  testadas e fechadas:** `curl` da 403 no CONNECT, `WebFetch` da ENOTFOUND e o
  `WebSearch` responde mas so com resumo parafraseado por um modelo, que o
  criterio de 20 pontos proibe como fonte. Nao gastar ciclo testando isso de
  novo: so a mudanca de Network access abre.
- **A sessao do loop comeca em detached HEAD, e o push rejeitado nao e divergencia
  (achado de 13/10/2026).** O container clona o repo e deixa o HEAD solto no
  commit clonado, enquanto o branch local `main` fica parado num commit antigo
  (neste ciclo, cinco atras). Commitar funciona normalmente, mas
  `git push -u origin main` empurra o **branch local**, nao o HEAD, entao o
  GitHub responde "non-fast-forward: pushed branch tip is behind its remote
  counterpart" e parece que o remoto andou e o ciclo precisa de `git pull`. Nao
  precisa: o remoto estava exatamente no pai do commit novo. A leitura certa e
  `git status -sb`, que imprime `## HEAD (no branch)`, e a correcao e apontar o
  branch para o commit antes de empurrar: conferir com
  `git merge-base --is-ancestor main HEAD` e entao `git checkout -B main <sha>`.
  Nunca resolver isso com `git pull` as cegas nem com force-push.
  **O detached HEAD e intermitente, nao e como a sessao sempre comeca (achado de
  15/10/2026).** Neste ciclo `git status -sb` imprimiu `## main...origin/main` e
  `HEAD`, `main` e `origin/main` estavam todos no mesmo commit, ou seja, a
  sessao comecou limpa no branch e o push nao precisou de correcao nenhuma.
  Entao o `git checkout -B main <sha>` acima e remedio para quando o sintoma
  aparece, nao etapa fixa do ciclo: **ler `git status -sb` primeiro** e so
  corrigir se a saida disser `## HEAD (no branch)`. Aplicar o remedio as cegas
  num ciclo que comecou no branch nao quebra nada, mas mascara qual dos dois
  estados a sessao recebeu, e e justamente isso que se quer medir.

- **Medir indexacao nao depende do secret do Actions: o conector
  `searchconsole` do Windsor.ai e um caminho de um clique (achado de
  29/10/2026).** Por nove ciclos o `GSC_SERVICE_ACCOUNT_JSON` foi tratado como
  caminho unico para o Search Console, e a secao 4b depende dele. Mas o
  `searchconsole` esta no catalogo do Windsor.ai, que ja e um MCP conectado a
  sessao do loop, e `get_connector_connect_info` com `searchconsole` devolve uma
  URL de OAuth pronta para o Gabriel autorizar: `auth_type: oauth`, sem campo de
  credencial e sem service account para criar. **A URL carrega token de conta e
  o repositorio e publico, entao ela nunca entra neste arquivo nem em Summary de
  Actions:** gerar na hora com a ferramenta e entregar no relatorio do ciclo. Na
  autorizacao, logar na conta Windsor.ai a que o assistente esta conectado,
  escolher a conta Google com acesso a propriedade, marcar a permissao de Search
  Console e selecionar o site antes de concluir. Depois, confirmar com
  `get_connectors`: se nao aparecer conta em `searchconsole`, a conexao nao
  terminou. Isso destrava **medicao** (a faixa de 8 a 30 e o estado de indexacao
  com valor probatorio) e **nao** destrava o egresso: a rubrica segue com teto de
  68 sem o Network access. Sao problemas separados, e confundir os dois foi o que
  manteve a medicao parada esperando o secret.
- **A degradacao do controle de terceiro da sonda e progressiva, nao episodica
  (achado de 29/10/2026).** O controle `site:` num dominio de terceiro servia
  para provar que o operador estava funcionando na execucao. Ele piorou
  monotonicamente em tres leituras: em 06/10 e 15/10 devolvia a pagina certa e
  so resultados do proprio dominio, em 27/10 vazou tres dominios de terceiros, e
  em 29/10 vazou cerca de dez, ainda com a pagina certa em primeiro lugar. Ou
  seja, a ultima checagem de sanidade da sonda nao esta apenas ruidosa, esta
  piorando a cada leitura, e nao vale mais como prova de nada. Nao gastar ciclo
  refinando a sonda: a medicao com valor probatorio e o Search Console, e o
  caminho para ele esta na armadilha acima.

- **O ambiente do loop e legivel e editavel de dentro da propria sessao, e onze
  ciclos pediram em prosa o que cabia num pedido de aprovacao (achado de
  05/11/2026).** Todas as secoes 7 anteriores escreveram o item 1 da lista de
  impacto como "Network access, no menu do ambiente, em Edit", ou seja, uma
  tarefa que o Gabriel teria de executar navegando sozinho num menu, com o loop
  limitado a descrever o caminho. Isso esta errado desde o comeco: a sessao tem
  `get_environment`, que neste ciclo devolveu o ambiente `Default` com
  `network.type: limited`, `allowed_hosts: []` e, o que importa,
  **`editable_by_you: true`**; e tem `update_environment`, que nao altera nada
  por conta propria e cuja chamada **e** o pedido de permissao: o Gabriel recebe
  um prompt de aprovacao com a lista exata de hosts ja preenchida e decide com
  um toque. O pedido deixa de ser "abra o menu do ambiente e digite onze
  dominios" e passa a ser "aprove ou recuse". Mesma classe de erro do achado de
  03/11 sobre o `workflow_dispatch`: uma alavanca a uma chamada de distancia que
  ficou onze ciclos sem ser testada porque o documento a descrevia como externa
  ao loop. **Propor a liberacao por `update_environment` passa a ser etapa do
  ciclo enquanto o egresso estiver fechado**, uma vez por execucao e sempre no
  fim, depois do commit e da notificacao, porque o prompt fica pendente numa
  sessao sem ninguem olhando e nao se deve arriscar travar o resto da execucao
  nele. Duas leituras importantes: o ambiente do loop e o `Default`, entao e
  nele que a liberacao precisa entrar para valer nas execucoes agendadas
  seguintes (criar um ambiente novo daria rede a esta sessao e deixaria a
  proxima terca de volta no bloqueio); e **recusa automatica em sessao sem
  humano nao e decisao do Gabriel**, e nao deve ser registrada como tal.
- **O pedido de aprovacao e canal sincrono e nao alcanca execucao desacompanhada,
  entao `update_environment` nao substitui a prosa do relatorio (achado de
  10/11/2026).** O ciclo 12 registrou como achado que o ambiente era editavel de
  dentro da sessao e concluiu que o pedido deixava de ser "abra o menu e digite
  onze dominios" e passava a ser "aprove ou recuse". A chamada foi feita naquele
  ciclo. Cinco dias depois, `get_environment` devolve o mesmo `Default` com
  `network.type: limited` e `allowed_hosts: []`: a liberacao nao entrou. A leitura
  certa nao e que o Gabriel recusou, e sim que **ninguem foi perguntado**. Um
  prompt de permissao existe enquanto a sessao existe e precisa de alguem dentro
  dela no instante em que dispara; este loop roda sozinho as 10:00 UTC e a sessao
  termina. O prompt nao deixa rastro que o Gabriel possa responder depois. Ja a
  mensagem de commit, o relatorio e a notificacao por push sao assincronos e
  persistem. Ou seja, a conclusao do ciclo 12 estava invertida: para execucao
  desacompanhada o `update_environment` e canal **pior** que a prosa, nao melhor,
  porque custa uma chamada e nao produz nada que o Gabriel veja. Mantido como
  etapa final do ciclo por uma razao so, somar leituras, e nunca mais descrito
  como "o pedido chegando ao Gabriel". Vale para qualquer prompt de aprovacao,
  `request_credential` incluido. **E a recusa trouxe o remedio, que nenhum ciclo
  tinha:** a propria mensagem de refusa diz que a chamada foi recusada porque
  ninguem estava presente e que um humano pode autorizar **iniciando esta rotina
  por "Run now" e respondendo o pedido dentro daquela execucao**, ou mudando a
  configuracao no menu do ambiente. Existe portanto um caminho em que o prompt
  alcanca o Gabriel, e nao e a execucao agendada: e uma execucao que ele mesmo
  dispara e acompanha. Entra na lista de impacto como alternativa ao menu, e e a
  unica forma de a liberacao chegar sem ele navegar em Settings.
  **E a recusa e deterministica, entao a chamada deixa de ser etapa fixa (achado
  de 12/11/2026).** O ciclo 13 manteve o `update_environment` no fim do ciclo
  "por uma razao so, somar leituras". O ciclo 14 somou a segunda leitura e ela
  veio identica: mesma recusa automatica por nao haver pessoa presente, mesmo
  texto e mesmo remedio nomeado, alem de uma instrucao explicita no retorno para
  nao reinsistir nem procurar outro caminho. Duas leituras iguais sobre um canal
  cuja natureza ja esta entendida nao somam informacao nenhuma. **Entao a chamada
  sai das etapas fixas do ciclo:** o que precisa acontecer toda execucao e
  entregar os onze hosts e os dois caminhos (menu do ambiente, ou "Run now" com
  aprovacao dentro da execucao) pelos canais que persistem, que sao a mensagem de
  commit, o relatorio e a notificacao por push. Um ciclo futuro so volta a chamar
  se algo mudar na natureza do canal, por exemplo se a rotina passar a rodar
  acompanhada. Isso nao e conclusao sobre a vontade do Gabriel, que segue sem ter
  sido perguntado por este caminho.
  **E foi exatamente isso que mudou: a recusa nao era deterministica, era
  consequencia de ninguem estar presente, e o remedio que o ciclo 13 nomeou
  funciona (achado de 09/12/2026).** A sessao do ciclo 12, de 05/11, foi
  suspensa no meio do turno e **retomada em 09/12 com alguem dentro dela**. A
  chamada de `update_environment` feita nessa retomada **nao foi recusada**:
  devolveu `updated: true` com os onze hosts em `allowed_hosts_after`, e
  `get_environment` em seguida mostra o `Default` com os onze em
  `network.allowed_hosts`, ou seja a liberacao entrou no ambiente armazenado,
  que e o que toda sessao futura usa. Conferido por `curl` com controle, a
  leitura mais importante que esta armadilha ja teve: `www.google.com` 200,
  `www.agendor.com.br` 200, `www.meetime.com.br` 200, `rdstation` e `sebrae`
  301, e `blog.hubspot.com`, que **nao** esta na lista, segue em `000`. A lista
  esta valendo exatamente nos dominios aprovados. `www.ibge.gov.br` responde
  403, que e o proprio IBGE recusando o user agent do `curl` e nao bloqueio de
  rede: trocar o user agent ou usar outra fonte resolve, e isso nao e problema
  de egresso. **Correcao do registro:** o que os ciclos 13 e 14 mediram nao foi
  um canal que recusa sempre, foi um canal que exige presenca humana no instante
  do prompt, e as duas leituras "identicas" deles eram as duas sem ninguem
  presente. A conclusao de tirar a chamada das etapas fixas **continua certa
  para execucao agendada e desacompanhada**, e nao deve ser revertida: o que
  muda e que o caminho "sessao acompanhada responde o pedido" deixou de ser
  hipotese e passou a ser o jeito como a liberacao de fato aconteceu, depois de
  vinte e um ciclos pedindo em prosa.
- **A busca por alavancas dentro do loop esta encerrada, e o resto da lista de
  impacto e externo por natureza (achado de 10/11/2026).** A secao 7 do ciclo 12
  mandou perguntar que outras linhas da lista de impacto estavam escritas como
  tarefa do Gabriel sem nunca terem sido testadas de dentro. Enumerado, o saldo e
  zero. O item 2, autorizar o `searchconsole` do Windsor.ai, exige consentimento
  OAuth em navegador logado: de dentro, `get_connector_connect_info` so produz a
  URL, e produzir a URL ja era o que o loop fazia. O item 3, os tres secrets do
  Actions, exige o **valor** de credenciais que nao existem no container e que o
  loop nao pode fabricar, entao escrever o secret nao e a parte que falta.
  `request_credential` para `api.cloudflare.com` seria a alavanca adjacente, e cai
  na armadilha acima por ser o mesmo canal sincrono, alem de ser purga de cache,
  que o prompt agendado proibe explicitamente de tentar. E a linha nao numerada,
  espacar o agendamento, e a unica inteiramente ao alcance do loop
  (`update_trigger` existe e funciona) e segue deliberadamente intocada, porque
  mexer no agendamento sem ordem do Gabriel seria decidir por ele. Dois ciclos
  acharam alavanca real a uma chamada de distancia, o `workflow_dispatch` em
  03/11 e o `update_environment` em 05/11; este enumerou o que sobrou e nao achou
  nenhuma. Nao reabrir essa busca em ciclo futuro.
- **O atraso do agendador passou de um dia inteiro e por isso caiu num dia que o
  `cron` nao fira (achado de 03/12/2026).** Todas as leituras anteriores desta
  armadilha, de 27/10 a 26/11, mediram atrasos de 4h55 a 10h54 e **todas
  dispararam no proprio dia do slot**. O run 54 quebra as duas coisas: tem
  `event: schedule`, disparou em **quarta, 02/12 as 06:58:21 UTC**, e o `cron` e
  `17 9 * * 2,4`, ou seja terca e quinta, nunca quarta. O slot que ele serve e o
  de **terca 01/12 as 09:17 UTC**, logo o atraso e de **21h41m21s**, mais que o
  dobro dos 10h54 de 24/11, que era a maxima. Conferido contra a leitura anterior
  antes de ser classificado, como esta armadilha manda, e conferido tambem que
  nao existe execucao agendada entre o run 51 (26/11) e o run 54 (02/12), ou seja
  o slot de 01/12 nao foi servido por outro run nem pulado. A amplitude medida
  passa a ser de **4h55 a 21h41**.
  **A consequencia nova nao e o numero, e a data.** Um ciclo futuro que leia
  `event=schedule`, veja uma quarta-feira e compare com o `cron` vai concluir que
  alguem mexeu no agendamento, ou que existe um segundo `cron`, e vai procurar
  defeito onde nao tem. Nao tem: e o mesmo atraso de sempre, grande o bastante
  para atravessar a meia-noite. **A leitura certa e mapear cada execucao agendada
  ao slot imediatamente anterior a ela, nunca a data em que disparou**, e so
  entao calcular o atraso. E a consequencia operacional e a mesma desde 27/10,
  agora mais forte: o run do slot de 01/12 nasceu 20h52 **depois** do loop de
  01/12 que deveria le-lo, ou seja nao chegou nem a tempo do ciclo seguinte ao
  seu. O comentario dentro do `pos-deploy.yml`, que ainda declara que "o
  relatorio fica pronto antes do loop das 07:00", segue errado e agora por uma
  margem de quase um dia.
  **E o atraso parou de oscilar: duas leituras seguidas a tres segundos uma da
  outra (achado de 08/12/2026).** Esta armadilha vinha descrevendo "oscilacao
  larga" entre 4h55 e 21h41, e a leitura de 03/12 apresentou o 21h41 como salto
  isolado. As duas ultimas execucoes agendadas dizem outra coisa: o run 54 serve
  o slot de terca 01/12 as 09:17 e disparou em 02/12 as 06:58:21, ou seja
  21h41m21s, e o run 57 serve o slot de quinta 03/12 as 09:17 e disparou em
  04/12 as 06:58:18, ou seja 21h41m18s. **Tres segundos de diferenca entre duas
  leituras consecutivas nao e oscilacao, e deslocamento fixo:** o agendador esta
  entregando o run as 06:58 do dia seguinte ao slot, nao numa faixa aleatoria.
  Nao ha causa conhecida para a mudanca de regime, e duas leituras nao fecham
  uma serie, entao um ciclo futuro deve conferir a terceira antes de tratar o
  deslocamento fixo como permanente.
  **E a consequencia operacional muda de sinal, o que corrige a leitura de
  03/12.** Aquele ciclo concluiu que o run "nao chegou nem a tempo do ciclo
  seguinte ao seu". Com o deslocamento de 21h41 ele chega: o slot de terca sai
  quarta as 06:58, bem antes do loop de quinta as 10:00, e o slot de quinta sai
  sexta as 06:58, antes do loop da terca seguinte. **Ou seja a execucao agendada
  serve o ciclo seguinte, nunca o proprio.** Isso nao reabre o `workflow_dispatch`,
  que segue negado pelo classificador e segue dispensavel: num ciclo que da push,
  o `workflow_run` continua dando a leitura mais fresca e amarrada ao HEAD. O
  comentario dentro do `pos-deploy.yml` segue errado, e agora erra por um dia
  inteiro em vez de por uma faixa.

- **"Rastreada, mas nao indexada" um dia depois do rastreio nao pede reescrita
  (achado de 08/12/2026).** A secao 3b prescreve, para esse estado, "o Google
  achou o conteudo fraco ou redundante, reescrever com informacao que nao existe
  na SERP". A prescricao esta certa para um estado assentado e **errada para um
  rastreio recem-feito**. Em 07/12 a URL
  `/blog/quanto-tempo-terceirizacao-comercial-da-resultado` estava em "Detectada,
  mas nao indexada" e a indexacao foi solicitada a mao; em 08/12 o relatorio do
  Search Console a traz em "Rastreada, mas nao indexada no momento" com
  `Ultimo rastreio` em 07/12 as 18:22 UTC. Os dois fatos sao o mesmo fato: o
  pedido funcionou, o Google buscou a pagina e esta decidindo. O post tem 3.120
  palavras, 23.730 bytes de HTML cru, 6 fontes externas e 13 links internos, ou
  seja nao e fraco por nenhuma medida que o loop saiba medir. Reescrever um post
  um dia depois do rastreio **reinicia a avaliacao e destroi o sinal em curso**,
  alem de mexer no `updated` sem motivo. A regra: antes de aplicar a prescricao
  de "Rastreada", olhar o campo `Ultimo rastreio` do relatorio; se o rastreio
  tem menos que os 3 a 5 dias que a secao 4 manda esperar, a acao e **esperar e
  reinspecionar**, nao reescrever. A prescricao de reescrita vale para a URL que
  segue em "Rastreada" depois de a janela fechar.
  **E a confirmacao veio dentro do mesmo ciclo, em menos de duas horas.** O run
  66, que o push deste ciclo disparou as 10:17 UTC de 08/12, traz a mesma URL em
  **"Enviada e indexada"**, com `Ultimo rastreio` identico ao da leitura anterior
  (07/12 as 18:22:07), ou seja o Google decidiu indexar entre as duas leituras
  sem rastrear de novo. O relatorio fechou em **15 de 15 URLs com veredito
  PASS**. Aplicar a prescricao de "Rastreada" ao pe da letra teria reescrito, e
  mexido no `updated` de, um post que o Google estava indexando naquele instante.
  Esta armadilha nasceu de um raciocinio e foi confirmada por medicao no mesmo
  dia: **"Rastreada" com rastreio recente e estado de transito, nao de veredito.**
- **O SERP do Google e ilegivel de dentro do container, mesmo com `www.google.com`
  liberado (achado de 15/12/2026).** O host esta na lista desde 09/12 e responde
  `200`, entao parecia que o passe 2 finalmente poderia ler a SERP real em pt-BR
  em vez de depender do `WebSearch`, que e indice americano. Nao pode, por dois
  motivos independentes e nenhum deles e rede. Por `curl`, `/search` devolve 96 KB
  de pagina sem resultado nenhum: e o shell de JavaScript, com `<noscript>`
  mandando para `/httpservice/retry/enablejs`, e zero `href` de resultado. Por
  Chromium, que executa o JavaScript, a navegacao termina em
  `https://www.google.com/sorry/index`, com o texto "Nossos sistemas detectaram
  trafego incomum na sua rede de computadores": o IP do container e de datacenter
  e cai no captcha. Os dois caminhos foram testados na mesma execucao. **Nao
  gastar ciclo tentando ler SERP daqui**, nem concluir que liberar mais host
  resolve: o que falta nao e permissao de rede, e um IP residencial e um captcha
  resolvido. A ordem de posicao continua vindo so do Search Console, como a
  armadilha de 01/10 ja dizia, e a identificacao de *quem* ranqueia continua
  saindo do `WebSearch`, que serve para achar as URLs e nao para ler o conteudo
  delas.
- **A lista de hosts decide a pauta, e isso apareceu pela primeira vez neste
  ciclo (achado de 15/12/2026).** O criterio de 12 pontos manda abrir os tres
  primeiros organicos do termo. Para o termo escolhido, os que ranqueiam sao
  `wesow.com.br`, `nextleads.com.br`, `contactsdr.com.br` e `www.b2bstack.com.br`,
  e os quatro respondem `000` com `connect_rejected` do proxy. Sobraram as duas
  paginas do `www.agendor.com.br`, que foram abertas e lidas de verdade. Ou seja o
  criterio foi cumprido contra **um** concorrente real, nao tres, e o ciclo
  registrou isso em vez de apresentar resumo de busca como leitura. A
  consequencia para quem vier depois: ou a lista de hosts cresce, ou a escolha de
  pauta passa a ser enviesada para termos em que Agendor e Meetime ranqueiam, que
  e o oposto de escolher pauta por lacuna de SERP. `www.rdstation.com`, pedido no
  ciclo anterior, **continua fora** e segue devolvendo `403`.
- **As etapas de purga e sitemap do `pos-deploy.yml` pulam na execucao agendada
  por motivo estrutural, nao por oscilacao (correcao de 15/12/2026).** A
  armadilha de 06/10 a 15/10 registrou que a cor das etapas varia sozinha entre
  execucoes com a mesma configuracao, e mandou ler so o texto do log. Ler o texto
  do log continua certo. O que mudou e que agora existe causa visivel no proprio
  arquivo: a etapa "Esperar o GitHub Pages publicar" tem
  `if: github.event_name != 'schedule'`, e as tres etapas seguintes dependem de
  `steps.pages.outcome == 'success'`. Logo, **toda execucao agendada pula purga,
  sitemap e IndexNow por desenho**, e so a execucao nascida do `workflow_run`
  faz esse trabalho. Conferido nos dois runs deste ciclo: no run 72 (agendado) as
  tres aparecem skipped, e no run 71 (`workflow_run`) o log diz "Cloudflare:
  cache da zona purgado", "Sitemap ... reenviado ao Search Console" e "IndexNow:
  15 URLs enviadas". Nao ler skipped em execucao agendada como secret faltando.
- **O deslocamento fixo de 21h41 nao se confirmou na terceira leitura (achado de
  15/12/2026).** A armadilha de 08/12 mediu os runs 54 e 57 a tres segundos um do
  outro, 21h41m21s e 21h41m18s depois do slot, concluiu "deslocamento fixo, nao
  oscilacao" e pediu expressamente que um ciclo futuro conferisse a terceira
  leitura antes de tratar isso como permanente. Conferida: o run 72 tem
  `event: schedule` e disparou em **sexta, 11/12 as 02:40:45 UTC**. Mapeado ao
  slot imediatamente anterior, quinta 10/12 as 09:17 UTC, o atraso e de
  **17h23m45s**, e nao 21h41. Tres leituras seguidas dao 21h41, 21h41 e 17h24:
  **a hipotese de deslocamento fixo cai** e volta a leitura de oscilacao larga,
  agora com amplitude medida de 4h55 a 21h41. A consequencia operacional nao muda
  e e a mesma desde 27/10: a execucao agendada nao serve o proprio ciclo, e quem
  precisa do estado do dia le o run que o `workflow_run` dispara depois do push.
  O comentario dentro do `pos-deploy.yml` que declara "nas duas ultimas leituras
  entregou as 06:58 UTC do DIA SEGUINTE" ficou desatualizado por esta leitura.

---

## 7. Estado atual (31/12/2026)

- **Quarto ciclo seguido de manutencao.** Relatorio lido: run 88 (agendado, slot de
  terca 29/12, disparado as 17:19 UTC), janela de 29/11 a 26/12, a mesma do run 86.
  Indexacao **17 de 17 PASS**, impressoes e cliques estaveis. Nada a recuperar.
- **Pauta: "terceirizar marketing ou contratar equipe" (10,4) e "terceirizacao de
  marketing" (15,2)** em `terceirizacao-comercial-ou-agencia-de-marketing`. O post
  comparava agencia com comercial terceirizado e nao respondia agencia contra equipe
  propria. Entraram tres H2: "Terceirizar marketing ou contratar equipe propria?"
  (tabela de quatro modelos), "Quanto custa terceirizar o marketing, comparado com
  contratar?" e "Terceirizacao de marketing: o que precisa ficar dentro de casa?",
  mais duas perguntas no FAQ e o dado de SLA na secao "contratar as duas". Excerpt
  novo (154), `updated` 31/12, `readingMinutes` 13, title e capa intactos. Cerca de
  3.100 palavras, acima do alvo de 2.200, que e de post novo. Nota **92**.
- **Fonte nova e legivel: Panoramas RD Station 2026** (dados de 2025), em
  `www.rdstation.com/pesquisas/panoramas-rd-station/edicao-2026/`. Capitulos lidos:
  `marketing/maturidade-operacional` (47% sem ajuda externa, 28% agencia, 18%
  freelancer, 7% os dois), `agencias-consultorias/clientes` (ticket medio),
  `agencias-consultorias/cenario` (58% com desligamento) e `conexao-marketing-vendas`
  (62% sem SLA; 39% contra 20% de meta batida). O capitulo `vendas/` nao foi lido e
  pode servir a outros posts. A queda de "fee mensal fixo" de 74% para 32% **nao foi
  usada**: a base da pergunta parece ter mudado entre as edicoes.
- **SERP:** lidos dois concorrentes, nao tres. `agendor.com.br/blog/marketing-de-conteudo-contratar-agencia-ou-montar-uma-equipe-interna`
  e `rdstation.com/blog/marketing/montar-equipe-marketing-empresa` (2020): zero tabela
  e zero valor em reais nos dois. `neilpatel.com`, `labra.com.br`, `edialog.com.br`,
  `www.v4company.com` e `marketplace.rdstation.com` deram `connect_rejected`.
- **Links:** o bloco novo aponta para `quanto-custa-terceirizar-time-de-vendas`, e
  `terceirizar-ou-estruturar-comercial-interno` passou a apontar para o post com a
  ancora "terceirizar o marketing ou contratar equipe" (`updated` dele nao mudou).
- **Posicionamento:** o artigo nao diz se a Nexxus faz ou nao marketing. Nenhum
  numero proprio da Nexxus publicado; o salario de R$ 4.000 esta rotulado como
  ilustrativo.
- Passe 4 com screenshot real (card, topo, tres tabelas, secoes novas e FAQ, 1440 e
  390): pagina sem rolagem horizontal, tabelas de 544px rolando no wrapper no mobile.

**Leitura depois do push (run 89, `workflow_run` de 71fd0fb, 31/12):** cache purgado,
sitemap reenviado, IndexNow com 17 URLs, **17 de 17 PASS**. Janela de 01/12 a 28/12.
**Escalar 4 reaberto:** "Cliques: QUEDA MAIOR QUE 30%" em 22 a 28/12 contra 15 a
21/12, impressoes estaveis e nenhuma pagina fora do indice. A semana tem Natal, causa
provavel e nao provada; a leitura anterior (20 a 26/12) dizia estavel. Reler no
primeiro relatorio com janela inteira em janeiro antes de mexer em algo por isso.
Posicoes ANTES da mexida de hoje fazer efeito: "terceirizar marketing ou contratar
equipe" 10,7, "terceirizacao de marketing" 14,3 (12,5 sem acento) e "marketing
terceirizado para empresas" 11,7, nova e no mesmo post. "operacao comercial" 12,8 (era
13,6, e 15,4 antes de 24/12). "terceirizacao comercial" 10,1, sem mudanca. Consulta
nova fora de post: "terceirizacao de prospeccao" 17,2 caindo na listagem `/blog`, sinal
de que nenhum post a responde com clareza: avaliar como pauta.

**Proximo ciclo (primeiro de janeiro):** decidir o "em 2026" do title de
`quanto-custa-terceirizar-time-de-vendas`, que envelhece na virada, e conferir se as
mexidas de 24, 29 e 31/12 moveram posicao. Consulta da faixa ainda sem mexida:
"terceirizacao do ciclo de receita" (23,1) em
`quanto-tempo-terceirizacao-comercial-da-resultado`.

## 7a. Estado anterior (29/12/2026)

- **Terceiro ciclo seguido de manutencao.** O relatorio mais novo e o run 85
  (agendado, slot de quinta 24/12, disparado 24/12 as 16:32 UTC), com a mesma
  janela do run 83 (desempenho de 24/11 a 21/12, semana de 15 a 21/12 contra a
  anterior). Ou seja, nao ha dado novo desde o ciclo de 24/12, e as mexidas de
  22/12 ("meta para 2027") e 24/12 ("operacao comercial") ainda nao aparecem em
  janela nenhuma. Indexacao: **17 de 17 PASS**.
- **Pauta: "terceirizacao comercial" (10,5, era 11,4 e 13,4)** em
  `quanto-custa-terceirizar-time-de-vendas`, que tambem aparece em 25,3 para
  "terceirizacao de vendas" sem ter essa expressao uma unica vez no texto. O
  ciclo de 24/12 perguntou se o alvo era esse post ou um post novo de definicao.
  Decisao: o Google ja escolheu esta URL para os dois termos, e um post novo de
  definicao disputaria com ela. Entrou um H2 "O que e terceirizacao comercial e o
  que entra no preco?" com a definicao nas duas primeiras frases (incluindo
  "terceirizacao de vendas" e "outsourcing comercial"), tabela dos quatro formatos
  (pre-vendas, squad SDR e closer, operacao completa, representante) por o que o
  fornecedor entrega, quem fecha e como cobra, a leitura de custo de cada formato,
  e pergunta nova no FAQ. Excerpt reescrito (156) com o termo na frente, keyword
  nova, `updated` 29/12, `readingMinutes` 12. **Title intacto**, ainda "em 2026":
  trocar o ano pede fonte de encargos 2027 legivel, e `contaja.com.br` e
  `calculabrasil.com` seguem fora da lista de hosts. Rever no primeiro ciclo de
  janeiro.
- **SERP:** abertos `agendor.com.br/blog/outsourcing-comercial` e
  `/terceirizacao-de-vendas` (zero tabela, zero "SDR", zero "closer", nenhum diz
  quem fecha a venda em cada modelo). `v4company.com` (a lista libera o host sem
  www, o site redireciona para `www.`) e `mercadopago.com.br` deram
  `connect_rejected`.
- **Links:** o bloco novo aponta para `quem-fecha-a-venda-prospeccao-terceirizada`
  e `por-que-terceirizar-operacao-comercial`; a ancora em
  `terceirizar-ou-estruturar-comercial-interno` (29,1 em "terceirizacao de vendas")
  passou a "quanto custa a terceirizacao de vendas", para mandar o termo ao post
  de custo e nao disputar com ele.
- **Escalar 4 segue aberto sem leitura nova:** o run 85 repete "Cliques: QUEDA
  MAIOR QUE 30%" porque e a mesma janela do run 83/84. Nao conta como terceira
  leitura.
- Passe 4 com screenshot real (card em `/blog`, topo, as duas tabelas e o FAQ,
  1440 e 390): pagina sem rolagem horizontal, tabelas de 544px rolando no wrapper
  no mobile, chip unico. Nenhum numero proprio da Nexxus publicado.

**Leitura depois do push (run 86, `workflow_run` de 1f0d113, 29/12):** cache
purgado, sitemap reenviado, IndexNow com 17 URLs, **17 de 17 PASS**. A janela
andou para 29/11 a 26/12 e **a queda de cliques maior que 30% sumiu**: semana de
20 a 26/12 contra a anterior com impressoes e cliques estaveis. Escalar 4 fecha
sem acao. Na faixa de 8 a 30: "terceirizacao comercial" 10,1 (antes da mexida de
hoje), "operacao comercial" 13,6 (era 15,4, primeiro sinal depois de 24/12),
"terceirizacao de vendas" 27,3 empatado entre o post de custo e
`terceirizar-ou-estruturar`, e duas consultas novas em
`terceirizacao-comercial-ou-agencia-de-marketing`: "terceirizar marketing ou
contratar equipe" (10,4) e "terceirizacao de marketing" (15,2). A de 10,4 e a
candidata mais forte da proxima manutencao, junto de "terceirizacao do ciclo de
receita" (23,1).

**Proximo ciclo:** a janela do relatorio deve andar para alem de 26/12. Conferir se
"terceirizacao comercial" e "terceirizacao de vendas" se moveram e se o par de
22/12 ("meta para 2027") ganhou clique; a meta 2027 perde busca depois da
virada. Proxima consulta da faixa sem mexida: "terceirizacao do ciclo de
receita" (23,9) em `quanto-tempo-terceirizacao-comercial-da-resultado`.

## 7b. Estado anterior (24/12/2026)

- **Segundo ciclo seguido de manutencao, pauta de dado de desempenho.** Run 82
  (agendado, slot de terca 22/12, disparado 22/12 as 16:51 UTC, janela ate 19/12)
  trouxe sete consultas de 8 a 30. "meta para 2027" (9,0) ja foi trabalhada em
  22/12. A escolhida foi **"operacao comercial" (15,4, era 14,8)** em
  `por-que-terceirizar-operacao-comercial`, como o ciclo anterior indicou. Nota do
  verificador **92 contra corte de 85**.
- **O que entrou:** H2 "O que e operacao comercial e quais partes da para
  terceirizar?" com resposta nas duas primeiras frases e tabela das cinco camadas
  (arquitetura, prospeccao, conversao, sistemas e dados, gestao) com o que da para
  terceirizar e o que nao sai de casa; H2 "Qual parte da operacao comercial
  terceirizar primeiro?" com quatro sinais de funil; pergunta nova no FAQ.
  Excerpt reescrito (149), `updated` 24/12, `readingMinutes` 12, title intacto.
  SERP: so `agendor.com.br/blog/gestao-operacoes-comerciais-b2b` legivel (zero
  "terceiriz", zero tabela, zero numero); `clint.digital`, `shopify.com` e
  `fia.com.br` deram `connect_rejected`.
- **Links:** o post (indexado) passou a apontar para as duas URLs fora do indice,
  `terceirizacao-comercial-ou-agencia-de-marketing` e
  `como-escolher-empresa-terceirizacao-comercial`. Cada uma tem agora 3 links de
  corpo vindos de paginas indexadas. Seguem em "Detectada, mas nao indexada",
  rastreio "nunca", no run 82 (horas depois dos links de 22/12, cedo para julgar).
- **Escalar 4 acionado pelo proprio relatorio:** run 82 e run 81 dizem "Cliques:
  QUEDA MAIOR QUE 30%" em 13 a 19/12 contra 6 a 12/12, impressoes estaveis. O run
  80 (janela ate 17/12) dizia estavel. O Summary nao imprime numero, entao o loop
  nao sabe se e 3 para 2 ou 30 para 20. Nao ha causa tecnica: 15 de 17 PASS, sem
  pagina saindo do indice. Vai para o Gabriel como decisao, sem acao do loop.
- **Proxima consulta com cara de pauta:** "terceirizacao comercial" subiu de 13,4
  para 11,4 sozinha em `quanto-custa-terceirizar-time-de-vendas`. E o termo central
  da empresa, mas a intencao e definicional e o post e de custo: antes de mexer,
  decidir se o alvo certo e esse post ou um post novo de definicao, sem canibalizar.
- **Leitura depois do push (run 83, `workflow_run` de 25049a3, 24/12):** cache
  purgado, sitemap reenviado, IndexNow com 17 URLs e **17 de 17 PASS**: as duas
  URLs que estavam em "Detectada" entraram no indice. A queda de cliques maior que
  30% se repete na janela seguinte (15 a 21/12 contra 8 a 14/12), impressoes
  estaveis: segunda leitura seguida, entao nao e ruido de uma semana.
- Passe 4 com screenshot real (card em `/blog`, topo, as tres tabelas e a lista,
  1440 e 390): pagina sem rolagem horizontal, tabelas de 544px rolando no wrapper
  no mobile, chip unico. Nenhum numero proprio da Nexxus publicado.

## 7c. Estado anterior (22/12/2026)

- **Primeiro ciclo em que a pauta saiu de dado de desempenho, e por isso foi
  manutencao e nao tema novo.** A etapa "Relatorio de desempenho" do run 80
  (`workflow_run` de 4082447, 20/12 as 22:58 UTC, janela 20/11 a 17/12) trouxe
  nove consultas na faixa de 8 a 30. A de maior volume e
  `como-definir-meta-de-vendas-2027` em **"meta para 2027" (9,0) e "meta 2027"
  (9,1)**, na semana em que o leitor fecha a meta do ano. O passe 3 manda: virou
  a pauta. Nota do verificador **94 contra corte de 85**.

- **O que entrou no artigo, e que nenhum dos tres concorrentes abertos tem:**
  H2 "Como dividir a meta para 2027 por mes?" com tabela de dias uteis mes a mes
  (251 no ano, contagem propria sobre o calendario de 2027 e as Leis 662/1949,
  6.802/1980, 14.759/2023 e 9.093/1995, declarada como contagem do texto), a
  conta do exemplo redistribuida por dia util (fevereiro 15,7 contra marco 19,2),
  as tres tercas de feriado do segundo semestre com as segundas de emenda, e duas
  perguntas novas no FAQ. Abertos de verdade: `rdstation.com/blog/vendas/definir-metas-de-vendas`
  e `agendor.com.br/blog/projecao-de-vendas` e `/planejamento-de-vendas`, zero
  ocorrencia de "dia util", "feriado" ou "2027" nos tres. `updated` em 22/12,
  `readingMinutes` 13. Primeiro paragrafo passou a "meta de vendas para 2027".
  O artigo ficou com cerca de 3.200 palavras, acima do alvo de 2.200 da secao 3:
  o alvo e de post novo, e cortar secao de uma pagina que ja ranqueia em 9 e
  risco sem ganho medido.

- **Os numeros do Focus de 04/12 nao foram atualizados.** `www.bcb.gov.br` e
  `agenciagov.ebc.com.br` dao `connect_rejected`. A frase ja declara a data do
  relatorio, entao nao e numero sem fonte, mas fica velho a cada semana. Se o
  Gabriel quiser, liberar `www.bcb.gov.br` no ambiente.

- **Zero clique na primeira pagina:** `terceirizar-ou-estruturar-comercial-interno`
  em 1,8 para "terceirizar prospeccao ou treinar o time interno?". Title passou a
  "Terceirizar a prospeccao ou montar time de vendas interno?" (58) e o excerpt
  abre com a pergunta do leitor. `updated` nao mudou, o corpo nao foi reescrito.
  Conferir no relatorio de desempenho das proximas duas semanas se a consulta
  ganhou clique.

- **Indexacao (run 80): 15 de 17 PASS.** Fora: `como-escolher-empresa-terceirizacao-comercial`
  e `terceirizacao-comercial-ou-agencia-de-marketing`, as duas em "Detectada, mas
  nao indexada", rastreio "nunca". Receberam link de corpo de paginas indexadas:
  as duas a partir de `como-definir-meta-de-vendas-2027`, e `como-escolher` tambem
  de `terceirizar-ou-estruturar-comercial-interno`. Entraram ainda na lista
  "Antes de contratar" de `/servicos`, que so existe depois da hidratacao (o corpo
  estatico de `/servicos` nao renderiza essa lista).

- **Passe 4 com screenshot real**: cards dos dois posts mexidos em `/blog`, topo do
  artigo e as duas tabelas, 1440 e 390. A tabela nova tem 13 linhas e 544px no
  mobile, rola dentro do wrapper, pagina sem rolagem horizontal nos dois
  viewports. Armadilha nova de ferramenta: `carrossel/node_modules` nao vem no
  clone, rodar `npm install --no-save` em `carrossel/` antes do `check-post.mjs`,
  e o Chromium do container agora e `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
  Card capturado por `elementHandle.screenshot` sai branco se a espera depois do
  scroll for menor que ~2,5 s (animacao do `Reveal`).

- **Nenhum numero proprio da Nexxus publicado.** Escalar 1 nao acionado.

**Proximo ciclo:** ler o run do `workflow_run` deste push para as duas URLs fora do
indice; se seguirem em "Detectada" com rastreio "nunca" depois de dois links de
corpo cada, o problema nao e link. A proxima consulta da faixa 8 a 30 com cara de
pauta e "operacao comercial" (14,8) em `por-que-terceirizar-operacao-comercial`.

## 7d. Estado anterior (17/12/2026)

- **Terceiro ciclo seguido com artigo, e o primeiro publicado sem capa de foto.**
  Pauta nova: `terceirizacao-comercial-ou-agencia-de-marketing`, item 3 da lista
  da secao 2b, intencao informacional (a de terca foi comercial, como a secao 2
  pede). Nota do verificador **89 contra corte de 85**; os dois criterios que
  puxaram para baixo sao os de sempre (superacao de SERP contra um concorrente
  legivel so, 75) e o novo (ativos tecnicos em 60, porque nao ha capa).

- **`cover: null` por condicao de escalar, nao por falta de Chrome.** A fila de
  recortes acabou em 15/12 e nenhuma foto nova chegou em `img/global/`. A secao 4c
  proibe repetir ambiente, entao o card usa o placeholder de marca que o
  `PostCover` ja suporta (degrade azul com icone). Passe 4 olhou o card em `/blog`,
  na home e no topo do artigo, desktop e mobile: renderiza limpo, chip unico, sem
  texto gravado. Destoa dos cards com foto, e e esse o sinal visual do pedido de
  foto. Quando a foto chegar, basta gerar o `.cover`, converter e preencher o campo.

- **O `ogImage` usa `equipe-janela.webp` a 63%, e nao os 66% aprovados em 29/09.**
  Olhado o cartao gerado, os 66% deixavam o logo NIKE da mochila legivel no rodape.
  Folha de recortes de 30% a 66%: de 58% para baixo o banner le "rexxus"; 63% nao
  mostra nenhum dos dois. Registrado em `fotos.json`, chave `consumidos`. A
  `equipe-janela` segue servindo so como og.

- **Achado para o dono, sem acao do loop:** o banner do escritorio, visivel na capa
  de `meta-vendas-2027` e no og novo, diz **"Marketing & Outsourcing"**. O site
  descreve so operacao comercial em `/servicos`. O artigo novo foi escrito para nao
  afirmar que a Nexxus fica fora do marketing (a frase "apesar da palavra agencia no
  endereco" foi cortada), porque dizer o que a Nexxus nao vende e decisao de
  posicionamento, condicao de escalar 2.

- **Passe 3: 15 de 16 URLs em "Enviada e indexada"**, lido no texto do log do run 74
  (agendado, slot de terca 15/12 as 09:17, disparado 16/12 as 04:21:47, atraso de
  19h04m, dentro da amplitude de 4h55 a 21h41). A unica fora e
  `como-escolher-empresa-terceirizacao-comercial`, em "Detectada, mas nao indexada"
  com rastreio "nunca", dois dias depois de publicada. Ela recebia link so da
  listagem e dos relacionados, **zero links de corpo**. Recebeu dois contextuais
  vindos de paginas indexadas (`quanto-custa-terceirizar-time-de-vendas` e
  `terceirizacao-comercial-nao-deu-resultado`). Isso nao contradiz a armadilha de
  rede saturada da secao 6, que fala dos posts antigos: post novo sem link de corpo
  e exatamente o orfao que o passe 2 manda evitar. O post novo deste ciclo ja nasce
  com dois links de corpo (`quanto-custa` e `como-escolher`).

- **Faixa de 8 a 30 segue sem instrumento, decimo quinto ciclo.** `get_connectors`
  do Windsor.ai devolve `facebook` e `instagram` inativo, nenhuma conta de
  `searchconsole`. A sonda `site:` nao foi usada, como manda a secao 4b.

- **Rede: mesma lista de hosts de 15/12.** `v4company.com`, `mailchimp.com` e
  `ohub.com.br`, que ranqueiam no termo, deram `connect_rejected`. Dados do artigo
  vieram so de paginas lidas: Panorama Leadster 2025 via Agendor e Inside Sales
  Benchmark 2022 da Meetime (idade declarada na frase).

**Atualizacao de 20/12/2026, a pedido do Gabriel ("o checklist pendente voce
precisa fazer tudo no automatico, nao eu"):** hosts `www.rdstation.com`,
`v4company.com`, `wesow.com.br`, `nextleads.com.br` e `contactsdr.com.br`
liberados no ambiente `Default` (aprovado na sessao); desempenho do Search
Console passou a sair do `pos-deploy.yml`, sem Windsor; e a checklist de purga,
sitemap e solicitacao de indexacao deixou de existir (secao 4b). Itens 2 e 3 da
lista abaixo estao resolvidos. Sobra so a foto, que nao tem automacao sem
quebrar a regra de "foto real, nunca banco nem IA".

**Proximo ciclo:** os tres itens de 15/12 continuam, e o primeiro ficou mais urgente.

1. ~~Fotos novas~~: resolvido em 20/12 com a capa grafica automatica (secao 4c). O
   post de 17/12 trocou o placeholder pela capa grafica de motivo alvo.
2. **Hosts:** `www.rdstation.com`, `v4company.com`, `wesow.com.br`,
   `nextleads.com.br`, `contactsdr.com.br`.
3. **Conector `searchconsole` do Windsor.ai.**
4. Reinspecionar `como-escolher-empresa-terceirizacao-comercial` e o post novo pelo
   log do `workflow_run` deste push e do proximo.

**Leitura depois do push (run 75, `workflow_run`, 17/12 as 10:17 UTC):** cache
purgado, sitemap reenviado e IndexNow com 17 URLs, ou seja itens a) e b) da
checklist feitos pela automacao. Indexacao: 15 de 17 PASS. O post novo ja aparece
como "Detectada, mas nao indexada" (veio do sitemap). E
`como-escolher-empresa-terceirizacao-comercial` **mudou de "Detectada, mas nao
indexada" para "O Google nao reconhece o URL"** entre o run 74 e o 75, sem nenhuma
mudanca tecnica na URL (canonical, sitemap e HTML cru conferidos). Nao e 404 nem
redirecionamento, entao nao aciona escalar: e o estado mais cru da fila e pede
solicitacao manual de indexacao, que esta na checklist. Conferir de novo no
proximo ciclo; se repetir, registrar como oscilacao da API de inspecao.

## 7e. Estado anterior (15/12/2026)

- **Segundo ciclo seguido que entrega artigo, e o primeiro com pauta nova desde
  que o egresso abriu.** O ciclo 22 fez manutencao (reescrita de
  `tendencias-mercado-comercial-b2b`); este escreveu tema novo, porque o passe 3
  nao achou nada a resgatar. Nota do verificador **93,8 contra corte de 85**.

- **Passe 3: 15 de 15 URLs em "Enviada e indexada", e por isso a pauta foi tema
  novo.** Lido pelo texto do log do run 72, de 11/12, uma linha por URL, todas com
  veredito PASS e canonical propria. Nenhum post ficou de fora do indice, entao
  nao havia link interno a adicionar, e a secao 6 proibe adicionar link para mover
  indexacao. O passo 3 do passe 3, a faixa de 8 a 30, segue **sem instrumento pelo
  decimo quarto ciclo**: `get_connectors` do Windsor.ai devolve `facebook` com
  tres contas e as duas de Instagram em `inactive_accounts`, e **nenhuma conta de
  `searchconsole`**. A escolha entre manutencao e tema novo continua saindo de
  leitura qualitativa do acervo.

- **A pauta saiu da lista da secao 2b, item 1, e nao canibaliza nada.** Nenhum dos
  dez posts cobria como escolher o fornecedor nem o que precisa estar no contrato.
  O mais proximo, `terceirizacao-comercial-nao-deu-resultado`, trata do pos-morte
  de um contrato que falhou, intencao diferente. O novo post linka para ele em vez
  de repetir.

- **A lacuna de SERP e verificavel e foi medida abrindo a pagina, nao resumindo
  busca.** O artigo do Agendor sobre outsourcing em vendas recomenda "estabelecer
  contratos detalhados que definem expectativas, padroes de desempenho, mecanismos
  de resolucao de problemas e clausulas de seguranca de dados" e termina ai: nomeia
  as tres coisas que o leitor precisa saber redigir e nao entrega nenhuma. Nenhum
  dos concorrentes lidos publica clausula, pergunta de negociacao com a resposta
  que desqualifica, nem de quem fica a base no fim do contrato. **Mas so um
  concorrente real pode ser aberto**, pelo motivo da armadilha nova sobre lista de
  hosts, e por isso o criterio de 12 pontos levou 75 e nao 100.

- **O achado proprio do artigo e original e verificavel: a Meetime publica dois
  benchmarks diferentes para a mesma taxa.** Em
  `meetime.com.br/blog/prospeccao/metas-para-sdrs/` ela afirma que o "benchmark de
  excelencia desta taxa e de ficar abaixo de 15%" para no-show; em
  `meetime.com.br/blog/vendas/data-driven/`, publicado em novembro de 2018 e
  atualizado em junho de 2023, registra "benchmark de no-show: ate 20%". As duas
  frases foram lidas no HTML das proprias paginas, nao em resumo de busca. E o
  argumento de por que um contrato que promete "dentro do benchmark" nao promete
  numero nenhum: entre 14% e 19% ha uma reuniao de diferenca a cada vinte.

- **Nenhum numero proprio da Nexxus foi publicado.** Auditadas uma a uma todas as
  frases com algarismo: as unicas afirmacoes numericas de mercado sao os dois
  benchmarks da Meetime e os quatro modelos do Agendor, todas com fonte nomeada e
  link, e a fonte de 2018 declara a idade na propria frase. O resto sao exemplos
  declarados como ilustrativos. A assimetria registrada em 29/09, de a home e
  `/servicos` publicarem numero que o loop esta proibido de usar, **segue aberta e
  segue decisao do dono**.

- **Escalar 3 foi contornado por escopo, nao acionado.** O tema encosta em
  legislacao trabalhista, e a secao 5 nomeia pejotizacao e lei trabalhista
  aplicada a caso concreto como condicao de escalar. O artigo foi mantido em
  terreno comercial: clausulas de escopo, criterio de aceite, propriedade da base,
  relatorio, exclusividade e saida. Nao ha analise de lei, de responsabilidade
  subsidiaria nem de pejotizacao, e a verificacao de CNPJ e certidoes esta
  remetida a contador ou advogado em uma frase, sem interpretar nada.

- **Passe 4 rodou com screenshot real e a tabela foi medida, nao olhada por cima.**
  Card em `/blog` e na home, topo do artigo e as duas tabelas, em 1440 e em 390.
  Sem capa cortada, sem texto gravado na capa do card, sem chip duplicado, sem
  texto estourando container, sem faixa branca. `document.scrollWidth` igual a
  `clientWidth` nos dois viewports em `/blog` e no post. As duas tabelas tem 544px
  dentro de um wrapper de 390 no mobile e rolam **dentro do proprio bloco**,
  medido por `wrapper.scrollWidth > wrapper.clientWidth` com a pagina sem rolagem
  horizontal. A faixa azul de 7px no topo da capa e o `.edge` do template, como ja
  registrado, nao e defeito. Ferramenta nova commitada para isso:
  `carrossel/medir-tabelas.mjs`.

- **Observacao visual honesta:** o card novo (sala de reuniao do tijolo) cai na
  mesma linha da grade que `quem-fecha-a-venda` (a mesma sala, outro angulo), com
  `meta-vendas-2027` entre os dois. O cuidado registrado em `fotos.json` pedia que
  nao fossem imediatamente seguidos, e nao sao. Olhadas lado a lado nos
  screenshots, as duas leem como fotos distintas, uma clara com parede de tijolo e
  TV, outra escura com mesa vazia: o efeito e bem menor que o das duas varandas
  apontado no ciclo anterior. Fica registrado, nao reprovado.

- **A fila de recortes aprovados acabou, e isso e bloqueio para o proximo post.**
  `sala-reuniao-tijolo.webp` a 38% era o ultimo da ordem de `fotos.json`, e foi
  consumido aqui. O arquivo foi atualizado: `ordem` esta vazia e os dois
  consumidos ficaram registrados em `consumidos`. Pela secao 4c, do proximo post
  em diante **nao existe capa sem foto nova**, e pedir foto e condicao de escalar,
  nao decisao do loop.

- **O JSON-LD continua injetado no cliente, com os quatro tipos presentes no DOM**
  (`Organization`, `BlogPosting`, `BreadcrumbList`, `FAQPage`, lidos pelo
  `check-post.mjs`). Nao e regressao e nao foi mexido. O Rich Results Test por URL
  ao vivo segue sem rodar, por falta de navegador autenticado, e o criterio de 10
  pontos perdeu 1 ponto por isso, como nos ciclos anteriores.

- **Condicao de escalar 7:** o agendamento segue `cron: '0 10 * * 2,4'` e
  `enabled: true`. Nada foi alterado.

**Proximo ciclo:** a lista de impacto tem tres itens, e o primeiro virou bloqueio.

1. **Fotos novas, na horizontal e enviadas como arquivo, nao como foto do
   WhatsApp.** Deixou de ser pedido e virou bloqueio: nao ha mais recorte
   aprovado, e a secao 4c proibe repetir sala. Ambientes que ainda nao aparecem em
   capa nenhuma: recepcao, fachada, copa, alguem em ligacao de fone, quadro com o
   funil.
2. **Acrescentar hosts a lista do ambiente `Default`.** `www.rdstation.com`
   (pedido no ciclo 22 e ainda fora) mais `wesow.com.br`, `nextleads.com.br` e
   `contactsdr.com.br`, que sao quem de fato ranqueia nos termos de decisao do
   nicho. Sem eles o criterio de 12 pontos e cumprido contra um concorrente so, e a
   escolha de pauta comeca a ser enviesada pela lista de hosts.
3. **Autorizar o conector `searchconsole` do Windsor.ai**, pelo link de OAuth
   entregue no relatorio e na notificacao. Destrava a faixa de 8 a 30, que e o
   instrumento que falta para o passo 3 do passe 3 trocar pauta por manutencao com
   base em dado em vez de leitura do acervo. Decimo quarto ciclo pendente.

Como sempre: nunca medir indexacao por `site:` sozinho, nunca pela sonda de titulo
sozinha, e nunca por cor de etapa do Actions. Ao ler execucao agendada, mapea-la ao
slot anterior a ela, nunca a data em que disparou.

## 7f. Estado anterior (10/12/2026)

- **Primeiro ciclo em vinte e dois que entrega artigo, e a aritmética que
  reprovava os vinte e um anteriores foi medida, não presumida.** A seção 7
  anterior mandava conferir o egresso em `get_environment` e ir escrever, sem
  refazer a medição de bloqueio. Foi o que aconteceu: os onze domínios estão em
  `network.allowed_hosts` do ambiente `Default` e os dois critérios que travavam
  a rubrica puderam ser cumpridos de verdade, o de 20 pontos abrindo fonte
  nomeada e o de 12 abrindo os três primeiros orgânicos. Nota do verificador
  **97 contra corte de 85**.

- **A pauta foi manutenção, não tema novo, e isso foi decisão do passe 3, não
  falta de assunto.** A seção 3b é explícita que melhorar o que já ranqueia vale
  mais que publicar novo, e a seção 7 anterior já havia escolhido o alvo: a
  reescrita de `tendencias-mercado-comercial-b2b`, cujo defeito medido era não
  ter fonte externa nenhuma. O post saiu de 836 para 1.996 palavras e de
  10.918 para 19.023 bytes de HTML cru no `gh-pages`, com tabela de
  diagnóstico, FAQ de 6 perguntas, critério de corte ordenado, 4 links externos
  para fonte nomeada onde antes havia zero e 8 internos. `updated` foi para
  2026-12-10 porque o texto mudou de verdade; `date` e `slug` ficaram, que é o
  que preserva a URL indexada.

- **Achado novo do egresso, e é o que o próximo ciclo precisa saber antes de
  escolher pauta: a lista de hosts tem o TLD errado para o maior concorrente.**
  A lista libera `rdstation.com.br` e `www.rdstation.com.br`, mas o blog da RD
  Station, que é o primeiro orgânico do termo, vive em **`www.rdstation.com`**,
  sem o `.br`, e responde `403` do proxy. Então o primeiro orgânico **não pôde
  ser aberto** neste ciclo. Os três que foram abertos, e que sustentam o
  critério de 12 pontos, são `meetime.com.br/blog/vendas/state-of-sales-tendencias-vendas/`,
  `www.agendor.com.br/blog/mercado-b2b/` e
  `www.agendor.com.br/blog/novas-tendencias-de-mercado/`. Para destravar a RD
  Station basta acrescentar `www.rdstation.com` à lista.

- **IBGE está fora de alcance por dois motivos independentes, e nenhum é a lista
  de hosts.** `www.ibge.gov.br` devolve `403` por recusa de user agent do
  próprio IBGE, com UA de navegador inclusive, e o host de dados
  `servicodados.ibge.gov.br`, que é onde a API responde, **não está na lista**.
  Quem quiser dado do IBGE no futuro precisa dos dois: o host de dados liberado
  e um caminho que o IBGE não recuse. O `sebrae.com.br` responde 200, mas o
  portal é montado por JavaScript e as URLs de PDF de estudo redirecionam para a
  listagem, então não rendeu número aproveitável nesta execução.

- **Indexação: 15 de 15 URLs com veredito PASS, em duas leituras, e nada a
  resgatar por link interno.** O run 69, de 09/12, e o run 70, que o push deste
  ciclo disparou às 10:24 UTC de 10/12, trazem as quinze URLs em "Enviada e
  indexada" com canonical própria. Como manda a seção 6, lido pelo **texto do
  log**, nunca por cor de etapa: "Cloudflare: cache da zona purgado", "Sitemap
  reenviado ao Search Console", "IndexNow: 15 URLs enviadas", e a etapa
  "Relatorio de indexacao" rodando 95 segundos no run 69 e com uma linha por
  URL nos dois. **Os itens a) e b) da checklist do dono seguem fora.** Nenhum
  link foi adicionado para mover indexação, que a seção 6 proíbe: os 8 links
  internos do post são editoriais, dentro de uma reescrita.

- **A URL reescrita tem `Ultimo rastreio` de 04/12, anterior à reescrita, então
  o Google ainda não viu o texto novo.** É por isso que solicitar indexação
  dessa URL entra na checklist deste ciclo, e é o único item de Search Console
  que sobrou. Não confundir com a prescrição de "Rastreada": a URL está
  indexada, o que se pede é rastreio da versão nova.

- **O passo 3 do passe 3, a faixa de 8 a 30, segue sem instrumento, décimo
  terceiro ciclo.** `get_connectors` do Windsor.ai devolve `facebook` com três
  contas e as duas de Instagram em `inactive_accounts` por `password_changed`,
  e **nenhuma conta de Search Console**. Enquanto isso, a escolha entre
  manutenção e tema novo continua saindo de leitura qualitativa do acervo, que
  foi o que apontou este post, e não de dado de posição. O link de OAuth é de
  uso único e sai no relatório e na notificação, nunca neste arquivo, porque o
  repositório é público.

- **Capa: nenhuma foto nova foi consumida, de propósito.** A reescrita manteve a
  capa 3/2 existente, `varanda-skyline.webp` a 40%, porque a capa é só foto e a
  foto não tinha defeito. Só o `ogImage` 1200x630 foi regerado, porque é o único
  que tem o título gravado e o título mudou. `node carrossel/checar-fotos.mjs`
  roda sem erro e **continua sobrando um recorte aprovado**,
  `sala-reuniao-tijolo.webp` a 38%. O pedido de fotos segue na checklist, agora
  com um post de folga ainda, e não virou bloqueio.

- **Observação visual do passe 4, pré-existente e não introduzida aqui:** no
  `/blog`, as duas capas de varanda (`tendencias-b2b` e `quanto-custa-terceirizar`)
  caem lado a lado na mesma linha da grade e leem como repetição, que é
  exatamente o efeito que a seção 4c descreve para duas fotos do mesmo ambiente.
  O `checar-fotos.mjs` não reprova porque o limite é por foto, não por posição na
  grade. Fica registrado como mais um argumento do pedido de fotos, não como
  defeito do post.

- **Passe 4 rodou com screenshot real, e a tabela foi medida, não olhada por
  cima.** Desktop 1440 e mobile 390 do card em `/blog`, do topo do artigo com a
  capa e da tabela. Sem capa cortada, sem texto gravado na capa do card, sem
  chip duplicado, sem texto estourando container. A tabela rola dentro do
  próprio bloco: `document.scrollWidth` igual a `clientWidth` nos dois viewports,
  390 e 1440. A faixa azul de 7px no topo da capa **não é defeito**: é o `.edge`
  do template, está em todas as capas, conferido no pixel das linhas 0 a 6.

- **JSON-LD não é pré-renderizado em post nenhum, e isso é anterior a este
  ciclo.** O `dist` e o `gh-pages` saem com zero `application/ld+json` no HTML
  cru, inclusive no post de 07/12 que a auditoria anterior deu como aprovado: o
  schema é injetado no cliente pelo componente `SEO`. Lido do DOM com o
  navegador, o post traz os quatro, `Organization`, `BlogPosting`,
  `BreadcrumbList` e `FAQPage`, e o `check-post.mjs` já imprime essa lista. Não
  é regressão e não foi mexido. A consequência é que o **Rich Results Test por
  URL ao vivo não foi rodado**, por falta de navegador autenticado, e o critério
  de 10 pontos perdeu 1 ponto por isso.

- **Nenhum número próprio da Nexxus foi publicado.** A prova própria do artigo é
  de sequência e de critério, a ordem em que a arquitetura comercial vem antes
  das pessoas e o critério de aceite de reunião acordado antes do go-live, nunca
  preço, faixa de investimento, comissão, faturamento ou métrica real de
  operação. A assimetria registrada em 29/09, de a home e `/servicos` publicarem
  número que o loop está proibido de usar, **segue aberta e segue decisão do
  dono**.

- **Condição de escalar 7, e agora ela muda de sinal.** O agendamento segue
  `cron: '0 10 * * 2,4'` e `enabled: true`. A recomendação de manter semanal,
  que o ciclo 21 tinha adotado porque a medição de indexação passara a valer,
  **fica mais forte**: agora o ciclo produz artigo, não só medição. Nada foi
  alterado no agendamento.

**Próximo ciclo:** a lista de impacto tem dois itens, e o primeiro é novo e
barato.

1. **Acrescentar `www.rdstation.com` à lista de hosts do ambiente `Default`.**
   Sem ele, o primeiro orgânico de quase todo termo do nicho fica fechado, e o
   critério de 12 pontos é cumprido com o segundo, o terceiro e o quarto
   colocados. É um domínio, no mesmo lugar onde os onze já estão. Quem quiser
   também o IBGE precisa de `servicodados.ibge.gov.br`, lembrando que
   `www.ibge.gov.br` recusa por user agent e não por rede.
2. **Autorizar o conector `searchconsole` do Windsor.ai**, pelo link de OAuth
   entregue no relatório e na notificação. Destrava uma coisa só e por isso bem
   definida: a **faixa de 8 a 30**, com consultas, impressões e cliques, que não
   pode passar pelo Summary público do Actions. É o instrumento que falta para o
   passo 3 do passe 3 trocar pauta por manutenção com base em dado em vez de
   leitura do acervo. Um clique, décimo terceiro ciclo pendente.

E o **pedido de fotos**, que não é item de impacto mas vira bloqueio em dois
posts novos: na horizontal, enviadas como arquivo e não como foto do WhatsApp.
Ambientes que ainda não aparecem em capa nenhuma: recepção, fachada, copa,
alguém em ligação de fone, quadro com o funil.

Nos dois casos, nunca medir indexação por `site:` sozinho, nunca pela sonda de
título sozinha, e nunca por cor de etapa do Actions: pelo texto do log e pelo
relatório de indexação. Ao ler execução agendada, mapeá-la ao slot anterior a
ela, nunca à data em que disparou.

## 7g. Estado anterior (08/12/2026, com atualização de 09/12/2026)

> **Atualização de 09/12/2026, e é a que muda o ciclo seguinte: o egresso de
> rede foi liberado.** Esta entrada foi escrita em 08/12 com os onze hosts em
> `000` e o teto da rubrica em 68, e essa leitura **não vale mais**. A sessão do
> ciclo 12, de 05/11, estava suspensa no meio do turno e foi retomada em 09/12
> com alguém dentro dela; a chamada de `update_environment` feita nessa retomada
> foi aceita, e `get_environment` mostra o ambiente `Default` com os onze
> domínios em `network.allowed_hosts`. Como é o ambiente armazenado, **toda
> execução futura começa com o egresso aberto.** Conferido por `curl` com
> controle: `www.google.com` 200, `www.agendor.com.br` 200,
> `www.meetime.com.br` 200, `rdstation` e `sebrae` 301, e `blog.hubspot.com`,
> que não está na lista, segue em `000`. `www.ibge.gov.br` dá 403 por recusa de
> user agent do próprio IBGE, não por bloqueio de rede.
>
> **Consequência para o ciclo 22, e é o único ponto que importa:** a aritmética
> que reprovou vinte e um ciclos acabou. O critério de 20 pontos (densidade
> factual com fonte) e o de 12 (superação verificada da SERP) **podem ser
> medidos**, porque dá para abrir fonte e abrir os 3 primeiros orgânicos. O teto
> de 68 contra corte de 85 não é mais a situação. O ciclo 22 **não deve** refazer
> a medição de egresso e concluir bloqueio: deve conferir o estado em
> `get_environment`, achar os onze hosts e **ir escrever o artigo**, com os cinco
> passes valendo normalmente. O item 1 da lista de impacto abaixo está resolvido
> e sai da lista; sobra o item 2, o conector `searchconsole` do Windsor.ai, que
> nunca foi sobre publicar e sim sobre medir posição, e o pedido de fotos.
> Nenhum artigo foi escrito nesta retomada, de propósito: o contexto desta sessão
> é de 05/11 e começar um ciclo de conteúdo sobre medição de um mês atrás
> produziria exatamente a meia reescrita que a seção 6 manda evitar. Nada foi
> publicado e nada foi meio publicado.



- **O ciclo 21 é o primeiro em vinte e um com medição de indexação com valor
  probatório, e ela veio do próprio loop, não de nota local.** A seção 4b passou
  a valer de verdade e isto foi conferido **pelo texto do log**, como a seção 6
  manda, nunca pela cor das etapas. No run 65, disparado pelo `workflow_run` do
  push de 7e79854 em 07/12 às 18:22 UTC: `CLOUDFLARE_API_TOKEN` e
  `CLOUDFLARE_ZONE_ID` aparecem preenchidos no bloco `env`, o Search Console
  autentica por Workload Identity Federation sem secret algum
  (`GSC_SERVICE_ACCOUNT_JSON` segue vazio e não faz falta), e o log diz
  "Cloudflare: cache da zona **purgado**", "Sitemap:
  `https://nexxusagencia.com.br/sitemap.xml` **reenviado** ao Search Console" e
  "IndexNow: 15 URLs enviadas". A etapa "Relatorio de indexacao" rodou 96
  segundos, de 18:22:32 a 18:24:08, com uma linha por URL: nada da assinatura do
  pulo, que é as quatro etapas terminando no mesmo segundo. **E o run 66, que o
  push deste ciclo disparou às 10:17 UTC de 08/12, repetiu as três linhas e
  rodou o relatório por 95 segundos**, então a leitura não é de um run só.
  **Os itens a) e b) da checklist do dono saem em definitivo**, e o item 3 da
  lista de impacto, o secret do Search Console, **está resolvido de outro jeito e
  sai da lista**. Não pedir mais esse secret em ciclo nenhum.

- **Resultado da medição: o site inteiro está indexado, 15 de 15 URLs com
  veredito PASS.** A leitura da manhã, do run 65, dava 14 de 15, com
  `/blog/quanto-tempo-terceirizacao-comercial-da-resultado` em "Rastreada, mas
  não indexada no momento". **A leitura do run 66, que o push deste ciclo
  disparou às 10:17, fechou em 15 de 15**, com essa URL em "Enviada e indexada" e
  o mesmo `Ultimo rastreio` de 07/12 às 18:22:07, ou seja o Google decidiu
  indexar entre as duas leituras sem rastrear de novo. Indexadas e com canonical
  própria: a home, `/servicos`, `/blog`, `/contato`, `/sobre` e os nove posts,
  `como-definir-meta-de-vendas-2027` incluído.

- **E a decisão de não reescrever aquela URL foi confirmada por medição no mesmo
  dia, não por raciocínio.** Em 07/12 ela estava em "Detectada, mas não
  indexada" e a indexação foi pedida à mão; em 08/12 pela manhã estava
  "Rastreada". A seção 3b prescreve reescrita para "Rastreada", e o loop não
  aplicou, porque o rastreio tinha um dia e o post tem 3.120 palavras, 23.730
  bytes de HTML cru, 6 fontes externas e 13 links internos, ou seja não é fraco
  por nenhuma medida que o loop saiba medir. Duas horas depois a URL entrou no
  índice sozinha. **Reescrever teria mexido no `updated` de um post que o Google
  estava indexando naquele instante.** Registrado na seção 6: "Rastreada" com
  rastreio recente é estado de trânsito, não veredito.

- **A sonda `site:` e a sonda de título exato não foram rodadas, de propósito, e
  esse capítulo fecha.** A seção 4b diz que, quando a etapa "Relatorio de
  indexacao" roda de verdade, **ela substitui a busca `site:`**, e foi o que
  aconteceu. A série "2 e dezesseis zeros" não melhorou nem piorou: ficou
  **desnecessária**, porque existe agora um instrumento com valor probatório que
  distingue "Detectada" de "Rastreada", o que a sonda nunca distinguiu e que é
  justamente o que decide a ação. O passo 1 do passe 3 do prompt agendado, rodar
  `site:` por slug, está superado pela especificação e não deve voltar.

- **Nada a recuperar por link interno, então a pauta seguiu para tema novo, e
  tema novo segue barrado pelo egresso.** Todos os posts indexados dispensam
  link de resgate, e a seção 6 proíbe adicionar link para mover indexação de
  qualquer forma: nenhum link foi adicionado. O passo 3 do passe 3, achar
  consulta entre a 8ª e a 30ª posição, **continua sem instrumento**, porque
  desempenho não sai do relatório do Actions (repositório público, Summary
  público) e não há conector de Search Console. Sem pauta de manutenção e sem
  faixa de 8 a 30, restava tema novo. Conferido antes de qualquer outra coisa:
  os onze hosts da lista de impacto respondem `000` no `curl` e só o GitHub
  responde (`api.github.com` 200, `raw.githubusercontent.com` 301). A aritmética
  da rubrica não mudou: sem abrir fonte o critério de 20 pontos reprova por
  definição, sem abrir os 3 primeiros orgânicos o de 12 não se mede, soma 32 de
  100 e o teto fica em 68 contra corte de 85. **Vigésimo primeiro ciclo sem
  artigo novo, e o gargalo é o mesmo.** Os passes 1, 2, 4 e 5 não se aplicam,
  porque não houve artigo nem capa nova.

- **O post publicado fora do loop em 07/12 foi auditado e passa.** Ele não
  atravessou os cinco passes, então valia conferir:
  `como-definir-meta-de-vendas-2027` tem bloco `table`, 5 perguntas de FAQ, 10
  H2 dos quais 9 em forma de pergunta, 9 links internos com âncora descritiva
  (incluindo `/servicos` e `/contato`), 8 domínios externos de fonte, as duas
  imagens presentes em `public/blog/`, `cover` em 3/2 e `ogImage` 1200x630, e
  link de entrada vindo de `quantas-reunioes-sdr-por-mes`, logo não é órfão.
  **Nenhum travessão em nenhum post.** Os travessões que existem em
  `src/data/seo.ts`, `metodo.ts`, `services.ts`, `team.ts` e `posts/types.ts`
  estão todos dentro de comentário de código, nunca em texto publicado; a regra
  de marca está intacta. Os meios-traços de `metodo.ts` são faixas numéricas
  ('15-25', '10-25%'), que é uso tipográfico correto e não o que a regra proíbe.
  Registrado para que um ciclo futuro não reaudite isso.

- **O achado do ciclo é do agendador, e corrige a leitura de 03/12: o atraso
  parou de oscilar.** O run 54 serve o slot de terça 01/12 e saiu 21h41m21s
  depois; o run 57 serve o slot de quinta 03/12 e saiu 21h41m18s depois. **Três
  segundos entre duas leituras consecutivas é deslocamento fixo, não oscilação
  larga.** O agendador está entregando às 06:58 do dia seguinte ao slot. A
  consequência inverte o que o ciclo 20 escreveu: com 21h41 o run **chega a
  tempo do ciclo seguinte** (slot de terça sai quarta às 06:58, antes do loop de
  quinta às 10:00), só nunca a tempo do seu próprio. Duas leituras não fecham
  série: o ciclo 22 deve conferir a terceira antes de tratar o deslocamento como
  permanente. Isso não reabre o `workflow_dispatch`, que segue negado pelo
  classificador e segue dispensável num ciclo que dá push.

- **O conector `searchconsole` do Windsor.ai não foi autorizado, décimo segundo
  ciclo, mas a justificativa dele mudou e ficou mais precisa.** Ele valia por
  duas coisas, medir indexação e medir posição. **A primeira metade está
  resolvida de graça** pelo relatório do Actions. O que sobra é o que só ele
  entrega: consultas, impressões, cliques e a **faixa de 8 a 30**, que não pode
  passar pelo Summary do Actions porque o repositório é público, e que é
  exatamente o instrumento que falta ao passo 3 do passe 3. Ou seja o item
  encolheu de escopo e **ficou mais nítido**: é o único caminho para trocar pauta
  por manutenção com base em dado. `get_connectors` devolve `facebook` (três
  contas) e nenhuma conta de Search Console. O link de OAuth é gerado na hora
  com `get_connector_connect_info` e entregue no relatório e na notificação:
  **não entra neste arquivo porque o repositório é público e o link é de uso
  único da conta.**

- **De passagem, as duas contas de Instagram do Windsor.ai caíram.**
  `get_connectors` agora as traz em `inactive_accounts` com
  `reason: password_changed`, onde o ciclo 20 as listava ativas. Não afeta o loop
  de conteúdo, que não lê Instagram, e se resolve com novo login pelo mesmo tipo
  de link. Registrado porque é mudança de estado, não para virar tarefa.

- **Banco de fotos com um recorte aprovado de sobra, e isso vira pedido agora,
  não quando travar.** `node carrossel/checar-fotos.mjs` roda sem erro e nenhuma
  foto passou do limite. O post de 07/12 consumiu `equipe-banner.webp` a 45%,
  que era o primeiro da fila de `proximos_posts`. Sobra **um** recorte aprovado,
  `sala-reuniao-tijolo.webp` a 38%, e a seção 4c é explícita: do terceiro post
  novo em diante não há capa sem foto nova, e `estudio-mesa` e `equipe-janela`
  estão reprovadas como capa. Então o pedido de fotos entra na checklist deste
  ciclo, com um post de folga, em vez de virar bloqueio no ciclo em que a fila
  zerar.

- **Site tecnicamente limpo e deploy conferido pelo hash, não pela data.** O
  `dist/assets/index-B5Q5boqV.js` gerado por `npm ci` e `npm run build` sem erro
  é o mesmo arquivo que o `gh-pages` referencia no `index.html`. 15 rotas
  pré-renderizadas com `canonical`, sitemap com 15 URLs batendo com os slugs
  reais, `robots.txt` com `Allow: /` bloqueando só `/obrigado` e `/lp` e
  liberando por nome os robôs de busca das IAs, `llms.txt` publicado com 5.216
  bytes. HTML cru dos posts entre 10.918 e 23.820 bytes. A condição de escalar 4
  **não** está acionada.

- **`tendencias-mercado-comercial-b2b` segue o ativo mais fraco, e agora com um
  dado novo: ele está indexado.** 10.918 bytes de HTML cru contra 19,7 a 23,8 KB
  dos outros oito, e 12 links, todos internos, **zero externos**, ou seja o post
  não cita uma única fonte. O que o reprova é o critério de 20 pontos, não
  indexação nem rede de links, e o relatório do Search Console confirma isso:
  veredito PASS, rastreado em 04/12. A pauta de reescrita segue de pé pelo
  vigésimo primeiro ciclo e segue bloqueada pelo mesmo egresso, porque o defeito
  medido é precisamente a ausência de fonte externa.

- **As 4 páginas de outra marca seguem no ar e indexáveis, sem mudança.**
  `/academy` (80.781 B) por declaração explícita `index, follow`, e
  `/precificacao` (20.886 B), `/usual` (55.954 B) e `/en` (49.802 B) por omissão
  da meta `robots`. As internas que não devem indexar seguem corretas:
  `/calculadora` (16.081 B) e `/diagnostico` (32.051 B) com `noindex`. Nenhuma
  delas está no sitemap, então nenhuma aparece no relatório de indexação.
  Continua pendência do dono.

- **O `update_environment` não foi chamado, sétimo ciclo seguido.** É a aplicação
  do achado de 12/11: a recusa automática em sessão sem humano é determinística e
  duas leituras iguais já esgotaram a informação. Esta execução também rodou
  sozinha, disparada pelo agendador às 10:05:48 UTC. Os onze hosts e os dois
  caminhos que funcionam saem pelos canais que persistem, commit, relatório e
  notificação. Não se lê como recusa do dono, que segue sem ter sido perguntado
  por este caminho.

- **Condição de escalar 7 acionada pelo décimo quarto ciclo seguido, e a
  recomendação de espaçar muda de tom.** O agendamento segue
  `cron: '0 10 * * 2,4'`, `enabled: true`, próxima execução em 10/12, e o
  `updated_at` segue em 26/07/2026, ou seja nenhum bloco de configuração foi
  tocado desde a criação. **O que mudou é que o ciclo de manutenção passou a ter
  valor real:** até o ciclo 20 ele media com um instrumento quebrado e produzia
  um commit de documentação; agora mede indexação com valor probatório, por URL,
  e detectou nesta execução uma transição de estado que importa. A recomendação
  **deixa de ser espaçar para quinzenal e passa a ser manter semanal**, enquanto
  o egresso estiver fechado, porque uma execução que lê o Search Console a cada
  três ou quatro dias é vigilância útil, e era a inutilidade da medição que
  justificava espaçar. Nada foi alterado no agendamento, porque mexer nele sem
  ordem do dono seria decidir por ele.

**Próximo ciclo:** a lista de impacto caiu de três itens para dois, e isto é a
primeira redução em vinte e um ciclos.

1. **Network access no ambiente `Default`.** Sem egresso a rubrica tem teto de 68
   contra corte de 85 e nenhum artigo passa, por aritmética. Segue sendo o único
   item que destrava **publicar**. O caminho é
   https://code.claude.com/docs/en/cloud-environments#network-access, no ambiente
   `Default`, que é onde as execuções agendadas rodam. Os onze hosts mínimos que
   a rubrica exige: `www.google.com`, `agendor.com.br`, `www.agendor.com.br`,
   `rdstation.com.br`, `www.rdstation.com.br`, `meetime.com.br`,
   `www.meetime.com.br`, `sebrae.com.br`, `www.sebrae.com.br`, `ibge.gov.br` e
   `www.ibge.gov.br`, com ápex e `www` nos dois casos porque curinga não é aceito
   e o conteúdo dos concorrentes vive no `www`. **São dois os caminhos que
   funcionam:** mudar pelo menu do ambiente, fora da sessão; ou iniciar esta
   rotina por "Run now" e aprovar o pedido dentro dessa execução, que é a opção
   sem navegar em Settings. Com egresso aberto, a pauta já está escolhida e a
   capa já está recortada: a reescrita de `tendencias-mercado-comercial-b2b`,
   cujo defeito medido é justamente não ter fonte externa nenhuma.
2. **Autorizar o conector `searchconsole` do Windsor.ai**, pelo link de OAuth
   entregue no relatório e na notificação de cada ciclo. Agora destrava uma coisa
   só, e por isso mais clara: a **faixa de 8 a 30**, com consultas, impressões e
   cliques, que não pode passar pelo Summary público do Actions. É o instrumento
   que falta para o passo 3 do passe 3 trocar pauta por manutenção com base em
   dado, em vez de ir para tema novo por falta de medida. Um clique, não depende
   do item 1, décimo segundo ciclo pendente.

O antigo item 3, o secret `GSC_SERVICE_ACCOUNT_JSON`, **saiu da lista**: o Search
Console autentica por Workload Identity Federation e os dois secrets do
Cloudflare existem, conferido pelo texto do log do run 65. E a recomendação de
espaçar o agendamento **foi retirada**, pelo motivo acima.

Nos dois casos, nunca medir indexação por `site:` sozinho, nunca pela sonda de
título sozinha, e nunca por cor de etapa do Actions: pelo texto do log e pelo
relatório de indexação, que agora existe. Ao ler execução agendada, mapeá-la ao
slot anterior a ela, nunca à data em que disparou, e lembrar que ela serve o
ciclo seguinte, não o próprio.

## 7h. Estado anterior (03/12/2026, com atualização de 07/12/2026)

**Atualização de 07/12/2026, feita localmente (vale sobre o resto desta seção):**

- **A seção 4b vale a partir de agora.** Os secrets `CLOUDFLARE_API_TOKEN` e
  `CLOUDFLARE_ZONE_ID` existem, e o Search Console autentica **sem secret**,
  por Workload Identity Federation (setup em `docs/pos-deploy.md`). O run
  47888586944 mostrou cache purgado, sitemap reenviado, IndexNow com 15 URLs e
  o relatório de indexação completo (14 de 15 com PASS). Os itens a) e b) da
  checklist do Gabriel (purge e sitemap) **saem da checklist**. O item 3 da
  lista de pendências abaixo ("Secret `GSC_SERVICE_ACCOUNT_JSON`") está
  **resolvido de outro jeito**: não pedir mais esse secret.
- A única URL fora do índice em 07/12 era
  `/blog/quanto-tempo-terceirizacao-comercial-da-resultado` ("Detectada, mas
  não indexada no momento"); a indexação foi solicitada à mão no mesmo dia.
- Post novo publicado localmente em 07/12: `como-definir-meta-de-vendas-2027`.
- O bloqueio de egresso do ambiente `Default` continua sendo decisão do Gabriel.

- **Vigesimo ciclo seguido sem artigo novo, e o gargalo nao mudou: egresso de
  rede.** Conferido antes de qualquer outra coisa, como a secao 7 anterior
  mandou. Respondem so os hosts do GitHub: `api.github.com` 200 e
  `raw.githubusercontent.com` 301. Os onze hosts da lista de impacto caem todos
  com codigo 000 no `curl`, e o `curl -v` em `www.agendor.com.br` mostra o proxy
  respondendo `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting
  allows this host)` ao CONNECT. `get_environment` devolve o mesmo ambiente
  `Default` com `network.type: limited`, `allowed_hosts: []`,
  `editable_by_you: true` e `is_default: true`. A aritmetica da rubrica nao
  mudou: sem abrir fonte o criterio de 20 pontos reprova por definicao, sem
  abrir os 3 primeiros organicos o de 12 nao se mede. Soma 32 de 100, teto de 68
  contra corte de 85. **O loop de conteudo nao foi rodado**, como as secoes 7
  anteriores determinaram. As tres vias de leitura seguem fechadas e nenhuma foi
  reaberta, e a busca por alavancas dentro do loop segue encerrada.

- **O achado do ciclo e do agendador, e e de leitura, nao de permissao: o atraso
  passou de um dia inteiro e caiu numa quarta-feira.** O run 54 tem
  `event: schedule` e disparou em quarta, 02/12 as 06:58:21 UTC, enquanto o
  `cron` e `17 9 * * 2,4`. Nao e cron novo nem segundo agendamento: e o slot de
  **terca 01/12 as 09:17 UTC** chegando **21h41m21s** atrasado, mais que o dobro
  da maxima anterior de 10h54 (24/11). Conferido contra a leitura anterior antes
  de classificar, como a secao 6 manda, e conferido que nao ha execucao agendada
  entre o run 51 (26/11) e o run 54 (02/12), logo o slot nao foi servido por
  outro run nem pulado. A amplitude medida passa a ser de 4h55 a 21h41.
  Registrado na secao 6 com a consequencia que importa, que nao e o numero e sim
  a data: **mapear cada execucao agendada ao slot imediatamente anterior, nunca a
  data em que ela disparou.** Sem isso um ciclo futuro le a quarta-feira como
  mexida no agendamento e vai procurar defeito onde nao tem. Isso **nao** e item
  novo para a lista de impacto do dono: o egresso continua sendo o unico item que
  destrava publicar.

- **O `workflow_dispatch` nao foi tentado, e essa e a aplicacao da secao 6, nao
  uma omissao.** O ciclo 19 registrou a negativa do classificador de permissao, e
  a secao 6 concluiu que nao vale gastar chamada no dispatch num ciclo que vai
  dar push de qualquer jeito, porque o `workflow_run` disparado pelo deploy
  produz a leitura do dia de graca. Foi o que se fez: a leitura de 02/12 saiu do
  run 54 e a leitura de hoje saiu do run 55, que o push deste ciclo disparou as
  10:16. Nenhuma chamada foi gasta no dispatch e a leitura do dia saiu igual.

- **Os tres secrets seguem vazios, por duas leituras, as duas pelo texto do log.**
  No run 54 (02/12) o bloco `env` de toda etapa imprime `CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ZONE_ID` e `GSC_SERVICE_ACCOUNT_JSON` vazios, e o log diz
  "- Relatorio de indexacao: **pulado**, falta o secret
  `GSC_SERVICE_ACCOUNT_JSON`". **E a leitura de hoje, do run 55 que o push deste
  ciclo disparou as 10:16, diz a mesma coisa com as tres linhas completas:**
  "- Cloudflare: **pulado**, faltam os secrets `CLOUDFLARE_API_TOKEN` e
  `CLOUDFLARE_ZONE_ID`", "- Sitemap: **pulado**, falta o secret
  `GSC_SERVICE_ACCOUNT_JSON`" e "- Relatorio de indexacao: **pulado**, falta o
  secret `GSC_SERVICE_ACCOUNT_JSON`", com o bloco `env` imprimindo os tres
  vazios. **A secao 4b continua nao valendo e os itens a) e b) da checklist do
  dono continuam manuais.** A cor oscilou pela vigesima leitura, e o par deste
  ciclo e mais um contraexemplo curto: no run 54 tres etapas de conteudo vieram
  "skipped" e so o relatorio veio `success`, todas no mesmo segundo (06:58:37), e
  no run 55, mesma configuracao e mesmos secrets ausentes, **as quatro vieram
  `success`**, tambem dentro de um segundo (10:16:40 a 10:16:41), que e a
  assinatura do pulo nos dois casos.
  De passagem, o commit `b8a594ea...` aparece de novo no log, dentro do grupo
  "Runner Image Provisioner", exatamente a confusao que o ciclo 19 corrigiu: nao
  e o `gh-pages`, e o provisionador do runner.

- **A sessao comecou limpa no branch, entao o remedio da secao 6 nao foi
  aplicado.** `git status -sb` imprimiu `## main...origin/main`, com `HEAD`,
  `main` e `origin/main` todos em 3434f95. A intermitencia vai a doze leituras,
  sete limpas a cinco em detached, o que mantem a ordem de ler `git status -sb`
  primeiro em vez de aplicar o `git checkout -B` as cegas.

- **O conector `searchconsole` do Windsor.ai nao foi autorizado.**
  `get_connectors` devolve so `facebook` (tres contas) e `instagram` (duas),
  pelo vigesimo ciclo, nenhuma conta de Search Console. Segue sendo o item mais
  barato dos tres, um clique, e o decimo primeiro ciclo pendente. O link de OAuth
  e gerado na hora com `get_connector_connect_info` e entregue no relatorio e na
  notificacao: **nao entra neste arquivo porque o repositorio e publico e a URL
  carrega token de conta**.

- **A sonda de indexacao deu zero pela decima sexta vez, serie 2 e dezesseis
  zeros.** Amostra de duas consultas, como os ciclos anteriores fixaram, as duas
  em zero, sem uma URL do site em nenhuma. A consulta de custo caiu nos mesmos
  dominios alheios ao termo dos ciclos 16 a 19 (yav.com.br, labra.com.br,
  eesel.ai, tabnews e omie) e a de reuniao qualificada em paginas de concorrentes
  do nicho (Agendor, HubSpot, Pipedrive e RD Station). **O controle de terceiro
  nao foi rodado, de proposito:** a secao 6 registrou que degradou
  monotonicamente e nao vale mais como prova de nada. Nao e deindexacao, e o site
  segue tecnicamente limpo no `gh-pages`, reconferido neste ciclo: `robots.txt`
  com `Allow: /` bloqueando so `/obrigado` e `/lp`, os 9 posts com `index,follow`
  e canonical correta apontando para o proprio slug, sitemap com 14 URLs batendo
  com os slugs reais e HTML cru de 11.095 a 25.948 bytes com 12 a 25 links
  contando todo `<a ` (12 a 18 contando so os internos, pelo metodo que a secao 6
  manda declarar). A condicao de escalar 4 **nao** esta acionada. De passagem, a
  saida da busca deste ciclo ilustra de novo por que ela nao serve ao criterio de
  20 pontos: devolveu uma faixa de implantacao de 3.400 a 17.000 euros de uma
  fonte francesa e um numero de encargos que e de marketing, nao de vendas, com o
  proprio resumo avisando que os valores nao representam o mercado brasileiro.
  Indexacao com valor probatorio so vem do Search Console, e posicao de SERP nao
  se mede com esta ferramenta, entao o passo 3 do passe 3 do prompt agendado,
  achar consulta entre a 8a e a 30a posicao, continua sem instrumento e nao pode
  trocar a pauta.

- **As 4 paginas de outra marca seguem no ar e seguem indexaveis, sem mudanca.**
  Reconferido o `<meta name="robots">`: `/academy` (80.780 B) por declaracao
  explicita `index, follow`, e `/precificacao` (20.885 B), `/usual` (55.953 B) e
  `/en` (49.801 B) **por omissao**. As internas do site que nao devem indexar
  seguem corretas: `/calculadora` (16.080 B) e `/diagnostico` (32.050 B) com
  `noindex`. Continua pendencia do dono.

- **Deploy conferido pelo hash do bundle, nao pela data, como a secao 6 manda.**
  O `dist/assets/index-DkF33cln.js` gerado localmente e o mesmo arquivo que o
  `gh-pages` referencia no `index.html`. O head do `gh-pages` segue em 9f837fc,
  com a mensagem "deploy: 10a437b..." datada de 22/09/2026, que e exatamente o
  estado que o achado de 08/10 descreve para commit que nao muda o `dist`. O site
  publicado e o build atual.

- **Banco de fotos nao e gargalo.** `node carrossel/checar-fotos.mjs` roda sem
  erro e nenhuma foto passou do limite. Sobram 4 livres e duas delas ja tem
  recorte aprovado em `proximos_posts`: `equipe-banner.webp` a 44% e
  `sala-reuniao-tijolo.webp` a 38%. O ambiente "sala da equipe (banner e neon)"
  segue sem capa.

- **A pauta de 29/09, reescrever `tendencias-mercado-comercial-b2b`, segue de pe
  e intocada.** Vigesimo ciclo. Medido de novo, com o mesmo resultado dos ciclos
  15 a 19: 11.095 bytes de HTML cru contra 19.740 a 25.948 dos outros oito, e 12
  links contra 17 a 25, sendo os 12 todos internos e **zero externos**, ou seja o
  post nao cita uma unica fonte, enquanto os outros oito tem de 3 a 9 externos. O
  que o reprova nao e rede de links, e o criterio de 20 pontos, e e precisamente
  o criterio que o egresso fechado impede de corrigir. Nao foi queimada de
  proposito: meia reescrita sem fonte reprovaria na rubrica igual e produziria o
  falso sinal da condicao de escalar 6.

- Build integro: `npm ci` e `npm run build` sem erro, 14 rotas pre-renderizadas
  com `canonical` e sitemap com 14 URLs batendo com os slugs reais.

- **Nada foi publicado e nada foi meio publicado.** A proibicao da secao 6 de
  adicionar link interno para mover indexacao foi respeitada de novo: a rede
  segue saturada entre 12 e 25 links por post e nenhum link foi adicionado, ainda
  que o prompt agendado peca no passo 2 do passe 3. Passe 4 nao se aplica, porque
  nao houve mudanca de conteudo nem capa nova para capturar.

- **O `update_environment` nao foi chamado, pelo sexto ciclo seguido.** E a
  aplicacao do achado de 12/11 que tirou a chamada das etapas fixas: a natureza
  do canal nao mudou, porque esta execucao tambem rodou sozinha, disparada pelo
  agendador as 10:06:34 UTC. Os onze hosts e os dois caminhos que funcionam saem
  pelos canais que persistem, commit, relatorio e notificacao. Nao se le como
  recusa do dono, que segue sem ter sido perguntado por este caminho.

- **Condicao de escalar 7 acionada pelo decimo terceiro ciclo seguido, e a
  recomendacao de espacar segue de pe, sem resposta.** O agendamento continua
  ativo e nao pausado: `cron` em `0 10 * * 2,4`, `enabled: true`, proxima
  execucao em 08/12/2026, e o `updated_at` do agendamento segue em 26/07/2026,
  ou seja nenhum bloco de configuracao foi tocado desde a criacao. Nao houve
  commit do dono no periodo: o ultimo commit do repositorio e o proprio commit
  de documentacao do ciclo 19. A recomendacao segue a mesma, **espacar para
  quinzenal**, porque um ciclo quinzenal de manutencao ainda tem valor (mede
  indexacao, confere deploy pelo hash e reconfere o `gh-pages`) e duas execucoes
  semanais sem egresso nao tem: vinte ciclos consumiram execucao completa para
  produzir, cada um, um commit de documentacao e nenhum artigo. Nada foi alterado
  no agendamento, porque mexer nele sem ordem do dono seria decidir por ele.

**Proximo ciclo:** o gargalo de publicacao nao e pauta, nao e foto, nao e metodo
e nao se resolve dentro do loop, e desde o ciclo 13 isso esta provado por
enumeracao, nao por suposicao. Sao mudancas de configuracao, todas do dono, em
ordem de impacto:

1. **Network access no ambiente `Default`.** Sem egresso a rubrica tem teto de 68
   contra corte de 85 e nenhum artigo passa, por aritmetica. E o unico item que
   destrava **publicar**. O caminho e
   https://code.claude.com/docs/en/cloud-environments#network-access, no ambiente
   `Default`, que e onde as execucoes agendadas rodam. Os onze hosts minimos que a
   rubrica exige: `www.google.com`, `agendor.com.br`, `www.agendor.com.br`,
   `rdstation.com.br`, `www.rdstation.com.br`, `meetime.com.br`,
   `www.meetime.com.br`, `sebrae.com.br`, `www.sebrae.com.br`, `ibge.gov.br` e
   `www.ibge.gov.br`, com apex e `www` nos dois casos porque curinga nao e aceito
   e o conteudo dos concorrentes vive no `www`. **Sao dois os caminhos que
   funcionam:** mudar pelo menu do ambiente, fora da sessao; ou iniciar esta
   rotina por "Run now" e aprovar o pedido dentro dessa execucao, que e a opcao
   sem navegar em Settings. Com egresso aberto, a pauta ja esta escolhida e a
   capa ja esta recortada: a reescrita de `tendencias-mercado-comercial-b2b`,
   cujo defeito medido e justamente nao ter fonte externa nenhuma.
2. **Autorizar o conector `searchconsole` do Windsor.ai**, pelo link de OAuth
   entregue no relatorio e na notificacao de cada ciclo. Destrava **medir**: a
   faixa de 8 a 30 e o estado de indexacao com valor probatorio, que hoje saem de
   um instrumento com serie 2 e dezesseis zeros e com o controle morto. E o item
   mais barato da lista, um clique, e nao depende do item 1 nem do 3. Decimo
   primeiro ciclo pendente.
3. **Secret `GSC_SERVICE_ACCOUNT_JSON` no Actions** (e os dois do Cloudflare).
   Continua sendo o que faz a secao 4b valer e o que tira os itens a) e b) da
   checklist do dono. Com o item 2 feito, deixa de ser o unico caminho para
   medir indexacao e passa a ser so automacao de purge e sitemap.

E, antes das tres, a decisao de **espacar o agendamento para quinzenal** enquanto
nenhuma delas acontecer, pela condicao de escalar 7 acima, agora no decimo
terceiro ciclo seguido.

Nos tres casos, nunca medir indexacao por `site:` sozinho, nunca pela sonda de
titulo sozinha, e nunca por cor de etapa do Actions: so pelo texto do log e pelo
Search Console. E, no passe 3, nao gastar chamada no `workflow_dispatch` se o
ciclo for dar push: a leitura do dia vem do run que o `workflow_run` dispara
depois do deploy. Ao ler execucao agendada, mapea-la ao slot anterior a ela,
nunca a data em que disparou.

## 7i. Estado anterior (01/12/2026)

- **Decimo nono ciclo seguido sem artigo novo, e o gargalo nao mudou: egresso de
  rede.** Conferido antes de qualquer outra coisa, como a secao 7 anterior
  mandou. Respondem so os hosts do GitHub: `api.github.com` 200 e
  `raw.githubusercontent.com` 301. Os onze hosts da lista de impacto caem todos
  com codigo 000 no `curl`, e o `curl -v` em `www.agendor.com.br` mostra o proxy
  respondendo `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting
  allows this host)` ao CONNECT. `get_environment` devolve o mesmo ambiente
  `Default` com `network.type: limited`, `allowed_hosts: []` e
  `editable_by_you: true`. A aritmetica da rubrica nao mudou: sem abrir fonte o
  criterio de 20 pontos reprova por definicao, sem abrir os 3 primeiros
  organicos o de 12 nao se mede. Soma 32 de 100, teto de 68 contra corte de 85.
  **O loop de conteudo nao foi rodado**, como as secoes 7 anteriores
  determinaram. As tres vias de leitura seguem fechadas e nenhuma foi reaberta,
  e a busca por alavancas dentro do loop segue encerrada, como a secao 6 manda.

- **O achado do ciclo e uma segunda trava, e ela nao e de rede: o
  `workflow_dispatch` do passe 3 foi negado pelo classificador de permissao.** A
  chamada `POST .../actions/workflows/pos-deploy.yml/dispatches` voltou com
  "Permission for this action was denied by the Claude Code auto mode
  classifier. Reason: [Destructive or Unwanted Actions]". Nao foi reinsistida,
  como a regra do harness manda. **Mas a trava custou menos do que parecia, e a
  propria apuracao deste ciclo achou o contorno: o `workflow_run`.** O
  `pos-deploy.yml` dispara sozinho depois do deploy, entao o push deste ciclo
  gerou o run 52 as 10:13 e com ele a leitura dos secrets com data de hoje, sem
  dispatch. O que o dispatch dava e o `workflow_run` nao da e a leitura **antes**
  do push, e nada na decisao de pauta depende dela. Registrado na secao 6, com a
  consequencia pratica de nao gastar chamada no dispatch em ciclo que vai dar
  push de qualquer jeito. Isso **nao** e um item novo para a lista de impacto do
  dono: a liberacao de egresso continua sendo o unico item que destrava publicar.

- **Os tres secrets seguem vazios, e a leitura e do proprio dia, pelo run que o
  push disparou.** Primeiro foi lido o run 51 (agendado, 26/11), cinco dias
  atras, porque era o unico disponivel antes do push. Depois do push, o run 52
  (`workflow_run`, 01/12 as 10:13) deu a leitura de hoje: o bloco `env` de toda
  etapa imprime `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID` e
  `GSC_SERVICE_ACCOUNT_JSON` vazios, com o log dizendo as tres linhas: "-
  Cloudflare: **pulado**, faltam os secrets", "- Sitemap: **pulado**, falta o
  secret `GSC_SERVICE_ACCOUNT_JSON`" e "- Relatorio de indexacao: **pulado**,
  falta o secret `GSC_SERVICE_ACCOUNT_JSON`". **A secao 4b continua nao valendo
  e os itens a) e b) da checklist do dono continuam manuais.** A cor oscilou
  pela decima oitava leitura: no run 51 tres etapas de conteudo vieram "skipped"
  e uma `success`, e no run 52 as quatro vieram `success`, as quatro dentro de um
  segundo (10:13:26 a 10:13:27), que e a assinatura do pulo. Os dois runs, mesma
  configuracao, cores diferentes, pela enesima vez.

- **Correcao de leitura deste proprio ciclo, registrada porque a primeira versao
  desta secao errou:** o `b8a594e` que aparece no log do run 51 nao e o
  `gh-pages`, e o commit do **Runner Image Provisioner** do runner do GitHub,
  dentro do grupo "Runner Image Provisioner". Um ciclo futuro que copiasse aquele
  numero concluiria que o `gh-pages` andou. Nao andou: o head do `gh-pages` esta
  em 9f837fc, com a mensagem "deploy: 10a437b..." datada de 22/09/2026, que e
  exatamente o estado que o achado de 08/10 descreve para um commit que nao muda
  o `dist`. A prova de deploy e o hash do bundle, conferida abaixo, nunca um SHA
  pescado do log.

- **O atraso do agendador caiu, e a leitura foi conferida contra a anterior antes
  de ser classificada, como a secao 6 passou a mandar.** A execucao agendada de
  26/11 (run 51) saiu as 19:04:20 UTC contra o `cron` de 09:17, ou seja
  **9h47m20s**, **abaixo** dos 10h54 de 24/11, que segue sendo a maxima medida.
  A serie das cinco ultimas fica em 8h20, 9h20, 9h02, 10h54 e 9h47: nenhum
  recorde novo, e o par 10h54 seguido de 9h47 reforca a leitura de oscilacao
  larga em vez de crescimento monotono, que e a mesma correcao de 24/11. A
  amplitude medida continua de 4h55 a 10h54. A consequencia operacional e a
  mesma desde 27/10 e e ela que importa: a agendada de 26/11 saiu quase nove
  horas depois do loop daquele dia (10:06) e depois do run 50 que o push do
  ciclo 18 disparou (10:14). **A agendada de hoje ainda nao existia as 10:07,
  pela decima quarta vez seguida**, e neste ciclo isso pesou mais que nos
  anteriores, porque o dispatch que contornava o atraso foi negado.

- **A sessao comecou em detached HEAD, entao o remedio da secao 6 foi
  aplicado.** `git status -sb` imprimiu `## HEAD (no branch)`, com o HEAD em
  2c2d40f e o branch local `main` e o `origin/main` parados em b888620, **dois
  commits atras, nao um**, que e a primeira vez que a defasagem passa de um
  commit. Conferido com `git merge-base --is-ancestor main HEAD` antes de
  apontar o branch com `git checkout -B main 2c2d40f`, e nenhum `git pull` nem
  force-push foi usado. A intermitencia vai a onze leituras, seis limpas a cinco
  em detached, o que mantem a ordem de ler `git status -sb` primeiro em vez de
  aplicar o remedio as cegas.

- **O conector `searchconsole` do Windsor.ai nao foi autorizado.**
  `get_connectors` devolve so `facebook` (tres contas) e `instagram` (duas),
  pelo decimo nono ciclo, nenhuma conta de Search Console. Segue sendo o item
  mais barato dos tres, um clique, e o decimo ciclo pendente. O link de OAuth e
  gerado na hora com `get_connector_connect_info` e entregue no relatorio e na
  notificacao: **nao entra neste arquivo porque o repositorio e publico e a URL
  carrega token de conta**.

- **A sonda de indexacao deu zero pela decima quinta vez, serie 2 e quinze
  zeros.** Amostra de duas consultas, como os ciclos anteriores fixaram, as duas
  em zero. A consulta de custo caiu nos mesmos dominios alheios ao termo dos
  ciclos 16 a 18 (yav.com.br, labra.com.br, eesel.ai, mais tabnews e omie) e a
  de reuniao qualificada em paginas de concorrentes do nicho (Agendor, HubSpot,
  Pipedrive e RD Station), sem uma URL do site em nenhuma das duas. **O controle
  de terceiro nao foi rodado, de proposito:** a secao 6 registrou que degradou
  monotonicamente e nao vale mais como prova de nada. Nao e deindexacao, e o
  site segue tecnicamente limpo no `gh-pages`, reconferido neste ciclo:
  `robots.txt` com `Allow: /` bloqueando so `/obrigado` e `/lp`, os 9 posts com
  `index,follow` e canonical correta apontando para o proprio slug, sitemap com
  14 URLs batendo com os slugs reais e HTML cru de 11.095 a 25.948 bytes com 12
  a 25 links contando todo `<a ` (12 a 18 contando so os internos, pelo metodo
  que a secao 6 manda declarar). A condicao de escalar 4 **nao** esta acionada.
  De passagem, a saida da busca deste ciclo ilustra de novo por que ela nao
  serve ao criterio de 20 pontos: devolveu um salario medio de R$ 7.095,23
  atribuido a um blog, com o proprio resumo avisando que convem conferir a
  fonte, que e exatamente o que a rubrica proibe. Indexacao com valor probatorio
  so vem do Search Console, e posicao de SERP nao se mede com esta ferramenta,
  entao o passo 3 do passe 3 do prompt agendado, achar consulta entre a 8a e a
  30a posicao, continua sem instrumento e nao pode trocar a pauta.

- **As 4 paginas de outra marca seguem no ar e seguem indexaveis, sem mudanca.**
  Reconferido o `<meta name="robots">`: `/academy` (80.780 B) por declaracao
  explicita `index, follow`, e `/precificacao` (20.885 B), `/usual` (55.953 B) e
  `/en` (49.801 B) **por omissao**. As internas do site que nao devem indexar
  seguem corretas: `/calculadora` (16.080 B) e `/diagnostico` (32.050 B) com
  `noindex`. Continua pendencia do dono.

- **Deploy conferido pelo hash do bundle, nao pela data, como a secao 6 manda.**
  O `dist/assets/index-DkF33cln.js` gerado localmente e o mesmo arquivo que o
  `gh-pages` referencia no `index.html`. O site publicado e o build atual.

- **Banco de fotos nao e gargalo.** `node carrossel/checar-fotos.mjs` roda sem
  erro e nenhuma foto passou do limite. Sobram 4 livres e duas delas ja tem
  recorte aprovado em `proximos_posts`: `equipe-banner.webp` a 44% e
  `sala-reuniao-tijolo.webp` a 38%. O ambiente "sala da equipe (banner e neon)"
  segue sem capa.

- **A pauta de 29/09, reescrever `tendencias-mercado-comercial-b2b`, segue de pe
  e intocada.** Decimo nono ciclo. Medido de novo, com o mesmo resultado dos
  ciclos 15 a 18: 11.095 bytes de HTML cru contra 19.740 a 25.948 dos outros
  oito, e 12 links contra 17 a 25, sendo os 12 todos internos e **zero
  externos**, ou seja o post nao cita uma unica fonte, enquanto os outros oito
  tem de 3 a 9 externos. O que o reprova nao e rede de links, e o criterio de 20
  pontos, e e precisamente o criterio que o egresso fechado impede de corrigir.
  Nao foi queimada de proposito: meia reescrita sem fonte reprovaria na rubrica
  igual e produziria o falso sinal da condicao de escalar 6.

- Build integro: `npm ci` e `npm run build` sem erro, 14 rotas
  pre-renderizadas com `canonical` e sitemap com 14 URLs batendo com os slugs
  reais.

- **Nada foi publicado e nada foi meio publicado.** A proibicao da secao 6 de
  adicionar link interno para mover indexacao foi respeitada de novo: a rede
  segue saturada entre 12 e 25 links por post e nenhum link foi adicionado, ainda
  que o prompt agendado peca no passo 2 do passe 3. Passe 4 nao se aplica, porque
  nao houve mudanca de conteudo nem capa nova para capturar.

- **O `update_environment` nao foi chamado, pelo quinto ciclo seguido.** E a
  aplicacao do achado de 12/11 que tirou a chamada das etapas fixas: a natureza
  do canal nao mudou, porque esta execucao tambem rodou sozinha, disparada pelo
  agendador as 10:06:19 UTC. A negativa do `workflow_dispatch` deste ciclo nao
  muda essa leitura, reforca: os dois sao canal sincrono de permissao e os dois
  morrem numa sessao sem ninguem dentro. Os onze hosts e os dois caminhos que
  funcionam saem pelos canais que persistem, commit, relatorio e notificacao.
  Nao se le como recusa do dono, que segue sem ter sido perguntado por este
  caminho.

- **Condicao de escalar 7 acionada pelo decimo segundo ciclo seguido, e a
  recomendacao de espacar segue de pe, sem resposta.** O agendamento continua
  ativo e nao pausado: `cron` em `0 10 * * 2,4`, `enabled: true`, proxima
  execucao em 03/12/2026, e o `updated_at` do agendamento segue em 26/07/2026,
  ou seja nenhum bloco de configuracao foi tocado desde a criacao. Nao houve
  commit do dono no periodo: o ultimo commit do repositorio e o proprio commit
  de documentacao do ciclo 18. A recomendacao segue a mesma, **espacar para
  quinzenal**, porque um ciclo quinzenal de manutencao ainda tem valor (mede
  indexacao, confere deploy pelo hash e reconfere o `gh-pages`) e duas execucoes
  semanais sem egresso nao tem: dezenove ciclos consumiram execucao completa
  para produzir, cada um, um commit de documentacao e nenhum artigo. O valor do
  ciclo de manutencao nao caiu com a negativa do dispatch, porque o
  `workflow_run` cobre a leitura, mas tambem nao subiu. Nada foi alterado no
  agendamento, porque mexer nele sem ordem do dono seria decidir por ele.

**Proximo ciclo:** o gargalo de publicacao nao e pauta, nao e foto, nao e metodo
e nao se resolve dentro do loop, e desde o ciclo 13 isso esta provado por
enumeracao, nao por suposicao. Sao mudancas de configuracao, todas do dono, em
ordem de impacto:

1. **Network access no ambiente `Default`.** Sem egresso a rubrica tem teto de 68
   contra corte de 85 e nenhum artigo passa, por aritmetica. E o unico item que
   destrava **publicar**. O caminho e
   https://code.claude.com/docs/en/cloud-environments#network-access, no ambiente
   `Default`, que e onde as execucoes agendadas rodam. Os onze hosts minimos que a
   rubrica exige: `www.google.com`, `agendor.com.br`, `www.agendor.com.br`,
   `rdstation.com.br`, `www.rdstation.com.br`, `meetime.com.br`,
   `www.meetime.com.br`, `sebrae.com.br`, `www.sebrae.com.br`, `ibge.gov.br` e
   `www.ibge.gov.br`, com apex e `www` nos dois casos porque curinga nao e aceito
   e o conteudo dos concorrentes vive no `www`. **Sao dois os caminhos que
   funcionam:** mudar pelo menu do ambiente, fora da sessao; ou iniciar esta
   rotina por "Run now" e aprovar o pedido dentro dessa execucao, que e a opcao
   sem navegar em Settings. Com egresso aberto, a pauta ja esta escolhida e a
   capa ja esta recortada: a reescrita de `tendencias-mercado-comercial-b2b`,
   cujo defeito medido e justamente nao ter fonte externa nenhuma.
2. **Autorizar o conector `searchconsole` do Windsor.ai**, pelo link de OAuth
   entregue no relatorio e na notificacao de cada ciclo. Destrava **medir**: a
   faixa de 8 a 30 e o estado de indexacao com valor probatorio, que hoje saem de
   um instrumento com serie 2 e quinze zeros e com o controle morto. E o item
   mais barato da lista, um clique, e nao depende do item 1 nem do 3. Decimo
   ciclo pendente.
3. **Secret `GSC_SERVICE_ACCOUNT_JSON` no Actions** (e os dois do Cloudflare).
   Continua sendo o que faz a secao 4b valer e o que tira os itens a) e b) da
   checklist do dono. Com o item 2 feito, deixa de ser o unico caminho para
   medir indexacao e passa a ser so automacao de purge e sitemap. Segue com o
   mesmo peso de antes: a negativa do dispatch nao mudou nada aqui, porque o run
   do `workflow_run` continua dando o estado dos secrets no proprio dia.

E, antes das tres, a decisao de **espacar o agendamento para quinzenal** enquanto
nenhuma delas acontecer, pela condicao de escalar 7 acima, agora no decimo
segundo ciclo seguido.

Nos tres casos, nunca medir indexacao por `site:` sozinho, nunca pela sonda de
titulo sozinha, e nunca por cor de etapa do Actions: so pelo texto do log e pelo
Search Console. E, no passe 3, nao gastar chamada no `workflow_dispatch` se o
ciclo for dar push: a leitura do dia vem do run que o `workflow_run` dispara
depois do deploy, como a secao 6 passou a mandar.
