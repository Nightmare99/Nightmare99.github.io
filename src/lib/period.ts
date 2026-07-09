// Utilities for parsing "MMM yyyy – MMM yyyy" / "Present" period strings
// used by the Experience trace-waterfall and Education build-log views.

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  january: 0, february: 1, march: 2, april: 3, june: 5, july: 6,
  august: 7, september: 8, october: 9, november: 10, december: 11,
}

function parseMonthYear(raw: string): Date | null {
  const cleaned = raw.trim()
  if (/present/i.test(cleaned)) return new Date()

  const match = cleaned.match(/([A-Za-z]+)\.?\s+(\d{4})/)
  if (!match) return null

  const month = MONTHS[match[1].toLowerCase()]
  const year = parseInt(match[2], 10)
  if (month === undefined || Number.isNaN(year)) return null

  return new Date(year, month, 1)
}

export interface ParsedPeriod {
  start: Date | null
  end: Date | null
  months: number
  isPresent: boolean
}

/**
 * Parse a period string like "Feb 2025 – Present" into start/end dates
 * and total duration in months. Falls back gracefully on unknown formats.
 */
export function parsePeriod(period: string): ParsedPeriod {
  const parts = period.split(/[–—-]/)
  const start = parts[0] ? parseMonthYear(parts[0]) : null
  const isPresent = /present/i.test(period)
  const end = parts[1] ? parseMonthYear(parts[1]) : start

  let months = 0
  if (start && end) {
    months = Math.max(
      1,
      (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
    )
  }

  return { start, end, months, isPresent }
}

/** Format a duration in months as "Xy Ym" / "Xm". */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12)
  const rem = months % 12
  if (years === 0) return `${rem}mo`
  if (rem === 0) return `${years}yr`
  return `${years}yr ${rem}mo`
}
