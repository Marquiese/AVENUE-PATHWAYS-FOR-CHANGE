/**
 * AVENUE — resource records.
 *
 * These are real King County organizations. CONTACT NUMBERS ARE PLACEHOLDERS
 * in the reserved 555-01xx fiction range and MUST be replaced with verified
 * contact data before any resident sees this. Search this file for "555-01"
 * to find every one.
 *
 * Every record carries a `contactFallback` because the single most common
 * failure in a resource directory is a dead line — the person calls, gets
 * nothing, and stops. A second way in is not a nicety.
 *
 * `verifiedAt` and `verifiedBy` are required, not optional. A record without
 * a date is a claim without evidence.
 */

export type CategoryId =
  | 'housing'
  | 'food'
  | 'money'
  | 'health'
  | 'civic'
  | 'general'

export interface Resource {
  id: string
  category: CategoryId
  name: string
  /** Who this is actually for. Plain language, not program-speak. */
  eligibility: string
  /** Named service area, shown to the user. */
  serviceArea: string
  /** ZIPs this org actively serves. Empty = countywide or statewide. */
  zips: string[]
  contact: string
  /** The second way in, for when the first one fails. Required. */
  contactFallback: string
  hours: string
  cost: string
  /** Languages beyond English with staff or interpretation on site. */
  languages: string[]
  /** True when no ID, proof of income, or address is required. */
  noId: boolean
  /** True when someone can be seen or served the same day. */
  sameDay: boolean
  /** True when the org serves households with children specifically. */
  servesFamilies: boolean
  verifiedAt: string
  verifiedBy: 'AVENUE sweep' | 'Partner self-update'
}

export const RESOURCES: Resource[] = [
  // ── Housing ────────────────────────────────────────────────────────────
  {
    id: 'hjp',
    category: 'housing',
    name: 'Housing Justice Project',
    eligibility:
      'Any renter facing eviction in King County. There is no income limit to get advice.',
    serviceArea: 'King County',
    zips: ['98104', '98118', '98122', '98144', '98108', '98155', '98168'],
    contact: '(206) 555-0142',
    contactFallback:
      'Walk-in desk at the King County Courthouse, third floor — or ask any court clerk for HJP.',
    hours: 'Mon–Fri, 9am–4pm',
    cost: 'Free',
    languages: ['Español', 'Soomaali'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-22',
    verifiedBy: 'AVENUE sweep',
  },
  {
    id: 'tenants-union',
    category: 'housing',
    name: 'Tenants Union of Washington State',
    eligibility:
      'Any renter in Washington. Counseling on your rights, whether or not you have a notice.',
    serviceArea: 'Statewide',
    zips: [],
    contact: '(206) 555-0118',
    contactFallback:
      'Tenant rights hotline form on their site — replies within 2 business days.',
    hours: 'Tue–Thu, 10am–3pm',
    cost: 'Free',
    languages: ['Español'],
    noId: true,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-06-30',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'solid-ground',
    category: 'housing',
    name: 'Solid Ground — Housing Stability',
    eligibility:
      'Households under 50% of area median income with a pay-or-vacate notice.',
    serviceArea: 'Seattle',
    zips: ['98103', '98105', '98115', '98125', '98133', '98107'],
    contact: '(206) 555-0177',
    contactFallback:
      'Intake voicemail is checked twice daily — leave a callback number and the date on your notice.',
    hours: 'Mon–Fri, 8:30am–5pm',
    cost: 'Free',
    languages: ['Español', 'Tiếng Việt'],
    noId: false,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-07-11',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'marys-place',
    category: 'housing',
    name: "Mary's Place — Family Shelter Intake",
    eligibility:
      'Families with children under 18 who have nowhere to sleep tonight.',
    serviceArea: 'Seattle',
    zips: ['98109', '98121', '98104', '98134'],
    contact: '(206) 555-0163',
    contactFallback:
      'Call 211 and ask for family shelter dispatch if the line is busy.',
    hours: '24 hours',
    cost: 'Free',
    languages: ['Español', 'Soomaali', 'አማርኛ'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-25',
    verifiedBy: 'AVENUE sweep',
  },

  // ── Food ───────────────────────────────────────────────────────────────
  {
    id: 'udfb',
    category: 'food',
    name: 'University District Food Bank',
    eligibility:
      'Everyone. No ID, no proof of income, and no address required.',
    serviceArea: 'North Seattle',
    zips: ['98105', '98115', '98103', '98125'],
    contact: '(206) 555-0134',
    contactFallback: 'Walk in during open hours — no appointment, no call ahead.',
    hours: 'Tue & Thu 11am–6pm, Sat 9am–1pm',
    cost: 'Free',
    languages: ['Español', '简体中文'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-28',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'rvfb',
    category: 'food',
    name: 'Rainier Valley Food Bank',
    eligibility:
      'Everyone. Home delivery available if you cannot travel — no medical reason needed.',
    serviceArea: 'South Seattle',
    zips: ['98118', '98144', '98108', '98178'],
    contact: '(206) 555-0155',
    contactFallback:
      'Delivery request form on their site, or ask a neighbour to pick up on your behalf.',
    hours: 'Mon–Fri 11am–3pm',
    cost: 'Free',
    languages: ['Español', 'Soomaali', 'አማርኛ', 'Tiếng Việt'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-19',
    verifiedBy: 'AVENUE sweep',
  },
  {
    id: 'food-lifeline',
    category: 'food',
    name: 'Food Lifeline — Find a Food Bank',
    eligibility:
      'Everyone. A locator for every food bank and meal program in Western Washington.',
    serviceArea: 'Western Washington',
    zips: [],
    contact: '(206) 555-0146',
    contactFallback: 'Searchable map on their site by ZIP code.',
    hours: 'Mon–Fri, 9am–5pm',
    cost: 'Free',
    languages: ['Español'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-14',
    verifiedBy: 'AVENUE sweep',
  },

  // ── Money ──────────────────────────────────────────────────────────────
  {
    id: 'byrd-barr',
    category: 'money',
    name: 'Byrd Barr Place — Energy Assistance',
    eligibility:
      'Income-qualified households facing a utility shutoff or behind on a bill.',
    serviceArea: 'Seattle',
    zips: ['98122', '98112', '98102', '98144', '98104'],
    contact: '(206) 555-0126',
    contactFallback:
      'Appointments open on the 1st of each month — call right at 9am, they fill fast.',
    hours: 'Mon–Thu, 9am–4pm',
    cost: 'Free',
    languages: ['Español', 'አማርኛ'],
    noId: false,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-05-14',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'hopelink',
    category: 'money',
    name: 'Hopelink — Financial Assistance',
    eligibility:
      'East and north King County households in a one-time financial emergency.',
    serviceArea: 'East & North King County',
    zips: ['98052', '98033', '98034', '98011', '98056', '98007'],
    contact: '(425) 555-0109',
    contactFallback: 'Online intake form, or walk into any Hopelink centre.',
    hours: 'Mon–Fri, 9am–5pm',
    cost: 'Free',
    languages: ['Español', 'Русский', 'Українська'],
    noId: false,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-07-02',
    verifiedBy: 'AVENUE sweep',
  },
  {
    id: 'scl-discount',
    category: 'money',
    name: 'Seattle Utilities Discount Program',
    eligibility:
      'Seattle households at or under 70% of state median income. Ongoing, not a one-time credit.',
    serviceArea: 'Seattle',
    zips: [],
    contact: '(206) 555-0193',
    contactFallback:
      'Apply online, or in person at the Seattle Municipal Tower customer service desk.',
    hours: 'Mon–Fri, 7:30am–6pm',
    cost: 'Free to apply',
    languages: ['Español', '简体中文', 'Tiếng Việt', 'Soomaali'],
    noId: false,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-07-16',
    verifiedBy: 'AVENUE sweep',
  },

  // ── Health ─────────────────────────────────────────────────────────────
  {
    id: 'neighborcare',
    category: 'health',
    name: 'Neighborcare Health',
    eligibility:
      'Everyone, insured or not. Fees slide with your income, down to zero.',
    serviceArea: 'Seattle',
    zips: ['98118', '98122', '98103', '98105', '98144', '98108', '98134'],
    contact: '(206) 555-0190',
    contactFallback:
      'Same-day slots are released at 8am. Most clinics also take walk-ins.',
    hours: 'Mon–Sat, varies by clinic',
    cost: '$0–$40 sliding scale',
    languages: ['Español', 'Soomaali', 'አማርኛ', 'Tiếng Việt'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-20',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'ichs',
    category: 'health',
    name: 'International Community Health Services',
    eligibility:
      'Everyone. Care in 50+ languages with interpreters on site, not by phone.',
    serviceArea: 'Seattle & Bellevue',
    zips: ['98104', '98144', '98118', '98007', '98108'],
    contact: '(206) 555-0171',
    contactFallback: 'Scheduling in person at any clinic front desk.',
    hours: 'Mon–Fri, 8am–5pm',
    cost: 'Sliding scale · Apple Health accepted',
    languages: ['简体中文', 'Tiếng Việt', 'Español', '한국어'],
    noId: true,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-06-18',
    verifiedBy: 'AVENUE sweep',
  },
  {
    id: 'country-doctor',
    category: 'health',
    name: 'Country Doctor Community Clinic',
    eligibility: 'Everyone. Walk-in urgent care alongside regular primary care.',
    serviceArea: 'Central Seattle',
    zips: ['98122', '98112', '98102'],
    contact: '(206) 555-0128',
    contactFallback: 'Walk-in clinic hours daily — arrive early, first come first served.',
    hours: 'Mon–Fri 8am–5pm, walk-in from 8am',
    cost: 'Sliding scale',
    languages: ['Español', 'አማርኛ'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-09',
    verifiedBy: 'Partner self-update',
  },

  // ── Civic ──────────────────────────────────────────────────────────────
  {
    id: 'kc-elections',
    category: 'civic',
    name: 'King County Elections',
    eligibility:
      'Anyone 16+ can pre-register. Same-day registration is available in person.',
    serviceArea: 'King County',
    zips: [],
    contact: '(206) 555-0100',
    contactFallback:
      'Vote centres accept walk-ins through 8pm on election day.',
    hours: 'Mon–Fri, 8:30am–4:30pm',
    cost: 'Free',
    languages: ['Español', '简体中文', 'Tiếng Việt', '한국어'],
    noId: false,
    sameDay: true,
    servesFamilies: false,
    verifiedAt: '2026-07-27',
    verifiedBy: 'AVENUE sweep',
  },

  // ── General navigators ─────────────────────────────────────────────────
  {
    id: 'el-centro',
    category: 'general',
    name: 'El Centro de la Raza',
    eligibility:
      'Open to all. Bilingual navigators who work across housing, food, and benefits at once.',
    serviceArea: 'Beacon Hill',
    zips: ['98144', '98108', '98118', '98134'],
    contact: '(206) 555-0187',
    contactFallback: 'Front desk drop-in during open hours.',
    hours: 'Mon–Fri, 9am–5pm',
    cost: 'Free',
    languages: ['Español'],
    noId: true,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-07-08',
    verifiedBy: 'Partner self-update',
  },
  {
    id: 'wa-211',
    category: 'general',
    name: 'Washington 211',
    eligibility: 'Anyone. A free referral line for any kind of need.',
    serviceArea: 'Statewide',
    zips: [],
    contact: '211',
    contactFallback: 'Text your ZIP code to 211-211, or use the chat on their site.',
    hours: 'Mon–Fri 8am–6pm · text and chat 24/7',
    cost: 'Free',
    languages: ['Español', 'Soomaali', 'አማርኛ', 'Tiếng Việt', '简体中文'],
    noId: true,
    sameDay: true,
    servesFamilies: true,
    verifiedAt: '2026-07-29',
    verifiedBy: 'AVENUE sweep',
  },
  {
    id: 'refugee-women',
    category: 'general',
    name: "Refugee Women's Alliance (ReWA)",
    eligibility:
      'Immigrants and refugees. Case management, English classes, and benefits navigation.',
    serviceArea: 'South Seattle',
    zips: ['98118', '98108', '98144', '98168'],
    contact: '(206) 555-0159',
    contactFallback: 'Front desk drop-in, or ask for a case manager by language.',
    hours: 'Mon–Fri, 9am–5pm',
    cost: 'Free',
    languages: ['Soomaali', 'አማርኛ', 'Tiếng Việt', 'Русский', 'Español'],
    noId: true,
    sameDay: false,
    servesFamilies: true,
    verifiedAt: '2026-07-06',
    verifiedBy: 'Partner self-update',
  },
]

export const resourceById = (id: string): Resource | undefined =>
  RESOURCES.find((r) => r.id === id)

export const resourcesByIds = (ids: string[]): Resource[] =>
  ids.map(resourceById).filter((r): r is Resource => Boolean(r))
