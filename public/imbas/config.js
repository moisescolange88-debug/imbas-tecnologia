/* Edite aqui os textos, links, cenas e exemplos da apresentação. */
window.IMBAS = {
  brand: { name: "IMBAS", division: "Tecnologia", motto: "Conhecimento que ilumina", place: "São Paulo, BR", timezone: "America/Sao_Paulo", year: 2026 },
  theme: { bg:"#030303", ink:"#f6f6f5", muted:"#b7b7ba", accent:"#ff602a", line:"#ffffff28", panel:"#0e0f11" },
  urls: {
    base:"", portal:"/portal", contact:"/contato", quote:"/conhecimento/cotacao",
    docs:"/solucoes/gestao-documental", dossier:"/solucoes/dossie-societario", licensing:"/conhecimento/licenciamento",
    legalContact:"/contato?servico=juridico", accountingContact:"/contato?servico=ia-contabil",
    industrialContact:"/contato?servico=industria", logisticsContact:"/contato?servico=logistica",
    serviceContact:"/contato?servico=servicos", marketplaceContact:"/contato?servico=marketplaces",
    supplierContact:"/contato?servico=gestao",
    labor:"/calculos", tax:"/calculos/reforma-tributaria", transition:"/solucoes/reforma-tributaria",
    wa:"https://wa.me/5519974128714", phone:"(19) 97412-8714",
    intro:"Olá! Gostaria de conversar com a IMBAS Tecnologia sobre um projeto de "
  },
  ui:{
    skip:"Ir para o conteúdo", menu:"Menu", close:"Fechar", client:"Área do cliente", contact:"Falar com a IMBAS",
    explore:"Explorar soluções", demo:"Ver em ação", demoTitle:"Rastreamento de um lote", pause:"Pausar", resume:"Reproduzir", replay:"Rever",
    down:"Role para explorar", reduced:"Ver etapas", motionOff:"Reduzir movimento", motionOn:"Ativar animações",
    tools:"Ferramentas", nav:"Navegação principal", chapters:"Seções do site", start:"Voltar ao início", time:"Horário de São Paulo",
    diagnosis:"Solicitar diagnóstico", whatsapp:"Conversar pelo WhatsApp", sim:"Simulação", view:"Ver detalhes", more:"Conheça a solução",
    services:"Serviços", company:"IMBAS Tecnologia", rights:"Todos os direitos reservados.", about:"Sobre a demonstração",
    aboutText:"Os contratos, extratos, documentos, lotes, rotas e leituras dos sensores são exemplos fictícios. As demonstrações não usam dados de clientes ou equipamentos reais. O diagnóstico, a área do cliente e as ferramentas abrem no site da IMBAS Tecnologia. Uma conversa pelo WhatsApp só começa quando você envia a mensagem.",
    progress:"Progresso da leitura", toolsTitle:"Ferramentas da IMBAS", demoLabel:"Dados ilustrativos", origin:"Origem", destination:"Destino"
  },
  chapters: [
    ["inicio","Início"],["jornada","Rastreamento IoT"],["solucoes","Soluções"],["plataforma","Vídeos e simulações"],
    ["industria","Indústria 4.0"],["rede","Logística"],["metodo","Método"],["monitor","Monitoramento"],["contato","Contato"]
  ],
  navigation:[0,2,3,6],
  tools:[["Calculadora trabalhista","labor"],["Simulador da reforma tributária","tax"],["Dossiê societário","dossier"],["Gestão documental","docs"],["Licenças ANVISA e CETESB","licensing"],["Cotação com IA","quote"]],
  hero: {
    subject:"Inteligência artificial  /  Automação  /  IoT",
    heading:["Tecnologia","que move","negócios"],
    intro:"A IMBAS leva IA e automação a escritórios de advocacia e contabilidade e conecta a indústria com rastreamento IoT.",
    art:"trace-hero-ring", alt:"Fluxos de microchips cruzam um anel de metal iluminado por feixes laranja."
  },
  story:{
    batch:"Lote IMB-028", route:"Campinas · Santos", duration:4.5, delivered:"Entrega confirmada", status:"Histórico do lote",
    steps:[
      ["Sensor","08:12","Cada lote ganha uma identidade.","Um sensor IoT associa o lote à ordem de produção e registra a primeira leitura de temperatura.","trace-device-cloud","Microchip em uma placa de circuito."],
      ["Estoque","09:24","O estoque acompanha a produção.","Na separação, a leitura da etiqueta identifica o lote e atualiza a quantidade disponível no sistema de gestão.","trace-warehouse","Estantes e esteiras de um armazém automatizado."],
      ["Transporte","11:36","A carga saiu da fábrica.","O rastreador envia a posição do veículo. Se a rota mudar ou a temperatura sair da faixa definida, a equipe recebe um alerta.","trace-dispatch","Caminhão saindo da doca de expedição."],
      ["Entrega","15:48","O recebimento fecha o ciclo.","A confirmação da entrega reúne os horários, as leituras e o comprovante em um só histórico.","trace-laptop-delivery","Notebook e celular com o histórico de entrega."]
    ]
  },
  catalog:{title:"Soluções por segmento."},
  segments:[
    {
      id: "advocacia",
      label: "Advocacia",
      eyebrow: "Escritórios de advocacia",
      title: "Da intimação à minuta.",
      intro: "A IMBAS usa IA para organizar intimações, comparar contratos e preparar minutas. O advogado confere cada sugestão no documento de origem antes de aprová-la.",
      image: "imbas-advocacia",
      alt: "Balança de metal com detalhes em luz laranja sobre pastas de documentos.",
      contact: "legalContact",
      example: "Ver análise de contrato",
      demo: "contratos",
      services: [
        ["Intimações e prazos","A IA identifica o processo, as partes e o teor da publicação. O advogado confere o ato e confirma o prazo antes de incluir a tarefa na agenda."],
        ["Análise de contratos","Compare versões lado a lado. O sistema destaca mudanças em valores, obrigações, multas e condições de renovação e aponta os trechos para revisão."],
        ["Pesquisa de jurisprudência","Organize decisões por tribunal, assunto e data. Consulte os trechos e as fontes de cada resultado para avaliar se o precedente se aplica ao caso."],
        ["Peças e minutas","A partir dos documentos do processo e dos modelos do escritório, a IA organiza os fatos e prepara uma primeira versão para o advogado revisar."],
        ["Dossiê societário","Reúna contratos sociais, atas e alterações em uma linha do tempo. Consulte mudanças de sócios, administração e capital com o respectivo documento de origem.","Conhecer o dossiê societário","dossier"],
        ["Apoio a cálculos trabalhistas","Organize os dados do vínculo e compare cenários de rescisão, férias, horas extras e FGTS. O profissional confere os parâmetros e os resultados.","Abrir calculadora trabalhista","labor"]
      ],
      symbol: "scales",
      headline: "Inteligência jurídica",
      summary: "Organize publicações, compare contratos e prepare minutas com acesso aos documentos de origem. O advogado define a estratégia e revisa o resultado.",
      topics: ["Análise de contratos","Pesquisa assistida","Controle de prazos"],
      topic: "IA para advocacia"
    },
    {
      id: "contabilidade",
      label: "Contabilidade",
      eyebrow: "Escritórios de contabilidade",
      title: "Da nota fiscal ao fechamento.",
      intro: "A IMBAS conecta notas fiscais e extratos ao sistema contábil. O contador vê quais lançamentos conferem e o que precisa revisar antes de fechar o mês.",
      image: "imbas-contabilidade",
      alt: "Gráfico de barras de vidro iluminadas sobre livros contábeis.",
      contact: "accountingContact",
      example: "Ver conciliação bancária",
      demo: "conciliacao",
      services: [
        ["Conciliação bancária","Compare os lançamentos com o extrato por data, valor e referência. Veja quais pagamentos estão duplicados, sem identificação ou com valores diferentes."],
        ["Leitura de notas fiscais","A IA extrai CNPJ, data, valores e itens de NF-e e NFS-e. O sistema agrupa as notas por cliente e competência e sinaliza possíveis duplicidades."],
        ["Classificação de lançamentos","Com base no plano de contas e no histórico de cada cliente, a IA sugere a conta e o centro de custo. O contador valida as exceções antes da importação."],
        ["Fechamento mensal","Acompanhe documentos recebidos, pendências e responsáveis por empresa. A equipe pode preparar uma solicitação ao cliente com os comprovantes que faltam."],
        ["Fluxo de caixa e relatórios","Combine contas a pagar e a receber com o saldo disponível. O contador pode revisar as projeções e explicar ao cliente quais movimentações afetaram o caixa."],
        ["Planejamento tributário","Compare cenários da reforma tributária com os dados de cada cliente. Revise as premissas e organize os pontos que merecem discussão antes de apresentar a simulação.","Abrir simulador tributário","tax"]
      ],
      symbol: "chart",
      headline: "Automação contábil",
      summary: "Reúna as notas de cada cliente, confira os lançamentos com o extrato e separe as divergências que exigem a análise do contador.",
      topics: ["Leitura de notas fiscais","Conciliação bancária","Fechamento mensal"],
      topic: "IA para contabilidade"
    },
    {
      id: "industria",
      label: "Indústria e IoT",
      eyebrow: "Indústria e produção",
      title: "Onde está cada lote?",
      intro: "A IMBAS integra sensores e etiquetas RFID ao sistema de gestão da fábrica. Sua equipe acompanha a passagem de cada lote pela linha e recebe alertas quando uma leitura sai do padrão.",
      image: "imbas-industria",
      alt: "Braço robótico sobre uma peça na linha de produção.",
      demo: "maquinas",
      example: "Ver alerta de máquina",
      services: [
        ["Rastreamento de ativos e lotes","Identifique peças, ferramentas e lotes por etiqueta. Cada leitura registra o ponto de passagem, o horário e a ordem de produção correspondente."],
        ["Telemetria de máquinas","Reúna leituras de temperatura, vibração e tempo de operação em um painel. Compare o comportamento de uma máquina entre turnos."],
        ["Alertas de desvios","Defina os limites por equipamento. Quando uma leitura ultrapassa a faixa configurada, o responsável recebe o valor, o horário e a identificação da máquina."],
        ["Manutenção por condição","Use o histórico dos sensores para priorizar inspeções. A equipe registra a causa da ocorrência, o reparo e a leitura após o atendimento."],
        ["Integração com o ERP","Conecte a leitura de um item à ordem de produção e ao estoque. A equipe pode conferir diferenças entre a quantidade produzida e a registrada no sistema de gestão."],
        ["Rastreabilidade da qualidade","Consulte os lotes de origem, os equipamentos usados e os resultados das inspeções. Em caso de falha, localize as unidades que precisam de revisão."]
      ],
      contact: "industrialContact",
      symbol: "radio",
      headline: "Rastreamento de ativos",
      summary: "Localize ferramentas e lotes entre setores. Cruze as leituras dos sensores com as ordens de produção para investigar atrasos e paradas.",
      topics: ["Identificação por RFID","Telemetria de máquinas","Integração com o ERP"],
      topic: "IoT industrial"
    },
    {
      id: "logistica",
      label: "Logística",
      eyebrow: "Transporte e distribuição",
      title: "Da doca até a entrega.",
      intro: "A IMBAS conecta os dados do armazém aos rastreadores da frota. A expedição sabe o que saiu, onde está a carga e quais entregas exigem atenção.",
      image: "trace-dispatch",
      alt: "Caminhão deixa uma doca de expedição.",
      demo: "entrega",
      example: "Ver rastreamento de carga",
      services: [
        ["Posição da carga","Vincule a remessa ao veículo. O painel mostra a última localização recebida, o horário da leitura e o destino da carga."],
        ["Conferência na expedição","Compare as etiquetas dos volumes com a lista do pedido. A equipe vê o que falta e o que foi separado em duplicidade antes do embarque."],
        ["Desvios e atrasos na rota","Defina pontos de passagem e janelas de entrega. O sistema avisa a central quando o veículo sai da área prevista ou ultrapassa o horário combinado."],
        ["Temperatura em trânsito","Acompanhe os registros dos sensores durante a viagem. Se a temperatura sair da faixa definida para a carga, a central pode consultar quando e onde ocorreu o desvio."],
        ["Comprovante de entrega","Associe o comprovante digital ao pedido e registre data, horário e eventuais ressalvas do recebimento para consulta pelo atendimento."],
        ["Histórico de ocorrências","Reúna paradas, avarias e tentativas de entrega por remessa. Compare trajetos e identifique os pontos em que os atrasos se repetem."]
      ],
      contact: "logisticsContact",
      symbol: "truck",
      headline: "Rastreamento de cargas",
      summary: "Acompanhe cada remessa desde a separação até o comprovante de entrega. Consulte a última posição da carga e os desvios registrados no trajeto.",
      topics: ["Conferência de volumes","Alertas de rota","Comprovante de entrega"],
      topic: "rastreamento de cargas"
    },
    {
      id: "servicos",
      label: "Serviços",
      eyebrow: "Empresas de serviços",
      title: "Cada pedido com um responsável.",
      intro: "A IMBAS conecta os canais de atendimento aos sistemas da empresa. A IA identifica o pedido, reúne o histórico do cliente e prepara uma resposta para a equipe revisar.",
      image: "imbas-servicos",
      alt: "Fone de atendimento com microfone e detalhes em laranja.",
      demo: "chamados",
      example: "Ver triagem de chamado",
      services: [
        ["Triagem de chamados","Classifique solicitações por assunto e urgência. Encaminhe cada uma à equipe adequada com o pedido original e os dados do cliente."],
        ["Assistente de atendimento","Consulte a base de conhecimento da empresa para preparar respostas. O atendente pode conferir a fonte, ajustar o texto e decidir o que enviar."],
        ["Cadastro de novos clientes","Transforme os dados do formulário de entrada em uma ficha no sistema de relacionamento com clientes (CRM). Identifique documentos ausentes antes de iniciar o serviço."],
        ["Propostas e aprovações","Preencha o modelo comercial com os itens solicitados e as condições cadastradas. Direcione descontos e exceções para aprovação do gestor."],
        ["Integração entre sistemas","Conecte o CRM, o sistema de gestão e os canais de atendimento. Quando uma proposta é aprovada, a equipe de execução recebe a ordem de serviço com o escopo combinado."],
        ["Prazos de atendimento","Acompanhe a fila por prioridade e tempo de espera. O painel destaca solicitações sem responsável e retornos que se aproximam do prazo."]
      ],
      contact: "serviceContact",
      symbol: "headset",
      headline: "Automação de processos",
      summary: "Conecte os sistemas que sua equipe já usa. Um assistente de IA pode ler uma solicitação, consultar dados e preparar uma resposta para revisão.",
      topics: ["Triagem de chamados","Copilotos de IA","Integração entre sistemas"],
      topic: "automação de serviços"
    },
    {
      id: "marketplaces",
      label: "Marketplaces",
      eyebrow: "Comércio eletrônico",
      title: "Vendas e repasses lado a lado.",
      intro: "A IMBAS integra os canais de venda ao estoque e ao financeiro. Sua equipe acompanha os pedidos e confere se o valor recebido corresponde ao que foi vendido.",
      image: "imbas-marketplaces",
      alt: "Carrinho de compras em metal com três volumes.",
      demo: "repasses",
      example: "Ver conferência de repasse",
      services: [
        ["Pedidos de vários canais","Reúna os pedidos das lojas em uma fila de separação. Cada venda mantém o código do canal de origem para consulta e atendimento."],
        ["Sincronização de estoque","Vincule os códigos de produto dos anúncios ao cadastro interno. Uma venda reserva as unidades correspondentes e atualiza o saldo nos canais integrados."],
        ["Comissões e tarifas","Compare o desconto de cada venda com as taxas cadastradas por categoria e canal. A equipe recebe os pedidos em que a cobrança ficou acima do previsto."],
        ["Conciliação de repasses","Associe os depósitos do marketplace às vendas, tarifas, estornos e fretes que formam cada repasse. Separe as diferenças para análise do financeiro."],
        ["Envios e devoluções","Acompanhe a expedição e os pedidos de devolução. Registre o retorno ao estoque depois que a equipe confirmar o recebimento e o estado do produto."],
        ["Atendimento pós-venda","Mostre ao atendente o histórico do pedido, a última atualização do transporte e as solicitações anteriores para que ele responda ao comprador."]
      ],
      contact: "marketplaceContact",
      symbol: "cart",
      headline: "Pedidos e estoque",
      summary: "Reúna pedidos de diferentes canais e sincronize o estoque. Identifique divergências entre vendas, comissões e repasses.",
      topics: ["Integração de canais","Conciliação de repasses","Atendimento automatizado"],
      topic: "integração de marketplaces"
    },
    {
      id: "fornecedores",
      label: "Fornecedores",
      eyebrow: "Compras e suprimentos",
      title: "O que falta para aprovar o cadastro?",
      intro: "A IMBAS reúne documentos, certidões e contratos por fornecedor. A IA destaca pendências para que o setor de compras avalie cada cadastro antes da aprovação.",
      image: "imbas-fornecedores",
      alt: "Pasta metálica de documentos com símbolo de conferência.",
      demo: "fornecedores",
      example: "Ver análise de cadastro",
      services: [
        ["Cadastro de fornecedores","Reúna os dados da empresa, os contatos responsáveis e os arquivos enviados em uma ficha vinculada ao CNPJ."],
        ["Leitura de documentos","Extraia nomes, registros e datas de certidões, contratos e licenças. Veja o arquivo de origem ao conferir cada informação.","Conhecer a gestão documental","docs"],
        ["Requisitos por categoria","Defina a lista de documentos de cada tipo de fornecimento. Compras acompanha o que chegou e o que ainda precisa solicitar."],
        ["Controle de vencimentos","Configure avisos de validade por documento. Direcione o pedido de renovação ao responsável e acompanhe o envio da nova versão."],
        ["Homologação e aprovações","Encaminhe o cadastro às áreas responsáveis pela conferência. Cada revisor pode registrar uma pendência ou aprovar a etapa antes da decisão final."],
        ["Histórico do fornecedor","Consulte versões anteriores dos documentos e identifique quem revisou cada item, em que data e quais pendências foram resolvidas."]
      ],
      contact: "supplierContact",
      symbol: "folder",
      headline: "Gestão documental",
      summary: "Organize certidões, cadastros e contratos por fornecedor. Acompanhe vencimentos e identifique o que ainda falta para a homologação.",
      topics: ["Cadastro de fornecedores","Controle de validade","Listas de verificação"],
      topic: "gestão documental"
    }
  ],
  platform:{
    title:"Automações na prática.",
    intro:"Veja como a IA pode conferir os documentos de um fornecedor. Selecione uma etapa para acompanhar a análise.",
    name:"Análise documental", example:"Cadastro 046", process:"Etapas da análise", step:"Etapa", next:"Próxima etapa", reset:"Reiniciar exemplo",
    files:["Contrato social","Certidão de regularidade","Licença ambiental","Ficha de cadastro"],
    steps:[
      ["Receber","O sistema reúne os arquivos do cadastro em um único processo.",["Recebido","Recebido","Recebido","Recebido"],"4 arquivos"],
      ["Extrair","A IA identifica a empresa, as datas e os números de registro nos arquivos recebidos.",["Razão social","Validade","Nº da licença","Cadastro"],"4 campos"],
      ["Conferir","A validade da certidão exige atenção. O sistema separa a pendência para a equipe.",["Conferido","Vencida","Conferida","Conferida"],"1 pendência"],
      ["Revisar","A equipe recebe o resumo e decide se deve solicitar uma nova certidão antes de liberar o cadastro.",["Conferido","Pedir renovação","Conferida","Conferida"],"Aguardando revisão"]
    ],
    estimate:"Cotação de licenças com IA",
    selector:"Escolha uma demonstração", id:"fornecedores", label:"Fornecedores", destination:"quote",
    examples:[
      {
        id: "maquinas",
        label: "Indústria e IoT",
        name: "Alerta de temperatura",
        example: "Motor 03 · Linha A",
        symbol: "radio",
        intro: "Acompanhe o que acontece quando o sensor de um motor registra uma temperatura acima do limite configurado pela equipe.",
        files: ["Limite configurado","Leitura do sensor","Estado do motor","Manutenção"],
        steps: [
          ["Configurar","A equipe define um limite de temperatura para o motor e indica quem deve receber os avisos.",["80 °C","Aguardando","Ligado","De plantão"],"Motor conectado"],
          ["Monitorar","O sensor envia a temperatura com a identificação da máquina. A primeira leitura está dentro da faixa configurada.",["80 °C","74 °C","Ligado","De plantão"],"Leitura às 10h15"],
          ["Alertar","A nova leitura ultrapassa o limite em 6 °C. O painel destaca o motor e envia o alerta ao responsável.",["80 °C","86 °C","Em alerta","Avisada"],"Temperatura acima do limite"],
          ["Inspecionar","A equipe registra a ocorrência, consulta a evolução da temperatura e programa a inspeção do equipamento.",["80 °C","86 °C","Em avaliação","Ordem nº 42"],"Inspeção solicitada"]
        ]
      },
      {
        id: "entrega",
        label: "Logística",
        name: "Viagem da carga",
        example: "Remessa 028",
        symbol: "truck",
        intro: "Confira como a central de transporte identifica um atraso e acompanha a entrega até receber o comprovante.",
        files: ["Volumes","Previsão de chegada","Última posição","Entrega"],
        steps: [
          ["Conferir","A expedição lê as etiquetas dos doze volumes e vincula a carga ao veículo que seguirá para Santos.",["12 de 12","14h30","Campinas","Pendente"],"Carga conferida"],
          ["Rastrear","O rastreador envia a localização do veículo. A central consulta a posição mais recente e a previsão original.",["12 de 12","14h30","Jundiaí","Em trânsito"],"Veículo em rota"],
          ["Avisar","Uma parada prolongada muda a previsão de chegada. A central recebe um alerta e pode informar o destinatário.",["12 de 12","15h50","Cubatão","Reagendada"],"Nova previsão de entrega"],
          ["Confirmar","O destinatário recebe todos os volumes às 15h48. A equipe encontra o comprovante e o histórico da viagem na mesma remessa.",["12 de 12","15h50","Santos","15h48"],"Entrega registrada"]
        ]
      },
      {
        id: "chamados",
        label: "Serviços",
        name: "Triagem de chamado",
        example: "Solicitação 184",
        symbol: "headset",
        intro: "Um cliente pede a segunda via de uma cobrança. Veja como a IA organiza a solicitação antes da resposta do atendente.",
        files: ["Canal","Assunto","Equipe","Resposta"],
        steps: [
          ["Receber","O cliente envia uma mensagem pelo canal de atendimento. O sistema cria um chamado com o texto original.",["E-mail","A identificar","A definir","Pendente"],"Novo chamado"],
          ["Classificar","A IA reconhece o pedido de segunda via e localiza a referência da cobrança na mensagem.",["E-mail","Segunda via","Financeiro","Pendente"],"Pedido identificado"],
          ["Encaminhar","O financeiro recebe o histórico e o registro da cobrança correspondente. A IA prepara uma resposta para conferência.",["E-mail","Segunda via","Financeiro","Rascunho"],"Chamado atribuído"],
          ["Responder","A pessoa responsável valida o destinatário, confere o documento e envia a resposta. O chamado fica registrado no histórico do cliente.",["E-mail","Segunda via","Financeiro","Enviada"],"Atendimento concluído"]
        ]
      },
      {
        id: "repasses",
        label: "Marketplaces",
        name: "Conferência de repasse",
        example: "Pedido 567",
        symbol: "cart",
        intro: "Acompanhe uma venda de R$ 200,00 e descubra por que o repasse foi menor do que a equipe esperava.",
        files: ["Valor da venda","Comissão","Frete","Repasse"],
        steps: [
          ["Importar","A integração consulta o pedido e identifica o valor da venda e a parcela do frete que cabe à loja.",["R$ 200,00","A calcular","R$ 10,00","Pendente"],"Venda registrada"],
          ["Calcular","Com uma comissão prevista de R$ 20,00 e frete de R$ 10,00, o valor a receber seria de R$ 170,00.",["R$ 200,00","R$ 20,00","R$ 10,00","R$ 170,00"],"Repasse previsto"],
          ["Comparar","O extrato do marketplace mostra uma comissão de R$ 25,00. O depósito efetivo foi de R$ 165,00.",["R$ 200,00","R$ 25,00","R$ 10,00","R$ 165,00"],"Diferença de R$ 5,00"],
          ["Revisar","O financeiro recebe o pedido e o extrato vinculados para conferir a tarifa aplicada à categoria do produto.",["R$ 200,00","Revisar tarifa","R$ 10,00","R$ 165,00"],"Comissão em análise"]
        ]
      },
      {
        id:"contratos", label:"Advocacia", name:"Revisão de contrato", example:"Cláusula 8 · Renovação",
        intro:"Compare duas versões de um contrato fictício. A IA destaca o que mudou para que o advogado confira a redação com o cliente.",
        files:["Minuta original","Minuta revisada","Valor mensal","Renovação"],
        steps:[
          ["Receber","As duas versões do contrato de prestação de serviços chegam ao mesmo processo de revisão.",["Versão 1","Versão 2","A extrair","A extrair"],"2 versões recebidas"],
          ["Localizar","A leitura encontra a cláusula 8 nas duas minutas. O aviso para impedir a renovação deve ser feito com a antecedência indicada em cada versão.",["Aviso de 30 dias","Aviso de 60 dias","R$ 2.000,00","Automática"],"Cláusula localizada"],
          ["Comparar","O aviso passou de 30 para 60 dias. A renovação continua automática e o valor mensal permanece igual.",["30 dias","60 dias","Sem alteração","Sem alteração"],"Uma mudança de prazo"],
          ["Revisar","O advogado verifica o trecho alterado e consulta o cliente antes de aceitar a mudança ou propor outra redação.",["Prazo anterior","Validar mudança","Conferido","Conferida"],"Revisão do advogado"]
        ],
        estimate:"Solicitar diagnóstico jurídico", destination:"legalContact"
      },
      {
        id:"conciliacao", label:"Contabilidade", name:"Conciliação bancária", example:"Recebimentos · Março",
        intro:"Veja como o escritório pode comparar os recebimentos registrados com o extrato e separar uma diferença para o contador analisar.",
        files:["Recebimento 01","Recebimento 02","Recebimento 03","Recebimento 04"],
        steps:[
          ["Importar","O sistema reúne quatro recebimentos do mês e as movimentações correspondentes do extrato bancário.",["R$ 850,00","R$ 1.250,00","R$ 420,00","R$ 600,00"],"R$ 3.120,00 registrados"],
          ["Vincular","A referência de cada recebimento permite localizar a entrada no extrato. A segunda entrada foi de R$ 1.200,00.",["R$ 850,00","R$ 1.200,00","R$ 420,00","R$ 600,00"],"R$ 3.070,00 no extrato"],
          ["Conferir","O segundo recebimento tem R$ 1.250,00 no sistema e R$ 1.200,00 no banco. Os outros três valores coincidem.",["Conciliado","Faltam R$ 50,00","Conciliado","Conciliado"],"Diferença de R$ 50,00"],
          ["Revisar","O contador consulta o comprovante e verifica a origem da diferença antes de autorizar qualquer ajuste no sistema.",["Conferido","Ver comprovante","Conferido","Conferido"],"Uma pendência no fechamento"]
        ],
        estimate:"Solicitar diagnóstico contábil", destination:"accountingContact"
      }
    ]
  },
  industry:{
    title:"A fábrica envia sinais.",
    intro:"Sensores conectados ajudam a identificar mudanças nas máquinas antes que a linha pare. Escolha uma leitura para ver como funciona.",
    equipment:"Linha 02  /  Motor 04", cta:"Planejar meu projeto", topic:"monitoramento industrial com IoT",
    channels:[
      ["Vibração","mm/s",[2,3,2,4,4,3,6,5,4,3,4,6,5,6,5,8,7,6,8,9,11,8,10,12],0.4,"Uma mudança no padrão de vibração pode gerar uma ordem de inspeção."],
      ["Temperatura","°C",[26,28,27,30,33,31,34,35,36,39,35,37,38,40,45,49,44,40,43,48,50,52,55,57],1,"Ao atingir o limite configurado, o sensor avisa a equipe responsável pelo equipamento."],
      ["Energia","kW",[10,12,11,12,18,19,17,12,11,12,16,20,21,18,15,14,12,13,17,20,24,21,17,16],0.8,"O consumo por turno ajuda a localizar equipamentos ligados fora do horário de produção."]
    ]
  },
  network:{
    title:"Da fábrica ao destino.",
    intro:"Acompanhe a localização, a saída e a chegada de cada carga. Escolha uma rota para consultar o último evento.",
    label:"Rotas simuladas", places:{"Campinas":[-22.9,-47.06],"Santos":[-23.96,-46.33],"Recife":[-8.05,-34.88],"Manaus":[-3.12,-60.02],"Lisboa":[38.72,-9.14],"Miami":[25.76,-80.19],"Roterdã":[51.92,4.48]},
    routes:[
      ["Santos","Lisboa","Em trânsito","O sensor registrou a saída do porto de Santos. A equipe acompanha a temperatura do contêiner."],
      ["Campinas","Manaus","Em inspeção","O volume chegou ao terminal. A equipe confere a etiqueta antes de liberar a próxima etapa."],
      ["Recife","Miami","Entregue","O destinatário confirmou o recebimento. O comprovante ficou vinculado ao histórico do lote."]
    ],links:[["Manaus","Recife"],["Recife","Lisboa"],["Miami","Roterdã"],["Miami","Manaus"],["Santos","Roterdã"]]
  },
  method:{
    title:"Por onde começar?",
    intro:"Estime quanto tempo uma tarefa repetitiva ocupa por mês. Esse é o ponto de partida para avaliar uma automação.",
    volume:"Tarefas por mês", length:"Minutos por tarefa", unit:"h/mês", result:"Tempo dedicado hoje", note:"Estimativa de esforço, sem previsão de economia.", defaults:[300,8], max:[2000,60],
    items:[
      ["Diagnóstico","Mapeamos uma rotina com quem a executa. Medimos tempo, volume e retrabalho para escolher o primeiro processo."],
      ["Desenho","Definimos quais dados serão usados, como os sistemas vão se comunicar e em que pontos a equipe precisa revisar o resultado."],
      ["Implantação","Testamos o fluxo com um grupo da equipe. Ajustamos as regras de exceção antes de ampliar o uso."],
      ["Acompanhamento","Treinamos os usuários e comparamos o processo com a linha de base. Novas melhorias partem dos resultados observados."]
    ]
  },
  monitor:{
    title:"Movimentação de cargas",filter:["Todas","Em trânsito","Atenção","Entregues"],columns:["Hora","Lote","Trecho","Carga","Situação"],
    subtitle:"Eventos simulados", countLabel:"leituras de sensores",initial:624, label:"Tabela de movimentações de exemplo",interval:3700,
    rows:[
      ["15:48","IMB-028","Campinas / Santos","Componentes","Entregue",3],["15:41","IMB-041","Santos / Lisboa","Motores","Em trânsito",1],
      ["15:36","IMB-032","Campinas / Manaus","Válvulas","Inspeção",2],["15:32","IMB-019","Recife / Miami","Sensores","Entregue",3],
      ["15:24","IMB-025","Manaus / Recife","Circuitos","Em trânsito",1],["15:15","IMB-048","Santos / Roterdã","Ferramentas","Em trânsito",1],
      ["15:02","IMB-038","Recife / Lisboa","Módulos","Desvio de rota",2]
    ]
  },
  contact:{
    title:"Vamos conectar sua operação?",
    intro:"Conte à IMBAS qual processo você quer melhorar. O diagnóstico inicial é gratuito.",topic:"IA, automação ou IoT"
  }
};
