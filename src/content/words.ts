/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice), and nothing here is advice.
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'our meeting room',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the planner',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'us',
  /** Finishes "Times shown in UK time, …". */
  zone: 'our local time in Edinburgh',
  /** One booking, singular and plural, and with its article. */
  booking: 'meeting',
  bookings: 'meetings',
  aBooking: 'a meeting',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Meeting', title: 'Choose your meeting' },
    time: { label: 'Day and time', title: 'Choose a day and time' },
    details: { label: 'Your details', title: 'Your details' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Fee',
  /** Said under a price that is not free. */
  payNote: 'Paid after the meeting, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting fee, agreed with you before we begin',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (account numbers, balances, ID numbers). */
  nameHint: 'Coming as two? One name is enough.',
  phoneHint: 'Only used if we need to reach you about this meeting.',
  notesLabel: 'Anything you’d like us to know',
  notesHint: 'In person or by video, for example. Please leave out account numbers, balances and other private figures.',

  /** Buttons. */
  confirmButton: 'Confirm my meeting',
  requestButton: 'Send my request',
  againButton: 'Book another meeting',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we look at the diary',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the planner',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const status = pending ? 'Until we confirm it, this is a request and not a fixed time. ' : '';
  if (/first|conversation/i.test(serviceName)) return `${status}There’s nothing to prepare. If you’d like to meet by video and didn’t say so, answer our email and we’ll send you a link.`;
  return `${status}Bring whatever papers you have, in whatever state they’re in. If you’d like to meet by video and didn’t say so, answer our email and we’ll send you a link.`;
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'ledger',
};
