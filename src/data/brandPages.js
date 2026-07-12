const whatsappText = (label) =>
    `Olá, gostaria de saber mais sobre ${label} da VKX Automação Industrial.`;

const brandPages = {
    smc: {
        title: "SMC",
        subtitle: "Automação Pneumática",
        logo: "smc",
        description:
            "A SMC Pneumática é líder global em automação pneumática, reconhecida como um dos maiores fabricantes mundiais do setor. Com soluções inovadoras e de alta performance, os produtos da SMC atendem às necessidades de automação industrial em diversos segmentos.",
        highlight:
            "A VKX Automação Industrial disponibiliza uma ampla gama de produtos SMC para atender às necessidade de diversos segmentos industriais.",
        categories: [
            {
                title: "Atuadores",
                slug: "atuadores",
                image: "/assets/images/smc-atuadores.webp",
                description:
                    "Os atuadores SMC oferecem soluções avançadas para movimentação e controle em processos industriais. Disponíveis nas versões pneumáticas e elétricas, esses dispositivos são ideais para operações que exigem precisão e confiabilidade em linhas de produção automatizadas. A variedade de modelos atende às necessidades específicas de cada operação, contribuindo para o aumento da eficiência e produtividade industrial.",
            },
            {
                title: "Válvulas",
                slug: "valvulas",
                image: "/assets/images/smc-valvulas.webp",
                description:
                    "As válvulas SMC são essenciais para o controle preciso de fluxos de ar e fluidos em sistemas automatizados. Disponíveis em diversos modelos e configurações, essas válvulas oferecem soluções confiáveis para atender a uma ampla gama de aplicações industriais, garantindo eficiência e segurança nas operações.",
            },
            {
                title: "Preparações de Ar",
                slug: "preparacoes-de-ar",
                image: "/assets/images/smc-preparacoes-de-ar.webp",
                description:
                    "As unidades de Preparação de Ar da SMC garantem a qualidade e o controle ideal do ar comprimido em sistemas pneumáticos, assegurando um desempenho eficiente e prolongando a vida útil dos equipamentos. Com componentes como filtros, reguladores e lubrificadores, essas unidades permitem uma preparação completa e personalizada do ar, adequando-se a diferentes necessidades industriais.",
            },
            {
                title: "Conexões",
                slug: "conexoes",
                image: "/assets/images/smc-conexoes.webp",
                description:
                    "As conexões SMC são projetadas para assegurar a união e vedação confiáveis em sistemas pneumáticos, oferecendo praticidade e resistência em uma ampla gama de aplicações industriais. Disponíveis em diferentes tamanhos e formatos, essas conexões garantem uma instalação rápida e segura, facilitando a montagem e manutenção dos sistemas de ar comprimido.",
            },
            {
                title: "Válvulas NR12",
                slug: "valvulas-nr-12",
                image: "/assets/images/smc-valvulas-nr12.webp",
                description:
                    "As válvulas NR12 da SMC foram desenvolvidas para atender aos rigorosos requisitos da Norma Regulamentadora NR12, garantindo segurança em processos industriais que envolvem automação pneumática. Essas válvulas são projetadas para proporcionar controle seguro e confiável, protegendo operadores e equipamentos contra riscos de operação.",
            },
            {
                title: "Termochillers",
                slug: "termochillers",
                image: "/assets/images/smc-termochillers.webp",
                description:
                    "Os TermoChillers da SMC são soluções eficazes para o controle de temperatura em processos industriais, garantindo eficiência e precisão na refrigeração de equipamentos e produtos. Projetados para atender diversas aplicações, esses dispositivos oferecem um desempenho confiável, otimizando a temperatura em sistemas que exigem controle térmico rigoroso.",
            },
            {
                title: "Pressostatos, Vacuostatos e Fluxostatos",
                slug: "pressostatos-vacuostatos-fluxostatos",
                image: "/assets/images/smc-pressostatos.webp",
                description:
                    "Os pressostatos, vacuostatos e fluxostatos da SMC são instrumentos fundamentais para o monitoramento e controle de pressão, vácuo e vazão em sistemas pneumáticos e industriais. Esses dispositivos garantem a precisão e a eficiência dos processos, permitindo ajustes automáticos que asseguram o funcionamento ideal dos equipamentos.",
            },
            {
                title: "Sistemas de Vácuo",
                slug: "sistemas-de-vacuo",
                image: "/assets/images/smc-sistemas-de-vacuo.webp",
                description:
                    "Os sistemas de vácuo da SMC são soluções inovadoras que oferecem eficiência e confiabilidade em uma ampla gama de aplicações industriais. Projetados para atender às necessidades de manipulação, transporte e automação de produtos em ambientes controlados, esses sistemas garantem um desempenho superior na criação e manutenção de vácuo.",
            },
        ],
    },
    contrinex: {
        title: "Contrinex",
        subtitle: "Sensores Inteligentes e RFID Industrial",
        logo: "contrinex",
        description:
            "A Contrinex é líder em tecnologia de sensores indutivos e fotoelétricos, segurança e sistemas RFID. Referência mundial, destaca-se em sensores miniatura, sensores de longa distância de detecção e dispositivos para condições extremas, como sensores metálicos resistentes a alta pressão e temperatura.",
        highlight:
            "A VKX Automação Industrial disponibiliza uma ampla gama de produtos Contrinex para atender às necessidade de diversos segmentos industriais.",
        categories: [
            {
                title: "Sensores Fotoelétricos",
                slug: "sensores-fotoeletricos",
                image: "/assets/images/contrinex-sensores-fotoeletricos.webp",
                description:
                    "Os sensores fotoelétricos Contrinex são dispositivos versáteis, amplamente empregados na indústria para uma variedade de aplicações, como detecção de objetos, medição de distâncias, bordas e espessuras. Eles são categorizados em diferentes tipos, incluindo sensores retro reflexivos, sensores de cor e sensores de fibra óptica.",
            },
            {
                title: "Sensores Indutivos",
                slug: "sensores-indutivos",
                image: "/assets/images/contrinex-sensores-indutivos.webp",
                description:
                    "Os Sensores Indutivos da Contrinex são dispositivos altamente eficientes para detecção de objetos metálicos em ambientes industriais. Projetados com tecnologia de ponta, esses sensores oferecem uma resposta rápida e confiável, mesmo em condições adversas, tornando-os ideais para aplicações em linhas de produção e automação.",
            },
            {
                title: "Sensores Ultrassônicos",
                slug: "sensores-ultrassonicos",
                image: "/assets/images/contrinex-sensores-ultrassonicos.webp",
                description:
                    "Os Sensores Ultrassônicos da Contrinex são soluções inovadoras para detecção e medição de distâncias em ambientes industriais. Utilizando tecnologia de ondas sonoras, esses sensores oferecem alta precisão e confiabilidade na detecção de objetos, mesmo em condições desafiadoras, como presença de poeira ou variações de temperatura.",
            },
            {
                title: "Segurança",
                slug: "seguranca",
                image: "/assets/images/contrinex-seguranca.webp",
                description:
                    "A gama de produtos Safetinex produzida pela Contrinex oferece soluções de proteção de alta qualidade para pessoas e máquinas. Ela compreende dispositivos altamente sensíveis do Tipo 4 para dedos, mãos e proteção de acesso em vários comprimentos. Agora a gama também inclui uma linha completa de dispositivos para a proteção de mãos em vários comprimentos para aplicações de Tipo 2, categoria 2, Nível de Desempenho c (PL c), SIL 1.",
            },
        ],
    },
    gefran: {
        title: "Gefran",
        subtitle: "Eletroeletrônicos",
        logo: "gefran",
        description:
            "Gefran é uma empresa Italiana líder no segmento de eletroeletronicos de precisão focada na indústria do plástico e também em diversos segmentos industriais onde são exigidos controle e monitoramento de processos.",
        highlight:
            "A VKX Automação Industrial disponibiliza uma ampla gama de produtos Gefran para atender às necessidade de diversos segmentos industriais.",
        categories: [
            {
                title: "Relés de Estado Sólido",
                slug: "reles-de-estado-solido",
                image: "/assets/images/gefran-reles-estado-solido.webp",
                description:
                    "Relés de Estado Sólido são ideais para aplicações industriais onde confiabilidade e desempenho são essenciais.",
            },
            {
                title: "Réguas Potenciométricas",
                slug: "reguas-potenciometricas",
                image: "/assets/images/gefran-reguas-potenciometricas.webp",
                description:
                    "As Réguas Potenciométricas da Gefran são dispositivos essenciais para a medição e controle precisos de variáveis elétricas em aplicações industriais. Com múltiplos canais e uma construção robusta, essas réguas oferecem uma solução versátil para monitorar e ajustar parâmetros como tensão e corrente, assegurando o desempenho ideal dos sistemas.",
            },
            {
                title: "Transdutores",
                slug: "transdutores",
                image: "/assets/images/gefran-transdutores.webp",
                description:
                    "Os transdutores da Gefran são dispositivos de medição avançados projetados para converter grandezas físicas, como pressão, temperatura e posição, em sinais elétricos. Com alta precisão e confiabilidade, esses transdutores são essenciais para o monitoramento e controle de processos industriais em tempo real.",
            },
            {
                title: "Controladores de Temperatura",
                slug: "controladores-de-temperatura",
                image: "/assets/images/gefran-controladores-de-temperatura.webp",
                description:
                    "Os Controladores de Temperatura da Gefran são soluções essenciais para a automação industrial, projetados para garantir o monitoramento e controle preciso de processos térmicos. Com tecnologia avançada, esses controladores oferecem uma ampla gama de funções, incluindo programação de temperatura, controle proporcional e compensação de alça, assegurando resultados confiáveis e consistentes.",
            },
            {
                title: "Células de Carga",
                slug: "celulas-de-carga",
                image: "/assets/images/gefran-celulas-de-carga.webp",
                description:
                    "As Células de Carga da Gefran são projetadas para fornecer medição precisa e confiável de força e peso em aplicações industriais. Com alta sensibilidade e resistência a sobrecargas, essas células são ideais para monitoramento em processos que exigem controle rigoroso de peso e tensão.",
            },
        ],
    },
    mga: {
        title: "MGA",
        subtitle: "Valvulas Industriais",
        logo: "mga",
        description:
            "Com mais de 30 anos de experiência, a MGA é uma empresa especializada na fabricação de válvulas industriais de alta qualidade, incluindo modelos esfera, tripartida, monobloco e gaveta, para atender a diversos setores industriais com eficiência e confiabilidade.",
        highlight:
            "A VKX Automação Industrial disponibiliza uma ampla gama de produtos MGA para atender às necessidade de diversos segmentos industriais.",
        categories: [
            {
                title: "Válvula de Esfera 1000 WOG",
                slug: "valvula-de-esfera-1000-wog",
                image: "/assets/images/mga-valvula-1000-wog.webp",
                description:
                    "Válvula de bloqueio de fluxo para água, óleo, gás e vapor, suportando até 68,9 bar (1000 Psi) ou 16 bar (232 Psi) em vapor. Com corpo monobloco e tampa roscada, minimiza pontos de fuga e garante vedação estanque. Possui haste à prova de expulsão e opção com base para atuador, disponível apenas na passagem plena.",
            },
            {
                title: "Válvula de Esfera Classe 300",
                slug: "valvula-de-esfera-classe-300",
                image: "/assets/images/mga-valvula-classe-300.webp",
                description:
                    "Válvula de Bloqueio de Fluxo Classe 300 para líquidos, gases e vapores, conforme norma ASME B16.34. Com construção tripartida, facilita a manutenção sem desconectar as extremidades da linha. Possui haste à prova de expulsão e opção com dupla vedação, ideal para maior segurança em linhas de vapor. Compatível com trava de cadeado, garante fácil aplicação e segurança operacional.",
            },
            {
                title: "Válvula de Esfera Latão Forjado Mini",
                slug: "valvula-de-esfera-latao-forjado-mini",
                image: "/assets/images/mga-valvula-latao-forjado-mini.webp",
                description:
                    "As Válvulas de Esfera Mini são ideais para bloqueio de fluxo em tubulações de pequeno diâmetro. Operam em passagem reduzida on/off, com duas posições: totalmente aberta ou fechada, acionadas manualmente por alavanca. Não são indicadas para regulação de vazão. Suportam pressão máxima de 16 bar em temperatura ambiente.",
            },
        ],
    },
};

export const getCategoryPath = (brandSlug, category) => `/${brandSlug}/${category.slug}/`;

export const getWhatsappCategoryUrl = (category) =>
    `https://wa.me/5554999586494?text=${encodeURIComponent(whatsappText(category.title || category))}`;

export const getCategoryPages = () =>
    Object.entries(brandPages).flatMap(([brandSlug, brand]) =>
        brand.categories.map((category) => ({
            brandSlug,
            brand,
            category,
            path: getCategoryPath(brandSlug, category),
        }))
    );

export default brandPages;
