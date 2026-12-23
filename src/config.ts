/**
 * Single source of truth for site-level content.
 *
 * The canonical URL lives in astro.config.mjs as `site`.
 * The interest address and domain are provisional: no Nexus mailbox or
 * intake service has been confirmed yet. See README.md before publishing.
 */
export const SITE = {
  name: 'Nexus',
  title: 'Nexus | Shared financial planning for two',
  description:
    'Nexus is a collaborative financial wellness and planning platform for individuals and couples. Keep your own money and decisions while planning shared goals together. In development at Axion Ventures.',
  shortDescription: 'Shared financial planning without losing your independence.',
  parent: 'Axion Ventures',
  interestEmail: 'hello@axionventures.com.au',
} as const;
