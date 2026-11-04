# Build context: epm root (parent of ecommerce-demo-javascript and js-parser)
# Prefer host-built js-parser dist to avoid Webpack/OpenSSL issues in Alpine.

FROM node:26-alpine AS frontend-build
WORKDIR /app
COPY ecommerce-demo-javascript/example_app/frontend/package.json ecommerce-demo-javascript/example_app/frontend/package-lock.json* ./
RUN npm ci
COPY ecommerce-demo-javascript/example_app/frontend/ ./
RUN npm run build

# Run prebuilt js-parser against dist (parser image layer from host dist + its node_modules production deps)
FROM node:26-alpine AS parser-run
WORKDIR /parser
ENV NODE_OPTIONS=--openssl-legacy-provider
COPY js-parser/package.json js-parser/npm-shrinkwrap.json* js-parser/package-lock.json* ./
RUN npm install --legacy-peer-deps || npm install --force
COPY js-parser/dist ./dist
COPY --from=frontend-build /app /app
WORKDIR /app
RUN node /parser/dist/index.js -c drill4js.config.json -b 0.1.0 --dry -s \
  && mkdir -p /drill \
  && mv build-info.json /drill/build-info.json

FROM nginx:1.27-alpine
RUN apk add --no-cache gettext curl
COPY --from=frontend-build /app/dist /usr/share/nginx/html
COPY --from=parser-run /drill/build-info.json /drill/build-info.json
COPY ecommerce-demo-javascript/example_app/frontend/nginx.conf.template /etc/nginx/templates/nginx.conf.template
COPY ecommerce-demo-javascript/example_app/frontend/docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
EXPOSE 80
ENTRYPOINT ["/docker-entrypoint.sh"]
