import { useRef } from 'react'
import styles from '../styles/Searchinput.module.css'
import iconeBusca from '../assets/iconeBusca.svg'

interface SearchInputProps {
  focusAfterRetry: boolean
  searchTerm: string
  onSearch: (value: string) => void
}

export default function SearchInput({ searchTerm, onSearch, focusAfterRetry }: SearchInputProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className={styles.searchInput} role="search">
      <img src={iconeBusca} alt="" />
      <input autoFocus={focusAfterRetry} ref={input} type="search" aria-label="Pesquisar por nome, cargo ou telefone"
        placeholder="Nome, cargo ou telefone" value={searchTerm}
        onChange={event => onSearch(event.target.value)} />
      {searchTerm && <button onClick={() => { onSearch(''); input.current?.focus() }}>Limpar</button>}
    </div>
  )
}
