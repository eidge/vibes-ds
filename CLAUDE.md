# CLAUDE.md — @eidge-vibes/ds

## What this project is

A publishable npm design system package (`@eidge-vibes/ds`) built on **shadcn/ui** with the **Radix Lyra** style, **yellow** primary / **zinc** base color scheme, **Public Sans** font, and **Tailwind CSS 4**. It wraps 55 shadcn components into a single importable library with ESM + CJS output, TypeScript declarations, and a standalone CSS theme file.

## Commands

```bash
pnpm build              # Build library → dist/ (ESM, CJS, .d.ts, styles.css)
pnpm dev                # Launch Storybook on port 6006
pnpm build-storybook    # Build static Storybook site → storybook-static/
pnpm typecheck          # tsc --noEmit (must pass with zero errors)
pnpm lint               # ESLint
```

**Always run `pnpm typecheck` after editing component source or the barrel export.** The build will also catch type errors during DTS generation, but `typecheck` is faster for iteration.

**pnpm path note:** pnpm is available at `/Users/hugoribeira/.asdf/installs/nodejs/24.5.0/bin/pnpm`. If `pnpm` isn't found, prefix with `export PATH="/Users/hugoribeira/.asdf/installs/nodejs/24.5.0/bin:$PATH"`.

## Project structure

```
├── src/
│   ├── components/ui/     # 55 shadcn component files (DO NOT manually create — use shadcn CLI)
│   ├── hooks/             # Hooks (use-mobile.ts)
│   ├── lib/utils.ts       # cn() utility (clsx + tailwind-merge)
│   ├── styles/globals.css # Theme CSS (design tokens, Tailwind imports)
│   └── index.ts           # Barrel export — all public API goes through here
├── stories/               # Storybook stories (one per component, PascalCase filenames)
├── docs/                  # Markdown documentation
│   └── index.md           # Installation & setup guide
├── COMPONENTS.md          # LLM-optimized single-file API reference (shipped in npm package)
├── .storybook/            # Storybook configuration
├── components.json        # shadcn CLI config (style, aliases, theme)
├── tsup.config.ts         # Library build config
├── tsconfig.json          # Single tsconfig used for both typecheck and DTS generation
├── vite.config.ts         # Vite config (used by Storybook + vitest)
└── package.json           # Package metadata, exports map, peer/optional deps
```

## Key architecture decisions

### Build pipeline
- **tsup** compiles `src/index.ts` → `dist/index.js` (ESM) + `dist/index.cjs` (CJS) + `dist/index.d.ts` + `dist/index.d.cts`
- **CSS** is copied verbatim: `src/styles/globals.css` → `dist/styles.css`
- All component code is bundled into a single chunk. React, react-dom, and optional peer deps are externalized.

### Path aliases
Components use `@/` path alias (→ `./src/`). This is configured in both `tsconfig.json` (for IDE + typecheck) and `vite.config.ts` (for Storybook). tsup resolves it via the tsconfig `paths` setting.

### Peer vs optional dependencies
- **Required peers:** `react`, `react-dom`, `tailwindcss`
- **Optional peers** (declared in `peerDependenciesMeta`): `recharts`, `react-day-picker`, `date-fns`, `embla-carousel-react`, `react-resizable-panels`, `sonner`, `vaul`, `input-otp`, `cmdk`, `next-themes`
- These optional deps are listed in `devDependencies` so Storybook/development works, AND in `tsup.config.ts` `external` so they're not bundled.
- **Direct dependencies** (shipped with the package): `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`, `lucide-react`, `@fontsource-variable/public-sans`, `@base-ui/react`

### Consumer setup
Consumers import CSS (`import "@eidge-vibes/ds/styles.css"`) and must configure their Tailwind to scan component files:
```css
@source "./node_modules/@eidge-vibes/ds/dist/**/*.js";
```

## How to add a new shadcn component

```bash
pnpm dlx shadcn@latest add <component-name> -y
```

This respects `components.json` and places the file in `src/components/ui/`. After adding:

1. **Export it** from `src/index.ts` — add the appropriate `export { ... } from "./components/ui/<name>"`
2. **Create a story** in `stories/<PascalName>.stories.tsx` — follow existing story patterns (see `stories/Button.stories.tsx` for a thorough example with argTypes)
3. **Update COMPONENTS.md** — add a section with imports, props, variants, and usage example
4. **Run `pnpm typecheck`** to verify exports compile

## How to edit component styles

Component files are in `src/components/ui/*.tsx`. They use Tailwind utility classes + CSS variables from `src/styles/globals.css`. To modify:

- **Component-level styles:** Edit the `className` strings or `cva()` variants directly in the component file
- **Theme tokens:** Edit `src/styles/globals.css` (`:root` and `.dark` sections)
- **Don't change** the `components.json` aliases or `@/` import paths — they're used by shadcn CLI for future updates

## Writing stories

Stories live in `stories/` (not `src/stories/`). The Storybook config globs `stories/**/*.stories.@(ts|tsx)`.

Pattern for a new story:
```tsx
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ComponentName } from "../src/components/ui/component-name"

const meta: Meta<typeof ComponentName> = {
  title: "Components/ComponentName",
  component: ComponentName,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj<typeof ComponentName>

export const Default: Story = {
  render: () => <ComponentName>Example</ComponentName>,
}
```

- Use `tags: ["autodocs"]` to auto-generate a docs page
- Import from `../src/components/ui/...` (not from the barrel — Storybook needs source)
- The preview imports `src/styles/globals.css` so all theme tokens are available
- For components needing providers (e.g., Tooltip needs `TooltipProvider`), use story `decorators`

### Missing stories
Chart, Direction, and Sidebar do not have stories yet. These are complex components — when adding, refer to the shadcn docs for composition patterns.

## Updating COMPONENTS.md

`COMPONENTS.md` is the LLM-facing API reference. It is included in the published npm package. Keep it in sync whenever components are added, removed, or have API changes.

Each component section follows this template:
```
## ComponentName

One-line description.

**Exports:** `Name1`, `Name2`, ...

**Variants:** `variant1`, `variant2` (if applicable)

\`\`\`tsx
import { Name1, Name2 } from "@eidge-vibes/ds"

<Name1>usage example</Name1>
\`\`\`
```

## Theme details

- **Style:** Radix Lyra (from shadcn)
- **Primary color:** Yellow (OKLCH)
- **Base color:** Zinc
- **Font:** Public Sans (loaded via `@fontsource-variable/public-sans`)
- **Icon library:** Lucide React
- **Border radius:** `0.625rem` (via `--radius` CSS variable)
- **Dark mode:** Supported via `.dark` class on a parent element
- **Color format:** OKLCH throughout

## Things to watch out for

- **Do not remove `shadcn` from devDependencies** — it's needed for the `shadcn add` CLI command
- **Do not add `"use client"` banners to the built output** — it causes rollup warnings and consumers handle this themselves. For Next.js, consumers add `"use client"` in their own wrapper files.
- **The barrel export (`src/index.ts`) must stay in sync** with component files. If you rename or add exports in a component, update the barrel.
- **`noUnusedLocals` and `noUnusedParameters` are enabled** in tsconfig — don't leave unused imports or params in component code.
- **tsup externals list** in `tsup.config.ts` must include any optional peer dependency so it doesn't get bundled.
