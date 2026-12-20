import type { Post } from './types'

export const post: Post = {
  slug: 'terceirizacao-comercial-ou-agencia-de-marketing',
  title: 'Terceirização comercial ou agência de marketing?',
  excerpt:
    'Terceirização comercial ou agência de marketing: onde termina a responsabilidade de cada uma, como achar onde seu funil quebra e quando contratar as duas.',
  date: '2026-12-17',
  readingMinutes: 9,
  category: 'Estratégia',
  cover: '/blog/cover-terceirizacao-ou-agencia.jpg',
  ogImage: '/blog/og-terceirizacao-ou-agencia.jpg',
  keywords: [
    'terceirização comercial ou agência de marketing',
    'diferença entre agência de marketing e terceirização comercial',
    'agência de marketing gera leads mas não vende',
    'quem atende os leads da agência de marketing',
    'SDR terceirizado ou agência de marketing',
    'SLA entre marketing e vendas terceirizados',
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

    { type: 'h2', text: 'Quando faz sentido contratar as duas ao mesmo tempo?' },
    {
      type: 'p',
      text: 'Quando já existe demanda entrando e falta quem a atenda, ou quando o comercial está rodando e esbarra num mercado que não conhece a marca. Nos dois casos o contrato que decide o resultado não é o de nenhum dos fornecedores, é o acordo de passagem entre eles.',
    },
    {
      type: 'p',
      text: 'Esse desenho é o padrão do mercado: no mesmo benchmark da Meetime de 2022, 70% das empresas que abordam leads inbound trabalham com SDR. O que costuma faltar é a regra escrita da passagem, e ela cabe em três cláusulas.',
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
