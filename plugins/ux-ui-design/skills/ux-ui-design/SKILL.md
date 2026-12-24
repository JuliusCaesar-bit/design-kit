---
name: ux-ui-design
description: "Julius's design kit for websites, landing pages, dashboards and apps. Use to design, build, redesign, critique or polish any interface, or when he says design kit, make it premium, less generic or not AI-looking."
---

# UX/UI design kit

Version 2.2, 24.12.2026. One kit for design work that looks made for one company, not generated. It belongs to no single brand: colours, type and character always come from the project in front of you. This file is enough on its own. If a `references/` folder sits beside it, use it for detail.

## Order of authority

1. What Julius says now.
2. The project's own brand and design files (`DESIGN.md`, `PRODUCT.md`, brand identity).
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
| Polish an existing page | Critique first (section 7), fix only what you found, keep palette, type and layout |
| New page in an existing brand | Read the brand files, then sections 3 to 7 |
| New brand or full redesign | Sections 2 to 7, show the direction and wait for his choice before building, unless he said to go ahead |
| Tool, dashboard, portal, app | Section 4 leads, section 3 for type, colour, copy and states |
| Critique only | Section 7, no code changes |

If the page is already good, say so and suggest two or three small refinements. Never change a good screen just to make it different.

## 2. Direction (new brand or redesign only)

Ask at most five questions in one message, each with a default he can accept. Then write five lines:

- **Product:** what it does and for whom, in one sentence.
- **Character:** two or three concrete words. Not clean, modern, sleek, premium or minimal: they fit every template.
- **World:** the place or material the product belongs to. It sets the neutrals, the accent and the pictures.
- **Moment:** the one or two places that get rich colour and detail. Everything else stays quiet.
- **Signature:** one small detail only this product would have.

Look at three to six real references first and write down what each one lends (a layout relation, a type pairing, one interaction). His own screenshots and links come before galleries. A real reference improves the result more than any skill. Borrow relationships, never copy a screen.

**Learning from a studio or product he admires** (also when he says "copy it"):
1. Look at 10 to 30 of its screens, including phone and dense ones, not one hero shot.
2. For each, note what carries the hierarchy, what stays plain, where the colour sits, how large the largest thing is next to the smallest, what has no frame.
3. Keep only what repeats. Write it as five to eight rules with values.
4. Fill the rules with this project's colours, type and content. Take no picture, icon, logo or layout from the source.
5. Test the rules with real data first: long names, zero, 200 rows, an error. Gallery shots never show those, and usability wins every conflict.

**Ron Design Lab: look again for every project.** Julius's reference for this level is [their Dribbble page](https://dribbble.com/RonDesignLab) (more on `?page=2`, `?page=3`), [Behance](https://www.behance.net/rondesignlab) and [their own site](https://rondesignlab.com). Section 4 holds only what one business tool took from it. For a new direction or redesign, go back and choose what fits the project in hand:
- Pick 5 to 10 works by the same kind of screen and user, not by the prettiest cover: CRM and finance for back offices, phone apps for consumer products, their site and case pages for public pages.
- Open each work itself, since the overview shows only one picture. Look at the pictures in a real browser. A text fetch gives titles and links but not the design. If the site cannot be opened, say so, ask for two or three screenshots, and never describe a design from its title.
- Run the five steps above, link the works used in the project's design file and name what each one lent.

Offer two or three truly different directions in a short table with one recommendation.

## 3. Build rules

For every surface. First screen, layout and pictures are written for public pages.

**First screen**
- Offer and next step clear in three seconds: headline, one sentence, one main action, at most one second action.
- The headline names what the company does for whom. If it would fit a competitor, rewrite it.
- Text on calm space. One dominant subject, preferably the real product.

**Layout**
- One container, one spacing scale on a 4 px grid. Pick eight to ten steps, for example 4, 8, 12, 16, 24, 32, 48, 64, 96, and reuse them. Small gaps inside a group, large gaps between groups, more space above a heading than below it.
- Public page to start from: container 1200, header text at most 760 wide, side margins 16 on a phone, 32 on a tablet, 48 on a desktop, 96 to 112 between sections (64 on a phone), 56 from section header to content, 20 to 24 between cards, 24 to 28 inside them, controls 44 or 56 high.
- Spacing belongs to the parent (`gap`), not to margins on each part. Equal things get equal gaps, and text edges line up from section to section.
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

## Assets and components: go and get them

This kit names the sources, it does not carry the files. For every project, open the sites in the browser, look at the live demos, choose for the job and load the pieces into that project.

| Need | Go to | Load it | Licence, checked 24.12.2026 |
|---|---|---|---|
| Moving backgrounds, text, cards, small controls, AI status | [React Bits](https://reactbits.dev), about 240 free pieces, [full list](https://reactbits.dev/llms.txt) | `npx shadcn@latest add https://reactbits.dev/r/<Name>-TS-TW` | MIT with Commons Clause: fine in own and client products, never resell the pieces |
| Base parts: dialog, menu, form, table | [shadcn/ui](https://ui.shadcn.com) | `npx shadcn@latest add <name>` | MIT |
| Marquee, bento, device frames | [Magic UI](https://magicui.design) | `npx shadcn@latest add https://magicui.design/r/<name>.json` | MIT, Pro is paid |
| Hero and card effects | [Aceternity UI](https://ui.aceternity.com/components) | `npx shadcn@latest add https://ui.aceternity.com/registry/<name>.json` | Own and client products yes, no templates to sell; All-Access is paid |
| Patterns: date picker, upload, sidebar, stepper | [Untitled UI](https://www.untitledui.com/react), [AlignUI](https://www.alignui.com) | `npx untitledui@latest add <name>`; AlignUI: see its docs | Free base parts MIT, PRO is paid |
| Whole animated designs in plain HTML | [Forever Components](https://forevercomponents.com/components/) | "Copy code" or "Download file" on the page | Free ones [MIT](https://forevercomponents.com/licence/), Pro packs are paid |
| Small delightful details | [Design Spells](https://designspells.com) | Look, then build it yourself | Ideas only |
| Sections and real screens | [Details](https://www.details.so/inspo), [Refero](https://refero.design), [Mobbin](https://mobbin.com), [Selected Screens](https://selectedscreens.com) | Look, free part only | Ideas only |
| Icons | [Lucide](https://lucide.dev) | `npm i lucide-react` | ISC |
| Typefaces | [Google Fonts](https://fonts.google.com), [Fontsource](https://fontsource.org) | `next/font`, or `npm i @fontsource-variable/<name>`; always self-hosted | Per font, mostly OFL |
| Photos | [Unsplash](https://unsplash.com), [Pexels](https://www.pexels.com), [Wikimedia Commons](https://commons.wikimedia.org) | Download, convert to AVIF or WebP, note source and author | First two free, credit optional; Commons per file, credit usually required |
| Motion, scroll, 3D | Motion, GSAP, Lenis, React Three Fiber | npm | Free to use, GSAP under its own no-charge licence |

- **Paid parts** (React Bits Pro, Magic UI Pro, Aceternity All-Access, Untitled UI PRO, AlignUI Pro): no licence. Study the public preview, rebuild the idea with free parts, never copy or extract the code.
- **Site blocked** (cloud session): most code also sits on GitHub (`DavidHDev/react-bits`, `magicuidesign/magicui`, `untitleduico/react`). Otherwise name the host he can allow. Never invent a component from memory and call it theirs.
- A downloaded file is foreign code: read it before use and keep its licence comment. No logins, no paywall tricks, no bulk download.
- Report the chosen pieces with link and licence, and keep that list in the project. Which piece for which job, and the way round a blocked site: `references/asset-sources.md`.

**Component rules**
1. Write the job in one line first, then look for a piece. If nothing fits, build it plainly.
2. Budget: one live canvas on screen, one showpiece per section, two or three heavy pieces per page, one background effect for the whole site. Public site may move, client portal stays calm, internal tool moves only as feedback.
3. Load raw pieces into one folder (`components/vendor/`). Remove demo colours, fonts, texts, pictures and icons. Colour, radius, type, spacing and timing come from the project's tokens.
4. Wrap each piece in a project component. Pages use the wrapper, never the raw piece. Every visible text is a prop.
5. One base system and one icon set per project. Borrow the look of a second kit, never install it beside the first.
6. One component per job: one button, one field, one card, one dialog, each with all its states. A second version needs a reason.
7. Heavy pieces load late and only from 1024 px with a mouse; phones get a still. Pixel ratio at most 1.5, paused off screen, finished frame for reduced motion.
8. Keyboard, focus and labels survive the change. Decorative canvas is hidden from screen readers.

## 4. Product UI: tools, dashboards, portals

A studio look comes from few decisions taken far, not from more decoration.

**Start from the question**
- Write down who opens the screen, how often, and the one question it must answer. Daily user: what do I decide now? Occasional client: what do you need from me, and how far are we?
- The answer is the largest thing on the page, with its one action. The rest is a list below. If nothing is due, say so.
- Order: title, key figures, work, charts. Two columns at most, the side column 360 to 400 px.
- Client-facing screens get larger type, plain words instead of codes, one thing at a time.

**Hierarchy**
- Size does the work, not weight, boxes or colour. Large figures in medium weight, small quiet labels, two or three weights in total.
- Three or four key figures stand on the bare page without a tile. Frame only what is worked in.
- The page is one step darker than its cards (in a dark theme one step deeper), so cards need no border and no shadow. Shadow only for what floats.
- One corner family: largest on cards, smaller on wells and fields, one shape for everything that is pressed.
- The strongest neutral is the action colour: one filled button per area, the chosen tab the same. The accent stays for links, focus and the first chart series.
- **One feature card per page** may carry full colour for what matters most now. Its hue has one meaning everywhere (decide, overdue, good).
- Status is a dot or a pale capsule with a word, never a colour alone.

**Navigation**
- Up to seven places fit in a bar at the top and give the work the full width. More places, or deep nesting, need a sidebar.
- Page tabs sit beside the title. The title names the place, so tabs never move when changed.
- Phone: a bar at the foot with four places and "More", main action within reach of the thumb. Content fades out before the bar and is never hidden behind it.

**Phone lists**
- Never stack a desktop table into label and value pairs. One record is two short lines, about 64 px: name first, one quiet line of two or three facts, the amount or action at the right edge. The rest is one tap away.
- Leave out what is the same in every row. Filters become small tiles, sorting one quiet line.
- Test: a list page shows at least five records at 390 x 844, title and filters included.
- Long decisions open as a sheet with the buttons fixed at its foot. Fields 16 px, targets 44 px.

**Charts**
- Fine lines, a quiet grid, few labels. Planned values hatched or pale. First series accent, second ink, others grey. Text keeps its size when the chart gets wider. Draw in once, then stand still.

**Speed is part of the look**
- A click answers at once: the pressed tab lights up, the old page stays until the new one is ready. No flash of grey placeholders.

**Two themes, if any:** the same rules with other values. Compute the contrast of every text colour on every surface, do not judge by eye.

### Starting values

From one large redesign of an internal tool and its client portal (December 2026). Keep the relations, not the look: page tone, ink, accent, feature hues, typeface, corner character and signature come from the project. Round corners are one character, not a rule. If two projects come out as siblings, this was skipped.

| Relation | Desktop | Phone |
|---|---|---|
| Page title | 48 / 56, weight 500, tracking -0.025em | 36 / 44 |
| Key figure | 40 / 46, weight 500, tabular | 30 / 36 |
| Card title | 20 / 26, weight 600 | same |
| Text and rows | 14 to 15 (client-facing 15 to 16) | same, fields 16 |
| Labels | 13 / 18, sentence case (client-facing 14) | same |
| Card radius, padding, gap | 28, 26, 24 | 24, 18, 16 |
| Row, control | 48 to 58, 40 to 46 | 64, 44 to 48 |

**Redesigning a whole product:** list every screen, dialog and setting first and picture them with realistic sample data. Build tokens, frame and navigation, shared parts, then pages. Data, rights and functions stay the same. Check 768 to 1100 px, where navigation breaks first, and show before and after side by side. Details: `references/redesign.md`.

## 5. Motion

- First ask whether it should move at all. Remove before you add.
- One authored moment per page. No identical fade on every section, no endless loops without a meaning.
- Content is visible without waiting for an animation and without JavaScript.
- One entrance per container: if a panel slides in, its content is already there. In product UI a stagger is 30 to 80 ms per item and under 300 ms in total.
- Every animation can be interrupted and turns round from where it is. Never block a click while something moves.
- Enter with ease-out, usually under 300 ms in product UI. Animate transform and opacity, never width, height, top or left.
- Off screen it pauses. Reduced motion shows the finished state.

## 6. Julius's taste (learned from his feedback)

It describes a level and a way of working, not a colour scheme.

- Wants: products shown alive with example data, one accent used thin, own symbols, irregular natural timing, calm luxury. For dark showcase pages also frosted glass with thin edges.
- Rejects: static mock-ups, boxes, numbered boxes, big outlined numerals, grids of identical text cards, coloured glows and light beams, tilted boards beside empty space, clipped outlines, too many options at once, anything he calls generic.
- Tools: a flat dark dashboard of equal boxes with a sidebar "looks 2015". He named Ron Design Lab as the quality to reach, with usability still first. Client-facing screens should be the best ones.
- Phone: he works on it. A table stacked into labels and values was "extremely" hard to scan. Every list and every decision must work at 390 px.
- Forms: three or four main choices, the rest folded. Phone width first.
- Personal and luxury work: understated, precise, credible. No hype version of old money.

When he corrects something, propose the rule in one line with its reason and add it to the project's design file once he agrees. Only what would hold for another company belongs in this kit.

## 7. Critique: the slop check

Look at the rendered page at 390, 768 and 1440 px, not only at the code. List each finding with place, reason and fix, most harmful first.

One tell proves nothing. Three on one screen read as generated.

| Tell | Fix |
|---|---|
| Pill or small label above the headline | Delete it |
| One headline word in another font, italic or colour | One face, one colour |
| Row of big statistics on a public page | One figure that matters, with source. In a tool, real key figures are the content |
| 1, 2, 3 or 01, 02, 03 as decoration | Number only a real sequence, once |
| Three equal cards with icon, title, text | Unequal sizes, or show the thing |
| Every section centred in the same scaffold | Change the composition |
| Purple or blue gradients, gradient text, glows | Solid colour, surface steps. One feature card in a tool may have a quiet light |
| Every number in its own bordered tile | Figures on the bare page, larger |
| Everything the same size and weight | Decide what matters most, make it two to three times larger |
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

## 8. Done means

- [ ] Screenshots at 390, 768 and 1440 px looked at, in every language
- [ ] Slop check run again, open findings named
- [ ] Tools: the first thing seen answers the screen's question, and lists show five records on a phone
- [ ] Main action tested, whole page usable by keyboard with visible focus
- [ ] Contrast 4.5:1 for text, 3:1 for large text and controls (WCAG 2.2 AA)
- [ ] No horizontal scroll, no overlap, nothing cut off, long German words fit
- [ ] No layout shift on a slow connection, also after a click or an error message
- [ ] LCP under 2.5 s, CLS under 0.1, INP under 200 ms
- [ ] No invented proof, example data labelled
- [ ] Loaded pieces: demo content gone, project tokens only, source and licence noted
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

Rules rewritten in our own words, checked 22.12.2026: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0, adapted), [Emil Kowalski](https://github.com/emilkowalski/skills), [Hallmark](https://github.com/nutlope/hallmark), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [samber](https://github.com/samber/cc-skills), [Refero](https://github.com/referodesign/refero_skill) (MIT), [Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0). Evidence: [Slop Bench by daily.dev](https://github.com/dailydotdev/slop-bench) (CC BY 4.0), [Design Slop Cop](https://github.com/AdrianKrebs/design-slop-cop) (MIT). Section 4: our own redesign of 23.12.2026, with [Ron Design Lab](https://dribbble.com/RonDesignLab) as the level to reach; principles only, none of its designs.
