import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gestão de documentos e licenças · Imbas Tecnologia',
  description: 'Gestão de licenças, certidões e documentos de fornecedores. Leitura com IA, avisos de renovação e arquivo físico com etiquetas RFID.',
  keywords: [
    'arquivo físico com RFID',
    'renovação de licenças e alvarás',
    'gestão documental de fornecedores',
    'cadastro e homologação de fornecedores',
    'controle de certidões empresariais',
    'homologação de fornecedores',
    'SICAF',
    'certidões negativas',
    'CNDT',
    'FGTS',
    'matriz documental',
  ],
  alternates: { canonical: '/solucoes/gestao-documental' },
  openGraph: {
    title: 'Gestão de documentos e licenças · Imbas Tecnologia',
    description: 'Gestão de licenças, certidões e documentos de fornecedores. Leitura com IA, avisos de renovação e arquivo físico com etiquetas RFID.',
    url: '/solucoes/gestao-documental',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
