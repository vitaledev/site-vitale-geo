import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getBlogPosts } from './blog-content.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.join(__dirname, '..');
const outputRssRoot = path.join(rootDir, 'rss.xml');
const outputRssPublic = path.join(rootDir, 'public', 'rss.xml');

// A coleção Markdown alimenta o feed para manter títulos, datas e resumos alinhados ao site.
const blogPosts = getBlogPosts(rootDir);

console.log(`📡 Processando ${blogPosts.length} artigos para o Feed RSS...`);

// Meses em português para converter para Date RFC-822
const meses = {
    'jan': 0, 'fev': 1, 'mar': 2, 'abr': 3, 'mai': 4, 'jun': 5,
    'jul': 6, 'ago': 7, 'set': 8, 'out': 9, 'nov': 10, 'dez': 11
};

function parseDataRfc(str) {
    if (!str) return new Date().toUTCString();
    const parts = str.trim().split(/[\s\-:]+/);
    if (parts.length >= 3) {
        const dia = parseInt(parts[0], 10);
        const mesStr = (parts[1] || '').toLowerCase().slice(0, 3);
        const mes = meses[mesStr] !== undefined ? meses[mesStr] : 9;
        const ano = parseInt(parts[2], 10) || 2026;
        const hora = parseInt(parts[3], 10) || 12;
        const min = parseInt(parts[4], 10) || 0;
        // Compensando fuso de Brasília (UTC-3) para UTC
        const d = new Date(Date.UTC(ano, mes, dia, hora + 3, min));
        return d.toUTCString();
    }
    return new Date().toUTCString();
}

function escapeXml(unsafe) {
    if (!unsafe) return '';
    return unsafe.replace(/[<>&'"]/g, c => {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case '\'': return '&apos;';
            case '"': return '&quot;';
            default: return c;
        }
    });
}

const siteUrl = 'https://www.vitalegeo.com.br';
const feedUrl = `${siteUrl}/rss.xml`;
const lastBuildDate = new Date().toUTCString();

let itemsXml = '';

function inferImageMime(imgUrl) {
    const clean = String(imgUrl || '').split('?')[0].toLowerCase();
    if (clean.endsWith('.webp')) return 'image/webp';
    if (clean.endsWith('.png')) return 'image/png';
    if (clean.endsWith('.svg')) return 'image/svg+xml';
    return 'image/jpeg';
}

for (const post of blogPosts) {
    let postLink = post.link || '';
    if (!postLink.startsWith('http')) {
        postLink = `${siteUrl}/blog/${postLink.replace(/^\//, '')}`;
        if (!postLink.endsWith('/')) postLink += '/';
    }

    const pubDate = parseDataRfc(post.data);
    const tituloEscaped = escapeXml(post.titulo);
    const categoriaEscaped = escapeXml(post.categoria || 'Geopolítica');
    const resumo = post.resumo || '';
    const imagem = post.img
        ? (post.img.startsWith('http') ? post.img : `${siteUrl}${post.img.startsWith('/') ? '' : '/'}${post.img}`)
        : `${siteUrl}/assets/img/publisher/logo-publisher-square-1000.png`;
    const mimeType = inferImageMime(imagem);

    itemsXml += `    <item>
      <title>${tituloEscaped}</title>
      <link>${postLink}</link>
      <guid isPermaLink="true">${postLink}</guid>
      <description><![CDATA[${resumo}]]></description>
      <content:encoded><![CDATA[<p>${resumo}</p><p><a href="${postLink}">Leia a investigação completa no VitaleGeo</a></p>]]></content:encoded>
      <category>${categoriaEscaped}</category>
      <pubDate>${pubDate}</pubDate>
      <enclosure url="${escapeXml(imagem)}" type="${mimeType}" length="102400" />
      <media:content url="${escapeXml(imagem)}" medium="image" type="${mimeType}" />
    </item>\n`;
}

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
     xmlns:atom="http://www.w3.org/2005/Atom" 
     xmlns:media="http://search.yahoo.com/mrss/"
     xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>VitaleGeo | Geopolítica, Fronteiras &amp; Cartografia</title>
    <link>${siteUrl}</link>
    <description>Investigações territoriais, anomalias de fronteiras, rotas navais estratégicas e posts geopolíticos documentados.</description>
    <language>pt-BR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteUrl}/assets/img/publisher/logo-publisher-square-1000.png</url>
      <title>VitaleGeo</title>
      <link>${siteUrl}</link>
      <width>144</width>
      <height>144</height>
    </image>
${itemsXml}  </channel>
</rss>`;

// Salva na raiz
fs.writeFileSync(outputRssRoot, rssXml, 'utf8');
console.log(`✅ Feed RSS gerado com sucesso na raiz: ${outputRssRoot}`);

// Salva na pasta public se ela existir
if (fs.existsSync(path.join(rootDir, 'public'))) {
    fs.writeFileSync(outputRssPublic, rssXml, 'utf8');
    console.log(`✅ Feed RSS sincronizado em public/: ${outputRssPublic}`);
}

// Salva na pasta dist se ela existir
const outputRssDist = path.join(rootDir, 'dist', 'rss.xml');
if (fs.existsSync(path.join(rootDir, 'dist'))) {
    fs.writeFileSync(outputRssDist, rssXml, 'utf8');
    console.log(`✅ Feed RSS sincronizado em dist/: ${outputRssDist}`);
}
