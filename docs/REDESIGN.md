# Toco Strong Media 868: cinematic overhaul

Round one, branch `redesign/cinematic-overhaul`, replaced the pastel scrapbook design. Round two, branch `redesign/final-cut`, refined the live site. Where the two differ, round two is current.

## The idea

The studio's own badge is a camera aperture: a blue ring, blue and violet blades, gold lettering on black. Earlier versions recorded the logo as unavailable. It appears in the corner of the studio's published AWOL and Glow Edition covers. The whole site now opens, closes and frames things the way that badge does.

## System

| Part | Decision |
| --- | --- |
| Colour | Black, ring blue `#35b6ec`, blade violet `#7868ae`, lettering gold `#ffd034`, off-white. Sampled from the badge. Each event adds one flat colour from its own photographs. |
| Type | Anybody, a variable-width face close to the badge's lettering. Every headline line stretches to fill its board, like a painted fete sign. Schibsted Grotesk for reading. |
| Shape | One angle, the edge of an iris blade, on panels, buttons and picture edges. No rounded cards. |
| Rhythm | Black for media, one light room for the contact sheet, flat event colour for features, a photograph closing into black at the end of every page. |

`content/boards.source.json` holds headline lines and letter widths. `scripts/fit-type.mjs` measures them and writes `content/boards.json`, so headlines fit at every width with no layout shift. Run it after changing a headline.

## Homepage order

Hero, who they are and the four services, viewfinder, scroll story, contact sheet, reel ring with the next two sailings, closing scene. Services come straight after the hero, and the hero links to them.

## Signature experiences

1. **The lens.** The three.js opening from round one. Skippable, once per tab, loaded only when it plays.
2. **The viewfinder.** All eight events on one dark wall. Moving pans it, a focus box finds the nearest face and the shutter opens the event. Tab moves the focus too. Phones swipe the wall under a fixed frame.
3. **J'ouvert to the last boat.** Four scenes nested inside one another, on about one and a third screens of scrolling. It can be jumped with the scene names.
4. **Make your pick.** A contact sheet of all 13 photographs with a loupe and a grease-pencil mark. A pick rebuilds the sheet as that event's spread. Visitors can step through every frame or open the gallery.
5. **The reel ring.** Real covers on a turning ring, by drag, arrow, key or address. It links to the published reel and never shows player controls.
6. **The closing iris.** Every page ends on a full photograph that an aperture closes around, over "Let's capture the culture." The picture changes by section. This replaced the separate yellow banner and footer.

## Structure

- Coverage is one event archive with format, kind, year, place and search, kept in the address so a search can be shared. Pictures and List views, twelve events at a time. The list view and paging are there for hundreds of events.
- `opening` styles in `app/albums/[slug]/page.tsx` give events different first screens: close jewel portraits, a procession, letters cut from a photograph, a double take, or a single portrait.
- Each service has its own demonstration in `components/services/demos.tsx`: a print table, a six-shot storyboard, a stills and reel comparison, and a crop desk.
- `content/events.ts` joins each event's album and reel. `content/media.ts` is the source for files, credits and focal points.
- Booking keeps three steps beside a call sheet that fills in. The final draft can be edited before copying. Nothing is sent.
- Page changes blink like a shutter. Browsers without View Transitions change page normally.

## Real footage later

There are no video files and nothing on the site pretends otherwise. Give a reel a `file` in `content/media.ts` and `components/film.tsx` plays it in the ring.

## Reduced motion

No opening, no pinning, no autoplay. The story becomes four full-height features, the hero sits at rest and the closing picture is already framed.

## Reference

The Clubhouse demo was reviewed in a browser on 24 December 2026: entrance, homepage, event page. Its strength is giving each event its own world. This site answers that with flat event colour, its own type and its own transitions. Nothing is copied. [The Clubhouse](https://demo-clubhousett.vercel.app/)
