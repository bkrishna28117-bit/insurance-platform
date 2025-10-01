# Insurance Microservices Starter (Node/TypeScript + Azure SQL + AKS)

Generated on 2025-10-01T10:15:31.936158Z.

This is a runnable skeleton for:
- auth-service, customer-service, policy-service, claim-service, payment-service, notification-service, document-service
- Azure SQL schemas via Flyway
- Docker Compose for local dev
- Helm chart for AKS
- Postman collection and seed script

## Quickstart
```bash
npm i
docker compose up -d sqlserver
./seed.sh
docker compose up -d
# open http://localhost:8081/swagger
```
