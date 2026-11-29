# syntax=docker/dockerfile:1

# -----------------------------------------------------------------------------
# Stage 1: Build da aplicação com Node Alpine
# -----------------------------------------------------------------------------
FROM node:22-alpine AS builder

WORKDIR /app

# Instala dependências aproveitando cache de camadas
COPY package*.json ./
RUN npm ci

# Copia código-fonte e compila
COPY . .
RUN npm run build

# -----------------------------------------------------------------------------
# Stage 2: Servidor Web de Produção com Nginx Alpine (Ultra leve < 30MB)
# -----------------------------------------------------------------------------
FROM nginx:alpine-slim AS runner

# Remove configuração padrão
RUN rm -rf /etc/nginx/conf.d/*

# Copia configuração customizada do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia os artefatos compilados do estágio anterior
COPY --from=builder /app/dist /usr/share/nginx/html

# Expõe a porta padrão HTTP
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
