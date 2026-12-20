import type { User } from '../types/User'
import { formatDate } from './formatDate'

function isUser(value: unknown): value is User {
  if (!value || typeof value !== 'object') return false
  const row = value as Record<string, unknown>
  return [row.id, row.name, row.job].every(field => typeof field === 'string' && field.trim()) &&
    typeof row.phone === 'string' && /^55\d{11}$/.test(row.phone) &&
    typeof row.admission_date === 'string' && formatDate(row.admission_date) !== 'Data inválida'
}

export function parseUsers(data: unknown): User[] {
  if (!Array.isArray(data) || !data.every(isUser) || new Set(data.map(u => u.id)).size !== data.length) {
    throw new Error('Lista de funcionários inválida')
  }
  return data
}

const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

export function filterUsers(users: readonly User[], term: string) {
  const query = normalize(term)
  const digits = /^[\d+().\s-]+$/.test(query) ? query.replace(/\D/g, '') : ''
  return users.filter(user => normalize(user.name).includes(query) ||
    normalize(user.job).includes(query) || (digits.length > 0 && user.phone.includes(digits)))
}
