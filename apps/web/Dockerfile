FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json ./
RUN npm install

COPY tsconfig.json vite.config.ts ./
COPY index.html ./
COPY src ./src

RUN npm run build

ENV NODE_ENV=production
ENV PORT=5173

CMD ["npm", "run", "preview"]
