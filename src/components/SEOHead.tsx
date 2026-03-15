import { useEffect } from 'react'

interface SEOHeadProps {
  title?: string
  description?: string
  canonicalPath?: string
  ogImage?: string
  ogType?: string
  noindex?: boolean
}

const SITE_NAME = 'TrvlWell'
const SITE_URL = 'https://trvlwell.com'
const DEFAULT_TITLE = 'TrvlWell — Travel Smarter. Live Better.'
const DEFAULT_DESCRIPTION =
  'The wellness platform built for modern travelers. Integrate TrvlWell with your existing platform or use it standalone to manage jet lag, nutrition, and wellness on the go.'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

/**
 * Lightweight SEO head manager — sets document.title and meta tags
 * without adding a dependency like react-helmet.
 */
export function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noindex = false,
}: SEOHeadProps) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE
  const canonicalUrl = canonicalPath ? `${SITE_URL}${canonicalPath}` : undefined

  useEffect(() => {
    document.title = fullTitle

    const setMeta = (property: string, content: string, isName = false) => {
      const attr = isName ? 'name' : 'property'
      let el = document.querySelector(`meta[${attr}="${property}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, property)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    // Standard meta
    setMeta('description', description, true)

    // Robots
    if (noindex) {
      setMeta('robots', 'noindex, nofollow', true)
    } else {
      const existing = document.querySelector('meta[name="robots"]')
      if (existing) existing.remove()
    }

    // Open Graph
    setMeta('og:title', fullTitle)
    setMeta('og:description', description)
    setMeta('og:type', ogType)
    setMeta('og:image', ogImage)
    setMeta('og:site_name', SITE_NAME)
    if (canonicalUrl) setMeta('og:url', canonicalUrl)

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image', true)
    setMeta('twitter:title', fullTitle, true)
    setMeta('twitter:description', description, true)
    setMeta('twitter:image', ogImage, true)

    // Canonical
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (canonicalUrl) {
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonicalUrl)
    } else if (link) {
      link.remove()
    }
  }, [fullTitle, description, canonicalUrl, ogImage, ogType, noindex])

  return null
}
