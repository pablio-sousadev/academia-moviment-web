export interface PlanoItem {
  id: string;
  nome: string;
  badge?: string;
  preco: string;
  periodo: string;
  descricao: string;
  destaques: string[];
  destaque?: boolean;
  ctaLabel: string;
  whatsappMensagem: string;
}

export interface EquipamentoMatrix {
  id: 'esteiras' | 'elipticos' | 'bikes';
  nome: string;
  categoria: string;
  resumo: string;
  detalhe: string;
  imagem: string;
  alt: string;
  width: number;
  height: number;
  thumbImagem: string;
  thumbWidth: number;
  thumbHeight: number;
}

export interface AmbienteItem {
  id: string;
  titulo: string;
  tag: string;
  descricao: string;
  imagem: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface HorarioItem {
  dias: string;
  horarios: string[];
  observacao?: string;
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

const WHATSAPP_NUMERO = '5561982948112';

export function buildWhatsAppUrl(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export const ACADEMIA_DATA = {
  marca: {
    nome: 'MVT Moviment',
    nomeCurto: 'MVT',
    assinatura: 'Academia e Saúde',
    slogan: 'Movimento, saúde e qualidade de vida para transformar sua rotina.',
    cidadeUf: 'Santo Antônio do Descoberto - GO',
    whatsappDisplay: '(61) 98294-8112',
    whatsappNumero: WHATSAPP_NUMERO,
    instagramHandle: '@mvt_moviment',
    instagramUrl: 'https://www.instagram.com/mvt_moviment/',
  },
  endereco: {
    linhaPrincipal: 'Lt 10 - Centro',
    cidadeEstado: 'Santo Antônio do Descoberto - GO',
    cep: '72900-320',
    completo: 'Lt 10 - Centro, Santo Antônio do Descoberto - GO, 72900-320',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Academia+MVT+Moviment+Lt+10+Centro+Santo+Antonio+do+Descoberto+GO+72900-320',
  },
  hero: {
    kicker: 'Centro · Santo Antônio do Descoberto',
    headlineParte1: 'SEU MOVIMENTO.',
    headlineParte2: 'SUA EVOLUÇÃO.',
    subtitulo:
      'Estrutura completa de musculação LionPRO e área cardio Matrix no padrão das melhores academias do país.',
    fatoAncora: 'Planos anuais a partir de R$ 89,99/mês',
    imagem: '/images/salao-moviment-1440.webp',
    imagemMobile: '/images/salao-moviment-768.webp',
    imagemAlt:
      'Salão principal da Academia MVT Moviment com aparelhos LionPRO, teto escuro com iluminação em V e alunos treinando',
    imagemWidth: 1440,
    imagemHeight: 1080,
    ctaPrincipal: 'Agendar aula experimental',
    ctaPrincipalMensagem:
      'Olá! Vi o site da MVT Moviment e gostaria de agendar minha aula experimental grátis.',
    ctaSecundario: 'Ver planos e horários',
  },
  pilares: [
    {
      numero: '01',
      titulo: 'Estrutura Completa',
      descricao:
        'Salão amplo com máquinas Lion e LionPRO biomecanicamente alinhadas para treinos seguros e progressivos.',
    },
    {
      numero: '02',
      titulo: 'Cardio Padrão Matrix',
      descricao:
        'Esteiras, elípticos e bikes Matrix com amortecimento real para proteger joelhos e tornozelos no uso intenso.',
    },
    {
      numero: '03',
      titulo: 'Acompanhamento Profissional',
      descricao:
        'Orientação de sala presente para ajustar execução, montar sua rotina e sustentar a constância.',
    },
  ],
  cardioMatrix: {
    titulo: 'Cardio Matrix: amortecimento de verdade.',
    subtitulo:
      'Cardio ruim machuca em seis meses. Nossas esteiras, elípticos e bikes são da linha Matrix, o mesmo padrão encontrado em grandes redes de Brasília, Goiânia e João Pessoa.',
    beneficios: [
      'Amortecimento de verdade na passada',
      'Transição natural, sem tranco no deck',
      'Menor impacto acumulado no joelho',
      'Estabilidade mecânica para uso pesado',
    ],
    equipamentos: [
      {
        id: 'esteiras',
        nome: 'Esteiras Matrix',
        categoria: 'Corrida e Caminhada',
        resumo: 'Deck com absorção progressiva de impacto',
        detalhe:
          'Passada firme e silenciosa mesmo em ritmos altos, evitando sobrecarga articular ao longo das semanas.',
        imagem: '/images/matrix-esteira.webp',
        alt: 'Detalhe de corrida sobre esteira Matrix na MVT Moviment',
        width: 640,
        height: 924,
        thumbImagem: '/images/matrix-esteira-thumb.webp',
        thumbWidth: 320,
        thumbHeight: 462,
      },
      {
        id: 'elipticos',
        nome: 'Elípticos Matrix',
        categoria: 'Cardio Sem Impacto',
        resumo: 'Movimento contínuo e fluido para alta queima',
        detalhe:
          'Ergonomia projetada para trabalhar membros inferiores e superiores com zero impacto no joelho.',
        imagem: '/images/matrix-eliptico.webp',
        alt: 'Linha de elípticos Matrix instalados na MVT Moviment',
        width: 640,
        height: 692,
        thumbImagem: '/images/matrix-eliptico-thumb.webp',
        thumbWidth: 320,
        thumbHeight: 346,
      },
      {
        id: 'bikes',
        nome: 'Bikes Matrix',
        categoria: 'Resistência e Potência',
        resumo: 'Ajuste fino de carga e posição ergonômica',
        detalhe:
          'Resistência magnética uniforme para treinos regenerativos, intervalados ou fortalecimento de pernas.',
        imagem: '/images/matrix-bike.webp',
        alt: 'Aluna sorrindo durante treino cardiovascular em equipamento Matrix na MVT Moviment',
        width: 640,
        height: 916,
        thumbImagem: '/images/matrix-bike-thumb.webp',
        thumbWidth: 320,
        thumbHeight: 458,
      },
    ] as EquipamentoMatrix[],
  },
  ambientes: [
    {
      id: 'salao',
      titulo: 'Salão Principal LionPRO',
      tag: 'Musculação',
      descricao:
        'Estações guiadas, cabos e equipamentos articulados com estofado anatômico e ampla circulação entre aparelhos.',
      imagem: '/images/salao-moviment-768.webp',
      alt: 'Visão panorâmica do salão de musculação da MVT Moviment',
      width: 768,
      height: 576,
      objectPosition: 'center center',
    },
    {
      id: 'inferiores',
      titulo: 'Estações de Força e Inferiores',
      tag: 'Biomecânica',
      descricao:
        'Leg press, máquinas de perna e cargas livres pensados para quem busca hipertrofia, força e segurança articular.',
      imagem: '/images/treino-legpress.webp',
      alt: 'Aluna executando treino de pernas em aparelho Lion na MVT Moviment',
      width: 800,
      height: 385,
      objectPosition: 'center 25%',
    },
    {
      id: 'cardio-fila',
      titulo: 'Zona Cardio Integrada',
      tag: 'Linha Matrix',
      descricao:
        'Bateria de esteiras e elípticos sem fila nos horários de pico, com ventilação e iluminação planejada.',
      imagem: '/images/treino-esteiras.webp',
      alt: 'Alunos correndo lado a lado na bateria de esteiras Matrix da MVT Moviment',
      width: 800,
      height: 378,
      objectPosition: 'center 30%',
    },
    {
      id: 'pesos-livres',
      titulo: 'Área de Pesos Livres',
      tag: 'Halteres e Barras',
      descricao:
        'Variedade completa de anilhas e halteres para treinos livres de membros superiores, core e condicionamento.',
      imagem: '/images/treino-halter.webp',
      alt: 'Aluno treinando rosca com halteres na área de pesos livres da MVT Moviment',
      width: 800,
      height: 374,
      objectPosition: 'center 20%',
    },
    {
      id: 'orientacao',
      titulo: 'Constância Todos os Dias',
      tag: 'Rotina e Hábito',
      descricao:
        'Ambiente focado para você construir o hábito do treino com acompanhamento próximo desde o primeiro dia.',
      imagem: '/images/treino-foco.webp',
      alt: 'Aluno concentrado durante série de musculação na MVT Moviment',
      width: 800,
      height: 374,
      objectPosition: 'center 20%',
    },
  ] as AmbienteItem[],
  planos: [
    {
      id: 'experimental',
      nome: 'Aula Experimental',
      badge: 'Primeira Visita',
      preco: 'Grátis',
      periodo: '1º treino liberado',
      descricao:
        'Conheça a estrutura da MVT, teste os equipamentos Matrix e LionPRO na prática e tire dúvidas com nossa equipe.',
      destaques: [
        'Acesso completo ao salão de musculação',
        'Teste livre na linha cardio Matrix',
        'Orientação inicial na recepção e sala',
        'Sem compromisso de matrícula na hora',
      ],
      destaque: false,
      ctaLabel: 'Agendar aula grátis',
      whatsappMensagem:
        'Olá! Gostaria de agendar minha aula experimental grátis na MVT Moviment.',
    },
    {
      id: 'anual',
      nome: 'Plano Anual',
      badge: 'Melhor Custo',
      preco: 'R$ 89,99',
      periodo: 'por mês (a partir de)',
      descricao:
        'A escolha ideal para transformar o treino em rotina com o menor valor mensal e acesso total em todos os horários.',
      destaques: [
        'Musculação completa em equipamentos LionPRO',
        'Acesso livre a esteiras, elípticos e bikes Matrix',
        'Acompanhamento de professores no salão',
        'Aberto todos os dias, incluindo sábados, domingos e feriados',
      ],
      destaque: true,
      ctaLabel: 'Garantir plano anual',
      whatsappMensagem:
        'Olá! Quero saber mais detalhes e condições para fechar o Plano Anual a partir de R$ 89,99/mês.',
    },
    {
      id: 'flexivel',
      nome: 'Outros Planos e Wellhub',
      badge: 'Flexível e Corporativo',
      preco: 'Sob consulta',
      periodo: 'Mensal, recorrente ou benefício',
      descricao:
        'Prefere mensalidade sem fidelidade longa ou treina via convênio corporativo Wellhub? Consulte as opções vigentes.',
      destaques: [
        'Opções de planos mensais e intermediários na recepção',
        'Aceitamos parceiros Wellhub (antigo Gympass)',
        'Atendimento rápido direto pelo WhatsApp',
        'Suporte para migração ou retorno de matrícula',
      ],
      destaque: false,
      ctaLabel: 'Consultar opções',
      whatsappMensagem:
        'Olá! Gostaria de consultar os valores dos planos mensais/recorrentes e elegibilidade Wellhub na MVT Moviment.',
    },
  ] as PlanoItem[],
  horarios: [
    {
      dias: 'Segunda a Sexta',
      horarios: ['05:00 às 23:00'],
      observacao: '18 horas seguidas para encaixar antes ou depois do trabalho',
    },
    {
      dias: 'Sábados',
      horarios: ['08:00 às 12:00', '16:00 às 20:00'],
      observacao: 'Dois turnos no sábado para treinar com tranquilidade',
    },
    {
      dias: 'Domingos e Feriados',
      horarios: ['09:00 às 13:00'],
      observacao: 'Salão aberto no período da manhã',
    },
  ] as HorarioItem[],
  faq: [
    {
      pergunta: 'Como funciona a aula experimental grátis?',
      resposta:
        'Basta enviar uma mensagem no nosso WhatsApp (61) 98294-8112 informando seu nome e o melhor horário para comparecer. Você faz um treino completo para conhecer os aparelhos Matrix e LionPRO antes de escolher seu plano.',
    },
    {
      pergunta: 'Qual é o endereço exato da MVT Moviment?',
      resposta:
        'Estamos localizados no Lt 10 - Centro, Santo Antônio do Descoberto - GO, CEP 72900-320. Você pode abrir a rota direta pelo botão de localização aqui na página.',
    },
    {
      pergunta: 'A academia abre aos domingos e feriados?',
      resposta:
        'Sim. Funcionamos de segunda a sexta das 5h às 23h, aos sábados das 8h às 12h e das 16h às 20h, e aos domingos e feriados das 9h às 13h.',
    },
    {
      pergunta: 'Vocês aceitam Wellhub (antigo Gympass) e planos mensais?',
      resposta:
        'Sim, somos parceiros Wellhub e também trabalhamos com modalidades além do plano anual de R$ 89,99/mês. Fale conosco no WhatsApp para confirmar seu plano elegível ou os valores mensais atualizados.',
    },
  ] as FaqItem[],
};
