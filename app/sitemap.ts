import type { MetadataRoute } from 'next';
import { getSiteUrl } from '../lib/site';
import { services } from '../lib/content';
import { projects } from '../lib/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();

  if (!origin) return [];

  const paths = [
    '',
    '/founder',
    '/about',
    '/services',
    '/projects',
    '/process',
    '/inspiration',
    '/privacy',
    '/get-in-touch',
    ...services.map(service => '/services/' + service.slug),
    ...projects.map(project => '/projects/' + project.slug),
  ];

  return paths.map(path => ({
    url: origin + (path || '/'),
  }));
}