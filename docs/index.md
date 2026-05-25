# @eidge-vibes/ds — Installation & Setup

## Installation

```bash
npm install @eidge-vibes/ds
# or
pnpm add @eidge-vibes/ds
```

### Peer Dependencies

Required:
- `react` ^18.0.0 || ^19.0.0
- `react-dom` ^18.0.0 || ^19.0.0
- `tailwindcss` ^4.0.0

Optional (install only if you use these components):
- `react-day-picker` + `date-fns` — Calendar
- `embla-carousel-react` — Carousel
- `recharts` — Chart
- `cmdk` — Command
- `input-otp` — InputOTP
- `react-resizable-panels` — Resizable
- `sonner` — Toaster (Sonner)
- `vaul` — Drawer
- `next-themes` — Sidebar (dark mode)

## Setup

### 1. Import the CSS

In your app's entry point (e.g., `main.tsx` or `layout.tsx`):

```tsx
import "@eidge-vibes/ds/styles.css"
```

### 2. Configure Tailwind Content

The design system components use Tailwind utility classes. Your project's Tailwind build needs to scan our component files to include those classes.

In your main CSS file:

```css
@import "tailwindcss";
@source "./node_modules/@eidge-vibes/ds/dist/**/*.js";
```

### 3. Use Components

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from "@eidge-vibes/ds"

function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

## Framework Guides

### Vite

```tsx
// main.tsx
import "@eidge-vibes/ds/styles.css"
import "./index.css" // your app CSS
```

### Next.js (App Router)

```tsx
// app/layout.tsx
import "@eidge-vibes/ds/styles.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

Since all @eidge-vibes/ds components are client components, use them in Client Components:

```tsx
"use client"

import { Button } from "@eidge-vibes/ds"

export function MyButton() {
  return <Button onClick={() => alert("clicked")}>Click</Button>
}
```

### Next.js (Pages Router)

```tsx
// pages/_app.tsx
import "@eidge-vibes/ds/styles.css"
import type { AppProps } from "next/app"

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
```

## Customization

Override CSS variables in your own CSS to customize the theme:

```css
:root {
  --primary: oklch(0.7 0.2 150); /* custom green primary */
  --radius: 0.5rem;
}
```

See `COMPONENTS.md` for the full component API reference.
