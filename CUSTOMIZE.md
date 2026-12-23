# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this financial planning website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/London>
Spelling and currency: <e.g. en-GB, GBP>
Your own regulatory status and registered details, exactly as your compliance adviser wants them: <e.g. the sentence your regulator asks you to show>
Five things your clients want the money to be for, in two or three words each: <e.g. A front door. / A year off.>
How you are paid, in two honest sentences: <e.g. You pay us for the meeting.>
Your meetings in the order people have them: <e.g. first a talk, then the plan, a yearly look back>
What people should bring, and what they needn’t: <e.g. unopened post, a rough list, not their own tea>
Three to five things you don’t do: <e.g. sell products, promise a number>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button
   - The line of years: cottage · answer, cottage · what it means, boots · answer, boots · what it means, bicycle · answer, bicycle · what it means, hammock · answer, hammock · what it means, bench · answer, bench · what it means
   - How you are paid: first sentence, second sentence, text
   - How it goes: heading, nearest hill · name, nearest hill · text, second hill · name, second hill · text, third hill · name, third hill · text, farthest hill · name, farthest hill · text
   - Meetings and fees: heading, text
   - What to bring: heading, text, envelopes, notebook, keys, glasses and map, mug
   - What you don’t do: heading, crossed out, text after it
   - Questions: heading, questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line, your regulatory details
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page gives no financial advice, no figures about growth or returns, no projections and no credentials. It does not say that the business is regulated, authorised or independent: add your firm’s own regulatory details before you open (dashboard → Website → Footer).
- Before you open: add your firm’s own regulatory details. In most countries a financial planning business must show its status and registered details on its website. Write yours in the dashboard under Website → Footer → Your regulatory details. Until you do, nothing is shown there. Have the wording checked by whoever does your compliance.
- “Nobody pays us for what we say in it” and “We don’t sell products and we don’t take commission” are true for the sample business only. Change both if you are paid in any other way.
- The list of what you don’t do is a promise. Keep only the lines that are true for you.
- The note in the booking window asks people to leave out account numbers, balances and other private figures. Keep that sentence.
- Meeting by video is arranged by hand: the visitor writes it in the note and you send a link. The website does not make video calls.
- Sample facts to check: the free first conversation, paying after the meeting, one fee for a household, the plan on two pages, the stairs, and the tea.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Meetings are listed in the dashboard’s order, without groups (`GROUPS` in `src/content/words.ts` is empty). The pen line of each meeting is drawn from its length. A sentence starting with “Good for:” in the description is set quieter, at the end. The first screen books the meeting with “first” in its name, and shows its length and fee.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Words between *asterisks* get a pen line under them. One or two words look best.
- Before you open, fill in Website → Footer → Your regulatory details. The site shows nothing there until you do.
- The headline may have up to 60 letters. Four to seven words look best, and a question works better than a claim.
- The five answers belong to five drawings: cottage, boots, bicycle, hammock, bench. Write answers that fit them, or have the drawing changed.
- Crossed-out lines have at most 20 letters, so that each stays on one line on a phone.
- A light brand colour looks best. The website chooses dark or light text for it by itself.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
