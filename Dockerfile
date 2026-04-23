# Etapa de construcción
FROM node:20-alpine AS builder

WORKDIR /app

RUN npm config set fetch-retry-maxtimeout 600000

COPY package*.json ./
RUN npm ci --prefer-offline

COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Etapa final - Solo Node.js
FROM node:20-alpine

WORKDIR /app

# Copiar standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Variables de entorno para Next.js
ENV PORT=80
ENV HOSTNAME=0.0.0.0

EXPOSE 80

CMD ["node", "server.js"]