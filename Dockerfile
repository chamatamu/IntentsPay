FROM node:26-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# App code
COPY lib.js bot.js ./

# .env is mounted at runtime (never baked into the image)
ENV NODE_ENV=production
CMD ["node", "bot.js"]
