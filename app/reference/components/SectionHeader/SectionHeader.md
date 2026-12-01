# SectionHeader

**Import:** `import { SectionHeader } from "@walmart/ld-kit"`
**Category:** components
**Intent:** Section header: title, optional count and description, actions, and a trailing link or chevron

## Props

- `size`: "large" | "small" — The size of the section header.
- `title`: string (required) — The title text of the section header.
- `headingLevel`: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" — Heading level rendered for the title.
- `headingId`: string — Sets the `id` of the heading element, so a parent can name its region with `aria-labelledby` (for...
- `titleWrap`: boolean — Lets a long title wrap onto more lines instead of being cut off with an ellipsis.
- `count`: number | string — An optional count displayed next to the title in parentheses, e.g.
- `description`: string — An optional description rendered below the title row.
- `actions`: ReactNode — Arbitrary menus or controls rendered at the end of the title row.
- `trailing`: "none" | "link" | "chevron" — The trailing affordance type. - `none` — no trailing content - `link` — renders a LinkButton; set...
- `trailingLabel`: string — The label for the trailing LinkButton.
- `trailingHref`: string — The page address the trailing link (for example "View all") opens.
- `onTrailingClick`: () => void — Callback for the trailing LinkButton click.
- `inset`: "default" | "none" — Horizontal inset of the content row.
- `expanded`: boolean — Whether the section is expanded.
- `onExpandChange`: (expanded: boolean) => void — Callback fired when the user toggles the chevron.
- `divider`: boolean — Whether to render a Divider below the section header.