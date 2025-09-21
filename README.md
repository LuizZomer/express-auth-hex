# Express Auth API - Arquitetura Hexagonal (TypeScript)

Este projeto é uma **API de autenticação** construída com **Express + TypeScript**, seguindo princípios de **Arquitetura Hexagonal (Ports & Adapters)** e boas práticas de engenharia de software.  
O objetivo é demonstrar como aplicar **Clean Architecture** em um projeto Node.js, indo além de um simples CRUD.

---

## 🚀 Tecnologias Utilizadas

- **Node.js + Express**
- **TypeScript**
- **Prisma ORM** (SQLite por padrão, mas fácil de trocar para PostgreSQL/MySQL)
- **class-validator** para validação de DTOs
- **bcrypt** para hash de senhas
- **JWT** (Access + Refresh Token)
- **Jest + Supertest** para testes

---

## 🏗️ Arquitetura Hexagonal

A API foi construída usando **Ports & Adapters**, desacoplando regras de negócio de frameworks externos:

```
src/
├─ config/
│  └─ ent.ts                  # Configurações globais da aplicação (DB, JWT, etc.)
├─ http/
│  ├─ middleware/
│  │  └─ auth.middleware.ts  # Middlewares para rotas HTTP (ex: autenticação)
│  └─ routes/                 # Definição de rotas HTTP
├─ modules/
│  ├─ auth/                   # Módulo de autenticação
│  │  ├─ controllers/
│  │  │  └─ AuthController.ts # Controladores que recebem requests e chamam services
│  │  ├─ dto/                  # Data Transfer Objects (validação de entrada)
│  │  │  └─ LoginDto.ts
│  │  ├─ repositories/        # Implementações de repositórios (adaptadores)
│  │  │  ├─ IRefreshTokenRepository.ts
│  │  │  └─ PrismaRefreshTokenRepository.ts
│  │  └─ services/
│  │     └─ AuthService.ts    # Regras de negócio (domínio)
│  └─ user/                   # Módulo de usuário (domínio + adaptadores)
├─ shared/                    # Código compartilhado entre módulos (ex: jwt adapter)
├─ utils/                     # Funções utilitárias
├─ app.ts                     # Configuração da aplicação Express/Nest-like
└─ server.ts                  # Inicialização do servidor

tests/
└─ auth.e2e.spec.ts           # Testes E2E para autenticação
```

### Vantagens:

- **Isolamento da regra de negócio**: o domínio não depende de Express, Prisma ou JWT.
- **Testabilidade**: podemos testar serviços sem precisar subir banco ou servidor.
- **Flexibilidade**: trocar banco de dados ou provedor de autenticação sem reescrever o domínio.

---

## 🔑 Funcionalidades

- Registro de usuário (com hash de senha)
- Login (gera Access + Refresh Token)
- Middleware de autenticação para proteger rotas
- Refresh de token
- Testes unitários e de integração

---

## ▶️ Como Rodar o Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/express-auth-hexagonal.git
cd express-auth-hexagonal
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta"
```

### 4. Rodar as migrações do Prisma

```bash
npx prisma migrate dev
```

### 5. Rodar em modo desenvolvimento

```bash
npm run dev
```

### 6. Rodar os testes

```bash
npm test
```

---

## 📊 Diferenciais do Projeto

✔ Arquitetura Hexagonal (nível pleno/sênior)  
✔ Uso de DTOs + validação com Zod  
✔ Autenticação completa (JWT + Refresh Token + bcrypt)  
✔ Testes unitários e integração com Jest e Supertest  
✔ Estrutura de projeto limpa e escalável  
✔ Preparado para CI/CD e Docker

---

## 📌 Próximos Passos (para portfolio)

- Adicionar documentação **Swagger/OpenAPI**
- Configurar CI/CD com GitHub Actions
- Deploy no Render/Vercel com Docker

---

## 🧑‍💻 Autor

Desenvolvido por **Luiz Felipe Silveira Zomer**  
🔗 [GitHub](https://github.com/LuizZomer)
