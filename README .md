# 📚 API Biblioteca — Node.js + Express + PostgreSQL

Uma API RESTful desenvolvida em **Node.js** com **Express** e **PostgreSQL**, que realiza o CRUD completo (Criar, Ler, Atualizar e Deletar) de livros.  
Projeto feito com foco em aprendizado e boas práticas de desenvolvimento backend com TypeScript.

---

## 🚀 Tecnologias utilizadas

- ⚡ **Node.js**
- 🧩 **Express**
- 🐘 **PostgreSQL**
- 🔷 **TypeScript**
- 🧠 **Dotenv** (para variáveis de ambiente)
- 🔁 **Nodemon / Ts-node-dev** (para ambiente de desenvolvimento)

---

## 🏗️ Estrutura do projeto

```
src/
 ├─ config/
 │   └─ database.ts        # Conexão com o banco de dados
 ├─ controllers/
 │   └─ livros.controller.ts
 ├─ routes/
 │   └─ livros.routes.ts
 ├─ repositories/
 │   └─ livros.repository.ts (opcional)
 ├─ index.ts               # Ponto de entrada da aplicação
```

---


## 💻 Como rodar o projeto

```bash
# 1️⃣ Clone o repositório

# 2️⃣ Acesse a pasta
cd api-biblioteca-node-postgres

# 3️⃣ Instale as dependências
npm install

# 4️⃣ Execute o servidor
npm run dev
```

A API rodará em:  
👉 `http://localhost:3000`

---

## 📖 Rotas da API

| Método | Rota             | Descrição                     |
|--------|------------------|-------------------------------|
| GET    | `/livros`        | Lista todos os livros         |
| POST   | `/livros`        | Cadastra um novo livro        |
| PUT    | `/livros/:id`    | Edita um livro existente      |
| DELETE | `/livros/:id`    | Exclui um livro               |

---

## 🧩 Exemplo de requisição

### ➕ POST `/livros`
```json
{
  "titulo": "O Alienista",
  "autor_id": 1
}
```

**Resposta:**
```json
{
  "message": "📚 Livro adicionado com sucesso",
  "livro": {
    "id": 3,
    "titulo": "O Alienista",
    "autor_id": 1
  }
}
```

---

## 🧠 Boas práticas aplicadas

- Separação de responsabilidades (controllers, routes, config)
- Uso de **async/await** e **try/catch** para tratamento de erros
- Padrões RESTful
- Tipagem forte com **TypeScript**
- Banco de dados relacional com PostgreSQL
- Variáveis de ambiente seguras com `.env`

---

## 👨‍💻 Autor

Desenvolvido por **Yago Fernando**  
📎 [LinkedIn](https://www.linkedin.com/in/yago-fernando-5914a6153/)  
📧 yagofernandoss19@email.com

---

## ⭐ Dica

Se esse projeto te ajudou, **deixa uma estrela ⭐ no repositório** no GitHub!  
Isso ajuda muito no crescimento e na visibilidade do trabalho 🚀
