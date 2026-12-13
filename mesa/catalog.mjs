import {readFileSync as read,writeFileSync as write} from 'node:fs';
const {articles,games,tools}=JSON.parse(read('dist/ai-index.json'));
const videos=JSON.parse(read('src/data/videos.ts','utf8').split('videosLongos: VideoItem[] = ')[1].split(';')[0]);
const shorts=JSON.parse(read('src/data/videos.ts','utf8').split('videosShorts: VideoItem[] = ')[1].split(';')[0]);
const clean=s=>s.replace('https://www.vitalegeo.com.br','');
const slim=({title,url,image,category,readingTime,tags,summary,description})=>({title,url:clean(url),category,readingTime,tags,description:description||summary,
  original:image?.startsWith('https://upload.wikimedia.org/')?image:undefined,
  image:image && clean(image).startsWith('/') ? clean(image).replace(/\/assets\/img\/blog\/(.+\.(?:png|jpe?g|webp))$/i,'/assets/atlas/640-$1.webp'):null});
const countries=JSON.parse(read('src/data/cerebro-geo/paises.json')).map(({nome,iso2,continente,capital,lat,lng,area_km2})=>({nome,iso2,continente,capital,lat,lng,area_km2})).sort((a,b)=>a.nome.localeCompare(b.nome,'pt'));
write('dist/mesa/catalog.json',JSON.stringify({paises:countries,artigos:articles.map(slim),jogos:games.map(slim),ferramentas:tools.map(slim),videos:[...videos,...shorts].map(({titulo,id,link},i)=>({title:titulo,url:link,id,category:i<videos.length?'Documentários':'Shorts'}))}));
console.log(countries.length,videos.length);
