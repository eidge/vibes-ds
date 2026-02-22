import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: [
    "react",
    "react-dom",
    "tailwindcss",
    // Heavy optional peer deps — consumers bring their own
    "recharts",
    "react-day-picker",
    "date-fns",
    "embla-carousel-react",
    "react-resizable-panels",
    "sonner",
    "vaul",
    "next-themes",
    "input-otp",
    "cmdk",
  ],
  treeshake: true,
  splitting: true,
})
