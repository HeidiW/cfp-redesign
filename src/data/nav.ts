// Shared navigation model. Every page links to every other via header + footer.

export interface NavLink {
  label: string;
  href: string;
}

/** Primary links shown in the header (the "Request a consultation" CTA is separate). */
export const headerLinks: NavLink[] = [
  { label: 'Work', href: '/work/' },
  // Services, Consulting and Trade are hidden while they're reworked; their
  // pages live on as src/pages/_*.astro, which Astro doesn't build.
  { label: 'JobsOxo', href: '/jobsoxo/' },
  { label: 'About', href: '/about/' },
];

export const headerCta: NavLink = { label: 'Request a consultation', href: '/contact/' };

/** Footer repeats the header links and adds Contact as a plain link. */
export const footerLinks: NavLink[] = [
  ...headerLinks,
  { label: 'Contact', href: '/contact/' },
];

/** True when `href` is the page currently being rendered. */
export function isCurrent(href: string, pathname: string): boolean {
  const clean = (path: string) => path.replace(/\/$/, '') || '/';
  return clean(pathname) === clean(href);
}
