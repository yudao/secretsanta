/**
 * Where the site lives. Empty at the root of a domain; "/nom-du-repo" on a GitHub Pages project page
 * (set NEXT_PUBLIC_BASE_PATH at build time). Every file served from public/ goes through here.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string): string => `${BASE}${path}`;
