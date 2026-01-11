Desafio Técnico Zoppy - Sistema de Gestão de Produtos

Uma aplicação Fullstack completa para gerenciamento de produtos (CRUD), desenvolvida com foco em arquitetura limpa, escalabilidade e design moderno.

Tecnologias Utilizadas

O projeto foi construído utilizando as versões mais recentes e estáveis do ecossistema JavaScript/TypeScript em Janeiro de 2026:

Backend (API)
- Framework: NestJS 10
- Linguagem: TypeScript
- Banco de Dados: SQLite (via TypeORM)
- Testes: Jest (Cobertura > 50% no Service)
- Documentação: Swagger UI

Frontend (Web)
- Framework: Angular 21
- Estilização: TailwindCSS (Design responsivo e moderno)
- Arquitetura: Standalone Components (Sem NgModules)
- Comunicação: HttpClient com Observables

---

Funcionalidades

- Listagem: Visualização clara dos produtos com formatação de moeda.
- Cadastro: Criação de novos produtos com validação de dados.
- Edição: Atualização de registros existentes.
- Exclusão: Remoção segura de produtos.
- Validação: Backend protege contra dados inválidos (ex: preço negativo).
- Interface: Layout responsivo e amigável ao usuário.

---

Como Executar o Projeto

Pré-requisitos: Certifique-se de ter o Node.js instalado (v18 ou superior).

Iniciar o Backend

O backend rodará na porta `3000`.

API Base: http://localhost:3000
Documentação Swagger: http://localhost:3000/api

Abra um terminal na pasta `backend-zoppy`.
Instale as dependências e inicie o servidor:

npm install
npm run start:dev

Iniciar o Frontend

O frontend rodará na porta `4200`.

Abra outro terminal na pasta `frontend-zoppy`.
Instale as dependências e inicie a aplicação:

npm install
ng serve

Acesse a aplicação no navegador: http://localhost:4200

---

O projeto conta com testes automatizados no Backend garantindo a integridade das regras de negócio.

Para rodar os testes e ver o relatório de cobertura a partir da pasta backend-zoppy:

npm run test

---

O projeto utiliza SQLite para facilitar a execução local e avaliação.

Ao iniciar o backend, o arquivo db.sqlite será criado automaticamente na raiz da pasta backend-zoppy.

As tabelas são geradas automaticamente pelo TypeORM (synchronize: true).

---

Desenvolvido para o Processo Seletivo da Zoppy por Pedro Abrantes.