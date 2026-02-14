import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.cxmelec.com';
  
  // 所有页面路由
  const routes = [
    '',
    '/zh',
    '/zh/products',
    '/zh/products/flash',
    '/zh/products/mcu',
    '/zh/products/dram',
    '/zh/products/sensor',
    '/zh/chips',
    '/zh/applications',
    '/zh/asic',
    '/zh/quality',
    '/zh/development',
    '/zh/about',
    '/zh/about/company',
    '/zh/about/careers',
    '/zh/about/news',
    '/zh/contact',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/zh' ? 'daily' : 'weekly',
    priority: route === '' || route === '/zh' ? 1 : 0.8,
  }));
}
