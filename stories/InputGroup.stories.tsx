import type { Meta, StoryObj } from "@storybook/react-vite"
import { InputGroup, InputGroupInput, InputGroupText } from "../src/components/ui/input-group"
import { SearchIcon } from "lucide-react"

const meta: Meta = {
  title: "Components/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroupText><SearchIcon className="size-4" /></InputGroupText>
      <InputGroupInput placeholder="Search..." />
    </InputGroup>
  ),
}
