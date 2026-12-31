export interface GameItem {
  id: string;
  titulo: string;
  desc: string;
  icon: string;
  cover: string;
  link: string;
  badge?: string;
  categoria: string;
  tags?: string[];
}

export const gamesDB: GameItem[] = [
  {
    id: "linhas-do-globo",
    titulo: "Linhas do Globo",
    desc: "A Linha do Equador corta o Peru? O Meridiano de Greenwich passa pela Espanha? Descubra qual paralelo ou meridiano corta 64 países no globo interativo.",
    icon: "ph-fill ph-globe-hemisphere-east",
    cover: "/assets/img/atlas/jogos/linhas-do-globo.webp",
    link: "/jogos/linhas-do-globo/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["linhas do globo", "linha do equador", "tropico de cancer", "tropico de capricornio", "meridiano de greenwich", "circulo polar artico", "paralelos", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "rumo-da-bussola",
    titulo: "Rumo da Bússola",
    desc: "Para voar de São Francisco a Dubai ou de Londres a Los Angeles em linha reta pelo globo, qual ponto cardeal você segue? Desmascare as ilusões de direção de Mercator.",
    icon: "ph-fill ph-compass",
    cover: "/assets/img/atlas/jogos/rumo-da-bussola.webp",
    link: "/jogos/rumo-da-bussola/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["rumo da bussola", "azimute geodesico", "ortodromia", "circulo maximo", "direcao cardeal", "mercator", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "quantos-cabem",
    titulo: "Quantos Cabem?",
    desc: "Quantos Portugais cabem no Brasil? Quantas Groenlândias cabem no Brasil? Estime a proporção territorial real dos países sem a distorção de Mercator.",
    icon: "ph-fill ph-squares-four",
    cover: "/assets/img/atlas/jogos/quantos-cabem.webp",
    link: "/jogos/quantos-cabem/",
    categoria: "Estatísticas & Dados",
    badge: "DESAFIO DIÁRIO",
    tags: ["quantos cabem", "proporcao territorial", "tamanho real", "dimensoes reais", "mercator", "area dos paises", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "duelo-distancias",
    titulo: "Duelo de Distâncias",
    desc: "Recife fica mais perto de Cabo Verde ou de Porto Alegre? Tóquio fica mais perto de Moscou ou de São Francisco? Desmascare as ilusões de distância do globo no mapa interativo.",
    icon: "ph-fill ph-path",
    cover: "/assets/img/atlas/jogos/duelo-distancias.webp",
    link: "/jogos/duelo-distancias/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["duelo de distancias", "qual fica mais perto", "distancia geodesica", "ortodromia", "recife cabo verde", "mercator", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "duelo-longitudes",
    titulo: "Duelo de Longitudes",
    desc: "Santiago fica mais a leste que Nova York? Reno fica mais a oeste que Los Angeles? Desmascare as ilusões de meridianos do planeta no mapa interativo.",
    icon: "ph-fill ph-compass",
    cover: "/assets/img/atlas/jogos/duelo-longitudes.webp",
    link: "/jogos/duelo-longitudes/",
    categoria: "Estatísticas & Dados",
    badge: "DESAFIO DIÁRIO",
    tags: ["duelo de longitudes", "quem esta mais a leste", "quem esta mais a oeste", "meridianos", "greenwich", "santiago nova york", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "territorios-ultramarinos",
    titulo: "De Quem é Este Território?",
    desc: "Guiana Francesa, Groenlândia, Ilha da Páscoa, Socotra ou Península de Musandam: descubra qual país exerce soberania sobre 44 territórios ultramarinos, ilhas remotas e exclaves no mapa.",
    icon: "ph-fill ph-island",
    cover: "/assets/img/atlas/jogos/territorios-ultramarinos.webp",
    link: "/jogos/territorios-ultramarinos/",
    categoria: "Fronteiras & Território",
    badge: "DESAFIO DIÁRIO",
    tags: ["territorios ultramarinos", "de quem e este territorio", "ilhas remotas", "exclaves", "soberania", "guiana francesa", "groenlandia", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "bandeiras-gemeas",
    titulo: "Bandeiras Gêmeas",
    desc: "Chade ou Romênia? Indonésia ou Mônaco? Irlanda ou Costa do Marfim? Desmascare bandeiras quase idênticas pelo matiz, proporção oficial e ordem das faixas no mapa.",
    icon: "ph-fill ph-flag-banner",
    cover: "/assets/img/atlas/jogos/bandeiras-gemeas.webp",
    link: "/jogos/bandeiras-gemeas/",
    categoria: "Símbolos & Capitais",
    badge: "DESAFIO DIÁRIO",
    tags: ["bandeiras gemeas", "bandeiras parecidas", "vexilologia", "chade romenia", "indonesia monaco", "irlanda costa do marfim", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "pratos-do-mundo",
    titulo: "Pratos do Mundo",
    desc: "Do khachapuri na Geórgia ao ceviche no Peru e ao thieboudienne no Senegal: identifique os pratos nacionais e clássicos culinários de 80 países no mapa.",
    icon: "ph-fill ph-fork-knife",
    cover: "/assets/img/atlas/jogos/pratos-do-mundo.webp",
    link: "/jogos/pratos-do-mundo/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["pratos do mundo", "pratos nacionais", "culinaria mundial", "geografia cultural", "gastronomia", "ceviche", "khachapuri", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "moedas-do-mundo",
    titulo: "Moedas do Mundo",
    desc: "Do dólar no Equador ao euro em Montenegro e ao franco CFA na África Ocidental: identifique as divisas oficiais de 98 países no mapa.",
    icon: "ph-fill ph-coins",
    cover: "/assets/img/atlas/jogos/moedas-do-mundo.webp",
    link: "/jogos/moedas-do-mundo/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["moedas do mundo", "divisas oficiais", "geoeconomia", "dolarizacao", "zona do euro", "franco cfa", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "idiomas-do-mundo",
    titulo: "Idiomas do Mundo",
    desc: "Do holandês no Suriname ao persa no Irã e ao catalão em Andorra: identifique os idiomas oficiais e escritas de 75 países no mapa.",
    icon: "ph-fill ph-chats-circle",
    cover: "/assets/img/atlas/jogos/idiomas-do-mundo.webp",
    link: "/jogos/idiomas-do-mundo/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["idiomas do mundo", "linguas oficiais", "geografia linguistica", "alfabetos", "suriname holandes", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "duelo-antipodas",
    titulo: "Duelo de Antípodas",
    desc: "Se você perfurar a Terra em linha reta partindo do Brasil, da Espanha ou do Havaí, onde emerge? Desafios diários no globo ortográfico.",
    icon: "ph-fill ph-globe-hemisphere-west",
    cover: "/assets/img/atlas/jogos/duelo-antipodas.webp",
    link: "/jogos/duelo-antipodas/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["duelo de antipodas", "antipodas", "outro lado da terra", "globo ortografico", "brasil japao", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "simbolos-bandeiras",
    titulo: "Símbolos das Bandeiras",
    desc: "Decifre brasões, cores raras, proporções únicas e astros ocultos nas bandeiras soberanas do planeta no mapa interativo.",
    icon: "ph-fill ph-shield-star",
    cover: "/assets/img/atlas/jogos/simbolos-bandeiras.webp",
    link: "/jogos/simbolos-bandeiras/",
    categoria: "Símbolos & Capitais",
    badge: "DESAFIO DIÁRIO",
    tags: ["simbolos das bandeiras", "vexilologia", "brasoes", "cores raras", "proporcao bandeiras", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "mao-inglesa",
    titulo: "Mão Inglesa ou Direita?",
    desc: "Descubra em qual lado da pista cada país dirige no mapa interativo, das fronteiras sul-americanas às viradas históricas de trânsito.",
    icon: "ph-fill ph-arrows-left-right",
    cover: "/assets/img/atlas/jogos/mao-inglesa.webp",
    link: "/jogos/mao-inglesa/",
    categoria: "Fronteiras & Território",
    badge: "DESAFIO DIÁRIO",
    tags: ["mao inglesa", "lado de transito", "esquerda ou direita", "direcao", "fronteiras", "geopolitica", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "rei-ou-republica",
    titulo: "Rei ou República?",
    desc: "Descubra quais das 43 monarquias sobreviventes ainda mantêm rei, sultão ou emir no século XXI e quais nações já são repúblicas.",
    icon: "ph-fill ph-crown",
    cover: "/assets/img/atlas/jogos/rei-ou-republica.webp",
    link: "/jogos/rei-ou-republica/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["rei ou republica", "monarquias", "43 monarquias", "commonwealth", "geopolitica", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "mar-ou-encravado",
    titulo: "Mar ou Encravado?",
    desc: "Descubra se cada nação tem saída para o mar aberto ou é totalmente encravada, revelando corredores marítimos e lagos fechados no mapa.",
    icon: "ph-fill ph-anchor",
    cover: "/assets/img/atlas/jogos/mar-ou-encravado.webp",
    link: "/jogos/mar-ou-encravado/",
    categoria: "Fronteiras & Território",
    badge: "DESAFIO DIÁRIO",
    tags: ["mar ou encravado", "sem litoral", "duplamente encravado", "corredor maritimo", "mar caspio", "fronteiras", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "ordem-cartografica",
    titulo: "Ordem Cartográfica",
    desc: "Ordene 4 países por extensão territorial, população, latitude norte-sul, longitude oeste-leste ou número de fronteiras no mapa interativo.",
    icon: "ph-fill ph-list-numbers",
    cover: "/assets/img/atlas/jogos/ordem-cartografica.webp",
    link: "/jogos/ordem-cartografica/",
    categoria: "Estatísticas & Dados",
    badge: "DESAFIO DIÁRIO",
    tags: ["ordem cartografica", "ordenar paises", "area real", "populacao", "latitude", "longitude", "fronteiras", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "nomes-literais",
    titulo: "Nomes Literais do Mundo",
    desc: "Descubra o país pelo significado literal de seu nome na história e na etimologia mundial, com mapa cartográfico interativo.",
    icon: "ph-fill ph-translate",
    cover: "/assets/img/atlas/jogos/nomes-literais.webp",
    link: "/jogos/nomes-literais/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["nomes literais", "etimologia", "toponimia", "historia dos paises", "diario", "sobrevivencia", "blitz", "significado"]
  },
  {
    id: "rota-de-fronteiras",
    titulo: "Rota de Fronteiras",
    desc: "Conecte dois países por terra cruzando o menor número possível de fronteiras internacionais no mapa interativo.",
    icon: "ph-fill ph-path",
    cover: "/assets/img/atlas/jogos/rota-de-fronteiras.webp",
    link: "/jogos/rota-de-fronteiras/",
    categoria: "Fronteiras & Território",
    badge: "DESAFIO DIÁRIO",
    tags: ["rota de fronteiras", "travessia terrestre", "fronteiras", "travle", "menor caminho", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "quebra-cabeca-cartografico",
    titulo: "Quebra-Cabeça Cartográfico",
    desc: "Arraste e encaixe as silhuetas reais dos países no mapa mudo antes do tempo acabar. Cinco regiões do globo para dominar.",
    icon: "ph-fill ph-puzzle-piece",
    cover: "/assets/img/atlas/jogos/quebra-cabeca-cartografico.webp",
    link: "/jogos/quebra-cabeca-cartografico/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["quebra-cabeca", "cartografico", "mapa mudo", "encaixe", "continentes", "africa ocidental", "america do sul", "diario"]
  },
  {
    id: "speed-capital",
    titulo: "Speed Capital",
    desc: "Crave 10 capitais oficiais em 30 segundos contra o relógio. Cuidado com metrópoles que fingem ser capitais.",
    icon: "ph-fill ph-lightning",
    cover: "/assets/img/atlas/jogos/speed-capital.webp",
    link: "/jogos/speed-capital/",
    categoria: "Símbolos & Capitais",
    badge: "DESAFIO 30S",
    tags: ["speed capital", "capitais", "30 segundos", "sprint", "diario", "sobrevivencia", "cidades", "pegadinhas"]
  },
  {
    id: "caca-ao-enclave",
    titulo: "Caça ao Enclave no Mapa",
    desc: "O radar aproxima um enclave ou fronteira anômala no satélite. Identifique o país soberano em 15 segundos.",
    icon: "ph-fill ph-crosshair",
    cover: "/assets/img/atlas/jogos/caca-ao-enclave.webp",
    link: "/jogos/caca-ao-enclave/",
    categoria: "Fronteiras & Território",
    badge: "DESAFIO DIÁRIO",
    tags: ["enclave", "exclave", "fronteiras", "satelite", "anomalias", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "fuso-fracionado",
    titulo: "Fuso Fracionado",
    desc: "Descubra países com fusos de 30 e 45 minutos e anomalias geopolíticas onde o relógio oficial desafia a longitude solar.",
    icon: "ph-fill ph-clock-countdown",
    cover: "/assets/img/atlas/jogos/fuso-fracionado.webp",
    link: "/jogos/fuso-fracionado/",
    categoria: "Estatísticas & Dados",
    badge: "DESAFIO DIÁRIO",
    tags: ["fuso horario", "fuso fracionado", "utc", "relogio mundial", "longitude", "diario", "sobrevivencia", "blitz"]
  },
  {
    id: "conexoes-geograficas",
    titulo: "Conexões Geográficas",
    desc: "Agrupe 16 países em 4 conjuntos secretos ligados por fronteiras, coordenadas, bandeiras ou anomalias territoriais.",
    icon: "ph-fill ph-squares-four",
    cover: "/assets/img/atlas/jogos/conexoes-geograficas.webp",
    link: "/jogos/conexoes-geograficas/",
    categoria: "Quiz & Geopolítica",
    badge: "DESAFIO DIÁRIO",
    tags: ["conexoes", "geoconnections", "puzzle", "diario", "grupos", "paises", "fronteiras", "logica"]
  },
  {
    id: "onde-fica",
    titulo: "Onde Fica no Mapa?",
    desc: "Ache estreitos, canais marítimos e marcos no mapa mudo. Quanto mais perto o clique, maior a pontuação.",
    icon: "ph-fill ph-crosshair",
    cover: "/assets/img/atlas/jogos/onde-fica.webp",
    link: "/jogos/onde-fica/",
    categoria: "Mapa Mudo & Localização",
    badge: "MAPA MUDO",
    tags: ["mapa mudo", "localizacao", "estreitos", "canais", "clique", "geografia", "marcos", "pontos"]
  },
  {
    id: "pais-secreto",
    titulo: "O País Secreto",
    desc: "Adivinhe a nação misteriosa do dia. Cada palpite revela a distância em km e a direção do alvo.",
    icon: "ph-fill ph-thermometer-hot",
    cover: "/assets/img/atlas/jogos/pais-secreto.webp",
    link: "/jogos/pais-secreto/",
    categoria: "Mapa Mudo & Localização",
    badge: "DESAFIO DIÁRIO",
    tags: ["pais secreto", "diario", "adivinhacao", "distancia", "direcao", "globle", "worldle", "misterio"]
  },
  {
    id: "bandeiras",
    titulo: "Bandeiras do Mundo",
    desc: "Identifique as bandeiras de 198 países nos modos Sobrevivência (3 vidas) e Blitz (60 segundos).",
    icon: "ph-fill ph-flag-banner",
    cover: "/assets/img/atlas/jogos/bandeiras.webp",
    link: "/jogos/bandeiras/",
    categoria: "Símbolos & Capitais",
    badge: "198 PAÍSES",
    tags: ["bandeiras", "paises", "vexilologia", "blitz", "sobrevivencia", "simbolos", "198 paises", "cores"]
  },
  {
    id: "capitais",
    titulo: "Capitais do Mundo",
    desc: "Descubra as capitais oficiais do planeta e não caia na pegadinha das maiores cidades.",
    icon: "ph-fill ph-buildings",
    cover: "/assets/img/atlas/jogos/capitais.webp",
    link: "/jogos/capitais/",
    categoria: "Símbolos & Capitais",
    badge: "CAPITAIS",
    tags: ["capitais", "cidades", "governo", "pegadinhas", "geografia politica", "mundo", "sedes"]
  },
  {
    id: "fronteiras",
    titulo: "Fronteiras do Mundo",
    desc: "Descubra quais países dividem limites terrestres, quais são ilhas e não caia nas pegadinhas de fronteira.",
    icon: "ph-fill ph-map-trifold",
    cover: "/assets/img/atlas/jogos/fronteiras.webp",
    link: "/jogos/fronteiras/",
    categoria: "Fronteiras & Território",
    badge: "FRONTEIRAS",
    tags: ["fronteiras", "limites", "vizinhos", "ilhas", "enclaves", "divisas", "soberania", "terra"]
  },
  {
    id: "maior-menor",
    titulo: "Maior ou Menor",
    desc: "Duelos diretos: compare dois países por área real em km², população ou tamanho da economia.",
    icon: "ph-fill ph-scales",
    cover: "/assets/img/atlas/jogos/maior-menor.webp",
    link: "/jogos/maior-menor/",
    categoria: "Estatísticas & Dados",
    badge: "DUELO DE DADOS",
    tags: ["maior ou menor", "duelo", "pib", "populacao", "area", "economia", "comparacao", "estatisticas"]
  },
  {
    id: "duelo-latitudes",
    titulo: "Duelo de Latitudes",
    desc: "Quem está mais ao norte? Quem está mais ao sul? Desmistifique as coordenadas e paralelos climáticos do globo.",
    icon: "ph-fill ph-compass",
    cover: "/assets/img/atlas/jogos/duelo-latitudes.webp",
    link: "/jogos/duelo-latitudes/",
    categoria: "Estatísticas & Dados",
    badge: "NOVO DUELO",
    tags: ["latitudes", "paralelos", "norte", "sul", "duelo", "coordenadas", "clima", "comparador"]
  },
  {
    id: "quiz",
    titulo: "Quiz Geopolítico",
    desc: "Mais de 1.000 perguntas sobre estreitos, canais, limites territoriais e geografia mundial.",
    icon: "ph-fill ph-brain",
    cover: "/assets/img/atlas/jogos/quiz.webp",
    link: "/jogos/quiz/",
    categoria: "Quiz & Geopolítica",
    badge: "TRIVIA",
    tags: ["quiz", "trivia", "geopolitica", "perguntas", "estreitos", "historia", "conhecimento", "provas"]
  },
  {
    id: "silhueta-pais",
    titulo: "Silhueta do País",
    desc: "Identifique nações soberanas do planeta apenas pelo contorno da sua silhueta isolada com pistas progressivas.",
    icon: "ph-fill ph-globe-stand",
    cover: "/assets/img/atlas/jogos/silhueta-pais.webp",
    link: "/jogos/silhueta-pais/",
    categoria: "Mapa Mudo & Localização",
    badge: "NOVO ARCADE",
    tags: ["silhueta", "contorno", "paises", "mapa mudo", "adivinhacao", "arcade", "dopamina", "territorio"]
  },
  {
    id: "vizinho-intruso",
    titulo: "Qual é o Vizinho Intruso?",
    desc: "Três países fazem fronteira terrestre real com o país-alvo e um é um impostor geográfico. Descubra o intruso antes que suas vidas acabem!",
    icon: "ph-fill ph-prohibit",
    cover: "/assets/img/atlas/jogos/vizinho-intruso.webp",
    link: "/jogos/vizinho-intruso/",
    categoria: "Fronteiras & Território",
    badge: "NOVO ARCADE",
    tags: ["vizinho intruso", "fronteiras", "impostor", "paises", "limites", "arcade", "vizinhos", "quiz"]
  }
];
