import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'financial-planning-long-view',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@farrowhill.example',
  referencePrefix: 'FH',
  sampleNotes: [
    'By video, please. We’ll both be there.',
    'Where we’d like to start: “A year off.”',
    'Coming straight from the train, so I may be a few minutes late.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Isla Rennie', email: 'isla@example.com', phone: '0131 555 0120' },
    { name: 'Callum Baird', email: 'callum@example.com', phone: '0131 555 0127' },
    { name: 'Priya Nair', email: 'priya@example.com', phone: '0131 555 0134' },
    { name: 'Morag Sinclair', email: 'morag@example.com', phone: '0131 555 0141' },
    { name: 'Tomasz Wolski', email: 'tomasz@example.com', phone: '0131 555 0148' },
    { name: 'Fiona Achterberg', email: 'fiona@example.com', phone: '0131 555 0155' },
    { name: 'Desmond Oyelaran', email: 'desmond@example.com', phone: '0131 555 0162' },
    { name: 'Ruth Halloran', email: 'ruth@example.com', phone: '0131 555 0169' },
    { name: 'Euan Macrae', email: 'euan@example.com', phone: '0131 555 0176' },
    { name: 'Helen Farquhar', email: 'helen@example.com', phone: '0131 555 0183' },
  ],
};
