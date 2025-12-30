import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}

const DEFAULT_SEO = {
  siteName: 'Rudra Deva Agro Farm Lands',
  defaultTitle: 'Rudra Deva Agro Farm Lands - Premium Agricultural Land Investment',
  defaultDescription: 'Invest in premium agricultural farmland with Rudra Deva Agro Farm Lands. DTCP approved plots, infrastructure ready, sustainable farming opportunities in Hyderabad, Bangalore, Pune.',
  defaultKeywords: 'agricultural land, farmland investment, DTCP approved plots, farmland Hyderabad, farmland Bangalore, agricultural investment, managed farmland, organic farming',
  siteUrl: typeof window !== 'undefined' ? window.location.origin : 'https://rudradevaagrofa rmlands.com',
  ogImage: '/og-image.jpg',
  twitterHandle: '@rudradevafarmlands',
};

export function SEO({
  title,
  description = DEFAULT_SEO.defaultDescription,
  keywords = DEFAULT_SEO.defaultKeywords,
  ogImage = DEFAULT_SEO.ogImage,
  ogType = 'website',
  canonicalUrl,
}: SEOProps) {
  const fullTitle = title
    ? `${title} | ${DEFAULT_SEO.siteName}`
    : DEFAULT_SEO.defaultTitle;

  const canonical = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : DEFAULT_SEO.siteUrl);
  const imageUrl = ogImage.startsWith('http') ? ogImage : `${DEFAULT_SEO.siteUrl}${ogImage}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={DEFAULT_SEO.siteName} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={imageUrl} />
      <meta name="twitter:site" content={DEFAULT_SEO.twitterHandle} />
      <meta name="twitter:creator" content={DEFAULT_SEO.twitterHandle} />

      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content={DEFAULT_SEO.siteName} />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </Helmet>
  );
}
