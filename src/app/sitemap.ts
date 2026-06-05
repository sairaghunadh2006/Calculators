import { MetadataRoute } from 'next';
import { calculators } from '@/data/calculators';
import { categories } from '@/data/categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://moderncalc.tools';

  const staticRoutes = ['', '/about', '/contact', '/privacy-policy', '/terms', '/categories'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const calculatorRoutes = calculators.map((calc) => ({
    url: `${baseUrl}/calculators/${calc.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/categories/${cat.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...calculatorRoutes, ...categoryRoutes];
}
