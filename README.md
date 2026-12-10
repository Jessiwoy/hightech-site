# HighTech Site

Repositório do site institucional da HighTech. A implementação seguirá o planejamento aprovado e será iniciada depois da configuração base do repositório.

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

Os comandos de instalação, execução, build e validação serão adicionados junto à aplicação Angular no próximo cartão de desenvolvimento. Não versionar credenciais, tokens ou arquivos de ambiente.

## Referências do projeto

As decisões revisadas de produto, conteúdo, visual e requisitos técnicos estão em `E:\Projetos\hightech-contexto-v2\docs`. O backlog executável está em `docs/tecnico/HighTech_Backlog_Desenvolvimento.md` nessa pasta de contexto.
