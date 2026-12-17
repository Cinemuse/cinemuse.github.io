# Cinemuse Registration Page

A simple static registration page for Cinemuse, published on GitHub Pages at `https://cinemuse.github.io/`.

## Turning registration on and off

Public sign-ups stay off by default in Supabase so unwanted users cannot register.

1. Open the **CinemuseDB** project in the **Supabase Dashboard**.
2. Go to **Authentication → Sign In / Providers → Email** (or **Authentication → Settings**).
3. Turn **Allow new users to sign up** **ON**, share `https://cinemuse.github.io/`, wait for the new user to submit the form, and turn it back **OFF**.
4. Keep **Confirm email** **OFF** so the new user can sign into the Cinemuse app right away without confirming an email link.

## GitHub setup (one-time)

1. Host this repository as public `Cinemuse/cinemuse.github.io`.
2. In **Settings → Secrets and variables → Actions**, add the repository secret `ENV_FILE` with `SUPABASE_URL` and `SUPABASE_ANON_KEY` (the same two lines as `cinemuse-app`).
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
