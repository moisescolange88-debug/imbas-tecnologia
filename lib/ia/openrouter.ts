import 'server-only'

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions'

function chave() {
  const atual = process.env.OPENROUTER_API_KEY?.trim()
  if (atual) return atual
  const antiga = process.env.AI_API_KEY?.trim()
  if ((process.env.AI_PROVIDER || 'openrouter') === 'openrouter' && antiga?.startsWith('sk-or-')) return antiga
}

export function iaConfigurada() {
  return Boolean(chave())
}

export class FalhaIA extends Error {
  constructor(public status: number, message: string) { super(message) }
}

type Pedido = {
  sistema: string
  mensagem: string
  limite: number
  pdf?: Uint8Array
  esquema?: Record<string, unknown>
}

export async function consultar({ sistema, mensagem, limite, pdf, esquema }: Pedido) {
  const token = chave()
  if (!token) throw new FalhaIA(503, 'A análise por IA ainda não está disponível.')

  const conteudo = pdf ? [
    { type: 'file', file: { filename: 'contrato.pdf', file_data: 'data:application/pdf;base64,' + Buffer.from(pdf).toString('base64') } },
    { type: 'text', text: mensagem },
  ] : mensagem

  // O servidor escolhe o destino e o modelo. Nenhuma opção de roteamento vem do navegador.
  const pedido = {
    model: process.env.OPENROUTER_MODEL?.trim() || 'openai/gpt-4o-mini',
    messages: [{ role: 'system', content: sistema }, { role: 'user', content: conteudo }],
    max_tokens: limite,
    provider: { require_parameters: true, data_collection: 'deny', zdr: true,
      max_price: { prompt: 0.2, completion: 0.8, request: 0 } },
    ...(pdf && { plugins: [{ id: 'file-parser', pdf: { engine: 'native' } }] }),
    ...(esquema && { response_format: {
      type: 'json_schema',
      json_schema: { name: 'contrato', strict: true, schema: esquema },
    } }),
  }
  const indisponivel = new FalhaIA(502, 'A IA não conseguiu concluir a análise. Tente novamente mais tarde.')
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(45_000),
      headers: {
        'Content-Type': 'application/json', Authorization: 'Bearer ' + token,
        'HTTP-Referer': 'https://imbas-tecnologia.vercel.app/', 'X-Title': 'IMBAS Tecnologia',
      },
      body: JSON.stringify(pedido),
    })
    if (r.status === 429) throw new FalhaIA(429, 'Muitas consultas em sequência. Aguarde um minuto e tente novamente.')
    if (!r.ok) throw indisponivel
    const data = await r.json()
    const choice = data?.choices?.[0]
    if (data?.error || choice?.error || choice?.message?.refusal || choice?.finish_reason !== 'stop') throw indisponivel
    const texto = choice?.message?.content
    if (typeof texto !== 'string' || !texto.trim() || texto.includes(token)) throw indisponivel
    const numero = (valor: unknown) => typeof valor === 'number' && Number.isFinite(valor) ? valor : 0
    return {
      texto: texto.trim(),
      uso: { entrada: numero(data.usage?.prompt_tokens), saida: numero(data.usage?.completion_tokens),
        cacheEscrito: 0, cacheLido: numero(data.usage?.prompt_tokens_details?.cached_tokens) },
    }
  } catch (e) {
    // Nunca devolver o corpo de erro externo, credenciais ou o conteúdo do arquivo.
    if (e instanceof FalhaIA) throw e
    throw indisponivel
  }
}
