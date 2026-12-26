// Páginas independentes da navegação e dos estilos da área de ferramentas.
export function marketingPage(page: 'inicio' | 'solucoes') {
  const isCatalog = page === 'solucoes'
  const canonical = 'https://imbas-tecnologia.vercel.app' + (isCatalog ? '/solucoes' : '/')
  const title = isCatalog
    ? 'Soluções por segmento | IMBAS Tecnologia'
    : 'IMBAS Tecnologia — IA, automação e IoT industrial'
  const description = isCatalog
    ? 'Conheça as soluções da IMBAS para advocacia, contabilidade, indústria, logística, empresas de serviços, marketplaces e fornecedores.'
    : 'IA e automação para escritórios de advocacia e contabilidade, empresas de serviços e indústrias com rastreamento IoT.'
  const scripts = ['config', 'simuladores', 'shared', ...(isCatalog ? ['solucoes'] : ['app', 'motion'])]
  const markup = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#030303">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://imbas-tecnologia.vercel.app/imbas/assets/trace-hero-ring.webp">
  <link rel="icon" href="/imbas/assets/imbas.svg">
  <link rel="preload" href="/imbas/assets/mona.woff2" as="font" type="font/woff2" crossorigin>
  ${isCatalog ? '' : `<link rel="preload" href="/imbas/assets/trace-hero-ring.webp" media="(min-width:761px)" as="image">
  <link rel="preload" href="/imbas/assets/trace-hero-ring-sm.webp" media="(max-width:760px)" as="image">`}
  <link rel="stylesheet" href="/imbas/style.css">
  ${scripts.map(file=>`<script defer src="/imbas/${file}.js"></script>`).join('\n  ')}
</head>
<body${isCatalog ? ' data-page="solutions"' : ''}>
  <svg aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none">
    <defs>
      <filter id="imbas-green" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix in="SourceGraphic" type="matrix" values="
          .43 .66 -.09 0 0
          .99 .01  0   0 0
          .28 .07  .65 0 0
          5   -5   0   0 0" result="green"/>
        <feComposite in="green" in2="SourceGraphic" operator="over"/>
      </filter>
    </defs>
  </svg>
  <div id="app"></div>
  <noscript>
    <main style="padding:8vw">
      <h1>${title}</h1><p>${description}</p>
      <p><a href="/contato">Solicitar diagnóstico</a> · <a href="/portal">Área do cliente</a> · <a href="/calculos">Ferramentas</a></p>
    </main>
  </noscript>
</body>
</html>`
  return new Response(markup, {headers: {'Content-Type':'text/html; charset=utf-8'}})
}
