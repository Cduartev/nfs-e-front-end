# NFS-e Web (Frontend)

Este é o frontend do sistema de emissão de NFS-e, desenvolvido em React.

## Tecnologias Utilizadas

- **React**: Biblioteca principal.
- **Vite**: Build tool e servidor de desenvolvimento.
- **Axios**: Cliente HTTP para consumo da API.
- **CSS Vanilla**: Estilização personalizada.

## Configuração

O frontend está configurado para se comunicar com a API em `http://localhost:8080/api/nfse`. Esta configuração pode ser encontrada em `src/services/api.js`.

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Gera a versão de produção na pasta `dist`.
- `npm run lint`: Executa o linter para verificar a qualidade do código.
- `npm run preview`: Visualiza localmente o build de produção.

## Funcionalidades da Interface

- Formulário responsivo para preenchimento de dados do tomador e do serviço.
- Tabela dinâmica com filtros de ordenação.
- Modal de ações para transmitir, cancelar e baixar XML.
- Feedbacks visuais através de badges de status.
