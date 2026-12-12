
FROM node:22-alpine

WORKDIR /app

# Update npm's bundled tar dependency
RUN npm install --global npm@latest \
    && npm install --global tar@8.0.0

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

USER node

CMD ["npm", "start"]
