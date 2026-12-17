import { socialLinks } from './socialLinks.ts';
import { getServiceBySlug, servicePages } from './servicePages.ts';
import { getBlogPostBySlug, blogPosts } from './blogPosts.ts';

export const SITE_URL = 'https://www.vexamediatv.com';
export const BRAND_NAME = 'Vexa Media';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>[];
  is404?: boolean;
}

const verifiedSameAs = socialLinks.map((link) => link.url);

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/og-image.jpg`,
    email: 'vexamediatv@gmail.com',
    description:
      'Vexa Media is a professional video editing agency helping international content creators, YouTubers, podcasters, and businesses transform raw footage into engaging, high-retention video content.',
    sameAs: verifiedSameAs
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
    publisher: {
      '@id': `${SITE_URL}/#organization`
    }
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function resolveRouteSeo(rawPathname: string): RouteSeoMetadata {
  const pathname = normalizePathname(rawPathname);

  // 1. Homepage
  if (pathname === '/') {
    return {
      title: 'Vexa Media | Professional Video Editing Services',
      description:
        'Vexa Media helps creators and businesses transform raw footage into engaging, professionally edited videos through expert storytelling and creative post-production.',
      canonicalUrl: `${SITE_URL}/`,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: [buildOrganizationSchema(), buildWebSiteSchema()]
    };
  }

  // 2. About Page
  if (pathname === '/about') {
    const canonicalUrl = `${SITE_URL}/about`;
    return {
      title: 'About Vexa Media | Video Editing Agency & Creative Team',
      description:
        'Learn who Vexa Media is, our editing philosophy, our creative team, and how we help creators, podcasters, and businesses worldwide produce high-retention video.',
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: [
        buildOrganizationSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Vexa Media',
          url: canonicalUrl,
          mainEntity: {
            '@id': `${SITE_URL}/#organization`
          }
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About', url: canonicalUrl }
        ])
      ]
    };
  }

  // 3. Service Pages
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      const canonicalUrl = `${SITE_URL}${service.path}`;
      return {
        title: service.seoTitle,
        description: service.seoDescription,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: [
          buildOrganizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.h1,
            serviceType: service.eyebrow,
            description: service.seoDescription,
            url: canonicalUrl,
            provider: {
              '@id': `${SITE_URL}/#organization`
            },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Europe']
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: service.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
              }
            }))
          },
          buildBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Services', url: `${SITE_URL}/#services` },
            { name: service.seoTitle.replace(' | Vexa Media', ''), url: canonicalUrl }
          ])
        ]
      };
    }
  }

  // 4. Blog Index
  if (pathname === '/blog') {
    const canonicalUrl = `${SITE_URL}/blog`;
    return {
      title: 'Video Editing Insights & Guides | Vexa Media Blog',
      description:
        'Practical video editing guides on audience retention, choosing a video editor, YouTube pacing, podcast production, and short-form strategy from Vexa Media.',
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: [
        buildOrganizationSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Vexa Media Video Editing Blog',
          url: canonicalUrl,
          publisher: {
            '@id': `${SITE_URL}/#organization`
          }
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Blog', url: canonicalUrl }
        ])
      ]
    };
  }

  // 5. Individual Blog Post
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    const post = getBlogPostBySlug(slug);
    if (post) {
      const canonicalUrl = `${SITE_URL}${post.path}`;
      return {
        title: post.seoTitle,
        description: post.seoDescription,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: [
          buildOrganizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.seoDescription,
            datePublished: post.publishedDate,
            dateModified: post.publishedDate,
            url: canonicalUrl,
            image: DEFAULT_OG_IMAGE,
            author: {
              '@type': 'Organization',
              name: BRAND_NAME,
              url: `${SITE_URL}/`
            },
            publisher: {
              '@id': `${SITE_URL}/#organization`
            }
          },
          buildBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Blog', url: `${SITE_URL}/blog` },
            { name: post.title, url: canonicalUrl }
          ])
        ]
      };
    }
  }

  // 6. 404 Not Found
  return {
    title: 'Page Not Found (404) | Vexa Media',
    description:
      'The requested page could not be found on Vexa Media. Explore our video editing services, portfolio, or blog.',
    canonicalUrl: `${SITE_URL}${pathname}`,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [buildOrganizationSchema()],
    is404: true
  };
}

export interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export function getSitemapEntries(): SitemapEntry[] {
  const today = '2026-12-17';
  const entries: SitemapEntry[] = [
    { loc: `${SITE_URL}/`, lastmod: today, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/about`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    ...servicePages.map((service) => ({
      loc: `${SITE_URL}${service.path}`,
      lastmod: today,
      changefreq: 'monthly' as const,
      priority: '0.9'
    })),
    { loc: `${SITE_URL}/blog`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    ...blogPosts.map((post) => ({
      loc: `${SITE_URL}${post.path}`,
      lastmod: post.publishedDate,
      changefreq: 'monthly' as const,
      priority: '0.7'
    }))
  ];

  return entries;
}

export function buildSitemapXml(): string {
  const entries = getSitemapEntries();
  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

export function buildRobotsTxt(): string {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
