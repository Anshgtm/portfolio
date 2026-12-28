# WiseStudio Portfolio

WiseStudio is a two-person freelance web studio building storefronts, brand websites, and interactive web apps. The portfolio showcases three projects and highlights the studio’s design, development, SEO, and GEO services.

The production branch is `nextjs-agency`. The site runs on Next.js 16 with React, TypeScript, and Tailwind CSS 4. [Live portfolio](https://wisebuild-five.vercel.app/)

## Run locally

Use Node.js 22.12+ or 24 LTS. The portfolio and image fallbacks work without service credentials.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://127.0.0.1:3000). Run `npm run typecheck` to check TypeScript and `npm run build` to build the production app. Use `npm start` to run that build.

## Configure services

Copy `.env.example` to `.env` for local setup. Keep real credentials in the ignored `.env` file or in Vercel’s environment settings. The inquiry form requires a database connection to accept submissions.

- **Supabase PostgreSQL.** Set `DATABASE_URL` to the application’s pooled connection string and `DIRECT_URL` to a direct or session-mode connection for migrations. Run `npm run db:migrate` against the intended database before using the form. Accepted inquiries are stored in the `Inquiry` table.
- **Resend.** Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` to enable new inquiry notifications. Use a verified sender domain. If delivery fails, the inquiry remains in PostgreSQL and the failure is reported to server logs and Sentry when configured. Rows with a null `notifiedAt` can be reviewed in Supabase.
- **Cloudinary.** Upload the three screenshots and set the cloud name and corresponding image public IDs. Each configured image is served through Cloudinary with responsive widths, compression, and automatic format selection. Screenshots without external settings are served locally through `next/image`.
- **Google Analytics and Sentry.** Set `NEXT_PUBLIC_GA_ID` to enable Analytics. Set `NEXT_PUBLIC_SENTRY_DSN` for browser monitoring and optionally `SENTRY_DSN` for a separate server DSN. Set the Sentry organization, project, and auth token to enable build-time source map uploads.
- **Vercel and domain.** Import the repo and select this branch for a preview or as the project’s production branch. Add the custom domain in Vercel and set `SITE_URL` to its HTTPS origin for canonical metadata and sitemap generation.

The form uses React Hook Form and shares Zod validation with the Next.js route handler. GSAP ScrollTrigger drives the 3D showcase, Lenis handles smooth wheel navigation, and Motion animates the menu. Tailwind utilities supplement the portfolio’s custom CSS, Anton and DM Sans load through `next/font`, and Lucide provides interface icons.

## Customize

Edit project links, project descriptions, and the studio email in `lib/site.ts`. Edit team names, roles, and the two WhatsApp links in `app/page.tsx`. Use the country code and digits only in each WhatsApp URL.

## Projects

1. [SOLEN](https://solen-clo.vercel.app/) — fashion storefront
2. [Delhi Metro Route Planner](https://delhi-metro-route-planner.pages.dev/) — interactive web app
3. [Kiln & Crema](https://kiln-and-crema.vercel.app/) — hospitality website
