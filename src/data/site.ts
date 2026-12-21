/**
 * ============================================================================
 *  DADOS DO NEGÓCIO — BARBEARIA 14 DE JULHO
 * ============================================================================
 *  Este é o ÚNICO arquivo que você precisa editar para mudar telefone,
 *  horários, links, textos e números do site. Os componentes leem tudo daqui.
 *
 *  Itens marcados com  [CONFIRMAR]  ainda dependem de confirmação do George.
 *  Regra do projeto: dado não confirmado NÃO aparece no site publicado
 *  (em `npm run dev` ele aparece com um selo amarelo "CONFIRMAR" para você ver).
 *
 *  Este arquivo também é lido no build (SEO, JSON-LD, sitemap), então
 *  mantenha só dados puros aqui — nada de imports de React ou imagens.
 * ============================================================================
 */

export type Period = readonly [open: string, close: string]

export interface DayHours {
  /** 0 = domingo, 1 = segunda ... 6 = sábado */
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6
  label: string
  short: string
  /**
   * Lista de períodos no formato 24h.
   *  - []   → fechado
   *  - null → horário ainda não confirmado (o site mostra "Consulte pelo WhatsApp")
   */
  periods: Period[] | null
}

export const site = {
  name: 'Barbearia 14 de Julho',
  shortName: '14 de Julho',
  slogan: 'Experiência, cuidando do seu estilo e autoestima',
  /** Frase que o George usa nas redes */
  tagline: 'Vem viver essa experiência!',

  owner: {
    name: 'George Silva',
    role: 'Fundador e barbeiro',
    instagram: 'https://www.instagram.com/georgesilva1407/',
    instagramHandle: '@georgesilva1407',
  },

  contact: {
    whatsappNumber: '5585986069141', // só dígitos, com 55 + DDD
    whatsappDisplay: '(85) 98606-9141',
    phoneE164: '+5585986069141',
    whatsappDefaultMessage: 'Olá! Vim pelo site e gostaria de tirar uma dúvida.',
    whatsappKidsMessage: 'Olá! Vim pelo site e gostaria de agendar um corte infantil.',
    bookingUrl: 'https://agendin.com.br/barbearia14dejulho',
  },

  social: {
    instagram: 'https://www.instagram.com/barbearia.14dejulho/',
    instagramHandle: '@barbearia.14dejulho',
    followers: 2175,
    posts: 76,
  },

  address: {
    street: 'Rua Galiente, 1020',
    neighborhood: 'Parque Potira',
    city: 'Caucaia',
    state: 'CE',
    postalCode: '61650-190',
    country: 'BR',
    plusCode: '69QG+8H Parque Potira, Caucaia - CE',
    full: 'Rua Galiente, nº 1020 — Parque Potira, Caucaia - CE, 61650-190',
    geo: { lat: -3.761659, lng: -38.6235593 },
  },

  maps: {
    /**
     * No Google o perfil se chama "@barbearia.14dejulho". Existe OUTRA empresa chamada
     * "Barbearia 14" na mesma busca — por isso os links usam o nome exato + endereço.
     * [CONFIRMAR] se tiver o link exato do perfil (botão "Compartilhar" no Maps), cole aqui.
     */
    placeUrl:
      'https://www.google.com/maps/search/?api=1&query=%40barbearia.14dejulho%2C%20Rua%20Galiente%201020%2C%20Parque%20Potira%2C%20Caucaia%20-%20CE',
    /** Rota até a barbearia (abre o app do Maps no celular) */
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-3.761659%2C-38.6235593',
    /** Mapa incorporado (iframe) — não precisa de chave de API */
    embedUrl: 'https://maps.google.com/maps?q=-3.761659,-38.6235593&z=17&hl=pt-BR&output=embed',
    /** Ver as avaliações no Google (perfil da empresa) */
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=%40barbearia.14dejulho%2C%20Rua%20Galiente%201020%2C%20Parque%20Potira%2C%20Caucaia%20-%20CE',
    /**
     * Botão "Avaliar no Google". Hoje abre o perfil, onde o cliente toca em "Escrever avaliação".
     * [CONFIRMAR] MELHOR: no Perfil da Empresa no Google, toque em "Pedir avaliações" e cole
     * aqui o link curto (ex.: https://g.page/r/XXXXXXXX/review) — ele já abre a tela de estrelas.
     */
    writeReviewUrl:
      'https://www.google.com/maps/search/?api=1&query=%40barbearia.14dejulho%2C%20Rua%20Galiente%201020%2C%20Parque%20Potira%2C%20Caucaia%20-%20CE',
  },

  rating: {
    value: 5.0,
    count: 37,
    source: 'Google',
  },

  /** Fuso de Caucaia/CE (sem horário de verão) — usado no "Aberto agora" */
  timezone: 'America/Fortaleza',

  hours: [
    { day: 1, label: 'Segunda-feira', short: 'Seg', periods: [['14:00', '19:00']] },
    {
      day: 2,
      label: 'Terça-feira',
      short: 'Ter',
      periods: [
        ['09:00', '11:40'],
        ['14:00', '19:00'],
      ],
    },
    {
      day: 3,
      label: 'Quarta-feira',
      short: 'Qua',
      periods: [
        ['09:00', '11:40'],
        ['14:00', '19:00'],
      ],
    },
    {
      day: 4,
      label: 'Quinta-feira',
      short: 'Qui',
      periods: [
        ['09:00', '11:40'],
        ['14:00', '19:00'],
      ],
    },
    {
      day: 5,
      label: 'Sexta-feira',
      short: 'Sex',
      periods: [
        ['09:00', '11:40'],
        ['14:00', '19:00'],
      ],
    },
    {
      day: 6,
      label: 'Sábado',
      short: 'Sáb',
      periods: [
        ['09:00', '12:00'],
        ['13:00', '19:00'],
      ],
    },
    // Domingo fora da lista: a barbearia atende de segunda a sábado
  ] satisfies DayHours[] as DayHours[],

  nav: [
    { id: 'inicio', label: 'Início' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'infantil', label: 'Infantil' },
    { id: 'galeria', label: 'Galeria' },
    { id: 'estrutura', label: 'Estrutura' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' },
  ],

  marquee: ['Corte', 'Barba', 'Barboterapia', 'Infantil', 'Degradê navalhado', 'Afro Freestyle', 'Hidratação', 'Luzes'],

  trust: [
    { icon: 'star', title: '5,0 no Google', text: '37 avaliações' },
    { icon: 'users', title: '+2 mil', text: 'seguidores no Instagram' },
    { icon: 'baby', title: 'Corte infantil', text: 'atendimento especializado' },
    { icon: 'accessibility', title: 'Local acessível', text: 'para cadeirantes' },
  ],

  kids: {
    eyebrow: 'Corte infantil',
    /** Foto que abre a seção (chave em public/images/infantil/). Ex.: a cadeirinha de carrinho. */
    featuredPhoto: 'infantil/infantil-06',
    featuredCaption: 'Cadeirinha de carrinho',
    featuredTitle: 'Aqui o corte vira brincadeira',
    featuredText:
      'Cadeirinha em formato de carrinho, brinquedos no capô e muita paciência: a criança se diverte enquanto o George capricha no corte.',
    title: 'O 1º corte do seu filho, com carinho',
    text: 'Criança não é cliente com pressa. Aqui o corte infantil acontece no tempo dela: com conversa, paciência e uma cadeirinha em formato de carrinho que já virou atração. No final, o pequeno ainda leva para casa o certificado “Meu 1º corte”.',
    cares: [
      {
        icon: 'heart',
        title: 'Paciência de verdade',
        text: 'Respeitamos o tempo da criança, sem pressa e sem forçar.',
      },
      { icon: 'shield', title: 'Ambiente seguro', text: 'Espaço limpo, acolhedor e com os pais sempre por perto.' },
      { icon: 'armchair', title: 'Cadeirinha especial', text: 'O carrinho com brinquedos deixa o momento mais divertido.' },
      { icon: 'award', title: 'Certificado “Meu 1º corte”', text: 'Uma lembrança para guardar desse dia especial.' },
    ],
  },

  about: {
    eyebrow: 'Sobre nós',
    title: 'Feita com cuidado, do primeiro ao último detalhe',
    // [CONFIRMAR] história real (ano de abertura, como começou etc.). Edite os parágrafos à vontade.
    paragraphs: [
      'À frente da Barbearia 14 de Julho está George Silva, barbeiro que trata cada atendimento como uma experiência — e não só como um corte.',
      'No Parque Potira, em Caucaia, a barbearia virou ponto de encontro: parede amarela, tijolinho aparente, música boa e um barbeiro que ama o que faz. Do degradê mais preciso ao primeiro corte de uma criança, o padrão é o mesmo: atenção total a você.',
    ],
    values: [
      { icon: 'heart', title: 'Cuidado', text: 'Escutar antes de cortar. Cada cliente tem um estilo e uma história.' },
      { icon: 'target', title: 'Dedicação', text: 'Acabamento caprichado, sem atalhos — do pezinho à barba.' },
      {
        icon: 'graduation',
        title: 'Atualização constante',
        text: 'Cursos e eventos como o Barber Day Academy mantêm a técnica afiada.',
      },
    ],
  },

  talents: {
    eyebrow: 'Sempre aprendendo',
    title: 'Evolução que vem de quem ama o que faz.',
    text: 'George, fundador e barbeiro da Barbearia 14 de Julho, acredita que a excelência exige aprendizado constante. Por isso, investe em cursos, certificações e novas técnicas para oferecer aos clientes um atendimento cada vez mais qualificado.',
    highlights: [
      {
        title: 'Barber Day Academy',
        text: 'Participação em cursos e imersões para aprimorar técnicas e acompanhar tendências.',
      },
      { title: 'Aperfeiçoamento constante', text: 'Atualização profissional em cortes, barba e acabamentos.' },
      {
        title: 'Compromisso com a excelência',
        text: 'Dedicação, conhecimento e evolução para entregar sempre o melhor resultado.',
      },
    ],
  },

  ritual: {
    barboterapia: {
      eyebrow: 'Barboterapia',
      title: 'Um ritual para a sua barba',
      // [CONFIRMAR] etapas reais da barboterapia oferecida
      text: 'Mais do que aparar: é um momento para relaxar enquanto a barba recebe tratamento completo.',
      steps: ['Toalha quente', 'Limpeza e esfoliação', 'Navalha e acabamento', 'Óleos e balm', 'Massagem relaxante'],
    },
    produtos: {
      eyebrow: 'Produtos',
      title: 'Leve o cuidado para casa',
      text: 'Fotos reais dos produtos que temos na barbearia: pomadas, óleos, balms e shampoo para manter o corte e a barba alinhados em casa. Gostou de algum? Compre direto pelo WhatsApp.',
    },
  },

  /** Diferenciais da estrutura. `confirmed: false` = só aparece em `npm run dev`. */
  structureFeatures: [
    { icon: 'accessibility', title: 'Acessível para cadeirantes', confirmed: true },
    { icon: 'baby', title: 'Cadeirinha infantil', confirmed: true },
    { icon: 'calendar', title: 'Agendamento online', confirmed: true },
    { icon: 'chess', title: 'Xadrez para passar o tempo na espera', confirmed: true },
    { icon: 'aircon', title: 'Ambiente climatizado com ar-condicionado', confirmed: true },
    { icon: 'sparkles', title: 'Higiene e biossegurança', confirmed: false }, // [CONFIRMAR]
    { icon: 'tv', title: 'TV no salão', confirmed: false }, // [CONFIRMAR]
    { icon: 'music', title: 'Música e clima descontraído', confirmed: false }, // [CONFIRMAR]
    { icon: 'wifi', title: 'Wi-Fi para clientes', confirmed: false }, // [CONFIRMAR]
    { icon: 'coffee', title: 'Cafezinho', confirmed: false }, // [CONFIRMAR]
    { icon: 'car', title: 'Estacionamento', confirmed: false }, // [CONFIRMAR]
  ],

  seo: {
    /**
     * Endereço final do site (sem barra no fim). [CONFIRMAR] domínio.
     * Pode ser sobrescrito pela variável VITE_SITE_URL no arquivo .env
     */
    siteUrl: 'https://barbearia14dejulho.online',
    title: 'Barbearia em Caucaia-CE | Corte, Degradê e Barba | Barbearia 14 de Julho',
    description:
      'Barbearia no Parque Potira, Caucaia-CE: corte masculino a partir de R$ 30, degradê, barba com toalha quente, barboterapia, sobrancelha e corte infantil. Nota 5,0 no Google. Agende online.',
    keywords:
      'barbearia em caucaia, barbearia caucaia ce, barbearia parque potira, barbearia perto de mim, corte masculino caucaia, degradê caucaia, barba toalha quente, barboterapia caucaia, corte infantil caucaia, sobrancelha na navalha, limpeza facial masculina, hidratação capilar masculina, luzes masculinas, barbearia 14 de julho',
    themeColor: '#0A0A0A',
  },

  /** Crédito opcional no rodapé. Ex.: { label: 'Seu Nome', url: 'https://...' } ou null */
  credits: {
    label: 'Raster Digital',
    url: 'https://www.rasterdigital.com.br',
    display: 'www.rasterdigital.com.br',
  } as {
    label: string
    url: string
    display: string
  } | null,
}

export type Site = typeof site
