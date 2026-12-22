# MR.GYM – Hybrid Fitness, Bodybuilding, Boxing & Online Transformation Club

**Tagline:** BUILD STRONG. FIGHT HARD. TRANSFORM YOURSELF.

A responsive, India-formatted (`₹` INR, `kg`, `cm`, `en-IN`, IST) React.js application combining a luxury gym website, Bodybuilding & Strength programs, Boxing Academy, Online Boxing Academy, Online Weight Loss & Indian Meal Planner platform, Photo Upload Studio, and 4 role-based dashboards (Member, Trainer, Nutrition Coach, Admin).

## Architecture & Quality Standards

- **Route Code-Splitting:** Every page is lazy-loaded via `React.lazy()` + `<Suspense>` with a dark branded loader fallback.
- **Error Resilience:** Global `ErrorBoundary` catches unexpected rendering issues cleanly with reload/home actions.
- **Accessibility & Motion:** Global `prefers-reduced-motion` support across CSS, Framer Motion (`<MotionConfig reducedMotion="user">`), and GSAP ScrollTrigger hooks.
- **State & Local Persistence:** Clean React Context separation (`AuthContext`, `GymDataContext`, `OnlinePlatformContext`, `ToastContext`) backed by versioned `localStorage` keys (`mrgym_in_v1_*` / `mrgym_online_v1_*`).
- **Demo Auth Note:** Uses a non-cryptographic demo digest solely to avoid persisting plain-text password strings in `localStorage`. Real production deployments require a secure backend with `bcrypt`/`Argon2` hashing and HTTP-only session cookies/JWTs.

## Key Routes

- **Public Website:** `/`, `/about`, `/programs`, `/boxing`, `/advanced-training`, `/trainers`, `/membership`, `/schedule`, `/contact`, `/login`, `/register`
- **Online Platform:** `/online-training`, `/online-boxing`, `/online-boxing/programs`, `/online-boxing/lessons`, `/online-boxing/live-classes`, `/online-weight-loss`, `/online-weight-loss/programs`, `/online-weight-loss/nutrition`, `/online-weight-loss/coaching`, `/online-membership`
- **Member Dashboard:** `/dashboard`, `/member/dashboard`, `/member/boxing`, `/member/weight-loss`, `/member/workouts`, `/member/meal-planner`, `/member/progress`, `/member/bookings`, `/member/profile`
- **Trainer / Coach / Admin:** `/trainer/dashboard`, `/coach/dashboard`, `/admin`, `/admin/online-programs`, `/admin/boxing-classes`, `/admin/weight-loss`, `/admin/members`

## Demo Accounts (`/login`)

| Role | Email | Password |
| :--- | :--- | :--- |
| Member | `member@mrgym.club` | `Password123!` |
| Trainer | `trainer@mrgym.club` | `Trainer123!` |
| Nutrition Coach | `coach@mrgym.club` | `Coach123!` |
| Admin | `admin@mrgym.club` | `Admin123!` |

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

> **Important:** Pricing (`₹`), Mumbai contact info, bookings, meal estimates, video previews, live classrooms, coach messaging, authentication, and payments are **frontend demos only**. Real streaming, video calls, auth, and payment processing require live backend integrations.
