#!/bin/sh
set -eu

API_BASE_URL="${API_BASE_URL:-http://backend:8080/api/v1}"
AUTH_BASE_URL="${AUTH_BASE_URL:-http://auth:8081/api/v1/auth}"
JS_AGENT_URL="${JS_AGENT_URL:-http://js-agent:8092}"
DRILL_GROUP_ID="${DRILL_GROUP_ID:-ecommerce}"
DRILL_APP_ID_FRONTEND="${DRILL_APP_ID_FRONTEND:-frontend}"
DRILL_BUILD_VERSION_FRONTEND="${DRILL_BUILD_VERSION_FRONTEND:-0.1.0}"

export API_BASE_URL AUTH_BASE_URL

echo "Generating nginx config from template"
echo "- API_BASE_URL=${API_BASE_URL}"
echo "- AUTH_BASE_URL=${AUTH_BASE_URL}"

envsubst '${API_BASE_URL} ${AUTH_BASE_URL}' \
  < /etc/nginx/templates/nginx.conf.template \
  > /etc/nginx/conf.d/default.conf

if [ -f /drill/build-info.json ]; then
  echo "Uploading frontend AST to js-agent at ${JS_AGENT_URL}"
  # Wait for js-agent
  i=0
  until curl -sf "${JS_AGENT_URL}/" >/dev/null 2>&1; do
    i=$((i + 1))
    if [ "$i" -gt 60 ]; then
      echo "js-agent not reachable; continuing without AST upload"
      break
    fi
    sleep 2
  done
  if curl -sf "${JS_AGENT_URL}/" >/dev/null 2>&1; then
    curl -sf -X POST \
      "${JS_AGENT_URL}/agents/${DRILL_APP_ID_FRONTEND}/plugins/test2code/build" \
      -H 'Content-Type: application/json;charset=UTF-8' \
      --data-binary @/drill/build-info.json \
      && echo "AST upload OK" || echo "AST upload failed"
  fi
fi

exec nginx -g 'daemon off;'
