/** Where the live site is, with no trailing slash. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kindlingdigital.org').replace(/\/+$/, '');
