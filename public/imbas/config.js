/* Textos, serviços e demonstrações da IMBAS Tecnologia. */
window.IMBAS = {
  brand: {
    name: "IMBAS",
    division: "Tecnologia",
    motto: "Conhecimento que ilumina",
    place: "São Paulo, BR",
    timezone: "America/Sao_Paulo",
    year: 2026
  },
  theme: {
    bg: "#030303",
    ink: "#f6f6f5",
    muted: "#b7b7ba",
    accent: "#d9fd78",
    line: "#ffffff28",
    panel: "#0e0f11"
  },
  urls: {
    base: "",
    portal: "/portal",
    contact: "/contato",
    quote: "/conhecimento/cotacao",
    docs: "/solucoes/gestao-documental",
    dossier: "/solucoes/dossie-societario",
    licensing: "/conhecimento/licenciamento",
    legalContact: "/contato?servico=juridico",
    accountingContact: "/contato?servico=ia-contabil",
    industrialContact: "/contato?servico=industria",
    labor: "/calculos",
    tax: "/calculos/reforma-tributaria",
    transition: "/solucoes/reforma-tributaria",
    wa: "https://wa.me/5519974128714",
    phone: "(19) 97412-8714",
    intro: "Olá! Gostaria de conversar com a IMBAS Tecnologia sobre um projeto de ",
    docContact: "/contato?servico=documentos",
    contract: "/portal/contrato",
    rfid: "/?demo=documentos#plataforma",
    licenseDemo: "/?demo=licencas#plataforma"
  },
  ui: {
    skip: "Ir para o conteúdo",
    menu: "Menu",
    close: "Fechar",
    client: "Área do cliente",
    contact: "Falar com a IMBAS",
    explore: "Explorar soluções",
    demo: "Ver em ação",
    demoTitle: "Do pedido à ordem de produção",
    pause: "Pausar",
    resume: "Reproduzir",
    replay: "Rever",
    down: "Role para explorar",
    reduced: "Ver etapas",
    motionOff: "Reduzir movimento",
    motionOn: "Ativar animações",
    tools: "Ferramentas",
    nav: "Navegação principal",
    chapters: "Seções do site",
    start: "Voltar ao início",
    time: "Horário de São Paulo",
    diagnosis: "Solicitar diagnóstico",
    whatsapp: "Conversar pelo WhatsApp",
    sim: "Simulação",
    view: "Ver detalhes",
    more: "Conheça a solução",
    services: "Serviços",
    company: "IMBAS Tecnologia",
    rights: "Todos os direitos reservados.",
    about: "Sobre a demonstração",
    aboutText: "Os pedidos, arquivos, etiquetas RFID, licenças, contratos e extratos são fictícios. Os simuladores funcionam no navegador. O exemplo de arquivo físico não consulta o acervo de clientes. Para contratar uma integração com leitores, fale com a IMBAS.",
    progress: "Progresso da leitura",
    toolsTitle: "Ferramentas da IMBAS",
    demoLabel: "Dados ilustrativos"
  },
  chapters: [
    ["inicio","Início"],
    ["jornada","Automação com IA"],
    ["solucoes","Soluções"],
    ["plataforma","Vídeos e simulações"],
    ["industria","Indústria"],
    ["documentos","Documentos e licenças"],
    ["metodo","Método"],
    ["monitor","Painel documental"],
    ["contato","Contato"]
  ],
  navigation: [0,2,3,6],
  tools: [
    ["Calculadora trabalhista","labor"],
    ["Simulador da reforma tributária","tax"],
    ["Dossiê societário","dossier"],
    ["Gestão documental","docs"],
    ["Licenças ANVISA e CETESB","licensing"],
    ["Cotação com IA","quote"],
    ["Leitura de contratos","contract"]
  ],
  hero: {
    subject: "Inteligência artificial  /  Gestão documental",
    heading: ["Tecnologia","que move","negócios"],
    intro: "Automatize a leitura e a conferência de documentos na indústria, na contabilidade e na advocacia. Organize licenças e prazos em um só lugar.",
    art: "trace-hero-ring",
    alt: "Fluxos de microchips cruzam um anel de metal iluminado por feixes verdes."
  },
  story: {
    batch: "Pedido 284",
    route: "Pedido 284 · Peça A4",
    duration: 5,
    delivered: "Ordem aprovada",
    status: "Produção",
    steps: [
      ["Pedido","08:12","O pedido chega em PDF.","O cliente pede 120 peças do modelo A4. A equipe reúne o pedido e a proposta aprovada.","imbas-fornecedores","Pasta metálica com os documentos do pedido."],
      ["Leitura","08:13","A IA lê os dois arquivos.","Código, quantidade e prazo passam para a ordem de produção. A equipe pode conferir cada campo no documento original.","trace-device-cloud","Processador sobre uma placa de circuito."],
      ["Revisão","08:15","Cem ou cento e vinte?","A ordem indica 100 peças. A IA aponta a diferença de 20 e mostra ao planejador o trecho do pedido que precisa de revisão.","imbas-industria","Braço industrial sobre uma peça metálica."],
      ["Aprovação","08:21","A equipe confirma 120 peças.","O planejador corrige a quantidade. Depois da aprovação, a fábrica recebe a ordem com a proposta e o pedido anexados.","trace-laptop-delivery","Notebook e celular com a ordem de produção aprovada."]
    ]
  },
  catalog: {
    title: "Soluções por área."
  },
  segments: [
    {
      id: "industria",
      label: "Indústria",
      eyebrow: "Automação de processos industriais com IA",
      title: "Do pedido à produção.",
      intro: "A IA compara o pedido do cliente com a proposta e a ficha técnica. Se houver diferenças de código, quantidade ou prazo, o planejador revisa os campos antes de liberar a ordem de produção.",
      image: "imbas-industria",
      alt: "Braço robótico sobre uma peça na linha de produção.",
      symbol: "factory",
      contact: "industrialContact",
      headline: "IA para a indústria",
      summary: "Transforme pedidos em ordens de produção. A IA confere os dados com as fichas técnicas e destaca o que a equipe precisa corrigir.",
      topics: ["Pedidos de compra","Ordens de produção","Laudos de qualidade"],
      services: [
        ["Pedidos de compra","Extraia os itens, códigos, quantidades e datas de pedidos recebidos por e-mail, em PDF ou em planilhas. Compare os campos com a proposta comercial."],
        ["Ordens de produção","Preencha a ordem com os dados já conferidos. Diferenças entre o pedido e a ordem ficam pendentes até a aprovação do planejador."],
        ["Fichas técnicas e desenhos","Associe a revisão aprovada ao código de cada peça. A equipe identifica documentos desatualizados antes de iniciar o trabalho."],
        ["Laudos e certificados de qualidade","Compare os requisitos da ficha técnica com os resultados informados no laudo. O responsável pela qualidade confere os desvios e registra a decisão."],
        ["Notas fiscais e compras","Cruze a nota fiscal com o pedido e o comprovante de recebimento. Separe as diferenças de preço ou quantidade para a equipe de compras."],
        ["Integração com o ERP","Envie os dados aprovados ao sistema de gestão da fábrica e mantenha os documentos de origem associados à ordem. A integração depende dos recursos disponíveis no ERP."]
      ]
    },
    {
      id: "documentos",
      label: "Documentos e licenças",
      eyebrow: "Gestão de documentos e licenciamento",
      title: "Do arquivo à renovação.",
      intro: "Reúna contratos, certidões e licenças por empresa e unidade. A IA lê as datas, a equipe confirma os prazos e um leitor RFID pode registrar a retirada e a devolução de pastas físicas.",
      image: "imbas-fornecedores",
      alt: "Pasta de documentos com selo de conferência verde.",
      symbol: "folder",
      contact: "docContact",
      headline: "Documentos e licenças",
      summary: "Organize vencimentos e anexos. Vincule cada pasta física ao cadastro digital com uma etiqueta RFID e registre quem retirou ou devolveu o arquivo.",
      topics: ["Arquivo físico com IoT","Licenças e renovações","Certidões e cadastros"],
      services: [
        ["Arquivo físico com IoT e RFID","A etiqueta identifica a pasta por radiofrequência. No balcão, o leitor registra a retirada ou a devolução. O cadastro reúne a última leitura, o setor responsável e os documentos vinculados.","Simular leitura de etiqueta","rfid"],
        ["Leitura e classificação com IA","Separe certidões, contratos e licenças por empresa, tipo e unidade. Confira os dados extraídos no arquivo original antes de salvar o cadastro."],
        ["Licenças e alvarás","Monte uma lista de documentos de acordo com a atividade e o município. Organize os pedidos de licença sanitária, ambiental e de funcionamento.","Consultar a base de licenças","licensing"],
        ["Prazos e renovações","Escolha quando avisar a equipe, identifique os anexos pendentes e registre o protocolo de renovação. Os prazos são definidos pela empresa conforme cada documento.","Simular uma renovação","licenseDemo"],
        ["Documentos de fornecedores","Confira contratos sociais, licenças e certidões antes de liberar um cadastro. Solicite ao fornecedor apenas os documentos pendentes.","Conhecer a gestão documental","docs"],
        ["Estimativa de licenciamento","Informe a atividade, o porte e o município. Consulte uma estimativa de custos e prazos para planejar a regularização da empresa.","Cotar licenças","quote"]
      ]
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
      services: [
        ["Conciliação bancária","Compare os lançamentos com o extrato por data, valor e referência. Veja quais pagamentos estão duplicados, sem identificação ou com valores diferentes."],
        ["Leitura de notas fiscais","A IA extrai CNPJ, data, valores e itens de NF-e e NFS-e. O sistema agrupa as notas por cliente e competência e sinaliza possíveis duplicidades."],
        ["Classificação de lançamentos","Com base no plano de contas e no histórico de cada cliente, a IA sugere a conta e o centro de custo. O contador valida as exceções antes da importação."],
        ["Fechamento mensal","Acompanhe documentos recebidos, pendências e responsáveis por empresa. A equipe pode preparar uma solicitação ao cliente com os comprovantes que faltam."],
        ["Folha e documentos trabalhistas","Reúna recibos, folhas de ponto e comprovantes. Confira os dados usados nos cálculos de férias, horas extras e rescisões.","Abrir a calculadora trabalhista","labor"],
        ["Planejamento tributário","Reúna os documentos fiscais de cada cliente e compare cenários da reforma tributária. O contador revisa as premissas antes de apresentar o resultado.","Abrir simulador tributário","tax"]
      ],
      symbol: "chart",
      headline: "Automação contábil",
      summary: "Reúna as notas de cada cliente, confira os lançamentos com o extrato e separe as divergências que exigem a análise do contador.",
      topics: ["Leitura de notas fiscais","Conciliação bancária","Fechamento mensal"]
    },
    {
      id: "advocacia",
      label: "Advocacia",
      eyebrow: "Escritórios de advocacia",
      title: "Da intimação à minuta.",
      intro: "A IMBAS usa IA para organizar intimações, comparar contratos e preparar minutas. O advogado confere cada sugestão no documento de origem antes de aprová-la.",
      image: "imbas-advocacia",
      alt: "Balança de metal com detalhes em luz verde sobre pastas de documentos.",
      contact: "legalContact",
      services: [
        ["Intimações e prazos","A IA identifica o processo, as partes e o teor da publicação. O advogado confere o ato e confirma o prazo antes de incluir a tarefa na agenda."],
        ["Análise de contratos","Compare versões lado a lado. O sistema destaca mudanças em valores, obrigações, multas e condições de renovação e aponta os trechos para revisão.","Ler contrato bancário na Área do Cliente","contract"],
        ["Documentos e provas","Organize contratos, comprovantes e decisões por processo e data. A equipe pode conferir as referências e localizar o documento que sustenta cada fato."],
        ["Peças e minutas","A partir dos documentos do processo e dos modelos do escritório, a IA organiza os fatos e prepara uma primeira versão para o advogado revisar."],
        ["Dossiê societário","Reúna contratos sociais, atas e alterações em uma linha do tempo. Consulte mudanças de sócios, administração e capital com o respectivo documento de origem.","Conhecer o dossiê societário","dossier"],
        ["Apoio a cálculos trabalhistas","Organize os dados do vínculo e compare cenários de rescisão, férias, horas extras e FGTS. O profissional confere os parâmetros e os resultados.","Abrir calculadora trabalhista","labor"]
      ],
      symbol: "scales",
      headline: "Inteligência jurídica",
      summary: "Organize publicações, compare contratos e prepare minutas com acesso aos documentos de origem. O advogado define a estratégia e revisa o resultado.",
      topics: ["Análise de contratos","Organização de provas","Intimações e prazos"]
    }
  ],
  platform: {
    title: "Automações na prática.",
    process: "Etapas da análise",
    next: "Próxima etapa",
    reset: "Reiniciar exemplo",
    selector: "Escolha uma demonstração",
    step: "Etapa",
    examples: [
      {
        id: "industria",
        area: "industria",
        tab: "Produção",
        label: "Indústria",
        name: "Ordem de produção",
        example: "Pedido 284 · Peça A4",
        intro: "Compare o pedido em PDF com a ordem de produção e veja como corrigir uma diferença antes da aprovação.",
        files: ["Pedido do cliente","Ordem de produção","Peça","Diferença"],
        symbol: "file",
        steps: [
          ["Receber","A fábrica recebe o pedido 284. O cliente solicita 120 peças do modelo A4.",["PDF recebido","Rascunho","A identificar","A conferir"],"Pedido recebido"],
          ["Extrair","O sistema identifica o código da peça e a quantidade. A equipe confere os dados.",["120 peças","100 peças","A4","A conferir"],"Dados extraídos"],
          ["Conferir","A proposta aprovada prevê 120 peças. Na ordem em preparação constam apenas 100.",["120 peças","100 peças","A4","20 peças"],"Revisar quantidade"],
          ["Corrigir","O planejador corrige o registro para 120 peças e envia a ordem para aprovação.",["120 peças","120 peças","A4","Nenhuma"],"Aguardando aprovação"]
        ]
      },
      {
        id: "documentos",
        area: "documentos",
        tab: "Arquivo RFID",
        label: "Documentos e licenças",
        name: "Arquivo físico com RFID",
        example: "Pasta 046 · Unidade 02",
        intro: "Veja como um leitor RFID vincula as movimentações de uma pasta ao cadastro de licenças. Simule a retirada e a devolução no balcão.",
        files: ["Pasta física","Etiqueta RFID","Setor","Situação"],
        symbol: "folder",
        steps: [
          ["Vincular","O arquivo associa a etiqueta RFID da pasta 046 ao cadastro digital das licenças.",["Licenças","RF-046","Arquivo","Disponível"],"Pasta vinculada"],
          ["Ler","A pessoa responsável se identifica. O leitor reconhece a pasta no balcão.",["Licenças","Reconhecida","Jurídico","No balcão"],"Leitura confirmada"],
          ["Registrar","O sistema registra a retirada pelo setor jurídico e a data combinada para devolução.",["Licenças","RF-046","Jurídico","Retirada"],"Retirada às 09h20"],
          ["Devolver","A equipe lê a etiqueta na devolução e confere se todos os documentos estão na pasta.",["Licenças","RF-046","Arquivo","Devolvida"],"Devolução às 16h10"]
        ]
      },
      {
        id: "licencas",
        area: "documentos",
        tab: "Licenças",
        label: "Documentos e licenças",
        name: "Renovação de licença",
        example: "Unidade 02",
        intro: "Escolha a antecedência do aviso e confira como organizar os anexos para a renovação da licença.",
        files: ["Licença","Vencimento","Aviso","Anexos"],
        symbol: "file",
        steps: [
          ["Receber","O arquivo da unidade 02 contém uma licença com data de vencimento.",["Recebida","A conferir","30 dias","A reunir"],"Arquivo recebido"],
          ["Extrair","A equipe confere a data no PDF. Neste exemplo, a licença vence em 15 dias.",["Conferida","Em 15 dias","30 dias","A reunir"],"Validade conferida"],
          ["Avisar","A empresa pediu um aviso com 30 dias de antecedência. A licença já entrou nessa janela.",["Conferida","Em 15 dias","Enviado","A reunir"],"Responsável avisado"],
          ["Preparar","A equipe reúne os anexos e confere as exigências do órgão antes de protocolar o pedido.",["Conferida","Em 15 dias","Enviado","Revisar"],"Conferir anexos"]
        ]
      },
      {
        intro: "Veja como a IA pode conferir os documentos de um fornecedor. Selecione uma etapa para acompanhar a análise.",
        name: "Análise documental",
        example: "Cadastro 046",
        files: ["Contrato social","Certidão de regularidade","Licença ambiental","Ficha de cadastro"],
        steps: [
          ["Receber","O sistema reúne os arquivos do cadastro em um único processo.",["Recebido","Recebido","Recebido","Recebido"],"4 arquivos"],
          ["Extrair","A IA identifica a empresa, as datas e os números de registro nos arquivos recebidos.",["Razão social","Validade","Nº da licença","Cadastro"],"4 campos"],
          ["Conferir","A validade da certidão exige atenção. O sistema separa a pendência para a equipe.",["Conferido","Vencida","Conferida","Conferida"],"1 pendência"],
          ["Revisar","A equipe recebe o resumo e decide se deve solicitar uma nova certidão antes de liberar o cadastro.",["Conferido","Pedir renovação","Conferida","Conferida"],"Aguardando revisão"]
        ],
        estimate: "Cotação de licenças com IA",
        id: "fornecedores",
        label: "Documentos",
        destination: "quote",
        tab: "Certidões",
        area: "documentos"
      },
      {
        id: "triagem",
        label: "Documentos",
        name: "Segunda via de cobrança",
        example: "Solicitação 184",
        symbol: "file",
        intro: "Um cliente pede a segunda via de uma cobrança. Veja como a IA organiza a solicitação antes da resposta do atendente.",
        files: ["Canal","Assunto","Equipe","Resposta"],
        steps: [
          ["Receber","O cliente envia uma mensagem pelo canal de atendimento. O sistema cria um chamado com o texto original.",["E-mail","A identificar","A definir","Pendente"],"Novo chamado"],
          ["Classificar","A IA reconhece o pedido de segunda via e localiza a referência da cobrança na mensagem.",["E-mail","Segunda via","Financeiro","Pendente"],"Pedido identificado"],
          ["Encaminhar","O financeiro recebe o histórico e o registro da cobrança correspondente. A IA prepara uma resposta para conferência.",["E-mail","Segunda via","Financeiro","Rascunho"],"Chamado atribuído"],
          ["Responder","A pessoa responsável valida o destinatário, confere o documento e envia a resposta. O chamado fica registrado no histórico do cliente.",["E-mail","Segunda via","Financeiro","Enviada"],"Atendimento concluído"]
        ],
        area: "documentos",
        tab: "Segunda via"
      },
      {
        id: "contabilidade",
        label: "Contabilidade",
        name: "Conciliação bancária",
        example: "Recebimentos · Março",
        intro: "Veja como o escritório pode comparar os recebimentos registrados com o extrato e separar uma diferença para o contador analisar.",
        files: ["Recebimento 01","Recebimento 02","Recebimento 03","Recebimento 04"],
        steps: [
          ["Importar","O sistema reúne quatro recebimentos do mês e as movimentações correspondentes do extrato bancário.",["R$ 850,00","R$ 1.250,00","R$ 420,00","R$ 600,00"],"R$ 3.120,00 registrados"],
          ["Vincular","A referência de cada recebimento permite localizar a entrada no extrato. A segunda entrada foi de R$ 1.200,00.",["R$ 850,00","R$ 1.200,00","R$ 420,00","R$ 600,00"],"R$ 3.070,00 no extrato"],
          ["Conferir","O segundo recebimento tem R$ 1.250,00 no sistema e R$ 1.200,00 no banco. Os outros três valores coincidem.",["Conciliado","Faltam R$ 50,00","Conciliado","Conciliado"],"Diferença de R$ 50,00"],
          ["Revisar","O contador consulta o comprovante e verifica a origem da diferença antes de autorizar qualquer ajuste no sistema.",["Conferido","Ver comprovante","Conferido","Conferido"],"Uma pendência no fechamento"]
        ],
        estimate: "Solicitar diagnóstico contábil",
        destination: "accountingContact",
        area: "contabilidade",
        tab: "Conciliação"
      },
      {
        id: "repasses",
        area: "contabilidade",
        tab: "Repasses",
        label: "Contabilidade",
        name: "Nota fiscal e repasse",
        example: "Nota fiscal 567",
        intro: "Compare a nota fiscal, o demonstrativo da venda e o extrato bancário para conferir a comissão cobrada.",
        files: ["Nota fiscal","Comissão","Frete","Repasse"],
        symbol: "file",
        steps: [
          ["Importar","O escritório compara a nota fiscal 567 com o demonstrativo de repasse da venda.",["R$ 200","A conferir","R$ 10","Pendente"],"Nota importada"],
          ["Calcular","A comissão prevista é de R$ 20. Com o frete de R$ 10, o valor esperado é R$ 170.",["R$ 200","R$ 20","R$ 10","R$ 170"],"Repasse previsto"],
          ["Conferir","A comissão aparece como R$ 25 no demonstrativo. A diferença é de R$ 5.",["R$ 200","R$ 25","R$ 10","R$ 165"],"Diferença de R$ 5"],
          ["Revisar","O contador consulta o contrato de venda antes de classificar a diferença.",["R$ 200","Revisar","R$ 10","R$ 165"],"Conferir o contrato"]
        ]
      },
      {
        id: "advocacia",
        label: "Advocacia",
        name: "Revisão de contrato",
        example: "Cláusula 8 · Renovação",
        intro: "Compare duas versões de um contrato fictício. A IA destaca o que mudou para que o advogado confira a redação com o cliente.",
        files: ["Minuta original","Minuta revisada","Valor mensal","Renovação"],
        steps: [
          ["Receber","As duas versões do contrato de prestação de serviços chegam ao mesmo processo de revisão.",["Versão 1","Versão 2","A extrair","A extrair"],"2 versões recebidas"],
          ["Localizar","A leitura encontra a cláusula 8 nas duas minutas. O aviso para impedir a renovação deve ser feito com a antecedência indicada em cada versão.",["Aviso de 30 dias","Aviso de 60 dias","R$ 2.000,00","Automática"],"Cláusula localizada"],
          ["Comparar","O aviso passou de 30 para 60 dias. A renovação continua automática e o valor mensal permanece igual.",["30 dias","60 dias","Sem alteração","Sem alteração"],"Uma mudança de prazo"],
          ["Revisar","O advogado verifica o trecho alterado e consulta o cliente antes de aceitar a mudança ou propor outra redação.",["Prazo anterior","Validar mudança","Conferido","Conferida"],"Revisão do advogado"]
        ],
        estimate: "Solicitar diagnóstico jurídico",
        destination: "legalContact",
        area: "advocacia",
        tab: "Contratos"
      }
    ]
  },
  industry: {
    title: "O que precisa de revisão?",
    intro: "A IA confere pedidos, fichas técnicas e laudos. Selecione um documento para ver o que a equipe analisa antes de aprovar a produção.",
    equipment: "Revisões por dia",
    cta: "Automatizar meu processo",
    topic: "automação de documentos industriais com IA",
    channels: [
      [
        "Pedidos",
        "pedidos",
        [2,3,2,4,4,3,6,5,4,3,4,6,5,6,5,8,7,6,8,9,11,8,10,12],
        1,
        "O sistema mostra diferenças entre a quantidade pedida e a ordem de produção."
      ],
      [
        "Fichas",
        "fichas",
        [6,8,7,6,5,8,7,2,5,3,3,2,4,3,6,7,6,4,8,4,2,3,4,5],
        1,
        "A equipe verifica se o código da peça corresponde à revisão mais recente da ficha técnica."
      ],
      [
        "Laudos",
        "laudos",
        [1,2,1,3,4,6,3,5,4,5,6,7,3,4,7,4,6,5,3,4,3,4,5,3],
        1,
        "Os laudos com campos ausentes ou valores fora da especificação ficam separados para a qualidade."
      ]
    ]
  },
  method: {
    title: "Por onde começar?",
    intro: "Estime quanto tempo uma tarefa repetitiva ocupa por mês. Esse é o ponto de partida para avaliar uma automação.",
    volume: "Tarefas por mês",
    length: "Minutos por tarefa",
    unit: "h/mês",
    result: "Tempo dedicado hoje",
    note: "Estimativa de esforço, sem previsão de economia.",
    defaults: [300,8],
    max: [2000,60],
    items: [
      ["Diagnóstico","Mapeamos uma rotina com quem a executa. Medimos tempo, volume e retrabalho para escolher o primeiro processo."],
      ["Desenho","Definimos quais dados serão usados, como os sistemas vão se comunicar e em que pontos a equipe precisa revisar o resultado."],
      ["Implantação","Testamos o fluxo com um grupo da equipe. Ajustamos as regras de exceção antes de ampliar o uso."],
      ["Acompanhamento","Treinamos os usuários e comparamos o processo com a linha de base. Novas melhorias partem dos resultados observados."]
    ]
  },
  monitor: {
    title: "Painel de documentos",
    filter: ["Todos","Em análise","Pendentes","Aprovados"],
    columns: ["Hora","Código","Documento","Área","Situação"],
    subtitle: "Exemplo de conferência",
    countLabel: "documentos",
    label: "Documentos fictícios por área e situação",
    interval: 3700,
    rows: [
      ["15:48","OP-284","Ordem de produção","Indústria","Aprovado",3],
      ["15:41","LC-046","Licença ambiental","Arquivo","Em análise",1],
      ["15:36","NF-567","Nota fiscal","Contábil","Pendente",2],
      ["15:32","CT-008","Contrato","Jurídico","Em análise",1],
      ["15:24","FT-204","Ficha técnica","Indústria","Aprovado",3],
      ["15:15","CR-115","Certidão","Arquivo","Pendente",2],
      ["15:02","EX-021","Extrato bancário","Contábil","Aprovado",3]
    ]
  },
  contact: {
    title: "Qual documento dá mais trabalho?",
    intro: "Conte como a sua equipe recebe, confere e aprova esse documento. A IMBAS avalia a rotina e propõe a primeira automação.",
    topic: "automação de processos documentais"
  },
  archive: {
    title: "Cada pasta tem um registro.",
    intro: "O arquivo físico e o digital compartilham o mesmo cadastro. Escolha uma etapa para ver onde entram a IA e os leitores RFID.",
    label: "Documentos e licenças",
    items: [
      ["Cadastro","Leitura com IA","Conferência no original","A IA extrai o número da licença, a unidade e o vencimento. A equipe confere os campos no documento de origem.","Ver gestão documental","docs"],
      ["Arquivo físico","IoT e RFID","Retirada e devolução","No balcão, o leitor identifica a etiqueta da pasta. A equipe registra o setor responsável e confirma a devolução com outra leitura.","Simular o leitor RFID","rfid"],
      ["Renovação","Prazos","Avisos antes do vencimento","Defina uma antecedência para o aviso. A pessoa responsável recebe a lista de anexos e confere as exigências do órgão.","Simular renovação","licenseDemo"]
    ]
  }
};
