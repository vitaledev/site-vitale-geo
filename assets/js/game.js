// BANCO DE DADOS DE JOGOS — VITALEGEO ARCADE
const gamesDB = [
    {
        titulo: "Linhas do Globo",
        desc: "A Linha do Equador corta o Peru? O Meridiano de Greenwich passa pela Espanha? Descubra qual paralelo ou meridiano corta 64 países no globo interativo.",
        icon: "ph-fill ph-globe-hemisphere-east",
        cover: "/assets/img/jogos/linhas-do-globo.svg",
        link: "/jogos/linhas-do-globo/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Rumo da Bússola",
        desc: "Para voar de São Francisco a Dubai ou de Londres a Los Angeles em linha reta pelo globo, qual ponto cardeal você segue? Desmascare as ilusões de direção de Mercator.",
        icon: "ph-fill ph-compass",
        cover: "/assets/img/jogos/rumo-da-bussola.svg",
        link: "/jogos/rumo-da-bussola/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Quantos Cabem?",
        desc: "Quantos Portugais cabem no Brasil? Quantas Groenlândias cabem no Brasil? Estime a proporção territorial real dos países sem a distorção de Mercator.",
        icon: "ph-fill ph-squares-four",
        cover: "/assets/img/jogos/quantos-cabem.svg",
        link: "/jogos/quantos-cabem/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Duelo de Distâncias",
        desc: "Recife fica mais perto de Cabo Verde ou de Porto Alegre? Tóquio fica mais perto de Moscou ou de São Francisco? Desmascare as ilusões de distância do globo no mapa interativo.",
        icon: "ph-fill ph-path",
        cover: "/assets/img/jogos/duelo-distancias.svg",
        link: "/jogos/duelo-distancias/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Duelo de Longitudes",
        desc: "Santiago fica mais a leste que Nova York? Reno fica mais a oeste que Los Angeles? Desmascare as ilusões de meridianos do planeta no mapa interativo.",
        icon: "ph-fill ph-compass",
        cover: "/assets/img/jogos/duelo-longitudes.svg",
        link: "/jogos/duelo-longitudes/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "De Quem é Este Território?",
        desc: "Guiana Francesa, Groenlândia, Ilha da Páscoa, Socotra ou Península de Musandam: descubra qual país exerce soberania sobre 44 territórios ultramarinos, ilhas remotas e exclaves no mapa.",
        icon: "ph-fill ph-island",
        cover: "/assets/img/jogos/territorios-ultramarinos.svg",
        link: "/jogos/territorios-ultramarinos/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Bandeiras Gêmeas",
        desc: "Chade ou Romênia? Indonésia ou Mônaco? Irlanda ou Costa do Marfim? Desmascare bandeiras quase idênticas pelo matiz, proporção oficial e ordem das faixas no mapa.",
        icon: "ph-fill ph-flag-banner",
        cover: "/assets/img/jogos/bandeiras-gemeas.svg",
        link: "/jogos/bandeiras-gemeas/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Pratos do Mundo",
        desc: "Do khachapuri na Geórgia ao ceviche no Peru e ao thieboudienne no Senegal: identifique os pratos nacionais e clássicos culinários de 80 países no mapa.",
        icon: "ph-fill ph-fork-knife",
        cover: "/assets/img/jogos/pratos-do-mundo.svg",
        link: "/jogos/pratos-do-mundo/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Moedas do Mundo",
        desc: "Do dólar no Equador ao euro em Montenegro e ao franco CFA na África Ocidental: identifique as divisas oficiais de 98 países no mapa.",
        icon: "ph-fill ph-coins",
        cover: "/assets/img/jogos/moedas-do-mundo.svg",
        link: "/jogos/moedas-do-mundo/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Idiomas do Mundo",
        desc: "Do holandês no Suriname ao persa no Irã e ao catalão em Andorra: identifique os idiomas oficiais e escritas de 75 países no mapa.",
        icon: "ph-fill ph-chats-circle",
        cover: "/assets/img/jogos/idiomas-do-mundo.svg",
        link: "/jogos/idiomas-do-mundo/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Duelo de Antípodas",
        desc: "Se você perfurar a Terra em linha reta partindo do Brasil, da Espanha ou do Havaí, onde emerge? Desafios diários no globo ortográfico.",
        icon: "ph-fill ph-globe-hemisphere-west",
        cover: "/assets/img/jogos/duelo-antipodas.svg",
        link: "/jogos/duelo-antipodas/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Símbolos das Bandeiras",
        desc: "Decifre brasões, cores raras, proporções únicas e astros ocultos nas bandeiras soberanas do planeta no mapa interativo.",
        icon: "ph-fill ph-shield-star",
        cover: "/assets/img/jogos/simbolos-bandeiras.svg",
        link: "/jogos/simbolos-bandeiras/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Mão Inglesa ou Direita?",
        desc: "Descubra em qual lado da pista cada país dirige no mapa interativo, das fronteiras sul-americanas às viradas históricas de trânsito.",
        icon: "ph-fill ph-arrows-left-right",
        cover: "/assets/img/jogos/mao-inglesa.svg",
        link: "/jogos/mao-inglesa/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Rei ou República?",
        desc: "Descubra quais das 43 monarquias sobreviventes ainda mantêm rei, sultão ou emir no século XXI e quais nações já são repúblicas.",
        icon: "ph-fill ph-crown",
        cover: "/assets/img/jogos/rei-ou-republica.svg",
        link: "/jogos/rei-ou-republica/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Mar ou Encravado?",
        desc: "Descubra se cada nação tem saída para o mar aberto ou é totalmente encravada, revelando corredores marítimos e lagos fechados no mapa.",
        icon: "ph-fill ph-anchor",
        cover: "/assets/img/jogos/mar-ou-encravado.svg",
        link: "/jogos/mar-ou-encravado/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Ordem Cartográfica",
        desc: "Ordene 4 países por extensão territorial, população, latitude norte-sul, longitude oeste-leste ou número de fronteiras no mapa interativo.",
        icon: "ph-fill ph-list-numbers",
        cover: "/assets/img/jogos/ordem-cartografica.svg",
        link: "/jogos/ordem-cartografica/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Nomes Literais do Mundo",
        desc: "Descubra o país pelo significado literal de seu nome na história e na etimologia mundial, com mapa cartográfico interativo.",
        icon: "ph-fill ph-translate",
        cover: "/assets/img/jogos/nomes-literais.svg",
        link: "/jogos/nomes-literais/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Rota de Fronteiras",
        desc: "Conecte dois países por terra cruzando o menor número possível de fronteiras internacionais no mapa interativo.",
        icon: "ph-fill ph-path",
        cover: "/assets/img/jogos/rota-de-fronteiras.svg",
        link: "/jogos/rota-de-fronteiras/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Quebra-Cabeça Cartográfico",
        desc: "Arraste e encaixe as silhuetas reais dos países no mapa mudo antes do tempo acabar. Cinco regiões do globo para dominar.",
        icon: "ph-fill ph-puzzle-piece",
        cover: "/assets/img/jogos/quebra-cabeca-cartografico.svg",
        link: "/jogos/quebra-cabeca-cartografico/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Speed Capital",
        desc: "Crave 10 capitais oficiais em 30 segundos contra o relógio. Cuidado com metrópoles que fingem ser capitais.",
        icon: "ph-fill ph-lightning",
        cover: "/assets/img/jogos/speed-capital.svg",
        link: "/jogos/speed-capital/",
        badge: "DESAFIO 30S"
    },
    {
        titulo: "Caça ao Enclave no Mapa",
        desc: "O radar aproxima um enclave ou fronteira anômala no satélite. Identifique o país soberano em 15 segundos.",
        icon: "ph-fill ph-crosshair",
        cover: "/assets/img/jogos/caca-ao-enclave.svg",
        link: "/jogos/caca-ao-enclave/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Fuso Fracionado",
        desc: "Descubra países com fusos de 30 e 45 minutos e anomalias geopolíticas onde o relógio oficial desafia a longitude solar.",
        icon: "ph-fill ph-clock-countdown",
        cover: "/assets/img/jogos/fuso-fracionado.svg",
        link: "/jogos/fuso-fracionado/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Conexões Geográficas",
        desc: "Agrupe 16 países em 4 conjuntos secretos ligados por fronteiras, coordenadas, bandeiras ou anomalias territoriais.",
        icon: "ph-fill ph-squares-four",
        cover: "/assets/img/jogos/conexoes-geograficas.svg",
        link: "/jogos/conexoes-geograficas/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Onde Fica no Mapa?",
        desc: "Ache estreitos, canais marítimos e marcos no mapa mudo. Quanto mais perto o clique, maior a pontuação.",
        icon: "ph-fill ph-crosshair",
        cover: "/assets/img/jogos/onde-fica.jpg",
        link: "/jogos/onde-fica/",
        badge: "MAPA MUDO"
    },
    {
        titulo: "O País Secreto",
        desc: "Adivinhe a nação misteriosa do dia. Cada palpite revela a distância em km e a direção do alvo.",
        icon: "ph-fill ph-thermometer-hot",
        cover: "/assets/img/jogos/pais-secreto.jpg",
        link: "/jogos/pais-secreto/",
        badge: "DESAFIO DIÁRIO"
    },
    {
        titulo: "Bandeiras do Mundo",
        desc: "Identifique as bandeiras de 198 países nos modos Sobrevivência (3 vidas) e Blitz (60 segundos).",
        icon: "ph-fill ph-flag-banner",
        cover: "/assets/img/jogos/bandeiras.jpg",
        link: "/jogos/bandeiras/",
        badge: "198 PAÍSES"
    },
    {
        titulo: "Capitais do Mundo",
        desc: "Descubra as capitais oficiais do planeta e não caia na pegadinha das maiores cidades.",
        icon: "ph-fill ph-buildings",
        cover: "/assets/img/jogos/capitais.jpg",
        link: "/jogos/capitais/",
        badge: "CAPITAIS"
    },
    {
        titulo: "Fronteiras do Mundo",
        desc: "Descubra quais países dividem limites terrestres, quais são ilhas e não caia nas pegadinhas de fronteira.",
        icon: "ph-fill ph-map-trifold",
        cover: "/assets/img/jogos/fronteiras.jpg",
        link: "/jogos/fronteiras/",
        badge: "FRONTEIRAS"
    },
    {
        titulo: "Maior ou Menor",
        desc: "Duelos diretos: compare dois países por área real em km², população ou tamanho da economia.",
        icon: "ph-fill ph-scales",
        cover: "/assets/img/jogos/maior-menor.jpg",
        link: "/jogos/maior-menor/",
        badge: "DUELO DE DADOS"
    },
    {
        titulo: "Duelo de Latitudes",
        desc: "Quem está mais ao norte? Quem está mais ao sul? Desmistifique as coordenadas e paralelos climáticos do globo.",
        icon: "ph-fill ph-compass",
        cover: "/assets/img/jogos/duelo-latitudes.svg",
        link: "/jogos/duelo-latitudes/",
        badge: "NOVO DUELO"
    },
    {
        titulo: "Quiz Geopolítico",
        desc: "Mais de 1.000 perguntas sobre estreitos, canais, limites territoriais e geografia mundial.",
        icon: "ph-fill ph-brain",
        cover: "/assets/img/jogos/quiz.jpg",
        link: "/jogos/quiz/",
        badge: "TRIVIA"
    },
    {
        titulo: "Silhueta do País",
        desc: "Identifique nações soberanas do planeta apenas pelo contorno da sua silhueta isolada com pistas progressivas.",
        icon: "ph-fill ph-globe-stand",
        cover: "/assets/img/jogos/silhueta-pais.svg",
        link: "/jogos/silhueta-pais/",
        badge: "NOVO ARCADE"
    },
    {
        titulo: "Qual é o Vizinho Intruso?",
        desc: "Três países fazem fronteira terrestre real com o país-alvo e um é um impostor geográfico. Descubra o intruso antes que suas vidas acabem!",
        icon: "ph-fill ph-prohibit",
        cover: "/assets/img/jogos/vizinho-intruso.svg",
        link: "/jogos/vizinho-intruso/",
        badge: "NOVO ARCADE"
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gamesDB };
}
