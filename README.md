# Design Kit

Julius's Claude Code plugin marketplace for UX/UI work. Version 2.2 (24.12.2026) is one light kit,
`/ux-ui-design`, with a slop check, his design taste and rules for tools and portals. It loads at most one specialist skill per job,
because several popular design skills left more AI tells on Claude than no skill at all
([Slop Bench](https://github.com/dailydotdev/slop-bench), December 2026).

## Use it

Type `/ux-ui-design`, or say "design kit", "build a website" or "critique this page".

## Install

**Mac (once, works in every project):**

```bash
git clone https://github.com/JuliusCaesar-bit/design-kit ~/design-kit && bash ~/design-kit/setup/install.sh
```

Then restart Claude Code. Same thing with slash commands inside Claude Code:

```
/plugin marketplace add anthropics/skills
/plugin marketplace add JuliusCaesar-bit/design-kit
/plugin install document-skills@anthropic-agent-skills
/plugin install ux-ui-design@design-kit
```

(the script installs the core in one go, `install.sh --all` adds the heavier optional skills).

**Claude Code on the web (every cloud session):** paste `setup/cloud-setup-script.sh` into the cloud
environment's Setup script. To let Claude browse the inspiration sites in the cloud, add
`forevercomponents.com`, `designspells.com`, `refero.design`, `details.so`, `reactbits.dev`, `ui.shadcn.com` and `magicui.design` under Allowed domains.

**Update everything:** `claude plugin marketplace update` (or run `install.sh` again).

## What's inside

| Plugin | Source | What it does |
|---|---|---|
| ux-ui-design | this repo | The kit: workflow, build rules, slop check, his taste, references |
| unslop | heydamir/unslop | Takes the generated look out of an existing screen (CC BY 4.0) |
| taste-skill (optional) | Leonxlnx/taste-skill | Art direction from the brief, copywriting |
| gsap-skills | greensock/gsap-skills | Official GSAP: core, timelines, ScrollTrigger, plugins, React, performance |
| emil-kowalski-skills | emilkowalski/skills | All 23 skills: animate, choreograph, fix-layout-shift, ui-research, break-ui and more |
| vercel-agent-skills | vercel-labs/agent-skills | Web design guidelines, React best practices, view transitions, deploy, optimize |
| shadcn | shadcn-ui/ui | Official shadcn skill plus the shadcn MCP server (live access to the whole registry) |
| accesslint | AccessLint/skills | WCAG 2.2 scan, audit, fix, regression diff, plus the AccessLint MCP server |
| bencium-* , design-audit, typography (optional) | bencium/bencium-marketplace | UX designer modes, visual audits, typography rules |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | Styles, palettes, font pairings database (already synced from claude.ai) |
| document-skills, example-skills, claude-api | anthropics/skills | Office files, frontend-design, webapp-testing, theme-factory, Claude API |

Inspiration sites used by the master skill: Forever Components, Design Spells, Refero (free tier only),
Details. See `plugins/ux-ui-design/skills/ux-ui-design/references/inspiration-sites.md`.
Where to load components, icons, fonts and photos: `references/asset-sources.md` in the same folder.

Most third-party skills are pulled from their original repositories at install time. shadcn, AccessLint and
the Bencium plugins are vendored copies for reliable installs; see `THIRD_PARTY.md` for sources and licenses.
