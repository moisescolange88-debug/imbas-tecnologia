import 'server-only'
import { FalhaIA, iaConfigurada } from './openrouter'

const contas = new Map<string, { ate: number; quantidade: number }>()

// Limite por conta e por instância. O teto financeiro da chave é definido no OpenRouter.
function reservarConsulta(email: string) {
  const agora = Date.now()
  const atual = contas.get(email)
  if (atual && agora < atual.ate) {
    if (atual.quantidade >= 5) throw new FalhaIA(429, 'Limite de cinco consultas por minuto. Aguarde para tentar novamente.')
    atual.quantidade++
    return
  }
  contas.forEach((info, id) => { if (info.ate <= agora) contas.delete(id) })
  if (contas.size >= 5000) throw new FalhaIA(429, 'Aguarde um minuto antes de tentar de novo.')
  contas.set(email, { ate: agora + 60_000, quantidade: 1 })
}

export function conferirOrigem(req: Request) {
  const url = new URL(req.url)
  // Em produção o Next pode montar a URL interna com o endereço do servidor.
  const host = req.headers.get('host') || url.host
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) && process.env.VERCEL !== '1'
  const origem = (local ? url.protocol : 'https:') + '//' + host
  if (req.headers.get('origin') !== origem) {
    throw new FalhaIA(403, 'Abra a ferramenta pelo site da IMBAS.')
  }
}

export async function autorizarIA(req: Request) {
  if (!iaConfigurada()) throw new FalhaIA(503, 'A análise por IA ainda não está disponível.')
  const cookie = req.headers.get('cookie')
  const entrar = new FalhaIA(401, 'Entre na Área do Cliente para usar a análise por IA.')
  if (!cookie) throw entrar
  const base = process.env.PORTAL_BACKEND_URL?.replace(/\/+$/, '')
  const chave = process.env.PORTAL_CHAVE
  const indisponivel = new FalhaIA(503, 'Não foi possível verificar o acesso na Área do Cliente.')
  if (!base || !chave || chave.length < 32) throw indisponivel
  try {
    // Só a sessão é conferida no portal. Não repassar o documento ou a chave de IA.
    const r = await fetch(base + '/api/estado', {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(5000),
      headers: {
        cookie, 'x-portal': '1', 'x-portal-chave': chave,
        'x-portal-cliente': req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '',
      },
    })
    if (r.status === 401) throw entrar
    if (!r.ok) throw indisponivel
    const { usuario, acesso } = await r.json()
    if (usuario?.provisoria !== false || usuario?.termo !== true || acesso?.ativo !== true ||
        typeof usuario.email !== 'string' || !usuario.email.trim()) {
      throw new FalhaIA(403, 'Confira seu acesso e aceite os termos na Área do Cliente para usar a IA.')
    }
    if (req.method === 'POST') reservarConsulta(usuario.email.trim().toLowerCase())
  } catch (e) {
    if (e instanceof FalhaIA) throw e
    throw indisponivel
  }
}

export const privado = { 'Cache-Control': 'private, no-store' }
