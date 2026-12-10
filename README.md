# HighTech Site

Site institucional da HighTech, implementado a partir do planejamento e das referências visuais aprovadas em `hightech-contexto-v2`.

## Stack planejada

- Node.js 24 LTS
- Angular 22 e TypeScript compatível
- Tailwind CSS 4.3
- Angular Router, Reactive Forms e Angular i18n
- Prerendering/SSG para as páginas públicas

## Fluxo Gitflow

- `main`: versão estável e publicada.
- `develop`: integração do trabalho em andamento.
- `feature/<nome-curto>`: novas funcionalidades; criar a partir de `develop` e integrar de volta em `develop`.
- `release/<versão>`: preparação de uma versão a partir de `develop`; ao concluir, integrar em `main` e atualizar `develop`.
- `hotfix/<nome-curto>`: correção urgente partindo de `main`; integrar em `main` e `develop`.

Não iniciar uma feature antes de `develop` estar disponível. Correções durante o desenvolvimento seguem no fluxo da feature correspondente.

## Mensagens de commit

Usar Conventional Commits em inglês e sem scope, no formato `type: description`. Exemplos:

- `feat: add initial application structure`
- `fix: improve mobile navigation`
- `docs: update development instructions`
- `chore: update dependencies`

Não usar scope entre parênteses.

## Configuração local

Requisitos: Node.js 24 LTS e npm 11.

```bash
npm install
npm start
npm run build
```

O servidor de desenvolvimento abre em `http://localhost:4200`. A raiz redireciona para `/pt`; a rota `/en` carrega a versão inglesa. O build de produção gera os arquivos estáticos pré-renderizados em `dist/hightech-site/browser` e define o idioma semântico da página por rota.

O formulário de contato real será implementado depois. A página inicial abre uma mensagem de e-mail para `highdevelopers@gmail.com`; o telefone `+55 (11) 0000-0000` é provisório.

Não versionar credenciais, tokens ou arquivos de ambiente.

## Referências do projeto

As decisões revisadas de produto, conteúdo, visual e requisitos técnicos estão em `E:\Projetos\hightech-contexto-v2\docs`. O backlog executável está em `docs/tecnico/HighTech_Backlog_Desenvolvimento.md` nessa pasta de contexto.
