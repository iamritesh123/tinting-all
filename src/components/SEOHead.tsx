import React, { useEffect } from 'react';
import { FAQItem } from '../types';

interface SEOHeadProps {
  title: string;
  description: string;
  schemaType?: 'LocalBusiness' | 'Service' | 'City' | 'FAQPage';
  faqs?: FAQItem[];
  serviceName?: string;
  cityName?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  schemaType = 'LocalBusiness',
  faqs,
  serviceName,
  cityName,
}) => {
  useEffect(() => {
    // Update Document Title
    document.title = title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    // Remove existing JSON-LD script if present
    const existingScript = document.getElementById('jsonld-structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    // Build JSON-LD structured data
    const jsonLdData: Record<string, any>[] = [];

    // LocalBusiness Schema (Core)
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      '@id': 'https://coolvu-nj-pa.com/#localbusiness',
      name: 'CoolVu Architectural Window Film & Surface Finishes',
      description:
        'Architectural window film, solar window tinting, security glazing, and surface finishes for luxury residences and commercial buildings across Central NJ, South NJ, and Greater Philadelphia.',
      telephone: '+1-800-COOLVU-1',
      priceRange: '$$$',
      areaServed: [
        {
          '@type': 'AdministrativeArea',
          name: 'Central New Jersey',
        },
        {
          '@type': 'AdministrativeArea',
          name: 'South Jersey',
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Philadelphia Suburbs & Greater Metro',
        },
      ],
      serviceArea: {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 40.3573,
          longitude: -74.6672,
        },
        geoRadius: '90000',
      },
      makesOffer: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Architectural Window Tinting & Solar Control',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Security & Forced-Entry Safety Glazing Film',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Museum-Grade UV Protection Film',
          },
        },
      ],
    };
    jsonLdData.push(localBusinessSchema);

    // Service Schema for Product Pages
    if (schemaType === 'Service' && serviceName) {
      const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName,
        provider: {
          '@type': 'LocalBusiness',
          name: 'CoolVu Architectural Window Film',
        },
        description: description,
        areaServed: 'Central NJ, South NJ, and Philadelphia Suburbs',
      };
      jsonLdData.push(serviceSchema);
    }

    // FAQPage Schema when FAQs are provided
    if (faqs && faqs.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      };
      jsonLdData.push(faqSchema);
    }

    // Append script tag to document head
    const script = document.createElement('script');
    script.id = 'jsonld-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLdData);
    document.head.appendChild(script);

    return () => {
      const cleanupScript = document.getElementById('jsonld-structured-data');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, schemaType, faqs, serviceName, cityName]);

  return null;
};
