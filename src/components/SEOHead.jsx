import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = () => {
  const siteUrl = 'https://www.maurosimoncini.it';
  const siteName = 'Mai Senza Metodo';
  const title = 'Mai Senza Metodo | Mauro Simoncini - Prima di impermeabilizzare, osserva';
  const description = 'Prima di impermeabilizzare, impara a osservare. Il metodo pratico di Mauro Simoncini per riconoscere i punti critici di terrazzi e coperture. Guida, casi reali e consulenza.';
  const image = `${siteUrl}/assets/og/maisenza-og.jpg`;
  const keywords = 'Mai Senza Metodo, osservare terrazzo, punti critici copertura, infiltrazioni, impermeabilizzazione, guaina bituminosa, fissaggi ringhiera, Mauro Simoncini, consulenza';

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": siteName,
    "alternateName": "Mauro Simoncini",
    "description": description,
    "url": siteUrl,
    "image": image,
    "logo": `${siteUrl}/assets/brand/mai-senza-mark.png`,
    "telephone": "+39-393-8657606",
    "email": "simonciniliquiplast@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pontedera",
      "addressCountry": "IT"
    },
    "founder": {
      "@type": "Person",
      "name": "Mauro Simoncini"
    },
    "serviceArea": {
      "@type": "Country",
      "name": "Italy"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Metodo, guida e consulenza",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Metodo di osservazione delle coperture"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Book",
            "name": "Mai Senza Metodo"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Consulenza tecnica"
          }
        }
      ]
    }
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Mauro Simoncini" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="language" content="Italian" />
      <meta name="geo.region" content="IT" />
      <meta name="geo.country" content="Italy" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Mai Senza Metodo - Mauro Simoncini" />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content={siteName} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <meta name="theme-color" content="#1a5f3f" />
      <meta name="msapplication-TileColor" content="#1a5f3f" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={siteUrl} />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      
      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://app.gpt-trainer.com" />
    </Helmet>
  );
};

export default SEOHead;
