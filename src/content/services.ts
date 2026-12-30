import type { Service } from '@/types/content'

export const services = [
  {
    id: 'banho',
    name: 'Banho',
    description:
      'Para cães que precisam de limpeza regular. Shampoo escolhido pelo tipo de pele e pelo, e secagem até o subpelo.',
    includes: [
      'Escovação antes e depois',
      'Dois shampoos e condicionador',
      'Secagem completa',
      'Limpeza externa dos ouvidos',
    ],
    species: ['dog'],
    startingPriceInCents: 6500,
    durationInMinutes: { min: 60, max: 90 },
    priceFactors: 'Varia com o porte, o tamanho do pelo e a presença de nós.',
  },
  {
    id: 'tosa-higienica',
    name: 'Tosa higiênica',
    description:
      'Para manter patas, barriga e região íntima limpas entre uma tosa completa e outra. Pode ser feita sem banho.',
    includes: ['Patas e almofadinhas', 'Barriga e região íntima', 'Contorno dos olhos'],
    species: ['dog', 'cat'],
    startingPriceInCents: 5500,
    durationInMinutes: { min: 30, max: 45 },
    priceFactors: 'Varia com o porte e com a tolerância do animal à máquina.',
  },
  {
    id: 'tosa-completa',
    name: 'Tosa completa',
    description:
      'Para cães de pelo longo ou encaracolado. Combinamos o comprimento com você, olhando fotos, antes do primeiro corte.',
    includes: [
      'Banho e secagem',
      'Corte na máquina ou na tesoura',
      'Tosa higiênica',
      'Corte de unhas',
    ],
    species: ['dog'],
    startingPriceInCents: 12000,
    durationInMinutes: { min: 90, max: 150 },
    priceFactors: 'Varia com o porte, o tipo de corte e a presença de nós.',
  },
  {
    id: 'banho-gatos',
    name: 'Banho para gatos',
    description:
      'Em sala fechada, sem cães por perto. Usamos água morna em baixa pressão e secador de baixo ruído.',
    includes: [
      'Escovação para soltar pelos',
      'Banho com shampoo sem perfume',
      'Secagem por etapas',
      'Corte de unhas',
    ],
    species: ['cat'],
    startingPriceInCents: 9500,
    durationInMinutes: { min: 60, max: 90 },
    priceFactors: 'Varia com o tamanho do pelo e o tempo de adaptação do gato.',
  },
  {
    id: 'unhas-ouvidos',
    name: 'Unhas e ouvidos',
    description:
      'Para cães e gatos que só precisam da manutenção. Se notarmos algo diferente, avisamos para você levar ao veterinário.',
    includes: ['Corte e lixamento das unhas', 'Limpeza externa dos ouvidos'],
    species: ['dog', 'cat'],
    startingPriceInCents: 3500,
    durationInMinutes: { min: 15, max: 25 },
    priceFactors: 'Varia com o porte e o comprimento das unhas.',
  },
] satisfies readonly Service[]
