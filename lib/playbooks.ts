/**
 * AVENUE — authored playbooks.
 *
 * THIS IS THE BACKBONE. Every step here is written and vetted by a person.
 * The model layer never generates steps — it selects from these, reorders
 * them against the intake, and rewords them for the person's situation.
 *
 * Why: a hallucinated resource in a crisis moment is worse than no resource.
 * Someone takes two buses to a door that doesn't exist and stops trusting the
 * whole system. Authored steps are what make this defensible to funders and
 * safe for users.
 *
 * Step flags:
 *   `skipIf`      — drop this step when the person already did it
 *   `urgentOnly`  — only when urgency is 'today'
 *   `familyOnly`  — only for households with children
 *   `resourceIds` — candidates for this step; the ranker picks and orders
 *   `explainer`   — in-context "what does this mean?" disclosure
 */

import type { CategoryId } from './resources'

export type TriedId =
  | 'called211'
  | 'appliedOnline'
  | 'talkedToLegal'
  | 'wentToFoodBank'
  | 'askedLandlord'
  | 'wentToClinic'

export interface PlaybookStep {
  title: string
  body: string
  explainer?: string
  skipIf?: TriedId
  urgentOnly?: boolean
  familyOnly?: boolean
  resourceIds?: string[]
}

export interface Playbook {
  id: CategoryId
  title: string
  /** Honest expectation-setting. Shown under the pathway title. */
  timeframe: string
  /** The one thing that matters most, surfaced before the steps. */
  headline: string
  steps: PlaybookStep[]
}

export const PLAYBOOKS: Record<CategoryId, Playbook> = {
  housing: {
    id: 'housing',
    title: 'Keeping your housing',
    timeframe: 'Most people finish the first three steps within 48 hours.',
    headline:
      'A notice is not an eviction. You have more time and more rights than the paper suggests.',
    steps: [
      {
        title: 'Somewhere to sleep tonight',
        body: 'If you have nowhere to go tonight, this comes before any paperwork. Shelter intake is separate from your case and does not affect it.',
        urgentOnly: true,
        resourceIds: ['marys-place', 'wa-211'],
      },
      {
        title: 'Find the date on your notice',
        body: 'Washington gives you 14 days to pay or leave after a pay-or-vacate notice. Count from the day you received it, not the day it was written. That date drives everything else.',
        explainer:
          'A pay-or-vacate notice is not an eviction. An eviction requires a court case, a judge, and a sheriff. You have not lost your home because you received a piece of paper.',
      },
      {
        title: 'Do not move out, and do not sign anything',
        body: 'Leaving voluntarily gives up protections you currently have. A landlord may offer cash to sign a move-out agreement. Get advice before you sign — the offer will usually still be there afterward.',
      },
      {
        title: 'Talk to a free tenant lawyer',
        body: 'Washington gives renters facing eviction the right to a free attorney. You do not have to qualify by income to get advice, and calling does not commit you to anything.',
        skipIf: 'talkedToLegal',
        resourceIds: ['hjp', 'tenants-union'],
      },
      {
        title: 'Apply for rental assistance',
        body: 'These programs pay back rent directly to your landlord. Apply while the legal process is still running — the two tracks are separate and do not wait for each other.',
        skipIf: 'appliedOnline',
        resourceIds: ['solid-ground', 'byrd-barr'],
      },
      {
        title: 'Write down every conversation',
        body: 'Date, time, who you spoke to, what they said. A note on your phone is enough. This is the single most useful thing you can do, and it is what wins cases.',
      },
    ],
  },

  food: {
    id: 'food',
    title: 'Food this week',
    timeframe: 'You can have food today. The benefits piece takes about 30 days.',
    headline:
      'Food banks in King County do not ask for ID, income, or an address. You can go today.',
    steps: [
      {
        title: 'Get food today',
        body: 'You do not need to qualify, prove anything, or call ahead. You can go today, and you can go back as often as you need.',
        skipIf: 'wentToFoodBank',
        resourceIds: ['udfb', 'rvfb', 'food-lifeline'],
      },
      {
        title: 'Apply for Basic Food',
        body: "Washington's SNAP program. The application takes about 20 minutes online. Benefits load onto a card you use at any grocery store, like a debit card.",
        skipIf: 'appliedOnline',
        explainer:
          'Immigration status: applying for Basic Food for your children does not count against you or them under public charge rules. A bilingual navigator can confirm your specific situation before you file anything.',
        resourceIds: ['el-centro', 'refugee-women'],
      },
      {
        title: 'If you cannot travel, ask for delivery',
        body: 'Several King County food banks deliver. You do not need a medical reason — no car and no bus fare are reasons.',
        resourceIds: ['rvfb'],
      },
      {
        title: 'If you have kids, add school meals and WIC',
        body: 'School meals continue through summer at many sites, and WIC covers pregnancy through age five. Both stack on top of Basic Food.',
        familyOnly: true,
        resourceIds: ['wa-211'],
      },
    ],
  },

  money: {
    id: 'money',
    title: 'Getting through a money emergency',
    timeframe: 'A shutoff can usually be stopped the same day you call.',
    headline:
      'Call before the shutoff date, not after. Reconnecting costs far more than a payment plan.',
    steps: [
      {
        title: 'Call the utility before the date on the notice',
        body: 'Utilities must offer you a payment plan if you ask for one. Ask by name: "I want to set up a payment arrangement." Doing this before the shutoff date is much cheaper than reconnecting after.',
        skipIf: 'askedLandlord',
      },
      {
        title: 'Apply for energy assistance',
        body: 'Income-qualified households can get a one-time credit applied straight to the account. It does not have to be repaid.',
        skipIf: 'appliedOnline',
        resourceIds: ['byrd-barr', 'hopelink'],
      },
      {
        title: 'Ask about the low-income rate',
        body: 'Seattle City Light and Seattle Public Utilities both discount bills by roughly 60% for qualifying households. This is ongoing, not a one-time credit — and most people who qualify never apply.',
        resourceIds: ['scl-discount'],
      },
      {
        title: 'Check what else you qualify for',
        body: 'People who qualify for one program usually qualify for three. A navigator can check all of them in one sitting instead of you applying one at a time.',
        skipIf: 'called211',
        resourceIds: ['el-centro', 'wa-211'],
      },
    ],
  },

  health: {
    id: 'health',
    title: 'Getting care',
    timeframe: 'You can be seen this week without insurance.',
    headline:
      'Community health centres see you without insurance and charge on a sliding scale down to zero.',
    steps: [
      {
        title: 'First: is this an emergency?',
        body: 'Chest pain, trouble breathing, heavy bleeding, or thoughts of harming yourself — go to an emergency room now. Emergency rooms cannot turn you away for inability to pay, and they cannot ask about immigration status.',
      },
      {
        title: 'Book at a community health centre',
        body: 'These clinics see you without insurance and charge based on income. Ask for the sliding scale by name when you call — it is not always offered.',
        skipIf: 'wentToClinic',
        resourceIds: ['neighborcare', 'ichs', 'country-doctor'],
      },
      {
        title: 'Apply for Apple Health',
        body: "Washington's Medicaid has no open enrollment window — you can apply any day of the year. Coverage can be backdated up to three months, so a visit you already had may still be covered.",
        skipIf: 'appliedOnline',
        explainer:
          'Apple Health for Kids covers children regardless of immigration status. Applying for your child does not create a record about you.',
      },
      {
        title: 'Ask about the prescription before you fill it',
        body: 'Ask the clinic whether there is a generic or a patient assistance program before you go to the pharmacy. Asking at the counter is too late — that is where people abandon prescriptions.',
      },
    ],
  },

  civic: {
    id: 'civic',
    title: 'Getting registered and voting',
    timeframe: 'Registering takes about ten minutes.',
    headline:
      'Washington allows same-day registration in person. Missing a deadline does not mean missing the election.',
    steps: [
      {
        title: 'Check whether you are already registered',
        body: 'Many people are registered and do not know it. Check first — it takes a minute and saves filling out a form you do not need.',
        resourceIds: ['kc-elections'],
      },
      {
        title: 'Register, including on election day',
        body: 'Washington allows same-day registration in person through 8pm on election day. If you missed an online deadline, you did not miss the election.',
        resourceIds: ['kc-elections'],
      },
      {
        title: 'Your ballot arrives in the mail',
        body: 'Washington votes entirely by mail. No polling place, no line, no taking time off work.',
        explainer:
          'No stamp needed. Postage is prepaid on every Washington ballot return envelope.',
      },
      {
        title: 'Return it to a drop box',
        body: 'Drop boxes are open until 8pm on election day and do not depend on mail timing. This is the most reliable way to return a ballot close to the deadline.',
        resourceIds: ['kc-elections'],
      },
    ],
  },

  general: {
    id: 'general',
    title: 'Finding the right door',
    timeframe: 'A navigator can usually point you somewhere within a day.',
    headline:
      'When the category is not obvious, a person is faster than any search box.',
    steps: [
      {
        title: 'Start with a human, not a form',
        body: 'Referral specialists do this all day and know which programs are actually taking people right now — which no directory can tell you.',
        skipIf: 'called211',
        resourceIds: ['wa-211', 'el-centro'],
      },
      {
        title: 'Say the plain version out loud',
        body: 'You do not need the program\'s name. "My hours got cut and rent is due Friday" is enough to route you correctly.',
      },
      {
        title: 'Ask what else you qualify for',
        body: 'Ask this at every door you walk through. It is the highest-value sentence in this entire system, and almost nobody asks it.',
        resourceIds: ['el-centro', 'refugee-women'],
      },
    ],
  },
}

export const playbookFor = (category: CategoryId): Playbook =>
  PLAYBOOKS[category] ?? PLAYBOOKS.general
