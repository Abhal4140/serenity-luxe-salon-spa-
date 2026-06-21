import { useEffect } from 'react'

/**
 * SEO meta tag manager — sets document title and meta description for each page.
 */
export default function SEOMeta({ title, description, keywords }) {
  useEffect(() => {
    document.title = title
    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.content = description

    // Meta keywords
    if (keywords) {
      let metaKeys = document.querySelector('meta[name="keywords"]')
      if (!metaKeys) {
        metaKeys = document.createElement('meta')
        metaKeys.name = 'keywords'
        document.head.appendChild(metaKeys)
      }
      metaKeys.content = keywords
    }

    // OG title
    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = title

    return () => {
      document.title = 'Serenity Luxe Salon & Spa – Luxury Wellness | Pimple Nilakh, Pune'
    }
  }, [title, description, keywords])

  return null
}
