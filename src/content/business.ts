import type { Business } from '@/types/content'

export const business = {
  name: 'Vila Focinho',
  description:
    'Petshop de bairro com banho, tosa e cuidados de higiene para cães e gatos no Água Verde, em Curitiba.',
  foundedYear: 2016,
  address: {
    street: 'Rua das Patas Demonstrativas',
    number: '100',
    district: 'Água Verde',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '80000-000',
  },
  phone: { display: '(41) 0000-0000', e164: '+554100000000' },
  whatsapp: { display: '(41) 00000-0000', e164: '+5541000000000' },
  email: 'contato@vilafocinho.example',
  openingHours: [
    {
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
      opens: '08:00',
      closes: '19:00',
    },
    { days: ['saturday'], opens: '08:00', closes: '17:00' },
  ],
  socialLinks: [],
  rating: { average: 4.9, count: 212 },
} satisfies Business
