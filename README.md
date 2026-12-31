# @pufferly/holiday

Holiday looks of Pufferly, shared by the launcher, the website, the panel and the server.

- `capOf` draws one solid cap on top of a card: snow, icicles, slime. It takes the card's width and corner radius and returns an SVG path.
- `piecesOf` lays out a cap made of pieces: cobwebs in the corners, a garland, leaves, pumpkins. Pieces keep their shape, a wider card gets more of them.
- `activeOf`, `endOf` and the other date functions tell which holiday is on and when it ends. Clients count days by the player's clock, the server passes `"utc"`.
- The types and lists (`HOLIDAY_PLACES`, `CAP_SHAPES`, `EFFECT_PLACES`…) describe a holiday the same way everywhere.
- `HOLIDAY_STYLES` is the list of ready styles: colours, water, cap, particles and outfits. A new holiday is one more entry here. `decorOf`, `accentOf`, `capAt`, `effectOf` and `outfitsOf` answer what to show and fall back to the style.
- `particlesOf` tells where every snowflake or leaf is. `@pufferly/holiday/canvas` plays them on a canvas in the browser.

Colours and pictures belong to the holiday, the package only fits them to the card.

## Where things are

- `src/holiday` — what a holiday is: types and lists.
- `src/dates` — which holiday is on and when it ends.
- `src/looks` — ready styles and what to show.
- `src/caps` — caps on cards. Every shape is a file in `src/caps/shapes`.
- `src/colors` — shades and colours inside SVG pictures.
- `src/particles` — snowflakes and leaves, `canvas.util.ts` is for the browser only.

## A new holiday

1. Add its name to `HOLIDAY_THEMES` and its style to `HOLIDAY_STYLES`.
2. If it needs a new cap shape, add the name to `CAP_SHAPES`, a file to `src/caps/shapes` and a line to `UNDERSIDES`.