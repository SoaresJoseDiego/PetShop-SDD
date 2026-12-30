import type { Testimonial } from '@/types/content'

export const testimonials = [
  {
    id: 'patricia-bento',
    authorFirstName: 'Patrícia',
    petName: 'Bento',
    species: 'dog',
    serviceId: 'tosa-completa',
    quote:
      'O Bento chegou cheio de nós atrás das orelhas. A Marina me mostrou onde dava para desembaraçar e onde teria que cortar, e mandou o valor antes de começar.',
    rating: 5,
  },
  {
    id: 'andre-nina',
    authorFirstName: 'André',
    petName: 'Nina',
    species: 'cat',
    serviceId: 'banho-gatos',
    quote:
      'Na primeira vez a Nina não aceitou o secador. O Rafael parou, me ligou e terminou com toalha. Na segunda visita ela já ficou até o fim.',
    rating: 5,
  },
  {
    id: 'helena-tobias',
    authorFirstName: 'Helena',
    petName: 'Tobias',
    species: 'dog',
    serviceId: 'banho',
    quote:
      'Marquei o banho no intervalo do almoço. Recebi a mensagem 15 minutos antes de ficar pronto. Só tiro uma estrela porque é difícil estacionar na rua.',
    rating: 4,
  },
] satisfies readonly Testimonial[]
