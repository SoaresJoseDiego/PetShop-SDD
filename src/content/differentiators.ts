import type { Differentiator } from '@/types/content'

export const differentiators = [
  {
    id: 'vidro',
    claim: 'Você pode assistir a tudo',
    proof:
      'A área de banho e tosa tem parede de vidro voltada para a recepção. Fique do começo ao fim, se quiser.',
  },
  {
    id: 'um-por-vez',
    claim: 'Ninguém espera em gaiola',
    proof:
      'Cada profissional atende um animal por vez, com hora marcada. Avisamos no WhatsApp 15 minutos antes de terminar.',
  },
  {
    id: 'preco',
    claim: 'O preço não muda no caixa',
    proof:
      'Avaliamos porte e pelagem na chegada e mandamos o valor por escrito no WhatsApp. Só começamos depois do seu ok.',
  },
  {
    id: 'pausa',
    claim: 'Paramos se o animal não estiver bem',
    proof:
      'Com tremor, ofego ou tentativa de fuga, fazemos uma pausa de 15 minutos. Se não acalmar, ligamos para você e cobramos só o que foi feito.',
  },
] satisfies readonly Differentiator[]
