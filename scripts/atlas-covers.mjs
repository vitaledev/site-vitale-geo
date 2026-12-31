// Original illustrations using Natural Earth outlines from world-atlas.
import {geoPath,geoOrthographic,geoMercator,geoGraticule10,geoEqualEarth} from 'd3-geo';
import {feature} from 'topojson-client';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import sharp from 'sharp';
const atlas=JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json'));
const countries=feature(atlas,atlas.objects.countries);
const navy='#0a192f', paper='#fffbef', sage='#a8c3a6', red='#c8102e', blue='#7ca7c0', sun='#edb44d';
const palette=[['#cddbc5',navy,paper],[navy,paper,blue],['#ecd9b9',navy,paper],['#bad6dc',navy,paper],['#8c2938',paper,'#e39b6b'],['#234d52',paper,sage]];
const seq=n=>Array.from({length:n},(_,i)=>i);
const path=(d,fill='none',stroke='none',w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
const dot=(x,y,r,c,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const group=(transform,inside,opacity=1)=>'<g transform="'+transform+'" opacity="'+opacity+'">'+inside+'</g>';
const label=(x,y,t,size,color)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="'+size+'" fill="'+color+'">'+t+'</text>';
const svg=(body,w=640,h=360)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
const contours=seq(28).map(i=>path('M'+(110+i*10)+' -30 C'+(340+i*4)+' 105 '+(40+i*10)+' 150 '+(245+i*8)+' 205 S'+(330+i*7)+' 330 '+(400+i*11)+' 410','none','#799c82',1.1)).join('');
writeFileSync('public/assets/terrain.svg',svg(group('translate(0 -12)',contours,.32),600,360));
const country=(id,x,y,w,h,c,s='none')=>{
  const f=countries.features.find(f=>Number(f.id)===id);
  const p=geoMercator().fitExtent([[x-w/2,y-h/2],[x+w/2,y+h/2]],f);
  return path(geoPath(p)(f),c,s,2);
};
function globe(x,y,r,lon,land,ocean){
  const p=geoOrthographic().rotate([lon,-15,-14]).scale(r).translate([x,y]);
  const shape=geoPath(p).digits(1);
  return dot(x,y,r,ocean)+path(shape(countries),land,ocean,.8)+group('',path(shape(geoGraticule10()),'none',navy,.7),.25);
}
const clock=(x,y,r,h,m=0)=>group('translate('+x+' '+y+')',dot(0,0,r,paper,navy,6)+seq(12).map(i=>group('rotate('+i*30+')',box(-2,8-r,4,12,navy))).join('')+group('rotate('+h*30+')',box(-5,-r*.57,10,r*.57,navy,4))+group('rotate('+m*6+')',box(-3,-r*.82,6,r*.96,red,3))+dot(0,0,8,navy));
const flag=(x,y,colors,angle=0)=>group('translate('+x+' '+y+') rotate('+angle+')',box(-108,-75,216,150,paper,3)+colors.map((c,i)=>box(-102+i*204/colors.length,-69,204/colors.length,138,c)).join(''));
const pin=(x,y)=>group('translate('+x+' '+y+')',path('M0 0Q-29 -30 -29 -48A29 29 0 1 1 29 -48Q29 -30 0 0',red,paper,3)+dot(0,-48,10,paper));
const route=(x,y,X,Y,color)=>path('M'+x+' '+y+' Q320 -60 '+X+' '+Y,'none',color,5)+dot(x,y,9,red,paper,4)+dot(X,Y,9,red,paper,4);
function regional(ids,colors){
  const region={type:'FeatureCollection',features:ids.map(id=>countries.features.find(f=>Number(f.id)===id))};
  const p=geoPath(ids.includes(250)
    ? geoMercator().center([7,48]).scale(520).translate([320,180])
    : geoMercator().fitExtent([[40,24],[600,336]],region));
  return region.features.map((f,i)=>path(p(f),colors[i],paper,2)).join('');
}
function draw(id,i,game){
  const [bg,ink,tint]=palette[(i+(game?3:0))%palette.length];
  const world=(r=195,lon=38,x=320,y=185)=>globe(x,y,r,lon,sage,'#264760');
  const backdrop=group('',path(geoPath(geoEqualEarth().scale(164).translate([315,190]))(countries),ink,bg,1),.14);
  const ctr=group('translate(-70 -60) scale(1.45)',contours,.42);
  const axis=path('M60 180 H580 M320 20 V340','none',ink,2);
  const marks=group('',axis,.3);
  const card=(c,angle)=>group('rotate('+angle+' 320 180)',box(215,46,210,268,c,12));
  const stripes=(a,b)=>flag(200,150,a,-9)+flag(435,210,b,8);
  const passport=group('rotate(-12 294 180)',box(201,44,190,266,'#6d1530',10)+box(212,45,3,262,sun)+label(298,100,'PASSAPORTE',20,sun)+globe(298,179,55,52,sun,'#6d1530')+box(278,265,40,12,sun,2));
  let art;
  switch(id){
    case 'quantos-cabem': art=country(76,262,180,360,305,navy)+seq(12).map(j=>country(620,420+j%4*40,87+Math.floor(j/4)*84,50,72,j===0?red:paper,navy)).join('');break;
    case 'linhas-do-globo': art=world(162,18,320,180)+path('M172 135Q320 154 468 135','none',paper,3.5)+path('M158 180Q320 202 482 180','none',red,5)+path('M172 225Q320 245 468 225','none',paper,3.5)+path('M320 18Q346 180 320 342','none',sun,3.5)+dot(320,188,10,red,paper,3);break;
    case 'rumo-da-bussola': art=world(156,35,235,180)+route(178,236,302,102,paper)+pin(178,236)+group('translate(475 180)',dot(0,0,104,paper,navy,6)+dot(0,0,76,'none',sage,2)+seq(8).map(j=>group('rotate('+j*45+')',box(-2,-98,4,14,j===0?red:navy))).join('')+group('rotate(32)',path('M0 -72 L14 0 L-14 0 Z',red)+path('M0 64 L14 0 L-14 0 Z',navy))+dot(0,0,10,navy,paper,3));break;
    case 'comparador-paises':art=country(76,264,181,360,305,sage,paper)+group('',country(304,378,173,205,234,red,paper),.89);break;
    case 'que-horas-sao':art=world(216,30,230,222)+clock(441,176,115,10,10);break;
    case 'calculadora-fuso':art=clock(204,180,100,3)+clock(436,180,100,9);break;
    case 'gerador-abnt':art=card(navy,-14)+card(paper,5)+seq(6).map(j=>box(246,149+j*21,j===5?89:140,5,navy)).join('')+label(271,147,'“',96,red);break;
    case 'calculadora-distancia':art=world(328,15,325,380)+route(117,224,524,145,paper)+label(322,48,'km',32,ink);break;
    case 'duelo-antipodas':art=world(138,55,155,165)+world(138,-125,487,195)+label(320,196,'VS',46,ink);break;
    case 'calculadora-antipodas':art=world(126,50,158,179)+world(126,-130,482,179)+path('M158 180H482','none',paper,4)+pin(158,181)+pin(482,181);break;
    case 'rotas-extremas':art=world(165,-105)+group('rotate(-27 320 180)','<ellipse cx="320" cy="180" rx="278" ry="65" fill="none" stroke="'+ink+'" stroke-width="5"/>'+dot(590,166,12,red));break;
    case 'radar-microestados':art=country(380,284,172,310,290,ink)+path('M407 218L508 314','none',navy,25)+dot(367,170,88,paper,navy,13)+pin(367,196);break;
    case 'paradoxo-linha-costa':art=country(826,290,173,440,494,ink)+path('M362 0L324 81L392 172L430 271L380 359','none',red,5)+[[324,81],[392,172],[430,271]].map(([x,y])=>dot(x,y,10,red,paper,3)).join('');break;
    case 'simulador-nivel-mar':art=dot(432,108,65,sun)+seq(13).map(j=>box(60+j*40,205-((j*67)%145),32,200,navy)).join('')+[blue,'#37728d','#164561'].map((c,j)=>group('translate(0 '+j*34+')',path('M0 200 Q90 153 200 200T400 200T640 200V360H0Z',c))).join('');break;
    case 'horarios-russia':art=path(geoPath(geoMercator().rotate([-100,0]).fitExtent([[24,22],[616,310]],countries.features.find(f=>+f.id===643)))(countries.features.find(f=>+f.id===643)),ink)+[2,6,11].map((h,j)=>clock(158+j*162,207-j*22,58,h)).join('');break;
    case 'alternador-projecoes':art=[geoMercator(),geoEqualEarth()].map((p,j)=>path(geoPath(p.scale(45).translate([164+313*j,180]))(countries),ink,tint,.6)+path(geoPath(p)(geoGraticule10()),'none',ink,.4)).join('');break;
    case 'fronteiras':art=regional([76,68,604,170,862,600,858,32,152],[red,sage,navy,blue,navy,navy,blue,sage,navy]);break;
    case 'rota-de-fronteiras':art=world(305,-20,315,304)+route(160,245,481,235,paper)+pin(481,235);break;
    case 'graus-fronteiras':art=[76,32,152].map((n,j)=>country(n,144+180*j,180,185,222,j===1?red:ink)).join('')+path('M144 215L324 143L504 215','none',sun,5)+[144,324,504].map((x,j)=>dot(x,j===1?143:215,10,paper,navy,3)).join('');break;
    case 'bandeiras-gemeas':art=game?group('translate(320 180)',box(-226,-75,209,150,paper)+box(-226,-75,209,75,red)+box(17,-75,209,150,red)+box(17,-75,209,75,paper)):stripes(['#002665',sun,'#ce1126'],['#002b7f',sun,'#ce1126']);break;
    case 'verificador-tomadas':art=dot(215,180,108,paper,navy,6)+dot(178,180,14,navy)+dot(252,180,14,navy)+group('rotate(24 435 180)',box(390,76,14,78,ink)+box(455,76,14,78,ink)+box(354,136,151,106,navy,23)+box(419,230,23,180,navy));break;
    case 'gerador-passaporte':art=passport+group('rotate(14 438 212)',dot(438,212,76,paper,navy,5)+dot(438,212,61,'none',red,2)+label(438,222,'BRASIL',28,navy));break;
    case 'forca-passaportes':art=(id==='forca-passaportes'?card(navy,26):'')+passport+group('rotate(16 432 217)',dot(432,217,65,paper,red,6)+dot(432,217,55,'none',red,2)+path('M405 217L424 235L461 193','none',red,10));break;
    case 'simbolos-bandeiras':art=flag(320,180,[paper],0)+dot(320,180,47,red)+label(502,214,'?',111,ink);break;
    case 'criador-bandeiras':art=flag(306,175,[navy,navy,navy],-6)+dot(306,175,43,sun)+[red,paper,sage,sun,navy].map((c,j)=>dot(211+j*52,287,19,c,ink,2)).join('');break;
    case 'decodificador-bandeiras':art=flag(290,175,[navy,sage,red],-4)+dot(290,175,42,paper,navy,4)+path('M290 85V265M170 175H410','none',sun,3)+[red,paper,sage,navy].map((c,j)=>box(445,95+j*46,115,32,c,6)).join('');break;
    case 'filtro-cores-proporcoes':art=group('translate(80 96)',box(0,0,126,126,red,6)+box(52,24,22,78,paper)+box(24,52,78,22,paper)+label(63,156,'1:1',22,ink))+group('translate(254 96)',path('M0 0L92 58H36L102 126H0Z',navy,red,4)+dot(29,94,11,paper)+label(50,156,'NEPAL',20,ink))+group('translate(402 118)',box(0,0,164,64,paper,4)+path('M48 0H164V64H48L38 56L48 48L38 40L48 32L38 24L48 16L38 8Z',navy)+label(82,134,'11:28',22,red))+[red,navy,sage,paper,sun,'#7C47EE'].map((c,j)=>dot(170+j*60,296,19,c,ink,2)).join('');break;
    case 'auditor-bandeiras':art=group('translate(76 68)',box(0,0,224,218,paper,14)+box(22,22,180,108,bg,8)+dot(112,76,28,red)+label(58,178,'9.8',42,navy)+box(112,152,92,28,sage,6)+label(158,171,'APROVADA',13,navy))+group('translate(340 68)',box(0,0,224,218,paper,14)+box(22,22,180,108,navy,8)+dot(112,76,22,paper,red,3)+box(78,104,68,8,paper,2)+label(58,178,'2.4',42,red)+box(112,152,92,28,red,6)+label(158,171,'REPROVADA',12,paper));break;
    case 'fuso-solar-real':case 'luz-solar':art=dot(326,155,105,sun)+world(330,-20,320,510)+ (id==='fuso-solar-real'?clock(435,203,78,12,15):path('M0 180H640','none',ink,4));break;
    case 'simulador-blocos':art=regional([620,724,250,276,826,56,528,380,756,40,616,203,348,191,705,703],[navy,sage,red,navy,sage,blue,blue,blue,sage,red,sage,blue,navy,red,navy,blue]);break;
    case 'fusao-paises':art=country(724,246,160,277,198,ink)+country(620,448,212,114,200,red)+label(344,205,'+',56,sun);break;
    case 'indice-big-mac':art=box(193,90,254,166,sun,80)+[navy,sage,red,navy].map((c,j)=>box(181,150+j*25,278,22,c,10)).join('')+box(194,250,252,30,sun,12)+dot(447,230,57,paper,navy,5)+label(447,249,'$',62,navy);break;
    case 'densometro-mundial':art=country(76,315,180,420,320,navy)+seq(150).map(j=>dot(120+j%25*17,110+Math.floor(j/25)*25,3+j%5,j%3?sun:red)).join('');break;
    case 'polo-inacessibilidade':case 'onde-fica':art=world(240,game?55:-125)+[45,85,132].map(r=>dot(320,180,r,'none',paper,2)).join('')+pin(320,180);break;
    case 'gargalos-maritimos':art=path('M0 0H640V230L326 145L0 246Z',sage,navy)+path('M0 360V315L324 210L640 300V360Z',sage,navy)+path('M40 274L322 179L603 260','none',red,5)+dot(322,179,11,red,paper,3);break;
    case 'indice-ilhamento':art=regional([76,68,604,600,858,32,152],[sage,red,navy,red,sage,navy,blue]);break;
    case 'mar-ou-encravado':art=regional([710,426],[navy,red])+label(509,214,'?',131,ink);break;
    case 'fronteiras-estranhas':art=regional([710,426,748,516,72,716,508],[navy,red,sun,blue,sage,blue,sage]);break;
    case 'caca-ao-enclave':art=country(710,326,180,405,300,ink)+dot(415,210,59,'none',red,4)+pin(415,210);break;
    case 'nomes-literais':art=game?world(147,-45)+label(320,191,'Terra Verde?',50,paper):country(304,241,188,300,310,'#476d52',paper)+label(427,184,'Terra',49,ink)+label(427,235,'Verde',49,ink);break;
    case 'piramides-etarias':art=seq(12).map(j=>{const w=30+Math.sin(j/6)*180;return box(314-w,42+j*24,w,19,navy)+box(326,42+j*24,w*.86,19,red)}).join('');break;
    case 'reconhecimento-territorios':art=world(180,15,240,185)+box(370,58,210,244,paper,12)+seq(4).map(j=>box(392,86+j*54,166,10,navy,4)+box(392,102+j*54,[145,98,42,14][j],10,j===3?red:sage,4)).join('')+pin(278,142);break;
    case 'quem-tem-mais-vizinhos':art=regional([76,68,604,170,862,600,858,32,328],[red,sage,sage,sage,sage,sage,sage,sage,sage])+[[320,180,220,115],[320,180,430,108],[320,180,460,235],[320,180,240,260],[320,180,175,185]].map(([x1,y1,x2,y2])=>path('M'+x1+' '+y1+'L'+x2+' '+y2,'none',paper,3)+dot(x2,y2,7,navy,paper,2)).join('')+dot(320,180,12,red,paper,3);break;
    case 'territorios-ultramarinos':art=country(304,222,171,255,294,paper,navy)+route(254,211,465,201,ink)+group('translate(460 180) rotate(8)',box(-108,-80,216,160,paper)+box(-104,-76,208,152,red)+box(-43,-76,22,152,paper)+box(-104,-11,208,22,paper));break;
    case 'bandeiras':art=stripes(['#173d8b',paper,red],['#16754b',paper,red]);break;
    case 'silhueta-pais':case 'pais-secreto':art=country(id==='pais-secreto'?76:380,318,178,335,290,ink)+label(320,221,'?',134,red);break;
    case 'duelo-latitudes':art=world(152)+path('M92 140H540M92 226H540','none',paper,4)+pin(260,141)+pin(403,227);break;
    case 'duelo-longitudes':art=world(152,-30)+path('M254 44V316M396 44V316','none',paper,4)+pin(254,195)+pin(396,135);break;
    case 'duelo-distancias':art=world(152,25)+route(165,210,320,125,paper)+route(165,210,485,235,sun)+pin(165,210);break;
    case 'moedas-do-mundo':art=['€','$','¥'].map((n,j)=>dot(174+j*146,147+(j%2)*60,85,sun,navy,6)+label(174+j*146,174+(j%2)*60,n,88,navy)).join('');break;
    case 'pratos-do-mundo':art=dot(320,180,138,paper,navy,5)+world(102,-105)+path('M118 76V286 M95 76V140H139V76 M523 76V286L508 180Z','none',ink,10);break;
    case 'idiomas-do-mundo':art=box(78,68,248,132,navy,26)+label(202,151,'Olá!',64,paper)+box(300,155,260,142,paper,32)+label(430,241,'Hello!',59,navy);break;
    case 'mao-inglesa':art=path('M35 360L251 0H389L605 360Z',navy)+path('M320 0V360','none',paper,5)+label(228,251,'↑',143,paper)+label(409,250,'↓',143,sun);break;
    case 'rei-ou-republica':art=path('M190 95L264 156L320 65L378 156L450 95L422 245H218Z',sun,navy,5)+box(217,258,206,16,navy,4)+dot(320,192,18,red);break;
    case 'fuso-fracionado':art=clock(225,180,119,5,45)+label(464,199,'+5:45',62,ink);break;
    case 'maior-menor':art=country(76,171,182,220,260,ink)+country(32,476,182,206,260,red)+label(320,202,'>',80,ink);break;
    case 'conexoes-geograficas':art=world(156,55)+[[211,143],[299,253],[400,205],[385,97]].map(([x,y])=>path('M317 167L'+x+' '+y,'none',paper,5)+dot(x,y,12,sun,navy,3)).join('')+dot(317,167,17,red,paper,4);break;
    case 'quebra-cabeca-cartografico':art=country(76,307,180,320,300,navy)+path('M122 155H482 M315 25V335','none',bg,8)+dot(316,155,30,red,paper,5);break;
    case 'vizinho-intruso':art=[76,32,68,152].map((id,j)=>group('rotate('+(j===3?12:0)+' 400 245)',box(169+j%2*156,33+Math.floor(j/2)*151,144,140,j===3?red:navy,8)+country(id,241+j%2*156,102+Math.floor(j/2)*151,116,110,paper))).join('');break;
    case 'ordem-cartografica':art=[620,724,76].map((n,j)=>country(n,140+j*177,182,100+j*55,118+j*57,j===1?red:ink)+label(140+j*177,316,j+1,34,ink)).join('');break;
    case 'speed-capital':case 'capitais':art=world(168,17)+pin(318,142)+(id==='speed-capital'?clock(435,216,86,12,10):label(320,248,'?',108,paper));break;
    case 'quiz':art=world(149,-10)+label(320,254,'?',222,paper);break;
    default:throw Error(id);
  }
  return svg(box(0,0,640,360,bg)+(i%3===0?backdrop:i%3===1?marks:ctr)+art);
}
for(const [section,type] of [['jogos','games'],['ferramentas','tools']]){
  const files=Array.from(readFileSync('src/data/'+type+'.ts','utf8').matchAll(/id: "([\w-]+)"/g));
  const out='public/assets/img/atlas/'+section;
  mkdirSync(out,{recursive:true});
  for (const [i,[,id]] of files.entries()){
    await sharp(Buffer.from(draw(id,i,section==='jogos')),{density:144}).resize(960).webp({quality:88}).toFile(out+'/'+id+'.webp');
  }
}
