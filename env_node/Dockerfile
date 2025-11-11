FROM node:20 AS build

WORKDIR /app

COPY package*.json ./
RUN npm cache clean --force
RUN npm install

COPY . .

RUN npm run build

FROM node:20 AS production

WORKDIR /app

COPY package*.json ./
RUN npm cache clean --force
RUN npm install

COPY --from=build /app/dist ./dist
COPY --from=build /app/drizzle.config.ts ./drizzle.config.ts
COPY --from=build /app/drizzle ./drizzle

EXPOSE 1919

CMD ["node", "dist/server.js"]
