# Ahmed Messaad portfolio (Next.js)

Built from the design file `Ahmed_Messaad_portfolio.html` (Direction 3): white pages, large DM Serif Display headings, Manrope text, Vox-style paper-collage tiles and a blue footer.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Pages

- `/` home: name, intro and portrait, selected work, research, about, publications link.
- `/projects` all twelve projects. Filter links go to `/projects?cat=...`.
- `/projects/[slug]` case study for each project.
- `/publications` the ICSTEM 2023 presentation.
- 404 page without the footer, as in the design.

## Where things live

- `app/globals.css` the whole stylesheet: tokens, header, footer, page layouts. One breakpoint at 800px for phones and one at 1100px for tablets. Big headings scale with the screen width.
- `app/layout.tsx` header on every page. `app/(site)/layout.tsx` adds the footer to every page except the 404.
- `components/ProjectCard.tsx` picture tile, title, category and status line.
- `lib/projects.ts` all project data and copy. `cardNote` holds the short status line shown on the cards.
- `components/VoxArt.tsx` draws a project's Vox-style tile: paper cutouts, stickers and marker strokes in an SVG. `lib/vox-scenes.ts` holds the twelve scenes, each a short list of pieces: `p` paper, `s` sticker, `m` marker, `t` text. Edit a sticker's `text` there to change its words. `components/PaperDefs.tsx` holds the shared torn-edge, shadow and halftone effects. Motion is pure CSS (the `vp-` rules in `globals.css`): papers wobble like stop motion, stickers pop in, markers draw themselves, and each scene rolls round its own loop `t` with no gaps. It runs at half speed for visitors who prefer reduced motion and pauses while a tile is off screen (`components/VoxFrame.tsx`).
- `public/images/ahmed.jpg` the portrait. `public/files/iser-certificate.pdf` opens from "View the certificate".

## Notes

- Only HemaVision has a case-study screen in the design. The other eleven use the same layout with the copy already in `lib/projects.ts`.
- The design has no tablet or other-project phone screens, so those are reflowed from the desktop and phone-home designs.
