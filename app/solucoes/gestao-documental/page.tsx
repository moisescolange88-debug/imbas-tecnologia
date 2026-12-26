'use client'

import ContactForm from '@/components/contato/ContactForm'
import { useOghamNumerals, useOghamStrips } from '@/lib/ogham'

export default function GestaoDocumentalPage() {
  useOghamNumerals()
  useOghamStrips()

  const indicacoes = [
    'Equipes que precisam saber qual setor retirou uma pasta física e conferir os anexos na devolução',
    'Empresas com licenças, alvarás e protocolos de renovação distribuídos entre várias unidades',
    'Empresas que pretendem fornecer para indústrias, hospitais, condomínios, redes varejistas ou grandes grupos empresariais',
    'Empresas que precisam preencher portais de homologação e qualificação de fornecedores',
    'Participantes ativos de processos de cotação, contratação, concorrência comercial e RFPs',
    'Fornecedores com múltiplos clientes e exigências documentais simultâneas e divergentes',
    'Empresas que enfrentam vencimentos frequentes de certidões e retrabalho na renovação periódica',
    'Empresas com bloqueios cadastrais periódicos ou atrasos no faturamento e recebimento de notas fiscais',
    'Interessados em organizar e manter permanentemente regularizada a documentação para contratações públicas',
    'Empresas que desejam centralizar o controle documental e eliminar pastas dispersas e desatualizadas',
  ]

  const oQueFazemos = [
    'Leitura assistida por IA de datas, números de registro e unidades nos documentos recebidos',
    'Vínculo entre o cadastro digital e a etiqueta RFID de cada pasta física',
    'Registro de retirada e devolução no balcão, com conferência do setor e dos anexos',
    'Organização dos documentos e protocolos de renovação de licenças e alvarás',
    'Levantamento criterioso das exigências de cada cliente, contrato ou portal homologador',
    'Elaboração de checklist personalizado por cliente ou edital de compras',
    'Organização de documentos societários, fiscais e cadastrais vigentes',
    'Conferência analítica dos dados apresentados nos documentos e contratos',
    'Emissão sistemática de certidões disponíveis em portais oficiais federais, estaduais e municipais',
    'Controle rigoroso de prazos de validade e calendário de vencimentos com alerta prévio',
    'Registro e acompanhamento proativo das pendências fiscais ou cadastrais identificadas',
    'Organização de balanços, demonstrações contábeis e índices econômico-financeiros solicitados',
    'Preparação do conjunto documental completo e padronizado para submissão ágil',
    'Atualização periódica dos documentos em portais autorizados de clientes',
    'Acompanhamento contínuo do status de aprovação de cada cadastro corporativo',
    'Organização documental completa para o SICAF (níveis I a VI), quando aplicável',
    'Relatório executivo periódico de documentos válidos, próximos do vencimento e pendentes',
  ]

  const documentosAcompanhados = [
    'Cartão do CNPJ atualizado',
    'Contrato social consolidado e alterações arquivadas',
    'Certidões simplificadas e específicas da Junta Comercial',
    'Inscrições estadual e municipal ativas',
    'Alvarás de funcionamento e licenças sanitárias e ambientais',
    'Certidões de regularidade fiscal federais (Receita e PGFN)',
    'Certidões de regularidade fiscal estaduais',
    'Certidões de tributos municipais',
    'Certificado de Regularidade do FGTS (CRF)',
    'Certidão Negativa de Débitos Trabalhistas (CNDT)',
    'Balanço patrimonial e demonstrações contábeis (DRE)',
    'Índices de qualificação econômico-financeira (Liquidez e Solvência)',
    'Comprovantes bancários e dados de faturamento homologados',
    'Declarações específicas de conformidade e compliance',
    'Registros e certidões em conselhos de classe profissionais',
    'Apólices de seguro vigentes e atestados de capacidade técnica',
  ]

  const beneficios = [
    'Menor risco de perder prazos documentais e oportunidades comerciais de venda',
    'Muito mais agilidade no atendimento às demandas cadastrais de novos clientes',
    'Redução sensível do tempo gasto pela equipe interna na busca e emissão de certidões',
    'Histórico auditável e documentação centralizada em repositório único e padronizado',
    'Visão clara e antecipada de certidões que exigem providências antes de vencerem',
    'Segurança jurídica na submissão de informações e cumprimento dos editais',
    'Eliminação de pagamentos travados ou notas fiscais retidas por certidões vencidas',
    'Postura profissional que transmite credibilidade e governança aos grandes compradores',
  ]

  const etapas = [
    {
      num: 1,
      titulo: 'Diagnóstico inicial',
      desc: 'Levantamos os clientes, portais e contratos que possuem exigências documentais e identificamos o material e certidões já disponíveis.',
    },
    {
      num: 2,
      titulo: 'Matriz documental',
      desc: 'Associamos cada documento à sua finalidade, ao órgão emissor competente, à data de vencimento e ao cliente ou portal que o exige.',
    },
    {
      num: 3,
      titulo: 'Organização e atualização',
      desc: 'Reunimos e conferimos os documentos. Quando uma certidão não puder ser emitida de imediato, registramos a pendência para encaminhamento.',
    },
    {
      num: 4,
      titulo: 'Cadastro e acompanhamento',
      desc: 'Mediante autorização prévia, acompanhamos o preenchimento e a atualização dos portais indicados pelo cliente contratante.',
    },
    {
      num: 5,
      titulo: 'Manutenção periódica',
      desc: 'Monitoramos vencimentos de forma contínua e solicitamos antecipadamente os documentos que dependem da empresa ou de terceiros.',
    },
  ]

  const modalidades = [
    {
      tag: 'Ponto de Partida',
      nome: 'Organização inicial',
      desc: 'Montagem completa da pasta documental digital, levantamento de todas as exigências dos clientes, checklist analítico, conferência dos documentos e relatório executivo de pendências.',
    },
    {
      tag: 'Demanda Específica',
      nome: 'Cadastro por projeto',
      desc: 'Preparação sob medida para uma homologação urgente, participação em processo de cotação/RFP, concorrência comercial ou credenciamento em um portal específico.',
    },
    {
      tag: 'Gestão Contínua',
      nome: 'Gestão documental mensal',
      desc: 'Controle contínuo de vencimentos, reemissão periódica de certidões antes de expirarem, atualização rotineira dos portais de clientes e envio de relatório mensal à diretoria.',
    },
    {
      tag: 'Setor Público',
      nome: 'Preparação para fornecedores públicos',
      desc: 'Organização e conferência da documentação necessária para habilitação jurídica, fiscal, trabalhista e econômico-financeira no SICAF e portais públicos de compras.',
    },
  ]

  return (
    <>
      {/* HERO SECTION */}
      <section className="serv-hero">
        <div className="wrap">
          <div style={{ marginBottom: 28 }}>
            <a
              href="/solucoes#documentos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '12px',
                letterSpacing: '.18em',
                textTransform: 'uppercase',
                color: 'var(--ink-56)',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color .2s',
              }}
            >
              ← Voltar às Soluções
            </a>
          </div>

          <div className="serv-hero-grid">
            <div>
              <p className="eyebrow">
                <span className="glyph">᚛</span> Arquivo físico e digital <span className="glyph">᚜</span>
              </p>
              <h1>
                Gestão de documentos <span className="lit">e licenças</span>
              </h1>
              <p className="lede">
                A IMBAS organiza licenças, certidões e documentos de fornecedores por empresa e unidade. A IA identifica dados e vencimentos para a equipe conferir antes de salvar cada registro.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 32, alignItems: 'center' }}>
                <a className="btn btn-gold" href="#solicitar">
                  Solicitar diagnóstico
                </a>
                <a className="btn btn-ghost" href="/?demo=licencas#plataforma">
                  Simular renovação
                </a>
              </div>
            </div>

            {/* CARD DE SÍNTESE DO ESCOPO */}
            <div
              className="card"
              style={{
                padding: '38px 34px',
                background: 'var(--surface)',
                borderLeft: '3px solid var(--emerald)',
              }}
            >
              <span className="card-tag">IoT para documentos</span>
              <h3 style={{ fontSize: '1.45rem', margin: '14px 0 10px', color: 'var(--ink)' }}>
                Quem retirou a pasta?
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-72)', lineHeight: 1.68 }}>
                Uma etiqueta RFID identifica a pasta física. No balcão, a equipe lê a etiqueta e registra a retirada no cadastro digital. Na devolução, confere os anexos e faz uma nova leitura.
              </p>
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--line-soft)' }}>
                <a className="btn btn-gold" href="/?demo=documentos#plataforma">
                  Simular leitura RFID
                </a>
                <p style={{ marginTop: 14, fontSize: '0.9rem' }}>
                  O exemplo usa uma pasta fictícia. A implantação no arquivo requer etiquetas, leitores e integração com o cadastro.
                </p>
              </div>
            </div>
          </div>

          {/* BARRA DE MÉTRICAS / DESTAQUES */}
          <div className="serv-stats-bar">
            <div className="serv-stat-item">
              <span className="serv-stat-num">IA</span>
              <span className="serv-stat-label">Conferência de documentos</span>
              <span className="serv-stat-desc">Confira o número, a unidade e o vencimento no documento de origem.</span>
            </div>
            <div className="serv-stat-item">
              <span className="serv-stat-num">RFID</span>
              <span className="serv-stat-label">Arquivo físico</span>
              <span className="serv-stat-desc">Consulte a última leitura e o setor que recebeu a pasta.</span>
            </div>
            <div className="serv-stat-item">
              <span className="serv-stat-num">30 dias</span>
              <span className="serv-stat-label">Exemplo de aviso</span>
              <span className="serv-stat-desc">A equipe escolhe a antecedência do aviso para cada licença.</span>
            </div>
          </div>
        </div>
      </section>

      {/* STRIP DECORATIVA OGHAM */}
      <div className="ogham-strip" aria-hidden="true" style={{ margin: '10px 0 40px' }}>
        <svg></svg>
      </div>

      {/* QUANDO É INDICADO */}
      <section className="section-pad" id="indicacoes">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="glyph">ᚑ</span> Casos de Aplicação</p>
            <h2>Quando a gestão documental é indicada?</h2>
            <p>Veja em quais situações um cadastro único ajuda a reunir documentos e organizar prazos.</p>
          </div>

          <div className="serv-indicator-grid">
            {indicacoes.map((item, idx) => (
              <div key={idx} className="serv-indicator-card reveal">
                <span className="serv-indicator-num">{String(idx + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESCOPO: O QUE FAZEMOS vs BENEFÍCIOS */}
      <section className="section-pad" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="glyph">ᚔ</span> Matriz de Entrega</p>
            <h2>Operação proativa e resultados estratégicos</h2>
            <p>A união entre disciplina operacional contínua e tranquilidade comercial para sua empresa.</p>
          </div>

          <div className="serv-dual-grid">
            
            {/* O QUE FAZEMOS */}
            <div className="serv-scope-card reveal">
              <div className="serv-scope-head">
                <div className="serv-scope-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 11 12 14 22 4"/>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                </div>
                <div>
                  <p className="eyebrow" style={{ marginBottom: 4 }}><span className="glyph">ᚄ</span> Operação Contínua</p>
                  <h3 style={{ fontSize: '1.75rem', margin: 0 }}>O que fazemos por sua empresa</h3>
                </div>
              </div>

              <ul className="serv-check-list">
                {oQueFazemos.map((item, idx) => (
                  <li key={idx} className="serv-check-item">
                    <span className="serv-check-dot"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BENEFÍCIOS */}
            <div className="serv-scope-card is-gold reveal">
              <div className="serv-scope-head">
                <div className="serv-scope-icon is-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="7"/>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                  </svg>
                </div>
                <div>
                  <p className="eyebrow" style={{ color: 'var(--gold-text)', marginBottom: 4 }}><span className="glyph">ᚂ</span> Retorno Estratégico</p>
                  <h3 style={{ fontSize: '1.75rem', margin: 0 }}>Benefícios Diretos</h3>
                </div>
              </div>

              <ul className="serv-check-list">
                {beneficios.map((item, idx) => (
                  <li key={idx} className="serv-check-item">
                    <span className="serv-check-dot is-gold"></span>
                    <span style={{ color: 'var(--ink)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* DOCUMENTOS ACOMPANHADOS */}
      <section className="section-pad" id="documentos">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="glyph">ᚓ</span> Matriz Documental</p>
            <h2>Documentos frequentemente acompanhados</h2>
            <p>Monitoramos o ciclo de vida completo de 16 categorias essenciais de certidões, habilitações e balanços empresariais.</p>
          </div>

          <div className="serv-docs-grid reveal">
            {documentosAcompanhados.map((doc, idx) => (
              <div key={idx} className="serv-doc-pill">
                <span className="serv-doc-icon"></span>
                <span className="serv-doc-text">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA (5 ETAPAS) */}
      <section className="section-pad" id="como-funciona" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="glyph">ᚋ</span> Método Contínuo</p>
            <h2>Como funciona a gestão documental?</h2>
            <p>Do diagnóstico cadastral inicial ao acompanhamento mensal proativo e preventivo.</p>
          </div>

          <div className="steps reveal">
            {etapas.map(etapa => (
              <div key={etapa.num} className="step">
                <div className="ogham-num" data-strokes={etapa.num} aria-hidden="true"></div>
                <span className="step-name">Fase 0{etapa.num} de 05</span>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODALIDADES */}
      <section className="section-pad" id="modalidades">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="glyph">ᚉ</span> Modalidades de Contratação</p>
            <h2>Formatos de atendimento</h2>
            <p>Escolha o modelo que melhor atende ao porte da sua carteira de clientes e à complexidade dos seus cadastros.</p>
          </div>

          <div className="cards">
            {modalidades.map((m, idx) => (
              <article key={idx} className="card reveal" style={{ background: 'var(--void)' }}>
                <span className="card-tag">{m.tag}</span>
                <h3>{m.nome}</h3>
                <p style={{ marginTop: 16 }}>{m.desc}</p>
                <div style={{ marginTop: 28 }}>
                  <a className="btn btn-ghost" href="#solicitar">
                    Solicitar esta modalidade
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEGURANÇA E AUTORIZAÇÕES & OBSERVAÇÕES */}
      <section className="section-pad" style={{ background: 'var(--surface)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 32 }}>
            <div
              className="card reveal"
              style={{
                padding: '40px 38px',
                borderLeft: '4px solid var(--emerald)',
                background: 'var(--void)',
              }}
            >
              <p className="eyebrow" style={{ marginBottom: 14 }}>
                <span className="glyph">ᚔ</span> Segurança e Governança
              </p>
              <h3 style={{ fontSize: '1.65rem', marginBottom: 16 }}>
                Privacidade rigorosa e acesso auditável
              </h3>
              <p style={{ fontSize: '0.96rem', color: 'var(--ink-72)', lineHeight: 1.8 }}>
                O acesso a informações fiscais ou ambientes restritos será realizado estritamente por meio de autorização formal, procuração eletrônica da Receita Federal (e-CAC) ou sessões orientadas conduzidas pelo próprio cliente. As autorizações são limitadas aos serviços contratados e podem ser revogadas pelo titular a qualquer instante. <strong>Senhas pessoais de acesso nunca são solicitadas nem compartilhadas.</strong>
              </p>
            </div>

            <div
              className="card reveal"
              style={{
                padding: '40px 38px',
                borderLeft: '4px solid var(--gold)',
                background: 'var(--void)',
              }}
            >
              <p className="eyebrow" style={{ marginBottom: 14 }}>
                <span className="glyph">ᚐ</span> Diretrizes Técnicas
              </p>
              <h3 style={{ fontSize: '1.65rem', marginBottom: 16 }}>
                Escopo e responsabilidades transparentes
              </h3>
              <p style={{ fontSize: '0.96rem', color: 'var(--ink-72)', lineHeight: 1.8 }}>
                A contratação do serviço não substitui as exigências técnicas estabelecidas pelo comprador, pelo edital ou pelo órgão regulador. A emissão de certidões negativas depende da regularidade cadastral e tributária da empresa. Havendo impedimentos ou débitos, serão apresentadas as pendências apontadas e as providências recomendadas. Taxas públicas, registros em conselhos, certificados e serviços de terceiros são apresentados separadamente dos honorários profissionais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL & FORMULÁRIO */}
      <section className="cta-final" id="solicitar" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '44rem', margin: '0 auto 56px' }}>
            <p className="eyebrow"><span className="glyph">ᚓ</span> Diagnóstico Documental</p>
            <h2>Como sua equipe organiza os documentos hoje?</h2>
            <p>
              Conte quais documentos circulam entre setores e quais prazos você precisa controlar.
            </p>
          </div>

          <ContactForm
            servicoInicial="documentos"
            titulo="Solicitar diagnóstico"
            subtitulo="Descreva a rotina e os tipos de arquivo que sua equipe utiliza."
          />
        </div>
      </section>
    </>
  )
}
