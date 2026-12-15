# ARRP Admin — frontend

Angular administration panel for **American Reality Roleplay (ARRP)**, a Hungarian GTA V roleplay community on FiveM with more than 50,000 registered players. A hobby project I have developed since December 2021.

Server staff use it to manage players, vehicles, the car shop, bank accounts, bans, communities, jobs, duty records and inventories, and to follow statistics and reports. The REST API is provided by [arrp-admin-backend](https://github.com/gbalazsfalvi/arrp-admin-backend).

## Highlights

- **Pages**: home, players, administrators, bank, ban list, cars, car shop, community, duty, inventory, jobs, reports and statistics.
- **Typed API client** generated from the backend's OpenAPI specifications (`src/app/shared/openapi`).
- **State management** with Akita, including filtering, and persistent preferences with localForage.
- **Login with one-time codes**: password plus an e-mailed code, handled by an HTTP interceptor.
- **Charts** with ngx-charts, **themes** and **Hungarian / English** translations with ngx-translate.
- **Deployment**: an nginx container image (`Dockerfile`, `docker/prod/default.conf`) or a small Express server (`server.js`) that serves the build and proxies the API.

## Tech stack

Angular 12 · Angular Material · TypeScript · RxJS · Akita · ngx-translate · ngx-charts · OpenAPI Generator · nginx

## Run locally

Requirements: Node.js 14 or 16 (the version range supported by Angular 12) and a running backend.

```sh
npm ci
npm start   # serves on http://localhost:4200 and proxies the API using proxy-conf.json
```

Point `proxy-conf.json` at your backend instance.

## About this public copy

- The complete commit history since 2021 is kept, with the original dates.
- Before publication, live server addresses, personal domains and build archives (`dist.zip`) were removed from every commit, and the author identity was unified.
- The project was bootstrapped from an existing Angular project template. Its project name, asset folder and storage key were renamed in 2026; the API base path (`/translator/service`) was kept for compatibility with the backend.
