<!--
Sync Impact Report (rascunho para revisão; remover antes do commit)

- Versão: template sem versão → 1.0.0 (primeira adoção)
- Princípios modificados: nenhum (todos os placeholders foram substituídos)
- Princípios adicionados:
  I. Objetivo de Negócio em Cada Funcionalidade
  II. Confiança com Prova Visível
  III. Conversão e CTAs Estratégicos
  IV. Mobile-First
  V. Clareza e Consistência Visual
  VI. Conteúdo Específico e Real
  VII. SEO Local e Estrutura Semântica
  VIII. Acessibilidade como Requisito
  IX. Performance como Qualidade
  X. Código Limpo e Simplicidade
- Seções adicionadas: Restrições do Projeto; Fluxo de Desenvolvimento e Critérios de Qualidade
- Seções removidas: nenhuma
- TODOs pendentes: nenhum
-->

# Petshop Constitution

Esta constituição define as regras obrigatórias de produto, UX, UI, conteúdo e implementação do
site do petshop. Ela é a base da especificação, do plano, das tarefas e do código.

O site existe para transformar visitantes em contatos e clientes. Um site bonito, mas lento,
confuso ou ruim no celular, é um fracasso.

**DEVE** e **NÃO DEVE** indicam obrigação. **PODE** indica opção.

## Core Principles

### I. Objetivo de Negócio em Cada Funcionalidade

- Cada página, seção e funcionalidade DEVE declarar na spec o objetivo de negócio que atende:
  gerar contato, construir confiança, responder a uma dúvida que impede a compra ou atrair busca
  local.
- O que não tiver objetivo declarado NÃO DEVE ser construído.
- Quando duas soluções competirem, DEVE prevalecer a que mais ajuda o visitante a entrar em contato.

**Por quê**: cada item sem função disputa atenção com o que gera resultado e aumenta o custo de
manutenção.

### II. Confiança com Prova Visível

- A primeira tela DEVE mostrar, sem rolagem no celular, quem é o petshop, o que oferece, onde
  atende e como entrar em contato.
- Toda afirmação de qualidade DEVE vir acompanhada de prova próxima a ela, como avaliação, foto,
  equipe com função e qualificação, número verificável, política ou processo de atendimento.
- Afirmações sem prova, como "o melhor da cidade", NÃO DEVEM ser publicadas.
- Endereço, telefone e horário de funcionamento DEVEM ser fáceis de encontrar em todas as páginas.

**Por quê**: o tutor entrega um animal querido a desconhecidos. Confiança não se presume, se
demonstra.

### III. Conversão e CTAs Estratégicos

- Cada página DEVE ter um único CTA primário, visível na primeira tela e repetido nos pontos de
  decisão, como após serviços, preços e avaliações.
- No celular, um caminho de contato DEVE permanecer acessível durante toda a rolagem, sem cobrir
  conteúdo.
- O texto do CTA DEVE dizer o que acontece ao clicar, como "Agendar banho pelo WhatsApp". Textos
  como "Saiba mais" ou "Clique aqui" NÃO DEVEM ser usados em CTAs primários.
- Ações secundárias DEVEM ter menos destaque visual que o CTA primário.
- Formulários DEVEM pedir apenas os dados necessários para o próximo passo e informar claramente
  sucesso, erro e o que acontece depois.

**Por quê**: um visitante convencido que não encontra como agir é um cliente perdido.

### IV. Mobile-First

- Layout, conteúdo e interação DEVEM ser projetados primeiro para telas de 360 px e depois
  ampliados.
- Nenhuma página PODE ter rolagem horizontal ou perder conteúdo e função essencial a partir de
  320 px de largura.
- Alvos de toque principais DEVEM ter pelo menos 44 × 44 px.
- Telefone, WhatsApp e endereço DEVEM abrir o aplicativo correspondente com um toque.
- Nenhuma função PODE depender de passar o mouse.

**Por quê**: a busca por um serviço local costuma acontecer no celular, com pressa e com uma mão.

### V. Clareza e Consistência Visual

- Quando estética e compreensão entrarem em conflito, a compreensão DEVE prevalecer.
- Cores, tipografia, espaçamentos, bordas e sombras DEVEM vir de um conjunto central de tokens.
  Valores avulsos NÃO DEVEM ser usados.
- Elementos com a mesma função DEVEM ter a mesma aparência e o mesmo comportamento em todo o site.
- Cada seção DEVE comunicar uma ideia principal, com hierarquia visível entre título, apoio e ação.
- Animações e enfeites DEVEM orientar, dar retorno ou reforçar a marca. Caso contrário, NÃO DEVEM
  existir.

**Por quê**: consistência transmite profissionalismo e reduz o esforço de quem usa o site.

### VI. Conteúdo Específico e Real

- Lorem ipsum, textos provisórios, imagens de preenchimento e links sem destino NÃO DEVEM existir
  em uma entrega.
- Descrições de serviço DEVEM informar o que está incluído, para quem é e como contratar. Preço e
  duração, ou o motivo de variarem, DEVEM ser informados.
- Um texto que serviria a qualquer outro petshop sem alteração DEVE ser reescrito.
- Os textos DEVEM usar português do Brasil, linguagem direta e o vocabulário do tutor.
- Imagens DEVEM ter relação direta com o conteúdo, boa qualidade e licença de uso válida.

**Por quê**: conteúdo genérico parece abandono e destrói a confiança que o design tenta construir.

### VII. SEO Local e Estrutura Semântica

- Cada página DEVE ter título e meta descrição únicos, um único `h1` e títulos em ordem
  hierárquica.
- O HTML DEVE usar elementos semânticos conforme sua função, como `header`, `nav`, `main`,
  `section`, `button` e `a`.
- Nome, endereço e telefone DEVEM ser idênticos em todo o site e nos dados estruturados.
- O site DEVE publicar dados estruturados de negócio local, sitemap, URL canônica e metadados de
  compartilhamento.
- Serviço, cidade e bairro DEVEM aparecer de forma natural. Repetição artificial de palavras-chave
  NÃO DEVE ser usada.
- O conteúdo principal DEVE estar no HTML inicial, sem depender de JavaScript para aparecer.

**Por quê**: ser encontrado por quem está perto é a principal fonte de clientes de um petshop.

### VIII. Acessibilidade como Requisito

- Todas as páginas DEVEM atender à WCAG 2.2 nível AA.
- Toda função DEVE ser operável por teclado, com foco visível e ordem lógica.
- Texto normal DEVE ter contraste mínimo de 4,5:1. Texto grande e componentes de interface, 3:1.
- Imagens informativas DEVEM ter texto alternativo útil. Imagens decorativas DEVEM ter `alt` vazio.
- Campos DEVEM ter rótulo visível, e erros DEVEM ser descritos em texto, nunca só por cor.
- A preferência por movimento reduzido DEVE ser respeitada.

**Por quê**: uma barreira de acesso exclui pessoas e clientes. Corrigir no fim custa mais que
construir certo.

### IX. Performance como Qualidade

- Cada página DEVE atingir, em perfil móvel, LCP de até 2,5 s, CLS de até 0,1 e INP de até 200 ms.
- Antes de haver dados reais de uso, a verificação DEVE usar o Lighthouse móvel, com nota mínima de
  90 em Performance.
- Imagens DEVEM ter dimensões declaradas, formato moderno e tamanho adequado à tela. As que ficam
  fora da primeira tela DEVEM ter carregamento adiado.
- Scripts, fontes e serviços de terceiros DEVEM ter o benefício justificado no plano.
- Uma página fora das metas NÃO está pronta, mesmo que esteja visualmente concluída.

**Por quê**: lentidão faz o visitante sair antes de ver a oferta.

### X. Código Limpo e Simplicidade

- A solução DEVE ser a mais simples que atenda à spec com qualidade profissional. Abstrações para
  necessidades futuras hipotéticas NÃO DEVEM ser criadas.
- Cada arquivo, componente e função DEVE ter uma responsabilidade clara e um nome que a revele.
- Conteúdo e dados do negócio DEVEM ficar separados da apresentação e ter uma única fonte.
- Lógica e estrutura repetidas com o mesmo significado DEVEM ser reunidas em um só lugar.
- Código morto, código comentado, `console.log` de depuração e valores sem explicação NÃO DEVEM ser
  entregues.
- Hacks e improvisos NÃO DEVEM ser aceitos. A causa do problema DEVE ser corrigida.
- Cada dependência nova DEVE ser justificada no plano, com o motivo de a plataforma não bastar.

**Por quê**: simplicidade não é falta de acabamento. É o que permite evoluir o site sem quebrá-lo.

## Restrições do Projeto

- **Sem testes automatizados**: o projeto NÃO DEVE conter testes unitários, de integração ou de
  ponta a ponta, nem dependências, configurações ou tarefas de teste. Verificação de tipos, lint,
  formatação e auditorias sob demanda, como o Lighthouse, não são testes automatizados e PODEM ser
  usadas.
- **Petshop fictício**: nomes, contatos, avaliações e números são dados de demonstração. Eles DEVEM
  ser específicos e plausíveis, e o site DEVE informar de forma visível que são demonstrativos. Eles
  NÃO DEVEM usar dados de pessoas ou empresas reais. Antes de qualquer uso comercial, DEVEM ser
  trocados por informações e provas verdadeiras.
- **Tecnologia**: a escolha pertence ao plano e DEVE ser justificada por estes princípios.
- **Privacidade**: o site DEVE coletar o mínimo de dados pessoais, informar a finalidade e respeitar
  a LGPD. Segredos e credenciais NÃO DEVEM entrar no repositório.

## Fluxo de Desenvolvimento e Critérios de Qualidade

O trabalho DEVE seguir a ordem constituição, especificação, plano, tarefas e implementação.

- **Especificação**: DEVE conter o objetivo de negócio e critérios de aceitação verificáveis por
  uma pessoa.
- **Plano**: DEVE conferir cada princípio e registrar as dependências e exceções justificadas.
- **Tarefas**: DEVEM apontar para um requisito da spec e NÃO DEVEM incluir testes automatizados.

Como não há testes automatizados, a verificação manual é obrigatória. Uma entrega só está pronta
quando:

1. Os critérios de aceitação da spec foram conferidos no navegador.
2. As páginas foram revisadas em 360 px, 768 px e 1280 px, sem quebra em 320 px.
3. Todos os CTAs, links e formulários foram acionados e levam ao destino correto.
4. A navegação completa por teclado funciona, e uma auditoria de acessibilidade não aponta violações
   de nível A ou AA.
5. As metas do princípio IX foram medidas e atingidas.
6. Os textos foram lidos por completo, sem conteúdo provisório ou genérico.
7. O build termina sem erros, e o console do navegador não mostra erros.

## Governance

- **Precedência**: esta constituição prevalece sobre as demais práticas e documentos do projeto. Se
  uma spec, um plano ou uma tarefa entrar em conflito com ela, o documento em conflito DEVE ser
  corrigido.
- **Emendas**: toda mudança DEVE ser feita neste arquivo, com motivo, impacto nos documentos
  existentes, aprovação do responsável pelo projeto e atualização da versão e da data.
- **Versionamento**: MAJOR para remoção ou redefinição incompatível de princípio; MINOR para
  princípio ou seção nova, ou ampliação relevante; PATCH para esclarecimentos e correções de texto.
- **Conformidade**: DEVE ser conferida ao concluir o plano, antes de implementar e antes de aceitar
  cada entrega.
- **Exceções**: DEVEM ser registradas no plano com o princípio afetado, o motivo, a alternativa mais
  simples rejeitada e a condição para encerrá-la. Exceção não registrada é violação.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
