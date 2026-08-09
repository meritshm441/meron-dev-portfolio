import type { Certification } from '@/types'

/* ---------------------------------------------------------------------------
 * NOTE — your CV is internally inconsistent here and I have not papered over it:
 *   · the summary line says "7 Microsoft Azure certifications"
 *   · the trainee bullet says "earning 6 Microsoft certifications"
 *   · the certifications list itself names only 5
 *   · your brief to me named a 6th (Data Engineer Associate) not on that list
 *
 * Listed below are the 5 named on the CV plus the Data Engineer Associate you
 * mentioned = 6. `totalActiveCertifications` is set to 6 so the strip states
 * only what is backed by a name. Raise it to 7 and add the seventh once you
 * confirm which it is — the "+N further" chip handles the gap automatically.
 * ------------------------------------------------------------------------- */

export const totalActiveCertifications = 6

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
    name: 'Microsoft Certified: Azure Security Engineer Associate',
    short: 'Security Engineer',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  {
    name: 'Microsoft Certified: Azure Administrator Associate',
    short: 'Administrator',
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
    name: 'Microsoft Certified: Azure Data Engineer Associate',
    short: 'Data Engineer',
    level: 'Associate',
    issuer: 'Microsoft Azure',
  },
  // NEEDS-INPUT: add credentialUrl (Microsoft Learn) to any of the above to
  // make that chip a verifiable link.
]

/** Framing sentence — keeps the strip from reading as badge collecting. */
export const certificationsNote =
  'Earned during a full-time Azure engineering track, and the reason the CCW authorization layer was mine to design: identity, security groups and CI/CD are where most "frontend" architecture actually gets decided.'
