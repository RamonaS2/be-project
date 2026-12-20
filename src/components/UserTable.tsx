import { useId, useState } from 'react'
import type { User } from '../types/User'
import { formatDate } from '../utils/formatDate'
import { formatPhoneNumber } from '../utils/formatPhone'
import styles from '../styles/UserTable.module.css'

function UserRow({ user }: { user: User }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  const fields = [user.job, formatDate(user.admission_date), formatPhoneNumber(user.phone)]
  return (
    <tr className={expanded ? styles.open : undefined}>
      <th scope="row">
        <div className={styles.identity}>
          <span aria-hidden="true" className={styles.avatar}>
            {user.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')}
          </span>
          {user.name}
          <button className={styles.toggle} aria-label={`Detalhes de ${user.name}`}
            aria-controls={fields.map((_, i) => `${id}-${i}`).join(' ')}
            aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
            {expanded ? '−' : '+'}
          </button>
        </div>
      </th>
      {fields.map((value, i) => <td key={labels[i]} id={`${id}-${i}`}>
        <span className={styles.label} aria-hidden="true">{labels[i]}</span>{value}
      </td>)}
    </tr>
  )
}

const labels = ['Cargo', 'Data de admissão', 'Telefone']

export default function UserTable({ users }: { users: readonly User[] }) {
  return (
    <table className={styles.table} aria-label="Funcionários">
      <thead><tr>
        <th scope="col">Nome</th>
        {labels.map(label => <th key={label} scope="col">{label}</th>)}
      </tr></thead>
      <tbody>{users.map(user => <UserRow key={user.id} user={user} />)}</tbody>
    </table>
  )
}
