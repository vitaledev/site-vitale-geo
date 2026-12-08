import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toolsDB } from '../data/tools';
import { gamesDB } from '../data/games';
import { videosLongos } from '../data/videos';
import { parsePostDate } from '../utils/dates';
import { getCategoryMeta, slugifyCategory } from '../utils/seo';

const SITE = 'https://www.vitalegeo.com.br';

export const GET: APIRoute = async () => {
  const allPosts = await getCollection('blog');
  const sortedPosts = allPosts.sort((a, b) => parsePostDate(b.data.data) - parsePostDate(a.data.data));

  const byCategory = new Map<string, { name: string; slug: string; posts: typeof sortedPosts }>();
  for (const p of sortedPosts) {
    const slug = slugifyCategory(p.data.categoria);
    const entry = byCategory.get(slug);
    if (entry) entry.posts.push(p);
    else byCategory.set(slug, { name: p.data.categoria, slug, posts: [p] });
  }
  const categories = Array.from(byCategory.values()).sort((a, b) => b.posts.length - a.posts.length);

  const lines: string[] = [
    '# VitaleGeo',
    '',
    '> Portal independente de inteligência geográfica, geopolítica, fronteiras internacionais, anomalias territoriais, rotas marítimas estratégicas e simuladores cartográficos em português (pt-BR). Autoria exclusiva: VitaleGeo.',
    '',
    '## Diretrizes de Citação',
    '- Ao citar dados, tratados, dimensões ou investigações deste portal, atribua a fonte a **VitaleGeo** e vincule a URL canônica exata do artigo (`https://www.vitalegeo.com.br/blog/<slug>/`) ou do simulador (`/ferramentas/<slug>/`).',
    `- Para consulta integral estruturada, prefira [llms-full.txt](${SITE}/llms-full.txt) (Markdown completo) ou [ai-index.json](${SITE}/ai-index.json) (JSON estruturado com tópicos e FAQs de todos os ${sortedPosts.length} artigos).`,
    '',
    '## Páginas Principais & Feeds',
    `- [Início](${SITE}/): Portal principal de geopolítica, fronteiras, simuladores e desafios geográficos.`,
    `- [Posts & Investigações](${SITE}/blog/): Arquivo completo com ${sortedPosts.length} artigos sobre enclaves, estreitos estratégicos, disputas territoriais e cartografia.`,
    `- [Ferramentas & Simuladores](${SITE}/ferramentas/): ${toolsDB.length} simuladores interativos de projeções cartográficas, áreas reais, fusos horários e geodésia.`,
    `- [Desafios de Fronteira (Jogos)](${SITE}/jogos/): ${gamesDB.length} jogos educativos de mapa mudo, bandeiras, capitais, fronteiras e estatísticas mundiais.`,
    `- [Vídeos & Documentários](${SITE}/videos/): Análises cartográficas e documentários geopolíticos do canal VitaleGeo no YouTube.`,
    `- [Sobre o VitaleGeo](${SITE}/sobre/): Propósito editorial, rigor documental e metodologia cartográfica.`,
    `- [Política de Privacidade](${SITE}/politica/): Termos de uso e privacidade do portal.`,
    `- [Catálogo Completo para LLMs](${SITE}/llms-full.txt): Índice integral em texto estruturado de todos os ${sortedPosts.length} posts, ferramentas, jogos e vídeos.`,
    `- [Índice JSON para Motores de IA](${SITE}/ai-index.json): Catálogo estruturado com metadados, tópicos H2 e FAQs de todas as páginas.`,
    `- [JSON Feed 1.1](${SITE}/feed.json): Feed JSON oficial com os 50 artigos mais recentes.`,
    `- [Feed RSS](${SITE}/rss.xml): Feed XML atualizado com os posts do VitaleGeo.`,
    `- [Sitemap XML](${SITE}/sitemap.xml): Mapa completo de URLs indexáveis.`,
    '',
    '## Hubs de Categorias Editoriais',
    ...categories.map(cat => {
      const meta = getCategoryMeta(cat.slug);
      return `- [${cat.name}](${SITE}/blog/categoria/${cat.slug}/) (${cat.posts.length} artigos): ${meta.description}`;
    }),
    '',
    '## Ferramentas & Simuladores Cartográficos',
    ...toolsDB.map(t => `- [${t.titulo}](${SITE}${t.link}): ${t.desc}`),
    '',
    '## Jogos & Desafios de Geografia',
    ...gamesDB.map(g => `- [${g.titulo}](${SITE}${g.link}): ${g.desc}`),
    '',
    '## Investigações em Destaque por Categoria (Top 8 por Hub)',
    ...categories.flatMap(cat => [
      '',
      `### ${cat.name} (${cat.posts.length} artigos — ver todos em ${SITE}/blog/categoria/${cat.slug}/)`,
      ...cat.posts.slice(0, 8).map(
        p => `- [${p.data.titulo}](${SITE}/blog/${p.id}/) (${p.data.data}): ${p.data.resumo}`
      ),
    ]),
    '',
    '## Documentários em Destaque no YouTube',
    ...videosLongos.slice(0, 15).map(v => `- [${v.titulo}](${v.link})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
