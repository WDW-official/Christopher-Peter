// Deployment hosts may be supplied without a scheme. Only use HTTP(S) origins.
function parseOrigin(value?: string) {
  const host = value?.trim();
  if (!host || /[\s\\]/.test(host)) return;
  const authority = host.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  if (!authority || /[/?#@]/.test(authority)) return;
  try {
    const url = new URL(/^https?:\/\//i.test(host) ? host : `https://${host}`);
    if (
      !url.hostname.includes('.') &&
      url.hostname !== 'localhost' &&
      url.hostname !== '[::1]'
    )
      return;
    return url.origin;
  } catch {
    return;
  }
}

export function siteOrigin(fallback = 'http://localhost:3000') {
  return (
    parseOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    parseOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    parseOrigin(process.env.VERCEL_URL) ??
    fallback
  );
}
