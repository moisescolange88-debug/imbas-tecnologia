// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { POST as cotar } from '@/app/api/cotacao/route'
import { POST as ler } from '@/app/api/contrato/route'

const origem = 'https://teste.invalid'
const chave = 'teste-exclusivo-para-o-servidor'
const servidor = 'https://portal.invalid'
const cliente = { usuario: { email: 'teste@example.org', termo: true, provisoria: false }, acesso: { ativo: true } }
const post = (body: object, autenticado = true, origin = origem) => new Request(origem + '/api/teste', {
  method: 'POST',
  headers: { origin, 'content-type': 'application/json', ...(autenticado && {cookie: 'sessao=teste'}) },
  body: JSON.stringify(body),
})
const rede = vi.fn<Parameters<typeof fetch>, Promise<Response>>()
beforeEach(() => {
  vi.stubEnv('OPENROUTER_API_KEY', chave)
  vi.stubEnv('AI_API_KEY', '')
  vi.stubEnv('PORTAL_BACKEND_URL', servidor)
  vi.stubEnv('PORTAL_CHAVE', 'X'.repeat(32))
  vi.stubGlobal('fetch', rede)
  rede.mockReset()
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

it('calcula sem IA e sem chamada externa na ausência de mensagem ou chave', async () => {
  const simples = await cotar(post({ perfil: {} }))
  expect((await simples.json()).cotacao.itens).toBeDefined()
  vi.stubEnv('OPENROUTER_API_KEY', '')
  const resposta = await cotar(post({ mensagem: 'Teste' }))
  expect(await resposta.json()).toMatchObject({ mensagemIA: null, avisoIA: expect.any(String) })
  expect(rede).not.toHaveBeenCalled()
})

it('recusa uso sem sessão, outra origem ou uma conta inativa', async () => {
  expect((await ler(post({ texto: 'teste' }, false))).status).toBe(401)
  expect((await ler(post({ texto: 'teste' }, true, 'https://outro.invalid'))).status).toBe(403)
  rede.mockResolvedValueOnce(Response.json({ ...cliente, acesso: { ativo: false } }))
  expect((await ler(post({ texto: 'teste' }))).status).toBe(403)
  expect(rede).toHaveBeenCalledTimes(1)
})

it('fixa o destino no servidor e separa credenciais da sessão e do OpenRouter', async () => {
  rede.mockResolvedValueOnce(Response.json(cliente))
    .mockResolvedValueOnce(Response.json({ choices: [{ finish_reason: 'stop', message: { content: 'Explicação' } }] }))
  const r = await cotar(post({ mensagem: 'Teste', provider: 'outro' }))
  expect(await r.json()).toMatchObject({ mensagemIA: 'Explicação', provider: 'openrouter' })
  expect(r.headers.get('cache-control')).toContain('no-store')
  expect(rede.mock.calls[0][0]).toBe(servidor + '/api/estado')
  expect(JSON.stringify(rede.mock.calls[0])).not.toContain(chave)
  const [destino, opcoes] = rede.mock.calls[1]
  expect(destino).toBe('https://openrouter.ai/api/v1/chat/completions')
  expect(new Headers(opcoes?.headers).get('authorization')).toBe('Bearer ' + chave)
  expect(JSON.stringify(opcoes)).not.toContain('sessao=teste')
  expect(opcoes?.body).not.toContain(chave)
})

it('não repassa erros ou credenciais devolvidas pelo provedor', async () => {
  for (const externo of [new Response(chave, {status: 401}), Response.json({ choices: [{finish_reason:'stop',message:{content:chave}}] })]) {
    rede.mockResolvedValueOnce(Response.json(cliente)).mockResolvedValueOnce(externo)
    const r = await ler(post({ texto: 'Exemplo', pergunta: 'Qual o valor?' }))
    expect(r.status).toBe(502)
    expect(await r.text()).not.toContain(chave)
  }
})

it('valida o esquema do contrato em vez de retornar campos inválidos', async () => {
  rede.mockResolvedValueOnce(Response.json(cliente))
    .mockResolvedValueOnce(Response.json({ choices: [{ finish_reason: 'stop', message: { content: '{}' } }] }))
  expect((await ler(post({ texto: 'Contrato fictício' }))).status).toBe(502)
  const pedido = JSON.parse(String(rede.mock.calls[1][1]?.body))
  expect(pedido.response_format.json_schema.strict).toBe(true)
  expect(pedido.provider.zdr).toBe(true)
})

it('limita o uso por conta antes de enviar novas consultas', async () => {
  rede.mockImplementation(async url => String(url).startsWith(servidor)
    ? Response.json({ ...cliente, usuario: { ...cliente.usuario, email: 'outra@example.org' } })
    : Response.json({ choices: [{ finish_reason: 'stop', message: { content: 'Teste' } }] }))
  for (let i = 0; i < 6; i++) {
    const r = await ler(post({ texto: 'Teste', pergunta: 'Teste?' }))
    expect(r.status).toBe(i < 5 ? 200 : 429)
  }
})
