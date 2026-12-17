# SkillConnect

SkillConnect helps people in Nairobi find and book a mechanic, plumber or electrician they can trust. This repo is the website. The API is in [Skill-Connect-Backend](https://github.com/BrianMbithi1/Skill-Connect-Backend).

- **Live site:** https://skill-connect-frontend-three.vercel.app/
- **API docs:** https://skill-connect-backend-nine.vercel.app/docs
- **ERD:** https://dbdiagram.io/d/6b238f21a0e1079a3a822793

## What it does

Customers search for a service, book it, follow the job and rate it when it's done. Providers list their services and accept or decline jobs. Admins approve new providers. You can sign up with email or Google.

## Built with

React, Vite, React Router and Tailwind CSS. Tests use Vitest, Testing Library and a fake API (MSW). The site is hosted on Vercel and deployed with GitHub Actions.

The colours are black (`#111111`) for navigation and headings, yellow (`#FACC15`) for buttons and highlights, and white for the background.

## Running it

```bash
npm install
cp .env.example .env
npm run dev
```

This uses the real API on port 8000. To use the fake API instead, run `npm run dev:mock` and log in as `brian@example.com` (customer), `juma@example.com` (provider) or `admin@example.com` (admin). The password is `password123`.

Settings in `.env`: `VITE_API_URL` (the API address), `VITE_GOOGLE_CLIENT_ID` (for Google sign-in) and `VITE_USE_MOCKS` (`true` for the fake API).

## Tests

```bash
npm run test:ci
```

The build fails if coverage drops below 75%.

## Deployment

Pull requests run the tests. Pushing to `production` makes a Vercel preview, and pushing to `main` updates the live site. GitHub needs the secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.

## Team

- **Stephen:** login, sign-up, Google sign-in and account page
- **Brian** (scrum master): home page, search, provider pages and My services
- **Rodha:** fake API, bookings and the provider Jobs page
- **Godwin:** project setup, layout, admin approvals, reviews, saving and deployment
