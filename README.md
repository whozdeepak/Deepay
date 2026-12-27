# Deepay

**Domain:** `deepay.ai`

**Official Tagline:** `Birthday Never Forget. just Always Celebrate.`

Deepay is a modern, lightweight, mobile-first Birthday Management & Celebration Platform built with separate **`frontend/`** (Next.js 14 App Router, JavaScript, Tailwind CSS, Auth.js, PWA) and **`backend/`** (Express, MongoDB, Mongoose, Cloudinary, Google ID token verification, JWT auth) applications.

---

## Project Structure

```text
idea/
├── .gitignore                   # Protects data/, .env, .env.local & build artifacts
├── backend/                     # Express + MongoDB + Mongoose REST API
│   ├── config/db.js             # MongoDB connection setup
│   ├── middleware/
│   │   ├── auth.js              # JWT verification & user sanitizer
│   │   └── errorHandler.js      # Centralized API error responses
│   ├── models/
│   │   ├── User.js              # User profile, theme, language & phone state
│   │   ├── Birthday.js          # Birthday schema + leap-day & WhatsApp validation
│   │   └── BirthdayMemory.js    # Year-wise private birthday memories
│   ├── routes/
│   │   ├── auth.js              # POST /api/auth/google (verifies Google idToken)
│   │   ├── user.js              # Profile, theme, timezone, language & WhatsApp hooks
│   │   ├── birthdays.js         # Lean CRUD, 4-item pagination & dashboard stats
│   │   └── memories.js          # List, create & delete memories (+ Cloudinary cleanup)
│   ├── services/
│   │   ├── cloudinary.js        # Cloudinary CDN upload/destroy + Base64 fallback
│   │   └── phoneVerification.js # Strict E.164/India validation + OTP integration hook
│   ├── utils/
│   │   ├── birthdayDate.js      # Timezone & leap-year countdown calculator
│   │   └── validators.js        # Image, timezone, regex & Title Case helpers
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/                    # Next.js 14 App Router (JavaScript only)
    ├── public/
    │   ├── logo2.png            # Favicon, app icon & 6-style loader emblem
    │   ├── hero-birthday.jpg    # Hero, empty state & error page artwork
    │   ├── manifest.json        # PWA Web App Manifest
    │   └── sw.js                # Lightweight service worker (future Web Push ready)
    ├── src/
    │   ├── app/
    │   │   ├── api/auth/[...nextauth]/route.js
    │   │   ├── loading.js       # Global animated route loader
    │   │   ├── not-found.js     # Branded 404 page
    │   │   ├── error.js         # Branded runtime error page
    │   │   ├── login/page.js    # Google OAuth + Guest Preview option
    │   │   ├── dashboard/page.js
    │   │   ├── birthdays/page.js
    │   │   ├── birthdays/add/page.js
    │   │   ├── birthdays/[id]/edit/page.js
    │   │   ├── calendar/page.js
    │   │   ├── wishes/page.js
    │   │   ├── story-maker/page.js
    │   │   ├── memories/page.js
    │   │   ├── profile/page.js
    │   │   ├── settings/page.js
    │   │   ├── globals.css
    │   │   ├── layout.js
    │   │   └── page.js
    │   ├── components/          # Reusable UI, navigation, modals, loader & i18n
    │   ├── hooks/usePwaInstall.js
    │   ├── lib/                 # Auth.js config, API client, constants & 13-lang i18n
    │   └── utils/               # Countdown, elapsed age, compression, wishes & canvas
    ├── .env.example
    ├── next.config.mjs
    ├── tailwind.config.mjs
    └── package.json
```

---

## Key Features Implemented

- **Google OAuth + JWT Auth** — Verified Google `idToken` login, auto user registration, secure sessions, logout, plus safe frontend-only **Guest Preview Mode**.
- **Post-Login Onboarding Modal (Zero-Budget MVP)** — Collects validated WhatsApp number with country code + preferred language (synced to MongoDB); dashboard unlocks after saving without blocking on paid OTP (`isPhoneVerified` stays honestly `false`).
- **Birthday CRUD & Performance** — Mandatory strict WhatsApp validation (blocks invalid/repeated/sequential numbers), Title Case auto-capitalization, optional birth year, leap-year support (Feb 29), client-side image compression, MongoDB `.lean()` reads, and **4-per-page server pagination** (built to stay fast with 1,000+ birthdays).
- **Cloudinary Image Storage** — Auto-uploads photos & saved cards to `deepay/birthdays` and `deepay/memories` with automatic cleanup on edit/delete, plus graceful Base64 fallback if Cloudinary keys are blank.
- **Countdown & Elapsed Age** — Live timezone- & leap-year-aware `Days / Hours / Minutes` countdown and exact `Years / Days / Hours` lived/old indicator.
- **Wishes, Digital Cards & 9:16 Stories** — First-name-only personalization across wishes, PNG digital cards, and 9:16 PNG/JPEG stories for Instagram & WhatsApp Status.
- **13 Languages + Hinglish** — English, Hinglish, Hindi, Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, and Urdu (RTL) with native wish generation and MongoDB sync.
- **PWA Install Experience** — Play Store–style post-add install modal with real `beforeinstallprompt` support, iOS/browser fallback guides, and persistent installed-state detection so the popup stops repeating after installation.
- **Polished Responsive UI** — Indian tricolor + Royal Navy theme, light/dark mode, hero 10-phrase typewriter, smooth CSS animations, 6-style curved-square `/logo2.png` loader, branded 404/Error pages, compact 4-item floating mobile dock, and light footer with social links.

---

## Local Setup

### 1. Backend (`backend/`)
```powershell
cd backend
npm install
copy .env.example .env
# Fill MONGODB_URI, GOOGLE_CLIENT_ID, JWT_SECRET, and optional CLOUDINARY_* keys
npm run dev
```
Verify at `http://localhost:5000/api/health` (`"status": "ok"`, `"imageStorage": "cloudinary"` when keys are configured).

### 2. Frontend (`frontend/`)
```powershell
cd frontend
npm install
copy .env.example .env.local
# Fill NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
npm run dev
```
Visit `http://localhost:3000` (listens on `-H 0.0.0.0` so you can also preview UI on phones over the same Wi-Fi).

---

## Pre-Launch Security Checklist

- [ ] Replace `JWT_SECRET` in `backend/.env` and `NEXTAUTH_SECRET` in `frontend/.env.local` with strong 64-character random strings (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
- [ ] Rotate MongoDB password, Google OAuth Client Secret, and Cloudinary API Secret if they were ever stored outside `.env` / `.env.local`.
- [ ] Confirm `data/`, `.env`, and `.env.local` are never committed (already ignored in root `.gitignore`).
- [ ] Replace placeholder social URLs (`instagram.com`, etc.) in `frontend/src/app/page.js` with official Deepay handles.
- [ ] Run `npm run build` in `frontend/` and complete one full end-to-end test before deploying to Vercel (frontend) and Render/Railway (backend).

---

## Future Roadmap (Excluded from MVP)

- Live Web Push (VAPID) scheduled birthday reminders
- Official Meta WhatsApp Cloud API / Twilio Verify OTP (when budget/revenue supports it)
- Full 13-language translation of remaining secondary labels and calendar month names
