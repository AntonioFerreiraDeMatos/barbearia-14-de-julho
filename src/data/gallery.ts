/**
 * GALERIAS E FOTOS
 * --------------------------------------------------------------------------
 *  As fotos são DESCOBERTAS AUTOMATICAMENTE: basta soltar o arquivo na pasta
 *  certa dentro de public/images/ e rodar `npm run dev` (ou `npm run images`).
 *  Veja public/images/README.md para nomes e tamanhos.
 *
 *  Aqui você só ajusta textos alternativos (alt) e legendas, se quiser.
 *  Sem legenda definida, o site gera uma a partir do nome do arquivo
 *  (ex.: "parede-amarela.jpg" → "Parede amarela").
 */

/** Categorias da galeria de cortes. O prefixo do arquivo define a categoria: degrade-01.jpg → degrade */
export const cutCategories = [
  { id: 'degrade', label: 'Degradê navalhado' },
  { id: 'social', label: 'Social' },
  { id: 'barba', label: 'Barba' },
  { id: 'infantil', label: 'Infantil' },
  { id: 'navalhado', label: 'Afro Freestyle' },
  { id: 'pigmentacao', label: 'Pigmentação' },
] as const

/** Filtros que sempre aparecem (os demais só aparecem quando houver fotos daquela categoria) */
export const fixedFilters = ['degrade', 'social', 'barba', 'infantil']

/** Alt e legenda personalizados por foto. Chave = "pasta/nome-do-arquivo-sem-extensao" */
export const captions: Record<string, { alt?: string; caption?: string }> = {
  // ----- Fotos do Instagram @barbearia.14dejulho (21/11/2026) -----
  'estrutura/salao': {
    caption: 'Barbearia',
    alt: 'Salão da Barbearia 14 de Julho com paredes amarelas, cadeiras de barbeiro e a parede xadrez',
  },
  // ----- Reforma do salão (20/12/2026) -----
  'estrutura/reforma-salao-02': {
    caption: 'Atendimento Adulto e Infantil',
    alt: 'Salão reformado da Barbearia 14 de Julho com paredes amarelas, piso claro e cadeiras de barbeiro',
  },
  'estrutura/reforma-salao-03': {
    caption: 'Jogo de Xadrez e Damas',
    alt: 'Área de espera da barbearia com poltronas amarelas, mesa de xadrez e painel de aquário',
  },
  'estrutura/reforma-salao-04': {
    caption: 'Área de Espera e Jogos',
    alt: 'Entrada da barbearia com poltronas amarelas, plantas e o letreiro 14 de Julho na parede',
  },
  // ----- Produtos Fox Men (20/12/2026) -----
  'produtos/fox-oleo-01': { caption: 'Óleo para barba', alt: 'Quatro frascos de óleo para barba Fox Men sobre madeira' },
  'produtos/fox-pasta-01': { caption: 'Pomada modeladora', alt: 'Potes de pomada modeladora Fox Men empilhados' },
  'produtos/fox-pasta-premium-01': { caption: 'Pomada Premium', alt: 'Potes da pomada Premium Fox Men em tons de azul' },
  'produtos/fox-pasta-coffee-01': { caption: 'Pomada Coffee', alt: 'Potes da pomada Coffee Fox Men empilhados' },
  'produtos/fox-pasta-black-01': { caption: 'Pomada Black', alt: 'Potes da pomada Black Fox Men empilhados' },
  'produtos/fox-pasta-laranja-01': { caption: 'Pomada laranja', alt: 'Potes de pomada Fox Men em tom laranja' },
  'produtos/fox-balm-barba-01': { caption: 'Balm para barba', alt: 'Três frascos de balm para barba Fox Men' },
  'produtos/fox-shampoo-01': { caption: 'Shampoo anticaspa', alt: 'Três frascos de shampoo anticaspa Fox Men' },
  'cortes/degrade-01': { caption: 'Degradê', alt: 'Degradê baixo com topo texturizado em cliente de óculos' },
  'cortes/degrade-02': { alt: 'Degradê alto com acabamento na nuca, visto de trás' },
  'cortes/degrade-03': { alt: 'Degradê na lateral com barba alinhada' },
  'cortes/barba-01': { alt: 'Barba cheia desenhada e corte com degradê na lateral' },
  'infantil/infantil-03': { caption: 'Corte infantil', alt: 'Criança de cabelo cacheado com capa infantil colorida' },
  'infantil/infantil-03b': {
    caption: 'Meu 1º corte',
    alt: 'George Silva com um bebê no colo segurando o certificado “Meu 1º corte” da Barbearia 14 de Julho',
  },
  'infantil/infantil-04': { caption: 'Corte infantil', alt: 'Menino com corte degradê e penteado lateral' },
  'infantil/infantil-05': { caption: 'Corte infantil', alt: 'Menino com capa da barbearia após o corte' },
  'eventos/barber-day-academy-01': {
    caption: 'Barber Day Academy',
    alt: 'Placa do evento Barber Day Academy',
  },
  'eventos/turma-01': {
    caption: 'Turma certificada',
    alt: 'Turma de barbeiros segurando os certificados do curso',
  },
  'eventos/certificado-01': { caption: 'Certificação', alt: 'Barbeiro recebendo certificado de curso' },
  'eventos/certificado-02': { caption: 'Curso concluído', alt: 'Turma de barbeiros reunida com certificado de curso' },
  'eventos/certificado-03': {
    caption: 'Barber Day Academy',
    alt: 'George Silva, de dólmã amarela, segurando o certificado do Barber Day Academy ao lado de outro participante',
  },
  'eventos/certificado-04': {
    caption: 'Certificado de participação',
    alt: 'George Silva recebendo certificado de participação em curso',
  },
  'eventos/certificado-05': {
    caption: 'Imersão',
    alt: 'George Silva com credencial em evento de imersão, ao lado de uma palestrante',
  },
  'eventos/evento-01': { caption: 'Encontro de barbeiros', alt: 'Grupo de barbeiros reunidos em evento' },
  'eventos/evento-02': { caption: 'Barber Day', alt: 'Barbeiros reunidos em estúdio durante evento' },
  'eventos/evento-03': {
    caption: 'Troca de experiência',
    alt: 'George Silva, de dólmã amarela da 14 de Julho, entre dois barbeiros no Barber Day Academy',
  },
  'eventos/evento-04': {
    caption: 'Barber Day Academy',
    alt: 'George Silva com credencial do Barber Day Academy ao lado de um barbeiro convidado',
  },
  'eventos/evento-05': {
    caption: 'Atualização constante',
    alt: 'George Silva com a dólmã da Barbearia 14 de Julho em evento de barbearia',
  },
  'cortes/social-02': { caption: 'Social', alt: 'Degradê alto com topo texturizado e barba baixa, na parede amarela da barbearia' },
  'cortes/navalhado-01': { alt: 'Cabelo cacheado com degradê na nuca e risco em forma de raio feito na navalha' },
  'infantil/infantil-06': {
    caption: 'Corte no carrinho',
    alt: 'George cortando o cabelo de um menino sentado na cadeira em formato de carrinho, com dinossauros no capô',
  },
  'infantil/infantil-07': {
    caption: 'Pronto pra rodar',
    alt: 'Bebê de camisa amarela no carrinho após o corte, com cabelo penteado para trás',
  },
  'cortes/social-03': { alt: 'Cliente com corte social curto e cavanhaque, sentado na cadeira da barbearia' },
  'infantil/infantil-08': { alt: 'Criança de chupeta e capa vermelha, com o cabelo penteado para trás' },
  'cortes/barba-02': { alt: 'Cliente de óculos, de perfil, com barba cheia alinhada e degradê na lateral' },
  'cortes/barba-03': { alt: 'Cliente de perfil com a cabeça raspada e a barba desenhada' },
  'infantil/infantil-09': { alt: 'Menino com camisa do Brasil, de perfil, com corte e penteado lateral' },
  'infantil/infantil-10': { alt: 'Menino sorrindo de capa vermelha, com o cabelo penteado para o lado' },
  'infantil/infantil-11': { alt: 'George penteando o cabelo de uma criança sentada na cadeirinha de carrinho' },
  'cortes/degrade-06': { alt: 'Cliente de camisa vermelha com degradê na lateral, em frente à parede verde' },
  'infantil/infantil-12': { alt: 'Menino sorrindo na cadeirinha de carrinho depois do corte' },
  'cortes/social-04': { alt: 'George Silva ao lado de um cliente em frente à logo da barbearia' },
  'antes-depois/antes-01': { alt: 'Bebê de cabelo comprido e ondulado antes do corte, no carrinho da barbearia' },
  'antes-depois/depois-01': { alt: 'O mesmo bebê depois do corte, com laterais baixas e cabelo penteado para trás' },
  'estrutura/parede-amarela': {
    caption: 'A parede amarela',
    alt: 'Parede amarela da Barbearia 14 de Julho com espelhos e cadeiras de barbeiro',
  },
  'estrutura/tijolos': {
    caption: 'Atendimento adulto e infantil',
    alt: 'Barbeiro e cliente em frente à parede de tijolos aparentes da barbearia',
  },
  'estrutura/tambores': {
    caption: 'Tambores amarelos',
    alt: 'Banquinhos em formato de tambor amarelo na área de espera',
  },
  'estrutura/parede-xadrez': {
    caption: 'Parede xadrez 14 de Julho',
    alt: 'Parede em padrão xadrez preto e branco com os selos da Barbearia 14 de Julho',
  },
  'estrutura/cadeiras': {
    caption: 'Cadeiras de barbeiro',
    alt: 'Cadeiras de barbeiro clássicas posicionadas em frente aos espelhos',
  },
  'estrutura/espelhos': {
    caption: 'Espelhos amplos',
    alt: 'Espelhos grandes iluminados nas bancadas de atendimento',
  },
  'estrutura/fachada': {
    caption: 'Nossa fachada',
    alt: 'Fachada da Barbearia 14 de Julho na Rua Galiente, Parque Potira, Caucaia',
  },
  'equipe/george': {
    alt: 'George Silva, fundador da Barbearia 14 de Julho, de dólmã preta em frente à logo da barbearia na parede amarela',
  },
}

/**
 * Nomes "esperados" exibidos como placeholder enquanto a pasta estiver vazia.
 * Assim que existir pelo menos 1 foto real na pasta, os placeholders somem.
 */
export const placeholders: Record<string, string[]> = {
  cortes: [
    'cortes/degrade-01',
    'cortes/social-01',
    'cortes/barba-01',
    'cortes/degrade-02',
    'infantil/infantil-01',
    'cortes/navalhado-01',
    'cortes/barba-02',
    'cortes/social-02',
  ],
  estrutura: [
    'estrutura/parede-amarela',
    'estrutura/parede-xadrez',
    'estrutura/tambores',
    'estrutura/tijolos',
    'estrutura/cadeiras',
    'estrutura/espelhos',
    'estrutura/fachada',
  ],
  infantil: ['infantil/infantil-01', 'infantil/infantil-02', 'infantil/primeiro-corte-01'],
  eventos: ['eventos/barber-day-academy-01', 'eventos/certificado-01', 'eventos/equipe-01', 'eventos/evento-01'],
  produtos: ['produtos/produtos-01', 'produtos/produtos-02'],
}

/** Pares antes/depois (pasta public/images/antes-depois/). */
export const beforeAfter = [
  { before: 'antes-depois/antes-01', after: 'antes-depois/depois-01', caption: 'Corte infantil: do cabelo comprido ao penteado' },
]

/**
 * Grade "Instagram": até 9 fotos locais (sem API, sem scraping).
 * Se deixar vazio, o site escolhe automaticamente fotos das outras pastas.
 */
export const instagramGrid: string[] = [
  'cortes/social-02',
  'infantil/infantil-06',
  'estrutura/salao',
  'cortes/navalhado-01',
  'infantil/infantil-03b',
  'cortes/barba-01',
  'cortes/degrade-01',
  'eventos/evento-04',
  'eventos/turma-01',
]
