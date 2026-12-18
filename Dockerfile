FROM node:22-alpine AS base

# Устанавливаем рабочую директорию
FROM base AS deps
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package.json package-lock.json ./

# RUN npm cache clean --force
# Устанавливаем зависимости
RUN npm ci

# Rebuild проект если зависимости изменились
FROM base AS builder
WORKDIR /app

# Копируем остальной код
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Переменные
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# Собираем проект
RUN npm run build

# Продакшн сборка проекта
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Копируем необходимые файлы из builder
COPY --from=builder /app/public ./public

# The server writes its cache under .next/cache at runtime (optimized next/image files, ISR), so
# the app user must own .next. Same pattern as Next.js's with-docker example.
RUN mkdir .next && chown nextjs:nodejs .next
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
