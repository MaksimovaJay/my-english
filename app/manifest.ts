import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MJay Lingo',
    short_name: 'MJay Lingo',
    description: 'Учим английский и турецкий: темы, уроки, игры и повторение.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07060b',
    theme_color: '#7c3aed',
    lang: 'ru',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
