export const SITE_NAME = "Sigma Analytics";
export const SITE_DESCRIPTION =
  "Sigma Analytics — data analysis, BI dashboards and KPI reporting that turn raw data into decisions.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@sigma-analytics.com";
