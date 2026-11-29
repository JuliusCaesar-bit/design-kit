# Inspiration sites

Use these at Phase 1. Browse with a real browser when one is available (Playwright via
`example-skills:webapp-testing`, or Chrome / built-in browser tools), otherwise WebFetch.
Take screenshots of what you reference and note exactly what to borrow.

Cloud sessions: these hosts are blocked unless the environment's network policy allows them.
If a request fails with a DNS or proxy error, tell the user which host was blocked and that they can add
`forevercomponents.com`, `designspells.com`, `refero.design` and `details.so` under Allowed domains in
the cloud environment settings. Then continue with the fallbacks at the bottom.

## Forever Components: https://forevercomponents.com/

- Use for: animated components and assets to lift into a build.
- How: browse by component type (hero, navigation, cards, text effects, backgrounds). Before copying any
  code, check that resource's license or terms and note it in `DESIGN.md`. Rebuild in the project's stack
  (React, Tailwind, GSAP) rather than pasting foreign code wholesale.

## Design Spells: https://designspells.com/

- Use for: micro-interactions and small delightful details (hover states, easter eggs, playful feedback,
  loading moments).
- How: search with the interaction you need ("button", "cursor", "scroll", "toggle", "404"), or browse the
  latest. Treat each as inspiration: describe the effect, name it with
  `emil-kowalski-skills:animation-vocabulary`, then implement it yourself with Emil's `animate` skill or GSAP.

## Refero: https://refero.design/

- Use for: references of real product UI (screens, flows, patterns) from shipped web and mobile apps.
  Great for "how do the best apps do a pricing page, onboarding, settings, dashboard".
- Access: Julius has no premium plan. Use only what the free tier shows in the browser. Do not try to get
  around the paywall or login, and do not bulk-scrape. Refero hosts screenshots of other companies'
  products: use them to learn patterns and structure, never copy a screen one to one.
- How: search by pattern or page type, open 3 to 5 examples, summarize the shared pattern and what the
  best one does differently.

## Details: https://www.details.so/inspo

- Use for: free inspiration and resources, including code for some items.
- How: browse the inspo feed and the free resources. Code marked free can be used, but check the license
  for each item, keep any required credit, and adapt it to the project's design system.

## Fallbacks when the sites are blocked

1. `taste-skill:design-taste-frontend`: its library of researched directions from 247 curated gallery sites.
2. `ui-ux-pro-max`: searchable database of styles, palettes, font pairings and product-type patterns.
3. Emil Kowalski's skills for motion ideas: `animation-vocabulary`, `find-animation-opportunities`, `apple-design`.
4. Ask the user for 2 or 3 screenshots or links of sites they like.

## Julius' own references (added 28.11.2026)

Julius collected these himself. Use them first for product showcases and dashboards. Learn the
language, build our own layout and content: never reproduce a shot or a site one to one.
The image files are in `Paceworks.ch/ASSET-LIBRARY/_inbox/2026-11-28-julius-references/`.

Sites he named:

- https://www.amplemarket.com/ : "a great site, with our twist". Product UI shown large and alive.
- https://giga.ai/ : "super beautiful, something more in this direction".
- https://dovetail.com/ and https://useorigin.com/ : beautiful and simpler; dark, calm, product first.
- https://www.framer.com/ai/ : motion and page rhythm.
- https://webpo.space/template/qount-website-landing-page : dark landing page with a product
  graph in the hero (integrations feeding one panel).
- https://selectedscreens.com/browse/?kind=identity : a market of good screens to browse.
- Mobbin (attio, quicken, v7, legora, duna): clean product UI and landing pages.
- Videos (SaaS product launch films): https://www.youtube.com/watch?v=J6A7JcbkWvM and
  https://www.youtube.com/watch?v=SgmuplXU2iY : the camera moves over the UI, a pointer clicks,
  panels slide in.

What he likes in the dashboard shots (Stockify, AgentOS, Vaulto, Fobework, Meridian, Vision UI):

- near black surfaces, tiles with a soft sheen and a hairline edge, ONE loud accent tile;
- hatched and dotted bars, gauges, rings, heat grids, flow diagrams, tabular figures;
- pill tabs, round icon buttons, a real top bar: it must look like finished software;
- icons in filled rounded tiles and small custom illustrations, not bare stock line icons;
- liquid, glossy surfaces are welcome where they fit.

Rules he gave:

- Every product on a website is SHOWN working: an animated example dashboard with mock data
  arriving, small in a teaser and large on its page. No static mock-ups, no grids of text cards,
  no numbered boxes.
- A board must sit straight and belong to the page. A tilted board that floats beside empty
  space was rejected; a flat screen whose camera zooms inside it was accepted.
- Front end only, light enough that the page stays smooth; motion only while on screen, with a
  pause control and a rest state for reduced motion.
- For a subject with a physical object (a car for driving instructors): explain the object, for
  example a 3D model that turns and names its parts, either as an Apple style scroll driven
  image sequence (canvas + GSAP ScrollTrigger) or with React Three Fiber and a .glb model.
- Reference implementation: Paceworks OS, `src/components/site/board/` (BoardFilm, board-kit)
  and `src/components/site/fahrlehrer/portal-board.tsx`.

## Julius' design language, as settled on the Paceworks site (added 29.11.2026)

What he accepted and rejected while the public site was rebuilt. Apply it to every site and
product showcase of his unless he says otherwise.

Surfaces and colour:

- Dark frosted glass: a thin bezel (a light ring, 6 px of lighter glass) around a near black
  screen, tiles inside with a hairline edge and a soft top highlight. One look for every frame.
- ONE accent per page, used thin: a line, a ring, a symbol, one tinted tile. Every board must
  carry it somewhere; a board without it reads as unfinished.
- No coloured glows, halos, pools of light or animated border beams around panels. Depth comes
  from dark shadow only. Exception: the brand orb (Pace) keeps its blue glow; do not make it
  frosty or grey.
- Green and red only where they mean something (a delta, a live dot). Decorative green on lanes,
  bars and feeds was rejected; use the ice blue range (176 198 255) instead.
- Outlines of a highlighted row sit INSIDE the row (inset ring) when the list clips its overflow;
  a ring cut off by the container was called "not clean".

Motion:

- "Agents at work" and similar: an empty horizontal line with a fluid light moving along it, at
  an irregular tempo per lane (speed changes, short hesitations, uneven gaps). Never bars that
  march in step.
- New entries in a feed slide in with a spring and get one pass of light; arrival times are
  irregular.
- A pause control is a quiet icon, never a prominent button.
- Still screens must be complete: motion only while on screen, a finished frame without it.

Pictures and symbols:

- Small pictures (service cards, menus, industry cards) are crops of the REAL animated board,
  never photos or stock screenshots, and each one shows a different part so no two look alike.
- Own symbols in filled rounded tiles instead of stock line icons, kept in one file.
- No big outlined numerals, no numbered boxes, no grids of identical text cards.

Meaning before decoration:

- A section must show a mechanism. A switch with a list of bullets "has no real meaning": show
  the thing happening instead (a task landing in one of three trays, tools as lanes running into
  one system, a comment being answered on a draft).
- A website offer needs a before and after with a strong contrast (a dated homepage against the
  new one) and a handle the visitor drags.
- Menus stay short: four cards in a menu panel, the fifth goes elsewhere.
- Forms: never eleven choices at once. Show the three or four main ones and fold the rest into
  one "more" line that opens on demand; design the phone width first.
- An assistant's chat: answers as plain text beside the orb (no coloured bubbles), suggestions as
  quiet rows with an arrow, one glass field with the send button inside, a line of travelling
  light while it thinks.

His words for what to avoid: "static", "boxes", "generic", "looks like Claude", "overlap, not
clean", "too many options". Reference implementation: Paceworks OS, `src/components/site/`
(`board/`, `glyphs.tsx`, `ui/glass.tsx`, `home/hero-board.tsx`, `about/agent-rules.tsx`,
`about/tools-grid.tsx`, `showpieces/before-after.tsx`, `nova/`).
