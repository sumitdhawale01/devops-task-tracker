# --- build stage ---
FROM node:20-slim AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# --- serve stage ---
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# nginx image already runs the master process as root by design (to bind
# port 80 and manage worker procs), but workers run as the unprivileged
# 'nginx' user out of the box - no extra change needed here.

EXPOSE 80
