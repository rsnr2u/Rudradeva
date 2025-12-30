import { Helmet } from 'react-helmet-async';

interface OrganizationSchemaProps {
  type?: 'Organization';
}

interface ArticleSchemaProps {
  type: 'Article' | 'BlogPosting';
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}

interface ProductSchemaProps {
  type: 'Product';
  name: string;
  description: string;
  image?: string;
  price?: string;
  location?: string;
}

type StructuredDataProps = OrganizationSchemaProps | ArticleSchemaProps | ProductSchemaProps;

const SITE_URL = typeof window !== 'undefined' ? window.location.origin : 'https://rudradevaagrofa rmlands.com';

export function StructuredData(props: StructuredDataProps) {
  let schema: any = {};

  if ('type' in props) {
    if (props.type === 'Organization' || !props.type) {
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Rudra Deva Agro Farm Lands',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description: 'Premium agricultural farmland investment company offering DTCP approved plots, managed farmland, and sustainable farming opportunities.',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Service',
          telephone: '+91-XXXXXXXXXX',
          email: 'info@rudradevaagrofa rmlands.com',
        },
        sameAs: [
          'https://www.facebook.com/rudradevafarmlands',
          'https://www.instagram.com/rudradevafarmlands',
          'https://www.linkedin.com/company/rudradevafarmlands',
          'https://twitter.com/rudradevafarmlands',
        ],
      };
    } else if (props.type === 'Article' || props.type === 'BlogPosting') {
      const articleProps = props as ArticleSchemaProps;
      schema = {
        '@context': 'https://schema.org',
        '@type': articleProps.type,
        headline: articleProps.headline,
        description: articleProps.description,
        author: {
          '@type': 'Person',
          name: articleProps.author,
        },
        datePublished: articleProps.datePublished,
        dateModified: articleProps.dateModified || articleProps.datePublished,
        image: articleProps.image || `${SITE_URL}/og-image.jpg`,
        publisher: {
          '@type': 'Organization',
          name: 'Rudra Deva Agro Farm Lands',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo.png`,
          },
        },
      };
    } else if (props.type === 'Product') {
      const productProps = props as ProductSchemaProps;
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: productProps.name,
        description: productProps.description,
        image: productProps.image || `${SITE_URL}/og-image.jpg`,
        offers: productProps.price ? {
          '@type': 'Offer',
          price: productProps.price,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        } : undefined,
        location: productProps.location ? {
          '@type': 'Place',
          name: productProps.location,
        } : undefined,
      };
    }
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
