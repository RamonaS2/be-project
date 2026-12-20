import { it, expect } from 'vitest'
import records from '../public/employees.json'
import { parseUsers, filterUsers } from '../src/utils/users'

it('valida a amostra pública e mantém o DDD de demonstração', () => {
  const users = parseUsers(records)
  expect(users.length).toBeGreaterThan(0)
  expect(users.every(row => row.phone.startsWith('5500'))).toBe(true)
  expect(filterUsers(users, '  ')).toEqual(users)
  expect(filterUsers(users, 'xyz1')).toEqual([])
  expect(filterUsers(users, '...')).toEqual([])
})

it('rejeita identificadores duplicados', () => {
  expect(() => parseUsers([records[0], records[0]])).toThrow()
})
