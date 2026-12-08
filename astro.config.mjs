import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://jichangtui.mom';
const buildLastMod = new Date().toISOString();

const providers = JSON.parse(
  fs.readFileSync(new URL('./src/data/providers.cleaned.json', import.meta.url), 'utf-8')
);

const excludedProviderPaths = new Set(
  providers
    .filter(
      (p) =>
        p.status === 'suspended_reported' ||
        p.status === 'review_required' ||
        (p.status === 'pending_verification' && p.relationship !== 'featured' && !p.plans && !p.testReports)
    )
    .map((p) => `/providers/${p.slug}/`)
);

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname.includes('/404')) return false;
        if (excludedProviderPaths.has(pathname)) return false;
        return true;
      },
      serialize: (item) => ({
        ...item,
        lastmod: buildLastMod,
      }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
