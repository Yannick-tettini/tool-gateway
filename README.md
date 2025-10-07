# tool-gateway

Passerelle HTTP minimaliste et sécurisée pour piloter des actions externes depuis n8n / ChatGPT.

## Endpoints
- GET /health
- POST /v1/http_fetch
- POST /v1/write_file

## Sécurité
- Header obligatoire: x-api-key
- Liste blanche d'hôtes via ALLOWLISTED_HOSTS
- Espace d'écriture sandboxé via WRITE_ROOT
- Timeout côté http_fetch

## Déploiement sur Render (sans GitHub)
1) Crée un nouveau Web Service et choisis 'Upload a .zip file'.
2) Upload le ZIP de ce projet.
3) Build Command: `npm install && npm run build`
4) Start Command: `npm start`
5) Variables d'environnement:
```
API_KEY=ta_cle_secrete_longue
ALLOWLISTED_HOSTS=api.github.com,api.openai.com
WRITE_ROOT=./runtime_out
PORT=8787
```
6) Déploie puis vérifie `GET /health`.

## Exemple d'appels

### http_fetch
POST /v1/http_fetch
```json
{
  "url": "https://api.github.com",
  "method": "GET",
  "timeoutMs": 5000
}
```

### write_file
POST /v1/write_file
```json
{
  "relativePath": "apis/github.json",
  "content": "{\"hello\": \"world\"}",
  "overwrite": true
}
```