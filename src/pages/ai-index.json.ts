import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toolsDB } from '../data/tools';
import { gamesDB } from '../data/games';
import { parsePostDate, toIsoDate } from '../utils/dates';
import {
  extractFaqItems,
  extractHeadings,
  extractWordCount,
  getCategoryMeta,
  slugifyCategory
} from '../utils/seo';

const SITE = 'https://www.vitalegeo.com.br';

export const GET: APIRoute = async () => {
  const allPosts = await getCollection('blog');
  const sortedPosts = allPosts.sort((a, b) => parsePostDate(b.data.data) - parsePostDate(a.data.data));

  const catMap = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of sortedPosts) {
    const slug = slugifyCategory(p.data.categoria);
    const entry = catMap.get(slug);
    if (entry) entry.count += 1;
    else catMap.set(slug, { name: p.data.categoria, slug, count: 1 });
  }

  const categories = Array.from(catMap.values())
    .sort((a, b) => b.count - a.count)
    .map(c => {
      const meta = getCategoryMeta(c.slug);
      return {
        name: c.name,
        slug: c.slug,
        url: `${SITE}/blog/categoria/${c.slug}/`,
        count: c.count,
        description: meta.description,
      };
    });

  const articles = sortedPosts.map(p => {
    const body = p.body || '';
    const catSlug = slugifyCategory(p.data.categoria);
    const fullImg = p.data.img.startsWith('http')
      ? p.data.img
      : `${SITE}${p.data.img.startsWith('/') ? '' : '/'}${p.data.img}`;

    return {
      slug: p.id,
      url: `${SITE}/blog/${p.id}/`,
      title: p.data.titulo,
      summary: p.data.resumo,
      category: p.data.categoria,
      categoryUrl: `${SITE}/blog/categoria/${catSlug}/`,
      datePublished: toIsoDate(p.data.data),
      wordCount: extractWordCount(body),
      readingTime: p.data.tempoLeitura || '5 min',
      image: fullImg,
      headings: extractHeadings(body),
      faqs: extractFaqItems(body).map(f => ({
        question: f.question,
        answer: f.answer.slice(0, 400),
      })),
    };
  });

  const payload = {
    generatedAt: new Date().toISOString(),
    site: {
      name: 'VitaleGeo',
      url: `${SITE}/`,
      language: 'pt-BR',
      description: 'Observatório independente de inteligência geográfica, geopolítica, fronteiras internacionais, cartografia investigativa e simuladores geoespaciais.',
      citationPolicy: 'Atribuir a VitaleGeo com link direto para a URL canônica do artigo ou ferramenta.',
      feeds: {
        llmsTxt: `${SITE}/llms.txt`,
        llmsFullTxt: `${SITE}/llms-full.txt`,
        jsonFeed: `${SITE}/feed.json`,
        rss: `${SITE}/rss.xml`,
        sitemap: `${SITE}/sitemap.xml`,
      },
    },
    categories,
    tools: toolsDB.map(t => ({
      id: t.id,
      title: t.titulo,
      image: new URL(t.cover, SITE).href,
      description: t.desc,
      category: t.categoria,
      url: `${SITE}${t.link}`,
      tags: t.tags || [],
    })),
    games: gamesDB.map(g => ({
      id: g.id,
      title: g.titulo,
      image: new URL(g.cover, SITE).href,
      description: g.desc,
      category: g.categoria,
      url: `${SITE}${g.link}`,
      tags: g.tags || [],
    })),
    articles,
  };

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
