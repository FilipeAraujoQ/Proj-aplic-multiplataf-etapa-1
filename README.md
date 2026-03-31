# 🌱 EcoMap Fortaleza

Sistema web para registro e visualização de denúncias de lixo urbano, permitindo que usuários contribuam com a identificação de problemas ambientais na cidade.

---

## 📌 Sobre o Projeto

O **EcoMap Fortaleza** é uma aplicação full stack desenvolvida com o objetivo de:

- Mapear pontos com acúmulo de lixo
- Permitir que usuários registrem denúncias
- Exibir informações de forma visual e organizada
- Contribuir para a melhoria da limpeza urbana

O sistema conecta usuários e gestão pública, promovendo conscientização ambiental e participação social.

---

## 🧱 Arquitetura

O projeto segue o modelo **cliente-servidor**, dividido em:

### 🔙 Backend
- API REST
- Processamento de dados
- Autenticação de usuários
- Integração com banco de dados

### 🎨 Frontend
- Interface web responsiva
- Consumo da API
- Exibição de denúncias
- Upload de imagens

---

## 🚀 Tecnologias Utilizadas

### Backend:
- Node.js
- Express
- PostgreSQL
- JWT (autenticação)
- bcrypt (criptografia)
- multer (upload de imagens)

### Frontend:
- React (Vite)
- Axios
- React Router

---

## 🔐 Funcionalidades

### 👤 Usuários
- Cadastro
- Login com autenticação JWT
- Proteção de rotas

### 📸 Denúncias
- Criação de denúncia com:
  - Título
  - Descrição
  - Bairro
  - Rua
  - Número
  - Comentário
  - Imagem (upload)
- Listagem de denúncias
- Visualização estilo "feed" (tipo rede social)

---

## 🔄 Fluxo do Sistema

1. Usuário realiza cadastro
2. Faz login e recebe um token JWT
3. Frontend armazena o token
4. Usuário cria uma denúncia com imagem
5. Backend valida o token
6. Dados são salvos no banco
7. Denúncias são exibidas no feed

---

## 🖼️ Upload de Imagens

- As imagens são enviadas via `multipart/form-data`
- O backend salva os arquivos na pasta `/uploads`
- Apenas o nome do arquivo é salvo no banco

### Exibição no frontend:

```js
<img src={`http://localhost:3000/uploads/${denuncia.imagem}`} />
