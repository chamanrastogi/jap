# Jap Hub index page redesign

## Goal

Redesign the existing `index.html` as a clean, neutral editorial catalog that helps visitors find an item across Jap Hub's tools, games, and learning guides. Preserve the existing content and behavior, and limit implementation changes to the index page.

## Audience and primary task

Visitors arriving at Jap Hub should be able to search or browse the combined collection, understand what each item offers, and open it without needing to know which section it belongs to.

## Approved visual direction

Use an editorial, software-focused interface rather than the current spiritual/mala visual language. Avoid warm cream-and-serif styling and ornamental decoration. The editorial quality should come from hierarchy, type scale, spacing, and clear grouping.

### Color tokens

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#18232E` | Primary text and strong surfaces |
| Mist | `#F2F5F7` | Page background |
| White | `#FFFFFF` | Cards and controls |
| Cobalt | `#3C5BD6` | Primary actions and selected states |
| Slate | `#65717C` | Secondary text |
| Divider | `#D8E0E5` | Borders and separators |

Retain a usable dark theme by defining corresponding dark-mode values for the same semantic tokens.

### Typography

- Outfit for display headlines, used selectively.
- Inter for body and interface copy.
- JetBrains Mono for compact counts and metadata.
- Use the already self-hosted font assets; do not introduce remote font dependencies.

## Page composition

Keep the sticky utility row with theme control, global search, command palette, page count, and browse action. Recompose the hero into a split editorial masthead: the existing title, description, actions, and suggested searches sit beside the live featured-item panel. Present the existing page, interest, guide, and tool totals as a compact strip.

Replace the decorative mandala treatment with a restrained, functional interest index. Retain the existing interest choices and their filtering behavior. Below the masthead, keep quick access/recent items, then the grouped catalog with a clear result count, followed by the footer.

```text
┌ theme ───────────── search all pages ────────── ⌘K ─ count ┐
│ Jap Hub / existing intro + actions │ live featured item    │
│ suggested searches                 │ open action            │
│ compact collection totals                                  │
│ quick access / recents                                       │
│ catalog heading + live results                               │
│ interest index (existing choices and filtering)             │
│ grouped responsive cards                                      │
└ footer                                                        ┘
```

At tablet widths, the masthead may narrow while preserving legible text and usable controls. At mobile widths, stack the masthead, wrap or scroll the interest controls without page-level horizontal overflow, and render catalog cards in one column when needed.

## Signature

The split masthead makes the changing featured item part of the editorial introduction, while the catalog's own interest index replaces purely ornamental spiritual imagery with a direct navigation aid.

## Behavior and accessibility

Preserve the current catalog data, visible content, IDs, event hooks, and interactions, including:

- Global search, suggestions, keyboard navigation, and query highlighting.
- Interest filters and the interest navigation controls.
- Theme persistence and the command palette.
- Suggested searches, surprise selection, rotating featured content, and recent items.
- Counters, scroll progress, back-to-top, and reveal behavior.

Keep visible keyboard focus, ensure controls remain usable at narrow viewport sizes, and respect `prefers-reduced-motion`. Preserve the existing local-only asset approach.

## Scope and validation

Only `index.html` should change during implementation. Do not alter other pages, catalog content, backend behavior, or introduce a build system.

Validate the page at desktop and mobile widths and exercise search, category filtering, theme switching, and the command palette. Review the final diff to confirm that other pages and application behavior were not changed.
