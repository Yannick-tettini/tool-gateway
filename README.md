# tool-gateway (v0.1.1)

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

## Déploiement sur Render (GitHub)
1) Crée un repo GitHub avec ces fichiers.
2) Connecte Render à GitHub et choisis ce repo.
3) Build Command: `npm install --include=dev && npm run build`
4) Start Command: `npm start`
5) Variables d'environnement:
```
API_KEY=ta_cle_secrete_longue
ALLOWLISTED_HOSTS=api.github.com,api.openai.com
WRITE_ROOT=./runtime_out
PORT=8787
```
6) Déploie puis vérifie `GET /health`.

> Note: `--include=dev` garantit l'installation des types TypeScript sur Render.

