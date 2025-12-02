FROM node:20-bookworm-slim

WORKDIR /app

# 1) Dependência necessária pro Prisma (OpenSSL)
RUN apt-get update -y && apt-get install -y openssl

# 2) Dependências Node
COPY package.json ./
RUN npm install

# 3) Prisma
COPY tsconfig.json ./
COPY prisma ./prisma
RUN npx prisma generate

# 4) Código
COPY src ./src
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000

# 5) Sobe o schema no banco e inicia a API
CMD ["sh", "-c", "npx prisma db push && node dist/server.js"]
