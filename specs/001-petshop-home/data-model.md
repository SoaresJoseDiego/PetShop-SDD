# Data Model: Home do Petshop

**Data**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

O conteúdo é estático e tipado. Os tipos ficam em `src/types/content.ts`, e os dados, em
`src/content/`. Todo campo é obrigatório, salvo indicação. Listas são somente leitura.

## Convenções de tipagem

- TypeScript em modo `strict`, com `noUncheckedIndexedAccess`. `any` não é usado.
- `type` para dados e props. Props recebem o nome `<Componente>Props`.
- Opções fechadas usam união de literais, não `enum`.
- Dados usam `satisfies` para validar o formato sem perder os valores literais.
- Preços são guardados em centavos e formatados só na exibição.
- `id` é único na lista, em minúsculas e com hífens.

## Entidades de conteúdo

### Business

Fonte única de identidade e contato, usada em cabeçalho, contato, rodapé, SEO e mensagens.

| Campo | Tipo | Regra |
| --- | --- | --- |
| `name` | texto | Nome público |
| `description` | texto | Uma frase com serviço, público e local |
| `foundedYear` | número | Demonstrativo |
| `address` | rua, número, bairro, cidade, UF, CEP | Não pode ser de terceiros |
| `phone` | `display` e `e164` | Os dois representam o mesmo número |
| `whatsapp` | `display` e `e164` | Número do responsável ou sem uso |
| `email` | texto | Domínio controlado ou reservado para exemplos |
| `openingHours` | lista de dias, abertura e fechamento | Dias ausentes estão fechados |
| `socialLinks` | lista de rede e URL | Perfis controlados pelo projeto; sem perfil, a rede não é listada |
| `rating` | nota e quantidade | Demonstrativo e sempre identificado |

### Service

| Campo | Tipo | Regra |
| --- | --- | --- |
| `id` | texto | Usado no pedido e na mensagem |
| `name`, `description` | texto | Sem promessa de saúde |
| `includes` | lista de textos | Pelo menos 2 |
| `species` | lista de `dog` ou `cat` | Pelo menos 1 |
| `startingPriceInCents` | número | Maior que zero |
| `durationInMinutes` | mínimo e máximo | Mínimo menor ou igual ao máximo |
| `priceFactors` | texto | O que faz o valor variar |

Quantidade: de 4 a 6.

### Product

| Campo | Tipo | Regra |
| --- | --- | --- |
| `id`, `name`, `usage` | texto | Sem marca real |
| `priceInCents` | número | Maior que zero |
| `image` | ImageContent | Obrigatória |

Quantidade: de 4 a 8.

### Differentiator

`id`, `claim` e `proof`. A prova é um fato, nunca outra afirmação. Quantidade: de 3 a 5.

### TeamMember

`id`, `name`, `role`, `qualification` e `image`. Quantidade: pelo menos 2.

### Testimonial

`id`, `authorFirstName`, `petName`, `species`, `serviceId`, `quote` e `rating` de 1 a 5.
Quantidade: de 3 a 6. `serviceId` precisa existir em Service.

### FaqItem

`id`, `question` e `answer`. Quantidade: de 6 a 10, cobrindo os temas de CR-008.

### ImageContent

| Campo | Tipo | Regra |
| --- | --- | --- |
| `picture` | fontes e dimensões geradas no build | Nunca um endereço externo |
| `alt` | texto | Vazio somente em imagem decorativa |

A origem e a licença de cada foto são registradas em `src/assets/images/CREDITS.md`.

### HomeContent

Reúne `business`, `hero`, `services`, `differentiators`, `about`, `testimonials`, `products` e `faq`.
É a única entrada de dados de `HomePage` e o ponto de troca por um CMS.

- `hero`: `title`, `description`, `image`.
- `about`: `title`, `paragraphs`, `team`, `image`.

## Pedido de agendamento

Existe somente na memória da página. Não é gravado, registrado em log nem enviado a servidor.

| Campo | Entrada | Validação | Mensagem de erro |
| --- | --- | --- | --- |
| `tutorName` | Texto | De 2 a 60 caracteres, sem espaços nas pontas | Informe seu nome. |
| `pet` | Seleção | `cat`, `dog-small`, `dog-medium` ou `dog-large` | Escolha o animal e o porte. |
| `serviceId` | Seleção | Precisa existir em Service | Escolha um serviço. |
| `date` | Data | Hoje ou depois, exceto domingo | Escolha uma data a partir de hoje. / Não abrimos aos domingos. |
| `period` | Seleção | `morning` ou `afternoon` | Escolha manhã ou tarde. |

- "Hoje" é calculado no fuso `America/Sao_Paulo`.
- Os dias fechados vêm de `openingHours`, sem repetir a regra do domingo no código.
- O serviço precisa atender à espécie escolhida. Se não atender, o erro aparece em `serviceId`: "Este
  serviço não atende o animal escolhido."

### Estados

```text
editando ── dados inválidos ──► editando, com erros e foco no primeiro
editando ── dados válidos ────► WhatsApp aberto
WhatsApp aberto ── "Alterar pedido" ──► editando, com os dados mantidos
```

No estado "WhatsApp aberto", o formulário dá lugar ao aviso de que falta enviar a mensagem e a um link
para abri-la de novo. Isso evita conversas duplicadas e cobre o caso de bloqueio de pop-up.
