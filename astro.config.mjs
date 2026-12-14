// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Sourced Materials (the blog) stays out of the sitemap until it has a post;
// its index is also noindex while empty. Drafts don't count: they never go live.
const hasSourcedMaterials = readdirSync('./src/content/sourced-materials').some(
  (file) =>
    file.endsWith('.md') &&
    !file.startsWith('_') &&
    !/^draft:\s*true\s*$/m.test(readFileSync(`./src/content/sourced-materials/${file}`, 'utf8')),
);

// Marketing site for Conor Foy Plaster. The eight content pages are static;
// the form endpoints under /api opt into on-demand rendering (see
// `export const prerender = false` in each) and run as Vercel functions.
export default defineConfig({
  site: 'https://conorfoyplaster.com',
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => hasSourcedMaterials || !page.includes('/sourced-materials'),
    }),
  ],
  // Every page lives at a trailing-slash URL (/work/, /work/friedmans/), and
  // the slashless form permanently redirects to it, so search engines see
  // one address per page. Internal links and form actions use the slash too.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  // Services, Consulting and Trade Partners are hidden while they're reworked
  // (see src/pages/_*.astro). Their temporary redirects to the home page live
  // in vercel.json, which matches both /services and /services/ in one hop;
  // drop them when the pages come back.
  security: {
    // Astro's built-in check misfires behind Vercel's proxy (it 403s form
    // POSTs whose Origin *does* match the host). The /api endpoints run their
    // own sameOrigin() guard instead — see src/lib/forms.ts.
    checkOrigin: false,
  },
  env: {
    schema: {
      // Resend — both optional so the site builds and runs without secrets;
      // the endpoints degrade to a clear "not configured" response.
      RESEND_API_KEY: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      RESEND_AUDIENCE_ID: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // GA4 Measurement ID (G-XXXXXXXXXX). Optional — unset means no Google
      // Analytics and no consent banner are rendered at all.
      PUBLIC_GA_ID: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
});
