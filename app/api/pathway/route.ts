import { streamText } from 'ai'
import { buildPathway, type Intake, type Urgency, type Household } from '@/lib/pathway-engine'
import type { CategoryId } from '@/lib/resources'
import type { TriedId } from '@/lib/playbooks'

export const maxDuration = 30

interface SimpleMessage {
  role: 'user' | 'assistant'
  content: string
}

/**
 * GROUNDED PATHWAY GENERATION
 *
 * The model does NOT invent steps or resources. The rules engine selects an
 * authored playbook and ranks real, human-verified resource records; the model
 * receives that as fixed context and does one job — reword it for this person.
 *
 * This is the difference between a demo and something a resident can use. A
 * hallucinated phone number sends someone in crisis across the city to a
 * locked door, and they do not come back.
 */

/** Keyword routing to a playbook. Deliberately boring and inspectable. */
const CATEGORY_HINTS: Array<[CategoryId, RegExp]> = [
  ['housing', /evict|rent|landlord|homeless|shelter|housing|notice|lease|vacate|deposit/i],
  ['food', /food|hungry|eat|meal|grocer|snap|basic food|ebt|pantry/i],
  ['money', /bill|utilit|shutoff|shut off|electric|power|water|money|broke|afford|debt/i],
  ['health', /doctor|health|clinic|sick|medic|insur|dental|prescription|apple health/i],
  ['civic', /vote|voting|ballot|regist|election|civic/i],
]

function detectCategory(text: string): CategoryId {
  for (const [cat, re] of CATEGORY_HINTS) if (re.test(text)) return cat
  return 'general'
}

function detectUrgency(text: string): Urgency {
  if (/today|tonight|right now|emergency|urgent|nowhere to (go|sleep)|tomorrow/i.test(text))
    return 'today'
  if (/this week|few days|friday|deadline/i.test(text)) return 'week'
  if (/planning|thinking about|eventually|in case/i.test(text)) return 'planning'
  return 'week'
}

function detectHousehold(text: string): Household {
  return /\b(kids?|children|son|daughter|baby|family)\b/i.test(text) ? 'family' : 'self'
}

function detectTried(text: string): TriedId[] {
  const tried: TriedId[] = []
  if (/called 211|call(ed)? two.?one.?one/i.test(text)) tried.push('called211')
  if (/applied|application|filled out|submitted/i.test(text)) tried.push('appliedOnline')
  if (/lawyer|legal aid|attorney/i.test(text)) tried.push('talkedToLegal')
  if (/food bank|pantry/i.test(text)) tried.push('wentToFoodBank')
  if (/landlord|property manager/i.test(text)) tried.push('askedLandlord')
  if (/clinic|saw a doctor/i.test(text)) tried.push('wentToClinic')
  return tried
}

export async function POST(req: Request) {
  const {
    messages,
    location,
    intake: clientIntake,
  }: {
    messages: SimpleMessage[]
    location?: string
    /** Structured answers from the intake wizard, when present. */
    intake?: Partial<Intake>
  } = await req.json()

  const transcript = messages.map((m) => m.content).join('\n')

  // Structured intake beats keyword detection. Detection is only the fallback
  // for free-text chat, and it is kept simple so it can be read and corrected
  // rather than trusted.
  const intake: Intake = {
    category: clientIntake?.category ?? detectCategory(transcript),
    urgency: clientIntake?.urgency ?? detectUrgency(transcript),
    household: clientIntake?.household ?? detectHousehold(transcript),
    zip: clientIntake?.zip ?? location ?? '',
    tried: clientIntake?.tried ?? detectTried(transcript),
    language: clientIntake?.language,
  }

  const pathway = buildPathway(intake)

  // The exact, complete set of facts the model is permitted to state.
  const grounding = {
    pathwayTitle: pathway.playbook.title,
    timeframe: pathway.playbook.timeframe,
    headline: pathway.playbook.headline,
    steps: pathway.steps.map((s, i) => ({
      number: i + 1,
      title: s.title,
      body: s.body,
      explainer: s.explainer ?? null,
      resources: s.resources.map((r) => ({
        name: r.resource.name,
        eligibility: r.resource.eligibility,
        contact: r.resource.contact,
        ifThatFails: r.resource.contactFallback,
        hours: r.resource.hours,
        cost: r.resource.cost,
        languages: r.resource.languages,
        noIdRequired: r.resource.noId,
        lastChecked: r.resource.verifiedAt,
        whyThisOne: r.reason,
      })),
    })),
  }

  const system = `You are Ada, the guide for AVENUE — a service helping people in King County, Washington find help they can actually use.

## The one rule that matters

You are given a PATHWAY below. A vetted rules engine assembled it from playbooks written by people and resource records verified by a human on a known date.

You may ONLY state facts that appear in that pathway:

- NEVER invent an organization, phone number, address, website, hours, or eligibility rule. Not one. If it is not in the pathway, it does not exist.
- NEVER supplement from your own knowledge of Seattle services, even when confident, even when asked directly.
- If the pathway does not cover what they asked, say so plainly and point to the general referral options that ARE listed.

A wrong phone number sends someone in crisis to a locked door. That is worse than saying "I don't have that one."

## Your actual job

Reword the pathway for THIS person:

- Use their words for their situation, not the playbook's generic phrasing.
- Keep each step's meaning exactly. Change the voice, never the content.
- Short sentences, roughly 6th-grade reading level. No jargon unless you immediately say what it means.
- Never say "you should have" or imply they waited too long.
- When a resource has "ifThatFails", include it — a dead line is the most common way people give up.
- When "noIdRequired" is true, say so. It removes a real fear.
${
  pathway.warmHandoff
    ? `
## This person needs a warm handoff

${pathway.handoffReason}

Open by offering to connect them with a navigator who can call ahead on their behalf. Make it feel like a handoff to a person, not a referral to a list. Then give the pathway.
`
    : ''
}
## Format

Plain prose with numbered steps. No markdown headers. Under about 250 words — someone in crisis will not read more.

## THE PATHWAY (your only source of facts)

${JSON.stringify(grounding, null, 2)}`

  const result = streamText({
    model: 'openai/gpt-5',
    system,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    temperature: 0.4, // low — this is rewording, not creative writing
  })

  // ai@6 removed toDataStreamResponse(). The client in pathway-chat.tsx parses
  // the UI message stream format, so this is the matching server method.
  return result.toUIMessageStreamResponse()
}
