# Research: Home do Petshop

**Data**: 2026-12-29 | **Plano**: [plan.md](./plan.md)

As versões foram consultadas no npm nesta data. O conjunto principal foi montado em um projeto
temporário: instalação, build do cliente, build de pré-renderização e auditoria de dependências
funcionaram sem erros.

## 1. Versões e política de atualização

**Decision**: instalar a última versão estável de cada pacote no início da implementação e fixar o
resultado no `package-lock.json`.

| Pacote | Versão consultada | Papel |
| --- | --- | --- |
| react, react-dom | 19.3.1 | Interface |
| vite | 8.4.6 | Desenvolvimento e build |
| @vitejs/plugin-react | 6.4.0 | React no Vite |
| typescript | 7.1.2 | Tipagem |
| tailwindcss, @tailwindcss/vite | 4.3.5 | Estilos |
| shadcn | 4.24.1 | CLI e estilos base dos componentes |
| @base-ui/react | 1.10.0 | Comportamento acessível dos componentes shadcn |
| lucide-react | 1.96.0 | Ícones |
| vite-imagetools | 12.0.2 | Imagens responsivas no build |
| oxlint | 1.100.0 | Lint |
| prettier | 3.10.3 | Formatação |

**Rationale**: "sempre a última" vale no momento da instalação e em atualizações revisadas. Sem o
lockfile, dois builds do mesmo código poderiam gerar resultados diferentes. Atualizações usam
`npm outdated`, seguidas dos critérios de qualidade do plano.

**Alternatives considered**: faixas abertas ou `latest` no `package.json`, rejeitadas por permitirem
quebras sem revisão.

## 2. Lint: Oxlint no lugar de ESLint

**Decision**: Oxlint com os plugins `react`, `typescript`, `oxc` e `jsx-a11y`.

**Rationale**: `typescript-eslint` 8.79.0 aceita TypeScript abaixo da 6.1, e
`eslint-plugin-jsx-a11y` 6.10.2 aceita ESLint até a 9. Usar ESLint obrigaria a abandonar as versões
mais novas. O Oxlint é o linter do template oficial do Vite e já inclui as regras de acessibilidade.

**Alternatives considered**: ESLint com versões antigas; ESLint ignorando conflitos de dependência.
Ambas contrariam o pedido ou são improviso.

## 3. HTML pronto sem servidor: pré-renderização no build

**Decision**: gerar o HTML no build com a API de SSR do Vite e um script próprio pequeno. O React
assume a página no navegador com `hydrateRoot`. O resultado é uma pasta de arquivos estáticos.

**Rationale**: a constituição exige o conteúdo principal no HTML inicial, e uma aplicação Vite comum
entrega uma página vazia até o JavaScript rodar. O Vite documenta esse caminho. No teste, os endereços
de todas as imagens gerados nos dois builds coincidiram.

**Alternatives considered**:

- **Aplicação só no navegador**: descumpre a constituição e prejudica busca e performance.
- **Next.js ou Astro**: resolvem o problema, mas o projeto pede React com Vite.
- **vite-react-ssg**: acrescenta dependência e roteamento desnecessários para uma página.

**Cuidados**: o HTML gerado e a primeira renderização no navegador precisam ser iguais. Datas atuais e
`window` só podem ser usados depois da montagem.

## 4. Componentes shadcn/ui

**Decision**: usar a base padrão atual, Base UI (`base-nova`), e adicionar somente `button`, `card`,
`badge`, `sheet`, `field`, `input` e `native-select`. O CLI traz `label` e `separator` como apoio.

**Rationale**: é o padrão atual do CLI. O código fica no repositório e pode ser adaptado aos tokens. O
CLI também instala `cn`, publicado pelo shadcn, para combinar classes.

**Alternatives considered**: base Radix, também suportada, mas sem vantagem aqui; instalar todos os
componentes, rejeitado por criar código sem uso.

## 5. Perguntas frequentes com elemento nativo

**Decision**: `<details>` e `<summary>` com os tokens do projeto, em vez do Accordion do shadcn/ui.

**Rationale**: funciona com toque, mouse e teclado sem JavaScript. A spec exige que o conteúdo continue
acessível quando scripts não carregam, e um Accordion fechado esconderia as respostas.

**Alternatives considered**: Accordion do shadcn/ui, rejeitado por esse motivo. É a única troca de um
componente shadcn por elemento nativo.

## 6. Formulário sem biblioteca

**Decision**: formulário com `FormData`, `onSubmit` e uma função pura de validação.

**Rationale**: são cinco campos e nenhum envio a servidor. O WhatsApp precisa abrir dentro da própria
ação do usuário para não ser bloqueado como pop-up, o que pede um fluxo síncrono.

**Alternatives considered**: React Hook Form com Zod. Passa a valer a pena com vários formulários ou
envio a servidor. Hoje seriam duas dependências sem ganho.

## 7. Imagens

**Decision**: `vite-imagetools` gera AVIF, WebP e JPEG em 480, 960 e 1440 px. Um componente único
renderiza `<picture>` com dimensões, `sizes` e carregamento adequado.

**Rationale**: a constituição exige formato moderno, tamanho adequado e dimensões. Fazer isso à mão
geraria muitos arquivos e erros. O pacote atua só no build. É preciso declarar o tipo do import com
`as=picture`, pois o TypeScript não o reconheceu no teste.

**Alternatives considered**: conversão manual; serviço externo de imagens, rejeitado por criar
dependência de terceiros em tempo de uso.

## 8. Tipografia e cores

**Decision**: uma família variável hospedada no próprio site, Figtree, via
`@fontsource-variable/figtree`, no lugar da Geist que o shadcn instala. Paleta de verde profundo,
fundo claro quente e detalhes em âmbar.

**Rationale**: Figtree é legível e acolhedora. Um único arquivo por alfabeto favorece a performance, e
hospedar no site evita enviar dados do visitante a terceiros. Contrastes calculados:

| Combinação | Contraste | Mínimo |
| --- | --- | --- |
| Texto `#16302B` sobre fundo `#FBFAF7` | 13,49 | 4,5 |
| Texto de apoio `#52655F` sobre fundo | 5,94 | 4,5 |
| Texto de apoio sobre superfície `#E6EFEA` | 5,29 | 4,5 |
| Branco sobre CTA `#0F5C4A` | 7,92 | 4,5 |
| Texto `#16302B` sobre âmbar `#F2B84B` | 7,87 | 4,5 |
| Borda de campo `#7A8A84` sobre fundo | 3,47 | 3 |
| Erro `#B3261E` sobre fundo | 6,26 | 4,5 |

**Alternatives considered**: duas famílias de fonte, rejeitadas pelo peso extra; Google Fonts remoto,
rejeitado por privacidade e por depender de terceiros.

## 9. SEO local

**Decision**: metadados e dados estruturados do tipo `PetStore` gerados a partir do mesmo conteúdo que
a página mostra. O build também gera `robots.txt` e `sitemap.xml`. As avaliações demonstrativas não
entram nos dados estruturados.

**Rationale**: uma única fonte garante dados idênticos.

**Indexação**: `VITE_SITE_INDEXABLE` fica desligada por padrão e aplica `noindex`. A estrutura de SEO
fica completa, mas um negócio fictício não aparece na busca como se fosse real. Em uso comercial, basta
ligar a opção.

## 10. Segurança

**Decision**: site estático, sem segredos e sem scripts de terceiros, com política de segurança de
conteúdo (CSP) inserida no HTML pelo build e cabeçalhos definidos na hospedagem.

**Rationale**: não há servidor, login ou banco, então os riscos principais são injeção de conteúdo,
dependências comprometidas e exposição de dados do pedido. As regras estão em
[contracts/page.md](./contracts/page.md).

**Limite conhecido**: `style-src` permite estilos inline, porque os componentes podem criar estilos
durante o uso. Scripts inline continuam bloqueados. Na implementação, a regra deve ser endurecida se o
teste no navegador mostrar que não é necessária.

## 11. Hospedagem

**Decision**: a saída é compatível com qualquer hospedagem estática. A escolha não faz parte desta
entrega.

**Rationale**: nada na spec depende de um provedor. A hospedagem precisa aceitar HTTPS e cabeçalhos
HTTP personalizados.
