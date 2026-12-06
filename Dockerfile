FROM oven/bun:1-slim AS base
WORKDIR /app

COPY package.json bun.lock ./
COPY experiments/debug-cashu/package.json ./experiments/debug-cashu/
COPY experiments/design-system/package.json ./experiments/design-system/
RUN bun install

COPY . .
RUN bun run build

EXPOSE 3000
CMD ["bun", "run", "start"]
