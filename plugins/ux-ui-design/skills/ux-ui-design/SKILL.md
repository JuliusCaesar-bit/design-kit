---
name: ux-ui-design
description: "Julius's design kit for websites, landing pages, dashboards and apps. Use to design, build, redesign, critique or polish any interface, or when he says design kit, make it premium, less generic or not AI-looking."
---

# UX/UI design kit

Version 2.0, 22.12.2026. One kit for design work that looks made for one company, not generated. This file is enough on its own. If a `references/` folder sits beside it, use it for detail.

## Order of authority

1. What Julius says now.
2. The project's own brand and design files (`DESIGN.md`, `PRODUCT.md`, brand identity). For Paceworks: Archivo only, dark ground, one blue, as written there.
3. This kit.
4. Any other skill.

A rule here never overturns a confirmed brand decision. Say where they conflict and let him choose.

## How to work: one light kit, one specialist

Do not stack design skills: their rules conflict, and more is not better. In Slop Bench (daily.dev, December 2026: 1,100 generated pages, one automated checker, no human vote) six of 18 design skills left more AI tells on Claude Opus 5.5 than no skill, among them the heaviest and most expensive ones. Two plain rules beat 11 of the skills:

- **Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.**
- **Never invent testimonials, logos, user counts or statistics.** Use a visible placeholder and say so.

So: follow this file, and load at most one specialist per job from the table at the end. Skip any that is not installed.

## 1. Decide the job

| Job | Do |
|---|---|
| Polish an existing page | Critique first (section 6), fix only what you found, keep palette, type and layout |
| New page in an existing brand | Read the brand files, then sections 3 to 6 |
| New brand or full redesign | Sections 2 to 6, show the direction and wait for his choice before building |
| Critique only | Section 6, no code changes |

If the page is already good, say so and suggest two or three small refinements. Never change a good screen just to make it different.

## 2. Direction (new brand or redesign only)

Ask at most five questions in one message, each with a default he can accept. Then write five lines:

- **Product:** what it does and for whom, in one sentence.
- **Character:** two or three concrete words. Not clean, modern, sleek, premium or minimal: they fit every template.
- **World:** the place or material the product belongs to. It sets the neutrals, the accent and the pictures.
- **Moment:** the one or two places that get rich colour and detail. Everything else stays quiet.
- **Signature:** one small detail only this product would have.

Look at three to six real references first and write down what each one lends (a layout relation, a type pairing, one interaction). His own screenshots and links come before galleries. A real reference improves the result more than any skill. Borrow relationships, never copy a screen.

Offer two or three truly different directions in a short table with one recommendation.

## 3. Build rules

**First screen**
- Offer and next step clear in three seconds: headline, one sentence, one main action, at most one second action.
- The headline names what the company does for whom. If it would fit a competitor, rewrite it.
- Text on calm space. One dominant subject, preferably the real product.

**Layout**
- One container, one spacing scale on a 4 px grid. Small gaps inside a group, large gaps between groups, more space above a heading than below it.
- Change the composition along the page: a centred column with title, lead and card grid may appear once, not in every section.
- Vary size by importance. One large item with two small ones beats three equal cards.
- Never a card inside a card.

**Type**
- One family per surface, two only if the brand has two. Hierarchy from size and width, two or three weights.
- Headings in one face, one style and one colour. Sentence case. Same punctuation rule for every heading.
- Body at least 16 px, 65 to 75 characters per line. No text under 11 px, also inside product pictures on phones.
- Tabular figures for prices, dates and percentages.

**Colour and surface**
- One neutral ramp, three text steps, one accent used rarely. Green and red only with a meaning.
- Depth from surface steps and hairlines, or a shadow, not both.
- Blur only where something really lies behind the glass.

**Pictures**
- Show the product working. A section must show a mechanism, not list claims.
- Real material or clearly labelled examples. No stock handshakes, robots, glowing brains.
- On phones show one readable part instead of the whole screen shrunk.

**Copy**
- A line stays only if it adds a fact. Delete leads that repeat the title.
- Verbs on buttons. Name the thing, not the feeling. No hype words, no exclamation marks.
- Never the long dash. German in Swiss spelling (ss), formal Sie for clients, CHF 1'250, 24.12.2026.

**States**
- Every control has hover, focus, active, disabled, loading and error. Every list has an empty state. Errors say what happened and what to do.

**Stack for new projects:** Next.js App Router, TypeScript, Tailwind, shadcn/ui restyled, Lucide icons, Vercel. A project in Lovable or with its own stack keeps it. Deploy previews by default, production only when he asks (`references/deploy.md`).

## 4. Motion

- First ask whether it should move at all. Remove before you add.
- One authored moment per page. No identical fade on every section, no endless loops without a meaning.
- Content is visible without waiting for an animation and without JavaScript.
- One entrance per container: if a panel slides in, its content is already there. In product UI a stagger is 30 to 80 ms per item and under 300 ms in total.
- Every animation can be interrupted and turns round from where it is. Never block a click while something moves.
- Enter with ease-out, usually under 300 ms in product UI. Animate transform and opacity, never width, height, top or left.
- Off screen it pauses. Reduced motion shows the finished state.

## 5. Julius's taste (learned from his feedback)

- Wants: products shown alive with example data, frosted dark glass with thin edges, one accent used thin, own symbols, irregular natural timing, calm luxury.
- Rejects: static mock-ups, boxes, numbered boxes, big outlined numerals, grids of identical text cards, coloured glows and light beams, tilted boards beside empty space, clipped outlines, too many options at once, anything he calls generic.
- Forms: three or four main choices, the rest folded. Phone width first.
- Personal and luxury work: understated, precise, credible. No hype version of old money.

When he corrects something, propose the rule in one line with its reason and add it to the project's design file once he agrees.

## 6. Critique: the slop check

Look at the rendered page at 390, 768 and 1440 px, not only at the code. List each finding with place, reason and fix, most harmful first.

One tell proves nothing. Three on one screen read as generated.

| Tell | Fix |
|---|---|
| Pill or small label above the headline | Delete it |
| One headline word in another font, italic or colour | One face, one colour |
| Row of big statistics | One figure that matters, with source |
| 1, 2, 3 or 01, 02, 03 as decoration | Number only a real sequence, once |
| Three equal cards with icon, title, text | Unequal sizes, or show the thing |
| Every section centred in the same scaffold | Change the composition |
| Purple or blue gradients, gradient text, glows | Solid colour, surface steps |
| Glass on everything | Solid surface, glass where it covers something |
| Coloured stripe on one card edge | Full hairline or a tint |
| Dark by habit with grey body text | Dark only as a brand decision, text at 4.5:1 |
| Emoji, sparkle or glyph as icon | One icon set, one stroke |
| Pulsing dots, floating chips, drifting decoration | Remove |
| Trendy default fonts nobody chose | A face chosen for the character |
| Cream page with an italic serif headline | Colour and face from the product's world |
| FAQ as filler | Keep only questions clients really ask |

**Swap test:** put a competitor's name on the page. If it still works, the page is not finished.

**Squint test:** at a quarter of its size, is it clear what matters most?

## 7. Done means

- [ ] Screenshots at 390, 768 and 1440 px looked at, in every language
- [ ] Slop check run again, open findings named
- [ ] Main action tested, whole page usable by keyboard with visible focus
- [ ] Contrast 4.5:1 for text, 3:1 for large text and controls (WCAG 2.2 AA)
- [ ] No horizontal scroll, no overlap, nothing cut off, long German words fit
- [ ] No layout shift on a slow connection, also after a click or an error message
- [ ] LCP under 2.5 s, CLS under 0.1, INP under 200 ms
- [ ] No invented proof, example data labelled
- [ ] Report: what changed, what was checked, what is still open

## One specialist per job

| Job | Load |
|---|---|
| Existing screen looks generated | `unslop` |
| New direction, bold public page | Anthropic `frontend-design` |
| Research how the best products solve it | Emil Kowalski `ui-research` |
| Build or fix motion | Emil Kowalski `animate`, `choreograph`, `interrupt-ui` or `remove-animations` |
| Page jumps while loading | Emil Kowalski `fix-layout-shift` |
| Stress test with long and empty data | Emil Kowalski `break-ui` |
| Scroll scenes | GSAP `gsap-react`, `gsap-scrolltrigger` |
| Components | `shadcn` |
| React and Next.js speed | Vercel `react-best-practices` |
| Accessibility audit | AccessLint `accessibility-audit` |
| Deep audit, only when he asks | Impeccable `audit` or `critique` |

Skills from strangers: read `SKILL.md` and its scripts and check the licence before installing.

## Sources

Rules rewritten in our own words from these projects, checked at the source on 22.12.2026: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0, adapted), [Emil Kowalski's skills](https://github.com/emilkowalski/skills) (MIT), [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache 2.0), [Hallmark](https://github.com/nutlope/hallmark) (MIT), [Taste Skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx (MIT), [frontend-design-deslop](https://github.com/samber/cc-skills) by samber (MIT), [Refero skill](https://github.com/referodesign/refero_skill) (MIT). Evidence: [Slop Bench by daily.dev](https://github.com/dailydotdev/slop-bench) (CC BY 4.0) and [Design Slop Cop](https://github.com/AdrianKrebs/design-slop-cop) by Adrian Krebs (MIT).
