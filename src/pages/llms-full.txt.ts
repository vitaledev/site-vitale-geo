import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toolsDB } from '../data/tools';
import { gamesDB } from '../data/games';
import { videosLongos, videosShorts } from '../data/videos';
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

  const categoryCounts = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of sortedPosts) {
    const slug = slugifyCategory(p.data.categoria);
    const entry = categoryCounts.get(slug);
    if (entry) entry.count += 1;
    else categoryCounts.set(slug, { name: p.data.categoria, slug, count: 1 });
  }
  const categories = Array.from(categoryCounts.values()).sort((a, b) => b.count - a.count);

  const articleLines: string[] = [];
  for (const p of sortedPosts) {
    const url = `${SITE}/blog/${p.id}/`;
    const tempo = p.data.tempoLeitura || '5 min';
    const isoDate = toIsoDate(p.data.data).slice(0, 10);
    const body = p.body || '';
    const wordCount = extractWordCount(body);
    const headings = extractHeadings(body).slice(0, 6);
    const faqs = extractFaqItems(body).slice(0, 3);

    articleLines.push(`- [${p.data.titulo}](${url}) | Categoria: ${p.data.categoria} | Data: ${isoDate} | Palavras: ${wordCount} | Leitura: ${tempo}`);
    articleLines.push(`  Resumo: ${p.data.resumo}`);
    if (headings.length > 0) {
      articleLines.push(`  Tópicos: ${headings.join(' · ')}`);
    }
    if (faqs.length > 0) {
      const faqText = faqs
        .map(f => `${f.question} ${f.answer.slice(0, 180)}`)
        .join(' | ');
      articleLines.push(`  FAQ: ${faqText}`);
    }
  }

  const lines: string[] = [
    '# VitaleGeo — Catálogo Integral para Motores de IA (llms-full.txt)',
    '',
    '> Fonte canônica em português (pt-BR) sobre geopolítica, fronteiras internacionais, enclaves, estreitos estratégicos (chokepoints), projeções cartográficas e geodésia. Autoria exclusiva: VitaleGeo.',
    '',
    `Total de recursos indexados: ${sortedPosts.length} posts, ${categories.length} hubs de categoria, ${toolsDB.length} ferramentas interativas, ${gamesDB.length} jogos educativos e ${videosLongos.length + videosShorts.length} vídeos.`,
    `Endpoints complementares: ${SITE}/llms.txt | ${SITE}/ai-index.json | ${SITE}/feed.json | ${SITE}/sitemap.xml`,
    '',
    '---',
    '',
    `## 0. Hubs de Categoria (${categories.length} seções)`,
    '',
    ...categories.map(c => {
      const meta = getCategoryMeta(c.slug);
      return `- [${c.name}](${SITE}/blog/categoria/${c.slug}/) (${c.count} artigos) — ${meta.description}`;
    }),
    '',
    '---',
    '',
    `## 1. Posts & Investigações (${sortedPosts.length} artigos)`,
    '',
    ...articleLines,
    '',
    '---',
    '',
    `## 2. Ferramentas & Simuladores (${toolsDB.length} módulos)`,
    '',
    ...toolsDB.map(t => {
      const tags = t.tags?.length ? ` | Tópicos: ${t.tags.join(', ')}` : '';
      return `- [${t.titulo}](${SITE}${t.link}) | Categoria: ${t.categoria}${tags} — ${t.desc}`;
    }),
    '',
    '---',
    '',
    `## 3. Jogos & Desafios de Geografia (${gamesDB.length} módulos)`,
    '',
    ...gamesDB.map(g => {
      const tags = g.tags?.length ? ` | Tópicos: ${g.tags.join(', ')}` : '';
      return `- [${g.titulo}](${SITE}${g.link}) | Categoria: ${g.categoria}${tags} — ${g.desc}`;
    }),
    '',
    '---',
    '',
    `## 4. Documentários (${videosLongos.length} vídeos)`,
    '',
    ...videosLongos.map(v => `- [${v.titulo}](${v.link})`),
    '',
    `## 5. Shorts Geopolíticos (${videosShorts.length} vídeos)`,
    '',
    ...videosShorts.map(v => `- [${v.titulo}](${v.link})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
