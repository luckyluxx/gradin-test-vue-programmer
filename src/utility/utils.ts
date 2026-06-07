import dayjs from 'dayjs'

/**
 * has valuue checker either it nullable or non nullable
 * @param v any
 * @returns boolean
 */
export const hasValue = <T>(v: T): v is NonNullable<T> => {
  if (typeof v === 'boolean')
    return v

  if (typeof v === 'string' || typeof v === 'number')
    return String(v).trim().length > 0

  if (Array.isArray(v))
    return v.length > 0

  if (typeof v === 'object')
    return !!v && Object.keys(v).length > 0

  return false
}

/**
 * Format existing date as relative time
 * @param date
 * @returns string as formatted date
 */
export const smartDateLabel = (date: string | number | Date) => {
  const diff = dayjs().diff(dayjs(date), 'day')

  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff === -1) return 'Tommorow'

  return dayjs(date).format('MMM D, YYYY')
}
