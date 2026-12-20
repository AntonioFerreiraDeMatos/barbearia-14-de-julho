/**
 * SERVIÇOS E PREÇOS
 * --------------------------------------------------------------------------
 *  Fonte: tabela de serviços afixada na barbearia (atualizada em 21/11/2026).
 *
 *  Cada card (Service) agrupa um ou mais itens (ServiceItem) com preço próprio:
 *    price: 30                       → mostra "R$ 30,00"
 *    price: 30, fromPrice: true      → mostra "a partir de R$ 30,00"
 *    price: null, priceNote: '...'   → mostra o texto (ex.: "A combinar")
 *    price: null (sem priceNote)     → mostra "Consulte"
 *
 *  Para mudar um preço, basta trocar o número abaixo.
 */

export type ServiceIcon = 'scissors' | 'fade' | 'beard' | 'spa' | 'baby' | 'brush' | 'package' | 'sparkles' | 'palette'

export interface ServiceItem {
  name: string
  /** Complemento em letra menor, ex.: "máquina e tesoura" */
  detail?: string
  price: number | null
  fromPrice?: boolean
  /** Texto exibido quando price é null (padrão: "Consulte") */
  priceNote?: string
}

export interface Service {
  id: string
  icon: ServiceIcon
  title: string
  description: string
  items: ServiceItem[]
  /** Destaca o card com borda animada */
  featured?: boolean
}

export const services: Service[] = [
  {
    id: 'corte',
    icon: 'scissors',
    title: 'Corte de cabelo',
    description: 'Na máquina ou só na tesoura: degradê, navalhado, social ou disfarçado, pensado para o seu rosto.',
    items: [
      { name: 'Corte de cabelo', price: 30 },
      { name: 'Corte só na tesoura', price: 35 },
    ],
    featured: true,
  },
  {
    id: 'infantil',
    icon: 'baby',
    title: 'Corte infantil',
    description: 'Paciência, carinho e cadeirinha especial. Tem até certificado do 1º corte.',
    items: [
      { name: 'Corte infantil', detail: 'máquina e tesoura', price: 30 },
      { name: 'Corte infantil', detail: 'só tesoura', price: 35 },
    ],
    featured: true,
  },
  {
    id: 'barba',
    icon: 'beard',
    title: 'Barba',
    description: 'Desenho, alinhamento e acabamento caprichado para uma barba de respeito.',
    items: [
      { name: 'Barba', detail: 'toalha quente', price: 30 },
      { name: 'Barba express', detail: 'máquina', price: 15 },
    ],
  },
  {
    id: 'barboterapia',
    icon: 'spa',
    title: 'Barboterapia',
    description: 'Ritual com toalha quente, tratamento e massagem. Relaxe enquanto cuidamos de tudo.',
    items: [{ name: 'Barboterapia', price: 60 }],
  },
  {
    id: 'tratamentos',
    icon: 'sparkles',
    title: 'Hidratação e pele',
    description: 'Cabelo hidratado e pele limpa, renovada e pronta para o dia a dia.',
    items: [
      { name: 'Hidratação', price: 30 },
      { name: 'Limpeza facial', price: 35 },
    ],
  },
  {
    id: 'acabamentos',
    icon: 'brush',
    title: 'Acabamentos',
    description: 'Sobrancelha e pezinho na régua para deixar o visual impecável entre um corte e outro.',
    items: [
      { name: 'Sobrancelha na navalha', price: 10 },
      { name: 'Acabamento', detail: 'pezinho', price: 10 },
    ],
  },
  {
    id: 'luzes',
    icon: 'palette',
    title: 'Luzes',
    description: 'Mechas e luzes no seu estilo. O valor depende do cabelo e do resultado desejado.',
    items: [{ name: 'Luzes', price: null, priceNote: 'A combinar' }],
  },
  // Produtos ficam só na seção própria (fotos reais + dúvidas no WhatsApp), não aqui
]

/** Formata em reais no padrão da tabela: "R$ 30,00". */
export const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value)

/** Nome completo do item, ex.: "Corte infantil (só tesoura)". */
export const itemLabel = (item: ServiceItem) => (item.detail ? `${item.name} (${item.detail})` : item.name)

/** Menor e maior preço fixo da tabela (usado no SEO como faixa de preço). */
export function priceRange(list: Service[] = services) {
  const prices = list.flatMap((s) => s.items.map((i) => i.price)).filter((p): p is number => p !== null)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}
