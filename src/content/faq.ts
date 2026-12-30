import type { FaqItem } from '@/types/content'

export const faq = [
  {
    id: 'preco-porte',
    question: 'Quanto muda o preço conforme o porte?',
    answer:
      'O banho parte de R$ 65 para cães pequenos (até 10 kg), R$ 85 para médios (de 10 a 25 kg) e R$ 110 para grandes (acima de 25 kg). Pelo longo e nós aumentam o tempo e o valor. Você recebe o preço final por escrito antes de começarmos.',
  },
  {
    id: 'vacinas',
    question: 'Preciso levar a carteira de vacinação?',
    answer:
      'Sim, na primeira visita. Pedimos a antirrábica e a múltipla em dia: V8 ou V10 para cães, V3, V4 ou V5 para gatos. Uma foto da carteira pelo WhatsApp também serve. Filhotes vêm depois que o veterinário liberar.',
  },
  {
    id: 'medroso',
    question: 'Meu cão tem medo de banho. Vocês atendem?',
    answer:
      'Atendemos. Conte isso ao marcar, para reservarmos um horário mais calmo e um tempo de adaptação. Você pode ficar do outro lado do vidro. Se ele não se acalmar depois da pausa, paramos e cobramos só o que foi feito.',
  },
  {
    id: 'gatos',
    question: 'Os gatos ficam perto dos cães?',
    answer:
      'Não ficam na mesma sala. O banho dos gatos é em sala fechada e com hora marcada. Traga seu gato em caixa de transporte e avise pelo WhatsApp quando chegar, para ele entrar direto.',
  },
  {
    id: 'duracao',
    question: 'Quanto tempo demora?',
    answer:
      'O banho leva de 60 a 90 minutos, e a tosa completa, de 90 a 150. Mandamos mensagem 15 minutos antes de terminar. Depois de pronto, seu animal espera por você até 1 hora sem custo, com a equipe, em um cercado da recepção.',
  },
  {
    id: 'cancelamento',
    question: 'E se eu me atrasar ou precisar cancelar?',
    answer:
      'Esperamos até 15 minutos. Depois disso, pode ser preciso remarcar. Para cancelar ou trocar o horário sem custo, avise até 4 horas antes pelo WhatsApp.',
  },
  {
    id: 'pagamento',
    question: 'Quais são as formas de pagamento?',
    answer:
      'Pix, débito, crédito ou dinheiro, pagos na loja quando você busca o animal. Não pedimos sinal nem pagamento pelo site.',
  },
] satisfies readonly FaqItem[]
