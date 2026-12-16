## Aviso de sincronização para Jessica

Ao iniciar uma sessão neste projeto, consulte primeiro o cartão [Jessica — Atualizar projeto local HighTech pela main](https://trello.com/c/gKxkrf0Q). Se a sincronização ainda estiver pendente, avise Jessica no chat e siga o passo a passo do cartão quando estiver trabalhando nesta cópia local. Verifique o estado do Git antes de qualquer troca de branch. Preserve alterações locais e não crie branches ou worktrees automaticamente. Após confirmar a sincronização, registre o resultado no cartão e marque Pedro Junior para validação. Se o cartão estiver indisponível, informe a limitação e confira a diferença entre a cópia local e origin/main.
# HighTech site — execução e versionamento

## Ordem de trabalho

- Antes de implementar um pedido, consulte o cartão correspondente no Trello e confirme lista, prioridade, dependências e critérios de aceite.
- O Trello define a próxima tarefa. Se um pedido aprovado estiver planejado para depois, registre ou atualize o cartão na posição correta do Backlog e não antecipe a implementação.
- Não altere decisões de produto, conteúdo ou UX sem aprovação da Jessica ou registro aprovado no contexto do projeto.
- Não implemente escolhas de composição, texto, ilustração, efeitos ou interação que Jessica não tenha aprovado explicitamente. Aprovar uma direção geral não aprova automaticamente seus detalhes. Se uma parte visual estiver indefinida, registre-a como pendente no cartão e pare antes de implementar ou publicar essa parte; apresente a composição concreta para aprovação.
- Ao terminar uma unidade executável, atualize o cartão e registre evidência real; mantenha itens incompletos até cumprir os critérios.

## GitFlow obrigatório

- `main` contém a versão estável; `develop` integra o trabalho aprovado.
- Crie `feature/<nome-curto>` a partir de `develop`; integre por pull request de volta em `develop`.
- Prepare releases em `release/<versão>` a partir de `develop`; ao concluir, integre em `main` e atualize `develop`.
- Crie `hotfix/<nome-curto>` a partir de `main` para correções urgentes; integre em `main` e `develop`.
- Separe commits por assunto com Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`). Não acumule mudanças distintas em um commit genérico.
- Não publique produção diretamente de uma pasta de trabalho não commitada. Branches de feature geram previews; produção segue o fluxo de release aprovado em `main`.
- Ao retomar trabalho, confira `git status`, branch atual e histórico antes de editar, commitar ou publicar.
