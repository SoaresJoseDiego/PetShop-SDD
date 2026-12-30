# Feature Specification: Home do Petshop

**Feature Branch**: `001-petshop-home`

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "Página completa, profissional e comercial para um petshop, com foco em transmitir confiança, apresentar serviços e produtos e aumentar a geração de contatos e agendamentos."

## Visão Geral

### Objetivo principal

Levar o tutor que procura um petshop confiável a **pedir um agendamento pelo WhatsApp**. Tudo na
página existe para informar, dar confiança ou facilitar esse contato.

### O negócio

**Vila Focinho** é um petshop fictício de bairro, com padrão premium, no Água Verde, em Curitiba
(PR). Oferece banho, tosa e cuidados de higiene para cães e gatos, além de uma loja física com
produtos selecionados.

### Público

| Perfil | Situação | O que decide a escolha |
| --- | --- | --- |
| Tutor em busca de um novo petshop | Mudou de bairro ou se decepcionou com o anterior | Provas de cuidado, avaliações e transparência |
| Tutor com pouco tempo | Quer resolver o banho da semana pelo celular | Preço, horário e contato rápido |
| Tutor de primeira viagem ou de animal sensível | Tem filhote, gato, idoso ou animal medroso | Explicação do processo e respostas às dúvidas |

### Necessidades do usuário

| O tutor quer saber | Onde a página responde |
| --- | --- |
| O que o petshop oferece? | Principal, Serviços |
| Atende o meu animal, e quanto custa? | Serviços, Perguntas frequentes |
| Vende produtos? | Produtos em destaque |
| Como agendo ou falo com alguém? | Principal, Contato e acesso fixo no celular |
| Onde fica e quando abre? | Principal, Contato, Rodapé |
| Por que confiar? | Principal, Sobre, Diferenciais, Depoimentos |

### Seções obrigatórias

A ordem abaixo é a ordem de leitura da página.

| # | Seção | Objetivo de negócio | Conteúdo mínimo |
| --- | --- | --- | --- |
| 1 | Cabeçalho | Gerar contato | Marca, navegação e CTA primário |
| 2 | Principal | Explicar a oferta e gerar contato | Proposta, público atendido, bairro e cidade, prova de valor, CTA primário e foto |
| 3 | Serviços | Responder o que é feito e quanto custa | De 4 a 6 serviços e CTA |
| 4 | Diferenciais | Construir confiança | De 3 a 5 diferenciais, cada um com prova |
| 5 | Sobre | Construir confiança | História, forma de trabalho, equipe e fotos |
| 6 | Depoimentos | Construir confiança | De 3 a 6 depoimentos, nota geral e CTA |
| 7 | Produtos em destaque | Gerar contato e visita à loja | De 4 a 8 produtos com consulta pelo WhatsApp |
| 8 | Perguntas frequentes | Remover dúvidas que impedem o contato | De 6 a 10 perguntas |
| 9 | Contato | Gerar contato e visita | Dados completos, localização e pedido de agendamento |
| 10 | Rodapé | Confirmar que o negócio é estruturado | Dados completos, navegação, privacidade e aviso de demonstração |

## User Scenarios & Testing *(mandatory)*

A verificação é manual, conforme a constituição. Não há testes automatizados.

### User Story 1 - Entender e chamar no WhatsApp (Priority: P1)

O tutor chega pelo celular, entende em segundos o que o petshop faz e onde fica, e inicia uma
conversa com um toque.

**Why this priority**: é o caminho mais curto até o resultado do negócio. Sozinho, já gera contatos.

**Independent Test**: abrir a página em 360 px, ler só a primeira tela e tocar no CTA primário.

**Acceptance Scenarios**:

1. **Given** um visitante em tela de 360 × 640 px, **When** a página abre, **Then** ele vê, sem rolar,
   nome, oferta, animais atendidos, bairro e cidade, uma prova de valor e o CTA primário.
2. **Given** a primeira tela, **When** o visitante toca em "Agendar pelo WhatsApp", **Then** abre uma
   conversa com o petshop com uma mensagem inicial já escrita.
3. **Given** um visitante em qualquer ponto da página no celular, **When** decide falar com o petshop,
   **Then** o acesso ao WhatsApp está visível sem precisar rolar e sem cobrir conteúdo ou controles.

---

### User Story 2 - Escolher um serviço (Priority: P1)

O tutor compara os serviços, descobre se servem para o seu animal, quanto custam e pede horário para
o serviço escolhido.

**Why this priority**: serviço, preço e adequação ao animal são as dúvidas que mais impedem o
agendamento.

**Independent Test**: escolher um serviço, dizer o que inclui e quanto custa e iniciar o contato a
partir dele.

**Acceptance Scenarios**:

1. **Given** a seção de serviços, **When** o tutor lê um serviço, **Then** encontra o que está incluído,
   para quais animais é, preço inicial, duração aproximada e o que faz o valor variar.
2. **Given** um serviço escolhido, **When** o tutor aciona o contato dele, **Then** a mensagem inicial
   já cita o nome do serviço.

---

### User Story 3 - Decidir se pode confiar (Priority: P2)

O tutor procura sinais de que o animal será bem tratado antes de entregá-lo a desconhecidos.

**Why this priority**: sem confiança não há contato, mas esta etapa depende de a oferta já estar
clara.

**Independent Test**: percorrer Diferenciais, Sobre e Depoimentos e associar cada afirmação a uma
prova.

**Acceptance Scenarios**:

1. **Given** a seção de diferenciais, **When** o tutor lê uma afirmação, **Then** a prova está no mesmo
   bloco, como um procedimento, uma política, um número ou uma foto.
2. **Given** a seção Sobre, **When** o tutor quer saber quem cuida do animal, **Then** encontra nome,
   função e qualificação de cada pessoa apresentada.
3. **Given** a seção de depoimentos, **When** o tutor lê um relato, **Then** vê o primeiro nome do autor,
   o animal, o serviço usado e a indicação de que o conteúdo é demonstrativo.

---

### User Story 4 - Pedir agendamento com os detalhes (Priority: P2)

O tutor informa animal, serviço e preferência de horário em um pedido curto, e a mensagem já sai
organizada para o petshop.

**Why this priority**: reduz a troca de mensagens até confirmar o horário. O contato direto da
história 1 já cobre o essencial.

**Independent Test**: preencher o pedido e conferir a mensagem montada no WhatsApp.

**Acceptance Scenarios**:

1. **Given** o pedido preenchido corretamente, **When** o tutor confirma, **Then** o WhatsApp abre com
   todos os dados na mensagem, e a página avisa que falta enviá-la e que o horário só vale após a
   resposta do petshop.
2. **Given** um campo obrigatório vazio, **When** o tutor confirma, **Then** a página mostra em texto o
   que corrigir, leva o foco ao primeiro erro e mantém o que já foi preenchido.

---

### User Story 5 - Encontrar o petshop (Priority: P2)

O tutor quer saber se o petshop fica perto, se está aberto no horário desejado e como chegar.

**Why this priority**: proximidade e horário eliminam ou confirmam a escolha de um serviço local.

**Independent Test**: localizar endereço e horário e acionar rota e ligação.

**Acceptance Scenarios**:

1. **Given** a seção de contato, **When** o tutor a consulta, **Then** vê em texto endereço, telefone,
   WhatsApp, e-mail e horário por dia da semana.
2. **Given** um celular, **When** o tutor toca no endereço ou no telefone, **Then** abre o mapa ou a
   ligação.

---

### User Story 6 - Conhecer os produtos (Priority: P3)

O tutor descobre que há loja, vê alguns produtos e consulta a disponibilidade.

**Why this priority**: aumenta o valor do negócio, mas o agendamento é o objetivo principal.

**Independent Test**: escolher um produto e iniciar a consulta sobre ele.

**Acceptance Scenarios**:

1. **Given** a seção de produtos, **When** o tutor a lê, **Then** entende que é uma seleção da loja
   física e que a compra não é feita pelo site.
2. **Given** um produto, **When** o tutor aciona a consulta, **Then** a mensagem inicial cita esse
   produto.

---

### User Story 7 - Tirar uma dúvida (Priority: P3)

O tutor com uma dúvida específica encontra a resposta sem precisar perguntar.

**Why this priority**: remove as últimas barreiras de quem já está interessado.

**Independent Test**: procurar a resposta sobre animal medroso, vacinas e cancelamento.

**Acceptance Scenarios**:

1. **Given** as perguntas frequentes, **When** o tutor abre uma pergunta com toque ou teclado, **Then**
   lê uma resposta direta.
2. **Given** uma dúvida não respondida, **When** o tutor chega ao fim da seção, **Then** encontra um
   caminho para perguntar pelo WhatsApp.

### Edge Cases

- **WhatsApp não instalado ou não abre**: telefone e e-mail continuam visíveis como alternativa.
- **Contato fora do horário**: a página informa o horário de atendimento e que a resposta vem na
  próxima abertura.
- **Data passada ou dia fechado no pedido**: a página recusa a escolha e explica o motivo.
- **Duplo toque ao confirmar**: não abre conversas repetidas.
- **Imagem que não carrega**: o texto alternativo aparece, e o layout não se desloca.
- **Scripts indisponíveis**: conteúdo, dados de contato e links de WhatsApp e telefone continuam
  acessíveis.
- **Texto ampliado em 200%**: nenhum conteúdo ou ação se perde.
- **Produto indisponível**: a página não promete estoque; a disponibilidade é confirmada no contato.

## Requirements *(mandatory)*

### Functional Requirements

**Navegação e contato**

- **FR-001**: A página DEVE conter as dez seções obrigatórias, na ordem definida.
- **FR-002**: O cabeçalho DEVE levar às seções Serviços, Sobre, Depoimentos, Produtos, Perguntas e
  Contato, sem que o título da seção fique encoberto.
- **FR-003**: O CTA primário DEVE ser "Agendar pelo WhatsApp" em toda a página e aparecer na primeira
  tela e após Serviços e Depoimentos.
- **FR-004**: No celular, um acesso ao WhatsApp DEVE permanecer visível durante a rolagem.
- **FR-005**: Todo acesso ao WhatsApp DEVE abrir a conversa com uma mensagem inicial adequada à origem:
  geral, serviço, produto ou dúvida.
- **FR-006**: Telefone, e-mail e endereço DEVEM ser acionáveis e abrir ligação, mensagem e mapa.

**Serviços, produtos e dúvidas**

- **FR-007**: Cada serviço DEVE oferecer contato próprio, com destaque menor que o CTA primário.
- **FR-008**: Cada produto DEVE oferecer consulta pelo WhatsApp. A página NÃO DEVE ter carrinho nem
  pagamento.
- **FR-009**: As perguntas DEVEM poder ser abertas e fechadas por toque, mouse e teclado.

**Pedido de agendamento**

- **FR-010**: O pedido DEVE ter no máximo cinco campos: nome do tutor, animal, serviço, data
  preferida e período (manhã ou tarde). Todos são obrigatórios. Animal é uma escolha única: gato ou cão
  de porte pequeno, médio ou grande.
- **FR-011**: O pedido DEVE recusar datas passadas e domingos. Feriados e vagas são confirmados pelo
  petshop na conversa.
- **FR-012**: Erros DEVEM aparecer em texto junto ao campo, sem apagar os dados preenchidos.
- **FR-013**: Ao confirmar, a página DEVE abrir o WhatsApp com os dados organizados na mensagem e
  NÃO DEVE afirmar que o agendamento está confirmado.
- **FR-014**: A página NÃO DEVE armazenar os dados do pedido e DEVE informar, junto dele, como são
  usados.

**Descoberta orgânica**

- **FR-015**: A página DEVE ter título e descrição próprios para buscadores, com serviço principal,
  bairro e cidade.
- **FR-016**: A página DEVE informar aos buscadores, de forma estruturada, nome, tipo de negócio,
  endereço, telefone e horário, idênticos aos dados visíveis.
- **FR-017**: Avaliações demonstrativas NÃO DEVEM ser informadas aos buscadores como reais.
- **FR-018**: Ao ser compartilhada, a página DEVE exibir título, descrição e imagem próprios.

### Content Requirements

- **CR-001**: O título principal DEVE dizer o que o petshop faz e para quem, sem slogan abstrato.
- **CR-002**: A prova de valor da primeira tela DEVE ser específica, como nota e quantidade de
  avaliações ou anos de funcionamento, e estar identificada como demonstrativa.
- **CR-003**: Cada serviço DEVE ter nome, descrição, itens incluídos, animais atendidos, preço inicial,
  duração aproximada e fatores de variação.
- **CR-004**: Cada diferencial DEVE ter uma prova. "Amor pelos animais", sem fato que o demonstre, não é
  aceito.
- **CR-005**: A seção Sobre DEVE apresentar história, forma de trabalho e pelo menos duas pessoas com
  nome, função e qualificação.
- **CR-006**: Cada depoimento DEVE relatar uma situação concreta, com primeiro nome, animal e serviço.
- **CR-007**: Cada produto DEVE ter foto, nome, indicação de uso e preço. Marcas reais NÃO DEVEM ser
  usadas.
- **CR-008**: As perguntas DEVEM cobrir, no mínimo, preço por porte, vacinas, animal medroso, gatos,
  duração, atraso ou cancelamento e formas de pagamento.
- **CR-009**: Contato e Rodapé DEVEM apresentar os mesmos nome, endereço, telefone e horário.
- **CR-010**: O rodapé DEVE conter marca, dados de contato, horário, navegação, redes sociais, aviso de
  privacidade e aviso de que o petshop e seus dados são fictícios.
- **CR-011**: Bairro, cidade e serviços DEVEM aparecer nos textos de forma natural.
- **CR-012**: A página NÃO DEVE conter texto provisório, imagem de preenchimento, link sem destino ou
  frase que sirva a qualquer petshop.
- **CR-013**: A página NÃO DEVE prometer serviço veterinário, resultado de saúde ou horário garantido.

### Experience Requirements

- **XR-001**: A experiência DEVE ser definida primeiro para 360 px e funcionar de 320 px a telas
  grandes, sem rolagem horizontal.
- **XR-002**: O visual DEVE ser moderno e premium por meio de fotos de qualidade, espaço em branco,
  tipografia legível e paleta contida, com um único padrão para cada tipo de elemento.
- **XR-003**: O CTA primário DEVE ser o elemento de ação com maior destaque em cada tela em que aparece.
- **XR-004**: Fotos DEVEM mostrar animais, ambiente, equipe ou produtos coerentes com o texto ao lado.
- **XR-005**: A página DEVE poder ser usada por completo com teclado e leitor de tela e respeitar a
  preferência por movimento reduzido.
- **XR-006**: Movimentos DEVEM ser discretos e NÃO DEVEM atrasar leitura ou ação. Carrosséis automáticos,
  pop-ups e sons NÃO DEVEM ser usados.
- **XR-007**: A página DEVE cumprir as metas de acessibilidade e performance da constituição.

### Key Entities

- **Negócio**: nome, descrição, endereço, contatos, horários e redes sociais. É a única fonte desses
  dados em toda a página.
- **Serviço**: nome, descrição, itens incluídos, animais atendidos, preço inicial, duração e fatores de
  variação.
- **Produto**: nome, indicação, preço e foto.
- **Diferencial**: afirmação e prova.
- **Membro da equipe**: nome, função, qualificação e foto.
- **Depoimento**: autor, animal, serviço, relato e nota.
- **Pergunta frequente**: pergunta e resposta.
- **Pedido de agendamento**: tutor, animal e porte, serviço, data e período. Existe só até a mensagem
  ser montada.

## Critérios de Aceitação

A página é aceita quando todos os itens forem conferidos manualmente:

- **AC-001**: Os cenários das sete histórias funcionam no celular e no computador. *(FR-001 a FR-014)*
- **AC-002**: Cada seção cumpre o objetivo e o conteúdo mínimo da tabela de seções. *(FR-001, CR-001 a
  CR-010)*
- **AC-003**: Todos os CTAs e links foram acionados, e cada mensagem inicial corresponde à origem.
  *(FR-003 a FR-008)*
- **AC-004**: O pedido foi conferido com dados válidos, campos vazios, data passada e dia fechado.
  *(FR-010 a FR-014)*
- **AC-005**: Nome, endereço, telefone e horário são idênticos em todos os lugares, inclusive nos dados
  para buscadores. *(FR-015 a FR-018, CR-009)*
- **AC-006**: Uma leitura completa não encontra texto genérico, promessa sem prova ou dado demonstrativo
  sem aviso. *(CR-002, CR-004, CR-006, CR-010 a CR-013)*
- **AC-007**: A página foi revisada em 320, 360, 768 e 1280 px, só com teclado e com texto em 200%.
  *(XR-001 a XR-006)*
- **AC-008**: As metas de acessibilidade e performance da constituição foram medidas e atingidas.
  *(XR-005, XR-007)*

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Após ver a primeira tela por 5 segundos, pelo menos 4 de 5 pessoas dizem o que o petshop
  oferece, onde fica e como entrar em contato.
- **SC-002**: De qualquer ponto da página no celular, o visitante inicia uma conversa com um toque.
- **SC-003**: Pelo menos 4 de 5 pessoas preparam um pedido de agendamento em até 1 minuto, sem ajuda.
- **SC-004**: Pelo menos 4 de 5 pessoas encontram preço inicial de um serviço, endereço e horário de
  sábado em até 30 segundos cada.
- **SC-005**: Pelo menos 4 de 5 pessoas citam, sem ajuda, dois motivos concretos para confiar no
  petshop.
- **SC-006**: No celular, o conteúdo principal aparece em até 2,5 segundos.
- **SC-007**: 100% das afirmações de qualidade têm prova visível no mesmo bloco.

## Assumptions

**Escopo**

- A entrega é uma única página. Aviso de privacidade e perguntas ficam nela.
- O pedido de agendamento prepara uma mensagem no WhatsApp. A confirmação é feita por uma pessoa.
- Estão fora do escopo: agenda em tempo real, venda online, login, painel administrativo, blog, chat
  próprio, atendimento veterinário, hotel e creche.

**Negócio e conteúdo**

- Nome, bairro e cidade foram escolhidos para esta especificação e podem ser trocados. Antes de
  publicar, é preciso conferir se "Vila Focinho" não é um negócio real.
- Endereço, telefone e e-mail de demonstração não podem pertencer a terceiros. O número de WhatsApp
  usado deve ser do responsável pelo projeto ou comprovadamente sem uso.
- O horário padrão é de segunda a sexta, das 8h às 19h, e sábado, das 8h às 17h. Fecha aos domingos e
  feriados.
- As fotos virão de bancos com licença de uso válida.

**Medição**

- Como o petshop é fictício, não há meta de conversão real. O resultado é avaliado com cerca de cinco
  pessoas próximas do perfil do público.
- Em uso comercial, os toques no CTA primário e os pedidos preparados seriam os indicadores principais.
