# --- Build stage: compile the Angular app ---
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# --- Serve stage: tiny nginx image with just the built files ---
FROM nginx:alpine
COPY --from=build /app/dist/bicycle-search/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
