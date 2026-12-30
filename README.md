# Petshop com Spec-Driven Development

Projeto de estudo: construir o site de um petshop fictício escrevendo as decisões **antes** do código, com o [GitHub Spec Kit](https://github.com/github/spec-kit) e o Claude Code.

O foco não é só o site pronto. É mostrar o caminho: cada etapa deixa um arquivo neste repositório, e dá para acompanhar como uma ideia vira código.

> **Situação atual:** a home está implementada e conferida no navegador. Antes de publicar, faltam as [decisões do responsável](specs/001-petshop-home/tasks.md#depende-do-responsável), como o número de WhatsApp e a hospedagem.

> [!IMPORTANT]
> **Este repositório mostra o que estou aprendendo, e não um modelo para copiar.** Para praticar todas as etapas no curso, a home inteira passou por um ciclo só. Em um projeto real, o caminho recomendado é desenvolver em blocos: a constituição é feita uma vez, e cada funcionalidade, como um login, tem a sua própria spec, plano, tarefas e implementação. A [documentação do Spec Kit](https://github.com/github/spec-kit#spec-driven-development) explica esse fluxo.

## O que é SDD

**SDD** significa _Spec-Driven Development_, ou desenvolvimento guiado por especificação.

Quando pedimos "crie um agendamento" a uma IA, ela decide sozinha tudo o que não dissemos. Duas pessoas podem marcar o mesmo horário? Até quando dá para cancelar? O código funciona, mas talvez não faça o que queríamos.

No SDD, essas respostas são escritas primeiro, em uma **spec**: um documento que diz o que construir e por quê. O plano, as tarefas e o código partem dela.

| Pedindo direto                 | Com SDD                                      |
| ------------------------------ | -------------------------------------------- |
| A IA preenche as lacunas       | As dúvidas são respondidas antes             |
| A decisão se perde na conversa | A decisão fica em um arquivo, com histórico  |
| "Parece pronto"                | O código é comparado com o que foi combinado |

Para mudanças pequenas, como trocar uma cor, pedir direto continua sendo o melhor caminho.

## As etapas

| Etapa         | Comando                 | O que responde                          | Situação |
| ------------- | ----------------------- | --------------------------------------- | -------- |
| Constituição  | `/speckit-constitution` | Quais regras valem para o projeto todo? | Feita    |
| Especificação | `/speckit-specify`      | O que construir, e por quê?             | Feita    |
| Dúvidas       | `/speckit-clarify`      | O que ficou vago?                       | A fazer  |
| Plano         | `/speckit-plan`         | Como construir, e com qual tecnologia?  | Feita    |
| Tarefas       | `/speckit-tasks`        | Em que ordem?                           | Feita    |
| Análise       | `/speckit-analyze`      | Os documentos combinam entre si?        | A fazer  |
| Código        | `/speckit-implement`    | Executar as tarefas                     | Feita    |
| Conferência   | `/speckit-converge`     | O código faz o que a spec pede?         | A fazer  |

A tecnologia só foi escolhida no plano, depois que o problema estava claro.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS e shadcn/ui. O HTML completo é gerado no build, e o resultado é um site estático. Os motivos de cada escolha estão em [research.md](specs/001-petshop-home/research.md).

## Como rodar

É preciso ter o Node.js 24 (mínimo 22.19). Antes do primeiro comando, copie `.env.example` para `.env.local`.

| Comando             | O que faz                                      |
| ------------------- | ---------------------------------------------- |
| `npm ci`            | Instala as dependências                        |
| `npm run dev`       | Abre o site em modo de desenvolvimento         |
| `npm run build`     | Gera o site final em `dist/`                   |
| `npm run preview`   | Mostra o site final em `http://localhost:4173` |
| `npm run typecheck` | Confere os tipos                               |
| `npm run lint`      | Procura erros comuns e de acessibilidade       |
| `npm run format`    | Formata os arquivos                            |

O roteiro de conferência manual está em [quickstart.md](specs/001-petshop-home/quickstart.md).

## Onde está cada coisa

```text
.claude/skills/              comandos do Spec Kit para o Claude Code
.specify/memory/             constituição do projeto
.specify/templates/          modelos dos documentos
specs/                       spec, plano e tarefas
src/content/                 textos, preços e contatos do site
src/sections/                uma pasta por seção da página
src/components/              peças compartilhadas
scripts/prerender.ts         gera o HTML final
```

## Como acompanhar

Leia nesta ordem: `constitution.md`, `spec.md`, `plan.md`, `tasks.md` e, por fim, o código.

## O que aprendi

Vou registrar aqui o que funcionou, o que não funcionou e as falhas que as etapas de análise e conferência encontrarem.

## Aviso

O petshop é fictício. Nomes, avaliações e contatos do site são dados de demonstração. As fotos têm licença aberta, com os [créditos registrados](src/assets/images/CREDITS.md).

## Referências

- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [Documentação do Spec Kit](https://github.github.io/spec-kit/)
