// Civil dates: never convert to the browser's local time zone.
export const formatDate = (date: string): string => {
  const parsed = new Date(date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== date) return 'Data inválida'
  return date.split('-').reverse().join('/')
}
