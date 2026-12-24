# Asset sources

The long version of "Assets and components" in SKILL.md: what is on each site, what suits which job, and
how to load it. Checked 24.12.2026. Sites change: open the site for each project instead of trusting this list.

## How to get a piece

1. Open the site in a browser and look at the live demo, on a phone width too.
2. Write the job in one line and note the exact name of the piece.
3. Load it into the project's folder for foreign pieces, then follow the component rules in SKILL.md.
4. Note name, link, licence and date in the project (`docs/assets.md` or `DESIGN.md`).

**When the site is blocked but GitHub is not** (usual in cloud sessions). The shadcn command also needs
`ui.shadcn.com`, so it fails there. This script reads the same registry file from GitHub. Tested on 24.12.2026
with SplitText (React Bits) and Marquee (Magic UI):

```bash
NODE_USE_ENV_PROXY=1 node scripts/get-registry-item.mjs <url> src/components/vendor
```

- React Bits: `https://raw.githubusercontent.com/DavidHDev/react-bits/main/public/r/<Name>-TS-TW.json`
- Magic UI: `https://raw.githubusercontent.com/magicuidesign/magicui/main/apps/www/public/r/<name>.json`
- Untitled UI: the plain files in `https://github.com/untitleduico/react/tree/main/components`

It prints the npm packages the registry names; compare them with the imports in the file.

## React Bits (free)

- Site https://reactbits.dev, all names https://reactbits.dev/llms.txt, licence https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
- Four variants of each piece: `-JS-CSS`, `-JS-TW`, `-TS-CSS`, `-TS-TW`.
- Demo page: `https://www.reactbits.dev/<section>/<kebab-name>`, sections `text-animations`, `animations`, `components`, `micro`, `backgrounds`.
- Own registry name in `components.json`: `"@react-bits": "https://reactbits.dev/r/{name}.json"`, then `npx shadcn@latest add @react-bits/<Name>-TS-TW`.

| Job | Pieces worth a look |
|---|---|
| Quiet background | Silk, Grainient, Topography, Threads, LineWaves, PatternWaves, DotGrid, SoftAurora, LightRays, Noise |
| Cards and galleries | SpotlightCard, BorderGlow, CardSwap, DriftWall, Folder, Carousel, CircularGallery, MagicBento, Masonry |
| Navigation | CardNav, PillNav, LineSidebar, Dock, StaggeredMenu |
| Logos and figures | LogoLoop, Counter, CountUp, SplitFlapText |
| Text, rarely and not in the headline | SplitText, ShinyText, TextType, FoldText, DecryptedText |
| Form controls | JellyRadio, RubberSegment, SpringCheck, SquishSwitch, GlideSelect, CodeSlots, ElasticSlider, ScrubField, Stepper |
| Safe actions | SlideCommit (irreversible), FuseButton (undo), HoldButton (delete) |
| Hints and lists | WarmTooltip, SwipeToast, AnimatedList |
| AI at work | StatusMark, ThoughtLine, LatticeLoader, RefineFrame, CallChip, VoicePill, PromptBar, SourceStack, RewriteDiff |
| Assistant face | CrystalizedBall, SignalOrb, Orb |
| Polish | GlareHover, GradualBlur, GlassSurface, StarBorder |

Many pieces import hugeicons: replace them with the project's icon set. Some need `motion`, `gsap` or `ogl`:
prefer a piece that needs no new package.

## React Bits Pro

https://pro.reactbits.dev (docs: `/docs/blocks`, `/docs/app-ui`, `/docs/components`). Julius decided on
19.10.2026: no licence. Look at the previews for page sections and product patterns (agent approval, activity,
wizard, billing, empty states) and rebuild the idea from free pieces.

## Other component sites

| Site | Good for | Note |
|---|---|---|
| shadcn/ui, https://ui.shadcn.com | The base system: dialog, menu, form, table, command menu, chart | List of further registries: https://ui.shadcn.com/r/registries.json |
| Magic UI, https://magicui.design | Marquee, bento grid, device frames, animated list | MIT |
| Aceternity UI, https://ui.aceternity.com/components | Hero sections, spotlight and card effects | Terms: https://ui.aceternity.com/licence. Many demos glow: check against the slop list |
| Untitled UI React, https://www.untitledui.com/react | Tables, date picker, file upload, sidebar, gauges, loading | Free part MIT, pages marked PRO are paid |
| AlignUI, https://www.alignui.com | Command menu, account menu, stepper, select, tooltip, avatar group | Base components MIT, see its docs; blocks and templates are paid |
| Forever Components, https://forevercomponents.com/components/ | 600+ animated designs in plain HTML, CSS and JavaScript | "Copy code" or "Download file". Free ones MIT: keep the comment at the top of the file. It also has a connector for Claude: https://forevercomponents.com/connect/ |

Use the last three for a single pattern. Two base systems in one project look like two companies.

## Look and learn

Galleries, product sites and Julius's own references are in `inspiration-sites.md`. Further sites he used as a
measure for public pages: [Linear](https://linear.app), [Cursor](https://cursor.com), [Raycast](https://raycast.com),
[ElevenLabs](https://elevenlabs.io/conversational-ai), [Clerk](https://clerk.com), [Vercel](https://vercel.com),
[Apple iPhone](https://www.apple.com/iphone/) for scroll and product pictures, and for 3D and motion
[Lusion](https://lusion.co), [Igloo](https://www.igloo.inc), [Darkroom](https://darkroom.engineering),
[Basement](https://basement.studio).

## Icons, type, photos

- **Lucide:** https://lucide.dev, single files at `https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/<name>.svg`. One stroke width per project.
- **Google Fonts** through `next/font/google`, or **Fontsource** from npm (the files come in the package, so it also works in a cloud session). Never link Google's server from a live site: visitors' addresses go to Google.
- **Unsplash:** free for commercial use, credit welcome. **Pexels:** the same; people must not look like they endorse the company, no photo in a logo. **Wikimedia Commons:** each file has its own licence, usually with author, licence name and link beside the picture or on a credits page.
- Never show stock faces as clients or team. Convert to AVIF or WebP and set width and height.

## Motion and 3D packages

`motion` (import from `motion/react`) for interface motion, `gsap` with ScrollTrigger for scroll scenes, `lenis`
for smooth scroll on public pages only, `three` with `@react-three/fiber` and `@react-three/drei` for 3D, `ogl` for a small canvas
effect. `recharts` for charts, `@tanstack/react-table` for tables, `cmdk` for a command menu. Take one per job.

## His collected library

On his Mac: the folder `ASSET-LIBRARY` in his Paceworks documents. A copy is in the repository `paceworks-os`
under `design/library/` (start with its `INDEX.md`). It holds reference source, notes per piece and prompts. Use it
when it is reachable; everything in it can also be loaded fresh from the sites above.
