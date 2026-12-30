import heroPicture from '@/assets/images/hero.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import type { HeroContent } from '@/types/content'

export const hero = {
  title: 'Banho e tosa para cães e gatos no Água Verde',
  description:
    'Um animal por vez, com hora marcada e preço combinado antes de começar. Estamos em Curitiba desde 2016.',
  image: {
    picture: heroPicture,
    alt: 'Profissional seca o pelo de um cão pequeno sobre a mesa de tosa, ao lado de uma janela ampla.',
  },
} satisfies HeroContent
