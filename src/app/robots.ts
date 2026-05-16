import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.cinedairy.fun'

  return {
    rules: {
      userAgent: ['*', 'Twitterbot', 'FacebookExternalHit', 'LinkedInBot', 'Googlebot'],
      allow: '/',
      disallow: ['/dashboard/', '/studio/'],
    },
    sitemap: `${appUrl}/sitemap.xml`,
  }
}
