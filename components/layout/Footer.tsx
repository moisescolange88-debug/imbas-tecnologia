import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer-dark">
      <div className="ogham-strip ogham-strip--dark" aria-hidden="true">
        <svg preserveAspectRatio="none"></svg>
      </div>
      <div className="foot-inner">
        <div className="foot-brand">
          <a className="logo" href="/">
            <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
              <g fill="none" stroke="#8CE66B" strokeWidth="1.5">
                <circle cx="20" cy="14.5" r="8.5" />
                <circle cx="14.8" cy="23.5" r="8.5" />
                <circle cx="25.2" cy="23.5" r="8.5" />
              </g>
              <circle cx="20" cy="20.5" r="2.4" fill="#D9FD78" />
            </svg>
            <span>
              <span className="logo-name">
                Imbas <em>Tecnologia</em>
              </span>
            </span>
          </a>
          <p>
            Transformação digital com inteligência artificial para escritórios de contabilidade, advocacia, empresas de
            marketplace e de serviços.
          </p>
        </div>
        <div className="foot-cols">
          <div className="foot-col">
            <h4>Soluções</h4>
            <ul>
              <li><Link href="/solucoes/dossie-societario">Dossiê Societário</Link></li>
              <li><Link href="/solucoes/gestao-documental">Gestão Documental</Link></li>
              <li><Link href="/solucoes/reforma-tributaria">Reforma Tributária</Link></li>
              <li><a href="/solucoes#contabilidade">Contabilidade com IA</a></li>
              <li><a href="/solucoes#advocacia">Advocacia Aumentada</a></li>
              <li><a href="/solucoes#marketplaces">Marketplaces Autônomos</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Ferramentas &amp; Empresa</h4>
            <ul>
              <li><Link href="/calculos">Calculadora Trabalhista</Link></li>
              <li><Link href="/calculos/reforma-tributaria">Simulador Reforma Tributária</Link></li>
              <li><Link href="/conhecimento/licenciamento">Licenças ANVISA/CETESB</Link></li>
              <li><Link href="/conhecimento/cotacao">Cotação com IA</Link></li>
              <li><a href="/#metodo">Método Imbas</a></li>
              <li><a href="/institucional#porque">Por que Imbas</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Fale conosco</h4>
            <ul>
              <li><Link href="/contato">Solicitar Diagnóstico</Link></li>
              <li><a href="mailto:moises@imbascontabilidade.com.br">moises@imbascontabilidade.com.br</a></li>
              <li>
                <a
                  href="https://wa.me/5519974128714?text=Ol%C3%A1%21%20Gostaria%20de%20falar%20com%20a%20Imbas%20Tecnologia."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp (19) 97412-8714
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="foot-legal">
        <div>
          <span>&copy; 2026 Imbas Tecnologia. Todos os direitos reservados.</span>
          <span>ᚔᚋᚁᚐᚄ · conhecimento que ilumina</span>
        </div>
      </div>
    </footer>
  )
}
