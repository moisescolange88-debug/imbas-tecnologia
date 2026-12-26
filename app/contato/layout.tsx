import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contato & Diagnóstico Empresarial · Imbas Tecnologia',
  description: 'Automação de processos documentais com IA para a indústria, a contabilidade e a advocacia. Gestão de documentos e licenças.',
  alternates: { canonical: '/contato' },
  openGraph: {
    title: 'Contato & Diagnóstico Empresarial · Imbas Tecnologia',
    description: 'Automação de processos documentais com IA para a indústria, a contabilidade e a advocacia. Gestão de documentos e licenças.',
    url: '/contato',
  },
}

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return children
}
