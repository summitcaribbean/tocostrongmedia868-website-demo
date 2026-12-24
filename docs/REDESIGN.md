# Toco Strong Media 868 redesign

## Creative benchmark

The Clubhouse demo was opened in Chromium with audiovisual requests blocked. The review covered the click-to-enter scene, typographic treatment, home scroll, differentiated event panels, navigation, and gallery lightbox. Its intentional changes in atmosphere and the attention given to individual events informed the quality bar. Toco Strong uses its own aperture treatment, pale editorial contact sheets, differently composed scroll chapters, and photo-led screening room. It uses no Clubhouse branding, assets or event data. [The Clubhouse reference](https://demo-clubhousett.vercel.app/)

## Visual and interaction system

- Instrument Serif and Bricolage Grotesque establish the editorial voice. Manrope keeps navigation and body copy legible. The neutral paper and ink anchor lagoon, clay and plum tones drawn from the event imagery.
- The first home visit opens a silent aperture with three authorised stills. Enter, Skip and Escape are available. Session storage prevents repeats. Reduced motion shows a still and removes the aperture movement.
- The cover combines three photo prints with independent pointer depth on fine-pointer devices. The exhibition uses ScrollTrigger on a short sticky track with chapter buttons and horizontal swipe. Reduced motion keeps direct chapter selection in a normal layout.
- The Albums contact sheet filters event names and categories. Chromium’s View Transition API connects an album print to the detail cover when supported. The gallery uses a fullscreen-style modal with keyboard and swipe navigation.
- The screening room rearranges the reel covers around the selected publication. Its playable media is the original Instagram link. A separate silent photo montage shows stills and accepts manual frame selection.
- Behind the Frame combines editorial cuts, real captions, photo zoom, panning and guides. The services panel changes its photo and copy with the selected coverage and carries that choice into the enquiry draft.

## Sources and media limits

Direct live Instagram access was unavailable during this revision. The existing approved asset inventory and recorded Instagram evidence were used. No new audiovisual material was obtained. The exterior event listings below independently corroborate event date and location. Promoter listings remain separate from the business’s coverage enquiries.

- 2 November 2026, Beach to Beach Monday Wear Parade, Store Bay to Pigeon Point. [Tobago Carnival event calendar](https://www.welcometobago.com/event/monday-wear-parade-beach-to-beach/)
- 23 January 2027, Trini Soca Cruise, Harbour Master in Cocorite. [Promoter listing through Island E-Tickets](https://islandetickets.com/event/Trini-Soca-Cruise-2027)
- 2 February 2027, Booze & Bacchanal Glow Edition, Harbour Master in Port of Spain. [Carnival Plug listing](https://www.eventbrite.com/e/boozebacchanal-trinidad-carnival-tickets-2006803872404)

Authorised, music-free video masters would enable hosted footage and captions. Final brand assets, usage approvals and credits still need the owner’s sign-off before launch. [Business research](BUSINESS_RESEARCH.md) · [Instagram media manifest](INSTAGRAM_MEDIA_MANIFEST.md)

## Visual QA

Run `bun run build`, then `bun run test`. With `CAPTURE_DEMO=1`, the test suite exports the entrance, desktop and phone covers, scroll chapter, featured event, photo contact sheet, screening room, frame selector and booking screenshots to `Toco Strong redesign/` beside the repository.
