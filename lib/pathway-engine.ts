/**
 * AVENUE — the rules engine.
 *
 * This is where "fit over speed" is enforced rather than claimed. Intake
 * answers do three things, and all three happen here:
 *   1. rank resources by FIT, not just proximity
 *   2. select and reorder the playbook steps
 *   3. decide whether this needs a warm handoff instead of a listing
 *
 * Deterministic and testable on purpose. No model call touches this file —
 * the model only rewords what this produces.
 */

import { RESOURCES, resourcesByIds, type Resource, type CategoryId } from './resources'
import { playbookFor, type Playbook, type PlaybookStep, type TriedId } from './playbooks'

export type Urgency = 'today' | 'week' | 'month' | 'planning'
export type Household = 'self' | 'two' | 'family' | 'large'

export interface Intake {
  category: CategoryId | null
  urgency: Urgency | null
  household: Household | null
  zip: string
  tried: TriedId[]
  /** Preferred language, if the person told us. Boosts matching orgs. */
  language?: string
}

export const emptyIntake = (): Intake => ({
  category: null,
  urgency: null,
  household: null,
  zip: '',
  tried: [],
})

export const daysSince = (iso: string): number =>
  Math.floor((Date.now() - new Date(`${iso}T00:00:00`).getTime()) / 86_400_000)

/** Why a resource surfaced. Shown on the card so ranking is legible. */
export type MatchReason =
  | 'sameDay'
  | 'servesYourZip'
  | 'takesFamilies'
  | 'noIdNeeded'
  | 'yourLanguage'
  | 'recentlyChecked'
  | null

export interface RankedResource {
  resource: Resource
  score: number
  reason: MatchReason
}

/**
 * Scoring. Weights are ordered by how much each factor actually changes
 * whether the person gets helped:
 *   category fit      — wrong category is useless regardless of distance
 *   same-day + urgent — a closed door tomorrow is not help today
 *   service area      — being in the catchment beats being physically near
 *   access barriers   — an ID requirement stops more people than distance
 */
export function scoreResource(resource: Resource, intake: Intake): RankedResource {
  let score = 0
  let reason: MatchReason = null

  // Category fit dominates.
  if (intake.category && resource.category === intake.category) score += 50
  else if (resource.category === 'general') score += 12
  else score -= 25

  // Urgency. Under 'today', a place that cannot see you today is close to
  // useless, so this outweighs geography.
  if (intake.urgency === 'today') {
    if (resource.sameDay) {
      score += 32
      reason = 'sameDay'
    } else {
      score -= 18
    }
  }

  // Service area beats raw proximity — a nearer org that does not serve your
  // ZIP will turn you away at the door.
  if (intake.zip && resource.zips.length > 0) {
    if (resource.zips.includes(intake.zip)) {
      score += 22
      reason = reason ?? 'servesYourZip'
    } else {
      score -= 14
    }
  } else if (resource.zips.length === 0) {
    score += 6 // countywide or statewide: always reachable
  }

  // Households with children.
  if (intake.household === 'family' && resource.servesFamilies) {
    score += 14
    reason = reason ?? 'takesFamilies'
  }

  // Access barriers. An ID requirement excludes more people than a long bus
  // ride does, so no-ID is weighted like a real advantage.
  if (resource.noId) {
    score += 10
    reason = reason ?? 'noIdNeeded'
  }
  if (/free|no cost|\$0/i.test(resource.cost)) score += 8

  // Language.
  if (intake.language && resource.languages.includes(intake.language)) {
    score += 20
    reason = 'yourLanguage'
  }

  // Freshness. Stale records get demoted rather than hidden, so the person
  // still sees them with a visible warning.
  const age = daysSince(resource.verifiedAt)
  if (age <= 30) {
    score += 10
    reason = reason ?? 'recentlyChecked'
  } else if (age > 90) {
    score -= 12
  }

  // Do not send someone back where they already went. Only penalise the
  // specific thing they named — "been to a food bank" does not tell us which.
  if (intake.tried.includes('called211') && resource.id === 'wa-211') score -= 45

  return { resource, score, reason }
}

export function rankResources(
  candidateIds: string[] | undefined,
  intake: Intake,
  limit = 2,
): RankedResource[] {
  const pool = candidateIds?.length ? resourcesByIds(candidateIds) : RESOURCES
  return pool
    .map((r) => scoreResource(r, intake))
    .sort((a, b) => b.score - a.score)
    .filter((r) => r.score > -10)
    .slice(0, limit)
}

export interface PathwayStep extends PlaybookStep {
  resources: RankedResource[]
}

export interface Pathway {
  playbook: Playbook
  steps: PathwayStep[]
  /** True when this should route to a person instead of a list. */
  warmHandoff: boolean
  handoffReason: string | null
}

/**
 * Warm handoff. Triggered by urgency, and also by compounding difficulty —
 * someone who has already tried three things and is still here does not need
 * a fourth list.
 */
function needsWarmHandoff(intake: Intake): { yes: boolean; reason: string | null } {
  if (intake.urgency === 'today') {
    return {
      yes: true,
      reason:
        'You said today. A navigator can call ahead and confirm someone is actually there before you travel.',
    }
  }
  if (intake.tried.length >= 3) {
    return {
      yes: true,
      reason:
        "You've already tried several places. That usually means the list isn't the problem — let's get you a person.",
    }
  }
  if (intake.category === 'housing' && intake.household === 'family') {
    return {
      yes: true,
      reason:
        'Housing cases with children move faster with a navigator who can escalate them.',
    }
  }
  return { yes: false, reason: null }
}

export function buildPathway(intake: Intake): Pathway {
  const playbook = playbookFor(intake.category ?? 'general')

  const selected = playbook.steps.filter((step) => {
    if (step.urgentOnly && intake.urgency !== 'today') return false
    if (step.familyOnly && intake.household !== 'family') return false
    if (step.skipIf && intake.tried.includes(step.skipIf)) return false
    return true
  })

  // Under 'today', urgent steps come first regardless of authored order.
  const ordered =
    intake.urgency === 'today'
      ? [...selected].sort(
          (a, b) => Number(Boolean(b.urgentOnly)) - Number(Boolean(a.urgentOnly)),
        )
      : selected

  const handoff = needsWarmHandoff(intake)

  return {
    playbook,
    steps: ordered.map((step) => ({
      ...step,
      // A step with no candidates attaches no resources. Without this guard
      // the ranker falls back to the whole directory, and advice-only steps
      // ("don't sign anything", "write it down") sprout irrelevant listings.
      resources: step.resourceIds?.length
        ? rankResources(step.resourceIds, intake)
        : [],
    })),
    warmHandoff: handoff.yes,
    handoffReason: handoff.reason,
  }
}

/**
 * Aggregate suppression. Below the floor we show nothing rather than a
 * number: one report is not a pattern, and an exact count can identify a
 * person. Above it, a band — never a count.
 */
export const MIN_AGGREGATE = 15

export function aggregateBand(n: number): string | null {
  if (n < MIN_AGGREGATE) return null
  if (n < 50) return 'Several neighbours nearby asked about this recently'
  if (n < 200) return 'Dozens of neighbours nearby asked about this recently'
  return 'One of the most-asked-about needs in your area'
}

/** Human-readable labels for the match reason chip. */
export const REASON_LABEL: Record<NonNullable<MatchReason>, string> = {
  sameDay: 'Open today',
  servesYourZip: 'Serves your ZIP',
  takesFamilies: 'Takes families',
  noIdNeeded: 'No ID needed',
  yourLanguage: 'Your language',
  recentlyChecked: 'Checked this month',
}
