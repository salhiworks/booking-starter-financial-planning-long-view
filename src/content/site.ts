import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to underline them in pen.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Farrow Hill', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The flag on the hill, the Book buttons and the closing section. A light colour looks best. Text on it is chosen for you.', default: '#a9e3c4' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The question, and the hill under it.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'What should the money be *for?*', maxLength: 60, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'A small financial planning practice in Edinburgh. We start with what you want, then look at what you have.', maxLength: 170 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a first conversation', maxLength: 28, required: true },
        { type: 'image', id: 'hero.photo', label: 'Hill', help: 'Very wide picture of open ground, no sky. The top edge is cut along the drawn line.', default: { src: '/photos/hill-1800.webp', alt: 'Low, bare hills in the Scottish Borders just after sunrise, the grass on the crest lit pink and the nearer slopes still in shadow', width: 1800, height: 556 }, aspectRatio: 3.23 },
      ],
    },
    {
      id: 'line',
      label: 'The line of years',
      description: 'The answers on the flag as it moves along the line. Each belongs to a drawing: a cottage, wellington boots, a loaded bicycle, a hammock, a bench with a young tree. Two or three words each.',
      fields: [
        { type: 'text', id: 'line.house', label: 'Cottage · answer', default: 'A front door.', maxLength: 18, required: true },
        { type: 'text', id: 'line.houseNote', label: 'Cottage · what it means', default: 'A home of your own', maxLength: 40 },
        { type: 'text', id: 'line.boots', label: 'Boots · answer', default: 'Bigger boots.', maxLength: 18, required: true },
        { type: 'text', id: 'line.bootsNote', label: 'Boots · what it means', default: 'Children, and what they grow out of', maxLength: 40 },
        { type: 'text', id: 'line.bicycle', label: 'Bicycle · answer', default: 'A year off.', maxLength: 18, required: true },
        { type: 'text', id: 'line.bicycleNote', label: 'Bicycle · what it means', default: 'The sabbatical you keep mentioning', maxLength: 40 },
        { type: 'text', id: 'line.hammock', label: 'Hammock · answer', default: 'Fewer Mondays.', maxLength: 18, required: true },
        { type: 'text', id: 'line.hammockNote', label: 'Hammock · what it means', default: 'Working less, before you stop', maxLength: 40 },
        { type: 'text', id: 'line.bench', label: 'Bench · answer', default: 'Leaving well.', maxLength: 18, required: true },
        { type: 'text', id: 'line.benchNote', label: 'Bench · what it means', default: 'Something for whoever comes next', maxLength: 40 },
      ],
    },
    {
      id: 'paid',
      label: 'How you are paid',
      description: 'Two sentences, very large. Only write what is true for your firm.',
      fields: [
        { type: 'text', id: 'paid.first', label: 'First sentence', default: 'You pay us for the meeting.', maxLength: 48, required: true },
        { type: 'text', id: 'paid.second', label: 'Second sentence', default: 'Nobody pays us for what we say in it.', maxLength: 60, required: true },
        { type: 'longText', id: 'paid.text', label: 'Text', default: 'We don’t sell products and we don’t take commission. The fee for every meeting is on this page, so you know it before you sit down.', maxLength: 260 },
      ],
    },
    {
      id: 'meetings',
      label: 'How it goes',
      description: 'Four hills, one behind the other. The first is the nearest hill, at the bottom of the picture.',
      fields: [
        { type: 'text', id: 'meetings.title', label: 'Heading', help: EMPHASIS, default: 'Four hills. Start at the bottom, that’s where you’re *standing.*', maxLength: 90, required: true },
        { type: 'text', id: 'meetings.name1', label: 'Nearest hill · name', default: 'First, we talk', maxLength: 22, required: true },
        { type: 'longText', id: 'meetings.text1', label: 'Nearest hill · text', default: 'You tell us what’s going on. We ask a few questions. Then we both say whether it’s worth carrying on.', maxLength: 150 },
        { type: 'text', id: 'meetings.name2', label: 'Second hill · name', default: 'Then, the plan', maxLength: 22, required: true },
        { type: 'longText', id: 'meetings.text2', label: 'Second hill · text', default: 'Everything on one table, once. What you have, what it’s for and what to look at first, on two pages you can read without us.', maxLength: 150 },
        { type: 'text', id: 'meetings.name3', label: 'Third hill · name', default: 'A detour or two', maxLength: 22, required: true },
        { type: 'longText', id: 'meetings.text3', label: 'Third hill · text', default: 'Pensions and later life, or a meeting with the whole family in the room. Only if you need one.', maxLength: 150 },
        { type: 'text', id: 'meetings.name4', label: 'Farthest hill · name', default: 'A look back, yearly', maxLength: 22, required: true },
        { type: 'longText', id: 'meetings.text4', label: 'Farthest hill · text', default: 'What changed, what didn’t, and whether the answer is still the answer.', maxLength: 150 },
        { type: 'image', id: 'meetings.photo', label: 'Photograph', help: 'The names follow the outlines of the sample hills. With your own picture they stand under it as four lines.', default: { src: '/photos/ridges-1700.webp', alt: 'Four long hills one behind the other in thin morning haze, the nearest almost black, the farthest nearly the colour of the sky', width: 1700, height: 1275 }, aspectRatio: 1.33 },
      ],
    },
    {
      id: 'services',
      label: 'Meetings and fees',
      description: 'The heading above your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Meetings and fees, drawn *to scale*', maxLength: 70, required: true },
        { type: 'longText', id: 'services.text', label: 'Text', default: 'Each line is as long as its meeting. In person or by video, the fee is the same, and you pay afterwards.', maxLength: 200 },
      ],
    },
    {
      id: 'bring',
      label: 'What to bring',
      description: 'The kitchen table, with a pen line round each thing.',
      fields: [
        { type: 'text', id: 'bring.title', label: 'Heading', help: EMPHASIS, default: 'Bring it *untidy.*', maxLength: 40, required: true },
        { type: 'longText', id: 'bring.text', label: 'Text', default: 'Nobody has this in order. Sorting it out together is half the work.', maxLength: 180 },
        { type: 'text', id: 'bring.envelopes', label: 'Envelopes', default: 'The post you haven’t opened. That first.', maxLength: 60 },
        { type: 'text', id: 'bring.notebook', label: 'Notebook', default: 'A list of what you have. Guesses are fine.', maxLength: 60 },
        { type: 'text', id: 'bring.keys', label: 'Keys', default: 'Something about the house, if there is one.', maxLength: 60 },
        { type: 'text', id: 'bring.glasses', label: 'Glasses and map', default: 'Where you’d like to get to. Vague is fine.', maxLength: 60 },
        { type: 'text', id: 'bring.mug', label: 'Mug', default: 'Not this. We have tea.', maxLength: 60 },
        { type: 'image', id: 'bring.photo', label: 'Photograph', help: 'The pen loops follow the things in the sample picture. With your own picture the notes stand under it as a list.', default: { src: '/photos/table-1500.webp', alt: 'A scrubbed kitchen table from above in morning light: a mug of tea, a bundle of unopened envelopes, house keys, an open notebook with a pencil, and reading glasses on a folded map', width: 1500, height: 1000 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'dont',
      label: 'What you don’t do',
      description: 'Short lines, crossed out in pen.',
      fields: [
        { type: 'text', id: 'dont.title', label: 'Heading', help: 'Shown small, before the crossed-out lines.', default: 'What we don’t do', maxLength: 40, required: true },
        {
          type: 'list',
          id: 'dont.items',
          label: 'Crossed out',
          itemLabel: 'Line',
          maxItems: 7,
          fields: [{ type: 'text', id: 'what', label: 'What you don’t do', default: '', maxLength: 20, required: true }],
          default: [{ what: 'Sell you a product' }, { what: 'Guess the market' }, { what: 'Promise a number' }, { what: 'Ring at teatime' }, { what: 'Say “wealth”' }],
        },
        { type: 'longText', id: 'dont.text', label: 'Text after it', default: 'What’s left is a conversation, some arithmetic, and a plan you can read on the bus.', maxLength: 180 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Before you *ask*', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 280, required: true },
          ],
          default: [
            { q: 'Do I need to have a lot of money?', a: 'No. You need a question, and it can be a small one.' },
            { q: 'Will you tell me what to invest in?', a: 'Not on a website. In the first conversation we’ll tell you what we can help with, what we can’t, and who else you might need.' },
            { q: 'Can we meet by video?', a: 'Yes, for any of the meetings. Write “by video” in your note when you book, and we’ll send you a link when we confirm.' },
            { q: 'Can my partner come?', a: 'Please. A meeting is for a household, so it’s one booking and one fee for the two of you.' },
            { q: 'What if I’ve left it late?', a: 'Then we start from here. It’s where everybody starts.' },
            { q: 'What if I need to move the meeting?', a: 'Ring or email. The website can’t move a meeting, but we can.' },
          ],
        },
        { type: 'image', id: 'questions.photo', label: 'Photograph', help: 'Tall picture. The boots are drawn only on the sample wall.', default: { src: '/photos/wall-1150.webp', alt: 'An old dry stone wall with lichen on it, a worn path along its foot and a pale empty sky above', width: 1150, height: 1438 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Book a time. Bring the *question.*', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'You don’t need the answer yet. That’s what the first conversation is for.', maxLength: 200 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Middle bell, *first floor*', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'One old stone stair, then a room with a window seat. If stairs don’t suit you, write “by video” in your note and we’ll send a link instead.', maxLength: 320 },
        { type: 'image', id: 'visit.photo', label: 'Photograph', help: 'Tall picture of your room.', default: { src: '/photos/window-1150.webp', alt: 'A tall Georgian sash window with folding shutters and a cushioned window seat, a wooden chair turned towards it and sandstone houses across the street', width: 1150, height: 1438 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { type: 'text', id: 'footer.tagline', label: 'Line', default: 'Financial planning in Edinburgh, and by video.', maxLength: 90 },
        { type: 'longText', id: 'footer.regulatory', label: 'Your regulatory details', help: 'Write your firm’s own status and registered details here before you open. Nothing is shown while this is empty.', default: '', maxLength: 600 },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Farrow Hill Planning · Financial planning in Edinburgh', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A small financial planning practice on Dublin Street, Edinburgh. See the meetings, what each one costs, and book a first conversation online.', maxLength: 170, required: true },
      ],
    },
  ],
});
