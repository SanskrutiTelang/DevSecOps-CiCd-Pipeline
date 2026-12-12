
FROM node:22-alpine

WORKDIR /app

# Update npm's internal tar dependency
RUN RUN npm install -g npm@latest \
    && cd /usr/local/lib/node_modules/npm \
    && npm install tar@8.0.0 --no-save --package-lock=false --ignore-scripts \
    && node -p "require('./node_modules/tar/package.json').version"

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

USER node

CMD ["npm", "start"]
