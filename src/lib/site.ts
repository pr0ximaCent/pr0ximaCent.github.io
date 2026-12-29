// On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set at build time. The GitHub Pages workflow sets NEXT_PUBLIC_SITE_URL.
export const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000");
