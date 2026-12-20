/**
 * DEPOIMENTOS (avaliações do Google)
 * --------------------------------------------------------------------------
 *  Fonte: avaliações públicas do perfil @barbearia.14dejulho no Google
 *  (copiadas em 21/11/2026, todas 5 estrelas).
 *
 *  Regras (LGPD):
 *   - Use apenas textos REAIS das avaliações do Google (só ajuste pontuação).
 *   - Só o PRIMEIRO NOME do cliente.
 *   - `approved: false` → aparece apenas em `npm run dev`, nunca no site publicado.
 *     Use para esconder uma avaliação sem apagá-la (ex.: se o cliente pedir).
 *
 *  Não usamos a data ("há 3 anos"): ela fica desatualizada no site.
 *  tag 'infantil' → o depoimento também aparece na seção Corte Infantil.
 *  A ordem abaixo é a ordem do carrossel.
 */

export interface Testimonial {
  name: string
  text: string
  rating: 1 | 2 | 3 | 4 | 5
  /** Ex.: 'há 2 meses' (opcional) */
  when?: string
  tag?: 'infantil'
  approved: boolean
}

export const testimonials: Testimonial[] = [
  {
    name: 'Natasha',
    text: 'Atendimento incrível! Tem um dom especial com crianças. Meu filho, que tinha muito medo, ficou super à vontade graças à paciência e ao carinho. Super recomendo para todos os pais!',
    rating: 5,
    tag: 'infantil',
    approved: true,
  },
  {
    name: 'Germano',
    text: 'Muito bom o atendimento. Local agradável e abençoado. Pode cortar, eu recomendo e aprovo!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Victor',
    text: 'Lugar muito bom, com excelentes profissionais, bom atendimento e um ambiente acolhedor.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Fernando',
    text: 'Muito profissional e eficiente no trabalho que executa, além de ser uma pessoa muito simpática e educada.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Hugo',
    text: 'Show, melhor barbearia da região!!!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Rael',
    text: 'Serviço de qualidade, atendimento excepcional!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Anderson',
    text: 'Atendimento perfeito, os rapazes são gente fina. Super indicado!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Jadson',
    text: 'Ambiente muito agradável e barbeiro muito bom.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Edson',
    text: 'Ótimo lugar, melhor cabeleireiro da cidade.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Cristovão',
    text: 'Ótimo local, super profissionais, super simpáticos também.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Pedro',
    text: 'Ótimos profissionais e excelente corte!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Oseas',
    text: 'Um bom profissional, preço acessível.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Gleidson',
    text: 'Excelente o ambiente. Muito bom mesmo. Recomendo pra todos.',
    rating: 5,
    approved: true,
  },
  {
    name: 'Gilberto',
    text: 'Excelente atendimento de toda a equipe!',
    rating: 5,
    approved: true,
  },
  {
    name: 'Romildo',
    text: 'Show, aprovado. Sempre volto!',
    rating: 5,
    approved: true,
  },
  {
    name: 'José',
    text: 'Atendimento muito bom, trabalha muito bem!',
    rating: 5,
    approved: true,
  },
]
