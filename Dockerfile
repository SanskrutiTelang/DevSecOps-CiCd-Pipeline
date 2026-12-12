
FROM node:22-alpine

WORKDIR /app

# Update npm's internal tar dependency
RUN npm install --global npm@latest \
    && npm install --prefix /usr/local/lib/node_modules/npm tar@8.0.2 --no-save --package-lock=false --ignore-scripts \
    && node -p "require('/usr/local/lib/node_modules/npm/node_modules/tar/package.json').version"

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

USER node

CMD ["npm", "start"]
