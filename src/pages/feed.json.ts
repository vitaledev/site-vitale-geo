import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { parsePostDate, toIsoDate } from '../utils/dates';
import { stripMarkup } from '../utils/seo';

const SITE = 'https://www.vitalegeo.com.br';

export const GET: APIRoute = async () => {
  const allPosts = await getCollection('blog');
  const sortedPosts = allPosts
    .sort((a, b) => parsePostDate(b.data.data) - parsePostDate(a.data.data))
    .slice(0, 50);

  const items = sortedPosts.map(p => {
    const url = `${SITE}/blog/${p.id}/`;
    const image = p.data.img.startsWith('http')
      ? p.data.img
      : `${SITE}${p.data.img.startsWith('/') ? '' : '/'}${p.data.img}`;
    const plain = stripMarkup(p.body || '').slice(0, 1200);

    return {
      id: url,
      url,
      title: p.data.titulo,
      summary: p.data.resumo,
      content_text: plain,
      image,
      date_published: toIsoDate(p.data.data),
      tags: [p.data.categoria],
    };
  });

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'VitaleGeo | Geopolítica, Fronteiras & Cartografia',
    home_page_url: `${SITE}/`,
    feed_url: `${SITE}/feed.json`,
    description: 'Investigações territoriais, anomalias de fronteiras, rotas navais estratégicas e posts geopolíticos documentados.',
    language: 'pt-BR',
    icon: `${SITE}/assets/img/publisher/logo-publisher-square-1000.png`,
    favicon: `${SITE}/favicon.svg`,
    authors: [
      {
        name: 'VitaleGeo',
        url: `${SITE}/sobre/`,
      },
    ],
    items,
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
