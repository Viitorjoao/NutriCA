# Instruções para agentes

## Projeto

- Aplicação de landing page com React 19, TypeScript e Vite.
- Código da aplicação fica em `src/`; componentes em `src/components/`, hooks em `src/hooks/`, conteúdo em `src/data/` e estilos em `src/styles/`.
- `src/App.tsx` compõe as seções da página e o modal de login.

## Convenções

- Use TypeScript estrito e componentes funcionais React.
- Preserve a organização existente e reutilize tokens e estilos de `src/styles/` antes de criar padrões paralelos.
- Mantenha textos e conteúdo da landing page em `src/data/landing.ts` quando fizer sentido.
- Prefira alterações pequenas e acessíveis; mantenha semântica HTML, rótulos e navegação por teclado.
- Não adicione dependências sem necessidade clara.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run lint`: executa Oxlint.
- `npm run build`: gera a versão de produção em `dist/`.
- `npm run preview`: serve localmente a versão de produção.

Ao concluir uma alteração, execute os comandos de lint e build se o ambiente permitir e relate qualquer falha.
