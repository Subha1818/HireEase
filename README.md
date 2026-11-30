# HireEase

HireEase is a Driver and Maid Hiring System built with Next.js (App Router), TypeScript, Tailwind CSS, Prisma ORM, Neon PostgreSQL, and Auth.js (v5).

## Stage 1 Scope

- Light-theme UI with custom design tokens (`#FAF8F5` background, `#6C4DF6` primary, `#FF6B4A` secondary, `#14B8A6` teal, `#FFC83D` yellow)
- Prisma schema with Auth.js models (`User`, `Account`, `Session`, `VerificationToken`) and `Role` (`HIRER`, `PROVIDER`, `ADMIN`)
- Google OAuth authentication via Auth.js v5 with Prisma adapter and JWT session strategy
- Onboarding flow (`/onboarding`) to select `HIRER` or `PROVIDER` and save phone and city
- Route protection in `src/proxy.ts` (Next.js 16 proxy convention)
- Landing page (`/`), login page (`/login`), onboarding (`/onboarding`), and dashboard placeholder (`/dashboard`)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create a Neon PostgreSQL Database

1. Sign in to [Neon Console](https://console.neon.tech) and create a new project (e.g., `hireease`).
2. Copy both connection strings from your project dashboard:
   - **Pooled connection** (contains `-pooler` in the host) -> `DATABASE_URL`
   - **Direct connection** (non-pooled host) -> `DIRECT_URL`

### 3. Configure Google OAuth

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project, then go to **APIs & Services > OAuth consent screen** and configure it for External users.
3. Go to **APIs & Services > Credentials > Create Credentials > OAuth client ID**.
4. Choose **Web application** as the application type.
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000`
6. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/api/auth/callback/google`
7. Copy the **Client ID** (`AUTH_GOOGLE_ID`) and **Client Secret** (`AUTH_GOOGLE_SECRET`).

### 4. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:

- `DATABASE_URL` — Neon pooled PostgreSQL connection string
- `DIRECT_URL` — Neon direct PostgreSQL connection string
- `AUTH_SECRET` — Random secret (generate with `npx auth secret`)
- `AUTH_GOOGLE_ID` — Google OAuth Client ID
- `AUTH_GOOGLE_SECRET` — Google OAuth Client Secret
- `AUTO_VERIFY_PROVIDERS` — `"false"` (default) so new provider profiles require admin approval, or `"true"` to auto-verify

### 5. Run Prisma Migrations, Seed Data & Admin Setup

Generate the Prisma client, apply migrations to Neon, and optionally seed sample data or promote an admin user:

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run make-admin -- you@example.com
```

*(If you modify `prisma/schema.prisma` later during development, run `npx prisma migrate dev --name <change>`.)*

### 6. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
