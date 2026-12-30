import cushionPicture from '@/assets/images/product-almofada.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import toyPicture from '@/assets/images/product-brinquedo-borracha.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import collarPicture from '@/assets/images/product-coleira-couro.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import combPicture from '@/assets/images/product-pente-metal.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture'
import type { Product } from '@/types/content'

export const products = [
  {
    id: 'coleira-couro',
    name: 'Coleira de couro costurada',
    usage: 'Para cães de porte médio e grande. Medimos o pescoço na loja para acertar o furo.',
    priceInCents: 8900,
    image: {
      picture: collarPicture,
      alt: 'Coleira de couro marrom com costura clara, fivela e argola de metal.',
    },
  },
  {
    id: 'pente-metal',
    name: 'Pente de metal de dois espaçamentos',
    usage: 'Para achar nós em pelo longo entre uma tosa e outra. Mostramos como usar.',
    priceInCents: 4200,
    image: {
      picture: combPicture,
      alt: 'Pente de metal com dentes largos em uma metade e estreitos na outra.',
    },
  },
  {
    id: 'brinquedo-borracha',
    name: 'Brinquedo de borracha macia',
    usage: 'Para cães pequenos e filhotes que gostam de carregar e apertar. Lave com água e sabão.',
    priceInCents: 3400,
    image: {
      picture: toyPicture,
      alt: 'Filhote preto e branco morde um brinquedo de borracha rosa sobre uma manta.',
    },
  },
  {
    id: 'almofada',
    name: 'Almofada redonda para dormir',
    usage: 'Para gatos e cães de até 10 kg. A capa sai e vai à máquina.',
    priceInCents: 15900,
    image: {
      picture: cushionPicture,
      alt: 'Gato preto deitado em uma almofada redonda cor de vinho, com um filhote de cão ao lado.',
    },
  },
] satisfies readonly Product[]
