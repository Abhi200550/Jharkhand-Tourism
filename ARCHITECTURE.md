# Jharkhand-Tourism

## How it works

The auth client and health check use REACT_APP_API_URL including /api. Production defaults to /api on the same host. Proxy that prefix to Express in server/. Keep MongoDB, AI and payment credentials on the server.

Start with [client/src/config/api.js](client/src/config/api.js).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
cd client
npm ci --ignore-scripts
npm run build
```

The web output is in `client/build/`. Check /api/health, sign-in and logout against a disposable backend.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
