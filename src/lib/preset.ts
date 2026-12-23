import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one meeting for one household with one planner
 */
export const sitePreset = {
  id: 'financial-planning',
  label: 'Financial Planning',
  terminology: { customer: 'client', customers: 'clients', booking: 'meeting', bookings: 'meetings' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'GBP',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '0131 496 0178', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '09:00', end: '17:00' },
    { weekday: 2, start: '09:00', end: '19:00' },
    { weekday: 3, start: '09:00', end: '17:00' },
    { weekday: 4, start: '09:00', end: '17:00' },
    { weekday: 5, start: '09:00', end: '13:00' },
    { weekday: 6, start: '10:00', end: '14:00' },
  ],
  services: [
    {
      name: 'First Conversation',
      description: 'You talk, we ask a few questions, and at the end we both say whether it’s worth going on. In person or by video. Good for: anyone who has been meaning to do this',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Planning Meeting',
      description: 'Everything on one table: what you have, what it’s for and what to look at first. You leave with your plan on two pages. In person or by video. Good for: people who have had their first conversation',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 22000,
      priceFrom: false,
    },
    {
      name: 'Pension & Later Life Meeting',
      description: 'Working less, then stopping. We go through the pensions you can find, and make a list of the ones you can’t. In person or by video. Good for: anyone who has started counting Mondays',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 19000,
      priceFrom: false,
    },
    {
      name: 'Family Money Meeting',
      description: 'Children, parents, houses, help. Bring whoever it’s about, there’s room round the table. In person or by video. Good for: two generations with one question',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 19000,
      priceFrom: false,
    },
    {
      name: 'Yearly Review',
      description: 'What changed, what didn’t, and whether the plan still points the right way. In person or by video. Good for: people who already have a plan',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 15000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
