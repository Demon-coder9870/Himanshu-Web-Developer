const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://himanshuverma.dev';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const SITE_CONFIG = {
  siteName: 'Himanshu Verma',
  defaultTitle:
    'Himanshu Verma — Senior Web Developer | React, Next.js & WordPress',
  defaultDescription:
    'Senior Web Developer in Dehradun, India with 5+ years of experience building fast, SEO-optimized web apps with React.js, Next.js, MERN stack, and WordPress.',
  defaultImage: '/og-cover.png',
  defaultImageAlt:
    'Himanshu Verma — Senior Web Developer specializing in React, Next.js, and WordPress',
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  defaultImageType: 'image/png',
  locale: 'en_IN',
  themeColor: '#0a0a0a',
  author: 'Himanshu Verma',
  jobTitle: 'Senior Web Developer',
  alternateRole: 'Full-Stack Specialist & UI/UX Expert',
  email: 'himanshuwebdevelopers@gmail.com',
  phone: '+91-98709-05707',
  location: {
    city: 'Dehradun',
    region: 'Uttarakhand',
    country: 'IN',
    countryName: 'India',
  },
  company: 'Applaud Web Media Pvt. Ltd.',
  education: 'Shri Guru Ram Rai Institute Of Technology & Science',
  twitterHandle: '',
  keywords: [
    'Himanshu Verma',
    'Senior Web Developer',
    'Web Developer Dehradun',
    'Frontend Developer India',
    'React.js Developer',
    'Next.js Developer',
    'MERN Stack Developer',
    'WordPress Developer',
    'UI/UX Developer',
    'SEO-Friendly Web Development',
    'Performance Optimization',
    'Portfolio',
  ],
  skills: [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Bootstrap',
    'WordPress',
    'Elementor',
    'WooCommerce',
    'Redux',
    'Framer Motion',
    'REST API Integration',
    'Web Accessibility',
    'SEO Optimization',
    'Core Web Vitals',
    'UI/UX Design',
  ],
};

export function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return SITE_URL;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function normalizeCanonicalUrl(url?: string): string {
  if (!url) return `${SITE_URL}/`;
  const absolute = toAbsoluteUrl(url);
  try {
    const parsed = new URL(absolute);
    parsed.hash = '';
    parsed.search = '';
    if (parsed.pathname !== '/' && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, '');
    }
    return parsed.toString();
  } catch {
    return `${SITE_URL}/`;
  }
}

export function getRealSocialUrls(socials?: Record<string, string>): string[] {
  if (!socials) return [];
  return Object.values(socials).filter((raw) => {
    if (!raw || typeof raw !== 'string') return false;
    try {
      const parsed = new URL(raw);
      return parsed.pathname.replace(/\/+$/, '').length > 0;
    } catch {
      return false;
    }
  });
}

export function toIsoDate(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString();
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: normalizeCanonicalUrl(item.url),
    })),
  };
}

export function buildPersonSchema(socials?: Record<string, string>) {
  const sameAs = getRealSocialUrls(socials);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_CONFIG.author,
    url: `${SITE_URL}/`,
    image: toAbsoluteUrl('/profile.jpeg'),
    email: `mailto:${SITE_CONFIG.email}`,
    telephone: SITE_CONFIG.phone,
    jobTitle: SITE_CONFIG.jobTitle,
    description: SITE_CONFIG.defaultDescription,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.region,
      addressCountry: SITE_CONFIG.location.country,
    },
    worksFor: {
      '@type': 'Organization',
      name: SITE_CONFIG.company,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: SITE_CONFIG.education,
    },
    knowsAbout: SITE_CONFIG.skills,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${SITE_CONFIG.siteName} — Portfolio`,
    description: SITE_CONFIG.defaultDescription,
    inLanguage: 'en',
    publisher: {
      '@id': `${SITE_URL}/#person`,
    },
  };
}

export function buildProfilePageSchema(path: string, socials?: Record<string, string>) {
  const pageUrl = normalizeCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#profilepage`,
    url: pageUrl,
    name: `${SITE_CONFIG.author} — ${SITE_CONFIG.jobTitle}`,
    description: SITE_CONFIG.defaultDescription,
    mainEntity: buildPersonSchema(socials),
  };
}

export function buildServicesSchema(
  items: Array<{ title: string; description: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Web Development Services',
    provider: {
      '@id': `${SITE_URL}/#person`,
    },
    areaServed: [
      {
        '@type': 'City',
        name: SITE_CONFIG.location.city,
      },
      {
        '@type': 'Country',
        name: SITE_CONFIG.location.countryName,
      },
      {
        '@type': 'Place',
        name: 'Worldwide',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web Development & Frontend Services',
      itemListElement: items.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}

export function buildProjectsSchema(
  items: Array<{
    title: string;
    description: string;
    liveUrl?: string;
    image?: string;
    category?: string;
    tech?: string[];
  }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Portfolio Projects — ${SITE_CONFIG.author}`,
    url: `${SITE_URL}/projects`,
    description:
      'Selected web applications, dashboards, e-commerce platforms, and custom WordPress solutions built by Himanshu Verma.',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          url: project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : `${SITE_URL}/projects`,
          image: project.image ? toAbsoluteUrl(project.image) : undefined,
          genre: project.category,
          keywords: project.tech ? project.tech.join(', ') : undefined,
          author: {
            '@id': `${SITE_URL}/#person`,
          },
        },
      })),
    },
  };
}

export function buildBlogPostingSchema(post: {
  title: string;
  slug: string;
  excerpt: string;
  image?: string;
  date?: string;
  author?: string;
  category?: string;
  readTime?: string;
}) {
  const postUrl = normalizeCanonicalUrl(`/blog/${post.slug}`);
  const isoDate = toIsoDate(post.date);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image ? [toAbsoluteUrl(post.image)] : [toAbsoluteUrl(SITE_CONFIG.defaultImage)],
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
    author: {
      '@type': 'Person',
      name: post.author || SITE_CONFIG.author,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      '@type': 'Person',
      name: SITE_CONFIG.author,
      url: `${SITE_URL}/`,
    },
    articleSection: post.category,
    inLanguage: 'en',
  };
}

export function buildContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${SITE_CONFIG.author}`,
    url: `${SITE_URL}/contact`,
    description:
      'Get in touch with Himanshu Verma for freelance web development, React/Next.js projects, WordPress builds, or full-time opportunities.',
    mainEntity: buildPersonSchema(),
  };
}
