import { useState, useEffect } from 'react'
import styles from './App.module.css'
import UserTable from './components/UserTable'
import SearchInput from './components/SearchInput'
import { Header } from './components/Header'
import type { User } from './types/User'
import { filterUsers, parseUsers } from './utils/users'

type Directory = { status: 'loading' | 'error' } | { status: 'ready'; users: User[] }

export default function App() {
  const [directory, setDirectory] = useState<Directory>({ status: 'loading' })
  const [searchTerm, setSearchTerm] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    async function fetchData() {
      try {
        const response = await fetch('/employees.json', { signal: controller.signal })
        if (!response.ok) throw new Error('Falha na resposta')
        const users = parseUsers(await response.json())
        if (!controller.signal.aborted) setDirectory({ status: 'ready', users })
      } catch {
        if (!controller.signal.aborted) setDirectory({ status: 'error' })
      }
    }
    void fetchData()
    return () => controller.abort()
  }, [attempt])

  const users = directory.status === 'ready' ? directory.users : []
  const results = filterUsers(users, searchTerm)
  function retry() {
    setDirectory({ status: 'loading' })
    setAttempt(value => value + 1)
  }
  return (
    <>
      <Header />
      <main className={styles.container}>
        <div className={styles.toolbar}>
          <h1>Funcionários</h1>
          {users.length > 0 && <SearchInput focusAfterRetry={attempt > 0} searchTerm={searchTerm} onSearch={setSearchTerm} />}
        </div>
        {directory.status === 'loading' && <p role="status">Carregando funcionários…</p>}
        {directory.status === 'error' && <div role="alert">
          <p>Não foi possível carregar os funcionários.</p>
          <button onClick={retry}>Tentar novamente</button>
        </div>}
        {directory.status === 'ready' && <>
          <p role="status" className={styles.status}>
            {!users.length ? 'Nenhum funcionário cadastrado.' : !results.length ?
              'Nenhum resultado. Altere ou limpe a pesquisa.' : `${results.length} de ${users.length} funcionários`}
          </p>
          {results.length > 0 && <UserTable users={results} />}
        </>}
        <footer>Desafio técnico Bemobile · Demonstração com dados fictícios</footer>
      </main>
    </>
  )
}
