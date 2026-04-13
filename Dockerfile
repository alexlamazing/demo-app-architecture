# Multi-stage build: compile TS + Vite client, then run with production deps only.
# Compatible with Render and similar platforms (set PORT in the dashboard; defaults to 6969 locally).

FROM node:22.16.0-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json vite.config.ts ./
COPY src ./src
COPY client ./client

RUN npm run build

# ---

FROM node:22.16.0-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/index.js"]
