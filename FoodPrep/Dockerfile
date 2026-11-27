
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
RUN printf ':{$PORT} {\n root * /srv\n try_files {path} /index.html\n file_server\n}\n' > /etc/caddy/Caddyfile
