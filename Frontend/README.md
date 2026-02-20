# DIWA Frontend

Frontend-only implementation for the DIWA upload portal, ready to run without backend dependency.

## Run

1. Install dependencies:
   `npm install`
2. Start dev server:
   `npm run dev`
3. Build production bundle:
   `npm run build`

## Demo Login

- Admin user: `admin@diwa.fi`
- Admin password: `admin123`
- Researcher user: `john@oulu.fi`
- Researcher password: `researcher123`

## What Is Included

- Full 9-page frontend flow (login, dashboard, setup details, upload, history, upload details, admin pages)
- Centralized in-app data layer (`contexts/DataContext.tsx`) for consistent CRUD behavior
- Shared notifications, confirmations, dark mode, responsive tables/cards
- Site logo integrated from `assets/logo/logo.png`

## Notes

- This frontend currently runs in self-contained mode (no backend required).
- Data is seeded from `data/mockData.ts` and then managed in memory during runtime.
