import Head from 'next/head';
import {
  SITE_CONFIG,
  normalizeCanonicalUrl,
  toAbsoluteUrl,
} from '@/lib/seo';

const SEO = ({
  title = '',
  description = '',
  image = '',
  imageAlt = '',
  url = '',
  type = 'website',
  keywords = '',
  noindex = false,
  author = '',
  structuredData = null,
}) => {
  const fullTitle = title
    ? title.includes(SITE_CONFIG.siteName)
      ? title
      : `${title} | ${SITE_CONFIG.siteName}`
    : SITE_CONFIG.defaultTitle;

  const pageDescription = description || SITE_CONFIG.defaultDescription;
  const canonicalUrl = normalizeCanonicalUrl(url);
  const usingDefaultImage = !image;
  const pageImage = toAbsoluteUrl(image || SITE_CONFIG.defaultImage);
  const pageImageAlt =
    imageAlt || (usingDefaultImage ? SITE_CONFIG.defaultImageAlt : fullTitle);
  const pageKeywords = Array.isArray(keywords)
    ? keywords.join(', ')
    : keywords || SITE_CONFIG.keywords.join(', ');
  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const schemas = Array.isArray(structuredData)
    ? structuredData.filter(Boolean)
    : structuredData
      ? [structuredData]
      : [];

  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} key="description" />
      <meta name="keywords" content={pageKeywords} key="keywords" />
      <meta name="author" content={author || SITE_CONFIG.author} key="author" />
      <meta name="robots" content={robotsContent} key="robots" />
      <meta name="googlebot" content={robotsContent} key="googlebot" />
      <meta name="theme-color" content={SITE_CONFIG.themeColor} key="theme-color" />
      <meta name="viewport" content="width=device-width, initial-scale=1" key="viewport" />

      {!noindex && <link rel="canonical" href={canonicalUrl} key="canonical" />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_CONFIG.siteName} key="og:site_name" />
      <meta property="og:locale" content={SITE_CONFIG.locale} key="og:locale" />
      <meta property="og:type" content={type} key="og:type" />
      <meta property="og:title" content={fullTitle} key="og:title" />
      <meta property="og:description" content={pageDescription} key="og:description" />
      <meta property="og:url" content={canonicalUrl} key="og:url" />
      <meta property="og:image" content={pageImage} key="og:image" />
      <meta property="og:image:alt" content={pageImageAlt} key="og:image:alt" />
      {usingDefaultImage && (
        <meta
          property="og:image:width"
          content={String(SITE_CONFIG.defaultImageWidth)}
          key="og:image:width"
        />
      )}
      {usingDefaultImage && (
        <meta
          property="og:image:height"
          content={String(SITE_CONFIG.defaultImageHeight)}
          key="og:image:height"
        />
      )}

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      <meta name="twitter:title" content={fullTitle} key="twitter:title" />
      <meta name="twitter:description" content={pageDescription} key="twitter:description" />
      <meta name="twitter:image" content={pageImage} key="twitter:image" />
      <meta name="twitter:image:alt" content={pageImageAlt} key="twitter:image:alt" />
      {SITE_CONFIG.twitterHandle && (
        <meta name="twitter:creator" content={SITE_CONFIG.twitterHandle} key="twitter:creator" />
      )}

      {/* Icons & Manifest */}
      <link rel="icon" href="/favicon.ico" sizes="any" key="icon" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" key="apple-touch-icon" />
      <link rel="manifest" href="/site.webmanifest" key="manifest" />
      {googleVerification && (
        <meta name="google-site-verification" content={googleVerification} key="google-site-verification" />
      )}
      {bingVerification && (
        <meta name="msvalidate.01" content={bingVerification} key="msvalidate.01" />
      )}

      {/* Structured Data (JSON-LD) */}
      {schemas.map((schema, index) => (
        <script
          key={`ld-json-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </Head>
  );
};

export default SEO;
