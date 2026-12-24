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

1. `taste-skill:design-taste-frontend`: art direction from the brief (optional skill).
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

## Ron Design Lab (added 23.12.2026)

He named it as the quality to reach. Look again for every new direction and choose by project; the steps
are in SKILL.md section 2.

| Page | Good for |
|---|---|
| https://dribbble.com/RonDesignLab (`?page=2`, `?page=3` for older work) | Single screens: CRM, finance, health, travel, phone apps |
| https://www.behance.net/rondesignlab | Behance profile, for longer presentations of a project |
| https://rondesignlab.com | Public pages, case pages such as `/cases/cargo-tms-system-saas-ui-ux-design` |

Seen there on 22. and 23.12.2026: [HubSpot Workspace, CRM sales dashboard](https://dribbble.com/shots/27994327-HubSpot-Workspace-CRM-Sales-Dashboard-UI-UX-Design),
[Vexto, traffic platform](https://dribbble.com/shots/27951342-Vexto-Traffic-Management-Platform-Dashboard),
[Fishbowl CRM on the phone](https://dribbble.com/shots/27910942-Fishbowl-CRM-Inventory-Management-Mobile-App).
New work appears often, so start from the overview, not from these three.

How to reach it (tried 23.12.2026)
- Works: a real browser. The first study used Claude's built-in browser on his Mac for all three sites.
- Partly: WebFetch on the overview returns titles and links. Loading two pictures through it failed.
- Blocked: direct requests and a headless browser from a cloud session, unless `dribbble.com`,
  `cdn.dribbble.com`, `www.behance.net` and `rondesignlab.com` are allowed in the environment settings.
- Look at public pages like a visitor. No bulk download, no pictures kept in a project repository.

## What he settled in earlier projects, as general rules

Surfaces and colour
- One look for every frame on a site. One accent per page, used thin, and every product board carries it
  somewhere.
- Depth comes from surface steps or a dark shadow. No halos, pools of light or animated border beams.
- Green and red only where they mean something.
- The outline of a highlighted row sits inside the row when the list clips its overflow.

Motion
- Work in progress: a quiet line with a light moving along it at an uneven tempo. Never bars in step.
- New entries arrive at irregular times. A pause control is a quiet icon.
- A still screen is complete: motion only on screen, a finished frame without it.

Pictures and symbols
- Small pictures are crops of the real product screen, each showing a different part.
- Own symbols, kept in one file, instead of stock line icons.

Meaning before decoration
- Show the mechanism: a task landing in one of three trays, a comment being answered on a draft. A
  switch with a list of bullets "has no real meaning".
- For before and after offers use a strong contrast and a handle the visitor drags.
- Menus stay short: four cards in a panel.
- Assistant chat: answers as plain text, suggestions as quiet rows with an arrow, one field with the
  send button inside.

His words for what to avoid: "static", "boxes", "generic", "looks like Claude", "looks 2015",
"overlap, not clean", "too many options".
