import type { CaseKey } from "@/i18n/config";

/**
 * Textos do site em português, a língua-fonte. en.ts e es.ts seguem esta mesma forma.
 * Nenhum texto vive dentro dos componentes.
 * Trechos entre [colchetes] são provisórios e continuam visíveis até o conteúdo final.
 */
/** Uma imagem de caso: caminho em public/ sem extensão (.webp ou .png), tamanho exibido e texto alternativo. */
export type CaseImage = { src: string; width: number; height: number; alt: string };

/** Um card: rótulo, título sem ponto final e, opcionalmente, uma nota curta com " - ". */
type CaseCard = { label: string; title: string; note?: string };

/** O conteúdo real de um caso, no molde: Problema, Metodologia, Análise, Decisão, Entrega, Resultado. */
export type CaseStudyContent = {
  skills: string[];
  method: string[];
  tools: string[];
  cover: CaseImage;
  problem: {
    paragraphs: string[];
    /** Risco, hipótese... em tópicos. */
    points?: { label: string; text: string }[];
    /** Um card na largura toda, acima dos outros (ex.: "Objetivo geral"). */
    goal?: CaseCard;
    cards: CaseCard[];
  };
  methodology: { lead: string; cards: (CaseCard & { image: CaseImage })[] };
  analysis: {
    lead: string;
    /** Cabeçalho das três colunas da tabela (ex.: Pergunta, Objetivo, Insight). */
    columns?: [string, string, string];
    /** Cada linha: título, texto, dado curto em mono e, se houver, uma citação com a fonte. */
    rows: { title: string; text: string; data: string; quote?: string; source?: string }[];
    flow: CaseFlow;
    crossTitle: string;
    crossings: { title: string; text: string }[];
  };
  decision: {
    lead: string;
    /** Barras de preferência, quando houver votação. */
    chart?: { label: string; options: { letter: string; value: number; caption: string }[] };
    cards: CaseCard[];
  };
  delivery: {
    lead: string;
    /** Com `demo` (título do iframe para o leitor de tela), mostra o Storybook ao vivo no lugar da imagem. */
    items: { image: CaseImage; caption: string; demo?: string }[];
    /** Links para o que foi entregue (ex.: Storybook e GitHub), como botões. */
    links?: { label: string; href: string }[];
  };
  result: {
    lead: string;
    metrics: { value: string; label: string }[];
    image?: CaseImage;
    /** Observação em letra pequena depois dos números. */
    note?: string;
  };
};

/** Um vídeo de caso (MP4 em public/, sem som), com o poster em .webp e o texto alternativo. */
export type CaseVideo = { src: string; poster: string; width: number; height: number; alt: string };

/**
 * Um bloco do caso em formato de artigo. "list" com `label` deixa o começo do item em negrito.
 * "table" com `stack` vira uma lista de cartões no celular (para tabelas de texto longo).
 */
export type CaseArticleBlock =
  | { kind: "text"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; ordered?: boolean; items: { label?: string; text: string }[] }
  | { kind: "table"; columns: string[]; rows: string[][]; stack?: boolean }
  | { kind: "metrics"; label: string; items: { value: string; label: string }[] }
  | { kind: "video"; video: CaseVideo }
  | { kind: "image"; image: CaseImage; caption?: string }
  /** Caixinhas lado a lado (rótulo + texto), como os objetivos do case da Wiipo. */
  | { kind: "cards"; cards: { label: string; title: string }[] }
  /**
   * Diagrama em etapas, de cima para baixo, em texto de verdade (não imagem). Cada etapa tem
   * um rótulo opcional e uma ou mais caixas; a última etapa fica em destaque.
   */
  /** Cards com imagem em cima, como os de metodologia do case da Wiipo. */
  | { kind: "methods"; cards: (CaseCard & { image: CaseImage })[] }
  | {
      kind: "stages";
      label: string;
      stages: { label?: string; items: { title: string; note?: string }[] }[];
    };

/**
 * O caso em formato de artigo: as seções seguem a ordem do texto original, em vez do molde
 * Problema, Metodologia, Análise, Decisão, Entrega e Resultado.
 */
export type CaseArticleContent = {
  subtitle: string;
  /** Os dados do caso no cabeçalho (Papel, Empresa, Período...). */
  facts: { label: string; value: string }[];
  cover: CaseImage;
  sections: { id: string; title: string; blocks: CaseArticleBlock[] }[];
};

/**
 * O diagrama da análise. "merge": várias entradas levam a uma decisão.
 * "chain": uma sequência de etapas, a última em destaque.
 * "chips": um nome passando por etapas, em etiquetas (ex.: spacing → --ali-spacing-4 → p-4).
 */
type CaseFlow =
  | { kind: "merge"; label: string; inputs: string[]; decisionLabel: string; decision: string }
  | { kind: "chain"; label: string; steps: { title: string; note: string }[] }
  | { kind: "chips"; label: string; title: string; chips: string[]; caption: string };

/** Um caso de produto. Com `study`, a página usa o molde real; sem ele, o modelo provisório. */
type CaseText = {
  company: string;
  years: string;
  role: string;
  tags: string[];
  title: string;
  summary: string;
  result: string;
  /** Imagem 16:10 do card na Home e em Casos. Sem ela, o card mostra uma área reservada. */
  cardImage?: CaseImage;
  study?: CaseStudyContent;
  /** No lugar de `study`, o caso em formato de artigo. */
  article?: CaseArticleContent;
};

/**
 * O ícone de cada ferramenta, os mesmos da Introdução do Storybook do ali-ui. Turborepo, Vitest
 * e Biome não têm logo: usam um ícone da função (camadas, testes e lint).
 */
export type StackIcon =
  | "react"
  | "typescript"
  | "tailwind"
  | "pnpm"
  | "turborepo"
  | "vite"
  | "vitest"
  | "biome"
  | "github"
  | "storybook"
  | "vercel";
/** Um papel na linha do tempo. Texto corrido ou tópicos; o link leva à lista Web e marca. */
type ExperienceItem = {
  period: string;
  place: string;
  title: string;
  text?: string;
  bullets?: string[];
  link?: string;
};

/** Um trabalho de Web e marca. Com `href`, o link vira botão; sem ele, fica como texto provisório. */
type WebItem = {
  name: string;
  description: string;
  meta: string;
  link: string;
  href?: string;
  /** Miniatura em public/, sem extensão. Sem ela, aparece a área reservada. */
  image?: CaseImage;
};

type StackGroup = {
  title: string;
  items: { name: string; description: string; icon: StackIcon }[];
};

export const pt = {
  site: {
    name: "Adrián Silva Fuentes",
    /** O nome curto, em texto, no lugar do logo no cabeçalho. */
    shortName: "Adrián",
    title: "Adrián Silva Fuentes · Product Design Engineer",
    description:
      "Designer de produto sênior que leva o problema até o produto entregue, com design e código.",
  },
  nav: {
    label: "Principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Início",
    work: "Casos",
    resume: "Experiência",
    contact: "Contato",
  },
  language: {
    label: "Idioma",
  },
  theme: {
    label: "Tema",
    light: "Claro",
    dark: "Escuro",
  },
  home: {
    role: "Product Design Engineer",
    /** O título da abertura, em duas linhas; "Ali" leva o destaque na cor da marca. */
    title: {
      first: "Oi! Sou o Adrián,",
      before: "mas todo mundo me chama de ",
      name: "Ali :)",
    },
    lead: "Sou Product Designer Sênior, apaixonado por criar produtos com propósito por meio de UX e design de interação.",
    seeWork: "Ver casos",
    talk: { label: "Falar comigo", href: "https://www.linkedin.com/in/adriansilvafuentes/" },
    portraitAlt: "Adrián sorrindo, de boné e lenço, em frente a um moinho.",
    /** Os adesivos sobre o retrato (imagens com texto em inglês): o que cada um diz, para o leitor de tela. */
    tags: { uxUi: "UI/UX Design", product: "Product Engineer", branding: "Branding & Identity" },
    /** Rótulo das áreas que ainda esperam imagem, lido pelo leitor de tela antes do nome. */
    reserved: "Espaço reservado",
    proofs: {
      title: "Provas",
      items: [
        {
          project: "GKO Fretes XT",
          value: "[+X]",
          result: "pontos de NPS depois de adaptar os padrões visuais do produto.",
          note: "[precisa do número real]",
        },
        {
          project: "Senior Systems Icon Lib",
          value: "1.500+",
          result: "ícones criados internamente, no lugar de recursos externos pagos.",
          note: "[custo evitado, se houver]",
        },
        {
          project: "ali-ui",
          value: "AA",
          result: "contraste verificado por teste automático, nos temas claro e escuro.",
          note: "projeto próprio, do zero",
        },
      ],
    },
    process: {
      eyebrow: "Como trabalho",
      title: "Do problema ao resultado, com as mãos no produto.",
      steps: [
        {
          title: "Descobrir",
          description:
            "Pesquisa de campo, entrevistas e dados de uso para entender onde a experiência trava e quanto isso custa.",
        },
        {
          title: "Decidir",
          description:
            "Transformo o que aprendi em prioridades e defino a métrica de sucesso antes da primeira tela.",
        },
        {
          title: "Construir",
          description:
            "Design e código no mesmo fluxo, com IA para acelerar e um design system para manter a consistência.",
        },
        {
          title: "Medir",
          description:
            "Testo com usuários e acompanho os números depois do lançamento. O que aprendo volta para o próximo ciclo.",
        },
      ],
    },
    cases: {
      title: "Casos selecionados",
      seeAll: "Ver todos os casos",
      viewCase: "Ver caso",
      image: "Imagem do caso",
    },
    built: {
      eyebrow: "Projeto mais recente",
      status: "Em andamento",
      title: "Ali Design System, feito do zero.",
      lead: "Tokens, componentes e documentação, com contraste testado a cada build. Este painel é o Storybook de verdade: dá para clicar e digitar.",
      demo: "Demonstração interativa do Ali Design System, carregada do Storybook",
      storybook: { label: "Abrir o Storybook", href: "https://ali-ui-delta.vercel.app" },
      github: { label: "Ver no GitHub", href: "https://github.com/AdrianSilvaFuentes/ali-ui" },
      palette: "Escala de cinzas e o amarelo da marca, tirados dos tokens do ali-ui",
      samples: {
        label: "Amostras de componentes do ali-ui",
        button: { name: "Button", label: "Salvar" },
        input: { name: "Input", label: "Nome do projeto", value: "ali-ui" },
        select: { name: "Select", label: "Tema", options: ["Claro", "Escuro"] },
      },
    },
    stack: {
      title: "Stack",
      groups: [
        {
          title: "Componentes e estilos",
          items: [
            { name: "React", description: "componentes", icon: "react" },
            { name: "TypeScript", description: "em modo estrito", icon: "typescript" },
            {
              name: "Tailwind CSS 4",
              description: "estilos a partir dos tokens",
              icon: "tailwind",
            },
          ],
        },
        {
          title: "Repositório e construção",
          items: [
            { name: "pnpm", description: "instalação", icon: "pnpm" },
            { name: "Turborepo", description: "monorepo", icon: "turborepo" },
            { name: "Vite", description: "build", icon: "vite" },
          ],
        },
        {
          title: "Qualidade",
          items: [
            { name: "Vitest", description: "testes, incluindo contraste WCAG", icon: "vitest" },
            { name: "Biome", description: "lint e formatação", icon: "biome" },
            { name: "GitHub Actions", description: "verificação automática", icon: "github" },
          ],
        },
        {
          title: "Documentação e publicação",
          items: [
            { name: "Storybook 9", description: "documentação", icon: "storybook" },
            { name: "Vercel", description: "publicação", icon: "vercel" },
          ],
        },
      ] as StackGroup[],
    },
    before: {
      eyebrow: "Antes do produto",
      title: "Antes de produto, eu já desenhava e publicava sites e marcas.",
      lead: "Design e código feitos à mão, com a bagagem de marketing por trás de cada decisão.",
      items: [
        {
          title: "Web design e UI",
          description:
            "Landings, blogs e e-commerce do Figma ao HTML, CSS e WordPress. [3+ anos, NODO.team]",
          link: "Ver sites",
        },
        {
          title: "Branding e identidade",
          description:
            "Marca, identidade visual e presença web de uma empresa nos EUA. [The Rio System]",
          link: "Ver marcas",
        },
      ],
      thumbnails: [
        // Decorativas (o texto ao lado já diz do que se trata), por isso sem texto alternativo.
        { label: "Landing", image: { src: "/casos/web/ailex", width: 1200, height: 869, alt: "" } },
        {
          label: "Logo / marca",
          image: { src: "/casos/web/the-rio-system", width: 1200, height: 869, alt: "" },
        },
        {
          label: "Landing",
          image: { src: "/casos/web/novamineralis", width: 1200, height: 869, alt: "" },
        },
        {
          label: "Página de marca",
          image: { src: "/casos/web/identa", width: 1080, height: 820, alt: "" },
        },
      ] as { label: string; image?: CaseImage }[],
    },
  },
  work: {
    eyebrow: "Casos",
    title: "Produtos que melhorei e sites e marcas que desenhei.",
    filters: { label: "Filtrar casos", all: "Tudo", product: "Produto", web: "Web e marca" },
    product: { title: "Produto", readCase: "Ver caso", image: "Imagem do caso" },
    web: {
      title: "Web e marca",
      thumbnail: "Miniatura",
      reserved: "Espaço reservado",
      items: [
        {
          name: "Ailex",
          description: "UI design · site responsivo de uma legal tech",
          meta: "2023",
          link: "Ver no Behance",
          href: "https://www.behance.net/gallery/160898291/UI-Design-Ailex-Tech",
          image: {
            src: "/casos/web/ailex",
            width: 1200,
            height: 869,
            alt: "Site da Ailex no computador e no celular, com o topo laranja, um notebook e as seções Nosotros, Características e Productos",
          },
        },
        {
          name: "Novamineralis",
          description: "UI design · site responsivo de uma empresa de tecnologia para mineração",
          meta: "2025",
          link: "Ver no Behance",
          href: "https://www.behance.net/gallery/197578587/UI-Design-(Novamineralis)",
          image: {
            src: "/casos/web/novamineralis",
            width: 1200,
            height: 869,
            alt: "Site da Novamineralis no computador e no celular, com a foto de uma mina no topo, o título sobre extração de minerais e uma cientista no laboratório",
          },
        },
        {
          name: "[Nome do site]",
          description: "Landing page · Figma, HTML, CSS, WordPress",
          meta: "NODO.team · [ano]",
          link: "[Ver site]",
        },
        {
          name: "[Nome da loja]",
          description: "E-commerce · arquitetura de informação e SEO",
          meta: "NODO.team · [ano]",
          link: "[Ver site]",
        },
        {
          name: "The Rio System",
          description: "Marca, identidade visual e presença web",
          meta: "2022",
          link: "Ver no Behance",
          href: "https://www.behance.net/gallery/151215671/Branding-Identity-The-Rio-System",
          image: {
            src: "/casos/web/the-rio-system",
            width: 1200,
            height: 869,
            alt: "Logotipo da The Rio System em branco sobre o céu azul do Rio de Janeiro, com o Pão de Açúcar e o Cristo Redentor ao fundo",
          },
        },
        {
          name: "Clínica iDenta",
          description: "Branding e social media de uma clínica odontológica",
          meta: "2024",
          link: "Ver no Behance",
          href: "https://www.behance.net/gallery/211890569/Social-Media-iDenta",
          image: {
            src: "/casos/web/identa",
            width: 1080,
            height: 820,
            alt: "Logotipo da Clínica iDenta em branco sobre a foto de mãos com luvas pretas segurando um modelo de arcada dentária",
          },
        },
      ] as WebItem[],
    },
    /** Os casos de produto. A ordem e os endereços estão em src/i18n/config.ts (cases). */
    cases: {
      cogncore: {
        company: "CognCore Medical",
        years: "2026",
        role: "Brand Designer",
        tags: ["Branding", "Identidade visual", "Logo", "Manual de marca"],
        title: "Identidade visual da CognCore Medical",
        summary:
          "A evolução da marca de uma plataforma de avaliação na residência médica, do conceito “devido processo” ao manual de marca.",
        result: "Identidade visual e manual de marca",
        cardImage: {
          src: "/casos/cogncore/cogncore-card",
          width: 1200,
          height: 750,
          alt: "Logo da CognCore em branco sobre um degradê de verde-água a azul-marinho",
        },
        article: {
          subtitle: "Do conceito “devido processo” ao manual de marca",
          facts: [
            { label: "Papel", value: "Brand Designer" },
            { label: "Ano", value: "2026" },
          ],
          cover: {
            src: "/casos/cogncore/cogncore-capa",
            width: 1168,
            height: 420,
            alt: "Logo da CognCore em branco sobre um degradê de verde-água a azul-marinho, com textura granulada e linhas diagonais",
          },
          sections: [
            {
              id: "ponto-de-partida",
              title: "O ponto de partida",
              blocks: [
                {
                  kind: "cards",
                  cards: [
                    {
                      label: "Sobre o cliente",
                      title:
                        "Anestesiologista e coordenador de residência médica. Na linha de frente do ensino médico, identificou a lacuna entre avaliação subjetiva e competência comprovada. Fundou a CognCore Medical para resolver esse problema.",
                    },
                    {
                      label: "O desafio da marca",
                      title:
                        "A CognCore já existe como marca registrada. O objetivo é evoluir a identidade visual para refletir a missão: transformar matrizes de competência em dados auditáveis.",
                    },
                    {
                      label: "Público-alvo",
                      title:
                        "Coordenadores de residência · Consultores do Ministério da Saúde · Gestores do sistema CNRM",
                    },
                  ],
                },
                { kind: "heading", text: "Diretrizes visuais" },
                {
                  kind: "list",
                  items: [
                    { text: "Estética clean, com referência em Apple e Linear" },
                    { text: "Sensação de app mobile, não de software hospitalar pesado" },
                    { text: "Non high-tech: acessível, não intimidador" },
                    { text: "Tangível e moderno, traduzindo dados complexos de forma clara" },
                  ],
                },
              ],
            },
            {
              id: "metodologia",
              title: "Metodologia",
              blocks: [
                {
                  kind: "text",
                  text: "Do mercado ao traço final: referências, conceito, esboços à mão e digitalização.",
                },
                {
                  kind: "methods",
                  cards: [
                    {
                      label: "Benchmark",
                      title:
                        "Referência base: ícone geométrico abstrato, não ilustrativo, monocromático e com wordmark sans-serif bold",
                      image: {
                        src: "/casos/cogncore/cogncore-metodo-benchmark",
                        width: 768,
                        height: 360,
                        alt: "Sites de marcas da área da saúde lado a lado no celular",
                      },
                    },
                    {
                      label: "Conceitualização",
                      title:
                        "Cinco frentes de exploração convergindo nos três pilares centrais: segurança, jurídico e avaliação",
                      image: {
                        src: "/casos/cogncore/cogncore-metodo-conceitualizacao",
                        width: 768,
                        height: 360,
                        alt: "Mapa à mão das frentes de exploração, com ícones desenhados para cada uma",
                      },
                    },
                    {
                      label: "Rascunhos",
                      title:
                        "Exploração do isologo a partir da letra C: a forma 3D simula os três pilares e o blob, uma “célula”",
                      image: {
                        src: "/casos/cogncore/cogncore-metodo-rascunhos",
                        width: 768,
                        height: 360,
                        alt: "Esboços a lápis do isologo: cubos abertos em forma de C com um blob em forma de haltere",
                      },
                    },
                    {
                      label: "Digitalização",
                      title:
                        "Esboços digitalizados e refinados: rotação, escala de cinzas, simetria e traços mais precisos",
                      image: {
                        src: "/casos/cogncore/cogncore-metodo-digitalizacao",
                        width: 768,
                        height: 360,
                        alt: "Grade de variações digitalizadas do isologo, em preto e cinza",
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: "conceito",
              title: "O conceito: o devido processo",
              blocks: [
                {
                  kind: "text",
                  text: "Partimos de cinco frentes de exploração (clínico, segurança, dados, jurídico e avaliação) e fomos convergindo até os três pilares mais centrais: segurança de dados, jurídico e avaliação. Desses três nasceu o conceito que guia toda a marca.",
                },
                {
                  kind: "text",
                  text: "O devido processo garante que todas as regras, etapas e prazos do processo sejam rigorosamente cumpridos.",
                },
                {
                  kind: "stages",
                  label:
                    "Diagrama do conceito: cinco frentes de exploração (Segurança, Dados, Jurídico, Avaliação e Clínico) convergem em três conceitos centrais (Segurança LGPD, Processo legal e Formação), que levam ao conceito central criativo Devido processo e à missão Formar melhores profissionais da saúde",
                  stages: [
                    {
                      label: "Exploração inicial",
                      items: [
                        { title: "Segurança" },
                        { title: "Dados" },
                        { title: "Jurídico" },
                        { title: "Avaliação" },
                        { title: "Clínico" },
                      ],
                    },
                    {
                      label: "Conceitos centrais",
                      items: [
                        { title: "Segurança LGPD" },
                        { title: "Processo legal" },
                        { title: "Formação" },
                      ],
                    },
                    { items: [{ title: "Devido processo", note: "Conceito central criativo" }] },
                    {
                      items: [{ title: "Formar melhores profissionais da saúde", note: "Missão" }],
                    },
                  ],
                },
              ],
            },
            {
              id: "logo",
              title: "Logo e variações",
              blocks: [
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-construcao",
                    width: 1920,
                    height: 1080,
                    alt: "Construção do logo em contorno sobre grid, com as linhas diagonais que alinham o isologo e o wordmark COGN CORE em duas linhas",
                  },
                  caption: "Construção do logo",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-variacoes",
                    width: 1920,
                    height: 1080,
                    alt: "As quatro versões da marca em preto: logo principal, isologo, wordmark horizontal e wordmark stacked",
                  },
                  caption: "Logo principal, isologo, wordmark horizontal e wordmark stacked",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-variacoes-cores",
                    width: 1920,
                    height: 1080,
                    alt: "As quatro versões da marca sobre fundo branco, preto, azul e verde-água",
                  },
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-fundos",
                    width: 1920,
                    height: 1080,
                    alt: "Logo sobre fundos: degradês azul, ciano e verde nas versões basic e shadder, cor sólida azul, monocromático preto e fundo claro",
                  },
                  caption: "Logo sobre fundos",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-icones-app",
                    width: 1920,
                    height: 1080,
                    alt: "Isologo como ícone de app em quatro versões: degradê azul, fundo verde-água claro, fundo preto e fundo branco",
                  },
                  caption: "Isologo como ícone de app",
                },
              ],
            },
            {
              id: "uso",
              title: "Regras de uso",
              blocks: [
                { kind: "heading", text: "Área de arejamento" },
                {
                  kind: "text",
                  text: "Para garantir a legibilidade e a integridade da marca, deve-se manter uma área de espaçamento ao seu redor. Nenhum elemento gráfico deve invadir esse espaço, que é medido em relação ao espaço ocupado por um elemento do logo.",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-arejamento",
                    width: 1920,
                    height: 1080,
                    alt: "Isologo e logo principal com a área de arejamento marcada nos quatro cantos pelo blob do próprio logo",
                  },
                },
                { kind: "heading", text: "Usos incorretos" },
                {
                  kind: "text",
                  text: "A orientação, a cor e a composição devem permanecer como indicado no manual. Os erros mais comuns:",
                },
                {
                  kind: "list",
                  items: [
                    { text: "Não contornar o logo" },
                    { text: "Não rotacionar o logo" },
                    { text: "Não alterar cor nem opacidade" },
                    { text: "Não alterar a tipografia do logo" },
                    { text: "Não adicionar efeitos" },
                    { text: "Não alterar a disposição" },
                    { text: "Não combinar os logos" },
                    { text: "Não usar o isologo como letra" },
                    { text: "Não aplicar o logo sem contraste" },
                  ],
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-usos-incorretos",
                    width: 1920,
                    height: 1080,
                    alt: "Nove exemplos de uso incorreto do logo, como contornado, rotacionado, com outra cor, com outra tipografia, com efeitos e sem contraste",
                  },
                },
                { kind: "heading", text: "Equilíbrio de logos" },
                {
                  kind: "text",
                  text: "Use a marca adequada ao contexto. Combine logotipos com logotipos e ícones com ícones. Certifique-se de que as marcas tenham tamanhos uniformes e bastante espaço livre ao redor.",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-equilibrio",
                    width: 1920,
                    height: 1080,
                    alt: "O isologo da CognCore ao lado de ícones de outras marcas e o logo completo ao lado de outros logotipos, todos com tamanhos equilibrados",
                  },
                },
              ],
            },
            {
              id: "tipografia",
              title: "Tipografia",
              blocks: [
                {
                  kind: "text",
                  text: "Unbounded é a tipografia dos títulos, por sua presença característica e por fazer parte do logo da CognCore. Onest é a família usada nos textos mais densos, como descrições, definições, parágrafos e botões.",
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-tipografia-specimen",
                    width: 1920,
                    height: 1080,
                    alt: "Wordmark COGN CORE em contorno branco sobre fundo preto, ao lado dos alfabetos das fontes Unbounded e Onest",
                  },
                },
                {
                  kind: "image",
                  image: {
                    src: "/casos/cogncore/cogncore-tipografia",
                    width: 1920,
                    height: 1080,
                    alt: "Fichas das famílias Unbounded e Onest nos pesos Light, Regular, Medium e Bold",
                  },
                },
                {
                  kind: "text",
                  text: "Para uma hierarquia clara, os subtítulos não devem passar de 60% da altura do título principal. Rótulos e textos de corpo seguem a mesma relação de altura.",
                },
              ],
            },
            {
              id: "cores",
              title: "Cores",
              blocks: [
                {
                  kind: "table",
                  columns: ["Cor", "Hex"],
                  rows: [
                    ["Bright teal", "#27F9CF"],
                    ["Royal Blue", "#4549FF"],
                    ["Onyx", "#121212"],
                    ["Pure white", "#FFFFFF"],
                    ["Hint of green", "#E7FFDB"],
                    ["Frosted mint", "#E0FFFD"],
                  ],
                },
              ],
            },
            {
              id: "iconografia",
              title: "Iconografia",
              blocks: [
                {
                  kind: "text",
                  text: "A iconografia é essencial na interface. O desenho e as formas devem ser simples e intuitivos. Para isso, recomenda-se usar uma família iconográfica open source, como Phosphor Icons ou Huge Icons.",
                },
              ],
            },
          ],
        },
      },
      responsive: {
        company: "Nuvia",
        years: "2026",
        role: "Senior Product Designer",
        tags: ["Product Design", "Responsividade", "Design System", "Mobile"],
        title: "Responsividade na plataforma Nuvia",
        summary:
          "Dois módulos, duas soluções: −56% de altura nos Painéis e +53% de área de conversa no módulo de Conversas.",
        result: "−56% de altura nos Painéis e +53% de área de conversa",
        cardImage: {
          src: "/casos/responsividade/responsividade-card",
          width: 1200,
          height: 750,
          alt: "Página Painéis da Nuvia no celular, depois da revisão, com a barra de filtros em 59 px e os indicadores em 295 px",
        },
        article: {
          subtitle: "Decisões de layout mobile por módulo, medidas pixel a pixel",
          facts: [
            { label: "Papel", value: "Senior Product Designer (UX, UI e protótipo)" },
            { label: "Empresa", value: "Nuvia, plataforma de atendimento e CRM via WhatsApp" },
            { label: "Período", value: "Dezembro de 2026" },
            { label: "Escopo", value: "Páginas Painéis e Conversas, mobile 390 × 844 px" },
            { label: "Ferramentas", value: "Figma, Claude, Design System da Nuvia" },
          ],
          cover: {
            src: "/casos/responsividade/responsividade-capa",
            width: 1200,
            height: 900,
            alt: "Página Painéis da Nuvia no celular, depois da revisão: barra de filtros com 59 px (−64%), indicadores com 295 px (−54%) e altura total de filtros e KPIs 56% menor, de 822 px para 365 px",
          },
          sections: [
            {
              id: "resumo",
              title: "Resumo",
              blocks: [
                {
                  kind: "text",
                  text: "Revisei a versão mobile de dois módulos da Nuvia e redesenhei cada um com uma solução própria. Nos Painéis, a altura de filtros e indicadores caiu 56%. Em Conversas, a área de conversa cresceu 53%.",
                },
                {
                  kind: "metrics",
                  label: "Números-chave",
                  items: [
                    { value: "−56%", label: "de altura em filtros + KPIs" },
                    { value: "+67%", label: "de indicadores visíveis sem scroll" },
                    { value: "+53%", label: "de área de conversa" },
                    { value: "−66%", label: "de altura no card de template" },
                  ],
                },
              ],
            },
            {
              id: "contexto",
              title: "Contexto",
              blocks: [
                {
                  kind: "text",
                  text: "A Nuvia centraliza o atendimento de empresas pelo WhatsApp: conversas, templates aprovados, campanhas, funil e painéis de indicadores. Boa parte dos usuários acompanha a operação pelo celular, entre uma tarefa e outra.",
                },
                {
                  kind: "text",
                  text: "Com o ritmo de entregas, algumas telas nasceram no desktop e foram sendo comprimidas para o mobile. O recesso de fim de ano abriu espaço para revisar essas telas com calma, módulo a módulo.",
                },
                {
                  kind: "text",
                  text: "A revisão partiu de mim: percorri as telas no celular e escolhi começar pelos dois módulos que mais escondiam informação na primeira tela.",
                },
              ],
            },
            {
              id: "problema",
              title: "Problema",
              blocks: [
                {
                  kind: "text",
                  text: "Nos dois módulos, a informação principal não cabia na primeira tela do celular.",
                },
                {
                  kind: "list",
                  items: [
                    {
                      label: "Painéis:",
                      text: "só os filtros e os cards de indicadores somavam 822 px numa tela de 844 px. O usuário rolava para ver os próprios números, e o gráfico nem aparecia.",
                    },
                    {
                      label: "Conversas:",
                      text: "com a janela de mensagem expirada, o seletor de templates ocupava 489 px. Restavam 278 px para a conversa, metade deles tomados pelo alerta. O carrossel mostrava 1 template inteiro e o próximo cortado, cada um com scroll interno.",
                    },
                  ],
                },
                {
                  kind: "text",
                  text: "A mesma regra não resolveria os dois casos: um pedia densidade, o outro pedia hierarquia entre conversa e ação.",
                },
              ],
            },
            {
              id: "metodo",
              title: "Método: medir antes de opinar",
              blocks: [
                {
                  kind: "text",
                  text: "“Está apertado” é subjetivo; “o bloco ocupa 124% da tela” não é. Por isso cada módulo passou pelo mesmo processo.",
                },
                {
                  kind: "list",
                  ordered: true,
                  items: [
                    {
                      text: "Capturar antes e depois em pixel perfect, no mesmo viewport (390 × 844 px, iPhone 12 a 14; equivalente a um Pixel 5 no Android).",
                    },
                    {
                      text: "Medir pixel a pixel as margens, paddings, gaps e a altura de cada bloco, com um script que varre as capturas.",
                    },
                    {
                      text: "Comparar alturas e calcular o ganho: o que passou a caber na primeira dobra e quanto scroll deixou de ser necessário.",
                    },
                    {
                      text: "Mostrar a mudança num vídeo com as specs sobre a tela e réguas que contam a altura em tempo real. Montei o vídeo com o Claude, em HTML, e o mesmo arquivo virou um player para revisar frame a frame.",
                    },
                  ],
                },
                {
                  kind: "text",
                  text: "As medidas também mostram o que não mudou: nos Painéis, a margem lateral continuou com 12 px. O ganho veio da reorganização, não de apertar o respiro.",
                },
              ],
            },
            {
              id: "paineis",
              title: "Módulo 1: Painéis",
              blocks: [
                {
                  kind: "text",
                  text: "Nos Painéis o problema era densidade: tudo era importante, mas empilhado. A solução foi compactar os controles e reorganizar os indicadores em grade.",
                },
                {
                  kind: "video",
                  video: {
                    src: "/casos/responsividade/paineis-antes-depois.mp4",
                    poster: "/casos/responsividade/paineis-poster.webp",
                    width: 1080,
                    height: 1350,
                    alt: "Antes e depois do layout mobile da página “Painéis” da Nuvia: filtros numa só linha e indicadores em grade de duas colunas reduzem a altura em 56% e trazem o gráfico para dentro da tela.",
                  },
                },
                {
                  kind: "table",
                  columns: ["Bloco", "Antes", "Depois", "Variação"],
                  rows: [
                    ["Barra de filtros", "162 px", "59 px", "−64%"],
                    ["Indicadores (5 KPIs)", "644 px", "295 px", "−54%"],
                    ["Gap entre blocos", "16 px", "12 px", "−25%"],
                    ["Total filtros + KPIs", "822 px", "365 px", "−56%"],
                  ],
                },
                { kind: "heading", text: "Decisões" },
                {
                  kind: "list",
                  items: [
                    {
                      label: "Filtros em 1 linha.",
                      text: "Padrão, Filtros e Exportar PDF viraram botões de ícone; só o período continua com texto.",
                    },
                    {
                      label: "KPIs em grade de 2 colunas.",
                      text: "Os cards perderam o ícone decorativo e ficaram com 91 px de altura (antes 116 px).",
                    },
                    {
                      label: "Variação com cor e direção.",
                      text: "Quedas aparecem em vermelho com seta para baixo; antes todas as variações eram verdes.",
                    },
                    {
                      label: "Atalhos no navbar.",
                      text: "Conta (avatar) e Notificações ficaram sempre à mão.",
                    },
                    {
                      label: "Margem lateral de 12 px mantida.",
                      text: "A mudança foi de hierarquia, não de respiro.",
                    },
                  ],
                },
              ],
            },
            {
              id: "conversas",
              title: "Módulo 2: Conversas",
              blocks: [
                {
                  kind: "text",
                  text: "Em Conversas o problema era hierarquia: a escolha do template tomava a tela e escondia a conversa que dava contexto à escolha. A solução foi levar o seletor para um bottom sheet com lista vertical.",
                },
                {
                  kind: "video",
                  video: {
                    src: "/casos/responsividade/conversas-antes-depois.mp4",
                    poster: "/casos/responsividade/conversas-poster.webp",
                    width: 1080,
                    height: 1350,
                    alt: "Antes e depois do layout mobile da tela de conversas da Nuvia: o seletor de templates sai de um carrossel e vai para uma lista em bottom sheet, com 53% mais espaço para a conversa e dois templates completos à vista.",
                  },
                },
                {
                  kind: "table",
                  columns: ["Bloco", "Antes", "Depois", "Variação"],
                  rows: [
                    ["Header", "77 px", "100 px", "+ navbar global"],
                    ["Área de conversa", "278 px", "424 px", "+53%"],
                    ["Seletor de templates", "489 px", "320 px", "−35%"],
                    ["Card de template", "287 px", "98 px", "−66%"],
                    ["Templates completos à vista", "1 + 1 cortado", "2", "+1"],
                  ],
                },
                { kind: "heading", text: "Decisões" },
                {
                  kind: "list",
                  items: [
                    {
                      label: "Carrossel vira lista em bottom sheet.",
                      text: "Sem scroll horizontal nem caixa de texto com scroll próprio dentro do card.",
                    },
                    {
                      label: "Card resumido.",
                      text: "Nome, tag de categoria e prévia de 2 linhas; o ícone de olho abre o texto completo. O rádio passou para a direita.",
                    },
                    {
                      label: "Ações numa linha.",
                      text: "Cancelar · Escolher outro · Enviar, com a ação principal à direita, perto do polegar.",
                    },
                    {
                      label: "Navbar global.",
                      text: "O header cresceu 23 px para dar acesso ao menu da plataforma, que antes não existia nessa tela.",
                    },
                    {
                      label: "Contexto no header.",
                      text: "O ícone do WhatsApp mostra o canal; o painel de detalhes saiu da borda da tela para um ícone no header.",
                    },
                    {
                      label: "Alerta dispensável.",
                      text: "A janela expirada ganhou um botão de fechar.",
                    },
                  ],
                },
              ],
            },
            {
              id: "resultados",
              title: "Resultados",
              blocks: [
                {
                  kind: "text",
                  text: "O que o usuário vê sem rolar a tela mudou nos dois módulos, medido em 390 × 844 px.",
                },
                {
                  kind: "table",
                  columns: ["Medida", "Antes", "Depois"],
                  rows: [
                    ["KPIs visíveis sem scroll (Painéis)", "3 de 5", "5 de 5 (+67%)"],
                    ["Scroll para ver todos os KPIs", "~170 px", "0 px"],
                    ["Gráfico de atendimentos na primeira dobra", "Não", "Sim"],
                    ["Densidade de filtros + KPIs", "1×", "2,25×"],
                    [
                      "Mensagens visíveis com o seletor aberto (Conversas)",
                      "1",
                      "1 inteira + parte da anterior",
                    ],
                  ],
                },
                {
                  kind: "text",
                  text: "Em telas mais baixas, como 360 × 800 px (comum em Android no Brasil), o ganho relativo tende a ser maior, porque o layout antigo ficava ainda mais cortado.",
                },
                {
                  kind: "text",
                  text: "O próximo passo é acompanhar o uso mobile dos dois módulos e levar o mesmo método para as outras abas: Campanhas, Funil e Ligações.",
                },
              ],
            },
            {
              id: "aprendizados",
              title: "Aprendizados",
              blocks: [
                {
                  kind: "list",
                  ordered: true,
                  items: [
                    {
                      label: "Responsividade se decide por módulo.",
                      text: "Painéis pediu densidade; Conversas pediu hierarquia. Uma regra global teria resolvido um e piorado o outro.",
                    },
                    {
                      label: "Números mudam a conversa com o time.",
                      text: "“O bloco ocupa 124% da tela” encerra a discussão que “está apertado” abriria.",
                    },
                    {
                      label: "Ganho de espaço vem de hierarquia, não de apertar.",
                      text: "Manter margens e mudar a organização preserva a leitura e o padrão do Design System.",
                    },
                    {
                      label: "A forma de mostrar faz parte da entrega.",
                      text: "O vídeo com specs e réguas comunicou em 19 segundos o que um documento levaria páginas para explicar.",
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
      // TODO(Adrián): confirmar duração das entrevistas e o setor do cliente citado na pergunta 4.
      support: {
        company: "Senior Sistemas",
        years: "2024",
        role: "UX Designer",
        tags: ["Pesquisa UX", "Suporte", "Validação de modelos"],
        title: "Validação de planos de suporte premium com clientes de maior porte",
        summary: "[Problema → resultado, em uma linha.]",
        result:
          "Atributos de suporte mais valorizados, entregues à gerência para a escolha do modelo",
        cardImage: {
          src: "/casos/suporte/suporte-card",
          width: 1024,
          height: 640,
          alt: "Recortes da pesquisa de suporte: planos comparados, resultado do formulário, matriz de síntese e perguntas abertas",
        },
        study: {
          skills: ["Pesquisa qualitativa", "Síntese e análise"],
          method: [
            "Benchmark",
            "Mapa de certezas e dúvidas",
            "Entrevistas semiestruturadas",
            "Formulário",
          ],
          tools: ["Miro", "Notion"],
          cover: {
            src: "/casos/suporte/suporte-capa",
            width: 1168,
            height: 420,
            alt: "Planos de suporte premium para clientes de maior porte, com mapa de post-its ao fundo",
          },
          problem: {
            paragraphs: [
              "A Senior estava desenhando planos de suporte premium e precisava saber se seus clientes de maior porte pagariam por um atendimento diferenciado. Eram clientes de grande porte, qualificados como AA pela receita mensal recorrente (MRR).",
              "Antes de investir em novos planos, o time de negócios tinha hipóteses e dúvidas. A pesquisa existiu para testá-las com quem iria pagar.",
            ],
            goal: {
              label: "Objetivo geral",
              title:
                "Explorar a intenção e a predisposição dos clientes de pagar por um plano de suporte diferenciado",
            },
            cards: [
              {
                label: "Objetivo específico 1",
                title: "Entender o panorama atual de suporte e como ele funciona",
              },
              {
                label: "Objetivo específico 2",
                title: "Identificar pontos de melhoria no processo atual",
              },
              {
                label: "Objetivo específico 3",
                title:
                  "Constatar qual seria o plano de suporte mais indicado para os clientes de grande porte",
              },
            ],
          },
          methodology: {
            lead: "Métodos de pesquisa combinados: o que o mercado oferece, o que os clientes dizem e o que priorizam quando precisam escolher.",
            cards: [
              {
                label: "Benchmark",
                title:
                  "Planos de suporte de outras empresas de software: atributos, níveis e preços",
                note: "Pesquisa secundária",
                image: {
                  src: "/casos/suporte/suporte-metodo-benchmark",
                  width: 394,
                  height: 180,
                  alt: "Comparativo de planos de suporte de outras empresas",
                },
              },
              {
                label: "Mapa de certezas e dúvidas",
                title: "Dúvidas do time de negócios para alinhar antes das entrevistas",
                note: "Antes de ir a campo",
                image: {
                  src: "/casos/suporte/suporte-metodo-duvidas",
                  width: 394,
                  height: 180,
                  alt: "Mapa de certezas e dúvidas com post-its",
                },
              },
              {
                label: "Entrevistas",
                title:
                  "Semiestruturadas: perguntas iniciais sem viés, apresentação dos planos e perguntas específicas",
                note: "5 clientes - [30 a 40] minutos por sessão",
                image: {
                  src: "/casos/suporte/suporte-metodo-entrevistas",
                  width: 394,
                  height: 180,
                  alt: "Perguntas abertas das entrevistas no Miro",
                },
              },
              {
                label: "Formulário",
                title: "Perguntas fechadas para quantificar respostas abertas",
                note: "3 respostas - Clientes entrevistados",
                image: {
                  src: "/casos/suporte/suporte-metodo-formulario",
                  width: 394,
                  height: 180,
                  alt: "Formulário aplicado com os clientes",
                },
              },
            ],
          },
          analysis: {
            lead: "Cada pergunta tinha um objetivo. Os depoimentos viraram conceitos, e os conceitos foram cruzados.",
            columns: ["Pergunta", "Objetivo", "Insight"],
            rows: [
              {
                title: "1. O que você entende por suporte de alta disponibilidade?",
                text: "Mapear a percepção",
                data: "Tempo 24/7 · retorno rápido · SLA menor",
                quote: "Um atendimento 24h/7 e um canal direto, priorizado e humanizado",
              },
              {
                title: "2. Já precisou de suporte fora do horário comercial?",
                text: "Identificar dores reais",
                data: "Frequência semanal ou mensal · WhatsApp extraoficial",
                quote: "Teve sim oportunidades onde o retorno que nos deram foi bem tardio",
              },
              {
                title: "3. O que mais valoriza num plano de suporte?",
                text: "Mapear atributos e intenção de compra",
                data: "SLA · equipe de pessoas-chave (SPOC) · documentação",
                quote: "Tem algumas que só fazem contato via chamados e não tem uma proximidade",
              },
              {
                title: "4. Qual plano mais se alinha às suas expectativas?",
                text: "Priorizar diante de planos reais",
                data: "SPOC · SLA avançado · assistência remota",
                quote: "Prioridade, pelo Focal point e o SLA premium",
                source: "cliente do setor [confirmar]",
              },
              {
                title: "4.1 E qual teria menos chances de contratar?",
                text: "Identificar o que não agrega",
                data: "Horário estendido · semelhança com o padrão",
                quote: "Premium estendido não seria útil para nosso perfil",
              },
              {
                title: "5. Comentários e dúvidas adicionais",
                text: "Abrir espaço para o imprevisto",
                data: "Combinar atributos de planos",
                quote: "Dá para pegar um tópico de um, de outro, e fazer um plano ideal",
              },
            ],
            flow: {
              kind: "chain",
              label: "Cadeia de análise: depoimento, post-it, conceito recorrente e conclusão",
              steps: [
                {
                  title: "Depoimento",
                  note: "fala do cliente",
                },
                {
                  title: "Post-it",
                  note: "uma ideia por nota",
                },
                {
                  title: "Conceito recorrente",
                  note: "agrupa várias notas",
                },
                {
                  title: "Conclusão",
                  note: "cruza as perguntas",
                },
              ],
            },
            crossTitle: "O cruzamento",
            crossings: [
              {
                title: "O SLA menor é o mais citado, mas é sintoma",
                text: "As causas: pouco conhecimento técnico e primeira resposta insuficiente.",
              },
              {
                title: "A necessidade fora do horário é baixa",
                text: "Frequência semanal ou mensal. O horário estendido foi o menos desejado.",
              },
              {
                title: "O que dizem valorizar e o que escolhem coincide",
                text: "SLA avançado, ponto focal e assistência remota, nas duas etapas.",
              },
              {
                title: "O WhatsApp revela uma lacuna",
                text: "Em emergências, vira canal extraoficial.",
              },
              {
                title: "A documentação também é suporte",
                text: "Se fosse clara, o cliente resolveria sozinho.",
              },
            ],
          },
          decision: {
            lead: "A escolha do modelo de atendimento foi da gerência. A pesquisa indicou os atributos que sustentariam a decisão: SLA avançado, ponto focal (SPOC) e assistência remota.",
            cards: [
              {
                label: "Indicado",
                title:
                  "Planos que combinam SLA avançado, ponto focal e assistência remota. O Premium Prioridade reúne os três",
              },
              {
                label: "Menos desejado",
                title:
                  "Premium Estendido (horário estendido sem necessidade) e Consultoria Online (parecida com o suporte padrão de hoje)",
              },
              {
                label: "Ficou em aberto",
                title:
                  "Quanto pagariam: só um cliente afirmou que pagaria. E a possibilidade de combinar atributos de planos diferentes",
              },
            ],
          },
          delivery: {
            lead: "A matriz de síntese reúne as 6 perguntas nas linhas e os 5 clientes nas colunas, com a transcrição, as notas de comportamento e as conclusões de cada pergunta. Foi o artefato que sustentou a análise.",
            items: [
              {
                image: {
                  src: "/casos/suporte/suporte-entrega-matriz",
                  width: 1920,
                  height: 1080,
                  alt: "Matriz de síntese cruzando as respostas por pergunta e por cliente",
                },
                caption:
                  "Linhas: perguntas. Colunas: clientes, com transcrição e notas. Última coluna: conclusões.",
              },
            ],
          },
          result: {
            lead: "A pesquisa entregou à gerência uma síntese dos atributos de suporte mais valorizados pelos clientes de maior porte, para embasar a escolha do modelo de atendimento.",
            metrics: [
              {
                value: "5",
                label: "clientes entrevistados, de segmentos diferentes",
              },
              {
                value: "6",
                label: "modelos de atendimento testados",
              },
              {
                value: "3",
                label: "atributos mais valorizados",
              },
            ],
            note: "A pesquisa é qualitativa: mostra tendências e motivos, não representa todos os clientes.",
          },
        },
      },
      aliUi: {
        company: "Projeto pessoal",
        years: "2026",
        role: "Design e código",
        tags: ["Design system", "Tokens", "Acessibilidade"],
        title: "Ali Design System: enxuto, acessível e testado a cada build",
        summary: "[Problema → resultado, em uma linha.]",
        result:
          "21 componentes em tema claro e escuro, com contraste WCAG AA verificado a cada build",
        cardImage: {
          src: "/casos/ali-ui/ali-card",
          width: 1024,
          height: 640,
          alt: "Componentes do ali-ui em uso: slider, campo de e-mail, multisseleção com tags, botões, controle segmentado, select com avatares, checkbox, radio e switch",
        },
        study: {
          skills: ["Design de sistemas", "Front-end com IA", "Acessibilidade"],
          method: ["Tokens semânticos", "Componentes sobre Radix", "Testes de contraste"],
          tools: ["Figma", "Claude Code", "Storybook", "GitHub"],
          cover: {
            src: "/casos/ali-ui/ali-capa",
            width: 1168,
            height: 420,
            alt: "Componentes do ali-ui em uso (slider, multisseleção com tags, botões, select, checkbox, radio e switch), com a marca Ali Design System",
          },
          problem: {
            paragraphs: [
              "Kits genéricos repetem o que todo design system já oferece. A proposta do ali-ui é outra: poucos componentes, cada um com personalidade, resolvendo problemas concretos em diferentes tipos de operação e de indústria.",
              "Para isso funcionar, o desenho e o código precisam andar juntos: cada decisão de design vira um token, um componente e um teste, com o raciocínio registrado em pull requests.",
            ],
            goal: {
              label: "Objetivo geral",
              title:
                "Construir um design system compacto, com poucos componentes bem acabados, do token ao teste",
            },
            cards: [
              {
                label: "Objetivo específico 1",
                title: "Definir tokens por papel, com os mesmos nomes no Figma, no CSS e no código",
              },
              {
                label: "Objetivo específico 2",
                title: "Garantir acessibilidade por padrão, com contraste checado nos dois temas",
              },
              {
                label: "Objetivo específico 3",
                title: "Provar o sistema em um produto real: este site",
              },
            ],
          },
          methodology: {
            lead: "Referências de sistemas maduros, combinadas com um fluxo de trabalho em que cada mudança passa por branch, verificação automática e pull request.",
            cards: [
              {
                label: "Referências",
                title: "Carbon, Atlassian Design System e Material Design como base de comparação",
                note: "Estudo de sistemas maduros",
                image: {
                  src: "/casos/ali-ui/ali-metodo-referencias",
                  width: 394,
                  height: 180,
                  alt: "Referências de design systems maduros usadas como base",
                },
              },
              {
                label: "Tokens",
                title: "Dois níveis: primitivos (valores) e semânticos (papéis)",
                note: "Cor, espaçamento, raio, sombra, tipografia e movimento",
                image: {
                  src: "/casos/ali-ui/ali-metodo-tokens",
                  width: 394,
                  height: 180,
                  alt: "Tokens primitivos e semânticos do ali-ui",
                },
              },
              {
                label: "Componentes",
                title:
                  "Radix UI para acessibilidade, CVA para variantes, Tailwind CSS 4 para estilo",
                note: "Componente, story e teste juntos",
                image: {
                  src: "/casos/ali-ui/ali-metodo-componentes",
                  width: 394,
                  height: 180,
                  alt: "Componentes do ali-ui no Storybook",
                },
              },
              {
                label: "Verificação",
                title: "Lint, tipos, testes e build a cada pull request",
                note: "Falha de contraste quebra o build",
                image: {
                  src: "/casos/ali-ui/ali-metodo-verificacao",
                  width: 394,
                  height: 180,
                  alt: "Verificação automática de contraste e testes",
                },
              },
            ],
          },
          analysis: {
            lead: "O sistema inteiro depende de uma regra: o componente nunca conhece o valor, só o papel.",
            columns: ["Camada", "Exemplo", "Papel"],
            rows: [
              {
                title: "Primitivo",
                text: "Escalas de 11 passos (50 a 950): neutras, marca e status",
                data: "neutral-light-50 · primary · red-500",
              },
              {
                title: "Semântico",
                text: "Nomeia o papel do valor e muda por tema (claro e escuro)",
                data: "surface · surface-raised · text-subtle · border-focus",
              },
              {
                title: "Uso",
                text: "Classes do Tailwind geradas dos tokens; valores soltos são bloqueados por lint",
                data: "bg-surface-raised · text-subtle",
              },
            ],
            flow: {
              kind: "chips",
              label: "Um nome em todo lugar: spacing vira --ali-spacing-4 no CSS e p-4 no Tailwind",
              title: "Um nome em todo lugar",
              chips: ["spacing", "--ali-spacing-4", "p-4"],
              caption: "TypeScript → CSS → Tailwind",
            },
            crossTitle: "O cruzamento",
            crossings: [
              {
                title: "Elevação em vez de decoração",
                text: "Quatro alturas de superfície: no tema claro a altura vem da sombra; no escuro, da cor.",
              },
              {
                title: "Contraste como teste",
                text: "Texto e bordas checados contra WCAG AA (4,5:1 para texto, 3:1 para controles) em cada superfície.",
              },
              {
                title: "Lint como guarda do sistema",
                text: "Regras bloqueiam importar primitivos, valores arbitrários (como uma cor em hexadecimal escrita à mão) e ícones preenchidos.",
              },
              {
                title: "Figma sincronizado pelo código",
                text: "Um plugin cria e atualiza as variáveis do Figma a partir dos tokens, sem duplicar coleções.",
              },
            ],
          },
          decision: {
            lead: "Decisões que mantêm o sistema pequeno e consistente, e as que ainda estão em aberto.",
            cards: [
              {
                label: "Escolhido",
                title:
                  "Radix UI para acessibilidade, CVA para variantes e tokens semânticos como única fonte de valores",
              },
              {
                label: "Descartado",
                title:
                  "Valores soltos de cor, tamanho e espaçamento nos componentes, bloqueados por lint",
              },
              {
                label: "Exceções conscientes",
                title:
                  "3 pontos abaixo do AA documentados no Storybook: texto branco sobre o degradê da marca (≈ 2,35:1), borda subtle em repouso e placeholder no tema claro",
              },
              {
                label: "Ficou em aberto",
                title:
                  "Modo escuro no Figma: o plano gratuito permite um modo por coleção, então só o claro é criado",
              },
            ],
          },
          delivery: {
            lead: "O sistema é entregue como documentação viva: o Storybook publicado reúne fundamentos, componentes e as páginas de contraste e tokens.",
            items: [
              {
                image: {
                  src: "/casos/ali-ui/ali-entrega-storybook",
                  width: 804,
                  height: 470,
                  alt: "Storybook publicado do ali-ui, com fundamentos e componentes",
                },
                demo: "Demonstração interativa do Ali Design System, carregada do Storybook",
                caption:
                  "Storybook publicado - código no GitHub - plugin do Figma para sincronizar os tokens",
              },
            ],
            links: [
              {
                label: "Abrir o Storybook",
                href: "https://ali-ui-delta.vercel.app",
              },
              {
                label: "Ver no GitHub",
                href: "https://github.com/AdrianSilvaFuentes/ali-ui",
              },
            ],
          },
          result: {
            lead: "O ali-ui já sustenta um produto real: este site é feito com os componentes do sistema.",
            metrics: [
              {
                value: "21",
                label: "componentes, cada um com story e teste",
              },
              {
                value: "2",
                label: "temas, claro e escuro",
              },
              {
                value: "AA",
                label: "contraste verificado a cada build",
              },
            ],
            note: "Projeto pessoal e em evolução: o código é aberto para visualização e cada decisão fica registrada nos pull requests.",
          },
        },
      },
      warehouses: {
        company: "[Empresa]",
        years: "[ano]",
        role: "[papel]",
        tags: ["Pesquisa de campo", "Logística", "UX research"],
        title: "Pesquisa de campo em armazéns",
        summary: "[Problema → resultado, em uma linha.]",
        result: "[Resultado]",
      },
      gko: {
        company: "Senior Sistemas",
        years: "2022–2025",
        role: "UX Designer",
        tags: ["Logística", "Design system", "NPS"],
        title: "[+X] de NPS no GKO Fretes XT",
        summary: "[Problema → resultado, em uma linha.]",
        result: "[+X pontos de NPS]",
      },
      icons: {
        company: "Senior Sistemas",
        years: "[ano]",
        role: "UX Designer",
        tags: ["Design system", "Ícones", "Figma"],
        title: "Biblioteca de 1.500+ ícones",
        summary: "[Problema → resultado, em uma linha.]",
        result: "1.500+ ícones",
      },
      wiipo: {
        company: "Wiipo",
        years: "2025",
        role: "UX Designer",
        tags: ["Pesquisa UX", "Super app", "Teste de usabilidade"],
        title: "Feature de registro de ponto dentro do app da empresa",
        summary: "[Problema → resultado, em uma linha.]",
        result: "Widget lançado na Home (layout A, 67%)",
        cardImage: {
          src: "/casos/wiipo/wiipo-card",
          width: 1024,
          height: 640,
          alt: "Tela inicial do app Wiipo com o botão Marcar Ponto em destaque",
        },
        study: {
          skills: ["Pesquisa quantitativa", "Pesquisa qualitativa", "Design e prototipação"],
          method: [
            "Benchmark",
            "Formulário",
            "Entrevistas semiestruturadas",
            "Teste de usabilidade",
          ],
          tools: ["Figma", "Google Forms", "Maze"],
          cover: {
            src: "/casos/wiipo/wiipo-capa",
            width: 1168,
            height: 420,
            alt: "Tela inicial do app com o widget de registro de ponto na parte central-superior",
          },
          problem: {
            paragraphs: [
              "A Wiipo, produto financeiro da Senior Sistemas, queria virar um super app para colaboradores: reunir vale-alimentação, holerite e carteiras com módulos de registro de ponto, feedbacks e programação de férias, entre outros.",
              "O primeiro serviço a integrar foi o registro de ponto. É uma tarefa de segundos, repetida várias vezes ao dia, que passaria a morar dentro de um app pensado para serviços financeiros. A pergunta era: onde colocá-lo para que fique fácil de achar, sem se perder atrás do conteúdo financeiro?",
            ],
            points: [
              {
                label: "Risco",
                text: "o ponto ficar escondido atrás de conteúdo financeiro.",
              },
              {
                label: "Hipótese",
                text: "incorporar serviços do colaborador torna o app mais conveniente e aumenta o uso.",
              },
            ],
            cards: [
              {
                label: "Objetivo 1",
                title: "Conhecer a percepção dos usuários sobre a jornada Wiipo + Ponto",
              },
              {
                label: "Objetivo 2",
                title: "Validar a jornada de integração e a arquitetura de informação",
              },
              {
                label: "Objetivo 3",
                title: "Definir os alcances técnicos da integração",
              },
            ],
          },
          methodology: {
            lead: "Métodos quantitativos e qualitativos combinados: o que as pessoas fazem, o que dizem e por quê.",
            cards: [
              {
                label: "Benchmark",
                title:
                  "Fintechs e bancos digitais: arquitetura, design system, interações, nomenclatura",
                note: "Estudo de 4 apps - Inter, Nubank, Itaú e Tenpo",
                image: {
                  src: "/casos/wiipo/wiipo-metodo-benchmark",
                  width: 394,
                  height: 180,
                  alt: "Recorte de telas de apps financeiros usados no benchmark",
                },
              },
              {
                label: "Formulário",
                title: "Alternativa e seleção múltipla com usuários ativos",
                note: "Amostra calculada: 384 participantes - 95% de confiança",
                image: {
                  src: "/casos/wiipo/wiipo-metodo-formulario",
                  width: 394,
                  height: 180,
                  alt: "Gráfico com respostas do formulário aplicado a usuários",
                },
              },
              {
                label: "Entrevistas",
                title: "Semiestruturadas, com as perguntas do formulário como base",
                note: "5 usuários - 40 minutos por sessão",
                image: {
                  src: "/casos/wiipo/wiipo-metodo-entrevistas",
                  width: 394,
                  height: 180,
                  alt: "Ilustração de uma sessão de entrevista com um usuário",
                },
              },
              {
                label: "Teste de usabilidade",
                title: "Tarefa guiada, CES, escolha entre layouts e pergunta aberta",
                note: "27 respostas - Colaboradores da Senior Sistemas",
                image: {
                  src: "/casos/wiipo/wiipo-metodo-teste",
                  width: 394,
                  height: 180,
                  alt: "Tela do protótipo usado no teste de usabilidade",
                },
              },
            ],
          },
          analysis: {
            lead: "Os números mostram o quê; os comentários explicam por quê. Cada tipo de dado foi lido separadamente e só depois cruzado com os outros.",
            rows: [
              {
                title: "Tarefa guiada",
                text: "Esforço real, não opinião: tempo, sucesso, cliques errados e mapa de calor do toque.",
                data: "23,4 s · 100% de sucesso · 51,5% de cliques errados",
              },
              {
                title: "Escalas de 1 a 5",
                text: "Média e distribuição inteira, não só o topo.",
                data: "Usaria com frequência: 4,2 · Complexo demais: 1,8 · Aprende rápido: 4,5",
              },
              {
                title: "Escolha entre 4 layouts",
                text: "Voto único, lido como preferência declarada.",
                data: "A 67% · B 14% · C 14% · D 5%",
              },
              {
                title: "Pergunta aberta",
                text: "Comentários agrupados em categorias, com o peso de cada uma.",
                data: "Organização 33,3% · menos banners 16,7% · feedback positivo 16,7% · técnicas 8,3% · ideias 8,3%",
              },
            ],
            flow: {
              kind: "merge",
              label: "Quatro tipos de dado levam à decisão pelo layout A",
              inputs: [
                "Tarefa: tempo, sucesso, cliques",
                "Escalas: média e distribuição",
                "Layouts: voto de preferência",
                "Pergunta aberta: categorias",
              ],
              decisionLabel: "Decisão",
              decision: "Layout A na Home",
            },
            crossTitle: "O cruzamento",
            crossings: [
              {
                title: "A preferência ganha sentido pela frequência",
                text: "O layout A teve 67%, e um participante explica: o ponto é usado ao menos 4 vezes ao dia; o saldo, esporadicamente.",
              },
              {
                title: "Os 33% restantes mostram o que o layout A ainda não resolve",
                text: "Um participante achou que o A ocupa muito espaço e preferiu o C. Outro achou confuso misturar ponto e app financeiro e sugeriu um atalho antes do login.",
              },
              {
                title: "Pedidos fora do widget foram separados",
                text: "Os pedidos de menos banners vêm do contexto da home, não do widget. Foram tratados como achado à parte.",
              },
              {
                title: "Falhas técnicas não entram na decisão de design",
                text: "A falha do reconhecimento facial é de autenticação e pertence ao alcance técnico.",
              },
            ],
          },
          decision: {
            lead: "O widget de Ponto entra na parte central-superior da Home: o que se usa mais vezes por dia fica mais perto, e a maioria preferiu assim.",
            chart: {
              label: "Preferência entre os 4 layouts",
              options: [
                {
                  letter: "A",
                  value: 67,
                  caption: "Widget de Ponto na parte central-superior da Home",
                },
                {
                  letter: "B",
                  value: 14,
                  caption: "Widget só na barra inferior",
                },
                {
                  letter: "C",
                  value: 14,
                  caption: "Widget menor, junto com banner",
                },
                {
                  letter: "D",
                  value: 5,
                  caption: "Acesso rápido no topo",
                },
              ],
            },
            cards: [
              {
                label: "Escolhido",
                title: "Layout A",
              },
              {
                label: "Descartado",
                title: "B, C e D, pelo voto e pelo espaço",
              },
              {
                label: "Ficou em aberto",
                title: "Atalho antes do login. Menos banners na home",
              },
            ],
          },
          delivery: {
            lead: "Os protótipos usados no teste e o widget de Ponto da Home que depois foi lançado.",
            items: [
              {
                image: {
                  src: "/casos/wiipo/wiipo-entrega-layouts",
                  width: 256,
                  height: 280,
                  alt: "Quatro posições testadas para o módulo de ponto na Home, lado a lado",
                },
                caption: "O mesmo módulo em quatro posições.",
              },
              {
                image: {
                  src: "/casos/wiipo/wiipo-entrega-modulo",
                  width: 256,
                  height: 280,
                  alt: "Módulo de registro de ponto, com marcações e aviso de uso sem internet",
                },
                caption:
                  "Pressão prolongada para registrar, e aviso de que dá para bater o ponto offline.",
              },
              {
                image: {
                  src: "/casos/wiipo/wiipo-entrega-widgets",
                  width: 256,
                  height: 280,
                  alt: "Três widgets de registro de ponto para a tela inicial do celular",
                },
                caption: "Testados no celular.",
              },
            ],
          },
          result: {
            lead: "O widget de registro de ponto foi lançado na Home, na posição preferida pela maioria dos participantes do teste.",
            metrics: [
              {
                value: "67%",
                label: "escolheram o layout lançado",
              },
              {
                value: "100%",
                label: "de sucesso na tarefa, em 23,4 s",
              },
              {
                value: "1,8",
                label: "de complexidade, em escala de 1 a 5",
              },
            ],
            image: {
              src: "/casos/wiipo/wiipo-resultado",
              width: 1920,
              height: 1080,
              alt: "Widget de registro de ponto no ar, na Home do app",
            },
          },
        },
      },
    } as Record<CaseKey, CaseText>,
    /**
     * O modelo da página de caso, igual para todos enquanto o conteúdo real não chega.
     * Quando chegar, cada caso ganha os próprios textos.
     */
    /** Rótulos do molde real dos casos (os que têm `study`). */
    caseStudy: {
      meta: {
        result: "Resultado",
        skills: "Skills",
        method: "Método",
        tools: "Ferramentas",
      },
      sections: {
        problem: "Problema",
        method: "Metodologia",
        analysis: "Análise",
        decision: "Decisão",
        delivery: "Entrega",
        result: "Resultado",
      },
      image: "Imagem",
      /** O botão de cada vídeo de caso. */
      video: { play: "Reproduzir vídeo", pause: "Pausar vídeo" },
    },
    caseTemplate: {
      back: "Todos os casos",
      meta: {
        result: "Resultado",
        role: "Meu papel",
        roleValue: "[Pesquisa, design e código]",
        duration: "Duração",
        durationValue: "[X meses]",
        tools: "Ferramentas",
        toolsValue: "[Figma, React, ...]",
      },
      mainImage: "Imagem principal",
      problem: {
        title: "O problema",
        text: "[Quem sofria, onde e quanto custava. Em 3 a 4 frases, com um número se existir.]",
        quote: "[Frase de um usuário real que resume a dor.]",
      },
      learned: {
        title: "O que aprendi com os usuários",
        findings: [
          { label: "Descoberta 1", text: "[O que você viu em campo.]" },
          { label: "Descoberta 2", text: "[O que contrariou a hipótese.]" },
          { label: "Descoberta 3", text: "[O que mudou a prioridade.]" },
        ],
        image: "Foto de campo, síntese ou mapa de jornada",
      },
      decision: {
        title: "A decisão",
        text: "[O que você escolheu fazer e o que decidiu não fazer. Por quê.]",
        chose: { label: "Escolhi", text: "[Caminho escolhido]" },
        discarded: { label: "Descartei", text: "[Alternativa e motivo]" },
        metricLabel: "Métrica de sucesso definida antes de construir:",
        metric: "[qual]",
      },
      built: {
        title: "O que construí",
        items: [
          { image: "Tela / protótipo", caption: "[Legenda: o que esta tela resolve]" },
          { image: "Código / componente", caption: "[Legenda: a parte que você implementou]" },
        ],
      },
      result: {
        title: "O resultado",
        metrics: [
          { value: "[+X]", label: "[métrica, antes → depois]" },
          { value: "[−X%]", label: "[segunda métrica]" },
        ],
        quote: "[Frase do usuário ou do time depois do lançamento]",
        quoteAuthor: "[quem disse]",
        differentLabel: "O que eu faria diferente",
        different: "[Uma reflexão honesta. Mostra julgamento, não só execução.]",
      },
      next: "Próximo caso",
    },
  },
  resume: {
    eyebrow: "Experiência",
    title: "De coletar comportamento em dados a desenhar as jornadas que o moldam.",
    intro:
      "[Como cheguei aqui, em 3 parágrafos curtos: comunicação e marketing (por que as pessoas fazem o que fazem na tela) → pesquisa e design de interação, com visitas de campo → produto, com design e código. Fechar com: hoje levo o problema até o produto entregue.]",
    location: "Blumenau, SC",
    nickname: { before: "Todo mundo me chama de ", name: "Ali" },
    photoAlt:
      "Visita a cliente para pesquisa de campo: um grupo ao redor de uma mesa com notebooks e coletores de dados, conversando sobre o trabalho.",
    cv: { label: "Currículo (PDF, em inglês)", href: "/cv/adrian-silva-fuentes-cv-en.pdf" },
    experience: {
      title: "Experiência",
      items: [
        {
          period: "abr 2025 — hoje",
          place: "São Paulo · remoto",
          title: "Senior Product Designer · Nuvia",
          bullets: [
            "Liderei a estratégia de UX e o design de produto de ponta a ponta da Nuvia, uma plataforma que dá a times de vendas B2B dados e automação com IA.",
            "Desenhei e documentei as jornadas dos módulos principais, como Search, Campaigns, Inbound, Records e Billing.",
            "Escrevi os textos do produto, os fluxos de onboarding e a documentação interna no Mintlify, com foco em clareza e consistência.",
            "Usei ferramentas de IA como V0, Lovable e Figma Compose para acelerar o design, gerar ideias de interface e otimizar conteúdo.",
            "Fiz a ponte entre Desenvolvimento, Marketing e Operações, alinhando os times em torno do roadmap e das entregas.",
            "Conduzi pesquisas e entrevistas com usuários para validar fluxos e guiar as decisões de design.",
            "Ajudei a construir a narrativa de go-to-market com a liderança, na proposta de valor e no posicionamento do produto.",
          ],
        },
        {
          period: "dez 2024 — abr 2025",
          place: "Blumenau, SC · híbrido",
          title: "UX Designer · Wiipo",
          bullets: [
            "Pesquisa, design e documentação do design system da Wiipo para desktop e mobile (React Native).",
            "Pesquisa qualitativa e quantitativa com usuários.",
            "Integrações entre os produtos da Senior Sistemas e a Wiipo para construir um SuperApp.",
          ],
        },
        {
          period: "nov 2022 — jan 2025",
          place: "Blumenau, SC",
          title: "UX Designer · Senior Sistemas",
          bullets: [
            "Pesquisa com grupos focais, entrevistas semiestruturadas, formulários quantitativos e triangulação de dados para definir personas, mapas de jornada, customer journey e product-market fit.",
            "Análise de resultados na web com Google Analytics, HubSpot e Maze para melhorar a interface.",
            "Documentação técnica de novos componentes do Senior Design System, com usabilidade, acessibilidade, tokens e cenários (React e Angular na web; iOS, Flutter e Android no mobile).",
            "Protótipos navegáveis no Figma para testes de usabilidade no Maze, com análise de mapas de calor, cliques na jornada, tempo médio e suporte a dispositivos.",
            "Criação da Senior Systems Icon Lib: mais de 1.500 ícones vetoriais no Figma para o Senior Design System, com economia em relação a recursos externos.",
            "Melhorias de design que aumentaram o NPS do GKO Fretes XT, com a adoção das cores e dos padrões visuais do SDS (Senior Design System) adaptados ao Delphi.",
            "Sessões de trabalho com desenvolvedores back-end, front-end e full stack para melhorar processos no desktop, em dispositivos móveis e em coletores de dados usados em armazéns.",
          ],
        },
        {
          period: "jun 2021 — ago 2022",
          place: "Chile",
          title: "Especialista em Marketing Digital · STAFF Chile",
          bullets: [
            "Relatórios com Google Analytics, Google Data Studio e Facebook Business Manager, entre outros, para acompanhar o orçamento das campanhas, o comportamento no site e melhorias em produtos digitais.",
            "Campanhas de e-mail marketing do conteúdo ao HTML, com limpeza da base de contatos no Excel para envios em massa pelo Mailchimp.",
            "Campanhas no Google Ads e no Facebook Business Manager.",
          ],
        },
        {
          period: "jan 2021 — nov 2022",
          place: "Colorado, EUA · remoto",
          title: "Consultor de Marketing Digital · The Rio System",
          bullets: [
            "Criação da marca e da identidade visual da empresa, junto com a estratégia de conteúdo para SEO e a presença na web.",
            "Pesquisa de mercado e benchmarking para construir os elementos da marca.",
            "Design da interface das landing pages e desenvolvimento front-end em WordPress com Elementor Pro.",
          ],
          link: "Ver marca",
        },
        {
          period: "jan 2020 — jan 2023",
          place: "Santiago, Chile · remoto",
          title: "UI Designer e Web Developer · NODO.team",
          bullets: [
            "Crescimento exponencial na entrega de sites de diferentes níveis de complexidade, como landings, blogs e e-commerce, com Figma, HTML5, CSS3, Elementor e WordPress.",
            "Apresentações de pesquisa e benchmarking a clientes e stakeholders para criar a arquitetura de informação dos sites.",
            "Revisão dos mapas de conteúdo e melhorias para reestruturar os sites, com foco em SEO e boas práticas de HTML.",
          ],
          link: "Ver sites",
        },
        {
          period: "nov 2018 — jun 2021",
          place: "Chile",
          title: "Executivo de Contas · Agencia MRC",
          bullets: [
            "Papel ativo na criação de estratégias para clientes de vários setores, como hotéis, aviação privada, fundações, concessionárias, imobiliárias, e-commerce e ciência.",
            "Trabalho com um time de 5 especialistas em UI/UX e desenvolvedores front-end e back-end para criar propostas estratégicas para os clientes.",
            "Prototipação e design de interface com Figma e Adobe XD.",
            "Supervisão e manutenção de sites em WordPress avançado.",
            "Apresentações de pesquisa e benchmark para novos clientes e stakeholders.",
            "Relacionamento com os clientes que levou a renovações de contrato e a novos negócios.",
          ],
        },
      ] as ExperienceItem[],
    },
    education: {
      title: "Formação",
      degree: "Comunicação Social e Publicidade",
      school: "Pontificia Universidad Católica de Chile",
      years: "2014 — 2018",
      honorsTitle: "Distinções",
      honors: [
        "Matrícula de Honor",
        "Beca de Excelencia Académica UC",
        "Beca de Excelencia Académica (Governo do Chile)",
      ],
    },
    languages: {
      title: "Idiomas",
      /** Cada idioma escrito nele mesmo, com o código para o atributo lang. */
      items: [
        { name: "Português", lang: "pt-BR", level: "nativo" },
        { name: "Español", lang: "es", level: "nativo" },
        { name: "English", lang: "en", level: "profissional completo" },
      ],
    },
    certifications: {
      title: "Certificações",
      courses: { one: "curso", many: "cursos" },
      showAll: "Ver mais",
      showLess: "Ver menos",
    },
  },
  footer: {
    linksLabel: "Perfis",
    links: [
      { label: "GitHub", href: "https://github.com/AdrianSilvaFuentes", icon: "github" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/adriansilvafuentes/",
        icon: "linkedin",
      },
      { label: "Behance", href: "https://www.behance.net/adriansilva", icon: "behance" },
      { label: "Currículo", href: "/cv/adrian-silva-fuentes-cv-en.pdf", icon: "cv" },
    ] as { label: string; href: string; icon: "github" | "linkedin" | "behance" | "cv" }[],
    madeWith: {
      before: "Feito com ",
      label: "Ali Design System",
      href: "https://github.com/AdrianSilvaFuentes/ali-ui",
    },
  },
};

export type Dictionary = typeof pt;
