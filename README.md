# SkillConnect

SkillConnect helps people in Nairobi find a mechanic, plumber or electrician they can trust. You can find help for a car that won't start, a blocked drain or a tripping breaker, book it, and rate the job when it's done.

This is the website. The API is in [Skill-Connect-Backend](https://github.com/BrianMbithi1/Skill-Connect-Backend).

## Links

- **Live site:** https://skill-connect-frontend-three.vercel.app/
- **API docs:** https://skill-connect-backend-nine.vercel.app/docs
- **ERD:** https://dbdiagram.io/d/6b238f21a0e1079a3a822793

## What you can do

- **Customers** can search by trade, keyword, area and price, book a job as an emergency, for today or for a set time, follow their bookings, cancel them, rate finished jobs and save providers or services for later.
- **Providers** can set up a business profile, list their services and prices, accept or decline requests, start and complete jobs, and switch themselves off when they're too busy.
- **Admins** approve new providers before customers can see them.
- Anyone can sign up with an email or with Google.

## What we used

- React 18 and Vite
- React Router for the pages
- Tailwind CSS 4 for the styling
- Google sign-in (`@react-oauth/google`)
- Vitest, Testing Library and MSW for testing against a fake API
- Vercel for hosting, deployed through GitHub Actions

## The look

We called the theme "Workshop". It uses pine green (`#1E5E52`) for the main buttons and links, and its complementary colour, berry (`#B8325A`), for booking buttons, emergencies and saved items. The background is a soft sage (`#EEF1EC`) and corners are only slightly rounded (3px).

The icons are our own simple line drawings: a tyre, a pipe and a plug for the three trades, and a five-block bar instead of stars for ratings. Headings use Familjen Grotesk, body text uses Atkinson Hyperlegible, and prices use IBM Plex Mono.

On a phone the menu is a tab bar at the bottom. On bigger screens it moves to the top.

## Running it on your laptop

```bash
git clone https://github.com/BrianMbithi1/Skill-Connect-Frontend.git
cd Skill-Connect-Frontend
npm install
cp .env.example .env
```

To use the real API, start the backend on port 8000 first, then run:

```bash
npm run dev
```

To try it without the backend, use the fake API:

```bash
npm run dev:mock
```

Then open http://localhost:5173. In fake API mode everyone's password is `password123`:

- `brian@example.com`: customer with bookings and a saved provider
- `juma@example.com`: provider (Juma Plumbing Works)
- `admin@example.com`: admin
- `joy@example.com`: new customer, good for trying "Offer your services"

## Scripts

- `npm run dev`: start the site using the real API
- `npm run dev:mock`: start the site using the fake API
- `npm test`: run the tests while you work
- `npm run test:ci`: run all the tests once with coverage
- `npm run build`: build the site into `dist/`

## Settings

Put these in `.env` on your laptop, and in Vercel for the live site:

- `VITE_API_URL`: the API address, for example `http://localhost:8000/api/v1`
- `VITE_GOOGLE_CLIENT_ID`: the Google sign-in client ID. The Google button is hidden when this is empty.
- `VITE_USE_MOCKS`: set to `true` to use the fake API

## How the code is laid out

```
src/
  pages/        one file per page, with its test next to it
  components/   pieces shared between pages
  api/          the calls to the backend, all going through api/client.js
  context/      who is logged in
  mocks/        the fake API used in tests and in mock mode
```

Each page file says its own address and who can open it, and the app picks it up automatically, so nobody has to edit `App.jsx` to add a page. A new fake API file in `src/mocks/handlers/` needs adding to the list in `src/mocks/handlers.js`.

## Tests

```bash
npm run test:ci
```

The tests open the real pages and talk to the fake API, so no backend is needed. Google's button is swapped for a plain one. The build fails if coverage drops below 75%.

## Deployment

GitHub Actions does the deploying ([test-and-deploy.yml](.github/workflows/test-and-deploy.yml)):

- Every pull request runs the tests.
- A push to `production` runs the tests and makes a Vercel preview.
- A push to `main` runs the tests and updates the live site.

It needs three GitHub secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`. The settings above go in Vercel under Settings, Environment Variables.

## Team

- **Stephen:** log in, sign up, Google sign-in, page protection, account page and admin approvals
- **Brian** (scrum master): home page, browsing services, provider pages and My services
- **Rodha:** fake API, booking form, My bookings and the provider Jobs page
- **Godwin:** project setup, theme and layout, reviews, saving and deployment
