// The site's public address, used for link previews, robots.txt and the sitemap.
const productionUrl = "https://ykdamarla.vercel.app";

// NEXT_PUBLIC_SITE_URL overrides everything (e.g. after moving to a custom
// domain). Otherwise: the fixed production address on production deploys,
// the deployment's own URL on preview deploys, and localhost in development.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === "production"
    ? productionUrl
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
