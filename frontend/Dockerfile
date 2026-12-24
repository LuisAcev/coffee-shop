# 1. Compila el front
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# La usa el navegador, por eso apunta a localhost y no al contenedor
ARG VITE_API_URL_BASE=http://localhost:3000/bocatos
ENV VITE_API_URL_BASE=$VITE_API_URL_BASE
RUN npm run build

# 2. Sirve el resultado con nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
