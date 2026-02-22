import type { Meta, StoryObj } from "@storybook/react-vite"
import { Spinner } from "../src/components/ui/spinner"

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj<typeof Spinner>

export const Default: Story = {
  render: () => <Spinner />,
}
