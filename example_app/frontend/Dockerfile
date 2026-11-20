# Build context: epm root (parent of ecommerce-demo-javascript and js-parser)
# Prefer host-built js-parser dist to avoid Webpack/OpenSSL issues in Alpine.

FROM node:26-alpine AS frontend-build
WORKDIR /app
COPY ecommerce-demo-javascript/example_app/frontend/package.json ecommerce-demo-javascript/example_app/frontend/package-lock.json* ./
RUN npm ci
COPY ecommerce-demo-javascript/example_app/frontend/ ./
RUN npm run build

# Run prebuilt js-parser against dist (parser image layer from host dist + its node_modules production deps).
# --dry writes the Drill Admin ingest payloads (instance, methods, sourcemaps, js-ast, finalize) to drill-ingest/;
# the container entrypoint replays them against Admin at startup (no build-time network to Admin).
FROM node:26-alpine AS parser-run
WORKDIR /parser
ENV NODE_OPTIONS=--openssl-legacy-provider
COPY js-parser/package.json js-parser/npm-shrinkwrap.json* js-parser/package-lock.json* ./
RUN npm install --legacy-peer-deps || npm install --force
COPY js-parser/dist ./dist
COPY --from=frontend-build /app /app
WORKDIR /app
# Writes Admin ingest plan + public drill-build-info-*.json into dist/ (buildInfoDir).
RUN node /parser/dist/index.js -c drill4js.config.json -b 0.2.0 --target admin --dry -s --ingest-dir drill-ingest \
  && mkdir -p /drill \
  && mv drill-ingest /drill/ingest \
  && mkdir -p /drill/build-info \
  && cp dist/drill-build-info-*.json /drill/build-info/

FROM nginx:1.27-alpine
RUN apk add --no-cache gettext curl
COPY --from=frontend-build /app/dist /usr/share/nginx/html
# Public FE build identity sidecar (stable name; Cache-Control: no-store in nginx)
COPY --from=parser-run /drill/build-info/ /usr/share/nginx/html/
COPY --from=parser-run /drill/ingest /drill/ingest
COPY ecommerce-demo-javascript/example_app/frontend/nginx.conf.template /etc/nginx/templates/nginx.conf.template
COPY ecommerce-demo-javascript/example_app/frontend/docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
EXPOSE 80
ENTRYPOINT ["/docker-entrypoint.sh"]
