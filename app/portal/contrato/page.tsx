'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'

const API = '/api/portal/ia/contrato'
const ROTULOS: Record<string, string> = {
  tipo: 'Tipo de contrato', partes: 'Partes', valores: 'Valores', encargos: 'Encargos',
  tarifas: 'Tarifas', datas: 'Datas', garantias: 'Garantias', clausulasAtencao: 'Cláusulas para conferir',
  camposNaoLocalizados: 'Campos não localizados', valorFinanciado: 'Valor financiado', valorParcela: 'Valor da parcela',
  numeroParcelas: 'Número de parcelas', valorTotal: 'Valor total', jurosMensal: 'Juros mensais', jurosAnual: 'Juros anuais',
  cet: 'CET', sistemaAmortizacao: 'Sistema de amortização', indiceCorrecao: 'Índice de correção',
  primeiroVencimento: 'Primeiro vencimento', transcricao: 'Transcrição', pagina: 'Página',
}
function rotulo(chave: string) {
  return ROTULOS[chave] || chave.slice(0, 1).toUpperCase() + chave.slice(1)
}
function resumo(dados: unknown): string {
  if (Array.isArray(dados)) return dados.length ? dados.map(resumo).join('\n\n') : 'Nenhum item identificado.'
  if (dados && typeof dados === 'object') return Object.entries(dados)
    .map(([k, v]) => rotulo(k) + ' · ' + resumo(v)).join('\n')
  return String(dados || 'Não identificado')
}

export default function LerContrato() {
  const [acesso, setAcesso] = useState<boolean | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState<{ contrato?: Record<string, unknown>; resposta?: string; aviso?: string } | null>(null)

  useEffect(() => {
    fetch(API, { cache: 'no-store' }).then(async r => {
      if (!r.ok) setErro((await r.json()).erro)
      setAcesso(r.ok)
    }).catch(() => { setErro('Não foi possível conferir sua sessão.'); setAcesso(false) })
  }, [])

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const arquivo = form.get('arquivo')
    setResultado(null)
    setErro('')
    if (Boolean((arquivo as File)?.size) === Boolean(String(form.get('texto') || '').trim())) {
      setErro('Escolha um arquivo ou cole o texto do contrato. Use somente uma das opções.')
      return
    }
    if (arquivo instanceof File && arquivo.size > 4_000_000) {
      setErro('Escolha um PDF de até 4 MB.')
      return
    }
    setOcupado(true)
    try {
      const r = await fetch(API, { method: 'POST', body: form, cache: 'no-store' })
      const dados = await r.json()
      if (r.ok) setResultado(dados)
      else {
        if (r.status === 401 || r.status === 403) setAcesso(false)
        setErro(dados.erro || 'Não foi possível concluir a leitura.')
      }
    } catch { setErro('Não foi possível concluir a leitura. Tente de novo em instantes.') }
    finally { setOcupado(false) }
  }

  return <section className="pt-pagina">
    <div className="wrap">
      <Link href="/portal" className="pt-link">← Área do Cliente</Link>
      <h1 className="pt-titulo-grande">Leitura de <span className="lit">contratos bancários</span></h1>
      {acesso === null && <p role="status">Verificando acesso…</p>}
      {acesso === false && <div className="pt-cartao">
        <p className="pt-lede" role="status">{erro}</p>
        <Link className="btn btn-gold" style={{marginTop: 20}} href="/portal">Acessar a Área do Cliente</Link>
      </div>}
      {acesso && <div className="cot-grid">
        <form className="cot-form" style={{ minWidth: 0 }} onSubmit={enviar} onReset={() => { setResultado(null); setErro('') }}>
          <label><span>Arquivo PDF</span><input type="file" name="arquivo" accept="application/pdf,.pdf" disabled={ocupado} /></label>
          <p className="pt-nota">Até 4 MB. Para documentos digitalizados, envie até 12 páginas por vez.</p>
          <label style={{marginTop: 22}}><span>Ou cole o contrato</span>
            <textarea rows={5} name="texto" disabled={ocupado} maxLength={85000} placeholder="Cole o texto aqui se não for enviar um PDF." /></label>
          <label><span>Pergunta opcional</span>
            <textarea rows={3} name="pergunta" disabled={ocupado} maxLength={1200} placeholder="Qual é o valor da parcela e onde ele aparece?" /></label>
          <p className="pt-nota">Sem pergunta, a IA organiza as partes, os valores, os encargos e as cláusulas. Confira os dados com o original antes de usá-los.</p>
          <label style={{display:'flex', flexDirection:'row', alignItems:'start', marginTop:18, fontSize:14}}>
            <input style={{width:18,height:18,flexShrink:0,marginTop:3}} type="checkbox" required disabled={ocupado} />
            Tenho autorização para enviar o conteúdo ao OpenRouter e ao provedor de IA. Removi dados pessoais desnecessários.
          </label>
          <div className="cot-actions">
            <button className="btn btn-gold" type="submit" disabled={ocupado}>{ocupado ? 'Lendo contrato…' : 'Analisar contrato'}</button>
            <button className="btn btn-ghost-light" type="reset" disabled={ocupado}>Limpar</button>
          </div>
          {erro && <p role="alert" className="pt-erro">{erro}</p>}
          {resultado && <a className="lit" href="#resultado">Ver análise ↓</a>}
        </form>
        <article id="resultado" style={{minWidth:0,overflowWrap:'anywhere',scrollMarginTop:100}} className="pt-cartao" aria-live="polite">
          <p className="eyebrow">Análise do documento</p>
          <h2 className="pt-titulo" style={{ marginTop: 16 }}>{ocupado ? 'Leitura em andamento…' : resultado?.resposta ? 'Resposta à pergunta' : resultado ? 'Dados extraídos' : 'Aguardando contrato'}</h2>
          {!resultado && !ocupado && <p className="pt-lede">Envie o contrato para consultar os dados ou localizar uma informação específica.</p>}
          {resultado?.aviso && <p className="pt-nota">{resultado.aviso}</p>}
          {resultado?.resposta && <p style={{whiteSpace:'pre-wrap'}}>{resultado.resposta}</p>}
          {resultado?.contrato && Object.entries(resultado.contrato).map(([k,v]) =>
            <div className="cot-ia" key={k}><h4>{rotulo(k)}</h4><p style={{whiteSpace:'pre-wrap'}}>{resumo(v)}</p></div>
          )}
        </article>
      </div>}
    </div>
  </section>
}
