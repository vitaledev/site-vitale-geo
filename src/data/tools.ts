export interface ToolItem {
  id: string;
  titulo: string;
  desc: string;
  icon: string;
  cover: string;
  link: string;
  categoria: string;
  badge?: string;
  tags?: string[];
}

export const toolsDB: ToolItem[] = [
  {
    id: "quantos-cabem",
    titulo: "Quantos Cabem? (Comparador de Áreas)",
    desc: "Descubra visualmente quantas vezes um país ou estado cabe dentro de outro território com preenchimento em blocos.",
    icon: "ph-bold ph-squares-four",
    cover: "/assets/img/atlas/ferramentas/quantos-cabem.webp",
    link: "/ferramentas/quantos-cabem/",
    categoria: "Projeções & Território",
    badge: "COMPARADOR",
    tags: ["dimensao", "tamanho", "area", "comparador", "territorio", "brasil", "superficie", "blocos"]
  },
  {
    id: "comparador-paises",
    titulo: "Qual o Real Tamanho dos Países?",
    desc: "Compare o tamanho real dos territórios de cada país no mapa e descubra a distorção da projeção de Mercator.",
    icon: "ph-bold ph-globe-stand",
    cover: "/assets/img/atlas/ferramentas/comparador-paises.webp",
    link: "/ferramentas/comparador-paises/",
    categoria: "Projeções & Território",
    badge: "PROJEÇÃO",
    tags: ["mercator", "distorcao", "projecao", "tamanho real", "paises", "area", "mapa", "groenlandia"]
  },
  {
    id: "que-horas-sao",
    titulo: "Que Horas São no Mundo? (Conversor por País)",
    desc: "Descubra que horas são em qualquer país do mundo em tempo real, veja a diferença de fuso para Brasília e simule reuniões.",
    icon: "ph-bold ph-globe-hemisphere-east",
    cover: "/assets/img/atlas/ferramentas/que-horas-sao.webp",
    link: "/ferramentas/que-horas-sao/",
    categoria: "Tempo & Fusos",
    badge: "198 PAÍSES",
    tags: ["que horas sao", "horario mundial", "fuso horario", "conversor de horas", "relogio mundial", "diferenca de horario", "japao", "estados unidos", "portugal", "alemanha", "paises"]
  },

  {
    id: "calculadora-fuso",
    titulo: "Fuso Horário Global",
    desc: "Calculadora de fusos horários, meridianos internacionais e diferença horária entre capitais.",
    icon: "ph-bold ph-clock",
    cover: "/assets/img/atlas/ferramentas/calculadora-fuso.webp",
    link: "/ferramentas/calculadora-fuso/",
    categoria: "Tempo & Fusos",
    badge: "HORÁRIO",
    tags: ["fuso horario", "meridianos", "greenwich", "utc", "relogio", "tempo", "hora mundial", "capitais"]
  },
  {
    id: "gerador-abnt",
    titulo: "Gerador de Citações ABNT",
    desc: "Citações e referências cartográficas rápidas no formato acadêmico ABNT para mapas, atlas e artigos.",
    icon: "ph-bold ph-quotes",
    cover: "/assets/img/atlas/ferramentas/gerador-abnt.webp",
    link: "/ferramentas/gerador-abnt/",
    categoria: "Ciência & Pesquisa",
    badge: "ACADÊMICO",
    tags: ["abnt", "citacoes", "referencias", "bibliografia", "academico", "mapas", "normas", "tcc"]
  },
  {
    id: "calculadora-distancia",
    titulo: "Medidor Geodésico de Distância",
    desc: "Descubra a distância ortodrômica real entre quaisquer dois pontos do globo terrestre sobre o elipsoide WGS84.",
    icon: "ph-bold ph-path",
    cover: "/assets/img/atlas/ferramentas/calculadora-distancia.webp",
    link: "/ferramentas/calculadora-distancia/",
    categoria: "Geodésia & Rotas",
    badge: "DISTÂNCIA",
    tags: ["distancia", "geodesia", "ortodromia", "haversine", "km", "cidades", "globo", "coordenadas"]
  },
  {
    id: "calculadora-antipodas",
    titulo: "Calculador de Antípodas",
    desc: "Veja onde você sairia se atravessasse a Terra em linha reta pelo centro exato do planeta.",
    icon: "ph-bold ph-globe-hemisphere-west",
    cover: "/assets/img/atlas/ferramentas/calculadora-antipodas.webp",
    link: "/ferramentas/calculadora-antipodas/",
    categoria: "Geodésia & Rotas",
    badge: "COORDENADAS",
    tags: ["antipodas", "outro lado do mundo", "coordenadas", "diametro", "globo", "terra", "mar"]
  },
  {
    id: "rotas-extremas",
    titulo: "Rotas em Linha Reta no Globo",
    desc: "Compare a menor distância esférica com a distorção do mapa plano e veja a maior rota marítima do mundo.",
    icon: "ph-bold ph-compass",
    cover: "/assets/img/atlas/ferramentas/rotas-extremas.webp",
    link: "/ferramentas/rotas-extremas/",
    categoria: "Geodésia & Rotas",
    badge: "ROTAS",
    tags: ["rotas", "linha reta", "navegacao", "maritima", "loxodromia", "ortodromia", "circulo maximo", "oceanos"]
  },
  {
    id: "radar-microestados",
    titulo: "Radar de Microestados & Áreas Reais",
    desc: "Compare o tamanho real dos 18 menores países soberanos do mundo com o Parque Ibirapuera, Copacabana e cidades brasileiras.",
    icon: "ph-bold ph-magnifying-glass-plus",
    cover: "/assets/img/atlas/ferramentas/radar-microestados.webp",
    link: "/ferramentas/radar-microestados/",
    categoria: "Projeções & Território",
    badge: "MICROESTADOS",
    tags: ["microestados", "menores paises", "vaticano", "monaco", "dimensao", "ibirapuera", "copacabana", "san marino"]
  },
  {
    id: "paradoxo-linha-costa",
    titulo: "O Paradoxo da Linha de Costa",
    desc: "Descubra por que é impossível medir o litoral exato de um país e simule o efeito fractal de Mandelbrot com réguas interativas.",
    icon: "ph-bold ph-chart-line-up",
    cover: "/assets/img/atlas/ferramentas/paradoxo-linha-costa.webp",
    link: "/ferramentas/paradoxo-linha-costa/",
    categoria: "Ciência & Pesquisa",
    badge: "CIÊNCIA",
    tags: ["linha de costa", "litoral", "fractal", "mandelbrot", "morfologia", "regua", "fronteira", "paradoxo"]
  },
  {
    id: "simulador-nivel-mar",
    titulo: "Simulador de Elevação do Nível do Mar",
    desc: "Simule a elevação dos oceanos de +1m até +70m e veja quais litorais, ilhas e cidades do Brasil e do mundo ficariam submersos.",
    icon: "ph-bold ph-waves",
    cover: "/assets/img/atlas/ferramentas/simulador-nivel-mar.webp",
    link: "/ferramentas/simulador-nivel-mar/",
    categoria: "Ciência & Clima",
    badge: "CLIMA & COSTAS",
    tags: ["nivel do mar", "elevacao", "inundacao", "clima", "aquecimento global", "litoral", "brasil", "recife", "rio de janeiro", "holanda", "oceanos", "ipcc"]
  },
  {
    id: "horarios-russia",
    titulo: "Que horas são na Rússia?",
    desc: "Veja a hora atual nas 11 zonas de horário russas e compare cada cidade com Brasília.",
    icon: "ph-bold ph-clock-countdown",
    cover: "/assets/img/atlas/ferramentas/horarios-russia.webp",
    link: "/ferramentas/horarios-russia/",
    categoria: "Tempo & Fusos",
    badge: "RÚSSIA",
    tags: ["horario russia", "que horas são na rússia", "fusos horários", "moscou", "brasilia", "diferença de horário"]
  },
  {
    id: "alternador-projecoes",
    titulo: "Alternador de Projeções Cartográficas",
    desc: "Compare o mapa-múndi sob 8 projeções (Mercator, Peters, Robinson, Globo 3D), veja as elipses de Tissot e descubra a distorção real dos continentes.",
    icon: "ph-bold ph-globe-stand",
    cover: "/assets/img/atlas/ferramentas/alternador-projecoes.webp",
    link: "/ferramentas/alternador-projecoes/",
    categoria: "Projeções & Território",
    badge: "PROJEÇÃO & TISSOT",
    tags: ["projecao", "mercator", "peters", "robinson", "tissot", "globo 3d", "cartografia", "distorcao", "mapa"]
  },
  {
    id: "graus-fronteiras",
    titulo: "Graus de Separação de Fronteiras",
    desc: "Calcule o menor caminho terrestre entre quaisquer dois países do planeta e visualize as fronteiras cruzadas no mapa.",
    icon: "ph-bold ph-signpost",
    cover: "/assets/img/atlas/ferramentas/graus-fronteiras.webp",
    link: "/ferramentas/graus-fronteiras/",
    categoria: "Geodésia & Rotas",
    badge: "FRONTEIRAS",
    tags: ["fronteiras", "caminho terrestre", "graus de separacao", "vizinhos", "rota terrestre", "geopolitica", "guiana francesa", "paises"]
  },
  {
    id: "bandeiras-gemeas",
    titulo: "Comparador de Bandeiras Gêmeas",
    desc: "Coloque bandeiras quase idênticas sob a lupa de sobreposição, compare matizes em HEX, proporções oficiais e distância entre países.",
    icon: "ph-bold ph-flag",
    cover: "/assets/img/atlas/ferramentas/bandeiras-gemeas.webp",
    link: "/ferramentas/bandeiras-gemeas/",
    categoria: "Vexilologia & Bandeiras",
    badge: "BANDEIRAS",
    tags: ["bandeiras", "vexilologia", "chade", "romenia", "indonesia", "monaco", "irlanda", "costa do marfim", "comparador", "cores hex"]
  },
  {
    id: "verificador-tomadas",
    titulo: "Verificador Universal de Tomadas & Voltagem",
    desc: "Descubra se o seu plugue encaixa, veja o desenho da tomada (IEC A–O), a voltagem e se você precisa de adaptador ou transformador em 198 países.",
    icon: "ph-bold ph-plug",
    cover: "/assets/img/atlas/ferramentas/verificador-tomadas.webp",
    link: "/ferramentas/verificador-tomadas/",
    categoria: "Cultura & Viagens",
    badge: "TOMADAS & VOLTS",
    tags: ["tomadas", "voltagem", "adaptador", "transformador", "110v", "220v", "viagem", "padrao iec", "tipo n", "frequencia"]
  },
  {
    id: "forca-passaportes",
    titulo: "Comparador e Rastreador de Força de Passaportes",
    desc: "Veja quais países exigem visto, simule dupla cidadania (como Brasil + Itália ou Portugal) e explore o ranking global de mobilidade no mapa.",
    icon: "ph-bold ph-passport",
    cover: "/assets/img/atlas/ferramentas/forca-passaportes.webp",
    link: "/ferramentas/forca-passaportes/",
    categoria: "Cultura & Viagens",
    badge: "PASSAPORTES",
    tags: ["passaporte", "vistos", "dupla cidadania", "ranking passaportes", "viagem", "isencao de visto", "e-visa", "brasil italia", "mobilidade"]
  },
  {
    id: "criador-bandeiras",
    titulo: "Criador e Estilizador de Bandeiras",
    desc: "Monte bandeiras personalizadas com divisões heráldicas, símbolos vetoriais, auditoria NAVA em tempo real e exportação em SVG e PNG.",
    icon: "ph-bold ph-flag-pennant",
    cover: "/assets/img/atlas/ferramentas/criador-bandeiras.webp",
    link: "/ferramentas/criador-bandeiras/",
    categoria: "Vexilologia & Bandeiras",
    badge: "SVG & PNG",
    tags: ["criador de bandeiras", "flag maker", "bandeira personalizada", "vexilologia", "nava", "heraldica", "svg", "png", "bandeiras"]
  },
  {
    id: "fuso-solar-real",
    titulo: "Fuso Horário Solar Real",
    desc: "Compare o relógio oficial com a posição astronômica do Sol, descubra o meio-dia solar exato e explore anomalias de fuso horário no mapa.",
    icon: "ph-bold ph-sun-horizon",
    cover: "/assets/img/atlas/ferramentas/fuso-solar-real.webp",
    link: "/ferramentas/fuso-solar-real/",
    categoria: "Tempo & Fusos",
    badge: "FUSO SOLAR",
    tags: ["fuso solar", "horario solar", "meio dia solar", "astronomia", "meridiano", "desvio horario", "espanha", "china", "brasil"]
  },
  {
    id: "gerador-passaporte",
    titulo: "Gerador de Passaporte & Carimbos",
    desc: "Monte seu passaporte ilustrativo com até 6 carimbos consulares, código ICAO MRZ, rota geodésica no mapa e exportação em SVG e PNG.",
    icon: "ph-bold ph-stamp",
    cover: "/assets/img/atlas/ferramentas/gerador-passaporte.webp",
    link: "/ferramentas/gerador-passaporte/",
    categoria: "Cultura & Viagens",
    badge: "SVG & PNG",
    tags: ["passaporte", "carimbos", "viagem", "vistos", "mrz", "rota geodesica", "svg", "png", "roteiro"]
  },
  {
    id: "simulador-blocos",
    titulo: "Simulador de Superpotências & Blocos",
    desc: "Monte sua própria superpotência ou simule BRICS+, OTAN, UE e Mercosul somando PIB, população, área e efetivo militar no ranking mundial.",
    icon: "ph-bold ph-buildings",
    cover: "/assets/img/atlas/ferramentas/simulador-blocos.webp",
    link: "/ferramentas/simulador-blocos/",
    categoria: "Geopolítica & Blocos",
    badge: "SIMULADOR",
    tags: ["blocos economicos", "superpotencias", "brics", "otan", "mercosul", "uniao europeia", "pib", "populacao", "geopolitica", "ranking"]
  },
  {
    id: "luz-solar",
    titulo: "Calculadora de Luz Solar & Noite Polar",
    desc: "Calcule nascer e pôr do sol, duração do dia, crepúsculo, golden hour, Sol da Meia-Noite e Noite Polar em qualquer ponto do globo.",
    icon: "ph-bold ph-sun",
    cover: "/assets/img/atlas/ferramentas/luz-solar.webp",
    link: "/ferramentas/luz-solar/",
    categoria: "Ciência & Clima",
    badge: "LUZ SOLAR",
    tags: ["luz solar", "noite polar", "sol da meia noite", "nascer do sol", "por do sol", "crepusculo", "golden hour", "solsticio", "equinocio", "terminador"]
  },
  {
    id: "indice-big-mac",
    titulo: "O Índice Big Mac Descomplicado",
    desc: "Compare quantos Big Macs, cafés ou litros de gasolina o seu salário compra em 40 países e veja horas no salário mínimo e câmbio PPP.",
    icon: "ph-bold ph-scales",
    cover: "/assets/img/atlas/ferramentas/indice-big-mac.webp",
    link: "/ferramentas/indice-big-mac/",
    categoria: "Geopolítica & Economia",
    badge: "PODER DE COMPRA",
    tags: ["indice big mac", "poder de compra", "ppp", "paridade de compra", "cambio", "salario minimo", "custo de vida", "suica", "dolar", "economia"]
  },
  {
    id: "densometro-mundial",
    titulo: "Densômetro Mundial (E Se Todos Vivessem Aqui?)",
    desc: "Descubra qual território abrigaria toda a humanidade na mesma densidade populacional de Paris, São Paulo, Mônaco, Brasil ou de qualquer país.",
    icon: "ph-bold ph-users-three",
    cover: "/assets/img/atlas/ferramentas/densometro-mundial.webp",
    link: "/ferramentas/densometro-mundial/",
    categoria: "Projeções & Território",
    badge: "DEMOGRAFIA",
    tags: ["densometro mundial", "densidade demografica", "populacao mundial", "8 bilhoes", "equal earth", "area equivalente", "brasil", "paris", "monaco"]
  },
  {
    id: "polo-inacessibilidade",
    titulo: "Bússola do Polo de Inacessibilidade",
    desc: "Calcule a distância geodésica exata de qualquer cidade ou coordenada até o oceano mais próximo, explore o Ponto Nemo e descubra a cidade brasileira mais longe do mar.",
    icon: "ph-bold ph-compass",
    cover: "/assets/img/atlas/ferramentas/polo-inacessibilidade.webp",
    link: "/ferramentas/polo-inacessibilidade/",
    categoria: "Geodésia & Rotas",
    badge: "GEODÉSIA",
    tags: ["polo de inacessibilidade", "distancia ao oceano", "ponto nemo", "dzungaria", "arenapolis", "cuiaba", "bussola", "azimute", "mar", "litoral"]
  },
  {
    id: "gargalos-maritimos",
    titulo: "Radar dos Gargalos Marítimos (Chokepoints)",
    desc: "Explore os 7 principais gargalos navais do planeta (Ormuz, Suez, Malaca, Panamá, Bab el-Mandeb, Bósforo e Gibraltar) e simule bloqueios com desvios e dias extras.",
    icon: "ph-bold ph-anchor",
    cover: "/assets/img/atlas/ferramentas/gargalos-maritimos.webp",
    link: "/ferramentas/gargalos-maritimos/",
    categoria: "Geodésia & Rotas",
    badge: "CHOKEPOINTS",
    tags: ["gargalos maritimos", "chokepoints", "ormuz", "suez", "malaca", "panama", "bab el mandeb", "bosforo", "gibraltar", "rotas navais", "comercio maritimo", "petroleo"]
  },
  {
    id: "indice-ilhamento",
    titulo: "Índice de Ilhamento (Países Sem Litoral)",
    desc: "Mapeie os 44 países soberanos sem litoral e os 2 únicos duplamente encravados (Liechtenstein e Uzbequistão), com rotas até o porto marítimo mais próximo.",
    icon: "ph-bold ph-intersect",
    cover: "/assets/img/atlas/ferramentas/indice-ilhamento.webp",
    link: "/ferramentas/indice-ilhamento/",
    categoria: "Projeções & Território",
    badge: "ENCRAVADOS",
    tags: ["indice de ilhamento", "paises encravados", "duplamente encravados", "paises sem litoral", "liechtenstein", "uzbequistao", "bolivia", "paraguai", "acesso ao mar", "mar caspio"]
  },
  {
    id: "fronteiras-estranhas",
    titulo: "Fronteiras Mais Estranhas do Mundo",
    desc: "Explore 30 anomalias fronteiriças em mapa de ruas, satélite ou planisfério global: enclaves duplos, prédios divididos ao meio, condomínios alternados e terras sem dono.",
    icon: "ph-bold ph-map-pin-line",
    cover: "/assets/img/atlas/ferramentas/fronteiras-estranhas.webp",
    link: "/ferramentas/fronteiras-estranhas/",
    categoria: "Projeções & Território",
    badge: "ANOMALIAS",
    tags: ["fronteiras estranhas", "enclaves", "exclaves", "baarle-nassau", "bir tawil", "ilha dos faisoes", "madha nahwa", "ilhas diomedes", "fronteira da paz", "geopolitica"]
  },
  {
    id: "nomes-literais",
    titulo: "Mapa dos Nomes Literais dos Países",
    desc: "Descubra o significado literal oculto por trás de todos os 198 países no mapa e globo 3D, com língua de origem, raízes históricas e geração de card PNG.",
    icon: "ph-bold ph-translate",
    cover: "/assets/img/atlas/ferramentas/nomes-literais.webp",
    link: "/ferramentas/nomes-literais/",
    categoria: "Cultura & Viagens",
    badge: "ETIMOLOGIA",
    tags: ["nomes literais", "etimologia", "toponimia", "significado dos paises", "brasil", "espanha", "argentina", "japao", "mapa etimologico", "linguas"]
  },
  {
    id: "fusao-paises",
    titulo: "Simulador de Fusão de Países",
    desc: "Una de 2 a 6 países no mapa para calcular a nova capital de equilíbrio, gerar uma bandeira heráldica em SVG e consolidar PIB, população, área e idiomas.",
    icon: "ph-bold ph-unite-square",
    cover: "/assets/img/atlas/ferramentas/fusao-paises.webp",
    link: "/ferramentas/fusao-paises/",
    categoria: "Geopolítica & Blocos",
    badge: "FUSÃO",
    tags: ["fusao de paises", "uniao iberica", "gra colombia", "nova capital", "bandeira heraldica", "pib consolidado", "geopolitica", "historia alternativa"]
  },
  {
    id: "piramides-etarias",
    titulo: "Comparador de Pirâmides Etárias",
    desc: "Compare a pirâmide etária de dois países lado a lado ou sobrepostos entre 1950 e 2050, com idade mediana, razão de dependência e mapa global.",
    icon: "ph-bold ph-chart-bar-horizontal",
    cover: "/assets/img/atlas/ferramentas/piramides-etarias.webp",
    link: "/ferramentas/piramides-etarias/",
    categoria: "Geopolítica & Economia",
    badge: "1950–2050",
    tags: ["piramide etaria", "demografia", "envelhecimento", "brasil vs japao", "idade mediana", "previdencia", "bonus demografico", "transicao demografica", "onu"]
  },
  {
    id: "reconhecimento-territorios",
    titulo: "Mapa de Reconhecimento de Territórios Disputados",
    desc: "Veja no mapa quais dos 193 membros da ONU reconhecem formalmente Taiwan, Kosovo, Palestina, Saara Ocidental, Somalilândia, Chipre do Norte e outros territórios.",
    icon: "ph-bold ph-flag-banner",
    cover: "/assets/img/atlas/ferramentas/reconhecimento-territorios.webp",
    link: "/ferramentas/reconhecimento-territorios/",
    categoria: "Geopolítica & Blocos",
    badge: "SOBERANIA",
    tags: ["territorios disputados", "reconhecimento diplomatico", "taiwan", "kosovo", "palestina", "saara ocidental", "somalilandia", "chipre do norte", "onu", "soberania"]
  },
  {
    id: "quem-tem-mais-vizinhos",
    titulo: "Quem Tem Mais Vizinhos?",
    desc: "Ranking interativo de fronteiras terrestres entre 198 países, com mapa global, globo 3D, conexões ultramarinas como França-Brasil e comparador lado a lado.",
    icon: "ph-bold ph-signpost",
    cover: "/assets/img/atlas/ferramentas/quem-tem-mais-vizinhos.webp",
    link: "/ferramentas/quem-tem-mais-vizinhos/",
    categoria: "Geopolítica & Blocos",
    badge: "FRONTEIRAS",
    tags: ["quem tem mais vizinhos", "fronteiras terrestres", "ranking fronteiras", "russia china 14", "brasil 10 vizinhos", "franca brasil", "guiana francesa", "vizinhos"]
  },
  {
    id: "decodificador-bandeiras",
    titulo: "Decodificador de Símbolos & Cores de Bandeiras",
    desc: "Descubra o significado oculto de cada símbolo, brasão, estrela e cor HEX nas bandeiras de 198 países, com anatomia interativa, proporções oficiais e mapa de linhagens.",
    icon: "ph-bold ph-swatches",
    cover: "/assets/img/atlas/ferramentas/decodificador-bandeiras.webp",
    link: "/ferramentas/decodificador-bandeiras/",
    categoria: "Vexilologia & Bandeiras",
    badge: "VEXILOLOGIA",
    tags: ["simbolos das bandeiras", "significado das cores", "vexilologia", "decodificador de bandeiras", "brasil estrelas", "mocambique ak47", "nepal bandeira", "hex cores", "heraldica", "proporcoes"]
  },
  {
    id: "filtro-cores-proporcoes",
    titulo: "Filtro por Paleta de Cores e Proporções Raras",
    desc: "Filtre 198 bandeiras por combinações exatas de cores, tons raros como roxo e laranja, número de pigmentos e proporções geométricas incomuns como 1:1, 11:28 e Nepal.",
    icon: "ph-bold ph-funnel",
    cover: "/assets/img/atlas/ferramentas/filtro-cores-proporcoes.webp",
    link: "/ferramentas/filtro-cores-proporcoes/",
    categoria: "Vexilologia & Bandeiras",
    badge: "CORES & PROPORÇÕES",
    tags: ["filtro de bandeiras", "cores das bandeiras", "proporcoes raras", "bandeira roxa", "bandeira quadrada", "suica vaticano 1:1", "nepal bandeira", "catar 11:28", "vexilologia", "paleta hex"]
  },
  {
    id: "auditor-bandeiras",
    titulo: "Auditor de Bandeiras (Testador NAVA)",
    desc: "Avalie 198 países, os 27 estados do Brasil ou envie sua própria bandeira pelas 5 regras da vexilologia, com simulador de distância e nota de 0 a 10.",
    icon: "ph-bold ph-seal-check",
    cover: "/assets/img/atlas/ferramentas/auditor-bandeiras.webp",
    link: "/ferramentas/auditor-bandeiras/",
    categoria: "Vexilologia & Bandeiras",
    badge: "TESTADOR NAVA",
    tags: ["auditor de bandeiras", "nava", "regras da vexilologia", "good flag bad flag", "estados do brasil", "nota bandeiras", "testador de bandeira", "laudo png", "vexilologia"]
  }
];
