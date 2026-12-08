/**
 * CATÁLOGO MODULAR DE PROJETOS — FABIANO BARROS DE OLIVEIRA
 * =========================================================
 * Como adicionar um novo projeto no futuro (sem editar o index.html):
 * 1. Crie uma pasta em: assets/projects/<slug-do-projeto>/
 * 2. Coloque a imagem de capa (ex.: cover.jpg) e demais fotos/vídeos (.mp4) lá dentro.
 * 3. Adicione um novo objeto na lista PORTFOLIO_PROJECTS abaixo seguindo o mesmo formato.
 *
 * Categorias de filtro disponíveis (categoryKey):
 * - "dem-cae"      -> Simulação DEM & CAE
 * - "cad-mecanico" -> Projetos Mecânicos & CAD
 * - "pbr-digital"  -> Visualização Técnica & Gêmeos Digitais
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: "distribuidor-racao",
    code: "PRJ-01",
    categoryKey: "dem-cae",
    categoryLabel: "Simulação DEM & PD&I",
    title: "Distribuidor de Ração & Gêmeo Digital de Secagem Industrial",
    subtitle: "Otimização da dispersão granular em secadora industrial via Método dos Elementos Discretos (DEM)",
    context: "ISTEO (SENAI-ES) · Projeto Alinutri / PD&I Industrial",
    period: "2025 – Atual",
    role: "Coordenador de Projeto & Simulação DEM / Projeto Mecânico",
    cover: "assets/projects/distribuidor-racao/cover.jpg",
    summary:
      "Modelagem e simulação computacional DEM do braço espalhador oscilante e transporte em esteira para modernização de secadora industrial de ração animal, reduzindo perdas por despejo irregular e consumo energético.",
    description:
      "Desenvolvido no âmbito de PD&I no Instituto SENAI de Tecnologia em Eficiência Operacional (ISTEO), este projeto integra o desenvolvimento de atuadores e mecanismos de distribuição com simulações avançadas pelo Método dos Elementos Discretos (DEM). A análise avaliou a cinemática do braço espalhador (varredura angular de 33,5° sobre leito de 2,2 m), perfis de velocidade de partículas, distribuição transversal de massa e segregação granulométrica, subsidiando o controle automatizado e a arquitetura do gêmeo digital do processo de secagem.",
    highlights: [
      "Simulação DEM tridimensional em regime transiente avaliando raio de partícula, distribuição de massa e magnitude de velocidade (até 5,2 m/s).",
      "Parametrização geométrica do braço espalhador (ângulo de abertura de 33,5° e largura útil de 2,2 m) para homogeneização da camada de secagem.",
      "Base física para detecção de anomalias operacionais, melhoria contínua da qualidade do produto e eficiência térmica da secadora."
    ],
    tools: ["Simulação DEM", "Lethe / Rocky", "ParaView", "CAD 3D", "Python", "Gêmeo Digital"],
    media: [
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-isometrico-01.mp4",
        poster: "assets/projects/distribuidor-racao/poster-isometrico-01.jpg",
        caption: "Simulação DEM 3D (Vista Isométrica 01) — Dinâmica de espalhamento granular sobre o leito da secadora"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-isometrico-02.mp4",
        poster: "assets/projects/distribuidor-racao/poster-isometrico-02.jpg",
        caption: "Simulação DEM 3D (Vista Isométrica 02) — Regime contínuo de deposição e formação de leito"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-vista-topo.mp4",
        poster: "assets/projects/distribuidor-racao/poster-vista-topo.jpg",
        caption: "Simulação DEM (Vista Superior) — Varredura oscilante do braço distribuidor e cobertura transversal"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/alimentacao-esteira-dem.mp4",
        poster: "assets/projects/distribuidor-racao/poster-esteira.jpg",
        caption: "Simulação DEM de Alimentação — Campo de velocidade na descarga do duto sobre a esteira"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/cover.jpg",
        caption: "Distribuição espacial por raio de partículas (4,5 a 7,5 mm) em perspectiva isométrica"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/campo-velocidade-topo.jpg",
        caption: "Mapa de magnitude de velocidade (v Magnitude) e padrões de ondas de deposição na esteira"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/distribuicao-massa-topo.jpg",
        caption: "Análise de densidade superficial e distribuição de massa (kg) ao longo da zona de secagem"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/configuracao-geometrica.jpg",
        caption: "Configuração geométrica e cinemática do braço distribuidor (ângulo de 33,5° e vão de 2,2 m)"
      }
    ]
  },
  {
    id: "triturador-forrageiro-milho",
    code: "PRJ-02",
    categoryKey: "dem-cae",
    categoryLabel: "CAD 3D & Análise Dinâmica DEM",
    title: "Triturador Forrageiro de Milho — Projeto Mecânico & Dinâmica DEM",
    subtitle: "Modelagem construtiva em chapas metálicas e simulação numérica de processamento granular na câmara de corte",
    context: "PD&I em Maquinário Agrícola · Engenharia Mecânica",
    period: "2025 – 2026",
    role: "Projetista Mecânico & Analista de Simulação DEM",
    cover: "assets/projects/triturador-forrageiro-milho/cover.jpg",
    summary:
      "Desenvolvimento CAD 3D completo de triturador forrageiro acoplado a motor elétrico, aliado à simulação dinâmica DEM do escoamento, impacto no rotor de martelos/facas e classificação em peneira perfurada.",
    description:
      "Projeto voltado ao setor agroindustrial combinando concepção mecânica orientada à fabricação (caldeiraria em chapas dobradas, moega de alimentação, câmara de trituração articulada para manutenção, rotor rotativo e cavalete estrutural) com validação virtual por Método dos Elementos Discretos (DEM). As simulações dinâmicas permitiram visualizar a trajetória dos grãos de milho na alimentação, a interação com o conjunto girante e a eficiência de passagem pela peneira classificadora.",
    highlights: [
      "Arquitetura mecânica completa com câmara basculante para acesso rápido ao rotor, peneira intercambiável e acoplamento direto de motor elétrico.",
      "4 cenários de análise dinâmica DEM avaliando alimentação na moega, zona de impacto nas lâminas/martelos e retenção na tela perfurada.",
      "Renderização técnica de produto para comunicação executiva de engenharia e validação conceitual de protótipo."
    ],
    tools: ["SolidWorks", "Simulação DEM", "Caldeiraria", "Máquinas Agrícolas", "Blender 3D", "ParaView"],
    media: [
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-02.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-02.jpg",
        caption: "Análise Dinâmica DEM (Detalhe Interno) — Interação dos grãos de milho com o rotor e peneira perfurada"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-01.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-01.jpg",
        caption: "Análise Dinâmica DEM (Câmara Completa) — Escoamento granular contínuo e zona de cisalhamento"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-03.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-03.jpg",
        caption: "Análise Dinâmica DEM (Vista Frontal) — Distribuição axial de partículas na câmara de processamento"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-04.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-04.jpg",
        caption: "Análise Dinâmica DEM (Conjunto Global) — Alimentação gravitacional na moega superior e descarga"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cover.jpg",
        caption: "Renderização técnica 3D do conjunto completo do triturador forrageiro"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-camara-aberta-motor.jpg",
        caption: "Detalhe da carcaça basculante aberta para inspeção/manutenção e acoplamento do motor elétrico"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-detalhe-alimentacao.jpg",
        caption: "Detalhe construtivo da moega superior, bocal alimentador inclinado e fixações parafusadas"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-vista-lateral.jpg",
        caption: "Vista lateral do equipamento evidenciando ergonomia de alimentação e estrutura tubular"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-isometrico.jpg",
        caption: "Modelo CAD 3D sombreado com arestas técnicas"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-corte-rotor-peneira.jpg",
        caption: "Vista em seção exibindo a geometria interna do rotor, facas e peneira inferior"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-wireframe-tecnico.jpg",
        caption: "Representação técnica em linhas ocultas (wireframe) da montagem mecânica"
      }
    ]
  },
  {
    id: "angulo-repouso-cafe",
    code: "PRJ-03",
    categoryKey: "dem-cae",
    categoryLabel: "Calibração Numérica DEM",
    title: "Calibração DEM de Ângulo de Repouso — Grãos de Café",
    subtitle: "Caracterização reológica e validação de parâmetros de contato granular em ensaio virtual de caixa bipartida",
    context: "Pesquisa Aplicada & Engenharia do Agronegócio",
    period: "2025 – 2026",
    role: "Modelagem Computacional DEM & Pós-Processamento em Python",
    cover: "assets/projects/angulo-repouso-cafe/cover.jpg",
    summary:
      "Simulação numérica DEM polidispersa e rotinas de pós-processamento em Python para determinação dos ângulos de repouso superior e inferior e evolução mássica de grãos de café.",
    description:
      "A calibração precisa de propriedades de atrito estático, atrito de rolamento e restituição é etapa fundamental para simulações confiáveis de máquinas agrícolas, silos e secadores. Neste estudo, modelou-se um aparato de descarga e retenção granular com partículas polidispersas (diâmetros entre 12,6 mm e 13,2 mm), extraindo séries temporais de descarga de massa (estabilização em ~9,0 kg) e perfis estatísticos dos ângulos de repouso superior e inferior frente a valores de referência experimental.",
    highlights: [
      "Modelagem DEM polidispersa com rastreamento de distribuição granulométrica (diâmetro) e campo instantâneo de velocidade (até 2,7 m/s).",
      "Pós-processamento automatizado em Python gerando bandas de confiança estatística para os ângulos de repouso superior (~25,8°) e inferior (~39,0° vs. Ref. 42°).",
      "Monitoramento transiente do escoamento mássico em múltiplos estágios até o equilíbrio estático da pilha granular."
    ],
    tools: ["Lethe / OpenFOAM", "Simulação DEM", "Python (Jupyter)", "ParaView", "Modelagem Matemática"],
    media: [
      {
        type: "video",
        src: "assets/projects/angulo-repouso-cafe/simulacao-dem-diametro.mp4",
        poster: "assets/projects/angulo-repouso-cafe/poster-diametro.jpg",
        caption: "Simulação DEM — Formação das pilhas superior e inferiores mapeada por diâmetro de partícula (0,0126–0,0132 m)"
      },
      {
        type: "video",
        src: "assets/projects/angulo-repouso-cafe/simulacao-dem-velocidade.mp4",
        poster: "assets/projects/angulo-repouso-cafe/poster-velocidade.jpg",
        caption: "Simulação DEM — Evolução transiente da magnitude de velocidade até o repouso estático dos grãos"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/cover.jpg",
        caption: "Estado estacionário do ensaio DEM polidisperso evidenciando os taludes superior e inferior"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/grafico-angulo-repouso.png",
        caption: "Curvas temporais (10–15 s) com faixa de desvio padrão dos ângulos de repouso superior e inferior do café"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/grafico-massa-tempo.png",
        caption: "Evolução temporal da massa acumulada (kg) no aparato durante os estágios de alimentação e acomodação"
      }
    ]
  },
  {
    id: "valvula-guilhotina",
    code: "PRJ-04",
    categoryKey: "cad-mecanico",
    categoryLabel: "Projeto Mecânico & Cinemática CAD",
    title: "Válvula Guilhotina Manual para Sólidos Granulares",
    subtitle: "Concepção mecânica, montagem paramétrica em SolidWorks e animação cinemática de acionamento por fuso",
    context: "Projeto de Equipamentos Industriais · SolidWorks & Blender 3D",
    period: "Abril 2025",
    role: "Projetista Mecânico (Concepção, Modelagem 3D e Simulação Cinemática)",
    cover: "assets/projects/valvula-guilhotina/cover.jpg",
    summary:
      "Projeto mecânico detalhado de válvula guilhotina manual estruturada para controle e bloqueio de fluxo de granulados em silos, moegas e dutos industriais, com guias por roletes e fuso trapezoidal.",
    description:
      "Desenvolvida com foco em robustez estrutural, vedação e facilidade de fabricação/manutenção industrial, a válvula guilhotina utiliza chassi em perfis e chapas metálicas aparafusadas, lâmina deslizante apoiada sobre conjunto de roletes laterais com rolamentos (reduzindo o torque de acionamento sob carga de coluna de grãos) e mecanismo de translação por fuso roscado acionado por volante manual. O fluxo incluiu montagem paramétrica completa no SolidWorks e exportação para Blender 3D para estudo de materiais e animação funcional.",
    highlights: [
      "Sistema interno de guiamento da gaveta por roletes rolamentados distribuídos ao longo do curso, minimizando atrito e travamentos por particulados.",
      "Acionamento linear por volante ergonômico, fuso trapezoidal e castanha articulada fixada à lâmina de bloqueio.",
      "Flanges superior e inferior padronizados com furação perimetral para acoplamento modular em bocais de silos e transportadores."
    ],
    tools: ["SolidWorks", "Projetos de Máquinas", "Elementos de Máquinas", "Caldeiraria", "Blender 3D"],
    media: [
      {
        type: "video",
        src: "assets/projects/valvula-guilhotina/animacao-acionamento.mp4",
        poster: "assets/projects/valvula-guilhotina/poster-acionamento.jpg",
        caption: "Animação 3D do curso completo de abertura e fechamento da lâmina e rotação do volante/fuso"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cover.jpg",
        caption: "Vista isométrica inferior-frontal no SolidWorks destacando volante, fuso e roletes internos"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-isometrico-fechada.jpg",
        caption: "Montagem isométrica superior com flange de passagem e carenagem protetora do curso"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-corte-longitudinal.jpg",
        caption: "Corte longitudinal técnico evidenciando o acoplamento fuso-gaveta, batentes e alinhamento dos roletes"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-detalhe-fuso-roletes.jpg",
        caption: "Detalhe aproximado do fuso roscado, suporte intermediário em cantoneira e mancais dos roletes guia"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-vista-superior-fuso.jpg",
        caption: "Vista ortográfica superior revelando a simetria construtiva dos apoios rolamentados"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-isometrico-frontal.jpg",
        caption: "Perspectiva do conjunto fechado pronto para instalação em linha de transporte granular"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-vista-lateral.jpg",
        caption: "Vista lateral ortográfica com distribuição dos fixadores estruturais"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/blender-viewport-materiais.jpg",
        caption: "Preparação de cena e atribuição de materiais técnicos por subconjunto no Blender 3D"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/blender-shading-estudo.jpg",
        caption: "Estudo de iluminação e sombreamento metálico da estrutura montada no Blender 3D"
      }
    ]
  },
  {
    id: "ventilador-centrifugo",
    code: "PRJ-05",
    categoryKey: "pbr-digital",
    categoryLabel: "Workflow CAD-to-PBR & Gêmeo Digital",
    title: "Ventilador Centrífugo Industrial — Pipeline CAD para Renderização PBR",
    subtitle: "Fluxo completo SolidWorks → Tratamento de Malha → UV Mapping no Blender → Texturização Física no Substance 3D",
    context: "Engenharia de Produto & Representação Digital de Alta Fidelidade",
    period: "Abril 2025",
    role: "Projetista Mecânico & Especialista em Visualização Técnica 3D / Gêmeos Digitais",
    cover: "assets/projects/ventilador-centrifugo/cover.jpg",
    summary:
      "Desenvolvimento de pipeline técnico integrando montagem mecânica de ventilador centrífugo industrial (voluta, dutos flangeados, transições de caldeiraria e motor WEG) à geração de ativo 3D PBR fotorrealista.",
    description:
      "Este projeto documenta a metodologia de engenharia visual aplicada ao desenvolvimento de gêmeos digitais de equipamentos industriais. A partir da montagem paramétrica em SolidWorks (voluta reforçada com nervuras, bocal de sucção, transições quadrado-redondo, curva em gomos flangeada, duto vertical e base metálica com motor elétrico WEG), executou-se o controle rigoroso de tesselação/malha (quads & tris) para exportação FBX, organização de subconjuntos e abertura de malha UV no Blender 3D, culminando na texturização baseada em física (PBR 4K — aço galvanizado, pintura eletrostática e desgaste realista) no Adobe Substance 3D Painter.",
    highlights: [
      "Integração sem perda geométrica entre CAD paramétrico de engenharia (SolidWorks) e motores de visualização em tempo real / fotorrealismo.",
      "Separação modular de subconjuntos de caldeiraria (transições, curvas segmentadas, flanges e carcaça espiral) com mapeamento UV dedicado.",
      "Texturização PBR 4K no Substance 3D Painter reproduzindo fielmente chapas galvanizadas, soldas, fixadores e motorização elétrica WEG."
    ],
    tools: ["SolidWorks", "Blender 3D", "Substance 3D Painter", "Caldeiraria", "Gêmeos Digitais", "PBR / UV Mapping"],
    media: [
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/cover.jpg",
        caption: "Renderização final fotorrealista (PBR) do conjunto ventilador centrífugo, base metálica e rede de dutos"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-conjunto-frontal.jpg",
        caption: "Vista global do equipamento destacando a proporção vertical da tubulação de recalque e bocal difusor"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-motor-weg-carcaca.jpg",
        caption: "Detalhe lateral do acionamento por motor elétrico WEG sobre cavalete metálico e transição flangeada"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-voluta-succao.jpg",
        caption: "Close-up da carcaça espiral (voluta) com nervuras estruturais radiais e flange de sucção"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-detalhe-bocal-curva.jpg",
        caption: "Detalhe de textura de chapa de aço galvanizado na curva em gomos e bocal retangular de descarga"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-componentes-dutos.jpg",
        caption: "Subconjuntos modulares de caldeiraria: transições quadrado-redondo, trecho reto e curva flangeada"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/cad-montagem-solidworks.jpg",
        caption: "Etapa 1 — Montagem mecânica paramétrica de alto nível modelada no SolidWorks"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/malha-exportacao-fbx.jpg",
        caption: "Etapa 2 — Controle de densidade poligonal (Quads & Triangles) e soldagem de vértices para exportação FBX"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/vista-explodida-subconjuntos.jpg",
        caption: "Etapa 3 — Vista explodida e organização hierárquica dos subconjuntos e elementos de fixação no Blender"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/mapeamento-uv-blender.jpg",
        caption: "Etapa 4 — Geração e empacotamento de mapas UV de alta densidade (conjunto motor WEG + base)"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/texturizacao-pbr-substance.jpg",
        caption: "Etapa 5 — Criação de camadas de materiais físicos (metal, rugosidade e normais 4K) no Adobe Substance 3D Painter"
      }
    ]
  },
  {
    id: "rilaa",
    code: "PRJ-06",
    categoryKey: "cad-mecanico",
    categoryLabel: "Projeto Mecânico & Detalhamento Executivo",
    title: "RILAA — Régua Independente Lamelar Auto Ajustável",
    subtitle: "Engenharia mecânica em SolidWorks, 3 variantes de acionamento elástico e detalhamento executivo para fornos de pelotização",
    context: "ISTEO (SENAI-ES) · Vale S.A. × DSL Engenharia",
    period: "2023 – 2024",
    role: "Projetista Mecânico (Modelagem 3D, GD&T, Vistas Explodidas e Pacote de Fabricação)",
    cover: "assets/projects/rilaa/cover.jpg",
    summary:
      "Desenvolvimento mecânico completo em SolidWorks de dispositivo autoajustável (versões RILAA-MH, RILAA-ML e RILAA-MT) para interface comporta-grelhas de fornos de pelotização, incluindo montagem modular em série de 4 metros e detalhamento 2D para fabricação.",
    description:
      "Executado no Instituto SENAI de Tecnologia (ISTEO) em parceria com Vale S.A. e DSL Engenharia, o projeto RILAA visou otimizar operação, manutenção e segurança na interface do conjunto comporta e grelhas de fornos de pelotização de minério de ferro. Foram modeladas três concepções construtivas completas — RILAA-MH (mola helicoidal DIN 2098 com guias e haste), RILAA-ML (feixe de mola tipo lâmina) e RILAA-MT (mola de torção) — além de mecanismo limitador de curso linear/angular, especificação de elementos normalizados DIN, bicos graxeiros estratégicos, vistas explodidas com balões e folhas executivas A3/A4 com BOM, culminando na montagem em série de 10 módulos (4.000 mm).",
    highlights: [
      "Três arquiteturas completas em SolidWorks 2023: RILAA-MH (mola helicoidal DIN 2098), RILAA-ML (mola lâmina) e RILAA-MT (mola de torção), com mecanismo limitador ajustável.",
      "Detalhamento executivo integral para fabricação e caldeiraria em formatos A3/A4 com especificação de soldagem, tolerâncias dimensionais (DIN 509 / ajustes H11), vistas explodidas e listas de materiais (BOM).",
      "Integração modular em série de 10 unidades independentes totalizando 4.000 mm (4 m) de extensão operacional no forno de pelotização."
    ],
    tools: ["SolidWorks", "GD&T", "Normas DIN", "Caldeiraria & Soldagem", "Detalhamento 2D / BOM", "Mineração"],
    media: [
      {
        type: "image",
        src: "assets/projects/rilaa/cover.jpg",
        caption: "Montagem principal RILAA-MH (Mola Helicoidal DIN 2098) com mecanismo limitador, base fixa e lâmina independente"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-serie-10-modulos.jpg",
        caption: "Montagem modular em série composta por 10 conjuntos RILAA-MH lado a lado (comprimento total de 4.000 mm)"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-mh.jpg",
        caption: "Vista explodida completa do modelo RILAA-MH com balões enumerados para montagem e manutenção"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/dispositivo-mola-helicoidal.jpg",
        caption: "Subconjunto autoajustável RILAA-MH: mola helicoidal DIN 2098, guias usinadas, haste e engate articulado"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/mecanismo-limitador.jpg",
        caption: "Mecanismo limitador ajustável responsável pela limitação linear/angular e atenuação de esforços"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/conjunto-base-lamina.jpg",
        caption: "Subconjunto estrutural de caldeiraria: base fixa, lâmina independente e bases de junção"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-rilaa-ml.jpg",
        caption: "Variante construtiva RILAA-ML equipada com elemento elástico de mola tipo lâmina (feixe de mola)"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-ml.jpg",
        caption: "Vista explodida com balões de identificação da variante RILAA-ML"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-rilaa-mt.jpg",
        caption: "Variante construtiva RILAA-MT projetada com sistema de mola de torção e retorno ajustável"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-mt.jpg",
        caption: "Vista explodida com balões de identificação da variante RILAA-MT"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/desenho-tecnico-rilaa-mh.jpg",
        caption: "Folha de detalhamento executivo 2D da montagem principal RILAA-MH com limites de curso e lista de materiais"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/desenho-tecnico-conjunto-4m.jpg",
        caption: "Folha de detalhamento geral da montagem em série de 10 unidades (4.000 mm)"
      }
    ]
  },
  {
    id: "filtro-manga",
    code: "PRJ-07",
    categoryKey: "dem-cae",
    categoryLabel: "Projeto CAD & Análise Estrutural FEA",
    title: "Filtro de Manga Industrial — Projeto CAD & Validação Estrutural FEA",
    subtitle: "Modelagem mecânica em SolidWorks, otimização com contraventamento e memorial de cálculo FEA no SimScale (NBR 8800 / AWS D1.1)",
    context: "Projeto Estrutural & Equipamento Industrial · ENPRO Jr. (Serra, ES)",
    period: "Março 2025",
    role: "Projetista Mecânico & Analista Estrutural FEA",
    cover: "assets/projects/filtro-manga/cover.jpg",
    summary:
      "Projeto mecânico 3D em SolidWorks e análise estrutural por Elementos Finitos (SimScale) da base metálica contraventada em aço ASTM A36 para suporte de filtro de manga industrial de 516 kg, validada pelas normas NBR 8800:2008, NBR 8681:2003 e AWS D1.1.",
    description:
      "Elaborado em conjunto com a equipe técnica para validação estrutural de um filtro de manga industrial (massa nominal de 516 kg; carga de projeto de 5,57 kN considerando 10% de acréscimo operacional). Após identificar concentrações de tensão na iteração inicial sem contraventamento (pico de 227,1 MPa), projetou-se a Revisão 2 em aço ASTM A36 (Fy = 250 MPa) incorporando contraventamento diagonal, cantoneiras de apoio e sapatas reforçadas chumbadas ao solo. A validação FEA com malha tetraédrica no SimScale reduziu a tensão máxima nas faces de apoio para 35,33 MPa (fator de confiabilidade FC ≈ 3,47 frente à tensão admissível de 125 MPa) e limitou o deslocamento máximo a 0,491 mm.",
    highlights: [
      "Redesenho estrutural (Revisão 2) com introdução de contraventamento metálico em aço ASTM A36, reduzindo drasticamente os picos de Von Mises frente à revisão inicial sem travamento.",
      "Validação estática FEA no SimScale sob carga distribuída de 5,57 kN: tensão máxima de 35,33 MPa nas interfaces de apoio (FC ≈ 3,47; FS = 2) e deslocamento máximo de 0,491 mm.",
      "Memorial de cálculo completo e folhas executivas de fabricação em conformidade com NBR 8800:2008, NBR 8681:2003 e recomendações de soldagem AWS D1.1."
    ],
    tools: ["SolidWorks", "SimScale (FEA)", "Estruturas Metálicas", "NBR 8800 / AWS D1.1", "Memorial de Cálculo", "ASTM A36"],
    media: [
      {
        type: "image",
        src: "assets/projects/filtro-manga/cover.jpg",
        caption: "Montagem completa do Filtro de Manga industrial com câmara filtrante, bocais, tremonha e base metálica"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/estrutura-metalica-contraventada.jpg",
        caption: "Revisão 2 — Estrutura metálica de suporte em tubos quadrados, cantoneiras, contraventamento diagonal e sapatas soldadas"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-von-mises-isometrica.jpg",
        caption: "Análise FEA (SimScale) — Mapa isométrico de tensões de Von Mises na estrutura contraventada (35,33 MPa nas faces de apoio)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-von-mises-frontal.jpg",
        caption: "Análise FEA (SimScale) — Vista frontal das tensões de Von Mises (escala ampliada 20×)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-isometrica.jpg",
        caption: "Análise FEA — Magnitude de deslocamento isométrica (máximo de 0,491 mm sob carga de 5,57 kN)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-frontal.jpg",
        caption: "Análise FEA — Vista frontal da deformada e distribuição de deslocamentos nos pórticos"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-detalhe.jpg",
        caption: "Detalhe das regiões de maior deslocamento nas cantoneiras superiores de apoio do filtro"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/condicoes-contorno-apoios.jpg",
        caption: "Condições de contorno FEA — Restrições fixas de engastamento nas sapatas com parafusos chumbadores"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/condicoes-contorno-carga.jpg",
        caption: "Condições de contorno FEA — Aplicação da carga distribuída uniforme de 5,57 kN nas cantoneiras de apoio"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-comparativo-sem-contraventamento.jpg",
        caption: "Comparativo de engenharia (Revisão 1 sem contraventamento) — Pico de 227,1 MPa que motivou o reforço estrutural"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/estrutura-revisao-inicial.jpg",
        caption: "Geometria estrutural inicial (Revisão 1) anterior à inserção dos perfis de contraventamento"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/conjunto-filtro-superior.jpg",
        caption: "Subconjunto superior do Filtro de Manga (516 kg) utilizado para definição das cargas estáticas de projeto"
      }
    ]
  }
];
