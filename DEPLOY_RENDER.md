Reservation Safari — Deploy to Render

This file describes how to deploy the frontend and backend to Render (https://render.com).

Overview
- Frontend: Vite React app (build to `dist`) — deploy as a static site or Docker service.
- Backend: Node/Express app (server/) — deploy as a web service (Docker or Node) and expose on port 3001.

Prerequisites
- Push this repository to a GitHub repo (public or private).
- A Render account with access to the GitHub repo.
- Render service environment variables and secrets (JWT secret, email creds, etc.).

Recommended Render setup (manual)
1. Push repo to GitHub (example):

   git remote add origin <your-git-url>
   git branch -M main
   git push -u origin main

2. Frontend (Static Site)
   - In Render, click "New" → "Static Site".
   - Connect your GitHub repo and choose the `main` branch.
   - Build Command: `npm install && npm run build`
   - Publish directory: `dist`
   - Set Environment Variables (optional):
     - `VITE_API_URL` → `https://<your-backend-url>` (set after backend deployed)
   - Create the site and deploy.

   Note: Alternatively, create a Web Service using `Dockerfile.frontend`.

3. Backend (Web Service)
   - In Render, click "New" → "Web Service".
   - Connect the same GitHub repo and choose the `main` branch.
   - Environment: Docker
   - Dockerfile Path: `Dockerfile.backend` (file in repo root)
   - Plan: Free / Starter depending on account
   - Environment Variables (set secrets in Render):
     - `NODE_ENV=production`
     - `PORT=3001`
     - `JWT_SECRET` (set a strong secret)
     - `WEBHOOK_SECRET` (optional)
     - `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_FROM_NAME` (if email features required)
     - `ALLOWED_ORIGINS` — include frontend URL, e.g. `https://reservation-safari-frontend.onrender.com`
   - Click "Create Web Service" and wait for build + deploy.

4. Update Frontend env and re-deploy
   - After backend is live, set `VITE_API_URL` on the frontend Render site to the backend's URL (ex: `https://reservation-safari-backend.onrender.com`).
   - Trigger a new deploy of the frontend (Render will rebuild with the correct API URL embedded in the build).

5. DNS / Custom domain
   - If you want `reservation-safari-frontend.onrender.com` as the URL, Render will provide a default subdomain when the static site is created.
   - If you have a custom domain, configure DNS according to Render docs and attach it from the Render dashboard.

## Persistent data (required)

The backend stores imported packages and other records in `server/data.json` and uploaded files under `/var/data/uploads`. Render's container filesystem is deleted on deploy, restart, or service recreation unless a persistent disk is attached.

When creating or updating the backend service:

1. Attach a Render Disk named `reservation-safari-data`.
2. Set the mount path to `/var/data` and size to at least 1 GB.
3. Set `DATA_DIR=/var/data` and `UPLOAD_DIR=/var/data/uploads`.

The included `render.yaml` configures this automatically. On the first start after attaching the disk, the application copies the bundled initial database to the disk. Subsequent imports and updates remain on the disk across refreshes, deploys, and restarts.

Before adding the disk, data imported into an ephemeral container cannot be recovered after a restart. Re-import it once after persistent storage is attached.

Local test commands (before deploying)
- Run backend locally:

  cd server
  npm install
  node server.js

- Run frontend locally:

  npm install
  npm run dev

Troubleshooting notes
- CORS: Ensure `ALLOWED_ORIGINS` includes your frontend URL(s).
- JWT: Backend signs tokens with `JWT_SECRET`; set the same or a strong secret in Render.
- Build-time env: `VITE_API_URL` is baked into the frontend build — set on Render and re-deploy frontend after backend URL is known.
- If you prefer automation: connect the repo to Render and enable automatic deploys on push to `main`.

Optional: render.yaml
- You can create a `render.yaml` file with your service definitions to set up Render services programmatically. Rendering an example `render.yaml` is possible, but it requires secrets to be set via the Render dashboard or API.

If you plan to use Render, there's a `render.yaml` manifest in the repo you can use as a starting point.
Update the placeholders and set secrets in the Render dashboard before creating services from the manifest.

If you want, I can also:
- Create a GitHub Actions workflow that triggers Render deploys via the Render API (you'll need to provide a `RENDER_API_KEY` secret).
- Walk you step-by-step through creating services in the Render UI and setting required secrets.

Tell me which you'd like me to do next: add the GitHub Actions workflow, or walk you through the Render UI interactively.