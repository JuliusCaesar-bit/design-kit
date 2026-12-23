# Redesigning a whole product

Method from the redesign of a 60 page internal tool and its client portal (December 2026). For one page, SKILL.md is enough.

## Before

1. **Inventory.** Every screen, detail view, dialog, form, menu, empty state and setting, plus the shared parts they use. What is not on the list keeps the old look.
2. **Sample data.** A local copy with realistic records: long names, large amounts, nothing at all, something overdue.
3. **Before pictures** of every screen at desktop and phone size. Use the same data and sizes for the after pictures.
4. **Reference study** (SKILL.md section 2), written as five to eight rules with values.
5. **Per audience.** For each kind of user: how often they come, on which device, the one question they have. Two audiences get the same language with different values, not the same screens.

## Build order

1. Tokens: page, surface, well, rules, three text steps, accent, status, chart series, in every theme. A test computes the contrast.
2. Frame: navigation, account, search, phone bar.
3. Shared parts: button, field, select, menu, dialog, sheet, table, phone list, chart, empty state.
4. Pages, most used first. Remove duplicates and captions that repeat a title before restyling.
5. Everything outside the frame that people also see: sign-in, links to sign or approve, emails.

Keep all rules of a surface in one stylesheet under one root class, so two surfaces never leak into each other. Data, rights and server logic do not change. If one must, say so.

## Traps we met

| Trap | Answer |
|---|---|
| The table component stacks itself into cards on a phone | Give each column a place in the phone list (title, second line, end); a column without a place is left out |
| Navigation fits at 1440 and at 390 px, is cut off on a tablet | Check 768, 820, 1024 and 1100 px |
| A floating bar covers buttons and list ends | Reserve its height, let sticky save bars stop above it |
| Colour variables defined on the root keep the old values | Redeclare every alias where the new theme starts |
| A form loses its entries after an error | Test the error path of every form |
| A first-visit tour covers the page | Test as a new user and as a returning one |
| Text on a coloured card fails at its light corner | Text only on the dark side, or keep the light out of the text area |
| Old browser tests fail | Run them on the old version too: only new failures are yours |

## After

- Search the code for old colours, old class names and text in the wrong language.
- Use the product for ten minutes as each kind of user, on a phone.
- Show before and after side by side and say what you could not check.
