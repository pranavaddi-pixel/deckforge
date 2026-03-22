# DeckForge — Deployment Guide
## Vercel (frontend) + Render (executor) — both free

---

## STEP 1 — Push to GitHub

1. Go to https://github.com and create a **new private repository** called `deckforge`

2. Open Terminal on your Mac and run:
```bash
# Load nvm first
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Go to your project folder
cd ~/Desktop/PPT/version\ 2/deckforge-v5

# Initialise git and push
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deckforge.git
git push -u origin main
```
Replace `YOUR_USERNAME` with your actual GitHub username.

---

## STEP 2 — Deploy Executor to Render

1. Go to https://render.com and sign up with your GitHub account

2. Click **"New +"** → **"Web Service"**

3. Connect your GitHub account and select the `deckforge` repository

4. Configure the service:
   - **Name:** `deckforge-executor`
   - **Root Directory:** `executor`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** `Free`

5. Click **"Create Web Service"**

6. Wait for the first deploy to finish (2-3 minutes)

7. Copy your executor URL — it looks like:
   `https://deckforge-executor.onrender.com`
   **Save this — you need it in Step 3.**

---

## STEP 3 — Deploy Frontend to Vercel

1. Go to https://vercel.com and sign up with your GitHub account

2. Click **"Add New Project"**

3. Import your `deckforge` repository

4. Configure the project:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)

5. Before deploying, click **"Environment Variables"** and add:

   | Name | Value |
   |------|-------|
   | `ANTHROPIC_API_KEY` | `sk-ant-your-key-here` |
   | `VITE_EXECUTOR_URL` | `https://deckforge-executor.onrender.com` |

   Replace the values with your actual API key and your Render URL from Step 2.

6. Click **"Deploy"**

7. Wait for deploy to finish (1-2 minutes)

8. Your app is live at something like `https://deckforge-abc123.vercel.app`

---

## STEP 4 — Share with your team

Send your team the Vercel URL. That's it — they open it in any browser, no installation.

Login credentials: `admin` / `deck2025` (change these in `frontend/src/App.jsx` before deploying if needed)

---

## IMPORTANT — The cold start

The Render free tier **sleeps after 15 minutes of inactivity**. When someone tries to build a deck after a gap, the executor needs ~30 seconds to wake up. They'll see "Executor not reachable" — they just need to click **↺ Retry Build** after 30 seconds and it will work.

To avoid this, you can keep the executor warm by visiting:
`https://deckforge-executor.onrender.com/health`
before starting a deck build session.

---

## Updating the app

When you make code changes locally:
```bash
git add .
git commit -m "Your change description"
git push
```
Vercel and Render will automatically redeploy within 2-3 minutes.

---

## Changing credentials

Edit `frontend/src/App.jsx` — find the `CREDENTIALS` array at the top:
```js
const CREDENTIALS = [
  { username: "admin", password: "deck2025" },
  { username: "user1", password: "slides123" },
];
```
Add or change entries, then `git push` to redeploy.
