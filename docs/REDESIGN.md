# Toco Strong Media 868: cinematic overhaul

Branch `redesign/cinematic-overhaul`. Replaces the pastel scrapbook design on `main`, which stays intact in Git history.

## The idea

The studio's own badge is a camera aperture: a blue ring, blue and violet blades, gold lettering on black. Earlier versions recorded the logo as unavailable. It appears in the corner of the studio's published AWOL and Glow Edition covers. The whole site now opens, closes and frames things the way that badge does.

## System

| Part | Decision |
| --- | --- |
| Colour | Black, ring blue `#35b6ec`, blade violet `#7868ae`, lettering gold `#ffd034`, off-white. Sampled from the badge. Each event adds one flat colour from its own photographs. |
| Type | Anybody, a variable-width face close to the badge's lettering. Every headline line stretches to fill its board, like a painted fete sign. Schibsted Grotesk for reading. |
| Shape | One angle, the edge of an iris blade, on panels, buttons and picture edges. No rounded cards. |
| Rhythm | Black for media, one light room for the contact sheet, flat event colour for features, gold for the closing call. |

`content/boards.source.json` holds headline lines and letter widths. `scripts/fit-type.mjs` measures them and writes `content/boards.json`, so headlines fit at every width with no layout shift. Run it after changing a headline.

## Three signature experiences

1. **The lens.** A three.js lens built from turned profiles, with a working eight-blade iris and coated glass. It turns to face the visitor, shows the badge, pulls focus on a photograph and flies through into the hero. About four seconds, silent, skippable by button, click, Enter or Escape, once per tab session (`toco-lens`). Three.js loads only when the opening plays. If WebGL is missing the page simply opens.
2. **J'ouvert to the last boat.** One continuous zoom through four scenes. Each scene waits as a small picture inside the one before it and grows until it fills the screen. Two screens of scrolling in total.
3. **Pull a frame.** A contact sheet of all 13 photographs. Choosing one rearranges the sheet into that event's finished spread, with a link to the gallery.

The hero is the badge made from photographs: eight duotone blades around a full-colour opening that closes and reopens on a new event.

## Structure

- Albums, Videos and Archive are now one event-based Coverage page with format, kind, year, place and search. `/work`, `/albums` and `/videos` still work. `/albums` opens with Photography selected.
- `content/events.ts` joins each event's album and reel. `content/media.ts` remains the source for files and credits, now with a focal point per image for every crop.
- The six reel pages share one reel wall. Each address opens its own reel.
- The viewfinder widget, repeated album strips and duplicate archive grids are gone.
- Page changes open through an iris. A chosen event photograph travels into its page. Browsers without View Transitions change page normally.

## Reduced motion

No opening, no pinning, no autoplay. The story becomes four full-height features and the hero sits at rest.

## Reference

The Clubhouse demo was reviewed in a browser on 24 December 2026: entrance, homepage, event page. Its strength is giving each event its own world. This site answers that with flat event colour, its own type and its own transitions. Nothing is copied. [The Clubhouse](https://demo-clubhousett.vercel.app/)
