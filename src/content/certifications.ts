import type { Certification } from '@/types'

/* ---------------------------------------------------------------------------
 * Active certifications — exactly the five confirmed as active (Dec 2026),
 * in the same order and wording as LinkedIn should show them.
 *
 * Azure Data Engineer Associate has lapsed (confirmed Dec 2026), so it is not
 * listed. CVs that say "Microsoft Azure (6)" predate that and should be
 * updated to 5. Raise `totalActiveCertifications` only alongside a named
 * entry — the "+N further" chip covers any gap honestly.
 * ------------------------------------------------------------------------- */

export const totalActiveCertifications = 5

export const certifications: Certification[] = [
  {
    name: 'Microsoft Certified: Azure Solutions Architect Expert',
    short: 'Solutions Architect',
    level: 'Expert',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: DevOps Engineer Expert',
    short: 'DevOps Engineer',
    level: 'Expert',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Security Engineer Associate',
    short: 'Security Engineer',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Developer Associate',
    short: 'Developer',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Administrator Associate',
    short: 'Administrator',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  // NEEDS-INPUT: add credentialUrl (Microsoft Learn) to any of the above to
  // make that chip a verifiable link.
]

/** Framing sentence — keeps the strip from reading as badge collecting. */
export const certificationsNote =
  'Earned during a full-time Azure engineering track, and the reason the CCW authorization layer was mine to design: identity, security groups and CI/CD are where most "frontend" architecture actually gets decided.'
