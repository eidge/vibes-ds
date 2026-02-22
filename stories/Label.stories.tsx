import type { Meta, StoryObj } from "@storybook/react-vite"
import { Label } from "../src/components/ui/label"
import { Input } from "../src/components/ui/input"

const meta: Meta<typeof Label> = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj<typeof Label>

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  ),
}
