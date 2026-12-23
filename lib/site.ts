export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteDescription =
  "Bibek Dhungana is an aerospace engineer and Assistant Professor in Kathmandu working on aeroelasticity, UAV design, flight dynamics, CFD and machine learning.";

/** Serialises structured data so it cannot terminate its script element. */
export const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
