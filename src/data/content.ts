export interface GuideStepItem {
  number: string;
  title: string;
  body: string;
}

export interface GuideTabContent {
  id: 'wallet' | 'report' | 'validate' | 'trade';
  tabLabel: string;
  badge: string;
  headline: string;
  summary: string;
  steps: GuideStepItem[];
  tipTitle: string;
  tipBody: string;
  mockup: {
    screenTitle: string;
    activeTabLabel: string;
    primaryLabel: string;
    secondaryLabel: string;
    highlightPill: string;
    actionButton: string;
    helperNote: string;
  };
}

export interface LoopNode {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
}

export interface CompliancePoint {
  title: string;
  badge: string;
  body: string;
}

export interface PersonaCard {
  id: 'residents' | 'businesses' | 'tourists' | 'validators';
  roleLabel: string;
  title: string;
  description: string;
  ctaLabel: string;
  checklist: string[];
}

export interface PageContent {
  meta: {
    dayLabel: string;
    nightLabel: string;
    openApp: string;
  };
  nav: {
    s1: string;
    s2: string;
    s3: string;
    sCommunity: string;
    s4: string;
  };
  section1: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    visualBadge: string;
    visualEquationLeft: string;
    visualEquationRight: string;
    visualCaption: string;
    visualStats: Array<{ value: string; label: string }>;
    pillarsTitle: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
  };
  section2: {
    eyebrow: string;
    title: string;
    lead: string;
    independenceCalloutTitle: string;
    independenceCalloutBody: string;
    cards: Array<{
      tag: string;
      title: string;
      body: string;
      bullets: string[];
    }>;
    loopTitle: string;
    loopSubtitle: string;
    loopHint: string;
    loopNodes: LoopNode[];
  };
  section3: {
    eyebrow: string;
    title: string;
    lead: string;
    lightModeBannerTitle: string;
    lightModeBannerBody: string;
    lightModeSwitchLabel: string;
    standardSwitchLabel: string;
    tabs: GuideTabContent[];
    compliance: {
      eyebrow: string;
      title: string;
      lead: string;
      points: CompliancePoint[];
      summaryStepsTitle: string;
      summarySteps: string[];
      disclaimer: string;
    };
  };
  community: {
    eyebrow: string;
    title: string;
    lead: string;
    filterButton: string;
    cityFilterLabel: string;
    allCitiesOption: string;
    actionFilterLabel: string;
    filterAll: string;
    filterBuy: string;
    filterUse: string;
    filterGenerate: string;
    clearFilters: string;
    refreshLabel: string;
    resultsCount: (count: number, city: string | null) => string;
    badgeGenerate: string;
    badgeBuy: string;
    badgeUse: string;
    visitLinkLabel: string;
    loadingText: string;
    errorTitle: string;
    errorBody: string;
    retryButton: string;
    emptyTitle: string;
    emptyBody: string;
    liveSheetNote: string;
    openSheetLabel: string;
  };
  section4: {
    eyebrow: string;
    title: string;
    lead: string;
    personas: PersonaCard[];
    starterTitle: string;
    starterSubtitle: string;
    openAppBtn: string;
    shareWhatsappBtn: string;
    copyLinkBtn: string;
    copiedLinkBtn: string;
    whatsappShareText: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    communityTitle: string;
    appLink: string;
    stakingLink: string;
    copyright: string;
  };
}

/**
 * Single source of truth in Brazilian Portuguese (PT-BR).
 * English translation is handled automatically via Google Translate.
 */
export const CONTENT: PageContent = {
  meta: {
    dayLabel: 'Modo Dia',
    nightLabel: 'Modo Noite',
    openApp: 'Abrir app.recy.life'
  },
  nav: {
    s1: 'Rede Recy',
    s2: 'O que é cRECY',
    s3: 'Como usar',
    sCommunity: 'Onde usar',
    s4: 'Participar'
  },
  section1: {
    eyebrow: 'A Rede Recy',
    title: 'Reciclagem e compostagem que vira ',
    titleHighlight: 'valor real para o seu destino turístico',
    lead:
      'A Rede Recy é uma ferramenta digital gratuita criada para conectar quem separa resíduos, quem recicla ou composta, quem confere a reciclagem e quem quer ver praias, trilhas e ruas sempre limpas. Sem burocracia e sem termos complicados: cada quilo de lixo reciclado e comprovado gera moedas que fortalecem a própria comunidade.',
    ctaPrimary: 'Começar no app.recy.life',
    ctaSecondary: 'Como funciona na prática',
    visualBadge: 'Impacto ambiental comprovado',
    visualEquationLeft: '1 kg de resíduo reciclado',
    visualEquationRight: 'Registro público + recompensa em cRECY',
    visualCaption:
      'Funciona direto no navegador do celular — sem precisar baixar aplicativos pesados nem entender de tecnologia.',
    visualStats: [
      { value: '100%', label: 'Transparente e conferido na comunidade' },
      { value: '0 taxas', label: 'Para criar sua carteira no app' },
      { value: 'Local', label: 'O valor circula no comércio da cidade' }
    ],
    pillarsTitle: 'Como a Rede Recy funciona de forma simples:',
    pillars: [
      {
        title: 'Reciclagem com prova real',
        body: 'Moradores, catadores e cooperativas recolhem plástico, alumínio, vidro, papelão ou orgânicos e registram o peso do que foi feito com isso com um vídeo no celular ou nota fiscal.'
      },
      {
        title: 'Conferência feita de forma independente',
        body: 'Validadores independentes verificam o vídeo ou a nota e o peso informado, garantindo que a reciclagem aconteceu de verdade.'
      },
      {
        title: 'Recompensa que fica na cidade',
        body: 'Depois de validado, o trabalho conjunto gera cRECY — uma moeda digital que pode ser usada no comércio local ou trocada por reais.'
      }
    ]
  },
  section2: {
    eyebrow: 'A moeda do Turismo Sustentável',
    title: 'Uma solução independente para manter o destino limpo o ano inteiro',
    lead:
      'Destinos turísticos dependem da natureza limpa para dar uma boa experiência para todos, mas muitas vezes sofrem na alta temporada com excesso de lixo e falta de recursos. O cRECY resolve isso com autonomia local, unindo a economia da cidade e o carinho dos visitantes.',
    independenceCalloutTitle: 'Por que o cRECY traz independência local?',
    independenceCalloutBody:
      'A comunidade não precisa esperar verba de fora, editais lentos ou patrocínios passageiros. Toda vez que alguém recicla, aceita ou adquire cRECY, o recurso nasce e circula ali mesmo — financiando continuamente a limpeza do lugar.',
    cards: [
      {
        tag: 'Dentro da comunidade',
        title: 'cRECY como moeda comunitária',
        body: 'Quando moradores, catadores e negócios locais usam o cRECY no dia a dia, a limpeza vira fonte de renda e o dinheiro continua girando dentro do próprio destino.',
        bullets: [
          'Quem coleta e recicla recebe cRECY pelo trabalho comprovado.',
          'Padarias, mercados, pousadas, restaurantes e guias aceitam cRECY no caixa com QR Code.',
          'Os negócios podem usar cRECY com outros parceiros locais ou vender direto por Pix ou cartão de crédito.'
        ]
      },
      {
        tag: 'Com os visitantes',
        title: 'Contribuição voluntária de impacto dos turistas',
        body: 'Turistas adoram encontrar praias, rios e ruas limpos — e gostam ainda mais de contribuir de forma transparente. Com o cRECY, o visitante apoia a limpeza do destino porque quer, vendo o resultado real.',
        bullets: [
          'Não é imposto nem taxa obrigatória: é um gesto voluntário de impacto positivo.',
          'O turista pode comprar cRECY direto no comércio local ou pelo app.',
          'Pode gastar nos negócios parceiros ou guardar como um comprovante real do seu apoio à natureza local.'
        ]
      }
    ],
    loopTitle: 'O Ciclo da Cidade Limpa',
    loopSubtitle: 'Toque em cada etapa para ver como o cRECY mantém tudo funcionando de forma independente:',
    loopHint: 'Clique nos passos abaixo',
    loopNodes: [
      {
        id: 'collect',
        step: 'Passo 1',
        title: 'Coleta, Compostagem e Reciclagem',
        shortDesc: 'Resíduos saem das praias e ruas',
        detail:
          'Catadores, cooperativas e moradores recolhem e transformam os resíduos em coisas boas. Ao registrar e validar o peso no app, recebem cRECY como recompensa direta.'
      },
      {
        id: 'local',
        step: 'Passo 2',
        title: 'Uso no Comércio Local',
        shortDesc: 'cRECY vira compras no dia a dia',
        detail:
          'Quem recebeu cRECY usa esse saldo para comprar alimentos, refeições, serviços e produtos nos negócios da cidade que aceitam cRECY.'
      },
      {
        id: 'tourist',
        step: 'Passo 3',
        title: 'Apoio Voluntário do Turista',
        shortDesc: 'Visitantes investem no destino limpo',
        detail:
          'Turistas compram cRECY diretamente dos comércios locais, fazendo uma contribuição voluntária de impacto que entra direto na economia local.'
      },
      {
        id: 'clean',
        step: 'Passo 4',
        title: 'Destino Limpo e Autônomo',
        shortDesc: 'O ciclo se repete sem depender de fora',
        detail:
          'Com o comércio utilizando o cRECY facilmente de forma local e a demanda dos turistas crescendo, o incentivo para reciclar continua vivo o ano todo.'
      }
    ]
  },
  section3: {
    eyebrow: 'Guia Fácil do app.recy.life',
    title: 'Como usar o app.recy.life no Modo Light',
    lead:
      'Você não precisa ser "da tecnologia" para usar a Rede Recy. O aplicativo tem o Modo Light, feito justamente para deixar na tela apenas os botões simples do dia a dia.',
    lightModeBannerTitle: 'Primeiro passo: ative o botão "Light" no topo da tela',
    lightModeBannerBody:
      'Ao abrir app.recy.life no celular, toque em "Light" na barra superior (ao lado de "Padrão"). Se estiver sob o sol na rua ou na praia, toque também no ícone do sol (Modo Dia) para deixar o fundo clarinho e fácil de ler.',
    lightModeSwitchLabel: 'Light',
    standardSwitchLabel: 'Padrão',
    tabs: [
      {
        id: 'wallet',
        tabLabel: '1. Criar Carteira',
        badge: 'Leva 2 minutos • Grátis',
        headline: 'Crie sua carteira digital usando apenas seu e-mail',
        summary:
          'Sua carteira é como uma conta digital só sua onde ficam guardados seus cRECYs e onde você pode receber e enviar cRECYs. No app.recy.life, você cria tudo direto pelo celular sem precisar instalar nada.',
        steps: [
          {
            number: '1',
            title: 'Acesse app.recy.life e ative o Modo Light',
            body: 'Abra o site no navegador do seu celular (Chrome ou Safari) e toque em "Light" no canto superior.'
          },
          {
            number: '2',
            title: 'Toque em "Entrar com E-mail" ou "Gerar Carteira"',
            body: 'Escolha a opção de criar uma nova carteira digital e digite o seu e-mail do dia a dia.'
          },
          {
            number: '3',
            title: 'Escolha seu perfil e crie uma senha segura',
            body: 'Selecione como você participa (Comércio/Gerador, Reciclador ou Auditor) e crie uma senha com pelo menos 8 caracteres que só você saiba.'
          },
          {
            number: '4',
            title: 'Guarde o e-mail de recuperação',
            body: 'O app envia um link de recuperação para o seu e-mail. Guarde esse e-mail e sua senha em segurança — só você consegue acessar sua carteira!'
          }
        ],
        tipTitle: 'Dica importante de segurança',
        tipBody:
          'Sua carteira é só sua (autocustodial). Nem a Recy nem nenhum banco pode mexer no seu saldo ou bloquear sua conta — por isso, anote sua senha em um lugar seguro.',
        mockup: {
          screenTitle: 'app.recy.life • Modo Light',
          activeTabLabel: 'Criar Carteira',
          primaryLabel: 'Seu e-mail: maria@pousada.com.br',
          secondaryLabel: 'Senha da carteira: ••••••••••',
          highlightPill: 'Carteira só sua • Zero taxas',
          actionButton: 'Criar Conta e Gerar Carteira',
          helperNote: 'Link de recuperação enviado para seu e-mail'
        }
      },
      {
        id: 'report',
        tabLabel: '2. Gerar Relatórios',
        badge: 'Para coletores e recicladores',
        headline: 'Registre os quilos reciclados com um vídeo ou nota fiscal',
        summary:
          'Cada entrega ou lote reciclado vira um relatório simples com tipo de material, se foi reciclado ou compostado, peso em quilos e vídeo ou nota fiscal comprovando o trabalho.',
        steps: [
          {
            number: '1',
            title: 'Peça liberação como Reciclador na aba "Participar"',
            body: 'No menu do Modo Light, abra "Participar" e solicite o perfil de Agente de Tratamento de Resíduos (Reciclador / Coletor / Compostador). Um responsável aprova seu acesso.'
          },
          {
            number: '2',
            title: 'Abra a aba "Novo Relatório Recy"',
            body: 'Assim que aprovado, o botão "Novo Relatório Recy" aparece automaticamente no seu menu simplificado.'
          },
          {
            number: '3',
            title: 'Escolha o material e informe o peso (kg)',
            body: 'Selecione o que foi reciclado (plástico, metal, vidro, papel, orgânicos, têxtil etc.) e digite quantos quilos foram pesados depois de transformado.'
          },
          {
            number: '4',
            title: 'Anexe o vídeo ou comprovante e envie',
            body: 'Faça um vídeo do produto pós reciclagem na balança ou anexe a nota fiscal/ ticket/recibo de pesagem e toque em enviar. O relatório entra na fila para validação!'
          }
        ],
        tipTitle: 'Vídeo claro e completo assegura a aprovação',
        tipBody:
          'Um bom vídeo mostrando o que foi produzido com o material e o peso na balança (ou a nota fiscal de saída) ajuda o validador a aprovar rapidinho.',
        mockup: {
          screenTitle: 'app.recy.life • Modo Light',
          activeTabLabel: 'Novo Relatório Recy',
          primaryLabel: 'Material: Plástico',
          secondaryLabel: 'Peso pós tratamento: 42 kg • Vídeo anexado ✓',
          highlightPill: 'Aguardando conferência',
          actionButton: 'Enviar Relatório de Reciclagem',
          helperNote: 'Registro salvo com data, peso e comprovante'
        }
      },
      {
        id: 'validate',
        tabLabel: '3. Validar Relatórios',
        badge: 'Para validadores independentes',
        headline: 'Confira as evidências e libere a produção das moedas com um toque',
        summary:
          'Validadores (auditores) são pessoas ou instituições de confiança que conferem os relatórios enviados para garantir honestidade total.',
        steps: [
          {
            number: '1',
            title: 'Solicite o perfil de Auditor em "Participar"',
            body: 'Empresas, ongs, institutos ou parceiros locais pedem o perfil "Auditor" na aba Participar.'
          },
          {
            number: '2',
            title: 'Acesse o "Dashboard de Validação"',
            body: 'No Modo Light, os relatórios pendentes aparecem listados de forma clara na aba "Dashboard de Validação".'
          },
          {
            number: '3',
            title: 'Veja os detalhes e a evidência',
            body: 'Toque no relatório para abrir o vídeo ou documento anexado e confira se o material e os quilos batem com o informado.'
          },
          {
            number: '4',
            title: 'Toque em "Validar" para confirmar',
            body: 'Se estiver tudo certo, confirme a validação. O sistema grava o impacto de forma permanente e produz os cRECYs automaticamente!'
          }
        ],
        tipTitle: 'Confiança construída na comunidade',
        tipBody:
          'Se algum vídeo estiver ilegível ou com erro no peso, o validador pode rejeitar ou pedir correção — mantendo a rede 100% confiável para todos.',
        mockup: {
          screenTitle: 'app.recy.life • Modo Light',
          activeTabLabel: 'Dashboard de Validação',
          primaryLabel: 'Relatório #104 • 42 kg de Plástico PET',
          secondaryLabel: 'Evidência: Vídeo conferido ✓',
          highlightPill: 'Pronto para gerar cRECY',
          actionButton: 'Validar Relatório ✓',
          helperNote: 'Moeda liberada após sua confirmação'
        }
      },
      {
        id: 'trade',
        tabLabel: '4. Aceitar e Vender cRECY',
        badge: 'Igual usar Pix no caixa',
        headline: 'Receba cRECY com QR Code e venda P2P direto no celular',
        summary:
          'Aceitar cRECY no seu comércio é tão simples quanto mostrar um QR Code de Pix. E vender seus cRECYs direto para turistas ou moradores (P2P) leva somente 3 minutos.',
        steps: [
          {
            number: '1',
            title: 'Use o Conversor em Reais no "Dashboard"',
            body: 'No Dashboard do Modo Light, digite o valor da conta em Reais (por exemplo, R$ 60,00) ou Dólares. O app calcula na hora quantos cRECYs equivalem àquele valor.'
          },
          {
            number: '2',
            title: 'Para aceitar: toque em "Aceitar cRECY"',
            body: 'O app gera na tela o seu QR Code de recebimento. O cliente escaneia com o celular e o saldo cai direto na sua carteira, sem taxa de maquininha.'
          },
          {
            number: '3',
            title: 'Para vender P2P: combine o valor e receba o Pix primeiro',
            body: 'Quando um turista ou comprador local quiser adquirir seus cRECYs, confira a cotação em R$ no conversor e aguarde a confirmação do Pix ou dinheiro em mãos.'
          },
          {
            number: '4',
            title: 'Envie o cRECY em segundos pelo botão "Enviar"',
            body: 'Com o Pix confirmado, abra sua carteira no app, toque em "Enviar", escaneie o QR Code do comprador após ele gerar a carteira dele e confirme. Simples, direto e sem intermediários!'
          }
        ],
        tipTitle: 'Regra de ouro no balcão (P2P)',
        tipBody:
          'Na venda direta (P2P), sempre confirme primeiro que o Pix caiu na sua conta bancária (ou o dinheiro está na mão) antes de enviar os cRECYs — igual em qualquer venda do comércio.',
        mockup: {
          screenTitle: 'app.recy.life • Modo Light',
          activeTabLabel: 'Conversor BRL ↔ cRECY',
          primaryLabel: 'Valor da venda: R$ 100,00',
          secondaryLabel: 'Cotação ao vivo exibida na hora',
          highlightPill: 'QR Code pronto • Zero taxa de máquina',
          actionButton: 'Aceitar cRECY (Mostrar QR)',
          helperNote: 'Para vender P2P: receba o Pix e toque em Enviar'
        }
      }
    ],
    compliance: {
      eyebrow: 'Segurança e Lei Brasileira para Comércios',
      title: 'Aceitar e vender cRECY P2P no seu negócio é seguro e está dentro da lei brasileira',
      lead:
        'Muitos donos de pousada, restaurante ou loja têm receio por achar que "moeda digital" é complicada ou fora da lei. No Brasil, as regras já existem e são simples para o comércio local:',
      points: [
        {
          badge: 'Lei nº 14.478/2022',
          title: '100% permitido pela legislação brasileira',
          body: 'O Marco Legal dos Criptoativos e o Código Civil permitem que qualquer pessoa ou empresa (CNPJ) aceite ativos digitais como forma de pagamento ou permuta e venda os seus próprios ativos diretamente (P2P).'
        },
        {
          badge: 'Sem licença de banco',
          title: 'Seu comércio NÃO precisa de licenças para isso',
          body: 'A autorização especial do Banco Central (PSAV/VASP) é exigida apenas para corretoras que intermediam dinheiro de terceiros. Uma pousada, restaurante ou loja que aceita cRECY dos clientes e vende seus cRECYs a turistas ou moradores não precisa de licença bancária.'
        },
        {
          badge: 'Receita Federal • DeCripto',
          title: 'Contabilidade simples e teto de R$ 35 mil/mês no P2P',
          body: 'Emita sua Nota Fiscal normal em Reais (R$) pelo produto ou serviço vendido, usando a cotação mostrada no app. Pelas regras vigentes da Receita Federal (DeCripto — IN RFB nº 2.291/2025), a declaração mensal de operações P2P só é obrigatória se o total movimentado fora de corretoras passar de R$ 35.000,00 no mesmo mês.'
        },
        {
          badge: 'Segurança no caixa',
          title: 'Autocustódia, histórico salvo e zero estorno',
          body: 'Apenas você controla sua carteira no app.recy.life. Recebendo o Pix antes de transferir o cRECY no P2P, você evita estornos (chargeback), elimina taxas de maquininha e tem todo o histórico registrado de forma pública para repassar facilmente ao seu contador.'
        }
      ],
      summaryStepsTitle: 'Checklist simples de 3 pontos para o empresário dormir tranquilo:',
      summarySteps: [
        'Emita a Nota Fiscal normal em R$ quando vender um produto ou serviço pago em cRECY.',
        'Ao vender seus cRECYs P2P por Pix ou dinheiro, confirme o pagamento primeiro e guarde o comprovante.',
        'Compartilhe o extrato de transações do app com seu contador no fechamento do mês (obrigação DeCripto só acima de R$ 35 mil/mês em P2P).'
      ],
      disclaimer:
        'Conteúdo educativo para facilitar o dia a dia de pequenos e médios negócios. Para grandes volumes ou orientações específicas do regime tributário do seu CNPJ (MEI, Simples Nacional, Lucro Presumido), consulte sempre o seu contador.'
    }
  },
  community: {
    eyebrow: 'Comunidade Recy ao vivo',
    title: 'Onde o cRECY é gerado, vendido e aceito hoje',
    lead:
      'Veja os projetos, cooperativas, pousadas, restaurantes e comércios que já fazem parte da rede. Use o botão de filtro para escolher a cidade e encontrar onde comprar ou usar seus cRECYs.',
    filterButton: 'Filtros',
    cityFilterLabel: 'Cidade',
    allCitiesOption: 'Todas as cidades',
    actionFilterLabel: 'O que você procura?',
    filterAll: 'Todos',
    filterBuy: 'Comprar cRECYs',
    filterUse: 'Usar cRECYs',
    filterGenerate: 'Onde é gerado',
    clearFilters: 'Limpar filtros',
    refreshLabel: 'Atualizar',
    resultsCount: (count, city) =>
      city
        ? `${count} ${count === 1 ? 'local encontrado' : 'locais encontrados'} em ${city}`
        : `${count} ${count === 1 ? 'local na rede' : 'locais na rede'}`,
    badgeGenerate: 'Gera cRECY',
    badgeBuy: 'Comprar cRECYs',
    badgeUse: 'Usar cRECYs',
    visitLinkLabel: 'Ver contato',
    loadingText: 'Carregando membros da Comunidade Recy...',
    errorTitle: 'Não foi possível carregar a lista agora',
    errorBody:
      'Verifique sua conexão ou tente atualizar em alguns segundos para puxar os dados da planilha Recy Community Members.',
    retryButton: 'Tentar novamente',
    emptyTitle: 'Nenhum local encontrado com esses filtros',
    emptyBody:
      'Tente selecionar outra cidade ou limpar os filtros para ver todos os membros ativos da rede.',
    liveSheetNote: 'Lista atualizada automaticamente pela planilha Google Sheets "Recy Community Members".',
    openSheetLabel: 'Ver planilha'
  },
  section4: {
    eyebrow: 'Faça Parte',
    title: 'Vamos manter o nosso destino limpo — juntos',
    lead:
      'Cada pessoa tem um papel simples nessa transformação. Escolha como você quer participar e comece hoje mesmo pelo celular, de graça.',
    personas: [
      {
        id: 'residents',
        roleLabel: 'Moradores & Catadores',
        title: 'Recicle e gere renda local',
        description:
          'Separe os resíduos de casa ou registre suas coletas no app.recy.life para transformar limpeza em cRECY na sua carteira.',
        ctaLabel: 'Criar minha carteira grátis',
        checklist: [
          'Abra app.recy.life no celular e ative o Modo Light.',
          'Crie sua carteira em 2 minutos usando seu e-mail.',
          'Peça o perfil de Reciclador na aba "Participar" (se faz coletas) ou entregue a um ponto parceiro.'
        ]
      },
      {
        id: 'businesses',
        roleLabel: 'Comércios, Pousadas & Guias',
        title: 'Aceite e ofereça cRECY no caixa',
        description:
          'Atraia turistas que valorizam sustentabilidade, aceite cRECY por QR Code sem taxas de maquininha e ofereça cRECY P2P aos seus hóspedes e clientes.',
        ctaLabel: 'Preparar meu comércio',
        checklist: [
          'Crie a carteira do seu negócio em app.recy.life no Modo Light.',
          'Use o Conversor BRL ↔ cRECY do Dashboard para gerar seu QR Code de pagamento.',
          'Conte aos clientes e hóspedes que seu negócio apoia o destino limpo aceitando e oferecendo cRECY!'
        ]
      },
      {
        id: 'tourists',
        roleLabel: 'Turistas & Visitantes',
        title: 'Deixe uma pegada positiva',
        description:
          'Ame o lugar que você visita: adquira cRECY voluntariamente no comércio local ou no app e ajude a financiar a limpeza real das praias, trilhas e ruas.',
        ctaLabel: 'Apoiar este destino',
        checklist: [
          'Crie sua carteira rápida em app.recy.life (só precisa de um e-mail).',
          'Adquira cRECY com um comércio parceiro local ou diretamente pelo app.',
          'Gaste nos negócios sustentáveis da cidade ou guarde como marca do seu impacto ambiental.'
        ]
      },
      {
        id: 'validators',
        roleLabel: 'Associações & Validadores',
        title: 'Garanta a confiança da rede local',
        description:
          'Cooperativas, ONGs e lideranças locais podem atuar como validadores, conferindo vídeos, notas fiscais e pesos dos relatórios para liberar recompensas.',
        ctaLabel: 'Quero ser validador local',
        checklist: [
          'Crie sua carteira institucional em app.recy.life.',
          'Na aba "Participar", solicite o perfil de Auditor (Validador).',
          'Use o "Dashboard de Validação" no Modo Light para aprovar relatórios da comunidade.'
        ]
      }
    ],
    starterTitle: 'Seu roteiro rápido para começar agora:',
    starterSubtitle: 'Selecione um perfil acima para ver os 3 passos exatos para você.',
    openAppBtn: 'Abrir app.recy.life agora',
    shareWhatsappBtn: 'Compartilhar no WhatsApp',
    copyLinkBtn: 'Copiar link desta página',
    copiedLinkBtn: 'Link copiado!',
    whatsappShareText:
      'Olha que legal: conheça a Rede Recy e o cRECY — uma forma simples e independente de manter nosso destino turístico limpo usando o app.recy.life!'
  },
  footer: {
    tagline:
      'Rede Recy • Tecnologia simples e transparente a serviço de destinos turísticos limpos e comunidades independentes.',
    linksTitle: 'Acesso rápido',
    communityTitle: 'Comunidade DeTrash / Recy',
    appLink: 'Aplicativo Recy (app.recy.life)',
    stakingLink: 'Staking cRECY (staking.recy.life)',
    copyright: 'Rede Recy • Feito para pessoas reais cuidarem de lugares reais.'
  }
};
