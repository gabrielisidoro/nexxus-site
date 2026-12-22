import type { Post } from './types'

export const post: Post = {
  slug: 'como-definir-meta-de-vendas-2027',
  title: 'Como definir a meta de vendas de 2027 de trás para frente',
  excerpt:
    'Meta de vendas de 2027 de trás para frente: desconte o churn, divida pelas taxas do funil, confira o time e reparta pelos 251 dias úteis do ano.',
  date: '2026-12-07',
  updated: '2026-12-22',
  readingMinutes: 13,
  category: 'Planejamento comercial',
  cover: '/blog/cover-meta-vendas-2027.jpg',
  ogImage: '/blog/og-meta-vendas-2027.jpg',
  keywords: [
    'como definir meta de vendas 2027',
    'meta de vendas 2027',
    'como calcular meta de vendas anual',
    'planejamento comercial 2027',
    'cálculo reverso do funil de vendas',
    'churn na meta de vendas',
    'dias úteis 2027',
  ],
  content: [
    {
      type: 'p',
      text: 'Para definir a meta de vendas para 2027, comece pelo fim: quanto de receita a empresa precisa ter em dezembro de 2027, quanto da base atual vai sair no caminho e quantos leads, reuniões e contratos cabem no time que você tem. A ordem importa, porque o método mais comum é o inverso: pegar o realizado de 2026, somar uma porcentagem e dividir por doze.',
    },
    {
      type: 'p',
      text: 'O resultado das metas no Brasil não ajuda. No [Panorama de Marketing e Vendas 2026 da RD Station](https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/vendas/ciclo-2025-2026/), com 1.445 respondentes, 75% das empresas não bateram a meta de vendas de 2025. A taxa ficou acima de 70% em todos os anos desde 2022. Mesmo assim, no mesmo Panorama, 87% projetavam crescer em 2026 mais do que em 2025, e 45% queriam pelo menos 20% acima do ano anterior: a meta sobe todo ano, e a taxa de acerto não.',
    },

    { type: 'h2', text: 'Por que a meta de 2027 não pode ser o realizado de 2026 mais uma porcentagem?' },
    {
      type: 'p',
      text: 'Porque 2026 aconteceu numa economia que não vai se repetir em 2027. No Relatório Focus, a projeção de crescimento do PIB de 2027 caiu quase 40% em quatro semanas, e uma meta calculada só sobre o histórico ignora essa mudança.',
    },
    {
      type: 'p',
      text: 'No [Relatório Focus do Banco Central de 4 de dezembro de 2026](https://www.bcb.gov.br/content/focus/focus/R20261204.pdf), a mediana do mercado para o PIB de 2027 está em 0,71%. Quatro semanas antes era 1,15%, e foram oito semanas seguidas de corte. O mesmo relatório projeta IPCA de 5,32% e Selic de 13% ao ano no fim de 2027: crédito caro o ano inteiro para quem compra de você.',
    },
    {
      type: 'p',
      text: 'Segundo o IBGE, [o PIB recuou 0,4% no terceiro trimestre de 2026](https://agenciagov.ebc.com.br/noticias/202612/pib-avanca-1-9-no-acumulado-do-ano-ate-setembro) frente ao segundo. Serviços caíram 0,4%, a primeira queda do setor nessa comparação desde o segundo trimestre de 2020, e comércio caiu 1,3%. Para quem vende a empresas desses dois setores, é o cliente apertando orçamento.',
    },
    {
      type: 'p',
      text: 'Com demanda mais fraca, o ciclo de venda tende a alongar e a taxa de fechamento tende a cair. A meta precisa nascer com essas duas variáveis ajustadas, e não com a taxa do melhor trimestre de 2026.',
    },

    {
      type: 'h2',
      text: 'Como definir a meta de vendas de 2027 a partir da base que você já tem?',
    },
    {
      type: 'p',
      text: 'Separando a receita que já existe da receita que precisa ser vendida. Em contrato recorrente, a fórmula é: contratos novos = contratos desejados em dezembro menos o que sobra da base de janeiro depois do churn. Se a meta vem em reais, divida antes a receita desejada pelo ticket médio.',
    },
    {
      type: 'p',
      text: 'Quem esquece o churn calcula a venda nova como se nenhum cliente fosse cancelar, e descobre em agosto que vendeu o planejado e a receita não cresceu.',
    },
    {
      type: 'p',
      text: 'No exemplo ilustrativo deste texto, a empresa entra em 2027 com 120 contratos recorrentes. Quer terminar o ano com 20% a mais, ou seja 144 contratos, e espera perder 20 clientes no caminho. Sem o churn, a meta seria vender 24 contratos. Com o churn, são 44. Os 20% são só a premissa do exemplo. O que muda é a conta que vem depois deles.',
    },
    {
      type: 'quote',
      text: 'No exemplo, 20 dos 44 contratos novos só repõem quem saiu.',
    },

    { type: 'h2', text: 'Como transformar a meta de receita em leads, etapa por etapa?' },
    {
      type: 'p',
      text: 'Dividindo de trás para frente pela taxa de conversão de cada etapa: contratos pela taxa de fechamento, reuniões realizadas pelo comparecimento, reuniões agendadas pela conversão de lead em oportunidade. Cada taxa precisa sair do seu CRM. A referência de mercado serve para mostrar se a sua está fora da curva.',
    },
    {
      type: 'table',
      headers: ['Etapa', 'Conta', 'No ano', 'Por mês'],
      rows: [
        ['1. Contratos novos', '144 desejados menos a base de 120 já sem os 20 do churn', '44', '3,7'],
        ['2. Reuniões realizadas', '44 divididos por 31% de fechamento', '142', '11,8'],
        ['3. Reuniões agendadas', '142 divididos por 0,65, o complemento de 35% de no-show', '219', '18,3'],
        ['4. Leads trabalhados', '219 divididos por 17% de conversão em oportunidade no outbound', '1.289', '107'],
      ],
      caption:
        'Cenário ilustrativo, não é dado de cliente. Base, crescimento e churn são premissas do exemplo. As taxas de 31%, 35% e 17% vêm da Spot Marketing e da Meetime, citadas abaixo. Troque cada uma pela sua.',
    },
    {
      type: 'p',
      text: 'A [compilação de benchmarks de funil B2B da Spot Marketing](https://spotmkt.com.br/blog/funil-de-vendas-b2b-benchmarks-brasil), com dados da Insight Sales, põe a conversão de reunião realizada ou SQL em cliente entre 31% e 39% em operações medianas, em benchmark de 2025/2026, e até 50% em times maduros.',
    },
    {
      type: 'p',
      text: 'O [levantamento de no-show da Meetime Labs](https://meetime.com.br/blog/labs/no-show-em-reunioes-online/) analisou quase 90 mil reuniões online. Mediu 35% de ausência nas marcadas para até 3 dias e 46% nas marcadas para mais de 9 dias. A página não informa o período da amostra.',
    },
    {
      type: 'p',
      text: 'A conversão de lead em oportunidade vem do [benchmark de pré-venda da Meetime compilado pela AI Hub](https://botaihub.com.br/vendas/benchmark-pre-venda-brasil-meetime-custo-por-reuniao/), material de 2023 atualizado em 2024: 23% no inbound e 17% no outbound. O que entra na contagem de reunião precisa estar escrito antes da meta, e o critério está em [o que conta como reunião qualificada](/blog/o-que-conta-como-reuniao-qualificada).',
    },
    {
      type: 'p',
      text: 'A linha mais sensível é a 2. Se a desaceleração derrubar a sua taxa de fechamento de 31% para 25%, as reuniões realizadas sobem de 142 para 176 no ano (24% a mais), as agendadas de 219 para 271 e os leads de 1.289 para 1.595. Por mês, são 22,6 agendamentos em vez de 18,3.',
    },
    {
      type: 'p',
      text: 'Por isso a pior fonte para essa taxa é a memória do gestor. Segundo a [RD Station](https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/vendas/maturidade-operacional/), um quarto das empresas não mede a taxa de conversão e 62% dos times não acompanham de perto o funil.',
    },

    { type: 'h2', text: 'Quanto da meta deve vir de cada canal?' },
    {
      type: 'p',
      text: 'Na proporção do que cada canal entregou em 2026, ajustada pela conversão de cada um. Inbound, outbound, indicação e expansão da base atual precisam de linha separada na planilha, porque uma meta somada esconde onde está o risco.',
    },
    {
      type: 'p',
      text: 'No benchmark da Meetime citado acima, 1.000 leads de inbound rendem cerca de 230 oportunidades e 1.000 de outbound, cerca de 170. Se a meta de 2027 conta com mais inbound do que o marketing entregou em 2026, essa premissa precisa de orçamento de mídia aprovado junto com a meta. O que cabe ao marketing e o que cabe ao comercial nesse volume está separado em [terceirização comercial ou agência de marketing](/blog/terceirizacao-comercial-ou-agencia-de-marketing).',
    },
    {
      type: 'p',
      text: 'Indicação e expansão da base não crescem por decisão do gestor. Use o volume que esses canais entregaram em 2026 como teto e coloque o crescimento nos canais que você controla.',
    },

    { type: 'h2', text: 'A meta cabe na capacidade do time que você tem?' },
    {
      type: 'p',
      text: 'Cabe se a meta mensal de agendamentos ficar dentro do que os SDRs entregam e a de reuniões realizadas dentro do que os closers absorvem. Se passar disso, a meta depende de contratação.',
    },
    {
      type: 'p',
      text: 'No exemplo, são 18,3 agendamentos por mês. Compare com o que cada SDR seu agendou por mês em 2026, descontadas férias e afastamentos: se a média ficou abaixo de 18, um SDR só não fecha a conta. Do lado do closer, o teto é o maior volume mensal que ele sustentou em 2026 com proposta e follow-up em dia. Se esse teto passa de 11,8 reuniões realizadas, o gargalo do exemplo é pré-venda.',
    },
    {
      type: 'p',
      text: 'O cálculo detalhado de [quantas reuniões um SDR consegue agendar por mês](/blog/quantas-reunioes-sdr-por-mes) ajuda a calibrar esse número. Inverta o cenário e o problema muda de lado: se a meta exigir 50 reuniões realizadas por mês de um closer só, contratar mais SDR piora o resultado, porque a reunião entra na fila e esfria.',
    },
    {
      type: 'p',
      text: 'Vale cautela com a premissa de produtividade. No [relatório 2025 do The Bridge Group](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group), com 351 empresas B2B, 78% delas da América do Norte, só 60% dos SDRs estavam na meta, o menor índice da série. Na conta da meta, use a produtividade média do seu time em 2026, não a do melhor mês.',
    },

    { type: 'h2', text: 'Quando quem você contratar em março começa a entregar?' },
    {
      type: 'p',
      text: 'Por volta de julho, se a rampa for a média. O The Bridge Group, no mesmo relatório de 2025, mediu rampa média de 3 meses para SDR, a menor desde 2010, numa amostra majoritariamente norte-americana. A [Meetime registrou 3,9 meses nas operações brasileiras](https://meetime.com.br/blog/gestao-equipe/ramp-up-em-vendas/), em artigo de 2022, contra 5,3 nos Estados Unidos.',
    },
    {
      type: 'p',
      text: 'No exemplo, se um segundo SDR entra em março para tirar o primeiro do limite, conte com ele perto de zero em março e com produtividade cheia só por volta de julho. A meta de agendamentos de março a junho sobe aos poucos nesse intervalo.',
    },
    {
      type: 'p',
      text: 'Uma operação terceirizada que começa do zero também tem curva de entrada, e o prazo realista está no texto sobre [em quanto tempo uma operação nova começa a entregar](/blog/quanto-tempo-terceirizacao-comercial-da-resultado).',
    },

    { type: 'h2', text: 'Como dividir a meta para 2027 por mês?' },
    {
      type: 'p',
      text: 'Pelos dias úteis de cada mês, e não por doze. Descontados os feriados nacionais que caem em dia de semana, o Carnaval, a Sexta-feira Santa e o Corpus Christi, 2027 tem 251 dias úteis, dois a mais que os 249 de 2026 na mesma conta, e eles vão de 18 em fevereiro a 23 em dezembro.',
    },
    {
      type: 'p',
      text: 'A contagem é deste texto, feita sobre o calendário de 2027. Os feriados nacionais vêm da [Lei 662/1949, com a redação da Lei 10.607/2002](https://www.planalto.gov.br/ccivil_03/Leis/L0662.htm), da [Lei 6.802/1980](https://www.planalto.gov.br/ccivil_03/leis/l6802.htm), que fixa o 12 de outubro, e da [Lei 14.759/2023](https://www2.camara.leg.br/legin/fed/lei/2023/lei-14759-21-dezembro-2023-795091-publicacaooriginal-170522-pl.html), que tornou o 20 de novembro feriado nacional. Carnaval e Corpus Christi são ponto facultativo, e a Sexta-feira Santa é feriado religioso declarado em lei municipal, como prevê a [Lei 9.093/1995](https://www.planalto.gov.br/ccivil_03/leis/l9093.htm). Aqui os três saem da conta. Se a sua operação trabalha neles, devolva os dias à tabela.',
    },
    {
      type: 'table',
      headers: ['Mês de 2027', 'Dias úteis', 'O que tira dia útil', 'Agendamentos no exemplo'],
      rows: [
        ['Janeiro', '20', 'Confraternização Universal (sexta, 1/1)', '17,5'],
        ['Fevereiro', '18', 'Carnaval (segunda 8/2 e terça 9/2)', '15,7'],
        ['Março', '22', 'Sexta-feira Santa (26/3)', '19,2'],
        ['Abril', '21', 'Tiradentes (quarta, 21/4)', '18,3'],
        ['Maio', '20', 'Corpus Christi (quinta, 27/5). O 1º de maio cai no sábado', '17,5'],
        ['Junho', '22', 'Nenhum feriado nacional', '19,2'],
        ['Julho', '22', 'Nenhum feriado nacional', '19,2'],
        ['Agosto', '22', 'Nenhum feriado nacional', '19,2'],
        ['Setembro', '21', 'Independência (terça, 7/9)', '18,3'],
        ['Outubro', '20', 'Nossa Senhora Aparecida (terça, 12/10)', '17,5'],
        ['Novembro', '20', 'Finados (terça, 2/11) e Proclamação da República (segunda, 15/11). O 20/11 cai no sábado', '17,5'],
        ['Dezembro', '23', 'Nenhum. O Natal cai no sábado', '20,1'],
        ['Ano', '251', '', '219'],
      ],
      caption:
        'Dias úteis de segunda a sexta, contados por este texto sobre o calendário de 2027, sem feriado estadual nem municipal. Agendamentos: os 219 do exemplo divididos pelos 251 dias úteis, ou 0,87 por dia útil, vezes os dias de cada mês.',
    },
    {
      type: 'p',
      text: 'Na divisão por doze, fevereiro e março pedem os mesmos 18,3 agendamentos. Pelos dias úteis, fevereiro pede 15,7 e março, 19,2. São 3,5 reuniões de diferença que, na meta plana, aparecem como queda de desempenho em fevereiro e folga em março, e nenhuma das duas leituras é verdadeira.',
    },
    {
      type: 'p',
      text: 'O segundo semestre de 2027 tem uma particularidade: Independência, Nossa Senhora Aparecida e Finados caem numa terça, e a Proclamação da República numa segunda. Se a sua empresa emenda as segundas 6/9, 11/10 e 1/11, setembro, outubro e novembro ficam com 20, 19 e 19 dias úteis, e a meta desses meses cai junto.',
    },
    {
      type: 'p',
      text: 'Por cima dessa base entram a rampa de quem for contratado, da seção anterior, e o feriado da sua cidade. Dezembro tem 23 dias úteis no papel, incluídas as vésperas de Natal e de Ano-Novo, que em 2027 caem em sextas-feiras: decida agora se elas contam na meta e escreva a premissa.',
    },

    { type: 'h2', text: 'Para quem tem ciclo acima de 60 dias, o primeiro trimestre de 2027 já está sendo decidido?' },
    {
      type: 'p',
      text: 'Sim. Com ciclo de dois a três meses, o contrato de janeiro sai de uma conversa que começou em outubro ou novembro.',
    },
    {
      type: 'p',
      text: 'Pelo [Panorama 2026 da RD Station](https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/vendas/maturidade-operacional/), 51% das empresas brasileiras têm ciclo de até um mês, 14% de dois a três meses, 8% de quatro a seis meses e 8% acima de seis meses. Outros 19% não sabem ou não medem o ciclo, e para esses a meta trimestral é um chute.',
    },
    {
      type: 'p',
      text: 'Meça o tempo entre o primeiro contato e a assinatura nos contratos de 2026 e desloque a meta por ele. Com ciclo de 90 dias, os leads que sustentam a meta de abril precisam estar sendo trabalhados em janeiro. Quando o primeiro trimestre vem fraco, olhe primeiro para o pipeline de outubro e novembro, e só depois para o esforço de janeiro.',
    },

    { type: 'h2', text: 'Como saber se a meta proposta é inviável?' },
    {
      type: 'p',
      text: 'Quando ela depende de uma premissa que nenhum dado sustenta. Confira os itens abaixo antes de janeiro.',
    },
    {
      type: 'ul',
      items: [
        'A taxa de conversão usada na conta é maior do que a que o CRM mostra nos dois últimos trimestres de 2026.',
        'O volume de leads necessário passa do que os canais entregaram no melhor trimestre de 2026, e não existe orçamento aprovado para canal novo.',
        'A meta de agendamentos por SDR fica acima do que o seu melhor SDR agendou por mês em 2026, ou depende de alguém que ainda não foi contratado.',
        'As reuniões realizadas por closer passam do maior volume mensal que o seu closer já sustentou em 2026 com proposta e follow-up em dia.',
        'A meta do primeiro trimestre exige mais contratos do que as oportunidades abertas hoje conseguem gerar dentro do seu ciclo de venda.',
        'O churn da base não está na conta, ou está zerado.',
        'A meta foi fechada sem ninguém olhar a projeção de PIB do Focus e o resultado do terceiro trimestre de 2026.',
      ],
    },
    {
      type: 'p',
      text: 'Três itens verdadeiros ou mais indicam que a meta foi escrita a partir do desejo, e não da capacidade. Aí a decisão é de estrutura: aumentar o time, abrir canal ou alongar o prazo. Para comparar o custo de cada caminho, veja [quanto custa terceirizar o time de vendas](/blog/quanto-custa-terceirizar-time-de-vendas) e a decisão entre [terceirizar ou montar time interno](/blog/terceirizar-ou-estruturar-comercial-interno).',
    },

    { type: 'h2', text: 'Com que frequência revisar a meta ao longo de 2027?' },
    {
      type: 'p',
      text: 'A cada trimestre, com gatilhos definidos agora. Se a revisão só acontece quando o resultado falha, ela vira justificativa. Os gatilhos que justificam revisão fora do calendário:',
    },
    {
      type: 'ul',
      items: [
        'A projeção de PIB do Focus se afasta da que foi usada no planejamento.',
        'A taxa de conversão de qualquer etapa fica abaixo da premissa por dois meses seguidos.',
        'O churn de um trimestre passa do previsto.',
        'Uma contratação atrasa e empurra a rampa para o semestre seguinte.',
      ],
    },
    {
      type: 'p',
      text: 'Na [pesquisa de maturidade operacional da RD Station](https://www.rdstation.com/pesquisas/panorama-marketing-vendas/edicao-2026/vendas/maturidade-operacional/), só 33% das empresas têm processo de vendas estruturado, e entre as empresas com processo sólido a proporção que bateu a meta foi 20 pontos percentuais maior. Quando a revisão aponta problema de execução e não de premissa, o roteiro de [como diagnosticar quando o resultado não vem](/blog/terceirizacao-comercial-nao-deu-resultado) separa as duas coisas.',
    },

    { type: 'h2', text: 'Como a Nexxus monta a meta com o cliente' },
    {
      type: 'p',
      text: 'No [planejamento estratégico comercial da Nexxus](https://planejamento.nexxusagencia.com.br), a regra é plano antes de contratação: contratar SDR, Hunter ou Closer sem plano integrado com financeiro e marketing ataca o sintoma e deixa a causa intacta. A meta é auditada no pilar de Execução, ao lado de Receita (funil, canais e retenção) e Lucro (margem e ponto de equilíbrio).',
    },
    {
      type: 'p',
      text: 'Duas regras do método mudam a conta deste texto. Nota acima de 3 sem documento que comprove cai para 2, então a taxa de conversão que só existe na memória do gestor não entra na planilha. E sócios e gestores respondem separados: a distância entre a meta que os sócios querem e a que o gestor acha possível vira achado da devolutiva, e não discussão em janeiro.',
    },
    {
      type: 'p',
      text: 'A devolutiva sai com responsável e critério de sucesso para 30, 90 e 180 dias, e esses marcos entram no calendário de revisão da seção anterior.',
    },
    {
      type: 'p',
      text: 'Quando a conta mostra que o time atual não comporta a meta, a pergunta passa a ser quem vai prospectar e quem vai fechar. É aí que entra a [terceirização da operação comercial](/servicos), com SDR, Hunter e Closer focados na operação do cliente. A etapa entre a reunião e o contrato está detalhada em [quem fecha a venda](/blog/quem-fecha-a-venda-prospeccao-terceirizada), e o que conferir em qualquer fornecedor antes de assinar, a Nexxus incluída, está em [como escolher empresa de terceirização comercial](/blog/como-escolher-empresa-terceirizacao-comercial).',
    },
    {
      type: 'p',
      text: 'Se a meta de 2027 ainda é o realizado de 2026 mais uma porcentagem, refaça a conta com as suas taxas antes de janeiro, sozinho com a tabela acima ou num [diagnóstico da operação comercial](/contato) com a gente.',
    },
  ],
  faq: [
    {
      pergunta: 'Como definir a meta de vendas de 2027?',
      resposta:
        'Comece pela receita que a empresa precisa ter em dezembro de 2027, desconte a base que já existe menos o churn esperado e chegue aos contratos novos necessários. Depois divida de trás para frente pelas taxas do seu funil: fechamento, comparecimento e conversão de lead em oportunidade. Por fim, confira se o número de reuniões cabe na capacidade dos SDRs e closers e ajuste a meta mensal pela rampa de quem for contratado e pelo ciclo de venda.',
    },
    {
      pergunta: 'Como calcular a meta de vendas anual a partir da receita?',
      resposta:
        'Divida a receita nova necessária pelo ticket para achar o número de contratos. Divida os contratos pela taxa de fechamento sobre reunião realizada, depois pelo complemento do no-show para achar as reuniões agendadas, e por fim pela conversão de lead em oportunidade para achar os leads. Em um exemplo ilustrativo com 44 contratos, 31% de fechamento, 35% de no-show e 17% de conversão no outbound, a conta pede 142 reuniões realizadas, 219 agendadas e cerca de 1.289 leads no ano.',
    },
    {
      pergunta: 'Preciso considerar o churn na meta de vendas?',
      resposta:
        'Sim, sempre que a receita for recorrente. A meta de venda nova precisa repor os clientes que vão sair e ainda gerar o crescimento. Em um exemplo ilustrativo com 120 contratos na base, meta de chegar a 144 e perda esperada de 20 clientes no ano, a venda nova necessária sobe de 24 para 44 contratos.',
    },
    {
      pergunta: 'Que taxa de conversão usar se a empresa não mede o funil?',
      resposta:
        'Use uma referência pública como ponto de partida provisório e comece a medir em janeiro. O [benchmark de pré-venda da Meetime](https://botaihub.com.br/vendas/benchmark-pre-venda-brasil-meetime-custo-por-reuniao/), material de 2023 atualizado em 2024, aponta 23% de conversão de lead em oportunidade no inbound e 17% no outbound. A [compilação da Spot Marketing](https://spotmkt.com.br/blog/funil-de-vendas-b2b-benchmarks-brasil) com dados da Insight Sales coloca a conversão de reunião realizada ou SQL em cliente entre 31% e 39% em operações medianas, em benchmark de 2025/2026. Revise a meta no fim do primeiro trimestre com as taxas medidas no seu CRM.',
    },
    {
      pergunta: 'Quanto tempo um vendedor novo leva para entregar a meta cheia?',
      resposta:
        'Em média, de três a quatro meses. O [The Bridge Group](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group) mediu rampa de 3 meses para SDR em 2025, numa amostra com 78% de empresas da América do Norte, e a [Meetime](https://meetime.com.br/blog/gestao-equipe/ramp-up-em-vendas/) registrou 3,9 meses nas operações brasileiras em artigo de 2022. Quem entra em março tende a entregar a meta cheia só por volta de julho, então a meta mensal desse período precisa subir aos poucos.',
    },
    {
      pergunta: 'Quantos dias úteis tem 2027?',
      resposta:
        'São 251 dias úteis de segunda a sexta, descontados os feriados nacionais que caem em dia de semana (1/1, 21/4, 7/9, 12/10, 2/11 e 15/11), o Carnaval em 8 e 9 de fevereiro, a Sexta-feira Santa em 26 de março e o Corpus Christi em 27 de maio. Sem descontar esses três últimos, são 255. A contagem é deste texto, sobre o calendário de 2027 e a [Lei 662/1949](https://www.planalto.gov.br/ccivil_03/Leis/L0662.htm), e não inclui feriado estadual nem municipal.',
    },
    {
      pergunta: 'Como dividir a meta anual de vendas por mês?',
      resposta:
        'Divida a meta do ano pelos dias úteis do ano e multiplique pelos dias úteis de cada mês. Em 2027, com 251 dias úteis, uma meta de 219 agendamentos dá 0,87 por dia útil: 15,7 em fevereiro, que tem 18 dias úteis, e 19,2 em março, que tem 22. Depois ajuste pela rampa de quem for contratado e pelo feriado da sua cidade.',
    },
  ],
}
