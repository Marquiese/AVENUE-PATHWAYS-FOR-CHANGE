/**
 * Organic — the bridge between semantic meaning and the two-hue palette.
 *
 * WHY THIS FILE EXISTS
 * The pre-redesign components assigned every category its own hue: housing
 * orange, food green, jobs blue, youth purple, financial green, civic red.
 * Six hues cannot coexist with the Organic discipline, which reserves
 * terracotta for "the one thing to do next" and sage for "verified / safe /
 * approved". A rainbow taxonomy spends the exact signal the system needs.
 *
 * THE RESOLUTION
 * Categories are differentiated by VALUE and alternating hue inside the
 * terracotta / sage / sand ramps, never by a new hue. Adjacent entries in a
 * ranked chart always differ in hue as well as value, so bars stay readable
 * without importing a seventh colour.
 *
 * Category colour is also redundant here — every category already ships a
 * Lucide icon and a text label. So colour carries no information alone, which
 * satisfies WCAG 1.4.1 (use of colour) by construction.
 *
 * STATUS is the opposite: it is load-bearing, so it gets the reserved hues
 * and a required non-colour cue (see StatusTone.cue).
 *
 * Every pair below is contrast-verified against its own background. Do not
 * add a hue. If a new category appears, extend the value sequence.
 */

export type CategoryId =
  | 'housing'
  | 'food'
  | 'jobs'
  | 'youth'
  | 'financial'
  | 'civic'
  | 'health'
  | 'education'
  | 'general'

export interface CategoryTone {
  /** Solid fill for chart bars and dots. Non-text, needs 3:1 against cream. */
  bar: string
  /** Tinted chip: wash background + ink text + border. Text needs 4.5:1. */
  chip: string
  /** Bare ink, for a label sitting directly on cream. Needs 4.5:1. */
  ink: string
}

/**
 * Bar sequence solved under two constraints, both verified:
 *   1. every step clears 3:1 on cream (WCAG 1.4.11, non-text)
 *   2. neighbours differ in hue AND by >=1.4 in value
 * Constraint 2 matters because terracotta and sage converge under
 * deuteranopia — hue alone is not a difference for every reader, so the
 * sequence carries a value step as well. Min separation achieved: 1.79:1.
 */
export const CATEGORY_TONE: Record<CategoryId, CategoryTone> = {
  housing: {
    bar: 'bg-terracotta-700',
    chip: 'bg-terracotta-100 text-terracotta-700 border-terracotta-300',
    ink: 'text-terracotta-700',
  },
  food: {
    bar: 'bg-sage-900',
    chip: 'bg-sage-100 text-sage-800 border-sage-300',
    ink: 'text-sage-800',
  },
  jobs: {
    bar: 'bg-terracotta-500',
    chip: 'bg-terracotta-200 text-terracotta-800 border-terracotta-400',
    ink: 'text-terracotta-800',
  },
  youth: {
    bar: 'bg-sage-700',
    chip: 'bg-sage-200 text-sage-900 border-sage-400',
    ink: 'text-sage-900',
  },
  financial: {
    bar: 'bg-sand-900',
    chip: 'bg-sand-200 text-sand-800 border-sand-400',
    ink: 'text-sand-800',
  },
  civic: {
    bar: 'bg-terracotta-600',
    chip: 'bg-terracotta-100 text-terracotta-800 border-terracotta-400',
    ink: 'text-terracotta-800',
  },
  health: {
    bar: 'bg-sage-800',
    chip: 'bg-sage-200 text-sage-800 border-sage-400',
    ink: 'text-sage-800',
  },
  education: {
    bar: 'bg-sand-600',
    chip: 'bg-sand-100 text-sand-800 border-sand-300',
    ink: 'text-sand-800',
  },
  general: {
    bar: 'bg-terracotta-900',
    chip: 'bg-sand-100 text-sand-700 border-sand-300',
    ink: 'text-sand-700',
  },
}

export const categoryTone = (id: string): CategoryTone =>
  CATEGORY_TONE[id as CategoryId] ?? CATEGORY_TONE.general

/**
 * Status IS load-bearing, so colour alone is not allowed to carry it.
 * `cue` is a required non-colour marker — render it alongside the label.
 * `dot` clears 3:1 on cream as a standalone indicator.
 */
export interface StatusTone {
  chip: string
  dot: string
  cue: string
  label: string
}

export const STATUS_TONE = {
  /** The one thing to do next. Max ONE terracotta-bordered card per screen. */
  needsYou: {
    chip: 'bg-terracotta-100 text-terracotta-700 border-terracotta-500',
    dot: 'bg-terracotta-700',
    cue: '!',
    label: 'Needs you today',
  },
  waiting: {
    chip: 'bg-sand-200 text-sand-800 border-sand-400',
    dot: 'bg-sand-600',
    cue: '…',
    label: 'Waiting on them',
  },
  approved: {
    chip: 'bg-sage-100 text-sage-800 border-sage-400',
    dot: 'bg-sage-700',
    cue: '✓',
    label: 'Approved',
  },
  /** Failure carries equal weight — it feeds re-verification and city data. */
  didntWork: {
    chip: 'bg-sand-100 text-sand-800 border-sand-600',
    dot: 'bg-sand-700',
    cue: '×',
    label: "Didn't work out",
  },
} as const satisfies Record<string, StatusTone>

export type StatusId = keyof typeof STATUS_TONE

/** Freshness of a resource record. Stale is a warning, not a category. */
export const freshnessTone = (verifiedAt: string | Date) => {
  const days = Math.floor(
    (Date.now() - new Date(verifiedAt).getTime()) / 86_400_000,
  )
  if (days > 90)
    return { days, stale: true, dot: 'bg-terracotta-700', label: 'Needs re-check' }
  return { days, stale: false, dot: 'bg-sage-700', label: `Checked ${days}d ago` }
}

/**
 * Aggregate suppression floor. Below this, show nothing rather than a number —
 * one report is not a pattern, and an exact count can identify a person.
 * Applies to the not-alone screen and the city map alike.
 */
export const MIN_AGGREGATE = 15

export const aggregateBand = (n: number) => {
  if (n < MIN_AGGREGATE) return null
  if (n < 50) return 'Several neighbours nearby'
  if (n < 200) return 'Dozens of neighbours nearby'
  return 'One of the most-asked-about needs here'
}
