# Build from the repo root:  docker build -f apps/web/Dockerfile -t axion-web .
FROM node:22-alpine AS base
RUN corepack enable && apk add --no-cache libc6-compat
WORKDIR /repo

FROM base AS deps
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN pnpm install --frozen-lockfile

FROM deps AS builder
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Baked in at build time: the public site address (sitemap, canonical links, social
# image) and live mode for pre-built pages (no "demo dashboard" button on the home page).
ARG NEXT_PUBLIC_APP_URL=https://oculonstudio.com
ARG NEXT_PUBLIC_CAL_LINK=
ARG DEMO_MODE=false
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL NEXT_PUBLIC_CAL_LINK=$NEXT_PUBLIC_CAL_LINK DEMO_MODE=$DEMO_MODE
RUN pnpm --filter @axion/web build \
 && pnpm --filter @axion/db deploy --prod --legacy /out/db

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S nodejs -g 1001 && adduser -S nextjs -u 1001 -G nodejs
COPY --from=builder --chown=nextjs:nodejs /repo/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /repo/apps/web/public ./apps/web/public
# Migration runner (node packages/db/migrate.mjs)
COPY --from=builder --chown=nextjs:nodejs /out/db ./packages/db
USER nextjs
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
