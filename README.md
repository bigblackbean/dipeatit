This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Updating lecture content locally

Use `npm run dev` while editing lectures so changes appear automatically. If port 3000 is already occupied, check the URL printed by the dev server; a server on port 3001 does not update the one on port 3000.

For production mode, stop the running server, run `npm run build`, then run `npm run start`. Production mode serves the last build and does not reload source changes. Use the package scripts so the server runs the project's installed Next.js version rather than a globally installed `next`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

### PWA installation

The login page and dashboard header provide an **앱 설치** button. Chrome and Edge open the native installation prompt when available. iPhone and iPad users see Safari's **Share → Add to Home Screen** instructions. The button is hidden when running as an installed app.

For local HTTPS testing, run `pnpm dev --experimental-https` and open the HTTPS URL printed by Next.js. On a phone, use an HTTPS address with a certificate trusted by that device. Verify `/manifest.webmanifest` and both manifest icons load, then test installation, cancellation, and launching the installed app. Browsers control when native installation is offered; otherwise the button shows installation instructions. This feature adds home screen installation; offline caching and push notifications require separate implementation.

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
