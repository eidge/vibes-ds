import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../src/components/ui/command"
import { CalendarIcon, SmileIcon, CalculatorIcon, SettingsIcon, UserIcon } from "lucide-react"

const meta: Meta = {
  title: "Components/Command",
  component: Command,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md md:min-w-[450px]">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem><CalendarIcon /> Calendar</CommandItem>
          <CommandItem><SmileIcon /> Search Emoji</CommandItem>
          <CommandItem><CalculatorIcon /> Calculator</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem><UserIcon /> Profile</CommandItem>
          <CommandItem><SettingsIcon /> Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
