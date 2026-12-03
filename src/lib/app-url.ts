const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.vinimay.sharda.co.in"
).replace(/\/$/, "");

export function getAppUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${APP_URL}${normalized}`;
}
