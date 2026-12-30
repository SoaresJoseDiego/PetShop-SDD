import aboutPicture from '@/assets/images/about.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import marinaPicture from '@/assets/images/team-marina.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import rafaelPicture from '@/assets/images/team-rafael.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import type { AboutContent } from '@/types/content'

export const about = {
  title: 'Um petshop de bairro, com a vitrine aberta',
  paragraphs: [
    'A Vila Focinho começou em 2016 com uma mesa de tosa e uma vitrine. Marina deixou o vidro sem cortina para que os vizinhos vissem como os cães eram tratados. A vitrine continua assim.',
    'Todo atendimento segue a mesma ordem: conversa com o tutor, avaliação da pele e do pelo, banho ou tosa e um resumo na entrega. O que combinamos fica anotado na ficha do animal, do shampoo usado ao que o deixa nervoso.',
  ],
  image: {
    picture: aboutPicture,
    alt: 'Vitrine iluminada à noite, com três profissionais tosando cães em mesas do lado de dentro.',
  },
  team: [
    {
      id: 'marina',
      name: 'Marina Duarte',
      role: 'Fundadora e tosadora',
      qualification:
        'Formação em tosa na tesoura e 14 anos de mesa. Cuida dos cães de pelo encaracolado e dos cortes completos.',
      image: {
        picture: marinaPicture,
        alt: 'Tosadora de costas, com avental amarelo, apara o pelo de um cão marrom sobre a mesa.',
      },
    },
    {
      id: 'rafael',
      name: 'Rafael Nogueira',
      role: 'Banhista e responsável pelos gatos',
      qualification:
        'Curso de manejo de felinos e de primeiros socorros para animais. Recebe os gatos e os cães medrosos.',
      image: {
        picture: rafaelPicture,
        alt: 'Mão passa uma escova de borracha azul no pelo de um cão branco com manchas pretas.',
      },
    },
  ],
} satisfies AboutContent
