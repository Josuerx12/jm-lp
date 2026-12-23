# Site e painel Jônatas Manhães

- **Site:** páginas públicas em `app/(site)`.
- **Painel:** `/painel`, com login em `/login`. Reúne teleprompter, leads, campanhas, chaves de API e usuários. Fica em `app/(painel)`.
- **API de leads:** `POST /api/v1/leads`, usada pelas outras campanhas.

Next.js 16, Prisma 7 com MySQL, next-auth 4, shadcn, zod e react-hook-form.

## Rodar localmente

Requer Node 24 e Docker.

```bash
npm install
cp .env.example .env       # preencha NEXTAUTH_SECRET
npm run db:up              # MySQL local na porta 3308
npm run db:migrate
npm run user:test          # usuário de teste; mostra e-mail e senha
npm run dev
```

### Comandos de banco e usuários

| Comando | O que faz |
|---|---|
| `npm run db:migrate` | aplica as migrations no banco local e cria novas se o schema mudou |
| `npm run db:deploy` | só aplica as migrations existentes; use em produção |
| `npm run user:create` | cria um usuário do painel, perguntando nome, e-mail, acesso e senha |
| `npm run user:test` | cria ou restaura o usuário de teste; recusado fora do banco local |

Verificações: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.

## Publicar (Vercel + MySQL externo)

1. Configure `DATABASE_URL`, `NEXTAUTH_SECRET` e `NEXTAUTH_URL` (`https://www.jonatasmanhaes.com.br`, com `www`). Use outro banco nos previews.
2. Aplique as migrations antes de publicar: `DATABASE_URL="..." npm run db:deploy`.
3. Crie o administrador: `DATABASE_URL="..." npm run user:create`.

A conexão com hosts externos sempre usa TLS com certificado verificado. Se o provedor tiver autoridade certificadora própria, coloque o PEM em `DATABASE_SSL_CA`.

Se o servidor não tiver TLS, `DATABASE_SSL="off"` permite conectar sem criptografia. A senha do banco e os dados dos leads passam expostos pela rede: ative o TLS no servidor e remova a opção assim que possível.

**Não atualize o `prisma` para a versão 8:** ela não tem suporte a MySQL. As três dependências do Prisma ficam fixas na mesma versão 7.

## Acessos

| | Administrador | Editor |
|---|---|---|
| Teleprompter | sim | sim |
| Ver leads | sim | sim |
| Alterar, excluir e exportar leads | sim | não |
| Campanhas, chaves e usuários | sim | não |

Não há recuperação de senha por e-mail: um administrador redefine a senha na tela Usuários. Se o único administrador perder a senha, crie outro com `npm run user:create`.

Toda página, action ou rota nova do painel deve chamar `requireUser()` ou `requireAdmin()` de `lib/auth/dal.ts`. O `proxy.ts` só redireciona; não protege.

## Campanhas, formulários e API de leads

Uma campanha tem um ou mais formulários. Cada formulário define seus campos (nome na API, tipo, obrigatório, limites e opções) e tem as próprias chaves. A API valida cada envio por essas regras.

A página do formulário no painel traz a lista de campos e um exemplo de código prontos. Para o formulário do eBook, por exemplo:

```bash
curl -X POST "https://www.jonatasmanhaes.com.br/api/v1/leads" \
  -H "Authorization: Bearer $JM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria Silva","email":"maria@exemplo.com","whatsapp":"+55 21 99999-0000","cargo":"vereador","consentimento":true}'
```

- Todo formulário precisa de um campo de e-mail ou telefone, e todo lead precisa de um dos dois preenchido.
- `page_url`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` e `utm_term` são aceitos sempre. Qualquer outro nome fora do formulário é recusado.
- Mudar um formulário vale na hora: atualize a página da campanha junto. Os leads antigos guardam o rótulo e a resposta da época.
- Chame sempre o endereço com `www`: no redirecionamento o `fetch` descarta a chave.
- A API só valida. Quem desenha o formulário é a página da campanha.

Tipos e regras ficam em `lib/forms/fields.ts`; a validação do envio, em `lib/forms/submission.ts`.

| Status | Significado |
|---|---|
| 201 | lead criado, devolve `id` |
| 400 | JSON ou dados inválidos (`error.fields` detalha) |
| 401 | chave ausente, inválida ou revogada |
| 403 | campanha arquivada ou site não autorizado |
| 413 | corpo acima de 32 KB |
| 429 | limite excedido: 120 por minuto por chave e, no navegador, 10 por minuto por IP |

Prefira enviar pelo servidor da campanha. No navegador a chave fica visível para qualquer visitante, e o endereço do site precisa estar em "Sites autorizados".

## Teleprompter

O acompanhamento por voz usa o reconhecimento de fala do navegador (Chrome, Edge e Safari), que pode enviar o áudio ao fornecedor. Sem suporte, use as setas ↑ ↓ ou clique em uma palavra. O microfone exige HTTPS, exceto em `localhost`.
