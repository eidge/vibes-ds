import type { Meta, StoryObj } from "@storybook/react-vite"
import { Kbd, KbdGroup } from "../src/components/ui/kbd"

const meta: Meta = {
  title: "Components/Kbd",
  component: Kbd,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => <Kbd>⌘K</Kbd>,
}

export const Group: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
}
