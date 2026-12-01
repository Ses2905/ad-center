# Accordion

**Import:** `import { Accordion } from "@walmart/ld-kit"`
**Category:** patterns
**Intent:** Stacked expandable sections

## Composition

`Accordion` is part of a compound component. Use together with: `AccordionItem`, `AccordionHeader`, `AccordionPanel`.

All pieces import from the same path (`@walmart/ld-kit`). See each sibling's `.md` for its API.

## Props

- `children`: ReactNode (required)
- `collapsible`: boolean
- `defaultOpenItems`: Array<string | number>
- `headingLevel`: 1 | 2 | 3 | 4 | 5 | 6 — Heading level (1-6) of every AccordionHeader in this Accordion.
- `multiple`: boolean
- `onToggle`: (openItems: Array<string | number>) => void
- `openItems`: Array<string | number>
- `panelRole`: "region" | "none" — The role of every open AccordionPanel.

## Common props

This component pipes props through `applyCommonProps`, so it also accepts:

- ⚠️ `className` and `style` are **omitted from this component's TS prop union** (e.g. `Omit<…, 'className' | 'style'>`). Use `UNSAFE_className` and `UNSAFE_style` — they pass through at runtime and are the only TS-safe options for this component.
- `UNSAFE_className` / `UNSAFE_style` — runtime aliases (the only TS-safe styling hooks here).
- Standard DOM attributes that match the underlying element (`id`, `data-*`, `aria-*`, event handlers, etc.).
