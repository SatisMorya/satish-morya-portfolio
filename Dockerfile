FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_PORTRAIT
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
RUN npm run build && node tests/routes.mjs

FROM nginx:stable-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
RUN printf '%s\n' 'server {' '  listen 8080;' '  root /usr/share/nginx/html;' '  index index.html;' '  gzip on;' '  gzip_types application/javascript text/css image/svg+xml application/json;' '  error_page 404 /404.html;' '  location / { try_files $uri $uri/ =404; }' '  location /_next/static/ { expires 1y; add_header Cache-Control immutable; }' '}' > /etc/nginx/conf.d/default.conf
EXPOSE 8080
