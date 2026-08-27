# EDA: Balances Service — Evaluation

Objetivo

- Validar que o microsserviço `Balances` consome eventos `TransactionCreated` publicados pelo `Wallet Core` via Kafka, atualiza saldos em seu próprio banco e expõe `GET /balances/{account_id}` na porta `3003`.

Comando único

```bash
docker compose up -d --build
```

Serviços e portas

- Wallet Core (produtor): `:8080`
- Balances (consumer + API): `:3003`
- MySQL (wallet): `:3306`
- MySQL (balances): `:3307` (mapeado localmente)
- Kafka: `:9092` (advertised), internal `kafka:29092`

Smoke tests (5 minutos)

1. Ver containers:

```bash
docker compose ps
```

2. Consultar saldo seed (valores iniciais):

```bash
curl -s http://localhost:3003/balances/account-1 | jq
# esperado: {"account_id":"account-1","balance":1000}
curl -s http://localhost:3003/balances/account-2 | jq
# esperado: {"account_id":"account-2","balance":500}
```

3. Criar transação via Wallet Core (produz evento):

```bash
curl -X POST http://localhost:8080/transactions \
  -H "Content-Type: application/json" \
  -d '{"account_id_from":"account-1","account_id_to":"account-2","amount":150.5}'
```

4. Verificar consumo e resultado (aguarde 1-3s):

```bash
curl -s http://localhost:3003/balances/account-1 | jq
curl -s http://localhost:3003/balances/account-2 | jq
# account-1 deve diminuir em 150.5; account-2 deve aumentar em 150.5
```

5. Conferir DB balances (opcional):

```bash
docker exec -it $(docker compose ps -q mysql_balances) \
  mysql -uroot -proot balances -e "SELECT account_id,balance FROM balances;"
```

Logs para debugging

```bash
docker compose logs -f balances
docker compose logs -f goapp
```
