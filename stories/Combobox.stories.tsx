import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "../src/components/ui/combobox"

const meta: Meta = {
  title: "Components/Combobox",
  component: Combobox,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

const frameworks = [
  { value: "next.js", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "svelte-kit", label: "SvelteKit" },
]

export const Default: Story = {
  render: () => (
    <Combobox>
      <ComboboxTrigger className="w-[200px]">
        <ComboboxValue placeholder="Select framework..." />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search framework..." />
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {frameworks.map((framework) => (
            <ComboboxItem key={framework.value} value={framework.value}>
              {framework.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}
