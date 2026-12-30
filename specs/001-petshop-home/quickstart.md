# Quickstart: validação da Home do Petshop

Roteiro para rodar o projeto e conferir a entrega à mão. O projeto não tem testes automatizados.

## Preparação

- Node.js 24 LTS e npm. O mínimo é 22.19, exigido pelo Lighthouse.
- Google Chrome.
- Arquivo `.env.local` criado a partir de `.env.example`.

```powershell
npm ci
npm run dev
```

## Verificações de código

```powershell
npm run typecheck
npm run lint
npm run format:check
npm audit
npm run build
npm run preview
```

**Esperado**: nenhum erro, nenhuma vulnerabilidade alta ou crítica e a página servida pelo `preview`.
As próximas etapas usam o `preview`, porque o modo de desenvolvimento não tem HTML pré-renderizado nem
política de segurança.

## Roteiro

### 1. Primeira tela e contato (US1)

1. Abra em 360 × 640 px. Sem rolar, confira nome, oferta, animais, bairro e cidade, prova e CTA.
2. Acione o CTA. A conversa abre com a mensagem `general`.
3. Role até o fim. O acesso ao WhatsApp continua visível e não cobre conteúdo nem campo em foco.

### 2. Serviços e produtos (US2, US6)

1. Em um serviço, encontre itens, animais, preço, duração e fatores de variação.
2. Acione cada serviço e cada produto. A mensagem cita o item correto.

As mensagens esperadas estão em [contracts/whatsapp.md](./contracts/whatsapp.md).

### 3. Confiança e dúvidas (US3, US7)

1. Associe cada afirmação de qualidade à prova no mesmo bloco.
2. Confirme que nota e depoimentos estão marcados como demonstrativos.
3. Abra e feche as perguntas com toque, mouse e teclado.

### 4. Pedido de agendamento (US4)

| Situação | Esperado |
| --- | --- |
| Tudo vazio | Erros em texto e foco no primeiro campo |
| Data de ontem | "Escolha uma data a partir de hoje." |
| Próximo domingo | "Não abrimos aos domingos." |
| Serviço que não atende o animal | Erro no campo de serviço |
| Nome com `&`, `#`, `<b>` e emoji | A mensagem mostra o texto exatamente como digitado |
| Dados válidos | WhatsApp abre com todos os dados, e a página avisa que falta enviar |
| Duplo toque ao confirmar | Uma única conversa |
| "Alterar pedido" | Os dados continuam preenchidos |
| Pop-up bloqueado | O link "Abrir o WhatsApp de novo" funciona |

### 5. Localização (US5)

1. Confira endereço, telefone, WhatsApp, e-mail e horários.
2. Acione endereço, telefone e e-mail.
3. Compare os dados no contato, no rodapé e no JSON-LD. Devem ser idênticos.

### 6. Responsividade

Em 320, 360, 768 e 1280 px, confira se não há rolagem horizontal, corte ou sobreposição. Repita em
1280 px com zoom de 200%.

### 7. Acessibilidade

1. Percorra a página só com teclado. O foco é sempre visível e segue a ordem de leitura.
2. Abra e feche o menu do celular. O foco fica dentro dele e volta ao botão.
3. Rode a auditoria automática com o menu fechado, com o menu aberto e com erros no pedido. Esperado:
   nenhuma violação A ou AA.
4. Percorra a página com o NVDA e confira títulos, regiões, rótulos e erros.
5. Ative movimento reduzido no sistema. As animações deixam de ocorrer.

### 8. Sem JavaScript

Desative o JavaScript e recarregue. Textos, respostas das perguntas, dados e links de contato
funcionam. O pedido fica desativado e indica o contato direto.

### 9. Performance e SEO

```powershell
npx lighthouse http://localhost:4173 --view
```

Rode três vezes em janela sem extensões e use a mediana.

| Medida | Meta |
| --- | --- |
| Performance no celular | 90 ou mais |
| LCP | Até 2,5 s |
| CLS | Até 0,1 |
| Total Blocking Time | Até 200 ms |

O INP depende de uso real, então o Total Blocking Time serve como indício no laboratório. Complemente
abrindo o menu, uma pergunta e o pedido com a CPU reduzida em 4×, no painel Performance do Chrome:
cada resposta deve ficar em até 200 ms.

A nota de SEO cai enquanto o `noindex` estiver ativo. Para conferi-la, gere um build local com
`VITE_SITE_INDEXABLE=true`.

### 10. Segurança

1. O console não mostra erros nem bloqueios da política de conteúdo.
2. A aba Network não mostra pedidos a outros domínios.
3. Após preencher o pedido, os dados não aparecem na URL da página nem no armazenamento do navegador.

### 11. Conteúdo e pessoas

1. Leia a página inteira. Nenhum texto é provisório ou serviria a qualquer petshop.
2. Faça o teste com cinco pessoas descrito em SC-001 e SC-003 a SC-005 da [spec](./spec.md).
