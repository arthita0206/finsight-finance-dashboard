# FinSight Dashboard

FinSight Dashboard is a React + Vite finance dashboard upgraded with Supabase Authentication so it behaves more like a real SaaS product instead of a frontend-only assignment.

## What This Version Adds

- Supabase email/password authentication
- Login page
- Signup page
- Protected dashboard route
- Redirects for authenticated and unauthenticated users
- Persistent auth sessions across refreshes
- Auth context and route guards
- Logged-in user email in the dashboard topbar
- Logout flow

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Recharts
- Lucide React
- Supabase Auth (`@supabase/supabase-js`)

## Project Structure

```text
src/
├── components/
│   ├── AuthShell.jsx
│   ├── ScreenLoader.jsx
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   └── ...
├── context/
│   ├── AuthContext.jsx
│   └── DashboardContext.jsx
├── hooks/
│   └── useAuth.js
├── pages/
│   ├── LoginPage.jsx
│   └── SignupPage.jsx
├── routes/
│   ├── AppRoutes.jsx
│   ├── ProtectedRoute.jsx
│   └── PublicRoute.jsx
├── services/
│   └── supabase.js
├── sections/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Required Install Commands

Run these in the project root:

```bash
npm install
npm install react-router-dom @supabase/supabase-js
```

If you prefer a single command:

```bash
npm install react-router-dom @supabase/supabase-js
```

## Supabase Setup

1. Go to [Supabase](https://supabase.com/) and create a new project.
2. Open your Supabase project dashboard.
3. Go to `Project Settings` -> `API`.
4. Copy:
   - `Project URL`
   - `anon public key`
5. In Supabase, go to `Authentication` -> `Providers`.
6. Make sure `Email` provider is enabled.
7. In `Authentication` -> `URL Configuration`, add your local and production URLs:
   - Local: `http://localhost:5173`
   - Production: your Vercel domain

## Environment Variables

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

A sample file is included at:

- [`.env.example`](C:\Users\Arthita\Desktop\coding\finance dashboard\.env.example)

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Add your `.env` file.

3. Start the dev server:

```bash
npm run dev
```

4. Open:

```text
http://localhost:5173
```

## Authentication Flow

- `/login` and `/signup` are public routes
- `/` is protected
- If no session exists, users are redirected to `/login`
- If a session already exists, users are redirected away from auth pages
- Supabase persists the session across refreshes
- The dashboard topbar shows the logged-in email and a logout button

## Dashboard Functionality Preserved

The following existing features remain intact:

- Overview cards
- Charts
- Insights
- Transaction filters
- Add/edit/delete transaction flows
- Local transaction persistence
- Role switcher (`Viewer` / `Admin`)
- Dark modern dashboard styling

## Redeploy on Vercel

1. Push the updated project to your Git repository.
2. Open your Vercel project.
3. Go to `Settings` -> `Environment Variables`.
4. Add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Redeploy the project.

If you use the Vercel CLI:

```bash
vercel --prod
```

## Files Added

- [src/services/supabase.js](C:\Users\Arthita\Desktop\coding\finance dashboard\src\services\supabase.js)
- [src/context/AuthContext.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\context\AuthContext.jsx)
- [src/hooks/useAuth.js](C:\Users\Arthita\Desktop\coding\finance dashboard\src\hooks\useAuth.js)
- [src/routes/AppRoutes.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\routes\AppRoutes.jsx)
- [src/routes/ProtectedRoute.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\routes\ProtectedRoute.jsx)
- [src/routes/PublicRoute.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\routes\PublicRoute.jsx)
- [src/pages/LoginPage.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\pages\LoginPage.jsx)
- [src/pages/SignupPage.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\pages\SignupPage.jsx)
- [src/components/AuthShell.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\components\AuthShell.jsx)
- [src/components/ScreenLoader.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\components\ScreenLoader.jsx)
- [`.env.example`](C:\Users\Arthita\Desktop\coding\finance dashboard\.env.example)

## Files Modified

- [package.json](C:\Users\Arthita\Desktop\coding\finance dashboard\package.json)
- [src/main.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\main.jsx)
- [src/components/Topbar.jsx](C:\Users\Arthita\Desktop\coding\finance dashboard\src\components\Topbar.jsx)
- [`.gitignore`](C:\Users\Arthita\Desktop\coding\finance dashboard\.gitignore)

## Notes

- No secrets are hardcoded.
- Supabase auth uses Vite environment variables only.
- The auth UI is styled to match the existing dark dashboard theme.
- The current implementation uses email/password auth only, as requested.
