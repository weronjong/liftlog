# LiftLog — Setup & Deployment Guide

## Prerequisites
Make sure you have these installed on your Mac:
- Node.js v18+ → check with `node -v`
- npm → check with `npm -v`
- Git → check with `git --version`

If Node isn't installed: https://nodejs.org (download the LTS version)

---

## Step 1 — Install dependencies

Open Terminal and navigate to the project folder:

```bash
cd liftlog

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

## Step 2 — Set up MongoDB Atlas (free cloud database)

1. Go to https://cloud.mongodb.com and create a free account
2. Click **"Build a Database"** → choose the **FREE** tier (M0)
3. Choose a region (Singapore is closest to you)
4. Under **Security > Database Access**, click **"Add New Database User"**
   - Set a username and password — save these somewhere
5. Under **Security > Network Access**, click **"Add IP Address"** → choose **"Allow Access from Anywhere"** (0.0.0.0/0) for now
6. Go to **Databases** → click **"Connect"** → choose **"Drivers"**
7. Copy the connection string — it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<username>` and `<password>` with your credentials
9. Add `/liftlog` before the `?` to name your database:
   ```
   mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/liftlog?retryWrites=true&w=majority
   ```

---

## Step 3 — Configure environment variables

Inside the `server/` folder, create a file called `.env`:

```bash
cd server
cp .env.example .env
```

Then open `.env` and fill in your values:
```
PORT=5000
MONGO_URI=<your MongoDB connection string from Step 2>
JWT_SECRET=liftlog_super_secret_2024_changeme
CLIENT_URL=http://localhost:5173
```

> ⚠️ Never commit your `.env` file to Git. It's already in `.gitignore`.

---

## Step 4 — Run locally

Open **two terminal windows**:

**Terminal 1 — Backend:**
```bash
cd liftlog/server
npm run dev
```
You should see: ✅ MongoDB connected  🚀 Server running on port 5000

**Terminal 2 — Frontend:**
```bash
cd liftlog/client
npm run dev
```
Open http://localhost:5173 in your browser.

---

## Step 5 — Test it works
1. Go to http://localhost:5173/register and create an account
2. Log in and add some workouts
3. Check the Progress tab — your data should appear

---

## Step 6 — Deploy (make it a real live website)

### Deploy Backend to Render (free)
1. Push your project to GitHub first:
   ```bash
   cd liftlog
   git init
   git add .
   git commit -m "initial commit"
   # Create a repo on GitHub, then:
   git remote add origin https://github.com/yourusername/liftlog.git
   git push -u origin main
   ```
2. Go to https://render.com and sign up with GitHub
3. Click **"New"** → **"Web Service"**
4. Connect your GitHub repo
5. Set these settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
6. Under **Environment Variables**, add:
   - `MONGO_URI` → your MongoDB connection string
   - `JWT_SECRET` → your secret
   - `CLIENT_URL` → your Vercel URL (you'll get this in the next step)
7. Click **Deploy** — Render gives you a URL like `https://liftlog-api.onrender.com`

### Deploy Frontend to Vercel (free)
1. Go to https://vercel.com and sign up with GitHub
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repo
4. Set **Root Directory** to `client`
5. Under **Environment Variables**, add:
   - `VITE_API_URL` → your Render backend URL
6. Click **Deploy** — Vercel gives you a URL like `https://liftlog.vercel.app`
7. Go back to Render and update `CLIENT_URL` to your Vercel URL

### Update vite.config.js for production
In `client/vite.config.js`, the proxy only works locally. For production, update your axios calls to use the full API URL by adding this to `client/.env.production`:
```
VITE_API_URL=https://liftlog-api.onrender.com
```

And in `client/src/main.jsx`, add before the render:
```javascript
import axios from "axios";
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "";
```

---

## Step 7 — Install as PWA on your phone
1. Open your Vercel URL on your iPhone/Android browser
2. **iPhone:** Tap the Share button → "Add to Home Screen"
3. **Android:** Tap the 3-dot menu → "Add to Home Screen" (or Chrome shows a banner automatically)

LiftLog will now appear as an app icon on your home screen! 🎉

---

## Project structure recap
```
liftlog/
├── server/
│   ├── index.js          ← Express app entry
│   ├── models/
│   │   ├── User.js       ← User schema (auth)
│   │   └── Workout.js    ← Workout schema
│   ├── routes/
│   │   ├── auth.js       ← /api/auth/login, /register, /me
│   │   └── workouts.js   ← /api/workouts (CRUD)
│   └── middleware/
│       └── auth.js       ← JWT verification
└── client/
    ├── src/
    │   ├── pages/        ← Login, Register, Dashboard
    │   ├── components/   ← LogTab, ProgressTab, TipsTab
    │   └── context/      ← AuthContext (JWT state)
    └── vite.config.js    ← PWA config
```

---

## Troubleshooting

**"Cannot connect to MongoDB"** → Check your MONGO_URI in .env, and make sure your IP is whitelisted in Atlas

**"Port 5000 already in use"** → Run `lsof -ti:5000 | xargs kill` in terminal

**Workouts not saving** → Check the server terminal for error logs; make sure the JWT token is being sent

**PWA not showing "Add to Home Screen"** → Must be served over HTTPS (Vercel handles this automatically)
