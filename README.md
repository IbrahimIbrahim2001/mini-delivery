# Mini Delivery

Arabic (RTL), responsive mini delivery app built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.

**Live demo:** https://mini-delivery-delta.vercel.app/

## Test accounts

| Role   | Email            | Password  |
| ------ | ---------------- | --------- |
| Admin  | admin@gmail.com  | admin123  |
| Client | client@gmail.com | client123 |

## Features

- **Storefront and cart:** product list, cart saved in LocalStorage, checkout form validated with React Hook Form and Zod.
- **Location and delivery fee:** Leaflet map with Geolocation or a draggable pin. The delivery fee is calculated automatically from the Haversine distance between the store and the customer.
- **Admin dashboard:** orders table with search and status filter, and optimistic status updates with rollback on failure.
- **Live tracking (simulation):** the order page shows a driver moving toward the customer, updating every 3 seconds.

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI), zustand, React Hook Form, Zod, react-leaflet.

## Run locally

```bash
pnpm install
pnpm dev
```

## Notes

- Users come from `src/data/users.json`. Login is a Server Action that sets an httpOnly cookie, and `/admin` is protected by `proxy.ts` and a server-side role check.
- Cart and orders are stored in LocalStorage (no backend), so each browser has its own data.
