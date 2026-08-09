import type { Certification } from '@/types'

/* ---------------------------------------------------------------------------
 * Only the three you named are listed. The strip reports the true total (7)
 * and shows a "+N further" chip for the rest — honest, and it stays correct
 * whether or not you fill the remaining four in.
 *
 * NEEDS-INPUT: add the other four (name, short, level) and, if you want them
 * clickable, your Microsoft Learn credential URLs.
 * ------------------------------------------------------------------------- */

export const totalActiveCertifications = 7

export const certifications: Certification[] = [
  {
    name: 'Microsoft Certified: DevOps Engineer Expert',
    short: 'DevOps Engineer',
    level: 'Expert',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Solutions Architect Expert',
    short: 'Solutions Architect',
    level: 'Expert',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Data Engineer Associate',
    short: 'Data Engineer',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  // { name: '…', short: '…', level: 'Associate', issuer: 'Microsoft Azure' },
]

/** Framing sentence — keeps the strip from reading as badge collecting. */
export const certificationsNote =
  'Held current because the platform decisions I make on the frontend do not stop at the browser — auth boundaries, delivery pipelines and data contracts are where most frontend architecture actually gets decided.'
