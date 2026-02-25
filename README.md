# AP Stats Compass

AP Statistics study app — 9 units, concepts, flashcards, and quiz. Built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Deploy to Vercel

### Option 1: Vercel CLI

1. Install the CLI (if needed): `npm i -g vercel`
2. Log in: `vercel login`
3. From this directory run:
   ```bash
   vercel
   ```
   For production: `vercel --prod`

### Option 2: GitHub + Vercel

1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import the repo. Vercel will detect Vite and set:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Future pushes to the main branch will auto-deploy.

No extra config is required; Vite SPAs work on Vercel by default.
