# syntax=docker.io/docker/dockerfile:1

FROM node:24-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
RUN corepack enable
WORKDIR /app

# Copy everything needed for installation
COPY .yarn ./.yarn
COPY .yarnrc.yml* ./
COPY package.json yarn.lock ./

# Copy all workspace package.json files
COPY packages ./packages
COPY web ./web

# Install dependencies
RUN yarn install --immutable


# Rebuild the source code only when needed
FROM base AS builder
RUN corepack enable
WORKDIR /app

# Copy dependencies and source
COPY --from=deps /app/.yarn ./.yarn
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/packages ./packages
COPY --from=deps /app/web ./web

# Copy remaining source files
COPY . .

# Build the Next.js app
WORKDIR /app/web
RUN yarn gen:lib
RUN yarn gen:deps
RUN yarn gen:learn
RUN yarn build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/web/public ./web/public
COPY --from=builder --chown=nextjs:nodejs /app/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/web/.next/static ./web/.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/config/next-config-js/output
ENV HOSTNAME="0.0.0.0"
CMD ["node", "web/server.js"]