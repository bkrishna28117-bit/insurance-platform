#!/usr/bin/env bash
set -euo pipefail

DB_URL=${DB_URL:-"jdbc:sqlserver://localhost:1433;databaseName=insurancedb;encrypt=false"}
DB_USER=${DB_USER:-sa}
DB_PASS=${DB_PASS:-"YourStrong!Passw0rd"}

# Order matters for cross-schema FKs
for svc in auth-service document-service customer-service policy-service claim-service payment-service notification-service; do
  echo "==> Migrating $svc"
  docker run --rm --network host -v "$(pwd)/infra/flyway/$svc:/flyway/sql" flyway/flyway:10 -url="$DB_URL" -user="$DB_USER" -password="$DB_PASS" -locations=filesystem:/flyway/sql migrate
done

echo "==> Minimal API seed (users)"
curl -sS -X POST "http://localhost:8081/api/auth/register" -H 'content-type: application/json' -d '{"email":"user1@example.com","password":"Passw0rd!","role":"USER"}' || true
echo
curl -sS -X POST "http://localhost:8081/api/auth/register" -H 'content-type: application/json' -d '{"email":"admin1@example.com","password":"AdminPassw0rd!","role":"ADMIN"}' || true
echo
