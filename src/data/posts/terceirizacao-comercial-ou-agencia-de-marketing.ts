import type { Post } from './types'

export const post: Post = {
  slug: 'terceirizacao-comercial-ou-agencia-de-marketing',
  title: 'Terceirização comercial ou agência de marketing?',
  excerpt:
    'Terceirização comercial ou agência de marketing? Onde cada uma termina, quando terceirizar marketing ou contratar equipe e como achar onde o funil quebra.',
  date: '2026-12-17',
  updated: '2026-12-31',
  readingMinutes: 13,
  category: 'Estratégia',
  cover: '/blog/cover-terceirizacao-ou-agencia.jpg',
  ogImage: '/blog/og-terceirizacao-ou-agencia.jpg',
  keywords: [
    'terceirização comercial ou agência de marketing',
    'diferença entre agência de marketing e terceirização comercial',
    'agência de marketing gera leads mas não vende',
    'quem atende os leads da agência de marketing',
    'SDR terceirizado ou agência de marketing',
    'terceirizar marketing ou contratar equipe',
    'terceirização de marketing',
  ],
  content: [
    {
      type: 'p',
      text: 'Terceirização comercial ou agência de marketing é uma escolha que se resolve olhando onde o seu funil para, e não qual fornecedor parece mais completo. A agência de marketing responde até o lead existir: visita, clique, formulário preenchido. A terceirização comercial responde do contato em diante: ligação, conversa com quem decide, reunião e, quando o escopo inclui closer, a venda. Se os leads chegam e ninguém liga, comprar mais mídia não resolve. Se ninguém chega e o time liga bem, contratar mais SDR também não.',
    },
    {
      type: 'p',
      text: 'A confusão acontece porque os dois serviços se vendem com a mesma palavra, crescimento, e cobram por coisas diferentes. O dono contrata a agência esperando reunião na agenda e recebe relatório de custo por lead. Ou contrata um time de prospecção esperando que ele resolva a falta de demanda num mercado em que ninguém conhece a marca.',
    },

    {
      type: 'h2',
      text: 'Qual a diferença entre terceirização comercial e agência de marketing?',
    },
    {
      type: 'p',
      text: 'A diferença está na métrica pela qual cada uma responde. A agência de marketing responde por demanda gerada, medida em alcance, clique, custo por lead e volume de formulários; a terceirização comercial responde por conversa com decisor, reunião qualificada e, quando inclui fechamento, venda.',
    },
    {
      type: 'p',
      text: 'O [Agendor define outsourcing comercial](https://www.agendor.com.br/blog/outsourcing-comercial/) como "a prática de terceirizar a área comercial de uma empresa, total ou parcialmente", e a palavra que importa ali é área comercial. Uma agência pode até operar o seu CRM e escrever o seu e-mail de nutrição, mas o compromisso dela termina quando o contato chega. A tabela mostra onde cada responsabilidade começa e acaba.',
    },
    {
      type: 'table',
      caption: 'Agência de marketing e terceirização comercial, critério por critério',
      headers: ['Critério', 'Agência de marketing', 'Terceirização comercial'],
      rows: [
        [
          'O que entrega',
          'Campanhas, anúncios, conteúdo, site e formulário',
          'Contato ativo, cadência, reunião agendada e, com closer, negociação',
        ],
        [
          'Métrica pela qual responde',
          'Custo por lead, volume de leads, conversão do site',
          'Reuniões qualificadas, comparecimento, oportunidades e vendas',
        ],
        [
          'Onde a responsabilidade termina',
          'No lead registrado no CRM ou na planilha',
          'Na reunião entregue ou no contrato assinado, conforme o escopo',
        ],
        [
          'Depende da outra para dar resultado?',
          'Sim: lead sem atendimento não vira venda',
          'Não necessariamente: prospecção ativa roda sem nenhum lead de marketing',
        ],
        [
          'O que você precisa ter do seu lado',
          'Alguém que atenda e qualifique os leads no mesmo dia',
          'Definição do cliente ideal e alguém que receba as reuniões',
        ],
        [
          'Sinal de que contratou a errada',
          'Leads parados no CRM sem primeiro contato',
          'Time ligando para lista fria enquanto a demanda que entra fica sem resposta',
        ],
      ],
    },

    { type: 'h2', text: 'Por que mais leads nem sempre aumentam as vendas?' },
    {
      type: 'p',
      text: 'Porque a agência trabalha numa faixa de conversão estreita, e o ganho dela se perde se ninguém atende rápido. O [Panorama de Geração de Leads no Brasil 2025, da Leadster, resumido pelo Agendor](https://www.agendor.com.br/blog/panorama-de-geracao-de-leads-no-brasil/), analisou 2.861 sites e encontrou mediana de 2,50% de conversão de visitante em lead qualificado no B2B, contra 2,98% no mercado como um todo. No geral, 1 em cada 34 visitantes vira lead qualificado.',
    },
    {
      type: 'p',
      text: 'Com a conversão parada nessa faixa, dobrar o número de leads quase sempre exige dobrar o tráfego, e tráfego custa mídia. Esse investimento só volta se o lead for atendido enquanto ainda está interessado.',
    },
    {
      type: 'p',
      text: 'E o atendimento é justamente o ponto fraco do mercado. No [Inside Sales Benchmark Brasil 2022, da Meetime](https://meetime.com.br/blog/podcast/destaques-do-inside-sales-benchmark-brasil-2022/), um levantamento de quatro anos atrás, só 30% do mercado abordava leads inbound em até 10 minutos. A mesma Meetime, num [texto de 2018 sobre tempo de resposta](https://meetime.com.br/blog/vendas/o-que-e-response-time/), reproduz o estudo do professor James Oldroyd, do MIT: a chance de qualificar um lead cai 21 vezes quando a ligação sai em 30 minutos em vez de 5.',
    },
    {
      type: 'p',
      text: 'O mesmo Panorama da Leadster registra que 54,13% das empresas B2B da amostra usam CRM. Nas demais, o lead cai num e-mail ou num WhatsApp, e ninguém consegue dizer quanto tempo ele esperou. É nesse espaço entre a agência e o comercial que a venda some sem que nenhum dos dois relatórios mostre.',
    },

    { type: 'h2', text: 'Como descobrir onde o seu funil quebra antes de contratar?' },
    {
      type: 'p',
      text: 'Fazendo a conta do lead parado com os dados do último mês. Ela usa só o que você já tem no CRM ou na planilha, e diz qual dos dois fornecedores resolve o seu problema.',
    },
    {
      type: 'ul',
      items: [
        'Passo 1: conte quantos leads entraram no mês, de qualquer canal. Se ninguém consegue responder, o primeiro problema é medição, e nenhuma das duas contratações vai provar resultado antes de existir um CRM.',
        'Passo 2: desses, conte quantos receberam o primeiro contato no mesmo dia útil. A diferença entre o passo 1 e o passo 2 é o seu lead parado.',
        'Passo 3: conte quantos viraram reunião com alguém que decide. Lead atendido que não vira reunião aponta para qualificação ruim ou para oferta que não convence.',
        'Passo 4: conte quantas reuniões viraram proposta e quantas propostas fecharam. Se o funil morre aqui, o gargalo é fechamento, e mais lead só aumenta a fila.',
        'Critério de corte proposto neste artigo: se o lead parado do passo 2 passa de metade dos leads do passo 1, a próxima contratação é comercial, não de mídia. Se quase todo lead é atendido no dia e mesmo assim o volume não enche a agenda, aí sim o gargalo é demanda.',
      ],
    },
    {
      type: 'p',
      text: 'Um exemplo com números ilustrativos, e não de cliente: um site recebe 4.000 visitas por mês. Na mediana B2B do Panorama, isso dá 100 leads qualificados (4.000 × 2,50%). Se 60 deles recebem o primeiro contato só no dia seguinte, levar o site a 200 leads com mais mídia leva junto o lead parado para perto de 120. O dinheiro novo financia mais espera, não mais venda.',
    },
    {
      type: 'table',
      caption: 'Sintoma, onde o funil quebra e o que contratar primeiro',
      headers: ['Sintoma', 'Onde quebra', 'O que contratar primeiro'],
      rows: [
        [
          'Poucos leads, e todos atendidos no mesmo dia',
          'Topo do funil',
          'Agência de marketing ou produção própria de conteúdo',
        ],
        [
          'Leads entram, mas o primeiro contato leva dias',
          'Atendimento',
          'SDR terceirizado ou rotina interna de atendimento',
        ],
        [
          'Leads atendidos, mas pouca reunião marcada',
          'Qualificação ou oferta',
          'Revisar com a agência o que conta como lead, e o roteiro de quem liga',
        ],
        [
          'Reuniões acontecem, mas não fecham',
          'Fechamento',
          'Closer, interno ou terceirizado; mais lead piora a fila',
        ],
        [
          'Poucas empresas-alvo e ticket alto',
          'Inbound não alcança quem decide',
          'Prospecção ativa conta a conta, com marketing de apoio',
        ],
        [
          'Ninguém sabe quantos leads entraram no mês',
          'Medição',
          'CRM e rotina de registro, antes de qualquer fornecedor',
        ],
      ],
    },
    {
      type: 'p',
      text: 'A quinta linha merece atenção em B2B. Quando o seu mercado inteiro cabe numa lista de algumas centenas de empresas, esperar que o decisor encontre o anúncio é a forma mais lenta de chegar até ele. Nesse caso a prospecção ativa vem primeiro e o marketing entra depois, com material que o vendedor usa na conversa. Mas é prospecção conta a conta, não máquina de volume: uma squad em cadência queima uma base desse tamanho em poucos meses, como mostra a parte sobre mercado endereçável em [por que terceirizar a operação comercial, e quando não](/blog/por-que-terceirizar-operacao-comercial).',
    },

    { type: 'h2', text: 'Terceirizar marketing ou contratar equipe própria?' },
    {
      type: 'p',
      text: 'Terceirize o marketing quando você precisa de várias especialidades e nenhuma delas enche a semana de uma pessoa. Contrate equipe quando uma função já ocupa alguém em tempo integral, ou quando o produto é tão técnico que você reescreveria tudo o que viesse de fora. E se ninguém na empresa decide prioridade e cobra resultado, essa pessoa vem antes de qualquer fornecedor.',
    },
    {
      type: 'p',
      text: 'O mercado está dividido quase ao meio. No [Panorama de Marketing 2026 da RD Station](https://www.rdstation.com/pesquisas/panoramas-rd-station/edicao-2026/marketing/maturidade-operacional/), com 1.351 respondentes e dados de 2025, 47% das empresas fazem todo o marketing dentro de casa, 28% contam com agência, 18% com freelancer e 7% com agência e freelancer. Na indústria e nas empresas de grande porte, a fatia que usa agência sobe para 40%.',
    },
    {
      type: 'table',
      caption: 'Equipe própria, agência, freelancer ou modelo misto: quando cada um serve',
      headers: ['Modelo', 'Serve quando', 'O que costuma faltar', 'O que cobrar todo mês'],
      rows: [
        [
          'Equipe própria',
          'Uma função já ocupa uma pessoa inteira, ou o produto exige conhecimento técnico',
          'Especialidade: quem escreve bem raramente também compra mídia e cuida do site',
          'Leads dentro do perfil, por canal',
        ],
        [
          'Agência',
          'Você precisa de mídia, design, conteúdo e site, sem volume para contratar cada um',
          'Contexto do seu cliente, porque a equipe se divide entre várias contas',
          'Custo por lead dentro do perfil e motivo de cada lead recusado',
        ],
        [
          'Freelancer',
          'A entrega tem começo e fim, como um site novo ou uma série de vídeos',
          'Continuidade: ninguém responde pelo conjunto',
          'Prazo e entrega combinados',
        ],
        [
          'Misto: uma pessoa interna mais agência',
          'Já existe verba e falta alguém para decidir prioridade',
          'Fronteira escrita entre o que é de um e o que é do outro',
          'Um relatório só, montado pela pessoa interna',
        ],
      ],
    },

    { type: 'h2', text: 'Quanto custa terceirizar o marketing, comparado com contratar?' },
    {
      type: 'p',
      text: 'Em pouco mais da metade das agências, até R$ 5 mil por mês, menos do que custa o analista do exemplo abaixo. O [Panorama de Agências 2026, também da RD Station](https://www.rdstation.com/pesquisas/panoramas-rd-station/edicao-2026/agencias-consultorias/clientes/), perguntou a 349 agências e consultorias o ticket médio por cliente: até R$ 2 mil em 34% delas, de R$ 2 mil a R$ 5 mil em 22%, de R$ 5 mil a R$ 10 mil em 17%, de R$ 10 mil a R$ 15 mil em 9% e acima de R$ 15 mil por mês em 18%. Somando as duas primeiras faixas, 56% ficam em até R$ 5 mil. A pesquisa não diz se a verba de mídia está dentro, então confirme isso em cada proposta.',
    },
    {
      type: 'p',
      text: 'Do outro lado, um analista com salário bruto de R$ 4.000, valor ilustrativo, custa R$ 5.400 por mês no Simples Nacional e R$ 7.000 no Lucro Presumido, com os multiplicadores de 1,35 e 1,75 explicados na [conta do custo real de um funcionário CLT](/blog/quanto-custa-terceirizar-time-de-vendas). Uma pessoa só já passa do ticket médio de mais da metade das agências, sem contar ferramentas e quem cobre as férias.',
    },
    {
      type: 'p',
      text: 'Só que as duas compras são diferentes. O contrato de R$ 2 mil não traz ninguém dedicado, e o analista não traz designer nem gestor de tráfego. Quando as próprias agências listam por que perdem clientes, valor não percebido (16%) e expectativa desalinhada (12%) aparecem na frente de preço (10%), na mesma pesquisa. O que evita os dois primeiros é escopo escrito, não desconto.',
    },

    { type: 'h2', text: 'Terceirização de marketing: o que precisa ficar dentro de casa?' },
    {
      type: 'p',
      text: 'Quatro coisas: a definição do cliente ideal, as contas e os dados, a leitura dos números e o primeiro contato com o lead. Campanha, design, conteúdo e site podem ir para fora, desde que esses quatro pontos tenham dono na sua empresa.',
    },
    {
      type: 'ul',
      items: [
        'Cliente ideal e oferta. A agência testa mensagem e público, mas segmento, porte e cargo que interessam são decisão de quem conhece a margem de cada venda.',
        'Contas no nome da sua empresa. Anúncios, domínio, analytics e CRM ficam com você, e a agência entra como usuária. Se a conta é dela, o histórico das campanhas sai junto no fim do contrato.',
        'Leitura dos números. No Panorama de Marketing 2026, 38% das empresas não têm ninguém que cuide da análise de dados, e só 11% se apoiam na agência para isso. Contratar fornecedor não preenche essa cadeira sozinho.',
        'Primeiro contato com o lead. Agência e analista de marketing raramente têm essa etapa no escopo. Ela precisa de um vendedor ou SDR, seu ou terceirizado, com prazo medido.',
      ],
    },
    {
      type: 'p',
      text: 'Peça também o nome de quem vai cuidar da sua conta e o prazo de reposição. No [retrato das agências brasileiras em 2025](https://www.rdstation.com/pesquisas/panoramas-rd-station/edicao-2026/agencias-consultorias/cenario/), 58% desligaram pelo menos uma pessoa no ano. A pessoa que conhece o seu negócio pode sair no meio do contrato, e isso vale para a agência tanto quanto para a sua folha.',
    },
    {
      type: 'p',
      text: 'Repare que agência ou equipe própria resolve a mesma metade do funil, a que termina no lead. Se a conta do lead parado deu alta, trocar uma pela outra não muda a venda. Nesse caso o marketing fica como está e a contratação do trimestre é quem liga.',
    },

    { type: 'h2', text: 'Quando faz sentido contratar as duas ao mesmo tempo?' },
    {
      type: 'p',
      text: 'Quando já existe demanda entrando e falta quem a atenda, ou quando o comercial está rodando e esbarra num mercado que não conhece a marca. Nos dois casos o contrato que decide o resultado não é o de nenhum dos fornecedores, é o acordo de passagem entre eles.',
    },
    {
      type: 'p',
      text: 'Esse desenho é o padrão do mercado: no mesmo benchmark da Meetime de 2022, 70% das empresas que abordam leads inbound trabalham com SDR. O que costuma faltar é a regra escrita da passagem.',
    },
    {
      type: 'p',
      text: 'O [levantamento da RD Station sobre integração entre marketing e vendas](https://www.rdstation.com/pesquisas/panoramas-rd-station/edicao-2026/conexao-marketing-vendas/), com 3.444 respondentes, mede essa falta: 62% das empresas não têm acordo definido entre os dois times. Entre as que têm, 39% atingem a meta de vendas, contra 20% das que não têm. É associação, não prova de causa, mas o acordo custa uma reunião e cabe em três cláusulas.',
    },
    {
      type: 'ul',
      items: [
        'Definição escrita de lead que passa. Cargo, porte, segmento e dado de contato válido, decididos antes da primeira campanha. O mesmo raciocínio vale para a etapa seguinte, detalhado em [o que conta como reunião qualificada em prospecção B2B](/blog/o-que-conta-como-reuniao-qualificada).',
        'Prazo do primeiro contato e quem mede. O lead entra no CRM com data e hora, e o relatório do comercial mostra quanto tempo cada um esperou. Sem esse registro, a discussão entre agência e comercial vira opinião.',
        'Devolutiva do lead recusado. Todo lead descartado volta para a agência com o motivo, para que a segmentação da campanha mude no mês seguinte. É o que impede a agência de otimizar para custo por lead barato que ninguém consegue atender.',
      ],
    },
    {
      type: 'p',
      text: 'Cuidado com o fornecedor que vende as duas coisas sob uma meta só. Uma proposta que promete leads e vendas sem separar quanto de cada um será entregue não deixa você descobrir qual das duas metades falhou. As perguntas para separar isso antes da assinatura estão em [como escolher empresa de terceirização comercial](/blog/como-escolher-empresa-terceirizacao-comercial).',
    },

    { type: 'h2', text: 'Onde a Nexxus fica nessa divisão?' },
    {
      type: 'p',
      text: 'No lado comercial da tabela. O que está descrito em [terceirização e estruturação comercial](/servicos) é uma squad de SDR, Hunter, Closer e Social Seller, com Head Comercial e Sales Ops na gestão, e a arquitetura comercial (cliente ideal, oferta e canal) definida antes das pessoas.',
    },
    {
      type: 'p',
      text: 'O papel que mais interessa a quem já tem agência é o SDR, que no nosso desenho atende os leads inbound e também faz prospecção ativa. Ou seja, ele senta exatamente no ponto de passagem da tabela acima. A cadência de prospecção que publicamos vai do primeiro ao décimo segundo dia, alternando mensagem, ligação, e-mail e áudio até a mensagem de encerramento: é uma regra no lugar da memória de alguém.',
    },
    {
      type: 'p',
      text: 'O social selling é o ponto que confunde a fronteira, porque acontece no LinkedIn, o mesmo canal da agência. Na descrição pública da nossa squad ele fica do lado comercial: o Hunter prospecta o cliente ideal com social selling, listas segmentadas e abordagem consultiva. O que muda em relação à agência é a métrica, conversa com decisor em vez de alcance da publicação. Quando o diagnóstico da conta acima aponta para o topo do funil, a recomendação honesta é agência de marketing, e não squad comercial. Quem fecha a venda em cada formato está explicado em [quem fecha a venda quando a prospecção é terceirizada](/blog/quem-fecha-a-venda-prospeccao-terceirizada).',
    },
    {
      type: 'p',
      text: 'Se a conta do lead parado apontou para atendimento ou fechamento, uma conversa de diagnóstico pode ser marcada pela [página de contato](/contato). Se você ainda está decidindo se o comercial deve ficar dentro de casa, o comparativo está em [terceirizar ou montar time de vendas interno](/blog/terceirizar-ou-estruturar-comercial-interno).',
    },
  ],
  faq: [
    {
      pergunta: 'Terceirização comercial ou agência de marketing: qual contratar primeiro?',
      resposta:
        'A que resolve o ponto onde o seu funil quebra hoje. Se mais da metade dos leads do mês não recebe contato no mesmo dia útil, o gargalo é comercial e mais mídia só aumenta a fila. Se quase todos os leads são atendidos rápido e mesmo assim a agenda não enche, o gargalo é demanda e a agência vem primeiro.',
    },
    {
      pergunta: 'É melhor terceirizar o marketing ou contratar uma equipe interna?',
      resposta:
        'Terceirize se você precisa de mídia, design, conteúdo e site ao mesmo tempo e nenhum deles ocupa uma pessoa inteira. Contrate se uma função já enche a semana de alguém ou se o produto é técnico demais para quem está de fora. O modelo misto, com uma pessoa interna decidindo e a agência executando, atende quem já tem verba e não tem quem cobre resultado.',
    },
    {
      pergunta: 'Quanto custa terceirizar o marketing de uma empresa?',
      resposta:
        'No Panorama de Agências 2026 da RD Station, 34% das agências têm ticket médio de até R$ 2 mil por cliente, 22% ficam entre R$ 2 mil e R$ 5 mil, e 18% passam de R$ 15 mil por mês. A pesquisa não informa se a verba de anúncios está incluída, então peça a proposta com o serviço e a mídia em linhas separadas.',
    },
    {
      pergunta: 'Agência de marketing pode fazer prospecção ativa?',
      resposta:
        'Algumas oferecem, e o teste é a métrica do contrato. Se a cobrança e o relatório são por lead gerado, o serviço continua sendo de marketing, mesmo que inclua disparo de mensagem. Prospecção comercial responde por conversa com decisor e reunião qualificada, com critério de aceite escrito.',
    },
    {
      pergunta: 'Preciso de agência de marketing para terceirizar o comercial?',
      resposta:
        'Não. A prospecção ativa trabalha a partir de uma lista do cliente ideal e não depende de nenhum lead de marketing. O marketing ajuda depois, com material que o vendedor usa na conversa e com a marca já conhecida quando o decisor atende a primeira ligação.',
    },
    {
      pergunta: 'Quem é dono do lead quando agência e comercial trabalham juntos?',
      resposta:
        'O comercial, a partir do momento em que o lead entra no CRM dentro da definição combinada. Antes disso a responsabilidade é da agência. O que evita briga é a devolutiva: todo lead recusado volta com o motivo, e a agência ajusta a campanha com base nisso.',
    },
    {
      pergunta: 'SDR terceirizado atende lead inbound ou só faz outbound?',
      resposta:
        'Depende do escopo, e precisa estar escrito. Há operações que só fazem prospecção ativa e outras em que o SDR atende os leads inbound e também prospecta. Se você já tem agência gerando demanda, pergunte ao fornecedor qual é o prazo de primeiro contato que ele aceita medir.',
    },
    {
      pergunta: 'Social selling é marketing ou vendas?',
      resposta:
        'Depende do que é medido. Publicação avaliada por alcance e engajamento é marketing. Atividade avaliada por conversa iniciada com decisor do cliente ideal e por reunião marcada é vendas. O canal é o mesmo; o compromisso é diferente.',
    },
  ],
}
