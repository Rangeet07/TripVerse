export default function sitemap() {
  const baseUrl = 'https://hill-tourism-slg.vercel.app/';

  const pages = [
    '',
    '/tours',
    '/destinations',
    '/bus-tickets',
    '/contact',
    '/about',
  ];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));
}