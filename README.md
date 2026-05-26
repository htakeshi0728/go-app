# Go App (Minimal API)

## Run locally
go run main.go

Open:
http://localhost:8080
http://localhost:8080/jobs

## Build
go build -o app
./app

## Endpoints
GET /        -> health check
GET /jobs    -> sample jobs (JSON)
POST /apply  -> apply (no body needed)
