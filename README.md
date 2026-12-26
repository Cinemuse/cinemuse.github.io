# Cinemuse GitHub Pages Site

Published on GitHub Pages at `https://cinemuse.github.io/`:

- **`/`** — The Cinemuse Web app (with login built in, plus direct links such as `/explore`, `/library`, `/settings`, `/history`, `/movie/<id>`, `/tv/<id>`, and `/person/<id>`).
- **`/signup/`** — The static account registration page (`index.html`).
- **`/download/`** — The app downloads page for Android, Windows and Linux (`download/index.html`).
- **`/status/`** — What works in Cinemuse today, for signed-in users (`status/index.html`; its words are in `status/status.js`, tried with `node --test status/status.test.js`). It reads `status/status.json` from the project's private Storage bucket, which a daily check replaces every morning.
- **`/cast/`** — The Cinemuse Cast Web Receiver.
- **`/brand/`** — The brand page: the look of the app and the idea behind it. Kept here ready built (`brand/`).

## GitHub setup (one-time)

1. Host this repository as public `Cinemuse/cinemuse.github.io`.
2. In **Settings → Secrets and variables → Actions**, add the repository secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. To trigger deploys automatically from `Cinemuse/cinemuse-app` releases, add a fine-grained personal access token with **Actions: Read and write** on `Cinemuse/cinemuse.github.io` as the `PAGES_DEPLOY_TOKEN` secret in `Cinemuse/cinemuse-app`.
5. To deploy a Web build from `cinemuse-app` `main` before cutting a release, run **Actions → Deploy Cinemuse Site → Run workflow** and select `web_source: main`.
