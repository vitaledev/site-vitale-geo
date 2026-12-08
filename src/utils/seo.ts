import type { ToolItem } from '../data/tools';
import type { GameItem } from '../data/games';

export interface CategoryMeta {
  slug: string;
  name: string;
  headline: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedInteractive {
  kind: 'Ferramenta' | 'Jogo';
  titulo: string;
  desc: string;
  link: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  geopolitica: {
    slug: 'geopolitica',
    name: 'Geopolítica',
    headline: 'Chokepoints, rotas navais e equilíbrio de poder',
    description: 'Investigações sobre estreitos estratégicos, rotas marítimas vitais, disputas de soberania e arquitetura geopolítica mundial.'
  },
  fronteiras: {
    slug: 'fronteiras',
    name: 'Fronteiras',
    headline: 'Enclaves, exclaves e limites soberanos incomuns',
    description: 'Anomalias de fronteira, enclaves de múltiplas ordens, linhas geodésicas, condomínios territoriais e tratados que riscaram o mapa.'
  },
  rankings: {
    slug: 'rankings',
    name: 'Rankings',
    headline: 'Comparações quantitativas e superlativos globais',
    description: 'Rankings territoriais baseados em dados oficiais da ONU, Banco Mundial e USGS sobre reservas minerais, população, extensão e extremos.'
  },
  curiosidades: {
    slug: 'curiosidades',
    name: 'Curiosidades',
    headline: 'Paradoxos cartográficos e fenômenos geográficos',
    description: 'Fatos verificáveis que desafiam o senso comum sobre fusos horários, ilhas incomuns, cidades extremas e leis territoriais.'
  },
  historia: {
    slug: 'historia',
    name: 'História',
    headline: 'Tratados, impérios e formação territorial',
    description: 'Como guerras, tratados diplomáticos e partilhas históricas moldaram as fronteiras contemporâneas dos países.'
  },
  geoeconomia: {
    slug: 'geoeconomia',
    name: 'Geoeconomia',
    headline: 'Minerais críticos, energia e corredores comerciais',
    description: 'Cadeias globais de semicondutores, reservas minerais estratégicas, portos de águas profundas e fundos soberanos pelo mundo.'
  },
  urbanismo: {
    slug: 'urbanismo',
    name: 'Urbanismo',
    headline: 'Capitais planejadas e desenho metropolitano',
    description: 'Planejamento urbano, mobilidade ferroviária, cidades-esponja, superquarteirões e novas capitais construídas do zero.'
  },
  cartografia: {
    slug: 'cartografia',
    name: 'Cartografia',
    headline: 'Projeções, geodésia e escala real da Terra',
    description: 'Distorção de projeções cartográficas, paradoxo da linha de costa, antípodas, meridianos e medição matemática do planeta.'
  }
};

export function slugifyCategory(cat: string): string {
  return String(cat || 'geopolitica')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'geopolitica';
}

export function getCategoryMeta(cat: string): CategoryMeta {
  const slug = slugifyCategory(cat);
  if (CATEGORY_META[slug]) return CATEGORY_META[slug];
  return {
    slug,
    name: cat,
    headline: `Investigações em ${cat}`,
    description: `Artigos documentais, dados cartográficos e análises completas do VitaleGeo na categoria ${cat}.`
  };
}

export function stripMarkup(text: string): string {
  return String(text || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~#>|]/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractWordCount(body: string): number {
  const plain = stripMarkup(body);
  if (!plain) return 0;
  return plain.split(/\s+/).filter(Boolean).length;
}

export function extractHeadings(body: string): string[] {
  const headings: string[] = [];
  const seen = new Set<string>();
  const skipPattern = /^(perguntas|faq|d[uú]vidas|fontes|refer[eê]ncias|dados t[eé]cnicos)/i;

  const mdMatches = body.matchAll(/^##\s+([^\r\n]+)/gm);
  for (const m of mdMatches) {
    const clean = stripMarkup(m[1]);
    if (clean && !skipPattern.test(clean) && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      headings.push(clean);
    }
  }

  const htmlMatches = body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi);
  for (const m of htmlMatches) {
    const clean = stripMarkup(m[1]);
    if (clean && !skipPattern.test(clean) && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      headings.push(clean);
    }
  }

  return headings.slice(0, 10);
}

export function extractFaqItems(body: string): FaqItem[] {
  const faqHeadingRegex = /(?:^|\n)(?:#{2,4}\s*[^\n]*(?:Perguntas\s+(?:Frequentes|r[aá]pidas)|D[uú]vidas\s+Frequentes|FAQ)[^\n]*|<h[234][^>]*>[^<]*(?:Perguntas\s+(?:Frequentes|r[aá]pidas)|D[uú]vidas\s+Frequentes|FAQ)[^<]*<\/h[234]>)/i;
  const headingMatch = body.match(faqHeadingRegex);
  if (!headingMatch || headingMatch.index === undefined) return [];

  let tail = body.slice(headingMatch.index + headingMatch[0].length);
  // Stop at next non-FAQ H2 section or script tag
  const stopMatch = tail.match(/\n##\s+(?!.*(?:Perguntas|FAQ))|\n<h2\b|<script\b/i);
  if (stopMatch && stopMatch.index !== undefined) {
    tail = tail.slice(0, stopMatch.index);
  }

  const rawItems: FaqItem[] = [];

  // Pattern 1: <details>...<summary>Q</summary>...A...</details>
  if (/<details\b/i.test(tail)) {
    const detailsMatches = tail.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/gi);
    for (const dm of detailsMatches) {
      const block = dm[1];
      const sumMatch = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
      if (!sumMatch) continue;
      const q = stripMarkup(sumMatch[1]);
      const a = stripMarkup(block.slice(sumMatch.index! + sumMatch[0].length));
      rawItems.push({ question: q, answer: a });
    }
  }

  // Pattern 2: ### Question or #### Question followed by text
  if (rawItems.length === 0 && /(?:^|\n)#{3,4}\s+/.test(tail)) {
    const sections = tail.split(/(?:^|\n)#{3,4}\s+/);
    for (const sec of sections) {
      const trimmed = sec.trim();
      if (!trimmed) continue;
      const nlIdx = trimmed.indexOf('\n');
      if (nlIdx === -1) continue;
      const q = stripMarkup(trimmed.slice(0, nlIdx));
      const a = stripMarkup(trimmed.slice(nlIdx + 1));
      rawItems.push({ question: q, answer: a });
    }
  }

  // Pattern 3: <h3>Question</h3> or <h4>Question</h4> followed by <p>Answer</p>
  if (rawItems.length === 0 && /<h[34]\b/i.test(tail)) {
    const parts = tail.split(/<h[34]\b[^>]*>/i);
    for (const part of parts) {
      const closeIdx = part.search(/<\/h[34]>/i);
      if (closeIdx === -1) continue;
      const q = stripMarkup(part.slice(0, closeIdx));
      const a = stripMarkup(part.slice(closeIdx).replace(/^<\/h[34]>/i, ''));
      rawItems.push({ question: q, answer: a });
    }
  }

  // Pattern 4: **Question?** followed by answer lines
  if (rawItems.length === 0 && /(?:^|\n)\*\*[^*\n]+\?\*\*/.test(tail)) {
    const matches = Array.from(tail.matchAll(/(?:^|\n)\*\*([^*\n]+\?)\*\*/g));
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const q = stripMarkup(m[1]);
      const start = (m.index ?? 0) + m[0].length;
      const end = i + 1 < matches.length ? (matches[i + 1].index ?? tail.length) : tail.length;
      const a = stripMarkup(tail.slice(start, end));
      rawItems.push({ question: q, answer: a });
    }
  }

  const deduped: FaqItem[] = [];
  const seenQ = new Set<string>();
  for (const item of rawItems) {
    if (item.question.length < 10 || item.answer.length < 20) continue;
    const key = item.question.toLowerCase();
    if (seenQ.has(key)) continue;
    seenQ.add(key);
    deduped.push(item);
    if (deduped.length >= 10) break;
  }
  return deduped;
}

const STOPWORDS = new Set([
  'para', 'como', 'mais', 'sobre', 'entre', 'pelo', 'pela', 'pelos', 'pelas',
  'com', 'sem', 'uma', 'uns', 'umas', 'dos', 'das', 'que', 'qual', 'quais',
  'onde', 'quando', 'porque', 'por', 'este', 'esta', 'esse', 'essa', 'isso',
  'isto', 'aquele', 'aquela', 'seu', 'sua', 'seus', 'suas', 'mundo', 'pais',
  'paises', 'maior', 'maiores', 'menor', 'menores', 'todo', 'toda', 'todos',
  'todas', 'muito', 'muita', 'pouco', 'pouca', 'cada', 'outro', 'outra',
  'outros', 'outras', 'mesmo', 'mesma', 'ainda', 'apenas', 'antes', 'depois',
  'durante', 'desde', 'ate', 'contra', 'sob', 'numa', 'num', 'neste', 'nesta',
  'nesse', 'nessa', 'foi', 'sao', 'era', 'ser', 'ter', 'tem', 'pode', 'podem',
  'virar', 'virou', 'fez', 'faz', 'fazer', 'realmente', 'existe', 'existem',
  'cidade', 'cidades', 'dados', 'tecnicos', 'comparativos', 'analise', 'historia',
  'geopolitica', 'geografia', 'fronteira', 'fronteiras', 'mapa', 'mapas'
]);

function tokenize(text: string): string[] {
  const norm = String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const tokens = norm.match(/[a-z]{4,}/g) || [];
  return tokens.filter(t => !STOPWORDS.has(t));
}

export function extractKeywords(titulo: string, categoria: string, headings: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];

  const pushWord = (w: string) => {
    const clean = w.trim();
    if (!clean) return;
    const key = clean.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(clean);
  };

  pushWord(categoria);
  const rawCandidates = [
    ...titulo.split(/[\s,.;:!?()'"/–—-]+/),
    ...headings.slice(0, 4).flatMap(h => h.split(/[\s,.;:!?()'"/–—-]+/))
  ];
  for (const w of rawCandidates) {
    const norm = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (norm.length >= 4 && !/^\d+$/.test(norm) && !STOPWORDS.has(norm)) {
      pushWord(w);
      if (out.length >= 8) break;
    }
  }
  return out;
}

function stableHash(a: string, b: string): number {
  const s = `${a}::${b}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function computeRelatedPosts<
  T extends { id: string; data: { titulo: string; resumo: string; categoria: string; data: string } }
>(current: T, allPosts: T[], count = 6): T[] {
  const curTokens = new Set(tokenize(`${current.id} ${current.data.titulo} ${current.data.resumo}`));
  const curCat = slugifyCategory(current.data.categoria);

  const scored = allPosts
    .filter(p => p.id !== current.id)
    .map(p => {
      const candTokens = new Set(tokenize(`${p.id} ${p.data.titulo} ${p.data.resumo}`));
      let overlap = 0;
      for (const t of curTokens) {
        if (candTokens.has(t)) overlap++;
      }
      const sameCat = slugifyCategory(p.data.categoria) === curCat ? 2.5 : 0;
      // Deterministic hash tie-breaker distributes inbound links across the whole archive
      const tieBreaker = stableHash(current.id, p.id) * 1.4;
      const score = overlap * 4 + sameCat + tieBreaker;
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map(s => s.post);
}

const CATEGORY_INTERACTIVE_AFFINITY: Record<string, string[]> = {
  cartografia: ['comparador-paises', 'alternador-projecoes', 'paradoxo-linha-costa', 'quantos-cabem'],
  urbanismo: ['comparador-paises', 'densometro-mundial', 'simulador-nivel-mar'],
  fronteiras: ['fronteiras', 'caca-ao-enclave', 'rota-de-fronteiras', 'fronteiras-estranhas', 'vizinho-intruso'],
  geopolitica: ['radar-gargalos-maritimos', 'simulador-superpotencias', 'mar-ou-encravado', 'pais-secreto'],
  geoeconomia: ['radar-gargalos-maritimos', 'indice-big-mac', 'moedas-do-mundo', 'simulador-superpotencias'],
  rankings: ['maior-menor', 'densometro-mundial', 'indice-ilhamento', 'ordem-cartografica'],
  historia: ['imperios-historicos', 'rei-ou-republica', 'nomes-literais', 'onde-fica'],
  curiosidades: ['nomes-literais', 'fuso-fracionado', 'duelo-antipodas', 'que-horas-sao']
};

export function pickRelatedInteractive(
  post: { id: string; titulo: string; resumo: string; categoria: string },
  tools: ToolItem[],
  games: GameItem[]
): RelatedInteractive {
  const postTokens = new Set(tokenize(`${post.id} ${post.titulo} ${post.resumo} ${post.categoria}`));
  const catSlug = slugifyCategory(post.categoria);
  const preferredIds = CATEGORY_INTERACTIVE_AFFINITY[catSlug] || [];

  const candidates: Array<{ item: RelatedInteractive; score: number }> = [];

  for (const t of tools) {
    const tokens = new Set(tokenize(`${t.id} ${t.titulo} ${t.desc} ${(t.tags || []).join(' ')}`));
    let score = 0;
    for (const tk of postTokens) {
      if (tokens.has(tk)) score += 3;
    }
    const prefIdx = preferredIds.indexOf(t.id);
    if (prefIdx !== -1) score += 5 - prefIdx * 0.5;
    score += stableHash(post.id, t.id) * 0.8;
    candidates.push({
      item: { kind: 'Ferramenta', titulo: t.titulo, desc: t.desc, link: t.link },
      score
    });
  }

  for (const g of games) {
    const tokens = new Set(tokenize(`${g.id} ${g.titulo} ${g.desc} ${(g.tags || []).join(' ')}`));
    let score = 0;
    for (const tk of postTokens) {
      if (tokens.has(tk)) score += 3;
    }
    const prefIdx = preferredIds.indexOf(g.id);
    if (prefIdx !== -1) score += 5 - prefIdx * 0.5;
    score += stableHash(post.id, g.id) * 0.8;
    candidates.push({
      item: { kind: 'Jogo', titulo: g.titulo, desc: g.desc, link: g.link },
      score
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].item;
}

export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\/script/gi, '<\\/script');
}
