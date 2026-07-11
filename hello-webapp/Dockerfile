# Build stage
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Provide a stub env-config.js so the synchronous script tag never 404s
RUN echo 'window._env_ = {};' > /usr/share/nginx/html/env-config.js

EXPOSE 9090
CMD ["nginx", "-g", "daemon off;"]
