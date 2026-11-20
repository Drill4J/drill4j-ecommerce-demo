#!/bin/sh
set -eu

API_BASE_URL="${API_BASE_URL:-http://backend:8080/api/v1}"
AUTH_BASE_URL="${AUTH_BASE_URL:-http://auth:8081/api/v1/auth}"
# Drill Admin (build ingest). js-parser payloads are replayed against Admin, not js-agent.
DRILL_API_URL="${DRILL_API_URL:-http://host.docker.internal:8090/api}"
DRILL_API_KEY="${DRILL_API_KEY:-}"
DRILL_INGEST_DIR="${DRILL_INGEST_DIR:-/drill/ingest}"

export API_BASE_URL AUTH_BASE_URL

echo "Generating nginx config from template"
echo "- API_BASE_URL=${API_BASE_URL}"
echo "- AUTH_BASE_URL=${AUTH_BASE_URL}"

envsubst '${API_BASE_URL} ${AUTH_BASE_URL}' \
  < /etc/nginx/templates/nginx.conf.template \
  > /etc/nginx/conf.d/default.conf

# Admin base: accept both http://host:8090 and http://host:8090/api
ADMIN_ROOT="$(printf '%s' "${DRILL_API_URL}" | sed -e 's#/*$##' -e 's#/api$##')"
ADMIN_API_URL="${ADMIN_ROOT}/api"

# Replays the payloads produced by js-parser (--dry) in order:
# instance -> methods -> sourcemaps -> js-ast -> finalize (see ingest-plan.txt).
upload_build_to_admin() {
  plan="${DRILL_INGEST_DIR}/ingest-plan.txt"
  while read -r method path file; do
    [ -n "${file:-}" ] || continue
    code="$(curl -s -o /tmp/ingest-response.txt -w '%{http_code}' \
      -X "${method}" "${ADMIN_API_URL}${path}" \
      -H 'Content-Type: application/json' \
      -H "X-Api-Key: ${DRILL_API_KEY}" \
      --data-binary "@${DRILL_INGEST_DIR}/${file}")" || code=000
    case "${code}" in
      2*) echo "  ${method} ${path} (${file}) -> ${code}" ;;
      *)
        echo "  ${method} ${path} (${file}) failed -> ${code}"
        cat /tmp/ingest-response.txt 2>/dev/null || true
        echo
        return 1
        ;;
    esac
  done < "${plan}"
}

if [ -f "${DRILL_INGEST_DIR}/ingest-plan.txt" ]; then
  echo "Uploading frontend build (AST, methods, sourcemaps) to Drill Admin at ${ADMIN_API_URL}"
  # Wait for Admin (any HTTP response means it is up)
  i=0
  admin_up=1
  until curl -s -o /dev/null --max-time 3 "${ADMIN_ROOT}/"; do
    i=$((i + 1))
    if [ "$i" -gt 60 ]; then
      echo "Drill Admin not reachable; continuing without build upload"
      admin_up=0
      break
    fi
    sleep 2
  done
  if [ "${admin_up}" = "1" ]; then
    if [ -z "${DRILL_API_KEY}" ]; then
      echo "DRILL_API_KEY is empty; Admin will likely reject the upload"
    fi
    upload_build_to_admin && echo "Build upload OK" || echo "Build upload failed"
  fi
fi

exec nginx -g 'daemon off;'
