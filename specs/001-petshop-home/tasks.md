# Tasks: Home do Petshop

**Input**: [Documentos de design](./)

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: não há tarefas de teste automatizado, por regra da constituição. Cada história termina com uma verificação manual.

**Organization**: as tarefas seguem as histórias da spec. Cada fase entrega um incremento que pode ser conferido sozinho.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode ser feita em paralelo, por usar arquivos diferentes e não depender de tarefa pendente da mesma fase
- **[Story]**: história da spec atendida pela tarefa
- `data-model.md` → `Entidade.campo`: a regra do campo está nesse documento e vale para a tarefa

## Convenções para toda tarefa

- Respeitar camadas, nomes e limites do [plan.md](./plan.md#arquitetura): seções não importam de `src/content/`.
- Usar só tokens de `src/styles/globals.css`. Começar pelo layout de 360 px e ampliar com `md:` e `lg:`.
- Escrever textos finais em português do Brasil, conforme CR-001 a CR-013. Nada provisório.
- Terminar cada tarefa com `npm run typecheck` e `npm run lint` sem erros.

---

## Phase 1: Setup (Estrutura do Projeto)

**Purpose**: projeto instalado, tipado e com ferramentas prontas

- [X] T001 Gerar o template `react-ts` do `create-vite@latest` em uma pasta temporária fora do repositório e copiar para a raiz `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `.oxlintrc.json`, `.gitignore` e `src/main.tsx`. Não rodar o gerador na raiz nem sobrescrever `README.md`, `.claude/`, `.specify/` ou `specs/`
- [X] T002 Em `package.json`, definir nome `petshop`, `engines.node` `>=22.19` e instalar as últimas versões estáveis de `tailwindcss`, `@tailwindcss/vite`, `lucide-react` e `@fontsource-variable/figtree`, além de `vite-imagetools`, `sharp`, `prettier` e `prettier-plugin-tailwindcss` como desenvolvimento; manter o `package-lock.json`
- [X] T003 Configurar `vite.config.ts` com os plugins `react`, `tailwindcss` e `imagetools` e o alias `@` para `src`
- [X] T004 [P] Em `tsconfig.json` e `tsconfig.app.json`, ativar `strict`, `noUncheckedIndexedAccess` e `paths` com `@/*` para `./src/*`, sem `baseUrl`; incluir `scripts/` em `tsconfig.node.json`
- [X] T005 [P] Criar `src/env.d.ts` com os tipos do Vite, de `VITE_SITE_URL` e `VITE_SITE_INDEXABLE` e do módulo `*as=picture`, com `sources` e `img` (`src`, `w`, `h`)
- [X] T006 [P] Criar `.env.example` com `VITE_SITE_URL=http://localhost:4173` e `VITE_SITE_INDEXABLE=false`, e conferir em `.gitignore` a exclusão de `node_modules`, `dist`, `dist-ssr`, `.env` e `.env.local`
- [X] T007 [P] Criar `.prettierrc.json` com o plugin do Tailwind apontando para `src/styles/globals.css` e `.prettierignore` com `dist`, `dist-ssr`, `package-lock.json`, `.claude`, `.specify` e `specs`
- [X] T008 Criar `src/styles/globals.css` com o import do Tailwind, rodar `npx shadcn@latest init` com os padrões (`base-nova`) e ajustar `components.json` para usar esse arquivo CSS
- [X] T009 Adicionar em `src/components/ui/` somente `button`, `card`, `badge`, `sheet`, `field`, `input` e `native-select`, com os apoios criados pelo CLI, e remover `@fontsource-variable/geist` de `package.json`
- [X] T010 Configurar `.oxlintrc.json` com `react`, `typescript`, `oxc` e `jsx-a11y`; regras de acessibilidade como erro em `src/` e exceções apenas para os falsos positivos em `src/components/ui/`
- [X] T011 Definir em `package.json` os scripts `dev`, `typecheck`, `lint`, `format`, `format:check`, `build:client`, `build:server` (saída `dist-ssr`), `build` e `preview`, com `build` na ordem descrita em [plan.md](./plan.md#seo-pré-renderização-e-segurança)

**Checkpoint**: `npm run typecheck`, `npm run lint` e `npm run format:check` terminam sem erros

---

## Phase 2: Foundational (Base Compartilhada)

**Purpose**: tokens, tipos, dados do negócio, peças comuns e pré-renderização

**⚠️ CRITICAL**: nenhuma história começa antes desta fase

### Estilos e tipos

- [X] T012 Em `src/styles/globals.css`, aplicar a paleta de [research.md](./research.md#8-tipografia-e-cores) aos tokens do shadcn/ui, configurar Figtree, raio, sombra e espaço entre seções e remover os tokens de tema escuro, gráficos e barra lateral
- [X] T013 Em `src/styles/globals.css`, criar os estilos base: foco visível, rolagem com reserva para cabeçalho e barra fixa, rolagem suave só sem preferência por movimento reduzido e animações desligadas quando houver essa preferência
- [X] T014 [P] Ajustar as variantes de `src/components/ui/button.tsx`, `src/components/ui/input.tsx` e `src/components/ui/native-select.tsx` para altura mínima de 44 px e texto de campo de 16 px
- [X] T015 [P] Criar em `src/types/content.ts` os tipos `Business`, `Service`, `Product`, `Differentiator`, `TeamMember`, `Testimonial`, `FaqItem`, `ImageContent`, `HeroContent` e `AboutContent`, e o tipo `HomeContent` só com `business`; cada história acrescenta a própria chave. Regras: `data-model.md` → `ImageContent.picture`, `data-model.md` → `ImageContent.alt`

### Dados e funções

- [X] T016 Criar `src/content/business.ts` com os dados da Vila Focinho e os horários da spec. Regras: `data-model.md` → `Business.name`, `Business.description`, `Business.foundedYear`, `Business.address`, `Business.phone`, `Business.whatsapp`, `Business.email`, `Business.openingHours`, `Business.socialLinks`, `Business.rating`. Usar e-mail no domínio reservado `.example`, endereço inexistente e, até o responsável informar os números, telefone e WhatsApp impossíveis de discar, como `+55 41 0000-0000`
- [X] T017 Criar `src/content/index.ts`, que exporta `homeContent` com `business`, validado por `satisfies HomeContent`
- [X] T018 [P] Criar `src/lib/whatsapp.ts` com o tipo das cinco origens, os textos de [contracts/whatsapp.md](./contracts/whatsapp.md) e a função única que monta o endereço codificado
- [X] T019 [P] Criar `src/lib/format.ts` com a formatação de preço em centavos, duração, data com dia da semana e horários agrupados por dias iguais
- [X] T020 [P] Criar `src/lib/contact-links.ts` com os endereços de ligação, e-mail e busca do endereço no mapa a partir de `Business`

### Componentes compartilhados

- [X] T021 [P] Criar `src/components/shared/section.tsx`: `section` com âncora, `h2` associado por `aria-labelledby`, texto de apoio opcional, largura e espaçamento padrão
- [X] T022 [P] Criar `src/components/shared/responsive-image.tsx`: `picture` com AVIF, WebP e JPEG, dimensões, `alt` e `sizes` obrigatórios, carregamento adiado por padrão e opção de prioridade para a Hero
- [X] T023 [P] Criar `src/components/shared/demo-notice.tsx` com o aviso curto e legível de dado demonstrativo
- [X] T024 [P] Criar `src/components/shared/rating.tsx` com nota e quantidade em texto e estrelas decorativas ocultas de leitores de tela
- [X] T025 Criar `src/components/shared/whatsapp-link.tsx` sobre o estilo de `Button`, usando `src/lib/whatsapp.ts`, com as variantes primária e secundária, nova aba, `rel="noopener noreferrer"` e nome acessível que informa a nova aba

### Página e build

- [X] T026 Criar `src/pages/home-page.tsx`, que recebe `HomeContent` e renderiza o link "Pular para o conteúdo" e `main` com `id="conteudo"`
- [X] T027 Ajustar `index.html` com `lang="pt-BR"`, viewport sem bloqueio de zoom e os pontos de inserção `<!--app-head-->` e `<!--app-html-->`; criar `public/favicon.svg` com a marca da Vila Focinho
- [X] T028 Criar em `src/main.tsx` a entrada do navegador: `hydrateRoot` quando já houver um elemento em `#root` e `createRoot` no desenvolvimento
- [X] T029 Criar `src/lib/seo.ts` com título, descrição, URL canônica, Open Graph, `noindex`, JSON-LD `PetStore`, `robots.txt` e `sitemap.xml`, conforme [contracts/page.md](./contracts/page.md#metadados), incluindo a validação de `VITE_SITE_URL` e o escape de `<`
- [X] T030 Criar `src/entry-server.tsx`, que devolve o HTML da página, as tags do `head`, o `robots.txt` e o `sitemap.xml` a partir de `homeContent`
- [X] T031 Criar `scripts/prerender.ts`, que insere HTML, metadados e a CSP de [contracts/page.md](./contracts/page.md#segurança) em `dist/index.html`, grava `robots.txt` e `sitemap.xml` e encerra com erro se faltar um ponto de inserção
- [X] T032 Rodar `npm run build` e `npm run preview` e conferir em `dist/index.html` a CSP, os metadados e o `main`; no navegador, conferir a ausência de erros de hidratação e de CSP

**Checkpoint**: a base gera uma página estática válida, ainda sem seções

---

## Phase 3: User Story 1 - Entender e chamar no WhatsApp (Priority: P1) 🎯 MVP

**Goal**: o visitante entende a oferta na primeira tela e abre o WhatsApp com um toque

**Independent Test**: em 360 × 640 px, ler a primeira tela sem rolar e acionar o CTA primário

- [X] T033 [P] [US1] Selecionar uma foto de banho ou tosa com licença válida e pelo menos 1440 px de largura, salvar em `src/assets/images/hero.jpg` e registrar autor, origem e licença em `src/assets/images/CREDITS.md`
- [X] T034 [US1] Criar `src/content/hero.ts` com título objetivo, descrição com cães, gatos, Água Verde e Curitiba, e a imagem; acrescentar `hero` a `HomeContent` em `src/types/content.ts` e a `src/content/index.ts`. Regras: `data-model.md` → `HomeContent.hero`
- [X] T035 [US1] Criar `src/sections/hero/hero-section.tsx` com âncora `inicio`, único `h1`, bairro e cidade, nota com `demo-notice`, CTA primário e foto com prioridade; no celular, o texto e o CTA vêm antes da foto
- [X] T036 [P] [US1] Criar `src/components/layout/navigation.ts` com a lista tipada de itens do menu, vazia; cada história acrescenta a própria âncora, para nunca haver link sem destino
- [X] T037 [US1] Criar `src/components/layout/mobile-nav.tsx` com `Sheet`, botão com nome acessível, itens de `navigation.ts`, CTA e fechamento ao escolher um item
- [X] T038 [US1] Criar `src/components/layout/site-header.tsx` fixo no topo, com marca ligada a `#inicio`, `nav` e CTA primário em telas grandes e `mobile-nav` no celular
- [X] T039 [P] [US1] Criar `src/components/layout/mobile-contact-bar.tsx` com o CTA do WhatsApp fixo no rodapé da tela, visível só no celular, com respeito à área segura do aparelho
- [X] T040 [US1] Integrar cabeçalho, Hero e barra do celular em `src/pages/home-page.tsx`, com espaço no fim da página para a barra não cobrir conteúdo
- [X] T041 [US1] Criar `public/og-image.jpg` de 1200 × 630 px com foto, nome e serviço e conferir seu endereço absoluto nas tags geradas por `src/lib/seo.ts`
- [X] T042 [US1] Executar a etapa 1 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: MVP. A página já gera contatos

---

## Phase 4: User Story 2 - Escolher um serviço (Priority: P1)

**Goal**: o tutor compara serviços e pede o escolhido

**Independent Test**: escolher um serviço, dizer o que inclui e quanto custa e abrir a mensagem com seu nome

- [X] T043 [P] [US2] Criar `src/content/services.ts` com banho, tosa higiênica, tosa completa, banho para gatos e cuidados de unhas e ouvidos. Regras: `data-model.md` → `Service.id`, `Service.name`, `Service.description`, `Service.includes`, `Service.species`, `Service.startingPriceInCents`, `Service.durationInMinutes`, `Service.priceFactors`
- [X] T044 [P] [US2] Criar `src/sections/services/service-card.tsx` com `h3`, itens incluídos, animais, "a partir de", duração, fatores de variação e contato secundário com a origem `service`
- [X] T045 [US2] Criar `src/sections/services/services-section.tsx` com âncora `servicos`, lista semântica de cartões, uma coluna no celular e CTA primário ao final
- [X] T046 [US2] Integrar os serviços: chave `services` em `src/types/content.ts` e `src/content/index.ts`, seção em `src/pages/home-page.tsx` e item em `src/components/layout/navigation.ts`. Regras: `data-model.md` → `HomeContent.services`
- [X] T047 [US2] Conferir os serviços na etapa 2 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: histórias 1 e 2 funcionam

---

## Phase 5: User Story 3 - Decidir se pode confiar (Priority: P2)

**Goal**: cada afirmação de qualidade tem prova visível

**Independent Test**: percorrer as três seções e apontar a prova de cada afirmação

### Diferenciais

- [X] T048 [P] [US3] Criar `src/content/differentiators.ts` com procedimentos e políticas verificáveis. Regras: `data-model.md` → `Differentiator.id`, `Differentiator.claim`, `Differentiator.proof`
- [X] T049 [P] [US3] Criar `src/sections/differentiators/differentiators-section.tsx` com âncora `diferenciais`, lista semântica e afirmação e prova no mesmo bloco

### Apresentação institucional

- [X] T050 [P] [US3] Selecionar uma foto do ambiente e uma por pessoa da equipe, sem rosto identificável, para não atribuir nome fictício a alguém real; salvar em `src/assets/images/` como `about.jpg` e `team-<id>.jpg` e registrar em `src/assets/images/CREDITS.md`
- [X] T051 [US3] Criar `src/content/about.ts` com história, forma de trabalho e equipe. Regras: `data-model.md` → `HomeContent.about`, `TeamMember.id`, `TeamMember.name`, `TeamMember.role`, `TeamMember.qualification`, `TeamMember.image`
- [X] T052 [P] [US3] Criar `src/sections/about/team-member-card.tsx` com foto, nome em `h3`, função e qualificação
- [X] T053 [US3] Criar `src/sections/about/about-section.tsx` com âncora `sobre`, textos, foto, equipe e `demo-notice`

### Depoimentos

- [X] T054 [P] [US3] Criar `src/content/testimonials.ts` com situações concretas. Regras: `data-model.md` → `Testimonial.id`, `Testimonial.authorFirstName`, `Testimonial.petName`, `Testimonial.species`, `Testimonial.serviceId`, `Testimonial.quote`, `Testimonial.rating`
- [X] T055 [P] [US3] Criar `src/sections/testimonials/testimonial-card.tsx` com `figure`, `blockquote`, `figcaption`, nota, animal e nome do serviço
- [X] T056 [US3] Criar `src/sections/testimonials/testimonials-section.tsx` com âncora `depoimentos`, nota geral, `demo-notice`, cartões sem carrossel e CTA primário ao final

### Integração

- [X] T057 [US3] Integrar as três seções após Serviços, na ordem Diferenciais, Sobre e Depoimentos: chaves em `src/types/content.ts` e `src/content/index.ts`, composição em `src/pages/home-page.tsx` e itens Sobre e Depoimentos em `src/components/layout/navigation.ts`. Regras: `data-model.md` → `HomeContent.differentiators`, `HomeContent.testimonials`
- [X] T058 [US3] Conferir os itens 1 e 2 da etapa 3 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: a página tem oferta, preço e prova

---

## Phase 6: User Story 5 - Encontrar o petshop (Priority: P2)

**Goal**: endereço, horário e canais de contato visíveis e acionáveis

**Independent Test**: localizar endereço e horário e acionar rota e ligação

Esta história vem antes da 4, de mesma prioridade, porque cria a seção de contato que recebe o formulário.

- [X] T059 [P] [US5] Criar `src/components/shared/opening-hours.tsx` com horários em texto, dias fechados e marcação `time`
- [X] T060 [US5] Criar `src/sections/contact/contact-details.tsx` com `address`, telefone, WhatsApp, e-mail e endereço acionáveis por `src/lib/contact-links.ts`, horários e aviso de que mensagens fora do horário são respondidas na próxima abertura
- [X] T061 [US5] Criar `src/sections/contact/contact-section.tsx` com âncora `contato` e os dados de contato
- [X] T062 [US5] Criar `src/components/layout/site-footer.tsx` com marca, contatos, horários, navegação, redes sociais existentes, aviso de privacidade em `#privacidade` e aviso de que petshop e dados são fictícios
- [X] T063 [US5] Integrar Contato e Rodapé em `src/pages/home-page.tsx` e o item Contato em `src/components/layout/navigation.ts`
- [X] T064 [US5] Executar a etapa 5 de `specs/001-petshop-home/quickstart.md`, comparando contato, rodapé e JSON-LD, e corrigir o que falhar

**Checkpoint**: o tutor sabe onde fica, quando abre e como falar

---

## Phase 7: User Story 4 - Pedir agendamento com os detalhes (Priority: P2)

**Goal**: um pedido de cinco campos vira uma mensagem organizada

**Independent Test**: preencher o pedido e conferir a mensagem no WhatsApp

- [X] T065 [US4] Criar em `src/lib/booking.ts` o tipo do pedido e a validação pura, que recebe serviços, horários e data atual e devolve dados válidos ou erros por campo. Regras: `data-model.md` → `Pedido de agendamento.tutorName`, `Pedido de agendamento.pet`, `Pedido de agendamento.serviceId`, `Pedido de agendamento.date`, `Pedido de agendamento.period`
- [X] T066 [US4] Completar em `src/lib/whatsapp.ts` a origem `booking` com o modelo de [contracts/whatsapp.md](./contracts/whatsapp.md#pedido-de-agendamento)
- [X] T067 [US4] Criar `src/sections/contact/booking-form.tsx` com os cinco campos em `Field`, rótulos visíveis, preenchimento automático do nome, data mínima definida só após a montagem e botão "Continuar no WhatsApp"
- [X] T068 [US4] Em `src/sections/contact/booking-form.tsx`, ligar a validação: erros em texto com `aria-invalid` e `aria-describedby`, foco no primeiro erro, revalidação ao mudar e dados mantidos
- [X] T069 [US4] Em `src/sections/contact/booking-form.tsx`, abrir o WhatsApp de forma síncrona na confirmação e trocar o formulário pelo aviso de [contracts/whatsapp.md](./contracts/whatsapp.md#após-confirmar-o-pedido), com foco e anúncio, "Abrir o WhatsApp de novo" e "Alterar pedido"
- [X] T070 [US4] Em `src/sections/contact/booking-form.tsx`, manter o botão desativado até a página estar pronta, incluir o aviso `noscript` com contato direto e informar o uso dos dados com link para `#privacidade`
- [X] T071 [US4] Integrar o formulário em `src/sections/contact/contact-section.tsx`, abaixo dos dados no celular e ao lado deles em telas grandes
- [X] T072 [US4] Executar todas as situações da etapa 4 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: os dois caminhos de contato funcionam

---

## Phase 8: User Story 6 - Conhecer os produtos (Priority: P3)

**Goal**: o tutor descobre a loja e consulta um produto

**Independent Test**: escolher um produto e abrir a mensagem com seu nome

- [X] T073 [P] [US6] Selecionar de 4 a 8 fotos de produtos sem marca visível, salvar em `src/assets/images/` como `product-<id>.jpg` e registrar em `src/assets/images/CREDITS.md`
- [X] T074 [US6] Criar `src/content/products.ts` com um produto por foto. Regras: `data-model.md` → `Product.id`, `Product.name`, `Product.usage`, `Product.priceInCents`, `Product.image`
- [X] T075 [P] [US6] Criar `src/sections/products/product-card.tsx` com foto, `h3`, indicação, preço e contato secundário com a origem `product`
- [X] T076 [US6] Criar `src/sections/products/products-section.tsx` com âncora `produtos`, aviso de que a venda é na loja física e grade que começa em uma coluna em 320 px
- [X] T077 [US6] Integrar os produtos após Depoimentos: chave `products` em `src/types/content.ts` e `src/content/index.ts`, seção em `src/pages/home-page.tsx` e item em `src/components/layout/navigation.ts`. Regras: `data-model.md` → `HomeContent.products`
- [X] T078 [US6] Conferir os produtos na etapa 2 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: serviços e produtos têm contato próprio

---

## Phase 9: User Story 7 - Tirar uma dúvida (Priority: P3)

**Goal**: as dúvidas comuns são respondidas na página

**Independent Test**: achar a resposta sobre animal medroso, vacinas e cancelamento

- [X] T079 [P] [US7] Criar `src/content/faq.ts` com os temas de CR-008, sem contradizer preços, duração e horários já publicados. Regras: `data-model.md` → `FaqItem.id`, `FaqItem.question`, `FaqItem.answer`
- [X] T080 [P] [US7] Criar `src/sections/faq/faq-section.tsx` com âncora `perguntas`, `details` e `summary` com área de toque de 44 px e indicador de estado, e contato com a origem `question` ao final
- [X] T081 [US7] Integrar as perguntas entre Produtos e Contato: chave `faq` em `src/types/content.ts` e `src/content/index.ts`, seção em `src/pages/home-page.tsx` e item em `src/components/layout/navigation.ts`. Regras: `data-model.md` → `HomeContent.faq`
- [X] T082 [US7] Conferir o item 3 da etapa 3 de `specs/001-petshop-home/quickstart.md` e corrigir o que falhar

**Checkpoint**: as dez seções estão na ordem da spec

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: ajustes que só podem ser avaliados com a página completa

### Ajustes

- [X] T083 Revisar a página em 320, 360, 768 e 1280 px e com zoom de 200%, conforme a etapa 6 de `specs/001-petshop-home/quickstart.md`, e corrigir em `src/sections/` e `src/components/`
- [X] T084 Revisar em `src/sections/` e `src/components/` a unidade visual: hierarquia, espaçamento, variantes e CTA primário como ação de maior destaque
- [X] T085 Conferir em `dist/index.html` um único `h1`, títulos sem salto de nível, âncoras de [contracts/page.md](./contracts/page.md#âncoras) e metadados dentro dos limites, e corrigir em `src/lib/seo.ts` ou nas seções
- [ ] T086 Executar a etapa 7 de `specs/001-petshop-home/quickstart.md`: teclado, menu, auditoria automática nos três estados, leitor de tela e movimento reduzido; corrigir em `src/`. Se o NVDA não puder ser usado por quem executa, registrar como pendência do responsável
  - Pendente para o responsável: percorrer a página com o NVDA. Teclado, menu, auditoria automática nos três estados e movimento reduzido foram conferidos sem falhas.
- [X] T087 Executar a etapa 8 de `specs/001-petshop-home/quickstart.md`, sem JavaScript, e corrigir em `src/`
- [X] T088 Otimizar imagens em `src/content/` e `src/components/shared/responsive-image.tsx`: larguras e `sizes` conforme o espaço ocupado, foto da Hero em até 150 kB no celular e as demais com carregamento adiado
- [X] T089 Medir `dist/` com a etapa 9 de `specs/001-petshop-home/quickstart.md` e corrigir até atingir as metas, com até 130 kB de JavaScript comprimido
- [X] T090 Executar a etapa 10 de `specs/001-petshop-home/quickstart.md`, verificar se `style-src` funciona sem `'unsafe-inline'` e, se funcionar, retirar de `scripts/prerender.ts` e de `specs/001-petshop-home/contracts/page.md`

### Revisão final

- [X] T091 Ler a página inteira e corrigir em `src/content/` textos genéricos, promessas sem prova, contradições e dados demonstrativos sem aviso, conforme AC-006
- [X] T092 Remover de `src/`, `public/` e `package.json` arquivos, componentes, tokens e dependências sem uso
- [X] T093 Atualizar `README.md` com a situação das etapas, as tecnologias e os comandos para rodar
- [X] T094 Rodar em `package.json` os comandos `typecheck`, `lint`, `format:check` e `build`, além de `npm audit`, e repetir no `preview` as etapas 1 a 5 de `specs/001-petshop-home/quickstart.md` após os ajustes
- [X] T095 Conferir AC-001 a AC-008 de `specs/001-petshop-home/spec.md` e informar o resultado de cada um

### Depende do responsável

- [ ] T096 Trocar em `src/content/business.ts` o WhatsApp e o telefone por números próprios ou comprovadamente sem uso e confirmar que "Vila Focinho" não é um negócio real
- [ ] T097 Escolher a hospedagem, definir nela `VITE_SITE_URL` e configurar os cabeçalhos de `specs/001-petshop-home/contracts/page.md`
- [ ] T098 Fazer com cinco pessoas o teste da etapa 11 de `specs/001-petshop-home/quickstart.md` e registrar o resultado em `README.md`, sem dados pessoais

---

## Dependencies & Execution Order

### Phase Dependencies

```text
Setup ──► Base ──► US1 ──┬──► US2 ──┬──► US3
                         │          └──────────┐
                         ├──► US5 ─────────────┴──► US4
                         ├──► US6
                         └──► US7

Todas as histórias ──► Ajustes ──► Revisão final ──► Responsável
```

### User Story Dependencies

- **US1**: depende só da Base. Cria cabeçalho e navegação, que as outras completam.
- **US2, US5, US6 e US7**: dependem da US1 e não dependem entre si.
- **US3**: usa os serviços da US2 nos depoimentos.
- **US4**: usa os serviços da US2 e a seção de contato da US5.

### Within Each User Story

Fotos, conteúdo, cartões, seção, integração e verificação, nessa ordem.

### Arquivos compartilhados

As tarefas de integração T040, T046, T057, T063, T077 e T081 alteram `home-page.tsx`, e a maioria também
altera `navigation.ts`, `types/content.ts` e `content/index.ts`. Mesmo com histórias em paralelo, elas
devem ser feitas uma por vez. O mesmo vale para `CREDITS.md`, em T033, T050 e T073.

### Parallel Opportunities

- **Setup**: T004 a T007, após T003
- **Base**: T014 e T015; T018 a T020, após T015; T021 a T024
- **Histórias**: conteúdo e cartão de cada seção; as três seções da US3 até a integração

---

## Parallel Examples

```text
Base:  T021 section.tsx | T022 responsive-image.tsx | T023 demo-notice.tsx | T024 rating.tsx
US1:   T033 foto da Hero | T036 navigation.ts | T039 mobile-contact-bar.tsx
US2:   T043 services.ts | T044 service-card.tsx
US3:   T048 differentiators.ts | T049 differentiators-section.tsx | T050 fotos |
       T052 team-member-card.tsx | T054 testimonials.ts | T055 testimonial-card.tsx
US5:   T059 opening-hours.tsx, sem par nesta fase
US4:   sem par, pois cada tarefa usa o resultado da anterior
US6:   T073 fotos | T075 product-card.tsx
US7:   T079 faq.ts | T080 faq-section.tsx
```

---

## Implementation Strategy

### MVP First

1. Concluir Setup, Base e US1, de T001 a T042.
2. Parar e conferir a primeira tela e o WhatsApp no celular.

O MVP serve para demonstração. A publicação depende da Revisão final e das tarefas do responsável.

### Incremental Delivery

| Entrega | Tarefas | Resultado |
| --- | --- | --- |
| 1 | T001 a T042 | Proposta clara e contato |
| 2 | T043 a T047 | Serviços com preço |
| 3 | T048 a T058 | Provas de confiança |
| 4 | T059 a T072 | Localização e pedido de agendamento |
| 5 | T073 a T082 | Produtos e perguntas |
| 6 | T083 a T095 | Qualidade verificada |
| 7 | T096 a T098 | Pronto para publicar |

---

## Notes

- Uma tarefa só é marcada como concluída depois de conferida.
- Uma verificação que não pôde ser feita fica desmarcada, com o motivo informado.
- Commits por tarefa ou grupo pequeno, quando o responsável pedir.
- Mudança de escopo volta para a spec antes de virar código.
