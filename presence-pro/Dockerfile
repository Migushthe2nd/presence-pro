FROM oven/bun:1.4.5-alpine AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# Alpine's own Node keeps the image, and with it every Home Assistant backup, small.
FROM alpine:3.22
RUN apk add --no-cache nodejs
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY profiles ./profiles
CMD ["node", "dist/server.js"]
