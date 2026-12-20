export type Lang = 'pt' | 'en';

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
    langName: string;
    switchLabel: string;
    dayLabel: string;
    nightLabel: string;
    openApp: string;
  };
  nav: {
    s1: string;
    s2: string;
    s3: string;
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

export const CONTENT: Record<Lang, PageContent> = {
  pt: {
    meta: {
      langName: 'PT-BR',
      switchLabel: 'EN',
      dayLabel: 'Modo Dia',
      nightLabel: 'Modo Noite',
      openApp: 'Abrir app.recy.life'
    },
    nav: {
      s1: 'Rede Recy',
      s2: 'O que é cRECY',
      s3: 'Como usar',
      s4: 'Participar'
    },
    section1: {
      eyebrow: 'A Rede Recy',
      title: 'Reciclagem e compostagem que vira ',
      titleHighlight: 'valor real para o nosso destino',
      lead:
        'A Rede Recy é uma ferramenta digital gratuita criada para conectar quem separa resíduos, quem recicla ou composta, quem confere a reciclagem e quem quer ver praias, trilhas e ruas sempre limpas. Sem burocracia e sem termos complicados: cada quilo de lixo reciclado e comprovado geram moedas que fortalecem a própria comunidade.',
      ctaPrimary: 'Começar no app.recy.life',
      ctaSecondary: 'Ver como funciona na prática',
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
          body: 'Depois de validado, o trabalho conjunto gera cRECY — uma moeda digital que pode ser usada no comércio local ou trocado por reais.'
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
          title: 'Coleta,Compostagem e Reciclagem',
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
            'Com o comércio cutilizandoo cRECY facilmente de forma local e a demanda dos turistas crescendo, o incentivo para reciclar continua vivo o ano todo.'
        }
      ]
    },
    section3: {
      eyebrow: '3 • Guia Fácil do app.recy.life',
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
          headline: 'Confira as evidências e libere as produção das moedas com um toque',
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
    section4: {
      eyebrow: '4 • Faça Parte',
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
            'Cooperativas, ONGs e lideranças locais podem atuar como validadores, conferindo fotos e pesos dos relatórios para liberar recompensas.',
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
  },

  en: {
    meta: {
      langName: 'EN',
      switchLabel: 'PT-BR',
      dayLabel: 'Day Mode',
      nightLabel: 'Night Mode',
      openApp: 'Open app.recy.life'
    },
    nav: {
      s1: 'Recy Network',
      s2: 'About cRECY',
      s3: 'How to Use',
      s4: 'Take Part'
    },
    section1: {
      eyebrow: '1 • Recy Network in plain English',
      title: 'Recycled waste turned into ',
      titleHighlight: 'real value for our destination',
      lead:
        'The Recy Network is a free digital tool built to connect people who sort and collect waste, local validators who verify the work, and anyone who wants spotless beaches, trails, and streets. No confusing tech talk: every verified kilogram of recycled waste earns cRECY rewards that stay right inside the community.',
      ctaPrimary: 'Start at app.recy.life',
      ctaSecondary: 'See how it works in 4 steps',
      visualBadge: 'Verified environmental impact',
      visualEquationLeft: '1 kg of recycled waste',
      visualEquationRight: 'Public proof + cRECY reward',
      visualCaption:
        'Runs straight in your phone browser — no heavy app downloads and no technical background required.',
      visualStats: [
        { value: '100%', label: 'Transparent & verified locally' },
        { value: '$0 fees', label: 'To create your wallet in the app' },
        { value: 'Local', label: 'Value circulates in town businesses' }
      ],
      pillarsTitle: 'How the Recy Network works in 3 simple ideas:',
      pillars: [
        {
          title: 'Recycling with real proof',
          body: 'Residents, waste collectors, and co-ops gather plastic, aluminum cans, glass, cardboard, or organics and log the weight with a quick phone photo.'
        },
        {
          title: 'Checked by trusted locals',
          body: 'Approved local validators inspect the photo and weight so everyone knows the recycling genuinely took place.'
        },
        {
          title: 'Rewards that stay in town',
          body: 'Once verified, the effort earns cRECY — a clean digital currency that can be spent at local shops or traded directly for Brazilian Reais.'
        }
      ]
    },
    section2: {
      eyebrow: '2 • cRECY for Clean Tourism',
      title: 'A locally independent way to keep our destination clean year-round',
      lead:
        'Touristic destinations rely on healthy nature, yet peak seasons often bring overflow trash and stretched budgets. cRECY gives the town its own self-sustaining engine by uniting everyday local commerce with voluntary tourist support.',
      independenceCalloutTitle: 'Why does cRECY create local independence?',
      independenceCalloutBody:
        'The community does not have to wait for outside grants, slow bureaucracy, or one-off sponsors. Every time someone recycles, accepts, or acquires cRECY, resources are generated and circulate locally — continuously funding a cleaner town.',
      cards: [
        {
          tag: 'Inside the town',
          title: 'cRECY as a community currency',
          body: 'When residents, collectors, and local shops use cRECY day to day, keeping the destination clean becomes local income and keeps money circulating in town.',
          bullets: [
            'Collectors and residents earn cRECY for verified recycling.',
            'Bakeries, markets, guesthouses, restaurants, and tour guides accept cRECY via QR Code.',
            'Businesses can spend cRECY with local partners or sell it directly peer-to-peer (P2P) for Pix/Reais.'
          ]
        },
        {
          tag: 'With visitors',
          title: 'Voluntary impact contribution from tourists',
          body: 'Travelers love pristine beaches, waterfalls, and streets — and love knowing their trip left the place better. With cRECY, tourists choose to support cleanup voluntarily with full transparency.',
          bullets: [
            'Not a mandatory fee or hidden tax: it is a voluntary, positive impact contribution.',
            'Tourists can buy cRECY directly from local shops or inside the app.',
            'They can spend it at participating local businesses or hold it as real proof of the nature they helped protect.'
          ]
        }
      ],
      loopTitle: 'The Clean Destination Loop',
      loopSubtitle: 'Tap each step to see how cRECY keeps the town clean independently:',
      loopHint: 'Click each step below',
      loopNodes: [
        {
          id: 'collect',
          step: 'Step 1',
          title: 'Collect & Recycle',
          shortDesc: 'Waste leaves beaches and streets',
          detail:
            'Collectors, cooperatives, and residents gather and sort recyclables. Once logged and verified in the app, they receive cRECY directly.'
        },
        {
          id: 'local',
          step: 'Step 2',
          title: 'Spend Locally',
          shortDesc: 'cRECY buys everyday goods & meals',
          detail:
            'People who earned cRECY spend it on groceries, meals, tours, and everyday services at local participating businesses.'
        },
        {
          id: 'tourist',
          step: 'Step 3',
          title: 'Voluntary Tourist Support',
          shortDesc: 'Visitors invest in a cleaner trip',
          detail:
            'Tourists voluntarily buy cRECY from local shops (via Pix or cash) or in the app, turning travel goodwill into direct local funding.'
        },
        {
          id: 'clean',
          step: 'Step 4',
          title: 'Self-Sustaining Clean Town',
          shortDesc: 'The loop runs all year on its own',
          detail:
            'Because businesses easily turn cRECY into Reais and visitors keep supporting the cause, recycling stays rewarded every single month.'
        }
      ]
    },
    section3: {
      eyebrow: '3 • Easy Guide to app.recy.life',
      title: 'How to use app.recy.life on Light Mode',
      lead:
        'You do not need to be tech-savvy to use the Recy Network. The app includes Light Mode, designed to hide complex menus and show only the simple buttons you actually need.',
      lightModeBannerTitle: 'First step: tap the "Light" button in the top bar',
      lightModeBannerBody:
        'Open app.recy.life on your phone and tap "Light" in the top bar (next to "Standard"). Outdoors in bright sunlight? Tap the sun icon (Day Mode) for a crisp, easy-to-read white screen.',
      lightModeSwitchLabel: 'Light',
      standardSwitchLabel: 'Standard',
      tabs: [
        {
          id: 'wallet',
          tabLabel: '1. Create Wallet',
          badge: 'Takes 2 minutes • Free',
          headline: 'Create your digital wallet using just your email',
          summary:
            'Your wallet is your personal digital account where cRECY is safely stored. On app.recy.life, you set it up straight from your browser — no extra apps needed.',
          steps: [
            {
              number: '1',
              title: 'Open app.recy.life and switch to Light Mode',
              body: 'Visit app.recy.life in your phone browser (Chrome or Safari) and tap "Light" at the top of the screen.'
            },
            {
              number: '2',
              title: 'Tap "Sign in with Email" or "Create Wallet"',
              body: 'Choose the option to generate a new digital wallet and enter your everyday email address.'
            },
            {
              number: '3',
              title: 'Pick your role and choose a safe password',
              body: 'Select how you participate (Resident/Generator, Recycler, or Auditor) and set a password of at least 8 characters that only you know.'
            },
            {
              number: '4',
              title: 'Save your recovery email',
              body: 'The app sends a personal recovery link to your inbox. Keep that email and your password somewhere safe — only you control your wallet!'
            }
          ],
          tipTitle: 'Simple security tip',
          tipBody:
            'Your wallet is self-custodial — neither Recy nor any bank can lock or touch your balance. Just keep your password written down somewhere safe.',
          mockup: {
            screenTitle: 'app.recy.life • Light Mode',
            activeTabLabel: 'Create Wallet',
            primaryLabel: 'Your email: maria@guesthouse.com',
            secondaryLabel: 'Wallet password: ••••••••••',
            highlightPill: '100% yours • Zero setup fees',
            actionButton: 'Create Account & Wallet',
            helperNote: 'Recovery link sent straight to your email'
          }
        },
        {
          id: 'report',
          tabLabel: '2. Generate Reports',
          badge: 'For collectors & recyclers',
          headline: 'Log recycled kilos with a quick photo from your phone',
          summary:
            'Every recycling batch becomes a simple report with the material type, weight in kilograms, and a photo showing proof of the work.',
          steps: [
            {
              number: '1',
              title: 'Request the Recycler role in "Join Network"',
              body: 'In Light Mode, open the "Join Network" tab and apply as a Waste Treatment Agent (Recycler / Collector). A local coordinator approves your access.'
            },
            {
              number: '2',
              title: 'Open "New Recy Report"',
              body: 'Once approved, the "New Recy Report" tab appears automatically in your simplified Light Mode menu.'
            },
            {
              number: '3',
              title: 'Pick the material and type the weight (kg)',
              body: 'Select what you collected (PET plastic, aluminum cans, glass, cardboard, organics, etc.) and enter the total weight in kilograms.'
            },
            {
              number: '4',
              title: 'Attach a photo or scale ticket and submit',
              body: 'Snap a clear photo of the materials on the scale or upload your weighing slip, then tap submit. Your report goes straight to local validation!'
            }
          ],
          tipTitle: 'Clear photos mean faster approval',
          tipBody:
            'A bright photo showing the sorted waste and scale reading (or co-op weighing receipt) helps local validators approve your report right away.',
          mockup: {
            screenTitle: 'app.recy.life • Light Mode',
            activeTabLabel: 'New Recy Report',
            primaryLabel: 'Material: PET Bottles + Aluminum',
            secondaryLabel: 'Total weight: 42 kg • Photo attached ✓',
            highlightPill: 'Waiting for local check',
            actionButton: 'Submit Recycling Report',
            helperNote: 'Logged with date, weight & visual proof'
          }
        },
        {
          id: 'validate',
          tabLabel: '3. Validate Reports',
          badge: 'For local validators',
          headline: 'Review the photo proof and release rewards in one tap',
          summary:
            'Validators (auditors) are trusted local associations, co-ops, or community leaders who double-check reports to keep the system honest for everyone.',
          steps: [
            {
              number: '1',
              title: 'Apply as an Auditor in "Join Network"',
              body: 'Trusted local organizations or community leaders request the "Auditor" role right inside the Join Network tab.'
            },
            {
              number: '2',
              title: 'Open "Validation Dashboard"',
              body: 'In Light Mode, every pending report waiting for review appears neatly inside your "Validation Dashboard".'
            },
            {
              number: '3',
              title: 'Inspect the details and photo evidence',
              body: 'Tap a report to view the submitted weighing photo or receipt and make sure the material type and weight match.'
            },
            {
              number: '4',
              title: 'Tap "Validate" to approve',
              body: 'When everything checks out, confirm validation. The system records the verified impact permanently and unlocks the cRECY reward automatically!'
            }
          ],
          tipTitle: 'Built on local trust',
          tipBody:
            'If a photo is blurry or a weight looks wrong, the validator can decline or ask for a clearer upload — keeping the entire network trustworthy.',
          mockup: {
            screenTitle: 'app.recy.life • Light Mode',
            activeTabLabel: 'Validation Dashboard',
            primaryLabel: 'Report #104 • 42 kg PET Plastic',
            secondaryLabel: 'Evidence: Scale photo verified ✓',
            highlightPill: 'Ready to unlock cRECY',
            actionButton: 'Validate Report ✓',
            helperNote: 'Reward released automatically once confirmed'
          }
        },
        {
          id: 'trade',
          tabLabel: '4. Accept & Sell cRECY',
          badge: 'Easy as Pix at the counter',
          headline: 'Accept cRECY by QR Code & sell P2P right from your phone',
          summary:
            'Taking cRECY at your shop feels just like showing a Pix QR Code. And selling your cRECY directly (P2P) to tourists or locals takes seconds.',
          steps: [
            {
              number: '1',
              title: 'Use the built-in BRL / USD Converter on "Dashboard"',
              body: 'Open Dashboard in Light Mode and enter the bill in Reais (e.g., R$ 60.00) or USD. The app calculates the exact cRECY amount instantly.'
            },
            {
              number: '2',
              title: 'To accept payment: tap "Accept cRECY"',
              body: 'Your receiving QR Code pops up on screen. Your customer scans it and cRECY lands straight in your wallet with zero card-machine fees.'
            },
            {
              number: '3',
              title: 'To sell P2P: check the rate and confirm Pix/cash first',
              body: 'When a tourist or local buyer wants to purchase your cRECY, agree on the Reais amount using the live converter and confirm their Pix or cash first.'
            },
            {
              number: '4',
              title: 'Send cRECY in seconds via "Send"',
              body: 'Once you receive the Pix or cash, open your wallet in the app, tap "Send", scan the buyer’s QR Code, and confirm. Direct, instant, no middlemen!'
            }
          ],
          tipTitle: 'Golden rule at the counter (P2P)',
          tipBody:
            'When selling cRECY peer-to-peer, always confirm the Pix hit your bank account (or cash is in hand) before tapping Send — just like any regular shop sale.',
          mockup: {
            screenTitle: 'app.recy.life • Light Mode',
            activeTabLabel: 'BRL / USD ↔ cRECY Converter',
            primaryLabel: 'Sale amount: R$ 100.00',
            secondaryLabel: 'Live exchange rate shown instantly',
            highlightPill: 'QR Code ready • Zero card fees',
            actionButton: 'Accept cRECY (Show QR)',
            helperNote: 'Selling P2P: confirm Pix first, then tap Send'
          }
        }
      ],
      compliance: {
        eyebrow: 'Safety & Brazilian Regulation for Businesses',
        title: 'Accepting and selling cRECY P2P as a business is safe and within Brazilian regulation',
        lead:
          'Many guesthouse, restaurant, and shop owners hesitate because they think digital tokens are legally gray or complex. In Brazil, the legal framework is clear and straightforward for everyday businesses:',
        points: [
          {
            badge: 'Law No. 14.478/2022',
            title: '100% legal under Brazilian law',
            body: 'Brazil’s Virtual Assets Framework (Lei nº 14.478/2022) and Civil Code allow any individual or registered business (CNPJ) to accept digital assets for goods/services and sell their own assets directly peer-to-peer (P2P).'
          },
          {
            badge: 'No bank/exchange license',
            title: 'Your shop does NOT become a crypto exchange',
            body: 'Special Central Bank authorization (PSAV/VASP) applies only to exchanges or intermediaries holding/brokering assets for third parties. A local hotel, café, or shop accepting cRECY and selling its own cRECY to tourists or locals needs no financial license.'
          },
          {
            badge: 'Receita Federal • DeCripto',
            title: 'Simple bookkeeping & R$ 35,000/month P2P threshold',
            body: 'Simply issue your normal Nota Fiscal (invoice) in Reais (BRL) for the item/service sold, using the live rate shown in the app. Under Brazil’s Federal Revenue rules (DeCripto — IN RFB nº 2.291/2025), monthly P2P self-reporting is only required if off-exchange volume exceeds R$ 35,000 in a calendar month.'
          },
          {
            badge: 'Counter-level safety',
            title: 'Self-custody, full audit trail & zero chargebacks',
            body: 'Only you hold the keys to your wallet in app.recy.life. By confirming Pix or cash before transferring cRECY in a P2P sale, you avoid chargebacks, cut card-terminal fees, and keep a permanent transaction log ready for your accountant.'
          }
        ],
        summaryStepsTitle: 'Simple 3-point business compliance checklist:',
        summarySteps: [
          'Issue your regular Nota Fiscal in BRL whenever a customer pays for a product or service in cRECY.',
          'When selling your cRECY P2P for Pix or cash, verify payment first and save the Pix/sale receipt.',
          'Share your app transaction history with your accountant at month-end (monthly DeCripto filing only applies above R$ 35,000/month in P2P volume).'
        ],
        disclaimer:
          'Educational guide for local businesses. For high transaction volumes or tax rules tailored to your specific CNPJ regime (MEI, Simples Nacional, etc.), always check with your accountant.'
      }
    },
    section4: {
      eyebrow: '4 • Take Part',
      title: 'Let’s keep our destination clean — together',
      lead:
        'Everyone has an easy part to play. Pick how you want to join and get started for free right from your phone today.',
      personas: [
        {
          id: 'residents',
          roleLabel: 'Residents & Collectors',
          title: 'Recycle and earn local income',
          description:
            'Sort household recyclables or log your collections on app.recy.life to turn environmental care into cRECY in your wallet.',
          ctaLabel: 'Create my free wallet',
          checklist: [
            'Open app.recy.life on your phone and switch to Light Mode.',
            'Create your free wallet in 2 minutes using your email.',
            'Request the Recycler role under "Join Network" (if you collect) or drop off at a local partner point.'
          ]
        },
        {
          id: 'businesses',
          roleLabel: 'Shops, Pousadas & Guides',
          title: 'Accept & offer cRECY at the counter',
          description:
            'Welcome eco-conscious travelers, take cRECY by QR Code with zero card fees, and offer P2P cRECY to guests who want to support a clean destination.',
          ctaLabel: 'Set up my business',
          checklist: [
            'Create your business wallet on app.recy.life in Light Mode.',
            'Use the Dashboard BRL/USD Converter to display your receiving QR Code.',
            'Let guests and customers know you support a clean town by accepting and offering cRECY!'
          ]
        },
        {
          id: 'tourists',
          roleLabel: 'Tourists & Visitors',
          title: 'Leave a lasting positive footprint',
          description:
            'Love the destination you visit: voluntarily acquire cRECY from local businesses or the app and directly support real local cleanup.',
          ctaLabel: 'Support this destination',
          checklist: [
            'Create a quick wallet at app.recy.life (all you need is an email).',
            'Acquire cRECY from a participating local shop or directly inside the app.',
            'Spend it at sustainable local businesses or hold it as verified proof of your impact.'
          ]
        },
        {
          id: 'validators',
          roleLabel: 'Associations & Validators',
          title: 'Anchor local trust in your town',
          description:
            'Cooperatives, NGOs, and trusted community leaders can serve as local validators, reviewing report photos and weights to unlock rewards.',
          ctaLabel: 'Apply as a local validator',
          checklist: [
            'Create your organization wallet at app.recy.life.',
            'Open "Join Network" and request the Auditor (Validator) role.',
            'Use the Light Mode "Validation Dashboard" to review and approve community reports.'
          ]
        }
      ],
      starterTitle: 'Your quick-start checklist:',
      starterSubtitle: 'Pick a role above to see your exact 3 starter steps.',
      openAppBtn: 'Open app.recy.life now',
      shareWhatsappBtn: 'Share on WhatsApp',
      copyLinkBtn: 'Copy page link',
      copiedLinkBtn: 'Link copied!',
      whatsappShareText:
        'Check out Recy Network & cRECY — a simple, locally independent way to keep our touristic destination clean using app.recy.life!'
    },
    footer: {
      tagline:
        'Recy Network • Simple, transparent technology helping touristic destinations stay clean and locally independent.',
      linksTitle: 'Quick links',
      communityTitle: 'DeTrash / Recy Community',
      appLink: 'Recy Web App (app.recy.life)',
      stakingLink: 'cRECY Staking (staking.recy.life)',
      copyright: 'Recy Network • Built for real people caring for real places.'
    }
  }
};
