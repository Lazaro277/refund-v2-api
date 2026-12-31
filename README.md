# 💰 Refund v2 API

API REST desenvolvida para o **Refund v2**, uma aplicação de gerenciamento de solicitações de reembolso. É responsável pelo processamento das requisições, autenticação de usuários, controle de permissões, gerenciamento dos reembolsos e armazenamento de comprovantes.

O projeto foi desenvolvido utilizando **Node.js, TypeScript, Express e PostgreSQL**, com Prisma ORM para comunicação com o banco de dados.

## 🚀 Sobre o projeto

O Refund v2 é um sistema que permite organizar e gerenciar solicitações de reembolso de despesas, com diferentes níveis de acesso conforme o perfil do usuário.

Esta API funciona de forma independente do Front-end, disponibilizando endpoints para cadastro e autenticação de usuários, criação e consulta de solicitações de reembolso e envio de arquivos.

O sistema possui dois perfis de acesso:

- **Employee:** responsável por criar solicitações de reembolso e consultar seus registros.
- **Manager:** responsável por visualizar e acompanhar as solicitações registradas no sistema.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Node.js | Ambiente de execução JavaScript |
| TypeScript | Tipagem estática e organização do código |
| Express 5 | Criação e gerenciamento das rotas HTTP |
| PostgreSQL | Banco de dados relacional |
| Prisma ORM | Mapeamento e comunicação com o banco de dados |
| JSON Web Token (JWT) | Autenticação baseada em tokens |
| Bcrypt | Criptografia de senhas |
| Zod | Validação de dados e requisições |
| Multer | Recebimento de arquivos |
| CORS | Configuração de acesso entre origens |
| Dotenv | Gerenciamento de variáveis de ambiente |

## ⚙️ Funcionalidades

### 👤 Gerenciamento de usuários

- Cadastro de usuários.
- Validação dos dados enviados.
- Verificação de e-mails duplicados.
- Criptografia de senhas utilizando Bcrypt.
- Definição de perfil de acesso (`employee` ou `manager`).

### 🔐 Autenticação e autorização

- Autenticação utilizando e-mail e senha.
- Geração de tokens JWT.
- Validação do token nas rotas protegidas.
- Controle de acesso baseado no perfil do usuário.
- Token com validade de 24 horas.

### 💸 Gerenciamento de reembolsos

- Criação de solicitações de reembolso.
- Associação dos registros ao usuário responsável.
- Consulta de solicitações com paginação.
- Filtro de solicitações pelo nome do usuário.
- Consulta individual de solicitações pelo identificador.
- Organização dos registros por data de criação.

### 📎 Upload de comprovantes

- Envio de arquivos utilizando Multer.
- Validação do tipo e tamanho dos arquivos.
- Suporte a imagens JPEG, JPG e PNG.
- Limite de tamanho de 3 MB por arquivo.
- Geração de nomes únicos para os arquivos.
- Armazenamento dos arquivos no servidor.

## 🏗️ Arquitetura do projeto

O código está organizado em módulos, separando responsabilidades entre rotas, controllers, middlewares, configurações, acesso ao banco de dados e serviços de armazenamento.

```text
refund-v2-api/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── configs/
│   │   ├── auth.ts
│   │   └── upload.ts
│   │
│   ├── controllers/
│   │   ├── users-controller.ts
│   │   ├── sessions-controller.ts
│   │   ├── refunds-controller.ts
│   │   └── uploads-controller.ts
│   │
│   ├── database/
│   │   └── prisma.ts
│   │
│   ├── middlewares/
│   │   ├── ensure-authenticated.ts
│   │   ├── verify-user-authorization.ts
│   │   └── error-handling.ts
│   │
│   ├── providers/
│   │   └── disk-storage.ts
│   │
│   ├── routes/
│   │   ├── users-routes.ts
│   │   ├── sessions-routes.ts
│   │   ├── refunds-routes.ts
│   │   ├── uploads-routes.ts
│   │   └── index.ts
│   │
│   ├── utils/
│   │   └── AppError.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── package.json
└── tsconfig.json
```

**Responsabilidades das principais pastas:**

- `configs`: configurações de autenticação e upload de arquivos.
- `controllers`: processamento das requisições e regras das funcionalidades.
- `database`: inicialização e conexão com o PostgreSQL através do Prisma.
- `middlewares`: autenticação, autorização e tratamento de erros.
- `providers`: serviços auxiliares, como gerenciamento de arquivos.
- `routes`: definição e organização dos endpoints.
- `utils`: classes e recursos auxiliares utilizados pela aplicação.
- `prisma`: definição dos modelos e estrutura do banco de dados.

## 🗄️ Banco de dados

O projeto utiliza PostgreSQL como banco de dados relacional, com o Prisma ORM para definir os modelos e realizar as operações de persistência.

### Modelos

**User**

Representa os usuários cadastrados no sistema.

| Campo | Descrição |
|---|---|
| id | Identificador único (UUID) |
| name | Nome do usuário |
| email | E-mail, utilizado para autenticação |
| password | Senha armazenada em formato hash |
| role | Perfil de acesso |
| createdAt | Data de criação |
| updatedAt | Data da última atualização |

**Refunds**

Representa as solicitações de reembolso.

| Campo | Descrição |
|---|---|
| id | Identificador único (UUID) |
| name | Nome da solicitação |
| amount | Valor do reembolso |
| category | Categoria da despesa |
| filename | Nome do arquivo de comprovante |
| userId | Identificador do usuário responsável |
| createdAt | Data de criação |
| updatedAt | Data da última atualização |

### Relacionamento

Um usuário pode possuir várias solicitações de reembolso, enquanto cada solicitação está associada a um único usuário.

```text
User
 ├── id
 ├── name
 ├── email
 ├── password
 └── role
       │
       │ 1:N
       ▼
Refunds
 ├── id
 ├── name
 ├── amount
 ├── category
 ├── filename
 └── userId
```

### Categorias de reembolso

As solicitações podem ser classificadas nas seguintes categorias:

- `food` — Alimentação
- `others` — Outros
- `services` — Serviços
- `transport` — Transporte
- `accommodation` — Hospedagem

## 📡 Endpoints da API

As rotas estão organizadas por funcionalidade.

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| POST | `/users` | Cadastrar usuário | Público |
| POST | `/sessions` | Autenticar usuário | Público |
| POST | `/refunds` | Criar solicitação de reembolso | Employee |
| GET | `/refunds` | Listar solicitações | Manager |
| GET | `/refunds/:id` | Consultar solicitação específica | Employee / Manager |
| POST | `/uploads` | Enviar comprovante | Employee |

### 1. Cadastro de usuário

`POST /users`

Exemplo de requisição:

```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "123456",
  "role": "employee"
}
```

O campo `role` é opcional e, quando não informado, recebe o valor `employee`.

### 2. Autenticação

`POST /sessions`

Exemplo de requisição:

```json
{
  "email": "joao@email.com",
  "password": "123456"
}
```

Após a autenticação, a API retorna um token JWT e os dados do usuário, sem incluir a senha.

Exemplo de resposta:

```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "USER_UUID",
    "name": "João Silva",
    "email": "joao@email.com",
    "role": "employee"
  }
}
```

### 3. Criar solicitação de reembolso

`POST /refunds`

Requer autenticação e perfil `employee`.

Exemplo de requisição:

```json
{
  "name": "Almoço durante viagem",
  "category": "food",
  "amount": 85.50,
  "filename": "arquivo-comprovante.jpg"
}
```

O identificador do usuário é obtido a partir do token de autenticação.

### 4. Listar solicitações

`GET /refunds`

Requer autenticação e perfil `manager`.

Parâmetros de consulta:

| Parâmetro | Descrição | Padrão |
|---|---|---|
| name | Filtra pelo nome do usuário | "" |
| page | Página da consulta | 1 |
| perPage | Quantidade de registros por página | 10 |

Exemplo:

```http
GET /refunds?page=1&perPage=10&name=João
```

A resposta contém os registros encontrados e informações de paginação, como quantidade total de registros e páginas.

### 5. Consultar solicitação específica

`GET /refunds/:id`

Requer autenticação e perfil `employee` ou `manager`.

O parâmetro `id` deve corresponder ao UUID de uma solicitação existente.

### 6. Enviar comprovante

`POST /uploads`

Requer autenticação e perfil `employee`.

O envio deve ser realizado utilizando `multipart/form-data`, com o campo:

```text
file: arquivo.jpg
```

Formatos aceitos:

- JPEG
- JPG
- PNG

Tamanho máximo: 3 MB.

A API retorna o nome do arquivo armazenado, que pode ser utilizado no cadastro da solicitação de reembolso.

## 🔑 Autenticação nas requisições

As rotas protegidas utilizam autenticação via JWT.

Após realizar o login, o token retornado deve ser enviado no cabeçalho das requisições:

```http
Authorization: Bearer SEU_TOKEN
```

A API verifica a validade do token e identifica o usuário e seu perfil de acesso antes de permitir a execução das operações protegidas.

## ⚠️ Tratamento de erros e validações

A API possui um middleware centralizado para tratamento de erros.

As validações de entrada são realizadas com Zod, permitindo verificar os dados enviados nas requisições e retornar mensagens de erro quando os valores não atendem aos critérios definidos.

Entre os principais cenários tratados estão:

- Dados obrigatórios ausentes ou inválidos.
- E-mail já cadastrado.
- Credenciais incorretas.
- Token JWT ausente ou inválido.
- Perfil sem permissão para acessar determinado recurso.
- Identificador de solicitação inválido ou inexistente.
- Arquivos com formato ou tamanho não permitido.

## 💻 Como executar o projeto localmente

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clonar o repositório

```bash
git clone https://github.com/Lazaro277/refund-v2-api.git
```

Acesse a pasta:

```bash
cd refund-v2-api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/refund?schema=public"
JWT_SECRET="sua-chave-secreta"
PORT=3333
UPLOADS_DIR="./tmp/uploads"
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| DATABASE_URL | String de conexão com o PostgreSQL |
| JWT_SECRET | Chave secreta utilizada para assinar os tokens JWT |
| PORT | Porta utilizada pelo servidor |
| UPLOADS_DIR | Diretório de armazenamento dos comprovantes |

Utilize uma chave JWT forte e mantenha o arquivo `.env` fora do controle de versão.

### 4. Configurar o banco de dados

Após configurar a conexão com o PostgreSQL, execute as migrações do Prisma:

```bash
npx prisma migrate dev
```

Gere o Prisma Client:

```bash
npx prisma generate
```

### 5. Iniciar o servidor

Para executar em ambiente de desenvolvimento:

```bash
npm run dev
```

O servidor será iniciado na porta configurada no arquivo `.env`.

Por padrão:

```text
http://localhost:3333
```

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em modo de desenvolvimento |
| `npm run build` | Gera o Prisma Client e compila o TypeScript |
| `npm start` | Executa a versão compilada |
| `npm run db:deploy` | Aplica as migrações existentes no banco de dados |

## 🔗 Projeto relacionado

Este repositório contém exclusivamente o Back-end do Refund v2.

O Front-end é mantido em um repositório separado e consome os endpoints disponibilizados por esta API.

- **Aplicação em produção:** [Refund v2](https://refund-v2-mu.vercel.app/)
- **Repositório Front-end:** [refund-v2](https://github.com/Lazaro277/refund-v2)
- **Repositório Back-end:** [refund-v2-api](https://github.com/Lazaro277/refund-v2-api)

## 👨‍💻 Autor

Desenvolvido por **Lázaro Messias**.

- [GitHub](https://github.com/Lazaro277)
- [LinkedIn](https://www.linkedin.com/in/lazaro-messias/)
- [Portfólio](https://lazarom.dev)

---

<div align="center">

**Refund v2 API**

Desenvolvido como projeto prático de estudos em Desenvolvimento Full Stack.

</div>
