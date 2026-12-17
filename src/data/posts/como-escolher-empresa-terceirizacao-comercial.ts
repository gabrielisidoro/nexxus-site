import type { Post } from './types'

export const post: Post = {
  slug: 'como-escolher-empresa-terceirizacao-comercial',
  title: 'Como escolher empresa de terceirização comercial',
  excerpt:
    'Como escolher empresa de terceirização comercial: as perguntas que expõem um fornecedor fraco e as cláusulas que precisam estar no contrato antes de assinar.',
  date: '2026-12-15',
  readingMinutes: 10,
  category: 'Contrato e SLA',
  cover: '/blog/cover-escolher-empresa-terceirizacao.jpg',
  ogImage: '/blog/og-escolher-empresa-terceirizacao.jpg',
  keywords: [
    'como escolher empresa de terceirização comercial',
    'o que perguntar antes de contratar terceirização de vendas',
    'contrato de terceirização comercial',
    'cláusulas do contrato de prospecção terceirizada',
    'como avaliar fornecedor de SDR terceirizado',
    'propriedade da base de clientes terceirização',
  ],
  content: [
    {
      type: 'p',
      text: 'Como escolher empresa de terceirização comercial não se decide na apresentação comercial, e sim na lista de coisas que o fornecedor aceita colocar por escrito. Todo fornecedor do mercado diz a mesma frase, que gera reunião qualificada com decisor. O que varia entre eles é quem assina a definição de reunião qualificada, quem entrega o relatório que comprova, e de quem fica a base de contatos quando o contrato termina.',
    },
    {
      type: 'p',
      text: 'A diferença prática aparece na terceira reunião de negociação, quando você pede para incluir no contrato aquilo que foi prometido na apresentação. É ali que o fornecedor fraco começa a usar a palavra "alinhamento" no lugar de número.',
    },

    {
      type: 'h2',
      text: 'Por que o conteúdo disponível sobre como escolher empresa de terceirização comercial não resolve?',
    },
    {
      type: 'p',
      text: 'Porque quase todo mundo que escreve sobre o assunto vende o serviço, e o conselho para no andar de cima da decisão. A orientação típica é contratar bem, avaliar reputação e negociar um bom contrato, sem dizer uma cláusula sequer.',
    },
    {
      type: 'p',
      text: 'O artigo do [Agendor sobre outsourcing em vendas](https://www.agendor.com.br/blog/o-que-e-outsourcing-em-vendas/) é um exemplo honesto desse limite. Ele recomenda "estabelecer contratos detalhados que definem expectativas, padrões de desempenho, mecanismos de resolução de problemas e cláusulas de segurança de dados", e o texto termina aí. Expectativa, padrão de desempenho e mecanismo de resolução são exatamente as três coisas que você precisa saber redigir, e a recomendação devolve os nomes delas em vez do conteúdo.',
    },
    {
      type: 'p',
      text: 'O outro conteúdo abundante é a lista de modelos. O mesmo Agendor cataloga [quatro modelos de terceirização de vendas](https://www.agendor.com.br/blog/terceirizacao-de-vendas/), de misto a rede de afiliados. Saber o nome do modelo não ajuda quem já recebeu três propostas e precisa escolher uma: as três podem ser do mesmo modelo e ainda assim uma delas ser impossível de fiscalizar.',
    },

    { type: 'h2', text: 'Quais perguntas revelam um fornecedor fraco antes da assinatura?' },
    {
      type: 'p',
      text: 'As perguntas cuja resposta tem que virar cláusula. Qualquer pergunta que possa ser respondida com "a gente alinha na prática" não serve para comparar fornecedor, porque todos respondem igual.',
    },
    {
      type: 'p',
      text: 'A tabela abaixo é o roteiro que usamos para auditar uma operação comercial antes de assumir, e funciona igual do outro lado do balcão. A coluna da direita não é um fornecedor ruim de má fé: na maioria das vezes é um fornecedor que ainda não pensou na pergunta, e isso aparece depois como atrito no mês três.',
    },
    {
      type: 'table',
      caption: 'Roteiro de perguntas para avaliar uma empresa de terceirização comercial',
      headers: ['Pergunta', 'Resposta que serve', 'Resposta que desqualifica'],
      rows: [
        [
          'O que conta como reunião entregue?',
          'Critério escrito, com motivo de recusa válido e prazo para recusar',
          '"A gente alinha o perfil na prática"',
        ],
        [
          'Quantas contas cada SDR atende ao mesmo tempo?',
          'Um número, e de quais setores são as outras contas',
          '"Depende da demanda"',
        ],
        [
          'Quem aprova a lista e o texto das abordagens?',
          'Você aprova perfil de cliente e cadência antes do go live',
          '"Deixa que a gente cuida de tudo"',
        ],
        [
          'De quem é a base e o histórico de conversas no fim do contrato?',
          'Sua, com formato e prazo de exportação escritos',
          '"Fica tudo no nosso CRM"',
        ],
        [
          'Qual taxa de não comparecimento vocês assumem?',
          'Um número e o que acontece quando ele estoura',
          '"Trabalhamos dentro do benchmark de mercado"',
        ],
        [
          'Vocês atendem algum concorrente meu hoje?',
          'Resposta direta e exclusividade por segmento no contrato',
          '"Não posso comentar sobre outros clientes"',
        ],
        [
          'O que acontece num mês que fecha sem nenhuma reunião?',
          'Regra de reposição ou de abatimento, escrita',
          '"Isso não costuma acontecer"',
        ],
        [
          'Quem vai operar a conta, e posso falar com essa pessoa antes?',
          'Nome, função e uma conversa antes da assinatura',
          '"Apresentamos o time depois do contrato assinado"',
        ],
      ],
    },
    {
      type: 'p',
      text: 'A pergunta sobre quantas contas cada SDR atende costuma ser a mais reveladora, porque a resposta explica o preço. Proposta muito abaixo das outras quase sempre significa um profissional dividido entre muitas contas, e isso não é defeito se estiver declarado: é defeito quando a proposta foi vendida como dedicação exclusiva.',
    },

    { type: 'h2', text: 'Por que "benchmark de mercado" não é um número?' },
    {
      type: 'p',
      text: 'Porque o mercado não tem um número só, e dá para provar isso com o mesmo fornecedor. A Meetime, que é uma das fontes mais citadas de métrica de pré-vendas no Brasil, publica dois valores diferentes para a mesma taxa.',
    },
    {
      type: 'p',
      text: 'No texto sobre [metas para SDRs](https://meetime.com.br/blog/prospeccao/metas-para-sdrs/), a Meetime afirma que o "benchmark de excelência desta taxa é de ficar abaixo de 15%" para o não comparecimento do lead na reunião agendada. Já no material sobre [gestão de vendas orientada por dados](https://meetime.com.br/blog/vendas/data-driven/), publicado em novembro de 2018 e atualizado em junho de 2023, a mesma empresa registra "benchmark de no-show: até 20%".',
    },
    {
      type: 'p',
      text: 'Os dois números são defensáveis, e é esse o ponto. Um contrato que promete "no-show dentro do benchmark" aceita 19% e aceita 14%, e a diferença entre as duas é de uma reunião a cada vinte agendadas. Peça o número, e peça a janela de apuração junto: taxa medida no mês fecha diferente de taxa medida no trimestre.',
    },
    {
      type: 'p',
      text: 'A mesma exigência vale para volume. Se a proposta fala em reuniões por mês, veja antes [quantas reuniões um SDR consegue agendar por mês](/blog/quantas-reunioes-sdr-por-mes) para saber se o número prometido cabe em uma pessoa ou pressupõe três.',
    },

    { type: 'h2', text: 'O que precisa estar escrito no contrato de terceirização comercial?' },
    {
      type: 'p',
      text: 'Oito definições, e nenhuma delas é jurídica: são comerciais. A parte jurídica do contrato costuma estar pronta e padronizada; o que falta é a descrição do que exatamente está sendo comprado.',
    },
    {
      type: 'table',
      caption: 'Cláusulas comerciais e o que cada uma precisa especificar',
      headers: ['Cláusula', 'O que precisa estar especificado', 'O que acontece sem ela'],
      rows: [
        [
          'Definição de entrega',
          'O que é uma reunião aceita, quais motivos de recusa valem e em quantos dias úteis recusar',
          'Toda reunião vira discussão, e a conta do mês não fecha',
        ],
        [
          'Volume e janela',
          'Quantidade por período e se a apuração é mensal ou trimestral',
          'Mês fraco é justificado pelo mês seguinte, indefinidamente',
        ],
        [
          'Rampa',
          'Quantos dias antes de a meta valer e o que é entregue nesse período',
          'Você cobra resultado de operação que ainda está montando lista',
        ],
        [
          'Propriedade dos ativos',
          'Base, histórico de conversas, domínio de e-mail usado no envio e acesso ao CRM',
          'Na saída, você perde o histórico e recomeça a prospecção do zero',
        ],
        [
          'Relatório',
          'Periodicidade, campos obrigatórios e acesso direto à ferramenta, não só PDF',
          'Você recebe o número que o fornecedor escolheu mostrar',
        ],
        [
          'Exclusividade',
          'Por segmento e região, com a lista de contas bloqueadas',
          'O mesmo SDR agenda para você e para seu concorrente na mesma semana',
        ],
        [
          'Modelo de cobrança',
          'Fixo, por reunião, variável, e a regra de reajuste',
          'O custo real só aparece na terceira fatura',
        ],
        [
          'Saída',
          'Aviso prévio, transferência de base e o que continua funcionando na transição',
          'A operação para no dia do aviso e o pipeline esfria',
        ],
      ],
    },
    {
      type: 'p',
      text: 'A primeira cláusula resolve sozinha a maior parte dos conflitos, e é a que mais some das propostas. Ela merece um documento próprio, com o critério de aceite e a lista de motivos de recusa: [o que conta como reunião qualificada](/blog/o-que-conta-como-reuniao-qualificada) detalha como redigir esse critério sem travar a operação.',
    },
    {
      type: 'p',
      text: 'A cláusula de propriedade dos ativos é a que mais custa caro quando falta, porque o prejuízo só aparece no fim. Uma empresa que prospectou por dez meses e sai sem o histórico de conversas não perdeu dez meses de reunião, perdeu dez meses de aprendizado sobre objeção, e é esse aprendizado que faz a segunda tentativa ser mais barata que a primeira.',
    },
    {
      type: 'p',
      text: 'Se a dúvida ainda é entre contratar fora e montar dentro, a comparação de custo está em [quanto custa terceirizar o time de vendas](/blog/quanto-custa-terceirizar-time-de-vendas), e o critério de decisão em [terceirizar ou montar time de vendas interno](/blog/terceirizar-ou-estruturar-comercial-interno).',
    },

    { type: 'h2', text: 'Qual é o critério de corte na escolha?' },
    {
      type: 'p',
      text: 'Duas cláusulas são eliminatórias, e preço não desempata nenhuma das duas. Se o fornecedor não aceita escrever a definição de entrega e a propriedade da base, a proposta sai da comparação, mesmo sendo a mais barata.',
    },
    {
      type: 'ul',
      items: [
        'Corte 1: recusa a escrever o que conta como reunião entregue. Sem isso não existe fiscalização, só confiança, e confiança não resolve o mês em que o número cai.',
        'Corte 2: recusa a escrever de quem é a base e o histórico no fim do contrato. Sem isso o custo de trocar de fornecedor é o custo de recomeçar.',
        'Corte 3: não apresenta antes da assinatura a pessoa que vai operar a conta. Quem vende e quem opera serem diferentes é normal; não poder falar com quem opera não é.',
        'Desempate: entre as propostas que passam os três cortes, escolha a que aceita a janela de apuração mais curta. Apuração mensal mostra o problema no mês um; apuração trimestral mostra no mês quatro.',
      ],
    },
    {
      type: 'quote',
      text: 'Fornecedor que escreve a definição de entrega está dizendo que sabe cumpri-la.',
    },
    {
      type: 'p',
      text: 'A ordem dos cortes importa. Comparar preço antes de aplicar os dois primeiros é o erro mais comum, porque a proposta mais barata costuma ser justamente a que deixou de fora o que seria fiscalizado.',
    },

    { type: 'h2', text: 'Em quanto tempo dá para saber se a escolha foi certa?' },
    {
      type: 'p',
      text: 'Antes do resultado de venda, pelo cumprimento do que foi escrito. O primeiro relatório no formato combinado, na data combinada, já separa fornecedor que opera de fornecedor que improvisa, e isso acontece semanas antes de a primeira venda fechar.',
    },
    {
      type: 'p',
      text: 'O prazo até o resultado comercial depende do ciclo de venda do seu produto, e está detalhado em [quanto tempo a terceirização comercial leva para dar resultado](/blog/quanto-tempo-terceirizacao-comercial-da-resultado). O que o contrato bem escrito antecipa é outra coisa: o diagnóstico. Com definição de entrega e relatório combinados, você descobre no mês um que a lista está errada, em vez de descobrir no mês cinco que não houve venda.',
    },
    {
      type: 'p',
      text: 'Quando a escolha dá errado mesmo com contrato razoável, o roteiro de diagnóstico está em [terceirização comercial que não deu resultado](/blog/terceirizacao-comercial-nao-deu-resultado). Nos contratos que chegam até nós para uma segunda tentativa, o padrão que se repete é a ausência das duas cláusulas eliminatórias, e por isso não dava nem para saber de quem tinha sido a falha.',
    },
    {
      type: 'p',
      text: 'A verificação de regularidade da empresa, como CNPJ ativo e certidões fiscais e trabalhistas, é trabalho de contador ou advogado e não substitui nada do que está acima. Ela diz se o fornecedor é uma empresa em dia, não se ele sabe prospectar o seu mercado.',
    },
    {
      type: 'p',
      text: 'Se quiser comparar esse roteiro com o jeito como estruturamos uma operação comercial, a descrição dos serviços está em [terceirização e estruturação comercial](/servicos), e uma conversa de diagnóstico pode ser marcada pela [página de contato](/contato).',
    },
  ],
  faq: [
    {
      pergunta: 'Como escolher empresa de terceirização comercial sem ter experiência em vendas?',
      resposta:
        'Pelo que o fornecedor aceita escrever, não pelo que ele explica. Você não precisa saber montar uma cadência para exigir a definição de reunião entregue, a janela de apuração e a propriedade da base: as três são perguntas de contrato, não de técnica de vendas. Se a resposta a qualquer uma delas vier em forma de promessa verbal, a proposta sai da comparação.',
    },
    {
      pergunta: 'Vale pedir um período de teste antes do contrato cheio?',
      resposta:
        'Vale, desde que o teste tenha a mesma definição de entrega do contrato definitivo. Teste sem critério de aceite escrito costuma terminar em discussão sobre se as reuniões valeram, e aí o piloto não decide nada. Um teste útil tem prazo, volume mínimo, critério de aceite e a regra do que acontece se o volume não for atingido.',
    },
    {
      pergunta: 'O que fazer se o fornecedor não aceita colocar o critério de reunião no contrato?',
      resposta:
        'Encerrar a negociação com esse fornecedor. A recusa raramente é jurídica: ou a empresa nunca formalizou o próprio critério, ou sabe que não cumpre o critério que você pediu. Nos dois casos o problema vai aparecer, com a diferença de que depois da assinatura ele aparece como fatura em disputa.',
    },
    {
      pergunta: 'Dá para trocar de fornecedor no meio do contrato?',
      resposta:
        'Depende quase inteiramente da cláusula de saída e da cláusula de propriedade dos ativos. Com as duas escritas, a troca custa o aviso prévio e algumas semanas de transição. Sem elas, custa o aviso prévio mais o recomeço da base, do histórico de conversas e do aprendizado sobre objeção, que é a parte cara.',
    },
    {
      pergunta: 'Terceirização comercial e agência de marketing são a mesma coisa?',
      resposta:
        'Não, e confundir as duas é o que gera a maior parte da frustração. Agência de marketing responde por demanda gerada, como visitas, formulários e leads; terceirização comercial responde por contato ativo com quem decide e por reunião agendada. Uma proposta que mistura entregáveis dos dois mundos sem separar as metas costuma não entregar bem nenhum dos dois. A comparação completa, com a conta para descobrir qual das duas contratar primeiro, está em [terceirização comercial ou agência de marketing](/blog/terceirizacao-comercial-ou-agencia-de-marketing).',
    },
    {
      pergunta: 'Qual prazo de contrato é razoável para terceirização comercial?',
      resposta:
        'O prazo precisa caber o período de rampa mais pelo menos um ciclo de venda completo do seu produto, senão o contrato acaba antes de a primeira safra de oportunidades maturar. O que torna o prazo aceitável não é a duração e sim a cláusula de saída: prazo longo com aviso prévio claro e transferência de base é melhor que prazo curto sem regra de saída.',
    },
  ],
}
