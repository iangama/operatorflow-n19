# OperatorFlow – Nível 19

OperatorFlow é uma plataforma full-stack construída com foco em arquitetura limpa, integração completa entre serviços, infraestrutura conteinerizada e comunicação real entre frontend, API e banco de dados.  
O objetivo deste nível é consolidar a capacidade de projetar, integrar e executar um sistema completo em ambiente controlado.

---------------------------------------------------------------------

## 1. Tecnologias Utilizadas

### Frontend
- React + Vite
- Fetch API
- Components customizados (sem bibliotecas externas)
- Layout responsivo em tema escuro
- Comunicação direta com a API

### Backend
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- Rotas implementadas:
  - POST /api/jobs
  - GET /api/jobs
  - PATCH /api/jobs/:id/toggle
  - GET /api/health

### Infraestrutura
- Docker Compose
- Traefik (roteamento seguro e padronizado)
- Containers independentes:
  - traefik
  - api
  - web
  - postgres
- Variáveis de ambiente centralizadas
- Rede isolada entre serviços

---------------------------------------------------------------------

## 2. Funcionalidades da Aplicação

### Criação de Jobs
Formulário com:
- título
- descrição opcional
- estados de carregamento

### Listagem de Jobs
A tabela apresenta:
- título
- descrição (com limite visual)
- status (pending ou done)
- data de criação
- ações disponíveis

### Alteração de Status
Cada job pode alternar entre:
- pending → done
- done → pending

A alteração é persistida diretamente no banco.

---------------------------------------------------------------------

## 3. Arquitetura do Projeto

Estrutura geral:
- Frontend comunica-se diretamente com a API via Traefik.
- API utiliza Prisma para interface com PostgreSQL.
- Traefik gerencia rotas e proxies.
- Todo o ambiente sobe através do Docker Compose.
- Logs e comportamentos de containers são monitorados para debug direto.

Componentes do fluxo:
Frontend → Traefik → API → Prisma → PostgreSQL

---------------------------------------------------------------------

## 4. Como Executar

1. Criar o arquivo `.env` na raiz do projeto conforme o modelo interno.
2. Subir toda a infraestrutura:
   docker compose -f infra/docker-compose.yml --env-file .env -p operatorflow up -d --build
3. Acessar o frontend:
   http://localhost:8880/
4. Acessar a API diretamente:
   http://localhost:4000/api/health

---------------------------------------------------------------------

## 5. Objetivo do Nível 19

Este projeto consolida:
- prática real com múltiplos serviços
- domínio de roteamento via Traefik
- integração front-back-database
- manipulação de containers
- modelagem e evolução de schema Prisma
- interação com operações assíncronas simples
- debug de ambiente conteinerizado

O nível 19 representa a transição de aplicações simples para plataformas integradas, preparando a base para níveis superiores que incluem autenticação robusta, workers paralelos, observabilidade completa e deploy real.

---------------------------------------------------------------------

## 6. Estado Atual

O sistema está funcional em ambiente Docker, com criação, listagem e alteração de jobs operando de forma persistente em banco PostgreSQL.  
Frontend e backend integram-se corretamente através do proxy Traefik.
