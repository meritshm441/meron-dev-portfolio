import { onBeforeUnmount, watchEffect } from 'vue'
import { profile } from '@/content/profile'
import { certifications } from '@/content/certifications'

/* ---------------------------------------------------------------------------
 * Head management without a dependency. index.html carries the defaults so a
 * crawler that does not execute JS still gets complete tags; this composable
 * updates them per route for the ones that do.
 * ------------------------------------------------------------------------- */

export interface SeoInput {
  title: string
  description: string
  /** Path only, e.g. `/work/ccw-digital-twin`. Joined to the canonical origin. */
  path: string
  type?: 'website' | 'article' | 'profile'
  /** Structured data for this route. Injected and removed with the route. */
  jsonLd?: Record<string, unknown>
  /** Keep this route out of search results (404s). */
  noindex?: boolean
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const JSON_LD_ID = 'route-json-ld'

export function useSeo(input: () => SeoInput): void {
  watchEffect(() => {
    const { title, description, path, type = 'website', jsonLd, noindex = false } = input()
    const url = `${profile.siteUrl}${path}`
    const image = `${profile.siteUrl}/og.png`
    const imageAlt = `${profile.name} — ${profile.role}`

    document.title = title

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:type"]', 'property', 'og:type', type)
    setMeta('meta[property="og:image"]', 'property', 'og:image', image)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', imageAlt)
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', url)

    document.getElementById(JSON_LD_ID)?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = JSON_LD_ID
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
  })

  onBeforeUnmount(() => document.getElementById(JSON_LD_ID)?.remove())
}

/** Person schema — the site-level identity claim. */
export function personJsonLd(): Record<string, unknown> {
  const sameAs = [
    profile.githubUsername ? `https://github.com/${profile.githubUsername}` : null,
    profile.linkedinUrl || null,
  ].filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    image: `${profile.siteUrl}/og.png`,
    worksFor: { '@type': 'Organization', name: profile.company },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'HiLCoE School of Computer Science and Technology',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    knowsAbout: [
      'Frontend architecture',
      'Design systems',
      'Geospatial web applications',
      'Vue.js',
      'React',
      'Next.js',
      'Nuxt',
      'TypeScript',
      'Mapbox GL',
      'D3',
      '.NET',
      'Spring Boot',
      'Django REST Framework',
      'Node.js',
      'PostgreSQL',
      'Microsoft Azure',
    ],
    hasCredential: certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: cert.name,
      recognizedBy: { '@type': 'Organization', name: 'Microsoft' },
      ...(cert.credentialUrl ? { url: cert.credentialUrl } : {}),
    })),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

/** CreativeWork schema for an individual case study. */
export function caseStudyJsonLd(input: {
  name: string
  description: string
  path: string
  keywords: string[]
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: input.name,
    description: input.description,
    url: `${profile.siteUrl}${input.path}`,
    keywords: input.keywords.join(', '),
    author: { '@type': 'Person', name: profile.name, url: profile.siteUrl },
  }
}
