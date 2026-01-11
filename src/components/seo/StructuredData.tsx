'use client';

import Script from 'next/script';

interface OrganizationSchema {
  name: string;
  description: string;
  url: string;
  logo: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint?: {
    telephone: string;
    contactType: string;
    email: string;
  };
}

export function StructuredData() {
  const organizationSchema: OrganizationSchema & { '@context': string; '@type': string } = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NovaCore (晨芯微科技)',
    description: '专业的ASIC芯片设计与交付服务提供商',
    url: 'https://cxmelec.com',
    logo: 'https://cxmelec.com/logo.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '科技园区',
      addressLocality: '深圳',
      addressRegion: '广东省',
      postalCode: '518000',
      addressCountry: 'CN',
    } as any,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+86-xxx-xxxx-xxxx',
      contactType: 'customer service',
      email: 'contact@novacore.com',
    } as any,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: 'https://cxmelec.com',
      },
    ],
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  );
}
