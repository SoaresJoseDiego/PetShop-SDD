# Contrato: Página

O que a página expõe a visitantes, buscadores e navegadores.

## Âncoras

São endereços públicos. Mudar um deles quebra links já compartilhados.

| Seção | Elemento | Âncora |
| --- | --- | --- |
| Cabeçalho | `header` | Sem âncora |
| Principal | `section` com o único `h1` | `#inicio` |
| Serviços | `section` | `#servicos` |
| Diferenciais | `section` | `#diferenciais` |
| Sobre | `section` | `#sobre` |
| Depoimentos | `section` | `#depoimentos` |
| Produtos | `section` | `#produtos` |
| Perguntas | `section` | `#perguntas` |
| Contato | `section` | `#contato` |
| Rodapé | `footer` | `#privacidade` no aviso de privacidade |

Cada `section` recebe o nome do próprio `h2`, ou do `h1` na Principal. As seções ficam em `main`, e o
primeiro item focável da página é "Pular para o conteúdo".

## Metadados

| Item | Regra |
| --- | --- |
| Idioma | `pt-BR` |
| Título | Serviço, bairro, cidade e nome, com até 60 caracteres |
| Descrição | Oferta, local e forma de contato, com até 155 caracteres |
| URL canônica | `VITE_SITE_URL` |
| Compartilhamento | Open Graph e cartão grande, com imagem de 1200 × 630 px e endereço absoluto |
| Dados estruturados | JSON-LD `PetStore` com nome, descrição, URL, imagem, telefone, endereço e horários |
| Indexação | `noindex` enquanto `VITE_SITE_INDEXABLE` não for `true` |

- Avaliações não entram nos dados estruturados.
- No JSON-LD, `<` é escapado para impedir o fechamento da tag.
- `robots.txt` e `sitemap.xml` são gerados no build. O `robots.txt` não bloqueia a página, para que o
  buscador consiga ler o `noindex`.

## Configuração pública

| Variável | Obrigatória | Exemplo |
| --- | --- | --- |
| `VITE_SITE_URL` | Sim, no build | `https://exemplo.com.br` |
| `VITE_SITE_INDEXABLE` | Não | `false` |

Variáveis `VITE_` ficam visíveis no navegador e nunca guardam segredos. O build falha se
`VITE_SITE_URL` estiver ausente ou não for uma URL HTTPS válida. `http://localhost` é aceito.

## Segurança

Política de conteúdo inserida no HTML pelo build, antes de qualquer recurso:

```text
default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data:; font-src 'self'; connect-src 'self';
form-action 'none'; base-uri 'none'
```

`form-action 'none'` também impede que o pedido saia pela URL se o JavaScript falhar.

Cabeçalhos a configurar na hospedagem:

| Cabeçalho | Valor |
| --- | --- |
| `Content-Security-Policy` | `frame-ancestors 'none'` |
| `Strict-Transport-Security` | `max-age=31536000` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

Regras de código:

- `dangerouslySetInnerHTML`, `eval` e scripts de terceiros não são usados.
- Links externos abrem em nova aba com `rel="noopener noreferrer"`.
- Dados do pedido não vão para log, armazenamento local ou URL da própria página.
- O mapa é um link externo. Não há mapa incorporado.
