/**
 * Single source of truth for site-level content.
 *
 * The canonical URL lives in astro.config.mjs as `site`.
 * The production domain is provisional. See README.md before publishing.
 */
export const SITE = {
  name: 'Nexus',
  title: 'Nexus | Shared financial planning | Axion Ventures',
  description:
    'Nexus is in development for shared financial planning and saving, with control over what information each person shares.',
  shortDescription: 'Shared financial planning with control over what you share.',
  parent: 'Axion Ventures',
  parentUrl: 'https://axionventures.com.au',
  contactUrl: 'https://axionventures.com.au/contact?topic=nexus',
} as const;
