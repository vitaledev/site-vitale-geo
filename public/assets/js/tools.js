const toolsDB = [
    {
        titulo: "Quantos Cabem? (Comparador de Escala)",
        desc: "Descubra quantas vezes um país ou estado cabe dentro de outro com preenchimento em blocos.",
        icon: "ph-bold ph-squares-four",
        cover: "/assets/img/ferramentas/quantos-cabem.jpg",
        link: "/ferramentas/quantos-cabem/"
    },
    {
        titulo: "Qual o Real Tamanho dos Países?",
        desc: "Compare o tamanho real dos territórios de cada país no mapa e descubra a distorção de Mercator.",
        icon: "ph-bold ph-globe-stand",
        cover: "/assets/img/ferramentas/comparador-paises.jpg",
        link: "/ferramentas/comparador-paises/"
    },
    {
        titulo: "Que Horas São no Mundo? (Conversor por País)",
        desc: "Descubra que horas são em qualquer país do mundo em tempo real, veja a diferença de fuso para Brasília e simule reuniões.",
        icon: "ph-bold ph-globe-hemisphere-east",
        cover: "/assets/img/ferramentas/que-horas-sao.svg",
        link: "/ferramentas/que-horas-sao/"
    },

    {
        titulo: "Fuso Horário Global",
        desc: "Calculadora de fusos horários e meridianos internacionais.",
        icon: "ph-bold ph-clock",
        cover: "/assets/img/ferramentas/calculadora-fuso.png",
        link: "/ferramentas/calculadora-fuso/"
    },
    {
        titulo: "Gerador de Citações ABNT",
        desc: "Citações e referências cartográficas rápidas no formato acadêmico ABNT.",
        icon: "ph-bold ph-quotes",
        cover: "/assets/img/ferramentas/gerador-abnt.jpg",
        link: "/ferramentas/gerador-abnt/"
    },
    {
        titulo: "Medidor Geodésico de Distância",
        desc: "Descubra a distância ortodrômica real entre quaisquer dois pontos do globo terrestre.",
        icon: "ph-bold ph-path",
        cover: "/assets/img/ferramentas/calculadora-distancia.png",
        link: "/ferramentas/calculadora-distancia/"
    },
    {
        titulo: "Calculador de Antípodas",
        desc: "Veja onde você sairia se atravessasse a Terra em linha reta pelo centro do planeta.",
        icon: "ph-bold ph-globe-hemisphere-west",
        cover: "/assets/img/ferramentas/calculadora-antipodas.png",
        link: "/ferramentas/calculadora-antipodas/"
    },
    {
        titulo: "Rotas em Linha Reta no Globo",
        desc: "Compare a menor distância esférica com a distorção do mapa plano e veja a maior rota marítima do mundo.",
        icon: "ph-bold ph-compass",
        cover: "/assets/img/ferramentas/rotas-extremas.png",
        link: "/ferramentas/rotas-extremas/"
    },
    {
        titulo: "Radar de Microestados em Escala",
        desc: "Compare o tamanho real dos 18 menores países soberanos do mundo com o Parque Ibirapuera, Copacabana e cidades brasileiras.",
        icon: "ph-bold ph-magnifying-glass-plus",
        cover: "/assets/img/ferramentas/radar-microestados.png",
        link: "/ferramentas/radar-microestados/"
    },
    {
        titulo: "O Paradoxo da Linha de Costa",
        desc: "Descubra por que é impossível medir o litoral exato de um país e simule o efeito fractal de Mandelbrot com réguas interativas.",
        icon: "ph-bold ph-chart-line-up",
        cover: "/assets/img/ferramentas/paradoxo-linha-costa.jpg",
        link: "/ferramentas/paradoxo-linha-costa/"
    },
    {
        titulo: "Simulador de Elevação do Nível do Mar",
        desc: "Simule a elevação dos oceanos de +1m até +70m e veja quais litorais, ilhas e cidades do Brasil e do mundo ficariam submersos.",
        icon: "ph-bold ph-waves",
        cover: "/assets/img/ferramentas/simulador-nivel-mar.jpg",
        link: "/ferramentas/simulador-nivel-mar/"
    },
    {
        titulo: "Que horas são na Rússia?",
        desc: "Veja a hora atual nas 11 zonas de horário russas e compare cada cidade com Brasília.",
        icon: "ph-bold ph-clock-countdown",
        cover: "/assets/img/ferramentas/horarios-russia.svg",
        link: "/ferramentas/horarios-russia/"
    },
    {
        titulo: "Alternador de Projeções Cartográficas",
        desc: "Compare o mapa-múndi sob 8 projeções (Mercator, Peters, Robinson, Globo 3D), veja as elipses de Tissot e descubra a distorção real dos continentes.",
        icon: "ph-bold ph-globe-stand",
        cover: "/assets/img/ferramentas/alternador-projecoes.svg",
        link: "/ferramentas/alternador-projecoes/"
    },
    {
        titulo: "Graus de Separação de Fronteiras",
        desc: "Calcule o menor caminho terrestre entre quaisquer dois países do planeta e visualize as fronteiras cruzadas no mapa.",
        icon: "ph-bold ph-signpost",
        cover: "/assets/img/ferramentas/graus-fronteiras.svg",
        link: "/ferramentas/graus-fronteiras/"
    },
    {
        titulo: "Comparador de Bandeiras Gêmeas",
        desc: "Coloque bandeiras quase idênticas sob a lupa de sobreposição, compare matizes em HEX, proporções oficiais e distância entre países.",
        icon: "ph-bold ph-flag",
        cover: "/assets/img/ferramentas/bandeiras-gemeas.svg",
        link: "/ferramentas/bandeiras-gemeas/"
    },
    {
        titulo: "Verificador Universal de Tomadas & Voltagem",
        desc: "Descubra se o seu plugue encaixa, veja o desenho da tomada (IEC A–O), a voltagem e se você precisa de adaptador ou transformador em 198 países.",
        icon: "ph-bold ph-plug",
        cover: "/assets/img/ferramentas/verificador-tomadas.svg",
        link: "/ferramentas/verificador-tomadas/"
    },
    {
        titulo: "Comparador e Rastreador de Força de Passaportes",
        desc: "Veja quais países exigem visto, simule dupla cidadania (como Brasil + Itália ou Portugal) e explore o ranking global no mapa.",
        icon: "ph-bold ph-passport",
        cover: "/assets/img/ferramentas/forca-passaportes.svg",
        link: "/ferramentas/forca-passaportes/"
    },
    {
        titulo: "Criador e Estilizador de Bandeiras",
        desc: "Monte bandeiras personalizadas com divisões heráldicas, símbolos vetoriais, auditoria NAVA em tempo real e exportação em SVG e PNG.",
        icon: "ph-bold ph-flag-pennant",
        cover: "/assets/img/ferramentas/criador-bandeiras.svg",
        link: "/ferramentas/criador-bandeiras/"
    },
    {
        titulo: "Fuso Horário Solar Real",
        desc: "Compare o relógio oficial com a posição astronômica do Sol, descubra o meio-dia solar exato e explore anomalias de fuso horário no mapa.",
        icon: "ph-bold ph-sun-horizon",
        cover: "/assets/img/ferramentas/fuso-solar-real.svg",
        link: "/ferramentas/fuso-solar-real/"
    },
    {
        titulo: "Gerador de Passaporte & Carimbos",
        desc: "Monte seu passaporte ilustrativo com até 6 carimbos consulares, código ICAO MRZ, rota geodésica no mapa e exportação em SVG e PNG.",
        icon: "ph-bold ph-stamp",
        cover: "/assets/img/ferramentas/gerador-passaporte.svg",
        link: "/ferramentas/gerador-passaporte/"
    },
    {
        titulo: "Simulador de Superpotências & Blocos",
        desc: "Monte sua própria superpotência ou simule BRICS+, OTAN, UE e Mercosul somando PIB, população, área e efetivo militar no ranking mundial.",
        icon: "ph-bold ph-buildings",
        cover: "/assets/img/ferramentas/simulador-blocos.svg",
        link: "/ferramentas/simulador-blocos/"
    },
    {
        titulo: "Calculadora de Luz Solar & Noite Polar",
        desc: "Calcule nascer e pôr do sol, duração do dia, crepúsculo, golden hour, Sol da Meia-Noite e Noite Polar em qualquer ponto do globo.",
        icon: "ph-bold ph-sun",
        cover: "/assets/img/ferramentas/luz-solar.svg",
        link: "/ferramentas/luz-solar/"
    },
    {
        titulo: "O Índice Big Mac Descomplicado",
        desc: "Compare quantos Big Macs, cafés ou litros de gasolina o seu salário compra em 40 países e veja horas no salário mínimo e câmbio PPP.",
        icon: "ph-bold ph-scales",
        cover: "/assets/img/ferramentas/indice-big-mac.svg",
        link: "/ferramentas/indice-big-mac/"
    },
    {
        titulo: "Densômetro Mundial (E Se Todos Vivessem Aqui?)",
        desc: "Descubra qual território abrigaria toda a humanidade na mesma densidade populacional de Paris, São Paulo, Mônaco, Brasil ou de qualquer país.",
        icon: "ph-bold ph-users-three",
        cover: "/assets/img/ferramentas/densometro-mundial.svg",
        link: "/ferramentas/densometro-mundial/"
    },
    {
        titulo: "Bússola do Polo de Inacessibilidade",
        desc: "Calcule a distância geodésica exata de qualquer cidade ou coordenada até o oceano mais próximo e explore o Ponto Nemo e o interior do Brasil.",
        icon: "ph-bold ph-compass",
        cover: "/assets/img/ferramentas/polo-inacessibilidade.svg",
        link: "/ferramentas/polo-inacessibilidade/"
    },
    {
        titulo: "Radar dos Gargalos Marítimos (Chokepoints)",
        desc: "Explore os 7 principais gargalos navais do planeta (Ormuz, Suez, Malaca, Panamá, Bab el-Mandeb, Bósforo e Gibraltar) e simule bloqueios com desvios e dias extras.",
        icon: "ph-bold ph-anchor",
        cover: "/assets/img/ferramentas/gargalos-maritimos.svg",
        link: "/ferramentas/gargalos-maritimos/"
    },
    {
        titulo: "Índice de Ilhamento (Países Sem Litoral)",
        desc: "Mapeie os 44 países soberanos sem litoral e os 2 únicos duplamente encravados (Liechtenstein e Uzbequistão), com rotas até o porto marítimo mais próximo.",
        icon: "ph-bold ph-intersect",
        cover: "/assets/img/ferramentas/indice-ilhamento.svg",
        link: "/ferramentas/indice-ilhamento/"
    },
    {
        titulo: "Fronteiras Mais Estranhas do Mundo",
        desc: "Explore 30 anomalias fronteiriças em mapa de ruas, satélite ou planisfério global: enclaves duplos, prédios divididos ao meio, condomínios alternados e terras sem dono.",
        icon: "ph-bold ph-map-pin-line",
        cover: "/assets/img/ferramentas/fronteiras-estranhas.svg",
        link: "/ferramentas/fronteiras-estranhas/"
    },
    {
        titulo: "Mapa dos Nomes Literais dos Países",
        desc: "Descubra o significado literal oculto por trás de todos os 198 países no mapa e globo 3D, com língua de origem, raízes históricas e geração de card PNG.",
        icon: "ph-bold ph-translate",
        cover: "/assets/img/ferramentas/nomes-literais.svg",
        link: "/ferramentas/nomes-literais/"
    },
    {
        titulo: "Simulador de Fusão de Países",
        desc: "Una de 2 a 6 países no mapa para calcular a nova capital de equilíbrio, gerar uma bandeira heráldica em SVG e consolidar PIB, população, área e idiomas.",
        icon: "ph-bold ph-unite-square",
        cover: "/assets/img/ferramentas/fusao-paises.svg",
        link: "/ferramentas/fusao-paises/"
    },
    {
        titulo: "Comparador de Pirâmides Etárias",
        desc: "Compare a pirâmide etária de dois países lado a lado ou sobrepostos entre 1950 e 2050, com idade mediana, razão de dependência e mapa global.",
        icon: "ph-bold ph-chart-bar-horizontal",
        cover: "/assets/img/ferramentas/piramides-etarias.svg",
        link: "/ferramentas/piramides-etarias/"
    },
    {
        titulo: "Mapa de Reconhecimento de Territórios Disputados",
        desc: "Veja no mapa quais dos 193 membros da ONU reconhecem formalmente Taiwan, Kosovo, Palestina, Saara Ocidental, Somalilândia, Chipre do Norte e outros territórios.",
        icon: "ph-bold ph-flag-banner",
        cover: "/assets/img/ferramentas/reconhecimento-territorios.svg",
        link: "/ferramentas/reconhecimento-territorios/"
    },
    {
        titulo: "Quem Tem Mais Vizinhos?",
        desc: "Explore o ranking mundial de fronteiras terrestres de 198 países, conexões ultramarinas como França e Brasil e comparador lado a lado.",
        icon: "ph-bold ph-signpost",
        cover: "/assets/img/ferramentas/quem-tem-mais-vizinhos.svg",
        link: "/ferramentas/quem-tem-mais-vizinhos/"
    },
    {
        titulo: "Decodificador de Símbolos & Cores de Bandeiras",
        desc: "Descubra o significado oculto de cada símbolo, brasão, estrela e cor HEX nas bandeiras de 198 países, com anatomia interativa, proporções e linhagens.",
        icon: "ph-bold ph-swatches",
        cover: "/assets/img/ferramentas/decodificador-bandeiras.svg",
        link: "/ferramentas/decodificador-bandeiras/"
    },
    {
        titulo: "Filtro por Paleta de Cores e Proporções Raras",
        desc: "Filtre 198 bandeiras por combinações exatas de cores, tons raros como roxo e laranja, e proporções incomuns como 1:1, 11:28 e Nepal.",
        icon: "ph-bold ph-funnel",
        cover: "/assets/img/ferramentas/filtro-cores-proporcoes.svg",
        link: "/ferramentas/filtro-cores-proporcoes/"
    },
    {
        titulo: "Auditor de Bandeiras (Testador NAVA)",
        desc: "Avalie 198 países, os 27 estados do Brasil ou envie sua própria bandeira pelas 5 regras da vexilologia, com simulador de distância e nota de 0 a 10.",
        icon: "ph-bold ph-seal-check",
        cover: "/assets/img/ferramentas/auditor-bandeiras.svg",
        link: "/ferramentas/auditor-bandeiras/"
    }
];
