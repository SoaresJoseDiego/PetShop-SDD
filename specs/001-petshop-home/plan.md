# Implementation Plan: Home do Petshop

**Branch**: `feature/001-petshop-home` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Página única e estática que leva o tutor a pedir um agendamento pelo WhatsApp. É feita em React com
Vite, TypeScript, Tailwind CSS e shadcn/ui.

O HTML completo é gerado no build, para que conteúdo e contatos apareçam antes do JavaScript. O
conteúdo fica em arquivos tipados, separado da apresentação, com uma única entrada que poderá ser
trocada por um CMS.

## Technical Context

**Language/Version**: TypeScript 7.1 em modo `strict`; Node.js 24 LTS no desenvolvimento e no build

**Primary Dependencies**: React 19.3, Vite 8.4, Tailwind CSS 4.3, shadcn/ui (CLI 4.24, base Base UI)

**Storage**: N/A. O conteúdo fica no código, e o pedido existe só na memória da página

**Testing**: sem testes automatizados, por regra da constituição. Verificação manual por
[quickstart.md](./quickstart.md), com checagem de tipos, lint e auditorias sob demanda

**Target Platform**: navegadores modernos, conforme o alvo padrão do Vite; hospedagem estática com HTTPS

**Project Type**: site estático pré-renderizado

**Performance Goals**: em perfil móvel, LCP até 2,5 s, CLS até 0,1, INP até 200 ms e Lighthouse de 90 ou
mais

**Constraints**: WCAG 2.2 AA; funcional a partir de 320 px; conteúdo e contato sem JavaScript; até
130 kB de JavaScript comprimido; nenhum script de terceiros

**Scale/Scope**: 1 página, 10 seções e 1 formulário de 5 campos

As escolhas e alternativas estão em [research.md](./research.md). O limite de JavaScript parte da
medição de um protótipo com React e os componentes interativos previstos: 106 kB.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano atende | Antes | Depois |
| --- | --- | --- | --- |
| I. Objetivo de negócio | Só existem as seções e os componentes previstos na spec | Passa | Passa |
| II. Prova visível | `Differentiator` exige `proof`; nota e depoimentos têm aviso demonstrativo | Passa | Passa |
| III. Conversão | Um CTA primário, barra fixa no celular e mensagens por origem | Passa | Passa |
| IV. Mobile-first | Estilos partem do celular; áreas de toque de 44 px | Passa | Passa |
| V. Consistência | Tokens centrais e variantes únicas por componente | Passa | Passa |
| VI. Conteúdo real | Tipos exigem os campos de conteúdo; leitura completa antes do aceite | Passa | Passa |
| VII. SEO local | HTML pré-renderizado, metadados e JSON-LD da mesma fonte | Passa | Passa |
| VIII. Acessibilidade | HTML nativo, Base UI, lint `jsx-a11y` e revisão manual | Passa | Passa |
| IX. Performance | Imagens geradas no build, uma fonte local e limite de JavaScript | Passa | Passa |
| X. Simplicidade | Sem roteador, estado global, biblioteca de formulário ou camada de dados | Passa | Passa |
| Sem testes automatizados | Nenhuma dependência ou tarefa de teste | Passa | Passa |

Nenhuma violação.

### Dependências justificadas

React, Vite, TypeScript, Tailwind CSS e shadcn/ui foram definidos pelo projeto. As demais:

| Dependência | Por que a plataforma não basta |
| --- | --- |
| `@base-ui/react`, `class-variance-authority`, `cn` | Usadas pelo código que o shadcn/ui gera |
| `lucide-react` | Ícones consistentes; só os usados entram no build |
| `@fontsource-variable/figtree` | Fonte no próprio site, sem terceiros |
| `vite-imagetools`, `sharp` | Formatos e tamanhos de imagem gerados no build |
| `oxlint` | Lint compatível com TypeScript 7, com regras de acessibilidade |
| `prettier`, `prettier-plugin-tailwindcss` | Formatação e ordem de classes uniformes |

A fonte Geist e os pacotes `shadcn` e `tw-animate-css`, que o CLI instala, são removidos por falta de uso.

## Project Structure

### Documentation (this feature)

```text
specs/001-petshop-home/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── page.md
│   └── whatsapp.md
├── checklists/
│   └── requirements.md
└── tasks.md             # criado por /speckit-tasks
```

### Source Code (repository root)

```text
index.html                      # molde com os pontos de inserção do build
components.json                 # configuração do shadcn/ui
vite.config.ts
.env.example
public/                         # favicon e imagem de compartilhamento
scripts/
└── prerender.ts                # insere HTML, metadados e CSP; gera robots e sitemap
src/
├── main.tsx                    # entrada do navegador
├── entry-server.tsx            # entrada da pré-renderização
├── env.d.ts                    # tipos de variáveis e imagens
├── assets/images/              # fotos originais e CREDITS.md
├── content/                    # dados do negócio
│   ├── index.ts                # reúne tudo em homeContent
│   ├── business.ts
│   ├── hero.ts
│   ├── services.ts
│   ├── differentiators.ts
│   ├── about.ts
│   ├── testimonials.ts
│   ├── products.ts
│   └── faq.ts
├── types/
│   └── content.ts
├── lib/                        # funções puras, sem React
│   ├── whatsapp.ts             # mensagens e endereço
│   ├── booking.ts              # validação do pedido
│   ├── format.ts               # preço, duração, data e horário
│   ├── contact-links.ts        # ligação, e-mail e mapa
│   ├── seo.ts                  # metadados e JSON-LD
│   └── utils.ts                # cn, criado pelo shadcn/ui
├── styles/
│   └── globals.css             # tokens e estilos base
├── components/
│   ├── ui/                     # shadcn/ui
│   ├── shared/                 # peças usadas por duas ou mais seções
│   └── layout/                 # estrutura ao redor das seções
├── sections/                   # uma pasta por seção
│   ├── hero/
│   ├── services/
│   ├── differentiators/
│   ├── about/
│   ├── testimonials/
│   ├── products/
│   ├── faq/
│   └── contact/
└── pages/
    └── home-page.tsx           # compõe layout e seções
```

**Structure Decision**: projeto único. Arquivos usam `kebab-case`; componentes, `PascalCase`. Cada
arquivo exporta um componente principal com exportação nomeada, e imports usam o alias `@/`.

## Arquitetura

### Camadas e dependências

```text
content ──► pages ──► layout e sections ──► shared ──► ui
                              │
                              └──► lib e types
```

- Cada camada só importa das que estão à sua direita ou abaixo.
- `home-page.tsx` recebe `HomeContent` e entrega a cada seção só os dados de que ela precisa.
- Seções não importam de `content/` nem de outras seções.
- `content/` é lido apenas pelas duas entradas da aplicação e pela geração de SEO.

### Seções

A ordem é a da spec. As âncoras estão em [contracts/page.md](./contracts/page.md).

| Seção | Componentes | Estado no navegador |
| --- | --- | --- |
| Header | `layout/site-header`, `layout/mobile-nav` | Menu aberto ou fechado |
| Hero | `sections/hero/hero-section` | Nenhum |
| Serviços | `services-section`, `service-card` | Nenhum |
| Diferenciais | `differentiators-section` | Nenhum |
| Sobre | `about-section`, `team-member-card` | Nenhum |
| Depoimentos | `testimonials-section`, `testimonial-card` | Nenhum |
| Produtos | `products-section`, `product-card` | Nenhum |
| FAQ | `faq-section` com `<details>` | Do próprio HTML |
| Contato | `contact-section`, `contact-details`, `booking-form` | Pedido de agendamento |
| Footer | `layout/site-footer` | Nenhum |
| Barra do celular | `layout/mobile-contact-bar` | Nenhum |

O menu não abre sem JavaScript. Nesse caso, a navegação do rodapé cobre a função.

### Componentes reutilizáveis

- **`ui/`**: `button`, `card`, `sheet`, `field`, `input` e `native-select`, com o apoio `label`. Podem ser adaptados aos tokens, mas não conhecem o petshop.
- **`shared/`**:
  - `section`: `section` semântica, largura, espaçamento, título e âncora
  - `whatsapp-link`: único componente que abre o WhatsApp
  - `responsive-image`: único componente que renderiza fotos
  - `rating`: nota em texto, com estrelas decorativas
  - `opening-hours`: horários no contato e no rodapé
  - `demo-notice`: aviso de dado demonstrativo
  - `price-tag`: preço em serviços e produtos
- Um componente vai para `shared/` quando a segunda seção precisar dele.
- Variações usam `variant`. Combinações de propriedades booleanas são evitadas.

### Estilos

- Tailwind CSS 4 configurado em `globals.css`, sem arquivo de configuração separado.
- Tokens semânticos do shadcn/ui, como `background`, `primary` e `muted-foreground`, recebem a paleta
  de [research.md](./research.md#8-tipografia-e-cores). Raio, sombra e espaço entre seções também são
  tokens.
- Componentes usam só tokens. Cores literais e valores arbitrários de design não são usados.
- Classes sem prefixo valem para o celular. `md:` e `lg:` ampliam o layout.
- Apenas tema claro. Tokens de tema escuro, gráficos e barra lateral criados pelo CLI são removidos.
- Áreas de toque: o tamanho padrão dos botões e campos é ajustado para 44 px.
- A rolagem reserva espaço para o cabeçalho e a barra fixa. Animações respeitam movimento reduzido.

### Tipagem

As convenções e entidades estão em [data-model.md](./data-model.md). Dados e props compartilham os
mesmos tipos, então um campo ausente no conteúdo interrompe o build.

### Imagens

- Originais com pelo menos 1440 px de largura, licença registrada e import com largura e formato.
- `responsive-image` exige `alt` e `sizes` e sempre declara dimensões.
- A foto da Hero carrega com prioridade alta. As demais usam carregamento adiado.
- Meta de até 150 kB para a foto da Hero no celular.
- A imagem de compartilhamento é um JPEG de 1200 × 630 px em `public/`.

### Formulário

- `booking-form` lê os campos com `FormData` e chama a validação pura de `lib/booking.ts`.
- A validação ocorre ao confirmar. Depois do primeiro erro, cada campo é revalidado ao mudar.
- Erros usam `Field` e `FieldError`, com `aria-invalid` e `aria-describedby`. O foco vai ao primeiro.
- Com dados válidos, o WhatsApp abre na mesma ação do usuário, sem espera, e o formulário dá lugar ao
  aviso de conclusão, anunciado a leitores de tela.
- O botão só é ativado quando a página está pronta. Sem JavaScript, um aviso indica o contato direto.
- A finalidade dos dados aparece junto do botão, com link para o aviso de privacidade.

### SEO, pré-renderização e segurança

`npm run build` executa, em ordem:

1. checagem de tipos
2. build do navegador e build da pré-renderização
3. `prerender.ts`, que insere no HTML a página, os metadados, o JSON-LD e a CSP
4. geração de `robots.txt` e `sitemap.xml`

O build falha se uma etapa falhar ou se um ponto de inserção não existir. Regras de SEO e segurança
estão em [contracts/page.md](./contracts/page.md).

## Evolução futura

| Necessidade | O que muda | O que não muda |
| --- | --- | --- |
| CMS | `content/index.ts` passa a buscar e validar os dados no build | Seções, componentes e tipos |
| Dados dinâmicos | A página recebe os dados de uma busca, com estados de espera e erro | Seções e componentes |
| Painel administrativo | Aplicação separada que grava no CMS ou na API | O site público |
| Novas páginas | Entra um roteador, e a pré-renderização percorre a lista de rotas | Layout, `shared/` e `ui/` |
| Pedido enviado a servidor | O envio vira assíncrono; validação também no servidor | Campos e regras de `lib/booking.ts` |

Nada disso é construído agora. Dados externos precisarão de validação em tempo de execução, que o
TypeScript não oferece.

## Critérios técnicos de qualidade

Uma entrega é aceita quando:

1. `typecheck`, `lint`, `format:check` e `build` terminam sem erros. Regras `jsx-a11y` valem como erro
   no código do projeto. Em `components/ui/`, são desligadas só as que o código gerado pelo shadcn/ui
   aciona por falso positivo.
2. `npm audit` não aponta vulnerabilidade alta ou crítica.
3. O JavaScript comprimido fica em até 130 kB.
4. O HTML gerado contém o `h1`, todas as seções, os metadados e o JSON-LD.
5. O console não mostra erros, inclusive de hidratação e de CSP.
6. Não há componente, dependência ou token sem uso.
7. O roteiro de [quickstart.md](./quickstart.md) foi concluído.

### Validações essenciais

| Tema | Validação | Roteiro |
| --- | --- | --- |
| Responsividade | 320, 360, 768 e 1280 px, e zoom de 200% | Etapa 6 |
| Acessibilidade | Teclado, NVDA, auditoria automática e movimento reduzido | Etapa 7 |
| Fluxos principais | Contato, serviço, produto, pedido e localização | Etapas 1 a 5 |
| Robustez | Página sem JavaScript | Etapa 8 |
| Performance e SEO | Lighthouse móvel, mediana de três medições | Etapa 9 |
| Segurança | CSP, pedidos externos e dados do formulário | Etapa 10 |

## Pendências do responsável

Não impedem a criação das tarefas, mas precisam ser resolvidas antes de publicar:

- número de WhatsApp próprio ou comprovadamente sem uso
- endereço final do site, para `VITE_SITE_URL`
- conferência de que "Vila Focinho" não é um negócio real
- escolha da hospedagem

## Complexity Tracking

Sem violações da constituição a justificar.
