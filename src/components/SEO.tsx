import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  image = 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1200',
  url = window.location.href,
  type = 'website',
  structuredData
}) => {
  const siteTitle = 'Josh Settles - Hinge Realty Group';
  const fullTitle = title.includes(siteTitle) ? title : `${title} | ${siteTitle}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteTitle} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Local Business Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://joshsettlesrealty.com",
          "name": "Josh Settles - Hinge Realty Group",
          "description": "Premier real estate agent in Shelbyville, KY and Louisville area. Expert in luxury homes and local market knowledge.",
          "url": "https://joshsettlesrealty.com",
          "telephone": "+1-502-555-0123",
          "email": "josh@settlesrealty.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "706 Main Street",
            "addressLocality": "Shelbyville",
            "addressRegion": "KY",
            "postalCode": "40065",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "38.2120",
            "longitude": "-85.2274"
          },
          "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-17:00",
          "priceRange": "$$",
          "image": image,
          "sameAs": [
            "https://www.facebook.com/joshsettlesrealty",
            "https://www.linkedin.com/in/joshsettles",
            "https://www.instagram.com/joshsettlesrealty"
          ],
          "employee": {
            "@type": "Person",
            "name": "Josh Settles",
            "jobTitle": "Real Estate Agent",
            "telephone": "+1-502-555-0123",
            "email": "josh@settlesrealty.com"
          }
        })}
      </script>
      
      {/* Additional structured data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;