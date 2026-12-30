# Contrato: Mensagens do WhatsApp

Todo acesso ao WhatsApp usa a mesma função e o mesmo formato:

```text
https://wa.me/<número>?text=<mensagem codificada>
```

- `<número>` é `business.whatsapp.e164` só com dígitos, incluindo o 55.
- A mensagem passa por `encodeURIComponent`. Nenhum componente monta o endereço por conta própria.

## Mensagens por origem

| Origem | Onde aparece | Mensagem |
| --- | --- | --- |
| `general` | CTA primário e barra do celular | Olá! Vim pelo site e quero agendar um horário na Vila Focinho. |
| `service` | Cada serviço | Olá! Vim pelo site e quero agendar o serviço "{serviço}". |
| `product` | Cada produto | Olá! Vim pelo site e quero saber se o produto "{produto}" está disponível. |
| `question` | Fim das perguntas | Olá! Vim pelo site e tenho uma dúvida. |
| `booking` | Pedido de agendamento | Modelo abaixo |

O nome do petshop vem de `business.name`.

## Pedido de agendamento

```text
Olá! Vim pelo site e quero pedir um agendamento.

Nome: {tutorName}
Animal: {pet}
Serviço: {serviço}
Data preferida: {dia da semana}, {dd/mm/aaaa}
Período: {manhã ou tarde}
```

## Rótulos

| Origem | Texto do botão |
| --- | --- |
| `general` | Agendar pelo WhatsApp |
| `service` | Agendar {serviço} |
| `product` | Consultar disponibilidade |
| `question` | Perguntar pelo WhatsApp |
| `booking` | Continuar no WhatsApp |

- Em cada produto, o nome acessível inclui o produto: "Consultar disponibilidade: {produto}".
- O nome acessível dos links informa que eles abrem em nova aba.

## Após confirmar o pedido

> **Falta enviar a mensagem.** Abrimos o WhatsApp com o seu pedido pronto. Envie a mensagem e aguarde:
> o horário só vale depois da nossa confirmação.

Ações: "Abrir o WhatsApp de novo" e "Alterar pedido".
