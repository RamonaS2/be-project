import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import { formatPhoneNumber } from '../src/utils/formatPhone'
import { formatDate } from '../src/utils/formatDate'

const users = [
  { id: '01', name: 'Lívia Lua', job: 'Design', phone: '5500900000001', admission_date: '2024-02-29' },
  { id: '02', name: 'Sol', job: 'Gestão', phone: '5500900000002', admission_date: '2025-01-01' },
]
function load(data: unknown = users) {
  const fetcher = vi.fn().mockResolvedValue({ok: true, json: async () => data})
  vi.stubGlobal('fetch', fetcher)
  render(<App />)
  return fetcher
}
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

it('formata datas civis e rejeita datas impossíveis', () => {
  expect(formatDate('2024-02-29')).toBe('29/02/2024')
  expect(formatDate('2023-02-29')).toBe('Data inválida')
})
it('formata DDI, DDD e telefone', () => {
  expect(formatPhoneNumber(users[0].phone)).toBe('+55 (00) 90000-0001')
  expect(formatPhoneNumber('x')).toBe('x')
})
it('carrega o arquivo da própria aplicação', async () => {
  const request = load()
  expect(screen.getByRole('status').textContent).toMatch(/Carregando/)
  await screen.findByText('Sol')
  expect(request.mock.calls[0][0]).toBe('/employees.json')
})
it.each([['nome','LIVIA','Lívia Lua'], ['cargo','gestao','Sol'], ['telefone','(00) 90000-0002','Sol']])('pesquisa por %s', async (_,term,name) => {
  const user = userEvent.setup()
  load()
  await user.type(await screen.findByRole('searchbox'), term)
  expect(screen.getByRole('rowheader').textContent).toContain(name)
})
it('oferece recuperação da busca sem resultados', async () => {
  const user = userEvent.setup()
  load()
  const input = await screen.findByRole('searchbox')
  await user.type(input,'zzzz')
  expect(screen.getByRole('status').textContent).toMatch(/Nenhum/)
  await user.click(screen.getByRole('button',{name:/Limpar/}))
  expect(screen.getAllByRole('rowheader')).toHaveLength(2)
  expect(document.activeElement).toBe(input)
})
it('expande com teclado e fecha com um clique', async () => {
  const user = userEvent.setup()
  load()
  const toggle = await screen.findByRole('button',{name:/detalhes de Sol/i})
  toggle.focus()
  await user.keyboard('{Enter}')
  expect(toggle.getAttribute('aria-expanded')).toBe('true')
  await user.click(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
})
it('rejeita dados incompletos e permite tentar novamente', async () => {
  const user = userEvent.setup()
  const request = load([{}])
  await screen.findByRole('alert')
  request.mockResolvedValue({ok:true,json:async () => users})
  await user.click(screen.getByRole('button',{name:/Tentar/}))
  await screen.findByText('Sol')
  expect(document.activeElement).toBe(screen.getByRole('searchbox'))
})
it('distingue uma lista vazia de um erro', async () => {
  load([])
  await screen.findByText(/Nenhum funcionário cadastrado/)
})
