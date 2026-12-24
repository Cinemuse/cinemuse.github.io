# Cinemuse GitHub Pages Site

Published on GitHub Pages at `https://cinemuse.github.io/`:

- **`/`** — The Cinemuse Web app (with login built in, plus direct links such as `/explore`, `/library`, `/settings`, `/history`, `/movie/<id>`, `/tv/<id>`, and `/person/<id>`).
- **`/signup/`** — The static account registration page (`index.html`).
- **`/download/`** — The app downloads page for Android, Windows and Linux (`download/index.html`).
- **`/cast/`** — The Cinemuse Cast Web Receiver.

## Turning registration on and off

Public sign-ups stay off by default in Supabase so unwanted users cannot register.

1. Open the **CinemuseDB** project in the **Supabase Dashboard**.
2. Go to **Authentication → Sign In / Providers → Email** (or **Authentication → Settings**).
3. Turn **Allow new users to sign up** **ON**, share `https://cinemuse.github.io/signup/`, wait for the new user to submit the form, and turn it back **OFF**.
4. Keep **Confirm email** **OFF** so the new user can sign into the Cinemuse app right away without confirming an email link.

## GitHub setup (one-time)

1. Host this repository as public `Cinemuse/cinemuse.github.io`.
2. In **Settings → Secrets and variables → Actions**, add the repository secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. To trigger deploys automatically from `Cinemuse/cinemuse-app` releases, add a fine-grained personal access token with **Actions: Read and write** on `Cinemuse/cinemuse.github.io` as the `PAGES_DEPLOY_TOKEN` secret in `Cinemuse/cinemuse-app`.
5. To deploy a Web build from `cinemuse-app` `main` before cutting a release, run **Actions → Deploy Cinemuse Site → Run workflow** and select `web_source: main`.
