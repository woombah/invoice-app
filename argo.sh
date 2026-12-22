#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [[ ${1:-} == start && ! -f .env ]]; then
    (umask 077; printf 'POSTGRES_PASSWORD=%s\nARGO_API_PASS=%s\nVOROS_MASTER_KEY=%s\nDOMAIN=127.0.0.1\nARGO_HOLSTER_INSTANCE=invoice-holster\nASSETS_UPSTREAM=http://nginx/\nTEMPLATES_UPSTREAM=http://nginx/\n' "$(openssl rand -hex 24)" "$(openssl rand -hex 24)" "$(openssl rand -base64 32)" > .env)
fi

compose() { docker compose -f docker-compose.yaml -f docker-compose.local.yaml "$@"; }

sync() {
    local api=http://127.0.0.1:8099/api password source deadline
    password=$(sed -n 's/^ARGO_API_PASS=//p' .env)
    [[ "$password" =~ ^[0-9a-f]{48}$ ]] || { echo 'Missing generated ARGO_API_PASS in .env' >&2; return 1; }
    deadline=$((SECONDS + 180))
    until curl -fsS "$api/health" >/dev/null 2>&1; do
        if (( SECONDS >= deadline )); then compose logs --tail=80 core; return 1; fi
        sleep 2
    done
    # Holster bootstrap for this project's isolated DEFAULT database.
    compose exec -T postgres psql -U invoice -d invoice -v ON_ERROR_STOP=1 -v "password=$password" >/dev/null <<'SQL'
CREATE EXTENSION IF NOT EXISTS pgcrypto;
UPDATE user_
SET password = crypt(:'password', gen_salt('bf', 10)),
    auth_failure_count = 0, last_auth_failure_timestamp = NULL, must_change_password = false
WHERE name = 'sa' AND tenant_id = (SELECT id FROM tenant WHERE name = 'DEFAULT');
SQL
    source=be-scripts/core/src/main/groovy/controllers/invoice.groovy
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' \
        -H 'Content-Type: text/plain; charset=UTF-8' -T "$source" \
        "$api/hosting/scripting/extensions/controllers/groovy/invoice.groovy" >/dev/null
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' \
        -H 'Content-Type: text/plain; charset=UTF-8' -T be-scripts/core/src/main/groovy/invoice/FacturX.groovy \
        "$api/hosting/scripting/extensions/invoice/groovy/FacturX.groovy" >/dev/null
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' \
        -H 'Content-Type: text/plain; charset=UTF-8' -T be-scripts/core/src/main/groovy/filters/FEFilter.groovy \
        "$api/hosting/scripting/extensions/filters/groovy/FEFilter.groovy" >/dev/null
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' \
        -H 'Content-Type: application/json' --data-binary @be-scripts/core/config.json \
        "$api/tenants/DEFAULT/config" >/dev/null
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' -X POST "$api/extensions/init" >/dev/null
    curl -fsS -u "DEFAULT/sa:$password" -H 'X-Requested-With: argo.sh' -X POST "$api/extensions/execute/invoice/bootstrap" >/dev/null
    curl -fsS http://127.0.0.1:8098/ >/dev/null
}

case "${1:-}" in
    start)
        jar=${ARGO_CORE_JAR:-$(sed -n 's/^ARGO_CORE_JAR=//p' .env)}
        [[ -f "$jar" ]] || { echo 'Set ARGO_CORE_JAR to an executable ARGO Core 7 JAR.' >&2; exit 1; }
        export ARGO_CORE_JAR
        ARGO_CORE_JAR=$(realpath "$jar")
        if ! unzip -p "$ARGO_CORE_JAR" META-INF/MANIFEST.MF | tr -d '\r' | grep -Eq '^Implementation-Version: 7\.'; then
            echo 'ARGO_CORE_JAR must be an ARGO Core 7 build.' >&2
            exit 1
        fi
        if ! grep -q '^ARGO_CORE_JAR=' .env; then
            printf 'ARGO_CORE_JAR=%s\n' "$ARGO_CORE_JAR" >> .env
        fi
        mkdir -p .local/data .local/deps
        if [[ ! -s .local/deps/Saxon-HE-10.6.jar ]]; then
            local_saxon=${ARGO_SAXON_JAR:-$HOME/.m2/repository/net/sf/saxon/Saxon-HE/10.6/Saxon-HE-10.6.jar}
            if [[ -f "$local_saxon" ]]; then
                cp "$local_saxon" .local/deps/Saxon-HE-10.6.jar
            else
                curl -fsS https://repo.maven.apache.org/maven2/net/sf/saxon/Saxon-HE/10.6/Saxon-HE-10.6.jar \
                    -o .local/deps/Saxon-HE-10.6.jar.part
                mv .local/deps/Saxon-HE-10.6.jar.part .local/deps/Saxon-HE-10.6.jar
            fi
        fi
        if [[ ! -e .local/data/customer.csv ]]; then
            if [[ -f customer.csv ]]; then
                cp customer.csv .local/data/customer.csv
            else
                cp local/customer-mock.csv .local/data/customer.csv
            fi
        fi
        compose up -d --remove-orphans
        sync
        echo 'http://127.0.0.1:8098/'
        ;;
    sync) sync ;;
    stop) compose stop ;;
    logs) shift; compose logs "$@" ;;
    *) echo 'Usage: ./argo.sh {start|sync|stop|logs}' >&2; exit 2 ;;
esac
